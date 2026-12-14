import { THREE, addBox, addCyl, addSphere, addCone, addLathe, makeGroup, seededRandom, TAU } from './utils.js';
import { M } from './materials.js';

const icoGeo = new THREE.IcosahedronGeometry(1, 1);
const icoLow = new THREE.IcosahedronGeometry(1, 0);

/**
 * A slightly cupped, ovate leaf instead of the old flat circle.  The extra
 * silhouette and centre crease reads much better in close exterior views,
 * while sharing one small geometry across every leaf in the scene.
 */
function makeLeafGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.5);
  shape.bezierCurveTo(-0.09, -0.47, -0.25, -0.24, -0.235, 0.02);
  shape.bezierCurveTo(-0.22, 0.25, -0.11, 0.43, 0, 0.5);
  shape.bezierCurveTo(0.11, 0.43, 0.22, 0.25, 0.235, 0.02);
  shape.bezierCurveTo(0.25, -0.24, 0.09, -0.47, 0, -0.5);
  const geo = new THREE.ShapeGeometry(shape, 7);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const t = y + 0.5;
    const cup = Math.sin(Math.PI * t);
    pos.setZ(i, 0.018 * Math.sin(t * Math.PI * 2) + 0.035 * cup * (1 - Math.min(1, Math.abs(x) / 0.24)));
  }
  geo.computeVertexNormals();
  return geo;
}

/** A tapered, arcing blade for ornamental grasses and reeds. */
function makeBladeGeometry() {
  const geo = new THREE.PlaneGeometry(1, 1, 1, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const t = pos.getY(i) + 0.5;
    pos.setX(i, pos.getX(i) * (0.92 - t * 0.84));
    pos.setY(i, t);
    pos.setZ(i, 0.2 * t * t);
  }
  geo.computeVertexNormals();
  return geo;
}

/** A five-lobed maple silhouette, clearly readable in close exterior shots. */
function makeMapleGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.5);
  shape.lineTo(-0.06, -0.28);
  shape.lineTo(-0.3, -0.34);
  shape.lineTo(-0.18, -0.1);
  shape.lineTo(-0.46, 0);
  shape.lineTo(-0.2, 0.12);
  shape.lineTo(-0.26, 0.4);
  shape.lineTo(-0.06, 0.26);
  shape.lineTo(0, 0.52);
  shape.lineTo(0.06, 0.26);
  shape.lineTo(0.26, 0.4);
  shape.lineTo(0.2, 0.12);
  shape.lineTo(0.46, 0);
  shape.lineTo(0.18, -0.1);
  shape.lineTo(0.3, -0.34);
  shape.lineTo(0.06, -0.28);
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape, 4);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, 0.02 * Math.max(0, 1 - Math.abs(x) / 0.4) * Math.max(0, y + 0.4));
  }
  geo.computeVertexNormals();
  return geo;
}

const leafGeo = makeLeafGeometry();
const mapleLeafGeo = makeMapleGeometry();
const bladeGeo = makeBladeGeometry();

function leafMesh(parent, mat, length, x, y, z, rx = 0, ry = 0, rz = 0, cast = true, width = 1.08) {
  const mesh = new THREE.Mesh(leafGeo, mat);
  mesh.scale.set(length * width, length, 1);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/** Five-petal flower head used on shrubs and in the cutting garden. */
function flowerHead(parent, x, y, z, size, mat, rand) {
  const g = makeGroup('flower-head', parent);
  g.position.set(x, y, z);
  g.rotation.set(-0.28 + rand() * 0.5, rand() * TAU, -0.15 + rand() * 0.3);
  addSphere(g, M.brass, size * 0.11, 0, 0.012, 0, { cast: false, widthSegments: 6, heightSegments: 4 });
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * TAU;
    leafMesh(
      g,
      mat,
      size,
      Math.cos(a) * size * 0.34,
      0,
      Math.sin(a) * size * 0.34,
      -Math.PI / 2,
      a,
      0,
      false,
      0.72,
    );
  }
  return g;
}

/** A visible twiglet with a few attached leaves, for finer shrub/tree edges. */
function leafyTwig(parent, start, dir, length, count, matA, matB, rand, leafLength, width = 0.78) {
  const d = dir.clone().normalize();
  const end = start.clone().addScaledVector(d, length);
  cylinderBetween(parent, M.bamboo, 0.006, 0.0025, start, end, 3, false);
  for (let i = 0; i < count; i += 1) {
    const t = 0.24 + (i + 1) / (count + 1) * 0.7;
    const p = start.clone().lerp(end, t);
    const a = rand() * TAU;
    const len = leafLength * (0.72 + rand() * 0.55);
    leafMesh(
      parent,
      i % 2 ? matB : matA,
      len,
      p.x + Math.cos(a) * len * 0.22,
      p.y + (rand() - 0.5) * len * 0.3,
      p.z + Math.sin(a) * len * 0.22,
      (rand() - 0.5) * 1.1,
      a,
      (rand() - 0.5) * 0.7,
      false,
      width,
    );
  }
}

