import {
  THREE,
  addBox,
  addRounded,
  addCyl,
  addSphere,
  addCone,
  addLathe,
  addPlane,
  makeGroup,
  TAU,
} from './utils.js';
import { M } from './materials.js';
import {
  createPottedPlant,
  createBonsai,
  createVaseBranch,
  createFlowerBouquet,
  cylinderBetween,
} from './plants.js';

/* ───────────────────────────────────────────────────────────
   Furniture & styling library
   Each function builds a small, reusable vignette.
   ─────────────────────────────────────────────────────────── */

const G = (name, parent, x = 0, z = 0, rotation = 0, y = 0) => {
  const g = makeGroup(name, parent);
  g.position.set(x, y, z);
  g.rotation.y = rotation;
  return g;
};

/**
 * A slim structural ceiling rod gives hanging pendants a visible support in
 * the open-roof cutaway. It spans between real walls, so nothing hangs from air.
 */
function addCeilingRod(parent, x1, x2, z, y, radius = 0.02) {
  addCyl(parent, M.blackMetal, radius, radius, Math.abs(x2 - x1), 6, (x1 + x2) / 2, y, z, {
    rz: Math.PI / 2,
    cast: false,
  });
  addCyl(parent, M.brass, 0.045, 0.045, 0.02, 8, x1, y, z, { rz: Math.PI / 2, cast: false });
  addCyl(parent, M.brass, 0.045, 0.045, 0.02, 8, x2, y, z, { rz: Math.PI / 2, cast: false });
}

function glowSprite(parent, x, y, z, scale = 0.9) {
  const sprite = new THREE.Sprite(M.glowSprite);
  sprite.position.set(x, y, z);
  sprite.scale.set(scale, scale, 1);
  sprite.castShadow = false;
  parent.add(sprite);
  return sprite;
}

export function createRug(parent, { x = 0, z = 0, w = 3, d = 2.2, y = 0.062, mat = M.rugA, rotation = 0, fringe = true }) {
  const g = G('rug', parent, x, z, rotation, y);
  addBox(g, mat, w, 0.018, d, 0, 0.009, 0, { cast: false, receive: true });
  // a fine dark selvedge keeps the rug legible under strong daylight
  for (const side of [-1, 1]) {
    addBox(g, M.walnutDark, w - 0.015, 0.006, 0.026, 0, 0.021, side * (d / 2 - 0.018), { cast: false });
    addBox(g, M.walnutDark, 0.026, 0.006, d - 0.015, side * (w / 2 - 0.018), 0.021, 0, { cast: false });
  }
  if (fringe) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < Math.floor(w / 0.17); i += 1) {
        addCyl(g, M.paper, 0.007, 0.007, 0.11, 4, -w / 2 + 0.1 + i * 0.17, 0.012, side * (d / 2 + 0.05), { rx: Math.PI / 2, cast: false });
      }
    }
  }
  return g;
}

export function createSofa(parent, {
  x = 0, z = 0, rotation = 0, width = 2.8, depth = 0.95,
  mat = M.fabricCream, accent = M.fabricRust, seats = 3, y = 0,
}) {
  const g = G('sofa', parent, x, z, rotation, y);
  // plinth and legs
  addBox(g, M.walnutDark, width * 0.86, 0.2, depth * 0.74, 0, 0.24, 0.02);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addCyl(g, M.brass, 0.025, 0.032, 0.16, 6, sx * (width / 2 - 0.2), 0.08, sz * (depth / 2 - 0.18), { cast: false });
    }
  }
  addBox(g, mat, width, 0.22, depth * 0.8, 0, 0.42, 0.06);
  const seatW = (width - 0.34) / seats;
  for (let i = 0; i < seats; i += 1) {
    addRounded(g, mat, seatW - 0.04, 0.17, depth * 0.67, 0.055, -width / 2 + 0.17 + seatW * (i + 0.5), 0.55, 0.08);
  }
  addRounded(g, mat, width - 0.08, 0.66, 0.16, 0.06, 0, 0.72, -depth / 2 + 0.16, { rx: -0.08 });
  for (let i = 0; i < seats; i += 1) {
    addRounded(g, mat, seatW * 0.82, 0.35, 0.13, 0.06, -width / 2 + 0.17 + seatW * (i + 0.5), 0.76, -depth / 2 + 0.28, { rx: -0.13 });
  }
  for (const side of [-1, 1]) {
    addRounded(g, mat, 0.22, 0.5, depth * 0.78, 0.08, side * (width / 2 - 0.08), 0.6, 0.02);
  }
  addRounded(g, accent, 0.42, 0.42, 0.14, 0.06, -width * 0.25, 0.7, -depth / 2 + 0.39, { rz: 0.22, rx: -0.06 });
  addRounded(g, M.fabricSand, 0.36, 0.36, 0.13, 0.06, width * 0.26, 0.69, -depth / 2 + 0.39, { rz: -0.18, rx: -0.06 });
  addRounded(g, M.linenWhite, 0.28, 0.26, 0.12, 0.06, width * 0.04, 0.68, -depth / 2 + 0.42, { rz: 0.08 });
  // folded throw
  addRounded(g, accent, 0.45, 0.08, 0.6, 0.03, width / 2 - 0.5, 0.67, 0.12, { rz: 0.05 });
  addBox(g, accent, 0.014, 0.36, 0.6, width / 2 - 0.74, 0.55, 0.12, { cast: false });
  return g;
}

export function createArmchair(parent, { x = 0, z = 0, rotation = 0, mat = M.fabricSage, accent = M.fabricCream, y = 0 }) {
  const g = G('armchair', parent, x, z, rotation, y);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addCyl(g, M.walnutDark, 0.022, 0.028, 0.2, 6, sx * 0.32, 0.1, sz * 0.27, { cast: false });
    }
  }
  addRounded(g, mat, 0.84, 0.2, 0.76, 0.1, 0, 0.35, 0);
  addRounded(g, mat, 0.72, 0.16, 0.62, 0.08, 0, 0.48, 0.03);
  addRounded(g, mat, 0.84, 0.74, 0.15, 0.09, 0, 0.67, -0.31, { rx: -0.12 });
  addRounded(g, mat, 0.16, 0.46, 0.7, 0.06, -0.43, 0.51, 0.01);
  addRounded(g, mat, 0.16, 0.46, 0.7, 0.06, 0.43, 0.51, 0.01);
  addRounded(g, accent, 0.32, 0.3, 0.1, 0.05, -0.08, 0.63, -0.18, { rz: 0.2 });
  return g;
}

export function createLoungeChair(parent, { x = 0, z = 0, rotation = 0, mat = M.leather, frame = M.walnutDark, y = 0 }) {
  const g = G('lounge-chair', parent, x, z, rotation, y);
  addBox(g, frame, 0.78, 0.09, 0.72, 0, 0.32, 0);
  for (const sx of [-1, 1]) {
    addBox(g, frame, 0.06, 0.72, 0.76, sx * 0.39, 0.37, 0);
    addBox(g, frame, 0.84, 0.055, 0.06, 0, 0.7, -0.36);
  }
  addBox(g, mat, 0.66, 0.15, 0.58, 0, 0.43, 0.03);
  addBox(g, mat, 0.66, 0.6, 0.13, 0, 0.58, -0.29, { rx: -0.25 });
  addCyl(g, frame, 0.015, 0.015, 0.76, 6, 0, 0.74, -0.42, { rz: Math.PI / 2, cast: false });
  return g;
}

export function createOttoman(parent, { x = 0, z = 0, w = 0.7, d = 0.55, mat = M.fabricRust, y = 0 }) {
  const g = G('ottoman', parent, x, z, 0, y);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addCyl(g, M.walnutDark, 0.018, 0.022, 0.18, 5, sx * (w / 2 - 0.09), 0.09, sz * (d / 2 - 0.08), { cast: false });
  addRounded(g, mat, w, 0.22, d, 0.08, 0, 0.29, 0);
  return g;
}

export function createCoffeeTable(parent, { x = 0, z = 0, w = 1.5, d = 0.8, rotation = 0, mat = M.travertine, y = 0, decor = true }) {
  const g = G('coffee-table', parent, x, z, rotation, y);
  addBox(g, mat, w, 0.065, d, 0, 0.39, 0);
  addBox(g, M.walnutDark, w - 0.14, 0.2, d - 0.14, 0, 0.28, 0);
  addBox(g, M.walnutDark, w - 0.24, 0.025, d - 0.24, 0, 0.16, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, M.blackMetal, 0.035, 0.15, 0.035, sx * (w / 2 - 0.09), 0.075, sz * (d / 2 - 0.08), { cast: false });
  if (decor) {
    addBox(g, M.ceramicBlack, 0.34, 0.035, 0.25, -w * 0.19, 0.442, -d * 0.08);
    addBox(g, M.charredWood, 0.28, 0.012, 0.2, -w * 0.175, 0.46, -d * 0.08, { cast: false });
    addVase(parent, { x, z, y: 0.423, rotation, variant: 1 });
    addBookStack(g, -w * 0.28, 0.43, d * 0.2, 4);
    addCyl(g, M.brass, 0.12, 0.14, 0.018, 20, w * 0.1, 0.43, d * 0.12, { cast: false });
    addCyl(g, M.ceramicCeladon, 0.045, 0.06, 0.08, 12, w * 0.1, 0.47, d * 0.12, { cast: false });
    addCyl(g, M.ceramicCeladon, 0.028, 0.038, 0.05, 12, w * 0.2, 0.45, d * 0.1, { cast: false });
    addSphere(g, M.flowerPink, 0.022, w * 0.1, 0.515, d * 0.12, { cast: false });
    addBox(g, M.bookBlue ?? M.fabricBlue, 0.32, 0.025, 0.23, w * 0.27, 0.44, -d * 0.16, { cast: false });
  }
  return g;
}

export function createSideTable(parent, { x = 0, z = 0, height = 0.52, radius = 0.28, y = 0, mat = M.walnutDark, lamp = false }) {
  const g = G('side-table', parent, x, z, 0, y);
  addCyl(g, mat, radius, radius, 0.045, 24, 0, height, 0);
  addCyl(g, M.brass, 0.022, 0.022, height, 8, 0, height / 2, 0);
  addCyl(g, mat, radius * 0.62, radius * 0.72, 0.03, 20, 0, 0.02, 0);
  if (lamp) createTableLamp(g, { x: 0, z: 0, y: height + 0.03, scale: 0.8 });
  else {
    addBookStack(g, -0.05, height + 0.02, 0.05, 2);
    addCyl(g, M.ceramicWhite, 0.045, 0.065, 0.14, 12, 0.11, height + 0.1, -0.04, { cast: false });
  }
  return g;
}

