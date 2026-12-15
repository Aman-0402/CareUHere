import { MessageCircle } from "lucide-react";
import { BOOK, enquiry } from "../clinic";
import Heartbeat from "./Heartbeat";

/** Animated headline, one word after another. */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}><span className="word rise" style={{ "--delay": `${i * 0.07}s` } as React.CSSProperties}>{w}</span>{" "}</span>
      ))}
    </>
  );
}

export function PageHead({ title, text }: { title: string; text: string }) {
  return (
    <section className="wrap pt-4 sm:pt-6">
      <div className="overflow-hidden rounded-[2rem] bg-ink px-6 pt-12 pb-6 text-white sm:px-12 sm:pt-20">
        <h1 className="max-w-[16ch] font-display text-[clamp(2.5rem,1.4rem+3.4vw,4.75rem)] leading-[1.02] font-bold tracking-tight"><Words text={title} /></h1>
        <p className="rise mt-4 max-w-[48ch] text-lg text-white/80 sm:text-xl" style={{ "--delay": "0.35s" } as React.CSSProperties}>{text}</p>
        <Heartbeat className="mt-8 text-sun" />
      </div>
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="wrap py-14">
      <div data-reveal className="rounded-[2rem] bg-accent px-6 py-12 text-center text-white sm:py-16">
        <h2 className="title text-balance">Not feeling well? Send us a message.</h2>
        <Heartbeat className="mx-auto mt-6 max-w-3xl text-sun" />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a className="btn btn-sun btn-lg" href={BOOK}>Book appointment</a>
          <a className="btn btn-ghost btn-lg" href={enquiry} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden />WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
