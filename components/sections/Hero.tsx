"use client";
import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { SiteBuilder } from "@/components/hero/SiteBuilder";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero() {
  const { lang } = useLanguage();
  const t = useT(lang);

  return (
    <section id="home" className="wrap pb-16 pt-24 lg:pb-24 lg:pt-28">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-12">
        <div>
          <p className="soft-in text-lg"><b className="font-extrabold">Franck NKOMA</b><span className="text-muted">, {t("hero_role").toLowerCase()}</span></p>
          <h1 key={lang} className="display mt-5 text-[clamp(2.7rem,12.4vw,4.6rem)] lg:text-[clamp(3.6rem,5.7vw,5.2rem)]">
            {t("hero_h1").split("|").map((line, i) => (
              <span key={line} className="line-mask"><span style={d(0.08 + i * 0.1)} className={i > 1 ? "text-brand-text" : undefined}>{line}</span></span>
            ))}
          </h1>
          <p className="soft-in mt-6 max-w-[50ch] text-lg leading-relaxed text-muted" style={d(0.45)}>{t("hero_tagline")}</p>
          <div className="soft-in mt-8 flex flex-wrap gap-3" style={d(0.55)}>
            <a href="#contact" className="btn btn-brand">{t("hero_cta")} <ArrowRight className="size-4" /></a>
            <a href="#projects" className="btn btn-line">{t("hero_cta2")} <ArrowDownRight className="size-4" /></a>
          </div>
        </div>

        <div className="soft-in relative overflow-hidden rounded-[28px] bg-brand p-4 pb-32 sm:p-6 sm:pb-36" style={d(0.2)}>
          <SiteBuilder />
          <Image src="/franck-cutout.webp" alt="Franck NKOMA" width={807} height={834} priority sizes="260px"
            className="pointer-events-none absolute -bottom-1 right-2 z-10 w-[168px] sm:right-5 sm:w-[236px]" />
          <p className="absolute bottom-5 left-4 z-10 flex min-h-11 max-w-[40%] items-center gap-2.5 text-sm font-bold leading-tight text-on-brand sm:left-6 sm:text-base">
            <span className="relative flex size-2.5 shrink-0"><i className="absolute inset-0 animate-ping rounded-full bg-on-brand/60" /><i className="relative size-2.5 rounded-full bg-on-brand" /></span>
            {t("hero_available")}
          </p>
        </div>
      </div>
    </section>
  );
}