export function createConsole(parent, { x = 0, z = 0, rotation = 0, width = 1.7, depth = 0.38, mat = M.walnutDark, art = true }) {
  const g = G('console', parent, x, z, rotation);
  addBox(g, mat, width, 0.07, depth, 0, 0.82, 0);
  addBox(g, M.brass, width + 0.02, 0.012, depth + 0.02, 0, 0.86, 0, { cast: false });
  for (const sx of [-1, 1]) {
    addBox(g, mat, 0.07, 0.8, depth, sx * (width / 2 - 0.08), 0.42, 0);
    addBox(g, M.blackMetal, 0.035, 0.035, depth - 0.1, sx * (width / 2 - 0.08), 0.02, 0, { cast: false });
  }
  addBox(g, mat, width - 0.2, 0.28, depth * 0.82, 0, 0.68, 0);
  addBox(g, M.brass, 0.18, 0.012, 0.012, 0, 0.7, depth / 2 + 0.008, { cast: false });
  addBookStack(g, -width * 0.25, 0.87, 0, 3);
  createVaseBranch(g, { x: width * 0.21, z: 0.02, y: 0.865, scale: 1.1, variant: 1 });
  addSphere(g, M.brass, 0.06, width * 0.05, 0.95, 0.02, { scale: { x: 1.3, y: 0.45, z: 1 }, cast: false });
  if (art) {
    const offset = depth / 2 + 0.1;
    createArt(parent, {
      x: x - Math.sin(rotation) * offset,
      y: 2.05,
      z: z - Math.cos(rotation) * offset,
      rotation,
      w: 1.24,
      h: 1.05,
      variant: 2,
    });
  }
  return g;
}

export function createShoeBench(parent, { x = 0, z = 0, rotation = 0, width = 1.45, mat = M.walnutDark }) {
  const g = G('shoe-bench', parent, x, z, rotation);
  addRounded(g, M.leather, width, 0.12, 0.46, 0.05, 0, 0.49, 0);
  addBox(g, mat, width - 0.04, 0.36, 0.38, 0, 0.26, 0);
  addBox(g, M.brass, width - 0.2, 0.012, 0.02, 0, 0.27, 0.2, { cast: false });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, M.blackMetal, 0.035, 0.2, 0.035, sx * (width / 2 - 0.06), 0.1, sz * 0.15, { cast: false });
  addBox(g, M.soil, width - 0.12, 0.02, 0.3, 0, 0.08, 0, { cast: false });
  return g;
}

export function createDiningChair(parent, { x = 0, z = 0, rotation = 0, mat = M.walnutDark, upholstery = M.fabricSand }) {
  const g = G('dining-chair', parent, x, z, rotation);
  addRounded(g, upholstery, 0.46, 0.08, 0.44, 0.04, 0, 0.46, 0);
  addBox(g, mat, 0.44, 0.05, 0.42, 0, 0.41, 0);
  for (const sx of [-1, 1]) {
    addBox(g, mat, 0.035, 0.44, 0.035, sx * 0.19, 0.22, 0.18, { rx: 0.04 });
    addBox(g, mat, 0.032, 0.9, 0.035, sx * 0.19, 0.48, -0.18);
  }
  addBox(g, mat, 0.44, 0.06, 0.035, 0, 0.92, -0.18);
  addBox(g, mat, 0.44, 0.04, 0.03, 0, 0.62, -0.18);
  for (const sx of [-1, 1]) addBox(g, M.brass, 0.012, 0.72, 0.012, sx * 0.08, 0.62, -0.18, { cast: false });
  addBox(g, M.brass, 0.28, 0.008, 0.008, 0, 0.8, -0.18, { cast: false });
  return g;
}

export function createDiningTable(parent, { x = 0, z = 0, rotation = 0, width = 2.55, depth = 1.05, mat = M.walnut, y = 0 }) {
  const g = G('dining-table', parent, x, z, rotation, y);
  addBox(g, mat, width, 0.075, depth, 0, 0.745, 0);
  addBox(g, M.travertine, width - 0.12, 0.015, depth - 0.12, 0, 0.788, 0, { cast: false });
  addBox(g, M.walnutDark, width - 0.2, 0.17, depth - 0.2, 0, 0.64, 0);
  for (const sx of [-1, 1]) {
    addBox(g, M.walnutDark, 0.09, 0.7, depth - 0.2, sx * (width / 2 - 0.33), 0.35, 0);
    addBox(g, M.blackMetal, 0.11, 0.025, depth - 0.16, sx * (width / 2 - 0.33), 0.015, 0, { cast: false });
  }
  addBox(g, M.walnutDark, width - 0.9, 0.055, 0.16, 0, 0.28, 0);
  // table settings
  const places = [
    [-width * 0.28, -depth * 0.32], [width * 0.28, -depth * 0.32],
    [-width * 0.28, depth * 0.32], [width * 0.28, depth * 0.32],
    [-width * 0.44, 0], [width * 0.44, 0],
  ];
  places.forEach(([px, pz], i) => {
    addCyl(g, i % 2 ? M.ceramicWhite : M.ceramicCeladon, 0.13, 0.13, 0.014, 24, px, 0.81, pz, { cast: false });
    addCyl(g, M.brass, 0.034, 0.04, 0.036, 12, px + 0.13, 0.83, pz + 0.07, { cast: false });
    addCyl(g, M.paper, 0.004, 0.012, 0.15, 6, px + 0.13, 0.9, pz + 0.07, { cast: false });
  });
  addLathe(g, M.ceramicCeladon, [
    new THREE.Vector2(0.01, 0), new THREE.Vector2(0.12, 0), new THREE.Vector2(0.16, 0.08),
    new THREE.Vector2(0.1, 0.2), new THREE.Vector2(0.06, 0.25), new THREE.Vector2(0.01, 0.22),
  ], 16, 0, 0.8, 0);
  createFlowerBouquet(g, { x: 0, z: 0, y: 0.8, scale: 0.75, variant: 1 });
  addBox(g, M.charredWood, 0.45, 0.018, 0.18, width * 0.15, 0.805, -depth * 0.17, { cast: false });
  addCyl(g, M.brass, 0.075, 0.085, 0.18, 12, -width * 0.15, 0.89, -depth * 0.14, { cast: false });
  return g;
}

export function addDiningChairs(parent, { x = 0, z = 0, rotation = 0, width = 2.55, depth = 1.05 }) {
  const c = Math.cos(rotation);
  const s = Math.sin(rotation);
  const place = (lx, lz, rot) => {
    createDiningChair(parent, {
      x: x + lx * c + lz * s,
      z: z - lx * s + lz * c,
      rotation: rotation + rot,
    });
  };
  place(-width * 0.27, -depth / 2 - 0.18, 0);
  place(width * 0.27, -depth / 2 - 0.18, 0);
  place(-width * 0.27, depth / 2 + 0.18, Math.PI);
  place(width * 0.27, depth / 2 + 0.18, Math.PI);
  place(-width / 2 - 0.2, 0, Math.PI / 2);
  place(width / 2 + 0.2, 0, -Math.PI / 2);
}

export function createPendant(parent, {
  x = 0, z = 0, top = 3.2, drop = 0.72, scale = 1, style = 0, cordMat = M.blackMetal,
  sprite = true, y = 0,
}) {
  const g = G('pendant', parent, x, z, 0, y);
  const shadeY = top - drop;
  addCyl(g, cordMat, 0.006, 0.006, drop, 5, 0, top - drop / 2, 0, { cast: false });
  addCyl(g, M.brass, 0.06, 0.075, 0.025, 16, 0, top - 0.006, 0, { cast: false });
  if (style === 0) {
    addCyl(g, M.lampPaper, 0.19 * scale, 0.25 * scale, 0.34 * scale, 24, 0, shadeY, 0);
    addCyl(g, M.brass, 0.195 * scale, 0.195 * scale, 0.018, 24, 0, shadeY + 0.17 * scale, 0, { cast: false });
    addCyl(g, M.brass, 0.255 * scale, 0.255 * scale, 0.018, 24, 0, shadeY - 0.17 * scale, 0, { cast: false });
  } else if (style === 1) {
    addCone(g, M.lampPaper, 0.28 * scale, 0.3 * scale, 24, 0, shadeY, 0);
    addCyl(g, M.brass, 0.045, 0.045, 0.04, 12, 0, shadeY + 0.17 * scale, 0, { cast: false });
    addSphere(g, M.lampPaper, 0.05, 0, shadeY - 0.08 * scale, 0, { cast: false });
  } else {
    addBox(g, M.charredWood, 0.42 * scale, 0.16 * scale, 0.42 * scale, 0, shadeY, 0);
    addBox(g, M.lampPaper, 0.34 * scale, 0.13 * scale, 0.34 * scale, 0, shadeY - 0.01, 0, { cast: false });
  }
  if (sprite) glowSprite(g, 0, shadeY - 0.02, 0, 1.3 * scale);
  return g;
}

export function createLinearPendant(parent, { x = 0, z = 0, top = 3.2, length = 2.4, count = 3, y = 0 }) {
  const g = G('linear-pendant', parent, x, z, 0, y);
  addBox(g, M.brass, length, 0.035, 0.035, 0, top - 0.02, 0, { cast: false });
  for (let i = 0; i < count; i += 1) {
    const px = -length / 2 + 0.2 + (i / Math.max(1, count - 1)) * (length - 0.4);
    addCyl(g, M.blackMetal, 0.005, 0.005, 0.55, 5, px, top - 0.3, 0, { cast: false });
    addCyl(g, M.lampPaper, 0.16, 0.2, 0.25, 20, px, top - 0.7, 0);
    glowSprite(g, px, top - 0.69, 0, 0.9);
  }
  return g;
}

export function createTableLamp(parent, { x = 0, z = 0, y = 0, scale = 1 }) {
  const g = G('table-lamp', parent, x, z, 0, y);
  addCyl(g, M.ceramicBlack, 0.1 * scale, 0.14 * scale, 0.055 * scale, 20, 0, 0.025 * scale, 0);
  addCyl(g, M.ceramicBlack, 0.038 * scale, 0.065 * scale, 0.3 * scale, 16, 0, 0.2 * scale, 0);
  addCyl(g, M.brass, 0.012, 0.012, 0.22 * scale, 8, 0, 0.44 * scale, 0, { cast: false });
  addCyl(g, M.lampPaper, 0.16 * scale, 0.22 * scale, 0.22 * scale, 20, 0, 0.58 * scale, 0);
  addCyl(g, M.brass, 0.215 * scale, 0.215 * scale, 0.01, 20, 0, 0.69 * scale, 0, { cast: false });
  glowSprite(g, 0, 0.57 * scale, 0, 1.0 * scale);
  return g;
}

