"use client";
import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";

/* Le nouveau thème se révèle en cercle depuis le bouton (View Transitions API). */
function toggleTheme(e: MouseEvent<HTMLButtonElement>) {
  const root = document.documentElement;
  const dark = !root.classList.contains("dark");
  const apply = () => {
    root.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* stockage indisponible */ }
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();

  const b = e.currentTarget.getBoundingClientRect();
  const x = b.left + b.width / 2, y = b.top + b.height / 2;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.22,1,0.36,1)", pseudoElement: "::view-transition-new(root)" },
    );
  }).catch(() => { /* transition interrompue : le thème est déjà appliqué */ });
}

export function ThemeToggle() {
  const t = useT(useLanguage().lang);
  return (
    <button onClick={toggleTheme} aria-label={t("nav_theme")} title={t("nav_theme")}
      className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface-2">
      <Moon className="size-[18px] dark:hidden" />
      <Sun className="hidden size-[18px] dark:block" />
    </button>
  );
}
