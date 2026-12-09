"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SERVICES, type ServiceKey, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { smoothScrollTo } from "@/lib/smoothScroll";
import { ArrowIcon, CheckIcon, PhoneIcon, ServiceIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function requestEstimate(service: ServiceKey) {
  window.dispatchEvent(new CustomEvent("cs:estimate", { detail: service }));
  smoothScrollTo("#estimate");
}

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".svc-head > *", {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".svc-head", start: "top 80%" },
        });
        gsap.utils.toArray<HTMLElement>(".svc-card").forEach((card, i) => {
          gsap.from(card, {
            y: 90,
            rotateX: -14,
            autoAlpha: 0,
            duration: 1.1,
            delay: (i % 3) * 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 90%" },
          });
        });
        gsap.to(".svc-ghost", {
          xPercent: -25,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root }
  );

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      gsap.to(el, {
        rotateY: ((x / r.width) - 0.5) * 8,
        rotateX: ((y / r.height) - 0.5) * -8,
        duration: 0.6,
        ease: "power3.out",
        transformPerspective: 900,
      });
    }
  };
  const onLeave = (e: React.PointerEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "elastic.out(1, 0.6)" });
  };

  return (
    <section id="services" ref={root} className="relative overflow-hidden bg-ink-2 py-24 md:py-32">
      <div
        aria-hidden
        className="svc-ghost pointer-events-none absolute left-0 top-10 whitespace-nowrap font-display text-[22vw] font-extrabold uppercase italic leading-none text-outline opacity-40"
      >
        Below the grass · Below the grass
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="svc-head mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-[0.25em] text-hi">What we do</p>
            <h2 className="max-w-2xl font-display text-5xl font-extrabold uppercase italic leading-[0.9] sm:text-7xl">
              Everything below the grass.
            </h2>
          </div>
          <p className="max-w-md text-lg text-white/65">
            From a quick repair to a brand-new system, we handle the whole job, start to finish. Not sure what you
            need? Call and we&apos;ll talk it through.
          </p>
        </div>

        <div className="grid gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article
              key={s.key}
              id={`service-${s.key}`}
              onPointerMove={onMove}
              onPointerLeave={onLeave}
              className="svc-card spotlight group relative flex scroll-mt-28 flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-ink-3 to-ink p-7 transition-colors duration-300 hover:border-hi/50 [transform-style:preserve-3d]"
            >
              <div className="mb-8 flex items-start justify-between">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-hi/10 text-hi ring-1 ring-hi/30 transition duration-500 group-hover:bg-hi group-hover:text-white group-hover:shadow-[0_0_40px_-5px_#ff6a13]">
                  <ServiceIcon k={s.key} className="h-9 w-9" />
                </span>
                <span className="font-display text-5xl font-extrabold italic text-white/[0.07] transition group-hover:text-hi/30">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold uppercase tracking-wide">{s.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-white/65">{s.blurb}</p>
              <ul className="mt-5 space-y-2 text-[15px] text-white/80">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <CheckIcon className="h-4 w-4 shrink-0 text-hi" /> {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center gap-4 pt-7">
                <button
                  type="button"
                  onClick={() => requestEstimate(s.key)}
                  className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-white transition hover:text-hi"
                >
                  Get estimate <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl border border-white/10 bg-white/[0.03] px-7 py-6 text-center sm:flex-row sm:text-left">
          <p className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
            Not sure what&apos;s wrong? <span className="text-white/55">Describe it on the phone.</span>
          </p>
          <a
            href={PHONE_HREF}
            className="flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-display text-xl font-bold text-ink transition hover:bg-hi hover:text-white"
          >
            <PhoneIcon className="h-5 w-5" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