export function createFloorLamp(parent, { x = 0, z = 0, y = 0 }) {
  const g = G('floor-lamp', parent, x, z, 0, y);
  addCyl(g, M.brass, 0.18, 0.22, 0.025, 24, 0, 0.015, 0);
  addCyl(g, M.blackMetal, 0.012, 0.012, 1.5, 8, 0, 0.77, 0);
  addBox(g, M.blackMetal, 0.42, 0.02, 0.04, 0, 1.45, 0);
  addCyl(g, M.lampPaper, 0.22, 0.16, 0.34, 20, 0, 1.34, 0);
  glowSprite(g, 0, 1.33, 0, 1.7);
  return g;
}

export function createArt(parent, {
  x = 0, y = 1.8, z = 0, w = 1.2, h = 1.3, rotation = 0, variant = 0,
  frame = M.walnutDark, kind = 'frame', matte = true,
}) {
  // Group constructor signature: (name, parent, x, z, rotation, y).
  // The previous call shifted z into the rotation slot, which made every
  // artwork hover around z = 0 at random angles.
  const g = G('art', parent, x, z, rotation, y);
  const artMat = [M.artA, M.artB, M.artC, M.artD][variant % 4];
  if (kind === 'scroll') {
    addCyl(g, M.walnutDark, 0.026, 0.026, w + 0.22, 10, 0, h / 2 + 0.06, 0, { rz: Math.PI / 2 });
    addCyl(g, M.walnutDark, 0.026, 0.026, w + 0.22, 10, 0, -h / 2 - 0.06, 0, { rz: Math.PI / 2 });
    addCyl(g, M.brass, 0.012, 0.012, 0.26, 7, -w / 2 - 0.1, h / 2 + 0.19, 0, { cast: false });
    addBox(g, M.paper, w + 0.06, h + 0.06, 0.006, 0, 0, 0.01, { cast: false });
    addPlane(g, artMat, w, h, 0, 0, 0.018);
    addBox(g, M.paper, w + 0.03, h + 0.03, 0.005, 0, 0, -0.012, { cast: false });
    addPlane(g, artMat, w, h, 0, 0, -0.018, { ry: Math.PI });
  } else {
    addBox(g, frame, w + 0.1, h + 0.1, 0.055, 0, 0, 0);
    const innerW = w - (matte ? 0.26 : 0.06);
    const innerH = h - (matte ? 0.26 : 0.06);
    if (matte) addBox(g, M.paper, w - 0.09, h - 0.09, 0.012, 0, 0, 0.04, { cast: false });
    addPlane(g, artMat, innerW, innerH, 0, 0, 0.05);
    // A finished reverse side prevents a dark "floating panel" when a
    // freestanding or room-dividing artwork is seen from behind.
    addBox(g, M.paper, w - 0.07, h - 0.07, 0.008, 0, 0, -0.035, { cast: false });
    addPlane(g, artMat, innerW, innerH, 0, 0, -0.043, { ry: Math.PI });
    addBox(g, M.brass, w + 0.1, 0.012, 0.06, 0, -h / 2 - 0.02, 0.03, { cast: false });
  }
  return g;
}

export function createCurtain(parent, {
  x = 0, z = 0, width = 1.0, height = 2.85, y = 0, rotation = 0,
  mat = M.curtain, segments = 22,
}) {
  const g = G('curtain', parent, x, z, rotation, y);
  const geo = new THREE.PlaneGeometry(width, height, segments, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const px = pos.getX(i);
    pos.setZ(i, Math.sin((px / width) * Math.PI * 6) * 0.055);
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = height / 2;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  g.add(mesh);
  addCyl(g, M.blackMetal, 0.012, 0.012, width + 0.12, 6, 0, height + 0.03, 0, { rz: Math.PI / 2, cast: false });
  return g;
}

export function createBed(parent, {
  x = 0, z = 0, rotation = 0, width = 1.8, length = 2.1,
  headboard = M.fabricSand, duvet = M.linenWhite, throwMat = M.fabricRust, y = 0,
}) {
  const g = G('bed', parent, x, z, rotation, y);
  addBox(g, M.walnutDark, width + 0.12, 0.16, length + 0.1, 0, 0.22, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addCyl(g, M.blackMetal, 0.026, 0.03, 0.22, 5, sx * (width / 2 - 0.1), 0.11, sz * (length / 2 - 0.12), { cast: false });
  addRounded(g, duvet, width, 0.22, length, 0.07, 0, 0.39, 0.03);
  addRounded(g, duvet, width - 0.04, 0.12, length - 0.38, 0.06, 0, 0.52, 0.15);
  // upholstered headboard
  addBox(g, M.walnutDark, width + 0.24, 1.16, 0.1, 0, 0.66, -length / 2 - 0.04);
  for (let i = 0; i < 3; i += 1) {
    addRounded(g, headboard, (width + 0.1) / 3 - 0.04, 0.92, 0.07, 0.035, -width / 2 + (i + 0.5) * ((width + 0.1) / 3), 0.7, -length / 2 + 0.018);
  }
  addBox(g, M.brass, width + 0.16, 0.016, 0.018, 0, 1.225, -length / 2 + 0.03, { cast: false });
  // pillows
  for (let i = 0; i < 2; i += 1) {
    addRounded(g, M.linenWhite, width * 0.4, 0.16, 0.55, 0.08, -width * 0.22 + i * width * 0.44, 0.62, -length / 2 + 0.34, { rx: 0.1, rz: i ? -0.05 : 0.05 });
  }
  addRounded(g, M.fabricSand, width * 0.28, 0.13, 0.4, 0.06, 0, 0.66, -length / 2 + 0.56, { rx: 0.15 });
  addRounded(g, throwMat, width - 0.12, 0.06, 0.65, 0.03, 0, 0.61, length * 0.24, { rx: 0.02 });
  addBox(g, throwMat, width - 0.12, 0.01, 0.05, 0, 0.645, length * 0.24 - 0.3, { cast: false });
  return g;
}

export function createNightstand(parent, { x = 0, z = 0, rotation = 0, width = 0.48, lamp = true, vase = false }) {
  const g = G('nightstand', parent, x, z, rotation);
  addBox(g, M.walnutDark, width, 0.44, 0.38, 0, 0.24, 0);
  addBox(g, M.brass, width - 0.06, 0.008, 0.01, 0, 0.29, 0.191, { cast: false });
  addCyl(g, M.brass, 0.012, 0.012, 0.1, 6, 0, 0.3, 0.2, { rz: Math.PI / 2, cast: false });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, M.blackMetal, 0.025, 0.14, 0.025, sx * (width / 2 - 0.06), 0.07, sz * 0.13, { cast: false });
  addBox(g, M.paper, width - 0.04, 0.02, 0.3, 0, 0.46, 0, { cast: false });
  if (lamp) createTableLamp(g, { x: 0, z: 0, y: 0.47, scale: 0.76 });
  if (vase) {
    addCyl(g, M.ceramicWhite, 0.05, 0.07, 0.14, 12, 0.12, 0.475, 0, { cast: false });
    addBox(g, M.paper, 0.2, 0.018, 0.001, 0, 0.46, 0.02);
  }
  return g;
}

export function createBench(parent, { x = 0, z = 0, rotation = 0, width = 1.35, mat = M.fabricInk }) {
  const g = G('bench', parent, x, z, rotation);
  addRounded(g, mat, width, 0.14, 0.42, 0.05, 0, 0.43, 0);
  addBox(g, M.walnutDark, width - 0.04, 0.33, 0.36, 0, 0.24, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addCyl(g, M.brass, 0.018, 0.02, 0.13, 5, sx * (width / 2 - 0.1), 0.07, sz * 0.12, { cast: false });
  return g;
}

export function createWardrobe(parent, {
  x = 0, z = 0, rotation = 0, width = 2.6, height = 2.35, depth = 0.6, open = false,
  mat = M.walnut,
}) {
  const g = G('wardrobe', parent, x, z, rotation);
  addBox(g, mat, width, height, depth, 0, height / 2, 0);
  addBox(g, M.charredWood, width + 0.06, 0.08, depth + 0.06, 0, height + 0.02, 0);
  const bays = 3;
  for (let i = 0; i < bays; i += 1) {
    const bw = width / bays;
    const cx = -width / 2 + bw * (i + 0.5);
    if (open && i === 1) {
      addBox(g, M.walnutDark, bw - 0.06, height - 0.28, 0.04, cx, (height - 0.28) / 2 + 0.1, depth / 2 - 0.09);
      addBox(g, M.walnutDark, bw - 0.1, 0.035, depth - 0.12, cx, 1.64, 0);
      addCyl(g, M.brass, 0.014, 0.014, bw - 0.2, 6, cx, 1.55, 0, { rz: Math.PI / 2, cast: false });
      for (let c = 0; c < 3; c += 1) {
        addBox(g, [M.fabricSand, M.fabricInk, M.fabricRust][c], bw - 0.26, 0.65, 0.12, cx, 1.22, 0.02, { rz: c === 1 ? 0.03 : -0.02 });
      }
    } else {
      addBox(g, M.walnutDark, bw - 0.035, height - 0.14, 0.045, cx, height / 2 + 0.04, depth / 2 + 0.008);
      addBox(g, M.brass, 0.01, 0.28, 0.02, cx + bw / 2 - 0.1, 1.12, depth / 2 + 0.04, { cast: false });
      addBox(g, M.charredWood, bw - 0.04, 0.03, 0.02, cx, 0.16, depth / 2 + 0.045, { cast: false });
    }
  }
  return g;
}

export function createBookshelf(parent, { x = 0, z = 0, rotation = 0, width = 1.7, height = 2.2, depth = 0.34 }) {
  const g = G('bookshelf', parent, x, z, rotation);
  addBox(g, M.walnutDark, width, 0.08, depth, 0, 0.04, 0);
  addBox(g, M.walnutDark, width, 0.08, depth, 0, height, 0);
  for (const sx of [-1, 1]) addBox(g, M.walnutDark, 0.07, height, depth, sx * (width / 2 - 0.035), height / 2, 0);
  addBox(g, M.walnutDark, width, height, 0.035, 0, height / 2, -depth / 2);
  const shelves = 5;
  for (let i = 1; i < shelves; i += 1) {
    const sy = (i / shelves) * height;
    addBox(g, M.walnut, width - 0.12, 0.035, depth - 0.04, 0, sy, 0);
    let cursor = -width / 2 + 0.13;
    let n = 0;
    while (cursor < width / 2 - 0.18 && n < 9) {
      const bw = 0.045 + ((i * 7 + n * 3) % 5) * 0.018;
      const bh = 0.24 + ((i * 3 + n * 5) % 6) * 0.032;
      const col = [M.paper, M.fabricInk, M.fabricRust, M.fabricBlue, M.ceramicSand][(i + n) % 5];
      addBox(g, col, bw, bh, 0.2, cursor, sy + bh / 2 + 0.02, 0.025, { cast: false });
      cursor += bw + 0.012;
      n += 1;
    }
    if (i % 2 === 0) {
      addCyl(g, M.ceramicCeladon, 0.05, 0.07, 0.17, 12, width * 0.32, sy + 0.1, 0.04, { cast: false });
    }
  }
  return g;
}

export function createDesk(parent, { x = 0, z = 0, rotation = 0, width = 1.55, depth = 0.68 }) {
  const g = G('desk', parent, x, z, rotation);
  addBox(g, M.walnut, width, 0.06, depth, 0, 0.74, 0);
  addBox(g, M.walnutDark, 0.07, 0.7, depth - 0.08, -width / 2 + 0.09, 0.37, 0);
  addBox(g, M.walnutDark, 0.07, 0.7, depth - 0.08, width / 2 - 0.09, 0.37, 0);
  addBox(g, M.walnutDark, width - 0.15, 0.12, 0.05, 0, 0.51, -depth / 2 + 0.05, { cast: false });
  addBox(g, M.charredWood, 0.43, 0.025, 0.29, width * 0.18, 0.78, 0.03);
  addBox(g, M.tv, 0.36, 0.24, 0.015, width * 0.18, 0.9, 0.03, { rx: -0.18 });
  addBox(g, M.brass, 0.012, 0.12, 0.012, width * 0.18, 0.81, 0.18, { cast: false });
  createTableLamp(g, { x: -width * 0.3, z: -0.08, y: 0.78, scale: 0.65 });
  addBookStack(g, width * 0.02, 0.78, 0.15, 3);
  addCyl(g, M.ceramicWhite, 0.035, 0.045, 0.09, 12, width * 0.38, 0.83, -0.12, { cast: false });
  addBox(g, M.paper, 0.35, 0.012, 0.26, -width * 0.02, 0.78, 0.1, { rz: 0.15, cast: false });
  // task chair
  const c = G('desk-chair', g, 0, 0.62, Math.PI);
  addBox(c, M.leatherDark, 0.5, 0.09, 0.47, 0, 0.46, 0);
  addBox(c, M.leatherDark, 0.48, 0.52, 0.08, 0, 0.74, -0.21, { rx: -0.08 });
  addCyl(c, M.blackMetal, 0.026, 0.03, 0.4, 6, 0, 0.2, 0);
  for (let i = 0; i < 4; i += 1) {
    const a = (i / 4) * TAU;
    addBox(c, M.blackMetal, 0.04, 0.035, 0.32, Math.cos(a) * 0.14, 0.04, Math.sin(a) * 0.14, { ry: -a, cast: false });
  }
  return g;
}

export function createVanity(parent, { x = 0, z = 0, rotation = 0, width = 1.7, depth = 0.52 }) {
  const g = G('vanity', parent, x, z, rotation);
  // recessed toe kick visually grounds the floating cabinet
  addBox(g, M.fascia, width - 0.12, 0.12, depth - 0.1, 0, 0.06, -0.03, { cast: false });
  addBox(g, M.walnut, width, 0.68, depth, 0, 0.46, 0);
  addBox(g, M.travertine, width + 0.04, 0.055, depth + 0.03, 0, 0.83, 0);
  addBox(g, M.walnutDark, width - 0.08, 0.02, 0.015, 0, 0.54, depth / 2 + 0.009, { cast: false });
  for (const sx of [-1, 1]) addBox(g, M.brass, 0.01, 0.18, 0.01, sx * 0.12, 0.57, depth / 2 + 0.02, { cast: false });
  addCyl(g, M.ceramicWhite, width * 0.3, width * 0.34, 0.055, 30, 0, 0.86, 0);
  addCyl(g, M.ceramicWhite, width * 0.24, width * 0.24, 0.015, 30, 0, 0.895, 0, { cast: false });
  addCyl(g, M.brass, 0.012, 0.012, 0.22, 8, 0, 0.96, -depth * 0.26);
  addCyl(g, M.brass, 0.012, 0.012, 0.14, 8, 0, 1.055, -depth * 0.2, { rx: Math.PI / 2, cast: false });
  addBox(g, M.mirror, width * 0.62, width * 0.42, 0.025, 0, 1.58, -depth / 2 + 0.04);
  addBox(g, M.brass, width * 0.65, width * 0.45, 0.018, 0, 1.58, -depth / 2 + 0.02, { cast: false });
  for (const sx of [-1, 1]) {
    addCyl(g, M.windowWarm, 0.045, 0.055, 0.18, 10, sx * width * 0.4, 1.7, -depth / 2 + 0.08, { cast: false });
    glowSprite(g, sx * width * 0.4, 1.7, -depth / 2 + 0.3, 0.55);
  }
  addCyl(g, M.ceramicCeladon, 0.035, 0.045, 0.1, 10, -width * 0.3, 0.91, 0.05, { cast: false });
  addCyl(g, M.ceramicWhite, 0.025, 0.035, 0.12, 10, -width * 0.2, 0.92, 0.08, { cast: false });
  addBox(g, M.paper, 0.3, 0.1, 0.12, width * 0.3, 0.9, 0.02, { cast: false });
  return g;
}

export function createToilet(parent, { x = 0, z = 0, rotation = 0 }) {
  const g = G('toilet', parent, x, z, rotation);
  addRounded(g, M.ceramicWhite, 0.38, 0.28, 0.48, 0.12, 0, 0.14, 0.04);
  addCyl(g, M.ceramicWhite, 0.17, 0.19, 0.22, 24, 0, 0.3, 0.06);
  const seat = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.034, 8, 22), M.ceramicWhite);
  seat.rotation.x = Math.PI / 2;
  seat.position.set(0, 0.42, 0.06);
  seat.scale.z = 1.2;
  seat.castShadow = true;
  g.add(seat);
  addBox(g, M.ceramicWhite, 0.42, 0.44, 0.16, 0, 0.3, -0.25);
  addBox(g, M.mirror, 0.16, 0.015, 0.015, 0, 0.45, -0.16, { cast: false });
  addCyl(g, M.brass, 0.014, 0.014, 0.16, 6, 0.28, 0.44, 0.18, { cast: false });
  addBox(g, M.paper, 0.13, 0.13, 0.1, 0.31, 0.53, 0.19, { cast: false });
  return g;
}

