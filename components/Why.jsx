"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Photo from "@/components/Photo";
import { SectionHead } from "@/components/Bits";

/**
 * ПОЧЕМУ 4 УГЛА — четыре причины.
 * На десктопе карточки стоят в ряд, а при наведении на блок
 * складываются в один квадрат: четыре угла — одна комната.
 */

const CARDS = [
  {
    n: "01",
    title: "ИСКУССТВО",
    text: "Картины петербургского художника. Все работы можно купить.",
    accent: "#c8ff23",
    icon: "brush",
    img: "/images/photo2.jpg",
  },
  {
    n: "02",
    title: "STREETWEAR",
    text: "Первая офлайн-точка BLATOSPHERA в Санкт-Петербурге.",
    accent: "#efece4",
    icon: "hanger",
    img: "/images/clo4.jpg",
  },
  {
    n: "03",
    title: "МУЗЫКА",
    text: "Репетиции, запись музыки и открытые выступления.",
    accent: "#d81f26",
    icon: "wave",
    img: "/images/sou2.jpg",
  },
  {
    n: "04",
    title: "ЧАЙ",
    text: "Стол справа от входа: пуэр, улун и разговоры, которые важнее релиза.",
    accent: "#e8a34a",
    icon: "cup",
    img: "/images/tea1.jpg",
  },
];

export default function Why() {
  const stage = useRef(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [desktop, setDesktop] = useState(false);
  const [folded, setFolded] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const set = () => setDesktop(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;

    // меряем сразу, не дожидаясь наблюдателя: иначе при отсутствии
    // кадров (свёрнутая вкладка, фоновый рендер) карточки не появятся
    const measure = () => {
      const r = el.getBoundingClientRect();
      setBox((prev) =>
        prev.w === r.width && prev.h === r.height ? prev : { w: r.width, h: r.height }
      );
    };
    measure();

    window.addEventListener("resize", measure);
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measure);
      ro.observe(el);
    }
    return () => {
      window.removeEventListener("resize", measure);
      if (ro) ro.disconnect();
    };
  }, [desktop]);

  const gap = 18;
  const S = Math.min(box.h, box.w * 0.56, 560);
  const half = S / 2;
  const x0 = (box.w - S) / 2;
  const y0 = (box.h - S) / 2;
  const cardW = box.w > 0 ? (box.w - gap * 3) / 4 : 0;

  const layout = (i) => {
    if (!desktop || box.w === 0) return {};
    if (folded) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      return {
        x: x0 + col * half,
        y: y0 + row * half,
        width: half,
        height: half,
        rotate: 0,
      };
    }
    return {
      x: i * (cardW + gap),
      y: 0,
      width: cardW,
      height: box.h,
      rotate: [-1.4, 0.9, -0.7, 1.2][i],
    };
  };

  return (
    <section id="why" className="relative overflow-hidden bg-coal py-16 sm:py-36">
      <div className="absolute inset-0 tex-concrete opacity-60" />
      <div className="absolute inset-0 tex-scratch opacity-[0.05]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead
          index="06"
          kicker="ЗАЧЕМ ПРИХОДИТЬ"
          title={
            <>
              ПОЧЕМУ
              <br />
              <span className="text-acid">4 УГЛА</span>
            </>
          }
          sub={
            desktop
              ? "Наведи на блок — четыре угла сойдутся в одну комнату."
              : "Четыре причины, которые в итоге сходятся в одну комнату."
          }
        />

        {/* ДЕСКТОП: складывающийся квадрат */}
        {desktop ? (
          <div
            ref={stage}
            onMouseEnter={() => setFolded(true)}
            onMouseLeave={() => setFolded(false)}
            className="relative mt-16 h-[560px] w-full"
          >
            {/* красный шов, проявляется в собранном виде */}
            <motion.div
              className="pointer-events-none absolute z-20"
              animate={{ opacity: folded ? 1 : 0 }}
              transition={{ duration: 0.4, delay: folded ? 0.35 : 0 }}
              style={{ left: x0, top: y0, width: S, height: S }}
            >
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-blood/70" />
              <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-blood/70" />
              <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink/85 backdrop-blur-sm">
                <span className="display text-[15px] text-acid">4У</span>
              </span>
            </motion.div>

            {box.w > 0 && CARDS.map((c, i) => (
              <motion.article
                key={c.title}
                className="absolute left-0 top-0 origin-center"
                initial={false}
                animate={layout(i)}
                transition={{
                  type: "spring",
                  stiffness: 130,
                  damping: 20,
                  delay: folded ? i * 0.045 : (3 - i) * 0.035,
                }}
              >
                <Card c={c} folded={folded} />
              </motion.article>
            ))}
          </div>
        ) : (
          /* МОБИЛЬНЫЕ: сетка 2×2.
             Не aspect-ratio, а минимальная высота — при фиксированной
             пропорции описание не помещалось и обрезалось. */
          <div className="mt-12 grid grid-cols-2 gap-3">
            {CARDS.map((c) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="min-h-[250px] xs:min-h-[270px]"
              >
                <Card c={c} folded compact />
              </motion.article>
            ))}
          </div>
        )}

        <p className="mt-14 max-w-2xl text-[15px] leading-[1.9] text-dust">
          Ни один из четырёх углов не работает в одиночку. Художник слышит бит и меняет цвет,
          музыкант смотрит на стену и меняет строчку, а чай просто держит всех в одной комнате
          дольше, чем планировалось.
        </p>
      </div>
    </section>
  );
}

