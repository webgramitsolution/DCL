"use client";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useEffect, useRef, useState } from "react";
import Model from "./model";
export default function Scene({ i }: { i: number }) {
  const ref = useRef<HTMLDivElement>(null),
    playing = useRef(false),
    reset = useRef(() => {}),
    [run, set] = useState(false),
    [fallback, fail] = useState(false);
  useEffect(() => {
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      fail(true);
      return;
    }
    const container = ref.current!,
      scene = new T.Scene(),
      camera = new T.PerspectiveCamera(34, 1, 0.1, 70);
    camera.position.set(2, 1.6, 8);
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    container.append(renderer.domElement);
    const env = new RoomEnvironment(),
      gen = new T.PMREMGenerator(renderer),
      map = gen.fromScene(env);
    scene.environment = map.texture;
    env.dispose();
    gen.dispose();
    const light = new T.DirectionalLight(0xceeaff, 2);
    light.position.set(3, 4, 4);
    scene.add(light);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = 4;
    controls.maxDistance = 13;
    reset.current = () => controls.reset();
    const root = new T.Group();
    scene.add(root);
    const steel = 0x98b9d3,
      dark = 0x09233a,
      blue = 0x19c9ff;
    function mesh(
      g: T.BufferGeometry,
      c: number,
      x = 0,
      y = 0,
      z = 0,
      parent = root,
      opacity = 1,
    ) {
      const metal = c === steel || c === dark;
      const m = new T.Mesh(
        g,
        new T.MeshStandardMaterial({
          color: c,
          metalness: metal ? 0.8 : 0.16,
          roughness: metal ? 0.24 : 0.36,
          transparent: opacity < 1,
          opacity,
          depthWrite: opacity === 1,
          emissive: c === blue ? 0x006dbb : 0,
        }),
      );
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    }
    function box(
      w: number,
      h: number,
      d: number,
      c: number,
      x: number,
      y: number,
      z: number,
      parent = root,
      o = 1,
    ) {
      return mesh(
        new RoundedBoxGeometry(w, h, d, 3, 0.07),
        c,
        x,
        y,
        z,
        parent,
        o,
      );
    }
    function ball(
      r: number,
      c: number,
      x: number,
      y: number,
      z: number,
      parent = root,
      o = 1,
    ) {
      return mesh(new T.SphereGeometry(r, 40, 32), c, x, y, z, parent, o);
    }
    function cyl(
      r: number,
      h: number,
      c: number,
      x: number,
      y: number,
      z: number,
      parent = root,
      o = 1,
    ) {
      return mesh(new T.CylinderGeometry(r, r, h, 48), c, x, y, z, parent, o);
    }
    let animate = (t: number) => {
      root.rotation.y = t * 0.35;
    };
    if (i === 4) {
      box(4.1, 0.26, 1.65, dark, 0, -1.53, 0);
      const outer = new T.Group(),
        inner = new T.Group();
      root.add(outer);
      outer.add(inner);
      for (const s of [-1, 1]) {
        box(0.36, 1.54, 0.82, steel, 1.72 * s, -0.68, 0).rotation.z = s * 0.12;
        cyl(0.32, 0.56, dark, 1.56 * s, 0, 0).rotation.z = Math.PI / 2;
        cyl(0.18, 0.38, steel, 0, s * 1.1, 0, outer);
        cyl(0.21, 0.58, 0x9adeff, s * 0.29, -0.06, 0, inner, 0.46);
        cyl(0.19, 0.29, 0xcf4174, s * 0.29, -0.18, 0, inner);
        cyl(0.13, 0.13, 0xf78328, s * 0.29, 0.28, 0, inner);
      }
      for (const [p, r] of [
        [outer, 1.28],
        [inner, 0.94],
      ] as const) {
        mesh(new T.TorusGeometry(r, 0.115, 20, 96), steel, 0, 0, 0, p);
        mesh(new T.TorusGeometry(r, 0.025, 12, 96), blue, 0, 0, 0.114, p);
        for (let k = 0; k < 12; k++)
          ball(
            0.046,
            dark,
            r * Math.cos((k * Math.PI) / 6),
            r * Math.sin((k * Math.PI) / 6),
            0.111,
            p,
          );
      }
      box(1.72, 0.13, 0.75, dark, 0, -0.42, 0, inner);
      box(1.18, 0.9, 0.66, steel, 0, 0, 0, inner, 0.21);
      animate = (t) => {
        outer.rotation.x = t * 0.55 + 0.32;
        inner.rotation.y = t * 0.88 - 0.45;
      };
    } else if (i === 5) {
      box(4, 0.22, 1.8, dark, 0, -0.45, 0);
      for (const s of [-1, 1]) {
        box(3.6, 0.21, 1.45, 0x78d9ff, 0, s * 0.19, 0, root, 0.39);
        for (const z of [-0.68, 0.68])
          cyl(0.095, 0.9, steel, s * 1.7, -0.21, z);
        cyl(0.15, 0.35, dark, s * 1.3, 0.45, 0);
        mesh(
          new T.TubeGeometry(
            new T.CatmullRomCurve3([
              new T.Vector3(s * 1.3, 0.55, 0),
              new T.Vector3(s * 1.52, 1, 0),
              new T.Vector3(s * 2.15, 0.86, 0),
              new T.Vector3(s * 2.54, -0.54, 0),
            ]),
            48,
            0.085,
            12,
          ),
          0x99eaff,
          0,
          0,
          0,
          root,
          0.65,
        );
      }
      const beads = Array.from({ length: 45 }, (_, k) =>
        ball(0.047, blue, 0, 0, ((k % 5) - 2) * 0.2),
      );
      animate = (t) =>
        beads.forEach(
          (m, k) =>
            (m.position.x =
              ((t * (1.1 - 0.05 * ((k % 5) - 2) ** 2) + k * 0.43) % 2.65) -
              1.325),
        );
    } else if (i === 6) {
      const cells = [-1, 0, 1].map((s) => {
        const profile = Array.from({ length: 65 }, (_, k) => {
          const t = (k * Math.PI) / 64;
          return new T.Vector2(
            0.83 * Math.sin(t),
            Math.cos(t) * (0.13 + 0.52 * Math.sin(t) ** 2),
          );
        });
        const cell = mesh(
          new T.LatheGeometry(profile, 80),
          0xce122c,
          s * 1.44,
          s * 0.45,
          -Math.abs(s) * 0.5,
        );
        cell.rotation.x = 0.82;
        return cell;
      });
      animate = (t) =>
        cells.forEach((m, k) => {
          m.rotation.z = k * 0.9 + t * 0.45;
          m.position.y = (k - 1) * 0.45 + Math.sin(t + k) * 0.12;
        });
    } else {
      box(4, 2.45, 2.05, steel, 0, 0, 0);
      box(3.05, 1.95, 0.08, dark, -0.32, 0, 1.04);
      box(2.87, 1.77, 0.08, 0x753309, -0.32, 0, 1.1);
      box(2.94, 0.12, 0.72, steel, -0.32, -0.57, 1.37);
      for (let k = 0; k < 5; k++)
        ball(0.255, 0xffce8e, -1.41 + k * 0.545, -0.18, 1.4).scale.y = 1.34;
      box(3, 1.94, 0.05, 0x97eaff, -0.32, 0, 1.74, root, 0.18);
      box(0.63, 1.3, 0.11, dark, 1.59, 0.15, 1.06);
      for (let n = 0; n < 3; n++) ball(0.05, blue, 1.39 + n * 0.2, -0.26, 1.12);
      const pulse = Array.from({ length: 28 }, (_, k) =>
        ball(0.012, blue, 1.34 + 0.018 * k, 0.3, 1.13),
      );
      animate = (t) =>
        pulse.forEach((m, k) => {
          const x = (k + t * 9) % 28;
          m.position.y =
            0.3 + Math.exp(-0.12 * (x - 14) ** 2) * Math.sin(x) * 0.19;
        });
    }
    const resize = new ResizeObserver(() => {
      dirty = true;
      const w = container.clientWidth,
        h = container.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.fov = w < h * 1.5 ? 48 : 34;
      camera.updateProjectionMatrix();
    });
    resize.observe(container);
    playing.current = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    set(playing.current);
    let t = 0,
      prev = 0,
      dirty = true;
    controls.addEventListener("change", () => {
      dirty = true;
    });
    renderer.setAnimationLoop((now) => {
      if (playing.current) t += Math.min(50, now - prev) / 1000;
      prev = now;
      if (playing.current || dirty) {
        animate(t);
        renderer.render(scene, camera);
        dirty = false;
      }
    });
    return () => {
      renderer.setAnimationLoop(null);
      resize.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      map.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [i]);
  if (fallback) return <Model i={i} />;
  return (
    <>
      <div ref={ref} className="stage" />
      <p>Concept model · Drag to rotate · Scroll or pinch to zoom</p>
      <div>
        <button
          onClick={() => {
            playing.current = !run;
            set(!run);
          }}
        >
          {run ? "Pause" : "Play"}
        </button>
        <button onClick={() => reset.current()}>Reset view</button>
      </div>
    </>
  );
}
