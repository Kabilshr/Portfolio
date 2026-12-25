import type { ScrollTrigger } from "gsap/ScrollTrigger";

// Use layout coordinates so the cards' own reveal animations can't move the path.
function bounds(node: HTMLElement) {
  let left = 0, top = 0;
  for (let el: HTMLElement | null = node; el; el = el.offsetParent as HTMLElement | null) {
    left += el.offsetLeft;
    top += el.offsetTop;
  }
  const padding = node.matches("a, button") ? parseFloat(getComputedStyle(node).paddingLeft) : 0;
  return { left: left + padding, top, right: left + node.offsetWidth - padding, bottom: top + node.offsetHeight };
}

export function skyOrbits(sky: HTMLElement) {
  const sun = sky.querySelector<HTMLElement>(".sun-orbit")!;
  const moon = sky.querySelector<HTMLElement>(".moon-orbit")!;
  let width = 0, height = 0, sunRadius = 0, moonRadius = 0;
  let content: ReturnType<typeof bounds>[] = [];

  function measure() {
    width = sky.clientWidth;
    height = sky.clientHeight;
    sunRadius = sun.offsetWidth / 2;
    moonRadius = moon.offsetWidth / 2;
    content = Array.from(document.querySelectorAll<HTMLElement>(
      ".page-content :is(h1,h2,h3,h4,p,span,a,button)"
    )).filter(el => el.offsetWidth && el.offsetHeight).map(bounds);
  }

  // Both rise in the east (left). Fade the light as the disc passes behind
  // the foreground. Only read layout on refresh, never in the scroll loop.
  function place(disc: HTMLElement, radius: number, x: number, y: number, scroll: number) {
    disc.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (y - radius > height * 0.77) {
      disc.style.opacity = "0";
      return;
    }
    const pageY = y + scroll;
    const margin = radius + 40;
    let clearance = margin;
    for (const { left, top, right, bottom } of content) {
      if (pageY < top - margin || pageY > bottom + margin) continue;
      const dx = Math.max(0, left - x, x - right);
      const dy = Math.max(0, top - pageY, pageY - bottom);
      clearance = Math.min(clearance, Math.hypot(dx, dy));
    }
    disc.style.opacity = String(0.1 + 0.9 * Math.max(0, (clearance - radius) / 40));
  }

  function render(progress: number, scroll: number) {
    const t = Math.min(1, progress / 0.79);
    const rise = Math.max(0, (progress - 0.74) / 0.26);
    const inset = Math.max(sunRadius + 6, width * 0.032);
    place(sun, sunRadius, inset + (width - 2 * inset) * t,
      height * (0.69 + 0.17 * t - 2.63 * t * (1 - t)), scroll);
    place(moon, moonRadius, width * (0.07 + 0.8 * rise),
      height * (0.83 - 0.69 * rise * (2 - rise)), scroll);
  }

  return {
    onRefresh(trigger: ScrollTrigger) {
      measure();
      render(trigger.progress, trigger.scroll());
    },
    onUpdate(trigger: ScrollTrigger) {
      render(trigger.progress, trigger.scroll());
    },
    reset() {
      sun.removeAttribute("style");
      moon.removeAttribute("style");
    },
  };
}
