import { keyOf } from "@/lib/enquiry";
import type { Product } from "@/lib/products";
import { Pack } from "../pack";
import { labelOf } from "../product-item";
import { AddToList } from "../quantity";

/** The fast way to order: one line per product, one control per size. */
export function OrderRows({ products, anchors }: { products: Product[]; anchors?: boolean }) {
  return (
    <ul className="divide-y divide-border">
      {products.map((p) => (
        <li key={p.id} id={anchors ? p.id : undefined} data-fly-root data-card className="flex scroll-mt-36 flex-wrap items-center gap-x-4 gap-y-3 py-3.5">
          <span data-fly className="flex h-14 w-10 shrink-0 items-center"><Pack product={p} className="max-h-full w-full" /></span>
          <span className="min-w-36 grow leading-tight">
            <span className="block font-display text-2xl font-extrabold">{p.name}</span>
            <span lang="si" className="text-base text-muted-foreground">{p.si}</span>
          </span>
          <span className="flex flex-wrap gap-2 max-sm:w-full max-sm:pl-14">
            {(p.sizes.length ? p.sizes : [""]).map((s) => (
              <AddToList key={s} id={keyOf(p.id, s)} size={s} label={labelOf(p, s)} className="w-30" />
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}
