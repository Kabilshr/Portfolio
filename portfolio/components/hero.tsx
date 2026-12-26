"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Button from "./button";
import gsap from "gsap";
import { POINTER_MOTION } from "./sky-pointer";

const PORTRAIT_MEDIA = "(min-width: 48rem) and (not ((pointer: coarse) and (height < 32rem)))";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const cardWrapperRef = useRef<HTMLDivElement>(null);
  const cardInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Entry Reveal Animations
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2 },
        window.matchMedia(PORTRAIT_MEDIA).matches ? 0.3 : 0
      );

      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 1.0 },
        "-=0.9"
      );

      tl.fromTo(
        buttonsRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.8"
      );
    });

    media.add(`${PORTRAIT_MEDIA} and (prefers-reduced-motion: no-preference)`, () => {
      gsap.fromTo(
        cardWrapperRef.current,
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.5 }
      );
    });

    // Keep tilt independent of the entry and floating transforms.
    media.add(`${PORTRAIT_MEDIA} and ${POINTER_MOTION}`, () => {
      const hero = sectionRef.current;
      const card = cardInnerRef.current;
      if (!hero || !card) return;

      const options = { duration: 0.8, ease: "power2.out" };
      const x = gsap.quickTo(card, "x", options);
      const y = gsap.quickTo(card, "y", options);
      const tiltX = gsap.quickTo(card, "rotationX", options);
      const tiltY = gsap.quickTo(card, "rotationY", options);

      function pose(dx: number, dy: number) {
        x(dx * 5);
        y(dy * 5);
        tiltX(-dy * 3);
        tiltY(dx * 3);
      }

      function move(event: PointerEvent) {
        if (event.pointerType !== "mouse") return;
        pose(event.clientX / window.innerWidth - 0.5, event.clientY / window.innerHeight - 0.5);
      }

      const reset = () => pose(0, 0);
      hero.addEventListener("pointermove", move);
      hero.addEventListener("pointerleave", reset);
      window.addEventListener("blur", reset);
      return () => {
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", reset);
        window.removeEventListener("blur", reset);
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section 
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-screen max-md:min-h-[95svh] max-md:pb-[max(5rem,15svh)] md:py-22 flex items-center px-6 sm:px-12 lg:px-24 overflow-hidden font-sans"
    >
      {/* Background Decor handled by Controller */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 md:gap-16 lg:gap-20 xl:gap-24 items-center relative z-2">
        
        {/* Left Content Block */}
        <div className="hero-copy md:col-span-7 flex flex-col justify-center space-y-7 sm:space-y-10 mt-12 sm:mt-24 md:mt-0">
          <h1 
            ref={titleRef} 
            className="text-[min(15.5vw,3.75rem)] sm:text-7xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-black tracking-tighter leading-[0.85] uppercase transition-colors text-primary"
          >
            Kabil <br />
            <span className="opacity-90">Shrestha</span>
          </h1>
          
          <p 
            ref={subtitleRef} 
            className="text-lg sm:text-xl font-medium tracking-wide max-w-xl border-l-2 pl-6 transition-colors text-muted" 
            style={{ borderColor: 'var(--card-border)' }}
          >
            Artificial Intelligence Student • Full-Stack Developer • Tech-Lead Islington Webdev Community 
          </p>

          <div ref={buttonsRef} className="flex flex-wrap gap-5 max-[380px]:gap-3 max-[380px]:[&>a]:px-6 pt-4">
            <Button variant="primary" href="#projects">
              View Work
            </Button>
            <Button variant="secondary" href="#contact">
              Contact
            </Button>
          </div>
        </div>

        {/* Right Visual Block */}
        <div className="hero-portrait md:col-span-5 flex md:justify-end items-center">
          {/* Card Wrapper for Parallax Shift */}
          <div 
            ref={cardWrapperRef} 
            className="relative w-full max-w-[280px] lg:max-w-[360px] xl:max-w-[420px] aspect-[10/14] flex items-center justify-center"
            style={{ perspective: "1000px" }}
          >
            {/* Floating Wrapper for Auto-Bobbing */}
            <div className="portrait-float w-full h-full flex items-center justify-center">
              {/* Inner Card for 3D Tilt */}
              <div 
                ref={cardInnerRef} 
                className="relative w-full h-full rounded-[32px] card overflow-hidden shadow-2xl transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-end justify-center"
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_36%,#ffbb8545,transparent_58%),linear-gradient(135deg,#1c213754,#10192e91)]" />
                <Image
                  src="/portrait_cutout.png"
                  alt="Kabil Shrestha"
                  fill
                  sizes="(max-width: 1023px) 280px, (max-width: 1279px) 360px, 420px"
                  quality={92}
                  className="object-contain object-bottom drop-shadow-[0_12px_24px_rgba(6,9,29,0.3)]"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
