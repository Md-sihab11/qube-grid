import React from "react";

interface FormFieldProps {
  label: string;
  children: React.ReactNode;
  id?: string;
  description?: string;
}

export const FormField = ({ label, children, id, description }: FormFieldProps) => {
  return (
    <div className="flex flex-col gap-1.5 py-2">
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wider text-zinc-600"
      >
        {label}
      </label>
      {children}
      {description && (
        <p className="text-xs text-zinc-400">{description}</p>
      )}
    </div>
  );
};

export const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    {...props}
    className="flex h-10 w-full rounded border border-zinc-200 bg-white px-3 py-2 text-sm text-charcoal transition-all duration-200 placeholder:text-zinc-400 focus:border-charcoal focus:outline-none focus:ring-1 focus:ring-charcoal disabled:cursor-not-allowed disabled:opacity-50"
  />
);

export const Textarea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    {...props}
    className="flex min-h-[80px] w-full rounded border border-zinc-200 bg-white px-3 py-2 text-sm text-charcoal transition-all duration-200 placeholder:text-zinc-400 focus:border-charcoal focus:outline-none focus:ring-1 focus:ring-charcoal disabled:cursor-not-allowed disabled:opacity-50 resize-y"
  />
);

export const Select = ({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    {...props}
    className="flex h-10 w-full rounded border border-zinc-200 bg-white px-3 py-2 text-sm text-charcoal transition-all duration-200 focus:border-charcoal focus:outline-none focus:ring-1 focus:ring-charcoal disabled:cursor-not-allowed disabled:opacity-50"
  >
    {children}
  </select>
);
