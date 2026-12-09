"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SepticScene from "./SepticScene";

gsap.registerPlugin(ScrollTrigger, useGSAP);
// Avoid re-layout jumps when the mobile address bar shows/hides during the pinned section
ScrollTrigger.config({ ignoreMobileResize: true });

const STEPS = [
  {
    n: "01",
    title: "It starts at the house",
    body: "Every drain in your home empties into one line out to the tank. Slow drains or gurgling pipes usually start here.",
    services: ["Septic Repair"],
    focus: { x: 850, y: 470, s: 1.9 },
    part: ".s-part-inlet, .s-part-house",
  },
  {
    n: "02",
    title: "The tank does the heavy lifting",
    body: "Solids settle and break down in the tank. Risers and lids keep it easy to reach for pumping and inspection.",
    services: ["Septic Repair", "Risers & Lids", "New Septic Systems"],
    focus: { x: 1080, y: 580, s: 2.1 },
    part: ".s-part-tank",
  },
  {
    n: "03",
    title: "Pumps keep it moving",
    body: "Where gravity can't do the job, pumps, lift stations or an aerobic unit push and treat the water before it moves on.",
    services: ["Pumps & Lift Stations", "Aerobic Systems"],
    focus: { x: 1290, y: 600, s: 2.3 },
    part: ".s-part-dbox",
  },
  {
    n: "04",
    title: "The drain field finishes the job",
    body: "Treated water spreads through gravel trenches and filters back into the soil. A soggy, smelly yard means it needs attention.",
    services: ["Drain Fields"],
    focus: { x: 1450, y: 700, s: 1.9 },
    part: ".s-part-field",
  },
];

