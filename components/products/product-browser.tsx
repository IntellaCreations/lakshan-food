"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { gsap, motionOk, ScrollTrigger } from "@/lib/gsap";
import { groups, products } from "@/lib/products";
import { scrollToElement } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { GridIcon, ListIcon } from "../icons";
import { ProductItem } from "../product-item";
import { SplitHeading } from "../split-heading";
import { OrderRows } from "./order-rows";

const wrap = "mx-auto max-w-[88rem] px-5 lg:px-10";
const views = [
  { id: "packs", label: "Packs", Icon: GridIcon },
  { id: "sheet", label: "Order sheet", Icon: ListIcon },
] as const;

export function ProductBrowser() {
  const root = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<"packs" | "sheet">("packs");
  const [group, setGroup] = useState<string>(groups[0].id);

  // Marks the group currently being read.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setGroup(e.target.id)),
      { rootMargin: "-35% 0px -60%" }
    );
    root.current!.querySelectorAll("section").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  // Arriving from a pack elsewhere on the site: point out the one that was chosen.
  useEffect(() => {
    const point = () => {
      const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!el || !el.matches("[data-card]") || !motionOk()) return;
      const art = el.querySelector("[data-fly]");
      gsap.fromTo(art, { scale: 0.7, rotation: -14 }, { scale: 1, rotation: 0, delay: 0.45, duration: 1.3, ease: "elastic.out(1.1,.35)", clearProps: "scale,rotate" });
    };
    point();
    window.addEventListener("hashchange", point);
    return () => window.removeEventListener("hashchange", point);
  }, []);

  function change(next: "packs" | "sheet") {
    if (next === view) return;
    const swap = () => flushSync(() => setView(next));
    const section = document.getElementById(group);
    swap();
    section?.scrollIntoView({ block: "start" });
    ScrollTrigger.refresh();
    if (motionOk()) {
      const cards = [...root.current!.querySelectorAll("[data-card]")].filter((c) => {
        const r = c.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      });
      gsap.from(cards, { y: 40, opacity: 0, duration: 0.5, ease: "power3.out", stagger: 0.035, clearProps: "all" });
    }
  }

  return (
    <div ref={root} className="bg-white">
      <div className="sticky top-(--header,4.5rem) z-30 border-b border-border bg-white transition-[top] duration-500 ease-out-soft">
        <div className={cn(wrap, "flex items-center gap-3 py-3")}>
          <nav aria-label="Product groups" className="no-scrollbar -ml-2 flex grow gap-1 overflow-x-auto">
            {groups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                aria-current={group === g.id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElement(document.getElementById(g.id)!, 72);
                }}
                className="flex h-11 shrink-0 items-center rounded-full px-4 text-base font-semibold transition-colors duration-300 hover:bg-mist aria-[current]:bg-leaf aria-[current]:text-white"
              >
                {g.title}
              </a>
            ))}
          </nav>
          <div role="group" aria-label="View" className="relative flex shrink-0 rounded-full bg-mist p-1">
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-1 left-1 w-11 rounded-full bg-turmeric transition-transform duration-400 ease-out-soft md:w-36",
                view === "sheet" && "translate-x-full"
              )}
            />
            {views.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                aria-label={label}
                onClick={() => change(id)}
                className="relative flex h-10 w-11 items-center justify-center gap-2 rounded-full text-base font-semibold md:w-36"
              >
                <Icon className="size-4.5" /> <span className="hidden md:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {groups.map((g, i) => {
        const items = products.filter((p) => p.group === g.id);
        return (
          <section key={g.id} id={g.id} className={cn("scroll-mt-16", i % 2 && "bg-mist crimp-top", i > 0 && i % 2 === 0 && "crimp-top bg-white")}>
            <div className={cn(wrap, "grid grid-cols-1 gap-10 py-16 lg:grid-cols-[19rem_1fr] lg:gap-16 lg:py-28")}>
              <div className="self-start lg:sticky lg:top-40">
                <SplitHeading className="text-5xl lg:text-6xl">{g.title}</SplitHeading>
                <p className="mt-4 max-w-xs">{g.text}</p>
                {g.id === "soya" && (
                  <Link href="/soya-meat" className="mt-3 inline-block font-semibold underline decoration-turmeric decoration-2 underline-offset-4">
                    Flavours and how to cook it
                  </Link>
                )}
              </div>
              {view === "packs" ? (
                <ul className={cn("grid gap-x-4 gap-y-12 sm:gap-x-6 lg:gap-x-8 lg:gap-y-16", g.id === "spices" ? "grid-cols-1" : "grid-cols-2 xl:grid-cols-3")}>
                  {items.map((p) => <ProductItem key={p.id} product={p} wide={g.id === "spices"} />)}
                </ul>
              ) : (
                <OrderRows products={items} anchors />
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
