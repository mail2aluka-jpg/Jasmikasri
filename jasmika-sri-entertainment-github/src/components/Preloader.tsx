"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

interface PreloaderProps {
  logoSrc: string | null;
}

export function Preloader({ logoSrc }: PreloaderProps) {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    try {
      const seen = sessionStorage.getItem("jse_intro_seen");
      if (seen) return;
      sessionStorage.setItem("jse_intro_seen", "1");
    } catch {
      // ignore storage access issues
    }

    const showFrame = window.requestAnimationFrame(() => {
      setVisible(true);
    });
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1450);

    return () => {
      window.cancelAnimationFrame(showFrame);
      window.clearTimeout(hideTimer);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="studio-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090D] px-6 text-center"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18)_0%,rgba(139,92,246,0.1)_30%,transparent_68%)]" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/70 p-3 shadow-[0_0_50px_rgba(59,130,246,0.35)]"
          >
            {logoSrc ? (
              <Image
                src={logoSrc}
                alt={SITE_CONFIG.brandName}
                width={76}
                height={76}
                className="h-full w-full object-contain"
                preload
              />
            ) : (
              <span className="font-display text-2xl font-bold text-white">
                JS
              </span>
            )}
            <motion.span
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, ease: "linear", repeat: Infinity }}
              className="pointer-events-none absolute -inset-1 rounded-full border border-transparent border-t-[#3B82F6] border-r-[#8B5CF6]/70"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            className="font-display text-lg font-bold tracking-[0.28em] text-white sm:text-xl"
          >
            {SITE_CONFIG.brandName}
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 h-[2px] w-44 origin-left rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]"
          />

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="mt-8 font-mono text-[10px] tracking-[0.28em] text-white/45 uppercase transition hover:text-white/80 cursor-pointer"
          >
            Enter Studio
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
