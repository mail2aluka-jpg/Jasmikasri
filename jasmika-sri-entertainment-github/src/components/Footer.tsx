"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { SocialIcon } from "@/components/SocialIcon";
import { ABOUT_DATA, SITE_CONFIG } from "@/data/site";

interface FooterProps {
  logoSrc: string | null;
}

export function Footer({ logoSrc }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#08090D] text-white">
      {/* Top gradient hairline */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#3B82F6]/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/70 p-1.5 shadow-[0_0_24px_rgba(59,130,246,0.28)]">
                {logoSrc ? (
                  <Image
                    src={logoSrc}
                    alt={`${SITE_CONFIG.brandName} logo`}
                    width={40}
                    height={40}
                    className="h-full w-full rounded-full object-contain"
                  />
                ) : (
                  <span className="font-display text-sm font-bold">JS</span>
                )}
              </span>
              <div>
                <p className="font-display text-base font-bold tracking-[0.18em] text-white">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.25em] text-[#93C5FD]/80 uppercase">
                  Visual Production Studio
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/65">
              {SITE_CONFIG.tagline} {SITE_CONFIG.supportingText}
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {ABOUT_DATA.contact.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.name}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#171B3A]/40 px-4 py-2 text-xs text-white/75 transition hover:border-[#3B82F6]/60 hover:bg-[#171B3A]/80 hover:text-white"
                >
                  <SocialIcon
                    name={social.name}
                    className="h-3.5 w-3.5 text-[#3B82F6]"
                  />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-[0.25em] text-[#93C5FD] uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-[0.25em] text-[#93C5FD] uppercase">
              Studio Inquiries
            </h3>
            <div className="mt-5 space-y-3.5 text-sm text-white/70">
              <a
                href={`mailto:${ABOUT_DATA.contact.email}`}
                className="flex items-center gap-3 transition hover:text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#171B3A]/60 text-[#3B82F6]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="break-all">{ABOUT_DATA.contact.emailLabel}</span>
              </a>
              <a
                href={ABOUT_DATA.contact.phoneHref}
                className="flex items-center gap-3 transition hover:text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#171B3A]/60 text-[#8B5CF6]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>{ABOUT_DATA.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/45">
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All
            rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171B3A]/50 px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-white/80 uppercase transition hover:border-[#3B82F6] hover:text-white cursor-pointer"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#3B82F6] transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
