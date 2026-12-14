import * as THREE from 'three';
import { F1_Y, F2_Y, F3_Y } from '../config.js';
import { M } from '../materials.js';

export const PLAYER_RADIUS = 0.29;
export const PLAYER_HEIGHT = 1.68;
export const EYE_HEIGHT = 1.59;

const CAMERA_PROP_GROUPS = new Set([
  'potted-plant',
  'bonsai',
  'vase-branch',
  'flowers',
  'standing-mirror',
]);

const FURNITURE_GROUPS = new Set([
  'sofa',
  'armchair',
  'lounge-chair',
  'coffee-table',
  'side-table',
  'ottoman',
  'console',
  'shoe-bench',
  'dining-table',
  'dining-chair',
  'bed',
  'nightstand',
  'bench',
  'wardrobe',
  'bookshelf',
  'desk',
  'vanity',
  'toilet',
  'bathtub',
  'shower',
  'media-wall',
  'kitchen-island',
  'outdoor-daybed',
  'outdoor-table',
  'fire-bowl',
  'standing-mirror',
  'tea-lounge-table',
  'pantry',
]);

const CURTAIN_MATS = new Set([M.curtain, M.curtainDark]);

function hasNoMergeAncestor(obj) {
  let cursor = obj;
  while (cursor) {
    if (cursor.userData?.noMerge) return true;
    cursor = cursor.parent;
  }
  return false;
}

function isCurtainMesh(mesh) {
  if (Array.isArray(mesh.material)) return mesh.material.some((m) => CURTAIN_MATS.has(m));
  return CURTAIN_MATS.has(mesh.material);
}

function boxFromObject(obj) {
  const box = new THREE.Box3().setFromObject(obj);
  if (box.isEmpty()) return null;
  return box;
}

function insideHole(x, z, hole) {
  return x > hole.x1 && x < hole.x2 && z > hole.z1 && z < hole.z2;
}

export class CollisionWorld {
  constructor() {
    this.boxes = [];
    this.cameraBoxes = [];
    this.floors = [];
    this.ramps = [];
    this.doorBox = null;
    this.doorLeaf = null;
    this.doorMeta = null;
    this.debugMeshes = null;
  }

  addBox(minX, maxX, minY, maxY, minZ, maxZ, tag = 'block') {
    if (maxX - minX < 0.005 || maxZ - minZ < 0.005 || maxY - minY < 0.005) return null;
    const box = { minX, maxX, minY, maxY, minZ, maxZ, tag };
    this.boxes.push(box);
    return box;
  }

  addFloor({ x1, x2, z1, z2, y, holes = [], name = 'floor' }) {
    this.floors.push({ x1, x2, z1, z2, y, holes, name });
  }

  addRamp({ x1, x2, z1, z2, lowY, highY, lowZ, highZ, name = 'ramp' }) {
    this.ramps.push({ x1, x2, z1, z2, lowY, highY, lowZ, highZ, name });
  }

  /* ── authored architecture → invisible collision boxes ─── */

  collectArchitecture(levels) {
    for (const id of [1, 2, 3]) {
      const level = levels[id];
      const levelGroup = level.group;
      levelGroup.updateWorldMatrix(true, true);

      const roots = [level.shell, level.front];
      const railingGroups = [];
      levelGroup.traverse((obj) => {
        if (!obj.isGroup) return;
        if (obj.name.includes('interior-walls')) roots.push(obj);
        if (obj.name === 'railing') railingGroups.push(obj);
      });

      for (const root of roots) {
        if (!root) continue;
        root.traverse((obj) => {
          if (!obj.isMesh || hasNoMergeAncestor(obj) || isCurtainMesh(obj)) return;
          const box = boxFromObject(obj);
          if (!box) return;
          const size = box.getSize(new THREE.Vector3());
          // ignore very thin trims, handles, glass beads and other micro detail
          if (size.y < 0.24) return;
          if (size.x * size.y * size.z < 0.0012) return;
          if (size.x < 0.025 && size.z < 0.025) return;
          this.addBox(box.min.x, box.max.x, box.min.y, box.max.y, box.min.z, box.max.z, `wall-${id}`);
        });
      }

      // A railing is a straight glass/metal barrier; one AABB per run is enough.
      for (const group of railingGroups) {
        const box = boxFromObject(group);
        if (!box) continue;
        const size = box.getSize(new THREE.Vector3());
        if (size.x * size.z < 0.006) continue;
        this.addBox(box.min.x, box.max.x, box.min.y, box.max.y, box.min.z, box.max.z, `rail-${id}`);
      }
    }
  }

