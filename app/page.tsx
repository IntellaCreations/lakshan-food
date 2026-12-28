import { CurryPour } from "@/components/curry-pour";
import { FlavourWheel } from "@/components/home/flavour-wheel";
import { Hero } from "@/components/home/hero";
import { HillRoad } from "@/components/home/hill-road";
import { KadeShelf } from "@/components/home/kade-shelf";
import { StockUs } from "@/components/home/stock-us";
import { JsonLd } from "@/components/json-ld";
import { pageMeta, siteJsonLd } from "@/lib/site";

export const metadata = pageMeta({
  title: "Lak Soya Soya Meat, Noodles and Spices | Lakshan Food Products",
  description:
    "Sri Lankan maker of Lak Soya soya meat, noodles, spices and tea since 1999. We supply shops, supermarkets, wholesalers and distributors. Ask us for prices.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={siteJsonLd} />
      <Hero />
      <FlavourWheel />
      <CurryPour />
      <KadeShelf />
      <HillRoad />
      <StockUs />
    </>
  );
}
