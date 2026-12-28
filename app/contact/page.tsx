import { EnquiryGuide } from "@/components/contact/enquiry-guide";
import { MailIcon, PhoneIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { SplitHeading } from "@/components/split-heading";
import { Button } from "@/components/ui/button";
import { telUrl } from "@/lib/message";
import { company } from "@/lib/products";
import { breadcrumbJsonLd, pageMeta } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Contact and Wholesale Enquiries | Lakshan Food Products",
  description:
    "Order Lak Soya and other Lakshan products for your shop, supermarket or distribution business. Call, WhatsApp or email us in Manikkawa, Babaragahaela, Sri Lanka.",
  path: "/contact",
});

const wrap = "mx-auto max-w-[88rem] px-5 lg:px-10";
const row =
  "group relative isolate flex items-center justify-between gap-4 overflow-hidden border-b-2 border-leaf/20 py-5 font-display text-4xl font-extrabold transition-[padding] duration-500 ease-out-soft before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-turmeric before:transition-transform before:duration-400 before:ease-out-soft hover:px-5 hover:before:scale-y-100 focus-visible:px-5 focus-visible:before:scale-y-100 lg:text-6xl";

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Contact", "/contact")} />
      <section className="bg-wall pb-20 lg:pb-28">
        <div className={wrap}>
          <div className="pt-10 pb-8 lg:pt-12 lg:pb-10">
            <h1 className="overflow-hidden pb-1 text-[clamp(3.25rem,6.6vw,6.25rem)]">
              <span className="block animate-rise">Tell us what your shop needs</span>
            </h1>
            <p className="mt-4 max-w-md text-xl lg:mt-2 lg:max-w-none">
              Three short steps. Your message then opens in WhatsApp or email, ready to send.
            </p>
          </div>
          <EnquiryGuide />
        </div>
      </section>

      <section className="crimp-top bg-white">
        <div className={`${wrap} grid gap-14 py-20 lg:grid-cols-2 lg:gap-20 lg:py-32`}>
          <div>
            <SplitHeading className="text-5xl lg:text-7xl">Or just call us</SplitHeading>
            <ul className="mt-8 border-t-2 border-leaf/20">
              {company.phones.map((p) => (
                <li key={p}>
                  <a className={row} href={telUrl(p)}>{p} <PhoneIcon className="size-8 transition-transform duration-500 ease-out-soft group-hover:-rotate-12" /></a>
                </li>
              ))}
              <li>
                <a className={cn(row, "text-2xl sm:text-4xl lg:text-3xl xl:text-4xl")} href={`mailto:${company.email}`}>
                  <span className="min-w-0">{company.email.split("@")[0]}<wbr />@{company.email.split("@")[1]}</span> <MailIcon className="size-8 shrink-0" />
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col">
            <div className="relative min-h-96 grow overflow-hidden rounded-3xl bg-mist">
              <iframe
                title="Map showing Manikkawa, Babaragahaela"
                src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=13&output=embed`}
                loading="lazy"
                className="absolute inset-0 size-full border-0"
              />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <address className="text-xl not-italic">{company.address}</address>
              <Button asChild size="sm" variant="outline">
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.mapQuery)}`} target="_blank" rel="noopener">Get directions</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