function mapleLeafMesh(parent, mat, length, x, y, z, rx = 0, ry = 0, rz = 0, cast = false, width = 0.95) {
  const mesh = new THREE.Mesh(mapleLeafGeo, mat);
  mesh.scale.set(length * width, length, 1);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function mapleTwig(parent, start, dir, length, count, matA, matB, rand, leafLength) {
  const d = dir.clone().normalize();
  const end = start.clone().addScaledVector(d, length);
  cylinderBetween(parent, M.bamboo, 0.0055, 0.002, start, end, 3, false);
  for (let i = 0; i < count; i += 1) {
    const t = 0.16 + (i + 1) / (count + 1) * 0.82;
    const p = start.clone().lerp(end, t);
    const a = rand() * TAU;
    const len = leafLength * (0.75 + rand() * 0.5);
    mapleLeafMesh(
      parent,
      i % 2 ? matB : matA,
      len,
      p.x + Math.cos(a) * len * 0.24,
      p.y + (rand() - 0.5) * len * 0.35,
      p.z + Math.sin(a) * len * 0.24,
      (rand() - 0.5) * 1.0,
      a,
      (rand() - 0.5) * 0.8,
      false,
    );
  }
}

export function cylinderBetween(parent, mat, r1, r2, p1, p2, seg = 6, cast = true) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r2, r1, len, seg);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(p1).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function foliageCluster(parent, mat, x, y, z, sx, sy, sz, ry = 0, low = false, cast = true) {
  const mesh = new THREE.Mesh(low ? icoLow : icoGeo, mat);
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  mesh.rotation.y = ry;
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/* Japanese-style pine, the signature tree of the courtyard. */
export function createPine(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, scale = 1, rotation = 0, seed = 10, variant = 0,
  } = opts;
  const rand = seededRandom(seed);
  const g = makeGroup('pine', parent);
  g.position.set(x, y, z);
  g.rotation.y = rotation;
  g.scale.setScalar(scale);

  const trunkH = 4.6 + variant * 0.4;
  const bend = (rand() - 0.5) * 0.5;
  const base = new THREE.Vector3(0, 0, 0);
  const mid = new THREE.Vector3(bend * 0.7, trunkH * 0.48, 0.08);
  const top = new THREE.Vector3(bend, trunkH * 0.86, 0.18);
  cylinderBetween(g, M.trunk, 0.21, 0.13, base, mid, 9);
  cylinderBetween(g, M.trunk, 0.13, 0.055, mid, top, 7);
  // a second, lower fork keeps the silhouette from reading as a pole
  const forkA = new THREE.Vector3(bend * 0.3, trunkH * 0.38, 0.02);
  const forkB = new THREE.Vector3(bend * 0.4 + 0.005, trunkH * 0.58, 0.11);
  cylinderBetween(g, M.trunk, 0.075, 0.035, forkA, forkB, 5, false);

  // exposed roots
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * TAU + 0.2;
    cylinderBetween(
      g,
      M.trunk,
      0.075,
      0.022,
      new THREE.Vector3(0, 0.06, 0),
      new THREE.Vector3(Math.cos(a) * (0.55 + rand() * 0.3), 0.018, Math.sin(a) * (0.55 + rand() * 0.3)),
      5,
      false,
    );
  }

  const tiers = [
    { h: 1.55, r: 1.7, n: 3, spread: 0.85, size: 0.5 },
    { h: 2.15, r: 1.35, n: 3, spread: 0.72, size: 0.44 },
    { h: 2.72, r: 1.0, n: 3, spread: 0.62, size: 0.4 },
    { h: 3.28, r: 0.68, n: 2, spread: 0.5, size: 0.34 },
    { h: 3.75, r: 0.38, n: 1, spread: 0.3, size: 0.28 },
  ];
  tiers.forEach((tier, ti) => {
    const origin = new THREE.Vector3(bend * (tier.h / trunkH), tier.h, 0.05);
    for (let i = 0; i < tier.n; i += 1) {
      const a = (i / tier.n) * TAU + ti * 1.8 + rand() * 0.5;
      const r = tier.r * (0.55 + rand() * 0.45);
      const p = new THREE.Vector3(Math.cos(a) * r, tier.h + (rand() - 0.5) * 0.16, Math.sin(a) * r * 0.72);
      cylinderBetween(g, M.trunk, 0.05, 0.018, origin, p, 4, false);
      const padMat = ti < 2 ? M.leafDark : M.leaf;
      foliageCluster(
        g,
        padMat,
        p.x, p.y + 0.04, p.z,
        tier.size * (0.84 + rand() * 0.25),
        tier.size * 0.23,
        tier.size * (0.66 + rand() * 0.24),
        rand() * TAU,
        true,
      );
      // small overlapping lobes break the clean edge of the flat pine pad
      for (let l = 0; l < 2; l += 1) {
        const la = rand() * TAU;
        const lr = tier.size * (0.24 + rand() * 0.34);
        foliageCluster(
          g,
          l ? M.leaf : padMat,
          p.x + Math.cos(la) * lr,
          p.y + (rand() - 0.35) * 0.16,
          p.z + Math.sin(la) * lr * 0.8,
          tier.size * (0.36 + rand() * 0.22),
          tier.size * (0.12 + rand() * 0.08),
          tier.size * (0.3 + rand() * 0.18),
          rand() * TAU,
          true,
          false,
        );
      }
      // two satellite pads, each on a visible short twig
      const sats = ti < 4 ? 2 : 1;
      for (let s = 0; s < sats; s += 1) {
        const sa = rand() * TAU;
        const q = new THREE.Vector3(
          p.x + Math.cos(sa) * (0.18 + rand() * 0.17),
          p.y + 0.02 + (rand() - 0.5) * 0.12,
          p.z + Math.sin(sa) * (0.15 + rand() * 0.14),
        );
        cylinderBetween(g, M.trunk, 0.022, 0.007, p, q, 3, false);
        foliageCluster(
          g,
          s % 2 ? M.leaf : M.leafDark,
          q.x, q.y, q.z,
          tier.size * (0.48 + rand() * 0.22),
          tier.size * (0.13 + rand() * 0.05),
          tier.size * (0.38 + rand() * 0.18),
          rand() * TAU,
          s === 0,
          false,
        );
      }
      // pale new needles at the crown of each pad
      if (ti < 3) {
        foliageCluster(
          g,
          M.leafLight,
          p.x + (rand() - 0.5) * 0.22,
          p.y + 0.13,
          p.z + (rand() - 0.5) * 0.18,
          tier.size * 0.48,
          tier.size * 0.12,
          tier.size * 0.3,
          rand() * TAU,
          false,
          false,
        );
      }
      // a fringe of needle sprays catches the light around each pad
      for (let n = 0; n < 5; n += 1) {
        const na = (n / 5) * TAU + rand() * 0.5;
        const nr = tier.size * (0.52 + rand() * 0.45);
        addCone(
          g,
          n % 2 ? M.leafDark : M.leaf,
          0.035 + rand() * 0.018,
          0.2 + rand() * 0.14,
          4,
          p.x + Math.cos(na) * nr,
          p.y + (n % 2 ? 0 : 0.03),
          p.z + Math.sin(na) * nr * 0.7,
          { rx: (rand() - 0.5) * 0.9, rz: (rand() - 0.5) * 0.9, cast: false },
        );
      }
      for (let n = 0; n < 3; n += 1) {
        const na = rand() * TAU;
        leafMesh(
          g,
          n ? M.leafDark : M.leafLight,
          0.2 + rand() * 0.12,
          p.x + Math.cos(na) * tier.size * 0.55,
          p.y + 0.03,
          p.z + Math.sin(na) * tier.size * 0.42,
          (rand() - 0.5) * 1.2,
          na,
          (rand() - 0.5) * 0.9,
          false,
          0.18,
        );
      }
    }
  });

  // a young crown at the top
  foliageCluster(g, M.leaf, top.x, top.y + 0.12, top.z, 0.28, 0.1, 0.22, rand() * TAU, false, true);
  for (let i = 0; i < 3; i += 1) {
    const a = rand() * TAU;
    addCone(g, M.leafDark, 0.035, 0.22, 4, top.x + Math.cos(a) * 0.1, top.y + 0.14, top.z + Math.sin(a) * 0.08, {
      rx: (rand() - 0.5) * 0.8,
      rz: (rand() - 0.5) * 0.8,
      cast: false,
    });
  }

  // pine-needle litter keeps the base from looking like a plastic trunk
  for (let i = 0; i < 14; i += 1) {
    const a = rand() * TAU;
    const r = 0.4 + rand() * 1.35;
    leafMesh(g, i % 3 ? M.leafRust : M.leafAutumn, 0.12 + rand() * 0.1, Math.cos(a) * r, 0.012, Math.sin(a) * r, -Math.PI / 2, rand() * TAU, 0, false, 0.18);
  }

  // mossy stones at the base
  for (let i = 0; i < 3; i += 1) {
    const a = rand() * TAU;
    addSphere(g, i % 2 ? M.stoneRock : M.moss, 0.2 + rand() * 0.1, Math.cos(a) * 0.75, 0.05, Math.sin(a) * 0.7, {
      scale: { x: 1.5, y: 0.45, z: 1 },
      ry: rand() * TAU,
      cast: false,
    });
  }
  return g;
}

