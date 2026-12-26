"use client";

import { useState } from "react";
import { setQty, useEnquiry } from "@/lib/enquiry";
import { flyToList } from "@/lib/fly-to-list";
import { cn } from "@/lib/utils";
import { MinusIcon, PlusIcon } from "./icons";

/** Minus, a typed number for big orders, and plus. */
export function Stepper({ id, qty, label, className }: { id: string; qty: number; label: string; className?: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  const side = "grid h-full w-11 shrink-0 place-items-center transition-colors hover:bg-white/20";
  return (
    <div className={cn("on-dark flex h-11 w-34 shrink-0 items-center overflow-hidden rounded-full bg-leaf text-white", className)}>
      <button type="button" aria-label={qty > 1 ? `One less ${label}` : `Remove ${label}`} onClick={() => setQty(id, qty - 1)} className={side}>
        <MinusIcon className="size-4" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={9999}
        value={draft ?? qty}
        onFocus={(e) => e.target.select()}
        onChange={(e) => {
          setDraft(e.target.value);
          if (Number(e.target.value) >= 1) setQty(id, Number(e.target.value));
        }}
        onBlur={() => setDraft(null)}
        aria-label={`Number of packs, ${label}`}
        className="h-full w-full min-w-0 [appearance:textfield] bg-transparent text-center text-base font-semibold tabular-nums [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" aria-label={`One more ${label}`} onClick={() => setQty(id, qty + 1)} className={side}>
        <PlusIcon className="size-4" />
      </button>
    </div>
  );
}

/** An Add button that becomes a stepper once the pack is on the list. */
export function AddToList({ id, size, label, className }: { id: string; size: string; label: string; className?: string }) {
  const { items } = useEnquiry();
  const qty = items[id];
  if (qty) return <Stepper id={id} qty={qty} label={label} className={cn("animate-pop", className)} />;
  return (
    <button
      type="button"
      aria-label={`Add ${label}`}
      onClick={(e) => {
        flyToList(e.currentTarget);
        setQty(id, 1);
      }}
      className={cn(
        "inline-flex h-11 w-34 items-center justify-center gap-2 rounded-full border-2 border-leaf bg-white text-base font-semibold text-leaf transition-colors duration-200 hover:bg-turmeric active:scale-95",
        className
      )}
    >
      <PlusIcon className="size-4" />
      {size ? `Add ${size}` : "Add"}
    </button>
  );
}
