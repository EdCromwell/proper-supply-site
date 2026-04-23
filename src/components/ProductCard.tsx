/*
 * ProductCard — Proper Supply
 * Dark card, image zoom on hover, amber badge, price reveal
 */
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const badgeColors: Record<string, string> = {
  New: "bg-[#6B7C5E] text-white",
  Bestseller: "bg-[#D4A853] text-[#111111]",
  Trending: "bg-[#4A6B7A] text-white",
  Sale: "bg-red-700 text-white",
};

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: product.sizes[0],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/products/${product.slug}`} className="group block">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-[#1a1a1a] aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />

          {/* Badge */}
          {product.badge && (
            <span
              className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 tracking-widest uppercase ${badgeColors[product.badge] || "bg-white text-black"}`}
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              {product.badge}
            </span>
          )}

          {/* Quick Add */}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-0 left-0 right-0 bg-[#D4A853] text-[#111111] py-3 text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            <ShoppingBag size={14} />
            Quick Add
          </button>
        </div>

        {/* Info */}
        <div className="mt-3 space-y-1 px-1">
          <p
            className="text-xs text-[#EDE8DC]/40 tracking-widest uppercase"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            {product.category}
          </p>
          <h3
            className="text-base font-semibold text-[#EDE8DC] group-hover:text-[#D4A853] transition-colors leading-tight"
            style={{ fontFamily: "Barlow Condensed, sans-serif", letterSpacing: "0.04em" }}
          >
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#EDE8DC]" style={{ fontFamily: "Karla, sans-serif" }}>
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#EDE8DC]/30 line-through" style={{ fontFamily: "Karla, sans-serif" }}>
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
