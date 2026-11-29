import { Film } from "lucide-react";

interface VideoFallbackPosterProps {
  title: string;
  categoryLabel: string;
}

export function VideoFallbackPoster({
  title,
  categoryLabel,
}: VideoFallbackPosterProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#171B3A] via-[#0d1024] to-[#08090D] p-6 text-center">
      <div className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#3B82F6]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[#8B5CF6]/20 blur-3xl" />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#93C5FD]">
        <Film className="h-6 w-6" />
      </div>
      <span className="mt-4 font-mono text-[10px] tracking-[0.26em] text-[#93C5FD] uppercase">
        {categoryLabel}
      </span>
      <p className="mt-1.5 line-clamp-1 font-display text-base font-semibold text-white">
        {title}
      </p>
    </div>
  );
}
