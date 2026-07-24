"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sticker } from "@/components/Bits";

/* ------------------------------------------------------------------ */
/*  1. ЧЕТЫРЕ КЛИКА ПО ЛОГОТИПУ — СКРЫТОЕ ГРАФФИТИ                     */
/* ------------------------------------------------------------------ */

export function GraffitiReveal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onClose, 5200);
    return () => clearTimeout(t);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[125] flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-ink/94 backdrop-blur-sm" />
          <div className="absolute inset-0 tex-concrete opacity-70" />
          <div className="absolute inset-0 tex-scratch opacity-[0.08]" />

          {/* облако распыла */}
          <motion.div
            className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(200,255,35,0.22) 0%, rgba(200,255,35,0) 65%)",
              filter: "url(#sprayFilter)",
            }}
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1.1, opacity: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />

          <div className="relative w-full max-w-[900px] px-6 text-center">
            <svg viewBox="0 0 600 220" className="mx-auto w-full" aria-hidden="true">
              <motion.path
                d="M40 170 C 60 60, 120 40, 140 120 S 190 190, 210 90 M240 160 C 250 70, 320 60, 320 120 C 320 180, 250 180, 260 120 M360 60 L360 170 M360 110 C 400 100, 430 130, 420 170 M470 60 L470 170 L560 170"
                fill="none"
                stroke="#c8ff23"
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.9, ease: "easeInOut" }}
                style={{ filter: "url(#strokeRough)" }}
              />
              <motion.path
                d="M40 170 C 60 60, 120 40, 140 120 S 190 190, 210 90 M240 160 C 250 70, 320 60, 320 120 C 320 180, 250 180, 260 120 M360 60 L360 170 M360 110 C 400 100, 430 130, 420 170 M470 60 L470 170 L560 170"
                fill="none"
                stroke="#050506"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.9, ease: "easeInOut", delay: 0.15 }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.7 }}
              className="mt-6"
            >
              <div className="display text-[9vw] leading-none text-bone sm:text-[52px]">
                ТЫ НАШЁЛ ПЕРВЫЙ УГОЛ
              </div>
              <p className="mx-auto mt-5 max-w-md text-[14px] leading-relaxed text-dust">
                Этот тег нарисован на внутренней стороне двери. Снаружи его не видно —
                и это нормально.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Sticker tone="ink" rotate={3}>
                  ПОДСКАЗКА: НАБЕРИ 4UGLA
                </Sticker>
              </div>
              <div className="mt-8 font-cond text-[10px] tracking-[0.3em] text-dust">
                КЛИКНИ, ЧТОБЫ ЗАКРЫТЬ
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  2. НАБРАТЬ «4UGLA» — СЕКРЕТНАЯ СЕКЦИЯ                              */
/* ------------------------------------------------------------------ */

const CODE = ["Digit4", "KeyU", "KeyG", "KeyL", "KeyA"];

export function useSecretCode(onUnlock) {
  const buf = useRef([]);

  useEffect(() => {
    const onKey = (e) => {
      const code = e.code === "Numpad4" ? "Digit4" : e.code;
      buf.current = [...buf.current, code].slice(-CODE.length);
      if (CODE.every((c, i) => buf.current[i] === c)) {
        buf.current = [];
        onUnlock();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onUnlock]);
}

export function SecretSection() {
  return (
    <motion.section
      id="secret"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden bg-black"
    >
      <div className="relative py-24 sm:py-32">
        <div className="absolute inset-0 tex-concrete opacity-45" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 40%, rgba(216,31,38,0.16), transparent 70%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-blood/60" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-blood/60" />

        <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-cond text-[11px] tracking-[0.32em] text-blood">∅</span>
            <span className="h-px w-8 bg-blood/50" />
            <span className="font-cond text-[11px] tracking-[0.32em] text-dust">
              СЕКЦИЯ, КОТОРОЙ НЕТ В МЕНЮ
            </span>
          </div>

          <h2 className="display mt-6 text-[13vw] leading-[0.85] sm:text-[7vw]">
            ПЯТЫЙ
            <br />
            <span className="neon-blood">УГОЛ</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <p className="text-[16px] leading-[1.85] text-bone/85">
              За стеллажом с банками есть ещё одна дверь. Там 14 квадратных метров, старый
              ковёр, лампа и колонка. Туда пускают, когда ты приходишь третий раз подряд и
              никто уже не спрашивает, кто ты.
            </p>
            <p className="text-[15px] leading-[1.85] text-dust">
              Мы не показываем эту комнату на фотографиях и не пишем о ней в афише.
              Раз ты набрал код — считай, что тебе уже рассказали. Приходи в четверг после
              девяти, скажи на входе «пятый угол».
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Sticker tone="blood" rotate={-3}>
              ЧТ · ПОСЛЕ 21:00
            </Sticker>
            <Sticker tone="ink" rotate={2}>
              БЕЗ СЪЁМКИ
            </Sticker>
            <Sticker tone="acid" rotate={-1}>
              ПАРОЛЬ: ПЯТЫЙ УГОЛ
            </Sticker>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  Тост о разблокировке                                               */
/* ------------------------------------------------------------------ */

export function Toast({ show, text }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 z-[115] -translate-x-1/2"
        >
          <div className="flex items-center gap-3 border border-acid/70 bg-ink/92 px-5 py-3 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse bg-acid" />
            <span className="font-cond text-[11px] tracking-[0.26em] text-acid">{text}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
