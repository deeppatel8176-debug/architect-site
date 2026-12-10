"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SiddhatvaLogo from "@/components/ui/SiddhatvaLogo";

interface SiddhatvaPreloaderProps {
  onComplete?: () => void;
}

export default function SiddhatvaPreloader({ onComplete }: SiddhatvaPreloaderProps) {
  const [phase, setPhase] = useState<"loading" | "expanding" | "done">("loading");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Lock scroll during preloader
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = 3000; // 3 seconds loading phase
    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("expanding");
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (phase !== "expanding") return;

    // Restore scroll as main site opens
    document.body.style.overflow = "";

    const timer = setTimeout(() => {
      setPhase("done");
      onComplete?.();
    }, 850);

    return () => clearTimeout(timer);
  }, [phase, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="siddhatva-preloader"
          initial={{ opacity: 1 }}
          animate={{
            opacity: phase === "expanding" ? 0 : 1,
          }}
          transition={{
            duration: phase === "expanding" ? 0.75 : 0.3,
            delay: phase === "expanding" ? 0.15 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden bg-[#f5f4f2] select-none ${
            phase === "expanding" ? "pointer-events-none" : ""
          }`}
          aria-label="Loading Siddhatva Architecture"
          role="status"
        >
          {/* Subtle Stone Texture & Architectural Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-35"
          >
            <img
              alt=""
              src="/textures/cleanstone.jpg"
              className="-scale-x-100 h-full w-full object-cover mix-blend-multiply"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-30 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:40px_40px]"
          />

          {/* Centerpiece Logo + Progress */}
          <div className="relative flex flex-col items-center justify-center">
            {/* Siddhatva Architecture Monogram Logo — scales up big on reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.82 }}
              animate={
                phase === "expanding"
                  ? {
                      scale: 22,
                      opacity: 0,
                    }
                  : {
                      opacity: 1,
                      scale: 1,
                    }
              }
              transition={
                phase === "expanding"
                  ? {
                      duration: 0.85,
                      ease: [0.76, 0, 0.24, 1],
                    }
                  : {
                      duration: 0.65,
                      ease: [0.16, 1, 0.3, 1],
                    }
              }
              className="relative flex h-24 w-24 items-center justify-center rounded-[22px] bg-[#111111] text-white shadow-[0_20px_50px_-12px_rgba(17,17,17,0.3)] ring-1 ring-black/10 will-change-transform"
            >
              <SiddhatvaLogo size={60} strokeWidth={4} />
            </motion.div>

            {/* Brand Title + 3-Second Loading Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={
                phase === "expanding"
                  ? { opacity: 0, y: -8 }
                  : { opacity: 1, y: 0 }
              }
              transition={{ duration: phase === "expanding" ? 0.22 : 0.55, delay: phase === "expanding" ? 0 : 0.15 }}
              className="mt-7 flex flex-col items-center text-center"
            >
              <span className="font-serif text-xl sm:text-2xl font-light tracking-[0.22em] uppercase text-[#111111]">
                Siddhatva Architecture
              </span>

              {/* Sleek 3s Progress Track */}
              <div className="mt-5 h-[2px] w-48 overflow-hidden rounded-full bg-black/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#111111] via-[#c5a880] to-[#111111] transition-[width] duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <span className="mt-2.5 font-mono text-[11px] tracking-[0.25em] text-neutral-500">
                {progress}%
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
