import type { Metadata } from "next";
import "@fontsource-variable/gemunu-libre";
import "@fontsource-variable/yaldevi";
import "./globals.css";
import { PackDefs } from "@/components/pack";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";

export const metadata: Metadata = {
  title: { default: "Lakshan Food Products, makers of Lak Soya", template: "%s | Lakshan Food Products" },
  description:
    "Lak Soya soya meat, noodles, spices, tea and everyday groceries from Lakshan Food Products (Pvt) Ltd, Sri Lanka. Established 1999.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PackDefs />
        <SmoothScroll />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}