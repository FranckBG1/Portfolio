"use client";
import { useRef, type PointerEvent } from "react";
import { LucideGithub, LucideLinkedin, Mail, MapPin } from "lucide-react";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/contact";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

const NAME = "FRANCKNKOMA".split("");

/* Les lettres proches du pointeur s'élargissent et s'épaississent. */
function ElasticName() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const set = (x: number | null) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const letters = [...(ref.current?.children ?? [])] as HTMLElement[];
      const force = letters.map((el) => {
        if (x === null) return 0.35;
        const r = el.getBoundingClientRect();
        return Math.max(0, 1 - Math.abs(x - (r.left + r.width / 2)) / 260);
      });
      letters.forEach((el, i) => {
        el.style.fontStretch = `${75 + force[i] * 50}%`;
        el.style.fontWeight = `${400 + force[i] * 500}`;
      });
    });
  };
  return (
    <div ref={ref} aria-hidden onPointerMove={(e: PointerEvent) => set(e.clientX)} onPointerLeave={() => set(null)}
      className="flex select-none justify-between overflow-hidden text-[13.2vw] leading-[0.85] tracking-tighter">
      {NAME.map((l, i) => (
        <span key={i} className={i > 5 ? "text-brand" : undefined}
          style={{ fontStretch: "92%", fontWeight: 575, transition: "font-stretch .35s ease-out, font-weight .35s ease-out" }}>{l}</span>
      ))}
    </div>
  );
}

export function Footer() {
  const t = useT(useLanguage().lang);
  const links = [
    { Icon: LucideGithub, href: GITHUB, label: "GitHub" },
    { Icon: LucideLinkedin, href: LINKEDIN, label: "LinkedIn" },
    { Icon: Mail, href: `mailto:${EMAIL}`, label: "Email" },
  ];
  return (
    <footer className="overflow-hidden px-4 pb-4 pt-20 sm:px-8">
      <div className="mx-auto mb-12 flex max-w-[1216px] flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-md">
          <p className="font-bold">Franck NKOMA BAYEMA, {t("footer_role")}</p>
          <p className="mt-2 text-muted">{t("footer_bio")}</p>
          <p className="mt-2 flex items-center gap-2 text-muted"><MapPin className="size-4 text-brand-text" /> {t("footer_location")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {links.map(({ Icon, href, label }) => (
            <a key={label} href={href} className="btn btn-line" {...(label !== "Email" && { target: "_blank", rel: "noopener noreferrer" })}><Icon className="size-4" /> {label}</a>
          ))}
        </div>
      </div>
      <ElasticName />
    </footer>
  );
}
