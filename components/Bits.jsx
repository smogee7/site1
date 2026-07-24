/**
 * Мелкая «уличная» фурнитура: скотч, наклейки, бегущие строки,
 * заголовки-трафареты, мазки краски между экранами.
 * Все значения детерминированы (никакого Math.random в рендере),
 * чтобы гидрация не ругалась.
 */

export function Tape({ className = "", style, tone = "bone" }) {
  const bg =
    tone === "acid"
      ? "rgba(200,255,35,0.22)"
      : tone === "blood"
      ? "rgba(216,31,38,0.26)"
      : "rgba(233,228,210,0.24)";
  return <span className={`tape ${className}`} style={{ background: bg, ...style }} aria-hidden="true" />;
}

export function Sticker({ children, rotate = -6, tone = "bone", className = "" }) {
  const tones = {
    bone: "bg-bone text-ink",
    acid: "bg-acid text-ink",
    blood: "bg-blood text-bone",
    ink: "bg-ink text-bone ring-1 ring-white/25",
  };
  return (
    <span
      className={`inline-block select-none px-2.5 py-1 text-[10px] sm:text-[11px] font-cond tracking-[0.2em] shadow-[3px_3px_0_rgba(0,0,0,0.55)] ${tones[tone]} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

export function Marquee({ items, reverse = false, className = "", sep = "✦", speed }) {
  const row = (
    <span className="flex shrink-0 items-center gap-8 pr-8 sm:gap-14 sm:pr-14">
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-8 sm:gap-14 whitespace-nowrap">
          <span>{t}</span>
          <span className="text-acid opacity-70">{sep}</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className={`relative flex w-full overflow-hidden ${className}`} aria-hidden="true">
      <div
        className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
        style={speed ? { animationDuration: `${speed}s` } : undefined}
      >
        {row}
        {row}
      </div>
    </div>
  );
}

export function SectionHead({ index, kicker, title, sub, align = "left", accent = "acid" }) {
  const accentCls = accent === "blood" ? "text-blood" : "text-acid";
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div
        className={`flex items-center gap-4 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className={`font-cond text-[11px] tracking-[0.32em] ${accentCls}`}>
          {index}
        </span>
        <span className="h-px w-10 bg-white/25" />
        <span className="font-cond text-[11px] tracking-[0.32em] text-dust">{kicker}</span>
      </div>
      <h2 className="display mt-5 text-[9.5vw] leading-[0.82] sm:text-[8vw] lg:text-[6.4vw]">
        {title}
      </h2>
      {sub ? (
        <p
          className={`mt-6 max-w-xl text-[15px] leading-relaxed text-dust ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Мазок краски-разделитель между экранами.
 * Кромка нарисована вручную кривыми — раньше здесь висел SVG-фильтр
 * (feTurbulence + feDisplacementMap) во всю ширину экрана, и именно он
 * давал заметный рывок в момент, когда разделитель въезжал в кадр.
 */
export function PaintSweep({ color = "#c8ff23", flip = false, className = "" }) {
  return (
    <div
      className={`pointer-events-none relative h-16 w-full overflow-hidden sm:h-24 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        className={`h-full w-full ${flip ? "scale-y-[-1]" : ""}`}
      >
        <path
          d="M-20 66 C 90 52, 140 74, 210 61 C 275 49, 330 82, 410 70 C 490 58, 520 44, 600 55
             C 680 66, 720 40, 800 48 C 880 56, 930 34, 1010 46 C 1090 58, 1150 50, 1220 60
             L 1220 100 L -20 100 Z"
          fill={color}
          opacity="0.92"
        />
        {/* брызги */}
        <g opacity="0.8" fill={color}>
          <circle cx="212" cy="44" r="3" />
          <circle cx="268" cy="33" r="1.8" />
          <circle cx="606" cy="38" r="2.4" />
          <circle cx="668" cy="27" r="1.4" />
          <circle cx="1014" cy="31" r="2.8" />
          <circle cx="1072" cy="22" r="1.6" />
        </g>
        {/* подтёки */}
        <g fill={color} opacity="0.9">
          <rect x="330" y="70" width="5" height="22" rx="2.5" />
          <rect x="742" y="48" width="4" height="30" rx="2" />
          <rect x="1132" y="60" width="5" height="18" rx="2.5" />
        </g>
      </svg>
    </div>
  );
}

/** Тонкая техническая полоска-разделитель как на упаковке */
export function TechRule({ label }) {
  return (
    <div className="flex items-center gap-4 py-6 opacity-60">
      <span className="h-px flex-1 bg-white/20" />
      <span className="font-cond text-[10px] tracking-[0.35em] text-dust">{label}</span>
      <span className="h-px flex-1 bg-white/20" />
    </div>
  );
}