export function createBathtub(parent, { x = 0, z = 0, rotation = 0, w = 1.8, d = 0.88 }) {
  const g = G('bathtub', parent, x, z, rotation);
  addRounded(g, M.ceramicWhite, w, 0.55, d, 0.12, 0, 0.3, 0);
  addRounded(g, M.marbleDark, w - 0.2, 0.03, d - 0.18, 0.08, 0, 0.575, 0);
  addRounded(g, M.water, w - 0.26, 0.012, d - 0.24, 0.07, 0, 0.59, 0, { cast: false });
  addCyl(g, M.brass, 0.016, 0.016, 0.3, 8, -w * 0.43, 0.7, 0);
  addCyl(g, M.brass, 0.014, 0.014, 0.2, 8, -w * 0.38, 0.82, 0, { rz: Math.PI / 2 });
  addBox(g, M.ceramicWhite, 0.28, 0.08, 0.5, w * 0.38, 0.7, 0, { rz: -0.18 });
  addCyl(g, M.glassDark, 0.045, 0.055, 0.16, 12, w * 0.28, 0.64, d * 0.22, { cast: false });
  addBox(g, M.travertine, w + 0.5, 0.02, d + 0.6, 0, 0.01, 0, { cast: false });
  return g;
}

export function createShower(parent, { x = 0, z = 0, rotation = 0, w = 1.25, d = 1.4 }) {
  const g = G('shower', parent, x, z, rotation);
  addBox(g, M.marbleDark, w, 0.045, d, 0, 0.022, 0, { cast: false });
  const glassH = 2.25;
  for (const sx of [-1, 1]) {
    addBox(g, M.glassRail, 0.025, glassH, d, sx * w / 2, glassH / 2, 0, { cast: false, receive: false });
    addBox(g, M.blackMetal, 0.035, glassH, 0.035, sx * w / 2, glassH / 2, d / 2, { cast: false });
  }
  addBox(g, M.glassRail, w, glassH, 0.025, 0, glassH / 2, d / 2, { cast: false, receive: false });
  addBox(g, M.blackMetal, 0.035, glassH, 0.035, 0, glassH / 2, d / 2, { cast: false });
  addCyl(g, M.brass, 0.02, 0.02, 0.45, 8, 0, 2.3, -d / 2 + 0.2);
  addCyl(g, M.blackMetal, 0.11, 0.13, 0.035, 20, 0, 2.1, 0.18, { cast: false });
  for (let i = 0; i < 9; i += 1) addCyl(g, M.paper, 0.004, 0.004, 0.06, 4, (i % 3 - 1) * 0.05, 2.07, 0.18 + (Math.floor(i / 3) - 1) * 0.05, { cast: false });
  addBox(g, M.marble, 0.22, 0.22, 0.04, 0, 1.5, -d / 2 + 0.02, { cast: false });
  addBox(g, M.ceramicWhite, 0.18, 0.09, 0.08, 0.4, 0.62, -d / 2 + 0.07, { cast: false });
  return g;
}

