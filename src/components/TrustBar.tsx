"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BoltIcon, PinIcon, ShieldIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLARS = [
  {
    key: "shield",
    Icon: ShieldIcon,
    tag: "Protected",
    title: "Licensed & Insured",
    body: "Fully licensed septic contractor and fully insured. Your property is protected on every job.",
  },
  {
    key: "pin",
    Icon: PinIcon,
    tag: "Home grown",
    title: "Local to South Carolina",
    body: "We live and work here. We know the soils, the permits and the folks at the county office.",
  },
  {
    key: "bolt",
    Icon: BoltIcon,
    tag: "On the way",
    title: "Fast Response",
    body: "Septic problems don't wait, and neither do we. Call and talk to a real person who can get a truck moving.",
  },
];

export default function TrustBar() {
  const root = useRef<HTMLElement>(null);
  const hoverFx = useRef<Record<string, gsap.core.Timeline | undefined>>({});

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);

        // Prepare icon strokes for a draw-on effect
        q<SVGGeometryElement>(".pillar-icon path, .pillar-icon circle").forEach((el) => {
          const len = el.getTotalLength?.() ?? 80;
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        });

        gsap.set(".pillar-shine", { xPercent: -160 });

        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".pillars", start: "top 80%" },
          defaults: { ease: "power3.out" },
        });

        tl.from(".pillar", {
          y: 110,
          rotateX: -35,
          scale: 0.88,
          autoAlpha: 0,
          transformOrigin: "50% 100%",
          duration: 1.2,
          stagger: 0.18,
          ease: "expo.out",
        })
          .from(".pillar-badge", { scale: 0, rotate: -180, duration: 0.9, stagger: 0.18, ease: "back.out(2.2)" }, 0.35)
          .to(".pillar-icon path, .pillar-icon circle", { strokeDashoffset: 0, duration: 1.1, stagger: 0.06, ease: "power2.inOut" }, 0.6)
          .fromTo(".pillar-flash", { scale: 0.2, autoAlpha: 0.9 }, { scale: 1.8, autoAlpha: 0, duration: 0.9, stagger: 0.18, ease: "power2.out" }, 0.7)
          .from(".pillar-tag", { y: 14, autoAlpha: 0, duration: 0.6, stagger: 0.18 }, 0.8)
          .from(".pillar-title > span", { yPercent: 110, duration: 0.9, stagger: 0.18, ease: "expo.out" }, 0.85)
          .from(".pillar-body", { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.18 }, 1)
          .from(".pillar-line", { scaleX: 0, transformOrigin: "left center", duration: 1.2, stagger: 0.18, ease: "expo.out" }, 0.9);

        // Icon effects: built paused, played only while a card is hovered (see onEnter / onLeave)
        const fx = hoverFx.current;
        // Shield: glow pulse + light sweep
        fx.shield = gsap.timeline({ paused: true, repeatDelay: 0.3 })
              .to(".b-shield", { boxShadow: "0 0 0 10px rgba(255,106,19,0), 0 0 45px 4px rgba(255,106,19,0.55)", duration: 0.6, ease: "power2.out" })
              .fromTo(".b-shield .pillar-shine", { xPercent: -160 }, { xPercent: 160, duration: 0.9, ease: "power2.inOut", immediateRender: false }, 0)
              .to(".b-shield", { boxShadow: "0 0 0 0px rgba(255,106,19,0), 0 0 0px 0px rgba(255,106,19,0)", duration: 0.9 });
        // Pin: drop-bounce with ground ripple
        fx.pin = gsap.timeline({ paused: true, repeatDelay: 0.2 })
              .to(".b-pin .pillar-icon", { y: -12, duration: 0.35, ease: "power2.out" })
              .to(".b-pin .pillar-icon", { y: 0, duration: 0.55, ease: "bounce.out" })
              .fromTo(".b-pin .pillar-ripple", { scale: 0.3, autoAlpha: 0.8 }, { scale: 1.9, autoAlpha: 0, duration: 1.1, ease: "power2.out", immediateRender: false }, "-=0.45");
        // Bolt: electric flicker
        fx.bolt = gsap.timeline({ paused: true, repeatDelay: 0.4 })
              .to(".b-bolt .pillar-icon", { keyframes: { opacity: [1, 0.2, 1, 0.4, 1], scale: [1, 1.18, 0.95, 1.12, 1] }, duration: 0.55, ease: "none" })
              .to(".b-bolt", { keyframes: { boxShadow: ["0 0 0px rgba(255,178,91,0)", "0 0 50px 6px rgba(255,178,91,0.7)", "0 0 0px rgba(255,178,91,0)"] }, duration: 0.7 }, 0);

        return () => {
          Object.values(fx).forEach((t) => t?.kill());
          hoverFx.current = {};
        };
      });
    },
    { scope: root }
  );

  // Cursor-follow spotlight + gentle 3D tilt
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      gsap.to(el, {
        rotateY: (x / r.width - 0.5) * 10,
        rotateX: (y / r.height - 0.5) * -10,
        y: -6,
        duration: 0.6,
        ease: "power3.out",
        transformPerspective: 900,
      });
    }
  };
  // Hover starts the icon's effect and loops it; leaving lets the current loop finish, then it stops.
  const onEnter = (key: string) => {
    const t = hoverFx.current[key];
    if (!t) return;
    t.repeat(-1);
    if (!t.isActive()) t.restart();
  };
  const onLeave = (e: React.PointerEvent<HTMLElement>, key?: string) => {
    const t = key ? hoverFx.current[key] : undefined;
    if (t?.isActive()) t.repeat(0).play();
    gsap.to(e.currentTarget, { rotateX: 0, rotateY: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.6)" });
  };

  return (
    <section ref={root} className="grain relative overflow-hidden bg-ink">
      <div className="pillars mx-auto grid max-w-7xl gap-5 px-4 py-20 [perspective:1200px] sm:px-6 md:grid-cols-3 md:py-28">
        {PILLARS.map(({ key, Icon, tag, title, body }, i) => (
          <article
            key={key}
            onPointerEnter={() => onEnter(key)}
            onPointerMove={onMove}
            onPointerLeave={(e) => onLeave(e, key)}
            className="pillar spotlight group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-ink-3/80 to-ink p-7 [transform-style:preserve-3d] md:p-8"
          >
            {/* Orbiting light around the border */}
            <span aria-hidden className="pillar-border" style={{ animationDelay: `${i * -2}s` }} />

            <div className="flex items-center justify-between">
              <span className={`pillar-badge b-${key} relative grid h-20 w-20 place-items-center overflow-hidden rounded-2xl border border-hi/40 bg-hi/10 text-hi`}>
                <span aria-hidden className="pillar-flash invisible absolute inset-0 rounded-2xl bg-hi/40 opacity-0" />
                <span aria-hidden className="pillar-shine absolute inset-y-0 left-1/4 w-1/2 motion-reduce:hidden -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                {key === "pin" && (
                  <span aria-hidden className="pillar-ripple invisible absolute bottom-3 opacity-0 left-1/2 -ml-5 h-3 w-10 rounded-[50%] border-2 border-hi/70" />
                )}
                <Icon className="pillar-icon relative h-11 w-11" />
              </span>
              <span className="pillar-tag rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                {tag}
              </span>
            </div>

            <h3 className="pillar-title mt-7 overflow-hidden font-display text-3xl font-bold uppercase tracking-wide">
              <span className="block">{title}</span>
            </h3>
            <div className="pillar-line my-4 h-px w-full bg-gradient-to-r from-hi via-white/20 to-transparent" />
            <p className="pillar-body max-w-sm text-lg leading-relaxed text-white/65">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
