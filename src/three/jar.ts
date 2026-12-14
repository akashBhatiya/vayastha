import * as THREE from "three";

/**
 * The Vayastha jar: a low, thick-walled clear glass body with a solid clear foot, a cream cup
 * set inside it, a threaded glass neck, whipped ghee drawn up to a point, and a polished gold
 * lid. One unit is the body radius.
 */

const R = 1; // body radius
const H = 1.06; // body height
const FOOT = 0.3; // solid clear glass under the cup
const CUP_R = 0.93;
const CUP_TOP = 0.93;
const NECK = 0.84; // neck radius
const NECK_H = 0.44;
const CREAM_Y = H + NECK_H - 0.1; // where the ghee meets the neck
const LID_R = 0.965;
const LID_H = 0.52;
const SEG = 96;

const v2 = (x: number, y: number) => new THREE.Vector2(x, y);

function arc(cx: number, cy: number, r: number, from: number, to: number, steps = 10) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / steps;
    return v2(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  });
}

/** The clear outer wall, over its rim and down the inside to the cup. */
function bodyGeometry() {
  const foot = 0.05;
  const rim = 0.025;
  return new THREE.LatheGeometry(
    [
      v2(0, 0),
      v2(R - foot, 0),
      ...arc(R - foot, foot, foot, -Math.PI / 2, 0, 8),
      ...arc(R - rim, H - rim, rim, 0, Math.PI, 10),
      v2(R - rim * 2, CUP_TOP),
    ],
    SEG,
  );
}

/** The opaque cream cup seen through the glass, and the filled column inside the neck. */
function cupGeometry() {
  const corner = 0.08;
  return new THREE.LatheGeometry(
    [
      v2(0, FOOT),
      v2(CUP_R - corner, FOOT),
      ...arc(CUP_R - corner, FOOT + corner, corner, -Math.PI / 2, 0, 8),
      v2(CUP_R, CUP_TOP),
      v2(NECK - 0.06, CUP_TOP),
      v2(NECK - 0.06, CREAM_Y - 0.03),
    ],
    SEG,
  );
}

