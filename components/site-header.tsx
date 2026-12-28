"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEnquiry } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { EnquiryLines } from "./enquiry-lines";
import { ChatIcon, HomeIcon, ListIcon, PackIcon } from "./icons";
import { Pack } from "./pack";
import { Button } from "./ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import { byId } from "@/lib/products";
import logo from "@/public/logo.png";

const nav = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/products", label: "Products", Icon: PackIcon },
  { href: "/contact", label: "Contact", Icon: ChatIcon },
];

function Count({ n }: { n: number }) {
  return (
    <span key={n} className="grid min-w-6 animate-pop place-items-center rounded-full bg-leaf px-1.5 text-sm leading-6 font-bold text-white tabular-nums">
      {n}
    </span>
  );
}

function ListSheet({ children }: { children: React.ReactNode }) {
  const { lines } = useEnquiry();
  return (
    <Sheet>
      {children}
      <SheetContent>
        <SheetTitle className="px-6 pt-7 pr-20">Your list</SheetTitle>
        {lines.length ? (
          <>
            <div className="mt-4 grow overflow-y-auto overscroll-contain px-6"><EnquiryLines /></div>
            <div className="border-t border-border p-6">
              <SheetClose asChild>
                <Button asChild className="w-full"><Link href="/contact">Send this list</Link></Button>
              </SheetClose>
            </div>
          </>
        ) : (
          <div className="flex grow flex-col items-start justify-end p-6">
            <div className="mb-8 flex grow items-center self-center">
              <Pack product={byId("curry")!} className="w-32 -rotate-12" />
              <Pack product={byId("chicken")!} className="-ml-12 w-36 rotate-6" />
            </div>
            <p className="text-xl">Your list is empty. Add the packs you want a price for, then send us the whole list in one message.</p>
            <SheetClose asChild>
              <Button asChild className="mt-6 w-full"><Link href="/products">Choose products</Link></Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function SiteHeader() {
  const path = usePathname();
  const { lines } = useEnquiry();
  const [hidden, setHidden] = useState(false);

  // Slides away while reading down the page, and returns on the first scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 200);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lets other sticky bars sit directly under the header, or at the top when it is away.
  useEffect(() => {
    document.documentElement.style.setProperty("--header", hidden ? "0px" : "4.5rem");
  }, [hidden]);

  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-60 -translate-y-24 rounded-full bg-turmeric px-5 py-2 font-semibold focus:translate-y-0">
        Skip to content
      </a>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={cn(
          "on-dark sticky top-0 z-40 bg-leaf text-white transition-transform duration-500 ease-out-soft focus-within:translate-y-0",
          hidden && "-translate-y-full"
        )}
      >
        <div className="mx-auto flex h-18 max-w-[88rem] items-center justify-between gap-6 px-5 lg:px-10">
          <Link href="/" className="shrink-0">
            <Image src={logo} alt="Lakshan Food Products" sizes="7.5rem" loading="eager" className="h-15 w-auto" />
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <nav aria-label="Main" className="flex gap-8">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={path === n.href ? "page" : undefined}
                  className="relative py-2 font-semibold after:absolute after:inset-x-0 after:bottom-1 after:h-1 after:origin-left after:scale-x-0 after:rounded-full after:bg-turmeric after:transition-transform after:duration-300 after:ease-out-soft hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <ListSheet>
              <SheetTrigger
                data-list-target
                aria-label={`Your list, ${lines.length} items`}
                className="flex h-11 items-center gap-2.5 rounded-full bg-turmeric pr-3 pl-5 font-semibold text-leaf transition-colors hover:bg-white"
              >
                Your list <Count n={lines.length} />
              </SheetTrigger>
            </ListSheet>
          </div>
        </div>
      </header>

      {/* On phones the same links sit within reach of a thumb. */}
      <nav
        aria-label="Main"
        style={{ viewTransitionName: "site-dock" }}
        className="on-dark fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex rounded-2xl bg-leaf-deep p-1.5 text-white shadow-[0_10px_30px_-8px_rgb(4_23_15/0.6)] md:hidden"
      >
        {nav.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            className="flex h-13 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-sm leading-none font-semibold transition-colors aria-[current=page]:bg-white/15 aria-[current=page]:text-turmeric"
          >
            <Icon />
            {label}
          </Link>
        ))}
        <ListSheet>
          <SheetTrigger
            data-list-target
            aria-label={`Your list, ${lines.length} items`}
            className="flex h-13 flex-1 items-center justify-center gap-2 rounded-xl bg-turmeric font-semibold text-leaf"
          >
            <ListIcon /> <Count n={lines.length} />
          </SheetTrigger>
        </ListSheet>
      </nav>
      <p aria-live="polite" className="sr-only">{lines.length ? `${lines.length} products on your list` : ""}</p>
    </>
  );
}
