/// <reference types="node" />
import fs from "fs";
import path from "path";
import { createHash } from "crypto";

/**
 * Turbopack keeps one stylesheet module per source file and asks the CSS loader for its
 * content. The JS loader compiles the source it receives, so it writes the CSS here and
 * the CSS loader reads it, which keeps both sides on the same compile result.
 *
 * Each compile writes its own file, tagged with the modification time of the source it
 * compiled, so workers never overwrite each other. The CSS loader takes the version whose
 * tag matches the source on disk, not the one that finished last or has the largest
 * time, so a source moved back in time still gets its own CSS. A `latest` file changes
 * with every write and is what the CSS loader depends on.
 */

const KEPT_VERSIONS = 3;

const md5 = (value: string) => createHash("md5").update(value).digest("hex");

export const cssCacheDir = (id: string) =>
  path.join(process.cwd(), "node_modules", ".cache", "kuma-ui", md5(id));

export const latestFile = (id: string) => path.join(cssCacheDir(id), "latest");

const MAX_RENAME_ATTEMPTS = 10;
const BUSY_CODES = new Set(["EPERM", "EACCES", "EBUSY"]);

const sleep = (ms: number) =>
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

const writeAtomic = (file: string, content: string) => {
  const temp = `${file}.${process.pid}.${md5(`${Math.random()}`).slice(0, 8)}`;
  fs.writeFileSync(temp, content);
  for (let attempt = 1; ; attempt++) {
    try {
      fs.renameSync(temp, file);
      return;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (attempt >= MAX_RENAME_ATTEMPTS || !code || !BUSY_CODES.has(code)) {
        fs.rmSync(temp, { force: true });
        throw error;
      }
      sleep(attempt * 5);
    }
  }
};

type Version = { name: string; source: number; written: number };

/** The versions in the order they were written. */
const versions = (dir: string): Version[] => {
  let names: string[] = [];
  try {
    names = fs.readdirSync(dir).filter((name) => name.endsWith(".css"));
  } catch {
    return [];
  }
  return names
    .flatMap((name) => {
      try {
        const written = fs.statSync(path.join(dir, name)).mtimeMs;
        return [{ name, source: parseFloat(name), written }];
      } catch {
        return [];
      }
    })
    .sort((a, b) => a.written - b.written);
};

/** The version `readCss` uses: the last one written for the source on disk. */
const matching = (found: Version[], id: string) => {
  const sourceTime = fs.statSync(id).mtimeMs;
  return found.filter(({ source }) => source === sourceTime).pop();
};

export function writeCss(id: string, css: string, sourceTime: number) {
  const dir = cssCacheDir(id);
  fs.mkdirSync(dir, { recursive: true });
  const name = `${sourceTime}-${md5(css).slice(0, 8)}.css`;
  writeAtomic(path.join(dir, name), css);
  writeAtomic(latestFile(id), name);
  const found = versions(dir);
  const kept = new Set([name]);
  const match = matching(found, id);
  if (match) kept.add(match.name);
  const others = found.filter((version) => !kept.has(version.name));
  const room = Math.max(0, KEPT_VERSIONS - kept.size);
  for (const stale of others.slice(0, others.length - room)) {
    fs.rmSync(path.join(dir, stale.name), { force: true });
  }
}

const read = (dir: string, name: string) => {
  try {
    return fs.readFileSync(path.join(dir, name), "utf8");
  } catch {
    return undefined;
  }
};

/**
 * The CSS the JS loader wrote for the source on disk. Turbopack can run the CSS loader
 * before the JS loader in the same update; then `compile` gives the CSS for now, and the
 * write to `latest` runs the CSS loader again with the JS loader's result.
 *
 * In development the last different CSS written before it is kept as well: during HMR
 * the new CSS can arrive before the elements get their new class names, and the
 * previous CSS keeps the old class names styled until then, even when the current CSS
 * is empty.
 *
 * The cache holds the compiled CSS as is; `format` is applied to each version returned.
 */
export function readCss(
  id: string,
  withPrevious: boolean,
  compile: () => string,
  format: (css: string) => string = (css) => css,
) {
  const dir = cssCacheDir(id);
  const found = versions(dir);
  const match = matching(found, id);
  const current = (match && read(dir, match.name)) ?? compile();
  if (!withPrevious) return current && format(current);
  const previous = found
    .filter(({ name }) => name !== match?.name)
    .reverse()
    .map(({ name }) => read(dir, name))
    .find((css) => css && css !== current);
  return [previous, current]
    .filter((css): css is string => !!css)
    .map(format)
    .join("\n");
}
