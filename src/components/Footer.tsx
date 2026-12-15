import { MapPin, MessageCircle, Phone, UserPlus } from "lucide-react";
import { BOOK, PAGES, PITCH, directions, enquiry } from "../clinic";
import { groupHours, openStatus, whatsappUrl } from "../logic.js";
import { useNow } from "../motion";
import { CLINIC, DEVELOPER } from "../site";
import { Logo } from "./Header";
import SaveContact from "./SaveContact";

const heading = "font-display text-lg font-bold text-white";
const link = "underline-offset-4 hover:underline";

export default function Footer() {
  const now = useNow();
  const status = openStatus(CLINIC.hours, now);

  return (
    <footer className="mt-12 bg-ink pt-12 pb-28 text-white/80 md:pb-10">
      <div className="wrap grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.1fr_0.7fr]">
        <div className="grid content-start gap-4">
          <div className="text-white"><Logo /></div>
          <p className="max-w-[32ch]">{CLINIC.tagline}. Send one message and the clinic confirms your time.</p>
          <p className={`flex items-center gap-2.5 font-semibold ${status.open ? "text-[#7ee2a8]" : "text-sun"}`}>
            <span className="size-2.5 shrink-0 rounded-full bg-current" aria-hidden />{status.text}
          </p>
          <a className="btn btn-sun self-start" href={BOOK}>Book appointment</a>
        </div>

        <div className="grid content-start gap-3">
          <h2 className={heading}>Visit us</h2>
          <p className="max-w-[30ch]">{CLINIC.address}</p>
          <a className={`flex items-center gap-2 font-semibold text-white ${link}`} href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />Get directions</a>
          {CLINIC.phone && (
            <a className={`flex items-center gap-2 font-semibold text-white ${link}`} href={`tel:+91${CLINIC.phone}`}><Phone size={18} aria-hidden />{CLINIC.phone.slice(0, 5)} {CLINIC.phone.slice(5)}</a>
          )}
          <a className={`flex items-center gap-2 font-semibold text-white ${link}`} href={enquiry} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp us</a>
          {CLINIC.phone && <SaveContact className={`flex items-center gap-2 text-left font-semibold text-white ${link}`}><UserPlus size={18} aria-hidden />Add to contacts</SaveContact>}
        </div>

        <div className="grid content-start gap-3">
          <h2 className={heading}>Hours</h2>
          <dl className="grid gap-2">
            {groupHours(CLINIC.hours).map(({ days, label, text }) => (
              <div key={label} className={days.includes(now.day) ? "text-white" : ""}>
                <dt className="font-semibold">{label}{days.includes(now.day) && <span className="ml-2 rounded-full bg-sun px-2 py-0.5 text-xs font-bold text-ink">Today</span>}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <nav aria-label="Footer" className="grid content-start gap-3">
          <h2 className={heading}>Pages</h2>
          {PAGES.map((p) => <a key={p.id} className={`w-fit ${link}`} href={p.href}>{p.label}</a>)}
        </nav>
      </div>

      <div className="wrap mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 text-sm text-white/70">
        <p>Demo site for a fictional clinic. Photos from Pexels.</p>
        {DEVELOPER.name && (
          <p>
            Website by {DEVELOPER.phone
              ? <a className="font-semibold text-white underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${CLINIC.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a>
              : <span className="font-semibold text-white">{DEVELOPER.name}</span>}
            {" · "}<a className="underline" href={PITCH}>Get a website like this</a>
          </p>
        )}
      </div>
    </footer>
  );
}
