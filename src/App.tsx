import { MessageCircle, Phone } from "lucide-react";
import Header, { Logo } from "./components/Header";
import { BOOK, PAGES, enquiry } from "./clinic";
import { whatsappUrl } from "./logic.js";
import { useMotion } from "./motion";
import Contact from "./pages/Contact";
import Doctors from "./pages/Doctors";
import Home from "./pages/Home";
import Services from "./pages/Services";
import { CLINIC, DEVELOPER } from "./site";

const views = { home: Home, services: Services, doctors: Doctors, contact: Contact };

export default function App({ page }: { page: keyof typeof views }) {
  const Page = views[page];
  useMotion();

  return (
    <>
      <div className="scroll-progress" aria-hidden />
      <p className="bg-ink px-4 py-2 text-center text-sm text-white">
        Sample website. Names, doctors and address are placeholders.
      </p>
      <Header page={page} />
      <main className="overflow-x-clip"><Page /></main>

      <footer className="mt-12 border-t border-line bg-white pb-24 pt-8 md:pb-8">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-4">
            {PAGES.map((p) => <a key={p.id} href={p.href}>{p.label}</a>)}
          </nav>
          <p>Stock photos from Pexels and Unsplash.</p>
          <p>
            Website by {DEVELOPER.phone
              ? <a className="font-semibold text-accent underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${CLINIC.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a>
              : <span className="font-semibold">{DEVELOPER.name}</span>}
          </p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-20 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {CLINIC.phone && <a className="btn flex-1" href={`tel:+91${CLINIC.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn flex-1" href={enquiry} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-primary flex-1" href={BOOK}>Book</a>
      </nav>
    </>
  );
}
