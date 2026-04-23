/*
 * Footer — Proper Supply
 * Dark, minimal, West Coast editorial
 */
import { Link } from "wouter";
import { Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] border-t border-white/8 mt-24">
      {/* Marquee */}
      <div className="overflow-hidden border-b border-white/8 py-3 bg-[#D4A853]">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="text-xs font-black tracking-[0.4em] uppercase text-[#111111] mx-8"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Free Shipping Over $100 &nbsp;·&nbsp; New Drops Every Friday &nbsp;·&nbsp; Born on the West Coast &nbsp;·&nbsp; Proper Supply Co.
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <p
                className="text-3xl font-black tracking-widest text-[#EDE8DC] uppercase"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                PROPER
              </p>
              <p
                className="text-xs tracking-[0.4em] text-[#D4A853] uppercase -mt-1"
                style={{ fontFamily: "Karla, sans-serif" }}
              >
                SUPPLY
              </p>
            </div>
            <p
              className="text-sm text-[#EDE8DC]/40 leading-relaxed max-w-xs"
              style={{ fontFamily: "Karla, sans-serif" }}
            >
              Trending gear for the surf, skate, and street. Inspired by the coast. Made for the journey.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-[#EDE8DC]/40 hover:text-[#D4A853] transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-[#EDE8DC]/40 hover:text-[#D4A853] transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4
              className="text-xs font-black tracking-[0.3em] text-[#EDE8DC]/50 uppercase mb-5"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Shop
            </h4>
            <ul className="space-y-3">
              {["New Arrivals", "Apparel", "Accessories", "Sale"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/collections/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-sm text-[#EDE8DC]/60 hover:text-[#D4A853] transition-colors"
                    style={{ fontFamily: "Karla, sans-serif" }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4
              className="text-xs font-black tracking-[0.3em] text-[#EDE8DC]/50 uppercase mb-5"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Info
            </h4>
            <ul className="space-y-3">
              {["About Us", "Sustainability", "Sizing Guide", "Store Locator"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-[#EDE8DC]/60 hover:text-[#D4A853] transition-colors"
                    style={{ fontFamily: "Karla, sans-serif" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4
              className="text-xs font-black tracking-[0.3em] text-[#EDE8DC]/50 uppercase mb-5"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Help
            </h4>
            <ul className="space-y-3">
              {["Shipping & Returns", "FAQ", "Contact Us", "Track Order"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-[#EDE8DC]/60 hover:text-[#D4A853] transition-colors"
                    style={{ fontFamily: "Karla, sans-serif" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/8 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            className="text-xs text-[#EDE8DC]/25"
            style={{ fontFamily: "Karla, sans-serif" }}
          >
            © 2025 Proper Supply Co. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-[#EDE8DC]/25 hover:text-[#EDE8DC]/60 transition-colors"
                style={{ fontFamily: "Karla, sans-serif" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
