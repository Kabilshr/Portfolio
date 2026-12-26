"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Moon from "./moon";
import { followPointer, POINTER_MOTION } from "./sky-pointer";
import { skyOrbits } from "./sky-orbits";
import { watchWeather } from "./sky-weather";
import "./sky.css";

gsap.registerPlugin(ScrollTrigger);
// A collapsing mobile address bar should not rebuild every scroll trigger.
ScrollTrigger.config({ ignoreMobileResize: true });

export default function ThemeController() {
  const sky = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sky.current) return watchWeather(sky.current);
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const orbits = skyOrbits(sky.current!);
      // One unit is the full scroll range. CSS supplies the dawn frame, including
      // before hydration. Each fade overlays the previous sky without rewriting it.
      const day = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          start: 0, end: "max", scrub: true,
          onRefresh: orbits.onRefresh, onUpdate: orbits.onUpdate,
        },
      });

      day
        .to(".daylight", { opacity: 1, duration: 0.26 }, 0)
        .to(".golden", { opacity: 1, duration: 0.22 }, 0.32)
        .to(".sunset", { opacity: 1, duration: 0.18 }, 0.54)
        .to(".night, .mountain-shadow", { opacity: 1, duration: 0.22 }, 0.78)
        .to(".overcast-night", { opacity: 1, duration: 0.26 }, 0.74)
        .to(".cloud-bank", { opacity: 0.42, duration: 0.28 }, 0.67)
        .to(".stars", { opacity: 1, duration: 0.23 }, 0.73)
        .to(".valley", { opacity: 1, duration: 0.16 }, 0.14)
        .to(".valley-day", { opacity: 0, duration: 0.23 }, 0.62)
        .to(".valley-lights", { opacity: 1, duration: 0.23 }, 0.62)
        .set(".fireflies", { display: "block" }, 0.7)
        .to(".fireflies", { opacity: 1, duration: 0.19 }, 0.7)
        .fromTo(".fireflies", { yPercent: 28 }, { yPercent: 0, duration: 0.3 }, 0.7)
        .to(".intro-shade", { opacity: 0, duration: 0.12 }, 0.04)
        .to(".sky-shade", { opacity: 1, duration: 0.16 }, 0)
        .to(".sky-shade", { opacity: 0.35, duration: 0.22 }, 0.78);

      // Let the browser move the landscape in sync with touch scrolling.
      // Older browsers share the same travel distances via ScrollTrigger.
      if (!CSS.supports("animation-timeline: scroll(root block)")) {
        const terrain = sky.current!.querySelectorAll<HTMLElement>(".peaks, .hills, .foothills, .valley");
        for (const layer of terrain) {
          const travel = getComputedStyle(layer).getPropertyValue("--travel");
          day.to(layer, { yPercent: parseFloat(travel), duration: 1 }, 0);
        }
      }

      // Text can finish reflowing after ScrollTrigger's window resize pass.
      const page = document.querySelector(".page-content");
      const observer = new ResizeObserver(() => day.scrollTrigger?.refresh());
      if (page) observer.observe(page);
      return () => {
        observer.disconnect();
        orbits.reset();
      };
    }, sky);

    media.add(POINTER_MOTION, () => {
      if (sky.current) return followPointer(sky.current);
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={sky} aria-hidden="true" className="sky">
      <div className="daylight" />
      <div className="golden" />
      <div className="sunset" />
      <div className="night" />
      <div className="stars">
        <div className="stars-far" />
        <div className="stars-near" />
      </div>
      <div className="moon-orbit"><Moon /></div>
      <div className="overcast"><div className="overcast-night" /></div>
      <div className="sun-orbit"><div className="sun" /></div>
      <div className="cloud-bank"><div className="clouds" /></div>
      <div className="peaks" />
      <div className="cloud-bank"><div className="mist" /></div>
      <div className="hills" />
      <div className="mountain-shadow" />
      <div className="nearby">
        <div className="foothills" />
        <div className="valley">
          <div className="valley-day" />
          <div className="valley-lights" />
          <div className="dharahara" />
          <div className="taleju" />
          <div className="swayambhu" />
        </div>
      </div>
      <div className="rain" />
      <div className="sky-shade" />
      <div className="intro-shade" />
      <div className="fireflies">
        {Array.from({ length: 6 }, (_, i) => <span key={i} />)}
      </div>
    </div>
  );
}
