"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Eye, Play } from "lucide-react";
import type { PhotoAsset, VideoAsset } from "@/types/assets";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { VideoModalPlayer } from "@/components/VideoModalPlayer";
import { VideoFallbackPoster } from "@/components/VideoFallbackPoster";
import {
  useIsLowPowerDevice,
  useReducedMotion,
} from "@/hooks/usePerformancePreferences";

gsap.registerPlugin(ScrollTrigger);

interface HorizontalShowcaseSectionProps {
  items: Array<PhotoAsset | VideoAsset>;
}

export function HorizontalShowcaseSection({
  items,
}: HorizontalShowcaseSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const lowPower = useIsLowPowerDevice();

  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const photoOnly = useMemo(
    () => items.filter((i): i is PhotoAsset => i.kind === "photo"),
    [items]
  );

  useEffect(() => {
    if (reducedMotion || lowPower || items.length < 2) return;
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 64);

      if (getScrollAmount() <= 40) return;

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [items.length, lowPower, reducedMotion]);

  if (items.length === 0) return null;

  const openItem = (item: PhotoAsset | VideoAsset) => {
    if (item.kind === "video") {
      setActiveVideo(item);
    } else {
      const idx = photoOnly.findIndex((p) => p.id === item.id);
      setActivePhotoIdx(idx >= 0 ? idx : 0);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#08090D] py-20 lg:py-24"
    >
      <div className="mx-auto mb-10 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-[#3B82F6] uppercase">
              03 // Motion Reel Strip
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              CREATIVE SHOWCASE
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-white/60 sm:text-sm">
            Scroll through frames and moving pictures curated straight from our
            studio archive.
          </p>
        </div>
      </div>

      {/* Horizontal Track */}
      <div
        ref={trackRef}
        className={`flex gap-6 px-5 sm:px-8 ${
          reducedMotion || lowPower
            ? "overflow-x-auto pb-4 snap-x snap-mandatory"
            : "w-max"
        }`}
      >
        {items.map((item, idx) => {
          const posterSrc = item.kind === "photo" ? item.src : item.poster;
          const blurUrl =
            item.kind === "photo" ? item.blurDataURL : item.posterBlurDataURL;

          return (
            <article
              key={item.id}
              onClick={() => openItem(item)}
              data-cursor={item.kind === "video" ? "play" : "view"}
              data-cursor-label={item.kind === "video" ? "PLAY" : "VIEW"}
              className="group relative w-[84vw] shrink-0 snap-center cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]/30 sm:w-[62vw] lg:w-[44vw]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {posterSrc ? (
                  <Image
                    src={posterSrc}
                    alt={item.title}
                    fill
                    placeholder={blurUrl ? "blur" : "empty"}
                    blurDataURL={blurUrl}
                    sizes="(max-width: 768px) 84vw, 44vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <VideoFallbackPoster
                    title={item.title}
                    categoryLabel={item.categoryLabel}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-[#08090D]/25 to-transparent" />

                <div className="absolute inset-x-6 top-5 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[0.22em] text-white/65">
                    FRAME // {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#08090D]/75 text-white backdrop-blur-md transition group-hover:border-[#8B5CF6] group-hover:bg-[#3B82F6]">
                    {item.kind === "video" ? (
                      <Play className="ml-0.5 h-4 w-4 fill-white" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </span>
                </div>

                <div className="absolute inset-x-6 bottom-6">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#93C5FD] uppercase">
                    {item.categoryLabel}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    {item.title}
                  </h3>
                </div>
              </div>
            </article>
          );
        })}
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
