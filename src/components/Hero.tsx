"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SepticScene from "./SepticScene";
import { ArrowIcon, BoltIcon, GoogleG, PhoneIcon, PinIcon, ShieldIcon, StarIcon } from "./Icons";
import { PHONE_DISPLAY, PHONE_HREF, REVIEW_COUNT, REVIEW_RATING } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Animations that run for everyone (keep content visible for reduced motion)
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;

          // Draw-on strokes
          root.current!.querySelectorAll<SVGGeometryElement>(".s-draw").forEach((el) => {
            const len = el.getTotalLength?.() ?? 600;
            gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          });

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.to(".lb-top", { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, 0.15)
            .to(".lb-bot", { yPercent: 100, duration: 1.1, ease: "expo.inOut" }, 0.15)
            .from(".hero-scene", { scale: 1.18, autoAlpha: 0, duration: 2.2, ease: "power2.out" }, 0.1)
            .to(".s-draw", { strokeDashoffset: 0, duration: 1.8, stagger: 0.04, ease: "power2.inOut" }, 0.5)
            .from(".hero-eyebrow", { y: 20, autoAlpha: 0, duration: 0.7 }, 0.7)
            .from(".hero-line > span", { yPercent: 115, rotate: 3, duration: 1.1, stagger: 0.12, ease: "expo.out" }, 0.8)
            .from(".hero-sub", { y: 24, autoAlpha: 0, duration: 0.8 }, 1.25)
            .from(".hero-google", { y: 24, autoAlpha: 0, duration: 0.8 }, 1.35)
            .from(".hero-star", { scale: 0, rotate: -90, duration: 0.5, stagger: 0.08, ease: "back.out(3)" }, 1.55)
            .from(".hero-cta > *", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, 1.45)
            .from(".hero-trust > *", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, 1.7)
            .from(".s-label", { autoAlpha: 0, x: -10, duration: 0.6, stagger: 0.15 }, 2.0);

          // Continuous life in the scene
          gsap.to(".hero-scene .s-flow", { strokeDashoffset: -240, duration: 6, ease: "none", repeat: -1 });
          gsap.to(".hero-scene .s-flow-slow", { strokeDashoffset: -60, duration: 6, ease: "none", repeat: -1 });
          gsap.to(".hero-scene .s-window", { opacity: 0.6, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
          gsap.to(".hero-scene .s-bubble", {
            y: -70,
            opacity: 0,
            duration: 2.6,
            stagger: { each: 0.45, repeat: -1 },
            ease: "sine.in",
          });
          gsap.fromTo(
            ".hero-scene .s-drip",
            { y: 0, opacity: 0.9 },
            { y: 46, opacity: 0, duration: 2.2, ease: "power1.in", stagger: { each: 0.25, repeat: -1 } }
          );
          gsap.fromTo(
            ".hero-scene .s-scan",
            { attr: { x: 560 }, opacity: 0 },
            { attr: { x: 1620 }, opacity: 1, duration: 4.5, ease: "power1.inOut", repeat: -1, repeatDelay: 2.5, delay: 2.4 }
          );

          // Scroll: push the camera in and fade the copy as you leave the hero
          gsap.to(".hero-scene", {
            scale: 1.12,
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
          gsap.to(".hero-copy", {
            yPercent: -18,
            autoAlpha: 0.2,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });

          // Pointer parallax on desktop
          if (desktop) {
            const xTo = gsap.quickTo(".hero-scene-inner", "x", { duration: 1.2, ease: "power3.out" });
            const yTo = gsap.quickTo(".hero-scene-inner", "y", { duration: 1.2, ease: "power3.out" });
            const onMove = (e: PointerEvent) => {
              xTo((e.clientX / window.innerWidth - 0.5) * -26);
              yTo((e.clientY / window.innerHeight - 0.5) * -14);
            };
            window.addEventListener("pointermove", onMove);
            return () => window.removeEventListener("pointermove", onMove);
          }
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className="grain relative isolate overflow-hidden bg-ink lg:min-h-[100svh] lg:bg-[radial-gradient(ellipse_at_78%_68%,rgba(255,106,19,0.22),transparent_45%),linear-gradient(#070a0e,#141d27_65%,#0a0f14)]">
      {/* Cinematic letterbox */}
      <div className="lb-top pointer-events-none absolute inset-x-0 top-0 z-40 h-1/2 bg-black motion-reduce:hidden" />
      <div className="lb-bot pointer-events-none absolute inset-x-0 bottom-0 z-40 h-1/2 bg-black motion-reduce:hidden" />

      {/* Scene: right side on desktop, sky painted by the section background */}
      <div
        className="hero-scene absolute inset-y-0 left-[22%] right-0 -z-10 hidden origin-[70%_80%] lg:block"
        style={{ maskImage: "linear-gradient(to right, transparent 0%, #000 22%)" }}
      >
        <div className="hero-scene-inner absolute -inset-4">
          <SepticScene id="hero" className="h-full w-full" preserve="xMaxYMax meet" sky={false} />
        </div>
      </div>

      {/* Soft fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 hidden h-48 bg-gradient-to-t from-ink to-transparent lg:block" />

      <div className="hero-copy relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-4 pb-10 pt-28 sm:px-6 lg:min-h-[100svh] lg:pb-24 lg:pt-32">
        <p className="hero-eyebrow mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] sm:text-sm sm:tracking-[0.18em] text-steel-2">
          <span className="h-2 w-2 rounded-full bg-hi shadow-[0_0_12px_#ff6a13]" />
          South Carolina Septic Contractor
        </p>

        <h1 className="font-display text-[clamp(3.1rem,9vw,7.6rem)] font-extrabold uppercase italic leading-[0.86] tracking-tight">
          <span className="hero-line block overflow-hidden pb-1">
            <span className="block">Septic repair.</span>
          </span>
          <span className="hero-line block overflow-hidden pb-1">
            <span className="block">New systems.</span>
          </span>
          <span className="hero-line block overflow-hidden pb-2">
            <span className="block text-hi">Done right.</span>
          </span>
        </h1>

        <p className="hero-sub mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
          Repairs, new installs, drain fields, aerobic systems, pumps &amp; lift stations, and risers &amp; lids for
          South Carolina homeowners. One call and we&apos;re on it.
        </p>

        {/* Google reviews */}
        <a
          href="#"
          className="hero-google group mt-7 inline-flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] py-2.5 pl-3 pr-5 backdrop-blur transition-colors hover:border-white/25 hover:bg-white/10"
          aria-label={`Rated ${REVIEW_RATING} out of 5 from ${REVIEW_COUNT} Google reviews`}
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white">
            <GoogleG className="h-6 w-6" />
          </span>
          <span className="flex flex-col">
            <span className="flex items-center gap-0.5 text-star">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} className="hero-star h-[18px] w-[18px]" />
              ))}
            </span>
            <span className="text-[15px] font-semibold text-white/90">
              {REVIEW_RATING} · {REVIEW_COUNT} Google reviews
            </span>
          </span>
        </a>

        <div className="hero-cta mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={PHONE_HREF}
            className="pulse-ring group flex items-center justify-center gap-3 rounded-2xl bg-hi px-7 py-4 font-display text-[1.7rem] font-bold tracking-wide text-white shadow-[0_20px_50px_-15px_rgba(255,106,19,0.9)] transition-[background-color,translate] hover:-translate-y-0.5 hover:bg-hi-2"
          >
            <PhoneIcon className="h-7 w-7 transition group-hover:rotate-12" />
            Call {PHONE_DISPLAY}
          </a>
          <a
            href="#estimate"
            className="group flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-7 py-4 font-display text-[1.4rem] font-bold uppercase tracking-wide text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            Free Estimate
            <ArrowIcon className="h-5 w-5 transition group-hover:translate-x-1" />
          </a>
        </div>

        <ul className="hero-trust mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-semibold text-white/80">
          <li className="flex items-center gap-2">
            <ShieldIcon className="h-5 w-5 text-hi" /> Licensed &amp; insured
          </li>
          <li className="flex items-center gap-2">
            <PinIcon className="h-5 w-5 text-hi" /> Locally owned
          </li>
          <li className="flex items-center gap-2">
            <BoltIcon className="h-5 w-5 text-hi" /> Fast response
          </li>
        </ul>
      </div>

      {/* Scene: in-flow on mobile / tablet */}
      <div className="hero-scene relative -mt-4 h-[300px] sm:h-[380px] lg:hidden">
        <SepticScene id="hero-m" className="h-full w-full" preserve="xMaxYMax slice" labels={false} />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink to-transparent" />
      </div>

    </section>
  );
}
