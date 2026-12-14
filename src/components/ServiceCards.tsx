import { PAGES } from "../clinic";
import { CLINIC, PHOTO_FOCUS, SERVICE_PHOTOS } from "../site";

const servicesPage = PAGES[1].href;
// Wide and narrow cards swap sides on each row.
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function ServiceCards() {
  const withPhoto = CLINIC.services.filter(([title]) => SERVICE_PHOTOS[title]);
  const textOnly = CLINIC.services.filter(([title]) => !SERVICE_PHOTOS[title]);

  return (
    <section className="wrap py-14 sm:py-20" aria-labelledby="care-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="care-title" className="title">Care for the whole family</h2>
          <p className="mt-3 max-w-[46ch] text-lg text-muted">From a fever to regular sugar and blood pressure checks.</p>
        </div>
        <a className="btn btn-lg" href={servicesPage}>See all services</a>
      </div>

      <ul className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-12">
        {withPhoto.map(([title, text], i) => (
          <li key={title} className={`relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:p-8 lg:min-h-[28rem] ${spans[i % spans.length]}`}>
            <img src={SERVICE_PHOTOS[title]} alt="" style={{ objectPosition: PHOTO_FOCUS[title] }} loading="lazy" className="absolute inset-0 -z-20 size-full object-cover"
              onError={(e) => e.currentTarget.remove()} />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 via-35% to-transparent to-70%" />
            <h3 className="font-display text-3xl font-bold tracking-tight">{title}</h3>
            <p className="mt-1 text-lg text-white/85">{text}</p>
          </li>
        ))}
        {textOnly.map(([title, text], i) => (
          <li key={title} className={`rounded-[2rem] p-6 sm:p-8 lg:col-span-6 ${i % 2 ? "bg-accent text-white" : "bg-sun"}`}>
            <h3 className="font-display text-3xl font-bold tracking-tight">{title}</h3>
            <p className="mt-1 text-lg">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
