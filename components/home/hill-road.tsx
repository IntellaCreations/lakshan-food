"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const ROAD = "M150 790C330 790 380 700 540 700C660 700 700 640 800 640C920 640 960 740 1090 740C1240 740 1290 800 1450 800";

/** The lorry pulls up just short of the end of the road. */
const END = 0.93;

function Town({ x, y, name, big }: { x: number; y: number; name: string; big?: boolean }) {
  return (
    <g data-town transform={`translate(${x} ${y})`}>
      <g data-pin>
        <path d="M0 0V-110" stroke="#fff" strokeWidth="6" />
        <circle r="9" fill="#fff" />
        <rect x={big ? -118 : -108} y={big ? -168 : -158} width={big ? 236 : 216} height={big ? 60 : 50} rx="12" fill="#fff" />
        <text y={big ? -127 : -124} textAnchor="middle" fontSize={big ? 42 : 32} fontWeight="800" fill="#0b3d2e" className="font-display">{name}</text>
      </g>
    </g>
  );
}

/** Our place on the map, told as the drive from Kadugannawa to Gampola. */
export function HillRoad() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const scene = root.current!.querySelector<HTMLElement>("[data-scene]")!;
        const road = root.current!.querySelector<SVGPathElement>("[data-road]")!;
        const lorry = root.current!.querySelector<SVGGElement>("[data-lorry]")!;
        const length = road.getTotalLength();
        const trip = { at: 0 };
        // Reads the lorry's place and tilt straight from the road, so its wheels stay on it.
        const drive = () => {
          const d = trip.at * length;
          const p = road.getPointAtLength(d);
          const a = road.getPointAtLength(Math.max(0, d - 30));
          const b = road.getPointAtLength(d + 30);
          const tilt = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
          lorry.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${tilt})`);
        };
        drive();
        lorry.setAttribute("opacity", "1");
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top 40%", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
          })
          // On narrow screens the camera follows the lorry across the scene.
          .to(scene, { x: () => -(scene.offsetWidth - document.documentElement.clientWidth), duration: 1 }, 0)
          .fromTo("[data-road]", { drawSVG: "0%" }, { drawSVG: `${END * 100}%`, duration: 1 }, 0)
          .to(trip, { at: END, duration: 1, onUpdate: drive }, 0)
          .fromTo("[data-sky-sun]", { y: 140 }, { y: 30, duration: 1 }, 0)
          .fromTo("[data-far]", { x: 60 }, { x: -60, duration: 1 }, 0)
          .fromTo("[data-mid]", { x: 25 }, { x: -25, duration: 1 }, 0)
          .from("[data-pin]", { scale: 0, transformOrigin: "50% 100%", duration: 0.08, ease: "back.out(1.8)", stagger: 0.43 }, 0.03);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="crimp-top h-[260svh] bg-turmeric motion-reduce:h-auto">
      <div className="sticky top-0 h-svh min-h-[36rem] overflow-hidden">
        <div data-scene className="absolute inset-y-0 left-0 w-[max(100vw,177.8svh)]">
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="size-full" role="img" aria-label="A road through the hills from Kadugannawa to Gampola, passing Manikkawa">
            <circle data-sky-sun cx="1080" cy="400" r="120" fill="#c1201b" />
            <path data-far d="M-120 560L90 420L230 500L420 340L610 500L800 390L960 480L1190 350L1380 490L1560 410L1720 520V900H-120Z" fill="#5e9c3a" />
            <path data-far d="M420 340L610 500L520 490L470 560L430 460ZM1190 350L1380 490L1290 480L1250 550L1200 450Z" fill="#3f7d27" />
            <g data-mid>
              <path d="M-80 620C120 520 300 540 480 590C700 650 860 500 1100 540C1320 575 1460 530 1680 560V900H-80Z" fill="#2c6b2f" />
              <g fill="none" stroke="#5e9c3a" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 14">
                <path d="M-40 650C140 566 300 584 470 628" />
                <path d="M-40 690C150 610 300 626 450 664" />
                <path d="M880 588C980 566 1040 568 1110 578C1320 610 1460 570 1660 596" />
                <path d="M860 630C980 604 1040 608 1110 618C1320 648 1460 612 1660 636" />
              </g>
            </g>
            <path d="M-20 740C160 650 340 680 540 640C760 590 900 590 1060 660C1260 740 1420 690 1620 700V900H-20Z" fill="#0b3d2e" />
            <path d={ROAD} fill="none" stroke="#1f5a45" strokeWidth="26" strokeLinecap="round" />
            <path data-road d={ROAD} fill="none" stroke="#f8b400" strokeWidth="9" strokeLinecap="round" />
            <Town x={190} y={768} name="Kadugannawa" />
            <Town x={800} y={618} name="Manikkawa" big />
            <Town x={1400} y={776} name="Gampola" />
            <g data-lorry opacity="0">
              {/* Drawn with the wheels at 0,0 so it sits on the road. */}
              <g transform="translate(-70 -80)">
              <rect x="0" y="0" width="92" height="58" rx="5" fill="#f8b400" />
              <circle cx="46" cy="29" r="17" fill="#c1201b" />
              <path d="M96 16H122L138 36V58H96Z" fill="#fff" />
              <path d="M103 22H119L129 36H103Z" fill="#1b4f9c" />
              <rect x="0" y="56" width="140" height="8" fill="#c1201b" />
              <circle cx="26" cy="66" r="13" fill="#072a1f" stroke="#fff" strokeWidth="4" />
              <circle cx="112" cy="66" r="13" fill="#072a1f" stroke="#fff" strokeWidth="4" />
              </g>
            </g>
          </svg>
        </div>
        <div className="relative mx-auto grid max-w-[88rem] gap-4 px-5 pt-10 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16 lg:px-10 lg:pt-20">
          <h2 className="text-[clamp(2.75rem,6.400vw,6.500rem)]">Made in the hills since 1999</h2>
          <p className="max-w-xl lg:pb-2 lg:text-xl">
            Our place is in Manikkawa, Babaragahaela, on the way between Kadugannawa and Gampola. We make
            food that tastes good, keeps its quality and stays affordable for Sri Lankan homes.
          </p>
        </div>
      </div>
    </section>
  );
}
