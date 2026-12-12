"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CTA_LABEL, NAV, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);


export default function Header() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      // Add a soft shadow + solid background once the page scrolls
      ScrollTrigger.create({
        start: 24,
        end: 1e9,
        toggleClass: { targets: ref.current, className: "is-scrolled" },
      });
    },
    { scope: ref }
  );

  return (
    <header
      ref={ref}
      className="group/header fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 [&.is-scrolled]:bg-paper/95 [&.is-scrolled]:shadow-[0_8px_30px_-18px_rgba(20,34,28,0.35)] [&.is-scrolled]:backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:py-4">
        <a href="#top" className="shrink-0" aria-label="CS Septic & Services, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-cs-green.png" alt="CS Septic & Services" width={720} height={370} className="h-11 w-auto sm:h-12" />
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className="group relative whitespace-nowrap text-[15px] font-semibold text-ink/80 transition-colors hover:text-ink">
              {n.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded bg-hi transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_HREF}
            className="hidden items-center gap-2 whitespace-nowrap pr-2 text-[15px] font-semibold text-ink transition-colors hover:text-hi-2 md:flex"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sage text-forest">
              <PhoneIcon className="h-4 w-4" />
            </span>
            {PHONE_DISPLAY}
          </a>
          <a
            href={PHONE_HREF}
            className="flex min-h-11 items-center gap-2 rounded-full bg-forest px-4 text-[15px] font-semibold text-white transition-colors hover:bg-forest-3 sm:px-5 md:hidden"
          >
            <PhoneIcon className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="#estimate"
            className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-hi-2 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-hi-3 md:flex"
          >
            {CTA_LABEL}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-ink transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-ink transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-ink/10 bg-paper px-6 pb-6 pt-2 shadow-xl lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-ink/5 py-3.5 font-display text-2xl font-bold uppercase italic tracking-wide text-ink"
            >
              {n.label}
            </a>
          ))}
          <a href={PHONE_HREF} className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-hi-2 py-4 text-lg font-semibold text-white">
            <PhoneIcon className="h-5 w-5" /> Call {PHONE_DISPLAY}
          </a>
          <a
            href="#estimate"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center rounded-2xl border border-forest/25 py-4 text-lg font-semibold text-forest"
          >
            {CTA_LABEL}
          </a>
        </nav>
      )}
    </header>
  );
}