/* Maple / Chinese sweetgum for a note of warm colour. */
export function createMaple(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, scale = 1, seed = 22, rotation = 0,
  } = opts;
  const rand = seededRandom(seed);
  const g = makeGroup('maple', parent);
  g.position.set(x, y, z);
  g.rotation.y = rotation;
  g.scale.setScalar(scale);

  const trunkPts = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.1, 1.0, 0),
    new THREE.Vector3(-0.1, 2.1, 0.1),
    new THREE.Vector3(0.3, 3.0, 0.05),
  ];
  for (let i = 0; i < trunkPts.length - 1; i += 1) {
    cylinderBetween(g, M.trunk, 0.22 - i * 0.05, 0.17 - i * 0.045, trunkPts[i], trunkPts[i + 1], 7);
  }
  // a slightly forked leader and a denser, layered canopy
  const leader = new THREE.Vector3(0.16, 3.7, 0.04);
  cylinderBetween(g, M.trunk, 0.06, 0.022, trunkPts[3], leader, 5, false);
  const branchCount = 9;
  for (let i = 0; i < branchCount; i += 1) {
    const a = (i / branchCount) * TAU + rand() * 0.45;
    const start = trunkPts[1].clone().lerp(trunkPts[3], 0.3 + rand() * 0.6);
    const reach = 1.15 + rand() * 1.45;
    const tip = new THREE.Vector3(
      Math.cos(a) * reach,
      2.7 + rand() * 1.6,
      Math.sin(a) * reach * 0.82,
    );
    cylinderBetween(g, M.trunk, 0.085, 0.028, start, tip, 6);

    const subTips = [tip];
    for (let s = 0; s < 2; s += 1) {
      const sa = a + (s ? 0.62 : -0.58) + (rand() - 0.5) * 0.25;
      const sub = tip.clone().add(new THREE.Vector3(
        Math.cos(sa) * (0.35 + rand() * 0.38),
        0.16 + rand() * 0.28,
        Math.sin(sa) * (0.28 + rand() * 0.34),
      ));
      cylinderBetween(g, M.trunk, 0.03, 0.011, tip, sub, 4, false);
      subTips.push(sub);
    }

    subTips.forEach((q, si) => {
      const rust = i % 3 === 0 || si === 2;
      const mat = rust ? M.leafRust : (i % 2 ? M.leafAutumn : M.leaf);
      // Three twigs per tip, each carrying six large five-lobed leaves.  The
      // canopy is therefore made of real foliage rather than flat green discs.
      for (let t = 0; t < 3; t += 1) {
        const ta = a + (t - 1) * 0.85 + (rand() - 0.5) * 0.4;
        const dir = new THREE.Vector3(
          Math.cos(ta) * (0.55 + rand() * 0.35),
          0.22 + rand() * 0.5,
          Math.sin(ta) * (0.48 + rand() * 0.32),
        );
        mapleTwig(
          g,
          q,
          dir,
          0.52 + rand() * 0.34,
          6,
          mat,
          t % 2 ? M.leafAutumn : M.leafRust,
          rand,
          0.2 + rand() * 0.08,
        );
      }
    });
    // one loose twig reaches below the main canopy
    if (i % 3 === 0) {
      mapleTwig(g, tip, new THREE.Vector3(Math.cos(a) * 0.7, -0.2, Math.sin(a) * 0.6), 0.58, 5, M.leafRust, M.leafAutumn, rand, 0.19);
    }
  }

  // crown twigs keep the top from looking bald
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * TAU + rand() * 0.4;
    mapleTwig(g, leader, new THREE.Vector3(Math.cos(a) * 0.55, 0.45 + rand() * 0.35, Math.sin(a) * 0.5), 0.55, 5, M.leafRust, M.leafAutumn, rand, 0.19);
  }

  // fallen leaves under the canopy
  for (let i = 0; i < 22; i += 1) {
    const a = rand() * TAU;
    const r = 0.9 + rand() * 2.35;
    mapleLeafMesh(
      g,
      i % 3 ? (i % 2 ? M.leafRust : M.leafAutumn) : M.leaf,
      0.17 + rand() * 0.1,
      Math.cos(a) * r,
      0.014,
      Math.sin(a) * r,
      -Math.PI / 2,
      rand() * TAU,
      (rand() - 0.5) * 0.2,
    );
  }
  return g;
}

