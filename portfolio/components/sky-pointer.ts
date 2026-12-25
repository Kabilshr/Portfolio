import gsap from "gsap";

export const POINTER_MOTION = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

// Shift the view opposite the viewer's head, with more travel in the foreground.
// Move wrappers independently of the vertical scroll transforms.
export function followPointer(sky: HTMLElement) {
  const layers = [
    { selector: ".clouds", travel: -10, duration: 1.25 },
    { selector: ".mist", travel: -18, duration: 0.95 },
    { selector: ".stars-far", travel: -0.75, duration: 2 },
    { selector: ".stars-near", travel: -2, duration: 1.6 },
    { selector: ".nearby", travel: -6, duration: 1.1 },
    { selector: ".rain", travel: -23, duration: 0.8 },
    { selector: ".fireflies", travel: -28, duration: 0.7 },
  ].map(({ selector, travel, duration }) => {
    const layer = sky.querySelector(selector);
    const options = { duration, ease: "power2.out" };
    return {
      travel,
      x: gsap.quickTo(layer, "x", options),
      y: gsap.quickTo(layer, "y", options),
    };
  });

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    const x = (clientX / window.innerWidth) * 2 - 1;
    const y = (clientY / window.innerHeight) * 2 - 1;
    for (const layer of layers) {
      layer.x(x * layer.travel);
      layer.y(y * layer.travel * 0.45);
    }
  }

  function reset() {
    for (const layer of layers) {
      layer.x(0);
      layer.y(0);
    }
  }

  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", reset);
  window.addEventListener("blur", reset);
  return () => {
    window.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", reset);
    window.removeEventListener("blur", reset);
  };
}
