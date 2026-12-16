
"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, ShoppingBag, Eye, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

import { useTheme } from "../../../hooks/useTheme";
import { products } from "../../../data/products";
import type { Product } from "../../../types/product";

interface FeaturedProductsProps {
  className?: string;
}

export const FeaturedProducts = ({
  className = "",
}: FeaturedProductsProps) => {
  const { theme } = useTheme();
  const { featuredProducts } = theme;

  if (!featuredProducts.enabled) return null;

  const selectedProducts = products.filter((product) =>
    featuredProducts.selectedProductIds.includes(product.id)
  );

  const displayCount = Math.max(
    0,
    featuredProducts.productsToDisplay
  );

  const displayedList = selectedProducts.slice(0, displayCount);

  return (
    <section
      id="products"
      aria-labelledby="featured-products-heading"
      className={`
        mx-auto w-full max-w-7xl
        px-4 py-14
        sm:px-6 sm:py-20
        lg:px-8 lg:py-24
        ${className}
      `}
    >
      {/* Section heading */}
      <div className="mb-9 flex flex-col items-center text-center sm:mb-12">
        <span className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--theme-primary,#202820)] opacity-70">
          Curated for you
        </span>

        {featuredProducts.heading && (
          <h2
            id="featured-products-heading"
            className="max-w-2xl text-2xl font-medium tracking-tight text-forest sm:text-3xl lg:text-4xl"
          >
            {featuredProducts.heading}
          </h2>
        )}

        <div className="mt-5 h-px w-12 bg-gold" />
      </div>

      {/* Products */}
      {displayedList.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 @2xl:grid-cols-3 @4xl:grid-cols-4 @5xl:grid-cols-5 sm:gap-x-6 sm:gap-y-12">
            {displayedList.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() =>
                toast.info("Collection browsing is a storefront preview.")
              }
              className="group inline-flex items-center gap-2 border-b border-forest/30 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:border-maroon hover:text-maroon"
            >
              Explore collection
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        </>
      ) : (
        <div className="flex min-h-52 flex-col items-center justify-center border border-dashed border-border bg-surface-secondary/50 px-5 text-center">
          <ShoppingBag className="mb-3 h-6 w-6 text-sage" />

          <h3 className="text-sm font-semibold text-forest">
            No products selected
          </h3>

          <p className="mt-1 max-w-xs text-xs leading-relaxed text-stone">
            Choose products from your theme settings to display your collection here.
          </p>
        </div>
      )}
    </section>
  );
};

const ProductCard = ({ product }: { product: Product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const toggleWishlist = () => {
    setIsWishlisted((previous) => {
      const next = !previous;

      toast.success(
        next ? "Added to wishlist" : "Removed from wishlist"
      );

      return next;
    });
  };

  return (
    <article className="group flex min-w-0 flex-col">
      {/* Product image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F0EEE8]">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />

        {/* Subtle image overlay */}
        <div className="pointer-events-none absolute inset-0 bg-black/[0.02] transition-colors duration-300 group-hover:bg-black/[0.05]" />

        {/* Wishlist */}
        <button
          type="button"
          onClick={toggleWishlist}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-stone shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon sm:right-3 sm:top-3"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted
                ? "fill-maroon text-maroon"
                : ""
            }`}
          />
        </button>

        {/* Product actions */}
        <div className="absolute inset-x-0 bottom-0 translate-y-2 p-2 opacity-100 transition-all duration-300 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                toast.info("Cart functionality is not connected in this preview.")
              }
              className="flex min-h-9 flex-1 items-center justify-center gap-1.5 bg-white px-2 text-[9px] font-semibold uppercase tracking-wider text-forest shadow-sm transition-colors hover:bg-forest hover:text-white sm:text-[10px]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to bag
            </button>

            <button
              type="button"
              onClick={() =>
                toast.info("Quick view is not connected in this preview.")
              }
              aria-label={`Quick view ${product.name}`}
              className="flex h-9 w-9 shrink-0 items-center justify-center bg-white text-forest shadow-sm transition-colors hover:bg-maroon hover:text-white"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Product information */}
      <div className="mt-3 space-y-1">
        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-stone sm:text-[10px]">
          {product.category}
        </p>

        <h3 className="line-clamp-2 text-xs font-medium leading-relaxed text-forest transition-colors group-hover:text-maroon sm:text-sm">
          {product.name}
        </h3>

        <p className="pt-0.5 text-xs font-medium text-[var(--theme-primary,#202820)] sm:text-sm">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </article>
  );
};
