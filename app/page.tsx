"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Passes from "@/components/Passes";
import Shop from "@/components/Shop";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";

export default function Home() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (quantity: number) => {
    setCartCount((prev) => prev + quantity);
  };

  const handleRegister = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <>
      {/* Navigation */}
      <Navbar cartCount={cartCount} />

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
    </>
  );
}
