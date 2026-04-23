/*
 * Navbar — Proper Supply
 * Sticky, transparent-to-solid on scroll
 * Dark background, cream text, amber accent
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "New Arrivals", href: "/collections/new" },
  { label: "Apparel", href: "/collections/apparel" },
  { label: "Accessories", href: "/collections/accessories" },
  { label: "Sale", href: "/collections/sale" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-[#111111]/95 backdrop-blur-md border-b border-white/8"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex flex-col leading-none">
                <span
                  className="text-2xl md:text-3xl font-black tracking-widest text-[#EDE8DC] uppercase"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  PROPER
                </span>
                <span
                  className="text-xs tracking-[0.4em] text-[#D4A853] uppercase -mt-1"
                  style={{ fontFamily: "Karla, sans-serif" }}
                >
                  SUPPLY
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm tracking-widest uppercase text-[#EDE8DC]/70 hover:text-[#D4A853] transition-colors duration-200"
                  style={{ fontFamily: "Barlow Condensed, sans-serif", fontWeight: 600 }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <button
                className="text-[#EDE8DC]/70 hover:text-[#D4A853] transition-colors hidden md:block"
                aria-label="Search"
                onClick={() => {}}
              >
                <Search size={20} />
              </button>
              <button
                className="relative text-[#EDE8DC]/70 hover:text-[#D4A853] transition-colors"
                aria-label="Cart"
                onClick={openCart}
              >
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#D4A853] text-[#111111] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                className="md:hidden text-[#EDE8DC]/70 hover:text-[#D4A853] transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#111111] pt-20 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={link.href}
                    className="text-4xl font-black tracking-wider text-[#EDE8DC] hover:text-[#D4A853] transition-colors uppercase block"
                    style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto pb-12 border-t border-white/10 pt-8">
              <p
                className="text-xs tracking-[0.3em] text-[#EDE8DC]/40 uppercase"
                style={{ fontFamily: "Karla, sans-serif" }}
              >
                Born on the West Coast
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
