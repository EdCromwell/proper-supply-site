/*
 * CollectionPage — Proper Supply
 * Dark editorial collection grid page
 */
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getProductsByCollection, products, collections } from "@/lib/products";

export default function CollectionPage() {
  const { slug } = useParams<{ slug: string }>();

  // Handle special slugs
  let displayProducts = products;
  let collectionInfo = {
    name: "All Products",
    description: "The full Proper Supply lineup.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
  };

  if (slug === "new" || slug === "new-arrivals") {
    displayProducts = products.filter((p) => p.isNew || p.badge === "New");
    collectionInfo = {
      name: "New Arrivals",
      description: "Just dropped. Fresh from the coast.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80",
    };
  } else if (slug === "sale") {
    displayProducts = products.filter((p) => p.badge === "Sale" || p.originalPrice);
    collectionInfo = {
      name: "Sale",
      description: "Final markdowns. Don't sleep on it.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
    };
  } else if (slug) {
    const found = collections.find((c) => c.slug === slug);
    if (found) {
      collectionInfo = found;
      displayProducts = getProductsByCollection(slug);
    }
  }

  return (
    <div className="min-h-screen bg-[#111111]">
      <Navbar />

      {/* Collection Hero */}
      <div className="relative h-[40vh] min-h-[280px] overflow-hidden">
        <img
          src={collectionInfo.image}
          alt={collectionInfo.name}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/50 to-[#111111]/20" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-8 w-full pb-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs text-[#EDE8DC]/40 hover:text-[#D4A853] transition-colors tracking-widest uppercase mb-4"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                <ArrowLeft size={12} /> Home
              </Link>
              <h1
                className="text-5xl md:text-7xl font-black text-[#EDE8DC] uppercase leading-none"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                {collectionInfo.name}
              </h1>
              <p
                className="text-sm text-[#EDE8DC]/50 mt-2"
                style={{ fontFamily: "Karla, sans-serif" }}
              >
                {collectionInfo.description}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-16">
        {displayProducts.length === 0 ? (
          <div className="text-center py-24">
            <p
              className="text-[#EDE8DC]/30 text-2xl"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              No products found
            </p>
            <Link href="/" className="text-[#D4A853] text-sm mt-4 block">
              Return home
            </Link>
          </div>
        ) : (
          <>
            <p
              className="text-xs text-[#EDE8DC]/30 tracking-widest uppercase mb-8"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              {displayProducts.length} {displayProducts.length === 1 ? "product" : "products"}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {displayProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}
