import { t } from "../i18n";

const STEPS = [
  ["Choose doctor and date", "Fill a short form with your name and the day you want."],
  ["Send it on WhatsApp", "Your details open as a ready message. You press send."],
  ["Get your time", "The clinic replies and confirms when to come."],
];

export default function Steps() {
  return (
    <section className="wrap py-14 sm:py-20" aria-labelledby="steps-title">
      <h2 id="steps-title" data-reveal className="title">{t("Booking takes one message")}</h2>
      <div data-reveal className="relative mt-10">
        <div className="step-line absolute top-8 right-[16%] left-[16%] hidden h-1 rounded bg-sun md:block" aria-hidden />
        <ol className="grid gap-8 md:grid-cols-3">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-ink font-display text-2xl font-bold text-white ring-8 ring-page">{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-bold">{t(title)}</h3>
                <p className="mt-1 max-w-[34ch] text-muted">{t(text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
