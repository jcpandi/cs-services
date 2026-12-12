"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CTA_LABEL, PHONE_DISPLAY, PHONE_HREF, SERVICES, type ServiceKey } from "@/lib/site";
import { track } from "@/lib/track";
import { ArrowIcon, CheckIcon, PhoneIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CHEVRON =
  "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2316352b%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat";

const NEXT_STEPS = [
  "Send the basics. A name and number is enough.",
  "We call you to talk through what's going on.",
  "You hear your options in plain language before any work starts.",
];

/** Digits of a US number, without the leading country code. */
const digitsOf = (v: string) => v.replace(/\D/g, "").replace(/^1/, "").slice(0, 10);

function formatPhone(v: string) {
  const d = digitsOf(v);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

function Optional() {
  return <span className="font-normal text-muted">(optional)</span>;
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <span id={id} role="alert" className="mt-1.5 block text-sm font-semibold text-[#a32a12]">
      {children}
    </span>
  );
}

type Errors = { name?: string; phone?: string };

export default function Estimate() {
  const root = useRef<HTMLElement>(null);
  const [service, setService] = useState<ServiceKey | "">("");
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const started = useRef(false);

  // Service cards and the problem picker can preselect the service
  useEffect(() => {
    const on = (e: Event) => {
      setService((e as CustomEvent<ServiceKey>).detail);
      gsap.fromTo(
        ".svc-select",
        { boxShadow: "0 0 0 5px rgba(217,105,43,0.55)" },
        { boxShadow: "0 0 0 0px rgba(217,105,43,0)", duration: 1.4, delay: 0.8, ease: "power2.out" }
      );
    };
    window.addEventListener("cs:estimate", on);
    return () => window.removeEventListener("cs:estimate", on);
  }, []);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".est-head > *", {
          y: 30,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".est-head", start: "top 82%" },
        });
        gsap.from(".est-card", {
          y: 50,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".est-card", start: "top 88%" },
        });
      });
    },
    { scope: root }
  );

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found: Errors = {};
    if (!name.trim()) found.name = "Please add your name so we know who to ask for.";
    if (digitsOf(phone).length !== 10) found.phone = "Please enter a 10-digit phone number so we can call you back.";
    setErrors(found);
    const first = found.name ? "name" : found.phone ? "phone" : null;
    if (first) {
      track("estimate_form_error", { field: first });
      (e.currentTarget.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    track("estimate_form_submit", { service: service || "not_sure" });
    // Demo only: this form is not connected to anything yet.
    gsap.to(".est-fields", { autoAlpha: 0, y: -16, duration: 0.3, ease: "power2.in", onComplete: () => setSent(true) });
  };

  useGSAP(
    () => {
      if (!sent) return;
      gsap
        .timeline()
        .from(".est-done-ring", { scale: 0, duration: 0.6, ease: "back.out(2)" })
        .from(".est-done-text > *", { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.45 }, "-=0.2");
      (root.current?.querySelector(".est-done-text h3") as HTMLElement | null)?.focus();
    },
    { dependencies: [sent], scope: root }
  );

  return (
    <section id="estimate" ref={root} className="scroll-mt-20 bg-paper py-12 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="est-head lg:pt-6">
          <p className="eyebrow mb-4">Free estimate</p>
          <h2 className="display text-[clamp(2.6rem,5.4vw,4.6rem)] text-forest">
            Let&apos;s get your septic system <span className="text-hi">sorted.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Send a few details and we&apos;ll get back to you to talk through the job and set up an estimate.
          </p>

          <ol className="mt-7 space-y-3.5" aria-label="What happens next">
            {NEXT_STEPS.map((s, i) => (
              <li key={s} className="flex items-start gap-3.5 text-[17px] leading-snug text-ink">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest text-sm font-semibold text-white" aria-hidden>
                  {i + 1}
                </span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-3xl bg-sage/70 p-6">
            <p className="font-semibold text-forest">Urgent, or prefer to talk it through?</p>
            <p className="mt-1 text-[15px] text-muted">Call us directly. For a backup, calling is the quickest way to reach us.</p>
            <a
              href={PHONE_HREF}
              className="mt-4 inline-flex items-center gap-3 font-display text-3xl font-bold italic text-forest transition-colors hover:text-hi-2"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-white">
                <PhoneIcon className="h-5 w-5" />
              </span>
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <div className="est-card rounded-[28px] bg-cream p-6 ring-1 ring-ink/5 sm:p-10">
          {!sent ? (
            <form
              onSubmit={onSubmit}
              noValidate
              onFocus={() => {
                if (started.current) return;
                started.current = true;
                track("estimate_form_start");
              }}
              className="est-fields space-y-5"
              aria-label="Estimate request"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-ink">Name</span>
                  <input
                    required
                    className="field"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((x) => ({ ...x, name: undefined }));
                    }}
                  />
                  {errors.name && <FieldError id="name-error">{errors.name}</FieldError>}
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-ink">Phone</span>
                  <input
                    required
                    className="field"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Best number to reach you"
                    value={phone}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    onChange={(e) => {
                      // Only format while typing at the end, so editing mid-number doesn't jump the cursor
                      const { value, selectionStart } = e.target;
                      const adding = value.length > phone.length && selectionStart === value.length;
                      setPhone(adding ? formatPhone(value) : value);
                      setErrors((x) => ({ ...x, phone: undefined }));
                    }}
                    onBlur={() => setPhone((p) => (digitsOf(p).length === 10 ? formatPhone(p) : p))}
                  />
                  {errors.phone && <FieldError id="phone-error">{errors.phone}</FieldError>}
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink">Service needed <Optional /></span>
                <select
                  className={`field svc-select appearance-none pr-10 ${CHEVRON}`}
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value as ServiceKey)}
                >
                  <option value="">Not sure yet</option>
                  {SERVICES.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-ink">What&apos;s going on? <Optional /></span>
                <textarea className="field min-h-[110px] resize-y" name="details" placeholder="Slow drains, odors, a wet patch in the yard, an alarm..." />
              </label>
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-hi-2 px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-hi-3"
              >
                {CTA_LABEL}
                <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-[15px] font-semibold text-forest">
                {["Licensed & insured", "Local to South Carolina"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <CheckIcon className="h-4 w-4 text-hi-2" /> {t}
                  </li>
                ))}
              </ul>
              <p className="text-center text-sm text-muted">
                Rather call? Reach us at{" "}
                <a href={PHONE_HREF} className="font-semibold text-forest underline decoration-hi underline-offset-4">
                  {PHONE_DISPLAY}
                </a>
              </p>
            </form>
          ) : (
            <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
              <span className="est-done-ring grid h-20 w-20 place-items-center rounded-full bg-forest text-white">
                <CheckIcon className="h-10 w-10" />
              </span>
              <div className="est-done-text" aria-live="polite">
                <h3 tabIndex={-1} className="display mt-7 text-5xl text-forest outline-none">
                  Thanks{name ? `, ${name.trim().split(" ")[0]}` : ""}!
                </h3>
                <p className="mt-3 max-w-sm text-lg text-muted">We got your request and will be in touch soon.</p>
                <p className="mt-5 text-muted">
                  Need us sooner? Call{" "}
                  <a href={PHONE_HREF} className="font-semibold text-forest underline decoration-hi underline-offset-4">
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
