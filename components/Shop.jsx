"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Photo from "@/components/Photo";
import { SectionHead, Marquee, Sticker, TechRule } from "@/components/Bits";
import { CLOTHES } from "@/lib/media";

/**
 * BLATOSPHERA — лукбук. Дорогая сетка, вещи чуть проворачиваются
 * в 3D при наведении, срабатывает вспышка фотоаппарата.
 */

const SPANS = [
  "sm:col-span-7 sm:row-span-2",
  "sm:col-span-5",
  "sm:col-span-5",
  "sm:col-span-6",
  "sm:col-span-6",
];

const RATIOS = [
  "aspect-[4/5] sm:aspect-[3/4]",
  "aspect-[4/5]",
  "aspect-[4/5]",
  "aspect-[4/5] sm:aspect-[5/4]",
  "aspect-[4/5] sm:aspect-[5/4]",
];

export default function Shop() {
  return (
    <section id="shop" className="relative overflow-hidden bg-ink py-24 sm:py-36">
      <div className="absolute inset-0 tex-concrete opacity-40" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            index="02"
            kicker="ОФЛАЙН-ТОЧКА БРЕНДА"
            title={
              <>
                <span className="chrome">BLATO</span>
                <span className="text-bone">SPHERA</span>
              </>
            }
            sub="Первый и единственный офлайн-магазин Blatosphera в Санкт-Петербурге. Здесь можно увидеть коллекции вживую, примерить вещи и забрать их сразу."
          />
          <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
            <Sticker tone="acid" rotate={-3}>
              ЕДИНСТВЕННАЯ ТОЧКА В СПБ
            </Sticker>
            <span className="font-cond text-[11px] tracking-[0.28em] text-dust">
              ПЕРВЫЙ ОФЛАЙН-МАГАЗИН БРЕНДА
            </span>
          </div>
        </div>

        <TechRule label="ВЕЩИ ИЗ ОСНОВНОЙ ЛИНЕЙКИ — НЕ ЛИМИТКА, ПРОСТО ВЖИВУЮ" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:gap-6">
          {CLOTHES.map((item, i) => (
            <Look key={item.src} item={item} i={i} span={SPANS[i]} ratio={RATIOS[i]} />
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-white/12 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="display text-[26px] sm:text-[34px]">НЕ ТОЛЬКО НА ЭКРАНЕ</div>
            <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-dust">
              Онлайн можно увидеть фотографии. Здесь можно почувствовать качество тканей,
              посадку и атмосферу бренда — именно так, как это задумывалось.
            </p>
          </div>
          <a
            href="tel:+78125554421"
            className="spray-btn group inline-flex items-center gap-3 border border-bone/45 px-7 py-4 transition-colors hover:border-acid"
          >
            <span className="spray-fill" aria-hidden="true" />
            <span className="spray-label font-cond text-[12px] tracking-[0.24em]">
              +7 (812) 555-44-21
            </span>
          </a>
        </div>
      </div>

      <div className="relative z-10 mt-16 border-y border-white/10 py-3">
        <Marquee
          items={[
            "BLATOSPHERA",
            "БРЕНД СЛОВЕТСКОГО",
            "ЕДИНСТВЕННАЯ ТОЧКА В СПБ",
            "ПЕРВЫЙ ОФЛАЙН-МАГАЗИН",
          ]}
          className="display text-[26px] tracking-tight text-bone/85 sm:text-[40px]"
          sep="/"
          speed={30}
        />
      </div>
    </section>
  );
}

function Look({ item, i, span, ratio }) {
  const [flash, setFlash] = useState(0);
  const dir = i % 2 === 0 ? 1 : -1;

  return (
    <motion.article
      className={`group relative ${span}`}
      style={{ perspective: 1200 }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
      onHoverStart={() => setFlash((f) => f + 1)}
    >
      <motion.div
        className="will-3d relative"
        whileHover={{
          rotateY: 7 * dir,
          rotateX: -4,
          rotateZ: -1.4 * dir,
          scale: 1.025,
          y: -6,
        }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
      >
        <div className={`relative overflow-hidden bg-[#0c0d0f] ${ratio}`}>
          <Photo
            src={item.src}
            alt={item.name}
            grade="grade-soft"
            className="h-full w-full"
            imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
            sizes="(max-width: 640px) 100vw, 45vw"
          />

          {/* вспышка камеры */}
          <motion.span
            key={flash}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-white"
            initial={{ opacity: 0 }}
            animate={flash ? { opacity: [0, 0.85, 0.12, 0] } : { opacity: 0 }}
            transition={{ duration: 0.42, times: [0, 0.08, 0.3, 1], ease: "easeOut" }}
          />

          {/* хромовый блик по краю */}
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

          {/* угловые метки как в контактном отпечатке */}
          <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-white/40" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-white/40" />

          <span className="absolute left-3 top-3 hidden font-cond text-[9px] tracking-[0.3em] text-bone/0 transition-colors duration-500 group-hover:text-bone/70 sm:block">
            {item.drop}
          </span>

          {/* ценник на резинке */}
          <div className="pointer-events-none absolute bottom-4 right-4 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="paper inline-block px-3 py-1.5 text-[11px] font-semibold tracking-wide text-ink shadow-[3px_3px_0_rgba(0,0,0,0.5)]">
              {item.price}
            </span>
          </div>
        </div>
      </motion.div>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-white/10 pt-3">
        <h3 className="font-cond text-[13px] tracking-[0.2em] text-bone transition-colors group-hover:text-acid">
          {item.name}
        </h3>
        <span className="font-cond text-[11px] tracking-[0.2em] text-dust">{item.price}</span>
      </div>
    </motion.article>
  );
}
