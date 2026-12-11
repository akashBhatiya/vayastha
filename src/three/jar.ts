import * as THREE from "three";

/**
 * The Vayastha jar, modelled from the product footage in public/jar: a squat frosted glass
 * body, a clear threaded neck, a brushed copper lid with a bright foot band, and the
 * whipped ghee inside. One unit is the body radius.
 */

// Measured off public/jar/010.webp (closed, straight on) and 080.webp (open).
const R = 1; // body radius
const H = 1.27; // body height
const NECK = 0.84; // neck radius
const NECK_H = 0.4;
const LID_R = 0.965;
const LID_H = 0.56;
const SEG = 96;

const v2 = (x: number, y: number) => new THREE.Vector2(x, y);

function arc(cx: number, cy: number, r: number, from: number, to: number, steps = 10) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / steps;
    return v2(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  });
}

function bodyGeometry() {
  const foot = 0.13;
  const shoulder = 0.09;
  const points = [
    v2(0, 0),
    v2(R - foot, 0),
    ...arc(R - foot, foot, foot, -Math.PI / 2, 0, 14),
    ...arc(R - shoulder, H - shoulder, shoulder, 0, Math.PI / 2, 10),
    v2(NECK, H),
  ];
  const geo = new THREE.LatheGeometry(points, SEG);
  // The jar is thick frosted glass around a darker filled cavity: a pale solid foot below
  // the cavity floor, the denser olive of the contents above it.
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const base = new THREE.Color("#9d9580");
  const wall = new THREE.Color("#62593f");
  const top = new THREE.Color("#584f38");
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / H;
    if (y < 0.26) c.lerpColors(base, wall, THREE.MathUtils.smoothstep(y, 0.13, 0.26));
    else c.lerpColors(wall, top, THREE.MathUtils.smoothstep(y, 0.26, 1));
    colors.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geo;
}

function neckGeometry() {
  const wall = 0.07;
  const ridge = (y: number) => [v2(NECK, y - 0.035), v2(NECK + 0.035, y), v2(NECK, y + 0.035)];
  const points = [
    v2(NECK, H),
    ...ridge(H + 0.13),
    ...ridge(H + 0.26),
    v2(NECK, H + NECK_H - 0.02),
    v2(NECK - 0.02, H + NECK_H),
    v2(NECK - wall + 0.02, H + NECK_H),
    v2(NECK - wall, H + NECK_H - 0.02),
    v2(NECK - wall, H - 0.05),
  ];
  return new THREE.LatheGeometry(points, SEG);
}

function lidGeometry() {
  const bevel = 0.05;
  const wall = 0.05;
  // Inner ceiling first, down the inside, then up the outside and in across the top, so the
  // lathe's normals face outward everywhere.
  const points = [
    v2(0, LID_H - 0.07),
    v2(LID_R - wall, LID_H - 0.07),
    v2(LID_R - wall, 0),
    v2(LID_R, 0),
    ...arc(LID_R - bevel, LID_H - bevel, bevel, 0, Math.PI / 2, 6),
    v2(0, LID_H),
  ];
  return new THREE.LatheGeometry(points, SEG);
}

