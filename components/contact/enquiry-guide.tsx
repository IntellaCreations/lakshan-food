"use client";

import { useRef, useState } from "react";
import { useEnquiry } from "@/lib/enquiry";
import { gsap, motionOk, useGSAP } from "@/lib/gsap";
import { buildMessage, mailUrl, whatsappUrl, type Details } from "@/lib/message";
import { groups, products } from "@/lib/products";
import { scrollToElement } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { ChatIcon, CheckIcon, MailIcon } from "../icons";
import { OrderRows } from "../products/order-rows";
import { Button } from "../ui/button";
import { TextAreaField, TextField } from "../ui/field";
import { MessagePreview } from "./message-preview";

const steps = ["About you", "Products", "Send"];
const blank: Details = { name: "", business: "", town: "", phone: "", message: "" };
type Errors = Partial<Record<keyof Details, string>>;

function check(d: Details): Errors {
  const e: Errors = {};
  if (!d.name.trim()) e.name = "Add your name so we know who to reply to.";
  if (!d.town.trim()) e.town = "Add your town so we can work out delivery.";
  if (d.phone.replace(/\D/g, "").length < 9) e.phone = "Add a full phone number, like 077 123 4567.";
  return e;
}

export function EnquiryGuide() {
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const moved = useRef(0);
  const { lines } = useEnquiry();
  const [step, setStep] = useState(0);
  const [group, setGroup] = useState<string>(groups[0].id);
  const [d, setD] = useState(blank);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);

  const text = buildMessage(d, lines);

  useGSAP(
    () => {
      if (!moved.current) return;
      panel.current?.querySelector<HTMLElement>("[data-title]")?.focus({ preventScroll: true });
      if (root.current!.getBoundingClientRect().top < 0) scrollToElement(root.current!, 90);
      if (motionOk())
        gsap.from("[data-row]", { x: 90 * moved.current, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.06, clearProps: "all" });
    },
    { dependencies: [step, sent], scope: panel }
  );

  const field = (k: keyof Details) => ({
    id: k,
    name: k,
    value: d[k],
    error: errors[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setD({ ...d, [k]: e.target.value });
      if (errors[k]) setErrors({ ...errors, [k]: undefined });
    },
  });

  function go(next: number) {
    if (next > 0) {
      const found = check(d);
      setErrors(found);
      const first = Object.keys(found)[0];
      if (first) {
        if (step !== 0) {
          moved.current = -1;
          setStep(0);
        } else {
          document.getElementById(first)?.focus();
          if (motionOk()) gsap.fromTo(panel.current, { x: -10 }, { x: 0, duration: 0.5, ease: "elastic.out(1.4,.25)", clearProps: "x" });
        }
        return;
      }
    }
    moved.current = next > step ? 1 : -1;
    setSent(null);
    setStep(next);
  }

  function send(via: "whatsapp" | "email") {
    if (via === "whatsapp") window.open(whatsappUrl(text), "_blank", "noopener");
    else window.location.href = mailUrl(d, text);
    moved.current = 1;
    setSent(via);
  }

  const title = "text-4xl outline-none lg:text-5xl";

  return (
    <div ref={root} className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_25rem] xl:grid-cols-[1fr_29rem] xl:gap-12">
      <div className="min-w-0 rounded-3xl bg-white p-5 shadow-[0_30px_60px_-40px_rgb(7_42_31/0.5)] sm:p-9 lg:p-11">
        <ol className="relative flex justify-between">
          <li aria-hidden className="absolute inset-x-6 top-[1.3rem] h-1 rounded-full bg-mist">
            <span className="block h-full origin-left rounded-full bg-leaf transition-transform duration-700 ease-out-soft" style={{ transform: `scaleX(${step / 2})` }} />
          </li>
          {steps.map((s, i) => (
            <li key={s} className={cn("relative flex", i === 1 && "justify-center")}>
              <button
                type="button"
                onClick={() => i !== step && go(i)}
                aria-current={i === step ? "step" : undefined}
                className="group flex flex-col items-center gap-1.5 text-base font-semibold"
              >
                <span
                  className={cn(
                    "grid size-12 place-items-center rounded-full border-4 border-white font-display text-xl font-extrabold transition-[background-color,color,scale] duration-500 ease-out-soft",
                    i < step ? "bg-leaf text-white" : i === step ? "scale-110 bg-turmeric" : "bg-mist group-hover:bg-wall"
                  )}
                >
                  {i < step ? <CheckIcon /> : i + 1}
                </span>
                {s}
              </button>
            </li>
          ))}
        </ol>

        <div ref={panel} className="mt-9">
          {step === 0 && (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                go(1);
              }}
            >
              <h2 data-row data-title tabIndex={-1} className={title}>Who should we reply to?</h2>
              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div data-row><TextField label="Your name" autoComplete="name" {...field("name")} /></div>
                <div data-row><TextField label="Shop or business" optional autoComplete="organization" {...field("business")} /></div>
                <div data-row><TextField label="Town" autoComplete="address-level2" {...field("town")} /></div>
                <div data-row><TextField label="Phone number" type="tel" autoComplete="tel" {...field("phone")} /></div>
              </div>
              <div data-row className="mt-9"><Button type="submit" className="max-sm:w-full">Next: products</Button></div>
            </form>
          )}

          {step === 1 && (
            <div>
              <h2 data-row data-title tabIndex={-1} className={title}>What would you like?</h2>
              <p data-row className="mt-3 max-w-lg">Set how many packs of each. Not sure yet? Skip this and just write to us.</p>
              <div data-row role="group" aria-label="Product groups" className="no-scrollbar -mx-1 mt-6 flex gap-2 overflow-x-auto p-1">
                {groups.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={group === g.id}
                    onClick={() => setGroup(g.id)}
                    className="h-11 shrink-0 rounded-full bg-mist px-5 text-base font-semibold transition-colors duration-300 hover:bg-wall aria-pressed:bg-leaf aria-pressed:text-white"
                  >
                    {g.title}
                  </button>
                ))}
              </div>
              <div data-row className="mt-3"><OrderRows products={products.filter((p) => p.group === group)} /></div>
              <div data-row className="mt-8 flex flex-wrap gap-3">
                <Button onClick={() => go(2)} className="max-sm:grow">{lines.length ? "Next: send" : "Skip products"}</Button>
                <Button variant="ghost" onClick={() => go(0)}>Back</Button>
              </div>
            </div>
          )}

          {step === 2 && !sent && (
            <div>
              <h2 data-row data-title tabIndex={-1} className={title}>Anything else to tell us?</h2>
              <div data-row className="mt-7"><TextAreaField label="Message" optional {...field("message")} /></div>
              <div data-row className="mt-8 flex flex-wrap gap-3">
                <Button onClick={() => send("whatsapp")} className="max-sm:w-full"><ChatIcon /> Send on WhatsApp</Button>
                <Button onClick={() => send("email")} variant="outline" className="max-sm:w-full"><MailIcon /> Send by email</Button>
                <Button variant="ghost" onClick={() => go(1)}>Back</Button>
              </div>
            </div>
          )}

          {step === 2 && sent && (
            <div role="status">
              <span data-row className="grid size-20 animate-pop place-items-center rounded-full bg-turmeric"><CheckIcon className="size-10" /></span>
              <h2 data-row data-title tabIndex={-1} className={cn(title, "mt-6")}>
                {sent === "whatsapp" ? "Now press send in WhatsApp" : "Now press send in your email"}
              </h2>
              <p data-row className="mt-4 max-w-lg text-xl">
                Your message is written and waiting there. If nothing opened, use the button below.
              </p>
              <div data-row className="mt-8 flex flex-wrap gap-3">
                <Button asChild>
                  {sent === "whatsapp" ? (
                    <a href={whatsappUrl(text)} target="_blank" rel="noopener">Open WhatsApp again</a>
                  ) : (
                    <a href={mailUrl(d, text)}>Open email again</a>
                  )}
                </Button>
                <Button variant="ghost" onClick={() => setSent(null)}>Change my message</Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <MessagePreview details={d} lines={lines} sent={!!sent} className={cn("lg:sticky lg:top-24", step < 2 && "max-lg:hidden")} />
    </div>
  );
}
