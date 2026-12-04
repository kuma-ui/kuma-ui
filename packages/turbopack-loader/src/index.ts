import path from "path";
import { fileURLToPath } from "node:url";

// tsup will replace __ESM__ with true during ESM build and false during CJS build when bundling.
declare const __ESM__: boolean;

const _filename = __ESM__ ? fileURLToPath(import.meta.url) : __filename;
const _dirname = __ESM__ ? path.dirname(_filename) : __dirname;

// Turbopack matches rules by file name, so its file gets a name no app would use.
export const TURBOPACK_CSS_PATH = path.join(
  _dirname,
  "..",
  "assets",
  "__kuma-ui__.css",
);

export const LOADER_PATH = path.join(_dirname, "loader.js");
export const CSS_LOADER_PATH = path.join(_dirname, "cssLoader.js");
