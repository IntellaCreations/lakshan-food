import * as React from "react";
import { cn } from "@/lib/utils";

const box =
  "peer w-full rounded-xl border-2 border-input bg-white px-4 text-lg text-leaf transition-[border-color,box-shadow] duration-200 hover:border-leaf focus:border-leaf focus:shadow-[0_0_0_4px_var(--turmeric)] focus:outline-none aria-invalid:border-chilli";

type FieldProps = { label: string; optional?: boolean; error?: string };

function Wrap({ id, label, optional, error, children }: FieldProps & { id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 font-semibold">
        {label}
        {optional && <span className="text-base font-medium text-muted-foreground">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 animate-pop text-base font-semibold text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({ label, optional, error, className, ...props }: FieldProps & React.ComponentProps<"input"> & { id: string }) {
  return (
    <Wrap id={props.id} label={label} optional={optional} error={error}>
      <input
        aria-invalid={!!error}
        aria-describedby={error ? `${props.id}-error` : undefined}
        className={cn(box, "h-14", className)}
        {...props}
      />
    </Wrap>
  );
}

export function TextAreaField({ label, optional, error, className, ...props }: FieldProps & React.ComponentProps<"textarea"> & { id: string }) {
  return (
    <Wrap id={props.id} label={label} optional={optional} error={error}>
      <textarea className={cn(box, "min-h-40 py-3", className)} {...props} />
    </Wrap>
  );
}
