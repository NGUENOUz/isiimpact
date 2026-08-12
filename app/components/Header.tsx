"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Calendar, ArrowRight } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import CartDrawer from "./shop/CartDrawer";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/formations", label: "Formations" },
  { href: "/shop", label: "Boutique" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();

  return (
    <>
      <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="https://res.cloudinary.com/dcsl6xhli/image/upload/v1785512523/isislogo_xuaj2i.png"
              alt="ISI Impact"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-700">
            {navLinks.map(({ href, label }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={`transition-colors hover:text-[#E30613] ${
                    active ? "text-[#E30613] font-bold border-b-2 border-[#E30613] pb-0.5" : ""
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Interactive Shopping Cart Button */}
            <button
              onClick={toggleCart}
              className="relative p-2 text-gray-700 hover:text-[#E30613] transition-colors"
              aria-label="Ouvrir le panier"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#E30613] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-in zoom-in-50 duration-200 shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>

            <Link
              href="/rendez-vous"
              className="hidden sm:inline-flex bg-[#E30613] hover:bg-[#c0040f] text-white px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-all duration-200 shadow-sm items-center gap-2"
            >
              Prendre rendez-vous
            </Link>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-700 hover:text-[#E30613] hover:bg-gray-100 transition-colors"
              aria-label="Ouvrir le menu mobile"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-4 shadow-xl animate-in slide-in-from-top-5 duration-200">
            <nav className="flex flex-col space-y-1">
              {navLinks.map(({ href, label }) => {
                const active = pathname === href || (href !== "/" && pathname.startsWith(href));
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl font-bold text-sm transition-colors flex items-center justify-between ${
                      active
                        ? "bg-red-50 text-[#E30613]"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <span>{label}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-gray-100">
              <Link
                href="/rendez-vous"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#E30613] text-white font-bold text-sm py-3.5 rounded-xl shadow-md"
              >
                <Calendar className="w-4 h-4" />
                Prendre rendez-vous
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Slide-Over Cart Drawer */}
      <CartDrawer />
    </>
  );
}
