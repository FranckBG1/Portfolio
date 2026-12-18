import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Cubic-bezier typé pour Framer Motion (évite l'erreur number[] vs Easing)
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
