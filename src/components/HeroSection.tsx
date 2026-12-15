"use client";

import { useRef, useState } from "react";
import { me } from "@/data";
import { MeInfo } from "@/types";
import RobotStage from "./RobotStage";

interface HeroSectionProps {
  data?: MeInfo;
}

function splitHeadline(headline: string): [string, string] {
  const dotIdx = headline.indexOf(". ");
  if (dotIdx !== -1) {
    return [headline.slice(0, dotIdx + 1), headline.slice(dotIdx + 2)];
  }
  return [headline, ""];
}

export function HeroSection({ data = me }: HeroSectionProps) {
  const stageRef = useRef<HTMLElement | null>(null);
  const [activeSide, setActiveSide] = useState<"left" | "right" | null>(null);
  const [beam, setBeam] = useState({ mx: 50, my: 50 });
  const [firstPart, secondPart] = splitHeadline(data.headline);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setBeam({
      mx: Number(px.toFixed(1)),
      my: Number(py.toFixed(1)),
    });
    setActiveSide(px < 50 ? "left" : "right");
  };

  const handleMouseLeave = () => {
    setActiveSide(null);
    setBeam({ mx: 50, my: 50 });
  };

  return (
    <section
      ref={stageRef}
      className={`hero hero-split-stage${activeSide ? ` hero-split--${activeSide}` : ""}`}
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        {
          "--hero-mx": `${beam.mx}%`,
          "--hero-my": `${beam.my}%`,
        } as React.CSSProperties
      }
    >
      {/* FULL-HALF 3D ANIMATION BACKDROPS (Edge-to-Center 50% / 50%) */}
      <div
        className={`hero-half-stage hero-half-stage--left${
          activeSide === "left" ? " is-active" : activeSide === "right" ? " is-dimmed" : ""
        }`}
        aria-hidden="true"
      >
        <div className="holo-floor-grid holo-floor-grid--left" />
        <div className="orbit-ring orbit-ring-1" />
        <div className="orbit-ring orbit-ring-2" />
        <div className="orbit-ring orbit-ring-3" />
        <div className="orbit-core-glow orbit-core-glow--left" />
      </div>

      <div
        className={`hero-half-stage hero-half-stage--right${
          activeSide === "right" ? " is-active" : activeSide === "left" ? " is-dimmed" : ""
        }`}
        aria-hidden="true"
      >
        <div className="holo-floor-grid holo-floor-grid--right" />
        <div className="orbit-ring orbit-ring-a" />
        <div className="orbit-ring orbit-ring-b" />
        <div className="orbit-ring orbit-ring-c" />
        <div className="orbit-core-glow orbit-core-glow--right" />
      </div>

      <div className="hero-cursor-beam" aria-hidden="true" />

      <div className="wrap hero-split-wrapper">
        <div className="hero-split-grid">
          {/* LEFT HALF HEADLINE */}
          <div
            className={`hero-3d-zone hero-3d-zone--left${
              activeSide === "left" ? " is-active" : activeSide === "right" ? " is-dimmed" : ""
            }`}
            onFocus={() => setActiveSide("left")}
            tabIndex={0}
            role="region"
            aria-label={firstPart}
          >
            <div className="hero-3d-text-group">
              <h1 className="hero-3d-title hero-3d-title--left">{firstPart}</h1>
            </div>
          </div>

          {/* CENTER ANCHOR: 3D Forge-Bot */}
          <div className="hero-center-robot">
            <div className="hero-center-aura" aria-hidden="true" />
            <RobotStage />
          </div>

          {/* RIGHT HALF HEADLINE */}
          <div
            className={`hero-3d-zone hero-3d-zone--right${
              activeSide === "right" ? " is-active" : activeSide === "left" ? " is-dimmed" : ""
            }`}
            onFocus={() => setActiveSide("right")}
            tabIndex={0}
            role="region"
            aria-label={secondPart || "Solving Real World Problems."}
          >
            <div className="hero-3d-text-group hero-3d-text-group--right">
              <h2 className="hero-3d-title hero-3d-title--right">
                {secondPart || "Solving Real World Problems."}
              </h2>
            </div>
          </div>
        </div>

        {/* BOTTOM CENTER BAR */}
        <div className="hero-bottom-bar">
          <p className="hero-bottom-role">
            {data.name} · {data.role}
          </p>
          <div className="row hero-bottom-actions">
            <a className="btn" href="#projects">
              See selected work
            </a>
            <a className="btn-ghost" href={data.resume} download="JanithDharmasiri.pdf">
              Download résumé
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