  collectFurniture(levels) {
    for (const id of [1, 2, 3]) {
      const root = levels[id].group;
      root.updateWorldMatrix(true, true);
      const found = [];
      const cameraProps = [];
      root.traverse((obj) => {
        if (!obj.isGroup) return;
        if (CAMERA_PROP_GROUPS.has(obj.name)) cameraProps.push(obj);
        if (!FURNITURE_GROUPS.has(obj.name)) return;
        let parent = obj.parent;
        let nested = false;
        while (parent && parent !== root) {
          if (parent.isGroup && FURNITURE_GROUPS.has(parent.name)) {
            nested = true;
            break;
          }
          parent = parent.parent;
        }
        if (!nested) found.push(obj);
      });
      for (const group of found) {
        const box = boxFromObject(group);
        if (!box) continue;
        const size = box.getSize(new THREE.Vector3());
        if (size.x * size.z < 0.035) continue;
        this.addBox(box.min.x, box.max.x, box.min.y, box.max.y, box.min.z, box.max.z, `furniture-${group.name}`);
      }
      for (const group of cameraProps) {
        const box = boxFromObject(group);
        if (!box) continue;
        const size = box.getSize(new THREE.Vector3());
        if (size.y < 0.5 || size.x * size.z < 0.02) continue;
        this.cameraBoxes.push({
          minX: box.min.x, maxX: box.max.x,
          minY: box.min.y, maxY: box.max.y,
          minZ: box.min.z, maxZ: box.max.z,
        });
      }
    }
  }

  /* ── manual boxes for things built inline in the scene ─── */

  addManualArchitecture() {
    // Kitchen back run, west run, fridge and island are built directly inside
    // the kitchen group rather than as separate furniture groups.
    this.addBox(-7.92, -2.66, 0.49, 1.42, -2.27, -1.62, 'kitchen-back');
    this.addBox(-7.92, -7.17, 0.49, 1.42, -2.48, 0.35, 'kitchen-west');
    this.addBox(-3.86, -3.04, 0.49, 2.62, -1.82, -1.08, 'fridge');
    this.addBox(-6.1, -3.72, 0.49, 1.36, -0.96, 0.06, 'island');

    // Ground-floor tea table and side cabinet.
    this.addBox(-5.95, -4.65, 0.49, 1.02, -4.38, -3.62, 'tea-table-f1');
    this.addBox(-3.8, -3.3, 0.49, 1.09, -4.75, -3.25, 'tea-cabinet-f1');

    // Third-floor tea table.
    this.addBox(-6.05, -4.66, 7.65, 8.16, 0.54, 1.26, 'tea-table-f3');

    // slender pergola posts on the sky terrace
    for (const [px, pz] of [[3.15, -3.25], [3.15, 4.95], [7.62, -3.25], [7.62, 4.95]]) {
      this.addBox(px - 0.09, px + 0.09, 7.65, 10.5, pz - 0.09, pz + 0.09, 'pergola-post');
    }

    // stair side cheeks; the stairs themselves use ramps below
    for (const [x1, x2] of [[0.38, 0.46], [2.24, 2.32]]) {
      this.addBox(x1, x2, 0.45, 4.12, -3.08, 1.36, 'stair-cheek-lower');
      this.addBox(x1, x2, 4.03, 7.7, -3.08, 1.36, 'stair-cheek-upper');
    }

    // solid plinth under the house footprint; prevents walking through the base
    this.addBox(-8.5, 8.5, 0.0, 0.47, -5.55, 5.55, 'plinth');

    // pond is not walkable in M0
    this.addBox(8.2, 14.5, 0.0, 0.85, 9.1, 13.5, 'pond');
    // site boundary
    this.addBox(-17.55, -17.25, 0, 3.0, -16.8, 16.8, 'site-west');
    this.addBox(17.25, 17.55, 0, 3.0, -16.8, 16.8, 'site-east');
    this.addBox(-17.55, 17.55, 0, 3.0, -16.75, -16.45, 'site-back');
    this.addBox(-17.55, 17.55, 0, 3.0, 16.45, 16.75, 'site-front');
  }

