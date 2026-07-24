"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMusic } from "@/components/MusicProvider";

/**
 * Кассетный плеер. По умолчанию молчит — звук включает только сам гость.
 * Play / Pause / громкость. Бит генерируется в браузере (lib/beat.js).
 */
export default function Player() {
  const { playing, volume, source, play, pause, setVolume } = useMusic();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 z-[105] sm:bottom-6 sm:left-6">
      <div className="flex items-end gap-2">
        {/* компактная кнопка */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Кассетный плеер"
          className="group relative grid h-12 w-12 shrink-0 place-items-center border border-bone/35 bg-ink/85 backdrop-blur-md transition-colors hover:border-acid"
        >
          <Equalizer active={playing} />
          <span
            className={`absolute -right-1 -top-1 h-2 w-2 rounded-full transition-colors ${
              playing ? "bg-acid" : "bg-blood"
            }`}
          />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, x: -12, width: 0 }}
              animate={{ opacity: 1, x: 0, width: "auto" }}
              exit={{ opacity: 0, x: -12, width: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="w-[264px] border border-bone/25 bg-ink/90 p-3 backdrop-blur-md sm:w-[300px]">
                {/* корпус кассеты */}
                <div className="relative mb-3 border border-white/12 bg-[#101114] p-3">
                  <div className="absolute inset-0 tex-noise opacity-[0.07]" />
                  <div className="relative flex items-center justify-between">
                    <Reel spinning={playing} />
                    <div className="mx-2 flex-1">
                      <div className="paper px-2 py-1 text-center">
                        <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-ink">
                          4 УГЛА · СТОРОНА A
                        </div>
                        <div className="text-[8px] tracking-[0.14em] text-ink/60">
                          {source === "file" ? "ЗАПИСЬ ИЗ ПОДВАЛА" : "BASEMENT LOOP · 86 BPM"}
                        </div>
                      </div>
                    </div>
                    <Reel spinning={playing} />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={play}
                    disabled={playing}
                    aria-label="Включить музыку"
                    className={`grid h-9 w-9 place-items-center border transition-colors ${
                      playing
                        ? "border-white/15 text-white/25"
                        : "border-bone/40 text-bone hover:border-acid hover:text-acid"
                    }`}
                  >
                    <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                      <path d="M0 0 L12 7 L0 14 Z" />
                    </svg>
                  </button>
                  <button
                    onClick={pause}
                    disabled={!playing}
                    aria-label="Поставить на паузу"
                    className={`grid h-9 w-9 place-items-center border transition-colors ${
                      !playing
                        ? "border-white/15 text-white/25"
                        : "border-bone/40 text-bone hover:border-blood hover:text-blood"
                    }`}
                  >
                    <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                      <rect x="0" y="0" width="4" height="14" />
                      <rect x="8" y="0" width="4" height="14" />
                    </svg>
                  </button>

                  <div className="ml-1 flex flex-1 items-center gap-2">
                    <span className="font-cond text-[9px] tracking-[0.2em] text-dust">ГРОМ</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={Math.round(volume * 100)}
                      onChange={(e) => setVolume(Number(e.target.value) / 100)}
                      aria-label="Громкость"
                      className="h-1 w-full cursor-pointer appearance-none bg-white/20 accent-acid"
                      style={{ accentColor: "#c8ff23" }}
                    />
                    <span className="w-6 text-right font-cond text-[9px] text-dust">
                      {Math.round(volume * 100)}
                    </span>
                  </div>
                </div>

                <div className="mt-2 font-cond text-[9px] leading-relaxed tracking-[0.16em] text-dust">
                  {playing ? "ИДЁТ ЗАПИСЬ АТМОСФЕРЫ…" : "ЗВУК ВЫКЛЮЧЕН · НАЖМИ ▶"}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Reel({ spinning }) {
  return (
    <span
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/25 bg-[#17181b]"
      style={{
        animation: spinning ? "reelspin 2.4s linear infinite" : "none",
      }}
      aria-hidden="true"
    >
      <span className="grid h-4 w-4 place-items-center rounded-full bg-[#0a0b0c] ring-1 ring-white/20">
        <span className="block h-[1px] w-3 bg-white/35" />
      </span>
    </span>
  );
}

function Equalizer({ active }) {
  const bars = [0, 1, 2, 3];
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
      {bars.map((b) => (
        <motion.span
          key={b}
          className={active ? "w-[3px] bg-acid" : "w-[3px] bg-bone/60"}
          animate={
            active
              ? { height: ["30%", "100%", "45%", "85%", "30%"] }
              : { height: ["35%", "35%"] }
          }
          transition={{
            duration: 1.1 + b * 0.17,
            repeat: Infinity,
            ease: "easeInOut",
            delay: b * 0.08,
          }}
          style={{ height: "35%" }}
        />
      ))}
    </span>
  );
}