/* Bamboo grove along the west wall. */
export function createBamboo(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, count = 9, spread = 2.2, height = 4.2, seed = 33,
  } = opts;
  const rand = seededRandom(seed);
  const g = makeGroup('bamboo', parent);
  g.position.set(x, y, z);
  for (let i = 0; i < count; i += 1) {
    const bx = (rand() - 0.5) * spread;
    const bz = (rand() - 0.5) * spread * 0.85;
    const h = height * (0.65 + rand() * 0.55);
    const leanX = (rand() - 0.5) * 0.5;
    const leanZ = (rand() - 0.5) * 0.5;
    const pivot = new THREE.Group();
    pivot.position.set(bx, 0, bz);
    pivot.rotation.z = leanX * 0.1;
    pivot.rotation.x = leanZ * 0.1;
    g.add(pivot);
    addCyl(pivot, M.bamboo, 0.026, 0.04, h, 6, 0, h / 2, 0);
    const nodeCount = Math.floor(h / 0.62);
    for (let n = 0; n < nodeCount; n += 1) {
      addCyl(pivot, M.trunkLight, 0.048, 0.048, 0.018, 6, 0, n * 0.62 + 0.2, 0, { cast: false });
    }

    // three whorls of short branches with proper bamboo leaf fans
    for (const level of [0.56, 0.72, 0.86]) {
      const branchCount = level > 0.7 ? 2 : 1;
      for (let b = 0; b < branchCount; b += 1) {
        const by = h * level + (rand() - 0.5) * 0.22;
        const a = rand() * TAU;
        const reach = 0.32 + rand() * 0.45;
        const from = new THREE.Vector3(Math.cos(a) * 0.04, by, Math.sin(a) * 0.04);
        const to = new THREE.Vector3(
          Math.cos(a) * (reach + 0.1),
          by + 0.08 + rand() * 0.2,
          Math.sin(a) * (reach + 0.1),
        );
        cylinderBetween(pivot, M.bamboo, 0.009, 0.0035, from, to, 3, false);
        const fan = level > 0.8 ? 5 : 3;
        for (let l = 0; l < fan; l += 1) {
          const la = a + (l - (fan - 1) / 2) * 0.5 + (rand() - 0.5) * 0.2;
          const len = 0.28 + rand() * 0.16;
          const px = to.x + Math.cos(la) * (0.05 + rand() * 0.06);
          const pz = to.z + Math.sin(la) * (0.05 + rand() * 0.06);
          leafMesh(
            pivot,
            l % 3 === 0 ? M.leafLight : M.bambooLeaf,
            len,
            px,
            to.y + (rand() - 0.5) * 0.12,
            pz,
            0.45 + (rand() - 0.5) * 1.1,
            la,
            (rand() - 0.5) * 0.75,
            false,
            0.24,
          );
        }
      }
    }
    // a loose crown of leaves at the top
    for (let l = 0; l < 6; l += 1) {
      const a = rand() * TAU;
      const rr = 0.08 + rand() * 0.22;
      leafMesh(
        pivot,
        l % 2 ? M.bambooLeaf : M.leafLight,
        0.3 + rand() * 0.2,
        Math.cos(a) * rr,
        h - 0.1 - rand() * 0.35,
        Math.sin(a) * rr,
        (rand() - 0.5) * 1.1,
        a,
        (rand() - 0.5) * 0.7,
        false,
        0.24,
      );
    }
  }
  // a couple of fresh shoots at the base
  for (let i = 0; i < 2; i += 1) {
    const a = rand() * TAU;
    const sx = Math.cos(a) * (0.25 + rand() * 0.35);
    const sz = Math.sin(a) * (0.25 + rand() * 0.35);
    addCyl(g, M.bamboo, 0.018, 0.027, 0.42 + rand() * 0.24, 5, sx, 0.22, sz);
    addCone(g, M.leafLight, 0.03, 0.1, 5, sx, 0.47, sz, { cast: false });
  }
  return g;
}

