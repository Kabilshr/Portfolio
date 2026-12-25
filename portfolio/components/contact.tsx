"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ContactNode {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const contactLinks: ContactNode[] = [
  {
    label: "Email",
    href: "mailto:kabilshrestha06@gmail.com",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kabil-shrestha-049845285",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/Kabilshr",
    icon: (
      // GitHub Octicons, see /octicons-license.txt
      <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" />
      </svg>
    ),
  },
];

function SkylineInfo() {
  const container = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"hover" | "pinned" | null>(null);
  const open = mode !== null;

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: Event) {
      if (!container.current?.contains(event.target as Node)) setMode(null);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMode(null);
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={container}
      onPointerEnter={event => {
        if (event.pointerType === "mouse") setMode(current => current ?? "hover");
      }}
      onPointerLeave={() => setMode(current => current === "hover" ? null : current)}
    >
      <button
        type="button"
        aria-label="About Kathmandu’s skyline and weather"
        aria-expanded={open}
        aria-controls="skyline-info"
        aria-describedby={open ? "skyline-info" : undefined}
        onClick={() => setMode(mode === "pinned" ? null : "pinned")}
        className="-my-2 -mr-2.5 grid size-10 cursor-pointer place-items-center rounded-full text-white/65 transition-colors hover:text-amber-100 focus-visible:outline-2 focus-visible:outline-amber-100 aria-expanded:text-amber-100"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="12" r="9.5" />
          <circle cx="12" cy="7.8" r="1.1" fill="currentColor" stroke="none" />
          <path d="M12 11.5v5" />
        </svg>
      </button>
      <div id="skyline-info" hidden={!open} className="absolute right-0 bottom-full z-20 w-72 max-w-full pb-2">
        <p className="rounded-2xl border border-white/15 bg-[#101832]/95 px-4 py-3 text-left text-[13px] leading-5 font-normal text-white/90 shadow-xl backdrop-blur-md">
          <span className="motion-reduce:hidden">Scroll from dawn to night over Kathmandu’s skyline.</span>
          <span className="motion-safe:hidden">A view of Kathmandu’s skyline from the hills.</span>{" "}
          Clouds and rain reflect the city’s current weather.
        </p>
      </div>
    </div>
  );
}

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const linesRef = useRef<(SVGLineElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal nodes sequentially
      gsap.fromTo(
        nodesRef.current,
        { opacity: 0, scale: 0.8, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Draw connecting lines
      gsap.fromTo(
        linesRef.current,
        { strokeDasharray: 100, strokeDashoffset: 100 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          delay: 0.5,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="relative w-full pt-40 pb-12 px-6 sm:px-12 lg:px-24 bg-transparent font-sans overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-16">
        
        <div className="space-y-6 max-w-2xl">
          <span className="text-2xl m-3 font-bold uppercase tracking-[0.3em] transition-colors text-accent">
            Let&apos;s Connect
          </span>
          <p className="text-lg sm:text-xl leading-relaxed font-light transition-colors text-muted">
            Open to internships, software engineering opportunities, freelance projects, and conversations about technology.
          </p>
        </div>

        <div className="relative w-full max-w-2xl mx-auto pt-10 pb-6 md:pb-10 flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-24">
          
          <div className="absolute hidden sm:block inset-0 pointer-events-none z-0">
             <div className="absolute top-1/2 left-[20%] right-[20%] h-px transition-colors -translate-y-1/2" style={{ backgroundColor: 'var(--card-border)' }} />
          </div>

          <div className="absolute sm:hidden top-24 bottom-24 left-1/2 -translate-x-1/2 w-px transition-colors z-0" style={{ backgroundColor: 'var(--card-border)' }} />

          {contactLinks.map((node, index) => (
            <Link
              key={node.label}
              href={node.href}
              target="_blank"
              rel="noopener noreferrer"
              ref={(el) => { if (el) nodesRef.current[index] = el; }}
              className="card group relative z-10 w-32 h-32 flex flex-col items-center justify-center rounded-full transition-all duration-500 hover:-translate-y-2 shrink-0 backdrop-blur-xl"
            >
              <div className="absolute inset-0 rounded-full bg-blue-500/0 group-hover:bg-blue-500/5 transition-all duration-500" />
              
              <div className="relative flex flex-col items-center space-y-3">
                <div className="flex items-center justify-center w-6 h-6 transition-all duration-500 text-muted">
                  <div className="group-hover:scale-110 transition-transform group-hover:text-current">
                    {node.icon}
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-colors opacity-40 group-hover:opacity-100 text-primary">
                  {node.label}
                </span>
              </div>
            </Link>
          ))}

        </div>

      </div>

      <footer className="max-[22rem]:-mx-2 md:mt-20 flex flex-col items-center justify-between gap-2 md:flex-row border-t pt-4 md:pt-5 text-center text-[11px] sm:text-xs font-medium text-muted" style={{ borderColor: 'var(--card-border)' }}>
        <p className="opacity-70">© 2026 Kabil Shrestha. All rights reserved.</p>
        <div className="relative flex max-w-full items-center">
          <p>
            <span className="opacity-70">Built with Next.js & GSAP · </span>
            <a className="whitespace-nowrap underline underline-offset-2" href="https://open-meteo.com/">Weather by Open-Meteo</a>
          </p>
          <SkylineInfo />
        </div>
      </footer>
    </section>
  );
}
