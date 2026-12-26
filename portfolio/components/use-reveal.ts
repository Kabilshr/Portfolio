import { useEffect, type RefObject } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

// Trigger once, then let the browser interpolate opacity and transform.
// Content stays visible before hydration and with reduced motion.
export function useReveal(ref: RefObject<HTMLElement | null>, kind: "project" | "about" | "contact") {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const contact = kind === "contact";
      const nodes = contact ? Array.from(element.querySelectorAll(".card")) : [element];
      const animations = nodes.map((node, i) => {
        const animation = node.animate([
          { opacity: 0, transform: contact ? "translateY(20px) scale(.8)" : `translateY(40px) scale(${kind === "project" ? .98 : 1})` },
          { opacity: 1, transform: "none" },
        ], {
          duration: kind === "about" ? 1200 : 800,
          delay: i * 200,
          easing: contact ? "cubic-bezier(.18,.89,.32,1.28)" : "cubic-bezier(.22,1,.36,1)",
          fill: "backwards",
        });
        animation.pause();
        return animation;
      });

      ScrollTrigger.create({
        trigger: element,
        start: kind === "project" ? "top 95%" : contact ? "top 80%" : "top 85%",
        once: true,
        onEnter: () => animations.forEach(animation => animation.play()),
      });
      return () => animations.forEach(animation => animation.cancel());
    });
    return () => media.revert();
  }, [ref, kind]);
}
