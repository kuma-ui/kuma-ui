import { createHash } from "crypto";

const md5 = (value: string) =>
  createHash("md5").update(value).digest("hex").slice(0, 8);

/** Identifies a source file in the browser, for `applyDevStyle`. */
export const moduleKey = (id: string) => md5(id);

/** Identifies one version of a source file's CSS. */
export const generationOf = (id: string, css: string) =>
  `${moduleKey(id)}-${md5(css)}`;

/**
 * In development the stylesheet carries this rule after each version's CSS, so the
 * browser can tell when that version has arrived.
 */
export const withGenerationMarker = (id: string, css: string) =>
  `${css}\n[data-kuma-ui-generation="${generationOf(id, css)}"]{--kuma-ui-generation:1}`;
