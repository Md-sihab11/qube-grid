"use client";

import { useTheme } from "../../../hooks/useTheme";
import Image from "next/image";
import { products } from "../../../data/products";

interface FeaturedProductsProps {
  className?: string;
}

export const FeaturedProducts = ({ className }: FeaturedProductsProps) => {
  const { theme } = useTheme();
  const { featuredProducts } = theme;

  if (!featuredProducts.enabled) {
    return null;
  }

  const selectedProducts = products.filter(
    (product) => featuredProducts.selectedProductIds.includes(product.id)
  );

  const displayCount = Math.min(
    featuredProducts.productsToDisplay,
    selectedProducts.length
  );

  return (
    <section
      className={`py-16 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-zinc-900 mb-6 text-center">
          {featuredProducts.heading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedProducts
            .slice(0, displayCount)
            .map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          }

          {selectedProducts.length === 0 && (
            <p className="col-span-full text-zinc-500 text-center py-8">
              No products selected
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

interface ProductCardProps {
  product: typeof products[number];
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div
      className={`border rounded-md bg-white p-4 hover:shadow-lg transition-shadow duration-200`}
    >
      <div className="h-48 rounded-md overflow-hidden mb-4">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={300}
          height={300}
          className="object-cover w-full h-full"
        />
      </div>

      <h3 className="text-xl font-medium text-zinc-900 mb-2 line-clamp-2">
        {product.name}
      </h3>

      <p className="text-zinc-500 text-sm mb-2">${product.price}</p>

      <button
        className={`w-full py-2 rounded-md font-medium text-zinc-600 hover:text-zinc-900 transition-colors`}
      >
        View Product
      </button>
    </div>
  );
};
