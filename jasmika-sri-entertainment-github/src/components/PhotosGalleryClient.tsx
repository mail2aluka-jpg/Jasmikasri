"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, Images } from "lucide-react";
import type { PhotoAsset } from "@/types/assets";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

interface CategoryTab {
  slug: string;
  label: string;
  count: number;
}

interface PhotosGalleryClientProps {
  photos: PhotoAsset[];
  categories: CategoryTab[];
}

export function PhotosGalleryClient({
  photos,
  categories,
}: PhotosGalleryClientProps) {
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === "all") return photos;
    return photos.filter((p) => p.categorySlug === selectedCategory);
  }, [photos, selectedCategory]);

  const filterTabs = useMemo(() => {
    const nonEmpty = categories.filter((c) => c.count > 0);
    return [
      { slug: "all", label: "All", count: photos.length },
      ...nonEmpty,
    ];
  }, [categories, photos.length]);

  return (
    <section className="relative min-h-screen bg-[#08090D] pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),rgba(139,92,246,0.08)_48%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Page Heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs tracking-[0.28em] text-[#3B82F6] uppercase">
            Still Archive // {photos.length} Frames
          </p>
          <h1 className="mt-3 font-display text-[clamp(1.85rem,6vw,3.75rem)] font-extrabold tracking-[-0.02em] text-white">
            PHOTOGRAPHY
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
            Every photograph captures a moment. Every moment tells a story.
          </p>
        </motion.div>

        {/* Category Filter Tabs (only categories containing images) */}
        {photos.length > 0 && (
          <div
            role="tablist"
            aria-label="Photography categories"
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
                  onClick={() => {
                    setSelectedCategory(tab.slug);
                    setActiveIndex(null);
                  }}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "border border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="photo-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] shadow-[0_0_22px_rgba(59,130,246,0.4)]"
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

        {/* Masonry Gallery */}
        {filteredPhotos.length === 0 ? (
          <div className="glass-panel mt-14 flex flex-col items-center justify-center rounded-3xl p-14 text-center">
            <Images className="h-10 w-10 text-[#3B82F6]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-white">
              No photographs discovered yet
            </h2>
            <p className="mt-2 max-w-md text-sm text-white/60">
              Place JPG, PNG, WEBP, AVIF, or GIF files inside{" "}
              <code className="text-[#93C5FD]">assets/photos/&lt;category&gt;/</code>{" "}
              and they will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {filteredPhotos.map((photo, index) => (
              <motion.article
                key={photo.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveIndex(index)}
                data-cursor="view"
                data-cursor-label="VIEW"
                className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#171B3A]/25"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    width={photo.width}
                    height={photo.height}
                    placeholder={photo.blurDataURL ? "blur" : "empty"}
                    blurDataURL={photo.blurDataURL}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/90 via-[#08090D]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#08090D]/70 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                    <Eye className="h-4 w-4" />
                  </div>

                  <div className="absolute inset-x-5 bottom-5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="rounded-full border border-[#3B82F6]/40 bg-[#171B3A]/85 px-3 py-0.5 font-mono text-[10px] tracking-[0.2em] text-[#93C5FD] uppercase">
                      {photo.categoryLabel}
                    </span>
                    <h2 className="mt-2 font-display text-lg font-bold text-white">
                      {photo.title}
                    </h2>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <PhotoLightbox
        photos={filteredPhotos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={setActiveIndex}
      />
    </section>
  );
}
