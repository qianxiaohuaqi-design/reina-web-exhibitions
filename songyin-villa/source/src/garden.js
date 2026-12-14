import {
  THREE,
  addBox,
  addCyl,
  addSphere,
  addCone,
  addRounded,
  addLathe,
  makeGroup,
  makeCanvasTexture,
  seededRandom,
  TAU,
} from './utils.js';
import { M } from './materials.js';
import {
  createPine,
  createMaple,
  createBamboo,
  createShrub,
  createOrnamentalGrass,
  createPottedPlant,
  createBonsai,
  cylinderBetween,
} from './plants.js';
import { createOutdoorDaybed } from './interiors.js';

/* ───────────────────────────────────────────────────────────
   Site, water garden, moon gate, tea pavilion, landscape
   ─────────────────────────────────────────────────────────── */

const STONE_TONES = [M.stone, M.stoneLight, M.travertine, M.stoneDark];

function addStoneSlab(parent, { x, z, w, d, y = 0.04, rotation = 0, tone = 0, h = 0.06 }) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotation;
  parent.add(g);
  addBox(g, STONE_TONES[tone % STONE_TONES.length], w, h, d, 0, 0, 0, { cast: false });
  addBox(g, M.fascia, w - 0.05, 0.012, d - 0.05, 0, h / 2 + 0.004, 0, { cast: false });
  return g;
}

function glowSprite(parent, x, y, z, scale = 0.6) {
  const sprite = new THREE.Sprite(M.glowSprite);
  sprite.position.set(x, y, z);
  sprite.scale.set(scale, scale, 1);
  parent.add(sprite);
  return sprite;
}

/* ── Pond water ──────────────────────────────────────────── */

