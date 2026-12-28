import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Pack } from "@/components/pack";
import { SplitHeading } from "@/components/split-heading";
import { Sunburst } from "@/components/sunburst";
import { Button } from "@/components/ui/button";
import { byId, products } from "@/lib/products";
import { breadcrumbJsonLd, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Soya Meat in Sri Lanka: Lak Soya Flavours and Pack Sizes",
  description:
    "Lak Soya is soya meat made in Sri Lanka, in nine flavours from chicken and curry to polos. See every flavour and pack size, how to cook it, and how to stock it.",
  path: "/soya-meat",
});

const wrap = "mx-auto max-w-[88rem] px-5 lg:px-10";
const soya = products.filter((p) => p.group === "soya");
const front = ["prawn", "chicken", "polos"].map((id) => byId(id)!);

/** Plain English for the names that visitors from outside Sri Lanka may not know. */
const meaning: Record<string, string> = { polos: "young jackfruit flavour", dadamas: "game meat flavour", kalukum: "turkey flavour" };

const steps = [
  { title: "Soak", text: "Put the soya meat in a bowl, cover it with boiling water and leave it for about five minutes, until the pieces are soft." },
  { title: "Squeeze", text: "Drain it, let it cool, then squeeze the water out by hand. Dry pieces take in more of the gravy." },
  { title: "Fry the base", text: "Cook onion, garlic, green chilli and curry leaves in a little oil. Add tomato and your curry powder." },
  { title: "Simmer", text: "Add coconut milk and the soya meat. Cook on a low heat for 15 to 20 minutes, until the gravy is as thick as you like it." },
];

const questions = [
  { q: "What is soya meat?", a: "Soya meat is textured soya protein, usually made from defatted soya flour. It is sold dry, softens in hot water, and is cooked in curries, devilled dishes and fried rice much as you would cook meat. In Sinhala it is called සෝයා මීට්." },
  { q: "Which pack sizes does Lak Soya come in?", a: "Packs are 50 g, 70 g and 90 g. The sizes depend on the flavour, and each one is listed above." },
  { q: "Can I order Lak Soya for my shop?", a: "Yes. We supply retail shops, supermarkets, grocery stores, wholesalers and distributors. Add the packs you want to your list and send it to us by WhatsApp or email." },
  { q: "How much does it cost?", a: "We do not publish prices on this site. Send us your list and we will reply with prices and delivery details." },
];

export default function SoyaMeatPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Soya meat", "/soya-meat")} />

      <section className="relative overflow-clip bg-turmeric">
        <Sunburst className="absolute top-1/2 right-0 -mt-[45rem] -mr-[28rem] size-[90rem] animate-spin-slow text-[#ffc02a]" />
        <div className={`${wrap} relative grid gap-12 py-14 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-24`}>
          <div>
            <h1 className="text-6xl lg:text-8xl">Soya meat, made in Sri Lanka</h1>
            <p className="mt-6 max-w-xl text-xl">
              Lak Soya is our own soya meat. It comes in nine flavours, and we supply it to shops,
              supermarkets and distributors from Manikkawa, Babaragahaela.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild><Link href="/products#soya">Choose packs</Link></Button>
              <Button asChild variant="outline"><Link href="/contact">Ask for prices</Link></Button>
            </div>
          </div>
          <div aria-hidden className="flex justify-center">
            {front.map((p, i) => (
              <div key={p.id} className="-mx-3 w-1/3 max-w-52" style={{ transform: `rotate(${[-8, 0, 8][i]}deg)`, zIndex: i === 1 ? 1 : 0 }}>
                <Pack product={p} className="w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="crimp-top bg-white">
        <div className={`${wrap} py-20 lg:py-28`}>
          <SplitHeading className="text-5xl lg:text-7xl">Nine flavours of soya meat</SplitHeading>
          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {soya.map((p) => (
              <li key={p.id} className="border-t-2 border-leaf/20">
                <Link href={`/products#${p.id}`} className="group flex items-center gap-5 py-5">
                  <Pack product={p} className="w-14 shrink-0 transition-transform duration-500 ease-out-soft group-hover:-rotate-6" />
                  <span>
                    <span className="block font-display text-3xl leading-none font-extrabold">{p.name}</span>
                    <span className="mt-1.5 block text-base text-muted-foreground">
                      <span lang="si">{p.si}</span>{meaning[p.id] && `, ${meaning[p.id]}`}
                    </span>
                    <span className="block text-base">{p.sizes.join(" and ")}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="crimp-top bg-wall">
        <div className={`${wrap} py-20 lg:py-28`}>
          <SplitHeading className="text-5xl lg:text-7xl">How to cook soya meat curry</SplitHeading>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden className="font-display text-5xl leading-none font-extrabold text-chilli">{i + 1}</span>
                <h3 className="mt-3 text-3xl">{s.title}</h3>
                <p className="mt-2">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-2xl">
            This is a general home method. If the directions on your pack are different, follow the pack.
          </p>
        </div>
      </section>

      <section className="crimp-top bg-white">
        <div className={`${wrap} grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28`}>
          <SplitHeading className="text-5xl lg:text-7xl">Common questions</SplitHeading>
          <div>
            {questions.map(({ q, a }) => (
              <div key={q} className="border-t-2 border-leaf/20 py-6">
                <h3 className="text-3xl">{q}</h3>
                <p className="mt-3 max-w-2xl">{a}</p>
              </div>
            ))}
            <Button asChild className="mt-4"><Link href="/contact">Send an enquiry</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
