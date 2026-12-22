import { MapPin } from "lucide-react";
import { CallToAction } from "../components/Blocks";
import DayLine from "../components/DayLine";
import Doctors from "../components/Doctors";
import Faq from "../components/Faq";
import Facts from "../components/Facts";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import ServiceCards from "../components/ServiceCards";
import Steps from "../components/Steps";
import Tour from "../components/Tour";
import { directions } from "../clinic";
import { rich, t } from "../i18n";
import { CLINIC } from "../site";

export default function Home() {
  return (
    <>
      <Hero />

      <Marquee />
      <Facts />
      <Tour />
      <ServiceCards />
      <Steps />
      <section className="wrap py-14" aria-labelledby="doctors-title">
        <h2 id="doctors-title" data-reveal className="title mb-8">{t("Meet your doctors")}</h2>
        <Doctors />
      </section>
      <section className="wrap py-14" aria-labelledby="when-title">
        <h2 id="when-title" data-reveal className="title mb-8">{t("When and where")}</h2>
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-[2fr_1fr]">
          <DayLine />
          <div data-reveal className="flex flex-col justify-center gap-4 rounded-[2rem] bg-sun-soft p-6 sm:p-10">
            <p className="font-display text-2xl font-bold text-balance">{t(CLINIC.address)}</p>
            <a className="btn self-start" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />{t("Get directions")}</a>
            <p className="text-muted">{rich("In an emergency, call {link} or go to the nearest hospital.", { link: <a className="font-bold text-ink underline" href="tel:112">112</a> })}</p>
          </div>
        </div>
      </section>
      <Faq />
      <CallToAction />
    </>
  );
}
