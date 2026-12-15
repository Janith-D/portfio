"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, Suspense } from "react";
import * as THREE from "three";

export type Mode = "sleep" | "wake" | "idle" | "curious" | "wave" | "happy";
export type Script = { mood: Mode; lookX: number; lookY: number };
type Pose = { sz: number; sx: number; ez: number; ex: number };

const C = { shell: "#f1efe9", rubber: "#1b1a1c", ink: "#070607", ember: "#fc5000" };
const COL = { sleep: new THREE.Color("#7a2a00"), ember: new THREE.Color("#fc5000"), sulfur: new THREE.Color("#f5f28e") };
const { damp, clamp } = THREE.MathUtils;
const ease3 = (x: number) => 1 - Math.pow(1 - x, 3);

// Soft, slightly glossy shell instead of hard metal
const shell = {
  color: C.shell,
  roughness: 0.55,
  clearcoat: 0.35,
  clearcoatRoughness: 0.4,
  sheen: 1,
  sheenRoughness: 0.6,
  sheenColor: "#ffffff",
} as const;

/** Draws the face shown on the visor screen. */
function drawFace(ctx: CanvasRenderingContext2D, W: number, H: number, mode: Mode, open: number, lx: number, ly: number, t: number) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = C.ink;
  ctx.fillRect(0, 0, W, H);
  const cx = W / 2,
    cy = H * 0.46,
    gap = W * 0.22;
  ctx.lineCap = "round";
  ctx.strokeStyle = C.ember;
  ctx.fillStyle = C.ember;
  ctx.shadowColor = C.ember;
  ctx.shadowBlur = 30;

  if (mode === "happy") {
    // ^ ^ eyes and a smile
    ctx.lineWidth = 22;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + s * gap, cy + 26, 46, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
    }
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy + 58, 34, Math.PI * 0.2, Math.PI * 0.8);
    ctx.stroke();
  } else if (open < 0.12) {
    // closed eyes (asleep or mid-blink)
    ctx.lineWidth = 18;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + s * gap - 34, cy + 12);
      ctx.lineTo(cx + s * gap + 34, cy + 12);
      ctx.stroke();
    }
    if (mode === "sleep") {
      ctx.shadowBlur = 0;
      ctx.font = "700 44px sans-serif";
      for (let i = 0; i < 3; i++) {
        const k = (t * 0.5 + i / 3) % 1;
        ctx.globalAlpha = 1 - k;
        ctx.fillText("z", W * 0.74 + i * 18, H * 0.34 - k * 46);
      }
      ctx.globalAlpha = 1;
    }
  } else {
    // open eyes; wider when curious
    const s = mode === "curious" ? 1.25 : mode === "wave" ? 1.1 : 1;
    const w = 62 * s,
      h = 104 * s * open;
    for (const sx of [-1, 1]) {
      const x = cx + sx * gap + lx * 30,
        y = cy - ly * 18;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(x - w / 2, y - h / 2, w, h, w / 2);
      } else {
        ctx.rect(x - w / 2, y - h / 2, w, h);
      }
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    if (open > 0.5) {
      ctx.fillStyle = "rgba(255,255,255,.85)";
      for (const sx of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(cx + sx * gap + lx * 30 - 10 * s, cy - ly * 18 - h * 0.22, 9 * s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (mode === "wave") {
      ctx.strokeStyle = C.ember;
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.arc(cx, cy + 70, 30, Math.PI * 0.2, Math.PI * 0.8);
      ctx.stroke();
    }
  }
  ctx.shadowBlur = 0;
}

export function Bot({
  ready = false,
  reduced = false,
  script,
}: {
  ready?: boolean;
  reduced?: boolean;
  script?: React.RefObject<Script>;
}) {
  const el = useThree((s) => s.gl.domElement);
  const root = useRef<THREE.Group>(null!);
  const head = useRef<THREE.Group>(null!);
  const torso = useRef<THREE.Group>(null!);
  const shR = useRef<THREE.Group>(null!);
  const elR = useRef<THREE.Group>(null!);
  const shL = useRef<THREE.Group>(null!);
  const elL = useRef<THREE.Group>(null!);
  const tip = useRef<THREE.Mesh>(null!);
  const heart = useRef<THREE.Mesh>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const m = useRef({ x: 0, y: 0, dist: 999, last: 0 });
  const a = useRef({
    hover: false,
    click: false,
    clicks: 0,
    gesture: "shrug" as "shrug" | "present",
    until: 0,
    wakeAt: -1,
    nextBlink: 3,
    blinkAt: -10,
    open: 0,
    lx: 0,
    ly: 0,
    jy: 0,
    vy: 0,
  });

  const canvas = useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = 192;
    return c;
  }, []);

  const ctx = useMemo(() => (canvas ? canvas.getContext("2d") : null), [canvas]);

  const tex = useMemo(() => {
    if (!canvas) return null;
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [canvas]);

  useEffect(() => {
    return () => {
      tex?.dispose();
    };
  }, [tex]);

  // Cursor tracking across the whole page, relative to the robot
  useEffect(() => {
    if (reduced || typeof window === "undefined") return;
    const move = (e: PointerEvent) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2,
        cy = r.top + r.height / 2;
      m.current.x = clamp((e.clientX - cx) / (window.innerWidth / 2), -1, 1);
      m.current.y = clamp((cy - e.clientY) / (window.innerHeight / 2), -1, 1);
      m.current.dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      m.current.last = performance.now();
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [el, reduced]);

  useFrame((s, dt) => {
    // Safety guard: ensure all parts are mounted before animating
    if (
      !root.current ||
      !head.current ||
      !torso.current ||
      !tip.current ||
      !heart.current ||
      !ring.current ||
      !shR.current ||
      !elR.current ||
      !shL.current ||
      !elL.current
    )
      return;

    const t = s.clock.elapsedTime,
      st = a.current;
    if (ready && st.wakeAt < 0) st.wakeAt = t;
    const since = ready ? t - st.wakeAt : -1;

    // Click: alternate between a shrug and a "look what I made" gesture, plus a hop
    if (st.click) {
      st.click = false;
      if (ready && !reduced && t > st.until) {
        st.clicks++;
        st.gesture = st.clicks % 2 ? "shrug" : "present";
        st.until = t + (st.gesture === "shrug" ? 1.5 : 2.3);
        st.vy = 3.6;
      }
    }

    // Personality state machine
    const near = !reduced && performance.now() - m.current.last < 3000 && m.current.dist < 340;
    let mode: Mode = !ready ? "sleep" : since < 2.4 ? "wake" : t < st.until ? "happy" : st.hover ? "wave" : near ? "curious" : "idle";
    if (script?.current) mode = script.current.mood; // preloader drives the mood
    else if (reduced && mode !== "sleep") mode = "idle";
    const curious = mode === "curious";
    const wakeE = mode === "sleep" ? 0 : mode === "wake" ? ease3(clamp(since / 1.2, 0, 1)) : 1;

    // Where it looks: the cursor, or a slow wander when nobody is moving the mouse
    let tx = m.current.x,
      ty = m.current.y;
    if (script?.current) {
      tx = script.current.lookX;
      ty = script.current.lookY;
    } else if (reduced || mode === "sleep") {
      tx = 0;
      ty = 0;
    } else if (performance.now() - m.current.last > 3000) {
      tx = Math.sin(t * 0.6) * 0.7;
      ty = Math.sin(t * 0.9) * 0.25;
    }

    // Head, neck and body
    head.current.rotation.y = damp(head.current.rotation.y, tx * 0.75, 6, dt);
    head.current.rotation.x = damp(head.current.rotation.x, -ty * 0.45 + (1 - wakeE) * 0.6, 6, dt);
    head.current.rotation.z = damp(head.current.rotation.z, -tx * 0.08 + Math.sin(t * 1.3) * 0.015, 6, dt);
    head.current.position.z = damp(head.current.position.z, curious ? 0.3 : 0, 4, dt);
    head.current.position.y = damp(head.current.position.y, 1.45 + (curious ? 0.06 : 0) + (mode === "happy" ? Math.sin(t * 8) * 0.02 : 0), 5, dt);
    torso.current.rotation.y = damp(torso.current.rotation.y, tx * 0.25, 4, dt);
    torso.current.rotation.x = damp(torso.current.rotation.x, curious ? 0.12 : mode === "sleep" ? 0.1 : 0, 4, dt);

    // Float, hop and drift toward the cursor
    st.vy -= 14 * dt;
    st.jy += st.vy * dt;
    if (st.jy < 0) {
      st.jy = 0;
      st.vy = 0;
    }
    root.current.position.y = (reduced ? 0 : Math.sin(t * 1.6) * (mode === "sleep" ? 0.03 : 0.08)) + st.jy;
    const drift = reduced || mode === "sleep" ? 0 : tx * (curious ? 0.35 : 0.2);
    root.current.position.x = damp(root.current.position.x, drift, 2.5, dt);
    root.current.rotation.z = damp(root.current.rotation.z, -(drift - root.current.position.x) * 0.5, 4, dt);

    // Arms
    const rest = (side: number): Pose => ({ sz: 0.15 + Math.sin(t * 1.6 + side) * 0.03, sx: 0, ex: -0.12, ez: 0 });
    const waveP = (): Pose => ({ sz: 2.5, sx: 0, ex: 0, ez: 0.2 + Math.sin(t * 8) * 0.9 });
    const arm = (side: 1 | -1): Pose => {
      switch (mode) {
        case "sleep":
          return { sz: 0.06, sx: 0, ex: -0.05, ez: 0 };
        case "wake":
          return since < 0.8 ? { sz: 2.6, sx: 0, ex: 0, ez: 0.1 } : side === 1 ? waveP() : rest(side);
        case "wave":
          return side === 1 ? waveP() : rest(side);
        case "happy":
          return st.gesture === "shrug" ? { sz: 0.95, sx: 0, ex: 0, ez: 1.5 + Math.sin(t * 6) * 0.08 } : { sz: 0.3, sx: -1.15, ex: -0.7, ez: 0 };
        case "curious":
          return { sz: 0.25, sx: -0.35, ex: -0.4, ez: 0 };
        default:
          return rest(side);
      }
    };
    const apply = (sh: THREE.Group, e: THREE.Group, side: 1 | -1) => {
      const p = arm(side);
      sh.rotation.x = damp(sh.rotation.x, p.sx, 7, dt);
      sh.rotation.z = damp(sh.rotation.z, side * p.sz, 7, dt);
      e.rotation.x = damp(e.rotation.x, p.ex, 7, dt);
      e.rotation.z = damp(e.rotation.z, side * p.ez, 7, dt);
    };
    apply(shR.current, elR.current, 1);
    apply(shL.current, elL.current, -1);

    // Face on the visor
    st.lx = damp(st.lx, tx, 8, dt);
    st.ly = damp(st.ly, ty, 8, dt);
    if (t > st.nextBlink) {
      st.blinkAt = t;
      st.nextBlink = t + 2.5 + Math.random() * 3;
    }
    const bt = (t - st.blinkAt) / 0.16;
    const blink = bt >= 0 && bt < 1 ? Math.abs(1 - bt * 2) * 0.9 + 0.1 : 1;
    st.open = wakeE * (mode === "idle" ? 0.9 : 1) * blink;
    if (ctx && canvas && tex) {
      drawFace(ctx, canvas.width, canvas.height, mode, st.open, st.lx, st.ly, t);
      tex.needsUpdate = true;
    }

    // Glow colours follow the mood: dim asleep, orange normally, yellow when curious or happy
    const target = mode === "sleep" ? COL.sleep : curious || mode === "happy" ? COL.sulfur : COL.ember;
    const k = 1 - Math.exp(-6 * dt);
    for (const mesh of [tip.current, heart.current, ring.current]) {
      if (mesh && mesh.material) {
        (mesh.material as THREE.MeshBasicMaterial).color.lerp(target, k);
      }
    }
    tip.current.scale.setScalar(mode === "sleep" ? 0.5 : 1 + Math.sin(t * 4) * 0.15);
    ring.current.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
  });

  const rubber = <meshStandardMaterial color={C.rubber} roughness={0.9} />;
  const arm = (side: 1 | -1, sh: React.RefObject<THREE.Group>, e: React.RefObject<THREE.Group>) => (
    <group ref={sh} position={[side * 0.95, 0.3, 0]}>
      <mesh>
        <sphereGeometry args={[0.17, 24, 24]} />
        {rubber}
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <capsuleGeometry args={[0.12, 0.3, 8, 16]} />
        <meshPhysicalMaterial {...shell} />
      </mesh>
      <group ref={e} position={[0, -0.62, 0]}>
        <mesh>
          <sphereGeometry args={[0.13, 24, 24]} />
          {rubber}
        </mesh>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.11, 0.24, 8, 16]} />
          <meshPhysicalMaterial {...shell} />
        </mesh>
        <group position={[0, -0.55, 0]}>
          <mesh>
            <sphereGeometry args={[0.17, 24, 24]} />
            <meshStandardMaterial color={C.ember} roughness={0.6} />
          </mesh>
          <mesh position={[side * 0.14, 0.02, 0.08]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color={C.ember} roughness={0.6} />
          </mesh>
        </group>
      </group>
    </group>
  );

  return (
    <group
      ref={root}
      onPointerOver={() => {
        a.current.hover = true;
      }}
      onPointerOut={() => {
        a.current.hover = false;
      }}
      onClick={() => {
        a.current.click = true;
      }}
    >
      {/* Hover base */}
      <mesh position={[0, -1.35, 0]} scale={[1, 0.35, 1]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        {rubber}
      </mesh>
      <mesh ref={ring} position={[0, -1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.035, 12, 64]} />
        <meshBasicMaterial color={C.ember} />
      </mesh>

      {/* Head */}
      <group ref={head} position={[0, 1.45, 0]}>
        <mesh scale={[1.25, 0.95, 1]}>
          <sphereGeometry args={[0.8, 48, 48]} />
          <meshPhysicalMaterial {...shell} />
        </mesh>
        <RoundedBox args={[1.3, 0.62, 0.16]} radius={0.08} smoothness={4} position={[0, 0, 0.74]}>
          <meshPhysicalMaterial color={C.ink} roughness={0.08} metalness={0.2} clearcoat={1} clearcoatRoughness={0.05} />
        </RoundedBox>
        <mesh position={[0, 0, 0.826]}>
          <planeGeometry args={[1.12, 0.56]} />
          {tex ? <meshBasicMaterial map={tex} toneMapped={false} /> : <meshBasicMaterial color={C.ink} />}
        </mesh>
        {[-1, 1].map((x) => (
          <group key={x} position={[x * 1.0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <mesh>
              <cylinderGeometry args={[0.16, 0.16, 0.16, 24]} />
              {rubber}
            </mesh>
            <mesh position={[0, x * 0.09, 0]}>
              <cylinderGeometry args={[0.09, 0.09, 0.03, 24]} />
              <meshStandardMaterial color={C.ember} roughness={0.6} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.88, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.3, 12]} />
          {rubber}
        </mesh>
        <mesh ref={tip} position={[0, 1.1, 0]}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshBasicMaterial color={C.ember} />
        </mesh>
      </group>

      {/* Neck */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.22, 0.26, 0.35, 20]} />
        {rubber}
      </mesh>

      {/* Body + arms */}
      <group ref={torso}>
        <mesh position={[0, -0.2, 0]} scale={[1.05, 1.15, 0.95]}>
          <sphereGeometry args={[0.9, 48, 48]} />
          <meshPhysicalMaterial {...shell} />
        </mesh>
        <mesh position={[0, -0.45, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.92, 1]}>
          <torusGeometry args={[0.915, 0.08, 16, 64]} />
          <meshStandardMaterial color={C.ember} roughness={0.7} />
        </mesh>
        <RoundedBox args={[0.5, 0.3, 0.08]} radius={0.06} smoothness={4} position={[0, 0, 0.82]}>
          <meshPhysicalMaterial color={C.ink} roughness={0.15} clearcoat={1} />
        </RoundedBox>
        <mesh ref={heart} position={[0, 0.1, 0.865]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color={C.ember} />
        </mesh>
        {arm(1, shR, elR)}
        {arm(-1, shL, elL)}
      </group>
    </group>
  );
}

/** Shared lighting: procedural studio reflections with no external HDR download */
export function Studio() {
  return (
    <>
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 3]} scale={[8, 3, 1]} color="#fff4e6" />
        <Lightformer form="rect" intensity={1.5} position={[-5, 1, 2]} scale={[3, 6, 1]} color="#ffd9bf" />
        <Lightformer form="ring" intensity={2} position={[4, 0, -3]} scale={4} color="#fc5000" />
      </Environment>
      <hemisphereLight args={["#ffffff", "#e2e2df", 0.6]} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
    </>
  );
}

export default function Robot({ ready = false, reduced = false }: { ready?: boolean; reduced?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.25, 9.8], fov: 34 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ camera }) => camera.lookAt(0, 0.15, 0)}
    >
      <ambientLight intensity={1.0} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <Suspense fallback={null}>
        <Studio />
        <group position={[0, -0.18, 0]} scale={1.12}>
          <Bot ready={ready} reduced={reduced} />
          <ContactShadows frames={1} position={[0, -1.9, 0]} opacity={0.36} scale={5.8} blur={2.6} far={3.2} color={C.ink} />
        </group>
      </Suspense>
    </Canvas>
  );
}
