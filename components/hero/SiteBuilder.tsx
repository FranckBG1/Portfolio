"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CalendarCheck, Pause, Play, ShoppingBag } from "lucide-react";
import { SITE_KINDS, useProjectChoice, type SiteKind } from "@/context/ProjectChoiceContext";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/* ── Une maquette = 9 pièces positionnées en %. Quand le visiteur change de type
      de site, les mêmes pièces se déplacent vers leur nouvelle place. ── */
type Tone = "plain" | "soft" | "brand" | "deep" | "aqua" | "line";
type Piece = { at: [x: number, y: number, w: number, h: number]; tone: Tone; r?: number; c?: ReactNode };

const TONES: Record<Tone, string> = {
  plain: "bg-transparent text-ink",
  soft:  "bg-surface-2 text-ink",
  brand: "bg-brand text-on-brand",
  deep:  "bg-deep text-on-deep",
  aqua:  "bg-aqua text-on-aqua",
  line:  "border border-ink/30 text-ink",
};

const URLS: Record<SiteKind, string> = {
  vitrine: "atelier-lune.fr", boutique: "atelier-lune.fr/boutique", mobile: "", outil: "gestion.atelier-lune.fr",
};

/* Petites illustrations vectorielles de la maquette */
const Bowl = ({ c = "var(--brand)" }: { c?: string }) => (
  <svg viewBox="0 0 100 70" className="h-[72%] w-[72%]" aria-hidden>
    <ellipse cx="50" cy="20" rx="40" ry="9" fill="var(--deep)" />
    <path d="M10 20c0 26 16 42 40 42s40-16 40-42c0 6-18 10-40 10S10 26 10 20Z" fill={c} />
    <path d="M36 61h28v5H36z" fill="var(--deep)" />
  </svg>
);
const Vase = () => (
  <svg viewBox="0 0 60 80" className="h-[76%]" aria-hidden>
    <path d="M22 4h16v14c0 8 14 14 14 32 0 16-10 26-22 26S8 66 8 50c0-18 14-24 14-32Z" fill="var(--brand)" />
    <path d="M9 44h42v9H9z" fill="var(--deep)" />
  </svg>
);
const Plate = () => (
  <svg viewBox="0 0 80 80" className="h-[76%]" aria-hidden>
    <circle cx="40" cy="40" r="36" fill="var(--deep)" /><circle cx="40" cy="40" r="23" fill="var(--aqua)" /><circle cx="40" cy="40" r="9" fill="var(--brand)" />
  </svg>
);
const Bars = () => (
  <div className="flex h-full w-full items-end gap-[4%] p-[5%]">
    {[38, 55, 46, 72, 60, 88, 78].map((h, i) => (
      <motion.span key={i} className={cn("flex-1 rounded-t-[0.6cqw]", i === 5 ? "bg-brand" : "bg-aqua")}
        initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
    ))}
  </div>
);
const Kpi = ({ n, l }: { n: string; l: string }) => (
  <div className="w-full px-[9%]"><b className="block text-[3.2cqw] leading-tight">{n}</b><span className="text-[1.9cqw] opacity-75">{l}</span></div>
);
const center = "grid h-full w-full place-items-center";

