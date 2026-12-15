import { useEffect } from "react";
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

  // The page is drawn after the browser looks for #section, so jump there once it exists.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden />
      <Header page={page} />
      <main className="overflow-x-clip"><Page /></main>

      <footer className="mt-12 border-t border-line bg-white pb-24 pt-8 md:pb-8">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-4">
            {PAGES.map((p) => <a key={p.id} href={p.href}>{p.label}</a>)}
          </nav>
          <p>Demo site for a fictional clinic. Photos from Pexels and Unsplash.</p>
          {DEVELOPER.name && (
            <p>
              Website by {DEVELOPER.phone
              ? <a className="font-semibold text-accent underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${CLINIC.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a>
              : <span className="font-semibold">{DEVELOPER.name}</span>}
            </p>
          )}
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
