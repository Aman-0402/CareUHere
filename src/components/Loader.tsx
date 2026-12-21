import { useEffect, useRef, useState } from "react";
import { t } from "../i18n";
import { CLINIC } from "../site";

const KEY = "careuhere-intro";
const SECONDS = 3.8;

/** Phones get the flat drawing, so they never download Three.js. */
const onPhone = () => !matchMedia("(min-width: 760px)").matches;

/** Show the intro once per visit, and not with reduced motion. Wide screens also need WebGL2. `?intro` forces it. */
function wantsIntro() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (!onPhone() && typeof WebGL2RenderingContext === "undefined") return false;
    if (new URLSearchParams(location.search).has("intro")) return true;
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/** A heart and a pulse line, drawn. */
function Flat() {
  return (
    <svg className="intro-pulse" viewBox="0 0 240 180" fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path className="draw d1" pathLength="1" stroke="#ff5c72" strokeWidth="6" d="M120 140 C40 92 58 24 120 60 C182 24 200 92 120 140 Z" />
      <path className="draw d2" pathLength="1" stroke="#66f0b0" strokeWidth="5" d="M6 96 H70 L82 84 L92 96 L102 118 L118 44 L134 132 L144 96 H234" />
    </svg>
  );
}

/** A full-screen intro: the cross comes together, the name appears, and the page shows. */
export default function Loader() {
  const [open, setOpen] = useState(wantsIntro);
  const [flat] = useState(onPhone);
  const [ready, setReady] = useState(false);
  const host = useRef<HTMLDivElement>(null);

  const close = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: the intro will just show again */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("intro");
    let gone = false;
    let stop = () => {};
    let timer = 0;
    let stuck = 0;
    // The clock and the words start when there is something to see.
    const run = () => {
      clearTimeout(stuck);
      setReady(true);
      timer = window.setTimeout(close, SECONDS * 1000);
    };
    if (flat) run();
    else {
      // If the scene has not drawn soon, open the site rather than leave a blank screen.
      stuck = window.setTimeout(close, 5000);
      import("../three/view")
        .then(({ startIntro }) => {
          if (!gone && host.current) stop = startIntro(host.current, run, close);
        })
        .catch(close);
    }
    return () => {
      gone = true;
      clearTimeout(timer);
      clearTimeout(stuck);
      stop();
      html.classList.remove("intro");
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className={`intro-screen ${ready ? "go" : ""}`} role="status" aria-label={t("Loading {name}", { name: CLINIC.name })}>
      <div ref={host} className="absolute inset-0 grid place-items-center overflow-hidden" aria-hidden>
        {flat && <Flat />}
      </div>
      {ready && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[max(2rem,env(safe-area-inset-bottom))] px-4 text-center" aria-hidden>
          <p className="intro-name font-display text-6xl font-bold sm:text-8xl">{CLINIC.name}</p>
          <p className="intro-tag text-xl sm:text-2xl">{t(CLINIC.tagline)}</p>
        </div>
      )}
      <button type="button" onClick={close} className="btn btn-ghost absolute right-4 top-4">{t("Skip")}</button>
    </div>
  );
}
