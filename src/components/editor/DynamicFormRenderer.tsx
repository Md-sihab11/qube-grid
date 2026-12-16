
"use client";

export type DynamicFieldOption = {
  label: string;
  value: string;
};

export type DynamicFieldConfig = {
  name: string;
  label: string;
  type: "text" | "url" | "color" | "textarea" | "select" | "toggle";
  placeholder?: string;
  options?: DynamicFieldOption[];
  description?: string;
};

interface DynamicFormRendererProps {
  fields: DynamicFieldConfig[];
  values: Record<string, string | boolean>;
  onChange: (name: string, value: string | boolean) => void;
}

export const DynamicFormRenderer = ({
  fields,
  values,
  onChange,
}: DynamicFormRendererProps) => {
  return (
    <div className="space-y-4">
      {fields.map((field) => {
        const value = values[field.name];

        return (
          <div key={field.name} className="space-y-1.5">
            {field.type === "toggle" ? (
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="text-xs font-medium text-forest">
                  {field.label}
                </span>

                <input
                  type="checkbox"
                  checked={Boolean(value)}
                  onChange={(event) =>
                    onChange(field.name, event.target.checked)
                  }
                  className="h-4 w-4 accent-[#5B0E2D]"
                />
              </label>
            ) : (
              <>
                <label
                  htmlFor={field.name}
                  className="block text-xs font-medium text-forest"
                >
                  {field.label}
                </label>

                {field.type === "textarea" ? (
                  <textarea
                    id={field.name}
                    value={String(value ?? "")}
                    placeholder={field.placeholder}
                    onChange={(event) =>
                      onChange(field.name, event.target.value)
                    }
                    rows={3}
                    className="w-full rounded-lg border border-border bg-white px-3 py-2 text-xs text-forest outline-none transition focus:border-maroon focus:ring-2 focus:ring-maroon/10"
                  />
                ) : field.type === "select" ? (
                  <select
                    id={field.name}
                    value={String(value ?? "")}
                    onChange={(event) =>
                      onChange(field.name, event.target.value)
                    }
                    className="h-10 w-full rounded-lg border border-border bg-white px-3 text-xs text-forest outline-none focus:border-maroon"
                  >
                    {field.options?.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : field.type === "color" ? (
                  <div className="flex h-10 items-center gap-3 rounded-lg border border-border px-3">
                    <input
                      id={field.name}
                      type="color"
                      value={String(value || "#202820")}
                      onChange={(event) =>
                        onChange(field.name, event.target.value)
                      }
                      className="h-7 w-9 cursor-pointer border-0 bg-transparent"
                    />
                    <span className="text-xs text-stone">
                      {String(value ?? "")}
                    </span>
                  </div>
                ) : (
                  <input
                    id={field.name}
                    type={field.type}
                    value={String(value ?? "")}
                    placeholder={field.placeholder}
                    onChange={(event) =>
                      onChange(field.name, event.target.value)
                    }
                    className="h-10 w-full rounded-lg border border-border bg-white px-3 text-xs text-forest outline-none transition placeholder:text-stone/60 focus:border-maroon focus:ring-2 focus:ring-maroon/10"
                  />
                )}
              </>
            )}

            {field.description && (
              <p className="text-[11px] text-stone">
                {field.description}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};
