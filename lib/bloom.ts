function bloomPoint(surface: HTMLElement, event: MouseEvent) {
  const rect = surface.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

export function followBloom(event: PointerEvent) {
  if (!event.isPrimary || event.pointerType === "touch") return;
  const card = event.currentTarget as HTMLElement;
  const { x, y } = bloomPoint(card, event);
  card.style.setProperty("--bloom-x", x + "px");
  card.style.setProperty("--bloom-y", y + "px");
}

export function bindColorBloom(button: HTMLButtonElement, signal: AbortSignal) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let stroke: {
    id: number;
    x: number;
    y: number;
    curve: string;
    ink?: SVGSVGElement;
    halo?: SVGPathElement;
    path?: SVGPathElement;
  } | null = null;
  let bloom: HTMLSpanElement | undefined;

  function spread(x: number, y: number) {
    bloom?.remove();
    bloom = document.createElement("span");
    bloom.className = "bloom-pulse";
    bloom.setAttribute("aria-hidden", "true");
    const size = Math.min(button.clientWidth, button.clientHeight) * 1.5;
    Object.assign(bloom.style, {
      width: size + "px",
      height: size + "px",
      left: x - size / 2 + "px",
      top: y - size / 2 + "px",
    });
    button.append(bloom);
    const layer = bloom;
    const frames = reducedMotion.matches
      ? [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }]
      : [
          { opacity: 0, transform: "scale(.24)" },
          { opacity: 1, offset: 0.2 },
          { opacity: 0.85, offset: 0.65 },
          { opacity: 0, transform: "scale(1)" },
        ];
    const fade = layer.animate(frames, {
      duration: reducedMotion.matches ? 320 : 1400,
      easing: "ease-out",
    });
    fade.onfinish = fade.oncancel = () => layer.remove();
  }

  button.addEventListener(
    "pointerdown",
    (event) => {
      if (stroke || !event.isPrimary || event.button !== 0) return;
      const { x, y } = bloomPoint(button, event);
      button.setPointerCapture(event.pointerId);
      stroke = { id: event.pointerId, x, y, curve: `M ${x} ${y}` };
    },
    { signal },
  );

  button.addEventListener(
    "pointermove",
    (event) => {
      if (stroke?.id !== event.pointerId) return;
      const { x, y } = bloomPoint(button, event);
      if (Math.hypot(x - stroke.x, y - stroke.y) < 3) return;

      if (!stroke.ink) {
        const namespace = "http://www.w3.org/2000/svg";
        const ink = document.createElementNS(namespace, "svg");
        const halo = document.createElementNS(namespace, "path");
        const path = document.createElementNS(namespace, "path");
        const brushWidth =
          Math.min(button.clientWidth, button.clientHeight) * 0.14;
        ink.classList.add("bloom-ink");
        ink.style.setProperty("--brush-width", brushWidth + "px");
        ink.setAttribute("aria-hidden", "true");
        halo.classList.add("bloom-halo");
        ink.append(halo, path);
        button.append(ink);
        Object.assign(stroke, { ink, halo, path });
      }

      stroke.curve += ` Q ${stroke.x} ${stroke.y} ${(stroke.x + x) / 2} ${(stroke.y + y) / 2}`;
      const curve = stroke.curve + ` L ${x} ${y}`;
      stroke.path!.setAttribute("d", curve);
      stroke.halo!.setAttribute("d", curve);
      Object.assign(stroke, { x, y });
    },
    { signal },
  );

  function endStroke(event: PointerEvent) {
    if (stroke?.id !== event.pointerId) return;
    const { ink, x, y } = stroke;
    stroke = null;
    if (ink) {
      const fade = ink.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: reducedMotion.matches ? 240 : 950,
        easing: "ease-out",
      });
      fade.onfinish = fade.oncancel = () => ink.remove();
    } else if (event.type === "pointerup") {
      spread(x, y);
    }
  }

  button.addEventListener("pointerup", endStroke, { signal });
  button.addEventListener("pointercancel", endStroke, { signal });
  button.addEventListener("lostpointercapture", endStroke, { signal });
  button.addEventListener(
    "click",
    (event) => {
      if (event.detail === 0)
        spread(button.clientWidth / 2, button.clientHeight / 2);
    },
    { signal },
  );
}
