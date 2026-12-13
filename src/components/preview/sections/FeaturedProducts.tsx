"use client";

import { useTheme } from "../../../hooks/useTheme";
import Image from "next/image";
import { products } from "../../../data/products";
import { useState } from "react";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { toast } from "sonner";
import { Product } from "../../../types/product";

interface FeaturedProductsProps {
  className?: string;
}

export const FeaturedProducts = ({ className = "" }: FeaturedProductsProps) => {
  const { theme } = useTheme();
  const { featuredProducts } = theme;

  if (!featuredProducts.enabled) return null;

  const selectedProducts = products.filter((p) =>
    featuredProducts.selectedProductIds.includes(p.id)
  );
  
  const displayCount = Math.min(featuredProducts.productsToDisplay, selectedProducts.length);
  const displayedList = selectedProducts.slice(0, displayCount);

  return (
    <section className={`py-20 px-6 max-w-7xl mx-auto ${className}`}>
      {featuredProducts.heading && (
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif tracking-tight text-forest">{featuredProducts.heading}</h2>
          <div className="w-16 h-px bg-gold mt-4 mx-auto" />
        </div>
      )}

      {displayedList.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {displayedList.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-stone-400 italic">No products selected</div>
      )}
    </section>
  );
};

const ProductCard = ({ product }: { product: Product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="group flex flex-col space-y-3">
      <div className="relative aspect-4/5 overflow-hidden rounded bg-stone-100">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/20 to-transparent">
          <div className="flex gap-2">
            <button 
              onClick={() => toast.info("Added to Cart")}
              className="flex-1 bg-white text-forest py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-colors rounded-sm shadow-sm flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3 h-3" /> Add
            </button>
            <button 
              onClick={() => toast.info("Quick View opened")}
              className="bg-white p-2 text-forest hover:bg-gold hover:text-white transition-colors rounded-sm shadow-sm"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Wishlist */}
        <button 
          onClick={() => { setIsWishlisted(!isWishlisted); toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist"); }}
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-stone-600 hover:text-red-500 transition-colors"
          aria-label="Wishlist toggle"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      </div>

      <div className="space-y-0.5">
        <p className="text-[10px] font-bold tracking-widest uppercase text-stone-400">{product.category}</p>
        <h3 className="text-sm text-forest font-medium">{product.name}</h3>
        <p className="text-xs text-stone-600 font-serif">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
};
