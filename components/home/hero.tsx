import Link from "next/link";
import { company } from "@/lib/products";
import { HangingPacks } from "../hanging-packs";
import { Sunburst } from "../sunburst";
import { Button } from "../ui/button";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4.5rem)] flex-col overflow-clip bg-turmeric pb-28 md:pb-14">
      <Sunburst className="absolute top-1/2 left-1/2 -mt-[52vmax] -ml-[50vmax] size-[100vmax] max-w-none animate-spin-slow text-[#ffc02a]" />
      <HangingPacks />
      <div className="relative mx-auto mt-auto w-full max-w-[88rem] px-5 pt-8 lg:px-10">
        <h1 lang="si" className="flex flex-wrap gap-x-[0.2em] text-[clamp(3.4rem,10.7vw,9.8rem)] md:flex-nowrap leading-[1.02]">
          {company.slogan.split(" ").map((w, i) => (
            <span key={i} className="overflow-hidden pt-[0.05em] pb-[0.08em]">
              <span className="block animate-rise" style={{ animationDelay: `${350 + i * 90}ms` }}>{w}</span>
            </span>
          ))}
        </h1>
        <div className="mt-4 flex flex-col lg:mt-6 items-start justify-between gap-5 lg:flex-row lg:items-end">
          <p className="max-w-xl sm:text-xl">
            We make Lak Soya soya meat, noodles, spices and tea in Manikkawa, and supply them to shops,
            supermarkets and distributors.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="max-sm:h-12 max-sm:px-5 max-sm:text-base"><Link href="/products">See all products</Link></Button>
            <Button asChild variant="outline" className="max-sm:h-12 max-sm:px-5 max-sm:text-base"><Link href="/contact">Contact us</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
