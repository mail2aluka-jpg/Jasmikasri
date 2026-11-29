"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Film, Play } from "lucide-react";
import type { VideoAsset } from "@/types/assets";
import { VideoModalPlayer } from "@/components/VideoModalPlayer";
import { VideoFallbackPoster } from "@/components/VideoFallbackPoster";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

interface CategoryTab {
  slug: string;
  label: string;
  count: number;
}

interface VideosGalleryClientProps {
  videos: VideoAsset[];
  categories: CategoryTab[];
}

export function VideosGalleryClient({
  videos,
  categories,
}: VideosGalleryClientProps) {
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "all") return videos;
    return videos.filter((v) => v.categorySlug === selectedCategory);
  }, [videos, selectedCategory]);

  const filterTabs = useMemo(() => {
    const nonEmpty = categories.filter((c) => c.count > 0);
    return [
      { slug: "all", label: "All", count: videos.length },
      ...nonEmpty,
    ];
  }, [categories, videos.length]);

  return (
    <section className="relative min-h-screen bg-[#08090D] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16),rgba(59,130,246,0.1)_48%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs tracking-[0.28em] text-[#8B5CF6] uppercase">
            Motion Archive // {videos.length} Productions
          </p>
          <h1 className="mt-3 font-display text-[clamp(1.85rem,5.5vw,3.75rem)] font-extrabold tracking-[-0.02em] text-white">
            OUR FILMS &amp; VIDEOS
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
            Stories in motion. Emotions in every frame.
          </p>
        </motion.div>

        {/* Video Category Filters */}
        {videos.length > 0 && (
          <div
            role="tablist"
            aria-label="Video categories"
            className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-8"
          >
            {filterTabs.map((tab) => {
              const isActive = selectedCategory === tab.slug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.slug)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "border border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="video-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] shadow-[0_0_22px_rgba(139,92,246,0.42)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{tab.label}</span>
                    <span className="font-mono text-[10px] opacity-75">
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Video Grid */}
        {filteredVideos.length === 0 ? (
          <div className="glass-panel mt-14 flex flex-col items-center justify-center rounded-3xl p-14 text-center">
            <Film className="h-10 w-10 text-[#8B5CF6]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white">
              No video productions discovered yet
            </h2>
            <p className="mt-2 max-w-md text-sm text-white/60">
              Place MP4, WEBM, or MOV files inside{" "}
              <code className="text-[#93C5FD]">assets/videos/&lt;category&gt;/</code>{" "}
              and they will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredVideos.map((video, idx) => (
              <motion.article
                key={video.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveVideo(video)}
                data-cursor="play"
                data-cursor-label="PLAY"
                className="group cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]/25 transition-colors duration-300 hover:border-[#3B82F6]/50"
              >
                {/* 16:9 Thumbnail Stage */}
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  {video.poster ? (
                    <Image
                      src={video.poster}
                      alt={video.title}
                      fill
                      placeholder={video.posterBlurDataURL ? "blur" : "empty"}
                      blurDataURL={video.posterBlurDataURL}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  ) : (
                    <VideoFallbackPoster
                      title={video.title}
                      categoryLabel={video.categoryLabel}
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/90 via-black/20 to-transparent" />

                  <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-[#08090D]/75 px-3.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#93C5FD] uppercase backdrop-blur-md">
                      {video.categoryLabel}
                    </span>

                    {video.duration && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#08090D]/75 px-3 py-1 font-mono text-[10px] text-white/80 backdrop-blur-md">
                        <Clock className="h-3 w-3 text-[#8B5CF6]" />
                        <span>{video.duration}</span>
                      </span>
                    )}
                  </div>

                  {/* Center Play Trigger */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-[#08090D]/65 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#3B82F6] group-hover:bg-gradient-to-br group-hover:from-[#3B82F6] group-hover:to-[#8B5CF6] group-hover:shadow-[0_0_36px_rgba(59,130,246,0.65)]">
                      <Play className="ml-0.5 h-6 w-6 fill-white" />
                    </span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-6">
                  <h2 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#93C5FD] sm:text-2xl">
                    {video.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/65">
                    {video.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <VideoModalPlayer
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </section>
  );
}
