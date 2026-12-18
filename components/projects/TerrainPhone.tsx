"use client";
import { motion } from "framer-motion";

/* Illustration du projet Wave Up Health (cartographie et 3D) : des courbes de niveau
   se dessinent dans un téléphone. Ce n'est pas une capture de l'application. */
const RINGS = Array.from({ length: 9 }, (_, i) => {
  const s = 1 - i * 0.105;
  const pts = Array.from({ length: 24 }, (_, k) => {
    const a = (k / 24) * Math.PI * 2;
    const r = 128 * s * (1 + 0.16 * Math.sin(a * 3 + i * 0.35) + 0.1 * Math.cos(a * 2 - i * 0.2));
    return [(150 + i * 4 + r * Math.cos(a)).toFixed(1), (225 - i * 11 + r * 0.82 * Math.sin(a)).toFixed(1)];
  });
  return `M${pts.map((p) => p.join(" ")).join("L")}Z`;
});

export function TerrainPhone() {
  return (
    <div aria-hidden className="grid size-full place-items-center overflow-hidden bg-aqua">
      <div className="relative aspect-[9/17] h-[112%] translate-y-[12%] -rotate-6 overflow-hidden rounded-[38px] bg-[#0B3138] ring-8 ring-[#07181B]">
        <svg viewBox="0 0 300 560" className="size-full">
          {RINGS.map((d, i) => (
            <motion.path key={i} d={d} fill="none" stroke={i > 6 ? "#FF7A3D" : "#A9E2DA"} strokeWidth={i > 6 ? 3 : 1.6} strokeLinejoin="round" opacity={0.45 + i * 0.06}
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: i * 0.12, ease: "easeInOut" }} />
          ))}
          <motion.g initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: 1.4, bounce: 0.5 }}>
            <path d="M184 92c0 17-20 36-20 36s-20-19-20-36a20 20 0 0 1 40 0Z" fill="#FF7A3D" /><circle cx="164" cy="92" r="8" fill="#07181B" />
          </motion.g>
          <rect x="20" y="400" width="260" height="92" rx="20" fill="#EAF4F3" /><rect x="40" y="422" width="120" height="12" rx="6" fill="#0B3138" /><rect x="40" y="446" width="170" height="9" rx="4.5" fill="#0B3138" opacity=".35" />
        </svg>
      </div>
    </div>
  );
}
