import { company } from "./products";

export type Details = { name: string; business: string; town: string; phone: string; message: string };
export type Line = { label: string; qty: number };

/** The exact text that is sent. The contact page preview shows the same string. */
export function buildMessage(d: Details, lines: Line[]) {
  const t = (s: string) => s.trim();
  return [
    "Enquiry from the Lakshan website\n",
    `Name: ${t(d.name)}`,
    t(d.business) && `Business: ${t(d.business)}`,
    `Town: ${t(d.town)}`,
    `Phone: ${t(d.phone)}`,
    lines.length && `\nProducts:\n${lines.map((l) => `${l.label}, ${l.qty} ${l.qty === 1 ? "pack" : "packs"}`).join("\n")}`,
    t(d.message) && `\n${t(d.message)}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export const whatsappUrl = (text: string) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailUrl = (d: Details, text: string) =>
  `mailto:${company.email}?subject=${encodeURIComponent(`Enquiry from ${d.business.trim() || d.name.trim()}`)}&body=${encodeURIComponent(text)}`;

export const telUrl = (phone: string) => `tel:+94${phone.replace(/\s/g, "").slice(1)}`;
