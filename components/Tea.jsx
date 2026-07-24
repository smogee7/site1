"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Photo from "@/components/Photo";
import { Sticker } from "@/components/Bits";
import { TEA } from "@/lib/media";

/**
 * ЧАЙНАЯ — единственное тёплое место на сайте.
 * Медленный пар, мягкий свет лампы, длинные паузы между анимациями.
 */

const PUFFS = [
  { left: "18%", dur: 11, delay: 0, size: 46 },
  { left: "27%", dur: 14, delay: 2.4, size: 62 },
  { left: "35%", dur: 12.5, delay: 5.1, size: 38 },
  { left: "24%", dur: 16, delay: 7.6, size: 74 },
];

export default function Tea() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section id="tea" ref={ref} className="relative overflow-hidden bg-[#0c0a08] py-16 sm:py-36">
      {/* тёплый свет лампы */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/3 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(232,163,74,0.28), transparent 68%)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 tex-concrete opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />

      {/* пар */}
      <div className="pointer-events-none absolute bottom-[18%] left-0 h-[60vh] w-full" aria-hidden="true">
        {PUFFS.map((p, i) => (
          <span
            key={i}
            className="steam-puff"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* фото */}
          <div className="relative lg:col-span-6">
            <motion.div style={{ y: y1 }} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden ring-1 ring-amber/25">
                <Photo
                  src={TEA[0]}
                  alt="Чайная комната 4 УГЛА"
                  grade="grade-warm"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-[2200ms] ease-out hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0a08] via-transparent to-transparent" />
              </div>
            </motion.div>

            {/* На узких экранах вторая фотография идёт в потоке: в виде
                абсолютного выноса она наезжала на подпись «05 · ЧАЙНАЯ».
                Со среднего размера возвращается в нахлёст. */}
            <motion.div
              style={{ y: y2 }}
              className="relative ml-auto mt-4 w-[56%] sm:w-[46%] lg:absolute lg:-bottom-14 lg:-right-12 lg:mt-0 lg:w-[48%]"
            >
              <div className="relative aspect-square overflow-hidden ring-1 ring-amber/20 shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
                <Photo src={TEA[1]} alt="Пиала" grade="grade-warm" className="h-full w-full" />
              </div>
            </motion.div>
          </div>

          {/* текст */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="flex items-center gap-3">
              <span className="font-cond text-[11px] tracking-[0.32em] text-amber">05</span>
              <span className="h-px w-8 bg-white/20" />
              <span className="font-cond text-[11px] tracking-[0.32em] text-dust">ЧАЙНАЯ</span>
            </div>

            <h2 className="display mt-5 text-[10.5vw] leading-[0.85] text-bone/95 sm:text-[8vw] lg:text-[5.4vw]">
              МЕДЛЕННЫЙ
              <br />
              <span className="text-amber">УГОЛ</span>
            </h2>

            <motion.blockquote
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 border-l-2 border-amber/50 pl-6"
            >
              <p className="text-[20px] leading-[1.7] text-bone/90 sm:text-[26px]">
                Иногда лучший бит начинается после первой пиалы.
              </p>
            </motion.blockquote>

            <p className="mt-8 max-w-lg text-[15px] leading-[1.9] text-dust">
              Чайный стол стоит справа от входа — прямо в зале, но со своим светом и своим
              темпом. Пуэр, улун, красный чай завариваем проливами, без спешки. Сюда садятся,
              когда строчка не идёт, и встают, когда она наконец пошла.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Sticker tone="ink" rotate={-3}>
                ЦЕРЕМОНИИ ПО ВЫХОДНЫМ
              </Sticker>
              <Sticker tone="bone" rotate={2}>
                БЕЗ ЗАПИСИ, ПО НАСТРОЕНИЮ
              </Sticker>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
