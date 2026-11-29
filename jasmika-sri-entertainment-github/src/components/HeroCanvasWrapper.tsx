"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import {
  useIsLowPowerDevice,
  useReducedMotion,
} from "@/hooks/usePerformancePreferences";

const HeroScene3D = dynamic(() => import("@/components/HeroScene3D"), {
  ssr: false,
  loading: () => <StaticCinemaBackdrop />,
});

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticCinemaBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="animate-glow-breathe absolute top-1/4 right-[10%] h-[340px] w-[340px] rounded-full border border-[#3B82F6]/30 bg-[radial-gradient(circle,rgba(59,130,246,0.22),rgba(139,92,246,0.1)_48%,transparent_72%)] blur-2xl sm:h-[460px] sm:w-[460px]" />
      <div className="absolute top-1/2 right-[18%] h-56 w-56 -translate-y-1/2 rounded-full border border-[#8B5CF6]/25" />
    </div>
  );
}

export function HeroCanvasWrapper() {
  const reducedMotion = useReducedMotion();
  const lowPower = useIsLowPowerDevice();

  if (reducedMotion) {
    return <StaticCinemaBackdrop />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-auto absolute inset-0 z-0 opacity-90"
    >
      <WebGLErrorBoundary fallback={<StaticCinemaBackdrop />}>
        <HeroScene3D lowPower={lowPower} />
      </WebGLErrorBoundary>
    </div>
  );
}
