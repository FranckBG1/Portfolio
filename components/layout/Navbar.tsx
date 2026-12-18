"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, FileText, Menu, X } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn, EASE } from "@/lib/utils";
import { CV } from "@/lib/contact";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  ["home", "nav_home"], ["about", "nav_about"], ["stack", "nav_stack"], ["projects", "nav_projects"],
  ["certifications", "nav_certifs"], ["education", "nav_education"], ["news", "nav_news"], ["contact", "nav_contact"],
] as const;
const IDS = NAV.map(([id]) => id as string);

function LangSwitch() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex rounded-full bg-surface-2 p-1 text-xs font-bold">
      {(["fr", "en"] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
          aria-label={l === "fr" ? "Passer en français" : "Switch to English"}
          className={cn("h-8 min-w-9 rounded-full px-2 uppercase transition-colors", lang === l ? "bg-ink text-bg" : "text-muted hover:text-ink")}>
          {l}
        </button>
      ))}
    </div>
  );
}

const cvLinks = (lang: string) => [
  { href: CV.fr, label: lang === "en" ? "French version" : "Version française" },
  { href: CV.en, label: lang === "en" ? "English version" : "Version anglaise" },
];

export function Navbar() {
  const { lang } = useLanguage();
  const t = useT(lang);
  const active = useActiveSection(IDS, 200);
  const [menu, setMenu] = useState(false);
  const [cv, setCv] = useState(false);
  const cvRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: PointerEvent) => { if (!cvRef.current?.contains(e.target as Node)) setCv(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setCv(false); setMenu(false); } };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", esc); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav className="relative z-10 mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-2 rounded-full border border-line bg-surface/90 pl-5 pr-2 backdrop-blur-xl">
        <a href="#home" onClick={() => setMenu(false)} className="display text-lg">Franck<span className="text-brand">.</span></a>

        <ul className="hidden items-center lg:flex">
          {NAV.map(([id, key]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined}
                className={cn("relative block rounded-full px-3 py-2 text-sm font-semibold transition-colors", active === id ? "text-on-brand" : "text-muted hover:text-ink")}>
                {active === id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className="relative">{t(key)}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:block"><LangSwitch /></div>
          <ThemeToggle />
          <div ref={cvRef} className="relative hidden lg:block">
            <button onClick={() => setCv(!cv)} aria-expanded={cv} className="flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-bold text-bg">
              {t("nav_cv")} <ChevronDown className={cn("size-4 transition-transform", cv && "rotate-180")} />
            </button>
            <AnimatePresence>
              {cv && (
                <motion.div initial={{ opacity: 0, y: -8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: EASE }} className="absolute right-0 top-13 w-52 origin-top-right rounded-2xl border border-line bg-surface p-1.5">
                  {cvLinks(lang).map(({ href, label }) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" onClick={() => setCv(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-surface-2">
                      <FileText className="size-4 text-brand-text" /> {label}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={t("nav_menu")} className="grid size-10 place-items-center rounded-full bg-ink text-bg lg:hidden">
            {menu ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Menu plein écran (mobile et tablette) */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 42px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 42px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 42px) 40px)" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="fixed inset-0 flex flex-col justify-between gap-6 overflow-y-auto bg-brand px-6 pb-8 pt-24 text-on-brand lg:hidden"
          >
            <ul>
              {NAV.map(([id, key], i) => (
                <motion.li key={id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.04, duration: 0.5, ease: EASE }}>
                  <a href={`#${id}`} onClick={() => setMenu(false)} className={cn("display block py-1.5 text-[2rem]", active === id && "underline decoration-4 underline-offset-8")}>{t(key)}</a>
                </motion.li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2">
              {cvLinks(lang).map(({ href, label }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="btn bg-on-brand text-brand"><FileText className="size-4" /> CV, {label.toLowerCase()}</a>
              ))}
              <div className="sm:hidden"><LangSwitch /></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
