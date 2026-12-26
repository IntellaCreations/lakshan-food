"use client";

import { useRef } from "react";
import { gsap, motionOk, useGSAP } from "@/lib/gsap";
import { buildMessage, type Details, type Line } from "@/lib/message";
import { company } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Sunburst } from "../sunburst";

/** A live copy of the message, filling in as the form does. */
export function MessagePreview({ details, lines, sent, className }: { details: Details; lines: Line[]; sent: boolean; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [head, ...rest] = buildMessage(details, lines).split("\n");
  const body = rest.join("\n").trim().split("\n");

  // The bubble gives a small nudge when a product line joins or leaves.
  useGSAP(
    () => {
      if (motionOk()) gsap.fromTo("[data-bubble]", { scale: 0.97 }, { scale: 1, duration: 0.6, ease: "elastic.out(1.2,.4)" });
    },
    { dependencies: [lines.length], scope: root }
  );

  return (
    <div ref={root} className={cn("relative overflow-hidden rounded-3xl bg-turmeric p-5 sm:p-8", className)}>
      <Sunburst className="absolute -right-48 -bottom-48 size-[40rem] max-w-none animate-spin-slow text-[#ffc02a]" />
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-[0_28px_40px_-24px_rgb(7_42_31/0.55)]">
        <div className="flex items-center gap-3 bg-leaf px-4 py-3 text-white">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-chilli"><Sunburst className="size-7 text-turmeric" /></span>
          <span className="leading-tight">
            <span className="block font-semibold">Lakshan Food Products</span>
            <span className="text-base text-white/75">{company.phones[0]}</span>
          </span>
        </div>
        <div className="max-h-[52svh] min-h-80 overflow-y-auto bg-mist p-4" data-lenis-prevent>
          <div data-bubble className="ml-auto w-[92%] origin-bottom-right rounded-2xl rounded-br-sm bg-[#d5f0c8] px-4 py-3 text-base leading-relaxed break-words">
            <p className="font-semibold">{head}</p>
            <div className="mt-2">
              {body.map((l, i) => {
                const empty = /^(Name|Town|Phone): ?$/.test(l);
                return (
                  <p key={i} className="min-h-3">
                    {l}
                    {empty && <span className="ml-1 inline-block h-3 w-28 rounded-full bg-leaf/15 align-middle" />}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <h2 className="relative mt-5 text-2xl">{sent ? "This is what we will receive" : "Your message so far"}</h2>
    </div>
  );
}
