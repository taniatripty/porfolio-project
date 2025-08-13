import React from "react";

/**
 * Logo with animated conic-gradient ring.
 * Props:
 * - initial: string (e.g., "T")
 * - size: number (px)
 * - speed: string (CSS duration, e.g., "6s")
 */
export default function Logo({ initial = "T", size = 48, speed = "6s" }) {
  const ringThickness = 3; // px

  return (
    <div
      className="relative inline-grid place-items-center select-none"
      aria-label={`${initial} logo`}
      style={{ width: size, height: size }}
    >
      {/* Animated conic-gradient ring (masked to show only the border) */}
      <span
        aria-hidden
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, #22d3ee, #3b82f6, #8b5cf6, #22d3ee)",
          animation: `spin ${speed} linear infinite, hue 8s linear infinite`,
          WebkitMask: `radial-gradient(farthest-side, transparent calc(100% - ${ringThickness}px), #000 0)`,
          mask: `radial-gradient(farthest-side, transparent calc(100% - ${ringThickness}px), #000 0)`,
        }}
      />

      {/* Inner circle (background of the badge) */}
      <span
        aria-hidden
        className="absolute rounded-full"
        style={{
          inset: ringThickness,
          background:
            "radial-gradient(120% 120% at 30% 20%, rgba(59,130,246,.25), rgba(2,6,23,.9) 55%)",
          backdropFilter: "blur(2px)",
        }}
      />

      {/* Soft glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute rounded-full blur"
        style={{
          inset: `-${ringThickness * 1.8}px`,
          background:
            "radial-gradient(closest-side, rgba(34,211,238,.35), transparent 70%)",
          opacity: 0.6,
          filter: "saturate(120%)",
        }}
      />

      {/* Initial letter */}
      <span
        className="relative z-10 font-extrabold tracking-wide"
        style={{
          fontSize: Math.max(14, Math.floor(size * 0.42)),
          color: "white",
          textShadow:
            "0 1px 2px rgba(0,0,0,.35), 0 0 16px rgba(59,130,246,.35)",
        }}
      >
        {initial.toUpperCase()}
      </span>

      {/* Local keyframes */}
      <style>{`
        @keyframes spin { 
          to { transform: rotate(360deg); } 
        }
        @keyframes hue {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
