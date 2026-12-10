"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import Link from "next/link";
import SiddhatvaLogo from "@/components/ui/SiddhatvaLogo";

const NAVIGATION_COLUMNS = [
  {
    title: "Portfolio & Studio",
    links: [
      { label: "Featured Estates", href: "#villas" },
      { label: "Architecture Services", href: "#services" },
      { label: "Studio Manifesto", href: "#studio" },
      { label: "Visual Archive", href: "#gallery" },
      { label: "3D Space Exhibition", href: "#exhibition" },
      { label: "Design Process", href: "#process" },
    ],
  },
  {
    title: "Disciplines",
    links: [
      { label: "Residential Architecture", href: "#services" },
      { label: "Interior Architecture", href: "#services" },
      { label: "3D Spatial Visualization", href: "#services" },
      { label: "Renovation & Remodeling", href: "#services" },
      { label: "Site & Plot Consultation", href: "#services" },
    ],
  },
  {
    title: "Inquiries & Studio",
    links: [
      { label: "Start a Commission", href: "#contact" },
      { label: "Studio FAQ", href: "#faq" },
      { label: "Contact Atelier", href: "/contact" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

export default function FooterBlock() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    toast.success("Newsletter Subscription Confirmed", {
      description: `Updates from Siddhatva Design will be sent to ${email}.`,
    });
    setEmail("");
  }

  return (
    <footer
      className="relative w-full bg-[#f5f4f2] text-[#111111] font-sans overflow-hidden border-t border-black/[0.08]"
      style={{
        paddingTop: "5.5rem",
        paddingBottom: "4.5rem",
      }}
    >
      <Toaster />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full"
        style={{
          maxWidth: "1280px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "clamp(1.5rem, 5vw, 3.5rem)",
          paddingRight: "clamp(1.5rem, 5vw, 3.5rem)",
        }}
      >
        {/* Main Grid: Studio Statement & Newsletter on Left, Links on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-12 border-b border-black/[0.08]">
          {/* Left Column (5 cols): Logo, Statement & Newsletter */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
                <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-[8px] bg-[#111111] text-white shadow-2xs">
                  <SiddhatvaLogo size={22} strokeWidth={5} />
                </span>
                <span className="text-lg font-semibold tracking-[-0.03em] text-[#111111]">
                  siddhatva design
                </span>
              </Link>

              <p className="text-xs sm:text-sm leading-relaxed text-neutral-600 max-w-md">
                Contemporary architecture and spatial design studio specializing in bespoke luxury villas, residential interiors, and interactive 3D digital twins.
              </p>
            </div>

            {/* Studio Bulletin / Newsletter */}
            <div className="pt-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block mb-2 font-medium">
                Studio Journal & Architectural Releases
              </span>
              <form onSubmit={handleSubscribe} className="flex max-w-md gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 rounded-full border border-black/10 bg-white text-xs text-[#111111] focus:outline-none focus:border-black transition-colors"
                  style={{
                    paddingLeft: "18px",
                    paddingRight: "18px",
                    paddingTop: "10px",
                    paddingBottom: "10px",
                  }}
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors shrink-0 cursor-pointer"
                  style={{
                    paddingLeft: "22px",
                    paddingRight: "22px",
                    paddingTop: "10px",
                    paddingBottom: "10px",
                  }}
                >
                  Subscribe
                </button>
              </form>
              <p className="text-[10.5px] text-neutral-400 mt-1.5 font-mono">
                Curated quarterly updates. No promotional spam.
              </p>
            </div>
          </div>

          {/* Right Column (7 cols): Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {NAVIGATION_COLUMNS.map((col, idx) => (
              <div key={idx} className="space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block font-semibold">
                  {col.title}
                </span>
                <ul className="space-y-2 text-xs">
                  {col.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link
                        href={link.href}
                        className="text-neutral-600 hover:text-black transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Legal, Studio Location & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center gap-2 text-center sm:text-left">
            <span>© {new Date().getFullYear()} Siddhatva Design. All rights reserved.</span>
            <span className="hidden sm:inline">·</span>
            <span>Based in Gujarat, India · Engaging Private Clients Worldwide</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <a href="#villas" className="hover:text-black transition-colors">
              Estates
            </a>
            <a href="#contact" className="hover:text-black transition-colors">
              Inquire
            </a>
            <a href="#studio" className="hover:text-black transition-colors">
              Philosophy
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
