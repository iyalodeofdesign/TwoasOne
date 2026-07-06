/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Check, ListFilter, Trash2, Calendar, FileText } from "lucide-react";
import { RingProduct, ConsultationSubmission } from "../types";

interface ConsultationFormProps {
  selectedRing: RingProduct | null;
  onClearSelectedRing: () => void;
  onSubmissionSuccess: () => void;
  showHistory: boolean;
  onCloseHistory: () => void;
}

export default function ConsultationForm({
  selectedRing,
  onClearSelectedRing,
  onSubmissionSuccess,
  showHistory,
  onCloseHistory
}: ConsultationFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [story, setStory] = useState("");
  const [submissions, setSubmissions] = useState<ConsultationSubmission[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("two_as_one_consultations");
    if (saved) {
      try {
        setSubmissions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse submissions history", e);
      }
    }
  }, []);

  // Autofill story suggestion if a ring is selected
  useEffect(() => {
    if (selectedRing) {
      setStory(
        `I am captivated by "${selectedRing.name}" from ${selectedRing.collection}. We would love to share our story of how we...`
      );
    }
  }, [selectedRing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !story) return;

    setIsSubmitting(true);

    // Simulate luxury animation lag
    setTimeout(() => {
      const newSubmission: ConsultationSubmission = {
        id: `consultation-${Date.now()}`,
        name,
        email,
        story,
        submittedAt: new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }),
        status: "pending"
      };

      const updated = [newSubmission, ...submissions];
      setSubmissions(updated);
      localStorage.setItem("two_as_one_consultations", JSON.stringify(updated));

      setIsSubmitting(false);
      setSuccess(true);
      onSubmissionSuccess();

      // Clear fields
      setName("");
      setEmail("");
      setStory("");
      onClearSelectedRing();

      // Clear success overlay after 6s
      setTimeout(() => setSuccess(false), 6000);
    }, 1500);
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your consultation inquiry history?")) {
      setSubmissions([]);
      localStorage.removeItem("two_as_one_consultations");
    }
  };

  return (
    <section
      id="bespoke"
      className="relative py-24 lg:py-36 bg-brand-bone overflow-hidden px-10 lg:px-[120px] border-y border-brand-gold/10"
    >
      <div className="max-w-3xl mx-auto text-center relative z-10">
        
        {/* Header Block */}
        <div className="space-y-4 mb-12">
          <div className="flex justify-center items-center space-x-2 text-brand-gold">
            <Sparkles className="w-4 h-4" />
            <span className="text-[10px] font-sans font-light tracking-[0.4em] uppercase">
              Bespoke Creations
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-teal tracking-[0.05em]">
            Begin Your Legacy
          </h2>

          <p className="font-sans text-xs text-brand-charcoal/60 tracking-wider max-w-lg mx-auto leading-relaxed">
            Every union is completely singular. We hand-sculpt bespoke rings engineered around your unique story of becoming. Share yours below to schedule a private gallery appointment.
          </p>
        </div>

        {/* Selected Ring Context Tag */}
        <AnimatePresence>
          {selectedRing && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 inline-flex items-center space-x-4 bg-brand-teal text-[#F9F7F2] py-2.5 px-5 border border-brand-gold/20 rounded-none text-xs tracking-widest uppercase shadow-md"
            >
              <span>Focus Design: <strong className="text-brand-gold font-normal">{selectedRing.name}</strong></span>
              <button
                onClick={onClearSelectedRing}
                className="text-brand-gold hover:text-brand-bone transition-colors font-mono pl-2 border-l border-brand-gold/20"
              >
                Clear
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The 3-Field Luxury Consultation Form */}
        <div className="relative bg-brand-bone/30 p-8 sm:p-12 border border-brand-gold/15 shadow-[0_20px_50px_rgba(0,0,0,0.015)] backdrop-blur-xs">
          
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            
            {/* Name Field */}
            <div className="flex flex-col space-y-1">
              <label htmlFor="name" className="text-[9px] font-sans tracking-[0.25em] uppercase text-brand-charcoal/60">
                Your Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="Charlotte Vane"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#F9F7F2]/80 border-b border-brand-gold/20 py-3.5 px-4 font-sans text-xs tracking-wider text-brand-charcoal focus:outline-none focus:border-brand-teal transition-colors duration-500 rounded-none placeholder:text-brand-charcoal/30"
              />
            </div>

            {/* Email Field */}
            <div className="flex flex-col space-y-1">
              <label htmlFor="email" className="text-[9px] font-sans tracking-[0.25em] uppercase text-brand-charcoal/60">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="charlotte@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#F9F7F2]/80 border-b border-brand-gold/20 py-3.5 px-4 font-sans text-xs tracking-wider text-brand-charcoal focus:outline-none focus:border-brand-teal transition-colors duration-500 rounded-none placeholder:text-brand-charcoal/30"
              />
            </div>

            {/* Story Field */}
            <div className="flex flex-col space-y-1">
              <label htmlFor="story" className="text-[9px] font-sans tracking-[0.25em] uppercase text-brand-charcoal/60">
                Your Story of Becoming
              </label>
              <textarea
                id="story"
                required
                rows={4}
                placeholder="Tell us about the separate paths that brought you together, your stylistic inspirations, or design ideas..."
                value={story}
                onChange={(e) => setStory(e.target.value)}
                className="w-full bg-[#F9F7F2]/80 border-b border-brand-gold/20 py-3.5 px-4 font-sans text-xs tracking-wider leading-relaxed text-brand-charcoal focus:outline-none focus:border-brand-teal transition-colors duration-500 rounded-none resize-none placeholder:text-brand-charcoal/30"
              />
            </div>

            {/* Form Actions */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#0B3D3D] hover:bg-[#165A5A] text-[#F9F7F2] font-sans text-xs font-light tracking-[0.3em] uppercase py-4 border border-[#0B3D3D] transition-all duration-700 ease-in-out cursor-pointer flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="inline-block animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-brand-bone"></span>
                    <span>Aligning Paths...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Submit Story & Request Appointment</span>
                  </>
                )}
              </button>
            </div>

          </form>

          {/* Success Overlay with animation */}
          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-brand-bone flex flex-col items-center justify-center p-8 text-center z-20 border border-brand-gold/30 shadow-inner"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 15 }}
                  className="w-16 h-16 rounded-full bg-brand-teal flex items-center justify-center text-brand-gold mb-6 border border-brand-gold/25"
                >
                  <Check className="w-6 h-6" />
                </motion.div>

                <h3 className="font-serif text-2xl font-light text-brand-teal tracking-wide mb-3">
                  Your Story is Received
                </h3>

                <p className="font-sans text-xs text-brand-charcoal/80 leading-relaxed tracking-wider max-w-md mx-auto mb-6">
                  Thank you for sharing your path. Our lead design artisan will review your submission and personally email you within 48 hours to schedule a bespoke consultation.
                </p>

                <button
                  onClick={() => setSuccess(false)}
                  className="text-xs font-sans font-light tracking-[0.2em] uppercase text-brand-gold hover:text-brand-teal transition-colors"
                >
                  View Form Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Inquiry History Drawer (Fully Functional Local State Persistence) */}
      <AnimatePresence>
        {showHistory && (
          <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-brand-charcoal/60 backdrop-blur-sm"
              onClick={onCloseHistory}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 120 }}
              className="relative w-full max-w-xl h-full bg-[#F9F7F2] shadow-2xl border-l border-brand-gold/20 flex flex-col z-10"
            >
              <div className="p-6 border-b border-brand-gold/15 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-brand-teal">
                  <FileText className="w-4 h-4" />
                  <span className="font-serif text-xl tracking-wide">Your Inquiries ({submissions.length})</span>
                </div>
                <div className="flex items-center space-x-4">
                  {submissions.length > 0 && (
                    <button
                      onClick={handleClearHistory}
                      className="text-brand-charcoal/50 hover:text-red-600 transition-colors p-1"
                      title="Clear History"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={onCloseHistory}
                    className="p-1.5 border border-brand-teal/10 hover:border-brand-gold text-brand-teal hover:text-brand-gold transition-all duration-300"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Inquiry List */}
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
                {submissions.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                    <div className="w-12 h-12 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-gold">
                      <FileText className="w-5 h-5 opacity-40" />
                    </div>
                    <p className="font-serif italic text-sm text-brand-charcoal/60">
                      No consultations drafted yet.
                    </p>
                    <p className="font-sans text-[10px] text-brand-charcoal/40 tracking-wider max-w-xs leading-relaxed">
                      Your submitted bespoke ring designs and narratives will be saved here in real-time.
                    </p>
                  </div>
                ) : (
                  submissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="p-5 bg-brand-bone border border-brand-gold/15 space-y-3 relative group shadow-sm"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-sans font-light text-[10px] text-brand-teal uppercase tracking-widest">
                          {sub.name}
                        </span>
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-[8px] px-2 py-0.5 bg-yellow-100 text-yellow-800 uppercase tracking-widest border border-yellow-200">
                            {sub.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 font-mono text-[8px] text-brand-charcoal/50">
                        <Calendar className="w-3 h-3 text-brand-gold" />
                        <span>{sub.submittedAt}</span>
                      </div>

                      <div className="border-t border-brand-gold/10 pt-2">
                        <p className="font-sans text-xs italic text-brand-charcoal/80 leading-relaxed pl-3 border-l-2 border-brand-gold/30">
                          &ldquo;{sub.story}&rdquo;
                        </p>
                      </div>

                      <div className="text-[9px] font-sans text-brand-charcoal/40 text-right">
                        Ref: {sub.id}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
