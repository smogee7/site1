"use client";

import { useEffect, useState } from "react";
import { SectionHead, Sticker, TechRule } from "@/components/Bits";
import { lockScroll } from "@/components/SmoothScroll";

/**
 * Яндекс.Карты. Виджет /map-widget/v1 работает без ключа и токенов,
 * достаточно iframe. Метка (pt=…,pm2rdm) привязана к координатам,
 * поэтому при перетаскивании карты она остаётся на месте.
 */
const LAT = 59.9375;
const LON = 30.3086;
const POINT = `${LON},${LAT},pm2rdm`;

const widget = (z) =>
  `https://yandex.ru/map-widget/v1/?ll=${LON}%2C${LAT}&z=${z}&pt=${POINT}`;

const EMBED = widget(16);
const EMBED_WIDE = widget(17);
const EXTERNAL = `https://yandex.ru/maps/?ll=${LON}%2C${LAT}&z=17&pt=${POINT}`;

const HOURS = [
  ["ПН — ЧТ", "14:00 — 23:00"],
  ["ПТ — СБ", "14:00 — ПОКА НЕ РАЗОЙДЁМСЯ"],
  ["ВС", "12:00 — 22:00 · ЧАЙ"],
];

export default function Contacts() {
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    lockScroll(mapOpen);
    const onKey = (e) => e.key === "Escape" && setMapOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [mapOpen]);

  return (
    <section id="contacts" className="relative overflow-hidden bg-ink py-16 sm:py-36">
      <div className="absolute inset-0 tex-concrete opacity-40" />
      <div className="absolute inset-0 tex-brick opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHead
          index="07"
          kicker="КАК НАЙТИ"
          title={
            <>
              ДВЕРЬ
              <br />
              <span className="outline-txt">БЕЗ ВЫВЕСКИ</span>
            </>
          }
          sub="Вывески нет. Есть тяжёлая металлическая дверь и наклейка с четырьмя углами на уровне глаз. Толкай — открыто."
        />

        <TechRule label="КООРДИНАТЫ / 59.9375 N — 30.3086 E" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* данные */}
          <div className="lg:col-span-5">
            <dl className="space-y-8">
              <div>
                <dt className="font-cond text-[10px] tracking-[0.3em] text-dust">АДРЕС</dt>
                <dd className="display mt-3 text-[6vw] leading-[0.95] sm:text-[34px]">
                  САНКТ-ПЕТЕРБУРГ,
                  <br />
                  НЕВСКИЙ ПРОСПЕКТ, 1
                </dd>
              </div>

              <div>
                <dt className="font-cond text-[10px] tracking-[0.3em] text-dust">ТЕЛЕФОН</dt>
                <dd className="mt-3">
                  <a
                    href="tel:+78125554421"
                    className="display inline-flex min-h-[44px] items-center text-[6vw] leading-none transition-colors duration-300 hover:text-acid sm:text-[34px]"
                  >
                    +7 (812) 555-44-21
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-cond text-[10px] tracking-[0.3em] text-dust">ЧАСЫ</dt>
                <dd className="mt-3 space-y-2">
                  {HOURS.map(([d, t]) => (
                    <div
                      key={d}
                      className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2"
                    >
                      <span className="font-cond text-[12px] tracking-[0.22em] text-bone/85">
                        {d}
                      </span>
                      <span className="font-cond text-[11px] tracking-[0.18em] text-dust">
                        {t}
                      </span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Sticker tone="acid" rotate={-4}>
                ВХОД СВОБОДНЫЙ
              </Sticker>
              <Sticker tone="ink" rotate={3}>
                ЗВОНИ, ЕСЛИ ДВЕРЬ НЕ ПОДДАЁТСЯ
              </Sticker>
            </div>
          </div>

          {/* карта */}
          <div className="lg:col-span-7">
            <button
              onClick={() => setMapOpen(true)}
              className="group relative block w-full overflow-hidden border border-white/15 text-left"
              aria-label="Открыть карту в большом окне"
            >
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
                {/* Превью не интерактивно, поэтому фильтр здесь дёшев:
                    применяется один раз, а не к каждому кадру карты.
                    Пока открыта модалка, превью снимается — иначе на
                    странице живут сразу два виджета карты. */}
                {!mapOpen && (
                  <iframe
                    src={EMBED}
                    title="Карта: Невский проспект, 1"
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    style={{
                      border: 0,
                      filter: "grayscale(1) invert(0.92) contrast(0.9) brightness(0.9)",
                    }}
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-ink/35 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-60" />
                <div className="pointer-events-none absolute inset-0 scanlines opacity-20" />

                {/* своей метки нет: её рисует сам виджет Яндекса,
                    иначе на превью было бы две точки */}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4 sm:p-5">
                  <span className="font-cond text-[10px] tracking-[0.28em] text-bone/80">
                    ЯНДЕКС.КАРТЫ · НЕВСКИЙ, 1
                  </span>
                  <span className="border border-acid/70 bg-ink/70 px-3 py-1.5 font-cond text-[10px] tracking-[0.24em] text-acid backdrop-blur-sm transition-colors group-hover:bg-acid group-hover:text-ink">
                    РАЗВЕРНУТЬ ⤢
                  </span>
                </div>
              </div>
            </button>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ["МЕТРО", "АДМИРАЛТЕЙСКАЯ · 7 МИН"],
                ["ОРИЕНТИР", "АРКА, ВТОРОЙ ДВОР"],
                ["ЭТАЖ", "ЦОКОЛЬ, ДВЕРЬ БЕЗ ТАБЛИЧКИ"],
              ].map(([k, v]) => (
                <div key={k} className="border border-white/12 p-4">
                  <div className="font-cond text-[9px] tracking-[0.3em] text-acid">{k}</div>
                  <div className="mt-2 font-cond text-[11px] leading-relaxed tracking-[0.16em] text-bone/80">
                    {v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <MapModal open={mapOpen} onClose={() => setMapOpen(false)} />
    </section>
  );
}

function MapModal({ open, onClose }) {
  /**
   * Карта монтируется не сразу, а когда окно уже открылось и замерло.
   * Живой iframe внутри анимируемого контейнера — это перерисовка карты
   * на каждом кадре анимации, отсюда и тормоза при раскрытии.
   */
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (!open) {
      setMapReady(false);
      return;
    }
    const t = setTimeout(() => setMapReady(true), 380);
    return () => clearTimeout(t);
  }, [open]);

  // Без AnimatePresence: анимация закрытия задерживала размонтирование,
  // и живой iframe карты успевал ещё немного пожить поверх страницы.
  // Здесь он выгружается ровно в момент закрытия.
  if (!open) return null;

  return (
    <>
      {open && (
        <div
          data-modal
          className="fixed inset-0 z-[130] flex items-center justify-center p-3 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Карта расположения 4 УГЛА"
        >
          <div className="absolute inset-0 bg-black/92" onClick={onClose} />

          <div className="relative flex h-full max-h-[92vh] w-full max-w-[1200px] flex-col border border-white/20 bg-ink">
            <div className="flex items-center justify-between border-b border-white/12 px-4 py-3 sm:px-6">
              <div>
                <div className="display text-[16px] sm:text-[20px]">НЕВСКИЙ ПРОСПЕКТ, 1</div>
                <div className="mt-1 font-cond text-[10px] tracking-[0.28em] text-dust">
                  САНКТ-ПЕТЕРБУРГ · 59.9375 N, 30.3086 E
                </div>
              </div>
              <button
                onClick={onClose}
                className="min-h-[44px] shrink-0 border border-bone/35 px-4 font-cond text-[10px] tracking-[0.26em] transition-colors hover:border-blood hover:text-blood"
              >
                ЗАКРЫТЬ ✕
              </button>
            </div>

            <div className="relative flex-1 overflow-hidden bg-[#0d0e11]">
              {/* Фильтра здесь тоже нет намеренно: карту тянут и зумят,
                  а CSS-фильтр пересчитывался бы на каждом её кадре.
                  Метку рисует сам виджет Яндекса. */}
              {mapReady ? (
                <iframe
                  src={EMBED_WIDE}
                  title="Подробная карта: Невский проспект, 1"
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0 }}
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-cond text-[10px] tracking-[0.3em] text-dust">
                    ЗАГРУЖАЕМ КАРТУ…
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-white/12 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              {/* подсказку прячем на узких экранах: на телефоне она съедала
                  высоту, которая нужнее самой карте */}
              <span className="hidden font-cond text-[10px] tracking-[0.26em] text-dust sm:block">
                КАРТУ МОЖНО ТЯНУТЬ И МАСШТАБИРОВАТЬ · МЫ ПОД МЕТКОЙ
              </span>
              <div className="flex flex-wrap gap-2">
                <a
                  href={EXTERNAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-bone/35 px-4 font-cond text-[10px] tracking-[0.24em] transition-colors hover:border-acid hover:text-acid sm:flex-none"
                >
                  ОТКРЫТЬ В ЯНДЕКС.КАРТАХ ↗
                </a>
                <a
                  href="tel:+78125554421"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-acid bg-acid px-4 font-cond text-[10px] tracking-[0.24em] text-ink transition-colors hover:bg-transparent hover:text-acid sm:flex-none"
                >
                  +7 (812) 555-44-21
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
