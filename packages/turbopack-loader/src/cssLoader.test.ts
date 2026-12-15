import { execFile } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";
import { promisify } from "util";
import { transformSync } from "esbuild";
import type { LoaderContext } from "webpack";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import cssLoader from "./cssLoader";
import kumaUiLoader from "./loader";
import { cssCacheDir, readCss, writeCss } from "./cssCache";
import { generationOf } from "./generation";

const unstyled = "export const Box = 1;\n";

const source = (color: string) =>
  `import { styled } from "@kuma-ui/core";\nexport const Box = styled.div\`color: ${color};\`;\n`;

describe("Turbopack CSS through the file query", () => {
  let dir: string;
  let file: string;

  // Runs the JS loader on `input`, as Turbopack would after any earlier loaders.
  const compile = async (input: string) =>
    new Promise<string>((resolve, reject) => {
      const context = {
        resourcePath: file,
        getOptions: () => ({}),
        addDependency: () => undefined,
        async:
          () => (error: Error | null | undefined, code?: string | Buffer) =>
            error ? reject(error) : resolve(String(code)),
      } as unknown as LoaderContext<Record<string, never>>;
      void kumaUiLoader.call(context, Buffer.from(input));
    });

  const css = () => {
    let output = "";
    const context = {
      resourcePath: path.join(dir, "__kuma-ui__.css"),
      resourceQuery: "?file=./page.tsx",
      addDependency: () => undefined,
      getOptions: () => ({}),
      callback: (error: Error | null | undefined, result?: string) => {
        if (error) throw error;
        output = result ?? "";
      },
    } as unknown as LoaderContext<Record<string, never>>;
    cssLoader.call(context, "");
    return output;
  };

  const edit = (color: string, mtime: number) => {
    fs.writeFileSync(file, source(color));
    fs.utimesSync(file, mtime, mtime);
  };

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "kuma-css-loader-"));
    file = path.join(dir, "page.tsx");
    edit("red", 1000);
    vi.spyOn(process, "cwd").mockReturnValue(dir);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    fs.rmSync(dir, { recursive: true, force: true });
  });

  test("the CSS comes from the source the JS loader received", async () => {
    // An earlier loader changed the color; the file on disk still says red.
    const code = await compile(source("blue"));
    const className = /"(🐻-\d+)"/.exec(code)?.[1] ?? "";

    expect(className).not.toBe("");
    expect(css()).toContain(`.${className}{color:blue;}`);
    expect(css()).not.toContain("color:red");
  });

  test("keeps the previous CSS during development, so HMR does not flash unstyled", async () => {
    vi.stubEnv("NODE_ENV", "development");
    await compile(source("red"));
    edit("blue", 2000);
    await compile(source("blue"));

    expect(css()).toContain("color:red");
    expect(css()).toContain("color:blue");
  });

  test("keeps the previous CSS when the same content compiles again", async () => {
    vi.stubEnv("NODE_ENV", "development");
    await compile(source("red"));
    edit("blue", 2000);
    await compile(source("blue"));
    await compile(source("blue"));

    expect(css()).toContain("color:red");
    expect(css()).toContain("color:blue");
  });

  test("emits only the current CSS in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    await compile(source("red"));
    edit("blue", 2000);
    await compile(source("blue"));

    expect(css()).not.toContain("color:red");
    expect(css()).toContain("color:blue");
  });

  test("concurrent processes preserve complete current and previous CSS", async () => {
    const previous = ".old{color:red;}";
    writeCss(file, previous, fs.statSync(file).mtimeMs);
    edit("blue", 2000);

    // Run the checked-out cache implementation in each process without a package build.
    const cacheSource = fileURLToPath(
      new URL("./cssCache.ts", import.meta.url),
    );
    const { code } = transformSync(fs.readFileSync(cacheSource, "utf8"), {
      loader: "ts",
      format: "cjs",
    });
    fs.writeFileSync(path.join(dir, "cache.cjs"), code);
    const worker = `
      const { writeCss, readCss } = require("./cache.cjs");
      const assert = require("node:assert/strict");
      const css = ".new{color:blue;}".repeat(4096);
      process.stdin.once("data", () => {
        for (let i = 0; i < 16; i++) {
          writeCss(process.argv[1], css, require("fs").statSync(process.argv[1]).mtimeMs);
          assert.equal(readCss(process.argv[1], true, () => ""), process.argv[2] + "\\n" + css);
        }
      });
      process.stdout.write("ready");
    `;
    const writers = Array.from({ length: 4 }, () =>
      promisify(execFile)(process.execPath, ["-e", worker, file, previous], {
        cwd: dir,
        timeout: 8000,
      }),
    );
    let ready = 0;
    for (const { child } of writers) {
      child.stdout?.once("data", () => {
        if (++ready === writers.length) {
          for (const writer of writers) writer.child.stdin?.end("go");
        }
      });
    }
    try {
      await Promise.all(writers);
      expect(readCss(file, false, () => "")).toBe(
        ".new{color:blue;}".repeat(4096),
      );
    } finally {
      for (const { child } of writers) child.kill();
      await Promise.allSettled(writers);
    }
  }, 10000);

  test("retries a rename that Windows refuses while another process replaces the file", () => {
    const rename = fs.renameSync;
    let refused = 0;
    const spy = vi.spyOn(fs, "renameSync").mockImplementation((from, to) => {
      if (refused < 2) {
        refused++;
        throw Object.assign(new Error("EPERM: operation not permitted"), {
          code: "EPERM",
        });
      }
      rename(from, to);
    });
    try {
      writeCss(file, ".new{color:blue;}", fs.statSync(file).mtimeMs);
    } finally {
      spy.mockRestore();
    }

    expect(refused).toBe(2);
    expect(readCss(file, false, () => "")).toBe(".new{color:blue;}");
  });

  test("stops retrying after 10 refused renames and removes the temporary file", () => {
    let refused = 0;
    const spy = vi.spyOn(fs, "renameSync").mockImplementation(() => {
      refused++;
      throw Object.assign(new Error("EPERM: operation not permitted"), {
        code: "EPERM",
      });
    });
    try {
      expect(() =>
        writeCss(file, ".new{color:blue;}", fs.statSync(file).mtimeMs),
      ).toThrow("EPERM");
    } finally {
      spy.mockRestore();
    }

    expect(refused).toBe(10);
    expect(fs.readdirSync(cssCacheDir(file))).toEqual([]);
  });

  test("removes the temporary file when a rename fails for good", () => {
    const spy = vi.spyOn(fs, "renameSync").mockImplementation(() => {
      throw Object.assign(new Error("ENOSPC: no space left on device"), {
        code: "ENOSPC",
      });
    });
    try {
      expect(() =>
        writeCss(file, ".new{color:blue;}", fs.statSync(file).mtimeMs),
      ).toThrow("ENOSPC");
    } finally {
      spy.mockRestore();
    }

    expect(fs.readdirSync(cssCacheDir(file))).toEqual([]);
  });

  test("an older compile that finishes last does not replace a newer one", () => {
    // The file on disk is already the new version when the older run writes.
    edit("blue", 2000);
    writeCss(file, ".new{color:blue;}", fs.statSync(file).mtimeMs);
    writeCss(file, ".old{color:red;}", 1000 * 1000);

    expect(readCss(file, false, () => "")).toBe(".new{color:blue;}");
  });

  test("a source moved back in time gets its own CSS", async () => {
    vi.stubEnv("NODE_ENV", "production");
    edit("red", 2000);
    await compile(source("red"));
    for (const time of [3000, 4000, 5000]) {
      writeCss(file, `.t${time}{color:gray;}`, time * 1000);
    }
    // A copy that keeps its timestamp puts an older version back on disk.
    edit("blue", 1000);
    await compile(source("blue"));

    expect(css()).toContain("color:blue");
    expect(css()).not.toContain("color:red");
    expect(css()).not.toContain("color:gray");
  });

  test("older runs that finish after the current one do not remove its CSS", () => {
    const now = fs.statSync(file).mtimeMs;
    writeCss(file, ".current{color:blue;}", now);
    for (const age of [3, 2, 1]) {
      writeCss(file, `.old${age}{color:red;}`, now - age * 1000);
    }
    const compile = vi.fn(() => "");

    expect(readCss(file, false, compile)).toBe(".current{color:blue;}");
    expect(compile).not.toHaveBeenCalled();
    const kept = fs
      .readdirSync(cssCacheDir(file))
      .filter((name) => name.endsWith(".css"));
    expect(kept).toHaveLength(3);
  });

  test("in development the module also applies its CSS in a <style>", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const code = await compile(source("blue"));

    expect(code).toContain("data-kuma-ui-dev");
    expect(code).toContain("color:blue;");
  });

  test("in production the module does not apply a <style>", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const code = await compile(source("blue"));

    expect(code).not.toContain("data-kuma-ui-dev");
  });

  test("in development the stylesheet carries the generation the module waits for", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const code = await compile(source("blue"));
    const plain = readCss(file, false, () => "");
    const generation = generationOf(file, plain);

    expect(plain).not.toContain("data-kuma-ui-generation");
    expect(code).toContain(JSON.stringify(generation));
    expect(css()).toContain(`[data-kuma-ui-generation="${generation}"]`);
  });

  test("production reads no generation marker from a cache written in development", async () => {
    vi.stubEnv("NODE_ENV", "development");
    await compile(source("blue"));
    vi.stubEnv("NODE_ENV", "production");

    expect(css()).not.toContain("data-kuma-ui-generation");
  });

  test("a file whose styles are all removed removes its <style>", async () => {
    vi.stubEnv("NODE_ENV", "development");
    expect(await compile(unstyled)).not.toContain("data-kuma-ui-dev");

    await compile(source("red"));
    const code = await compile(unstyled);

    expect(code).toContain("data-kuma-ui-dev");
    expect(code).not.toContain("color:red");
  });

  test("keeps the previous CSS when the last styles are removed and the CSS loader runs first", async () => {
    vi.stubEnv("NODE_ENV", "development");
    await compile(source("red"));
    fs.writeFileSync(file, unstyled);
    fs.utimesSync(file, 2000, 2000);

    expect(css()).toContain("color:red");
  });

  test("compiles the file on disk when the CSS loader runs before the JS loader", async () => {
    await compile(source("red"));
    edit("blue", 2000);

    expect(css()).toContain("color:blue");
  });
});
