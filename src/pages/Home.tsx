/*
 * Home — Proper Supply
 * West Coast Streetwear Editorial
 * Sections: Hero, Marquee, Featured Products, Collections, Lifestyle, Newsletter
 */
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, collections } from "@/lib/products";

const marqueeItems = [
  "Free Shipping Over $100",
  "New Drops Every Friday",
  "Born on the West Coast",
  "Proper Supply Co.",
  "Surf · Skate · Street",
];

export default function Home() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew || p.badge === "New");

  useEffect(() => {
    const img = new Image();
    img.src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80";
    img.onload = () => setHeroLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#111111]">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
        {/* Background Image */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${heroLoaded ? "opacity-100" : "opacity-0"}`}
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80)`,
            backgroundSize: "cover",
            backgroundPosition: "center 30%",
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/60 to-transparent" />

        {/* Content */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8 pb-20 md:pb-28 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p
              className="text-xs tracking-[0.5em] text-[#D4A853] uppercase mb-4"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              Spring / Summer 2025
            </p>
            <h1
              className="text-7xl md:text-[10rem] lg:text-[12rem] font-black leading-none text-[#EDE8DC] uppercase tracking-tight"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              PROPER
              <br />
              <span className="text-[#D4A853]">SUPPLY</span>
            </h1>
            <p
              className="mt-6 text-base md:text-lg text-[#EDE8DC]/70 max-w-md leading-relaxed"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              Trending gear for the surf, skate, and street. Inspired by the coast. Made for the journey.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                href="/collections/apparel"
                className="inline-flex items-center gap-2 bg-[#D4A853] text-[#111111] px-8 py-4 text-sm font-black tracking-widest uppercase hover:bg-[#c49843] transition-colors"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link
                href="/collections/new"
                className="inline-flex items-center gap-2 border border-[#EDE8DC]/30 text-[#EDE8DC] px-8 py-4 text-sm font-black tracking-widest uppercase hover:border-[#D4A853] hover:text-[#D4A853] transition-colors"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                New Arrivals
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-[#EDE8DC]/40"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </section>

      {/* ── ANNOUNCEMENT MARQUEE ── */}
      <div className="overflow-hidden bg-[#D4A853] py-3">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 6 }).map((_, i) =>
            marqueeItems.map((item, j) => (
              <span
                key={`${i}-${j}`}
                className="text-xs font-black tracking-[0.35em] uppercase text-[#111111] mx-8"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                {item} &nbsp;·
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-8 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p
              className="text-xs tracking-[0.4em] text-[#D4A853] uppercase mb-2"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              Curated for You
            </p>
            <h2
              className="text-5xl md:text-7xl font-black text-[#EDE8DC] uppercase leading-none"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Trending
              <br />
              Now
            </h2>
          </div>
          <Link
            href="/collections/apparel"
            className="hidden md:flex items-center gap-2 text-sm text-[#EDE8DC]/50 hover:text-[#D4A853] transition-colors tracking-widest uppercase"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            View All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* ── COLLECTIONS SPLIT ── */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-8 pb-20 md:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {collections.map((col, i) => (
            <motion.div
              key={col.slug}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative overflow-hidden group aspect-[4/3]"
            >
              <img
                src={col.image}
                alt={col.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-[#111111]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <p
                  className="text-xs tracking-[0.4em] text-[#D4A853] uppercase mb-2"
                  style={{ fontFamily: "Karla, sans-serif" }}
                >
                  Collection
                </p>
                <h3
                  className="text-4xl md:text-5xl font-black text-[#EDE8DC] uppercase leading-none mb-4"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  {col.name}
                </h3>
                <p
                  className="text-sm text-[#EDE8DC]/60 mb-6 max-w-xs"
                  style={{ fontFamily: "Karla, sans-serif" }}
                >
                  {col.description}
                </p>
                <Link
                  href={`/collections/${col.slug}`}
                  className="inline-flex items-center gap-2 border border-[#EDE8DC]/50 text-[#EDE8DC] px-6 py-3 text-xs font-black tracking-widest uppercase hover:bg-[#D4A853] hover:border-[#D4A853] hover:text-[#111111] transition-all"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  Shop {col.name} <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── LIFESTYLE BANNER ── */}
      <section className="relative overflow-hidden h-[60vh] min-h-[400px]">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
          alt="West Coast Lifestyle"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/80 via-[#111111]/30 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-8 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p
                className="text-xs tracking-[0.5em] text-[#D4A853] uppercase mb-3"
                style={{ fontFamily: "Karla, sans-serif" }}
              >
                The Culture
              </p>
              <h2
                className="text-5xl md:text-7xl font-black text-[#EDE8DC] uppercase leading-none max-w-lg"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                Live the
                <br />
                <span className="text-[#D4A853]">West Coast</span>
                <br />
                Way
              </h2>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ── */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-8 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p
              className="text-xs tracking-[0.4em] text-[#D4A853] uppercase mb-2"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              Just Dropped
            </p>
            <h2
              className="text-5xl md:text-7xl font-black text-[#EDE8DC] uppercase leading-none"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              New
              <br />
              Arrivals
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {newArrivals.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="bg-[#1a1a1a] border-t border-white/8 py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center">
            <p
              className="text-xs tracking-[0.5em] text-[#D4A853] uppercase mb-3"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              Stay in the Loop
            </p>
            <h2
              className="text-5xl md:text-6xl font-black text-[#EDE8DC] uppercase leading-none mb-4"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Drop Alerts
            </h2>
            <p
              className="text-sm text-[#EDE8DC]/50 mb-8"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              Be first to know about new drops, exclusive deals, and West Coast events.
            </p>
            <form
              className="flex gap-0"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-[#111111] border border-white/15 border-r-0 px-5 py-4 text-sm text-[#EDE8DC] placeholder-[#EDE8DC]/25 focus:outline-none focus:border-[#D4A853] transition-colors"
                style={{ fontFamily: "Karla, sans-serif" }}
              />
              <button
                type="submit"
                className="bg-[#D4A853] text-[#111111] px-8 py-4 text-xs font-black tracking-widest uppercase hover:bg-[#c49843] transition-colors whitespace-nowrap"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
