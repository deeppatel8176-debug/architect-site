"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, MapPin, ArrowRight } from "lucide-react";
import { useStore } from "@/store/useStore";

interface HeroSlide {
  id: string;
  title: string;
  year: string;
  location: string;
  image: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "monolith-sanctuary",
    title: "The Monolith Sanctuary",
    year: "2026",
    location: "Surat & Kyoto",
    image: "/images/hero.png",
  },
  {
    id: "bespoke-living",
    title: "Bespoke Living Pavilion",
    year: "2025",
    location: "Ahmedabad",
    image: "/images/studio/project-interior-2.jpeg",
  },
  {
    id: "stone-atrium",
    title: "Minimalist Stone Atrium",
    year: "2025",
    location: "Mumbai",
    image: "/images/studio/project-interior-7.jpeg",
  },
  {
    id: "travertine-villa",
    title: "Timber & Travertine Villa",
    year: "2024",
    location: "Vadodara",
    image: "/images/studio/project-interior-3.jpeg",
  },
];

export default function HeroShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const setDetailsModalOpen = useStore((s) => s.setDetailsModalOpen);
  const activeSlide = HERO_SLIDES[activeIndex];

  // Gentle auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate w-full overflow-hidden min-h-[100svh] flex flex-col justify-center bg-[#0e0e0e] text-white"
    >
      {/* ── Full-Bleed Synced Background Image ── */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeSlide.id}
            src={activeSlide.image}
            alt=""
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
      </div>

      {/* ── Architectural Dark Gradient Overlays for Editorial Contrast ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#0a0a0a]/92 via-[#0a0a0a]/65 to-[#0a0a0a]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#0a0a0a]/60 via-transparent to-[#0a0a0a]/85"
      />

      {/* ── Main 2-Column Hero Grid ── */}
      <div
        style={{
          maxWidth: "1360px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "clamp(1.5rem, 5vw, 4rem)",
          paddingRight: "clamp(1.5rem, 5vw, 4rem)",
        }}
        className="w-full grid grid-cols-1 items-center gap-12 pt-28 pb-14 sm:pt-32 sm:pb-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20"
      >
        {/* ── Left Column: Badges, Headline, Copy, CTAs & Stats ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex min-w-0 flex-col items-start w-full max-w-[600px]"
        >
          {/* Top Glass Pill Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <span className="inline-flex items-center gap-2 rounded-lg border border-[#c5a880]/40 bg-[#c5a880]/15 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#e5c28a] backdrop-blur-md">
              <Award className="h-3.5 w-3.5 text-[#e5c28a]" />
              <span>Architecture Atelier</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-white/80 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-white/60" />
              <span>Surat · Ahmedabad · Mumbai</span>
            </span>
          </div>

          {/* Accent Eyebrow */}
          <p className="font-mono text-[11.5px] uppercase tracking-[0.28em] text-[#c5a880] mb-3 font-medium">
            Precision Built to Last
          </p>

          {/* Primary 2-Line Bold Headline */}
          <h1
            id="hero-heading"
            className="text-[46px] sm:text-[58px] lg:text-[64px] xl:text-[72px] font-bold leading-[1.04] tracking-[-0.035em] text-white mb-6"
          >
            Architecture. <br />
            <span className="bg-gradient-to-r from-white via-[#f2e3cc] to-[#c5a880] bg-clip-text text-transparent">
              Perfected.
            </span>
          </h1>

          {/* Concise Value Proposition */}
          <p className="text-[15.5px] sm:text-[16.5px] leading-[1.7] text-white/75 max-w-[48ch] mb-8 font-light">
            As a bespoke architectural &amp; interior design studio, we plan, sculpt, and realize monumental residences and serene private estates — crafted with timeless materials and uncompromising precision.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 mb-10">
            <button
              type="button"
              onClick={() => setDetailsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[13.5px] font-semibold text-[#111111] shadow-lg transition-all duration-200 hover:bg-[#f2e3cc] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.07] px-7 py-3.5 text-[13.5px] font-medium text-white backdrop-blur-md transition-all duration-200 hover:bg-white/15 hover:border-white/40 active:scale-[0.98]"
            >
              <span>Start a Project</span>
            </a>
          </div>

          {/* 3-Column Metrics Row (matching reference bottom-left) */}
          <div className="grid grid-cols-3 gap-6 sm:gap-10 pt-6 border-t border-white/15 w-full max-w-[500px]">
            <div>
              <div className="text-2xl sm:text-[28px] font-bold tracking-tight text-white">
                &lt; 1mm
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                Detailing Tolerance
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-[28px] font-bold tracking-tight text-white">
                100%
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                Bespoke Design
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-[28px] font-bold tracking-tight text-white">
                12+
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                Years of Craft
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Right Column: Featured Photo Card + Thumbnail Switcher ── */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full min-w-0 flex flex-col items-end"
        >
          {/* Main Rounded Photo Card */}
          <div className="relative w-full aspect-[16/10.5] overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide.id}
                src={activeSlide.image}
                alt={activeSlide.title}
                initial={{ opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-center"
              />
            </AnimatePresence>

            {/* Subtle Bottom Vignette inside Card */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

            {/* Bottom-Left Project Tag */}
            <div className="absolute bottom-3.5 left-3.5 rounded-lg border border-white/15 bg-black/65 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md">
              {activeSlide.title}
            </div>

            {/* Bottom-Right Year Tag */}
            <div className="absolute bottom-3.5 right-3.5 rounded-lg border border-white/15 bg-black/65 px-3 py-1.5 font-mono text-[11px] tracking-wider text-white/90 backdrop-blur-md">
              {activeSlide.year}
            </div>
          </div>

          {/* Thumbnail Selector Strip Below Card */}
          <div className="mt-4 flex items-center justify-end gap-2.5 sm:gap-3 w-full">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${slide.title}`}
                  className={`relative h-14 w-20 sm:h-16 sm:w-24 overflow-hidden rounded-xl border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "border-[#c5a880] ring-2 ring-[#c5a880]/60 opacity-100 scale-[1.03]"
                      : "border-white/20 opacity-60 hover:opacity-95 hover:border-white/40"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