  removeStairJoineryBlockers() {
    // The decorative under-stair cabinet sits partly beneath the lower flight;
    // its AABB would otherwise catch the player's capsule on the treads.
    this.boxes = this.boxes.filter((b) => {
      const underStair = b.tag === 'wall-1'
        && b.minX > 0.4 && b.maxX < 2.3
        && b.minZ > -0.5 && b.maxZ < 0.18
        && b.minY < 0.6 && b.maxY < 1.65;
      return !underStair;
    });
  }

  addSurfaces() {
    const stairHole = { x1: 0.32, x2: 2.35, z1: -2.95, z2: 1.45 };
    const voidHole = { x1: -2.45, x2: 0.08, z1: 2.05, z2: 5.32 };

    this.addFloor({ x1: -8, x2: 8, z1: -5.5, z2: 5.5, y: F1_Y + 0.045, name: 'f1' });
    this.addFloor({ x1: -8.4, x2: 8.4, z1: 5.5, z2: 7.2, y: 0.5, name: 'veranda' });
    this.addFloor({
      x1: -8, x2: 8, z1: -5.5, z2: 7.12, y: F2_Y + 0.045,
      holes: [stairHole, voidHole], name: 'f2',
    });
    this.addFloor({
      x1: -8, x2: 8, z1: -5.5, z2: 6.34, y: F3_Y + 0.045,
      holes: [stairHole], name: 'f3',
    });
    this.addFloor({ x1: -17.5, x2: 17.5, z1: -16.5, z2: 16.5, y: 0.032, name: 'garden' });

    // front steps, represented as a gentle walk ramp under the visible stone treads
    this.addRamp({
      x1: -3.65, x2: 3.65, z1: 7.2, z2: 8.65,
      lowY: 0.5, highY: 0.032, lowZ: 7.2, highZ: 8.65, name: 'entry-steps',
    });

    // stair flights. The visible treads remain; these ramps are what the feet follow.
    this.addRamp({
      x1: 0.52, x2: 2.18, z1: -2.88, z2: 1.32,
      lowY: 0.49, highY: F2_Y + 0.045, lowZ: 1.32, highZ: -2.88, name: 'stair-f1-f2',
    });
    this.addRamp({
      x1: 0.52, x2: 2.18, z1: -2.88, z2: 1.32,
      lowY: F2_Y + 0.045, highY: F3_Y + 0.045, lowZ: 1.32, highZ: -2.88, name: 'stair-f2-f3',
    });
  }

  /* ── entry door collider is dynamic ───────────────────── */

  bindEntryDoor(architecture) {
    const front = architecture?.levels?.[1]?.front;
    const meta = front?.userData?.entryDoor;
    if (!meta?.leaf) return;
    this.doorLeaf = meta.leaf;
    this.doorMeta = meta;
    const world = new THREE.Vector3();
    meta.leaf.getWorldPosition(world);
    this.doorBox = this.addBox(
      world.x - meta.leafWidth / 2,
      world.x + meta.leafWidth / 2,
      0.47,
      3.4,
      world.z - 0.08,
      world.z + 0.08,
      'entry-door',
    );
    this.setEntryDoorOpen(false);
  }

  setEntryDoorOpen(open) {
    if (!this.doorBox || !this.doorLeaf) return;
    const world = new THREE.Vector3();
    this.doorLeaf.getWorldPosition(world);
    this.doorBox.minX = world.x - this.doorMeta.leafWidth / 2;
    this.doorBox.maxX = world.x + this.doorMeta.leafWidth / 2;
    this.doorBox.minZ = world.z - 0.08;
    this.doorBox.maxZ = world.z + 0.08;
  }

  /* ── queries ───────────────────────────────────────────── */

