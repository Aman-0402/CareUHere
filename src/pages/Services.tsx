import { CallToAction, PageHead } from "../components/Blocks";
import Photo from "../components/Photo";
import Steps from "../components/Steps";
import { PAGES } from "../clinic";
import { CLINIC, SERVICE_PHOTOS } from "../site";

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const book = (title: string) => `${PAGES[3].href}?note=${encodeURIComponent(title)}#book`;

export default function Services() {
  return (
    <>
      <PageHead title="What we treat" text="Everyday family care, checks and tests in one place." photo={SERVICE_PHOTOS["General check-up"]} />

      <div className="sticky top-18 z-10 mt-4 bg-page/90 backdrop-blur">
        <nav aria-label="Jump to a service" className="wrap flex gap-2 overflow-x-auto py-3">
          {CLINIC.services.map(([title]) => (
            <a key={title} href={`#${slug(title)}`} className="btn shrink-0 whitespace-nowrap">{title}</a>
          ))}
        </nav>
      </div>

      <section className="wrap grid gap-16 py-12 lg:gap-24 lg:py-16">
        {CLINIC.services.map(([title, text], i) => (
          <article key={title} id={slug(title)} className="grid scroll-mt-40 items-center gap-6 md:grid-cols-2 md:gap-12">
            <div data-reveal className={i % 2 ? "md:order-2" : ""}>
              <div data-glow className="aspect-[5/4] overflow-hidden rounded-[2rem] bg-ink"><Photo title={title} /></div>
            </div>
            <div data-reveal style={{ "--delay": "0.15s" } as React.CSSProperties}>
              <h2 className="title">{title}</h2>
              <p className="mt-3 max-w-[40ch] text-xl text-muted">{text}</p>
              <a className="btn btn-primary btn-lg mt-6" href={book(title)}>Book {title}</a>
            </div>
          </article>
        ))}
      </section>
      <Steps />
      <CallToAction />
    </>
  );
}