export function createShrub(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, scale = 1, seed = 44, autumn = false, flower = false, spread = 1,
  } = opts;
  const rand = seededRandom(seed);
  const g = makeGroup('shrub', parent);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  const mats = autumn
    ? [M.leafRust, M.leafAutumn, M.leaf]
    : [M.leaf, M.leafDark, M.leafLight];
  const base = new THREE.Vector3(0, 0, 0);

  // A multi-stemmed shrub instead of a pile of free-floating blobs. Each stem
  // forks twice, and every tip carries both a massing pad and finer leaf twigs.
  const stems = 3 + Math.floor(rand() * 2);
  for (let s = 0; s < stems; s += 1) {
    const a = (s / stems) * TAU + (rand() - 0.5) * 0.6;
    const fork = new THREE.Vector3(
      Math.cos(a) * 0.13 * spread,
      0.34 + rand() * 0.18,
      Math.sin(a) * 0.12 * spread,
    );
    const stemMat = s === 0 ? M.trunk : M.trunkLight;
    cylinderBetween(g, stemMat, 0.018, 0.007, base, fork, 4, false);

    for (let b = 0; b < 2; b += 1) {
      const ba = a + (b ? 0.65 : -0.6) + (rand() - 0.5) * 0.25;
      const tip = fork.clone().add(new THREE.Vector3(
        Math.cos(ba) * (0.24 + rand() * 0.15) * spread,
        0.26 + rand() * 0.18,
        Math.sin(ba) * (0.22 + rand() * 0.14) * spread,
      ));
      cylinderBetween(g, M.bamboo, 0.008, 0.003, fork, tip, 3, false);
      const mat = mats[(s + b) % mats.length];
      foliageCluster(
        g, mat, tip.x, tip.y, tip.z,
        0.2 + rand() * 0.1,
        0.13 + rand() * 0.07,
        0.19 + rand() * 0.09,
        rand() * TAU,
        b === 0,
        true,
      );
      if (b === 0) {
        foliageCluster(
          g, M.leafLight,
          tip.x + (rand() - 0.5) * 0.16,
          tip.y + 0.03,
          tip.z + (rand() - 0.5) * 0.14,
          0.13 + rand() * 0.06,
          0.07,
          0.12 + rand() * 0.05,
          rand() * TAU,
          false,
          false,
        );
      }
      leafyTwig(
        g,
        tip,
        new THREE.Vector3(tip.x - fork.x, 0.32, tip.z - fork.z),
        0.25 + rand() * 0.18,
        3,
        mat,
        mats[(s + b + 1) % mats.length],
        rand,
        0.11 + rand() * 0.06,
        0.8,
      );
    }

    // centre pad closes the crown
    foliageCluster(
      g,
      mats[s % mats.length],
      fork.x,
      fork.y + 0.16,
      fork.z,
      0.19 + rand() * 0.08,
      0.13,
      0.17 + rand() * 0.06,
      rand() * TAU,
      s % 2 === 0,
      s < 2,
    );
  }

  // fine sprays break the silhouette at the edges
  for (let i = 0; i < 5; i += 1) {
    const a = rand() * TAU;
    const st = new THREE.Vector3(
      Math.cos(a) * 0.12 * spread,
      0.24 + rand() * 0.26,
      Math.sin(a) * 0.11 * spread,
    );
    leafyTwig(
      g,
      st,
      new THREE.Vector3(Math.cos(a) * 1.1, 0.55 + rand() * 0.3, Math.sin(a) * 1.0),
      0.28 + rand() * 0.18,
      3,
      mats[i % mats.length],
      M.leafLight,
      rand,
      0.1 + rand() * 0.05,
      0.78,
    );
  }

  if (flower) {
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * TAU + rand() * 0.4;
      const st = new THREE.Vector3(
        Math.cos(a) * 0.08 * spread,
        0.18 + rand() * 0.15,
        Math.sin(a) * 0.07 * spread,
      );
      const top = new THREE.Vector3(
        Math.cos(a) * (0.26 + rand() * 0.14) * spread,
        0.62 + rand() * 0.22,
        Math.sin(a) * (0.24 + rand() * 0.12) * spread,
      );
      cylinderBetween(g, M.bamboo, 0.005, 0.002, st, top, 3, false);
      flowerHead(
        g,
        top.x,
        top.y,
        top.z,
        0.045 + rand() * 0.02,
        i % 3 === 0 ? M.flowerPink : M.flowerWhite,
        rand,
      );
    }
  }

  // a few fallen petals/leaves on the ground plane
  for (let i = 0; i < 4; i += 1) {
    const a = rand() * TAU;
    const r = 0.25 + rand() * 0.4;
    leafMesh(
      g,
      i % 2 ? M.leafRust : M.leafLight,
      0.08 + rand() * 0.04,
      Math.cos(a) * r,
      0.006,
      Math.sin(a) * r,
      -Math.PI / 2,
      rand() * TAU,
      0,
      false,
      0.7,
    );
  }
  return g;
}

export function createOrnamentalGrass(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, scale = 1, seed = 55,
  } = opts;
  const rand = seededRandom(seed);
  const g = makeGroup('grass', parent);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);

  const bladeMats = [M.leafLight, M.leaf, M.leafLight];
  for (let i = 0; i < 30; i += 1) {
    const a = rand() * TAU;
    const r = rand() * 0.18;
    const h = 0.45 + rand() * 0.65;
    const blade = new THREE.Mesh(bladeGeo, bladeMats[i % bladeMats.length]);
    blade.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    blade.scale.set(0.045 + rand() * 0.025, h, 1);
    blade.rotation.set((rand() - 0.5) * 0.32, a + (rand() - 0.5) * 0.8, (rand() - 0.5) * 0.32);
    blade.castShadow = false;
    blade.receiveShadow = true;
    g.add(blade);
  }

  // thin seed stalks give the clump a distinctive late-summer silhouette
  for (let i = 0; i < 4; i += 1) {
    const a = rand() * TAU;
    const h = 0.82 + rand() * 0.28;
    const base = new THREE.Vector3(Math.cos(a) * 0.05, 0.02, Math.sin(a) * 0.05);
    const top = new THREE.Vector3(Math.cos(a) * (0.12 + rand() * 0.1), h, Math.sin(a) * (0.1 + rand() * 0.1));
    cylinderBetween(g, M.bamboo, 0.006, 0.003, base, top, 3, false);
    addSphere(g, M.leafAutumn, 0.018, top.x, top.y, top.z, {
      scale: { x: 0.8, y: 2.6, z: 0.8 },
      cast: false,
      widthSegments: 5,
      heightSegments: 4,
    });
  }
  return g;
}

