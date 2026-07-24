"use client";

import { useEffect, useState } from "react";

/**
 * Общая атмосфера поверх сайта: плёночное зерно и виньетка.
 * Это неподвижная фактура «старой плёнки» — по экрану ничего не летает.
 * Всё на CSS (никакого rAF и состояния) и pointer-events: none.
 */
export default function Atmosphere() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="atmo-layer pointer-events-none fixed inset-0 z-[80]" aria-hidden="true">
      <div className="absolute inset-0 vignette" />
      <div className={`grain-layer tex-noise ${on ? "" : "!animate-none"}`} />
    </div>
  );
}