function template(kind: SiteKind, en: boolean): Piece[] {
  const L = (fr: string, e: string) => (en ? e : fr);
  const nav = (
    <div className="flex w-full items-center justify-between px-[3%] text-[2cqw]">
      <b>Atelier Lune</b><span className="flex gap-[2cqw] opacity-75"><i className="not-italic">{L("Cours", "Classes")}</i><i className="not-italic">{L("Pièces", "Pieces")}</i><i className="not-italic">Contact</i></span>
    </div>
  );
  switch (kind) {
    case "vitrine": return [
      { at: [3, 4, 94, 10], tone: "soft", r: 99, c: nav },
      { at: [3, 19, 46, 30], tone: "plain", c: <b className="text-[4.9cqw] leading-[1.02] tracking-tight">{L("Des bols tournés à la main", "Bowls thrown by hand")}</b> },
      { at: [52, 18, 45, 46], tone: "aqua", r: 12, c: <div className={center}><Bowl /></div> },
      { at: [3, 52, 25, 11], tone: "brand", r: 99, c: <b className={cn(center, "text-[2cqw]")}>{L("Réserver un cours", "Book a class")}</b> },
      { at: [30, 52, 17, 11], tone: "line", r: 99, c: <span className={cn(center, "text-[2cqw]")}>{L("Les pièces", "The pieces")}</span> },
      { at: [3, 69, 30, 27], tone: "deep", r: 12, c: <Kpi n={L("Mardi", "Tuesday")} l={L("cours débutants", "beginners’ class")} /> },
      { at: [35, 69, 30, 27], tone: "soft", r: 12, c: <div className={center}><Plate /></div> },
      { at: [67, 69, 30, 27], tone: "soft", r: 12, c: <div className={center}><Vase /></div> },
      { at: [90, 21, 5, 7.4], tone: "brand", r: 99 },
    ];
    case "boutique": return [
      { at: [3, 4, 94, 10], tone: "soft", r: 99, c: nav },
      { at: [54, 18, 43, 18], tone: "plain", c: <div><b className="block text-[4.4cqw] leading-none tracking-tight">{L("Bol Marée", "Tide bowl")}</b><span className="text-[3cqw]">34 €</span></div> },
      { at: [3, 18, 47, 48], tone: "aqua", r: 12, c: <div className={center}><Bowl /></div> },
      { at: [54, 52, 33, 12], tone: "brand", r: 99, c: <b className={cn(center, "text-[2cqw]")}>{L("Ajouter au panier", "Add to cart")}</b> },
      { at: [54, 38, 26, 10], tone: "plain", c: <span className="flex h-full items-center gap-[1.6cqw] pl-[1.1cqw]">{["bg-brand", "bg-deep", "bg-aqua"].map((c, i) => <i key={c} className={cn("size-[4cqw] rounded-full", c, i === 0 && "ring-[0.5cqw] ring-ink ring-offset-[0.5cqw] ring-offset-surface")} />)}</span> },
      { at: [3, 71, 30, 25], tone: "soft", r: 12, c: <div className={center}><Vase /></div> },
      { at: [35, 71, 30, 25], tone: "soft", r: 12, c: <div className={center}><Plate /></div> },
      { at: [67, 71, 30, 25], tone: "soft", r: 12, c: <div className={center}><Bowl c="var(--aqua)" /></div> },
      { at: [89, 52, 8, 12], tone: "deep", r: 99, c: <div className={center}><ShoppingBag className="size-[2.6cqw]" /></div> },
    ];
    case "mobile": return [
      { at: [6, 3, 88, 5], tone: "plain", c: <span className="flex w-full justify-between text-[2cqw] font-bold"><i className="not-italic">9:41</i><i className="not-italic">5G</i></span> },
      { at: [6, 10, 66, 12], tone: "plain", c: <b className="text-[3.6cqw] leading-none tracking-tight">{L("Bonjour Léa", "Hello Léa")}</b> },
      { at: [6, 24, 88, 27], tone: "deep", r: 16, c: <div className="px-[8%]"><span className="text-[2cqw] opacity-80">{L("Prochain cours", "Next class")}</span><b className="block text-[3.4cqw] leading-tight">{L("Mardi, 18 h", "Tuesday, 6 pm")}</b></div> },
      { at: [6, 86, 88, 10], tone: "brand", r: 99, c: <b className={cn(center, "text-[2.2cqw]")}>{L("Réserver", "Book")}</b> },
      { at: [78, 10, 16, 9], tone: "aqua", r: 99, c: <b className={cn(center, "text-[2cqw]")}>L</b> },
      { at: [6, 54, 42, 16], tone: "soft", r: 14, c: <div className={center}><Bowl /></div> },
      { at: [52, 54, 42, 16], tone: "soft", r: 14, c: <div className={center}><Plate /></div> },
      { at: [6, 73, 88, 10], tone: "soft", r: 14, c: <span className="flex items-center gap-[1cqw] px-[6%] text-[2cqw]"><CalendarCheck className="size-[2.8cqw]" /> {L("3 cours réservés", "3 classes booked")}</span> },
      { at: [80, 28, 8, 4.5], tone: "brand", r: 99 },
    ];
    case "outil": return [
      { at: [0, 0, 21, 100], tone: "deep", r: 0, c: <div className="flex h-full w-full flex-col gap-[2.2cqw] p-[14%] text-[1.9cqw]"><b className="mb-[1cqw] text-[2.2cqw]">Atelier Lune</b>{[L("Ventes", "Sales"), "Stock", "Clients", L("Factures", "Invoices")].map((x, i) => <span key={x} className={i ? "opacity-75" : "font-bold text-brand"}>{x}</span>)}</div> },
      { at: [24, 4, 44, 11], tone: "plain", c: <b className="text-[3.6cqw] tracking-tight">{L("Ventes du jour", "Today’s sales")}</b> },
      { at: [24, 43, 73, 31], tone: "soft", r: 12, c: <Bars /> },
      { at: [76, 4, 21, 11], tone: "brand", r: 99, c: <b className={cn(center, "text-[2cqw]")}>{L("+ Vente", "+ Sale")}</b> },
      { at: [24, 78, 73, 18], tone: "line", r: 12, c: <span className="flex w-full justify-between px-[4%] text-[2cqw]"><b>{L("Bol Marée", "Tide bowl")}</b><i className="not-italic">× 3</i><i className="not-italic">102 €</i><i className="w-[30%]" /></span> },
      { at: [24, 19, 23, 20], tone: "soft", r: 12, c: <Kpi n="486 €" l={L("encaissés", "earned")} /> },
      { at: [49, 19, 23, 20], tone: "aqua", r: 12, c: <Kpi n="14" l={L("ventes", "sales")} /> },
      { at: [74, 19, 23, 20], tone: "soft", r: 12, c: <Kpi n="2" l={L("stocks bas", "low stock")} /> },
      { at: [15.5, 12.5, 2.4, 3.4], tone: "brand", r: 99 },
    ];
  }
}

