"use client";

import { useTheme } from "../../../hooks/useTheme";
import Image from "next/image";
import { products } from "../../../data/products";

interface FeaturedProductsProps {
  className?: string;
}

export const FeaturedProducts = ({ className = "" }: FeaturedProductsProps) => {
  const { theme } = useTheme();
  const { featuredProducts } = theme;

  if (!featuredProducts.enabled) {
    return null;
  }

  const selectedProducts = products.filter((product) =>
    featuredProducts.selectedProductIds.includes(product.id)
  );

  const displayCount = Math.min(
    featuredProducts.productsToDisplay || 4,
    selectedProducts.length
  );

  const displayedList = selectedProducts.slice(0, displayCount);

  return (
    <section className={`py-20 px-6 max-w-7xl mx-auto ${className}`}>
      {/* Heading */}
      {featuredProducts.heading && (
        <div className="text-center mb-16 space-y-2">
          <h2
            className="text-2xl md:text-3xl font-serif tracking-tight"
            style={{ color: "var(--theme-primary, #000000)" }}
          >
            {featuredProducts.heading}
          </h2>
          <div className="w-12 h-0.5 bg-black/20 mx-auto" />
        </div>
      )}

      {/* Grid */}
      {displayedList.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedList.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col items-start cursor-pointer"
            >
              <div className="relative w-full aspect-4/5 overflow-hidden bg-zinc-100 mb-4 rounded-xs">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              <div className="w-full space-y-1">
                <span className="text-[10px] font-semibold tracking-widest uppercase text-zinc-400">
                  {product.category}
                </span>
                <h3 className="text-sm font-medium text-zinc-900 group-hover:underline line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-sm font-serif text-zinc-600">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-zinc-50 border border-dashed border-zinc-200 rounded-md">
          <p className="text-sm text-zinc-500 font-medium">No products selected to display</p>
          <p className="text-xs text-zinc-400 mt-1">Select items in the Featured Products tab</p>
        </div>
      )}
    </section>
  );
};
