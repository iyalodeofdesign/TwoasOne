/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, ChevronRight, X, Sparkles, Check } from "lucide-react";
import { RING_PRODUCTS } from "../data";
import { RingProduct } from "../types";

interface CollectionGalleryProps {
  onSelectRing: (ring: RingProduct) => void;
}

export default function CollectionGallery({ onSelectRing }: CollectionGalleryProps) {
  const [hoveredRingId, setHoveredRingId] = useState<string | null>(null);
  const [activeRingDetails, setActiveRingDetails] = useState<RingProduct | null>(null);

  return (
    <section id="collection" className="py-24 lg:py-36 bg-brand-bone/50 px-10 lg:px-[120px]">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 lg:mb-24 space-y-6 md:space-y-0">
          <div className="space-y-3">
            <p className="text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold">
              Curated Suites
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-teal tracking-[0.05em]">
              The Featured Collections
            </h2>
          </div>
          <p className="font-sans text-xs text-brand-charcoal/60 tracking-wider max-w-sm leading-relaxed">
            Three design signatures, hand-forged for separate souls. Hover on each piece to reveal its intricate side-profile and hidden architecture.
          </p>
        </div>

        {/* 3-Column Asymmetrical Grid with Wide Gutter Spacing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 items-start">
          {RING_PRODUCTS.map((ring, index) => {
            // Apply different vertical offsets to make it look like an asymmetrical editorial layout
            const offsetClass =
              index === 0
                ? "md:translate-y-0"
                : index === 1
                ? "md:translate-y-12"
                : "md:translate-y-6";

            return (
              <motion.div
                key={ring.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 1.2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col group ${offsetClass}`}
              >
                {/* Image Container with Custom Aspect Ratio & Dual-View Cross-fade on Hover */}
                <div
                  className="relative w-full aspect-[4/5] overflow-hidden bg-brand-bone border border-brand-gold/15 cursor-pointer shadow-[0_15px_40px_rgba(0,0,0,0.02)]"
                  onMouseEnter={() => setHoveredRingId(ring.id)}
                  onMouseLeave={() => setHoveredRingId(null)}
                  onClick={() => setActiveRingDetails(ring)}
                >
                  {/* FRONT VIEW (Default) */}
                  <img
                    src={ring.images.front}
                    alt={`${ring.name} - Front View`}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                      hoveredRingId === ring.id ? "opacity-0 scale-[1.03]" : "opacity-100 scale-100"
                    }`}
                    referrerPolicy="no-referrer"
                  />

                  {/* SIDE VIEW (Cross-fades on hover) */}
                  <img
                    src={ring.images.side}
                    alt={`${ring.name} - Side View`}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                      hoveredRingId === ring.id ? "opacity-100 scale-100" : "opacity-0 scale-[0.97]"
                    }`}
                    referrerPolicy="no-referrer"
                  />

                  {/* High-End Soft Overlay with Action Indicator */}
                  <div className="absolute inset-0 bg-brand-teal/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
                    <span className="bg-[#F9F7F2]/90 backdrop-blur-sm border border-brand-gold/30 text-brand-teal text-[9px] font-sans font-light tracking-[0.25em] uppercase py-3 px-6 transition-all duration-700 transform translate-y-4 group-hover:translate-y-0 shadow-lg">
                      View Architecture
                    </span>
                  </div>

                  {/* Small floating identifier */}
                  <div className="absolute top-4 left-4 bg-[#F9F7F2]/80 backdrop-blur-sm text-brand-charcoal text-[8px] font-mono tracking-[0.2em] uppercase py-1 px-2.5 border border-brand-gold/10">
                    {ring.collection}
                  </div>
                </div>

                {/* Text Content Block */}
                <div className="mt-8 space-y-3 pr-4">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-serif text-xl font-light text-brand-teal tracking-wide group-hover:text-brand-gold-dark transition-colors duration-500">
                      {ring.name}
                    </h3>
                    <span className="font-mono text-xs text-brand-gold-dark tracking-wider">
                      {ring.price}
                    </span>
                  </div>

                  <p className="font-serif italic text-xs text-brand-gold tracking-wide">
                    &ldquo;{ring.tagline}&rdquo;
                  </p>

                  <p className="font-sans text-xs text-brand-charcoal/70 tracking-wider leading-relaxed line-clamp-2">
                    {ring.description}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => setActiveRingDetails(ring)}
                      className="group/btn flex items-center space-x-2 text-[9px] font-sans font-light tracking-[0.3em] uppercase text-brand-teal hover:text-brand-gold transition-colors duration-500"
                    >
                      <span>Explore Specifications</span>
                      <ChevronRight className="w-3 h-3 text-brand-gold transform transition-transform duration-500 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Ring Details Overlay Drawer (Fully Interactive Modal) */}
      <AnimatePresence>
        {activeRingDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-brand-charcoal/60 backdrop-blur-sm"
              onClick={() => setActiveRingDetails(null)}
            />

            {/* Drawer Body */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 120 }}
              className="relative w-full max-w-2xl h-full bg-[#F9F7F2] shadow-2xl border-l border-brand-gold/20 flex flex-col z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveRingDetails(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-brand-teal/10 text-brand-teal hover:text-brand-gold hover:border-brand-gold transition-all duration-500 z-20 bg-[#F9F7F2]/50"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex-1 overflow-y-auto custom-scrollbar p-8 lg:p-12">
                <div className="space-y-8">
                  
                  {/* Modal Header */}
                  <div className="space-y-2 mt-6">
                    <span className="font-mono text-[9px] text-brand-gold tracking-[0.3em] uppercase">
                      {activeRingDetails.collection}
                    </span>
                    <h3 className="font-serif text-3xl lg:text-4xl font-light text-brand-teal tracking-wide">
                      {activeRingDetails.name}
                    </h3>
                    <p className="font-serif italic text-sm text-brand-gold-dark">
                      &ldquo;{activeRingDetails.tagline}&rdquo;
                    </p>
                  </div>

                  {/* Comparison Views Slider Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1 text-center">
                      <p className="font-sans text-[8px] tracking-widest uppercase text-brand-charcoal/50">
                        Front View
                      </p>
                      <div className="aspect-[4/5] overflow-hidden border border-brand-gold/10">
                        <img
                          src={activeRingDetails.images.front}
                          alt="Front View"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                    <div className="space-y-1 text-center">
                      <p className="font-sans text-[8px] tracking-widest uppercase text-brand-charcoal/50">
                        Detailed Gallery
                      </p>
                      <div className="aspect-[4/5] overflow-hidden border border-brand-gold/10">
                        <img
                          src={activeRingDetails.images.side}
                          alt="Detailed Side View"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Core Description */}
                  <div className="space-y-4">
                    <h4 className="font-serif text-lg text-brand-teal border-b border-brand-gold/20 pb-2">
                      The Design Philosophy
                    </h4>
                    <p className="font-sans text-xs lg:text-sm text-brand-charcoal/80 leading-relaxed tracking-wider">
                      {activeRingDetails.description}
                    </p>
                  </div>

                  {/* Technical Specifications */}
                  <div className="space-y-4">
                    <h4 className="font-serif text-lg text-brand-teal border-b border-brand-gold/20 pb-2">
                      Bespoke Specifications
                    </h4>
                    <ul className="space-y-3">
                      {activeRingDetails.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <Check className="w-3.5 h-3.5 text-brand-gold mt-0.5 flex-shrink-0" />
                          <span className="font-sans text-xs tracking-wide text-brand-charcoal/80">
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Hidden Detail Highlights */}
                  <div className="p-6 bg-brand-teal text-[#F9F7F2] space-y-3 border border-brand-gold/25">
                    <div className="flex items-center space-x-2 text-brand-gold">
                      <Sparkles className="w-4 h-4" />
                      <span className="font-serif italic text-sm font-light tracking-wide">
                        {activeRingDetails.highlightedDetail.title}
                      </span>
                    </div>
                    <p className="font-sans text-xs leading-relaxed text-[#F9F7F2]/80 tracking-wider">
                      {activeRingDetails.highlightedDetail.description}
                    </p>
                  </div>

                  {/* Inquire CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4 border-t border-brand-gold/20">
                    <div className="space-y-1">
                      <p className="font-sans text-[8px] tracking-widest uppercase text-brand-charcoal/50">
                        Estimate Starting At
                      </p>
                      <p className="font-mono text-2xl text-brand-teal font-light">
                        {activeRingDetails.price}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        onSelectRing(activeRingDetails);
                        setActiveRingDetails(null);
                        // Smooth scroll to bespoke form
                        document.getElementById("bespoke")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-center text-xs font-sans font-light tracking-[0.25em] uppercase text-brand-bone bg-[#0B3D3D] hover:bg-[#165A5A] hover:text-[#F9F7F2] py-4 px-8 border border-[#0B3D3D] transition-all duration-700 ease-in-out rounded-none flex items-center justify-center space-x-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                      <span>Start Your Story</span>
                    </button>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
