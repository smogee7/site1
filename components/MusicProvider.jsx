"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { createBeat } from "@/lib/beat";

/**
 * Звук сайта.
 *
 * Основной источник — файл public/audio/track.mp3 (положи туда свой трек).
 * Если файла нет, включается запасной синтезированный бит из lib/beat.js,
 * чтобы плеер никогда не оказывался пустым.
 */

export const TRACK_URL = "/audio/track.mp3";

const MusicCtx = createContext({
  playing: false,
  volume: 0.55,
  source: "beat",
  play: () => {},
  pause: () => {},
  toggle: () => {},
  setVolume: () => {},
});

export const useMusic = () => useContext(MusicCtx);

export default function MusicProvider({ children }) {
  const audio = useRef(null);
  const beat = useRef(null);
  const [source, setSource] = useState("beat"); // "file" | "beat"
  const [playing, setPlaying] = useState(false);
  const [volume, setVol] = useState(0.55);

  /* ищем пользовательский трек один раз при загрузке */
  useEffect(() => {
    let cancelled = false;

    fetch(TRACK_URL, { method: "HEAD" })
      .then((r) => {
        if (cancelled || !r.ok) return;
        const el = new Audio(TRACK_URL);
        el.loop = true;
        el.preload = "metadata";
        el.volume = 0.55;
        audio.current = el;
        setSource("file");
      })
      .catch(() => {
        /* файла нет — остаёмся на синтезированном бите */
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (beat.current) beat.current.dispose();
      if (audio.current) audio.current.pause();
      beat.current = null;
      audio.current = null;
    };
  }, []);

  const play = useCallback(async () => {
    if (audio.current) {
      audio.current.volume = volume;
      try {
        await audio.current.play();
        setPlaying(true);
      } catch (e) {
        /* браузер не дал автоплей — гость нажмёт ещё раз */
      }
      return;
    }
    if (!beat.current) beat.current = createBeat();
    beat.current.setVolume(volume);
    await beat.current.start();
    setPlaying(true);
  }, [volume]);

  const pause = useCallback(() => {
    if (audio.current) audio.current.pause();
    if (beat.current) beat.current.stop();
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    playing ? pause() : play();
  }, [playing, play, pause]);

  const setVolume = useCallback((v) => {
    setVol(v);
    if (audio.current) audio.current.volume = v;
    if (beat.current) beat.current.setVolume(v);
  }, []);

  /* вкладку свернули — звук замолкает */
  useEffect(() => {
    const onVis = () => {
      if (!playing) return;
      if (document.hidden) {
        if (audio.current) audio.current.pause();
        if (beat.current) beat.current.stop();
      } else {
        if (audio.current) audio.current.play().catch(() => {});
        else if (beat.current) beat.current.start();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [playing]);

  return (
    <MusicCtx.Provider value={{ playing, volume, source, play, pause, toggle, setVolume }}>
      {children}
    </MusicCtx.Provider>
  );
}
