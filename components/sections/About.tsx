"use client";
import { motion } from "framer-motion";
import { Zap, RefreshCw, Eye, Sparkles, TrendingUp, Bot, MapPin, Briefcase } from "lucide-react";
import { EASE } from "@/lib/utils";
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

const cardStyles = [
  { accent: "#6366F1", border: "rgba(99,102,241,0.25)",  glow: "rgba(99,102,241,0.22)"  },
  { accent: "#7C3AED", border: "rgba(124,58,237,0.25)",  glow: "rgba(124,58,237,0.22)"  },
  { accent: "#8B5CF6", border: "rgba(139,92,246,0.25)",  glow: "rgba(139,92,246,0.22)"  },
  { accent: "#A78BFA", border: "rgba(167,139,250,0.25)", glow: "rgba(167,139,250,0.22)" },
  { accent: "#C084FC", border: "rgba(192,132,252,0.25)", glow: "rgba(192,132,252,0.22)" },
  { accent: "#E879F9", border: "rgba(232,121,249,0.25)", glow: "rgba(232,121,249,0.22)" },
];

const R = 28;

const cardCorners = [
  ["br"],
  ["bl"],
  ["tr", "br"],
  ["tl", "bl"],
  ["tr"],
  ["tl"],
];

const singleMask: Record<string, string> = {
  br: `radial-gradient(circle ${R}px at 100% 100%, transparent ${R - 1}px, black ${R}px)`,
  bl: `radial-gradient(circle ${R}px at 0%   100%, transparent ${R - 1}px, black ${R}px)`,
  tr: `radial-gradient(circle ${R}px at 100% 0%,   transparent ${R - 1}px, black ${R}px)`,
  tl: `radial-gradient(circle ${R}px at 0%   0%,   transparent ${R - 1}px, black ${R}px)`,
};

const arcBorder: Record<string, { pos: Record<string,number>; clip: string }> = {
  br: { pos: { bottom: -R, right: -R }, clip: "polygon(0 0, 50% 0, 50% 50%, 0 50%)" },
  bl: { pos: { bottom: -R, left:  -R }, clip: "polygon(50% 0, 100% 0, 100% 50%, 50% 50%)" },
  tr: { pos: { top:  -R,  right: -R  }, clip: "polygon(0 50%, 50% 50%, 50% 100%, 0 100%)" },
  tl: { pos: { top:  -R,  left:  -R  }, clip: "polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)" },
};

function getBR(corners: string[]): string {
  return ["tl","tr","br","bl"]
    .map(c => corners.includes(c) ? "0px" : "16px")
    .join(" ");
}

export function About() {
  const { lang } = useLanguage();
  const t        = useT(lang);

  return (
    <section id="about" className="relative py-32 md:py-44 overflow-hidden">
      <div
        aria-hidden
        className="absolute top-1/2 right-0 w-[420px] h-[420px] rounded-full blur-[130px] pointer-events-none -translate-y-1/2"
        style={{ background: "rgba(139,92,246,0.04)" }}
      />

      <div className="relative max-w-8xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="block text-xs font-mono font-semibold tracking-[0.2em] uppercase text-indigo-400 mb-5">
            {t("about_label")}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            {t("about_title")}{" "}
            <span className="text-gradient">{t("about_title_accent")}</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">

          {/* Left: bio */}
          <div className="flex flex-col gap-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
              viewport={{ once: true }}
              className="text-lg text-slate-400 leading-relaxed"
            >
              {t("about_bio1")}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-slate-500 leading-relaxed"
            >
              {t("about_bio2")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.28 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-3"
            >
              {[
                { Icon: MapPin,    text: t("about_location") },
                { Icon: Briefcase, text: t("about_seeking")  },
              ].map(({ Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1E2040] text-slate-400 text-sm"
                  style={{ background: "#09091A" }}
                >
                  <Icon className="w-3.5 h-3.5 text-indigo-400" />
                  {text}
                </span>
              ))}
              <span
                className="inline-flex items-center px-4 py-2 rounded-full border border-[#1E2040] text-slate-400 text-sm"
                style={{ background: "#09091A" }}
              >
                Web · Mobile · Cloud · DevOps
              </span>
            </motion.div>
          </div>

          {/* Right: bento grid */}
          <div className="flex flex-col gap-4">
            <p className="text-sm font-mono font-semibold tracking-[0.2em] uppercase text-indigo-400">
              {t("about_softskills")}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4">
              {strengths.map((s, i) => {
                const cs      = cardStyles[i];
                const isRight = i % 2 === 1;
                const corners = cardCorners[i];
                const title   = lang === "en" ? s.titleEn : s.titleFr;
                const desc    = lang === "en" ? s.descEn  : s.descFr;

                const cardInner = (
                  <div
                    className={`relative p-3 sm:p-5 flex flex-col gap-3 sm:gap-4 h-full overflow-hidden ${isRight ? "items-end text-right" : "items-start"}`}
                    style={{
                      background: "rgba(9,9,26,0.55)",
                      backdropFilter: "blur(12px)",
                      border: `1px solid ${cs.border}`,
                      borderRadius: getBR(corners),
                    }}
                  >
                    <div
                      className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        borderRadius: getBR(corners),
                        background: `linear-gradient(135deg, ${cs.accent}22 0%, transparent 65%)`,
                      }}
                    />
                    <div
                      className="relative w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${cs.accent}25, ${cs.accent}40)`,
                        border: `1px solid ${cs.accent}55`,
                      }}
                    >
                      <s.icon className="w-5 h-5" style={{ color: cs.accent }} />
                    </div>
                    <div className="relative flex flex-col gap-1 min-w-0 w-full">
                      <h3 className="font-semibold text-slate-100 leading-snug text-sm break-words">{title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed break-words">{desc}</p>
                    </div>
                  </div>
                );

                const maskedCard = corners.reduceRight<React.ReactNode>(
                  (child, corner) => (
                    <div
                      key={corner}
                      style={{
                        WebkitMaskImage: singleMask[corner],
                        maskImage: singleMask[corner],
                      }}
                    >
                      {child}
                    </div>
                  ),
                  cardInner
                );

                return (
                  <motion.div
                    key={s.titleFr}
                    className="group relative cursor-default"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{
                      y: -14,
                      scale: 1.07,
                      zIndex: 10,
                      boxShadow: `0 32px 64px rgba(0,0,0,0.65), 0 0 48px ${cs.glow}`,
                    }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: 0.08 + i * 0.08 }}
                    viewport={{ once: true }}
                  >
                    {maskedCard}
                    {corners.map(corner => (
                      <div
                        key={corner}
                        className="absolute pointer-events-none"
                        style={{
                          ...arcBorder[corner].pos,
                          width:        R * 2,
                          height:       R * 2,
                          borderRadius: "50%",
                          border:       `1.5px solid ${cs.accent}`,
                          clipPath:     arcBorder[corner].clip,
                          opacity:      0.65,
                        }}
                      />
                    ))}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
