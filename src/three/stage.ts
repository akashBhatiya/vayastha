import * as THREE from "three";
import { createRig } from "./rig";
import { CREAM_FLAT, createJar } from "./jar";
import { createPlate, dither, RIM_HEIGHT } from "./plate";
import { washCount, wipeAmount } from "@/lib/wash";
import { clamp, smoothstep } from "@/lib/utils";

/**
 * One fixed WebGL scene behind the page. The plate and the jar follow invisible anchor boxes
 * in the DOM (`data-stage` / `data-pose`), so the 3D scrolls, pins and reflows with the
 * layout while scroll progress drives the washing and the lid.
 */

const HERO_TILT = 0.8; // radians between the view axis and the plate's plane; PI/2 is top-down
const mix = THREE.MathUtils.lerp;

const selectors = {
  plateHero: '[data-stage="plate"][data-pose="hero"]',
  plateWash: '[data-stage="plate"][data-pose="wash"]',
  plateFoot: '[data-stage="plate"][data-pose="foot"]',
  jarHero: '[data-stage="jar"][data-pose="hero"]',
  jarDetail: '[data-stage="jar"][data-pose="detail"]',
  wash: "[data-wash]",
  jarRun: "[data-jar-run]",
  hero: "#top",
  arch: "[data-arch]",
  archA: "#arch-a",
  archB: "#arch-b",
} as const;
type Key = keyof typeof selectors;

type Box = { cx: number; cy: number; w: number; h: number; top: number; near: boolean };

function softDisc(inner: number, strength: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 128, inner * 128, 128, 128, 128);
  g.addColorStop(0, `rgba(0,0,0,${strength})`);
  g.addColorStop(0.4, `rgba(0,0,0,${strength * 0.36})`);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  dither(ctx, 256);
  return new THREE.CanvasTexture(canvas);
}

