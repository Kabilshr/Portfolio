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
  let sunTop = 0, moonTop = 0;
  let content: ReturnType<typeof bounds>[] = [];

  function measure() {
    width = sky.clientWidth;
    height = sky.clientHeight;
    sunRadius = sun.offsetWidth / 2;
    moonRadius = moon.offsetWidth / 2;
    const nav = document.querySelector(".site-nav")?.getBoundingClientRect();
    const ceiling = nav && nav.top < height / 2 ? nav.bottom + 18 : 16;
    sunTop = Math.max(height * 0.115, ceiling + sunRadius);
    moonTop = Math.max(height * 0.14, ceiling + moonRadius);
    // Tinted cards already shade their text. Dimming again erases the disc.
    content = Array.from(document.querySelectorAll<HTMLElement>(
      ".page-content :is(h1,h2,h3,h4,p,span,a,button)"
    )).filter(el => !el.closest(".card") && el.offsetWidth && el.offsetHeight).map(bounds);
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
    const minOpacity = disc === sun ? 0.36 : 0.1;
    disc.style.opacity = String(minOpacity + (1 - minOpacity) * Math.max(0, (clearance - radius) / 40));
  }

  function render(progress: number, scroll: number) {
    const t = Math.min(1, progress / 0.79);
    const rise = Math.max(0, (progress - 0.74) / 0.26);
    const inset = Math.max(sunRadius + 6, width * 0.032);
    // A parabola with a fixed sunrise and sunset, clearing the top navigation.
    const dawn = Math.sqrt(Math.max(0, height * 0.69 - sunTop));
    const dusk = Math.sqrt(Math.max(0, height * 0.86 - sunTop));
    place(sun, sunRadius, inset + (width - 2 * inset) * t, sunTop + (dawn * (1 - t) - dusk * t) ** 2, scroll);
    place(moon, moonRadius, width * (0.07 + 0.8 * rise),
      moonTop + (height * 0.83 - moonTop) * (1 - rise) ** 2, scroll);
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
