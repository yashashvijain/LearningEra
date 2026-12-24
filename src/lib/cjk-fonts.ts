const HREF =
  "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700&family=Noto+Sans+KR:wght@500;700&family=Noto+Sans+SC:wght@500;700&display=swap";

let ready: Promise<void> | null = null;

/** Loads the Japanese, Korean and Chinese font list (over 600 KB) without holding up the page.
 *  Until it arrives, the device's own fonts are used. Resolves once loaded, or if it fails. */
export function loadCjkFonts() {
  ready ??= new Promise<void>((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = HREF;
    link.onload = link.onerror = () => resolve();
    document.head.append(link);
  });
  return ready;
}