const PARTS = ".s-part-house, .s-part-inlet, .s-part-tank, .s-part-dbox, .s-part-field";

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".how-scene .s-flow", { strokeDashoffset: -240, duration: 5, ease: "none", repeat: -1 });
        gsap.fromTo(
          ".how-scene .s-drip",
          { y: 0, opacity: 0.9 },
          { y: 46, opacity: 0, duration: 2.2, ease: "power1.in", stagger: { each: 0.25, repeat: -1 } }
        );
      });

      mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" }, (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        // Phones show a narrower slice of the scene, so zoom in a little less
        const zoom = desktop ? 1 : 0.8;
        const cam = root.current!.querySelector(".how-scene .s-cam")!;
        gsap.set(cam, { svgOrigin: "0 0" });
        gsap.set(".how-step, .how-outro", { autoAlpha: 0, y: 40 });
        gsap.set(".how-bar", { scaleY: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: ".how-pin",
            start: "top top",
            end: "+=380%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            snap: { snapTo: "labelsDirectional", duration: { min: 0.2, max: 0.8 }, ease: "power1.inOut" },
          },
        });

        // Labels mark the "resting" frames (text fully visible) so scroll-snap always lands on a readable step.
        tl.addLabel("intro").to(".how-intro", { autoAlpha: 0, y: -40, duration: 0.6 }, 0.3);

        let t = 0.6;
        STEPS.forEach((st, i) => {
          const { x, y } = st.focus;
          const s = st.focus.s * zoom;
          tl.to(cam, { x: 800 - x * s, y: 450 - y * s, scale: s, duration: 1 }, t)
            .to(PARTS, { opacity: 0.25, duration: 0.6 }, t)
            .to(st.part, { opacity: 1, duration: 0.6 }, t)
            .to(`.how-step-${i}`, { autoAlpha: 1, y: 0, duration: 0.6 }, t + 0.3)
            .to(".how-bar", { scaleY: (i + 1) / STEPS.length, duration: 1 }, t)
            .to(`.how-dot-${i}`, { backgroundColor: "#ff6a13", scale: 1.3, duration: 0.3 }, t)
            .addLabel(`step${i}`, t + 1.1);
          t += 1.7;
          tl.to(`.how-step-${i}`, { autoAlpha: 0, y: -40, duration: 0.5 }, t);
          t += 0.3;
        });

        tl.to(cam, { x: 0, y: 0, scale: 1, duration: 1 }, t)
          .to(PARTS, { opacity: 1, duration: 0.6 }, t)
          .to(".how-outro", { autoAlpha: 1, y: 0, duration: 0.6 }, t + 0.4)
          .addLabel("outro", t + 1.1);
      });

    },
    { scope: root }
  );

  return (
    <section id="how" data-scroll-offset="0" ref={root} className="relative bg-ink">
      {/* Pinned cinematic walkthrough (all screen sizes) */}
      <div className="how-pin relative hidden h-[100svh] overflow-hidden motion-safe:block">
        <div className="how-scene absolute inset-x-0 top-0 h-[58%] lg:inset-0 lg:h-full">
          <SepticScene id="how" className="h-full w-full" preserve="xMidYMid slice" labels={false} />
        </div>
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r lg:block from-ink via-ink/70 to-transparent" style={{ maskImage: "linear-gradient(to right, #000 25%, transparent 60%)" }} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-[38%] h-[21%] bg-gradient-to-b from-transparent to-ink lg:hidden" />

        <div className="relative mx-auto flex h-full max-w-7xl items-end px-5 pb-28 sm:px-8 lg:items-center lg:px-6 lg:pb-0">
          {/* progress rail */}
          <div className="absolute left-6 top-1/2 hidden h-64 lg:flex -translate-y-1/2 flex-col items-center justify-between">
            <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10" />
            <div className="how-bar absolute top-0 left-[5.5px] h-full w-px origin-top bg-hi" />
            {STEPS.map((_, i) => (
              <span key={i} className={`how-dot-${i} relative h-3 w-3 rounded-full bg-white/25`} />
            ))}
          </div>

          <div className="relative h-[38svh] w-full max-w-lg lg:ml-14 lg:h-[420px]">
            <div className="how-intro absolute inset-0 flex flex-col justify-end lg:justify-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-hi lg:text-base">How a septic system works</p>
              <h2 className="font-display text-5xl font-extrabold uppercase italic leading-[0.88] sm:text-6xl lg:text-7xl">
                Out of sight.<br />
                <span className="text-white/40">Never out of mind.</span>
              </h2>
              <p className="mt-4 max-w-md text-base text-white/65 lg:mt-6 lg:text-lg">
                Scroll to take a look underground and see where each of our services fits in.
              </p>
            </div>

            {STEPS.map((st, i) => (
              <div key={st.n} className={`how-step how-step-${i} invisible absolute inset-0 flex flex-col justify-end lg:justify-center`}>
                <span className="font-display text-6xl font-extrabold italic leading-none text-hi/90 lg:text-8xl">{st.n}</span>
                <h3 className="mt-2 font-display text-4xl font-extrabold uppercase italic leading-[0.92] sm:text-5xl lg:mt-3">{st.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/70 lg:mt-5 lg:text-lg">{st.body}</p>
                <div className="mt-4 flex flex-wrap gap-2 lg:mt-6">
                  {st.services.map((s) => (
                    <span key={s} className="rounded-full border border-hi/40 bg-hi/10 px-3 py-1 text-xs lg:px-3.5 lg:py-1.5 lg:text-sm font-semibold uppercase tracking-wider text-hi-2">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="how-outro invisible absolute inset-0 flex flex-col justify-end lg:justify-center">
              <h3 className="font-display text-5xl font-extrabold uppercase italic leading-[0.9] lg:text-6xl">
                One company.<br />
                <span className="text-hi">The whole system.</span>
              </h3>
              <p className="mt-4 max-w-md text-base text-white/70 lg:mt-5 lg:text-lg">
                From the pipe leaving your house to the last trench in the field, we install it, fix it and keep it running.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reduced motion: simple stacked version */}
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 motion-safe:hidden">
        <p className="mb-3 font-semibold uppercase tracking-[0.25em] text-hi">How a septic system works</p>
        <h2 className="font-display text-5xl font-extrabold uppercase italic leading-[0.9]">
          Out of sight. <span className="text-white/40">Never out of mind.</span>
        </h2>
        <div className="how-scene relative -mx-4 mt-8 h-[260px] sm:-mx-6 sm:h-[360px]">
          <SepticScene id="how-m" className="h-full w-full" preserve="xMaxYMax slice" labels={false} />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink to-transparent" />
        </div>
        <ol className="mt-8 space-y-8 border-l border-white/10 pl-6">
          {STEPS.map((st) => (
            <li key={st.n} className="how-mstep relative">
              <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-hi" />
              <span className="font-display text-4xl font-extrabold italic text-hi">{st.n}</span>
              <h3 className="font-display text-3xl font-extrabold uppercase italic">{st.title}</h3>
              <p className="mt-2 text-white/70">{st.body}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {st.services.map((s) => (
                  <span key={s} className="rounded-full border border-hi/40 bg-hi/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-hi-2">
                    {s}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
