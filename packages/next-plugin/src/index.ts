import path from "path";
import type { NextConfig } from "next";
import browserslist from "browserslist";
import { type Configuration, type RuleSetRule } from "webpack";
import {
  LOADER_PATH,
  CSS_LOADER_PATH,
  TURBOPACK_CSS_PATH,
} from "@kuma-ui/turbopack-loader";
import KumaUIWebpackPlugin, {
  findUserConfig,
  getUserTheme,
} from "@kuma-ui/webpack-plugin";
import { lazyPostCSS } from "next/dist/build/webpack/config/blocks/css/index.js";
import { getGlobalCssLoader } from "next/dist/build/webpack/config/blocks/css/loaders/index.js";
import type { ConfigurationContext } from "next/dist/build/webpack/config/utils.js";

/** 
This config sets destination directory for generated CSS files which is a temporary workaround to enable HMR in Next.js client components.
Do not document this option as it will be removed once the issue is fixed.
NOTE: Any emitted CSS files under ./next directory will be ignored by Next.js. Thus, we need to emit CSS files under some other directory.
*/
type KumaConfig = ConstructorParameters<typeof KumaUIWebpackPlugin>[0];

const getSupportedBrowsers = (dir: string, isDevelopment: boolean) => {
  try {
    return browserslist.loadConfig({
      path: dir,
      env: isDevelopment ? "development" : "production",
    });
    // eslint-disable-next-line no-empty -- FIXME
  } catch {}
  return undefined;
};

function isRuleSetRuleWithOneOf(
  value: unknown,
): value is RuleSetRule & { oneOf: RuleSetRule[] } {
  return (
    typeof value === "object" &&
    value !== null &&
    "oneOf" in (value as Record<string, unknown>) &&
    Array.isArray((value as { oneOf?: unknown }).oneOf)
  );
}

type TurbopackLoaderItem = {
  loader: string;
  options?: Record<string, unknown>;
};

type TurbopackLoader = string | TurbopackLoaderItem;

type TurbopackRule = {
  loaders?: TurbopackLoader[];
  as?: string;
  type?: string;
  condition?: unknown;
};

// Next.js 15.3 accepts a loader list, a rule, or a map of conditions to rules.
// Next.js 16 also accepts a list of rules with `condition`.
type TurbopackRuleValue =
  | TurbopackLoader[]
  | TurbopackRule
  | TurbopackRule[]
  | { [condition: string]: TurbopackRuleValue };

// `turbopack` and `compiler.define` are missing from the NextConfig type of older Next.js versions.
type TurbopackNextConfig = {
  turbopack?: { rules?: Record<string, TurbopackRuleValue> };
  compiler?: { define?: Record<string, string | number | boolean> };
};

const isRule = (value: unknown): value is TurbopackRule =>
  typeof value === "object" &&
  value !== null &&
  ["loaders", "as", "type", "condition"].some((key) => key in value);

// Kuma UI must see the original source. Loaders in one list run from last to first,
// and separate rules run in the order they are listed.
const addRule = (
  existing: TurbopackRuleValue | undefined,
  rule: TurbopackRule,
): TurbopackRuleValue => {
  if (!existing) return rule;
  const loaders = rule.loaders ?? [];
  if (Array.isArray(existing)) {
    return existing.some(isRule)
      ? [rule, ...(existing as TurbopackRule[])]
      : { loaders: [...(existing as TurbopackLoader[]), ...loaders] };
  }
  if (isRule(existing)) {
    // A Next.js 16 `condition` must not narrow where Kuma UI runs.
    return existing.condition !== undefined
      ? [rule, existing]
      : { ...existing, loaders: [...(existing.loaders ?? []), ...loaders] };
  }
  // A Next.js 15 condition map picks the first matching branch, and `default` always matches.
  const branches = Object.entries(existing).map(
    ([condition, value]) => [condition, addRule(value, rule)] as const,
  );
  return Object.fromEntries(
    "default" in existing ? branches : [...branches, ["default", rule]],
  );
};

const turbopackConfig = (
  nextConfig: NextConfig,
  kumaUiConfig: KumaConfig,
): NextConfig => {
  // Next.js sets TURBOPACK before it loads the config, including when Turbopack is the default.
  // The top-level `turbopack` option needs Next.js 15.3 or later.
  if (!process.env.TURBOPACK) return {};

  const { turbopack, compiler } = nextConfig as TurbopackNextConfig;
  const config = findUserConfig();
  // Turbopack rejects `undefined` in loader options.
  const options = JSON.parse(
    JSON.stringify({ config, wasm: kumaUiConfig?.wasm }),
  ) as Record<string, unknown>;
  const rules: Record<string, TurbopackRuleValue> = { ...turbopack?.rules };
  for (const glob of ["*.js", "*.jsx", "*.mjs", "*.ts", "*.tsx"]) {
    rules[glob] = addRule(rules[glob], {
      loaders: [{ loader: LOADER_PATH, options }],
    });
  }
  // The loader imports this file with `?file=...`, and the CSS loader returns that file's CSS.
  const cssGlob = path.basename(TURBOPACK_CSS_PATH);
  rules[cssGlob] = addRule(rules[cssGlob], {
    loaders: [{ loader: CSS_LOADER_PATH, options }],
    as: "*.css",
  });

  const userTheme = config ? getUserTheme(config) : undefined;

  const result: TurbopackNextConfig = {
    turbopack: { ...turbopack, rules },
    ...(userTheme
      ? {
          compiler: {
            ...compiler,
            define: {
              ...compiler?.define,
              // Next.js accepts only primitives here, so @kuma-ui/sheet parses the string.
              "globalThis.__KUMA_USER_THEME__": JSON.stringify(userTheme),
            },
          },
        }
      : undefined),
  };
  return result as NextConfig;
};

const kumaUiConfig = (
  nextConfig: NextConfig,
  kumaUiConfig: KumaConfig = {},
): NextConfig => {
  return {
    ...turbopackConfig(nextConfig, kumaUiConfig),
    webpack(config: Configuration & ConfigurationContext, options) {
      const { dir, dev, isServer } = options;

      const cssRuleWithOneOf = config.module?.rules?.find(
        (rule): rule is RuleSetRule & { oneOf: RuleSetRule[] } => {
          if (!isRuleSetRuleWithOneOf(rule)) return false;

          return rule.oneOf.some((r) => {
            if (typeof r !== "object" || r === null) return false;
            if (!("test" in r)) return false;
            return r.test instanceof RegExp && r.test.test("filename.css");
          });
        },
      );

      const cssRules = cssRuleWithOneOf?.oneOf;

      cssRules?.push({
        test: /.css$/i,
        sideEffects: true,
        use: getGlobalCssLoader(
          {
            assetPrefix: config.assetPrefix,
            isClient: !isServer,
            isServer,
            isDevelopment: dev,
            experimental: {},
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- FIXME
            future: nextConfig.future || {},
          } as ConfigurationContext,
          () => lazyPostCSS(dir, getSupportedBrowsers(dir, dev), undefined),
          [],
        ),
      });

      config.plugins?.push(
        new KumaUIWebpackPlugin({
          outputDir: kumaUiConfig?.outputDir,
          wasm: kumaUiConfig?.wasm,
        }),
      );
      if (typeof nextConfig.webpack === "function") {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return -- FIXME
        return nextConfig.webpack(config, options);
      }
      return config;
    },
  };
};

export const withKumaUI = (
  nextConfig: NextConfig,
  kumaConfig: KumaConfig = {},
) => {
  return Object.assign({}, nextConfig, kumaUiConfig(nextConfig, kumaConfig));
};
