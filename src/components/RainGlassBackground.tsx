"use client";

import { useEffect, useRef } from "react";

interface StaticDrop {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  alpha: number;
}

interface TrickleDrop {
  x: number;
  y: number;
  r: number;
  speed: number;
  accel: number;
  hesitation: number;
  wobble: number;
  wobbleSpeed: number;
}

interface RainSplat {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

/**
 * Draws a photorealistic liquid water droplet onto the given 2D context.
 */
function drawDrop(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rot = 0,
  alpha = 1.0
) {
  ctx.save();
  ctx.translate(x, y);
  if (rot !== 0) ctx.rotate(rot);

  // 1. Outer Dark Refractive Shadow
  ctx.beginPath();
  ctx.ellipse(0.6, 1.2, rx * 1.08, ry * 1.08, 0, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(0, 0, 0, ${0.55 * alpha})`;
  ctx.fill();

  // 2. Water Body
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  const bodyGrad = ctx.createRadialGradient(
    -rx * 0.25,
    -ry * 0.3,
    rx * 0.05,
    0,
    0,
    Math.max(rx, ry)
  );
  bodyGrad.addColorStop(0, `rgba(32, 58, 80, ${0.55 * alpha})`);
  bodyGrad.addColorStop(0.5, `rgba(14, 28, 40, ${0.75 * alpha})`);
  bodyGrad.addColorStop(1, `rgba(2, 6, 10, ${0.92 * alpha})`);
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // 3. Dark Outer Meniscus Edge
  ctx.lineWidth = Math.max(0.65, rx * 0.12);
  ctx.strokeStyle = `rgba(1, 4, 8, ${0.95 * alpha})`;
  ctx.stroke();

  // 4. Bottom-Right Internal Caustic Reflection
  if (rx >= 2.0) {
    ctx.beginPath();
    ctx.ellipse(
      rx * 0.22,
      ry * 0.26,
      rx * 0.58,
      ry * 0.44,
      Math.PI / 4,
      0,
      Math.PI * 2
    );
    const causticGrad = ctx.createRadialGradient(
      rx * 0.22,
      ry * 0.26,
      0,
      rx * 0.22,
      ry * 0.26,
      rx * 0.58
    );
    causticGrad.addColorStop(0, `rgba(180, 225, 255, ${0.45 * alpha})`);
    causticGrad.addColorStop(0.6, `rgba(90, 145, 185, ${0.18 * alpha})`);
    causticGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = causticGrad;
    ctx.fill();
  }

  // 5. Specular Highlight
  ctx.beginPath();
  ctx.ellipse(
    -rx * 0.34,
    -ry * 0.36,
    Math.max(0.7, rx * 0.36),
    Math.max(0.5, ry * 0.24),
    -Math.PI / 4,
    0,
    Math.PI * 2
  );
  ctx.fillStyle = `rgba(255, 255, 255, ${0.96 * alpha})`;
  ctx.fill();

  if (rx >= 4.0) {
    ctx.beginPath();
    ctx.arc(rx * 0.25, ry * 0.28, Math.max(0.4, rx * 0.09), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${0.65 * alpha})`;
    ctx.fill();
  }

  ctx.restore();
}

export function RainGlassBackground({ style }: { style?: React.CSSProperties } = {}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Offscreen cache for static background + ~800 static droplets (rendered once per resize)
    const staticCanvas = document.createElement("canvas");
    const staticCtx = staticCanvas.getContext("2d", { alpha: false });

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let trickles: TrickleDrop[] = [];
    let splats: RainSplat[] = [];

    const createTrickle = (startY?: number): TrickleDrop => {
      const r = 3.5 + Math.random() * 5.0;
      return {
        x: 20 + Math.random() * Math.max(100, width - 40),
        y: startY !== undefined ? startY : -30 - Math.random() * (height * 0.5),
        r,
        speed: 0.55 + Math.random() * 1.25,
        accel: 0,
        hesitation: Math.random() * 80,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.04 + Math.random() * 0.05,
      };
    };

    const renderStaticCache = () => {
      if (!staticCtx) return;
      staticCanvas.width = Math.floor(width * dpr);
      staticCanvas.height = Math.floor(height * dpr);
      staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Atmospheric Wet Night Glass Background
      const bgGrad = staticCtx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, "#0d1b26");
      bgGrad.addColorStop(0.35, "#08131c");
      bgGrad.addColorStop(0.7, "#04090e");
      bgGrad.addColorStop(1, "#020407");
      staticCtx.fillStyle = bgGrad;
      staticCtx.fillRect(0, 0, width, height);

      // Vignette
      const vignette = staticCtx.createRadialGradient(
        width * 0.5,
        height * 0.4,
        width * 0.15,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75
      );
      vignette.addColorStop(0, "rgba(18, 36, 52, 0.25)");
      vignette.addColorStop(0.6, "rgba(8, 16, 24, 0.12)");
      vignette.addColorStop(1, "rgba(0, 0, 0, 0.82)");
      staticCtx.fillStyle = vignette;
      staticCtx.fillRect(0, 0, width, height);

      // 2. Pre-render static condensation droplets onto offscreen layer
      const count = Math.min(700, Math.floor((width * height) / 2600));
      const staticDrops: StaticDrop[] = [];
      for (let i = 0; i < count; i++) {
        const rand = Math.random();
        let r = 1.0;
        let ry = 1.0;
        if (rand < 0.65) {
          r = 0.9 + Math.random() * 1.9;
          ry = r;
        } else if (rand < 0.9) {
          r = 3.0 + Math.random() * 3.5;
          ry = r * (0.9 + Math.random() * 0.25);
        } else {
          r = 7.0 + Math.random() * 6.5;
          ry = r * (1.05 + Math.random() * 0.35);
        }
        staticDrops.push({
          x: Math.random() * width,
          y: Math.random() * height,
          rx: r,
          ry,
          rot: (Math.random() - 0.5) * 0.4,
          alpha: 0.75 + Math.random() * 0.25,
        });
      }

      for (let i = 0; i < staticDrops.length; i++) {
        const d = staticDrops[i];
        drawDrop(staticCtx, d.x, d.y, d.rx, d.ry, d.rot, d.alpha);
      }
    };

