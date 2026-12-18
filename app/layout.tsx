import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/context/Providers";

/* Police variable : l'axe "wdth" (largeur) sert aux titres animés */
const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
});

/* Applique le thème avant le premier affichage, pour éviter un flash */
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export const metadata: Metadata = {
  title: "Franck NKOMA BAYEMA — Ingénieur Full-Stack",
  description:
    "Ingénieur full-stack : sites web, applications mobiles et APIs. Java, Spring Boot, Angular, Flutter, Python, Docker, Cloud. Disponible immédiatement en CDI ou CDD, dans toute la France.",
  keywords: [
    "ingénieur full-stack",
    "développeur full-stack",
    "Flutter",
    "Spring Boot",
    "Angular",
    "Python",
    "Docker",
    "Poitiers",
    "Next.js",
  ],
  authors: [{ name: "Franck NKOMA BAYEMA" }],
  openGraph: {
    title: "Franck NKOMA BAYEMA — Ingénieur Full-Stack",
    description:
      "Ingénieur full-stack : sites web, applications mobiles et APIs. Java, Spring Boot, Angular, Flutter, Python, Docker, Cloud. Disponible immédiatement en CDI ou CDD, dans toute la France.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