export function mountStage(
  canvas: HTMLCanvasElement,
  opts: { family: string; label: string; reduced: boolean; onReady: () => void },
) {
  const rig = createRig(canvas);
  const { scene, camera, renderer, view } = rig;
  const D = camera.position.z;

  const key = new THREE.DirectionalLight("#fff0da", 2.6);
  key.position.set(-5, 7, 9);
  const back = new THREE.DirectionalLight("#bfe6dc", 1.2);
  back.position.set(6, 2, -5);
  scene.add(key, back);

  const plate = createPlate();
  const plateHolder = new THREE.Group();
  plateHolder.add(plate.group);
  plateHolder.visible = false;
  scene.add(plateHolder);

  const jar = createJar({ wordmark: opts.family, name: opts.label });
  // The label's lettering must not hold up the scene; redraw it when the faces arrive.
  let alive = true;
  Promise.all([document.fonts.load(`500 84px ${opts.label}`), document.fonts.load(`300 84px ${opts.family}`)])
    .then(() => alive && jar.redrawLabel())
    .catch(() => {});
  // Holder faces the camera; the tilt leans the jar's top along the view ray so it stands
  // upright on screen wherever it sits; the spin turns it about its own axis.
  const jarHolder = new THREE.Group();
  const jarTilt = new THREE.Group();
  const jarSpin = new THREE.Group();
  jar.group.position.y = -jar.height / 2;
  jarSpin.add(jar.group);
  jarTilt.add(jarSpin);
  jarHolder.add(jarTilt);
  const shadowTex = softDisc(0.56, 0.42);
  const shadowGeo = new THREE.PlaneGeometry(3.1, 3.1);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
  const jarShadow = new THREE.Mesh(shadowGeo, shadowMat);
  jarShadow.position.set(0.12, -jar.height / 2 + 0.005, 0.1);
  jarShadow.renderOrder = -1;
  // The lid's own shadow, darkening as it comes down to the table.
  const lidShadowMat = shadowMat.clone();
  const lidShadow = new THREE.Mesh(shadowGeo, lidShadowMat);
  lidShadow.position.set(0.95, jarShadow.position.y, 0.4);
  lidShadow.scale.setScalar(0.75);
  lidShadow.renderOrder = -1;
  jarTilt.add(jarShadow, lidShadow);
  jarHolder.visible = false;
  scene.add(jarHolder);

  const els: Partial<Record<Key, HTMLElement | null>> = {};
  const get = (k: Key) => {
    let el = els[k];
    if (!el || !el.isConnected) el = els[k] = document.querySelector<HTMLElement>(selectors[k]);
    return el;
  };
  const box = (el: HTMLElement | null | undefined, vh: number): Box | null => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    return {
      cx: r.left + r.width / 2,
      cy: r.top + r.height / 2,
      w: r.width,
      h: r.height,
      top: r.top,
      near: r.bottom > -0.4 * vh && r.top < 1.4 * vh,
    };
  };
  /** Puts an object at a viewport position and pixel size, at depth z toward the camera. */
  const place = (obj: THREE.Object3D, cx: number, cy: number, unitPx: number, z: number, vw: number, vh: number) => {
    const k = (view.height / vh) * ((D - z) / D);
    obj.position.set((cx - vw / 2) * k, (vh / 2 - cy) * k, z);
    obj.scale.setScalar(unitPx * k);
  };

  const pointer = { x: 0, y: 0, sx: 0, sy: 0, clientX: -1, clientY: -1, movedAt: -99 };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    pointer.clientX = e.clientX;
    pointer.clientY = e.clientY;
    pointer.movedAt = performance.now() / 1000;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  // On a phone the finger that scrolls is the hand that stirs: the water answers under it.
  const onTouch = (e: TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    pointer.clientX = t.clientX;
    pointer.clientY = t.clientY;
    pointer.movedAt = performance.now() / 1000;
  };
  window.addEventListener("touchmove", onTouch, { passive: true });

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const planeNormal = new THREE.Vector3();
  const stirPlane = new THREE.Plane();
  const hit = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const wide = matchMedia("(min-width: 1024px)");

  let raf = 0;
  let last = performance.now();
  let time = 0;
  // Automated captures and reduced motion get the settled scene, not the entrance.
  let intro = opts.reduced || navigator.webdriver ? 1 : 0;
  let lid = 0;
  let rotX = 0.5;
  let rotY = -0.14;
  let blank = false;
  let frames = 0;
  let sizeW = 0;
  let sizeH = 0;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    // Frame timestamps can run behind the clock (throttled tabs, capture tools); a negative
    // step would push every damped value away from its target.
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    if (document.hidden) return;
    if (canvas.clientWidth !== sizeW || canvas.clientHeight !== sizeH) {
      sizeW = canvas.clientWidth;
      sizeH = canvas.clientHeight;
      rig.resize();
    }
    if (!opts.reduced) time += dt;
    intro = Math.min(1, intro + dt / 1.6);
    const introE = 1 - Math.pow(1 - intro, 4);
    const vw = sizeW || window.innerWidth;
    const vh = sizeH || window.innerHeight;
    const winH = window.innerHeight;
    pointer.sx = THREE.MathUtils.damp(pointer.sx, pointer.x, 4, dt);
    pointer.sy = THREE.MathUtils.damp(pointer.sy, pointer.y, 4, dt);
    key.position.set(-5 + pointer.sx * 3.5, 7 - pointer.sy * 2.5, 9);

    // Washing progress.
    const washEl = get("wash");
    let p = 0;
    let washTop = Infinity;
    if (washEl) {
      const r = washEl.getBoundingClientRect();
      washTop = r.top;
      p = clamp(-r.top / Math.max(r.height - winH, 1));
    }
    const wipe = wipeAmount(p);
    plate.setWash(washCount(p));

    // Plate: travels from the hero's tilted still life to the top-down washing, and comes
    // back once, full of washed ghee, to close the page.
    const pHero = box(get("plateHero"), winH);
    const pWash = box(get("plateWash"), winH);
    const pFoot = box(get("plateFoot"), winH);
    let plateOn = false;
    let u = 0;
    if (wipe >= 0.999 && pFoot && pFoot.near) {
      plateOn = true;
      place(plateHolder, pFoot.cx, pFoot.cy, pFoot.w / 2, 0, vw, vh);
      plateHolder.rotation.x = Math.PI / 2;
      plate.group.rotation.y = -time * 0.04;
    } else if (wipe < 0.999 && pHero && pWash) {
      plateOn = true;
      u = clamp(1 - washTop / winH);
      const e = u * u * u * (u * (u * 6 - 15) + 10);
      const grow = mix(1.07, 1, introE) * (1 + 0.4 * wipe * wipe);
      place(plateHolder, mix(pHero.cx, pWash.cx, e), mix(pHero.cy, pWash.cy, e), (mix(pHero.w, pWash.w, e) / 2) * grow, 0, vw, vh);
      plateHolder.rotation.x = mix(HERO_TILT, Math.PI / 2, e) + (1 - introE) * 0.3;
      plate.group.rotation.y = Math.sin(time * 0.17) * 0.025 - (1 - introE) * 0.5;
    }
    plateHolder.visible = plateOn;

    if (plateOn) {
      plateHolder.updateMatrixWorld(true);
      plate.water.uniforms.uTime.value = time;
      // The pointer stirs the water where it crosses the plate.
      const age = now / 1000 - pointer.movedAt;
      if (age < 6 && pointer.clientX >= 0) {
        ndc.set((pointer.clientX / vw) * 2 - 1, 1 - (pointer.clientY / vh) * 2);
        ray.setFromCamera(ndc, camera);
        planeNormal.set(0, 1, 0).transformDirection(plateHolder.matrixWorld);
        stirPlane.setFromNormalAndCoplanarPoint(planeNormal, plateHolder.position);
        if (ray.ray.intersectPlane(stirPlane, hit)) {
          plate.group.worldToLocal(hit);
          plate.water.uniforms.uPointer.value.set(hit.x, hit.z, opts.reduced ? 99 : age);
        }
      } else {
        plate.water.uniforms.uPointer.value.z = 99;
      }
    }

    // The headline rides the plate's far rim: project two concentric arcs to the page.
    const heroEl = get("hero");
    const arch = get("arch");
    if (heroEl && arch) {
      const hr = heroEl.getBoundingClientRect();
      const a = get("archA");
      const b = get("archB");
      if (plateOn && a && b && hr.bottom > 0 && u < 0.6) {
        const project = (radius: number, phi: number) => {
          tmp.set(radius * Math.sin(phi), RIM_HEIGHT, -radius * Math.cos(phi)).applyMatrix4(plateHolder.matrixWorld).project(camera);
          return [(tmp.x * 0.5 + 0.5) * vw - hr.left, (0.5 - tmp.y * 0.5) * vh - hr.top] as const;
        };
        const [lx, ly] = project(1, -0.5);
        const [rx, ry] = project(1, 0.5);
        const farRadius = Math.hypot(rx - lx, ry - ly) / (2 * Math.sin(0.5));
        const size = Math.max(22, farRadius * 0.142);
        const gap = (size * 1.04) / (farRadius * Math.max(0.35, Math.sin(plateHolder.rotation.x)));
        const path = (radius: number) => {
          let d = "";
          for (let i = 0; i <= 60; i++) {
            const [x, y] = project(radius, -1.25 + (2.5 * i) / 60);
            d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
          }
          return d;
        };
        const inner = 1.075;
        b.setAttribute("d", path(inner));
        a.setAttribute("d", path(inner + gap));
        arch.style.fontSize = `${size.toFixed(1)}px`;
        arch.style.opacity = String(introE * (1 - smoothstep(0.08, 0.42, u)));
        const turns = arch.querySelectorAll("textPath");
        turns[0]?.setAttribute("startOffset", `${50 - (1 - introE) * 9}%`);
        turns[1]?.setAttribute("startOffset", `${50 + (1 - introE) * 9}%`);
      } else {
        arch.style.opacity = "0";
      }
    }

    // Jar: stands in front of the plate in the hero, then opens beside the details.
    const jHero = box(get("jarHero"), winH);
    const jDetail = box(get("jarDetail"), winH);
    let jarOn = false;
    let open = 0;
    let targetX = 0.5;
    let targetY = -0.5;
    if (jHero && jHero.near && wipe < 0.5) {
      jarOn = true;
      const away = clamp(-(get("hero")?.getBoundingClientRect().top ?? 0) / winH);
      place(jarHolder, jHero.cx, jHero.cy, jHero.h / jar.height, 4.2, vw, vh);
      targetX = 0.5;
      targetY = -0.14 + away * 1.5 - (1 - introE) * 0.9 + pointer.sx * 0.22;
    } else if (jDetail && jDetail.near) {
      jarOn = true;
      const runEl = get("jarRun");
      let q = 0;
      if (wide.matches && runEl) {
        const r = runEl.getBoundingClientRect();
        q = clamp(-r.top / Math.max(r.height - winH, 1));
        open = smoothstep(0.02, 0.28, q) - smoothstep(0.46, 0.7, q);
      } else {
        // Phones: the jar opens as it rises through the viewport.
        q = clamp((winH - jDetail.top) / (winH + jDetail.h));
        open = smoothstep(0.3, 0.58, q);
      }
      place(jarHolder, jDetail.cx, jDetail.cy, jDetail.h / jar.height, 0, vw, vh);
      targetX = mix(0.22, 0.5, open);
      // A gentle turn either side of front-on, so the printed label stays readable.
      targetY = mix(-0.2, 0.2, q) + pointer.sx * 0.12;
    }
    jarHolder.visible = jarOn;
    if (jarOn) {
      const snap = opts.reduced ? 1000 : 5;
      // The lid trails the scroll a little more loosely than the turn, so it never jerks.
      lid = THREE.MathUtils.damp(lid, open, opts.reduced ? 1000 : 3.2, dt);
      rotX = THREE.MathUtils.damp(rotX, targetX - pointer.sy * 0.06, snap, dt);
      rotY = THREE.MathUtils.damp(rotY, targetY, snap, dt);
      jarHolder.lookAt(camera.position);
      jarTilt.rotation.x = rotX;
      jarSpin.rotation.y = rotY;
      // Lift clear, carry out past the shoulder, then tip and set down: staged so the lid
      // never passes through the neck on its way. Open, it leans on the neck's rim, its foot
      // on the table and its gold top turned a little toward the viewer.
      const lift = smoothstep(0, 0.4, lid);
      const out = smoothstep(0.2, 0.62, lid);
      const down = smoothstep(0.5, 1, lid);
      const tip = smoothstep(0.3, 0.85, lid);
      jar.lid.position.set(1.8 * out - 0.61 * down, mix(jar.lidRest + 0.62 * lift, 0.837, down), 0.435 * down);
      jar.lid.rotation.set(0, -0.35 * tip, -1.05 * tip);
      // The ghee draws up to its point only once the lid is clear of it.
      jar.cream.scale.y = mix(CREAM_FLAT, 1, smoothstep(0.5, 0.85, lid));
      jar.group.position.x = -0.5 * out;
      // Jar and lid side by side are wider than the jar alone: draw the pair a touch smaller
      // so neither runs off the column edge or under the copy.
      jarHolder.scale.multiplyScalar(1 - 0.2 * out);
      jarShadow.position.x = 0.12 - 0.5 * out;
      lidShadowMat.opacity = down;
    }

    // The page reveals the canvas only once a few frames have drawn, so the plate never
    // shows before the headline that rides it has been painted.
    if (++frames === 3) opts.onReady();
    if (plateOn || jarOn) {
      renderer.render(scene, camera);
      blank = false;
    } else if (!blank) {
      renderer.clear();
      blank = true;
    }
  };
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("touchmove", onTouch);
    plate.dispose();
    jar.dispose();
    shadowTex.dispose();
    shadowGeo.dispose();
    shadowMat.dispose();
    lidShadowMat.dispose();
    rig.dispose();
  };
}
