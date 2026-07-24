"use client";

import { motion } from "framer-motion";
import { EnterButton } from "@/components/Hero";

/**
 * Последний экран. Максимально пусто: чёрный фон, белый текст, одна кнопка.
 * После всего шума — тишина.
 */
export default function Outro({ onEnter }) {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center bg-black px-5 py-28 text-center">
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl text-[24px] font-light leading-[1.5] text-white sm:text-[40px] lg:text-[52px]"
      >
        Не всё показывают в интернете.
        <br className="hidden sm:block" />{" "}
        <span className="text-white/55">
          Некоторые вещи нужно увидеть своими глазами.
        </span>
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, delay: 0.25 }}
        className="mt-16"
      >
        <EnterButton onClick={onEnter} label="ЗАЙТИ В 4 УГЛА" />
      </motion.div>

      <footer className="absolute inset-x-0 bottom-0 border-t border-white/10 px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 font-cond text-[9px] tracking-[0.28em] text-white/35 sm:flex-row sm:text-[10px]">
          <span>4 УГЛА · САНКТ-ПЕТЕРБУРГ · НЕВСКИЙ ПРОСПЕКТ, 1</span>
          <span className="hidden sm:block">СВОИ ЗНАЮТ</span>
          <span>+7 (812) 555-44-21</span>
        </div>
      </footer>
    </section>
  );
}
