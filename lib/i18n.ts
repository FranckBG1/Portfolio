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
    hero_role:      "Ingénieur full-stack",
    hero_tagline:   "On le fait ensemble : on échange, on comprend votre besoin, puis je conçois, développe et mets en ligne votre site web, votre application mobile ou votre API.",
    hero_available: "Disponible immédiatement",

    /* ── About ── */
    about_title:       "Construire avec",
    about_title_accent:"intention.",
    about_bio1:        "Ingénieur full-stack diplômé de l’ESIGELEC, en développement logiciel, test et qualité. Formé deux ans sur le terrain chez Wave Up Health, je conçois des applications web, mobiles et des APIs REST, avec une attention particulière à la qualité, aux tests et au déploiement cloud.",
    about_bio2:        "En entreprise, j’ai conçu, déployé et maintenu des applications mobiles complètes — de l’architecture à la mise en production. J’ai ensuite travaillé sur la conception d’APIs robustes pour piloter ces applications. En parallèle, plusieurs projets web m’ont amené à intervenir aussi bien côté backend que frontend, me forgeant un profil résolument fullstack. Tout cela avec des stacks variées que vous pourrez découvrir plus bas.",
    about_location:    "Poitiers, mobile dans toute la France",
    about_seeking:     "Recherche un CDI ou un CDD",
    about_softskills:  "Soft Skills",

    /* ── Projects ── */
    projects_title:        "Ce que j’ai",
    projects_title_accent: "construit.",
    project_context:       "Contexte",
    project_contribution:  "Contribution",
    project_result:        "Résultat",
    project_pro:           "✦ Expérience pro",

    /* ── Stack ── */
    stack_title:        "Les technologies avec lesquelles je",
    stack_title_accent: "travaille.",
    stack_note:         "Les technos sur fond plein sont celles que je pratique au quotidien. Les autres font partie de mon bagage technique, acquises et mobilisées en projet.",

    /* ── Highlights ── */
    highlights_title:        "Ce que j’",
    highlights_title_accent: "apporte.",

    /* ── News ── */
    news_title:        "Ce que j’ai",
    news_title_accent: "vécu.",
    news_tab_all:       "Tout",
    news_tab_hackathon: "Hackathons",
    news_tab_forum:     "Forums",
    news_tab_challenge: "Challenges",

    /* ── Contact ── */
    contact_title1:  "CONSTRUISONS",
    contact_title2:  "QUELQUE CHOSE",
    contact_title3:  "DE GRAND.",
    contact_desc:    "Je suis disponible immédiatement pour un CDI ou un CDD, partout en France. Vous avez un projet de site ou d’application ? Choisissez ci-dessous, votre email se prépare tout seul.",
    contact_chips:   ["CDI", "CDD", "Toute la France", "Remote OK"],

    /* ── Certifications ── */
    certs_title:        "Certifié &",
    certs_title_accent: "reconnu.",
    cert_active:        "Obtenu",
    cert_inprogress:    "En cours",
    certs_note:         "Cliquez sur une certification pour ouvrir la page officielle. Les liens Credly sont sur mon LinkedIn.",

    /* ── Education ── */
    edu_title:           "Mon",
    edu_title_accent:    "parcours.",
    edu_current:         "En cours",
    edu_specialization:  "Spécialisation :",

    /* ── Footer ── */
    footer_role:     "Développeur FullStack",
    footer_bio:      "Ingénieur full-stack : Java, Spring Boot, Flutter, Angular, Docker, Cloud.",
    footer_location: "Poitiers, mobile dans toute la France",

    /* ── Refonte : clés ajoutées ── */
    nav_theme:        "Changer de thème clair ou sombre",
    nav_menu:         "Menu",
    hero_h1:          "Vous avez|l’idée.|Je construis|l’application.",
    hero_cta:         "Parlons de votre projet",
    hero_cta2:        "Voir mes projets",
    hero_pick:        "Vous avez en tête…",
    hero_pause:       "Mettre la démonstration en pause",
    hero_play:        "Relancer la démonstration",
    hero_demo:        "Maquette de démonstration",
    kind_vitrine:     "Un site vitrine",
    kind_boutique:    "Une boutique",
    kind_mobile:      "Une appli mobile",
    kind_outil:       "Un outil de gestion",
    kind_poste:       "Un CDI ou CDD",
    stack_lane1:      "Ce que l’on voit",
    stack_lane1_d:    "Votre visiteur clique : l’interface répond.",
    stack_lane2:      "Ce qui réfléchit",
    stack_lane2_d:    "Le serveur vérifie, calcule et décide.",
    stack_lane3:      "Ce qui mémorise",
    stack_lane3_d:    "Vos données sont rangées et retrouvées.",
    stack_lane4:      "Ce qui fait tourner",
    stack_lane4_d:    "Tout est livré, surveillé et gardé en ligne.",
    project_open:     "Voir le projet",
    project_code:     "Code",
    project_live:     "Ouvrir le site",
    projects_more:    "Et aussi",
    projects_test:    "Captures avec données de test",
    news_read:        "Lire la suite",
    prev:             "Précédent",
    next:             "Suivant",
    close:            "Fermer",
    contact_pick:     "Je vous écris pour…",
    contact_prepare:  "Préparer mon email",
    phone:            "Téléphone",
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
    hero_role:      "Full-stack software engineer",
    hero_tagline:   "We do it together: we talk, we get to the bottom of what you need, then I design, build and launch your website, mobile app or API.",
    hero_available: "Available immediately",

    /* ── About ── */
    about_title:       "Building with",
    about_title_accent:"purpose.",
    about_bio1:        "Full-stack engineer, graduated from ESIGELEC in software development, testing and quality. After two years of hands-on training at Wave Up Health, I design web apps, mobile apps and REST APIs, with a strong focus on quality, testing and cloud deployment.",
    about_bio2:        "On the job, I designed, deployed and maintained full mobile applications — from architecture to production. I then worked on building robust APIs to power these apps. In parallel, several web projects involved me on both backend and frontend sides, shaping a genuinely fullstack profile. All with varied stacks you can explore below.",
    about_location:    "Poitiers, open to all of France",
    about_seeking:     "Looking for a permanent or fixed-term role",
    about_softskills:  "Soft Skills",

    /* ── Projects ── */
    projects_title:        "What I’ve",
    projects_title_accent: "built.",
    project_context:       "Context",
    project_contribution:  "Contribution",
    project_result:        "Result",
    project_pro:           "✦ Pro experience",

    /* ── Stack ── */
    stack_title:        "Technologies I",
    stack_title_accent: "work with.",
    stack_note:         "Solid-filled techs are the ones I use daily. The others are part of my technical toolkit, acquired and applied in past projects.",

    /* ── Highlights ── */
    highlights_title:        "What I",
    highlights_title_accent: "bring.",

    /* ── News ── */
    news_title:        "What I’ve been",
    news_title_accent: "up to.",
    news_tab_all:       "All",
    news_tab_hackathon: "Hackathons",
    news_tab_forum:     "Forums",
    news_tab_challenge: "Challenges",

    /* ── Contact ── */
    contact_title1:  "LET’S BUILD",
    contact_title2:  "SOMETHING",
    contact_title3:  "GREAT.",
    contact_desc:    "I am available immediately for a permanent or fixed-term role anywhere in France. Got a website or app in mind? Pick below and your email writes itself.",
    contact_chips:   ["Permanent", "Fixed-term", "All of France", "Remote OK"],

    /* ── Certifications ── */
    certs_title:        "Certified &",
    certs_title_accent: "recognized.",
    cert_active:        "Obtained",
    cert_inprogress:    "In progress",
    certs_note:         "Click a certification to open the official page. Credly links are on my LinkedIn.",

    /* ── Education ── */
    edu_title:           "My",
    edu_title_accent:    "journey.",
    edu_current:         "In progress",
    edu_specialization:  "Specialization:",

    /* ── Footer ── */
    footer_role:     "FullStack Developer",
    footer_bio:      "Full-stack engineer: Java, Spring Boot, Flutter, Angular, Docker, Cloud.",
    footer_location: "Poitiers, open to all of France",

    /* ── Redesign: added keys ── */
    nav_theme:        "Switch between light and dark theme",
    nav_menu:         "Menu",
    hero_h1:          "You bring|the idea.|I build|the app.",
    hero_cta:         "Let’s talk about your project",
    hero_cta2:        "See my projects",
    hero_pick:        "You have in mind…",
    hero_pause:       "Pause the demo",
    hero_play:        "Resume the demo",
    hero_demo:        "Demo mock-up",
    kind_vitrine:     "A showcase site",
    kind_boutique:    "An online shop",
    kind_mobile:      "A mobile app",
    kind_outil:       "A business tool",
    kind_poste:       "A job offer",
    stack_lane1:      "What people see",
    stack_lane1_d:    "Your visitor clicks, the interface responds.",
    stack_lane2:      "What does the thinking",
    stack_lane2_d:    "The server checks, computes and decides.",
    stack_lane3:      "What remembers",
    stack_lane3_d:    "Your data is stored and found again.",
    stack_lane4:      "What keeps it running",
    stack_lane4_d:    "Everything is shipped, monitored and kept online.",
    project_open:     "View project",
    project_code:     "Code",
    project_live:     "Open the site",
    projects_more:    "Also built",
    projects_test:    "Screens show test data",
    news_read:        "Read more",
    prev:             "Previous",
    next:             "Next",
    close:            "Close",
    contact_pick:     "I’m writing about…",
    contact_prepare:  "Prepare my email",
    phone:            "Phone",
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
