"use client";

import { useEffect, useRef, useState } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [checkoutMsg, setCheckoutMsg] = useState("");

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setCheckoutMsg("CHECKOUT TRIGGERED. THIS IS A PRODUCTION-READY TEMPLATE DEMO.");
    setTimeout(() => {
      setCheckoutMsg("");
      onClearCart();
      onClose();
    }, 4000);
  };

  // Lock body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("scroll-locked");
    } else {
      document.body.classList.remove("scroll-locked");
    }
    return () => {
      document.body.classList.remove("scroll-locked");
    };
  }, [isOpen]);

  // Handle Escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Focus trap
  useEffect(() => {
    if (!isOpen || !drawerRef.current) return;

    const focusableElements = drawerRef.current.querySelectorAll(
      'button, [href], select, textarea, input, [tabindex="0"]'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTabTrap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener("keydown", handleTabTrap);
    closeButtonRef.current?.focus();

    return () => window.removeEventListener("keydown", handleTabTrap);
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 z-[65] transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className={`fixed right-0 top-0 bottom-0 w-full max-w-md bg-bg border-l border-white/10 z-[70] flex flex-col justify-between p-6 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart Drawer"
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-6 border-b border-white/10">
          <span className="font-mono text-sm tracking-[0.2em] font-bold">CART ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})</span>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center border border-white/10 hover:bg-white hover:text-bg transition-custom focus:outline-none"
            aria-label="Close Cart Drawer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto py-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <span className="font-mono text-xs text-white/40 tracking-wider">YOUR CART IS EMPTY</span>
              <button
                onClick={onClose}
                className="border border-white/20 px-6 py-2 font-mono text-[10px] tracking-widest hover:border-white transition-custom"
              >
                CONTINUE BROWSE
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-start border-b border-white/5 pb-4 font-mono"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-bold tracking-wider block">{item.name}</span>
                    {item.size && (
                      <span className="text-[10px] text-white/50 tracking-wider block">SIZE: {item.size}</span>
                    )}
                    <span className="text-[10px] text-white/50 tracking-wider block">QTY: {item.quantity} × ${item.price.toFixed(2)}</span>
                  </div>

                  <div className="text-right space-y-2">
                    <span className="text-xs tracking-wider block font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-[9px] tracking-widest text-white/40 hover:text-white transition-custom uppercase hover:underline focus:outline-none"
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {cartItems.length > 0 && (
          <div className="border-t border-white/10 pt-6 space-y-6 bg-bg">
            <div className="flex justify-between items-center font-mono">
              <span className="text-xs tracking-widest text-white/50">SUBTOTAL</span>
              <span className="text-sm font-bold tracking-wider">${subtotal.toFixed(2)}</span>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleCheckout}
                disabled={!!checkoutMsg}
                className="w-full border border-white py-4 font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 hover:bg-white hover:text-bg disabled:opacity-50 focus-visible:outline"
              >
                PROCEED TO CHECKOUT
              </button>

              <button
                onClick={onClearCart}
                className="w-full text-center font-mono text-[9px] tracking-widest text-white/40 hover:text-white uppercase transition-custom focus:outline-none"
              >
                CLEAR ALL ITEMS
              </button>
            </div>

            {/* Checkout alert message */}
            <div aria-live="assertive" className="min-h-[24px] text-center font-mono text-[9px] tracking-wider text-white">
              {checkoutMsg && (
                <div className="bg-white text-bg py-2 px-4 flex items-center justify-center gap-2">
                  <span className="w-1.5 h-1.5 bg-black rounded-full animate-ping"></span>
                  {checkoutMsg}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
