"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Loader2,
  Maximize,
  Minimize,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { VideoAsset } from "@/types/assets";

interface VideoModalPlayerProps {
  video: VideoAsset | null;
  onClose: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function VideoModalContent({
  video,
  onClose,
}: {
  video: VideoAsset;
  onClose: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = useCallback(async () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " ") {
        e.preventDefault();
        void togglePlay();
      }
    };

    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("fullscreenchange", handleFsChange);
    };
  }, [onClose, togglePlay]);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = videoRef.current;
    if (!el) return;
    const nextTime = Number(e.target.value);
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <motion.div
      key="video-modal"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#08090D]/95 p-4 backdrop-blur-2xl sm:p-8"
    >
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`relative flex w-full flex-col overflow-hidden border border-white/15 bg-[#08090D] shadow-[0_32px_96px_rgba(0,0,0,0.9)] ${
          isFullscreen
            ? "h-screen max-h-screen max-w-none rounded-none"
            : "max-h-[92vh] max-w-5xl rounded-3xl"
        }`}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-[#171B3A]/40 px-5 py-4 sm:px-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/15 px-3 py-0.5 font-mono text-[10px] tracking-[0.2em] text-[#93C5FD] uppercase">
                {video.categoryLabel}
              </span>
              {video.duration && (
                <span className="font-mono text-[11px] text-white/50">
                  {video.duration}
                </span>
              )}
            </div>
            <h2 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
              {video.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#3B82F6] hover:bg-[#171B3A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Video Stage */}
        <div
          className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black ${
            isFullscreen ? "h-full" : "aspect-video max-h-[64vh] w-full"
          }`}
        >
          <video
            ref={videoRef}
            key={video.id}
            src={video.src}
            poster={video.poster ?? undefined}
            preload="metadata"
            playsInline
            onClick={() => void togglePlay()}
            onLoadedMetadata={(e) => {
              const el = e.currentTarget;
              setDuration(el.duration || 0);
              setIsLoading(false);
            }}
            onWaiting={() => setIsLoading(true)}
            onCanPlay={() => setIsLoading(false)}
            onTimeUpdate={(e) =>
              setCurrentTime(e.currentTarget.currentTime || 0)
            }
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="h-full max-h-full w-full max-w-full cursor-pointer object-contain"
          />

          {isLoading && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
              <Loader2 className="h-9 w-9 animate-spin text-[#3B82F6]" />
            </div>
          )}

          {!isPlaying && !isLoading && (
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label="Play video"
              className="absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/35 cursor-pointer"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-gradient-to-br from-[#3B82F6]/90 to-[#8B5CF6]/90 text-white shadow-[0_0_40px_rgba(59,130,246,0.65)] transition-transform hover:scale-105">
                <Play className="ml-1 h-8 w-8 fill-white" />
              </span>
            </button>
          )}
        </div>

        {/* Custom Cinematic Controls */}
        <div className="flex shrink-0 flex-col gap-3 border-t border-white/10 bg-[#08090D] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] text-white/65">
              {formatSeconds(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.05}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek video timeline"
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-[#3B82F6]"
            />
            <span className="font-mono text-[11px] text-white/45">
              {formatSeconds(duration)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => void togglePlay()}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition hover:opacity-95 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-white" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-[#3B82F6] hover:text-white cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
            </div>

            <p className="hidden min-w-0 flex-1 truncate text-center text-xs text-white/60 lg:block">
              {video.description}
            </p>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="flex h-9 shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 font-mono text-[11px] tracking-wider text-white/80 uppercase transition hover:border-[#3B82F6] hover:text-white cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize className="h-3.5 w-3.5" />
                  <span>Exit</span>
                </>
              ) : (
                <>
                  <Maximize className="h-3.5 w-3.5" />
                  <span>Fullscreen</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function VideoModalPlayer({ video, onClose }: VideoModalPlayerProps) {
  return (
    <AnimatePresence>
      {video && <VideoModalContent key={video.id} video={video} onClose={onClose} />}
    </AnimatePresence>
  );
}
