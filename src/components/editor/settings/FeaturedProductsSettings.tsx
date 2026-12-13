"use client";

import { useTheme } from "../../../hooks/useTheme";
import Image from "next/image";
import { FormField, Input, Select } from "../../ui/FormField";
import { Toggle } from "../../ui/Toggle";
import { products } from "../../../data/products";
import { Trash2 } from "lucide-react";
import { FeaturedProductsSettings as FeaturedProductsSettingsType } from "../../../types/theme";

export const FeaturedProductsSettings = () => {
  const { theme, dispatch } = useTheme();
  const { featuredProducts } = theme;

  const updateFeatured = (payload: Partial<FeaturedProductsSettingsType>) => {
    dispatch({ type: "UPDATE_FEATURED_PRODUCTS", payload });
  };

  const handleAddProduct = (productId: string) => {
    if (!featuredProducts.selectedProductIds.includes(productId)) {
      updateFeatured({
        selectedProductIds: [...featuredProducts.selectedProductIds, productId],
      });
    }
  };

  const handleRemoveProduct = (productId: string) => {
    updateFeatured({
      selectedProductIds: featuredProducts.selectedProductIds.filter(
        (id) => id !== productId
      ),
    });
  };

  const unselectedProducts = products.filter(
    (p) => !featuredProducts.selectedProductIds.includes(p.id)
  );

  return (
    <div className="flex flex-col gap-6 p-4">
      <FormField label="Page Visibility">
        <Toggle
          label="Enable Featured Products Section"
          checked={featuredProducts.enabled}
          onChange={(checked) => updateFeatured({ enabled: checked })}
        />
      </FormField>

      {featuredProducts.enabled && (
        <>
          <FormField label="Section Heading">
            <Input
              value={featuredProducts.heading}
              onChange={(e) => updateFeatured({ heading: e.target.value })}
              placeholder="Trending Now"
            />
          </FormField>

          <FormField label="Products to Display">
            <Input
              type="number"
              min={1}
              max={featuredProducts.selectedProductIds.length || 1}
              value={featuredProducts.productsToDisplay}
              onChange={(e) =>
                updateFeatured({ productsToDisplay: parseInt(e.target.value) || 1 })
              }
              placeholder="Number of products"
            />
          </FormField>

          <FormField label="Product Selection">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-zinc-600">Selected Products</label>
              <Select
                onChange={(e) => {
                  if (e.target.value) {
                    handleAddProduct(e.target.value);
                    e.target.value = "";
                  }
                }}
                defaultValue=""
              >
                <option value="" disabled>
                  Select product to add...
                </option>
                {unselectedProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (${p.price})
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              {featuredProducts.selectedProductIds.length === 0 ? (
                <p className="text-sm text-zinc-400 italic text-center py-4 border border-dashed border-zinc-200 rounded-md">
                  No products selected yet
                </p>
              ) : (
                featuredProducts.selectedProductIds.map((id) => {
                  const product = products.find((p) => p.id === id);
                  if (!product) return null;

                  return (
                    <div
                      key={id}
                      className="flex items-center justify-between p-3 border border-zinc-200 rounded-md bg-zinc-50 hover:border-charcoal transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded overflow-hidden bg-white border border-zinc-200 flex-shrink-0">
                          <Image
                            src={product.imageUrl}
                            alt={product.name}
                            width={32}
                            height={32}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-zinc-900">
                            {product.name}
                          </span>
                          <span className="text-xs text-zinc-500">
                            {product.category} · ${product.price}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveProduct(id)}
                        className="p-2 text-zinc-400 hover:text-charcoal hover:bg-red-50 transition-all rounded-md"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </FormField>
        </>
      )}
    </div>
  );
};
