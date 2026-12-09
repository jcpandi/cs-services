"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { PhoneIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CallBand() {
  const root = useRef<HTMLElement>(null);
  const btn = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 75%", end: "center center", scrub: 1 },
        });
        tl.from(".cb-l1", { xPercent: -30, autoAlpha: 0 }, 0)
          .from(".cb-l2", { xPercent: 30, autoAlpha: 0 }, 0)
          .from(".cb-phone", { scale: 0.7, autoAlpha: 0 }, 0.2);
      });

      // Magnetic call button
      mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
        const el = btn.current!;
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
          yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        return () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        };
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="grain relative overflow-hidden bg-hi py-24 text-ink md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.25),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
        <p className="cb-l1 font-display text-5xl font-extrabold uppercase italic leading-[0.88] sm:text-8xl">Septic trouble</p>
        <p className="cb-l2 font-display text-5xl font-extrabold uppercase italic leading-[0.88] text-white sm:text-8xl">doesn&apos;t wait.</p>
        <p className="mx-auto mt-6 max-w-xl text-lg font-semibold text-ink/75">Neither do we. Call and talk to a real person today.</p>
        <div className="cb-phone mt-10 flex justify-center">
          <a
            ref={btn}
            href={PHONE_HREF}
            className="group inline-flex items-center gap-4 rounded-full bg-ink px-8 py-5 font-display text-3xl font-bold tracking-wide text-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] transition-colors hover:bg-black sm:px-12 sm:py-6 sm:text-5xl"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-hi transition group-hover:rotate-12 sm:h-16 sm:w-16">
              <PhoneIcon className="h-6 w-6 sm:h-8 sm:w-8" />
            </span>
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
