"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import SmoothScroll, { scrollToId, lockScroll } from "@/components/SmoothScroll";
import MusicProvider from "@/components/MusicProvider";
import Atmosphere from "@/components/Atmosphere";
import Nav from "@/components/Nav";
import Player from "@/components/Player";
import DoorTransition from "@/components/DoorTransition";

import Hero from "@/components/Hero";
import Walls from "@/components/Walls";
import Shop from "@/components/Shop";
import Space from "@/components/Space";
import Sound from "@/components/Sound";
import Tea from "@/components/Tea";
import Why from "@/components/Why";
import Contacts from "@/components/Contacts";
import Outro from "@/components/Outro";

import { PaintSweep } from "@/components/Bits";
import { GraffitiReveal, SecretSection, Toast, useSecretCode } from "@/components/EasterEggs";

export default function Page() {
  /* ---- тяжёлая дверь ---- */
  const [door, setDoor] = useState(false);
  const target = useRef("walls");

  const enter = useCallback((id = "walls") => {
    target.current = id;
    setDoor(true);
  }, []);

  const onShut = useCallback(() => {
    lockScroll(false);
    scrollToId(target.current, { immediate: true });
  }, []);

  /* ---- пасхалка №1: четыре клика по логотипу ---- */
  const [graffiti, setGraffiti] = useState(false);
  const clicks = useRef(0);
  const clickTimer = useRef(null);

  const onLogoClick = useCallback(() => {
    clicks.current += 1;
    clearTimeout(clickTimer.current);
    clickTimer.current = setTimeout(() => {
      clicks.current = 0;
    }, 1400);
    if (clicks.current >= 4) {
      clicks.current = 0;
      setGraffiti(true);
    }
  }, []);

  /* ---- пасхалка №2: набрать 4UGLA ---- */
  const [secret, setSecret] = useState(false);
  const [toast, setToast] = useState(null);

  const unlock = useCallback(() => {
    setSecret((was) => {
      if (!was) {
        setToast("ПЯТЫЙ УГОЛ ОТКРЫТ");
        setTimeout(() => scrollToId("secret"), 700);
        setTimeout(() => setToast(null), 4200);
      }
      return true;
    });
  }, []);

  useSecretCode(unlock);

  useEffect(() => () => clearTimeout(clickTimer.current), []);

  return (
    <MusicProvider>
      <SmoothScroll>
        <Atmosphere />
        <Nav onLogoClick={onLogoClick} />
        <Player />

        <DoorTransition open={door} onShut={onShut} onDone={() => setDoor(false)} />
        <GraffitiReveal open={graffiti} onClose={() => setGraffiti(false)} />
        <Toast show={!!toast} text={toast || ""} />

        <main>
          <Hero onEnter={() => enter("walls")} />

          <PaintSweep color="#c8ff23" className="relative z-10 -mb-1 bg-coal" />
          <Walls />

          <Shop />

          <Space />

          <PaintSweep color="#d81f26" flip className="relative z-10 -mt-1 bg-black" />
          <Sound />

          <Tea />

          <Why />

          {secret && <SecretSection />}

          <Contacts />

          <Outro onEnter={() => enter("contacts")} />
        </main>
      </SmoothScroll>
    </MusicProvider>
  );
}
