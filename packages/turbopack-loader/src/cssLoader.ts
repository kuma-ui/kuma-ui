import fs from "fs";
import path from "path";
import type { LoaderContext } from "webpack";
import { compileSync } from "@kuma-ui/compiler";
import { applyUserTheme } from "./theme";
import { latestFile, readCss } from "./cssCache";

type Options = {
  config?: string;
  wasm?: boolean;
};

export default function cssLoader(this: LoaderContext<Options>, src: string) {
  try {
    const params = new URLSearchParams(this.resourceQuery);
    const file = params.get("file");
    if (file) {
      // Turbopack: the CSS the JS loader compiled for the file named by the query.
      const id = path.resolve(path.dirname(this.resourcePath), file);
      this.addDependency(id);
      this.addDependency(latestFile(id));
      const css = readCss(id, process.env.NODE_ENV === "development", () => {
        const { config, wasm } = this.getOptions() ?? {};
        applyUserTheme(this, config);
        const code = fs.readFileSync(id, "utf8");
        return compileSync({ code, id, wasm })?.css ?? "";
      });
      this.callback(undefined, `${src}\n${css}`);
      return;
    }
    this.callback(undefined, src);
  } catch (error) {
    this.callback(error as Error);
  }
}
