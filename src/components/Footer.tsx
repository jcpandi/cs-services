import { PHONE_DISPLAY, PHONE_HREF, SERVICES } from "@/lib/site";
import { PhoneIcon, ShieldIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-20 lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-cs-white.png" alt="CS Septic & Services" className="h-20 w-auto" />
          <p className="mt-5 max-w-sm text-white/55">
            Septic repair, new systems and service for homeowners across South Carolina.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/70">
            <ShieldIcon className="h-5 w-5 text-hi" /> Licensed &amp; insured
          </p>
        </div>
        <div>
          <p className="mb-4 font-display text-xl font-bold uppercase tracking-wider text-white/90">Services</p>
          <ul className="space-y-2 text-white/55">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <a href={`#service-${s.key}`} data-flash="true" className="transition hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 font-display text-xl font-bold uppercase tracking-wider text-white/90">Call us</p>
          <a href={PHONE_HREF} className="inline-flex items-center gap-2 font-display text-3xl font-bold text-white transition hover:text-hi">
            <PhoneIcon className="h-6 w-6 text-hi" /> {PHONE_DISPLAY}
          </a>
          <p className="mt-3 text-white/55">Serving South Carolina</p>
          <a href="#estimate" className="mt-5 inline-block font-semibold uppercase tracking-wider text-hi transition hover:text-hi-2">
            Request a free estimate →
          </a>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-3 border-t border-white/10 px-4 pt-6 text-sm text-white/40 sm:flex-row sm:px-6">
        <p>© 2026 CS Septic &amp; Services. All rights reserved.</p>
        <p className="flex gap-5">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
        </p>
      </div>
    </footer>
  );
}
