import { CallToAction, PageHead } from "../components/Blocks";
import DayLine from "../components/DayLine";
import DoctorPanels from "../components/DoctorPanels";
import { BOOK } from "../clinic";
import { t } from "../i18n";
import { SERVICE_PHOTOS } from "../site";

export default function Doctors() {
  return (
    <>
      <PageHead title="Our doctors" text="Choose who you would like to see, then send your request on WhatsApp."
        photo={SERVICE_PHOTOS["Diabetes and BP care"]} focus="75% 30%" />
      <section className="wrap py-14" aria-label={t("Doctor profiles")}><DoctorPanels /></section>

      <section className="wrap pb-6" aria-labelledby="unsure-title">
        <div data-reveal className="flex flex-wrap items-center justify-between gap-6 rounded-[2rem] border border-line bg-white p-6 sm:p-10">
          <div>
            <h2 id="unsure-title" className="font-display text-3xl font-bold tracking-tight">{t("Not sure who to see?")}</h2>
            <p className="mt-2 max-w-[48ch] text-lg text-muted">{t("Pick any available doctor in the form. The clinic confirms who will see you when it replies.")}</p>
          </div>
          <a className="btn btn-primary btn-lg" href={BOOK}>{t("Book appointment")}</a>
        </div>
      </section>

      <section className="wrap py-10" aria-labelledby="hours-title">
        <h2 id="hours-title" data-reveal className="title mb-8">{t("When to come")}</h2>
        <DayLine />
      </section>
      <CallToAction />
    </>
  );
}
