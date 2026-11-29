"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Preloader } from "@/components/Preloader";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

interface StudioShellProps {
  logoSrc: string | null;
  children: React.ReactNode;
}

export function StudioShell({ logoSrc, children }: StudioShellProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  return (
    <SmoothScrollProvider>
      <Preloader logoSrc={logoSrc} />
      <CustomCursor />
      <div className="relative flex min-h-screen flex-col bg-[#08090D] text-white">
        <Navbar logoSrc={logoSrc} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={pathname}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            {children}
          </motion.main>
        </AnimatePresence>
        <Footer logoSrc={logoSrc} />
      </div>
    </SmoothScrollProvider>
  );
}
