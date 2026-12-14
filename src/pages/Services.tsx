import { CallToAction, PageHead } from "../components/Blocks";
import Photo from "../components/Photo";
import Steps from "../components/Steps";
import { BOOK } from "../clinic";
import { CLINIC } from "../site";

export default function Services() {
  return (
    <>
      <PageHead title="What we treat" text="Everyday family care, checks and tests in one place." />
      <section className="wrap grid gap-16 py-16 lg:gap-24">
        {CLINIC.services.map(([title, text], i) => (
          <article key={title} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
            <div data-reveal className={i % 2 ? "md:order-2" : ""}>
              <div data-glow className="aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink"><Photo title={title} /></div>
            </div>
            <div data-reveal style={{ "--delay": "0.15s" } as React.CSSProperties}>
              <h2 className="title">{title}</h2>
              <p className="mt-3 max-w-[40ch] text-xl text-muted">{text}</p>
              <a className="btn btn-primary btn-lg mt-6" href={BOOK}>Book appointment</a>
            </div>
          </article>
        ))}
      </section>
      <Steps />
      <CallToAction />
    </>
  );
}