export function createKitchen(parent, { x = -5.3, z = -0.5, width = 5.2, depth = 3.5 }) {
  const g = G('kitchen', parent, x, z, 0);
  const counterH = 0.88;
  const backZ = -depth / 2 + 0.3;
  const westX = -width / 2 + 0.3;
  // back run
  for (let i = 0; i < 4; i += 1) {
    const bw = 1.05;
    const cx = -width / 2 + 0.9 + i * 1.08;
    addBox(g, M.plasterWarm, bw, 0.78, 0.58, cx, 0.39, backZ);
    addBox(g, M.charredWood, bw - 0.04, 0.28, 0.035, cx, 0.48, backZ + 0.3);
    addBox(g, M.brass, 0.01, 0.18, 0.012, cx + bw * 0.3, 0.46, backZ + 0.33, { cast: false });
    addBox(g, M.walnutDark, 0.02, 0.3, 0.02, cx - bw * 0.36, 0.1, backZ + 0.26, { cast: false });
  }
  addBox(g, M.travertine, width - 1.3, 0.055, 0.68, 0.2, counterH, backZ + 0.02);
  addBox(g, M.stoneDark, width - 1.3, 0.1, 0.05, 0.2, counterH - 0.06, backZ + 0.34);
  // upper cabinets
  for (let i = 0; i < 3; i += 1) {
    addBox(g, M.walnut, 1.25, 0.72, 0.31, -2.1 + i * 1.3, 2.05, backZ - 0.04);
    addBox(g, M.brass, 0.01, 0.2, 0.012, -2.1 + i * 1.3 + 0.4, 1.9, backZ + 0.12, { cast: false });
  }
  // cooktop + hood
  addBox(g, M.tv, 0.78, 0.022, 0.44, 0.9, counterH + 0.04, backZ + 0.03, { cast: false });
  for (let i = 0; i < 4; i += 1) addCyl(g, M.blackMetal, 0.075, 0.075, 0.012, 16, 0.9 + (i % 2 ? 0.2 : -0.2), counterH + 0.056, backZ + (i < 2 ? -0.1 : 0.12), { cast: false });
  addBox(g, M.steel, 0.82, 0.48, 0.45, 0.9, 2.28, backZ - 0.02);
  addBox(g, M.blackMetal, 0.82, 0.08, 0.05, 0.9, 2.0, backZ + 0.19, { cast: false });
  // west run
  for (let i = 0; i < 3; i += 1) {
    const cz = -2.0 + i * 1.15;
    addBox(g, M.plasterWarm, 0.58, 0.78, 1.02, westX, 0.39, cz);
    addBox(g, M.charredWood, bw1(0.98), 0.28, 0.03, westX + 0.3, 0.48, cz, { cast: true });
    addBox(g, M.brass, 0.01, 0.2, 0.01, westX + 0.32, 0.47, cz + 0.32, { cast: false });
  }
  addBox(g, M.travertine, 0.68, 0.055, 2.5, westX + 0.02, counterH, -0.15);
  // sink on island
  const island = G('kitchen-island', g, 0.4, 0.05, 0);
  addBox(island, M.walnut, 2.35, 0.84, 0.98, 0, 0.42, 0);
  addBox(island, M.travertine, 2.45, 0.07, 1.06, 0, 0.88, 0);
  addBox(island, M.marbleDark, 0.68, 0.02, 0.4, -0.25, 0.91, 0, { cast: false });
  addBox(island, M.stainless ?? M.steel, 0.6, 0.015, 0.32, -0.25, 0.925, 0, { cast: false });
  addCyl(island, M.brass, 0.016, 0.016, 0.36, 8, -0.25, 1.08, -0.22);
  addCyl(island, M.brass, 0.013, 0.013, 0.22, 8, -0.17, 1.22, -0.22, { rx: Math.PI / 2, cast: false });
  addBox(island, M.walnutDark, 2.2, 0.02, 0.8, 0, 0.74, 0, { cast: false });
  addBox(island, M.soapstone ?? M.marble, 0.4, 0.018, 0.8, 0.65, 0.9, 0.03, { cast: false });
  // three stools
  for (let i = 0; i < 3; i += 1) {
    const sx = -0.75 + i * 0.7;
    addCyl(island, M.leather, 0.18, 0.19, 0.08, 18, sx, 0.63, 0.88);
    addCyl(island, M.blackMetal, 0.022, 0.025, 0.55, 7, sx, 0.32, 0.88);
    addCyl(island, M.brass, 0.17, 0.17, 0.022, 18, sx, 0.05, 0.88, { cast: false });
  }
  // fridge
  addBox(g, M.steel, 0.78, 2.1, 0.7, 1.85, 1.05, -0.95);
  addBox(g, M.blackMetal, 0.78, 0.018, 0.72, 1.85, 1.42, -0.95, { cast: false });
  addBox(g, M.brass, 0.02, 0.64, 0.035, 2.17, 1.02, -0.56, { cast: false });
  addBox(g, M.tv, 0.58, 0.8, 0.01, 1.85, 1.45, -0.595, { cast: false });
  // fruit bowl + chopping board
  addCyl(g, M.ceramicBlack, 0.18, 0.22, 0.09, 20, 0.65, 0.94, 0.18);
  for (let i = 0; i < 4; i += 1) addSphere(g, i % 2 ? M.leafRust : M.flowerPink, 0.06, 0.6 + (i % 2) * 0.08, 0.99 + (i > 1 ? 0.06 : 0), 0.14 + (i % 2) * 0.04, { cast: false });
  addBox(g, M.walnut, 0.4, 0.025, 0.27, -0.8, 0.92, 0.17, { ry: 0.2 });
  addBox(g, M.steel, 0.18, 0.05, 0.12, -0.8, 0.95, 0.17, { ry: 0.2, cast: false });
  createPottedPlant(g, { x: 1.9, z: 0.7, y: 0.01, scale: 0.75, variant: 3, seed: 501 });
  return g;
}

function bw1(v) { return v; }

export function createTeaRoom(parent, { x = -5.3, z = -4.0, rotation = 0 }) {
  const g = G('tea-room', parent, x, z, rotation);
  addBox(g, M.walnutDark, 4.25, 0.18, 2.55, 0, 0.09, 0);
  addBox(g, M.oak, 4.18, 0.035, 2.48, 0, 0.195, 0, { cast: false });
  for (let ix = -1; ix <= 1; ix += 1) {
    for (let iz = -0.5; iz <= 0.5; iz += 1) {
      addBox(g, M.tatami, 1.32, 0.024, 1.17, ix * 1.38, 0.216, iz * 1.2, { cast: false });
      addBox(g, M.charredWood, 0.025, 0.026, 1.19, ix * 1.38 - 0.66, 0.218, iz * 1.2, { cast: false });
      addBox(g, M.charredWood, 1.34, 0.026, 0.025, ix * 1.38, 0.218, iz * 1.2 - 0.6, { cast: false });
    }
  }
  // low tea table
  addBox(g, M.walnut, 1.25, 0.075, 0.7, 0, 0.46, 0);
  addBox(g, M.walnutDark, 0.95, 0.21, 0.46, 0, 0.32, 0);
  addBox(g, M.travertine, 0.33, 0.012, 0.22, -0.25, 0.51, 0.05, { cast: false });
  const teapot = addLathe(g, M.ceramicCeladon, [
    new THREE.Vector2(0.01, 0), new THREE.Vector2(0.09, 0), new THREE.Vector2(0.13, 0.06),
    new THREE.Vector2(0.09, 0.16), new THREE.Vector2(0.03, 0.19), new THREE.Vector2(0.01, 0.17),
  ], 16, 0.2, 0.52, 0.08);
  teapot.scale.y = 1.1;
  addCyl(g, M.ceramicCeladon, 0.01, 0.02, 0.12, 6, 0.33, 0.57, 0.08, { rz: -0.9, cast: false });
  addCyl(g, M.ceramicCeladon, 0.06, 0.08, 0.02, 16, 0.2, 0.71, 0.08, { cast: false });
  for (let i = 0; i < 4; i += 1) {
    const a = i * 1.6;
    addCyl(g, M.ceramicWhite, 0.035, 0.04, 0.06, 12, Math.cos(a) * 0.35, 0.53, Math.sin(a) * 0.2, { cast: false });
  }
  addCyl(g, M.ceramicCeladon, 0.045, 0.06, 0.16, 12, -0.45, 0.57, -0.08, { cast: false });
  addBox(g, M.brass, 0.24, 0.014, 0.18, 0.42, 0.52, -0.1, { cast: false });
  // cushions
  const cushionPositions = [[-1.05, 0.65], [0, 0.72], [1.05, 0.65], [-1.05, -0.65], [0, -0.72], [1.05, -0.65]];
  cushionPositions.forEach(([cx, cz], i) => {
    addRounded(g, i % 2 ? M.fabricInk : M.fabricSand, 0.52, 0.12, 0.48, 0.06, cx, 0.278, cz, { rz: i % 3 === 0 ? 0.06 : 0 });
  });
  // low side cabinet and bonsai
  addBox(g, M.walnutDark, 0.48, 0.58, 1.45, 1.75, 0.29, -0.55);
  addBox(g, M.brass, 0.012, 0.2, 0.012, 1.99, 0.44, -0.2, { cast: false });
  createBonsai(g, { x: 1.72, z: -0.8, y: 0.585, scale: 1.25, variant: 1, seed: 123 });
  // hanging scroll and tea jar
  addCyl(g, M.ceramicBlack, 0.08, 0.1, 0.28, 16, -1.8, 0.39, 0.4, { cast: false });
  addCyl(g, M.ceramicBlack, 0.092, 0.1, 0.02, 16, -1.8, 0.53, 0.4, { cast: false });
  createPendant(g, { x: 0, z: 0, top: 3.16, drop: 1.75, scale: 0.8, style: 0 });
  return g;
}

export function createKitchenette(parent, { x = 0, z = 0 }) {
  const g = G('pantry', parent, x, z, 0);
  addBox(g, M.walnutDark, 2.2, 0.9, 0.5, 0, 0.45, 0);
  addBox(g, M.travertine, 2.26, 0.045, 0.54, 0, 0.93, 0);
  for (let i = 0; i < 3; i += 1) addBox(g, M.charredWood, 0.65, 0.7, 0.02, -0.7 + i * 0.7, 0.46, 0.26, { cast: false });
  addCyl(g, M.stainless ?? M.steel, 0.2, 0.22, 0.03, 20, 0, 0.96, 0, { cast: false });
  addBox(g, M.steel, 0.32, 0.03, 0.22, 0.6, 0.97, 0.02, { cast: false });
  addBox(g, M.walnut, 2.0, 0.6, 0.32, 0, 2.1, -0.13);
  return g;
}