  getGroundY(x, z, feetY) {
    let best = 0.032;
    const step = 0.4;
    for (const floor of this.floors) {
      if (x <= floor.x1 || x >= floor.x2 || z <= floor.z1 || z >= floor.z2) continue;
      let inHole = false;
      for (const hole of floor.holes) {
        if (insideHole(x, z, hole)) { inHole = true; break; }
      }
      if (inHole) continue;
      if (floor.y > best && floor.y <= feetY + step) best = floor.y;
    }
    for (const ramp of this.ramps) {
      if (x <= ramp.x1 || x >= ramp.x2 || z <= ramp.z1 || z >= ramp.z2) continue;
      const span = ramp.highZ - ramp.lowZ;
      const t = span === 0 ? 0 : THREE.MathUtils.clamp((z - ramp.lowZ) / span, 0, 1);
      const y = THREE.MathUtils.lerp(ramp.lowY, ramp.highY, t);
      if (y > best && y <= feetY + step) best = y;
    }
    return best;
  }

  isBlocked(x, z, feetY, height = PLAYER_HEIGHT, radius = PLAYER_RADIUS) {
    const head = feetY + height;
    for (const box of this.boxes) {
      if (head <= box.minY + 0.015 || feetY >= box.maxY - 0.015) continue;
      if (x + radius <= box.minX || x - radius >= box.maxX) continue;
      if (z + radius <= box.minZ || z - radius >= box.maxZ) continue;
      return true;
    }
    return false;
  }

  /** Slide along walls, one axis at a time. */
  moveHorizontal(position, dx, dz, feetY) {
    const radius = PLAYER_RADIUS;
    let x = position.x;
    let z = position.z;
    if (dx !== 0 && !this.isBlocked(x + dx, z, feetY, PLAYER_HEIGHT, radius)) x += dx;
    if (dz !== 0 && !this.isBlocked(x, z + dz, feetY, PLAYER_HEIGHT, radius)) z += dz;
    return { x, z };
  }

  /** Segment/box slab test; returns nearest fraction in [0,1] or 1. */
  segmentHit(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dz = to.z - from.z;
    let nearest = 1;
    for (const box of [...this.boxes, ...this.cameraBoxes]) {
      let tmin = 0;
      let tmax = 1;
      let hit = true;
      const axes = [
        [from.x, dx, box.minX, box.maxX],
        [from.y, dy, box.minY, box.maxY],
        [from.z, dz, box.minZ, box.maxZ],
      ];
      for (const [origin, dir, min, max] of axes) {
        if (Math.abs(dir) < 1e-8) {
          if (origin < min || origin > max) { hit = false; break; }
          continue;
        }
        let t1 = (min - origin) / dir;
        let t2 = (max - origin) / dir;
        if (t1 > t2) [t1, t2] = [t2, t1];
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) { hit = false; break; }
      }
      if (hit && tmax >= 0 && tmin <= 1) nearest = Math.min(nearest, Math.max(0, tmin));
    }
    return nearest;
  }

  drawDebug(scene) {
    if (this.debugMeshes) return this.debugMeshes;
    const g = new THREE.Group();
    g.name = 'collision-debug';
    const mat = new THREE.MeshBasicMaterial({ color: 0x5ce1e6, wireframe: true, transparent: true, opacity: 0.45 });
    for (const b of this.boxes) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(Math.max(0.02, b.maxX - b.minX), Math.max(0.02, b.maxY - b.minY), Math.max(0.02, b.maxZ - b.minZ)),
        mat,
      );
      box.position.set((b.minX + b.maxX) / 2, (b.minY + b.maxY) / 2, (b.minZ + b.maxZ) / 2);
      g.add(box);
    }
    const floorMat = new THREE.MeshBasicMaterial({ color: 0xffb84d, wireframe: true, transparent: true, opacity: 0.4 });
    for (const f of this.floors) {
      if (f.name === 'garden') continue;
      const box = new THREE.Mesh(new THREE.BoxGeometry(f.x2 - f.x1, 0.02, f.z2 - f.z1), floorMat);
      box.position.set((f.x1 + f.x2) / 2, f.y, (f.z1 + f.z2) / 2);
      g.add(box);
    }
    scene.add(g);
    this.debugMeshes = g;
    return g;
  }
}

export function buildCollisionWorld(architecture) {
  const world = new CollisionWorld();
  world.collectArchitecture(architecture.levels);
  world.collectFurniture(architecture.levels);
  world.addManualArchitecture();
  world.removeStairJoineryBlockers();
  world.addSurfaces();
  world.bindEntryDoor(architecture);
  return world;
}
