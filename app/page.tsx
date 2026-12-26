import { CurryPour } from "@/components/curry-pour";
import { FlavourWheel } from "@/components/home/flavour-wheel";
import { Hero } from "@/components/home/hero";
import { HillRoad } from "@/components/home/hill-road";
import { KadeShelf } from "@/components/home/kade-shelf";
import { StockUs } from "@/components/home/stock-us";

export default function Home() {
  return (
    <>
      <Hero />
      <FlavourWheel />
      <CurryPour />
      <KadeShelf />
      <HillRoad />
      <StockUs />
    </>
  );
}
