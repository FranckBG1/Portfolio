"use client";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useSpring } from "framer-motion";
import { ArrowUpRight, LucideGithub, LucideLinkedin, Mail, Phone } from "lucide-react";
import { SITE_KINDS, useProjectChoice, type Choice } from "@/context/ProjectChoiceContext";
import { EMAIL, GITHUB, LINKEDIN, PHONE } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { getTArray, useT } from "@/lib/i18n";

const OPTIONS = [...SITE_KINDS, "poste"] as const;

/* L'email se pré-remplit selon le choix du visiteur */
function mailto(choice: Choice, label: string | null, en: boolean) {
  const job = choice === "poste";
  const subject = label ?? (en ? "Getting in touch" : "Prise de contact");
  const lines = job
    ? en ? ["Hello Franck,", "", "Company:", "Role and type of contract:", "Location:", "Start date:"]
         : ["Bonjour Franck,", "", "Entreprise :", "Poste et type de contrat :", "Lieu :", "Date de début :"]
    : en ? ["Hello Franck,", "", "My business:", "What I need:", "Desired deadline:"]
         : ["Bonjour Franck,", "", "Mon activité :", "Ce dont j’ai besoin :", "Délai souhaité :"];
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}

/* Bouton attiré par le pointeur */
function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 14 }), y = useSpring(0, { stiffness: 200, damping: 14 });
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3); y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  return <div ref={ref} className="-m-6 w-fit p-6" onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}><motion.div style={{ x, y }}>{children}</motion.div></div>;
}

export function Contact() {
  const { lang } = useLanguage();
  const t = useT(lang);
  const { choice, setChoice } = useProjectChoice();
  const label = choice ? t(`kind_${choice}`) : null;
  const links = [
    { Icon: Mail, label: "Email", text: EMAIL, href: `mailto:${EMAIL}` },
    { Icon: Phone, label: t("phone"), text: PHONE.display, href: PHONE.href },
    { Icon: LucideLinkedin, label: "LinkedIn", text: "franck-nkoma", href: LINKEDIN },
    { Icon: LucideGithub, label: "GitHub", text: "FranckBG1", href: GITHUB },
  ];

  return (
    <section id="contact" className="px-3 sm:px-5">
      <div className="mx-auto max-w-[1400px] rounded-[32px] bg-brand py-14 text-on-brand sm:py-20 lg:py-24 [&_:focus-visible]:outline-on-brand">
        <div className="wrap">
          <h2 className="display text-[clamp(2rem,9.2vw,7.2rem)]">
            {[t("contact_title1"), t("contact_title2"), t("contact_title3")].map((l) => <span key={l} className="block">{l}</span>)}
          </h2>

          <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
            <div>
              <p className="max-w-[52ch] text-xl font-medium leading-relaxed">{t("contact_desc")}</p>
              <p className="mt-8 font-bold" id="contact-pick">{t("contact_pick")}</p>
              <div role="group" aria-labelledby="contact-pick" className="mt-3 flex flex-wrap gap-2">
                {OPTIONS.map((o) => (
                  <button key={o} aria-pressed={choice === o} onClick={() => setChoice(o)}
                    className={cn("h-12 rounded-full border-2 border-on-brand px-5 font-bold transition-colors", choice === o ? "bg-on-brand text-brand" : "hover:bg-on-brand/10")}>
                    {t(`kind_${o}`)}
                  </button>
                ))}
              </div>
              <div className="mt-9">
                <Magnetic><a href={mailto(choice, label, lang === "en")} className="btn min-h-16 bg-on-brand px-8 text-lg text-brand">{t("contact_prepare")} <ArrowUpRight className="size-5" /></a></Magnetic>
              </div>
            </div>

            <div>
              <ul className="border-t-2 border-on-brand">
                {links.map(({ Icon, label: l, text, href }) => (
                  <li key={l} className="border-b-2 border-on-brand">
                    <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className="group flex items-center gap-4 py-4">
                      <Icon className="size-5 shrink-0" />
                      <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{l}</span><span className="block truncate text-lg font-bold">{text}</span></span>
                      <ArrowUpRight className="size-5 shrink-0 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-bold">{getTArray(lang, "contact_chips").join(", ")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
