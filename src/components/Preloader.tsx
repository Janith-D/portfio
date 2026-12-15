"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import RainGlassBackground from "./RainGlassBackground";

// Client-only dynamic import of Three.js canvas
const BootRobot = dynamic(() => import("./BootRobot"), { ssr: false });

export default function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);
  const [reduced, setReduced] = useState(false);
  const progress = useRef(0); // 0 to 1, read by the robot every frame

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    const ready = () => {
      root.dataset.ready = "1";
      window.dispatchEvent(new Event("portfolio:ready"));
    };

    // If returning visitor in this session, skip the boot screen instantly
    let isBooted = false;
    try {
      isBooted = !!sessionStorage.getItem("booted");
    } catch {}

    if (isBooted || root.dataset.boot !== "1") {
      ready();
      setGone(true);
      return;
    }

    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(rm);
    const duration = rm ? 500 : 3800; // time for the robot to roam the screen
    const finishWait = rm ? 200 : 900; // time for the robot to glide to centre and wave
    const start = performance.now();
    let raf = 0;
    const timers: number[] = [];

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const v = 1 - Math.pow(1 - t, 2.2);
      progress.current = t < 1 ? v : 1;
      setN(Math.round(v * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      timers.push(
        window.setTimeout(() => {
          setOut(true);
          ready();
          try {
            sessionStorage.setItem("booted", "1");
          } catch {}
          timers.push(
            window.setTimeout(() => {
              delete root.dataset.boot;
              setGone(true);
            }, 850)
          );
        }, finishWait)
      );
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`boot${out ? " out" : ""}`} role="status" aria-live="polite">
      {/* Dark rain glass canvas background layer for preloader */}
      <RainGlassBackground style={{ zIndex: 0 }} />
      {mounted && !reduced && (
        <div
          className="boot-canvas"
          aria-hidden="true"
          style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", zIndex: 5, pointerEvents: "none" }}
        >
          <BootRobot progress={progress} />
        </div>
      )}
      <strong>{n}%</strong>
      <p>Starting the portfolio</p>
      <div className="boot-bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${n / 100})` }} />
      </div>
    </div>
  );
}
