"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BoltIcon, PinIcon, ShieldIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WORDS = [
  "Septic Repair",
  "New Septic Systems",
  "Drain Fields",
  "Aerobic Systems",
  "Pumps & Lift Stations",
  "Risers & Lids",
];

const PILLARS = [
  {
    Icon: ShieldIcon,
    title: "Licensed & Insured",
    body: "Fully licensed septic contractor and fully insured. Your property is protected on every job.",
  },
  {
    Icon: PinIcon,
    title: "Local to South Carolina",
    body: "We live and work here. We know the soils, the permits and the folks at the county office.",
  },
  {
    Icon: BoltIcon,
    title: "Fast Response",
    body: "Septic problems don't wait, and neither do we. Call and talk to a real person who can get a truck moving.",
  },
];

export default function TrustBar() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pillar", {
          y: 60,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: ".pillars", start: "top 85%" },
        });
        gsap.from(".pillar-line", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          stagger: 0.15,
          ease: "expo.out",
          scrollTrigger: { trigger: ".pillars", start: "top 85%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative bg-ink">
      {/* Marquee */}
      <div className="relative overflow-hidden border-y border-white/10 bg-hi py-4 -rotate-1 scale-[1.03]">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-2xl font-extrabold uppercase italic tracking-wide text-ink sm:text-3xl">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-10" aria-hidden={k === 1}>
              {WORDS.map((w) => (
                <span key={w} className="flex items-center gap-10">
                  {w}
                  <span className="inline-block h-2.5 w-2.5 rotate-45 bg-ink" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="pillars mx-auto grid max-w-7xl gap-px px-4 py-20 sm:px-6 md:grid-cols-3 md:py-28">
        {PILLARS.map(({ Icon, title, body }) => (
          <div key={title} className="pillar relative px-2 py-6 md:px-8">
            <div className="pillar-line mb-7 h-px w-full bg-gradient-to-r from-hi via-white/20 to-transparent" />
            <Icon className="mb-5 h-11 w-11 text-hi" />
            <h3 className="font-display text-3xl font-bold uppercase tracking-wide">{title}</h3>
            <p className="mt-3 max-w-sm text-lg leading-relaxed text-white/65">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
