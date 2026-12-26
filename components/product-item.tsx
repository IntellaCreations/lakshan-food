"use client";

import { useRef } from "react";
import { keyOf } from "@/lib/enquiry";
import { gsap, motionOk, useGSAP } from "@/lib/gsap";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Pack } from "./pack";
import { AddToList } from "./quantity";
import { Sunburst } from "./sunburst";

export const labelOf = (p: Product, size = "") => `${p.group === "soya" ? "Lak Soya " : ""}${p.name}${size ? ` ${size}` : ""}`;

/** A pack on its own patch of colour. It turns to face the pointer and its sun comes up behind it. */
export function ProductItem({ product: p, wide }: { product: Product; wide?: boolean }) {
  const root = useRef<HTMLLIElement>(null);
  const sizes = p.sizes.length ? p.sizes : [""];
  const { contextSafe } = useGSAP({ scope: root });

  const turn = contextSafe((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !motionOk()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to("[data-turn]", { rotationY: x * 34, rotationX: y * -22, x: x * 12, duration: 0.5, ease: "power2.out", overwrite: "auto" });
  });
  const release = contextSafe(() => {
    gsap.to("[data-turn]", { rotationY: 0, rotationX: 0, x: 0, duration: 0.9, ease: "elastic.out(1,.5)", overwrite: "auto" });
  });

  return (
    <li ref={root} id={p.id} data-fly-root data-card className={cn("group scroll-mt-36", wide && "sm:grid sm:grid-cols-2 sm:items-center sm:gap-8")}>
      <div
        onPointerMove={turn}
        onPointerLeave={release}
        className="relative grid h-60 place-items-center overflow-hidden rounded-2xl perspective-[700px] sm:h-80"
        style={{ backgroundColor: `color-mix(in oklab, ${p.bg} 20%, white)` }}
      >
        <Sunburst
          className="absolute top-1/2 left-1/2 size-[130%] max-w-none -translate-1/2 scale-0 -rotate-90 opacity-45 transition-[scale,rotate] duration-700 ease-out-soft group-hover:scale-100 group-hover:rotate-0 group-has-focus-visible:scale-100"
          style={{ color: p.sun === "#ffffff" ? "#ffffff" : p.sun }}
        />
        <div data-turn data-fly className="relative flex h-[78%] items-end justify-center">
          <Pack product={p} ground className={cn("w-auto", p.form === "box" ? "h-[80%] self-center" : "h-full")} />
        </div>
      </div>
      <div>
        <h3 className={cn("mt-5 text-2xl sm:text-3xl", wide && "sm:mt-0 sm:text-5xl")}>{p.name}</h3>
        <p lang="si" className="mt-1 text-muted-foreground">{p.si}</p>
        {p.note && <p className="mt-2 max-w-sm text-base">{p.note}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {sizes.map((s) => (
            <AddToList key={s} id={keyOf(p.id, s)} size={s} label={labelOf(p, s)} />
          ))}
        </div>
      </div>
    </li>
  );
}
