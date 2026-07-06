/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Milestone, ArrowDown } from "lucide-react";

export default function HiddenDetail() {
  const lineRevealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.15,
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  return (
    <section
      id="hidden-detail"
      className="relative w-full min-h-[90vh] bg-[#0B3D3D] text-[#F9F7F2] overflow-hidden py-24 lg:py-36 px-10 lg:px-[120px] flex items-center"
    >
      {/* Editorial Decorative Vertical Rule */}
      <div className="absolute top-0 bottom-0 left-[50px] lg:left-[120px] w-[1px] bg-brand-gold/10 hidden md:block" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Vertical Scrolling / Floating Text Reveal (Follows Image) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8 pl-0 md:pl-10 lg:pl-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10% 0px" }}
              className="space-y-6"
            >
              <motion.div
                custom={0}
                variants={lineRevealVariants}
                className="flex items-center space-x-3 text-brand-gold"
              >
                <span className="text-[10px] font-sans font-light tracking-[0.4em] uppercase">
                  Structural Whimsy
                </span>
                <span className="h-[1px] w-8 bg-brand-gold/40" />
              </motion.div>

              <motion.h2
                custom={1}
                variants={lineRevealVariants}
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#F9F7F2] tracking-[0.05em] leading-tight"
              >
                The Hidden Gallery
              </motion.h2>

              <motion.p
                custom={2}
                variants={lineRevealVariants}
                className="font-serif italic text-lg text-brand-gold/90 leading-relaxed"
              >
                An intimate whisper, sculpted in precious metal.
              </motion.p>

              <motion.div
                custom={3}
                variants={lineRevealVariants}
                className="space-y-4 font-sans text-xs lg:text-sm font-light text-[#F9F7F2]/80 leading-relaxed tracking-wider"
              >
                <p>
                  While the world gazes upon the crown of your solitaire, the true magic of a Two as One setting lies in its secret foundation. Our underside galleries are engineered as continuous loops, representing infinite, uninterrupted paths.
                </p>
                <p>
                  Within these miniature architectural tunnels, we hand-set hidden pavé diamond corridors, customize custom initials, or weave organic elements that remain invisible from the top, providing a quiet, constant reminder of the soul&apos;s connection.
                </p>
              </motion.div>

              {/* Specs bullet list */}
              <motion.div
                custom={4}
                variants={lineRevealVariants}
                className="pt-6 grid grid-cols-2 gap-4 border-t border-brand-gold/15"
              >
                <div className="space-y-1">
                  <span className="font-sans text-[9px] tracking-widest uppercase text-brand-gold/80 block">
                    Macro Focus
                  </span>
                  <span className="font-serif text-sm italic text-[#F9F7F2]/90 block">
                    Invisible underhalos
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="font-sans text-[9px] tracking-widest uppercase text-brand-gold/80 block">
                    Bespoke Engraving
                  </span>
                  <span className="font-serif text-sm italic text-[#F9F7F2]/90 block">
                    Custom initial vaults
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Macro Focal Point Image (Scale-in, Editorial alignment) */}
          <div className="lg:col-span-6 lg:col-start-7 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[520px] aspect-square overflow-hidden border border-brand-gold/20 shadow-[0_30px_60px_rgba(0,0,0,0.2)] bg-brand-charcoal"
            >
              {/* Image with slow hover-panning */}
              <img
                src="/images/videoframe_9337.png"
                alt="Macro close-up of ring underside and setting"
                className="w-full h-full object-cover transition-transform duration-[4000ms] ease-out hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Inward overlay border */}
              <div className="absolute inset-4 border border-brand-gold/15 pointer-events-none" />

              {/* Gold coordinate accent badge */}
              <div className="absolute top-6 right-6 bg-brand-teal/80 backdrop-blur-sm px-4 py-2 border border-brand-gold/20 flex flex-col text-right">
                <span className="font-mono text-[7px] text-brand-gold tracking-[0.2em] uppercase">Macro Detail</span>
                <span className="font-serif italic text-[10px] text-[#F9F7F2] mt-0.5">Classic Underhalo</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
