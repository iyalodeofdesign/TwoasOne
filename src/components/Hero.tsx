/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-brand-charcoal">
      {/* Cinematic Ambient Background */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* Soft, glowing luxury ambient abstract movement */}
        <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-brand-teal/30 via-brand-charcoal/80 to-brand-charcoal" />
        
        {/* Overlay an ultra-realistic luxury jewelry commercial video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        >
          <source src="/images/luxury_commercial_1.mp4" type="video/mp4" />
        </video>

        {/* Floating golden/diamond dust particles (sparkle effect) */}
        <div className="absolute inset-0 mix-blend-screen opacity-40">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-brand-gold"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                filter: "blur(1px)",
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0.1, 0.8, 0.1],
                scale: [0.8, 1.5, 0.8],
              }}
              transition={{
                duration: 8 + Math.random() * 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-10 lg:px-[120px] select-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Subtle line above title */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
            className="h-[1px] bg-brand-gold/65 mb-8"
          />

          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light text-[#F9F7F2] tracking-[0.12em] leading-tight">
            Separate parts.
            <br />
            <span className="italic text-brand-gold font-light mt-2 block">One soul.</span>
          </h1>

          <p className="mt-8 text-[10px] sm:text-xs font-sans font-light tracking-[0.4em] uppercase text-brand-bone/60 max-w-md mx-auto leading-relaxed">
            High-End Artisanal Engagement Rings for the Discerning
          </p>

          {/* Call to Action Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-12"
          >
            <a
              href="#collection"
              className="inline-flex items-center space-x-3 text-[10px] font-sans font-light tracking-[0.3em] uppercase text-[#F9F7F2] py-4 px-8 border border-[#F9F7F2]/25 hover:border-brand-gold hover:text-brand-gold rounded-none transition-all duration-700 ease-in-out bg-transparent group"
            >
              <span>Explore The Suites</span>
              <ArrowDown className="w-3.5 h-3.5 text-brand-gold transition-transform duration-500 group-hover:translate-y-1" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative vertical coordinates overlaying bottom left in low opacity */}
      <div className="absolute bottom-10 left-10 lg:left-[120px] z-10 hidden sm:flex flex-col text-left">
        <span className="font-mono text-[8px] text-brand-bone/35 tracking-[0.25em] uppercase">Est. 2026</span>
        <span className="font-mono text-[8px] text-brand-bone/35 tracking-[0.25em] mt-1">45°30&apos;N, 73°35&apos;W</span>
      </div>

      <div className="absolute bottom-10 right-10 lg:right-[120px] z-10 hidden sm:flex flex-col text-right">
        <span className="font-mono text-[8px] text-brand-bone/35 tracking-[0.25em] uppercase">Two as One Studio</span>
        <span className="font-mono text-[8px] text-brand-bone/35 tracking-[0.25em] mt-1">Hand-Forged Eternity</span>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer"
        onClick={() => document.getElementById("philosophy")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="text-[7px] font-sans font-light tracking-[0.3em] uppercase text-brand-bone/45 mb-2">Scroll</span>
        <div className="w-[1px] h-10 bg-brand-gold/30" />
      </motion.div>
    </section>
  );
}
