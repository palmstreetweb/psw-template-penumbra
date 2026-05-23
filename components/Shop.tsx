"use client";

import { useState } from "react";
import { shop } from "@/lib/content";

interface ShopProps {
  onAddToCart: (quantity: number, size: string) => void;
}

export default function Shop({ onAddToCart }: ShopProps) {
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState("");

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleAddToCart = () => {
    onAddToCart(quantity, size);
    setAddedMessage(`ADDED ${quantity} × ${shop.product.name} (SIZE ${size}) TO CART`);
    setTimeout(() => {
      setAddedMessage("");
    }, 3000);
  };

  return (
    <section id="shop" className="bg-bg text-on-dark pt-24 pb-36 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Heading and Product Info */}
          <div className="lg:col-span-6 space-y-12">
            <div>
              <h2 className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] tracking-tight uppercase border-b border-white/10 pb-6 mb-8 scroll-reveal">
                {shop.heading.toUpperCase()}
              </h2>
              <span className="font-mono text-xs tracking-widest text-white/40 uppercase block mb-4">
                EXCLUSIVE LIMITED EDITION
              </span>
              <h3 className="font-display text-4xl sm:text-5xl tracking-tight uppercase">
                {shop.product.name}
              </h3>
              <div className="font-mono text-xl tracking-wider mt-2 text-white/95">
                {shop.product.price}
              </div>
            </div>

            {/* Product Configuration */}
            <div className="space-y-6 max-w-sm scroll-reveal">
              {/* Size Select */}
              <div className="flex flex-col gap-2">
                <label htmlFor="size-select" className="font-mono text-xs tracking-widest text-white/50 uppercase">
                  SIZE:
                </label>
                <div className="relative">
                  <select
                    id="size-select"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full bg-black border border-white/20 text-white font-mono text-sm px-4 py-3 rounded-none appearance-none focus:border-white focus:outline-none cursor-pointer"
                  >
                    {shop.product.sizes.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {/* Select arrow */}
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50 font-mono text-xs">
                    ▼
                  </span>
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs tracking-widest text-white/50 uppercase">
                  QUANTITY:
                </span>
                <div className="flex border border-white/20 w-32">
                  <button
                    onClick={handleDecrement}
                    className="flex-1 py-2 font-mono text-sm hover:bg-white hover:text-black transition-custom focus:outline-none"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="flex-1 text-center py-2 font-mono text-sm border-l border-r border-white/20">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="flex-1 py-2 font-mono text-sm hover:bg-white hover:text-black transition-custom focus:outline-none"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add To Cart CTA */}
              <div className="pt-4 space-y-4">
                <button
                  onClick={handleAddToCart}
                  className="w-full border border-white py-4 font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 hover:bg-white hover:text-black focus-visible:outline"
                  aria-label="Add Monolith Tee to cart"
                >
                  {shop.product.cta.toUpperCase()}
                </button>

                {/* Accessibility Live Region for Success Feedback */}
                <div
                  aria-live="polite"
                  className="min-h-[20px] font-mono text-[10px] tracking-wider text-white/80"
                >
                  {addedMessage && (
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                      {addedMessage}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: White T-Shirt Mockup */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-md aspect-square bg-zinc-950 border border-white/10 flex items-center justify-center p-8 transition-transform duration-500 hover:scale-[1.01] scroll-reveal-scale">
              <div className="relative w-full h-full max-w-xs aspect-[4/5] flex items-center justify-center">
                <svg
                  viewBox="0 0 100 120"
                  className="w-full h-full fill-white stroke-black stroke-[0.3]"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Clean white t-shirt with a centered black circle"
                >
                  {/* T-Shirt shape */}
                  <path
                    d="M 32 15 C 38 18 62 18 68 15 L 78 20 L 98 34 L 88 44 L 80 39 L 80 115 L 20 115 L 20 39 L 12 44 L 2 34 L 22 20 Z"
                    className="drop-shadow-lg"
                  />
                  {/* Monolith Black Circle Design */}
                  <circle cx="50" cy="58" r="16" fill="black" />
                </svg>
                <div className="absolute top-[88px] font-mono text-[8px] tracking-[0.25em] text-white pointer-events-none font-bold">
                  PENUMBRA
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
