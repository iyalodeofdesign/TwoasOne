/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Check, Sparkles, Instagram, Facebook, ArrowUp } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // Save subscriber to local state simulated list
      const subscribers = JSON.parse(localStorage.getItem("two_as_one_newsletter") || "[]");
      localStorage.setItem("two_as_one_newsletter", JSON.stringify([...subscribers, { email, date: new Date().toISOString() }]));
      
      setIsSubmitting(false);
      setSubscribed(true);
      setEmail("");

      // Clear subscription toast overlay after 5s
      setTimeout(() => setSubscribed(false), 5000);
    }, 1200);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-brand-charcoal text-[#F9F7F2] py-16 lg:py-24 border-t border-brand-gold/15 px-10 lg:px-[120px] relative overflow-hidden">
      
      {/* Decorative Golden Star Accent */}
      <div className="absolute top-0 right-1/4 w-[1px] h-32 bg-gradient-to-b from-brand-gold/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Top Grid Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Brand Info & Vision */}
          <div className="lg:col-span-5 space-y-6">
            <a href="#" onClick={scrollToTop} className="flex flex-col group w-fit">
              <span className="font-serif text-3xl font-light tracking-[0.15em] text-[#F9F7F2] transition-colors duration-500 group-hover:text-brand-gold">
                TWO <span className="text-brand-gold font-light">AS</span> ONE
              </span>
              <span className="text-[7px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold/50 -mt-0.5 pl-0.5">
                Luxury Artisanal Rings
              </span>
            </a>

            <p className="font-sans text-xs font-light text-brand-bone/60 leading-relaxed tracking-wider max-w-md">
              A private atelier forging bespoke, ethically crafted engagement rings centered on the architecture of human connection. We bind separate paths into unified, eternal signatures.
            </p>

            <div className="flex items-center space-x-6 text-brand-bone/50 pt-2">
              <a href="#" className="hover:text-brand-gold transition-colors duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="hover:text-brand-gold transition-colors duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <span className="font-mono text-[8px] tracking-widest text-brand-gold/45">@two_as_one_studio</span>
            </div>
          </div>

          {/* Quick Studio Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm tracking-widest text-brand-gold uppercase font-light border-b border-brand-gold/10 pb-2">
              The Atelier
            </h4>
            <ul className="space-y-3 text-xs font-sans font-light text-brand-bone/70 tracking-wide">
              <li>
                <a href="#collection" className="hover:text-brand-gold transition-colors duration-300">The Collections</a>
              </li>
              <li>
                <a href="#philosophy" className="hover:text-brand-gold transition-colors duration-300">Our Philosophy</a>
              </li>
              <li>
                <a href="#hidden-detail" className="hover:text-brand-gold transition-colors duration-300">Hidden Architecture</a>
              </li>
              <li>
                <a href="#bespoke" className="hover:text-brand-gold transition-colors duration-300">Consultation Request</a>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup (Single-Line Input) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-sm tracking-widest text-brand-gold uppercase font-light border-b border-brand-gold/10 pb-2">
              The Correspondence
            </h4>
            <p className="font-sans text-xs font-light text-brand-bone/60 tracking-wider leading-relaxed">
              Receive private notifications regarding seasonal suite launches, stones collection updates, and curated design essays.
            </p>

            {/* Form */}
            <form onSubmit={handleSubscribe} className="relative mt-4">
              <div className="relative border-b border-brand-gold/30 focus-within:border-brand-gold transition-colors duration-500 flex items-center">
                <input
                  type="email"
                  required
                  placeholder="Inscribe your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={subscribed || isSubmitting}
                  className="w-full bg-transparent py-3 pr-10 pl-1 font-sans text-xs tracking-widest text-[#F9F7F2] focus:outline-none placeholder:text-brand-bone/35 rounded-none"
                />
                
                <button
                  type="submit"
                  disabled={isSubmitting || subscribed}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-brand-gold hover:text-[#F9F7F2] transition-colors duration-300 cursor-pointer"
                  aria-label="Submit email"
                >
                  {isSubmitting ? (
                    <span className="inline-block animate-spin rounded-full h-3 w-3 border-b-2 border-brand-gold"></span>
                  ) : subscribed ? (
                    <Check className="w-3.5 h-3.5 text-brand-gold" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Subscribed Success Overlay */}
              <AnimatePresence>
                {subscribed && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="text-[10px] font-sans font-light tracking-widest text-brand-gold mt-2 flex items-center space-x-1.5"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>You are inscribed in our ledger. Thank you.</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* Divider with thin gold accents */}
        <div className="border-t border-brand-gold/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-[10px] font-mono text-brand-bone/45 tracking-[0.2em] uppercase">
            <span>© 2026 Two as One Studio. All Rights Reserved.</span>
            <span className="hidden md:inline text-brand-gold/20">|</span>
            <span>Handmade with absolute devotion.</span>
          </div>

          {/* Scoll to Top Button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center space-x-2 text-[9px] font-sans font-light tracking-[0.25em] uppercase text-brand-gold hover:text-brand-bone transition-colors duration-300"
          >
            <span>Return to apex</span>
            <div className="p-1 border border-brand-gold/25 group-hover:border-brand-bone transition-colors">
              <ArrowUp className="w-3 h-3" />
            </div>
          </button>

        </div>

      </div>
    </footer>
  );
}
