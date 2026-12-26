"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Pack } from "../pack";
import { SplitHeading } from "../split-heading";

const shelf = products.filter((p) => p.group !== "soya");

/**
 * A long shop shelf. On wide screens scrolling walks you along it and the packs lean with your speed.
 * On phones it is an ordinary swipe.
 */
export function KadeShelf() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        const lean = gsap.quickTo("[data-lean]", "rotation", { duration: 0.5, ease: "power3.out" });
        gsap.to(track, {
          x: () => -(track.scrollWidth - document.documentElement.clientWidth),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (s) => lean(gsap.utils.clamp(-9, 9, s.getVelocity() / -260)),
          },
        });
        const rest = () => lean(0);
        ScrollTrigger.addEventListener("scrollEnd", rest);
        return () => ScrollTrigger.removeEventListener("scrollEnd", rest);
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="crimp-top bg-wall [--item:15rem] lg:h-[calc(100svh+38rem+var(--item)*10-100vw)] lg:min-h-svh lg:[--item:21rem] motion-reduce:lg:h-auto"
    >
      <div className="overflow-hidden py-16 lg:sticky lg:top-0 lg:flex lg:h-svh lg:min-h-[34rem] lg:items-center lg:py-0">
        <div data-track className="no-scrollbar flex flex-col max-lg:gap-10 lg:w-max lg:flex-row lg:items-center motion-reduce:lg:w-full motion-reduce:lg:overflow-x-auto">
          <div className="shrink-0 px-5 lg:w-[34rem] lg:pr-16 lg:pl-10 xl:pl-14">
            <SplitHeading className="text-5xl lg:text-8xl">The rest of the shelf</SplitHeading>
            <p className="mt-5 max-w-sm lg:text-xl">
              Noodles, tea, spices and everyday goods, so one order covers more of your shop.
            </p>
          </div>
          <ul className="no-scrollbar flex shrink-0 snap-x overflow-x-auto overscroll-x-contain max-lg:px-5 lg:overflow-visible lg:pr-16">
            {shelf.map((p) => (
              <li key={p.id} className="w-(--item) shrink-0 snap-center">
                <Link href={`/products#${p.id}`} className="group block">
                  <span className="flex h-72 items-end justify-center lg:h-[min(52svh,28rem)]">
                    <span data-lean className="flex h-full origin-bottom items-end">
                      <Pack
                        product={p}
                        ground
                        className={cn(
                          "w-auto origin-bottom transition-transform duration-500 ease-out-soft group-hover:-translate-y-4 group-hover:-rotate-3",
                          p.form === "box" ? "h-[68%]" : p.form === "bag" ? "h-[94%]" : "h-[82%]"
                        )}
                      />
                    </span>
                  </span>
                  <span className="relative block h-20 border-t-[10px] border-[#a8492a] bg-clay">
                    <span className="absolute top-2 left-1/2 -translate-x-1/2 rounded-md bg-white px-4 py-1.5 font-display text-xl font-extrabold whitespace-nowrap transition-colors duration-300 group-hover:bg-turmeric">
                      {p.name}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
