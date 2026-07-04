import type { Lang } from "@/context/LanguageContext";

const translations = {
  fr: {
    /* ── Navbar ── */
    nav_home:       "Accueil",
    nav_about:      "À propos",
    nav_stack:      "Stack",
    nav_projects:   "Projets",
    nav_certifs:    "Certifs",
    nav_education:  "Formation",
    nav_news:       "News",
    nav_contact:    "Contact",
    nav_cv:         "Mon CV",

    /* ── Hero ── */
    hero_role:      "Ingénieur Full-Stack Junior",
    hero_tagline:   "Étudiant en dernière année, ingénieur fullstack en alternance à Poitiers — je conçois, développe et déploie des applications web, mobiles et des APIs, sur le cloud et on-premise.",
    hero_available: "Disponible dès septembre",

    /* ── About ── */
    about_label:       "À propos",
    about_title:       "Construire avec",
    about_title_accent:"intention.",
    about_bio1:        "Ingénieur fullstack en alternance chez Wave Up Health, étudiant à ESIGELEC campus de Poitiers dans la dominante Développement logiciel — test et qualité (Promo 2026). Je conçois des applications web, mobiles et des APIs REST — avec une attention particulière à la qualité, aux tests et au déploiement cloud.",
    about_bio2:        "En entreprise, j’ai conçu, déployé et maintenu des applications mobiles complètes — de l’architecture à la mise en production. J’ai ensuite travaillé sur la conception d’APIs robustes pour piloter ces applications. En parallèle, plusieurs projets web m’ont amené à intervenir aussi bien côté backend que frontend, me forgeant un profil résolument fullstack. Tout cela avec des stacks variées que vous pourrez découvrir plus bas.",
    about_location:    "Poitiers · Mobilité nationale",
    about_seeking:     "Recherche un CDI",
    about_softskills:  "Soft Skills",

    /* ── Projects ── */
    projects_label:        "Projets",
    projects_title:        "Ce que j’ai",
    projects_title_accent: "construit.",
    project_context:       "Contexte",
    project_contribution:  "Contribution",
    project_result:        "Résultat",
    project_pro:           "✦ Expérience pro",
    project_demo:          "Démo",

    /* ── Stack ── */
    stack_label:        "Tech Stack",
    stack_title:        "Les technologies avec lesquelles je",
    stack_title_accent: "travaille.",
    stack_marquee:      "Animation",
    stack_all:          "Voir tout",
    stack_note:         "Les technos  mises en avant  sont celles que je pratique au quotidien — les autres font partie de mon bagage technique, acquises et mobilisées en projet.",
    stack_note_accent:  "mises en avant",

    /* ── Highlights ── */
    highlights_label:        "Points forts",
    highlights_title:        "Ce que j’",
    highlights_title_accent: "apporte.",

    /* ── News ── */
    news_label:        "Actualités & Événements",
    news_title:        "Ce que j’ai",
    news_title_accent: "vécu.",
    news_tab_all:       "Tout",
    news_tab_hackathon: "Hackathons",
    news_tab_forum:     "Forums",
    news_tab_challenge: "Challenges",
    news_photo:         "Photo",
    news_video:         "Vidéo",

    /* ── Contact ── */
    contact_label:   "Contact",
    contact_title1:  "CONSTRUISONS",
    contact_title2:  "QUELQUE CHOSE",
    contact_title3:  "DE GRAND.",
    contact_desc:    "Ouvert à un CDI, CDD ou une mission freelance. Je réponds rapidement — contacte-moi par le moyen qui te convient.",
    contact_chips:   ["CDI", "Remote OK", "Mobilité nationale"],
    contact_location:"Poitiers · Mobilité nationale",
    contact_cta:     "Envoyer un email",

    /* ── Certifications ── */
    certs_label:        "Certifications",
    certs_title:        "Certifié &",
    certs_title_accent: "reconnu.",
    cert_active:        "Obtenu",
    cert_inprogress:    "En cours",
    certs_note:         "Clique sur une certification pour voir la page officielle · Liens Credly disponibles sur mon LinkedIn",

    /* ── Education ── */
    edu_label:           "Formation",
    edu_title:           "Mon",
    edu_title_accent:    "parcours.",
    edu_current:         "En cours",
    edu_specialization:  "Spécialisation :",

    /* ── Footer ── */
    footer_role:     "Développeur FullStack",
    footer_bio:      "Ingénieur fullstack en alternance — Java, Spring Boot, Flutter, Angular, Docker, Cloud.",
    footer_location: "Poitiers · Mobilité nationale",
    footer_socials:  "Réseaux",
  },

  en: {
    /* ── Navbar ── */
    nav_home:       "Home",
    nav_about:      "About",
    nav_stack:      "Stack",
    nav_projects:   "Projects",
    nav_certifs:    "Certifs",
    nav_education:  "Education",
    nav_news:       "News",
    nav_contact:    "Contact",
    nav_cv:         "My Resume",

    /* ── Hero ── */
    hero_role:      "Junior Full-Stack Software Engineer",
    hero_tagline:   "Final-year engineering student, fullstack engineer in apprenticeship in Poitiers — I design, build and deploy web apps, mobile apps and APIs, on cloud and on-premise.",
    hero_available: "Available from September",

    /* ── About ── */
    about_label:       "About me",
    about_title:       "Building with",
    about_title_accent:"purpose.",
    about_bio1:        "Fullstack engineer in apprenticeship at Wave Up Health, student at ESIGELEC Poitiers in the Software Development — Testing & Quality track (Class of 2026). I design web apps, mobile apps and REST APIs — with a strong focus on quality, testing, and cloud deployment.",
    about_bio2:        "On the job, I designed, deployed and maintained full mobile applications — from architecture to production. I then worked on building robust APIs to power these apps. In parallel, several web projects involved me on both backend and frontend sides, shaping a genuinely fullstack profile. All with varied stacks you can explore below.",
    about_location:    "Poitiers · National mobility",
    about_seeking:     "Looking for a full-time role",
    about_softskills:  "Soft Skills",

    /* ── Projects ── */
    projects_label:        "Projects",
    projects_title:        "What I’ve",
    projects_title_accent: "built.",
    project_context:       "Context",
    project_contribution:  "Contribution",
    project_result:        "Result",
    project_pro:           "✦ Pro experience",
    project_demo:          "Demo",

    /* ── Stack ── */
    stack_label:        "Tech Stack",
    stack_title:        "Technologies I",
    stack_title_accent: "work with.",
    stack_marquee:      "Animation",
    stack_all:          "See all",
    stack_note:         "Highlighted techs are the ones I use daily — others are part of my technical toolkit, acquired and applied in past projects.",
    stack_note_accent:  "Highlighted techs",

    /* ── Highlights ── */
    highlights_label:        "Highlights",
    highlights_title:        "What I",
    highlights_title_accent: "bring.",

    /* ── News ── */
    news_label:        "News & Events",
    news_title:        "What I’ve been",
    news_title_accent: "up to.",
    news_tab_all:       "All",
    news_tab_hackathon: "Hackathons",
    news_tab_forum:     "Forums",
    news_tab_challenge: "Challenges",
    news_photo:         "Photo",
    news_video:         "Video",

    /* ── Contact ── */
    contact_label:   "Contact",
    contact_title1:  "LET’S BUILD",
    contact_title2:  "SOMETHING",
    contact_title3:  "GREAT.",
    contact_desc:    "Open to full-time, contract, or freelance opportunities. I reply fast — reach out through whatever works for you.",
    contact_chips:   ["Full-time", "Remote OK", "National mobility"],
    contact_location:"Poitiers · National mobility",
    contact_cta:     "Send an email",

    /* ── Certifications ── */
    certs_label:        "Certifications",
    certs_title:        "Certified &",
    certs_title_accent: "recognized.",
    cert_active:        "Obtained",
    cert_inprogress:    "In progress",
    certs_note:         "Click a certification to view the official page · Credly links available on my LinkedIn",

    /* ── Education ── */
    edu_label:           "Education",
    edu_title:           "My",
    edu_title_accent:    "journey.",
    edu_current:         "In progress",
    edu_specialization:  "Specialization:",

    /* ── Footer ── */
    footer_role:     "FullStack Developer",
    footer_bio:      "Fullstack engineer in apprenticeship — Java, Spring Boot, Flutter, Angular, Docker, Cloud.",
    footer_location: "Poitiers · National mobility",
    footer_socials:  "Socials",
  },
} as const;

export type TranslationKey = keyof typeof translations.fr;

export function useT(lang: Lang) {
  return (key: TranslationKey): string => {
    const val = (translations[lang] as Record<string, unknown>)[key];
    if (Array.isArray(val)) return (val as string[]).join(", ");
    return (val as string) ?? key;
  };
}

export function getTArray(lang: Lang, key: TranslationKey): string[] {
  const val = (translations[lang] as Record<string, unknown>)[key];
  return Array.isArray(val) ? (val as string[]) : [];
}
