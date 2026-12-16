
"use client";



import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import type { StorefrontSection } from "../../types/theme";
import {
  GripVertical,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

const sectionLabels: Record<StorefrontSection, string> = {
  announcement: "Announcement Bar",
  header: "Store Header",
  hero: "Hero Section",
  featuredProducts: "Featured Products",
  footer: "Footer",
};

export const SectionOrderPanel = () => {
  const { theme, dispatch } = useTheme();
  const [dragged, setDragged] = useState<StorefrontSection | null>(null);

  const order = theme.sectionOrder;

  const moveSection = (from: number, to: number) => {
    if (to < 0 || to >= order.length) return;

    const updated = [...order];
    const [item] = updated.splice(from, 1);
    updated.splice(to, 0, item);

    dispatch({
      type: "UPDATE_SECTION_ORDER",
      payload: updated,
    });
  };

  const handleDrop = (target: StorefrontSection) => {
    if (!dragged || dragged === target) return;

    const updated = [...order];
    const from = updated.indexOf(dragged);
    const to = updated.indexOf(target);

    if (from === -1 || to === -1) return;

    updated.splice(from, 1);
    updated.splice(to, 0, dragged);

    dispatch({
      type: "UPDATE_SECTION_ORDER",
      payload: updated,
    });

    setDragged(null);
  };

  return (
    <section className="space-y-4 rounded-xl border border-border bg-white p-4">
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest">
          Storefront Layout
        </h3>
        <p className="mt-1 text-xs text-stone">
          Drag sections to change their display order.
        </p>
      </div>

      <div className="space-y-2">
        {order.map((section, index) => (
          <div
            key={section}
            draggable
            onDragStart={() => setDragged(section)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => handleDrop(section)}
            onDragEnd={() => setDragged(null)}
            className={`
              flex items-center gap-2 rounded-lg border p-3
              transition-colors
              ${
                dragged === section
                  ? "border-maroon bg-maroon/5 opacity-50"
                  : "border-border bg-white hover:bg-surface-secondary"
              }
            `}
          >
            <GripVertical
              size={16}
              className="shrink-0 cursor-grab text-stone"
            />

            <span className="min-w-0 flex-1 text-xs font-medium text-forest">
              {sectionLabels[section]}
            </span>

            <button
              type="button"
              onClick={() => moveSection(index, index - 1)}
              disabled={index === 0}
              aria-label={`Move ${sectionLabels[section]} up`}
              className="rounded p-1 text-stone hover:bg-maroon/5 hover:text-maroon disabled:opacity-30"
            >
              <ArrowUp size={15} />
            </button>

            <button
              type="button"
              onClick={() => moveSection(index, index + 1)}
              disabled={index === order.length - 1}
              aria-label={`Move ${sectionLabels[section]} down`}
              className="rounded p-1 text-stone hover:bg-maroon/5 hover:text-maroon disabled:opacity-30"
            >
              <ArrowDown size={15} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
