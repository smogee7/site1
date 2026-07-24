"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Плавный скролл Lenis, синхронизированный с тикером GSAP,
 * чтобы ScrollTrigger и параллаксы шли кадр-в-кадр.
 * Инстанс кладём в window.__lenis — им пользуются якоря и модалки.
 */
export default function SmoothScroll({ children }) {
  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.registerPlugin(ScrollTrigger);
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.7,
    });

    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return children;
}

/** Прокрутка к секции с учётом Lenis */
export function scrollToId(id, { immediate = false } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: 0, duration: immediate ? 0 : 1.6, immediate });
  } else {
    el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}

/**
 * Блокировка прокрутки под модалками.
 * Заодно вешает на <html> класс modal-open: он гасит зерно, пыль и все
 * декоративные анимации страницы. Пока сверху крутится карта, каждый её
 * кадр иначе тянет за собой перекомпоновку всего, что анимируется снизу.
 */
export function lockScroll(locked) {
  if (window.__lenis) {
    locked ? window.__lenis.stop() : window.__lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
  document.documentElement.classList.toggle("modal-open", !!locked);
}
