import { useEffect, useState } from "react";
import { indiaNow } from "./logic.js";

/** India time, refreshed twice a minute so "open now" stays true on an open tab. */
export function useNow() {
  const [now, setNow] = useState(indiaNow);
  useEffect(() => {
    const id = setInterval(() => setNow(indiaNow()), 30_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** Scroll reveals and the pointer glow. Content stays visible if the visitor prefers no motion. */
export function useMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("motion");

    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        seen.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => seen.observe(el));

    const glow = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>("[data-glow]");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    };
    addEventListener("pointermove", glow, { passive: true });
    return () => {
      seen.disconnect();
      removeEventListener("pointermove", glow);
    };
  }, []);
}
