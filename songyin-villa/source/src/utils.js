import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export { THREE };

export const TAU = Math.PI * 2;

/* Seeded randomness keeps the landscape identical on every visit. */
export function seededRandom(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function pick(rand, list) {
  return list[Math.floor(rand() * list.length) % list.length];
}

export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function smoothstep(min, max, value) {
  const x = clamp((value - min) / (max - min), 0, 1);
  return x * x * (3 - 2 * x);
}

export function makeGroup(name = 'group', parent = null) {
  const g = new THREE.Group();
  g.name = name;
  if (parent) parent.add(g);
  return g;
}

function applyOptions(mesh, opts = {}) {
  if (opts.name) mesh.name = opts.name;
  mesh.castShadow = opts.cast ?? true;
  mesh.receiveShadow = opts.receive ?? true;
  if (opts.rx) mesh.rotation.x = opts.rx;
  if (opts.ry) mesh.rotation.y = opts.ry;
  if (opts.rz) mesh.rotation.z = opts.rz;
  if (opts.scale) {
    if (typeof opts.scale === 'number') mesh.scale.setScalar(opts.scale);
    else mesh.scale.set(opts.scale.x ?? 1, opts.scale.y ?? 1, opts.scale.z ?? 1);
  }
  if (opts.renderOrder !== undefined) mesh.renderOrder = opts.renderOrder;
  return mesh;
}

const boxCache = new Map();
const roundedCache = new Map();
const cylinderCache = new Map();
const sphereCache = new Map();

function cachedBox(w, h, d) {
  const key = `${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}`;
  if (!boxCache.has(key)) boxCache.set(key, new THREE.BoxGeometry(w, h, d));
  return boxCache.get(key);
}

function cachedRounded(w, h, d, r, seg = 2) {
  const key = `${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}|${r.toFixed(3)}|${seg}`;
  if (!roundedCache.has(key)) {
    roundedCache.set(key, new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2, h / 2, d / 2)));
  }
  return roundedCache.get(key);
}

function cachedCylinder(rt, rb, h, seg) {
  const key = `${rt.toFixed(3)}|${rb.toFixed(3)}|${h.toFixed(3)}|${seg}`;
  if (!cylinderCache.has(key)) cylinderCache.set(key, new THREE.CylinderGeometry(rt, rb, h, seg));
  return cylinderCache.get(key);
}

function cachedSphere(r, ws = 16, hs = 12) {
  const key = `${r.toFixed(3)}|${ws}|${hs}`;
  if (!sphereCache.has(key)) sphereCache.set(key, new THREE.SphereGeometry(r, ws, hs));
  return sphereCache.get(key);
}

export function addBox(parent, mat, w, h, d, x = 0, y = 0, z = 0, opts = {}) {
  const mesh = new THREE.Mesh(cachedBox(w, h, d), mat);
  mesh.position.set(x, y, z);
  applyOptions(mesh, opts);
  parent.add(mesh);
  return mesh;
}

export function addRounded(parent, mat, w, h, d, r, x = 0, y = 0, z = 0, opts = {}) {
  const mesh = new THREE.Mesh(cachedRounded(w, h, d, r), mat);
  mesh.position.set(x, y, z);
  applyOptions(mesh, opts);
  parent.add(mesh);
  return mesh;
}

export function addCyl(parent, mat, rt, rb, h, seg, x = 0, y = 0, z = 0, opts = {}) {
  const mesh = new THREE.Mesh(cachedCylinder(rt, rb, h, seg), mat);
  mesh.position.set(x, y, z);
  applyOptions(mesh, opts);
  parent.add(mesh);
  return mesh;
}

export function addSphere(parent, mat, radius, x = 0, y = 0, z = 0, opts = {}) {
  const mesh = new THREE.Mesh(cachedSphere(radius, opts.widthSegments ?? 16, opts.heightSegments ?? 12), mat);
  mesh.position.set(x, y, z);
  applyOptions(mesh, opts);
  parent.add(mesh);
  return mesh;
}

export function addCone(parent, mat, r, h, seg, x = 0, y = 0, z = 0, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat);
  mesh.position.set(x, y, z);
  applyOptions(mesh, opts);
  parent.add(mesh);
  return mesh;
}

export function addPlane(parent, mat, w, h, x = 0, y = 0, z = 0, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h, opts.segX ?? 1, opts.segY ?? 1), mat);
  mesh.position.set(x, y, z);
  applyOptions(mesh, opts);
  parent.add(mesh);
  return mesh;
}

