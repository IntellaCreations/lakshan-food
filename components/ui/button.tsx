import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

// The hover colour rises from the bottom edge, like a pack being filled.
const fill =
  "relative isolate overflow-hidden before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-400 before:ease-out-soft hover:before:scale-y-100 focus-visible:before:scale-y-100";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-[color,scale] duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: cn(fill, "bg-leaf text-white before:bg-enamel"),
        outline: cn(fill, "border-2 border-current bg-transparent before:bg-leaf hover:text-white focus-visible:text-white"),
        light: cn(fill, "bg-white text-leaf before:bg-turmeric"),
        sun: cn(fill, "bg-turmeric text-leaf before:bg-white"),
        ghost: "hover:bg-leaf/8",
      },
      size: {
        default: "h-14 px-8 text-lg",
        sm: "h-11 px-5 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
