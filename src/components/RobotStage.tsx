"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Client-only dynamic import of Three.js canvas
const Robot = dynamic(() => import("./Robot"), { ssr: false });

export default function RobotStage() {
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReduced(matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Returning visitor: loading screen already skipped
    if (document.documentElement.dataset.ready === "1") setReady(true);
    // First visit: wake up when the loading screen lifts
    const on = () => setReady(true);
    window.addEventListener("portfolio:ready", on);
    return () => window.removeEventListener("portfolio:ready", on);
  }, []);

  return (
    <div className="stage" role="img" aria-label="Interactive robot that follows your cursor">
      {mounted && <Robot ready={ready} reduced={reduced} />}
    </div>
  );
}