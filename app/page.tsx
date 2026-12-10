"use client";

import ShowcaseHeader from "@/components/ui/ShowcaseHeader";
import HeroShowcaseSection from "@/components/sections/HeroShowcaseSection";
import VillaCoverflowSection from "@/components/sections/VillaCoverflowSection";
import AboutStudioSection from "@/components/sections/AboutStudioSection";
import ArchitecturalStandardsSection from "@/components/sections/ArchitecturalStandardsSection";
import DesignProcessSection from "@/components/sections/DesignProcessSection";
import PanoramicSpreadHero from "@/components/ui/panoramic-spread-hero";
import InteriorGallerySection from "@/components/sections/InteriorGallerySection";
import { TestimonialsSection } from "@/components/ui/testimonial-v2";
import FAQSection from "@/components/sections/FAQSection";
import StartProjectSection from "@/components/sections/StartProjectSection";
import GlobalFooter from "@/components/ui/GlobalFooter";
import VillaDetailsModal from "@/components/ui/VillaDetailsModal";
import SiddhatvaPreloader from "@/components/ui/SiddhatvaPreloader";

export default function Home() {
  return (
    <div className="relative w-full min-h-screen bg-[#f5f4f2] text-[#111111] selection:bg-[#111111] selection:text-[#f5f4f2]">
      {/* ── 00 — SIDDHATVA ARCHITECTURE 3-SECOND LOGO PRELOADER ── */}
      <SiddhatvaPreloader />

      {/* ── Fixed Top Header Navigation ── */}
      <ShowcaseHeader />

      {/* ── 01 — HERO SECTION: Full-Bleed Architectural Photo & Thumbnail Showcase ── */}
      <HeroShowcaseSection />

      {/* ── 02 — CURATED ESTATES & ARCHITECTURAL PORTFOLIO ── */}
      <VillaCoverflowSection />

      {/* ── 03 — ABOUT SIDDHATVA DESIGN & MANIFESTO ── */}
      <AboutStudioSection />

      {/* ── 04 — ARCHITECTURE & INTERIOR SERVICES ── */}
      <ArchitecturalStandardsSection />

      {/* ── 05 — ARCHITECTURAL DESIGN METHODOLOGY & PROCESS ── */}
      <DesignProcessSection />

      {/* ── 06 — PANORAMIC SPREAD: 3D Curated Space Exhibition ── */}
      <PanoramicSpreadHero />

      {/* ── 07 — VISUAL ARCHIVE & INTERIOR GALLERY (With Lightbox) ── */}
      <InteriorGallerySection />

      {/* ── 08 — PATRON IMPRESSIONS & TESTIMONIALS ── */}
      <TestimonialsSection />

      {/* ── 09 — FREQUENTLY ASKED QUESTIONS ACCORDION ── */}
      <FAQSection />

      {/* ── 10 — START A PROJECT: Detailed Lead Generation Form ── */}
      <StartProjectSection />

      {/* ── 11 — GLOBAL REFINED FOOTER ── */}
      <div className="relative z-30">
        <GlobalFooter />
      </div>

      {/* ── GLOBAL ARCHITECTURAL DOSSIER MODAL ── */}
      <VillaDetailsModal />
    </div>
  );
}