export function createPottedPlant(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, scale = 1, variant = 0, seed = 66,
  } = opts;
  const rand = seededRandom(seed + variant);
  const g = makeGroup('potted-plant', parent);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  const potMat = [M.ceramicWhite, M.ceramicBlack, M.terracotta, M.ceramicCeladon][variant % 4];
  const potH = 0.34 + (variant % 3) * 0.06;
  const potR = 0.19 + (variant % 2) * 0.03;
  const saucerH = 0.024;

  // saucer + hand-thrown pot with a real recessed lip
  addCyl(g, potMat, potR * 1.16, potR * 1.18, saucerH, 18, 0, saucerH * 0.5, 0, { cast: false });
  addLathe(g, potMat, [
    new THREE.Vector2(0.012, 0),
    new THREE.Vector2(potR * 0.72, 0),
    new THREE.Vector2(potR * 0.99, potH * 0.24),
    new THREE.Vector2(potR * 0.91, potH * 0.86),
    new THREE.Vector2(potR * 1.04, potH),
    new THREE.Vector2(potR * 0.95, potH * 0.995),
    new THREE.Vector2(potR * 0.83, potH * 0.9),
    new THREE.Vector2(0.012, potH * 0.84),
  ], 18, 0, saucerH, 0);
  const soilCenter = saucerH + potH * 0.87;
  const soilTop = soilCenter + 0.011;
  addCyl(g, M.soil, potR * 0.79, potR * 0.79, 0.022, 14, 0, soilCenter, 0, { cast: false });

  if (variant % 4 === 0) {
    // broadleaf fig: a branching trunk with large, alternate leaves
    const trunkBase = new THREE.Vector3(0.02, soilTop, 0.02);
    const trunkTop = new THREE.Vector3(-0.02, soilTop + 0.92 + rand() * 0.14, 0.03);
    cylinderBetween(g, M.trunk, 0.028, 0.015, trunkBase, trunkTop, 6, false);
    for (let b = 0; b < 3; b += 1) {
      const t = 0.42 + b * 0.18;
      const p = trunkBase.clone().lerp(trunkTop, t);
      const a = (b / 3) * TAU + rand() * 0.7;
      const reach = 0.25 + rand() * 0.14;
      const end = p.clone().add(new THREE.Vector3(Math.cos(a) * reach, 0.14 + rand() * 0.14, Math.sin(a) * reach * 0.8));
      cylinderBetween(g, M.trunkLight, 0.011, 0.005, p, end, 4, false);
      for (let l = 0; l < 3; l += 1) {
        const la = a + (l - 1) * 0.52 + (rand() - 0.5) * 0.2;
        const len = 0.23 + rand() * 0.13;
        const leafDir = new THREE.Vector3(Math.cos(la), 0.2 + rand() * 0.28, Math.sin(la)).normalize();
        const attach = end.clone().addScaledVector(leafDir, 0.02);
        cylinderBetween(g, M.bamboo, 0.004, 0.002, attach, attach.clone().addScaledVector(leafDir, len * 0.32), 3, false);
        leafMesh(
          g,
          l % 2 ? M.leafDark : M.leaf,
          len,
          attach.x + leafDir.x * len * 0.48,
          attach.y + leafDir.y * len * 0.48,
          attach.z + leafDir.z * len * 0.48,
          (rand() - 0.5) * 1.0,
          la,
          (rand() - 0.5) * 0.9,
          false,
          1.08,
        );
      }
    }
    for (let l = 0; l < 3; l += 1) {
      const a = (l / 3) * TAU + rand() * 0.4;
      const len = 0.24 + rand() * 0.1;
      leafMesh(g, l === 0 ? M.leafLight : M.leafDark, len, trunkTop.x + Math.cos(a) * 0.09, trunkTop.y + 0.08, trunkTop.z + Math.sin(a) * 0.08, (rand() - 0.5) * 0.7, a, (rand() - 0.5) * 0.5, false, 1.02);
    }
  } else if (variant % 4 === 1) {
    // arching palm / reed with paired leaflets along each rachis
    const fronds = 6;
    for (let f = 0; f < fronds; f += 1) {
      const a = (f / fronds) * TAU + rand() * 0.35;
      const p1 = new THREE.Vector3(Math.cos(a) * 0.13, soilTop + 0.38, Math.sin(a) * 0.13);
      const p2 = new THREE.Vector3(Math.cos(a) * 0.42, soilTop + 0.78, Math.sin(a) * 0.42);
      const p3 = new THREE.Vector3(Math.cos(a) * 0.55, soilTop + 0.98, Math.sin(a) * 0.55);
      const root = new THREE.Vector3(0, soilTop, 0);
      cylinderBetween(g, M.bamboo, 0.009, 0.005, root, p1, 4, false);
      cylinderBetween(g, M.bamboo, 0.006, 0.003, p1, p2, 3, false);
      cylinderBetween(g, M.bamboo, 0.004, 0.002, p2, p3, 3, false);
      for (let l = 0; l < 5; l += 1) {
        const t = 0.12 + (l / 4) * 0.82;
        const p = p1.clone().lerp(p3, t);
        for (const side of [-1, 1]) {
          const outward = new THREE.Vector3(-Math.sin(a) * side, 0.22 + rand() * 0.2, Math.cos(a) * side).normalize();
          const len = 0.16 + rand() * 0.09;
          const attach = p.clone().addScaledVector(outward, 0.018);
          cylinderBetween(g, M.bamboo, 0.0025, 0.001, attach, attach.clone().addScaledVector(outward, len * 0.35), 3, false);
          leafMesh(
            g,
            l % 2 ? M.leafLight : M.leaf,
            len,
            attach.x + outward.x * len * 0.46,
            attach.y + outward.y * len * 0.46,
            attach.z + outward.z * len * 0.46,
            0.22 + (rand() - 0.5) * 0.6,
            a + side * 0.9,
            0.25 + (rand() - 0.5) * 0.5,
            false,
            0.4,
          );
        }
      }
      for (let l = 0; l < 2; l += 1) {
        const len = 0.2 + rand() * 0.1;
        leafMesh(g, l ? M.leaf : M.leafLight, len, p3.x + (rand() - 0.5) * 0.08, p3.y + 0.04, p3.z + (rand() - 0.5) * 0.08, 0.2, a + l * 0.7, 0.15, false, 0.38);
      }
    }
  } else if (variant % 4 === 2) {
    // clipped standard topiary: a clear little trunk and a finely broken crown
    const trunkBase = new THREE.Vector3(0, soilTop, 0);
    const trunkTop = new THREE.Vector3(0.02, soilTop + 0.5, 0.02);
    cylinderBetween(g, M.trunk, 0.024, 0.013, trunkBase, trunkTop, 5, false);
    for (let b = 0; b < 5; b += 1) {
      const a = (b / 5) * TAU + 0.4;
      const end = trunkTop.clone().add(new THREE.Vector3(
        Math.cos(a) * (0.17 + rand() * 0.08),
        0.16 + rand() * 0.14,
        Math.sin(a) * (0.16 + rand() * 0.07),
      ));
      cylinderBetween(g, M.trunkLight, 0.009, 0.004, trunkTop, end, 4, false);
      for (let c = 0; c < 2; c += 1) {
        const ca = rand() * TAU;
        foliageCluster(
          g,
          (b + c) % 2 ? M.leafDark : M.leaf,
          end.x + Math.cos(ca) * 0.08,
          end.y + (c ? 0.07 : -0.02),
          end.z + Math.sin(ca) * 0.07,
          0.11 + rand() * 0.05,
          0.09 + rand() * 0.03,
          0.1 + rand() * 0.04,
          rand() * TAU,
          false,
          b < 2,
        );
      }
      leafyTwig(
        g,
        end,
        new THREE.Vector3(end.x - trunkTop.x, 0.38, end.z - trunkTop.z),
        0.2,
        3,
        M.leaf,
        M.leafDark,
        rand,
        0.075,
        0.72,
      );
    }
    // a few extra small clusters fill the round crown without a giant blob
    for (let i = 0; i < 5; i += 1) {
      const a = rand() * TAU;
      const r = 0.07 + rand() * 0.12;
      foliageCluster(
        g,
        i % 2 ? M.leafLight : M.leaf,
        trunkTop.x + Math.cos(a) * r,
        trunkTop.y + 0.22 + (rand() - 0.5) * 0.18,
        trunkTop.z + Math.sin(a) * r,
        0.1 + rand() * 0.04,
        0.08,
        0.09 + rand() * 0.04,
        rand() * TAU,
        false,
        false,
      );
    }
  } else {
    // upright snake-plant rosette, compact enough for a terrace edge
    for (let l = 0; l < 11; l += 1) {
      const a = (l / 11) * TAU + rand() * 0.5;
      const base = new THREE.Vector3(Math.cos(a) * 0.055, soilTop, Math.sin(a) * 0.055);
      const leafGroup = makeGroup('upright-leaf', g);
      leafGroup.position.copy(base);
      leafGroup.rotation.y = a;
      leafGroup.rotation.z = (rand() - 0.5) * 0.42;
      const len = 0.46 + rand() * 0.4;
      const mat = l % 4 === 0 ? M.leafLight : (l % 3 === 0 ? M.leafDark : M.leaf);
      leafMesh(leafGroup, mat, len, 0, len * 0.5, 0, 0, 0, 0, false, 0.62);
    }
    for (let l = 0; l < 3; l += 1) {
      const a = (l / 3) * TAU + 0.8;
      const leafGroup = makeGroup('upright-leaf', g);
      leafGroup.position.set(Math.cos(a) * 0.04, soilTop + 0.05, Math.sin(a) * 0.04);
      leafGroup.rotation.y = a;
      leafGroup.rotation.z = (rand() - 0.5) * 0.2;
      leafMesh(leafGroup, M.leaf, 0.34, 0, 0.17, 0, 0, 0, 0, false, 0.58);
    }
  }

  // soil pebbles and a little moss at the foot of the plant
  for (let i = 0; i < 4; i += 1) {
    const a = rand() * TAU;
    const r = potR * (0.2 + rand() * 0.35);
    addSphere(g, i % 3 === 0 ? M.moss : M.stoneRock, 0.012 + rand() * 0.008, Math.cos(a) * r, soilTop + 0.008, Math.sin(a) * r, {
      scale: { x: 1.5, y: 0.55, z: 1 },
      cast: false,
      widthSegments: 5,
      heightSegments: 4,
    });
  }
  return g;
}

