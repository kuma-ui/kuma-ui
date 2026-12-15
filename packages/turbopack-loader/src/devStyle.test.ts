// @vitest-environment jsdom
import { afterEach, describe, expect, test, vi } from "vitest";
import { applyDevStyle } from "./devStyle";

const devStyles = () => document.querySelectorAll("style[data-kuma-ui-dev]");

// Stands in for the stylesheet Turbopack updates, carrying the generation marker.
const stylesheet = (css: string, generation?: string) => {
  const style = document.createElement("style");
  style.textContent = generation
    ? `${css}\n[data-kuma-ui-generation="${generation}"]{--kuma-ui-generation:1}`
    : css;
  document.head.appendChild(style);
};

const settled = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("applyDevStyle", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.head.innerHTML = "";
  });

  test("adds nothing when the stylesheet already has this generation", () => {
    stylesheet(".a{color:red;}", "page-1");

    applyDevStyle("page", "page-1", ".a{color:red;}");

    expect(devStyles()).toHaveLength(0);
  });

  test("stays until this generation's marker arrives, not just the same selectors", async () => {
    const css = ".a{color:red;}@media (min-width:768px){.a{color:blue;}}";
    applyDevStyle("page", "page-1", css);

    stylesheet(".a{color:red;}");
    await settled();
    expect(devStyles()).toHaveLength(1);

    stylesheet(css, "page-1");
    await settled();
    expect(devStyles()).toHaveLength(0);
  });

  test("a newer generation keeps its <style> until its own marker arrives", async () => {
    applyDevStyle("page", "page-1", ".a{color:red;}");
    applyDevStyle("page", "page-2", ".b{color:blue;}");

    stylesheet(".a{color:red;}", "page-1");
    await settled();
    expect(devStyles()).toHaveLength(1);
    expect(devStyles()[0].textContent).toBe(".b{color:blue;}");

    stylesheet(".b{color:blue;}", "page-2");
    await settled();
    expect(devStyles()).toHaveLength(0);
  });

  test("removing all CSS while waiting removes the <style> and stops watching", async () => {
    const disconnect = vi.spyOn(MutationObserver.prototype, "disconnect");
    applyDevStyle("page", "page-1", ".a{color:red;}");

    applyDevStyle("page", "", "");
    await settled();

    expect(devStyles()).toHaveLength(0);
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  test("finds the marker in a selector list inside a grouping rule", async () => {
    applyDevStyle("one", "one-1", ".a{color:red;}");
    applyDevStyle("two", "two-1", ".b{color:blue;}");

    stylesheet(
      '@media all{[data-kuma-ui-generation="one-1"],[data-kuma-ui-generation="two-1"]{--kuma-ui-generation:1}}',
    );
    await settled();

    expect(devStyles()).toHaveLength(0);
  });

  test("ignores the marker in a disabled stylesheet", async () => {
    applyDevStyle("page", "page-1", ".a{color:red;}");

    stylesheet(".a{color:red;}", "page-1");
    const sheet = document.styleSheets[document.styleSheets.length - 1];
    sheet.disabled = true;
    await settled();

    expect(devStyles()).toHaveLength(1);
  });

  test("each module has its own <style>", () => {
    applyDevStyle("one", "one-1", ".a{color:red;}");
    applyDevStyle("two", "two-1", ".b{color:blue;}");

    expect(devStyles()).toHaveLength(2);
  });
});
