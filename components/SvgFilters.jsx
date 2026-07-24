/**
 * Общие SVG-фильтры: рваные края краски, зернистость баллончика,
 * дрожание линий. Рендерится один раз в <body>, весит ничего.
 */
export default function SvgFilters() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", pointerEvents: "none" }}
    >
      <defs>
        {/* Рваный «распылённый» край для заливки кнопок */}
        <filter id="sprayFilter" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.55"
            numOctaves="4"
            seed="3"
            result="turb"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="turb"
            scale="26"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Мазок краски между экранами */}
        <filter id="strokeRough" x="-20%" y="-40%" width="140%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03 0.14" numOctaves="3" seed="11" />
          <feDisplacementMap in="SourceGraphic" scale="14" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Пыль в луче света */}
        <filter id="dustBlur">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>

        {/* Мягкое свечение неона */}
        <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
