import type { Metadata } from "next";
import { company } from "./products";

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** The public address of the site. Set NEXT_PUBLIC_SITE_URL to the real domain before going live. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")
).replace(/\/+$/, "");

export const SITE_NAME = "Lakshan Food Products";
export const abs = (path: string) => (path === "/" ? `${SITE_URL}/` : SITE_URL + path);

/** Everything a page needs for search results and shared links. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const image = { url: "/og.png", width: 1200, height: 630, alt: "Lak Soya packs beside the Lak lion logo" };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_LK", siteName: SITE_NAME, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const orgId = abs("/#organization");

/** The company and the site, for the home page. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: SITE_NAME,
      legalName: company.name,
      alternateName: ["Lak Soya", "ලක් සෝයා"],
      url: abs("/"),
      logo: abs("/logo.png"),
      image: abs("/og.png"),
      foundingDate: "1999",
      email: company.email,
      telephone: `+${company.whatsapp}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "104E, Manikkawa",
        addressLocality: "Babaragahaela",
        addressCountry: "LK",
      },
      contactPoint: company.phones.map((p) => ({
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: `+94${p.replace(/\s/g, "").slice(1)}`,
      })),
      brand: { "@type": "Brand", name: "Lak Soya" },
    },
    { "@type": "WebSite", "@id": abs("/#website"), name: SITE_NAME, url: abs("/"), publisher: { "@id": orgId } },
  ],
};

export const breadcrumbJsonLd = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
    { "@type": "ListItem", position: 2, name, item: abs(path) },
  ],
});
