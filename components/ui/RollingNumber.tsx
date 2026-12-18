"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* Compteur à rouleaux : chaque chiffre défile jusqu'à sa valeur */
export function RollingNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  return (
    <span ref={ref} className="inline-flex">
      <span className="sr-only">{value}{suffix}</span>
      {String(value).split("").map((d, i) => (
        <span key={i} aria-hidden className="relative inline-block h-[1em] overflow-hidden leading-none">
          <span className="invisible">{d}</span>
          <motion.span className="absolute inset-x-0 top-0 flex flex-col text-center" initial={{ y: "0%" }} animate={{ y: inView ? `-${((10 + +d) / 20) * 100}%` : "0%" }}
            transition={{ duration: 1.8 + i * 0.3, ease: [0.16, 1, 0.3, 1] }}>
            {Array.from({ length: 20 }, (_, n) => <span key={n} className="h-[1em]">{n % 10}</span>)}
          </motion.span>
        </span>
      ))}
      <span aria-hidden className="leading-none">{suffix}</span>
    </span>
  );
}
