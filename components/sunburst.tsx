import { cn } from "@/lib/utils";

const ray = Array.from({ length: 24 }, (_, i) => {
  const at = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(500 + r * Math.sin(a)).toFixed(1)} ${(500 - r * Math.cos(a)).toFixed(1)}`;
  };
  return `M${at(i * 15 - 3.6, 376)}L${at(i * 15, 496)}L${at(i * 15 + 3.6, 376)}Z`;
}).join("");

/** The sun from the front of every pack, at any size. Colour it with a text colour. */
export function Sunburst({ className, ...rest }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 1000 1000" fill="currentColor" aria-hidden className={cn("block", className)} {...rest}>
      <path d={ray} />
      <circle cx="500" cy="500" r="378" />
    </svg>
  );
}
