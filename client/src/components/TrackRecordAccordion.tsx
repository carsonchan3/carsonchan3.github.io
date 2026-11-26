import { useState } from "react";
import type { WebsiteLanguage } from "@/contexts/LanguageContext";
import { trackRecordMilestones } from "@/lib/trackRecord";

/**
 * Expanding-column photo gallery. Desktop: one column is open at a time and hovering, focusing or clicking
 * another opens it. Phones: a stack of rows where tapping a row opens it.
 */
export default function TrackRecordAccordion({ language }: { language: WebsiteLanguage }) {
  const [active, setActive] = useState(0);
  const zh = language === "zh-Hant";

  return (
    <ul className="flex flex-col gap-2 md:h-[30rem] md:flex-row lg:h-[32rem]">
      {trackRecordMilestones.map((milestone, index) => {
        const open = index === active;
        return (
          <li
            key={milestone.id}
            data-open={open}
            className={`group relative overflow-hidden rounded-lg border bg-[#0D1E29] transition-[flex-grow,height,border-color] duration-500 ease-out motion-reduce:transition-none md:h-auto md:min-w-0 md:basis-0 ${open ? "h-80 border-accent/60 md:grow-[8]" : "h-[4.5rem] border-white/10 md:grow"}`}
            onMouseEnter={() => setActive(index)}
          >
            <img src={milestone.image} alt="" loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover transition duration-500 motion-reduce:transition-none ${open ? "scale-100 opacity-90" : "scale-105 opacity-45 group-hover:opacity-60"}`} style={{ objectPosition: milestone.imagePosition ?? "center" }} />
            <div className={`absolute inset-0 transition-colors duration-500 ${open ? "bg-gradient-to-t from-[#051018] via-[#051018]/40 to-transparent" : "bg-[#051018]/55"}`} />
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              className="absolute inset-0 z-10 flex h-full w-full flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              {/* Collapsed: a row on phones, a narrow column with vertical text on desktop. */}
              <span className={`flex items-center gap-3 px-4 py-3 transition-opacity duration-300 md:h-full md:flex-col md:items-center md:justify-between md:px-0 md:py-5 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`} aria-hidden={open}>
                <span className="shrink-0 font-mono text-xs font-semibold tracking-[0.12em] text-accent md:text-[11px]"><span className="md:hidden">{milestone.date[language]}</span><span className="hidden md:inline">{milestone.id.slice(0, 7).replace("-", ".")}</span></span>
                {/* English reads bottom-to-top; Chinese stays upright, top-to-bottom. */}
                <span className={`truncate text-sm font-semibold text-white md:max-h-[19rem] md:overflow-hidden md:text-ellipsis md:whitespace-nowrap md:[writing-mode:vertical-rl] ${zh ? "" : "md:rotate-180"}`}>{milestone.title[language]}</span>
              </span>
              {/* Open: date, title and detail along the bottom. */}
              <span className={`absolute inset-x-0 bottom-0 p-5 transition-all duration-500 motion-reduce:transition-none sm:p-7 ${open ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-3 opacity-0"}`} aria-hidden={!open}>
                <span className="mb-2 block font-mono text-xs font-semibold tracking-[0.16em] text-accent">{milestone.date[language]}</span>
                <span className="mb-2 block text-xl font-semibold leading-tight text-white sm:text-2xl">{milestone.title[language]}</span>
                <span className="block max-w-md text-sm leading-6 text-white/75">{milestone.detail[language]}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
