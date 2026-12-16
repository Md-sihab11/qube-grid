import React from "react";

interface FormFieldProps {
  label: string;
  children: React.ReactNode;
  id?: string;
  description?: string;
}

export const FormField = ({ label, children, id, description }: FormFieldProps) => {
  return (
    <div className="flex flex-col gap-2 py-3">
      <label
        htmlFor={id}
        className="text-[11px] font-bold uppercase tracking-widest text-stone"
      >
        {label}
      </label>
      {children}
      {description && (
        <p className="text-xs text-stone-400">{description}</p>
      )}
    </div>
  );
};

export const Input = ({ className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    {...props}
    className={`flex h-10 min-w-0 w-full rounded border border-stone-200 bg-white px-3 py-2 text-sm text-forest transition-all placeholder:text-stone-300 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold disabled:opacity-50 ${className}`}
  />
);

export const Textarea = ({ className = "", ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    {...props}
    className={`flex min-h-[80px] min-w-0 w-full rounded border border-stone-200 bg-white px-3 py-2 text-sm text-forest transition-all placeholder:text-stone-300 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold disabled:opacity-50 resize-y ${className}`}
  />
);

export const Select = ({ children, className = "", ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    {...props}
    className={`flex h-10 min-w-0 w-full rounded border border-stone-200 bg-white px-3 py-2 text-sm text-forest transition-all focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold disabled:opacity-50 ${className}`}
  >
    {children}
  </select>
);
