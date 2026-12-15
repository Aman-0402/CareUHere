import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { t } from "../i18n";
import { CLINIC } from "../site";

export default function Marquee() {
  const [paused, setPaused] = useState(false);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {CLINIC.services.map(([title]) => (
        <li key={title} className="flex items-center gap-8 pr-8 font-display text-2xl font-bold whitespace-nowrap sm:text-4xl">
          {t(title)}
          <span className="size-3 rounded-full bg-ink" aria-hidden />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee-box relative my-10 -rotate-1 bg-sun py-5" data-paused={paused}>
      <div className="overflow-hidden"><div className="marquee flex w-max">{row(false)}{row(true)}</div></div>
      <button type="button" className="btn absolute -top-5 right-4 size-11 px-0" onClick={() => setPaused(!paused)} aria-label={paused ? t("Play moving list") : t("Pause moving list")}>
        {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
      </button>
    </div>
  );
}
