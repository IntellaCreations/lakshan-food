"use client";

import { useSyncExternalStore } from "react";
import { byId } from "./products";

/** The enquiry list: { "chicken|50 g": 12 }. Saved in the visitor's browser. */
type List = Record<string, number>;
const KEY = "lakshan-enquiry";
const EMPTY: List = {};
let list: List | null = null;
const listeners = new Set<() => void>();

function read(): List {
  if (list) return list;
  try {
    list = JSON.parse(localStorage.getItem(KEY) ?? "{}") as List;
  } catch {
    list = {};
  }
  return list;
}

function write(next: List) {
  list = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

export const keyOf = (id: string, size = "") => `${id}|${size}`;

export function setQty(key: string, qty: number) {
  const next = { ...read() };
  if (qty > 0) next[key] = Math.min(Math.floor(qty), 9999);
  else delete next[key];
  write(next);
}

export function useEnquiry() {
  const items = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => EMPTY
  );
  const lines = Object.entries(items).flatMap(([key, qty]) => {
    const [id, size] = key.split("|");
    const product = byId(id);
    if (!product) return [];
    const brand = product.group === "soya" ? "Lak Soya " : "";
    return [{ key, qty, product, label: `${brand}${product.name}${size ? ` ${size}` : ""}` }];
  });
  return { items, lines };
}