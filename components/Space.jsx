"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Photo from "@/components/Photo";
import { Sticker } from "@/components/Bits";
import { LOFT } from "@/lib/media";

/**
 * ПРОСТРАНСТВО — прогулка по залу.
 * Кадры листаются кнопками, стрелками и перетаскиванием мышью.
 * Колесо мыши намеренно не перехватывается: страница крутится как обычно.
 */

const STOPS = [
  {
    src: LOFT[0],
    n: "01",
    title: "ОТ ДВЕРИ",
    text: "Дверь ровно посередине зала. Отсюда видно всё сразу: кирпич, балки, свет из высоких окон и людей, которые чем-то заняты.",
  },
  {
    src: LOFT[1],
    n: "02",
    title: "ЛЕВОЕ КРЫЛО",
    text: "Столы в краске, банки, трафареты, работы прямо на стенах. Всё, что стоит на полу, кому-то нужно — не выбрасывай.",
  },
  {
    src: LOFT[2],
    n: "03",
    title: "СТУДИЯ",
    text: "Единственная отдельная комната в зале — там пишут рэп. Дверь закрыта, когда горит красная лампа над косяком.",
  },
];

export default function Space() {
  const scroller = useRef(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback((i) => {
    const el = scroller.current;
    if (!el) return;
    const slides = el.querySelectorAll("[data-slide]");
    const clamped = Math.max(0, Math.min(slides.length - 1, i));
    const slide = slides[clamped];
    if (!slide) return;
    el.scrollTo({ left: slide.offsetLeft - 20, behavior: "smooth" });
    setIndex(clamped);
  }, []);

  /* следим, на каком кадре остановились */
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const slides = [...el.querySelectorAll("[data-slide]")];
        const center = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let bestD = Infinity;
        slides.forEach((s, i) => {
          const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - center);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        setIndex(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* перетаскивание мышью */
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let moved = false;

    const onDown = (e) => {
      if (e.pointerType === "touch") return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.style.cursor = "grabbing";
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.style.cursor = "";
      if (moved) {
        const clickBlocker = (ev) => {
          ev.stopPropagation();
          ev.preventDefault();
        };
        el.addEventListener("click", clickBlocker, { capture: true, once: true });
        setTimeout(() => el.removeEventListener("click", clickBlocker, true), 60);
      }
    };

    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const onKey = (e) => {
    if (e.key === "ArrowRight") goTo(index + 1);
    if (e.key === "ArrowLeft") goTo(index - 1);
  };

  return (
    <section id="space" className="relative overflow-hidden bg-ink py-14 sm:py-28">
      <div className="absolute inset-0 tex-concrete opacity-45" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* шапка секции */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-cond text-[11px] tracking-[0.32em] text-acid">03</span>
              <span className="h-px w-8 bg-white/25" />
              <span className="font-cond text-[11px] tracking-[0.32em] text-dust">ПРОГУЛКА</span>
            </div>
            <h2 className="display mt-4 text-[9.5vw] leading-[0.85] sm:text-[8vw] lg:text-[5.6vw]">
              ПРО<span className="outline-acid">СТРАН</span>СТВО
            </h2>
          </div>

          {/* карточка с текстом — на подложке, чтобы не тонула в фоне */}
          <div className="max-w-lg border border-white/15 bg-[#111214] p-6 sm:p-7">
            <p className="display text-[26px] leading-[0.95] sm:text-[32px]">
              ПРОЙДИ <span className="text-acid">НАСКВОЗЬ</span>
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-bone/70">
              Один большой зал: дверь посередине, работы по стенам, чайный стол справа от входа
              и отдельная студия в глубине. Всё как есть — без ретуши и «дизайнерского ремонта».
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Sticker tone="ink" rotate={-4}>
                240 М²
              </Sticker>
            </div>
          </div>
        </div>

        {/* управление */}
        <div className="mt-10 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            {/* сама полоска тонкая, но кнопка вокруг неё — во весь палец */}
            {STOPS.map((s, i) => (
              <button
                key={s.n}
                onClick={() => goTo(i)}
                aria-label={`Кадр ${s.n}: ${s.title}`}
                className="group flex h-11 items-center px-1"
              >
                <span
                  className={`block h-[3px] transition-all duration-300 ${
                    i === index ? "w-12 bg-acid" : "w-6 bg-white/25 group-hover:bg-white/50"
                  }`}
                />
              </button>
            ))}
            <span className="ml-3 font-cond text-[10px] tracking-[0.28em] text-dust">
              {STOPS[index]?.n} / 0{STOPS.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ArrowBtn
              dir="prev"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
            />
            <ArrowBtn
              dir="next"
              disabled={index === STOPS.length - 1}
              onClick={() => goTo(index + 1)}
            />
          </div>
        </div>
      </div>

      {/* лента кадров */}
      <div
        ref={scroller}
        onKeyDown={onKey}
        tabIndex={0}
        aria-label="Кадры пространства"
        className="hide-scrollbar relative z-10 mt-6 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 outline-none sm:gap-8 sm:px-8"
      >
        {STOPS.map((s, i) => (
          <figure
            key={s.src}
            data-slide
            className="group relative w-[88vw] shrink-0 snap-start sm:w-[62vw] lg:w-[52vw]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Photo
                src={s.src}
                alt={s.title}
                grade="grade"
                className="h-full w-full"
                imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 88vw, 52vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/10 to-transparent" />

              <span className="absolute right-4 top-4 font-cond text-[10px] tracking-[0.24em] text-acid/80">
                ●REC 00:0{i + 1}:{String((i + 1) * 17).padStart(2, "0")}
              </span>

              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="display text-[28px] leading-none sm:text-[38px]">
                      {s.title}
                    </div>
                    <p className="mt-3 max-w-md text-[13px] leading-relaxed text-bone/75">
                      {s.text}
                    </p>
                  </div>
                  <span className="display shrink-0 text-[64px] leading-none text-white/10 sm:text-[92px]">
                    {s.n}
                  </span>
                </div>
              </figcaption>
            </div>
          </figure>
        ))}

        {/* финальная карточка */}
        <div className="flex w-[80vw] shrink-0 snap-start items-center sm:w-[36vw]">
          <div>
            <p className="display text-[30px] leading-[0.95] sm:text-[40px]">
              ДАЛЬШЕ —
              <br />
              ТОЛЬКО
              <br />
              <span className="text-blood">ВЖИВУЮ</span>
            </p>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-dust">
              Камера не передаёт запах краски и то, как звучит зал, когда включают колонки.
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-6 max-w-[1400px] px-5 sm:px-8">
        <span className="font-cond text-[10px] tracking-[0.28em] text-dust">
          ЛИСТАЙ СТРЕЛКАМИ ИЛИ ТЯНИ МЫШКОЙ
        </span>
      </div>
    </section>
  );
}

function ArrowBtn({ dir, onClick, disabled }) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.94 }}
      aria-label={dir === "next" ? "Следующий кадр" : "Предыдущий кадр"}
      className={`grid h-12 w-12 place-items-center border transition-colors sm:h-14 sm:w-14 ${
        disabled
          ? "border-white/10 text-white/20"
          : "border-bone/40 text-bone hover:border-acid hover:bg-acid hover:text-ink"
      }`}
    >
      <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
        <path
          d={dir === "next" ? "M1 7h15M11 2l5 5-5 5" : "M17 7H2M7 2 2 7l5 5"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="square"
        />
      </svg>
    </motion.button>
  );
}
