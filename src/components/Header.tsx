import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BOOK, PAGES } from "../clinic";
import { CLINIC } from "../site";

export function Logo() {
  return (
    <a href={PAGES[0].href} className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight">
      <svg viewBox="0 0 32 32" className="size-9" aria-hidden>
        <rect width="32" height="32" rx="10" className="fill-accent" />
        <path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="white" />
        <circle cx="26" cy="6" r="5" className="fill-sun stroke-white" strokeWidth="2" />
      </svg>
      {CLINIC.name}
    </a>
  );
}

export default function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false);
  const links = PAGES.map((p) => (
    <a key={p.id} href={p.href} aria-current={p.id === page ? "page" : undefined} className="nav-link">
      {p.label}
    </a>
  ));

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex min-h-18 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden gap-2 md:flex">{links}</nav>
        <a className="btn btn-primary hidden md:inline-flex" href={BOOK}>Book appointment</a>
        <button className="btn size-11 px-0 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu">
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>
      {open && <nav id="menu" aria-label="Main" className="menu wrap grid gap-1 pb-4 md:hidden">{links}</nav>}
    </header>
  );
}
