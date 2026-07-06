/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import CollectionGallery from "./components/CollectionGallery";
import HiddenDetail from "./components/HiddenDetail";
import ConsultationForm from "./components/ConsultationForm";
import SocialCarousel from "./components/SocialCarousel";
import Footer from "./components/Footer";
import { RingProduct } from "./types";

export default function App() {
  const [selectedRing, setSelectedRing] = useState<RingProduct | null>(null);
  const [consultationCount, setConsultationCount] = useState(0);
  const [showInquiriesHistory, setShowInquiriesHistory] = useState(false);

  // Sync count of consultations from localStorage
  const reloadConsultationCount = () => {
    const saved = localStorage.getItem("two_as_one_consultations");
    if (saved) {
      try {
        const list = JSON.parse(saved);
        if (Array.isArray(list)) {
          setConsultationCount(list.length);
        }
      } catch (e) {
        console.error("Error loading consultation list", e);
      }
    } else {
      setConsultationCount(0);
    }
  };

  useEffect(() => {
    reloadConsultationCount();
  }, []);

  return (
    <div className="relative min-h-screen bg-brand-bone text-brand-charcoal overflow-x-hidden selection:bg-brand-gold/30 selection:text-brand-teal">
      
      {/* Sticky Header */}
      <Header
        consultationCount={consultationCount}
        onOpenConsultations={() => setShowInquiriesHistory(true)}
      />

      {/* Hero Section */}
      <Hero />

      {/* Philosophy Section */}
      <Philosophy />

      {/* Collections Gallery Section */}
      <CollectionGallery
        onSelectRing={(ring) => setSelectedRing(ring)}
      />

      {/* Hidden Detail Section */}
      <HiddenDetail />

      {/* Consultation & Bespoke Form Section */}
      <ConsultationForm
        selectedRing={selectedRing}
        onClearSelectedRing={() => setSelectedRing(null)}
        onSubmissionSuccess={() => {
          reloadConsultationCount();
          // Open history drawer after a delay to show submission
          setTimeout(() => {
            setShowInquiriesHistory(true);
          }, 4500);
        }}
        showHistory={showInquiriesHistory}
        onCloseHistory={() => setShowInquiriesHistory(false)}
      />

      {/* Social / Editorial B&W Carousel */}
      <SocialCarousel />

      {/* Minimalist Charcoal Footer */}
      <Footer />

    </div>
  );
}