export function createMediaWall(parent, { x = 2.7, z = -0.2, rotation = 0, length = 3.4, height = 2.6 }) {
  const g = G('media-wall', parent, x, z, rotation);
  // slats running vertically, facing living room (+x in local terms after rotation)
  for (let i = 0; i < 22; i += 1) {
    addBox(g, M.charredWood, 0.055, height, 0.085, (i / 21 - 0.5) * length, height / 2, 0, { cast: true });
  }
  addBox(g, M.walnutDark, length + 0.08, 0.35, 0.2, 0, 0.22, 0.09);
  addBox(g, M.charredWood, 1.95, 0.75, 0.12, 0, 1.25, 0.09);
  addBox(g, M.tv, 1.62, 0.86, 0.035, 0, 1.27, 0.17, { cast: false });
  addBox(g, M.blackMetal, 0.18, 0.05, 0.04, 0, 0.77, 0.18, { ry: Math.PI / 2, cast: false });
  addBox(g, M.blackMetal, 0.32, 0.18, 0.06, 0, 0.55, 0.18, { cast: false });
  addBox(g, M.walnutDark, 0.65, 0.14, 0.34, -1.1, 0.47, 0.03);
  addBookStack(g, 1.05, 0.43, 0.03, 3);
  addCyl(g, M.ceramicWhite, 0.06, 0.09, 0.24, 14, 1.2, 0.51, 0.05, { cast: false });
  createBonsai(g, { x: 1.18, z: 0.04, y: 0.4, scale: 0.6, variant: 2, seed: 22 });
  return g;
}

export function addBookStack(parent, x = 0, y = 0, z = 0, count = 3) {
  const mats = [M.fabricInk, M.paper, M.fabricRust, M.fabricBlue, M.ceramicSand];
  for (let i = 0; i < count; i += 1) {
    addBox(parent, mats[i % mats.length], 0.26 - i * 0.018, 0.028, 0.2 - i * 0.012, x + i * 0.008, y + i * 0.03, z + i * 0.005, { ry: i * 0.06, cast: false });
  }
  return parent;
}

export function addVase(parent, { x = 0, z = 0, y = 0, rotation = 0, variant = 0 }) {
  const mats = [M.ceramicWhite, M.ceramicCeladon, M.ceramicBlack];
  const g = G('vase', parent, x, z, rotation, y);
  addLathe(g, mats[variant % 3], [
    new THREE.Vector2(0.01, 0), new THREE.Vector2(0.07, 0), new THREE.Vector2(0.1, 0.05),
    new THREE.Vector2(0.08, 0.16), new THREE.Vector2(0.035, 0.25), new THREE.Vector2(0.045, 0.28),
    new THREE.Vector2(0.03, 0.28), new THREE.Vector2(0.01, 0.24),
  ], 16, 0, 0, 0);
  return g;
}

export function createOutdoorDaybed(parent, { x = 0, z = 0, rotation = 0, width = 2.0, depth = 1.1, y = 0 }) {
  const g = G('outdoor-daybed', parent, x, z, rotation, y);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, M.charredWood, 0.09, 0.26, 0.09, sx * (width / 2 - 0.1), 0.13, sz * (depth / 2 - 0.1));
  addBox(g, M.charredWood, width, 0.13, depth, 0, 0.31, 0);
  addRounded(g, M.linenWhite, width - 0.08, 0.16, depth - 0.06, 0.06, 0, 0.46, 0);
  addRounded(g, M.fabricSage, width * 0.45, 0.36, 0.16, 0.06, -width * 0.2, 0.56, -depth / 2 + 0.16, { rx: -0.16 });
  addRounded(g, M.fabricRust, width * 0.45, 0.34, 0.15, 0.06, width * 0.2, 0.56, -depth / 2 + 0.16, { rx: -0.16 });
  addRounded(g, M.fabricSand, 0.38, 0.15, 0.38, 0.06, 0, 0.55, -0.16);
  addBox(g, M.walnutDark, width + 0.08, 0.04, 0.06, 0, 0.24, depth / 2 + 0.03, { cast: false });
  return g;
}

export function createOutdoorSofa(parent, { x = 0, z = 0, rotation = 0, width = 2.6, depth = 0.82 }) {
  const g = createSofa(parent, { x, z, rotation, width, depth, mat: M.fabricSand, accent: M.fabricInk, seats: 3 });
  return g;
}

export function createOutdoorCoffeeTable(parent, { x = 0, z = 0, rotation = 0, w = 1.1, d = 0.62 }) {
  const g = G('outdoor-table', parent, x, z, rotation);
  addBox(g, M.teak ?? M.walnut, w, 0.055, d, 0, 0.36, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) addBox(g, M.walnutDark, 0.055, 0.34, 0.055, sx * (w / 2 - 0.08), 0.17, sz * (d / 2 - 0.08), { cast: false });
  addCyl(g, M.ceramicWhite, 0.12, 0.12, 0.02, 18, 0.1, 0.38, 0.05, { cast: false });
  addCyl(g, M.ceramicWhite, 0.06, 0.075, 0.15, 12, 0.1, 0.47, 0.05, { cast: false });
  addBookStack(g, -0.25, 0.39, 0, 2);
  return g;
}

export function createFireBowl(parent, { x = 0, z = 0, y = 0 }) {
  const g = G('fire-bowl', parent, x, z, 0, y);
  addCyl(g, M.stoneDark, 0.4, 0.32, 0.22, 24, 0, 0.11, 0);
  addCyl(g, M.stoneRockDark, 0.36, 0.36, 0.03, 24, 0, 0.22, 0, { cast: false });
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * TAU;
    addSphere(g, M.stoneRock, 0.055 + (i % 3) * 0.01, Math.cos(a) * 0.24, 0.24, Math.sin(a) * 0.24, { cast: false });
  }
  addCone(g, M.lampPaper, 0.14, 0.45, 9, 0, 0.42, 0, { cast: false });
  addCone(g, M.flowerPink, 0.075, 0.28, 7, 0.08, 0.36, 0.05, { rx: 0.2, rz: -0.3, cast: false });
  glowSprite(g, 0, 0.38, 0, 1.6);
  return g;
}

export function createStringLights(parent, { points = [], bulbEvery = 4, sag = 0.35 }) {
  if (points.length < 2) return null;
  const g = makeGroup('string-lights', parent);
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const segs = 8;
    for (let s = 0; s < segs; s += 1) {
      const t1 = s / segs;
      const t2 = (s + 1) / segs;
      const p1 = new THREE.Vector3(a[0], a[1] - Math.sin(t1 * Math.PI) * sag, a[2]);
      const p2 = new THREE.Vector3(b[0], b[1] - Math.sin(t2 * Math.PI) * sag, b[2]);
      cylinderBetween(g, M.blackMetal, 0.005, 0.005, p1, p2, 4, false);
      if (s % bulbEvery === 0) {
        addSphere(g, M.lampPaper, 0.035, p1.x, p1.y - 0.07, p1.z, { cast: false, widthSegments: 8, heightSegments: 6 });
        glowSprite(g, p1.x, p1.y - 0.07, p1.z, 0.35);
      }
    }
  }
  return g;
}

export function createTowelRack(parent, { x = 0, z = 0, rotation = 0 }) {
  const g = G('towel-rack', parent, x, z, rotation);
  addBox(g, M.brass, 0.7, 0.02, 0.02, 0, 1.3, 0);
  addBox(g, M.paper, 0.28, 0.8, 0.03, -0.13, 0.9, 0.02, { cast: false });
  addBox(g, M.fabricSand, 0.28, 0.8, 0.03, 0.16, 0.9, 0.02, { cast: false });
  for (const sx of [-1, 1]) addCyl(g, M.brass, 0.012, 0.012, 0.4, 6, sx * 0.33, 1.1, 0, { cast: false });
  return g;
}

/* ───────────────────────────────────────────────────────────
   Level 1 vignettes
   ─────────────────────────────────────────────────────────── */

