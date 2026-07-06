/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sparkles, PhoneCall } from "lucide-react";

interface HeaderProps {
  consultationCount: number;
  onOpenConsultations: () => void;
}

export default function Header({ consultationCount, onOpenConsultations }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Collection", href: "#collection" },
    { name: "Philosophy", href: "#philosophy" },
    { name: "The Gallery", href: "#hidden-detail" },
    { name: "Bespoke", href: "#bespoke" },
    { name: "Editorial", href: "#editorial" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-in-out ${
        isScrolled
          ? "bg-brand-bone/85 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.02)] border-b border-brand-gold/10 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="px-10 lg:px-[120px] mx-auto flex items-center justify-between">
        {/* Brand Name / Logo */}
        <a href="#" className="flex flex-col group">
          <span className="font-serif text-2xl lg:text-3xl font-light tracking-[0.15em] text-brand-teal transition-colors duration-500 group-hover:text-brand-gold-dark">
            TWO <span className="text-brand-gold font-light">AS</span> ONE
          </span>
          <span className="text-[7px] font-sans font-light tracking-[0.4em] uppercase text-brand-charcoal/60 -mt-0.5 pl-0.5 transition-all duration-500 group-hover:tracking-[0.5em]">
            Luxury Artisanal Rings
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-10">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-xs font-sans font-light tracking-[0.2em] uppercase text-brand-charcoal hover:text-brand-gold transition-colors duration-500 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-brand-gold after:transition-all after:duration-500 hover:after:w-full"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center space-x-6">
          <button
            onClick={onOpenConsultations}
            className="group relative flex items-center space-x-2 text-xs font-sans font-light tracking-[0.2em] uppercase text-brand-teal py-2 px-4 border border-brand-teal/20 hover:border-brand-gold hover:text-brand-gold rounded-none transition-all duration-700 ease-in-out bg-transparent"
          >
            <span>Consultations</span>
            {consultationCount > 0 ? (
              <span className="relative flex h-4 w-4 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-gold text-[8px] font-medium text-brand-bone items-center justify-center font-sans">
                  {consultationCount}
                </span>
              </span>
            ) : (
              <Sparkles className="w-3 h-3 text-brand-gold opacity-60 group-hover:opacity-100 transition-opacity" />
            )}
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center space-x-4">
          {consultationCount > 0 && (
            <button
              onClick={onOpenConsultations}
              className="relative flex h-8 w-8 items-center justify-center border border-brand-teal/15 text-brand-teal rounded-none"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 rounded-full bg-brand-gold text-[8px] font-medium text-brand-bone items-center justify-center font-sans">
                {consultationCount}
              </span>
            </button>
          )}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-teal hover:text-brand-gold transition-colors duration-500 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-brand-bone border-b border-brand-gold/10 overflow-hidden"
          >
            <div className="px-10 py-8 flex flex-col space-y-6">
              {menuItems.map((item, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs font-sans font-light tracking-[0.25em] uppercase text-brand-charcoal hover:text-brand-gold transition-colors"
                >
                  {item.name}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: menuItems.length * 0.05 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenConsultations();
                }}
                className="w-full text-center text-xs font-sans font-light tracking-[0.25em] uppercase text-brand-bone bg-brand-teal py-3 border border-brand-teal hover:bg-transparent hover:text-brand-teal transition-all duration-500 rounded-none mt-4"
              >
                Inquire & Book
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