const COUNT = 9;
const spring = { type: "spring", stiffness: 170, damping: 24 } as const;

export function SiteBuilder() {
  const { lang } = useLanguage();
  const t = useT(lang);
  const { choice, setChoice } = useProjectChoice();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });

  const [autoKind, setAutoKind] = useState<SiteKind>("vitrine");
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const kind: SiteKind = choice && choice !== "poste" ? choice : autoKind;
  const auto = !choice && !paused && !reduced;
  const phone = kind === "mobile";
  const pieces = template(kind, lang === "en");

  /* Construction : une pièce passe du filaire au fini à chaque pas */
  useEffect(() => {
    if (reduced) { setStep(COUNT); return; }
    setStep(0);
    const id = setInterval(() => setStep((s) => { if (s >= COUNT) { clearInterval(id); return s; } return s + 1; }), 260);
    return () => clearInterval(id);
  }, [kind, reduced]);

  /* Enchaîne les types de sites tant que le visiteur n'a pas choisi */
  useEffect(() => {
    if (!auto || !inView || step < COUNT) return;
    const id = setTimeout(() => setAutoKind(SITE_KINDS[(SITE_KINDS.indexOf(autoKind) + 1) % SITE_KINDS.length]), 3200);
    return () => clearTimeout(id);
  }, [auto, inView, step, autoKind]);

  /* Position du curseur « Franck », en % de la scène */
  const box = phone ? { x: 9, w: 37 } : { x: 0, w: 100 };
  const p = pieces[Math.min(step, COUNT - 1)].at;
  const cursor = { left: `${box.x + ((p[0] + p[2] * 0.7) / 100) * box.w}%`, top: `${8 + (p[1] + p[3] * 0.7) * 0.9}%` };

  return (
    <div ref={ref}>
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t("hero_pick")}>
        <p className="mb-1 w-full pr-12 font-bold text-on-brand">{t("hero_pick")}</p>
        {SITE_KINDS.map((k) => (
          <button key={k} onClick={() => { setAutoKind(k); setChoice(k); }} aria-pressed={kind === k}
            className={cn("relative h-10 rounded-full px-3 text-sm font-bold text-on-brand transition-colors", kind !== k && "bg-on-brand/10 hover:bg-on-brand/20")}>
            {kind === k && <motion.span layoutId="kind-pill" className="absolute inset-0 rounded-full bg-on-brand" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className={cn("relative", kind === k && "text-brand")}>{t(`kind_${k}`)}</span>
          </button>
        ))}
      </div>

      <div className="relative mt-4 aspect-[4/3] w-full" style={{ containerType: "inline-size" }}>
        <motion.div
          initial={false}
          animate={{ left: `${box.x}%`, width: `${box.w}%`, borderRadius: phone ? 30 : 16 }}
          transition={spring}
          className={cn("absolute inset-y-0 flex flex-col overflow-hidden bg-surface", phone && "ring-[7px] ring-on-brand")}
        >
          <motion.div initial={false} animate={{ height: phone ? 0 : 34 }} transition={spring} className="flex shrink-0 items-center gap-2 overflow-hidden bg-deep px-3 text-on-deep">
            <span className="flex gap-1.5" aria-hidden><i className="size-2.5 rounded-full bg-brand" /><i className="size-2.5 rounded-full bg-aqua" /><i className="size-2.5 rounded-full bg-on-deep/40" /></span>
            <span className="truncate rounded-full bg-on-deep/10 px-3 py-0.5 text-[11px]">{URLS[kind]}</span>
          </motion.div>

          <div className="relative flex-1" role="img" aria-label={`${t("hero_demo")} : ${t(`kind_${kind}`)}`}>
            {pieces.map(({ at: [x, y, w, h], tone, r = 0, c }, i) => {
              const built = step > i;
              return (
                <motion.div key={i} aria-hidden initial={false}
                  animate={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, borderRadius: r }}
                  transition={{ ...spring, delay: i * 0.02 }}
                  className={cn("absolute flex items-center overflow-hidden transition-colors duration-500", built ? TONES[tone] : "bg-transparent outline-[1.5px] -outline-offset-2 outline-dashed outline-ink/25")}
                >
                  <AnimatePresence>
                    {built && c && (
                      <motion.div key={kind} className="flex size-full items-center" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>{c}</motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Curseur du développeur, visible pendant la construction */}
        <motion.div aria-hidden initial={false} animate={{ ...cursor, opacity: step < COUNT ? 1 : 0 }} transition={{ type: "spring", stiffness: 210, damping: 24 }} className="pointer-events-none absolute z-10">
          <svg width="20" height="22" viewBox="0 0 20 22"><path d="M2 2l15 8-7 2-3 7z" fill="var(--on-brand)" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          <span className="ml-3 block rounded-full rounded-tl-none bg-on-brand px-2.5 py-1 text-[11px] font-bold text-white">Franck</span>
        </motion.div>
      </div>

      {!choice && !reduced && (
        <button onClick={() => setPaused(!paused)} aria-label={paused ? t("hero_play") : t("hero_pause")}
          className="absolute right-4 top-3 z-10 grid size-10 sm:right-6 sm:top-4 place-items-center rounded-full bg-on-brand/10 text-on-brand hover:bg-on-brand/20">
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </button>
      )}
    </div>
  );
}
