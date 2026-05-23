"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Passes from "@/components/Passes";
import Shop from "@/components/Shop";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import CartDrawer, { CartItem } from "@/components/CartDrawer";

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (quantity: number, size: string) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === `tee-${size}`);
      if (existingIndex !== -1) {
        const newItems = [...prev];
        newItems[existingIndex].quantity += quantity;
        return newItems;
      }
      return [
        ...prev,
        {
          id: `tee-${size}`,
          name: "MONOLITH TEE",
          price: 77.77,
          quantity,
          size,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleRegister = (name: string, price: string) => {
    const priceNum = parseFloat(price.replace("$", ""));
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === `pass-${name}`);
      if (existingIndex !== -1) {
        const newItems = [...prev];
        newItems[existingIndex].quantity += 1;
        return newItems;
      }
      return [
        ...prev,
        {
          id: `pass-${name}`,
          name: `${name} REGISTRATION PASS`,
          price: priceNum,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <>
      {/* Navigation */}
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex flex-col flex-1">
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Location */}
        <Location />

        {/* Section 3: Passes (WHITE bg) */}
        <Passes onRegister={handleRegister} />

        {/* Section 4: Shop the Presale */}
        <Shop onAddToCart={handleAddToCart} />

        {/* Section 5: Marquee (WHITE bg) */}
        <Marquee />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </>
  );
}
