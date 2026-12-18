"use client";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Camera, Play, Trophy } from "lucide-react";
import type { NewsEvent } from "@/types";
import { newsEvents } from "@/data/news";
import { Heading } from "@/components/ui/Heading";
import { Modal } from "@/components/ui/Modal";
import { Cover, Gallery } from "@/components/ui/Gallery";
import { toMedia } from "@/lib/media";
import { cn, EASE } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

const TABS = [["all", "news_tab_all"], ["hackathon", "news_tab_hackathon"], ["forum", "news_tab_forum"], ["challenge", "news_tab_challenge"]] as const;
type Tab = (typeof TABS)[number][0];

export function News() {
  const { lang } = useLanguage();
  const t = useT(lang);
  const en = lang === "en";
  const rail = useRef<HTMLUListElement>(null);
  const [tab, setTab] = useState<Tab>("all");
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<NewsEvent>(newsEvents[0]);

  const events = useMemo(
    () => newsEvents.filter((e) => tab === "all" || e.label === tab).sort((a, b) => b.date.localeCompare(a.date)),
    [tab],
  );
  const when = (e: NewsEvent) => new Date(e.date).toLocaleDateString(en ? "en-US" : "fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });
  const title = (e: NewsEvent) => (en ? e.title_en ?? e.title : e.title);
  const desc = (e: NewsEvent) => (en ? e.description_en ?? e.description : e.description);
  const slide = (d: number) => {
    const step = rail.current?.firstElementChild?.clientWidth ?? 380;
    rail.current?.scrollBy({ left: d * (step + 16), behavior: "smooth" });
  };

  return (
    <section id="news" className="overflow-hidden py-20 lg:py-32">
      <div className="wrap">
        <Heading title={t("news_title")} accent={t("news_title_accent")} />
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {TABS.map(([key, label]) => (
              <button key={key} aria-pressed={tab === key} onClick={() => { setTab(key); rail.current?.scrollTo({ left: 0 }); }}
                className={cn("relative h-11 rounded-full px-3 text-sm font-bold sm:px-4 sm:text-base transition-colors", tab === key ? "text-bg" : "text-muted hover:text-ink")}>
                {tab === key && <motion.span layoutId="news-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{t(label)}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => slide(-1)} aria-label={t("prev")} className="btn btn-line size-12 !p-0"><ArrowLeft className="size-5" /></button>
            <button onClick={() => slide(1)} aria-label={t("next")} className="btn btn-brand size-12 !p-0"><ArrowRight className="size-5" /></button>
          </div>
        </div>
      </div>

      <ul ref={rail} className="rail mt-8 flex snap-x gap-4 overflow-x-auto px-[max(20px,calc((100vw-1280px)/2+32px))] pb-2 [scroll-padding-inline:max(20px,calc((100vw-1280px)/2+32px))]">
        <AnimatePresence mode="popLayout" initial={false}>
          {events.map((e) => {
            const media = toMedia(e.photos, e.videos);
            const videos = e.videos?.length ?? 0;
            return (
              <motion.li key={e.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.45, ease: EASE }}
                className="w-[min(82vw,400px)] shrink-0 snap-start">
                <button onClick={() => { setCurrent(e); setOpen(true); }} className="group flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-surface text-left">
                  <span className="relative block aspect-[4/3] w-full overflow-hidden bg-deep">
                    {media[0] && <Cover item={media[0]} alt="" sizes="400px" className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.06]" />}
                    <span className="absolute right-3 top-3 flex gap-1.5 text-xs font-bold text-white">
                      {e.photos.length > 0 && <span className="flex items-center gap-1 rounded-full bg-[#07181B]/85 px-2.5 py-1"><Camera className="size-3.5" /> {e.photos.length}</span>}
                      {videos > 0 && <span className="flex items-center gap-1 rounded-full bg-[#07181B]/85 px-2.5 py-1"><Play className="size-3 fill-current" /> {videos}</span>}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <span className="text-muted">{when(e)}</span>
                    <span className="mt-2 text-xl font-extrabold leading-tight tracking-tight">{title(e)}</span>
                    {e.result && <span className="mt-3 flex items-center gap-2 font-bold text-brand-text"><Trophy className="size-4 shrink-0" /> {e.result}</span>}
                    <span className="mt-3 line-clamp-3 leading-relaxed text-muted">{desc(e)}</span>
                    <span className="mt-auto flex items-center gap-2 pt-5 font-bold">{t("news_read")} <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-2" /></span>
                  </span>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      <Modal open={open} onClose={() => setOpen(false)} label={title(current)}>
        {open && (
          <article key={current.id}>
            <Gallery items={toMedia(current.photos, current.videos)} title={title(current)} />
            <div className="p-6 sm:p-10">
              <p className="text-muted">{when(current)}, {current.location}</p>
              <h3 className="display mt-3 pr-10 text-3xl sm:text-4xl">{title(current)}</h3>
              {current.result && <p className="mt-4 flex items-center gap-2 text-lg font-bold text-brand-text"><Trophy className="size-5" /> {current.result}</p>}
              <p className="mt-6 max-w-[68ch] text-lg leading-relaxed">{desc(current)}</p>
            </div>
          </article>
        )}
      </Modal>
    </section>
  );
}