function furnishLevel1(level) {
  const f = makeGroup('l1-furniture', level.group);

  // foyer – the console returns to the kitchen wall and the artwork is
  // mounted directly on that wall, rather than floating in the stair hall.
  createShoeBench(f, { x: -1.9, z: 4.55, rotation: Math.PI / 2, width: 1.2 });
  createPottedPlant(f, { x: 1.72, z: 4.65, y: 0.05, scale: 1.1, variant: 0, seed: 17 });
  createConsole(f, { x: -2.34, z: 2.0, rotation: Math.PI / 2, width: 1.15, art: false });
  createRug(f, { x: -0.1, z: 3.7, w: 2.8, d: 1.5, mat: M.rugC, y: 0.06 });
  // A tension cable between the west wall and a slim black post supports the
  // foyer pendant; no part of the fixture is left hanging in mid-air.
  addCyl(level.group, M.blackMetal, 0.012, 0.012, 4.9, 6, -0.1, 3.22, 4.0, { rz: Math.PI / 2, cast: false });
  addCyl(level.group, M.blackMetal, 0.035, 0.045, 3.22, 8, 2.35, 1.61, 4.0);
  addCyl(level.group, M.brass, 0.06, 0.06, 0.04, 10, 2.35, 0.04, 4.0, { cast: false });
  createPendant(f, { x: 0, z: 4.0, top: 3.22, drop: 0.44, scale: 0.7, style: 1 });

  // living room
  createRug(f, { x: 5.3, z: 0.0, w: 4.9, d: 4.0, mat: M.rugA });
  createSofa(f, { x: 6.52, z: 0.0, rotation: -Math.PI / 2, width: 3.6, depth: 1.0, seats: 3, mat: M.fabricCream, accent: M.fabricRust });
  createArmchair(f, { x: 4.1, z: -2.2, rotation: 0.5, mat: M.fabricSage, accent: M.fabricCream });
  createArmchair(f, { x: 4.1, z: 2.25, rotation: Math.PI - 0.45, mat: M.fabricInk, accent: M.fabricSand });
  createCoffeeTable(f, { x: 5.15, z: 0.0, w: 1.55, d: 0.92, rotation: 0.02, mat: M.marbleDark });
  createSideTable(f, { x: 7.15, z: -2.0, height: 0.5, lamp: true });
  createSideTable(f, { x: 7.15, z: 2.1, height: 0.5, lamp: false });
  createMediaWall(f, { x: 2.68, z: -0.3, rotation: Math.PI / 2, length: 3.7, height: 2.5 });
  createFloorLamp(f, { x: 3.2, z: 4.25 });
  createPottedPlant(f, { x: 6.55, z: 4.25, y: 0.03, scale: 1.3, variant: 1, seed: 31 });
  createPottedPlant(f, { x: 2.8, z: 4.65, y: 0.03, scale: 1.0, variant: 2, seed: 32 });
  createLoungeChair(f, { x: 4.35, z: 4.0, rotation: Math.PI - 0.25, mat: M.fabricSand, frame: M.walnutDark });
  createSideTable(f, { x: 5.65, z: 4.2, height: 0.45, lamp: false });
  createArt(level.front, { x: 7.86, y: 1.95, z: -4.0, w: 1.1, h: 1.5, rotation: -Math.PI / 2, variant: 3, kind: 'scroll' });
  createCurtain(level.front, { x: 3.05, z: 5.35, width: 0.9, height: 2.95, mat: M.curtain });
  createCurtain(level.front, { x: 6.95, z: 5.35, width: 0.9, height: 2.95, mat: M.curtain });

  // dining
  createRug(f, { x: -5.25, z: 3.45, w: 4.4, d: 3.0, mat: M.rugD, y: 0.065 });
  createDiningTable(f, { x: -5.25, z: 3.45, rotation: 0, width: 2.65, depth: 1.08 });
  addDiningChairs(f, { x: -5.25, z: 3.45, rotation: 0, width: 2.65, depth: 1.08 });
  addCeilingRod(f, -7.9, -2.7, 3.45, 3.22);
  createLinearPendant(f, { x: -5.25, z: 3.45, top: 3.2, length: 2.1, count: 3 });
  createConsole(f, { x: -7.7, z: 3.45, rotation: Math.PI / 2, width: 2.1, art: false });
  createArt(f, { x: -7.86, y: 2.05, z: 3.45, w: 1.2, h: 1.0, rotation: Math.PI / 2, variant: 2 });
  createPottedPlant(f, { x: -3.05, z: 5.05, y: 0.04, scale: 0.9, variant: 3, seed: 33 });
  createRug(f, { x: -6.1, z: 5.05, w: 2.1, d: 0.7, mat: M.runner, y: 0.062, fringe: false });
  createCurtain(level.front, { x: -7.1, z: 5.35, width: 0.8, height: 2.95, mat: M.curtain });
  createFloorLamp(f, { x: -7.3, z: 2.05 });

  // kitchen
  createKitchen(f, { x: -5.3, z: -0.5, width: 5.2, depth: 3.5 });
  addCeilingRod(f, -7.9, -2.7, -0.35, 3.2);
  createPendant(f, { x: -5.3, z: -0.35, top: 3.18, drop: 1.15, scale: 0.9, style: 2 });
  createPottedPlant(f, { x: -3.0, z: -2.0, y: 0.03, scale: 0.7, variant: 2, seed: 42 });

  // tea room
  createTeaRoom(f, { x: -5.3, z: -4.0, rotation: 0 });
  addCeilingRod(f, -7.9, -2.7, -4.0, 3.18);
  createArt(f, { x: -4.2, y: 2.15, z: -5.36, w: 1.1, h: 1.35, variant: 2, kind: 'scroll' });
  createPottedPlant(f, { x: -7.15, z: -2.85, y: 0.04, scale: 0.7, variant: 0, seed: 43 });
  createCurtain(f, { x: -7.45, z: 2.6, width: 0.7, height: 2.7, rotation: -Math.PI / 2, mat: M.curtainDark });

  // guest WC – a compact powder room, no floating shower screen
  createVanity(f, { x: -1.2, z: -5.15, rotation: 0, width: 1.35, depth: 0.48 });
  createToilet(f, { x: -0.42, z: -4.4, rotation: -Math.PI / 2 });
  createTowelRack(f, { x: -0.08, z: -3.25, rotation: -Math.PI / 2 });

  // corridor / under stair
  addVase(f, { x: 1.35, z: -0.15, y: 1.07, variant: 2 });
  createPottedPlant(f, { x: 0.45, z: -3.45, y: 0.03, scale: 0.9, variant: 2, seed: 44 });
  createConsole(f, { x: 1.3, z: -5.2, rotation: 0, width: 1.25, art: false });
  createArt(f, { x: 1.3, y: 1.95, z: -5.36, w: 1.1, h: 0.8, variant: 0 });
  createShoeBench(f, { x: 2.1, z: 3.95, rotation: -Math.PI / 2, width: 1.1 });

  // ground-level covered terrace (under the balcony). Keep the centre of the
  // veranda clear: this is the walkable route between the entry door and the
  // garden steps.
  createOutdoorSofa(f, { x: -5.6, z: 6.45, rotation: Math.PI, width: 2.4, depth: 0.8 });
  createOutdoorCoffeeTable(f, { x: -5.6, z: 7.0, rotation: 0, w: 1.1, d: 0.5 });
  createPottedPlant(f, { x: 3.1, z: 6.55, y: 0.0, scale: 1.25, variant: 3, seed: 45 });
  createPottedPlant(f, { x: -3.0, z: 6.55, y: 0.0, scale: 1.25, variant: 1, seed: 46 });
}

/* ───────────────────────────────────────────────────────────
   Level 2 vignettes
   ─────────────────────────────────────────────────────────── */

function furnishLevel2(level) {
  const f = makeGroup('l2-furniture', level.group);

  // master bedroom
  createRug(f, { x: -5.8, z: 2.4, w: 4.4, d: 3.4, mat: M.rugC });
  // Shift the bed west and keep one nightstand west of it: this opens a real
  // walking route through the inner suite door at x=-4.3, z=0.42.
  createBed(f, { x: -5.9, z: 1.85, rotation: 0, width: 1.85, length: 2.15, headboard: M.fabricSand, duvet: M.linenWhite, throwMat: M.fabricRust });
  createNightstand(f, { x: -7.3, z: 0.86, rotation: 0, lamp: true });
  createBench(f, { x: -5.9, z: 3.45, rotation: 0, width: 1.35, mat: M.fabricInk });
  createArmchair(f, { x: -7.1, z: 4.55, rotation: Math.PI / 2 + 0.3, mat: M.fabricSage, accent: M.fabricCream });
  createSideTable(f, { x: -6.1, z: 4.55, height: 0.44 });
  // artwork on the solid west wall, not on the translucent partition
  createArt(f, { x: -7.86, y: 2.05, z: 3.95, w: 1.05, h: 0.85, rotation: Math.PI / 2, variant: 1 });
  createCurtain(level.front, { x: -7.0, z: 5.35, width: 0.85, height: 2.95, mat: M.curtain });
  createCurtain(level.front, { x: -3.65, z: 5.35, width: 0.85, height: 2.95, mat: M.curtain });
  addCeilingRod(f, -7.9, -2.7, 1.4, 3.18);
  createPendant(f, { x: -5.9, z: 1.4, top: 3.16, drop: 1.4, scale: 0.7, style: 0 });
  createPottedPlant(f, { x: -3.0, z: 4.9, y: 0.05, scale: 0.9, variant: 0, seed: 51 });

  // master bath
  createBathtub(f, { x: -6.95, z: -4.7, rotation: 0, w: 1.95, d: 0.9 });
  createVanity(f, { x: -7.63, z: -1.05, rotation: Math.PI / 2, width: 2.1, depth: 0.52 });
  createToilet(f, { x: -7.55, z: -3.35, rotation: Math.PI / 2 });
  createShower(f, { x: -5.96, z: -0.4, rotation: -Math.PI / 2, w: 1.15, d: 1.35 });
  createTowelRack(f, { x: -5.42, z: -3.3, rotation: -Math.PI / 2 });
  createRug(f, { x: -6.5, z: -1.2, w: 1.7, d: 1.0, mat: M.rugB, y: 0.061, fringe: false });
  createPottedPlant(f, { x: -7.5, z: -1.95, y: 0.86, scale: 0.5, variant: 2, seed: 52 });

  // walk-in closet
  createWardrobe(f, { x: -4.0, z: -2.78, rotation: 0, width: 2.5, open: true });
  createWardrobe(f, { x: -4.82, z: -1.4, rotation: Math.PI / 2, width: 2.2, open: false });
  addBox(f, M.walnutDark, 0.8, 0.8, 0.45, -3.5, 0.4, -1.0);
  addBox(f, M.travertine, 0.86, 0.05, 0.5, -3.5, 0.83, -1.0);
  // freestanding dressing mirror with a real floor stand
  const mirrorGroup = G('standing-mirror', f, -3.5, -1.72, 0);
  addBox(mirrorGroup, M.walnutDark, 0.92, 1.78, 0.06, 0, 1.53, 0);
  addBox(mirrorGroup, M.mirror, 0.8, 1.64, 0.02, 0, 1.55, 0.04);
  addBox(mirrorGroup, M.blackMetal, 0.05, 0.64, 0.05, -0.36, 0.32, 0);
  addBox(mirrorGroup, M.blackMetal, 0.05, 0.64, 0.05, 0.36, 0.32, 0);
  addBox(mirrorGroup, M.walnutDark, 1.0, 0.06, 0.5, 0, 0.03, -0.06);
  addBox(mirrorGroup, M.brass, 0.86, 0.02, 0.03, 0, 2.42, 0.04, { cast: false });
  addCeilingRod(f, -5.1, -2.7, -1.6, 3.14, 0.016);
  createPendant(f, { x: -3.55, z: -1.6, top: 3.12, drop: 0.7, scale: 0.55, style: 1 });
  createPottedPlant(f, { x: -5.85, z: -3.4, y: 0.05, scale: 0.7, variant: 1, seed: 53 });

  // east bedroom
  createRug(f, { x: 5.9, z: 2.4, w: 4.2, d: 3.4, mat: M.rugB });
  createBed(f, { x: 6.45, z: 2.4, rotation: -Math.PI / 2, width: 1.65, length: 2.05, headboard: M.fabricSage, duvet: M.linenWhite, throwMat: M.fabricBlue });
  createNightstand(f, { x: 7.3, z: 1.2, rotation: 0, lamp: true });
  createNightstand(f, { x: 7.3, z: 3.55, rotation: 0, lamp: false, vase: true });
  createDesk(f, { x: 4.15, z: 4.55, rotation: Math.PI, width: 1.5, depth: 0.65 });
  createPottedPlant(f, { x: 2.95, z: 1.85, y: 0.05, scale: 1.0, variant: 2, seed: 54 });
  createPottedPlant(f, { x: 7.15, z: 4.7, y: 0.03, scale: 0.8, variant: 1, seed: 55 });
  createCurtain(level.front, { x: 3.05, z: 5.35, width: 0.8, height: 2.9, mat: M.curtain });
  createCurtain(level.front, { x: 6.9, z: 5.35, width: 0.8, height: 2.9, mat: M.curtain });
  addCeilingRod(f, 2.6, 7.9, 2.2, 3.18);
  createPendant(f, { x: 5.5, z: 2.2, top: 3.16, drop: 1.1, scale: 0.65, style: 2 });
  createBench(f, { x: 5.15, z: 2.4, rotation: Math.PI / 2, width: 1.2, mat: M.fabricRust });

  // study
  createRug(f, { x: 6.6, z: -3.55, w: 2.2, d: 2.2, mat: M.rugD, y: 0.064 });
  createDesk(f, { x: 7.45, z: -3.5, rotation: -Math.PI / 2, width: 1.8, depth: 0.7 });
  createBookshelf(f, { x: 5.55, z: -3.5, rotation: Math.PI / 2, width: 2.1, height: 2.3, depth: 0.36 });
  createLoungeChair(f, { x: 7.55, z: -2.35, rotation: Math.PI, mat: M.leather, frame: M.walnutDark });
  createFloorLamp(f, { x: 7.1, z: -1.85 });

  // bathroom east
  createVanity(f, { x: 3.8, z: -5.14, rotation: 0, width: 1.65, depth: 0.5 });
  createToilet(f, { x: 4.8, z: -3.3, rotation: -Math.PI / 2 });
  createShower(f, { x: 3.25, z: -2.5, rotation: -Math.PI / 2, w: 1.1, d: 1.2 });
  createTowelRack(f, { x: 4.95, z: -2.1, rotation: Math.PI / 2 });
  createPottedPlant(f, { x: 4.45, z: -5.06, y: 0.86, scale: 0.5, variant: 2, seed: 56 });

  // corridor
  createConsole(f, { x: 1.25, z: -5.13, rotation: 0, width: 1.8, art: false });
  createArt(f, { x: 1.25, y: 2.05, z: -5.35, w: 1.2, h: 1.0, variant: 2 });
  createPottedPlant(f, { x: 2.0, z: -4.55, y: 0.05, scale: 0.85, variant: 2, seed: 57 });
  createBench(f, { x: -1.4, z: 1.7, rotation: Math.PI / 2, width: 1.45, mat: M.fabricSand });
  createCurtain(level.front, { x: -0.8, z: 5.35, width: 1.1, height: 2.9, mat: M.curtain });

  // balcony
  createRug(f, { x: 0.1, z: 6.35, w: 2.9, d: 1.15, mat: M.runner, y: 0.066, fringe: false });
  createLoungeChair(f, { x: -5.1, z: 6.38, rotation: Math.PI + 0.15, mat: M.fabricSand, frame: M.walnutDark });
  createLoungeChair(f, { x: 4.9, z: 6.38, rotation: Math.PI - 0.15, mat: M.fabricSand, frame: M.walnutDark });
  createSideTable(f, { x: -3.85, z: 6.35, height: 0.44, lamp: false });
  createOutdoorCoffeeTable(f, { x: 0.1, z: 6.45, rotation: 0, w: 1.4, d: 0.55 });
  createPottedPlant(f, { x: 2.25, z: 6.55, y: 0.05, scale: 0.65, variant: 2, seed: 58 });
  createStringLights(f, { points: [[-7.7, 2.9, 6.0], [-3.9, 2.9, 6.0], [0, 2.9, 6.0], [3.9, 2.9, 6.0], [7.7, 2.9, 6.0]], bulbEvery: 5, sag: 0.24 });
}

