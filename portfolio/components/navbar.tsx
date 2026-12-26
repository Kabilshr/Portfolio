"use client";

import { useEffect, useState } from "react";

const links = [
  {
    id: "home", name: "Home",
    icon: <path d="M12 2v2M3 10c3.7-.3 6.7-2.4 9-6 2.3 3.6 5.3 5.7 9 6l-2 1.5H5L3 10ZM6 12v8h12v-8M10 20v-5h4v5M4 20h16" />,
  },
  {
    id: "projects", name: "Projects",
    icon: <path d="m12 3 9 4.5-9 4.6-9-4.6L12 3Zm-9 9 9 4.6 9-4.6M3 16.5l9 4.6 9-4.6" />,
  },
  {
    id: "journey", name: "Journey",
    icon: <path d="M2 19 8 9l3 4.8M8 19l7-12 7 12H2ZM15 7V2l5 2-5 1.5M12.2 12l2.8 1.4 2.7-1.4" />,
  },
  {
    id: "about", name: "About",
    icon: <path d="M4.5 19v-8a7.5 7.5 0 0 1 15 0v8a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19Zm10.4-8.5a2.9 2.9 0 1 1-5.8 0 2.9 2.9 0 0 1 5.8 0ZM7 20a5 5 0 0 1 10 0" />,
  },
  {
    id: "contact", name: "Contact",
    icon: <path d="m2 10.5 19-7-5 17-5.5-6.5L2 10.5ZM10.5 14 21 3.5M10.5 14 9 19l3.5-2.6" />,
  },
];

export default function Navbar() {
  const [current, setCurrent] = useState("home");

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)!);
    let starts: number[] = [];

    let active = "home";
    function update() {
      const scroll = window.scrollY;
      const index = starts.findLastIndex(start => scroll >= start);
      const next = links[Math.max(0, index)].id;
      if (active !== next) {
        active = next;
        setCurrent(next);
      }
    }

    function measure() {
      // The short contact section may never reach the upper third of the viewport.
      const bottom = document.documentElement.scrollHeight - window.innerHeight - 1;
      const threshold = window.scrollY - window.innerHeight / 3;
      starts = sections.map(section => Math.min(bottom, section.getBoundingClientRect().top + threshold));
      update();
    }

    const observer = new ResizeObserver(measure);
    sections.forEach(section => observer.observe(section));
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <nav aria-label="Main" className="site-nav nav-glass fixed left-1/2 -translate-x-1/2 z-50 rounded-2xl shadow-2xl p-1.5">
      <ul className="flex sm:gap-1">
        {links.map(({ id, name, icon }) => (
          <li key={id} className="flex-1 sm:flex-none">
            <a
              href={`#${id}`}
              aria-current={current === id ? "location" : undefined}
              className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl py-1.5 sm:py-3 sm:px-4 md:px-5 text-[11px] sm:text-sm font-medium motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-amber-100"
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                {icon}
              </svg>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
