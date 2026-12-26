"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { byId } from "@/lib/products";
import { Pack } from "./pack";
import { Button } from "./ui/button";

// Fixed positions, so the server and browser draw the same grains.
const grains = Array.from({ length: 90 }, (_, i) => ({
  x: 258 + ((i * 37) % 62),
  r: 2.5 + ((i * 7) % 4),
  c: ["#f8b400", "#ffd25e", "#e08a00"][i % 3],
}));
const bubbles = [150, 205, 262, 318, 374, 424].map((x, i) => ({ x, r: 9 + ((i * 5) % 9) }));

/** Pinned while you scroll: the pack tips, the powder pours, and the pot comes to the boil. */
export function CurryPour() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set("[data-bubble]", { transformOrigin: "50% 50%" });
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top 55%", end: "bottom bottom", scrub: 0.6 },
          })
          .from("[data-tilt]", { x: 520, rotation: 40, svgOrigin: "440 160", duration: 1, ease: "back.out(1.2)" })
          .to("[data-tilt]", { rotation: -122, svgOrigin: "440 160", duration: 0.9, ease: "power2.inOut" }, 1.1)
          .fromTo("[data-grain]", { y: 0, opacity: 0 }, { y: 262, duration: 0.45, ease: "power1.in", stagger: 0.016 }, 1.75)
          .to("[data-grain]", { opacity: 1, duration: 0.02, stagger: 0.016 }, 1.75)
          .from("[data-heap]", { scaleY: 0, transformOrigin: "50% 100%", duration: 1.3 }, 2.1)
          .to("[data-tilt]", { x: 620, rotation: -60, svgOrigin: "440 160", duration: 0.8, ease: "power2.in" }, 3.5)
          .to("[data-heap]", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.7 }, 3.7)
          .from("[data-curry]", { scale: 0, transformOrigin: "50% 50%", duration: 0.9 }, 2.3)
          .from("[data-bubble]", { scale: 0, duration: 0.4, stagger: { each: 0.09, from: "random" }, ease: "back.out(2)" }, 4.1)
          .from("[data-steam]", { drawSVG: "0% 0%", duration: 1, stagger: 0.15 }, 4)
          .to({}, { duration: 0.4 });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-steam], [data-bubble]", { opacity: 0 });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="crimp-top on-dark h-[320svh] bg-chilli text-white motion-reduce:h-auto">
      <div className="sticky top-0 flex h-svh min-h-[34rem] items-center overflow-hidden motion-reduce:h-auto motion-reduce:py-24">
        <div className="mx-auto grid h-full w-full max-w-[88rem] grid-rows-[auto_1fr] gap-6 px-5 pt-10 pb-24 md:pb-10 lg:grid-cols-2 lg:grid-rows-1 lg:items-center lg:gap-12 lg:px-10 lg:py-10">
          <div>
            <h2 className="text-[clamp(2.75rem,6vw,6rem)]">One pack seasons the whole meat curry</h2>
            <p className="mt-4 max-w-lg lg:mt-7 lg:text-xl">
              Our new Meat Curry Powder already has the essential spices blended in. There is nothing else
              to buy or measure, so it works even if you have never cooked a meat curry before.
            </p>
            <Button asChild variant="light" className="mt-5 max-sm:h-12 lg:mt-9">
              <Link href="/products#meatcurry">See Meat Curry Powder</Link>
            </Button>
          </div>
          <svg viewBox="0 0 640 720" className="h-full max-h-[86svh] min-h-0 w-full overflow-visible" role="img" aria-label="Meat Curry Powder being poured into a clay pot over a fire">
            <defs>
              <linearGradient id="clay" x1="0" x2="1">
                <stop offset="0" stopColor="#3d1408" />
                <stop offset=".22" stopColor="#a8492a" />
                <stop offset=".45" stopColor="#7a2e16" />
                <stop offset="1" stopColor="#33100a" />
              </linearGradient>
              <clipPath id="pot-mouth"><path d="M60 0H520V446H60Z" /></clipPath>
            </defs>
            <g fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="9" strokeLinecap="round">
              <path data-steam d="M200 380C160 320 246 290 200 220C170 170 226 140 206 96" />
              <path data-steam d="M296 372C254 300 344 262 296 190C262 138 324 104 298 50" />
              <path data-steam d="M392 380C352 320 438 290 392 220C362 170 418 140 398 96" />
            </g>
            {grains.map((g, i) => (
              <circle key={i} data-grain cx={g.x} cy={200} r={g.r} fill={g.c} opacity="0" />
            ))}
            <g clipPath="url(#pot-mouth)">
              <path data-heap d="M130 446C180 380 240 396 290 356C340 394 400 380 450 446Z" fill="#f8b400" />
            </g>
            <ellipse cx="290" cy="444" rx="222" ry="32" fill="#33100a" />
            <g data-curry>
              <ellipse cx="290" cy="448" rx="204" ry="24" fill="#e08a00" />
              {bubbles.map((b) => (
                <circle key={b.x} data-bubble cx={b.x} cy={444} r={b.r} fill="#f8b400" stroke="#ffd25e" strokeWidth="3" />
              ))}
            </g>
            <path d="M68 444A222 32 0 0 0 512 444C540 540 440 640 290 640C140 640 40 540 68 444Z" fill="url(#clay)" />
            <path d="M66 440A224 34 0 0 0 514 440L518 460A228 36 0 0 1 62 460Z" fill="#a8492a" />
            <path d="M92 522Q290 580 488 522" stroke="#f8b400" strokeWidth="6" strokeDasharray="4 18" strokeLinecap="round" fill="none" />
            <g>
              {[170, 230, 290, 350, 410].map((x, i) => (
                <g key={x} transform={`translate(${x} 704)`}>
                  <g className="origin-bottom animate-flame [transform-box:fill-box]" style={{ animationDelay: `${i * -190}ms` }}>
                    <path d="M0 -74C24 -44 26 -18 0 0C-26 -18 -24 -44 0 -74Z" fill="#f8b400" />
                    <path d="M0 -40C12 -24 12 -8 0 0C-12 -8 -12 -24 0 -40Z" fill="#fff" />
                  </g>
                </g>
              ))}
              <path d="M120 706H460" stroke="#33100a" strokeWidth="18" strokeLinecap="round" />
            </g>
            <g data-tilt>
              <Pack product={byId("meatcurry")!} x="340" y="10" width="207" height="300" className="h-[300px] w-[207px]" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