/* ───────────────────────────────────────────────────────────
   Level 3 vignettes
   ─────────────────────────────────────────────────────────── */

function furnishLevel3(level) {
  const f = makeGroup('l3-furniture', level.group);

  // tea lounge
  createRug(f, { x: -5.3, z: 0.7, w: 4.2, d: 3.0, mat: M.rugD });
  addBox(f, M.walnutDark, 3.5, 0.18, 2.2, -5.4, 0.09, 0.9);
  addBox(f, M.tatami, 3.42, 0.024, 2.12, -5.4, 0.197, 0.9, { cast: false });
  for (let i = -1; i <= 1; i += 1) {
    addBox(f, M.charredWood, 0.018, 0.026, 2.14, -5.4 + i * 1.13, 0.199, 0.9, { cast: false });
  }
  const low = G('tea-lounge-table', f, -5.35, 0.9, 0);
  addBox(low, M.walnut, 1.35, 0.07, 0.7, 0, 0.43, 0);
  addBox(low, M.walnutDark, 0.95, 0.18, 0.44, 0, 0.306, 0);
  addCyl(low, M.ceramicCeladon, 0.07, 0.09, 0.22, 14, -0.2, 0.58, 0.05, { cast: false });
  addCyl(low, M.ceramicWhite, 0.045, 0.055, 0.07, 12, 0.25, 0.52, 0.05, { cast: false });
  addBox(low, M.brass, 0.35, 0.014, 0.22, 0.05, 0.48, -0.06, { cast: false });
  for (const [cx, cz] of [[-0.85, 0.85], [0.1, 1.05], [0.9, 0.75], [-0.75, -0.45], [0.8, -0.4]]) {
    addRounded(f, M.fabricInk, 0.55, 0.13, 0.5, 0.06, -5.35 + cx, 0.275, 0.9 + cz, { rz: (cx % 2) * 0.08 });
  }
  // The west wall has a window between z = 0.4 and 1.7; the console and its
  // artwork sit on the solid segment before the glass.
  createConsole(f, { x: -7.7, z: -0.55, rotation: Math.PI / 2, width: 1.6, art: false });
  createArt(f, { x: -7.86, y: 2.05, z: -0.55, w: 1.2, h: 1.05, rotation: Math.PI / 2, variant: 2 });
  createBonsai(f, { x: -2.98, z: 2.0, y: 0.04, scale: 1.1, variant: 0, seed: 61 });
  addCeilingRod(f, -7.9, -2.7, 1.0, 3.2);
  createPendant(f, { x: -5.35, z: 1.0, top: 3.18, drop: 1.55, scale: 0.75, style: 0 });
  createPottedPlant(f, { x: -7.0, z: 2.35, y: 0.05, scale: 0.9, variant: 1, seed: 62 });
  createCurtain(level.front, { x: -7.3, z: 2.68, width: 0.9, height: 2.9, mat: M.curtain });

  // guest room – the bed is pulled 15 cm off the west wall so its headboard
  // no longer intersects the plaster.
  createRug(f, { x: -6.3, z: -3.55, w: 3.2, d: 2.8, mat: M.rugC });
  createBed(f, { x: -6.75, z: -3.65, rotation: Math.PI / 2, width: 1.5, length: 2.0, headboard: M.fabricBlue, duvet: M.linenWhite, throwMat: M.fabricSand });
  createNightstand(f, { x: -7.25, z: -2.45, rotation: Math.PI / 2, lamp: true, width: 0.42 });
  createDesk(f, { x: -3.3, z: -4.4, rotation: -Math.PI / 2, width: 1.25, depth: 0.58 });
  createWardrobe(f, { x: -3.1, z: -2.5, rotation: -Math.PI / 2, width: 1.65, open: false });
  createArt(f, { x: -7.86, y: 2.0, z: -4.45, w: 1.1, h: 0.85, rotation: Math.PI / 2, variant: 3 });
  createPottedPlant(f, { x: -7.3, z: -1.95, y: 0.04, scale: 0.8, variant: 0, seed: 63 });
  createCurtain(f, { x: -6.2, z: -5.36, width: 0.85, height: 2.8, rotation: 0, mat: M.curtainDark });

  // bath
  createVanity(f, { x: -1.35, z: -5.16, rotation: 0, width: 1.15, depth: 0.45 });
  createToilet(f, { x: -0.42, z: -3.5, rotation: -Math.PI / 2 });
  createShower(f, { x: -1.2, z: -4.35, rotation: -Math.PI / 2, w: 0.95, d: 0.9 });
  createTowelRack(f, { x: -0.28, z: -3.2, rotation: Math.PI / 2 });

  // stair hall
  createPottedPlant(f, { x: -2.25, z: 2.3, y: 0.04, scale: 0.9, variant: 2, seed: 64 });

  // sky terrace – dining / lounging under the pergola (raised 5 cm onto the
  // timber deck, so no legs are buried in the boards)
  const terraceFurniture = makeGroup('l3-terrace-furniture', f);
  terraceFurniture.position.y = 0.05;
  createRug(terraceFurniture, { x: 5.4, z: 0.2, w: 3.8, d: 3.2, mat: M.runner, y: 0.001, fringe: false });
  createOutdoorDaybed(terraceFurniture, { x: 5.4, z: -1.35, rotation: 0, width: 2.0, depth: 1.05 });
  createOutdoorCoffeeTable(terraceFurniture, { x: 5.4, z: 0.35, rotation: 0, w: 1.3, d: 0.7 });
  createOutdoorSofa(terraceFurniture, { x: 6.45, z: 2.3, rotation: -Math.PI / 2, width: 2.4, depth: 0.8 });
  createOutdoorCoffeeTable(terraceFurniture, { x: 4.95, z: 2.35, rotation: Math.PI / 2, w: 1.0, d: 0.65 });
  createLoungeChair(terraceFurniture, { x: 3.75, z: 2.4, rotation: Math.PI / 2 + 0.2, mat: M.fabricSand, frame: M.walnutDark });
  createLoungeChair(terraceFurniture, { x: 5.2, z: 5.05, rotation: Math.PI, mat: M.fabricSand, frame: M.walnutDark });
  createLoungeChair(terraceFurniture, { x: 6.55, z: 5.05, rotation: Math.PI, mat: M.fabricSage, frame: M.walnutDark });
  createSideTable(terraceFurniture, { x: 4.3, z: 5.05, height: 0.43, lamp: false });
  createFireBowl(f, { x: 3.2, z: 5.05, y: 0.05 });
  createPottedPlant(f, { x: 7.0, z: 4.15, y: 0.06, scale: 0.95, variant: 3, seed: 65 });
  createPottedPlant(f, { x: 7.0, z: -4.55, y: 0.06, scale: 0.75, variant: 2, seed: 66 });
  createPottedPlant(f, { x: 2.75, z: 3.2, y: 0.06, scale: 0.8, variant: 3, seed: 67 });
  createPottedPlant(f, { x: 3.0, z: -4.0, y: 0.06, scale: 0.75, variant: 2, seed: 68 });
  createStringLights(f, { points: [[3.15, 2.85, -3.1], [5.4, 2.85, -1.6], [7.6, 2.85, -3.1], [7.6, 2.85, 1.0], [5.4, 2.85, 2.6], [7.6, 2.85, 4.8]], bulbEvery: 4, sag: 0.3 });
  createPendant(f, { x: 5.35, z: 2.7, top: 2.9, drop: 0.3, scale: 0.55, style: 2 });
}

export function buildInteriors(levels) {
  furnishLevel1(levels[1]);
  furnishLevel2(levels[2]);
  furnishLevel3(levels[3]);
  return levels;
}

