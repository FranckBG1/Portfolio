"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import type { Project } from "@/types";
import { projects } from "@/data/projects";
import { Heading } from "@/components/ui/Heading";
import { Modal } from "@/components/ui/Modal";
import { Cover } from "@/components/ui/Gallery";
import { TerrainPhone } from "@/components/projects/TerrainPhone";
import { ProjectDetails, ProjectLinks } from "@/components/projects/ProjectDialog";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

/* Projets montrés en grand, dans cet ordre. Les autres passent dans la liste « Et aussi ». */
const SPOTLIGHT = ["stock-management", "wave-up-health", "zenflow", "greenai"];
const CARD = ["bg-deep text-on-deep", "bg-surface text-ink", "bg-brand text-on-brand", "bg-aqua text-on-aqua"];
const CATEGORY: Record<Project["category"], string> = { web: "Web full-stack", mobile: "Mobile", backend: "Backend", ai: "IA" };

const spotlight = SPOTLIGHT.map((id) => projects.find((p) => p.id === id)).filter((p): p is Project => !!p);
const others = projects.filter((p) => !SPOTLIGHT.includes(p.id));

function StackCard({ project, i, progress, onOpen }: { project: Project; i: number; progress: MotionValue<number>; onOpen: () => void }) {
  const { lang } = useLanguage();
  const t = useT(lang);
  const n = spotlight.length;
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const shot = project.screenshots?.[project.coverIndex ?? 0];

  return (
    <li className="stack-item mb-5 lg:mb-16" style={{ "--i": i } as React.CSSProperties}>
      <motion.article style={{ scale }} className={cn("grid origin-top overflow-hidden rounded-[28px] lg:h-[540px] lg:grid-cols-[1fr_1.15fr]", CARD[i % CARD.length])}>
        <div className="flex flex-col p-6 sm:p-10">
          <p className="font-semibold opacity-80">{[lang === "en" && project.category === "ai" ? "AI" : CATEGORY[project.category], project.period].filter(Boolean).join(", ")}</p>
          <h3 className="display mt-4 text-3xl sm:text-[2.6rem]">{project.title}</h3>
          <p className="mt-5 line-clamp-5 leading-relaxed opacity-90">{lang === "en" ? project.result_en : project.result}</p>
          <p className="mt-5 text-sm font-semibold opacity-80">{project.stack.join(", ")}</p>
          <div className="mt-auto flex flex-wrap gap-2.5 pt-7">
            <button onClick={onOpen} className={cn("btn", i % 4 === 2 ? "bg-on-brand text-brand" : "btn-brand")}>{t("project_open")}</button>
            <ProjectLinks project={project} />
          </div>
        </div>
        <button onClick={onOpen} tabIndex={-1} aria-hidden className="group relative order-first min-h-60 overflow-hidden sm:min-h-80 lg:order-none">
          {shot ? (
            <span className="absolute bottom-0 left-8 top-8 w-[135%] overflow-hidden rounded-tl-2xl transition-transform duration-700 ease-out-expo group-hover:-translate-x-4 group-hover:-translate-y-2 lg:left-10 lg:top-16">
              <Cover item={{ kind: "photo", src: shot }} alt="" sizes="(max-width: 1024px) 130vw, 900px" className="object-left-top" />
            </span>
          ) : project.videoUrl ? (
            <>
              <Cover item={{ kind: "video", src: project.videoUrl }} alt="" sizes="" className="transition-transform duration-700 ease-out-expo group-hover:scale-105" />
              <span className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-brand text-on-brand ring-4 ring-on-brand transition-transform duration-500 group-hover:scale-110"><Play className="size-7 fill-current" /></span>
            </>
          ) : <span className="absolute inset-0"><TerrainPhone /></span>}
        </button>
      </motion.article>
    </li>
  );
}

export function Projects() {
  const { lang } = useLanguage();
  const t = useT(lang);
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Project>(projects[0]);
  const show = (p: Project) => { setCurrent(p); setOpen(true); };

  return (
    <section id="projects" className="py-20 lg:py-32">
      <div className="wrap">
        <Heading title={t("projects_title")} accent={t("projects_title_accent")} />

        <ul ref={ref} className="mt-12 lg:mt-16">
          {spotlight.map((p, i) => <StackCard key={p.id} project={p} i={i} progress={scrollYProgress} onOpen={() => show(p)} />)}
        </ul>

        <h3 className="mt-16 text-2xl font-extrabold tracking-tight">{t("projects_more")}</h3>
        <ul className="mt-5 border-t border-line">
          {others.map((p) => (
            <li key={p.id} className="border-b border-line">
              <button onClick={() => show(p)} className="group relative flex w-full items-center gap-5 overflow-hidden py-6 text-left">
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-brand transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
                <span className="relative min-w-0 flex-1 transition-all duration-500 ease-out-expo group-hover:translate-x-5 group-hover:text-on-brand">
                  <span className="block text-xl font-bold tracking-tight sm:text-2xl">{p.title}</span>
                  <span className="mt-1 block truncate text-muted group-hover:text-on-brand">{p.stack.slice(0, 5).join(", ")}</span>
                </span>
                <span className="relative hidden shrink-0 text-muted transition-colors group-hover:text-on-brand sm:block">{p.period}</span>
                <ArrowUpRight className="relative size-6 shrink-0 transition-all duration-500 ease-out-expo group-hover:-translate-x-5 group-hover:rotate-45 group-hover:text-on-brand" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label={current.title}>
        {/* Démonté à la fermeture pour couper la vidéo */}
        {open && <ProjectDetails key={current.id} project={current} />}
      </Modal>
    </section>
  );
}
