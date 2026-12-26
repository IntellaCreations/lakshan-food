"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** A section heading whose lines are pulled up from behind a straight edge as it scrolls in. */
export function SplitHeading({
  as: Tag = "h2",
  className,
  children,
}: { as?: "h1" | "h2"; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(ref.current, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (s) =>
            gsap.from(s.lines, {
              yPercent: 110,
              rotation: 2,
              transformOrigin: "0% 100%",
              duration: 0.95,
              ease: "power4.out",
              stagger: 0.09,
              scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
            }),
        });
        return () => split.revert();
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={cn("[&>div]:-mb-[0.12em] [&>div]:pb-[0.12em]", className)}>
      {children}
    </Tag>
  );
}
