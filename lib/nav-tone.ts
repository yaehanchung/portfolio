type Rgb = [number, number, number];
const ROWS = 48;
const COLS = 32;
const cache = new WeakMap<HTMLImageElement, Rgb[]>();

// Average colour of each horizontal band of a slide.
function bands(img: HTMLImageElement) {
  const known = cache.get(img);
  if (known) return known;
  if (!img.complete || !img.naturalWidth) return null;
  const canvas = document.createElement("canvas");
  canvas.width = COLS;
  canvas.height = ROWS;
  const pen = canvas.getContext("2d", { willReadFrequently: true })!;
  pen.imageSmoothingQuality = "high";
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, COLS, ROWS);
  pen.drawImage(img, 0, 0, COLS, ROWS);
  const { data } = pen.getImageData(0, 0, COLS, ROWS);
  const rows = Array.from({ length: ROWS }, (_, row): Rgb => {
    const sum: Rgb = [0, 0, 0];
    for (let col = 0; col < COLS; col++)
      for (let c = 0; c < 3; c++) sum[c] += data[(row * COLS + col) * 4 + c];
    return sum.map((v) => Math.round(v / COLS)) as Rgb;
  });
  cache.set(img, rows);
  return rows;
}

function colourUnder(header: HTMLElement, read: typeof bands): Rgb {
  const y = header.getBoundingClientRect().height / 2;
  for (const el of document.elementsFromPoint(innerWidth / 2, y)) {
    if (header.contains(el)) continue;
    // Only full-width slides count. Other pictures sit on a section colour.
    if (el instanceof HTMLImageElement) {
      const rows = el.matches(".cover, .gallery-image") && read(el);
      if (!rows) continue;
      const box = el.getBoundingClientRect();
      const row = Math.floor(((y - box.top) / box.height) * rows.length);
      return rows[Math.min(rows.length - 1, Math.max(0, row))];
    }
    const [r, g, b, alpha = 1] = (
      getComputedStyle(el).backgroundColor.match(/[\d.]+/g) || [0, 0, 0, 0]
    ).map(Number);
    if (alpha === 1) return [r, g, b];
  }
  return [255, 255, 255];
}

// Whichever of black and white has more contrast (WCAG luminance).
function needsWhite(colour: Rgb) {
  const [r, g, b] = colour.map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.179;
}

/** Keeps the fixed header readable: it takes the colour it is passing over. */
export function followTone(find: () => HTMLElement | null, read = bands) {
  let frame = 0;
  const paint = () => {
    frame = 0;
    const header = find();
    if (!header) return;
    const colour = colourUnder(header, read);
    header.style.setProperty("--nav-under", colour.join(" "));
    header.toggleAttribute("data-dark", needsWhite(colour));
  };
  const queue = () => {
    frame ||= requestAnimationFrame(paint);
  };
  const control = new AbortController();
  const { signal } = control;
  addEventListener("scroll", queue, { passive: true, signal });
  addEventListener("resize", queue, { signal });
  // Slides load late. Their load events reach the document only in capture.
  document.addEventListener("load", queue, { capture: true, signal });
  queue();
  return () => {
    control.abort();
    cancelAnimationFrame(frame);
  };
}
