"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Pack } from "./pack";

const hung = products.filter((p) => p.group === "soya" && p.sizes.includes("50 g"));
const strings = [64, 124, 40, 96, 52, 132, 72];

/**
 * Packs hung from the header like sachets at the front of a kade.
 * Brush them and they swing. Scroll on and the strings let go.
 */
export function HangingPacks() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const node = root.current!;
        const bodies = gsap.utils.toArray<HTMLElement>("[data-swing]").map((el, i) => ({
          set: gsap.quickSetter(el, "rotation", "deg"),
          el,
          a: 0,
          v: i % 2 ? 60 : -60,
          k: 26 + (i % 3) * 5,
        }));

        gsap
          .timeline({
            scrollTrigger: { trigger: node, start: "top top+=72", end: "+=620", scrub: 0.4 },
          })
          .to("[data-string]", { scaleY: 0, stagger: { each: 0.07, from: "center" }, duration: 0.18, ease: "power2.in" }, 0.08)
          .to("[data-fall]", {
            y: () => window.innerHeight * 1.05,
            rotation: (i) => [38, -52, 24, -30, 46, -26, 58][i],
            stagger: { each: 0.07, from: "center" },
            duration: 0.6,
            ease: "power2.in",
          }, 0.12);

        let visible = true;
        const seen = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        seen.observe(node);
        const tick = (_t: number, ms: number) => {
          if (!visible) return;
          const dt = Math.min(ms, 32) / 1000;
          for (const b of bodies) {
            b.v += (-b.k * b.a - 1.1 * b.v) * dt;
            b.a = gsap.utils.clamp(-28, 28, b.a + b.v * dt);
            b.set(b.a);
          }
        };
        gsap.ticker.add(tick);

        let lastX = 0;
        const move = (e: PointerEvent) => {
          const dx = gsap.utils.clamp(-40, 40, e.clientX - lastX);
          lastX = e.clientX;
          for (const b of bodies) {
            const r = b.el.getBoundingClientRect();
            if (e.clientX > r.left && e.clientX < r.right && e.clientY < r.bottom) b.v -= dx * 1.6;
          }
        };
        node.addEventListener("pointermove", move);
        return () => {
          seen.disconnect();
          gsap.ticker.remove(tick);
          node.removeEventListener("pointermove", move);
        };
      });
    },
    { scope: root }
  );

  return (
    <div ref={root} className="relative z-10 flex justify-center gap-4 px-4 lg:gap-[2vw]">
      {hung.map((p, i) => (
        <Link
          key={p.id}
          href={`/products#${p.id}`}
          aria-label={`Lak Soya ${p.name}`}
          // The drop is plain CSS, so it plays before any script has loaded.
          className={cn("block w-28 shrink-0 animate-drop sm:w-36 lg:w-[10vw] lg:max-w-[23svh]", i > 4 && "max-sm:hidden")}
          style={{ animationDelay: `${i * 70}ms` }}
        >
          <span data-swing className="block origin-top">
            <span data-string className="mx-auto block w-[3px] origin-top bg-leaf" style={{ height: `clamp(${strings[i] * 0.45}px, ${strings[i] / 9}svh, ${strings[i]}px)` }} />
            <span data-fall className="block"><Pack product={p} size="50 g" className="w-full" /></span>
          </span>
        </Link>
      ))}
    </div>
  );
}
