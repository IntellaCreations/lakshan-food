"use client";

import { setQty, useEnquiry } from "@/lib/enquiry";
import { CloseIcon } from "./icons";
import { Pack } from "./pack";
import { Stepper } from "./quantity";

export function EnquiryLines() {
  const { lines } = useEnquiry();
  if (!lines.length) return null;
  return (
    <ul className="divide-y divide-border">
      {lines.map(({ key, qty, label, product }) => (
        <li key={key} className="flex animate-pop items-center gap-2 py-3 sm:gap-4">
          <span className="flex h-14 w-10 shrink-0 items-center justify-center">
            <Pack product={product} size={key.split("|")[1] || undefined} className="max-h-full w-full" />
          </span>
          <span className="grow leading-snug text-balance font-semibold">{label}</span>
          <Stepper id={key} qty={qty} label={label} className="w-32" />
          <button
            type="button"
            onClick={() => setQty(key, 0)}
            aria-label={`Remove ${label}`}
            className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-chilli hover:text-white"
          >
            <CloseIcon className="size-4" />
          </button>
        </li>
      ))}
    </ul>
  );
}
