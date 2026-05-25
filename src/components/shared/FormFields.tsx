"use client";

import { forwardRef, InputHTMLAttributes } from "react";

// ─── Base styles ──────────────────────────────────────────────────────────────

const fieldBase =
  "w-full rounded-lg border bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 " +
  "outline-none ring-offset-zinc-950 transition-colors " +
  "border-zinc-800 hover:border-zinc-700 " +
  "focus:border-primary focus:ring-2 focus:ring-primary/20 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const errorBorder = "border-red-500/70 focus:border-red-500 focus:ring-red-500/20";

// ─── Label ────────────────────────────────────────────────────────────────────

interface LabelProps {
  htmlFor: string;
  children: React.ReactNode;
}

export function Label({ htmlFor, children }: LabelProps) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-400">
      {children}
    </label>
  );
}

// ─── FieldWrapper ─────────────────────────────────────────────────────────────

interface FieldWrapperProps {
  children: React.ReactNode;
  error?: string;
  hint?: string;
}

export function FieldWrapper({ children, error, hint }: FieldWrapperProps) {
  return (
    <div className="flex flex-col">
      {children}
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
      {!error && hint && <p className="mt-1.5 text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  error?: string;
  hint?: string;
}

export const Field = forwardRef<HTMLInputElement, FieldProps>(
  ({ label, name, error, hint, required, className = "", ...props }, ref) => (
    <FieldWrapper error={error} hint={hint}>
      <Label htmlFor={name}>
        {label}
      </Label>
      <input
        ref={ref}
        id={name}
        name={name}
        required={required}
        className={`${fieldBase} ${error ? errorBorder : ""} ${className}`}
        {...props}
      />
    </FieldWrapper>
  )
);
Field.displayName = "Field";

