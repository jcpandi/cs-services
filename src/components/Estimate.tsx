"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES, type ServiceKey } from "@/lib/site";
import { ArrowIcon, CheckIcon, PhoneIcon, ServiceIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SYMPTOMS: { label: string; service: ServiceKey; urgent?: boolean }[] = [
  { label: "Slow or gurgling drains", service: "repair" },
  { label: "Sewage smell", service: "repair", urgent: true },
  { label: "Backup in the house", service: "repair", urgent: true },
  { label: "Soggy or extra-green yard", service: "drainfield" },
  { label: "Pump alarm going off", service: "pumps", urgent: true },
  { label: "Aerobic unit acting up", service: "aerobic" },
  { label: "Have to dig to find the tank", service: "risers" },
  { label: "Building a new home", service: "new" },
  { label: "Old system needs replacing", service: "new" },
];

export default function Estimate() {
  const root = useRef<HTMLElement>(null);
  const recRef = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [service, setService] = useState<ServiceKey | "">("");
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  // Service cards elsewhere on the page can preselect the service
  useEffect(() => {
    const on = (e: Event) => {
      setService((e as CustomEvent<ServiceKey>).detail);
      setPicked(null);
    };
    window.addEventListener("cs:estimate", on);
    return () => window.removeEventListener("cs:estimate", on);
  }, []);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".est-head > *", {
          y: 50,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".est-head", start: "top 80%" },
        });
        gsap.from(".sym", {
          scale: 0.85,
          autoAlpha: 0,
          stagger: 0.04,
          duration: 0.6,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".sym-wrap", start: "top 85%" },
        });
        gsap.from(".est-form", {
          y: 80,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".est-form", start: "top 85%" },
        });
      });
    },
    { scope: root }
  );

  // Animate the recommendation card whenever the selection changes
  useGSAP(
    () => {
      if (picked === null || !recRef.current) return;
      gsap.fromTo(
        recRef.current,
        { y: 20, autoAlpha: 0, scale: 0.97 },
        { y: 0, autoAlpha: 1, scale: 1, duration: 0.55, ease: "power3.out" }
      );
    },
    { dependencies: [picked], scope: root }
  );

  const pick = (i: number) => {
    setPicked(i);
    setService(SYMPTOMS[i].service);
    gsap.fromTo(".svc-select", { boxShadow: "0 0 0 6px rgba(255,106,19,0.6)" }, { boxShadow: "0 0 0 0px rgba(255,106,19,0)", duration: 1.2, ease: "power2.out" });
  };

  const rec = picked !== null ? SYMPTOMS[picked] : null;
  const recService = rec ? SERVICES.find((s) => s.key === rec.service)! : null;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo only: this form is not connected to anything yet.
    const tl = gsap.timeline();
    tl.to(".est-fields", { autoAlpha: 0, y: -20, duration: 0.35, ease: "power2.in" }).add(() => setSent(true));
  };

  useGSAP(
    () => {
      if (!sent) return;
      gsap
        .timeline()
        .from(".est-done-ring", { scale: 0, rotate: -120, duration: 0.8, ease: "back.out(2.2)" })
        .fromTo(".est-done-check path", { strokeDasharray: 40, strokeDashoffset: 40 }, { strokeDashoffset: 0, duration: 0.5 }, "-=0.3")
        .from(".est-done-text > *", { y: 20, autoAlpha: 0, stagger: 0.1, duration: 0.5 }, "-=0.2");
    },
    { dependencies: [sent], scope: root }
  );

  return (
    <section id="estimate" ref={root} className="relative overflow-hidden bg-ink-2 py-24 md:py-32">
      <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-hi/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Left: symptom picker */}
        <div>
          <div className="est-head">
            <p className="mb-3 font-semibold uppercase tracking-[0.25em] text-hi">Free estimate</p>
            <h2 className="font-display text-5xl font-extrabold uppercase italic leading-[0.9] sm:text-7xl">
              What&apos;s going on<br />with your system?
            </h2>
            <p className="mt-5 max-w-lg text-lg text-white/65">
              Tap what you&apos;re seeing and we&apos;ll point you to the right fix, then fill in the form for a free estimate.
            </p>
          </div>

          <div className="sym-wrap mt-8 flex flex-wrap gap-2.5">
            {SYMPTOMS.map((s, i) => (
              <button
                key={s.label}
                type="button"
                onClick={() => pick(i)}
                aria-pressed={picked === i}
                className={`sym rounded-full border px-4 py-2.5 text-[15px] font-semibold transition-colors duration-300 ${
                  picked === i
                    ? "border-hi bg-hi text-white shadow-[0_10px_30px_-10px_#ff6a13]"
                    : "border-white/15 bg-white/[0.03] text-white/80 hover:border-white/40 hover:text-white"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="mt-8 lg:min-h-[170px]">
            {rec && recService ? (
              <div ref={recRef} className="flex gap-5 rounded-3xl border border-white/10 bg-ink p-6">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-hi text-white">
                  <ServiceIcon k={recService.key} className="h-9 w-9" />
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Sounds like</p>
                  <p className="font-display text-3xl font-bold uppercase tracking-wide">{recService.title}</p>
                  <p className="mt-1 text-white/65">{recService.blurb}</p>
                  {rec.urgent && (
                    <a href={PHONE_HREF} className="mt-4 inline-flex items-center gap-2 rounded-full bg-hi/15 px-4 py-2 font-semibold text-hi-2 ring-1 ring-hi/40 transition hover:bg-hi hover:text-white">
                      <PhoneIcon className="h-4 w-4" /> This can get worse fast. Call {PHONE_DISPLAY}
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center rounded-3xl border border-dashed lg:min-h-[170px] border-white/10 p-6 text-white/40">
                Pick a symptom above to see what it usually means.
              </div>
            )}
          </div>
        </div>

        {/* Right: form */}
        <div className="est-form relative rounded-[2rem] border border-white/10 bg-gradient-to-b from-ink-3 to-ink p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-9">
          {!sent ? (
            <form onSubmit={onSubmit} className="est-fields space-y-4">
              <div>
                <h3 className="font-display text-4xl font-extrabold uppercase italic">Get your free estimate</h3>
                <p className="mt-1 text-white/55">Takes 30 seconds. We&apos;ll call you back.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-white/70">Name</span>
                  <input required className="field" name="name" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-white/70">Phone</span>
                  <input required className="field" name="phone" type="tel" autoComplete="tel" placeholder="(555) 555-5555" />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-white/70">Address or ZIP</span>
                <input className="field" name="address" autoComplete="street-address" placeholder="Where's the job?" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-white/70">Service needed</span>
                <select
                  className="field svc-select appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22white%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat pr-10"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value as ServiceKey)}
                >
                  <option value="">Not sure / other</option>
                  {SERVICES.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-white/70">
                  Details <span className="font-normal text-white/40">(optional)</span>
                </span>
                <textarea className="field min-h-[96px] resize-y" name="details" placeholder="Tell us what's happening" />
              </label>
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-hi px-6 py-4 font-display text-2xl font-bold uppercase tracking-wide text-white shadow-[0_20px_50px_-15px_rgba(255,106,19,0.9)] transition hover:bg-hi-2"
              >
                Request free estimate
                <ArrowIcon className="h-5 w-5 transition group-hover:translate-x-1" />
              </button>
              <p className="text-center text-sm text-white/50">
                Rather talk? Call{" "}
                <a href={PHONE_HREF} className="font-semibold text-white underline decoration-hi underline-offset-4">
                  {PHONE_DISPLAY}
                </a>
              </p>
            </form>
          ) : (
            <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
              <span className="est-done-ring grid h-24 w-24 place-items-center rounded-full bg-hi shadow-[0_0_60px_-5px_#ff6a13]">
                <CheckIcon className="est-done-check h-12 w-12 text-white" />
              </span>
              <div className="est-done-text">
                <h3 className="mt-8 font-display text-5xl font-extrabold uppercase italic">
                  Thanks{name ? `, ${name.split(" ")[0]}` : ""}!
                </h3>
                <p className="mt-3 max-w-sm text-lg text-white/65">We got your request and will call you back shortly.</p>
                <p className="mt-6 text-white/50">
                  Need help right now?{" "}
                  <a href={PHONE_HREF} className="font-semibold text-white underline decoration-hi underline-offset-4">
                    {PHONE_DISPLAY}
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