export function createBonsai(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, scale = 1, seed = 77, variant = 0,
  } = opts;
  const rand = seededRandom(seed + variant);
  const g = makeGroup('bonsai', parent);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  addBox(g, M.ceramicBlack, 0.52, 0.11, 0.34, 0, 0.055, 0, { cast: true });
  addBox(g, M.soil, 0.48, 0.03, 0.3, 0, 0.12, 0, { cast: false });
  addCyl(g, M.trunk, 0.045, 0.075, 0.5, 5, 0, 0.35, 0, { rz: 0.25 });
  const tips = [];
  for (let i = 0; i < 3; i += 1) {
    const a = (i / 3) * TAU + rand();
    const tip = new THREE.Vector3(Math.cos(a) * 0.3, 0.55 + i * 0.08, Math.sin(a) * 0.23);
    cylinderBetween(g, M.trunk, 0.035, 0.012, new THREE.Vector3(0.05, 0.38, 0), tip, 4, false);
    tips.push(tip);
  }
  for (let i = 0; i < 5; i += 1) {
    const base = tips[i % tips.length];
    foliageCluster(
      g,
      i % 2 ? M.leaf : M.leafDark,
      base.x + (rand() - 0.5) * 0.22,
      base.y + 0.05 + rand() * 0.12,
      base.z + (rand() - 0.5) * 0.22,
      0.2 + rand() * 0.12,
      0.09,
      0.16 + rand() * 0.08,
      rand() * TAU,
      true,
    );
  }
  addSphere(g, M.moss, 0.12, 0.14, 0.13, 0.06, { scale: { x: 1.2, y: 0.3, z: 0.9 }, cast: false });
  return g;
}

export function createVaseBranch(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, scale = 1, variant = 0, seed = 88,
  } = opts;
  const rand = seededRandom(seed + variant);
  const g = makeGroup('vase-branch', parent);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  const vaseMat = [M.ceramicCeladon, M.ceramicWhite, M.ceramicBlack][variant % 3];
  const vaseH = 0.34 + (variant % 2) * 0.1;
  addLathe(g, vaseMat, [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.11, 0),
    new THREE.Vector2(0.16, 0.08),
    new THREE.Vector2(0.12, 0.24),
    new THREE.Vector2(0.055, vaseH),
    new THREE.Vector2(0.045, vaseH),
    new THREE.Vector2(0.01, vaseH * 0.84),
  ], 16, 0, 0, 0);
  const branches = 3;
  for (let i = 0; i < branches; i += 1) {
    const a = -0.55 + i * 0.55;
    const top = new THREE.Vector3(Math.cos(a) * 0.35, vaseH + 0.6 + rand() * 0.35, Math.sin(a) * 0.2);
    cylinderBetween(g, M.trunk, 0.008, 0.004, new THREE.Vector3(0, vaseH - 0.02, 0), top, 3, false);
    for (let l = 0; l < 4; l += 1) {
      const t = 0.4 + l * 0.16;
      const p = new THREE.Vector3(0, vaseH, 0).lerp(top, t);
      leafMesh(g, M.leaf, 0.1 + rand() * 0.07, p.x + (rand() - 0.5) * 0.16, p.y, p.z + (rand() - 0.5) * 0.16, (rand() - 0.5), rand() * TAU, 0.4, false);
    }
  }
  return g;
}

