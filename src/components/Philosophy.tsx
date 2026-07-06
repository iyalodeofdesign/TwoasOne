/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { BRAND_PHILOSOPHY } from "../data";

export default function Philosophy() {
  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
  };

  const imageScaleVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section
      id="philosophy"
      className="relative py-24 lg:py-36 bg-brand-bone overflow-hidden px-10 lg:px-[120px]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Philosophy Text (occupies left side columns, leaving plenty of empty space) */}
          <div className="lg:col-span-6 flex flex-col justify-center pr-0 lg:pr-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10% 0px" }}
              variants={fadeInUpVariants}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3 text-brand-gold">
                <span className="text-[10px] font-sans font-light tracking-[0.4em] uppercase">
                  {BRAND_PHILOSOPHY.subheading}
                </span>
                <span className="h-[1px] w-8 bg-brand-gold/50" />
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-teal tracking-[0.05em] leading-tight">
                {BRAND_PHILOSOPHY.heading}
              </h2>

              <p className="font-serif italic text-lg text-brand-charcoal/80 leading-relaxed max-w-xl border-l border-brand-gold/30 pl-4 py-1">
                &ldquo;{BRAND_PHILOSOPHY.quote}&rdquo;
              </p>

              <div className="space-y-4 font-sans text-xs lg:text-sm font-light text-brand-charcoal/70 leading-relaxed tracking-wider max-w-lg pt-4">
                <p>{BRAND_PHILOSOPHY.paragraph1}</p>
                <p>{BRAND_PHILOSOPHY.paragraph2}</p>
              </div>

              <div className="pt-6">
                <a
                  href="#bespoke"
                  className="inline-flex items-center space-x-3 text-[10px] font-sans font-light tracking-[0.3em] uppercase text-brand-teal pb-1 border-b border-brand-teal/20 hover:border-brand-gold hover:text-brand-gold transition-colors duration-500 ease-in-out"
                >
                  Request A Bespoke Consultation
                </a>
              </div>
            </motion.div>
          </div>

          {/* Asymmetrical Vertical Offset Image (occupies right columns, with 60% total visual white space around it) */}
          <div className="lg:col-span-5 lg:col-start-8 mt-12 lg:mt-0 flex justify-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10% 0px" }}
              variants={imageScaleVariants}
              className="relative w-full max-w-[380px] aspect-[3/4]"
            >
              {/* Outer decorative gold frame slightly offset behind the image for that editorial look */}
              <div className="absolute -inset-4 border border-brand-gold/25 translate-x-2 translate-y-4 pointer-events-none z-0" />
              
              {/* Main philosophy image */}
              <div className="relative w-full h-full overflow-hidden z-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] bg-brand-bone/50 border border-brand-gold/10">
                <img
                  src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop"
                  alt="Fine artisanal jewelry detailing"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Minimalist floating tag */}
              <div className="absolute -bottom-6 -left-6 z-20 bg-[#0B3D3D] text-[#F9F7F2] p-4 text-left shadow-[0_10px_30px_rgba(0,0,0,0.1)] hidden sm:block border border-brand-gold/15">
                <p className="font-serif italic text-xs tracking-wide">Handmade in Montreal</p>
                <p className="font-mono text-[8px] text-brand-gold tracking-[0.2em] uppercase mt-1">Certified Ethics</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
