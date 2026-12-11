"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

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
      className="relative isolate w-full overflow-hidden min-h-[100svh] flex flex-col justify-end bg-[#0e0e0e] text-white"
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

      {/* ── Main 2-Column Hero Grid (Bottom-Aligned) ── */}
      <div
        style={{
          maxWidth: "1360px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "clamp(1.5rem, 5vw, 4rem)",
          paddingRight: "clamp(1.5rem, 5vw, 4rem)",
        }}
        className="w-full grid grid-cols-1 items-end gap-12 pt-28 pb-12 sm:pt-32 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-20"
      >
        {/* ── Bottom-Left Corner: Headline + Explore Work Button ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex min-w-0 flex-col items-start w-full pb-2"
        >
          {/* Primary 2-Line Editorial Headline (Instrument Serif) */}
          <h1
            id="hero-heading"
            className="font-serif text-[58px] sm:text-[74px] lg:text-[84px] xl:text-[96px] font-normal leading-[0.95] tracking-[-0.02em] text-[#f5f0e8] mb-8"
          >
            Architecture <br />
            <span className="italic bg-gradient-to-r from-[#f5f0e8] via-[#f2e3cc] to-[#c5a880] bg-clip-text text-transparent">
              perfected.
            </span>
          </h1>

          {/* Explore Work CTA Button */}
          <a
            href="#villas"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[13.5px] font-semibold text-[#111111] shadow-lg transition-all duration-200 hover:bg-[#f2e3cc] hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore Work</span>
            <ArrowRight className="h-4 w-4" />
          </a>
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
