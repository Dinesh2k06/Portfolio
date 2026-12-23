"use client";

import { useEffect, useRef, useState } from "react";
import { Cpu, Sliders, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import AIPlayground from "./AIPlayground";

type SpectrumKey = "cybernetic" | "violet" | "emerald";

const SPECTRUMS: Record<SpectrumKey, { label: string; colors: string[]; edge: string }> = {
  cybernetic: {
    label: "Cybernetic",
    colors: ["#00E5FF", "#3B82F6", "#8B5CF6", "#EC4899"],
    edge: "59, 130, 246",
  },
  violet: {
    label: "Violet Pulse",
    colors: ["#8B5CF6", "#EC4899", "#00E5FF", "#A78BFA"],
    edge: "139, 92, 246",
  },
  emerald: {
    label: "Emerald Signal",
    colors: ["#34D399", "#00E5FF", "#3B82F6", "#10B981"],
    edge: "52, 211, 153",
  },
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  colorIdx: number;
};

export default function IntelligenceCanvas() {
  const reduced = useReducedMotion();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [nodeCount, setNodeCount] = useState(38);
  const [reach, setReach] = useState(145);
  const [speed, setSpeed] = useState(1);
  const [spectrum, setSpectrum] = useState<SpectrumKey>("cybernetic");

  const paramsRef = useRef({ nodeCount, reach, speed, spectrum, theme });
  useEffect(() => {
    paramsRef.current = { nodeCount, reach, speed, spectrum, theme };
  }, [nodeCount, reach, speed, spectrum, theme]);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let inView = true;
    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999, active: false };
    const particles: Particle[] = [];

    const syncCount = (target: number) => {
      while (particles.length < target) {
        particles.push({
          x: Math.random() * (width || 600),
          y: Math.random() * (height || 260),
          vx: (Math.random() - 0.5) * 0.65,
          vy: (Math.random() - 0.5) * 0.65,
          r: 1.8 + Math.random() * 1.9,
          colorIdx: particles.length % 4,
        });
      }
      if (particles.length > target) {
        particles.length = target;
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncCount(paramsRef.current.nodeCount);
    };

    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const onMove = (e: globalThis.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const tick = () => {
      animId = requestAnimationFrame(tick);
      if (!inView || width === 0 || height === 0) return;

      const { nodeCount: count, reach: maxDist, speed: spd, spectrum: spec, theme: th } =
        paramsRef.current;
      if (particles.length !== count) syncCount(count);

      const palette = SPECTRUMS[spec];
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * spd;
        p.y += p.vy * spd;

        if (p.x < 8 || p.x > width - 8) p.vx *= -1;
        if (p.y < 8 || p.y > height - 8) p.vy *= -1;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < 160 && d > 2) {
            p.x += (dx / d) * 0.55 * spd;
            p.y += (dy / d) * 0.55 * spd;
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * (th === "dark" ? 0.36 : 0.22);
            ctx.strokeStyle = `rgba(${palette.edge}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * (th === "dark" ? 0.55 : 0.34);
            ctx.strokeStyle = palette.colors[0];
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }

        ctx.fillStyle = palette.colors[p.colorIdx];
        ctx.globalAlpha = th === "dark" ? 0.85 : 0.65;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    };

    animId = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <div className="intel-stack">
      <div className="surface intel-canvas-card">
        <div className="intel-header">
          <div>
            <span className="eyebrow">
              <Cpu size={13} /> GENERATIVE SYNAPTIC FIELD
            </span>
            <h3>Interactive Intelligence Canvas</h3>
          </div>
          <span className="playground-badge">
            <Sparkles size={13} /> Artistic Visualization · Client-side Canvas
          </span>
        </div>

        <div className="intel-stage">
          {reduced ? (
            <div className="intel-reduced-fallback">
              <p>
                Generative particle animation is paused because <code>prefers-reduced-motion</code>{" "}
                is enabled. Use the educational ML simulations below to explore interactive logic.
              </p>
            </div>
          ) : (
            <canvas
              ref={canvasRef}
              className="intel-canvas"
              aria-label="Interactive generative neural particle canvas; move cursor to attract nodes"
            />
          )}
        </div>

        <div className="intel-controls">
          <div className="intel-slider">
            <label htmlFor="intel-nodes">
              <span>
                <Sliders size={13} /> Nodes
              </span>
              <strong>{nodeCount}</strong>
            </label>
            <input
              id="intel-nodes"
              type="range"
              min={16}
              max={64}
              value={nodeCount}
              onChange={(e) => setNodeCount(Number(e.target.value))}
            />
          </div>

          <div className="intel-slider">
            <label htmlFor="intel-reach">
              <span>Synaptic reach</span>
              <strong>{reach}px</strong>
            </label>
            <input
              id="intel-reach"
              type="range"
              min={80}
              max={210}
              value={reach}
              onChange={(e) => setReach(Number(e.target.value))}
            />
          </div>

          <div className="intel-slider">
            <label htmlFor="intel-speed">
              <span>Flow speed</span>
              <strong>{speed.toFixed(1)}x</strong>
            </label>
            <input
              id="intel-speed"
              type="range"
              min={0.2}
              max={2.2}
              step={0.2}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
          </div>

          <div className="intel-spectrum">
            {(Object.keys(SPECTRUMS) as SpectrumKey[]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={spectrum === key}
                className={spectrum === key ? "segment-btn active" : "segment-btn"}
                onClick={() => setSpectrum(key)}
              >
                {SPECTRUMS[key].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AIPlayground />
    </div>
  );
}
