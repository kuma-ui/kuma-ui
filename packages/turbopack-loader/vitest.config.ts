import { mergeConfig } from "vitest/config";
import { configShared } from "../../vitest.shared";

export default mergeConfig(configShared, {
  // tsup replaces __ESM__ at build time; the tests run the ESM sources.
  define: { __ESM__: "true" },
});
