"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Photo from "@/components/Photo";
import { Marquee, Sticker } from "@/components/Bits";
import { useMusic } from "@/components/MusicProvider";
import { SOUND, BARS } from "@/lib/media";

/**
 * ЗВУК — студия в глубине зала. Неон, колонки, микрофон,
 * живая волна и бегущая строка из строк, которые тут читают.
 */
export default function Sound() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const { playing, play } = useMusic();

  return (
    <section id="sound" ref={ref} className="relative overflow-hidden bg-black py-16 sm:py-32">
      {/* фон — сильно приглушён, чтобы не спорил с заголовком */}
      <motion.div style={{ y: bgY }} className="absolute inset-[-8%] z-0 opacity-25">
        <Photo src={SOUND[0]} alt="" grade="grade-cold" className="h-full w-full" />
      </motion.div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black via-black/80 to-black" />

      {/* неоновые заливки */}
      <div className="pointer-events-none absolute -left-[12%] top-[10%] z-[2] h-[38vh] w-[38vh] rounded-full bg-acid/25 blur-[90px]" />
      <div className="pointer-events-none absolute -right-[10%] bottom-[6%] z-[2] h-[34vh] w-[34vh] rounded-full bg-blood/25 blur-[90px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="font-cond text-[11px] tracking-[0.32em] text-acid">04</span>
          <span className="h-px w-8 bg-white/25" />
          <span className="font-cond text-[11px] tracking-[0.32em] text-dust">МУЗЫКА</span>
        </div>

        {/* неоновая трубка над заголовком */}
        <div className="mt-8 h-[2px] w-full max-w-[560px] bg-acid/70 tube animate-flicker" />

        <div className="mt-8 grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-14">
          {/* левая колонка */}
          <div className="lg:col-span-7">
            {/* размер ограничен сверху, иначе на широких экранах
                «ЗВУК» выезжает под правую колонку с кадрами */}
            <h2 className="display text-[length:min(22vw,110px)] leading-[0.8] sm:text-[length:min(16vw,140px)] lg:text-[length:min(10vw,148px)]">
              <span className="neon-acid animate-flicker">ЗВУК</span>
            </h2>
            <p className="mt-4 font-cond text-[13px] tracking-[0.34em] text-bone/70 sm:text-[16px]">
              БЕЗ ЧИСТОВИКА · С ПЕРВОГО ДУБЛЯ
            </p>

            <p className="mt-9 max-w-xl text-[16px] leading-[1.85] text-bone/85 sm:text-[19px]">
              Здесь треки звучат впервые. Здесь готовятся к первым концертам. Здесь никто не
              боится ошибаться.
            </p>

            <p className="mt-5 max-w-xl text-[14px] leading-[1.8] text-dust">
              Студия — единственная закрытая комната в зале: за дверью тихо, снаружи идёт своя
              жизнь. Красная лампа над косяком значит, что там пишут.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Sticker tone="acid" rotate={-3}>
                ОТКРЫТЫЙ МИКРОФОН · ЧТ
              </Sticker>
              <Sticker tone="ink" rotate={2}>
                ЗАПИСЬ ПО ДОГОВОРЁННОСТИ
              </Sticker>
            </div>

            {/* волна */}
            <div className="mt-10 border border-white/12 bg-black/50 p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-cond text-[10px] tracking-[0.28em] text-dust">
                  {playing ? "LIVE · СИГНАЛ ИДЁТ" : "СИГНАЛА НЕТ"}
                </span>
                {!playing && (
                  <button
                    onClick={play}
                    className="-my-3 flex min-h-[44px] items-center pl-4 font-cond text-[10px] tracking-[0.28em] text-acid underline underline-offset-4 hover:text-bone"
                  >
                    ВКЛЮЧИТЬ ЗВУК
                  </button>
                )}
              </div>
              <Waveform active={playing} />
            </div>
          </div>

          {/* правая колонка — кадры без наложений */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/3] overflow-hidden ring-1 ring-acid/25"
            >
              <Photo
                src={SOUND[1]}
                alt="Студия в 4 УГЛА"
                grade="grade-cold"
                className="h-full w-full"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 font-cond text-[10px] tracking-[0.26em] text-bone/75">
                СТУДИЯ · ЗАКРЫТАЯ КОМНАТА
              </span>
            </motion.div>

            <div className="mt-5 grid grid-cols-2 gap-5">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="relative aspect-square overflow-hidden ring-1 ring-blood/35"
              >
                <Photo
                  src={SOUND[2]}
                  alt="Пульт и колонки"
                  grade="grade-cold"
                  className="h-full w-full"
                  sizes="25vw"
                />
              </motion.div>

              <div className="flex flex-col justify-between border border-white/12 p-4">
                <Mic />
                <div>
                  <div className="font-cond text-[10px] tracking-[0.26em] text-acid">
                    ОДИН МИКРОФОН
                  </div>
                  <p className="mt-2 text-[12px] leading-relaxed text-dust">
                    Очередь живая. Пришёл — записался — уступил следующему.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* бегущая строка со строками */}
      <div className="relative z-10 mt-14 border-y border-acid/25 bg-black/60 py-4 sm:mt-24">
        <Marquee
          items={BARS}
          className="display text-[22px] tracking-tight text-acid/90 sm:text-[34px]"
          sep="•"
          speed={46}
        />
      </div>
      <div className="relative z-10 border-b border-white/10 bg-black/40 py-2.5">
        <Marquee
          items={BARS.slice().reverse()}
          reverse
          className="font-cond text-[11px] tracking-[0.3em] text-bone/45"
          speed={58}
        />
      </div>
    </section>
  );
}

/* Волна на чистом CSS: 32 полосы, никакого JS в кадре */
const BAR_COUNT = 32;

function Waveform({ active }) {
  return (
    <div className="flex h-16 items-center gap-[4px]" aria-hidden="true">
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        // округляем: иначе Math.sin на сервере и в браузере даёт
        // разные последние знаки и React ругается на несовпадение
        const base = Math.round((22 + Math.abs(Math.sin(i * 0.62)) * 46) * 100) / 100;
        return (
          <span
            key={i}
            className={`flex-1 rounded-[1px] ${active ? "bg-acid" : "bg-white/22"}`}
            style={{
              height: `${active ? base : Math.round(base * 45) / 100}%`,
              transition: "height 0.4s ease, background-color 0.4s ease",
              animation: active
                ? `wavebar ${0.7 + (i % 6) * 0.13}s ease-in-out ${(i % 9) * 0.06}s infinite alternate`
                : "none",
            }}
          />
        );
      })}
    </div>
  );
}

function Mic() {
  return (
    <svg width="52" height="76" viewBox="0 0 86 120" fill="none" aria-hidden="true">
      <rect x="28" y="8" width="30" height="56" rx="15" fill="#1b1d21" stroke="#c8ff23" strokeOpacity="0.7" />
      <path d="M18 52 a25 25 0 0 0 50 0" stroke="#c8ff23" strokeOpacity="0.8" strokeWidth="2" fill="none" />
      <rect x="41" y="77" width="4" height="26" fill="#8c8f95" />
      <rect x="26" y="103" width="34" height="5" rx="2" fill="#8c8f95" />
      <g stroke="#efece4" strokeOpacity="0.35">
        {[18, 26, 34, 42, 50].map((y) => (
          <line key={y} x1="30" y1={y} x2="56" y2={y} />
        ))}
      </g>
    </svg>
  );
}
