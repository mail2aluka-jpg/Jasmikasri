"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PhotoAsset } from "@/types/assets";

interface PhotoLightboxProps {
  photos: PhotoAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: PhotoLightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const current =
    activeIndex !== null && photos[activeIndex] ? photos[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onSelectIndex]);

  const goPrev = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % photos.length);
  };

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          key="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (Math.abs(delta) > 48) {
              if (delta < 0) goNext();
              else goPrev();
            }
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#08090D]/95 p-4 backdrop-blur-2xl sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[#3B82F6]/40 bg-[#171B3A]/80 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#93C5FD] uppercase">
                {current.categoryLabel}
              </span>
              <span className="font-mono text-xs text-white/55">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#3B82F6] hover:bg-[#171B3A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#08090D]/75 text-white backdrop-blur-md transition hover:border-[#3B82F6] hover:bg-[#171B3A] sm:left-4 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[74vh] w-full max-w-5xl items-center justify-center"
            >
              <Image
                src={current.src}
                alt={current.title}
                width={current.width}
                height={current.height}
                placeholder={current.blurDataURL ? "blur" : "empty"}
                blurDataURL={current.blurDataURL}
                sizes="95vw"
                className="max-h-[74vh] w-auto rounded-2xl border border-white/10 object-contain shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
                preload
              />
            </motion.div>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next photo"
                className="absolute right-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#08090D]/75 text-white backdrop-blur-md transition hover:border-[#3B82F6] hover:bg-[#171B3A] sm:right-4 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Caption Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-2 border-t border-white/10 pt-4 sm:flex-row sm:items-end"
          >
            <div>
              <h2 className="font-display text-lg font-bold text-white sm:text-xl">
                {current.title}
              </h2>
              <p className="mt-1 text-xs text-white/65 sm:text-sm">
                {current.description}
              </p>
            </div>
            <p className="font-mono text-[11px] tracking-widest text-white/45 uppercase">
              {current.width} &times; {current.height}px
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
