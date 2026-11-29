"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Play } from "lucide-react";
import type { PhotoAsset, VideoAsset } from "@/types/assets";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { VideoModalPlayer } from "@/components/VideoModalPlayer";
import { VideoFallbackPoster } from "@/components/VideoFallbackPoster";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

interface SelectedWorksSectionProps {
  works: Array<PhotoAsset | VideoAsset>;
}

export function SelectedWorksSection({ works }: SelectedWorksSectionProps) {
  const reducedMotion = useReducedMotion();
  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const photoOnly = useMemo(
    () => works.filter((w): w is PhotoAsset => w.kind === "photo"),
    [works]
  );

  const handleOpenWork = (item: PhotoAsset | VideoAsset) => {
    if (item.kind === "video") {
      setActiveVideo(item);
    } else {
      const idx = photoOnly.findIndex((p) => p.id === item.id);
      setActivePhotoIdx(idx >= 0 ? idx : 0);
    }
  };

  return (
    <section
      id="selected-works"
      className="relative bg-[#08090D] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-[#3B82F6] uppercase">
              01 // Curated Portfolio
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              SELECTED WORKS
            </h2>
            <p className="mt-3 max-w-xl text-sm text-white/65 sm:text-base">
              A collection of creativity, imagination, and visual storytelling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/photos"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-white/85 uppercase transition hover:border-[#3B82F6] hover:text-white"
            >
              <span>All Photography</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#3B82F6]" />
            </Link>
            <Link
              href="/videos"
              className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#171B3A]/60 px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-white uppercase transition hover:border-[#8B5CF6] hover:bg-[#171B3A]"
            >
              <span>All Films</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#8B5CF6]" />
            </Link>
          </div>
        </div>

        {/* Editorial Grid */}
        {works.length === 0 ? (
          <div className="glass-panel mt-12 rounded-3xl p-12 text-center">
            <p className="font-display text-xl font-semibold text-white">
              Add photos or videos inside the <code className="text-[#93C5FD]">assets/</code> folder
            </p>
            <p className="mt-2 text-sm text-white/60">
              Your works will appear here automatically after running or restarting the server.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
            {works.slice(0, 6).map((item, idx) => {
              // Editorial asymmetric spans: 0 & 3 are wide 7-col, 1 & 2 are 5-col, 4 & 5 are 6-col
              const spanClass =
                idx === 0 || idx === 3
                  ? "md:col-span-7"
                  : idx === 1 || idx === 2
                  ? "md:col-span-5"
                  : "md:col-span-6";

              const posterSrc =
                item.kind === "photo" ? item.src : item.poster;
              const blurUrl =
                item.kind === "photo"
                  ? item.blurDataURL
                  : item.posterBlurDataURL;

              return (
                <motion.article
                  key={item.id}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 28 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.65,
                    delay: (idx % 2) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  data-cursor={item.kind === "video" ? "play" : "view"}
                  data-cursor-label={item.kind === "video" ? "PLAY" : "VIEW"}
                  onClick={() => handleOpenWork(item)}
                  className={`group relative flex min-h-[320px] cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]/25 p-5 sm:min-h-[360px] sm:p-6 ${spanClass}`}
                >
                  {/* Full-bleed background media */}
                  <div className="absolute inset-0 overflow-hidden">
                    {posterSrc ? (
                      <Image
                        src={posterSrc}
                        alt={item.title}
                        fill
                        placeholder={blurUrl ? "blur" : "empty"}
                        blurDataURL={blurUrl}
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    ) : (
                      <VideoFallbackPoster
                        title={item.title}
                        categoryLabel={item.categoryLabel}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/45 to-[#08090D]/20 opacity-90 transition-opacity duration-500 group-hover:opacity-95" />
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>

                  {/* Top Meta Badges */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/15 bg-[#08090D]/75 px-3.5 py-1 font-mono text-[10px] font-medium tracking-[0.2em] text-[#93C5FD] uppercase backdrop-blur-md">
                      {item.categoryLabel}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#08090D]/75 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[#3B82F6] group-hover:bg-gradient-to-r group-hover:from-[#3B82F6] group-hover:to-[#8B5CF6]">
                      {item.kind === "video" ? (
                        <Play className="ml-0.5 h-4 w-4 fill-white" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </span>
                  </div>

                  {/* Bottom Editorial Details */}
                  <div className="relative z-10 mt-14 flex flex-col gap-1.5">
                    <h3 className="font-display text-xl font-bold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="line-clamp-2 max-w-lg text-xs leading-relaxed text-white/75 sm:text-sm">
                      {item.description}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] text-[#93C5FD] uppercase opacity-85 transition group-hover:opacity-100">
                      <span>
                        {item.kind === "video"
                          ? "Watch Production"
                          : "Inspect Frame"}
                      </span>
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <PhotoLightbox
        photos={photoOnly}
        activeIndex={activePhotoIdx}
        onClose={() => setActivePhotoIdx(null)}
        onSelectIndex={setActivePhotoIdx}
      />
      <VideoModalPlayer
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </section>
  );
}
