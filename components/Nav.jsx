"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { scrollToId, lockScroll } from "@/components/SmoothScroll";

const LINKS = [
  { id: "walls", label: "СТЕНЫ", n: "01" },
  { id: "shop", label: "BLATOSPHERA", n: "02" },
  { id: "space", label: "ПРОСТРАНСТВО", n: "03" },
  { id: "sound", label: "ЗВУК", n: "04" },
  { id: "tea", label: "ЧАЙНАЯ", n: "05" },
  { id: "why", label: "ПОЧЕМУ 4 УГЛА", n: "06" },
  { id: "contacts", label: "КОНТАКТЫ", n: "07" },
];

export default function Nav({ onLogoClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(menu);
    return () => lockScroll(false);
  }, [menu]);

  const go = (id) => {
    setMenu(false);
    setTimeout(() => scrollToId(id), 240);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-ink/90 backdrop-blur-sm"
            : "border-b border-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 sm:px-7 sm:py-4">
          <button
            onClick={onLogoClick}
            aria-label="4 УГЛА"
            className="group flex items-center gap-3"
          >
            <span className="relative grid h-10 w-10 place-items-center border border-bone/50 transition-colors duration-300 group-hover:border-acid">
              <span className="display text-[15px] leading-none transition-colors duration-300 group-hover:text-acid">
                4У
              </span>
              <span className="absolute -right-[3px] -top-[3px] h-1.5 w-1.5 bg-blood" />
            </span>
            <span className="hidden font-cond text-[11px] tracking-[0.3em] text-bone/75 sm:block">
              4 УГЛА / SPB
            </span>
          </button>

          <nav className="hidden items-center gap-7 lg:flex">
            {LINKS.slice(0, 5).map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="group relative font-cond text-[11px] tracking-[0.26em] text-bone/70 transition-colors hover:text-bone"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-acid transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => go("contacts")}
              className="hidden min-h-[44px] items-center border border-bone/35 px-4 font-cond text-[10px] tracking-[0.26em] text-bone/85 transition-colors hover:border-acid hover:text-acid sm:inline-flex"
            >
              НЕВСКИЙ, 1
            </button>
            <button
              onClick={() => setMenu(true)}
              className="flex min-h-[44px] items-center gap-2 border border-bone/35 px-4 py-3 font-cond text-[10px] tracking-[0.26em] text-bone/85 transition-colors hover:border-acid hover:text-acid lg:hidden"
            >
              МЕНЮ
              <span className="flex flex-col gap-[3px]">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[110] tex-concrete"
          >
            <div className="absolute inset-0 tex-scratch opacity-[0.07]" />
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between px-4 py-3 sm:px-7 sm:py-4">
                <span className="font-cond text-[11px] tracking-[0.3em] text-dust">
                  4 УГЛА / НАВИГАЦИЯ
                </span>
                <button
                  onClick={() => setMenu(false)}
                  className="min-h-[44px] border border-bone/35 px-4 py-3 font-cond text-[10px] tracking-[0.26em] hover:border-blood hover:text-blood"
                >
                  ЗАКРЫТЬ ✕
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-center gap-1 px-5 sm:px-10">
                {LINKS.map((l, i) => (
                  <motion.button
                    key={l.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.5 }}
                    onClick={() => go(l.id)}
                    className="group flex items-baseline gap-4 border-b border-white/10 py-3 text-left"
                  >
                    <span className="font-cond text-[10px] tracking-[0.3em] text-acid">
                      {l.n}
                    </span>
                    <span className="display text-[8vw] leading-none transition-colors duration-300 group-hover:text-acid sm:text-[5vw]">
                      {l.label}
                    </span>
                  </motion.button>
                ))}
              </div>

              <div className="px-5 pb-8 font-cond text-[10px] tracking-[0.3em] text-dust sm:px-10">
                СПБ, НЕВСКИЙ ПРОСПЕКТ, 1 · +7 (812) 555-44-21
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
