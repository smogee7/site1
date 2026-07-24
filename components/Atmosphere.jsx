"use client";

import { useEffect, useState } from "react";

/**
 * Общая атмосфера поверх сайта: плёночное зерно, виньетка, пыль
 * и мелкий уличный мусор, который проносит по кадру.
 * Всё на CSS-анимациях (никакого rAF и состояния) и pointer-events: none.
 */

const DUST = Array.from({ length: 14 }, (_, i) => {
  const a = (i * 97) % 100;
  const b = (i * 53) % 100;
  const c = (i * 31) % 100;
  return {
    left: a,
    top: b,
    size: 1 + (c % 3),
    dur: 16 + (a % 16),
    delay: -(b % 20),
    opacity: 0.1 + (c % 30) / 200,
  };
});

/* мусор: обрывок афиши, билет, стикер, пакет, лист, чек */
const DEBRIS = [
  { kind: "poster", top: 16, dur: 27, delay: 2, scale: 1.1, path: "paperfly" },
  { kind: "ticket", top: 63, dur: 34, delay: 11, scale: 0.9, path: "paperfly" },
  { kind: "sticker", top: 38, dur: 24, delay: 19, scale: 0.8, path: "paperfly2" },
  { kind: "bag", top: 78, dur: 38, delay: 6, scale: 1.3, path: "paperfly2" },
  { kind: "leaf", top: 8, dur: 30, delay: 26, scale: 1, path: "paperfall" },
  { kind: "receipt", top: 48, dur: 31, delay: 33, scale: 0.95, path: "paperfly" },
];

export default function Atmosphere() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="atmo-layer pointer-events-none fixed inset-0 z-[80]" aria-hidden="true">
      <div className="absolute inset-0 vignette" />
      <div className={`grain-layer tex-noise ${on ? "" : "!animate-none"}`} />

      {on && (
        <div className="absolute inset-0 overflow-hidden">
          {DUST.map((d, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-bone"
              style={{
                left: `${d.left}%`,
                top: `${d.top}%`,
                width: d.size,
                height: d.size,
                opacity: d.opacity,
                animation: `dustfloat ${d.dur}s ease-in-out ${d.delay}s infinite`,
              }}
            />
          ))}

          {DEBRIS.map((p, i) => (
            <span
              key={i}
              className="absolute left-0"
              style={{
                top: `${p.top}%`,
                animation: `${p.path} ${p.dur}s linear ${p.delay}s infinite`,
              }}
            >
              <span
                className="block origin-center"
                style={{ transform: `scale(${p.scale})` }}
              >
                <Debris kind={p.kind} />
              </span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Debris({ kind }) {
  const common = { xmlns: "http://www.w3.org/2000/svg", opacity: 0.5 };

  if (kind === "poster")
    return (
      <svg width="34" height="42" viewBox="0 0 34 42" {...common}>
        <path
          d="M2 3 L28 1 L32 20 L26 41 L6 38 L9 22 Z"
          fill="#e9e4d6"
          opacity="0.85"
        />
        <path d="M8 10 h14 M8 16 h11 M8 22 h15" stroke="#101114" strokeWidth="1.6" />
        <path d="M10 30 h9" stroke="#d81f26" strokeWidth="2.4" />
      </svg>
    );

  if (kind === "ticket")
    return (
      <svg width="40" height="18" viewBox="0 0 40 18" {...common}>
        <rect x="0.5" y="0.5" width="39" height="17" rx="1.5" fill="#cfc7b2" />
        <circle cx="9" cy="9" r="1.6" fill="#101114" opacity="0.55" />
        <circle cx="14" cy="9" r="1.6" fill="#101114" opacity="0.55" />
        <path d="M20 4 h15 M20 9 h13 M20 14 h9" stroke="#101114" strokeWidth="1.2" opacity="0.6" />
      </svg>
    );

  if (kind === "sticker")
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" {...common}>
        <rect x="1" y="1" width="24" height="24" fill="#c8ff23" />
        <text
          x="13"
          y="18"
          textAnchor="middle"
          fontSize="13"
          fontWeight="900"
          fill="#050506"
          fontFamily="Impact, sans-serif"
        >
          4У
        </text>
      </svg>
    );

  if (kind === "bag")
    return (
      <svg width="44" height="38" viewBox="0 0 44 38" {...common}>
        <path
          d="M6 12 C 12 2, 20 8, 26 3 C 34 8, 42 6, 40 16 C 38 28, 28 36, 18 34 C 8 32, 2 22, 6 12 Z"
          fill="#e8eef5"
          opacity="0.28"
          stroke="#ffffff"
          strokeOpacity="0.35"
        />
      </svg>
    );

  if (kind === "leaf")
    return (
      <svg width="30" height="30" viewBox="0 0 30 30" {...common}>
        <path
          d="M15 2 C 26 8, 26 22, 15 28 C 4 22, 4 8, 15 2 Z"
          fill="#8a7a4a"
          opacity="0.75"
        />
        <path d="M15 3 V27" stroke="#5c5230" strokeWidth="1.2" />
      </svg>
    );

  return (
    <svg width="18" height="44" viewBox="0 0 18 44" {...common}>
      <path d="M1 1 h16 v38 l-4 4 l-4 -4 l-4 4 l-4 -4 Z" fill="#efece4" opacity="0.8" />
      <path d="M4 8 h10 M4 14 h8 M4 20 h10 M4 26 h6" stroke="#101114" strokeWidth="1.1" opacity="0.5" />
    </svg>
  );
}
