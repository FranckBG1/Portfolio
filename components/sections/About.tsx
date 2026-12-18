"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Bot, Briefcase, Code2, Eye, MapPin, RefreshCw, Sparkles, TrendingUp, Zap } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

const strengths = [
  {
    icon: Zap,
    titleFr: "Autonomie",            titleEn: "Autonomy",
    descFr:  "Je m'organise, prends des décisions et avance seul quand il le faut.",
    descEn:  "I organize myself, make decisions, and push forward independently when needed.",
  },
  {
    icon: RefreshCw,
    titleFr: "Adaptabilité",          titleEn: "Adaptability",
    descFr:  "Nouveaux contextes, nouvelles stacks, nouvelles équipes — je m'adapte vite.",
    descEn:  "New contexts, new stacks, new teams — I adapt quickly.",
  },
  {
    icon: Eye,
    titleFr: "Esprit critique",       titleEn: "Critical thinking",
    descFr:  "J'analyse et questionne avant d'exécuter, pour mieux proposer.",
    descEn:  "I analyze and question before executing, to propose better.",
  },
  {
    icon: Sparkles,
    titleFr: "Créativité",            titleEn: "Creativity",
    descFr:  "Je cherche des solutions originales et soignées, du design au code.",
    descEn:  "I look for original, polished solutions — from design to code.",
  },
  {
    icon: TrendingUp,
    titleFr: "Force de proposition",  titleEn: "Proactivity",
    descFr:  "J'anticipe les problèmes et propose des améliorations grâce à une veille technique active.",
    descEn:  "I anticipate problems and suggest improvements through active tech monitoring.",
  },
  {
    icon: Bot,
    titleFr: "IA responsable",        titleEn: "Responsible AI",
    descFr:  "J'utilise l'IA comme levier, avec recul et sens critique — pour les tâches répétitives et le débogage.",
    descEn:  "I use AI as a lever, with perspective and critical thinking — for repetitive tasks and debugging.",
  },
];

const PANEL = [
  "bg-brand text-on-brand", "bg-deep text-on-deep", "bg-aqua text-on-aqua",
  "bg-surface-2 text-ink", "bg-ink text-bg", "bg-brand text-on-brand",
];

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/* Le texte s'éclaire mot à mot pendant la lecture */
function ReadingText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-2xl font-semibold leading-snug tracking-tight sm:text-3xl lg:text-[2.6rem] lg:leading-[1.18]">
      {words.map((w, i) => <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
    </p>
  );
}

export function About() {
  const { lang } = useLanguage();
  const t = useT(lang);
  const [open, setOpen] = useState(0);

  return (
    <section id="about" className="wrap py-20 lg:py-32">
      <Heading title={t("about_title")} accent={t("about_title_accent")} />

      <div className="mt-12 lg:mt-16"><ReadingText key={lang} text={t("about_bio1")} /></div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <p className="reveal max-w-[62ch] text-lg leading-relaxed text-muted">{t("about_bio2")}</p>
        <ul className="reveal space-y-3 text-lg font-semibold">
          {[
            { Icon: Briefcase, text: t("about_seeking") },
            { Icon: MapPin, text: t("about_location") },
            { Icon: Code2, text: "Web, mobile, cloud, DevOps" },
          ].map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-3"><Icon className="size-5 shrink-0 text-brand-text" /> {text}</li>
          ))}
        </ul>
      </div>

      {/* Panneaux qui s'ouvrent au survol, au clic ou au clavier */}
      <h3 className="mt-20 text-2xl font-extrabold tracking-tight">{t("about_softskills")}</h3>
      <div className="reveal mt-6 flex flex-col gap-2 lg:h-[340px] lg:flex-row">
        {strengths.map((s, i) => {
          const on = open === i;
          const title = lang === "en" ? s.titleEn : s.titleFr;
          return (
            <button key={s.titleFr} onClick={() => setOpen(i)} onFocus={() => setOpen(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)} aria-expanded={on}
              className={cn("relative min-w-0 overflow-hidden rounded-3xl text-left transition-[flex-grow] duration-700 ease-out-expo lg:basis-0", PANEL[i], on ? "lg:grow-[5]" : "lg:grow")}>
              {/* mobile : accordéon vertical */}
              <span className="block p-5 lg:hidden">
                <span className="flex items-center gap-3 text-lg font-bold"><s.icon className="size-5" /> {title}</span>
                <span className={cn("grid transition-[grid-template-rows] duration-500 ease-out-expo", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <span className="overflow-hidden"><span className="block pt-2 leading-relaxed">{lang === "en" ? s.descEn : s.descFr}</span></span>
                </span>
              </span>
              {/* bureau : panneau horizontal */}
              <span className="absolute inset-0 hidden lg:block">
                <s.icon className="absolute left-6 top-6 size-7" />
                <span className={cn("absolute bottom-6 left-5 text-xl font-bold [writing-mode:vertical-rl] rotate-180 transition-opacity duration-300", on ? "opacity-0" : "opacity-100")}>{title}</span>
                <span className={cn("absolute bottom-6 left-6 w-[320px] transition-all duration-500", on ? "opacity-100 delay-200" : "translate-y-4 opacity-0")}>
                  <span className="display block text-4xl">{title}</span>
                  <span className="mt-3 block text-lg leading-snug">{lang === "en" ? s.descEn : s.descFr}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