export function addShape(parent, shape, depth, mat, x = 0, y = 0, z = 0, opts = {}) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: Boolean(opts.bevel),
    bevelSize: opts.bevelSize ?? 0.02,
    bevelThickness: opts.bevelThickness ?? 0.02,
    bevelSegments: 2,
    curveSegments: opts.curveSegments ?? 16,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  applyOptions(mesh, opts);
  parent.add(mesh);
  return mesh;
}

export function addLathe(parent, mat, points, segments, x = 0, y = 0, z = 0, opts = {}) {
  const geo = new THREE.LatheGeometry(points, segments);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  applyOptions(mesh, opts);
  parent.add(mesh);
  return mesh;
}

export function addLineSegments(parent, material, points, opts = {}) {
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.LineSegments(geo, material);
  line.position.set(opts.x ?? 0, opts.y ?? 0, opts.z ?? 0);
  parent.add(line);
  return line;
}

export function makeCanvasTexture(width, height, draw, repeatX = 1, repeatY = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  return tex;
}

export function cloneTexture(tex, repeatX = 1, repeatY = 1, rotation = 0) {
  const t = tex.clone();
  t.needsUpdate = true;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.rotation = rotation;
  return t;
}

export function roundedShapePath(path, x, y, w, h, r) {
  path.moveTo(x + r, y);
  path.lineTo(x + w - r, y);
  path.quadraticCurveTo(x + w, y, x + w, y + r);
  path.lineTo(x + w, y + h - r);
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  path.lineTo(x + r, y + h);
  path.quadraticCurveTo(x, y + h, x, y + h - r);
  path.lineTo(x, y + r);
  path.quadraticCurveTo(x, y, x + r, y);
  return path;
}

/* Create a wall with a rectangular door/window aperture. */
export function addWallWithOpening(parent, mat, width, height, thickness, opening, x = 0, y = 0, z = 0, opts = {}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  const { x1 = -0.5, x2 = 0.5, y1 = 0, y2 = 2.2 } = opening;
  const leftW = x1 + width / 2;
  const rightW = width / 2 - x2;
  const topH = height - y2;
  if (leftW > 0.001) addBox(g, mat, leftW, height, thickness, -width / 2 + leftW / 2, 0, 0, opts);
  if (rightW > 0.001) addBox(g, mat, rightW, height, thickness, width / 2 - rightW / 2, 0, 0, opts);
  if (y1 > 0.001) addBox(g, mat, x2 - x1, y1, thickness, (x1 + x2) / 2, -height / 2 + y1 / 2, 0, opts);
  if (topH > 0.001) addBox(g, mat, x2 - x1, topH, thickness, (x1 + x2) / 2, height / 2 - topH / 2, 0, opts);
  return g;
}

function uniqueSorted(values, eps = 0.0001) {
  const out = [];
  [...values].sort((a, b) => a - b).forEach((v) => {
    if (!out.length || Math.abs(v - out[out.length - 1]) > eps) out.push(v);
  });
  return out;
}

function cellIsHole(cx, cz, holes) {
  return holes.some((h) => cx > h.x1 && cx < h.x2 && cz > h.z1 && cz < h.z2);
}

/**
 * A floor/roof slab with rectangular holes. `y` is the top surface.
 */
export function addSlabWithHoles(parent, {
  x1 = -1, x2 = 1, z1 = -1, z2 = 1, thickness = 0.3, holes = [], mat, y = 0,
}) {
  const xs = uniqueSorted([x1, x2, ...holes.flatMap((h) => [Math.max(x1, h.x1), Math.min(x2, h.x2)])]);
  const zs = uniqueSorted([z1, z2, ...holes.flatMap((h) => [Math.max(z1, h.z1), Math.min(z2, h.z2)])]);
  for (let i = 0; i < xs.length - 1; i += 1) {
    for (let j = 0; j < zs.length - 1; j += 1) {
      const cx = (xs[i] + xs[i + 1]) / 2;
      const cz = (zs[j] + zs[j + 1]) / 2;
      const w = xs[i + 1] - xs[i];
      const d = zs[j + 1] - zs[j];
      if (w < 0.001 || d < 0.001 || cellIsHole(cx, cz, holes)) continue;
      addBox(parent, mat, w, thickness, d, cx, y - thickness / 2, cz);
    }
  }
}

/**
 * Thin floor finish that follows the same hole pattern as a slab.
 */
