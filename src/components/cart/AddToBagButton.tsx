import { useState } from "react";
import { useCart } from "@/context/cart-context";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";

type AddToBagButtonProps = {
  product: Product;
  className?: string;
};

export function AddToBagButton({ product, className }: AddToBagButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const outOfStock = product.stockQuantity <= 0;

  const handleClick = () => {
    if (outOfStock) return;
    addItem(product, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={outOfStock}
      className={cn(
        "btn-luxury transition-all",
        added && "bg-clay hover:bg-clay",
        outOfStock && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      {outOfStock ? "Out of stock" : added ? "Added to bag ✓" : "Add to bag"}
      {!outOfStock && !added && <span aria-hidden>→</span>}
    </button>
  );
}
