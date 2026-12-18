"use client";
import { ArrowUpRight, LucideGithub } from "lucide-react";
import type { Project } from "@/types";
import { Gallery } from "@/components/ui/Gallery";
import { toMedia } from "@/lib/media";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

const real = (u?: string) => (u && u !== "#" ? u : undefined);

export function ProjectLinks({ project }: { project: Project }) {
  const t = useT(useLanguage().lang);
  const code = real(project.githubUrl);
  const live = real(project.demoUrl) !== code ? real(project.demoUrl) : undefined;
  return (
    <>
      {live && <a href={live} target="_blank" rel="noopener noreferrer" className="btn border-[1.5px] border-current/35 hover:border-current"><ArrowUpRight className="size-4" /> {t("project_live")}</a>}
      {code && <a href={code} target="_blank" rel="noopener noreferrer" className="btn border-[1.5px] border-current/35 hover:border-current"><LucideGithub className="size-4" /> {t("project_code")}</a>}
    </>
  );
}

export function ProjectDetails({ project }: { project: Project }) {
  const { lang } = useLanguage();
  const t = useT(lang);
  const loc = (fr: string, en?: string) => (lang === "en" && en ? en : fr);
  const media = toMedia(project.screenshots, project.videoUrl ? [project.videoUrl] : []);

  return (
    <article>
      <Gallery items={media} title={project.title} />
      <div className="p-6 sm:p-10">
        {!!project.screenshots?.length && <p className="mb-4 text-sm text-muted">{t("projects_test")}</p>}
        <h3 className="display pr-12 text-3xl sm:text-5xl">{project.title}</h3>
        <p className="mt-3 text-muted">{[project.period, project.professional && t("project_pro").replace("✦ ", "")].filter(Boolean).join(", ")}</p>
        <div className="mt-8 space-y-7">
          {[
            [t("project_context"), loc(project.context, project.context_en)],
            [t("project_contribution"), loc(project.contribution, project.contribution_en)],
            [t("project_result"), loc(project.result, project.result_en)],
          ].map(([label, text]) => (
            <div key={label} className="grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-6">
              <h4 className="text-lg font-bold text-brand-text">{label}</h4>
              <p className="max-w-[68ch] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
        <ul className="mt-8 flex flex-wrap gap-2">{project.stack.map((s) => <li key={s} className="rounded-full bg-surface-2 px-3.5 py-1.5 text-sm font-semibold">{s}</li>)}</ul>
        <div className="mt-8 flex flex-wrap gap-3"><ProjectLinks project={project} /></div>
      </div>
    </article>
  );
}
