"use client";

import { useTheme } from "../../../hooks/useTheme";
import Image from "next/image";
import { FormField, Input, Select } from "../../ui/FormField";
import { Toggle } from "../../ui/Toggle";
import { Button } from "../../ui/Button";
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
    <div className="flex flex-col gap-6">
      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Visibility</h3>
        <Toggle
          label="Enable Section"
          checked={featuredProducts.enabled}
          onChange={(checked) => updateFeatured({ enabled: checked })}
        />
      </div>

      {featuredProducts.enabled && (
        <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Configuration</h3>
          <FormField label="Heading">
            <Input
              value={featuredProducts.heading}
              onChange={(e) => updateFeatured({ heading: e.target.value })}
              placeholder="Featured Items"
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

          <FormField label="Selected Products">
            <div className="flex flex-col gap-3">
              {featuredProducts.selectedProductIds.length === 0 ? (
                <p className="text-xs text-stone-400 italic text-center py-4 border border-dashed border-stone-200 rounded">
                  No products selected
                </p>
              ) : (
                featuredProducts.selectedProductIds.map((id) => {
                  const product = products.find((p) => p.id === id);
                  if (!product) return null;
                  return (
                    <div key={id} className="flex items-center gap-3 p-2 border border-stone-100 rounded-sm bg-stone-50">
                      <Image src={product.imageUrl} alt={product.name} width={40} height={40} className="w-10 h-10 shrink-0 object-cover rounded-xs" />
                      <div className="min-w-0 flex-1 text-xs">
                        <p className="font-bold text-forest">{product.name}</p>
                        <p className="text-stone-500">${product.price}</p>
                      </div>
                      <Button
                        variant="icon"
                        onClick={() => handleRemoveProduct(id)}
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  );
                })
              )}
            </div>
            
            {unselectedProducts.length > 0 && (
              <div className="mt-3">
                <Select
                  onChange={(e) => e.target.value && handleAddProduct(e.target.value)}
                  defaultValue=""
                >
                  <option value="" disabled>Add a product to showcase...</option>
                  {unselectedProducts.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </Select>
              </div>
            )}
          </FormField>
        </div>
      )}
    </div>
  );
};
