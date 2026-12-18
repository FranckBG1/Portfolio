import { cn } from "@/lib/utils";

/* Titre de section : la dernière ligne s'élargit au défilement (axe "wdth"). */
export function Heading({ title, accent, className }: { title: string; accent: string; className?: string }) {
  return (
    <h2 className={cn("display text-[2.5rem] sm:text-6xl lg:text-7xl", className)}>
      <span className="block">{title}</span>
      <span className="widen text-brand-text">{accent}</span>
    </h2>
  );
}