function creamGeometry() {
  const radius = NECK - 0.075;
  const rings = 40;
  const geo = new THREE.CircleGeometry(radius, SEG, 0, Math.PI * 2);
  // CircleGeometry is a fan; rebuild as a polar grid so the swirl has vertices to move.
  const positions: number[] = [];
  const indices: number[] = [];
  for (let j = 0; j <= rings; j++) {
    const r = (j / rings) * radius;
    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      const t = r / radius;
      const peak = 0.3 * Math.exp(-((t / 0.34) ** 2));
      const swirl = 0.034 * Math.sin(a * 2 + t * 13) * Math.sin(Math.PI * t);
      const fold = 0.05 * Math.exp(-(((t - 0.62) / 0.16) ** 2)) * (0.6 + 0.4 * Math.sin(a * 3 - 1.2));
      const lean = 0.07 * peak * 3.3;
      positions.push(
        Math.cos(a) * r + lean * Math.cos(0.7) * (1 - t),
        peak + swirl + fold - 0.06 * t * t,
        Math.sin(a) * r + lean * Math.sin(0.7) * (1 - t),
      );
    }
  }
  for (let j = 0; j < rings; j++) {
    for (let i = 0; i < SEG; i++) {
      const a = j * (SEG + 1) + i;
      const b = a + SEG + 1;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  geo.dispose();
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  out.setIndex(indices);
  out.computeVertexNormals();
  return out;
}

/** The printed label: lotus line mark, wordmark, product name, weight. Drawn, not photographed. */
function drawLabel(canvas: HTMLCanvasElement, fonts: { wordmark: string; name: string }) {
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const ink = "#4b2f22";
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Lotus: five outlined petals on a common root, as printed on the jar.
  const petal = (angle: number, length: number, width: number) => {
    ctx.save();
    ctx.translate(512, 232);
    ctx.rotate((angle * Math.PI) / 180);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(width, -length * 0.3, width * 0.9, -length * 0.8, 0, -length);
    ctx.bezierCurveTo(-width * 0.9, -length * 0.8, -width, -length * 0.3, 0, 0);
    ctx.stroke();
    ctx.restore();
  };
  // Layout measured off the product photo: the lotus starts just under the shoulder, the
  // wordmark spans about half the jar's width, the weight sits just above the foot.
  ctx.save();
  ctx.translate(512, 194);
  ctx.scale(1.1, 1.1);
  ctx.translate(-512, -232);
  ctx.lineWidth = 6;
  petal(-66, 122, 46);
  petal(66, 122, 46);
  petal(-34, 132, 44);
  petal(34, 132, 44);
  petal(0, 150, 46);
  ctx.beginPath();
  ctx.arc(512, 150, 5, 0, Math.PI * 2);
  ctx.fill();
  for (const x of [372, 652]) {
    ctx.beginPath();
    ctx.ellipse(x, 226, 5, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.textBaseline = "alphabetic";
  // Centred, letter-spaced text, squeezed horizontally if it would run wider than maxWidth.
  const tracked = (text: string, y: number, font: string, tracking: number, maxWidth: number) => {
    ctx.font = font;
    const widths = [...text].map((ch) => ctx.measureText(ch).width);
    const total = widths.reduce((a, b) => a + b, 0) + tracking * (text.length - 1);
    ctx.save();
    ctx.translate(512, y);
    ctx.scale(Math.min(1, maxWidth / total), 1);
    ctx.textAlign = "left";
    let x = -total / 2;
    [...text].forEach((ch, i) => {
      ctx.fillText(ch, x, 0);
      x += widths[i] + tracking;
    });
    ctx.restore();
  };
  tracked("VAYASTHA", 326, `400 140px ${fonts.wordmark}`, 14, 610);
  tracked("Shatdhaut ghrit", 500, `500 118px ${fonts.name}`, 0, 690);
  tracked("10g", 622, `400 62px ${fonts.wordmark}`, 0, 200);
}

export type Jar = {
  group: THREE.Group;
  /** Pivots at the lid's foot so it can lift and tip. */
  lid: THREE.Group;
  cream: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  glass: THREE.MeshPhysicalMaterial;
  /** Total height including the lid, for framing. */
  height: number;
  /** The lid's resting height on the jar. */
  lidRest: number;
  /** Draws the label again, once its lettering has finished loading. */
  redrawLabel: () => void;
  dispose: () => void;
};

export function createJar(fonts: { wordmark: string; name: string }): Jar {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  const glass = keep(
    new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      roughness: 0.62,
      metalness: 0,
      clearcoat: 0.2,
      clearcoatRoughness: 0.6,
      // Frosted walls glow pale where the glass turns edge-on to the eye.
      sheen: 0.2,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color("#cfc6ac"),
      envMapIntensity: 0.5,
    }),
  );
  const body = new THREE.Mesh(keep(bodyGeometry()), glass);
  group.add(body);

  const neck = new THREE.Mesh(
    keep(neckGeometry()),
    keep(
      new THREE.MeshPhysicalMaterial({
        color: "#e9e6da",
        roughness: 0.12,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        depthWrite: false,
      }),
    ),
  );
  neck.renderOrder = 2;
  group.add(neck);

  const cream = new THREE.Mesh(
    keep(creamGeometry()),
    keep(new THREE.MeshStandardMaterial({ color: "#f6f1e6", roughness: 0.62, metalness: 0 })),
  );
  cream.position.y = H + 0.06;
  group.add(cream);

  const labelCanvas = document.createElement("canvas");
  labelCanvas.width = 1024;
  labelCanvas.height = 640;
  drawLabel(labelCanvas, fonts);
  const labelMap = keep(new THREE.CanvasTexture(labelCanvas));
  labelMap.colorSpace = THREE.SRGBColorSpace;
  labelMap.anisotropy = 8;

  const label = new THREE.Mesh(
    keep(new THREE.CylinderGeometry(R + 0.004, R + 0.004, 1.02, 64, 1, true, -0.82, 1.64)),
    keep(
      new THREE.MeshStandardMaterial({
        map: labelMap,
        transparent: true,
        roughness: 0.7,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    ),
  );
  label.position.y = 0.64;
  label.renderOrder = 1;
  group.add(label);

  const lid = new THREE.Group();
  lid.position.y = H + 0.02;
  const copper = keep(new THREE.MeshStandardMaterial({ color: "#bf7c5c", metalness: 1, roughness: 0.34 }));
  lid.add(new THREE.Mesh(keep(lidGeometry()), copper));
  const band = new THREE.Mesh(
    keep(new THREE.CylinderGeometry(LID_R + 0.006, LID_R + 0.006, 0.045, SEG, 1, true)),
    keep(new THREE.MeshStandardMaterial({ color: "#f0c98a", metalness: 1, roughness: 0.16 })),
  );
  band.position.y = 0.03;
  lid.add(band);
  const liner = new THREE.Mesh(
    keep(new THREE.CircleGeometry(LID_R - 0.05, SEG)),
    keep(new THREE.MeshStandardMaterial({ color: "#efe9dc", roughness: 0.8, side: THREE.DoubleSide })),
  );
  liner.rotation.x = Math.PI / 2;
  liner.position.y = LID_H - 0.08;
  lid.add(liner);
  group.add(lid);

  return {
    group,
    lid,
    cream,
    glass,
    height: H + 0.02 + LID_H,
    lidRest: H + 0.02,
    redrawLabel: () => {
      drawLabel(labelCanvas, fonts);
      labelMap.needsUpdate = true;
    },
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
