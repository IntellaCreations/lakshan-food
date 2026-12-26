"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** The slogan, word by word, standing up from the bottom of the page. */
export function FooterSlogan({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-word]", {
          yPercent: 100,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: 0.5 },
        });
      });
    },
    { scope: ref }
  );
  return (
    <p
      ref={ref}
      lang="si"
      className="mt-16 flex flex-wrap gap-x-[0.24em] font-display text-[clamp(3rem,10.900vw,9.6rem)] leading-[1.15] font-extrabold text-turmeric lg:mt-20"
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="overflow-hidden pt-[0.06em]"><span data-word className="block">{w}</span></span>
      ))}
    </p>
  );
}
