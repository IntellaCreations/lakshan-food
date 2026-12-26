"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { telUrl } from "@/lib/message";
import { company, products } from "@/lib/products";
import { cn } from "@/lib/utils";
import { PhoneIcon } from "../icons";
import { Pack } from "../pack";
import { SplitHeading } from "../split-heading";
import { Button } from "../ui/button";

const soya = products.filter((p) => p.group === "soya");

/** A counter carton of all nine flavours, filled as it scrolls into view. */
export function StockUs() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-slot]", {
          yPercent: -190,
          rotation: (i) => (i % 2 ? 24 : -24),
          opacity: 0,
          duration: 0.8,
          ease: "bounce.out",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-carton]", start: "top 80%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="overflow-x-clip bg-mist">
      <div className="mx-auto grid max-w-[88rem] items-center gap-16 px-5 py-24 lg:grid-cols-[1fr_1.1fr] lg:px-10 lg:py-36">
        <div>
          <SplitHeading className="text-5xl lg:text-8xl">Stock our products</SplitHeading>
          <p className="mt-6 max-w-lg text-xl">
            We work with retail shops, supermarkets, grocery stores, wholesalers and distributors, and we
            are adding new products and new partners.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild><Link href="/contact">Send an enquiry</Link></Button>
            <Button asChild variant="outline">
              <a href={telUrl(company.phones[0])}><PhoneIcon /> {company.phones[0]}</a>
            </Button>
          </div>
        </div>
        <div data-carton className="relative mx-auto w-full max-w-2xl pt-6">
          <div className="absolute inset-x-[4%] top-[22%] bottom-0 rounded-t-xl bg-[#c98f00]" />
          <ul className="relative flex justify-center px-[6%]">
            {soya.map((p, i) => (
              <li key={p.id} data-slot className="-mx-[7%] w-[24%] shrink-0" style={{ zIndex: i }}>
                <Link
                  href={`/products#${p.id}`}
                  aria-label={`Lak Soya ${p.name}`}
                  className="block transition-transform duration-400 ease-out-soft hover:-translate-y-[22%] focus-visible:-translate-y-[22%]"
                >
                  <Pack product={p} className="w-full" />
                </Link>
              </li>
            ))}
          </ul>
          <div className={cn("relative z-10 -mt-[10%] grid h-32 place-items-center rounded-b-xl bg-turmeric shadow-[0_30px_40px_-24px_rgb(7_42_31/0.6)] sm:h-44")}>
            <span lang="si" className="font-display text-3xl font-extrabold sm:text-5xl">ලක් සෝයා</span>
          </div>
        </div>
      </div>
    </section>
  );
}
