"use client";

import { useRef, useState } from "react";
import { keyOf } from "@/lib/enquiry";
import { gsap, MOTION_OK, motionOk, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { inkOn, products } from "@/lib/products";
import { scrollToY } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { Pack } from "../pack";
import { AddToList } from "../quantity";
import { Sunburst } from "../sunburst";

const soya = products.filter((p) => p.group === "soya");
const last = soya.length - 1;
const STEP = 70;
const WIDE = "(min-width: 1024px)";
const PHONE = "(max-width: 1023.98px)";

/** Holds each flavour still for half of its scroll, then swings to the next. */
const settle = (f: number) => {
  const i = Math.floor(f);
  const t = gsap.utils.clamp(0, 1, (f - i - 0.25) / 0.5);
  return i + t * t * (3 - 2 * t);
};

/** Nine packs on one big wheel. The room takes the colours of whichever pack is at the top. */
export function FlavourWheel() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const p = soya[active];

  const turnTo = (f: number, shown = Math.round(f)) => {
    const el = root.current!;
    const a = Math.min(Math.floor(f), last - 1);
    const t = f - a;
    gsap.set(el, { backgroundColor: gsap.utils.interpolate(soya[a].bg, soya[a + 1].bg, t) });
    gsap.set(el.querySelector("[data-sun]"), { color: gsap.utils.interpolate(soya[a].sun, soya[a + 1].sun, t), rotation: f * 45 });
    gsap.set(el.querySelectorAll("[data-spoke]"), {
      rotation: (i) => (i - f) * STEP,
      // Nine packs are more than a full turn, so only the neighbours are drawn.
      visibility: (i) => (Math.abs(i - f) < 1.4 ? "visible" : "hidden"),
    });
    setActive(shown);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${WIDE} and ${MOTION_OK}`, () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (s) => turnTo(settle(s.progress * last)),
          onRefresh: (s) => turnTo(settle(s.progress * last)),
        });
      });

      // A thumb flick covers several flavours in a few frames, so on phones the scroll only
      // picks the flavour and the wheel glides to it in its own time.
      mm.add(`${PHONE} and ${MOTION_OK}`, () => {
        const wheel = { f: 0 };
        let target = -1;
        const pick = (s: ScrollTrigger) => {
          const next = Math.round(s.progress * last);
          if (next === target) return;
          const first = target < 0;
          target = next;
          gsap.to(wheel, {
            f: next,
            duration: first ? 0 : Math.min(0.8 + Math.abs(next - wheel.f) * 0.15, 1.4),
            ease: "power3.out",
            overwrite: true,
            onUpdate: () => turnTo(wheel.f, next),
          });
        };
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: pick,
          onRefresh: pick,
        });
      });
    },
    { scope: root }
  );

  const jump = (i: number) => {
    if (!motionOk()) return turnTo(i);
    const el = root.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (i / last) * (el.offsetHeight - window.innerHeight));
  };

  return (
    <section
      ref={root}
      aria-labelledby="flavours"
      className="crimp-top h-[460svh] lg:h-[600svh] motion-reduce:h-auto"
      style={{ backgroundColor: soya[0].bg }}
    >
      <div
        data-fly-root
        className={cn("sticky top-0 h-svh min-h-[34rem] overflow-hidden transition-colors duration-300", inkOn(p.bg) === "#ffffff" && "on-dark")}
        style={{ color: inkOn(p.bg) }}
      >
        <div className="absolute top-[47%] left-1/2 size-[min(92vw,58svh)] -translate-1/2 lg:top-1/2 lg:left-[54%] lg:size-[92svh]">
          <Sunburst data-sun className="size-full max-lg:will-change-transform" style={{ color: soya[0].sun }} />
        </div>

        {soya.map((s, i) => (
          <div
            key={s.id}
            data-spoke
            data-fly={i === active ? "" : undefined}
            aria-hidden
            className="absolute top-[47%] left-1/2 max-lg:will-change-transform -mt-[18svh] -ml-[12.4svh] w-[24.8svh] origin-[50%_118svh] lg:top-1/2 lg:left-[54%] lg:-mt-[29svh] lg:-ml-[20svh] lg:w-[40svh]"
            style={{ transform: `rotate(${i * STEP}deg)`, visibility: i > 1 ? "hidden" : "visible" }}
          >
            <Pack product={s} className="w-full" />
          </div>
        ))}

        <div className="pointer-events-none relative mx-auto flex h-full max-w-[88rem] flex-col justify-between px-5 pt-22 pb-26 md:pb-10 lg:px-10 lg:pt-24 lg:pb-16">
          <h2 id="flavours" className="max-w-[13ch] text-3xl lg:text-5xl">Nine flavours of Lak Soya</h2>
          <div>
            <div key={p.id} className="overflow-hidden">
              <p className="animate-rise font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.9] font-extrabold lg:max-w-[5ch]">{p.name}</p>
            </div>
            <div className="pointer-events-auto mt-4 flex flex-wrap gap-3 lg:mt-6">
              {p.sizes.map((s) => (
                <AddToList key={p.id + s} id={keyOf(p.id, s)} size={s} label={`Lak Soya ${p.name} ${s}`} />
              ))}
            </div>
            <ul className="pointer-events-auto mt-4 flex lg:absolute lg:top-1/2 lg:right-10 lg:mt-0 lg:-translate-y-1/2 lg:flex-col lg:items-end">
              {soya.map((s, i) => (
                <li key={s.id} className="max-lg:flex-1">
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-label={`Show ${s.name}`}
                    aria-current={i === active}
                    className="group flex h-11 w-full items-center gap-3 px-0.5 lg:h-[clamp(2rem,5.4svh,2.75rem)] lg:justify-end"
                  >
                    <span className="hidden font-display text-2xl font-extrabold opacity-75 transition-opacity group-hover:opacity-100 group-aria-[current=true]:opacity-100 lg:block">{s.name}</span>
                    <span className="h-1.5 w-full rounded-full bg-current opacity-35 transition-all duration-300 group-aria-[current=true]:opacity-100 lg:w-3 lg:group-aria-[current=true]:w-10" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
