"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Camera,
  Clapperboard,
  Film,
  Layers,
  Megaphone,
  Scissors,
  Sparkles,
} from "lucide-react";
import { CREATIVE_SERVICES, type ServiceItem } from "@/data/site";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

const ICON_MAP: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Film,
  Camera,
  Clapperboard,
  Megaphone,
  Sparkles,
  BookOpen,
  Scissors,
  Layers,
};

export function ServicesSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#08090D] via-[#171B3A]/75 to-[#08090D] py-24 sm:py-32">
      {/* Ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14),rgba(139,92,246,0.08)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.28em] text-[#8B5CF6] uppercase">
            02 // Studio Capabilities
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            CREATIVE SERVICES
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
            Full-spectrum production, direction, and visual post-craft tailored
            for cinema, brands, and remarkable moments.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CREATIVE_SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: (index % 4) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reducedMotion ? undefined : { y: -6 }}
                className="glass-panel group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-colors duration-300 hover:border-[#3B82F6]/45"
              >
                <div className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#3B82F6]/15 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 text-white shadow-[0_0_24px_rgba(59,130,246,0.18)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5 text-[#93C5FD]" />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 h-[1px] w-full bg-gradient-to-r from-[#3B82F6]/40 via-[#8B5CF6]/30 to-transparent opacity-40 transition-opacity group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
