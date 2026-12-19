"use client";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { education } from "@/data/education";
import { Heading } from "@/components/ui/Heading";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

/* Carte : longitude/latitude réelles → x = (lon + 12) × 10, y = (52 − lat) × 10 */
const CITIES = [
  { name: "Poitiers", x: 123, y: 54 },
  { name: "Yaoundé",  x: 235, y: 481 },
  { name: "Tunis",    x: 222, y: 152 },
];
const LEG1 = "M123 54C30 190 90 400 235 481";
const LEG2 = "M235 481C310 380 300 250 222 152";

/* Même ordre que data/education.ts : du plus récent au plus ancien.
   CITIES et les deux tracés suivent cet ordre. */
const steps = education;

export function Education() {
  const { lang } = useLanguage();
  const t = useT(lang);
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.6", "end 0.75"] });
  const leg1 = useTransform(p, [0.08, 0.42], [0, 1]);
  const leg2 = useTransform(p, [0.46, 0.76], [0, 1]);
  const [at, setAt] = useState(0);
  useMotionValueEvent(p, "change", (v) => setAt(v < 0.42 ? 0 : v < 0.74 ? 1 : 2));

  return (
    <section id="education" className="bg-surface py-20 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Heading title={t("edu_title")} accent={t("edu_title_accent")} />
          <div className="mt-8 overflow-hidden rounded-[28px] bg-deep text-on-deep">
            <svg viewBox="0 0 370 530" className="mx-auto h-[380px] w-full lg:h-[min(52vh,480px)]" role="img" aria-label="Poitiers, Yaoundé, Tunis">
              <g stroke="currentColor" strokeOpacity=".16">
                {[-10, 0, 10, 20].map((lon) => <line key={lon} x1={(lon + 12) * 10} x2={(lon + 12) * 10} y1="-200" y2="800" />)}
                {[50, 40, 30, 20, 10, 0].map((lat) => <line key={lat} x1="-600" x2="1000" y1={(52 - lat) * 10} y2={(52 - lat) * 10} />)}
              </g>
              <g fill="currentColor" fillOpacity=".6" fontSize="11">{[40, 30, 20, 10, 0].map((lat) => <text key={lat} x="336" y={(52 - lat) * 10 - 5}>{lat}°</text>)}</g>
              <g fill="none" strokeLinecap="round">
                <path d={LEG1} stroke="currentColor" strokeOpacity=".35" strokeWidth="2" strokeDasharray="2 8" />
                <path d={LEG2} stroke="currentColor" strokeOpacity=".35" strokeWidth="2" strokeDasharray="2 8" />
                <motion.path d={LEG1} stroke="var(--brand)" strokeWidth="5" style={{ pathLength: leg1 }} />
                <motion.path d={LEG2} stroke="var(--brand)" strokeWidth="5" style={{ pathLength: leg2 }} />
              </g>
              {CITIES.map((c, i) => (
                <g key={c.name} className="transition-opacity duration-500" opacity={at >= i ? 1 : 0.55}>
                  <circle cx={c.x} cy={c.y} r={at === i ? 13 : 7} fill={at >= i ? "var(--brand)" : "var(--aqua)"} style={{ transition: "r .5s cubic-bezier(.22,1,.36,1)" }} />
                  <text x={c.x + (i === 0 ? 20 : -20)} y={c.y + 6} textAnchor={i === 0 ? "start" : "end"} fontSize="20" fontWeight="800" fill="currentColor">{c.name}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        <ol ref={ref} className="lg:pt-24">
          {steps.map((e, i) => {
            const en = lang === "en";
            const spec = en ? e.specialization_en ?? e.specialization : e.specialization;
            return (
              <li key={e.id} className={cn("border-t border-line py-10 transition-opacity duration-500 lg:py-14", at === i ? "lg:opacity-100" : "lg:opacity-60")}>
                <p className="text-lg font-semibold text-brand-text">{e.period}</p>
                <h3 className="display mt-2 text-4xl sm:text-5xl">{e.school}</h3>
                <p className="mt-4 text-xl font-bold leading-snug">{en ? e.degree_en ?? e.degree : e.degree}</p>
                {spec && <p className="mt-1 text-muted">{t("edu_specialization")} {spec}</p>}
                <p className="mt-1 text-muted">{e.location}{e.current && `, ${t("edu_current").toLowerCase()}`}</p>
                <ul className="mt-6 space-y-2.5">
                  {(en ? e.highlights_en ?? e.highlights : e.highlights).map((h) => (
                    <li key={h} className="flex gap-3 leading-relaxed"><i aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-brand" />{h}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
