/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Instagram } from "lucide-react";
import { EDITORIAL_PHOTOS } from "../data";

export default function SocialCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 10);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      // Run once on mount
      checkScroll();
      // Handle resize
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scrollBy = (offset: number) => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollBy({
        left: offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="editorial" className="py-24 lg:py-36 bg-brand-bone overflow-hidden">
      <div className="px-10 lg:px-[120px] max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-6 md:space-y-0">
        
        {/* Header Block */}
        <div className="space-y-3">
          <p className="text-[10px] font-sans font-light tracking-[0.4em] uppercase text-brand-gold">
            Documented Moments
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-teal tracking-[0.05em]">
            Lifestyle & Intimacy
          </h2>
        </div>

        {/* Action controls (Carousel scrolling keys) */}
        <div className="flex items-center space-x-6">
          <button
            onClick={() => scrollBy(-400)}
            disabled={!canScrollLeft}
            className={`p-2.5 rounded-none border border-brand-teal/20 text-brand-teal hover:border-brand-gold hover:text-brand-gold transition-all duration-500 bg-transparent ${
              !canScrollLeft ? "opacity-30 cursor-not-allowed" : "cursor-pointer"
            }`}
            aria-label="Scroll left"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => scrollBy(400)}
            disabled={!canScrollRight}
            className={`p-2.5 rounded-none border border-brand-teal/20 text-brand-teal hover:border-brand-gold hover:text-brand-gold transition-all duration-500 bg-transparent ${
              !canScrollRight ? "opacity-30 cursor-not-allowed" : "cursor-pointer"
            }`}
            aria-label="Scroll right"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Grainy B&W Horizontal Sliding Track */}
      <div className="relative w-full">
        {/* Soft fading edges for elegant visual blending */}
        <div className="absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-brand-bone to-transparent z-10 pointer-events-none hidden md:block" />
        <div className="absolute top-0 bottom-0 right-0 w-12 bg-gradient-to-l from-brand-bone to-transparent z-10 pointer-events-none hidden md:block" />

        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto space-x-8 px-10 lg:px-[120px] pb-12 overflow-y-hidden scroll-smooth custom-scrollbar select-none cursor-grab active:cursor-grabbing"
          style={{
            scrollbarWidth: "none", // Firefox hide scrollbar
            msOverflowStyle: "none" // IE hide scrollbar
          }}
        >
          {EDITORIAL_PHOTOS.map((photo, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex-shrink-0 w-[280px] sm:w-[360px] flex flex-col space-y-4 group"
            >
              {/* Image box with grain effect */}
              <div className="relative aspect-[3/4] overflow-hidden border border-brand-gold/15 bg-brand-charcoal">
                
                {/* Image */}
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover filter grayscale contrast-[1.1] brightness-[0.95] transition-transform duration-1000 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Simulated grain noise mask */}
                <div className="absolute inset-0 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.06] pointer-events-none" />

                {/* Hover overlay with instagram badge */}
                <div className="absolute inset-0 bg-brand-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#F9F7F2]/90 backdrop-blur-xs flex items-center justify-center text-brand-teal shadow-md border border-brand-gold/20">
                    <Instagram className="w-4 h-4 text-brand-teal" />
                  </div>
                </div>

                {/* Tiny location identifier */}
                <div className="absolute bottom-4 left-4 bg-brand-charcoal/70 backdrop-blur-xs text-[#F9F7F2] text-[7px] font-mono tracking-[0.25em] uppercase py-1 px-2 border border-brand-gold/10">
                  {photo.location}
                </div>

              </div>

              {/* Italic caption */}
              <div className="space-y-1">
                <p className="font-serif italic text-xs tracking-wide text-brand-charcoal/90">
                  &ldquo;{photo.caption}&rdquo;
                </p>
                <p className="font-mono text-[7px] text-brand-gold tracking-[0.2em] uppercase pl-1">
                  @two_as_one_studio
                </p>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
