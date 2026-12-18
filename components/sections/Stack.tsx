"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Cloud, Database, MonitorSmartphone, Server } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { stackLanes } from "@/data/stack";
import { MASTERED, TECH_ICONS } from "@/data/tech-icons";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

const ICONS = { ui: MonitorSmartphone, api: Server, data: Database, ops: Cloud };

export function Stack() {
  const t = useT(useLanguage().lang);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  /* La requête avance d'une étape à l'autre, jusqu'à ce que le visiteur prenne la main */
  useEffect(() => {
    if (!inView || held || reduced) return;
    const id = setInterval(() => setActive((a) => (a + 1) % stackLanes.length), 2400);
    return () => clearInterval(id);
  }, [inView, held, reduced]);

  const take = (i: number) => { setHeld(true); setActive(i); };

  return (
    <section id="stack" className="bg-surface py-20 lg:py-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Heading title={t("stack_title")} accent={t("stack_title_accent")} className="lg:max-w-[14ch]" />
          <p className="max-w-[46ch] text-muted">{t("stack_note")}</p>
        </div>

        <div ref={ref} className="relative mt-14">
          {/* Trajet de la requête */}
          <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-0.5 bg-line lg:block">
            <motion.div className="absolute inset-y-0 left-0 bg-brand" initial={false} animate={{ width: `${active * 25 + 3}%` }} transition={{ duration: active ? 0.9 : 0.4, ease: [0.22, 1, 0.36, 1] }} />
          </div>

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {stackLanes.map((lane, i) => {
              const Icon = ICONS[lane.id];
              const on = active === i;
              return (
                <li key={lane.id} onPointerEnter={(e) => e.pointerType === "mouse" && take(i)}>
                  <button onClick={() => take(i)} aria-pressed={on} className="relative block w-full text-left">
                    <span className={cn("relative grid size-14 place-items-center rounded-2xl transition-all duration-500", on ? "-rotate-6 scale-110 bg-brand text-on-brand" : "bg-surface-2 text-ink")}>
                      <Icon className="size-6" />
                    </span>
                    <span className="mt-5 block text-xl font-extrabold tracking-tight">{t(lane.title)}</span>
                    <span className="mt-1 block min-h-12 text-muted">{t(lane.desc)}</span>
                  </button>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {lane.items.map((name, j) => (
                      <li key={name} style={{ transitionDelay: on ? `${j * 35}ms` : "0ms" }}
                        className={cn(
                          "flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-semibold transition-all duration-500 ease-out-expo",
                          MASTERED.has(name) ? "bg-ink text-bg" : "border border-line text-ink",
                          on && "-translate-y-1",
                        )}>
                        {TECH_ICONS[name] && (
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white p-[3px]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={TECH_ICONS[name]} alt="" loading="lazy" width={14} height={14} className="size-full object-contain" />
                          </span>
                        )}
                        {name}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
