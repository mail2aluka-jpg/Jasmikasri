"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Play, Sparkles } from "lucide-react";
import { HeroCanvasWrapper } from "@/components/HeroCanvasWrapper";
import { MagneticButton } from "@/components/MagneticButton";
import { SITE_CONFIG } from "@/data/site";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

interface HeroSectionProps {
  ambientBackdropSrc?: string | null;
}

export function HeroSection({ ambientBackdropSrc }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 18, y: ny * 12 });
  };

  const scrollToSelected = () => {
    const el = document.getElementById("selected-works");
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#08090D] pt-24 pb-20"
    >
      {/* Optional subtle cinematic image backdrop */}
      {ambientBackdropSrc && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
        >
          <Image
            src={ambientBackdropSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center scale-105 blur-[2px]"
            preload
          />
        </div>
      )}

      {/* Animated royal & hyacinth gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cinema-vignette"
      />
      <div
        aria-hidden="true"
        className="animate-glow-breathe pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[#3B82F6]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-glow-breathe pointer-events-none absolute right-[-60px] bottom-[-80px] h-[460px] w-[460px] rounded-full bg-[#8B5CF6]/18 blur-[130px]"
      />

      {/* Interactive 3D Cinema Film Reel & Floating Elements */}
      <HeroCanvasWrapper />

      {/* Subtle left-side scrim on desktop/mobile so hero copy never clashes with 3D glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#08090D]/80 via-[#08090D]/35 to-transparent lg:via-[#08090D]/15"
      />

      {/* Hero Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div
          style={{
            transform: reducedMotion
              ? undefined
              : `translate3d(${parallax.x * -0.45}px, ${parallax.y * -0.45}px, 0)`,
            transition: "transform 0.25s ease-out",
          }}
          className="max-w-full lg:max-w-[60%]"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/70 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
            <span className="font-mono text-[10px] font-medium tracking-[0.24em] text-[#DBEAFE] uppercase sm:text-[11px]">
              International Visual Production Studio
            </span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="font-display leading-[1.04] font-extrabold text-white"
          >
            <span className="block text-[clamp(2.1rem,6vw,4.35rem)] tracking-[-0.02em]">
              JASMIKA SRI
            </span>
            <span className="brand-gradient-text mt-1.5 block text-[clamp(1.2rem,2.6vw,2.35rem)] tracking-[0.06em]">
              ENTERTAINMENT
            </span>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-xl font-semibold tracking-tight text-white/95 sm:text-2xl md:text-3xl"
          >
            &ldquo;{SITE_CONFIG.tagline}&rdquo;
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {SITE_CONFIG.supportingText}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton onClick={scrollToSelected} variant="primary">
              <Play className="h-3.5 w-3.5 fill-white" />
              <span>EXPLORE OUR WORK</span>
            </MagneticButton>

            <MagneticButton href="/about" variant="secondary">
              <span>ABOUT US</span>
              <ArrowDownRight className="h-4 w-4 text-[#93C5FD]" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom Cinematic Timecode & Scroll Indicator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-10 mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <span className="font-mono text-[10px] tracking-[0.28em] text-white/45 uppercase">
          24 FPS // ANAMORPHIC ARCHIVE
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase">
            Scroll
          </span>
          <span className="block h-[1px] w-12 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />
        </div>
      </div>
    </section>
  );
}