export function addFinishWithHoles(parent, {
  x1 = -1, x2 = 1, z1 = -1, z2 = 1, thickness = 0.035, holes = [], mat, y = null,
}) {
  const top = y ?? thickness;
  const xs = uniqueSorted([x1, x2, ...holes.flatMap((h) => [Math.max(x1, h.x1), Math.min(x2, h.x2)])]);
  const zs = uniqueSorted([z1, z2, ...holes.flatMap((h) => [Math.max(z1, h.z1), Math.min(z2, h.z2)])]);
  for (let i = 0; i < xs.length - 1; i += 1) {
    for (let j = 0; j < zs.length - 1; j += 1) {
      const cx = (xs[i] + xs[i + 1]) / 2;
      const cz = (zs[j] + zs[j + 1]) / 2;
      const w = xs[i + 1] - xs[i];
      const d = zs[j + 1] - zs[j];
      if (w < 0.001 || d < 0.001 || cellIsHole(cx, cz, holes)) continue;
      addBox(parent, mat, w + 0.003, thickness, d + 0.003, cx, top - thickness / 2, cz, { cast: false });
    }
  }
}

export function addPointLight(parent, color, intensity, distance, x, y, z, opts = {}) {
  const light = new THREE.PointLight(color, intensity, distance, opts.decay ?? 1.8);
  light.position.set(x, y, z);
  light.castShadow = Boolean(opts.castShadow);
  light.userData.baseIntensity = intensity;
  parent.add(light);
  return light;
}

export function addSpotLight(parent, color, intensity, distance, angle, penumbra, x, y, z, tx, ty, tz) {
  const light = new THREE.SpotLight(color, intensity, distance, angle, penumbra, 1.4);
  light.position.set(x, y, z);
  light.target.position.set(tx, ty, tz);
  parent.add(light);
  parent.add(light.target);
  light.userData.baseIntensity = intensity;
  return light;
}

export function disposeObject(root) {
  root.traverse((obj) => {
    if (obj.geometry && obj.geometry.userData.disposable !== false) {
      // shared cached geometries are intentionally kept for the life of the page
    }
  });
}

/**
 * Batch static meshes into one geometry per material (and shadow flag) under a
 * root. This keeps a richly furnished model interactive: hundreds of little
 * boxes become a handful of draw calls without changing the authored geometry.
 *
 * Subtrees marked `userData.noMerge` are left untouched (water, koi, etc.).
 */
export function mergeStaticMeshes(root, { exclude = [] } = {}) {
  if (!root) return 0;
  root.updateWorldMatrix(true, true);
  const inverseRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const excluded = new Set(exclude);
  const sourceMeshes = [];
  let skipped = 0;

  function hasExcludedAncestor(obj) {
    let current = obj;
    while (current && current !== root) {
      if (excluded.has(current) || current.userData?.noMerge) return true;
      current = current.parent;
    }
    return false;
  }

  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh) return;
    if (!obj.material || Array.isArray(obj.material)) return;
    if (obj.userData?.noMerge) return;
    if (hasExcludedAncestor(obj)) return;
    sourceMeshes.push(obj);
  });

  if (sourceMeshes.length < 2) return 0;

  const batches = new Map();
  for (const mesh of sourceMeshes) {
    const material = mesh.material;
    const key = `${material.uuid}|${mesh.castShadow ? 1 : 0}|${mesh.receiveShadow ? 1 : 0}|${mesh.renderOrder}`;
    if (!batches.has(key)) {
      batches.set(key, {
        material,
        castShadow: mesh.castShadow,
        receiveShadow: mesh.receiveShadow,
        renderOrder: mesh.renderOrder,
        geometries: [],
      });
    }

    const raw = mesh.geometry;
    if (!raw?.attributes?.position) {
      skipped += 1;
      continue;
    }
    let geo = raw.index ? raw.toNonIndexed() : raw.clone();
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const count = geo.attributes.position.count;
    const normalized = new THREE.BufferGeometry();
    normalized.setAttribute('position', geo.attributes.position.clone());
    normalized.setAttribute('normal', geo.attributes.normal.clone());
    if (geo.attributes.uv) normalized.setAttribute('uv', geo.attributes.uv.clone());
    else normalized.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(count * 2), 2));
    normalized.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverseRoot, mesh.matrixWorld));
    batches.get(key).geometries.push(normalized);
  }

  let mergedCount = 0;
  for (const batch of batches.values()) {
    if (!batch.geometries.length) continue;
    let merged;
    try {
      merged = mergeGeometries(batch.geometries, false);
    } catch (err) {
      console.warn('Geometry batch skipped', err);
      continue;
    }
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, batch.material);
    mesh.castShadow = batch.castShadow;
    mesh.receiveShadow = batch.receiveShadow;
    mesh.renderOrder = batch.renderOrder;
    mesh.name = `batch:${batch.material.name || batch.material.uuid.slice(0, 8)}`;
    root.add(mesh);
    mergedCount += 1;
    merged.userData.noMerge = false;
    batch.geometries.forEach((g) => g.dispose());
  }

  for (const mesh of sourceMeshes) {
    if (mesh.parent) mesh.parent.remove(mesh);
  }
  return mergedCount + skipped;
}
