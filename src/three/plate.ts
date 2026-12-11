import * as THREE from "three";

/**
 * The kansa washing plate: a hammered bronze thali with a broad rim carrying one hundred
 * punched ticks, a well of moving water, and the ghee that turns from yellow to white.
 * One unit is the plate's outer radius; +Y is the plate's normal.
 */

const SEG = 128;
const WATER_Y = 0.088;
const RIM_Y = 0.178;
export const RIM_HEIGHT = RIM_Y;

const v2 = (x: number, y: number) => new THREE.Vector2(x, y);

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Breaks up 8-bit banding in a soft alpha gradient with a little noise. */
export function dither(ctx: CanvasRenderingContext2D, size: number) {
  const img = ctx.getImageData(0, 0, size, size);
  const rnd = seeded(5);
  for (let i = 3; i < img.data.length; i += 4) {
    if (img.data[i] > 0) img.data[i] = Math.max(0, Math.min(255, img.data[i] + (rnd() - 0.5) * 7));
  }
  ctx.putImageData(img, 0, 0);
}

/** Fine uneven grain for raw ghee, as a tiling normal map. */
function grainNormals(size = 128) {
  const rnd = seeded(23);
  const heights = new Float32Array(size * size);
  for (let i = 0; i < heights.length; i++) heights[i] = rnd();
  // One blur pass turns white noise into soft grains.
  const soft = new Float32Array(size * size);
  const at = (x: number, y: number) => heights[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      soft[y * size + x] = (at(x, y) * 2 + at(x + 1, y) + at(x - 1, y) + at(x, y + 1) + at(x, y - 1)) / 6;
    }
  }
  const h = (x: number, y: number) => soft[((y + size) % size) * size + ((x + size) % size)];
  const out = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (h(x + 1, y) - h(x - 1, y)) * 2.2;
      const dy = (h(x, y + 1) - h(x, y - 1)) * 2.2;
      const inv = 1 / Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      out[i] = (-dx * inv * 0.5 + 0.5) * 255;
      out[i + 1] = (-dy * inv * 0.5 + 0.5) * 255;
      out[i + 2] = (inv * 0.5 + 0.5) * 255;
      out[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(out, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

/** Hand-hammered dimples as a tiling normal map, built once from a height field. */
function hammeredNormals(size = 512) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  const rnd = seeded(11);
  for (let i = 0; i < 620; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    const r = 13 + rnd() * 17;
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        const cx = x + ox;
        const cy = y + oy;
        if (cx < -r || cx > size + r || cy < -r || cy > size + r) continue;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, "rgba(58,58,58,.5)");
        g.addColorStop(0.75, "rgba(112,112,112,.22)");
        g.addColorStop(1, "rgba(128,128,128,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const src = ctx.getImageData(0, 0, size, size).data;
  const out = new Uint8Array(size * size * 4);
  const h = (x: number, y: number) => src[(((y + size) % size) * size + ((x + size) % size)) * 4] / 255;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (h(x + 1, y) - h(x - 1, y)) * 5;
      const dy = (h(x, y + 1) - h(x, y - 1)) * 5;
      const inv = 1 / Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      out[i] = (-dx * inv * 0.5 + 0.5) * 255;
      out[i + 1] = (-dy * inv * 0.5 + 0.5) * 255;
      out[i + 2] = (inv * 0.5 + 0.5) * 255;
      out[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(out, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function plateGeometry() {
  const wall = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    // Floor sweeps up into the wall like a shallow bowl.
    return v2(0.7 + 0.115 * t, 0.15 * t * t * (1.7 - 0.7 * t));
  });
  // Underside first, then over the rolled edge and back in along the rim and floor, so the
  // lathe's normals face up inside the well.
  const points = [
    v2(0, -0.04),
    v2(0.72, -0.04),
    v2(0.84, 0.1),
    v2(0.985, 0.14),
    v2(1, 0.158),
    v2(0.995, 0.174),
    v2(0.975, RIM_Y),
    v2(0.83, 0.166),
    ...wall.reverse(),
    v2(0.35, 0),
    v2(0, 0),
  ];
  const geo = new THREE.LatheGeometry(points, SEG);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const colors = new Float32Array(pos.count * 3);
  const bronze = new THREE.Color("#c48345");
  const crease = new THREE.Color("#6f5a37");
  const edge = new THREE.Color("#8f5a2c");
  const floor = new THREE.Color("#8d5426");
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    // Planar mapping keeps the hammering even across floor and rim.
    uv.setXY(i, x * 1.7, z * 1.7);
    const inCrease = Math.exp(-(((r - 0.775) / 0.045) ** 2));
    const atEdge = THREE.MathUtils.smoothstep(r, 0.965, 1);
    // The well's floor is deeper in tone than the rim, so it still reads as bronze
    // through the water when the plate faces the eye.
    const inWell = 1 - THREE.MathUtils.smoothstep(r, 0.6, 0.76);
    c.copy(bronze).lerp(floor, inWell * 0.85).lerp(crease, inCrease * 0.6).lerp(edge, atEdge * 0.55);
    colors.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geo;
}

const waterVertex = /* glsl */ `
  varying vec2 vPos;
  varying vec3 vView;
  varying vec3 vNormalW;
  varying vec3 vTangentW;
  varying vec3 vBitangentW;
  void main() {
    vPos = position.xz;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vView = cameraPosition - world.xyz;
    mat3 m = mat3(modelMatrix);
    vNormalW = normalize(m * vec3(0.0, 1.0, 0.0));
    vTangentW = normalize(m * vec3(1.0, 0.0, 0.0));
    vBitangentW = normalize(m * vec3(0.0, 0.0, 1.0));
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const waterFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uWash;
  uniform float uMound;
  uniform float uRaw;
  uniform float uTwist;
  uniform vec3 uPointer; // xy: plate-local position, z: seconds since it last moved
  uniform vec3 uLight;
  uniform vec3 uDeep;
  uniform vec3 uSky;
  varying vec2 vPos;
  varying vec3 vView;
  varying vec3 vNormalW;
  varying vec3 vTangentW;
  varying vec3 vBitangentW;

  float height(vec2 p) {
    float r = length(p);
    float a = atan(p.y, p.x);
    // The water turns slowly about the mound.
    float h = 0.55 * sin(15.0 * r - uTime * 1.1 + a * 2.0) * smoothstep(0.82, 0.3, r);
    h += 0.3 * sin(p.x * 9.0 + uTime * 0.7) * sin(p.y * 8.0 - uTime * 0.6);
    // Each wash sends one ring out from the mound; scroll scrubs it.
    float phase = fract(uWash);
    float ring = uMound + phase * (0.8 - uMound);
    float live = step(0.001, uWash) * step(uWash, 99.999);
    h += live * 1.6 * (1.0 - phase) * exp(-pow((r - ring) / 0.05, 2.0));
    // The pointer stirs.
    float d = length(p - uPointer.xy);
    float age = uPointer.z;
    h += 1.3 * exp(-age * 1.4) * sin(34.0 * d - age * 9.0) * exp(-d * 5.0) * smoothstep(0.0, 0.25, age + 0.25);
    return h;
  }

  void main() {
    float r = length(vPos);
    float e = 0.004;
    float h0 = height(vPos);
    float hx = height(vPos + vec2(e, 0.0));
    float hz = height(vPos + vec2(0.0, e));
    vec3 n = normalize(vNormalW - 0.012 * ((hx - h0) / e) * vTangentW - 0.012 * ((hz - h0) / e) * vBitangentW);
    vec3 v = normalize(vView);
    float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 4.0);
    vec3 l = normalize(uLight);
    float spec = pow(max(dot(n, normalize(l + v)), 0.0), 240.0);
    float glint = pow(max(dot(n, normalize(l + v)), 0.0), 36.0);

    // Clear at the first wash, clouding white as the ghee gives itself to the water.
    // The cloud stays close to the mound, so the bronze floor keeps showing further out.
    float near = 1.0 - smoothstep(uMound - 0.02, uMound + 0.26, r);
    float milk = smoothstep(0.0, 100.0, uWash) * 0.5 * near * (0.65 + 0.35 * sin(vPos.x * 6.0 + h0 * 0.6) * sin(vPos.y * 5.0 - h0 * 0.5));
    vec3 body = mix(uDeep, vec3(0.94, 0.95, 0.9), milk);
    // Light gathered by the ripples falls on the floor as a drifting net of bright lines.
    vec2 cq = vPos * 8.5 + 0.7 * vec2(sin(vPos.y * 5.3 + uTime * 0.21), cos(vPos.x * 4.7 - uTime * 0.17)) + vec2(h0 * 0.3, -h0 * 0.26);
    float c1 = abs(sin(cq.x + 1.4 * sin(cq.y * 0.83 + uTime * 0.3)));
    float c2 = abs(sin(cq.y * 1.13 + 1.3 * sin(cq.x * 0.71 - uTime * 0.26)));
    float caustic = (pow(1.0 - c1, 14.0) + pow(1.0 - c2, 14.0)) * (1.0 - milk);
    vec3 rfl = reflect(-v, n);
    float sky = smoothstep(0.6, 0.99, dot(rfl, normalize(vec3(-0.25, 0.85, 0.45))));
    vec3 col = body + caustic * vec3(1.0, 0.84, 0.58) * 0.62;
    // Seen from straight above there is little to reflect, so the ripples shade the floor
    // instead: each slope facing the light lifts, each slope away from it deepens.
    float relief = clamp(((hx - h0) * -0.6 + (hz - h0) * -0.8) / e * 0.11, -1.0, 1.0);
    // The waterline: a bright thread where the surface meets the wall and the ghee.
    // Around the ghee it follows the scoop's own uneven footprint, soft as a meniscus.
    float ang = atan(vPos.y, vPos.x);
    float edge = uMound * (1.0 + uRaw * (0.09 * sin(ang + 0.4) + 0.06 * sin(2.0 * ang - 1.3) + 0.03 * sin(4.0 * ang + 2.1)) + (1.0 - uRaw) * 0.035 * sin(7.0 * ang + uTwist));
    float line = exp(-pow((r - 0.772) / 0.006, 2.0)) + 0.5 * exp(-pow((r - edge * 0.985 - 0.006) / 0.011, 2.0));
    col = mix(col, uSky, clamp(fresnel * 0.6 + sky * 0.3, 0.0, 1.0));
    col += vec3(1.0, 0.95, 0.85) * (spec * 2.2 + glint * 0.12);
    col = mix(col, relief > 0.0 ? vec3(1.0, 0.93, 0.8) : vec3(0.17, 0.09, 0.03), abs(relief) * (relief > 0.0 ? 0.85 : 0.5));
    col = mix(col, vec3(1.0, 0.97, 0.9), line * 0.75);

    float shore = smoothstep(0.8, 0.745, r);
    float alpha = clamp(0.1 + caustic * 0.28 + abs(relief) * 0.42 + line * 0.55 + milk * 0.62 + fresnel * 0.5 + sky * 0.25 + spec, 0.0, 0.97) * shore;
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const GHEE_RINGS = 44;
const GHEE_SEG = 96;
const RAW = new THREE.Color("#cf8f17");
const WASHED = new THREE.Color("#f8f6ee");

export type Plate = {
  group: THREE.Group;
  /** Wash progress as a float from 0 to 100. */
  setWash: (washes: number) => void;
  /** Footprint radius of the ghee at the current wash, in plate units. */
  moundRadius: () => number;
  water: THREE.ShaderMaterial;
  dispose: () => void;
};

export function createPlate(): Plate {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  const normals = keep(hammeredNormals());
  const metal = keep(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      metalness: 1,
      roughness: 0.36,
      normalMap: normals,
      normalScale: new THREE.Vector2(0.75, 0.75),
      envMapIntensity: 1.15,
    }),
  );
  group.add(new THREE.Mesh(keep(plateGeometry()), metal));

  // One hundred punched ticks around the rim; every tenth is longer.
  const tickGeo = keep(new THREE.BoxGeometry(0.014, 0.007, 1));
  const tickMat = keep(new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.1 }));
  const ticks = new THREE.InstancedMesh(tickGeo, tickMat, 100);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < 100; i++) {
    const a = ((i + 0.5) / 100) * Math.PI * 2;
    const long = i % 10 === 9;
    const length = long ? 0.09 : 0.056;
    const radius = 0.905 - (long ? 0.016 : 0);
    q.setFromAxisAngle(up, -a);
    m.compose(
      new THREE.Vector3(Math.sin(a) * radius, RIM_Y + 0.001 - (0.975 - radius) * 0.083, -Math.cos(a) * radius),
      q,
      new THREE.Vector3(1, 1, length),
    );
    ticks.setMatrixAt(i, m);
  }
  const engraved = new THREE.Color("#4a2c14");
  const filled = new THREE.Color(1.9, 1.86, 1.72);
  const tickColor = new THREE.Color();
  group.add(ticks);

  const water = keep(
    new THREE.ShaderMaterial({
      vertexShader: waterVertex,
      fragmentShader: waterFragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uWash: { value: 0 },
        uMound: { value: 0.3 },
        uRaw: { value: 1 },
        uTwist: { value: 0 },
        uPointer: { value: new THREE.Vector3(9, 9, 99) },
        uLight: { value: new THREE.Vector3(-0.4, 0.75, 0.55) },
        uDeep: { value: new THREE.Color("#07302d") },
        uSky: { value: new THREE.Color("#d9efe8") },
      },
    }),
  );
  const waterGeo = keep(new THREE.CircleGeometry(0.805, SEG));
  waterGeo.rotateX(-Math.PI / 2);
  const waterMesh = new THREE.Mesh(waterGeo, water);
  waterMesh.position.y = WATER_Y;
  waterMesh.renderOrder = 3;
  group.add(waterMesh);

  const gheeGeo = keep(new THREE.BufferGeometry());
  const gheePos = new Float32Array((GHEE_RINGS + 1) * (GHEE_SEG + 1) * 3);
  const idx: number[] = [];
  for (let j = 0; j < GHEE_RINGS; j++) {
    for (let i = 0; i < GHEE_SEG; i++) {
      const a = j * (GHEE_SEG + 1) + i;
      const b = a + GHEE_SEG + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const gheeUv = new Float32Array((GHEE_RINGS + 1) * (GHEE_SEG + 1) * 2);
  gheeGeo.setAttribute("position", new THREE.BufferAttribute(gheePos, 3));
  gheeGeo.setAttribute("uv", new THREE.BufferAttribute(gheeUv, 2));
  gheeGeo.setIndex(idx);
  const gheeMat = keep(
    new THREE.MeshStandardMaterial({
      color: RAW.clone(),
      roughness: 0.56,
      metalness: 0,
      envMapIntensity: 0.5,
      normalMap: keep(grainNormals()),
    }),
  );
  const ghee = new THREE.Mesh(gheeGeo, gheeMat);
  ghee.renderOrder = 4;
  group.add(ghee);

  let mound = 0.3;
  let last = -1;
  const shapeGhee = (p: number) => {
    const ease = p * p * (3 - 2 * p);
    mound = THREE.MathUtils.lerp(0.285, 0.5, ease);
    const tall = THREE.MathUtils.lerp(0.21, 0.3, ease);
    const twist = ease * 5.2;
    let k = 0;
    for (let j = 0; j <= GHEE_RINGS; j++) {
      const t = j / GHEE_RINGS;
      for (let i = 0; i <= GHEE_SEG; i++) {
        const a = (i / GHEE_SEG) * Math.PI * 2;
        // A raw scoop is lumpy and uneven; washed ghee piles in soft whipped folds.
        const raw = 1 - ease;
        const footprint = mound * (1 + raw * (0.09 * Math.sin(a + 0.4) + 0.06 * Math.sin(2 * a - 1.3) + 0.03 * Math.sin(4 * a + 2.1)) + ease * 0.035 * Math.sin(7 * a + twist));
        const r = t * footprint;
        const px = Math.cos(a) * r;
        const pz = Math.sin(a) * r;
        // Spooned out, not moulded: one shoulder higher, a flattened crown, lumps that
        // follow no axis.
        const lean = 1 + raw * 0.22 * Math.cos(a - 0.9) * t;
        const dome = tall * lean * Math.pow(1 - t * t, THREE.MathUtils.lerp(0.48, 0.62, ease));
        const lumps = raw * Math.sin(Math.PI * Math.min(1, t * 1.05)) * (0.03 * Math.sin(px * 17 + 0.7) * Math.sin(pz * 13 + 1.9) + 0.018 * Math.sin(px * 29 - pz * 23 + 0.4));
        const folds = ease * 0.05 * Math.sin(3 * a + t * (7 + 6 * ease) - twist) * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.08)), 0.8);
        const ripple = ease * 0.016 * Math.sin(11 * a - t * 18 + twist * 2) * Math.sin(Math.PI * t);
        const peak = ease * 0.09 * Math.exp(-((t / 0.2) ** 2));
        gheeUv[(k / 3) * 2] = px * 7;
        gheeUv[(k / 3) * 2 + 1] = pz * 7;
        gheePos[k++] = px;
        gheePos[k++] = 0.03 + dome + lumps + folds + ripple + peak;
        gheePos[k++] = pz;
      }
    }
    gheeGeo.attributes.position.needsUpdate = true;
    gheeGeo.attributes.uv.needsUpdate = true;
    gheeGeo.computeVertexNormals();
    gheeMat.color.copy(RAW).lerp(WASHED, Math.pow(p, 1.35));
    // Raw ghee is waxy and grained; washing whips the grain out of it.
    gheeMat.roughness = THREE.MathUtils.lerp(0.56, 0.68, ease);
    gheeMat.normalScale.setScalar(THREE.MathUtils.lerp(0.26, 0.04, ease));
  };

  const setWash = (washes: number) => {
    const w = THREE.MathUtils.clamp(washes, 0, 100);
    water.uniforms.uWash.value = w;
    if (Math.abs(w - last) < 0.02) return;
    last = w;
    shapeGhee(w / 100);
    water.uniforms.uMound.value = mound;
    const washed = (w / 100) * (w / 100) * (3 - (2 * w) / 100);
    water.uniforms.uRaw.value = 1 - washed;
    water.uniforms.uTwist.value = washed * 5.2;
    const done = Math.floor(w + 0.0001);
    for (let i = 0; i < 100; i++) {
      tickColor.copy(i < done ? filled : engraved);
      ticks.setColorAt(i, tickColor);
    }
    if (ticks.instanceColor) ticks.instanceColor.needsUpdate = true;
  };
  setWash(0);

  // Soft contact shadow, pure black so it darkens whichever theme ground is behind it without tinting it.
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext("2d")!;
  const sg = sctx.createRadialGradient(128, 128, 84, 128, 128, 128);
  sg.addColorStop(0, "rgba(0,0,0,.5)");
  sg.addColorStop(0.45, "rgba(0,0,0,.2)");
  sg.addColorStop(1, "rgba(0,0,0,0)");
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 256, 256);
  dither(sctx, 256);
  const shadow = new THREE.Mesh(
    keep(new THREE.PlaneGeometry(2.9, 2.9)),
    keep(new THREE.MeshBasicMaterial({ map: keep(new THREE.CanvasTexture(shadowCanvas)), transparent: true, depthWrite: false })),
  );
  shadow.geometry.rotateX(-Math.PI / 2);
  shadow.position.set(0.04, -0.06, 0.07);
  shadow.renderOrder = -1;
  group.add(shadow);

  return {
    group,
    setWash,
    moundRadius: () => mound,
    water,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
