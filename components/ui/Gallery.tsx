"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { loaderFor, videoPoster, type MediaItem } from "@/lib/media";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

/* Vignette : photo, ou image extraite de la vidéo */
export function Cover({ item, alt, sizes, className }: { item: MediaItem; alt: string; sizes: string; className?: string }) {
  if (item.kind === "video") {
    const poster = videoPoster(item.src);
    // eslint-disable-next-line @next/next/no-img-element
    return poster ? <img src={poster} alt={alt} loading="lazy" className={cn("absolute inset-0 size-full object-cover", className)} /> : null;
  }
  return <Image src={item.src} alt={alt} fill sizes={sizes} loader={loaderFor(item.src)} className={cn("object-cover", className)} />;
}

export function Gallery({ items, title }: { items: MediaItem[]; title: string }) {
  const t = useT(useLanguage().lang);
  const [i, setI] = useState(0);
  if (!items.length) return null;
  const item = items[i];
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);

  return (
    <div
      className="bg-deep"
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === "VIDEO") return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="relative h-[min(56vh,540px)]">
        {item.kind === "video" ? (
          <video key={item.src} src={item.src} poster={videoPoster(item.src)} controls playsInline preload="none" className="size-full object-contain" />
        ) : (
          <Image key={item.src} src={item.src} alt={`${title}, ${i + 1}/${items.length}`} fill sizes="(max-width: 1040px) 100vw, 1040px" loader={loaderFor(item.src)} className="soft-in object-contain" />
        )}
        {items.length > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label={t("prev")} className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-brand text-on-brand"><ChevronLeft className="size-5" /></button>
            <button onClick={() => go(1)} aria-label={t("next")} className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-brand text-on-brand"><ChevronRight className="size-5" /></button>
          </>
        )}
      </div>
      {items.length > 1 && (
        <div className="rail flex gap-2 overflow-x-auto p-3">
          {items.map((m, j) => (
            <button key={m.src} onClick={() => setI(j)} aria-label={`${j + 1}/${items.length}`} aria-current={j === i}
              className={cn("relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-opacity", j === i ? "ring-2 ring-brand" : "opacity-55 hover:opacity-100")}>
              <Cover item={m} alt="" sizes="80px" />
              {m.kind === "video" && <Play className="absolute inset-0 m-auto size-5 fill-white text-white" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
