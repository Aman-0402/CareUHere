import { PAGES } from "../clinic";
import { t } from "../i18n";
import { CLINIC } from "../site";
import Photo from "./Photo";

// Wide and narrow cards swap sides on each row.
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function ServiceCards() {
  return (
    <section className="wrap py-14 sm:py-20" aria-labelledby="care-title">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="care-title" className="title">{t("Care for the whole family")}</h2>
          <p className="mt-3 max-w-[46ch] text-lg text-muted">{t("From a fever to regular sugar and blood pressure checks.")}</p>
        </div>
        <a className="btn btn-lg" href={PAGES[1].href}>{t("See all services")}</a>
      </div>

      <ul className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-12">
        {CLINIC.services.map(([title, text], i) => (
          <li key={title} data-reveal className={spans[i % spans.length]} style={{ "--delay": `${(i % 2) * 0.12}s` } as React.CSSProperties}>
            <article data-glow className="isolate flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:p-8 lg:min-h-[28rem]">
              <div className="absolute inset-0 -z-20"><Photo title={title} /></div>
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/45 via-30% to-transparent to-55%" />
              <h3 className="font-display text-3xl font-bold tracking-tight">{t(title)}</h3>
              <p className="mt-1 text-lg text-white/85">{t(text)}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