function createWaterMaterial() {
  const uniforms = {
    uTime: { value: 0 },
    uDeep: { value: new THREE.Color('#173b36') },
    uShallow: { value: new THREE.Color('#507b6d') },
    uSky: { value: new THREE.Color('#d7e8d5') },
    uSun: { value: new THREE.Color('#ffe7b2') },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorld;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.z += sin(p.x * 2.3 + uTime * 0.8) * 0.014
             + sin(p.y * 3.7 - uTime * 0.55) * 0.010
             + sin((p.x + p.y) * 1.4 + uTime * 1.25) * 0.006;
        vec4 world = modelMatrix * vec4(p, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uSky;
      uniform vec3 uSun;
      varying vec2 vUv;
      varying vec3 vWorld;
      void main() {
        float r1 = sin(vWorld.x * 7.0 + uTime * 1.1) * sin(vWorld.z * 5.3 - uTime * 0.7);
        float r2 = sin(vWorld.x * 16.0 - uTime * 1.4 + vWorld.z * 4.0) * 0.5;
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float fresnel = pow(1.0 - clamp(viewDir.y, 0.0, 1.0), 2.0);
        float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(0.0, 0.22, 1.0 - vUv.x);
        float rim = smoothstep(0.0, 0.28, vUv.y) * smoothstep(0.0, 0.28, 1.0 - vUv.y);
        vec3 col = mix(uDeep, uShallow, 0.48 + r1 * 0.13 + r2 * 0.05);
        float sparkle = pow(max(0.0, sin(vWorld.x * 9.0 + uTime * 0.9) + sin(vWorld.z * 7.0 - uTime * 0.6) - 1.0), 12.0);
        col += uSun * sparkle * 0.5;
        col = mix(col, uSky, 0.14 + fresnel * 0.34 + (1.0 - edge * rim) * 0.08);
        gl_FragColor = vec4(col, 0.78);
      }
    `,
  });
  return { mat, uniforms };
}

function createKoi(parent, { x, z, phase, speed, orange = true, scale = 1 }) {
  const g = makeGroup('koi', parent);
  const mat = orange ? M.koiOrange : M.koiWhite;
  const body = addSphere(g, mat, 1, 0, 0, 0, { scale: { x: 0.3 * scale, y: 0.09 * scale, z: 0.13 * scale }, cast: false, widthSegments: 12, heightSegments: 8 });
  if (orange) {
    addSphere(g, M.koiWhite, 1, 0.05, 0.01, 0.04, { scale: { x: 0.12 * scale, y: 0.08 * scale, z: 0.1 * scale }, cast: false, widthSegments: 8, heightSegments: 6 });
  }
  const tail = addCone(g, mat, 0.12 * scale, 0.26 * scale, 5, -0.32 * scale, 0, 0, { rz: Math.PI / 2, cast: false });
  tail.rotation.z = Math.PI / 2;
  for (const side of [-1, 1]) {
    addBox(g, mat, 0.12 * scale, 0.004, 0.08 * scale, 0.02, 0.0, side * 0.1 * scale, { ry: side * 0.5, cast: false });
    addBox(g, mat, 0.1 * scale, 0.004, 0.06 * scale, 0.01, 0.02, side * 0.07 * scale, { ry: side * 0.8, cast: false });
  }
  addSphere(g, M.ceramicBlack, 0.018 * scale, 0.19 * scale, 0.035, 0.055, { cast: false, widthSegments: 6, heightSegments: 4 });
  g.position.set(x, 0.055, z);
  g.rotation.y = phase;
  parent.add(g);
  return { group: g, cx: x, cz: z, phase, speed, sx: 1.3 + (scale % 0.5), sz: 0.75 };
}

function createPond(parent, root) {
  const g = makeGroup('koi-pond', parent);
  const x1 = 8.4;
  const x2 = 14.3;
  const z1 = 9.3;
  const z2 = 13.3;
  const cx = (x1 + x2) / 2;
  const cz = (z1 + z2) / 2;
  const rand = seededRandom(711);

  // dark bed, coping and water
  addBox(g, M.stoneDark, x2 - x1 + 0.5, 0.2, z2 - z1 + 0.5, cx, -0.07, cz);
  addBox(g, M.earth, x2 - x1 + 0.1, 0.06, z2 - z1 + 0.1, cx, 0.025, cz, { cast: false });
  const { mat: waterMat, uniforms } = createWaterMaterial();
  const waterGeo = new THREE.PlaneGeometry(x2 - x1 - 0.15, z2 - z1 - 0.15, 48, 34);
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(cx, 0.115, cz);
  water.receiveShadow = true;
  water.userData.noMerge = true;
  g.add(water);

  // coping stones – irregular slabs give the pond a hand-set edge
  for (let x = x1; x < x2; x += 0.72) {
    addBox(g, rand() > 0.5 ? M.stone : M.stoneLight, 0.78, 0.1, 0.46 + rand() * 0.12, x + 0.37, 0.2, z1 - 0.12, { ry: (rand() - 0.5) * 0.05, cast: true });
    addBox(g, rand() > 0.5 ? M.stone : M.stoneLight, 0.78, 0.1, 0.46 + rand() * 0.12, x + 0.37, 0.2, z2 + 0.12, { ry: (rand() - 0.5) * 0.05, cast: true });
  }
  for (let z = z1; z < z2; z += 0.72) {
    addBox(g, rand() > 0.5 ? M.stone : M.stoneDark, 0.46 + rand() * 0.12, 0.1, 0.78, x1 - 0.12, 0.2, z + 0.37, { ry: (rand() - 0.5) * 0.05, cast: true });
    addBox(g, rand() > 0.5 ? M.stone : M.stoneDark, 0.46 + rand() * 0.12, 0.1, 0.78, x2 + 0.12, 0.2, z + 0.37, { ry: (rand() - 0.5) * 0.05, cast: true });
  }
  // submerged river stones
  for (let i = 0; i < 15; i += 1) {
    const px = x1 + 0.4 + rand() * (x2 - x1 - 0.8);
    const pz = z1 + 0.4 + rand() * (z2 - z1 - 0.8);
    addSphere(g, i % 2 ? M.stoneRock : M.stoneRockDark, 0.12 + rand() * 0.16, px, 0.07, pz, { scale: { x: 1.5, y: 0.5, z: 1.1 }, ry: rand() * TAU, cast: false });
  }
  // large rocks at the edges
  for (let i = 0; i < 10; i += 1) {
    const onX = i % 2 === 0;
    const px = onX ? (i % 4 === 0 ? x1 - 0.2 : x2 + 0.2) : x1 + 0.4 + rand() * (x2 - x1 - 0.8);
    const pz = onX ? z1 + 0.3 + rand() * (z2 - z1 - 0.6) : (i % 4 === 1 ? z1 - 0.2 : z2 + 0.2);
    const s = 0.22 + rand() * 0.35;
    addSphere(g, i % 3 ? M.stoneRock : M.stoneRockDark, s, px, s * 0.48, pz, { scale: { x: 1.4, y: 0.7, z: 1.0 }, ry: rand() * TAU, cast: true });
  }

  // lotus leaves and blooms
  const pads = 16;
  for (let i = 0; i < pads; i += 1) {
    const px = x1 + 0.7 + rand() * (x2 - x1 - 1.4);
    const pz = z1 + 0.6 + rand() * (z2 - z1 - 1.2);
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.14 + rand() * 0.18, 14), M.lotusLeaf);
    pad.rotation.x = -Math.PI / 2;
    pad.rotation.z = rand() * TAU;
    pad.position.set(px, 0.13 + rand() * 0.012, pz);
    pad.receiveShadow = true;
    g.add(pad);
    if (i % 4 === 0) {
      addSphere(g, M.flowerPink, 0.07, px, 0.22, pz, { scale: { x: 1, y: 1.8, z: 1 }, cast: false, widthSegments: 6, heightSegments: 5 });
      addSphere(g, M.flowerWhite, 0.035, px + 0.06, 0.24, pz + 0.03, { cast: false, widthSegments: 6, heightSegments: 4 });
    }
  }
  // reeds at one corner
  for (let i = 0; i < 10; i += 1) {
    const px = x2 - 0.4 - rand() * 1.2;
    const pz = z1 + 0.15 + rand() * 0.55;
    addCyl(g, M.bamboo, 0.012, 0.016, 0.65 + rand() * 0.8, 5, px, 0.4, pz, { cast: false });
    for (let l = 0; l < 3; l += 1) {
      addBox(g, M.bambooLeaf, 0.015, 0.45 + rand() * 0.2, 0.035, px + (rand() - 0.5) * 0.1, 0.75, pz, { rz: 0.4 + rand(), ry: rand() * TAU, cast: false });
    }
  }

  // stepping stones across the narrow end
  for (let i = 0; i < 4; i += 1) {
    const bx = x1 + 0.9 + i * 1.15;
    addBox(g, M.stoneLight, 0.74, 0.12, 0.5, bx, 0.22, z2 - 0.5 - i * 0.23, { ry: -0.18, cast: true });
    addBox(g, M.moss, 0.12, 0.015, 0.16, bx + 0.22, 0.285, z2 - 0.45 - i * 0.23, { cast: false });
  }

  // bamboo water spout
  const spoutX = x2 - 0.45;
  const spoutZ = z1 + 0.45;
  addCyl(g, M.bamboo, 0.055, 0.07, 1.2, 7, spoutX, 0.6, spoutZ, { cast: false });
  addCyl(g, M.bamboo, 0.055, 0.06, 1.0, 7, spoutX - 0.35, 0.5, spoutZ + 0.1, { cast: false });
  addCyl(g, M.bamboo, 0.045, 0.045, 0.8, 7, spoutX - 0.14, 1.02, spoutZ + 0.05, { rz: 0.8, cast: false });
  addBox(g, M.stoneRock, 0.6, 0.16, 0.5, spoutX - 0.05, 0.12, spoutZ, { cast: false });
  const stream = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.02, 0.34, 6),
    new THREE.MeshBasicMaterial({ color: 0xaed2c8, transparent: true, opacity: 0.45, depthWrite: false }),
  );
  stream.position.set(spoutX - 0.48, 0.9, spoutZ + 0.02);
  g.add(stream);

  const koi = [
    createKoi(parent, { x: x1 + 1.6, z: z1 + 1.5, phase: 0.4, speed: 0.28, orange: true, scale: 1.0 }),
    createKoi(parent, { x: x1 + 2.6, z: z2 - 1.1, phase: 2.3, speed: 0.22, orange: false, scale: 0.85 }),
    createKoi(parent, { x: x2 - 1.0, z: z1 + 1.6, phase: 4.2, speed: 0.32, orange: true, scale: 0.7 }),
    createKoi(parent, { x: x1 + 1.9, z: z2 - 1.5, phase: 1.1, speed: 0.18, orange: false, scale: 0.65 }),
  ];
  koi.forEach((fish) => { fish.group.userData.noMerge = true; });

  return { group: g, waterMat, uniforms, koi, cx, cz };
}

/* ── Stone lantern ───────────────────────────────────────── */

function createStoneLantern(parent, { x = 0, z = 0, y = 0, scale = 1, rotation = 0 }) {
  const g = makeGroup('stone-lantern', parent);
  g.position.set(x, y, z);
  g.rotation.y = rotation;
  g.scale.setScalar(scale);
  addCyl(g, M.stoneRock, 0.28, 0.34, 0.12, 6, 0, 0.06, 0);
  addCyl(g, M.stoneRockDark, 0.16, 0.22, 0.22, 6, 0, 0.2, 0);
  addCyl(g, M.stoneRock, 0.08, 0.1, 0.55, 6, 0, 0.56, 0);
  addBox(g, M.stoneRock, 0.42, 0.34, 0.42, 0, 1.0, 0);
  addBox(g, M.stoneRockDark, 0.26, 0.22, 0.27, 0, 1.0, 0, { cast: false });
  addBox(g, M.windowWarm, 0.2, 0.18, 0.2, 0, 1.0, 0, { cast: false });
  addCyl(g, M.stoneRock, 0.34, 0.42, 0.1, 4, 0, 1.24, 0, { ry: Math.PI / 4 });
  addCone(g, M.stoneRockDark, 0.27, 0.2, 4, 0, 1.39, 0, { ry: Math.PI / 4 });
  glowSprite(g, 0, 1.0, 0, 0.65);
  return g;
}

/* ── Entry gate & boundary walls ─────────────────────────── */

function makePlaqueTexture() {
  return makeCanvasTexture(768, 256, (ctx, w, h) => {
    ctx.fillStyle = '#2b241b';
    ctx.fillRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, 'rgba(197,160,99,.18)');
    grad.addColorStop(0.5, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(197,160,99,.08)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#b9965d';
    ctx.lineWidth = 4;
    ctx.strokeRect(16, 16, w - 32, h - 32);
    ctx.fillStyle = '#d9bc80';
    ctx.textAlign = 'center';
    ctx.font = '116px "Songti SC","STSong","SimSun",serif';
    ctx.fillText('松 隐', w / 2, 142);
    ctx.font = '22px Georgia,serif';
    ctx.fillStyle = 'rgba(220,196,151,.62)';
    ctx.fillText('S O N G Y I N', w / 2, 196);
    ctx.fillStyle = '#8c3c30';
    ctx.fillRect(w - 92, 52, 32, 32);
    ctx.fillStyle = 'rgba(236,222,195,.8)';
    ctx.font = '18px serif';
    ctx.fillText('宅', w - 76, 76);
  });
}

function createGate(parent) {
  const g = makeGroup('entry-gate', parent);
  const z = 16.1;
  for (const x of [-2.35, 2.35]) {
    addBox(g, M.stoneDark, 0.56, 0.26, 0.62, x, 0.13, z);
    addBox(g, M.charredWood, 0.2, 3.25, 0.22, x, 1.76, z);
    addBox(g, M.brass, 0.23, 0.035, 0.25, x, 0.62, z, { cast: false });
  }
  addBox(g, M.blackMetal, 5.5, 0.09, 0.14, 0, 3.35, z);
  addBox(g, M.fascia, 5.9, 0.17, 1.4, 0, 3.49, z);
  addBox(g, M.bronze, 6.0, 0.04, 0.08, 0, 3.6, z + 0.65, { cast: false });
  addBox(g, M.bronze, 6.0, 0.04, 0.08, 0, 3.6, z - 0.65, { cast: false });
  for (let x = -2.8; x <= 2.8; x += 0.3) {
    addBox(g, M.charredWood, 0.035, 0.06, 1.3, x, 3.4, z, { cast: false });
  }
  // upturned tips
  for (const side of [-1, 1]) {
    addBox(g, M.bronze, 0.68, 0.06, 0.1, side * 3.06, 3.59, z, { rz: side * 0.18, cast: false });
  }
  // name plaque
  const plaqueMat = new THREE.MeshStandardMaterial({ map: makePlaqueTexture(), roughness: 0.6, metalness: 0.05 });
  addBox(g, M.walnutDark, 1.95, 0.7, 0.08, 0, 2.78, z + 0.14);
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 0.55), plaqueMat);
  plaque.position.set(0, 2.78, z + 0.191);
  plaque.castShadow = false;
  g.add(plaque);
  // open lattice gate leaves
  for (const side of [-1, 1]) {
    const leaf = new THREE.Group();
    leaf.position.set(side * 1.98, 0.18, z + 0.16);
    leaf.rotation.y = -side * 0.55;
    g.add(leaf);
    addBox(leaf, M.charredWood, 1.45, 2.15, 0.08, -side * 0.72, 1.075, 0);
    addBox(leaf, M.screen, 1.22, 1.94, 0.02, -side * 0.72, 1.07, 0.02, { cast: false });
    addCyl(leaf, M.brass, 0.025, 0.025, 0.22, 8, -side * 1.28, 1.07, 0.08, { cast: false });
  }
  // hanging lanterns
  for (const side of [-1, 1]) {
    addCyl(g, M.blackMetal, 0.006, 0.006, 0.5, 4, side * 2.0, 3.0, z);
    addCyl(g, M.lampPaper, 0.15, 0.18, 0.3, 14, side * 2.0, 2.74, z);
    glowSprite(g, side * 2.0, 2.73, z, 0.8);
  }
  addStoneSlab(g, { x: 0, z: z - 0.55, w: 4.8, d: 1.0, y: 0.035, h: 0.07, tone: 1 });
  createPottedPlant(g, { x: -3.25, z: z - 0.6, y: 0.04, scale: 1.1, variant: 0, seed: 801 });
  createPottedPlant(g, { x: 3.25, z: z - 0.6, y: 0.04, scale: 1.1, variant: 2, seed: 802 });
  return g;
}

function createBoundaryWalls(parent) {
  const g = makeGroup('boundary-walls', parent);
  const H = 1.55;
  const build = (x1, z1, x2, z2) => {
    const alongX = Math.abs(x2 - x1) > Math.abs(z2 - z1);
    const len = Math.hypot(x2 - x1, z2 - z1);
    const cx = (x1 + x2) / 2;
    const cz = (z1 + z2) / 2;
    addBox(g, M.stoneDark, alongX ? len : 0.34, 0.38, alongX ? 0.34 : len, cx, 0.19, cz);
    addBox(g, M.plasterCool, alongX ? len : 0.26, H - 0.44, alongX ? 0.26 : len, cx, 0.38 + (H - 0.44) / 2, cz);
    addBox(g, M.fascia, alongX ? len + 0.04 : 0.34, 0.09, alongX ? 0.34 : len + 0.04, cx, H + 0.02, cz);
    const count = Math.floor(len / 3.1);
    for (let i = 1; i < count; i += 1) {
      const t = i / count;
      addBox(g, M.charredWood, 0.1, H + 0.04, 0.1, alongX ? x1 + (x2 - x1) * t : cx, (H + 0.04) / 2, alongX ? cz : z1 + (z2 - z1) * t, { cast: false });
    }
  };
  build(-17.2, -16.2, -17.2, 16.2);
  build(17.2, -16.2, 17.2, 16.2);
  build(-17.2, -16.2, 17.2, -16.2);
  build(-17.2, 16.2, -2.45, 16.2);
  build(2.45, 16.2, 17.2, 16.2);
  return g;
}

function createMoonGate(parent) {
  const g = makeGroup('moon-gate', parent);
  const cx = -12.5;
  const cz = 3.1;
  const len = 8.2;
  const H = 2.35;
  const r = 1.08;
  const shape = new THREE.Shape();
  shape.moveTo(-len / 2, 0);
  shape.lineTo(len / 2, 0);
  shape.lineTo(len / 2, H);
  shape.lineTo(-len / 2, H);
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 1.12, r, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.28, bevelEnabled: false, curveSegments: 36 });
  const wall = new THREE.Mesh(geo, M.plasterCool);
  wall.rotation.y = Math.PI / 2;
  wall.position.set(cx, 0, cz);
  wall.castShadow = true;
  wall.receiveShadow = true;
  g.add(wall);
  addBox(g, M.stoneDark, 0.42, 0.28, len + 0.2, cx, 0.14, cz);
  addBox(g, M.fascia, 0.44, 0.11, len + 0.26, cx, H + 0.02, cz);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.035, 0.055, 8, 48), M.stoneDark);
  ring.rotation.y = Math.PI / 2;
  ring.position.set(cx + 0.16, 1.12, cz);
  ring.castShadow = true;
  g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(r - 0.01, 0.018, 6, 48), M.brass);
  ring2.rotation.y = Math.PI / 2;
  ring2.position.set(cx + 0.17, 1.12, cz);
  g.add(ring2);
  createStoneLantern(g, { x: cx + 0.05, z: cz - 2.7, y: 0, scale: 0.75 });
  createBamboo(g, { x: cx - 1.4, z: cz + 2.8, count: 10, spread: 1.6, height: 4.6, seed: 812 });
  createShrub(g, { x: cx + 0.8, z: cz - 3.2, scale: 0.8, seed: 813 });
  createShrub(g, { x: cx + 0.6, z: cz + 3.5, scale: 0.7, seed: 814, flower: true });
  return g;
}

/* ── Tea pavilion ─────────────────────────────────────────── */

function createPavilion(parent) {
  const g = makeGroup('tea-pavilion', parent);
  const x = 11.1;
  const z = -10.1;
  addBox(g, M.stoneDark, 5.1, 0.26, 4.8, x, 0.13, z);
  addBox(g, M.deck, 4.9, 0.12, 4.6, x, 0.32, z);
  for (let i = 0; i < 12; i += 1) {
    addBox(g, M.deckSide, 0.018, 0.008, 4.5, x - 2.35 + i * 0.43, 0.385, z, { cast: false });
  }
  const py = 0.38;
  for (const [px, pz] of [[x - 2.08, z - 1.9], [x + 2.08, z - 1.9], [x - 2.08, z + 1.9], [x + 2.08, z + 1.9]]) {
    addBox(g, M.stoneDark, 0.34, 0.2, 0.34, px, py + 0.06, pz);
    addBox(g, M.charredWood, 0.16, 2.72, 0.16, px, py + 1.46, pz);
    addBox(g, M.brass, 0.2, 0.03, 0.2, px, py + 0.2, pz, { cast: false });
  }
  addBox(g, M.charredWood, 4.5, 0.16, 0.16, x, py + 2.85, z - 1.9);
  addBox(g, M.charredWood, 4.5, 0.16, 0.16, x, py + 2.85, z + 1.9);
  addBox(g, M.charredWood, 0.16, 0.16, 4.0, x - 2.08, py + 2.85, z);
  addBox(g, M.charredWood, 0.16, 0.16, 4.0, x + 2.08, py + 2.85, z);
  addBox(g, M.fascia, 5.35, 0.19, 4.95, x, py + 3.04, z);
  addBox(g, M.roofTop, 5.1, 0.08, 4.7, x, py + 3.17, z, { cast: false });
  for (let px = x - 2.5; px <= x + 2.5; px += 0.3) {
    addBox(g, M.woodSlat, 0.04, 0.06, 4.7, px, py + 2.96, z, { cast: false });
  }
  addBox(g, M.bronze, 5.45, 0.035, 0.05, x, py + 3.27, z + 2.45);
  // low back screen
  addBox(g, M.charredWood, 4.1, 1.1, 0.05, x, py + 0.72, z - 1.9);
  for (let i = 0; i < 12; i += 1) {
    addBox(g, M.woodSlat, 0.035, 1.02, 0.06, x - 1.95 + i * 0.36, py + 0.72, z - 1.85);
  }
  // interior tea table & seating
  addBox(g, M.walnut, 1.25, 0.08, 0.68, x, py + 0.28, z + 0.05);
  addBox(g, M.walnutDark, 0.9, 0.24, 0.42, x, py + 0.12, z + 0.05);
  addCyl(g, M.ceramicCeladon, 0.065, 0.08, 0.18, 12, x - 0.2, py + 0.41, z + 0.05, { cast: false });
  addCyl(g, M.ceramicWhite, 0.04, 0.05, 0.07, 12, x + 0.22, py + 0.355, z + 0.05, { cast: false });
  for (const [cx, cz] of [[x - 0.85, z + 0.8], [x + 0.85, z + 0.8], [x - 0.85, z - 0.7], [x + 0.85, z - 0.7]]) {
    addRounded(g, M.fabricInk, 0.55, 0.12, 0.48, 0.06, cx, py + 0.06, cz, {});
  }
  // hanging lantern
  addCyl(g, M.blackMetal, 0.006, 0.006, 0.75, 4, x, py + 2.6, z + 0.05);
  addCyl(g, M.lampPaper, 0.18, 0.22, 0.35, 16, x, py + 2.23, z + 0.05);
  glowSprite(g, x, py + 2.22, z + 0.05, 1.0);
  // small step up
  addBox(g, M.stoneLight, 2.2, 0.17, 0.6, x, 0.085, z + 2.68);
  addBox(g, M.stoneLight, 3.2, 0.07, 0.9, x, 0.035, z + 3.05, { cast: false });
  createBonsai(g, { x: x + 1.7, z: z - 1.45, y: py, scale: 0.8, variant: 0, seed: 831 });
  createPottedPlant(g, { x: x - 2.4, z: z + 2.1, y: 0.05, scale: 0.9, variant: 2, seed: 832 });
  return g;
}

/* ── Rock garden ──────────────────────────────────────────── */

function createRockGarden(parent) {
  const g = makeGroup('dry-garden', parent);
  const x = -11.2;
  const z = -10.0;
  addBox(g, M.gravel, 5.8, 0.06, 4.3, x, 0.03, z);
  for (let i = 0; i < 7; i += 1) {
    addBox(g, M.stoneDark, 5.5 - i * 0.4, 0.006, 0.035, x, 0.064, z - 1.8 + i * 0.55, { cast: false });
  }
  const rand = seededRandom(901);
  for (let i = 0; i < 8; i += 1) {
    const rx = x + (rand() - 0.5) * 4.6;
    const rz = z + (rand() - 0.5) * 3.2;
    const s = 0.18 + rand() * 0.45;
    addSphere(g, i % 3 ? M.stoneRock : M.stoneRockDark, s, rx, s * 0.55, rz, { scale: { x: 1.6, y: 0.7, z: 1.2 }, ry: rand() * TAU, cast: true });
    addSphere(g, M.moss, s * 0.8, rx + 0.15, 0.06, rz + 0.1, { scale: { x: 1.2, y: 0.16, z: 1.0 }, ry: rand() * TAU, cast: false });
  }
  createStoneLantern(g, { x: x + 2.0, z: z + 1.3, y: 0.05, scale: 0.7 });
  createPine(g, { x: x - 2.6, z: z - 1.2, y: 0.04, scale: 0.8, seed: 904 });
  createShrub(g, { x: x + 2.4, z: z - 1.5, y: 0.05, scale: 0.9, seed: 905, autumn: true });
  createOrnamentalGrass(g, { x: x - 1.9, z: z + 1.7, y: 0.05, scale: 1.1, seed: 906 });
  addBox(g, M.stoneDark, 5.9, 0.22, 0.18, x, 0.11, z - 2.2, { cast: true });
  addBox(g, M.stoneDark, 0.18, 0.22, 4.5, x - 2.95, 0.11, z, { cast: true });
  return g;
}

/* ── Garden benches & landscape objects ──────────────────── */

function createStoneBench(parent, { x, z, rotation = 0 }) {
  const g = makeGroup('stone-bench', parent);
  g.position.set(x, 0, z);
  g.rotation.y = rotation;
  addBox(g, M.walnut, 2.1, 0.09, 0.48, 0, 0.46, 0);
  for (const sx of [-1, 1]) {
    addBox(g, M.stoneDark, 0.24, 0.42, 0.4, sx * 0.72, 0.21, 0);
    addBox(g, M.brass, 0.27, 0.02, 0.42, sx * 0.72, 0.43, 0, { cast: false });
  }
  addRounded(g, M.fabricSand, 1.9, 0.05, 0.4, 0.02, 0, 0.53, 0, { cast: false });
  return g;
}

function createBronzeRing(parent, { x, z, scale = 1 }) {
  const g = makeGroup('bronze-ring', parent);
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);
  addBox(g, M.stoneDark, 0.75, 0.16, 0.55, 0, 0.08, 0);
  addBox(g, M.stoneLight, 0.62, 0.44, 0.44, 0, 0.28, 0);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.045, 8, 48), M.bronze);
  ring.rotation.y = -0.4;
  ring.position.y = 1.15;
  ring.rotation.z = 0.1;
  ring.castShadow = true;
  g.add(ring);
  addCyl(g, M.bronze, 0.02, 0.02, 0.5, 6, 0, 0.7, 0, { cast: false });
  return g;
}

function createBollard(parent, { x, z, y = 0.04, rotation = 0 }) {
  const g = makeGroup('garden-bollard', parent);
  g.position.set(x, y, z);
  g.rotation.y = rotation;
  addCyl(g, M.blackMetal, 0.07, 0.09, 0.12, 8, 0, 0.06, 0);
  addBox(g, M.charredWood, 0.09, 0.48, 0.09, 0, 0.32, 0);
  addBox(g, M.windowWarm, 0.1, 0.1, 0.1, 0, 0.58, 0, { cast: false });
  addBox(g, M.blackMetal, 0.14, 0.035, 0.14, 0, 0.65, 0, { cast: false });
  glowSprite(g, 0, 0.58, 0, 0.52);
  return g;
}

function createWoodDeck(parent, { x, z, w, d, y = 0.07 }) {
  const g = makeGroup('timber-deck', parent);
  addBox(g, M.charredWood, w, 0.18, d, x, y - 0.09, z);
  addBox(g, M.deck, w - 0.1, 0.06, d - 0.1, x, y, z, { cast: false });
  for (let i = 0; i < Math.floor(w / 0.35); i += 1) {
    addBox(g, M.deckSide, 0.015, 0.008, d - 0.1, x - w / 2 + 0.2 + i * 0.35, y + 0.035, z, { cast: false });
  }
  return g;
}

/* ── Fireflies ────────────────────────────────────────────── */

function createFireflies(parent) {
  const rand = seededRandom(1201);
  const count = 110;
  const positions = new Float32Array(count * 3);
  const base = [];
  for (let i = 0; i < count; i += 1) {
    const region = rand();
    let x;
    let z;
    if (region < 0.5) {
      x = 7 + rand() * 9;
      z = 6 + rand() * 9;
    } else if (region < 0.8) {
      x = -15 + rand() * 6;
      z = -4 + rand() * 12;
    } else {
      x = -5 + rand() * 10;
      z = -13 + rand() * 5;
    }
    const y = 0.5 + rand() * 2.4;
    base.push({ x, y, z, phase: rand() * TAU, amp: 0.15 + rand() * 0.3, speed: 0.4 + rand() * 0.8 });
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    map: M.glowTexture,
    color: 0xffd79b,
    size: 0.22,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  parent.add(points);
  return { points, base, material: mat, geometry: geo };
}

/* ── Distant hills ────────────────────────────────────────── */

function createDistantHills(parent) {
  const nearMat = new THREE.MeshStandardMaterial({ color: 0x5c695c, roughness: 1 });
  const farMat = new THREE.MeshStandardMaterial({ color: 0x6d786d, roughness: 1 });
  const rand = seededRandom(1301);
  const g = makeGroup('distant-hills', parent);
  const dome = new THREE.SphereGeometry(1, 24, 10, 0, TAU, 0, Math.PI * 0.5);

  // Low, fog-softened ridges rather than literal peaks: they read as distant
  // hills without competing with the villa's silhouette.
  const ridges = [
    [-82, -112, 48, 8.6, 26],
    [-24, -122, 52, 10.0, 30],
    [36, -117, 52, 9.0, 28],
    [92, -92, 38, 7.2, 23],
    [108, -8, 34, 5.8, 22],
    [-105, 4, 36, 6.2, 24],
  ];
  ridges.forEach(([x, z, sx, sy, sz], i) => {
    const hill = new THREE.Mesh(dome, i % 2 ? farMat : nearMat);
    hill.position.set(x, -1.5 + rand() * 1.2, z);
    hill.scale.set(sx, sy, sz);
    hill.rotation.y = rand() * Math.PI;
    hill.castShadow = false;
    hill.receiveShadow = false;
    g.add(hill);
  });
  return g;
}

/* ── Put the landscape together ───────────────────────────── */

export function buildGarden(scene) {
  const root = makeGroup('landscape', scene);
  const rand = seededRandom(1401);

  // far terrain
  const farGround = new THREE.Mesh(
    new THREE.CircleGeometry(180, 64),
    new THREE.MeshStandardMaterial({ color: 0x536047, roughness: 1 }),
  );
  farGround.rotation.x = -Math.PI / 2;
  farGround.position.y = -0.16;
  farGround.receiveShadow = true;
  root.add(farGround);
  createDistantHills(root);

  // site lawn
  addBox(root, M.lawn, 35.4, 0.16, 33.2, 0, -0.06, 0, { cast: false });
  addBox(root, M.mulch, 36.2, 0.06, 0.4, 0, -0.1, -16.1, { cast: false });
  // soft mowing bands
  for (let i = -2; i <= 2; i += 1) {
    addBox(root, M.lawnLight, 35.0, 0.008, 2.0, 0, 0.018, i * 2.8 - 5, { cast: false });
  }

  // gravel apron around the house
  addBox(root, M.gravel, 19.2, 0.025, 1.1, 0, 0.015, -6.0, { cast: false });
  addBox(root, M.gravel, 1.2, 0.025, 12.0, -8.7, 0.015, 0, { cast: false });
  addBox(root, M.gravel, 1.2, 0.025, 12.0, 8.7, 0.015, 0, { cast: false });

  // approach path
  addBox(root, M.gravel, 3.15, 0.035, 8.2, 0, 0.025, 12.1, { cast: false });
  for (let i = 0; i < 10; i += 1) {
    const z = 15.6 - i * 0.76;
    const w = i % 3 === 0 ? 1.7 : 1.52;
    addStoneSlab(root, { x: (rand() - 0.5) * 0.22, z, w, d: 0.58, y: 0.055, rotation: (rand() - 0.5) * 0.06, tone: i % 4, h: 0.06 });
  }
  // stepping branches
  for (let i = 0; i < 9; i += 1) {
    const t = i / 8;
    addStoneSlab(root, { x: 2.0 + t * 4.3, z: 11.5 - t * 1.2, w: 0.72, d: 0.55, y: 0.05, rotation: t * 0.4, tone: (i + 1) % 4, h: 0.05 });
  }
  for (let i = 0; i < 7; i += 1) {
    addStoneSlab(root, { x: 9.0 + (i % 2) * 0.38, z: 6.0 - i * 1.6, w: 0.9, d: 0.56, y: 0.05, rotation: i * 0.22, tone: i % 4, h: 0.05 });
  }
  for (let i = 0; i < 8; i += 1) {
    addStoneSlab(root, { x: -9.0 - (i % 2) * 0.35, z: 9.2 - i * 1.5, w: 0.82, d: 0.55, y: 0.05, rotation: -i * 0.18, tone: i % 4, h: 0.05 });
  }

  // garden walls, gate, moon gate
  createBoundaryWalls(root);
  createGate(root);
  createMoonGate(root);

  // timber overlook deck at the pond
  createWoodDeck(root, { x: 15.3, z: 10.8, w: 2.7, d: 4.2, y: 0.1 });
  createOutdoorDaybed(root, { x: 15.3, z: 11.6, rotation: -Math.PI / 2, width: 1.9, depth: 0.95, y: 0.13 });
  addCyl(root, M.ceramicSand, 0.18, 0.2, 0.35, 18, 15.4, 0.29, 9.9);
  createOrnamentalGrass(root, { x: 14.55, z: 9.25, y: 0.12, scale: 1.1, seed: 501 });
  addBox(root, M.walnutDark, 0.3, 0.28, 0.3, 16.3, 0.26, 12.6);
  createPottedPlant(root, { x: 16.3, z: 12.6, y: 0.42, scale: 0.65, variant: 1, seed: 502 });

  // pond
  const pond = createPond(root, root);

  // pavilion & dry garden
  createPavilion(root);
  createRockGarden(root);

  // planted margins around the lawn
  const boundaryBeds = [
    [-15.9, -2.0, 2.2, 7.0], [-15.9, 9.0, 2.0, 6.5], [15.9, 0.5, 2.0, 8.0],
    [-6.0, -14.2, 6.5, 2.3], [5.6, -14.2, 7.2, 2.3], [-7.2, 15.2, 5.3, 1.5],
  ];
  boundaryBeds.forEach(([x, z, w, d], i) => {
    addBox(root, M.mulch, w, 0.07, d, x, 0.035, z, { cast: false });
    const n = Math.max(2, Math.floor(w * d * 0.36));
    for (let j = 0; j < n; j += 1) {
      createShrub(root, {
        x: x + (rand() - 0.5) * (w - 0.7),
        z: z + (rand() - 0.5) * (d - 0.7),
        y: 0.05,
        scale: 0.42 + rand() * 0.4,
        seed: 1500 + i * 13 + j,
        flower: (i + j) % 7 === 0,
        autumn: (i + j) % 13 === 0,
      });
    }
  });
  // low planting around the gate, deliberately below eye level so the entry
  // remains legible from the approach
  addBox(root, M.moss, 5.6, 0.04, 1.5, 7.2, 0.04, 15.1, { cast: false });
  for (let i = 0; i < 7; i += 1) {
    createOrnamentalGrass(root, { x: 4.7 + i * 0.8, z: 15.0 + (i % 2) * 0.25, y: 0.06, scale: 0.65, seed: 1511 + i });
  }
  for (let i = 0; i < 5; i += 1) {
    createShrub(root, { x: 4.9 + i * 0.95, z: 15.25, y: 0.05, scale: 0.35, seed: 1520 + i, flower: i % 2 === 0 });
  }

  // foundation planting
  addBox(root, M.mulch, 5.0, 0.09, 1.0, -11.2, 0.045, 6.2, { cast: false });
  addBox(root, M.mulch, 3.4, 0.09, 1.0, 10.6, 0.045, 6.6, { cast: false });
  createShrub(root, { x: -12.4, z: 6.2, y: 0.07, scale: 0.9, seed: 601, flower: true });
  createShrub(root, { x: -10.6, z: 6.3, y: 0.07, scale: 0.75, seed: 602 });
  createShrub(root, { x: -9.4, z: 6.4, y: 0.07, scale: 0.65, seed: 603, autumn: true });
  createOrnamentalGrass(root, { x: 9.8, z: 7.0, y: 0.08, scale: 1.3, seed: 604 });
  createShrub(root, { x: 11.1, z: 6.8, y: 0.07, scale: 0.8, seed: 605, flower: true });

  // key trees
  const signaturePine = createPine(root, { x: -10.9, z: 7.3, y: 0.03, scale: 1.18, rotation: 0.35, seed: 611 });
  createPine(root, { x: -13.5, z: -7.4, y: 0.03, scale: 0.9, rotation: -0.8, seed: 612 });
  createPine(root, { x: 15.2, z: -14.1, y: 0.03, scale: 0.78, rotation: 0.2, seed: 613 });
  createMaple(root, { x: 15.4, z: -3.6, y: 0.03, scale: 0.82, seed: 614, rotation: 0.4 });
  createMaple(root, { x: -14.7, z: 13.6, y: 0.03, scale: 0.72, seed: 615, rotation: -1.1 });
  createBamboo(root, { x: -15.2, z: 9.4, y: 0.03, count: 15, spread: 2.2, height: 5.2, seed: 616 });
  createBamboo(root, { x: -10.0, z: -13.9, y: 0.03, count: 12, spread: 1.8, height: 4.5, seed: 617 });
  createBamboo(root, { x: 13.9, z: 2.5, y: 0.03, count: 8, spread: 1.4, height: 3.8, seed: 618 });

  // seasonal ground cover and rocks
  for (let i = 0; i < 18; i += 1) {
    const side = i % 2 === 0;
    createShrub(root, {
      x: side ? -9.2 - rand() * 2 : 9.4 + rand() * 2,
      z: -3 + rand() * 8,
      y: 0.04,
      scale: 0.45 + rand() * 0.35,
      seed: 1700 + i,
      flower: i % 6 === 0,
      autumn: i % 8 === 0,
    });
  }
  for (let i = 0; i < 6; i += 1) {
    const x = -12 + rand() * 20;
    const z = 6 + rand() * 7;
    if (x > 7.5 && z > 8.5 && z < 14) continue;
    addSphere(root, i % 2 ? M.stoneRock : M.stoneRockDark, 0.22 + rand() * 0.34, x, 0.16, z, { scale: { x: 1.5, y: 0.6, z: 1.1 }, ry: rand() * TAU, cast: true });
    addSphere(root, M.moss, 0.3, x + 0.2, 0.03, z, { scale: { x: 1.2, y: 0.1, z: 1 }, cast: false });
  }

  // garden furniture & art
  createStoneBench(root, { x: -12.4, z: 10.9, rotation: 0.35 });
  createBronzeRing(root, { x: 5.4, z: 13.8, scale: 1.0 });
  createBollard(root, { x: 1.7, z: 14.9 });
  createBollard(root, { x: -1.7, z: 14.9 });
  createBollard(root, { x: 1.7, z: 11.4 });
  createBollard(root, { x: -1.7, z: 11.4 });
  createBollard(root, { x: 1.9, z: 8.7 });
  createBollard(root, { x: -1.9, z: 8.7 });
  createBollard(root, { x: 7.5, z: 14.5 });
  createBollard(root, { x: 14.7, z: 13.8 });
  createBollard(root, { x: -9.8, z: -4.9 });
  createStoneLantern(root, { x: 7.4, z: 14.4, y: 0.02, scale: 0.85 });
  createStoneLantern(root, { x: -7.9, z: -7.2, y: 0.02, scale: 0.9 });
  createStoneBench(root, { x: 7.2, z: 15.0, rotation: Math.PI - 0.35 });
  createPottedPlant(root, { x: 6.6, z: 13.9, y: 0.04, scale: 1.0, variant: 2, seed: 620 });

  // small flowering drift near the entry
  for (let i = 0; i < 9; i += 1) {
    createShrub(root, {
      x: -4.6 - i * 0.62,
      z: 14.7 - (i % 3) * 0.25,
      y: 0.04,
      scale: 0.28 + (i % 4) * 0.08,
      seed: 1800 + i,
      flower: true,
    });
  }
  for (let i = 0; i < 6; i += 1) {
    createOrnamentalGrass(root, { x: -3.6 + i * 0.7, z: 9.0, y: 0.05, scale: 0.7 + (i % 3) * 0.15, seed: 1850 + i });
  }

  // lantern by the covered veranda
  addCyl(root, M.stoneDark, 0.2, 0.24, 0.12, 10, -7.8, 0.06, 7.9);
  addCyl(root, M.blackMetal, 0.018, 0.018, 1.8, 6, -7.8, 0.95, 7.9);
  addCyl(root, M.lampPaper, 0.17, 0.22, 0.36, 14, -7.8, 1.72, 7.9);
  addCone(root, M.fascia, 0.3, 0.14, 6, -7.8, 1.98, 7.9);
  glowSprite(root, -7.8, 1.7, 7.9, 0.9);
  createPottedPlant(root, { x: 7.75, z: 8.6, y: 0.04, scale: 1.2, variant: 0, seed: 621 });

  // gravel and stepping stones at the north side
  addBox(root, M.gravel, 9.0, 0.025, 2.0, 0, 0.018, -14.8, { cast: false });

  // flying lights
  const fireflies = createFireflies(root);

  // water and wind animation data
  const animated = {
    waterUniforms: pond.uniforms,
    koi: pond.koi,
    fireflies,
    pine: signaturePine,
  };

  return {
    root,
    pondGroup: pond.group,
    water: pond,
    koi: pond.koi,
    fireflies,
    animated,
    labels: {
      pond: { x: pond.cx, y: 0.45, z: pond.cz },
      pavilion: { x: 11.1, y: 3.6, z: -10.1 },
      gate: { x: 0, y: 3.7, z: 16.1 },
    },
  };
}
