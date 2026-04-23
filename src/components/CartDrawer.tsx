/*
 * CartDrawer — Proper Supply
 * Slides in from the right, dark bg with amber accents
 */
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCart();

  const handleCheckout = () => {
    toast.success("Checkout coming soon!", {
      description: "We're working on it. Stay tuned.",
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-md bg-[#161616] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div>
                <h2
                  className="text-2xl font-black tracking-widest text-[#EDE8DC] uppercase"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  Your Cart
                </h2>
                <p className="text-xs text-[#EDE8DC]/40 tracking-widest mt-0.5" style={{ fontFamily: "Karla, sans-serif" }}>
                  {items.length} {items.length === 1 ? "item" : "items"}
                </p>
              </div>
              <button
                onClick={closeCart}
                className="text-[#EDE8DC]/50 hover:text-[#D4A853] transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag size={48} className="text-[#EDE8DC]/20" />
                  <p className="text-[#EDE8DC]/40 text-sm tracking-wide" style={{ fontFamily: "Karla, sans-serif" }}>
                    Your cart is empty
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex gap-4 py-4 border-b border-white/8"
                  >
                    <div className="w-20 h-20 rounded overflow-hidden flex-shrink-0 bg-[#1e1e1e]">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-semibold text-[#EDE8DC] truncate"
                        style={{ fontFamily: "Karla, sans-serif" }}
                      >
                        {item.name}
                      </p>
                      {item.size && (
                        <p className="text-xs text-[#EDE8DC]/40 mt-0.5" style={{ fontFamily: "Karla, sans-serif" }}>
                          Size: {item.size}
                        </p>
                      )}
                      <p className="text-sm text-[#D4A853] font-semibold mt-1" style={{ fontFamily: "Karla, sans-serif" }}>
                        ${item.price}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center text-[#EDE8DC]/60 hover:text-[#D4A853] transition-colors border border-white/15 rounded"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm text-[#EDE8DC] w-4 text-center" style={{ fontFamily: "Karla, sans-serif" }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center text-[#EDE8DC]/60 hover:text-[#D4A853] transition-colors border border-white/15 rounded"
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          onClick={() => removeItem(item.id, item.size)}
                          className="ml-auto text-[#EDE8DC]/30 hover:text-red-400 transition-colors text-xs tracking-wide"
                          style={{ fontFamily: "Karla, sans-serif" }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#EDE8DC]/60 tracking-wide uppercase" style={{ fontFamily: "Barlow Condensed, sans-serif", letterSpacing: "0.1em" }}>
                    Subtotal
                  </span>
                  <span className="text-xl font-black text-[#EDE8DC]" style={{ fontFamily: "Barlow Condensed, sans-serif" }}>
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-[#EDE8DC]/30 text-center" style={{ fontFamily: "Karla, sans-serif" }}>
                  Shipping & taxes calculated at checkout
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#D4A853] text-[#111111] py-4 text-sm font-black tracking-widest uppercase hover:bg-[#c49843] transition-colors"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
