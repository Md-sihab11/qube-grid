"use client";

import { useTheme } from "../../../hooks/useTheme";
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
    <div className="flex flex-col gap-2 p-4">
      <Toggle
        label="Enable Featured Products"
        checked={featuredProducts.enabled}
        onChange={(checked) => updateFeatured({ enabled: checked })}
      />

      {featuredProducts.enabled && (
        <>
          <FormField label="Section Heading">
            <Input
              value={featuredProducts.heading}
              onChange={(e) => updateFeatured({ heading: e.target.value })}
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
            />
          </FormField>

          <div className="py-3 border-t border-zinc-100">
            <h3 className="text-sm font-semibold text-zinc-900 mb-2">Selected Products</h3>

            <div className="flex flex-col gap-2 mb-4">
              {featuredProducts.selectedProductIds.map((id) => {
                const product = products.find((p) => p.id === id);
                if (!product) return null;

                return (
                  <div
                    key={id}
                    className="flex items-center justify-between p-2 border border-zinc-200 rounded-md bg-zinc-50"
                  >
                    <span className="text-sm font-medium text-zinc-700">
                      {product.name}
                    </span>
                    <button
                      onClick={() => handleRemoveProduct(id)}
                      className="text-zinc-400 hover:text-red-500 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            {unselectedProducts.length > 0 && (
              <FormField label="Add Product">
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
                    Select a product to add...
                  </option>
                  {unselectedProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (${p.price})
                    </option>
                  ))}
                </Select>
              </FormField>
            )}
          </div>
        </>
      )}
    </div>
  );
};
