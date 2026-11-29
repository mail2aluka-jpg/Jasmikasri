"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { SITE_CONFIG } from "@/data/site";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

export function BrandStatementSection() {
  const reducedMotion = useReducedMotion();
  const words = SITE_CONFIG.brandStatement.split(" ");

  return (
    <section className="relative overflow-hidden bg-[#08090D] py-28 sm:py-36">
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,27,58,0.85)_0%,rgba(8,9,13,1)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#3B82F6]/18 to-[#8B5CF6]/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs tracking-[0.3em] text-[#93C5FD] uppercase">
          04 // Studio Manifesto
        </p>

        <h2 className="mt-8 font-display text-3xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
          {words.map((word, idx) => {
            const isHighlight =
              word.includes("EXPERIENCES") || word.includes("CREATE");
            return (
              <motion.span
                key={`${word}-${idx}`}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`mr-[0.26em] inline-block ${
                  isHighlight ? "brand-gradient-text" : "text-white"
                }`}
              >
                {word}
              </motion.span>
            );
          })}
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
          Every frame, cut, and color grade is designed to linger long after the
          screen fades to black.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href="/videos" variant="primary">
            <span>WATCH FILMS &amp; VIDEOS</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="/photos" variant="secondary">
            <span>EXPLORE PHOTOGRAPHY</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
