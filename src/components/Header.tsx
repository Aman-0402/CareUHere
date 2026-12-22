import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BOOK, PAGES } from "../clinic";
import { getLang, setLang, t } from "../i18n";
import { CLINIC } from "../site";

export function Logo() {
  return (
    <a href={PAGES[0].href} className="flex items-center gap-2 font-display text-xl font-bold tracking-tight min-[360px]:gap-2.5 min-[360px]:text-2xl">
      <svg viewBox="0 0 32 32" className="size-8 min-[360px]:size-9" aria-hidden>
        <rect width="32" height="32" rx="10" className="fill-accent" />
        <path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="white" />
        <circle cx="26" cy="6" r="5" className="fill-sun stroke-white" strokeWidth="2" />
      </svg>
      {CLINIC.name}
    </a>
  );
}

/** Shows the other language's own name, so a reader can always find it. */
function LanguageSwitch() {
  const other = getLang() === "hi" ? "en" : "hi";
  return (
    <button type="button" className="btn min-h-11 px-3 min-[360px]:px-4" lang={other} onClick={() => setLang(other)}
      aria-label={other === "hi" ? "हिन्दी में देखें" : "View in English"}>
      {other === "hi" ? "हिन्दी" : "English"}
    </button>
  );
}

export default function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false);
  const links = PAGES.map((p) => (
    <a key={p.id} href={p.href} aria-current={p.id === page ? "page" : undefined} className="nav-link">
      {t(p.label)}
    </a>
  ));

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex min-h-18 items-center justify-between gap-2 sm:gap-4">
        <Logo />
        <nav aria-label={t("Main")} className="hidden gap-2 lg:flex">{links}</nav>
        <div className="flex items-center gap-1.5 min-[360px]:gap-2">
          <LanguageSwitch />
          <a className="btn btn-primary hidden md:inline-flex" href={BOOK}>{t("Book appointment")}</a>
          <button className="btn size-11 px-0 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={t("Menu")}>
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>
      {open && <nav id="menu" aria-label={t("Main")} className="menu wrap grid gap-1 pb-4 lg:hidden">{links}</nav>}
    </header>
  );
}