export function createFlowerBouquet(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, scale = 1, seed = 99, variant = 0,
  } = opts;
  const rand = seededRandom(seed + variant);
  const g = makeGroup('flowers', parent);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  const vaseH = 0.24 + (variant % 2) * 0.07;
  addLathe(g, variant % 2 ? M.ceramicWhite : M.ceramicCeladon, [
    new THREE.Vector2(0.005, 0),
    new THREE.Vector2(0.07, 0),
    new THREE.Vector2(0.09, 0.06),
    new THREE.Vector2(0.06, 0.18),
    new THREE.Vector2(0.045, vaseH),
    new THREE.Vector2(0.01, vaseH * 0.8),
  ], 14);
  for (let i = 0; i < 7; i += 1) {
    const a = (i / 7) * TAU + (rand() - 0.5) * 0.7;
    const r = 0.06 + rand() * 0.17;
    const h = 0.32 + rand() * 0.3;
    const base = new THREE.Vector3(0, vaseH - 0.02, 0);
    const top = new THREE.Vector3(Math.cos(a) * r, vaseH + h, Math.sin(a) * r);
    cylinderBetween(g, M.bamboo, 0.0045, 0.0025, base, top, 3, false);
    flowerHead(g, top.x, top.y, top.z, 0.045 + rand() * 0.018, i % 3 === 0 ? M.flowerPink : M.flowerWhite, rand);
    leafMesh(g, M.leaf, 0.1, top.x * 0.55, vaseH + h * 0.55, top.z * 0.55, 0.7, a, 0.2, false, 0.75);
  }
  return g;
}

/* A large planting bed along the villa base. */
export function createGardenBed(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0.02, width = 3, depth = 1, seed = 111,
  } = opts;
  const rand = seededRandom(seed);
  const g = makeGroup('garden-bed', parent);
  g.position.set(x, y, z);
  addBox(g, M.mulch, width, 0.08, depth, 0, 0.04, 0, { cast: false });
  const count = Math.max(2, Math.floor(width / 0.85));
  for (let i = 0; i < count; i += 1) {
    createShrub(g, {
      x: -width / 2 + 0.45 + (i / Math.max(1, count - 1)) * (width - 0.9) + (rand() - 0.5) * 0.16,
      z: (rand() - 0.5) * depth * 0.4,
      y: 0.08,
      scale: 0.62 + rand() * 0.34,
      seed: seed + i * 7,
      flower: i % 3 === 0,
      autumn: i % 6 === 0,
      spread: 0.9,
    });
  }
  const grassCount = Math.max(1, Math.floor(width / 1.1));
  for (let i = 0; i < grassCount; i += 1) {
    createOrnamentalGrass(g, {
      x: -width / 2 + 0.35 + (i / Math.max(1, grassCount - 1)) * (width - 0.7),
      z: (rand() - 0.5) * depth * 0.25,
      y: 0.08,
      scale: 0.5 + rand() * 0.28,
      seed: seed + 50 + i * 9,
    });
  }
  return g;
}

/**
 * A grounded climbing vine for the pergola posts.  The old version used
 * free-floating shrub blobs at y = 1.5, which read as levitating greenery.
 */
export function createClimbingVine(parent, opts = {}) {
  const {
    x = 0, z = 0, y = 0, height = 2.55, radius = 0.2, turns = 5, seed = 700,
  } = opts;
  const rand = seededRandom(seed);
  const g = makeGroup('climbing-vine', parent);
  g.position.set(x, y, z);

  // square timber planter wrapped around the post foot
  addBox(g, M.charredWood, 0.42, 0.24, 0.42, 0, 0.12, 0);
  addBox(g, M.stoneDark, 0.44, 0.025, 0.44, 0, 0.245, 0, { cast: false });
  addBox(g, M.soil, 0.34, 0.035, 0.34, 0, 0.245, 0, { cast: false });

  const steps = 34;
  let prev = null;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const a = t * TAU * turns + 0.4;
    const p = new THREE.Vector3(
      Math.cos(a) * radius,
      0.24 + t * (height - 0.24),
      Math.sin(a) * radius,
    );
    if (prev) cylinderBetween(g, M.bamboo, 0.014, 0.008, prev, p, 4, false);
    if (i > 2 && i % 2 === 0) {
      const dir = new THREE.Vector3(Math.cos(a), 0.18 + rand() * 0.35, Math.sin(a)).normalize();
      const stemTip = p.clone().addScaledVector(dir, 0.07);
      cylinderBetween(g, M.bamboo, 0.0035, 0.0015, p, stemTip, 3, false);
      for (let l = 0; l < 2; l += 1) {
        const la = a + (l ? 0.7 : -0.6) + (rand() - 0.5) * 0.3;
        const len = 0.12 + rand() * 0.055;
        leafMesh(
          g,
          l ? M.leafLight : M.leaf,
          len,
          stemTip.x + Math.cos(la) * len * 0.26,
          stemTip.y + 0.015,
          stemTip.z + Math.sin(la) * len * 0.26,
          (rand() - 0.5) * 1.1,
          la,
          (rand() - 0.5) * 0.8,
          false,
          0.85,
        );
      }
    }
    prev = p;
  }

  const top = new THREE.Vector3(0, 0.24 + height, 0);
  for (let l = 0; l < 5; l += 1) {
    const a = (l / 5) * TAU + rand() * 0.4;
    leafMesh(g, l % 2 ? M.leaf : M.leafLight, 0.16 + rand() * 0.06, Math.cos(a) * 0.1, top.y + 0.04 + (rand() - 0.5) * 0.08, Math.sin(a) * 0.1, (rand() - 0.5) * 0.8, a, (rand() - 0.5) * 0.6, false, 0.85);
  }
  return g;
}
