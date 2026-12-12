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
    let pastHero = false;
    let inForm = false;
    const update = () => {
      const show = pastHero && !inForm;
      // "inert" keeps the off-screen links out of the tab order
      ref.current?.toggleAttribute("inert", !show);
      gsap.to(ref.current, { yPercent: show ? 0 : 120, duration: 0.45, ease: "power3.out", overwrite: true });
    };
    ref.current?.toggleAttribute("inert", true);
    ScrollTrigger.create({
      start: () => window.innerHeight * 0.6,
      end: 1e9,
      onToggle: (self) => {
        pastHero = self.isActive;
        update();
      },
    });
    // Get out of the way while the form is on screen, so it never covers a field or the button
    const form = document.querySelector(".est-card");
    if (!form) return;
    const io = new IntersectionObserver((entries) => {
      inForm = entries[entries.length - 1].isIntersecting;
      update();
    }, { rootMargin: "-80px 0px -25% 0px" });
    io.observe(form);
    return () => io.disconnect();
  });

  return (
    <div
      ref={ref}
      data-cta-area="mobile-bar"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-paper/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-20px_rgba(20,34,28,0.5)] backdrop-blur-md lg:hidden"
    >
      <div className="flex gap-2">
        <a
          href={PHONE_HREF}
          className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-hi-2 py-3.5 text-[17px] font-semibold text-white"
        >
          <PhoneIcon className="h-5 w-5" /> Call {PHONE_DISPLAY}
        </a>
        <a
          href="#estimate"
          className="flex items-center justify-center whitespace-nowrap rounded-xl bg-forest px-4 text-[15px] font-semibold text-white"
        >
          Free Estimate
        </a>
      </div>
    </div>
  );
}
