"use client";
import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Clock, Cloud, Languages, Leaf } from "lucide-react";
import { certifications } from "@/data/certifications";
import { Heading } from "@/components/ui/Heading";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

const FALLBACK = { inr: Leaf, toeic: Languages, "aws-cp": Cloud } as Record<string, typeof Leaf>;

/* Carte qui s'incline vers le pointeur, avec un reflet qui le suit */
function Tilt({ children }: { children: ReactNode }) {
  const rx = useSpring(0, { stiffness: 220, damping: 20 });
  const ry = useSpring(0, { stiffness: 220, damping: 20 });
  const gx = useMotionValue(50), gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, color-mix(in oklab, var(--brand) 30%, transparent), transparent 60%)`;
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    rx.set((0.5 - y) * 14); ry.set((x - 0.5) * 14); gx.set(x * 100); gy.set(y * 100);
  };
  return (
    <div className="h-full [perspective:900px]" onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="group relative h-full overflow-hidden rounded-3xl bg-surface">
        <motion.div aria-hidden style={{ background: glare }} className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {children}
      </motion.div>
    </div>
  );
}

export function Certifications() {
  const t = useT(useLanguage().lang);
  return (
    <section id="certifications" className="wrap py-20 lg:py-32">
      <Heading title={t("certs_title")} accent={t("certs_title_accent")} />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {certifications.map((c) => {
          const Icon = FALLBACK[c.id] ?? BadgeCheck;
          const done = c.status === "active";
          const body = (
            <>
              <span className="flex items-start justify-between">
                <span className="grid size-16 place-items-center rounded-2xl bg-aqua text-on-aqua">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {c.badge ? <img src={c.badge} alt="" width={34} height={34} loading="lazy" className="size-[34px] object-contain" /> : <Icon className="size-7" />}
                </span>
                {c.href && <ArrowUpRight className="size-6 text-muted transition-transform duration-500 group-hover:rotate-45 group-hover:text-brand-text" />}
              </span>
              <span className="mt-auto block pt-10 text-xl font-extrabold leading-tight tracking-tight">{c.name}</span>
              <span className="mt-1.5 block text-muted">{[c.issuer, c.detail].filter(Boolean).join(", ")}</span>
              <span className={cn("mt-4 flex items-center gap-2 text-sm font-bold", done ? "text-ink" : "text-brand-text")}>
                {done ? <BadgeCheck className="size-4" /> : <Clock className="size-4" />} {done ? t("cert_active") : t("cert_inprogress")}
              </span>
            </>
          );
          const cls = "relative flex h-full flex-col p-7";
          return (
            <li key={c.id} className="reveal">
              <Tilt>{c.href ? <a href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a> : <div className={cls}>{body}</div>}</Tilt>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-muted">{t("certs_note")}</p>
    </section>
  );
}
