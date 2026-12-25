import gsap from "gsap";

export const POINTER_MOTION = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

// Each layer has its own travel and easing time. These translations never
// write to the transforms used by the scroll timeline.
export function followPointer(sky: HTMLElement, halo: HTMLElement) {
  const layers = [
    { selector: ".clouds", travel: 52, duration: 1.1 },
    { selector: ".mist", travel: 28, duration: 1.6 },
    { selector: ".stars-far", travel: 12, duration: 1 },
    { selector: ".stars-near", travel: 32, duration: 0.65 },
  ].map(({ selector, travel, duration }) => {
    const layer = sky.querySelector(selector);
    const options = { duration, ease: "power2.out" };
    return {
      travel,
      x: gsap.quickTo(layer, "x", options),
      y: gsap.quickTo(layer, "y", options),
    };
  });

  const moveX = gsap.quickTo(halo, "x", { duration: 0.16, ease: "power2.out" });
  const moveY = gsap.quickTo(halo, "y", { duration: 0.16, ease: "power2.out" });

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    const x = (clientX / window.innerWidth) * 2 - 1;
    const y = (clientY / window.innerHeight) * 2 - 1;
    for (const layer of layers) {
      layer.x(x * layer.travel);
      layer.y(y * layer.travel * 0.45);
    }

    // Start at the pointer instead of flying in from the corner.
    const first = !halo.hasAttribute("data-visible");
    moveX(clientX, first ? clientX : undefined);
    moveY(clientY, first ? clientY : undefined);
    if (first) halo.setAttribute("data-visible", "");
  }

  function hover(event: PointerEvent) {
    if (event.pointerType !== "mouse") return reset();
    const target = event.target;
    halo.toggleAttribute("data-link", target instanceof Element && !!target.closest("a, button"));
  }

  function reset() {
    halo.removeAttribute("data-visible");
    for (const layer of layers) {
      layer.x(0);
      layer.y(0);
    }
  }

  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerover", hover);
  document.documentElement.addEventListener("pointerleave", reset);
  window.addEventListener("blur", reset);
  return () => {
    halo.removeAttribute("data-visible");
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerover", hover);
    document.documentElement.removeEventListener("pointerleave", reset);
    window.removeEventListener("blur", reset);
  };
}