function neckGeometry() {
  const wall = 0.07;
  const ridge = (y: number) => [v2(NECK, y - 0.045), v2(NECK + 0.045, y), v2(NECK, y + 0.045)];
  const points = [
    v2(NECK, CUP_TOP),
    ...ridge(H + 0.13),
    ...ridge(H + 0.26),
    v2(NECK, H + NECK_H - 0.02),
    v2(NECK - 0.02, H + NECK_H),
    v2(NECK - wall + 0.02, H + NECK_H),
    v2(NECK - wall, H + NECK_H - 0.02),
    v2(NECK - wall, CREAM_Y - 0.05),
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
  const radius = NECK - 0.06;
  const rings = 40;
  const geo = new THREE.CircleGeometry(radius, SEG, 0, Math.PI * 2);
  // CircleGeometry is a fan; rebuild as a polar grid so the swirl has vertices to move.
  const positions: number[] = [];
  const indices: number[] = [];
  for (let j = 0; j <= rings; j++) {
    // Rings crowd toward the middle, where the peak needs them.
    const t = (j / rings) ** 1.6;
    const r = t * radius;
    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * Math.PI * 2;
      const peak = 0.3 * Math.exp(-t / 0.14) + 0.2 * Math.exp(-((t / 0.32) ** 2));
      const twist = 0.06 * Math.sin(a * 3 + t * 9) * Math.exp(-(((t - 0.2) / 0.14) ** 2));
      const ripple = 0.03 * Math.cos(t * 15 + a) * Math.sin(Math.PI * t);
      const lean = 0.12 * Math.exp(-t / 0.08);
      positions.push(
        Math.cos(a) * r + lean * Math.cos(0.7),
        peak + (j ? twist : 0) + ripple,
        Math.sin(a) * r + lean * Math.sin(0.7),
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

/** The bright and dark bands a solid glass foot bends out of the room around it. */
function footTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  // Bands sag and swell around the jar, as they do in hand-poured glass.
  for (let x = 0; x < 1024; x++) {
    const a = (x / 1024) * Math.PI * 2;
    const w = 0.05 * Math.sin(a * 3) + 0.025 * Math.sin(a * 7 + 1);
    const glow = 0.5 + 0.5 * Math.sin(a * 5 + 0.6);
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, "rgba(122,98,74,.95)");
    g.addColorStop(0.16 + w, "rgba(196,172,144,.9)");
    g.addColorStop(0.34 + w, `rgba(84,66,48,${0.6 + 0.3 * glow})`);
    g.addColorStop(0.48 + w, `rgba(255,250,242,${0.6 + 0.4 * glow})`);
    g.addColorStop(0.62 + w, "rgba(168,148,124,.85)");
    g.addColorStop(0.8, `rgba(62,46,32,${0.9 - 0.2 * glow})`);
    g.addColorStop(0.89, "rgba(250,240,224,.95)");
    g.addColorStop(1, "rgba(120,92,62,.95)");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 1, 128);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  return map;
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
  // Laid out to fill the canvas, which wraps the cream cup between the rim and the clear foot.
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
  tracked("10g", 610, `500 86px ${fonts.wordmark}`, 0, 200);
}

/** The ghee's y scale that fits under the closed lid. */
export const CREAM_FLAT = 0.18;

export type Jar = {
  group: THREE.Group;
  /** Pivots at the lid's foot so it can lift and tip. */
  lid: THREE.Group;
  /** Its peak is taller than the closed lid: scale y down to CREAM_FLAT whenever the lid is on. */
  cream: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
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
      color: "#8d7a64",
      roughness: 0.06,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      envMapIntensity: 1.3,
      depthWrite: false,
    }),
  );
  // Drawn as glass is photographed on white: a dark refracted band inside each edge and a
  // bright hairline outside it, so the jar keeps its outline on pale and dark grounds alike.
  glass.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `float turn = 1.0 - abs(dot(normal, normalize(vViewPosition)));
      float band = smoothstep(0.5, 0.86, turn);
      float hair = smoothstep(0.93, 0.98, turn);
      float shine = luminance(totalSpecular);
      outgoingLight = mix(outgoingLight, vec3(0.13, 0.09, 0.06) + 0.5 * totalSpecular, band);
      outgoingLight = mix(outgoingLight, vec3(0.8, 0.74, 0.66), hair);
      diffuseColor.a = clamp(opacity + 0.5 * band + 0.3 * hair + 0.6 * shine * (1.0 - band), 0.0, 1.0);
      #include <opaque_fragment>`,
    );
  };
  // Set well below the colours wanted on screen: the key light lifts them a long way.
  const creamMat = keep(new THREE.MeshStandardMaterial({ color: "#ab8d6e", roughness: 0.5, metalness: 0 }));
  group.add(new THREE.Mesh(keep(cupGeometry()), creamMat));
  const foot = new THREE.Mesh(
    keep(new THREE.CylinderGeometry(R - 0.015, R - 0.035, FOOT + 0.03, SEG, 1, true)),
    keep(new THREE.MeshBasicMaterial({ map: keep(footTexture()), transparent: true, depthWrite: false })),
  );
  foot.position.y = (FOOT + 0.03) / 2 + 0.01;
  foot.renderOrder = 1;
  group.add(foot);
  const body = new THREE.Mesh(keep(bodyGeometry()), glass);
  body.renderOrder = 2;
  const neck = new THREE.Mesh(keep(neckGeometry()), glass);
  neck.renderOrder = 1;
  group.add(body, neck);

  const cream = new THREE.Mesh(
    keep(creamGeometry()),
    keep(new THREE.MeshStandardMaterial({ color: "#c2a482", roughness: 0.4, metalness: 0 })),
  );
  cream.position.y = CREAM_Y;
  cream.scale.y = CREAM_FLAT;
  group.add(cream);

  const labelCanvas = document.createElement("canvas");
  labelCanvas.width = 1024;
  labelCanvas.height = 640;
  drawLabel(labelCanvas, fonts);
  const labelMap = keep(new THREE.CanvasTexture(labelCanvas));
  labelMap.colorSpace = THREE.SRGBColorSpace;
  labelMap.anisotropy = 8;

  const label = new THREE.Mesh(
    keep(new THREE.CylinderGeometry(R + 0.004, R + 0.004, 0.52, 64, 1, true, -0.42, 0.84)),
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
  label.position.y = 0.69;
  label.renderOrder = 3;
  group.add(label);

  const lid = new THREE.Group();
  lid.position.y = H + 0.02;
  const gold = keep(new THREE.MeshStandardMaterial({ color: "#c79c66", metalness: 1, roughness: 0.16 }));
  lid.add(new THREE.Mesh(keep(lidGeometry()), gold));
  // The top is satin, the side polished.
  const top = new THREE.Mesh(
    keep(new THREE.CircleGeometry(LID_R - 0.05, SEG)),
    keep(new THREE.MeshStandardMaterial({ color: "#9c6a2a", metalness: 1, roughness: 0.62, envMapIntensity: 0.75 })),
  );
  top.rotation.x = -Math.PI / 2;
  top.position.y = LID_H + 0.002;
  lid.add(top);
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
    height: H + 0.02 + LID_H,
    lidRest: H + 0.02,
    redrawLabel: () => {
      drawLabel(labelCanvas, fonts);
      labelMap.needsUpdate = true;
    },
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