    const initScene = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      renderStaticCache();

      trickles = [];
      const trickleCount = prefersReducedMotion ? 0 : Math.min(14, Math.max(8, Math.floor(width / 140)));
      for (let i = 0; i < trickleCount; i++) {
        trickles.push(createTrickle(Math.random() * height));
      }
      splats = [];
    };

    let resizeTimer = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(initScene, 120);
    };

    initScene();

    let frameCount = 0;
    let isPaused = document.hidden;

    const render = () => {
      if (isPaused) return;
      frameCount++;

      // Single fast blit of cached static background + static droplets
      ctx.drawImage(staticCanvas, 0, 0, width, height);

      if (!prefersReducedMotion) {
        for (let i = 0; i < trickles.length; i++) {
          const t = trickles[i];
          t.hesitation -= 1;
          if (t.hesitation <= 0) {
            t.accel = Math.min(t.accel + 0.14, 4.2);
            if (Math.random() < 0.024) {
              t.hesitation = 25 + Math.random() * 65;
              t.accel = 0.2;
            }
          } else {
            t.accel = Math.max(t.accel * 0.93, 0.15);
          }

          t.wobble += t.wobbleSpeed;
          const currentSpeed = t.speed + t.accel;
          t.y += currentSpeed;
          t.x += Math.sin(t.wobble) * 0.55;

          const stretch = Math.min(1.4, 1.0 + currentSpeed * 0.1);
          drawDrop(ctx, t.x, t.y, t.r * 0.92, t.r * stretch, 0, 0.95);

          if (t.y > height + 40) {
            trickles[i] = createTrickle(-20);
          }
        }

        if (frameCount % 85 === 0 && Math.random() < 0.5) {
          splats.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 1,
            alpha: 0.5,
          });
        }

        for (let i = splats.length - 1; i >= 0; i--) {
          const sp = splats[i];
          sp.r += 0.45;
          sp.alpha -= 0.018;
          if (sp.alpha <= 0) {
            splats.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(180, 225, 255, ${sp.alpha * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
      if (!isPaused && !prefersReducedMotion) {
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (prefersReducedMotion) {
      ctx.drawImage(staticCanvas, 0, 0, width, height);
    } else if (!isPaused) {
      animId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
        display: "block",
        ...style,
      }}
    />
  );
}

export default RainGlassBackground;
