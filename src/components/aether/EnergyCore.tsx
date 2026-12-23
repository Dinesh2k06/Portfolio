"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import type { AetherThemeMode } from "@/data/aether-config";
import styles from "@/app/design-preview/preview.module.css";

type EnergyCoreProps = {
  armorMode: AetherThemeMode;
  pulseCount: number;
  onCoreClick: () => void;
};

type Vec3 = { x: number; y: number; z: number };

function rotate3D(p: Vec3, ax: number, ay: number, az: number): Vec3 {
  // Rotate X
  const cy = Math.cos(ax);
  const sy = Math.sin(ax);
  const y1 = p.y * cy - p.z * sy;
  const z1 = p.y * sy + p.z * cy;
  // Rotate Y
  const cx = Math.cos(ay);
  const sx = Math.sin(ay);
  const x2 = p.x * cx + z1 * sx;
  const z2 = -p.x * sx + z1 * cx;
  // Rotate Z
  const cz = Math.cos(az);
  const sz = Math.sin(az);
  return {
    x: x2 * cz - y1 * sz,
    y: x2 * sz + y1 * cz,
    z: z2,
  };
}

export default function EnergyCore({
  armorMode,
  pulseCount,
  onCoreClick,
}: EnergyCoreProps) {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    armorMode,
    hover: false,
    mx: 0,
    my: 0,
    shockwave: 0,
  });

  useEffect(() => {
    stateRef.current.armorMode = armorMode;
  }, [armorMode]);

  useEffect(() => {
    if (pulseCount > 0) {
      stateRef.current.shockwave = 1;
    }
  }, [pulseCount]);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let inView = true;
    let size = 0;
    let time = 0;

    // Procedural orbital nodes
    const orbitNodes = Array.from({ length: 18 }, (_, i) => ({
      angle: (i / 18) * Math.PI * 2,
      radius: 0.24 + (i % 3) * 0.085,
      speed: 0.008 + (i % 4) * 0.003,
      tilt: ((i % 5) - 2) * 0.38,
    }));

    // Procedural 3D octahedron-like core vertices
    const coreVerts: Vec3[] = [
      { x: 0, y: 1, z: 0 },
      { x: 0, y: -1, z: 0 },
      { x: 1, y: 0, z: 0 },
      { x: -1, y: 0, z: 0 },
      { x: 0, y: 0, z: 1 },
      { x: 0, y: 0, z: -1 },
    ];
    const coreEdges: [number, number][] = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      size = Math.min(rect.width, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const drawRing = (
      cx: number,
      cy: number,
      radius: number,
      ax: number,
      ay: number,
      az: number,
      strokeColor: string,
      width: number,
      dashed: boolean
    ) => {
      const segments = 64;
      ctx.beginPath();
      if (dashed) ctx.setLineDash([6, 8]);
      else ctx.setLineDash([]);

      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        const p = rotate3D(
          { x: Math.cos(theta) * radius, y: Math.sin(theta) * radius, z: 0 },
          ax,
          ay,
          az
        );
        const perspective = 600 / (600 - p.z * 0.65);
        const px = cx + p.x * perspective;
        const py = cy + p.y * perspective;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = width;
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const tick = () => {
      animId = requestAnimationFrame(tick);
      if (!inView || size === 0) return;

      const { armorMode: mode, hover, mx, my, shockwave } = stateRef.current;
      const speedMul = hover ? 1.65 : 1;
      time += 0.014 * speedMul;

      if (stateRef.current.shockwave > 0.01) {
        stateRef.current.shockwave *= 0.92;
      } else {
        stateRef.current.shockwave = 0;
      }

      const cx = size / 2;
      const cy = size / 2;
      ctx.clearRect(0, 0, size, size);

      const isClassic = mode === "classic";
      const primary = isClassic ? "#FFCF57" : "#00D9FF";
      const secondary = isClassic ? "#E32636" : "#0066FF";
      const metalOuter = isClassic ? "rgba(212, 175, 55, 0.72)" : "rgba(140, 165, 195, 0.72)";
      const metalMid = isClassic ? "rgba(227, 38, 54, 0.65)" : "rgba(0, 102, 255, 0.62)";
      const highlight = isClassic ? "#FFF2CE" : "#FFFFFF";

      // Luminous internal plasma core
      const glowRadius = size * (hover ? 0.34 : 0.29) + shockwave * size * 0.06;
      const grad = ctx.createRadialGradient(cx, cy, size * 0.02, cx, cy, glowRadius);
      grad.addColorStop(0, highlight);
      grad.addColorStop(0.22, primary);
      grad.addColorStop(0.55, isClassic ? "rgba(227, 38, 54, 0.32)" : "rgba(0, 102, 255, 0.26)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Controlled shockwave pulse ring on click or armor switch
      if (shockwave > 0.02) {
        const waveR = size * (0.14 + (1 - shockwave) * 0.36);
        ctx.beginPath();
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
        ctx.strokeStyle = primary;
        ctx.globalAlpha = shockwave * 0.85;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      const tiltX = my * 0.45;
      const tiltY = mx * 0.45;

      // 3 Layered 3D Metallic Rings
      drawRing(
        cx,
        cy,
        size * 0.41,
        0.95 + tiltX + Math.sin(time * 0.4) * 0.15,
        0.35 + tiltY + time * 0.35,
        time * 0.2,
        metalOuter,
        2.2,
        false
      );
      drawRing(
        cx,
        cy,
        size * 0.33,
        -0.7 + tiltX * 0.8,
        0.65 + tiltY * 0.8 - time * 0.55,
        0.5,
        metalMid,
        1.8,
        true
      );
      drawRing(
        cx,
        cy,
        size * 0.25,
        0.35 + tiltX + time * 0.4,
        -0.4 + tiltY,
        time * 0.65,
        primary,
        1.6,
        false
      );

      // 3D Geometric Lattice Core
      const coreScale = size * 0.13;
      const projected = coreVerts.map((v) => {
        const r = rotate3D(
          { x: v.x * coreScale, y: v.y * coreScale, z: v.z * coreScale },
          time * 0.7 + tiltX,
          time * 0.9 + tiltY,
          time * 0.3
        );
        const persp = 500 / (500 - r.z);
        return { x: cx + r.x * persp, y: cy + r.y * persp };
      });

      ctx.strokeStyle = highlight;
      ctx.globalAlpha = hover ? 0.9 : 0.68;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (const [a, b] of coreEdges) {
        ctx.moveTo(projected[a].x, projected[a].y);
        ctx.lineTo(projected[b].x, projected[b].y);
      }
      ctx.stroke();

      // Interconnected Energy Nodes
      ctx.fillStyle = primary;
      ctx.globalAlpha = 0.95;
      for (const pt of projected) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Controlled Orbital Particles
      for (let i = 0; i < orbitNodes.length; i++) {
        const n = orbitNodes[i];
        n.angle += n.speed * speedMul;
        const r = size * n.radius;
        const p = rotate3D(
          { x: Math.cos(n.angle) * r, y: Math.sin(n.angle) * r, z: 0 },
          n.tilt + tiltX,
          time * 0.25 + tiltY,
          0
        );
        const persp = 550 / (550 - p.z * 0.6);
        const px = cx + p.x * persp;
        const py = cy + p.y * persp;

        ctx.fillStyle = i % 2 === 0 ? primary : secondary;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.arc(px, py, i % 3 === 0 ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    animId = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  return (
    <div
      className={styles.energyCoreWrap}
      role="button"
      tabIndex={0}
      aria-label="Interactive AETHER Energy Core — click to emit energy pulse"
      onClick={onCoreClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onCoreClick();
        }
      }}
      onPointerEnter={() => {
        stateRef.current.hover = true;
      }}
      onPointerLeave={() => {
        stateRef.current.hover = false;
        stateRef.current.mx = 0;
        stateRef.current.my = 0;
      }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        stateRef.current.mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        stateRef.current.my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }}
    >
      {reduced ? (
        <div className={styles.energyCoreFallback} aria-hidden="true" />
      ) : (
        <canvas ref={canvasRef} className={styles.energyCoreCanvas} />
      )}
    </div>
  );
}
