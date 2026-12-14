import { MessageCircle, Phone } from "lucide-react";
import ServiceCards from "../components/ServiceCards";
import ClinicScene from "../components/ClinicScene";
import { BOOK, directions, enquiry, sessions } from "../clinic";
import { DAYS, indiaNow, openStatus } from "../logic.js";
import { CLINIC, HERO_PHOTO } from "../site";

export default function Home() {
  const now = indiaNow();
  const status = openStatus(CLINIC.hours, now);

  return (
    <>
      <section className="wrap py-4 sm:py-6">
        <div className="grid overflow-hidden rounded-[2rem] bg-ink text-white lg:min-h-[min(44rem,calc(100svh-18rem))] lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:py-8 xl:px-20">
            <h1 className="font-display text-[clamp(2.5rem,1.4rem+3.4vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-balance">
              See a doctor near you, without the long wait
            </h1>
            <p className="mt-6 max-w-[34ch] text-lg text-white/80 sm:text-xl">
              {CLINIC.tagline}. Choose your doctor and date, send one message, and the clinic confirms your time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-sun btn-lg" href={BOOK}>Book appointment</a>
              <a className="btn btn-ghost btn-lg" href={enquiry} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden />WhatsApp us</a>
              {CLINIC.phone && <a className="btn btn-ghost btn-lg" href={`tel:+91${CLINIC.phone}`}><Phone size={20} aria-hidden />Call</a>}
            </div>
          </div>

          <div className="relative min-h-80 sm:min-h-112">
            <div className="absolute inset-0">
              <ClinicScene name={CLINIC.name} />
              {HERO_PHOTO && (
                <img src={HERO_PHOTO} alt="A doctor talking with a patient" className="absolute inset-0 size-full object-cover"
                  onError={(e) => e.currentTarget.remove()} />
              )}
            </div>
          </div>
        </div>

        <dl className="relative mx-3 -mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-xl shadow-ink/10 sm:mx-8 md:grid-cols-3">
          <div className="bg-white p-5 sm:p-6">
            <dt className={`font-display text-xl font-bold ${status.open ? "text-open" : "text-closed"}`}>{status.text}</dt>
            <dd className="mt-1 text-muted">{DAYS[now.day]}: {sessions(now.day)}</dd>
          </div>
          <div className="bg-white p-5 sm:p-6">
            <dt className="font-display text-xl font-bold">Find us</dt>
            <dd className="mt-1 text-muted">
              {CLINIC.address}<br />
              <a className="font-semibold text-accent underline underline-offset-4" href={directions} target="_blank" rel="noreferrer">Get directions</a>
            </dd>
          </div>
          <div className="bg-sun-soft p-5 sm:p-6">
            <dt className="font-display text-xl font-bold">In an emergency</dt>
            <dd className="mt-1 text-muted">Call <a className="font-bold text-ink underline" href="tel:112">112</a> or go to the nearest hospital.</dd>
          </div>
        </dl>
      </section>
      <ServiceCards />
    </>
  );
}
