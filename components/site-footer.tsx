import Image from "next/image";
import Link from "next/link";
import { telUrl } from "@/lib/message";
import { company } from "@/lib/products";
import logo from "@/public/logo.png";
import { FooterSlogan } from "./footer-slogan";

const link = "underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-turmeric";

export function SiteFooter() {
  return (
    <footer className="crimp-top on-dark bg-leaf pb-24 text-white md:pb-0">
      <div className="mx-auto max-w-[88rem] px-5 pt-16 lg:px-10 lg:pt-24">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <address className="not-italic">
            <Image src={logo} alt="" sizes="12rem" className="mb-5 h-auto w-48" />
            <span className="mb-2 block font-display text-2xl font-extrabold">{company.name}</span>
            {company.address}
          </address>
          <ul className="space-y-1">
            <li><Link className={link} href="/products">Products</Link></li>
            <li><Link className={link} href="/soya-meat">About our soya meat</Link></li>
            <li><Link className={link} href="/contact">Contact</Link></li>
          </ul>
          <ul className="space-y-1">
            {company.phones.map((p) => (
              <li key={p}><a className={link} href={telUrl(p)}>{p}</a></li>
            ))}
            <li><a className={`${link} break-all`} href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
        </div>
        <FooterSlogan text={company.slogan} />
      </div>
    </footer>
  );
}
