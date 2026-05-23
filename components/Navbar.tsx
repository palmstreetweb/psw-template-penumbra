"use client";

import { useEffect, useRef, useState } from "react";
import { nav, brand } from "@/lib/content";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Toggle mobile menu open/close
  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  // Close menu and return focus to toggle button
  const closeMenu = () => {
    setIsOpen(false);
    toggleButtonRef.current?.focus();
  };

  // Lock body scroll when menu is open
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

  // Handle Escape key to close menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Focus trap implementation
  useEffect(() => {
    if (!isOpen || !menuRef.current) return;

    const focusableElements = menuRef.current.querySelectorAll(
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
    // Focus first element (the close button) when menu opens
    closeButtonRef.current?.focus();

    return () => window.removeEventListener("keydown", handleTabTrap);
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-bg border-b border-white/10 px-6 py-4 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-mono text-sm tracking-widest relative">
          
          {/* Menu Toggle (Mobile Left) / Menu Links (Desktop Left) */}
          <div className="flex-1 flex items-center">
            <button
              ref={toggleButtonRef}
              onClick={toggleMenu}
              className="md:hidden flex flex-col gap-1.5 justify-center py-2 pr-4 focus:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={isOpen}
            >
              <span className="w-6 h-[1px] bg-white"></span>
              <span className="w-6 h-[1px] bg-white"></span>
            </button>
            <nav className="hidden md:flex gap-8">
              <a href="#location" className="hover:text-white/60 transition-custom focus-visible:outline focus-visible:outline-2">LOCATION</a>
              <a href="#passes" className="hover:text-white/60 transition-custom focus-visible:outline focus-visible:outline-2">PASSES</a>
              <a href="#shop" className="hover:text-white/60 transition-custom focus-visible:outline focus-visible:outline-2">SHOP</a>
            </nav>
          </div>

          {/* Logo (Centered) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <a
              href="#"
              className="text-lg font-bold tracking-[0.25em] hover:text-white/80 transition-custom focus-visible:outline focus-visible:outline-2"
              aria-label="Penumbra Festival Home"
            >
              {nav.logo}
            </a>
          </div>

          {/* Cart & CTA (Right) */}
          <div className="flex-1 flex items-center justify-end gap-6">
            <button
              onClick={onOpenCart}
              className="hidden sm:inline hover:text-white/60 transition-custom font-mono text-sm tracking-widest cursor-pointer focus-visible:outline focus-visible:outline-2"
              aria-label={`Open cart. You have ${cartCount} items`}
            >
              {nav.cartLabel} ({cartCount})
            </button>
            <a
              href="#passes"
              className="hidden sm:inline-block border border-white px-4 py-2 hover:bg-white hover:text-bg transition-custom font-mono text-xs focus-visible:outline focus-visible:outline-2"
            >
              {nav.cta.toUpperCase()}
            </a>
            {/* Mobile Cart Display */}
            <button
              onClick={onOpenCart}
              className="sm:hidden font-mono text-xs tracking-widest cursor-pointer focus-visible:outline focus-visible:outline-2"
              aria-label={`Open cart. You have ${cartCount} items`}
            >
              C({cartCount})
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer (Fully Opaque Solid Black overlay) */}
      <div
        ref={menuRef}
        className={`fixed inset-0 min-h-[100dvh] bg-bg z-[60] flex flex-col justify-between p-6 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-full pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation drawer"
      >
        <div className="w-full flex justify-between items-center py-4 border-b border-white/10">
          <span className="text-sm font-bold tracking-[0.25em]">{nav.logo}</span>
          <button
            ref={closeButtonRef}
            onClick={closeMenu}
            className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-none hover:bg-white hover:text-bg transition-custom focus:outline-none focus-visible:outline"
            aria-label="Close Navigation Menu"
          >
            {/* Minimal SVG X */}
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

        {/* Links stack - 44px+ tap targets */}
        <nav className="flex flex-col gap-6 text-center my-auto">
          <a
            href="#location"
            onClick={closeMenu}
            className="text-2xl font-bold py-3 hover:text-white/60 transition-custom min-h-[44px] flex items-center justify-center focus-visible:outline"
          >
            LOCATION
          </a>
          <a
            href="#passes"
            onClick={closeMenu}
            className="text-2xl font-bold py-3 hover:text-white/60 transition-custom min-h-[44px] flex items-center justify-center focus-visible:outline"
          >
            PASSES
          </a>
          <a
            href="#shop"
            onClick={closeMenu}
            className="text-2xl font-bold py-3 hover:text-white/60 transition-custom min-h-[44px] flex items-center justify-center focus-visible:outline"
          >
            SHOP
          </a>
          <div className="h-[1px] bg-white/10 my-4"></div>
          <button
            onClick={() => {
              closeMenu();
              onOpenCart();
            }}
            className="text-sm tracking-widest text-white/50 min-h-[44px] flex items-center justify-center hover:text-white transition-custom cursor-pointer focus-visible:outline"
          >
            {nav.cartLabel} ({cartCount})
          </button>
          <a
            href="#passes"
            onClick={closeMenu}
            className="border border-white py-4 font-mono text-sm tracking-widest hover:bg-white hover:text-bg transition-custom min-h-[44px] flex items-center justify-center focus-visible:outline"
          >
            {nav.cta.toUpperCase()}
          </a>
        </nav>

        {/* Drawer Footer */}
        <div className="w-full text-center text-xs text-white/40 tracking-widest">
          PENUMBRA — {brand.year}
        </div>
      </div>
    </>
  );
}
