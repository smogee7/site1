"use client";

import { useCallback, useState } from "react";

/**
 * Ленивая картинка с мягким проявлением.
 *
 * Важно: если браузер успел загрузить картинку до гидрации (а так бывает
 * с первыми кадрами на экране), событие onLoad уже не сработает — поэтому
 * состояние дополнительно проверяется через ref по img.complete.
 */
export default function Photo({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  grade = "grade",
  priority = false,
  sizes,
}) {
  const [loaded, setLoaded] = useState(false);

  const ref = useCallback((node) => {
    if (node && node.complete) setLoaded(true);
  }, []);

  return (
    <span className={`relative block overflow-hidden bg-[#0d0e10] ${className}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 bg-[#141518] transition-opacity duration-500 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      />
      <img
        ref={ref}
        src={src}
        alt={alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover ${grade} ${imgClassName}`}
      />
    </span>
  );
}
