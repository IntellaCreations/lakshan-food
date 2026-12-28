import { JsonLd } from "@/components/json-ld";
import { Pack } from "@/components/pack";
import { ProductBrowser } from "@/components/products/product-browser";
import { Sunburst } from "@/components/sunburst";
import { products } from "@/lib/products";
import { breadcrumbJsonLd, pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Soya Meat, Noodles, Spices and Tea | Lakshan Food Products",
  description:
    "See the full range: Lak Soya soya meat in nine flavours, 500 g noodles, curry powders, spiced teas, string hopper flour and more. Build a list and ask for prices.",
  path: "/products",
});

const parade = ["noodles", "chicken", "ginger", "meatcurry", "prawn", "stringhopper"].map((id) => products.find((p) => p.id === id)!);

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Products", "/products")} />
      <section className="relative overflow-clip bg-turmeric">
        <Sunburst className="absolute top-1/2 right-0 -mt-[45rem] -mr-[28rem] size-[90rem] animate-spin-slow text-[#ffc02a]" />
        <div className="relative mx-auto grid grid-cols-1 max-w-[88rem] gap-10 px-5 pt-14 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:px-10 lg:pt-20">
          <div className="lg:pb-20">
            <h1 className="overflow-hidden pb-1 text-7xl lg:text-9xl"><span className="block animate-rise">Products</span></h1>
            <p className="mt-5 max-w-md text-xl">
              Soya meat, noodles, spices, tea and everyday groceries. Add what you need to your list. We will reply with prices and delivery details.
            </p>
          </div>
          <div aria-hidden className="-mb-10 flex h-36 items-end justify-center overflow-visible sm:h-64 lg:-mb-12 lg:h-[min(20vw,18rem)]">
            {parade.map((p, i) => (
              <div key={p.id} className="-mx-3 h-full animate-rise sm:-mx-2" style={{ animationDelay: `${120 + i * 80}ms` }}>
                <div className="flex h-full items-end" style={{ transform: `rotate(${[-7, 4, -3, 6, -5, 8][i]}deg)` }}>
                  <Pack product={p} className={`w-auto ${p.form === "box" ? "h-[62%]" : p.form === "bag" ? "h-full" : "h-[84%]"}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProductBrowser />
    </>
  );
}
