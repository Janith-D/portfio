"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, Suspense } from "react";
import * as THREE from "three";
import { Bot, Studio, type Mode, type Script } from "./Robot";

const { clamp, damp, lerp } = THREE.MathUtils;
const ease = (x: number) => 1 - Math.pow(1 - x, 3);
const easeIO = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/** The robot zooms around the whole screen while loading, then glides to the centre and waves. */
function Roamer({ progress }: { progress: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null!);
  const script = useRef<Script>({ mood: "wake", lookX: 0, lookY: 0 });
  const r = useRef({
    u: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    tilt: 0,
    rollAt: -1,
    rollDir: -1,
    nextRoll: 2.4,
    waveAt: -10,
    nextWave: 5,
    finishAt: -1,
  });

  useFrame((s, dt) => {
    if (!g.current) return;
    const t = s.clock.elapsedTime;
    const st = r.current;
    const p = progress.current ?? 0;
    const W = s.viewport.width;
    const H = s.viewport.height;

    // Viewport-aware sizing
    const s0 = clamp((H * 0.38) / 4.4, 0.32, 0.95); // roaming size
    const sEnd = Math.min((H * 0.65) / 4.4, s0 * 1.8); // size at the end
    const done = p >= 1;
    if (done && st.finishAt < 0) st.finishAt = t;
    const f = done ? ease(clamp((t - st.finishAt) / 0.7, 0, 1)) : 0;
    const intro = ease(clamp(t / 0.9, 0, 1)); // fast, confident entrance

    // Lissajous path across the full screen; it speeds up as loading progresses
    st.u += dt * (0.9 + p * 1.1);
    const rx = Math.max(W / 2 - 1.2 * s0, 0);
    const ry = Math.max(H / 2 - 2.0 * s0, 0);
    const x = lerp(Math.sin(st.u * 0.9) * rx * intro, 0, f);
    const y = lerp(Math.sin(st.u * 1.35) * ry * intro, 0, f);
    const d = Math.max(dt, 0.001);
    st.vx = damp(st.vx, (x - st.x) / d, 8, dt);
    st.vy = damp(st.vy, (y - st.y) / d, 8, dt);
    st.x = x;
    st.y = y;

    // Barrel roll every few seconds, in the direction of travel
    if (!done && p > 0.05 && st.rollAt < 0 && t > st.nextRoll) {
      st.rollAt = t;
      st.rollDir = st.vx >= 0 ? -1 : 1;
      st.nextRoll = t + 3.4;
    }
    const rollP = st.rollAt >= 0 ? clamp((t - st.rollAt) / 0.95, 0, 1) : 0;
    if (rollP >= 1) st.rollAt = -1;

    // Lean into the motion and turn to face the direction it is heading
    st.tilt = damp(st.tilt, clamp(-st.vx * 0.05, -0.45, 0.45) * (1 - f), 6, dt);
    g.current.rotation.z = st.tilt + easeIO(rollP) * Math.PI * 2 * st.rollDir;
    g.current.rotation.y = damp(g.current.rotation.y, clamp(st.vx * 0.1, -0.6, 0.6) * (1 - f), 5, dt);

    const sc = lerp(s0, sEnd, f) * (0.55 + 0.45 * intro);
    g.current.scale.setScalar(sc);
    g.current.position.set(x, y - 0.45 * sc, 0);

    // Mood: wakes up, zooms (curious), cheers during rolls, waves now and then, waves at the end
    let mood: Mode = "curious";
    if (t < 0.9) mood = "wake";
    else if (done) mood = "wave";
    else if (rollP > 0) mood = "happy";
    else if (t - st.waveAt < 1.3) mood = "wave";
    else if (t > st.nextWave) {
      st.waveAt = t;
      st.nextWave = t + 5.5;
      mood = "wave";
    }
    script.current.mood = mood;
    script.current.lookX = clamp(st.vx * 0.3, -1, 1) * (1 - f);
    script.current.lookY = clamp(st.vy * 0.3, -1, 1) * (1 - f);
  });

  return (
    <group ref={g}>
      <Bot ready={true} reduced={false} script={script} />
    </group>
  );
}

export default function BootRobot({ progress }: { progress: React.RefObject<number> }) {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 8.2], fov: 34 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ width: "100%", height: "100%", pointerEvents: "none" }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} />
        <pointLight position={[-4, -2, 3]} intensity={0.8} color="#fc5000" />
        <Suspense fallback={null}>
          <Studio />
          <Roamer progress={progress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
