"use client";
import { highlights, strengthTags } from "@/data/highlights";
import { Heading } from "@/components/ui/Heading";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

export function Highlights() {
  const { lang } = useLanguage();
  const t = useT(lang);
  const en = lang === "en";
  return (
    <section id="highlights" className="overflow-hidden bg-deep pt-20 text-on-deep [--brand-text:var(--brand)] lg:pt-28">
      <div className="wrap">
        <Heading title={`${t("highlights_title")}${en ? "" : t("highlights_title_accent")}`} accent={en ? t("highlights_title_accent") : ""} />
        <dl className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col-reverse justify-end">
              <dd className="mt-2 max-w-[30ch] leading-relaxed opacity-80">{en ? h.description_en ?? h.description : h.description}</dd>
              <dt className="mt-4 text-lg font-bold">{en ? h.label_en ?? h.label : h.label}</dt>
              <dd className="display whitespace-nowrap text-6xl text-brand lg:text-[4.6rem]">
                {typeof h.value === "number" ? <RollingNumber value={h.value} suffix={h.suffix} /> : en ? h.value_en ?? h.value : h.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="marquee-wrap mt-16 bg-brand py-4 text-on-brand lg:mt-24">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1} className="flex shrink-0">
              {strengthTags.map((s) => <li key={s} className="flex items-center whitespace-nowrap text-xl font-extrabold tracking-tight after:mx-7 after:size-2.5 after:rounded-full after:bg-on-brand">{s}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
