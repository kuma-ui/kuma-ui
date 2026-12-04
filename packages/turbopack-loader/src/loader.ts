import path from "path";
import fs from "fs";
import type { RawLoaderDefinitionFunction } from "webpack";
import { compileSync } from "@kuma-ui/compiler";
import { applyUserTheme } from "./theme";
import { TURBOPACK_CSS_PATH } from "./index";
import { cssCacheDir, writeCss } from "./cssCache";
import { applyDevStyle } from "./devStyle";
import { generationOf, moduleKey } from "./generation";

type Options = { config?: string; wasm?: boolean };

const kumaUiLoader: RawLoaderDefinitionFunction<Options> = function (
  source: Buffer,
) {
  // tell Webpack this loader is async
  const callback = this.async();
  const id = this.resourcePath;
  const options = this.getOptions();
  const { config, wasm } = options;
  applyUserTheme(this, config);

  if (
    id.includes("/node_modules/") ||
    id.includes("@kuma-ui/core") ||
    !/\.(t|j)(s|sx)?$/.test(id)
  ) {
    callback(null, source);
    return;
  }

  // The version of the source this run compiles, taken before compiling: a run that
  // finishes after a newer edit must not label its CSS with that edit's time.
  const sourceTime = fs.statSync(id).mtimeMs;
  const result = compileSync({ code: source.toString(), id, wasm });
  const dev = process.env.NODE_ENV === "development";
  // A file that had CSS before and has none now removes its `<style>`.
  const removeDevStyle =
    dev && fs.existsSync(cssCacheDir(id)) ? devStyle(id, "") : "";
  if (!result || !result.code) {
    callback(
      null,
      removeDevStyle ? `${source.toString()}${removeDevStyle}` : source,
    );
    return;
  }

  const css = result.css || "";

  if (css) {
    writeCss(id, css, sourceTime);
    const cssPath = toRelativeSpecifier(path.dirname(id), TURBOPACK_CSS_PATH);
    const params = new URLSearchParams({
      file: toRelativeSpecifier(path.dirname(TURBOPACK_CSS_PATH), id),
    });
    callback(
      null,
      `${result.code}\nimport ${JSON.stringify(`${cssPath}?${params.toString()}`)};${dev ? devStyle(id, css) : ""}`,
    );
    return;
  }
  callback(null, `${result.code}${removeDevStyle}`);
};

export default kumaUiLoader;

/** In development, the module also runs `applyDevStyle` with its CSS. */
function devStyle(id: string, css: string) {
  const args = [moduleKey(id), css ? generationOf(id, css) : "", css];
  return `\n(${applyDevStyle.toString()})(${args.map((arg) => JSON.stringify(arg)).join(", ")});\n`;
}

function toRelativeSpecifier(fromDir: string, to: string) {
  const relative = path.relative(fromDir, to).split(path.sep).join("/");
  return /^\.\.?\//.test(relative) ? relative : `./${relative}`;
}
