"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

interface NavbarProps {
  logoSrc: string | null;
}

export function Navbar({ logoSrc }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-[#08090D]/80 py-3.5 shadow-[0_10px_40px_rgba(8,9,13,0.75)] backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-[#08090D]/75 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Left: Official Studio Brand Logo */}
          <Link
            href="/"
            aria-label={SITE_CONFIG.brandName}
            className="group inline-flex items-center gap-3"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/70 p-1 shadow-[0_0_24px_rgba(59,130,246,0.28)] transition-all duration-300 group-hover:border-[#3B82F6]/70 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.45)]">
              {logoSrc ? (
                <Image
                  src={logoSrc}
                  alt={`${SITE_CONFIG.brandName} logo`}
                  width={34}
                  height={34}
                  className="h-full w-full rounded-full object-contain"
                  preload
                />
              ) : (
                <span className="font-display text-xs font-bold text-white">
                  JS
                </span>
              )}
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-[0.18em] text-white sm:text-[15px]">
                JASMIKA SRI
              </span>
              <span className="mt-1 font-mono text-[9px] tracking-[0.34em] text-[#93C5FD]/85 uppercase">
                ENTERTAINMENT
              </span>
            </span>
          </Link>

          {/* Right: Desktop Navigation with Animated Pill Indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#171B3A]/35 p-1.5 backdrop-blur-lg md:flex"
          >
            {SITE_CONFIG.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-5 py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] shadow-[0_0_22px_rgba(59,130,246,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/60 text-white backdrop-blur-md transition hover:border-[#3B82F6] md:hidden cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#08090D]/98 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.18),transparent_48%)]" />

            <nav aria-label="Mobile Navigation" className="relative z-10 flex flex-col gap-3">
              {SITE_CONFIG.navItems.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + idx * 0.07, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl font-bold tracking-wide transition ${
                        isActive ? "text-white" : "text-white/60 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-mono text-xs text-[#3B82F6]">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight
                        className={`h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                          isActive ? "text-[#8B5CF6]" : "text-white/30"
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="relative z-10 border-t border-white/10 pt-6">
              <p className="font-mono text-[11px] tracking-[0.25em] text-[#93C5FD] uppercase">
                {SITE_CONFIG.tagline}
              </p>
              <p className="mt-2 text-xs text-white/55">
                {SITE_CONFIG.supportingText}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
