"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Marquee, Sticker } from "@/components/Bits";

const TITLE = ["4", " ", "У", "Г", "Л", "А"];

export default function Hero({ onEnter }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  const titleY = useTransform(smooth, [0, 1], ["0%", "-38%"]);
  const titleOpacity = useTransform(smooth, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-ink"
    >
      {/* ---------- ФОН ----------
          Никаких фотографий: тёмно-серый бетон, ровный от верха до низа.
          Слои статичные, поэтому первый экран не нагружает прокрутку. */}
      <div className="absolute inset-0 z-0 tex-concrete" />
      <div className="absolute inset-0 z-[1] tex-brick opacity-40" />
      <div className="absolute inset-0 z-[1] tex-scratch opacity-[0.05]" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-transparent to-ink" />

      {/* луч дежурной лампы + мерцание */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 z-[4] h-[120vh] w-[70vw] -translate-x-1/2 opacity-40"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 0%, transparent 42%, rgba(200,255,35,0.16) 50%, transparent 58%)",
          animation: "lamp 9s linear infinite",
        }}
        aria-hidden="true"
      />

      {/* мягкая тень по краям кадра, без жёсткой рамки */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5]"
        style={{ boxShadow: "inset 0 0 180px 30px rgba(0,0,0,0.7)" }}
      />

      {/* ---------- КОНТЕНТ ---------- */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-3"
        >
          <Sticker tone="acid" rotate={-4}>
            САНКТ-ПЕТЕРБУРГ
          </Sticker>
          <Sticker tone="ink" rotate={3}>
            НЕВСКИЙ, 1
          </Sticker>
          <Sticker tone="blood" rotate={-2}>
            ВХОД СО ДВОРА
          </Sticker>
        </motion.div>

        <h1 className="display flex items-end justify-center whitespace-nowrap text-[20vw] leading-[0.78] sm:text-[19vw] lg:text-[16vw]">
          {TITLE.map((ch, i) =>
            ch === " " ? (
              <span key={i} className="inline-block w-[3vw]" />
            ) : (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 90, rotate: i % 2 ? 5 : -5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  delay: 0.12 + i * 0.075,
                  duration: 0.85,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block ${i === 0 ? "text-acid" : ""} ${
                  i === 3 ? "chroma" : ""
                } hover:animate-jitter`}
              >
                {ch}
              </motion.span>
            )
          )}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.8 }}
          className="mt-7 max-w-[22ch] font-cond text-[13px] leading-[1.9] tracking-[0.24em] text-bone/80 sm:max-w-none sm:text-[15px]"
        >
          Здесь рождаются строки.
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> </span>
          Здесь остаются свои.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.95, duration: 0.7 }}
          className="mt-10 sm:mt-12"
        >
          <EnterButton onClick={onEnter} />
        </motion.div>
      </motion.div>

      {/* ---------- НИЗ ЭКРАНА ---------- */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="flex items-center justify-between px-5 pb-5 sm:px-8">
          <span className="hidden font-cond text-[10px] tracking-[0.3em] text-dust sm:block">
            59°56′09″N 30°18′30″E
          </span>
          <ScrollHint />
          <span className="hidden font-cond text-[10px] tracking-[0.3em] text-dust sm:block">
            ЗВОНИТЬ НЕ НАДО — ПРОСТО ЗАЙДИ
          </span>
        </div>
        <div className="edge-t border-white/10 bg-ink/70 py-2.5 font-cond text-[11px] tracking-[0.28em] text-bone/70 backdrop-blur-sm">
          <Marquee
            items={[
              "ГРАФФИТИ",
              "СТРИТ-АРТ",
              "BLATOSPHERA",
              "ХИП-ХОП",
              "ЧАЙ",
              "ПЛЁНКА",
              "ВИНИЛ",
              "СВОИ ЗНАЮТ",
            ]}
            speed={34}
          />
        </div>
      </div>
    </section>
  );
}

function ScrollHint() {
  return (
    <div className="mx-auto flex flex-col items-center gap-2">
      <span className="font-cond text-[10px] tracking-[0.3em] text-dust">ВНИЗ</span>
      <span className="relative block h-10 w-px overflow-hidden bg-white/20">
        <motion.span
          className="absolute inset-x-0 top-0 h-4 bg-acid"
          animate={{ y: [-16, 40] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </div>
  );
}

export function EnterButton({ onClick, label = "ЗАЙТИ В ПРОСТРАНСТВО" }) {
  return (
    <button
      onClick={onClick}
      className="spray-btn group relative inline-flex animate-breathe items-center gap-4 border border-bone/45 bg-ink/40 px-8 py-5 backdrop-blur-[2px] transition-colors duration-300 hover:border-acid sm:px-14 sm:py-6"
    >
      <span className="spray-fill" aria-hidden="true" />
      {/* капли краски по краям при наведении */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 left-6 h-3 w-[3px] origin-top scale-y-0 bg-acid transition-transform duration-500 group-hover:scale-y-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 right-10 h-5 w-[3px] origin-top scale-y-0 bg-acid transition-transform delay-100 duration-700 group-hover:scale-y-100"
      />
      <span className="spray-label display text-[16px] tracking-[-0.02em] sm:text-[22px]">
        {label}
      </span>
      <span className="spray-label text-[18px] transition-transform duration-500 group-hover:translate-x-1">
        ↘
      </span>
    </button>
  );
}
