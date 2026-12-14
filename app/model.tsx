"use client";
import { useEffect, useRef, useState } from "react";
export default function Model({ i }: { i: number }) {
  const ref = useRef<HTMLCanvasElement>(null),
    [running, set] = useState(false),
    angle = useRef(0.45),
    time = useRef(0);
  useEffect(() => {
    set(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!;
    const { cos, sin, PI } = Math;
    let frame = 0,
      last = 0;
    function draw(now: number) {
      if (running) frame = requestAnimationFrame(draw);
      if (running && last && now - last < 32) return;
      if (last && running) time.current += Math.min(60, now - last) * 0.00055;
      last = now;
      const t = time.current + 0.47,
        a = angle.current + t * 0.35;
      ctx.clearRect(0, 0, 900, 600);
      const dots: {
        x: number;
        y: number;
        z: number;
        color: string;
        r: number;
      }[] = [];
      function point(x: number, y: number, z: number, color: string, r = 2) {
        const u = x * cos(a) - z * sin(a),
          v = x * sin(a) + z * cos(a),
          depth = v * 0.94 + y * 0.34,
          s = 760 / (760 - depth);
        dots.push({
          x: 450 + u * s,
          y: 300 + (y * 0.94 - v * 0.34) * s,
          z: depth,
          color,
          r: r * s,
        });
      }
      for (let j = 0; j < 128; j++) {
        const b = (j * PI) / 64,
          x = cos(b),
          y = sin(b);
        if (i === 4) {
          point(227 * x, 227 * y, 0, "#589cdc", 5);
          point(177 * x * cos(t), 177 * y, 177 * x * sin(t), "#95edff", 5);
          point(126 * x, 126 * y * cos(t * 2), 126 * y * sin(t * 2), "#fff", 4);
          point(48 * x, 48 * y, 0, "#39bfff", 6);
        } else if (i === 5) {
          for (const h of [-104, 104])
            for (let k = -4; k <= 4; k++)
              point(j * 4 - 256, h, k * 25, "#479ed8", 1.7);
          for (let k = -3; k <= 3; k++)
            point(
              ((j * 59 + t * (260 - k * k * 18)) % 512) - 256,
              k * 27,
              85 * sin(j * 9),
              "#8eeaff",
              3,
            );
        } else if (i === 6) {
          for (let k = 0; k < 3; k++)
            for (let l = 1; l <= 14; l++) {
              const r = l / 14,
                d = 18 + 24 * sin(r * PI * 0.83);
              for (const sign of [-1, 1])
                point(
                  (k - 1) * 166 + x * r * 94,
                  sign * d + y * 41 + 65 * sin(k * 4 + t),
                  y * r * 90,
                  "hsl(353 94% " + (39 + d * 0.58) + "%)",
                  3.5,
                );
            }
        } else {
          for (let k = 1; k < 24; k++) {
            const h = (k * PI) / 24;
            point(
              x * 168 * sin(h) * (1 - 0.15 * cos(h)),
              225 * cos(h),
              y * 168 * sin(h),
              "#87cbff",
              1.6,
            );
          }
          point(
            x * (68 + 6 * sin(t * 9)),
            y * (84 + 6 * sin(t * 9)),
            24 * sin(2 * b),
            "#ffb34e",
            6,
          );
        }
      }
      dots.sort((u, v) => u.z - v.z);
      for (const p of dots) {
        ctx.globalAlpha = Math.min(1, 0.7 + p.z / 680);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, PI * 2);
        ctx.fill();
      }
    }
    const rotate = () => {
      if (!running) draw(0);
    };
    canvas.addEventListener("rotate", rotate);
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) draw(performance.now());
    });
    observer.observe(canvas);
    canvas.onpointerdown = (e) => canvas.setPointerCapture(e.pointerId);
    canvas.onpointermove = (e) => {
      if (canvas.hasPointerCapture(e.pointerId)) {
        angle.current += e.movementX * 0.015;
        if (!running) draw(0);
      }
    };
    return () => {
      canvas.removeEventListener("rotate", rotate);
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.onpointermove = null;
      canvas.onpointerdown = null;
    };
  }, [running, i]);
  const name = [
    "Clinostat rotation",
    "Flow between plates",
    "Red blood cells",
    "Avian egg",
  ][i - 4];
  return (
    <figure className="model">
      <canvas
        aria-label={name + " conceptual 3D illustration"}
        width="900"
        height="600"
        ref={ref}
      />
      <figcaption>
        {name} · Concept illustration
        <br />
        Drag to rotate{" "}
        <button onClick={() => set(!running)}>
          {running ? "Pause" : "Play"}
        </button>
        <button
          aria-label="Rotate"
          onClick={() => {
            angle.current += 0.5;
            set(false);
            ref.current?.dispatchEvent(new Event("rotate"));
          }}
        >
          ↻
        </button>
      </figcaption>
    </figure>
  );
}
