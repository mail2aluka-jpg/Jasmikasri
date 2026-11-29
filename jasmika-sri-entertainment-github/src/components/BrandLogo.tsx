import Image from "next/image";
import Link from "next/link";
import { getBranding } from "@/lib/assets";
import { SITE_CONFIG } from "@/data/site";

interface BrandLogoProps {
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function BrandLogo({
  showWordmark = true,
  size = "md",
  href = "/",
}: BrandLogoProps) {
  const branding = getBranding();
  const dim = size === "sm" ? 34 : size === "lg" ? 56 : 42;

  const content = (
    <span className="group inline-flex items-center gap-3 select-none">
      <span
        className="relative flex items-center justify-center rounded-full border border-white/15 bg-[#171B3A]/60 p-1 shadow-[0_0_24px_rgba(59,130,246,0.28)] transition-all duration-300 group-hover:border-[#3B82F6]/60 group-hover:shadow-[0_0_32px_rgba(139,92,246,0.45)]"
        style={{ width: dim, height: dim }}
      >
        {branding.logo ? (
          <Image
            src={branding.logo}
            alt={`${SITE_CONFIG.brandName} logo`}
            width={dim - 6}
            height={dim - 6}
            className="h-full w-full rounded-full object-contain"
            preload={size !== "lg"}
          />
        ) : (
          <span className="font-display text-sm font-bold tracking-wider text-white">
            JS
          </span>
        )}
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-sm font-bold tracking-[0.18em] text-white sm:text-base">
            JASMIKA SRI
          </span>
          <span className="mt-1 font-mono text-[9px] tracking-[0.34em] text-[#93C5FD]/85 uppercase sm:text-[10px]">
            ENTERTAINMENT
          </span>
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} aria-label={SITE_CONFIG.brandName} className="inline-flex">
      {content}
    </Link>
  );
}
