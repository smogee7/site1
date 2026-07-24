"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Тяжёлая металлическая дверь. Створки сходятся, на секунду становится
 * темно и тесно, потом раскрываются — и ты уже внутри.
 * onShut() вызывается в момент, когда дверь закрыта: там прячем скролл.
 */
export default function DoorTransition({ open, onShut, onDone }) {
  const [phase, setPhase] = useState("idle"); // idle | closing | shut | opening

  useEffect(() => {
    if (!open) return;
    let t2, t3;
    setPhase("closing");
    const t1 = setTimeout(() => {
      setPhase("shut");
      onShut && onShut();
      t2 = setTimeout(() => {
        setPhase("opening");
        t3 = setTimeout(() => {
          setPhase("idle");
          onDone && onDone();
        }, 1000);
      }, 620);
    }, 720);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const shut = phase === "shut" || phase === "opening";

  return (
    <AnimatePresence>
      {phase !== "idle" && (
        <motion.div
          className="fixed inset-0 z-[120] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* тёмная щель между створками */}
          <div className="absolute inset-0 bg-black" />

          {[-1, 1].map((dir) => (
            <motion.div
              key={dir}
              className="absolute top-0 h-full w-[50.6%]"
              style={{ left: dir === -1 ? 0 : "49.4%" }}
              initial={{ x: dir === -1 ? "-101%" : "101%" }}
              animate={{
                x: phase === "opening" ? (dir === -1 ? "-101%" : "101%") : "0%",
              }}
              transition={{
                duration: phase === "opening" ? 0.95 : 0.72,
                ease: phase === "opening" ? [0.76, 0, 0.24, 1] : [0.33, 1, 0.68, 1],
              }}
            >
              <DoorLeaf side={dir === -1 ? "left" : "right"} />
            </motion.div>
          ))}

          {/* трафарет на закрытой двери */}
          <motion.div
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4"
            animate={{ opacity: shut && phase !== "opening" ? 1 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <span className="display text-[16vw] text-bone/90 sm:text-[9vw]">4 УГЛА</span>
            <span className="font-cond text-[11px] tracking-[0.45em] text-acid">
              ДВЕРЬ ТЯЖЁЛАЯ. ТОЛКАЙ.
            </span>
          </motion.div>

          {/* вспышка света в момент открытия */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-acid"
            animate={{ opacity: phase === "opening" ? [0, 0.22, 0] : 0 }}
            transition={{ duration: 0.55 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DoorLeaf({ side }) {
  return (
    <div className="relative h-full w-full tex-concrete">
      <div
        className="absolute inset-0"
        style={{
          background:
            side === "left"
              ? "linear-gradient(90deg, #0a0b0c 0%, #1b1d21 55%, #2a2d32 88%, #060708 100%)"
              : "linear-gradient(270deg, #0a0b0c 0%, #1b1d21 55%, #2a2d32 88%, #060708 100%)",
        }}
      />
      {/* горизонтальные рёбра жёсткости */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, rgba(255,255,255,0.07) 0 2px, transparent 2px 84px)",
        }}
      />
      {/* заклёпки */}
      <div
        className="absolute inset-y-0 w-8"
        style={{
          [side === "left" ? "right" : "left"]: 0,
          backgroundImage:
            "radial-gradient(circle at 50% 22px, rgba(255,255,255,0.22) 0 2px, transparent 2.5px)",
          backgroundSize: "100% 56px",
        }}
      />
      {/* царапины */}
      <div className="absolute inset-0 tex-scratch opacity-[0.09]" />
      {/* ручка */}
      <div
        className="absolute top-1/2 h-24 w-3 -translate-y-1/2 rounded-sm"
        style={{
          [side === "left" ? "right" : "left"]: 26,
          background: "linear-gradient(90deg,#e8eef5,#6d7379,#20232a,#9aa0a6)",
          boxShadow: "0 6px 24px rgba(0,0,0,0.7)",
        }}
      />
    </div>
  );
}
