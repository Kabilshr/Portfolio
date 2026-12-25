"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./sky.css";

gsap.registerPlugin(ScrollTrigger);

export default function ThemeController() {
  const sky = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // One unit is the full scroll range. CSS supplies the dawn frame, including
      // before hydration. Each fade overlays the previous sky without rewriting it.
      const day = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });

      day
        .to(".daylight", { opacity: 1, duration: 0.26 }, 0)
        .to(".golden", { opacity: 1, duration: 0.22 }, 0.32)
        .to(".sunset", { opacity: 1, duration: 0.18 }, 0.54)
        .to(".night", { opacity: 1, duration: 0.22 }, 0.78)
        .to(".stars", { opacity: 1, duration: 0.27 }, 0.73)
        // Move relative to the sky, so resizing keeps the same point on the arc.
        .to(".sun-orbit", { xPercent: 100, duration: 0.8 }, 0)
        .to(".sun-orbit", { yPercent: -55, ease: "power1.out", duration: 0.38 }, 0)
        .to(".sun-orbit", { yPercent: 22, ease: "power1.in", duration: 0.42 }, 0.38)
        .to(".moon-orbit", { yPercent: -69, ease: "power1.out", duration: 0.23 }, 0.77)
        .to(".moon-orbit", { opacity: 1, duration: 0.13 }, 0.77)
        .to(".peaks", { yPercent: -8, duration: 1 }, 0)
        .to(".hills", { yPercent: -20, duration: 1 }, 0)
        .to(".foothills", { yPercent: -38, duration: 1 }, 0)
        .to(".sky-shade", { opacity: 1, duration: 0.16 }, 0);
    }, sky);

    return () => media.revert();
  }, []);

  return (
    <div ref={sky} aria-hidden="true" className="sky">
      <div className="daylight" />
      <div className="golden" />
      <div className="sunset" />
      <div className="night" />
      <div className="stars" />
      <div className="sun-orbit"><div className="sun" /></div>
      <div className="moon-orbit"><div className="moon" /></div>
      <div className="peaks" />
      <div className="hills" />
      <div className="foothills" />
      <div className="sky-shade" />
    </div>
  );
}
