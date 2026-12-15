/**
 * Runs in the browser during development, injected into each module by the loader.
 *
 * In client components the new class names can render before the updated stylesheet
 * loads. Until the stylesheet carries this version's generation marker, the module puts
 * its CSS in a `<style>` of its own, then removes it. An empty `css` removes the module's
 * `<style>`.
 */
export function applyDevStyle(key: string, generation: string, css: string) {
  if (typeof document === "undefined") return;
  const attribute = "data-kuma-ui-dev";
  const current = document.querySelector<HTMLStyleElement>(
    `style[${attribute}="${key}"]`,
  );
  if (!css) {
    current?.remove();
    return;
  }

  const marker = `[data-kuma-ui-generation="${generation}"]`;
  const hasMarker = (rules: CSSRuleList): boolean =>
    Array.from(rules).some((rule) => {
      if ("selectorText" in rule) {
        return (rule as CSSStyleRule).selectorText.includes(marker);
      }
      return (
        "cssRules" in rule && hasMarker((rule as CSSGroupingRule).cssRules)
      );
    });
  const landed = () => {
    const devSheets = new Set(
      Array.from(
        document.querySelectorAll<HTMLStyleElement>(`style[${attribute}]`),
        (style) => style.sheet,
      ),
    );
    return Array.from(document.styleSheets).some((sheet) => {
      if (sheet.disabled || devSheets.has(sheet)) return false;
      try {
        return hasMarker(sheet.cssRules);
      } catch {
        return false;
      }
    });
  };
  if (landed()) {
    current?.remove();
    return;
  }

  const style = current ?? document.createElement("style");
  style.setAttribute(attribute, key);
  style.dataset.generation = generation;
  style.textContent = css;
  if (!current) document.head.appendChild(style);

  const stop = () => {
    observer.disconnect();
    document.removeEventListener("load", settle, true);
  };
  const settle = () => {
    if (!style.isConnected || style.dataset.generation !== generation) {
      return stop();
    }
    if (!landed()) return;
    style.remove();
    stop();
  };
  const observer = new MutationObserver(settle);
  observer.observe(document.head, {
    childList: true,
    subtree: true,
    attributes: true,
  });
  document.addEventListener("load", settle, true);
}
