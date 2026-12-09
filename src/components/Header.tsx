"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const NAV = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how" },
  { label: "About", href: "#" },
  { label: "Reviews", href: "#" },
  { label: "Contact", href: "#estimate" },
];

export default function Header() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".h-item", { y: -24, autoAlpha: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", delay: 1.1 });
      });

      ScrollTrigger.create({
        start: 80,
        end: 1e9, // never "leave" at the bottom of the page
        onToggle: (self) => {
          gsap.to(ref.current, {
            backgroundColor: self.isActive ? "rgba(10,15,20,0.86)" : "rgba(10,15,20,0)",
            borderColor: self.isActive ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0)",
            duration: 0.35,
          });
          gsap.to(".h-logo", { height: self.isActive ? 42 : 56, duration: 0.35, ease: "power2.out" });
        },
      });
    },
    { scope: ref }
  );

  return (
    <header
      ref={ref}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent backdrop-blur-[2px] supports-[backdrop-filter]:backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="h-item shrink-0" aria-label="CS Septic & Services home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-cs-white.png" alt="CS Septic & Services" className="h-logo h-14 w-auto" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="h-item group relative text-[15px] font-semibold uppercase tracking-wider text-white/75 transition-colors hover:text-white"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-hi transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_HREF}
            className="h-item pulse-ring flex items-center gap-2 rounded-full bg-hi px-4 py-2.5 font-display text-lg font-bold tracking-wide text-white shadow-[0_10px_30px_-10px_rgba(255,106,19,0.8)] transition-colors hover:bg-hi-2 sm:px-5 sm:text-xl"
          >
            <PhoneIcon className="h-5 w-5" />
            <span className="hidden min-[380px]:inline">{PHONE_DISPLAY}</span>
            <span className="min-[380px]:hidden">Call</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="h-item grid h-11 w-11 place-items-center rounded-full border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-label="Menu"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-white transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-white transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-ink/95 px-6 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 font-display text-2xl font-bold uppercase tracking-wide text-white/85"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