function Card({ c, folded, compact }) {
  return (
    <div
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden border border-white/12 bg-[#101114] transition-colors duration-500 hover:border-white/30 ${
        compact ? "gap-4 p-4" : "p-5 sm:p-6"
      }`}
    >
      {/* кадр под карточкой */}
      <Photo
        src={c.img}
        alt={c.title}
        grade="grade"
        className="!absolute inset-0 h-full w-full"
        imgClassName="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
        sizes="(max-width: 1024px) 50vw, 25vw"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/35 transition-opacity duration-500 group-hover:opacity-85" />
      <div className="pointer-events-none absolute inset-0 tex-noise opacity-[0.06]" />
      <span
        className="absolute inset-x-0 top-0 h-[3px] transition-all duration-500"
        style={{ background: c.accent, opacity: folded ? 0.95 : 0.55 }}
      />

      <div className="relative flex items-start justify-between">
        <span className="font-cond text-[10px] tracking-[0.3em] text-dust">{c.n}</span>
        <Icon name={c.icon} color={c.accent} />
      </div>

      <div className="relative">
        <h3
          className={`display leading-[0.9] ${
            !compact && (folded ? "text-[26px]" : "text-[34px]")
          } transition-all duration-500`}
          style={{
            color: folded ? c.accent : "#efece4",
            // на мобильных размер тянется за шириной карточки, чтобы
            // длинные слова («STREETWEAR») не вылезали за край
            ...(compact ? { fontSize: "clamp(11px, 3.4vw, 18px)" } : null),
          }}
        >
          {c.title}
        </h3>
        <p
          className={`mt-3 text-dust transition-all duration-500 ${
            compact ? "text-[11.5px] leading-[1.5]" : "text-[12.5px] leading-relaxed"
          } ${folded && !compact ? "max-h-0 opacity-0" : "max-h-40 opacity-100"}`}
        >
          {c.text}
        </p>
      </div>
    </div>
  );
}

function Icon({ name, color }) {
  const common = { stroke: color, strokeWidth: 1.4, fill: "none" };
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className="opacity-80">
      {name === "brush" && (
        <>
          <path d="M6 24c3 1 6-1 6-4l-2-2c-3 0-5 3-4 6Z" {...common} />
          <path d="M12 18 24 6l2 2-12 12" {...common} />
        </>
      )}
      {name === "hanger" && (
        <>
          <path d="M15 8a3 3 0 1 1 3 3c-2 0-3 1-3 3" {...common} />
          <path d="M15 14 5 21h20L15 14Z" {...common} />
        </>
      )}
      {name === "wave" && (
        <>
          {[6, 11, 16, 21, 26].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1={15 - [4, 9, 12, 7, 3][i]}
              x2={x}
              y2={15 + [4, 9, 12, 7, 3][i]}
              {...common}
            />
          ))}
        </>
      )}
      {name === "cup" && (
        <>
          <path d="M7 13h13v6a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-6Z" {...common} />
          <path d="M20 15h2a3 3 0 0 1 0 6h-2" {...common} />
          <path d="M11 9c1-1 0-2 0-3M15 9c1-1 0-2 0-3" {...common} />
        </>
      )}
    </svg>
  );
}
