"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/usePerformancePreferences";

function subscribePointer(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

const getFinePointerSnapshot = () =>
  window.matchMedia("(pointer: fine)").matches;
const getServerPointerFalse = () => false;

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribePointer,
    getFinePointerSnapshot,
    getServerPointerFalse
  );
  const enabled = finePointer && !reducedMotion;

  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 360, mass: 0.35 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 360, mass: 0.35 });
  const glowX = useSpring(mouseX, { damping: 42, stiffness: 140, mass: 0.8 });
  const glowY = useSpring(mouseY, { damping: 42, stiffness: 140, mass: 0.8 });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorZone) {
        setCursorLabel(
          cursorZone.getAttribute("data-cursor-label") ||
            cursorZone.getAttribute("data-cursor")
        );
        setIsHoveringInteractive(true);
        return;
      }

      const interactive = target?.closest("a, button, [role='button']");
      setIsHoveringInteractive(Boolean(interactive));
      setCursorLabel(null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Subtle mouse-following ambient studio light */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none fixed top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.11)_0%,rgba(139,92,246,0.06)_40%,transparent_72%)] blur-xl" />
      </motion.div>

      {/* Precision custom cursor ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY }}
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
      >
        <motion.div
          animate={{
            width: cursorLabel ? 76 : isHoveringInteractive ? 44 : 24,
            height: cursorLabel ? 76 : isHoveringInteractive ? 44 : 24,
            borderColor: cursorLabel
              ? "rgba(139, 92, 246, 0.9)"
              : isHoveringInteractive
              ? "rgba(59, 130, 246, 0.85)"
              : "rgba(255, 255, 255, 0.45)",
            backgroundColor: cursorLabel
              ? "rgba(23, 27, 58, 0.78)"
              : "rgba(59, 130, 246, 0.05)",
          }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center rounded-full border backdrop-blur-sm"
        >
          {cursorLabel ? (
            <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-white uppercase">
              {cursorLabel}
            </span>
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
