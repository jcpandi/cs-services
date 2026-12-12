import { CTA_LABEL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import { ArrowIcon, PhoneIcon } from "./Icons";

const FAQS = [
  {
    q: "What happens after I request an estimate?",
    a: "We call you to talk through what's going on and set up an estimate. We explain what we find and what your options are, in plain language, before any work starts.",
  },
  {
    q: "Do I need a repair or a whole new system?",
    a: "Not every problem means replacing the system. Often it's one part, such as a pump, a lid or a section of line. We look at your system first, then recommend the fix that suits it, not the biggest job.",
  },
  {
    q: "Sewage is backing up into my home. What should I do?",
    a: "Stop using water in the house, including toilets, sinks, showers and the washing machine. Keep children and pets away from the affected area, and call us instead of using the form.",
  },
  {
    q: "What if I don't know what's wrong, or where my tank is?",
    a: "That's fine. Choose \"Not sure yet\" on the form and describe what you're noticing, such as slow drains, odors or a wet patch in the yard. We'll work out the rest with you.",
  },
  {
    q: "Do you work in my area?",
    a: "We serve homeowners across South Carolina. Call or send the form with your town and we'll confirm.",
  },
];

/** Answers the usual hesitations right after the form. Native <details>, so it works without JS. */
export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-cream py-12 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-4">Common questions</p>
          <h2 className="display text-[clamp(2.6rem,5.4vw,4.6rem)] text-forest">Before you call.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Still have a question? Ask us directly. You don&apos;t need to know what&apos;s wrong first.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start xl:flex-row">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-hi-2 px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-hi-3"
            >
              <PhoneIcon className="h-5 w-5" /> Call {PHONE_DISPLAY}
            </a>
            <a
              href="#estimate"
              className="group inline-flex items-center justify-center gap-2.5 rounded-2xl border border-forest/25 px-6 py-4 text-lg font-semibold text-forest transition-colors hover:border-forest"
            >
              {CTA_LABEL}
              <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="divide-y divide-ink/10 rounded-[28px] bg-paper px-6 ring-1 ring-ink/5 sm:px-8">
          {FAQS.map(({ q, a }, i) => (
            <details key={q} name="faq" open={i === 0} className="group/faq">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {q}
                <span
                  aria-hidden
                  className="relative h-8 w-8 shrink-0 rounded-full bg-sage before:absolute before:left-1/2 before:top-1/2 before:h-0.5 before:w-3.5 before:-translate-x-1/2 before:-translate-y-1/2 before:bg-forest after:absolute after:left-1/2 after:top-1/2 after:h-3.5 after:w-0.5 after:-translate-x-1/2 after:-translate-y-1/2 after:bg-forest after:transition-transform group-open/faq:after:scale-y-0"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-[17px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
