"use client";

import { motion } from "framer-motion";
import Photo from "@/components/Photo";
import { SectionHead, Tape, Sticker, Marquee } from "@/components/Bits";
import { ART } from "@/lib/media";

/**
 * СТЕНЫ ГОВОРЯТ — галерея работ.
 * Каждая работа «прилепляется» к бетону: прилетает под углом, шлёпается,
 * следом появляется скотч. При наведении покачивается и ловит блик.
 */

const LAYOUT = [
  { span: "sm:col-span-7", ratio: "aspect-[4/3]", r: -2.2, tapes: ["tl", "br"] },
  { span: "sm:col-span-5", ratio: "aspect-[3/4]", r: 1.8, tapes: ["tc"] },
  { span: "sm:col-span-4", ratio: "aspect-square", r: 2.6, tapes: ["tl"] },
  { span: "sm:col-span-4", ratio: "aspect-square", r: -1.4, tapes: ["tc", "bl"] },
  { span: "sm:col-span-4", ratio: "aspect-square", r: 1.1, tapes: ["tr"] },
  { span: "sm:col-span-12", ratio: "aspect-[16/7]", r: -0.8, tapes: ["tl", "tr"] },
];

const TAPE_POS = {
  tl: { pos: { top: -14, left: -26 }, rot: -38 },
  tr: { pos: { top: -14, right: -26 }, rot: 38 },
  tc: { pos: { top: -15, left: "50%", marginLeft: -59 }, rot: -4 },
  bl: { pos: { bottom: -14, left: -22 }, rot: 32 },
  br: { pos: { bottom: -14, right: -22 }, rot: -32 },
};

export default function Walls() {
  return (
    <section id="walls" className="relative overflow-hidden bg-coal py-16 sm:py-36">
      {/* бетонная стена — статичная: параллакс на слое такого размера
          заставлял браузер перерисовывать всю секцию на каждом кадре */}
      <div className="absolute inset-0 z-0 tex-concrete" />
      <div className="absolute inset-0 z-0 tex-brick opacity-60" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-ink via-transparent to-ink" />

      {/* граффити-подпись на стене */}
      <span
        aria-hidden="true"
        className="hand pointer-events-none absolute right-[4%] top-[8%] z-[1] select-none text-[16vw] leading-none text-acid/[0.07] sm:text-[9vw]"
      >
        свои знают
      </span>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead
          index="01"
          kicker="ГАЛЕРЕЯ"
          title={
            <>
              СТЕНЫ
              <br />
              <span className="outline-txt">ГОВОРЯТ</span>
            </>
          }
          sub="На стенах — работы петербургского художника. Все картины можно посмотреть вживую и приобрести. Экспозиция постепенно меняется, поэтому каждый следующий визит может открыть что-то новое."
        />

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 sm:grid-cols-12 sm:gap-y-24">
          {ART.map((art, i) => {
            const L = LAYOUT[i % LAYOUT.length];
            return (
              <motion.figure
                key={art.src}
                initial={{ opacity: 0, y: 70, rotate: L.r * 5, scale: 1.14 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.62,
                  ease: [0.2, 1.1, 0.3, 1],
                  delay: (i % 3) * 0.07,
                }}
                className={`group relative ${L.span}`}
              >
                <div className="swingable relative" style={{ "--r": `${L.r}deg` }}>
                  <div
                    className="glare relative overflow-hidden bg-[#0d0e10] p-[6px] ring-1 ring-white/10"
                    style={{ boxShadow: "10px 14px 26px rgba(0,0,0,0.55)" }}
                  >
                    <Photo
                      src={art.src}
                      alt={art.title}
                      grade="grade-soft"
                      className={`w-full ${L.ratio}`}
                      imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                    {/* кислотная рамка при наведении */}
                    <div className="pointer-events-none absolute inset-[6px] ring-0 ring-acid/0 transition-all duration-500 group-hover:ring-1 group-hover:ring-acid/70" />
                  </div>

                  {L.tapes.map((t) => (
                    <Tape
                      key={t}
                      tone={t === "tc" ? "acid" : "bone"}
                      style={{
                        ...TAPE_POS[t].pos,
                        transform: `rotate(${TAPE_POS[t].rot}deg)`,
                      }}
                    />
                  ))}
                </div>

                <figcaption className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="font-cond text-[13px] tracking-[0.2em] text-bone">
                      {art.title}
                    </div>
                    <div className="mt-1 text-[12px] text-dust">{art.meta}</div>
                  </div>
                  <span className="font-cond text-[10px] tracking-[0.3em] text-acid/70">
                    №{String(i + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4 sm:mt-20">
          <Sticker tone="acid" rotate={-3}>
            РАБОТЫ ПОСТЕПЕННО ОБНОВЛЯЮТСЯ
          </Sticker>
          <Sticker tone="ink" rotate={2}>
            ХОЧЕШЬ ПОВЕСИТЬ СВОЁ — ПРИНОСИ
          </Sticker>
        </div>
      </div>

      <div className="relative z-10 mt-12 border-y border-white/10 py-3 sm:mt-20">
        <Marquee
          items={["ЭТО НЕ МУЗЕЙ", "ТРОГАТЬ МОЖНО ГЛАЗАМИ", "АВТОР ОБЫЧНО ГДЕ-ТО ЗДЕСЬ", "ПОСМОТРИ ПОБЛИЖЕ", "ВСЕ КАРТИНЫ ПРОДАЮТСЯ"]}
          reverse
          className="font-cond text-[11px] tracking-[0.3em] text-bone/60"
        />
      </div>
    </section>
  );
}
