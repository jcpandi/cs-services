"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Sticky bottom bar on phones: tap to call or jump to the estimate form. Slides in after the hero. */
export default function MobileCallBar() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.set(ref.current, { yPercent: 120 });
    ScrollTrigger.create({
      start: () => window.innerHeight * 0.6,
      end: "max",
      onToggle: (self) => gsap.to(ref.current, { yPercent: self.isActive ? 0 : 120, duration: 0.45, ease: "power3.out" }),
    });
  });

  return (
    <div ref={ref} className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/95 p-3 backdrop-blur-md lg:hidden">
      <div className="flex gap-2">
        <a
          href={PHONE_HREF}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-hi py-3.5 font-display text-xl font-bold tracking-wide text-white"
        >
          <PhoneIcon className="h-5 w-5" /> Call {PHONE_DISPLAY}
        </a>
        <a
          href="#estimate"
          className="flex items-center justify-center rounded-xl border border-white/20 px-4 font-display text-lg font-bold uppercase tracking-wide text-white"
        >
          Estimate
        </a>
      </div>
    </div>
  );
}
