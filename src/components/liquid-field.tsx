import { useEffect, useId } from "react";
import type { FieldMode } from "./field-mode";

export type { FieldMode };

type Props = { mode: FieldMode };

export function LiquidField({ mode }: Props) {
  const uid = useId().replace(/:/g, "");

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const onMove = (event: PointerEvent) => {
      root.style.setProperty("--px", String(event.clientX / window.innerWidth));
      root.style.setProperty("--py", String(event.clientY / window.innerHeight));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const freq = mode === "domain" ? "0.02" : mode === "synthesis" ? "0.028" : "0.011";
  const scale = mode === "domain" ? "8" : mode === "synthesis" ? "18" : "36";

  return (
    <div className={`orb orb-${mode}`} aria-hidden="true">
      <svg viewBox="0 0 800 800">
        <defs>
          <filter id={`${uid}-liquid`} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="3" seed="4" result="noise">
              <animate
                attributeName="baseFrequency"
                dur="14s"
                values="0.008;0.02;0.012;0.008"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={scale} xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <radialGradient id={`${uid}-core`} cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#f7f4ee" stopOpacity="0.95" />
            <stop offset="18%" stopColor="#d8fff6" stopOpacity="0.75" />
            <stop offset="46%" stopColor="#c4b5fd" stopOpacity="0.55" />
            <stop offset="78%" stopColor="#1a1428" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#050506" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4f1ea" />
            <stop offset="40%" stopColor="#99f6e4" />
            <stop offset="100%" stopColor="#c4b5fd" />
          </linearGradient>
        </defs>

        <g filter={`url(#${uid}-liquid)`}>
          <circle cx="400" cy="400" r="250" fill={`url(#${uid}-core)`} />
          <circle cx="400" cy="400" r="248" fill="none" stroke={`url(#${uid}-rim)`} strokeWidth="2.5" />
          {mode === "fluid" &&
            [0, 1, 2, 3, 4, 5].map((ring) => (
              <ellipse
                key={ring}
                cx="400"
                cy="400"
                rx={90 + ring * 28}
                ry={48 + ring * 16}
                fill="none"
                stroke={ring % 2 ? "#99f6e4" : "#f4f1ea"}
                strokeOpacity={0.55 - ring * 0.06}
                strokeWidth="1.2"
                transform={`rotate(${ring * 12} 400 400)`}
              />
            ))}
          {mode === "synthesis" &&
            Array.from({ length: 42 }, (_, i) => {
              const a = (i / 42) * Math.PI * 2;
              const rad = 70 + (i % 7) * 24;
              return (
                <circle
                  key={i}
                  cx={400 + Math.cos(a) * rad}
                  cy={400 + Math.sin(a * 1.3) * rad * 0.72}
                  r={i % 6 === 0 ? 5 : 2.2}
                  fill={i % 2 ? "#99f6e4" : "#f4f1ea"}
                  opacity={0.8}
                />
              );
            })}
          {mode === "domain" &&
            [70, 120, 180, 230].map((r, layer) => (
              <polygon
                key={r}
                points={Array.from({ length: 6 }, (_, i) => {
                  const a = -Math.PI / 2 + (i / 6) * Math.PI * 2 + layer * 0.18;
                  return `${400 + Math.cos(a) * r},${400 + Math.sin(a) * r}`;
                }).join(" ")}
                fill="none"
                stroke={layer % 2 ? "#99f6e4" : "#f4f1ea"}
                strokeWidth="1.4"
                opacity="0.8"
              />
            ))}
          <ellipse cx="330" cy="300" rx="70" ry="28" fill="#ffffff" opacity="0.45" transform="rotate(-28 330 300)" />
        </g>
      </svg>
    </div>
  );
}
