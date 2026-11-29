"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Camera,
  Film,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { ABOUT_DATA, SITE_CONFIG } from "@/data/site";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

interface AboutPageClientProps {
  logoSrc: string | null;
}

export function AboutPageClient({ logoSrc }: AboutPageClientProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative bg-[#08090D] pt-32 pb-24 sm:pt-40 sm:pb-32">
      {/* Ambient studio radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),rgba(139,92,246,0.1)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* A. About Me */}
        <section className="grid items-center gap-12 border-b border-white/10 pb-20 lg:grid-cols-12">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/35 bg-[#171B3A]/70 px-4 py-1.5 font-mono text-[11px] tracking-[0.22em] text-[#93C5FD] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#3B82F6]" />
              <span>About The Studio</span>
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              {ABOUT_DATA.heading}
            </h1>

            <p className="mt-4 font-display text-2xl font-bold text-[#93C5FD] sm:text-3xl">
              {ABOUT_DATA.namePlaceholder}
            </p>
            <p className="mt-1 font-mono text-xs tracking-[0.22em] text-white/50 uppercase">
              {ABOUT_DATA.roleLabel}
            </p>

            <div className="glass-panel mt-8 space-y-4 rounded-3xl p-6 sm:p-8">
              <p className="text-lg font-medium leading-relaxed text-white">
                {ABOUT_DATA.introPlaceholder}
              </p>
              <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                {ABOUT_DATA.journeyPlaceholder}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.65 }}
            className="lg:col-span-4"
          >
            <div className="glass-panel relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-3xl p-10 text-center">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2),rgba(139,92,246,0.1)_48%,transparent_72%)]" />
              {logoSrc ? (
                <Image
                  src={logoSrc}
                  alt={SITE_CONFIG.brandName}
                  width={180}
                  height={180}
                  className="relative z-10 h-36 w-36 object-contain drop-shadow-[0_0_32px_rgba(59,130,246,0.4)]"
                  preload
                />
              ) : (
                <Camera className="relative z-10 h-16 w-16 text-[#3B82F6]" />
              )}
              <p className="relative z-10 mt-6 font-display text-sm font-bold tracking-[0.24em] text-white uppercase">
                {SITE_CONFIG.brandName}
              </p>
              <p className="relative z-10 mt-2 font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase">
                Editable Profile via src/data/site.ts
              </p>
            </div>
          </motion.div>
        </section>

        {/* B. My Story */}
        <section className="border-b border-white/10 py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.28em] text-[#3B82F6] uppercase">
              01 // Narrative
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              MY STORY
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ABOUT_DATA.story.map((item, idx) => (
              <motion.div
                key={item.key}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ delay: (idx % 3) * 0.08, duration: 0.5 }}
                className="glass-panel rounded-3xl p-6"
              >
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#8B5CF6] uppercase">
                  {`0${idx + 1} // ${item.label}`}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {item.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {item.content}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* C. My Skills */}
        <section className="border-b border-white/10 py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.28em] text-[#8B5CF6] uppercase">
              02 // Craft &amp; Disciplines
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              MY SKILLS
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_DATA.skills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ delay: (idx % 4) * 0.06, duration: 0.5 }}
                whileHover={reducedMotion ? undefined : { y: -5 }}
                className="glass-panel group rounded-3xl p-6 transition-colors hover:border-[#3B82F6]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#93C5FD] uppercase">
                    {skill.level}
                  </span>
                  <Film className="h-4 w-4 text-[#8B5CF6]" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {skill.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/65">
                  {skill.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {skill.focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* D. My Experience */}
        <section className="border-b border-white/10 py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.28em] text-[#3B82F6] uppercase">
              03 // Timeline
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              MY EXPERIENCE
            </h2>
          </div>

          <div className="relative mt-12 space-y-8 border-l border-white/15 pl-6 sm:pl-10">
            {ABOUT_DATA.experience.map((exp, idx) => (
              <motion.div
                key={`${exp.organization}-${idx}`}
                initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="glass-panel relative rounded-3xl p-6 sm:p-8"
              >
                <span className="absolute top-8 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] shadow-[0_0_16px_rgba(59,130,246,0.7)] sm:-left-[47px]" />

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {exp.position}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#93C5FD]">
                      {exp.organization}
                    </p>
                  </div>
                  <span className="w-fit rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-xs text-white/75">
                    {exp.duration}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {exp.description}
                </p>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {exp.achievements.map((ach, aIdx) => (
                    <li
                      key={aIdx}
                      className="flex items-start gap-2 text-xs text-white/75"
                    >
                      <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* E. My Philosophy */}
        <section className="border-b border-white/10 py-20 text-center">
          <p className="font-mono text-xs tracking-[0.28em] text-[#8B5CF6] uppercase">
            04 // Philosophy
          </p>
          <blockquote className="mx-auto mt-6 max-w-4xl font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl">
            &ldquo;
            <span className="brand-gradient-text">
              {SITE_CONFIG.philosophyStatement}
            </span>
            &rdquo;
          </blockquote>
        </section>

        {/* F. Contact Me */}
        <section className="pt-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-[0.28em] text-[#3B82F6] uppercase">
                05 // Direct Channels
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                CONTACT ME
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
                Available for creative direction, cinema &amp; commercial
                productions, photography commissions, and visual storytelling
                collaborations.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <a
                href={`mailto:${ABOUT_DATA.contact.email}`}
                className="glass-panel group flex items-center justify-between rounded-2xl p-5 transition hover:border-[#3B82F6]/60"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#3B82F6]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                      Email
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white break-all">
                      {ABOUT_DATA.contact.emailLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:text-[#3B82F6]" />
              </a>

              <a
                href={ABOUT_DATA.contact.phoneHref}
                className="glass-panel group flex items-center justify-between rounded-2xl p-5 transition hover:border-[#8B5CF6]/60"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#8B5CF6]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                      Phone
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {ABOUT_DATA.contact.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:text-[#8B5CF6]" />
              </a>

              <div className="glass-panel flex items-center gap-4 rounded-2xl p-5 sm:col-span-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#93C5FD]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {ABOUT_DATA.contact.location}
                  </p>
                </div>
              </div>

              {ABOUT_DATA.contact.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glass-panel group flex items-center justify-between rounded-2xl p-5 transition hover:border-[#3B82F6]/60"
                >
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#93C5FD] uppercase">
                      {social.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {social.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
