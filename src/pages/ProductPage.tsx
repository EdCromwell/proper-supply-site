/*
 * ProductPage — Proper Supply
 * Dark editorial product detail page
 */
import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getProductBySlug, products } from "@/lib/products";
import { useCart } from "@/contexts/CartContext";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [added, setAdded] = useState(false);

  const related = products.filter(
    (p) => p.collectionSlug === product?.collectionSlug && p.id !== product?.id
  ).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#111111] flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <p className="text-[#EDE8DC]/40 text-xl" style={{ fontFamily: "Barlow Condensed, sans-serif" }}>
            Product not found
          </p>
          <Link href="/" className="text-[#D4A853] text-sm mt-4 block">
            Return home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes.length > 1 && !selectedSize) return;
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize || product.sizes[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#111111]">
      <Navbar />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 pt-28 pb-20">
        {/* Breadcrumb */}
        <Link
          href={`/collections/${product.collectionSlug}`}
          className="inline-flex items-center gap-2 text-xs text-[#EDE8DC]/40 hover:text-[#D4A853] transition-colors tracking-widest uppercase mb-10"
          style={{ fontFamily: "Barlow Condensed, sans-serif" }}
        >
          <ArrowLeft size={14} /> Back to {product.collection}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-square bg-[#1a1a1a] overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span
                className={`absolute top-4 left-4 text-xs font-black px-3 py-1.5 tracking-widest uppercase ${
                  product.badge === "Sale"
                    ? "bg-red-700 text-white"
                    : product.badge === "New"
                    ? "bg-[#6B7C5E] text-white"
                    : "bg-[#D4A853] text-[#111111]"
                }`}
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                {product.badge}
              </span>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            <p
              className="text-xs tracking-[0.4em] text-[#D4A853] uppercase mb-3"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              {product.category}
            </p>
            <h1
              className="text-5xl md:text-6xl font-black text-[#EDE8DC] uppercase leading-none mb-4"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span
                className="text-2xl font-semibold text-[#EDE8DC]"
                style={{ fontFamily: "Karla, sans-serif" }}
              >
                ${product.price}
              </span>
              {product.originalPrice && (
                <span
                  className="text-lg text-[#EDE8DC]/30 line-through"
                  style={{ fontFamily: "Karla, sans-serif" }}
                >
                  ${product.originalPrice}
                </span>
              )}
            </div>

            <p
              className="text-sm text-[#EDE8DC]/60 leading-relaxed mb-8 max-w-md"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              {product.description}
            </p>

            {/* Size Selector */}
            {product.sizes.length > 1 && (
              <div className="mb-8">
                <p
                  className="text-xs tracking-[0.3em] text-[#EDE8DC]/50 uppercase mb-3"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  Select Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-sm font-semibold border transition-all ${
                        selectedSize === size
                          ? "bg-[#D4A853] border-[#D4A853] text-[#111111]"
                          : "border-white/20 text-[#EDE8DC]/60 hover:border-[#D4A853] hover:text-[#D4A853]"
                      }`}
                      style={{ fontFamily: "Karla, sans-serif" }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {product.sizes.length > 1 && !selectedSize && (
                  <p className="text-xs text-[#EDE8DC]/30 mt-2" style={{ fontFamily: "Karla, sans-serif" }}>
                    Please select a size
                  </p>
                )}
              </div>
            )}

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={product.sizes.length > 1 && !selectedSize}
              className={`flex items-center justify-center gap-3 py-5 text-sm font-black tracking-widest uppercase transition-all ${
                added
                  ? "bg-[#6B7C5E] text-white"
                  : product.sizes.length > 1 && !selectedSize
                  ? "bg-[#D4A853]/40 text-[#111111]/60 cursor-not-allowed"
                  : "bg-[#D4A853] text-[#111111] hover:bg-[#c49843]"
              }`}
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              {added ? (
                <>
                  <Check size={16} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag size={16} /> Add to Cart — ${product.price}
                </>
              )}
            </button>

            {/* Details */}
            <div className="mt-10 border-t border-white/10 pt-8">
              <p
                className="text-xs tracking-[0.3em] text-[#EDE8DC]/50 uppercase mb-4"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                Product Details
              </p>
              <ul className="space-y-2">
                {product.details.map((detail) => (
                  <li
                    key={detail}
                    className="text-sm text-[#EDE8DC]/60 flex items-start gap-2"
                    style={{ fontFamily: "Karla, sans-serif" }}
                  >
                    <span className="text-[#D4A853] mt-1">—</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-24">
            <div className="mb-10">
              <p
                className="text-xs tracking-[0.4em] text-[#D4A853] uppercase mb-2"
                style={{ fontFamily: "Karla, sans-serif" }}
              >
                You May Also Like
              </p>
              <h2
                className="text-4xl md:text-5xl font-black text-[#EDE8DC] uppercase"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                More from {product.collection}
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
