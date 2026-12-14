import {
  THREE,
  addBox,
  addCyl,
  addSphere,
  makeGroup,
  addSlabWithHoles,
  addFinishWithHoles,
} from './utils.js';
import { M } from './materials.js';
import {
  HOUSE,
  LEVELS,
  F1_Y,
  F2_Y,
  F3_Y,
  ROOF_Y,
} from './config.js';
import {
  createPine,
  createShrub,
  createOrnamentalGrass,
  createClimbingVine,
  cylinderBetween,
} from './plants.js';

const T = HOUSE.wallThickness;
const WALL_H = HOUSE.story;
const INNER_T = 0.15;
const FLOOR_TO_FLOOR = HOUSE.story + HOUSE.slab;

/* ── Basic architectural primitives ──────────────────────── */

function wallAlongX(parent, mat, x1, x2, z, height = WALL_H, y0 = 0, thickness = T, opts = {}) {
  const partition = mat === M.partition;
  return addBox(parent, mat, Math.abs(x2 - x1), height, thickness, (x1 + x2) / 2, y0 + height / 2, z, {
    cast: !partition,
    ...opts,
  });
}

function wallAlongZ(parent, mat, z1, z2, x, height = WALL_H, y0 = 0, thickness = T, opts = {}) {
  const partition = mat === M.partition;
  return addBox(parent, mat, thickness, height, Math.abs(z2 - z1), x, y0 + height / 2, (z1 + z2) / 2, {
    cast: !partition,
    ...opts,
  });
}

function addDoorFrame(parent, x, z, width, height, rotation = 0, mat = M.walnutDark) {
  const g = makeGroup('door-frame', parent);
  g.position.set(x, 0, z);
  g.rotation.y = rotation;
  addBox(g, mat, 0.075, height, 0.13, -width / 2, height / 2, 0);
  addBox(g, mat, 0.075, height, 0.13, width / 2, height / 2, 0);
  addBox(g, mat, width + 0.07, 0.08, 0.13, 0, height, 0);
  return g;
}

function addFloorLampFixture(parent, x, y, z) {
  addCyl(parent, M.brass, 0.16, 0.2, 0.025, 18, x, y + 0.012, z, { cast: false });
  addCyl(parent, M.blackMetal, 0.012, 0.012, 1.45, 8, x, y + 0.74, z, { cast: false });
  addCyl(parent, M.lampPaper, 0.17, 0.23, 0.36, 20, x, y + 1.5, z, { cast: false });
  return { x, y: y + 1.45, z };
}

function addDownlight(parent, x, y, z) {
  addCyl(parent, M.blackMetal, 0.055, 0.055, 0.025, 12, x, y, z, { cast: false });
  addCyl(parent, M.windowWarm, 0.032, 0.032, 0.012, 12, x, y - 0.02, z, { cast: false });
}

/* ── Windows set into solid walls ────────────────────────── */

function addWindowedWall(parent, {
  axis = 'x',
  fixed = 0,
  start = -8,
  end = 8,
  height = WALL_H,
  thickness = T,
  openings = [],
  mat = M.plaster,
  sill = 0.78,
  head = 2.58,
  frameMat = M.blackMetal,
}) {
  const g = makeGroup('windowed-wall', parent);
  const span = Math.abs(end - start);
  const center = (start + end) / 2;
  const alongX = axis === 'x';

  const addSpan = (a, b, y, h, m = mat, d = thickness) => {
    if (b - a < 0.005) return null;
    if (alongX) return addBox(g, m, b - a, h, d, (a + b) / 2, y, fixed);
    return addBox(g, m, d, h, b - a, fixed, y, (a + b) / 2);
  };

  addSpan(start, end, sill / 2, sill);
  addSpan(start, end, head + (height - head) / 2, height - head);

  const sorted = [...openings].sort((a, b) => a[0] - b[0]);
  let cursor = start;
  sorted.forEach(([a, b]) => {
    if (a > cursor + 0.005) addSpan(cursor, a, (sill + head) / 2, head - sill);
    const mid = (a + b) / 2;
    const winW = b - a;
    if (alongX) {
      addBox(g, M.glass, winW - 0.05, head - sill - 0.05, 0.035, mid, (sill + head) / 2, fixed + 0.13, { cast: false, receive: false });
      addBox(g, frameMat, winW, 0.055, 0.08, mid, sill, fixed + 0.15);
      addBox(g, frameMat, winW, 0.055, 0.08, mid, head, fixed + 0.15);
      addBox(g, frameMat, 0.05, head - sill, 0.08, a, (sill + head) / 2, fixed + 0.15);
      addBox(g, frameMat, 0.05, head - sill, 0.08, b, (sill + head) / 2, fixed + 0.15);
      if (winW > 1.25) addBox(g, frameMat, 0.038, head - sill, 0.07, mid, (sill + head) / 2, fixed + 0.15);
      addBox(g, M.stoneLight, winW + 0.12, 0.045, 0.2, mid, sill - 0.015, fixed + 0.1, { cast: false });
    } else {
      addBox(g, M.glass, 0.035, head - sill - 0.05, winW - 0.05, fixed + 0.13, (sill + head) / 2, mid, { cast: false, receive: false });
      addBox(g, frameMat, 0.08, 0.055, winW, fixed + 0.15, sill, mid);
      addBox(g, frameMat, 0.08, 0.055, winW, fixed + 0.15, head, mid);
      addBox(g, frameMat, 0.08, head - sill, 0.05, fixed + 0.15, (sill + head) / 2, a);
      addBox(g, frameMat, 0.08, head - sill, 0.05, fixed + 0.15, (sill + head) / 2, b);
      if (winW > 1.25) addBox(g, frameMat, 0.07, head - sill, 0.038, fixed + 0.15, (sill + head) / 2, mid);
      addBox(g, M.stoneLight, 0.2, 0.045, winW + 0.12, fixed + 0.1, sill - 0.015, mid, { cast: false });
    }
    cursor = b;
  });
  if (cursor < end - 0.005) addSpan(cursor, end, (sill + head) / 2, head - sill);

  // reveal shadows and a base course give the white walls a finer grain
  addSpan(start, end, 0.2, 0.08, M.stoneLight, thickness + 0.025);
  if (alongX) {
    addBox(g, M.fascia, span + 0.1, 0.11, thickness + 0.06, center, height - 0.055, fixed);
  } else {
    addBox(g, M.fascia, thickness + 0.06, 0.11, span + 0.1, fixed, height - 0.055, center);
  }
  return g;
}

/* ── Full-height glazing, used on the south face ─────────── */

function addGlassWall(parent, {
  x = 0, z = 0, width = 4, height = 3.05, rotation = 0, y = 0,
  panes = 3, transom = 2.32, frameMat = M.blackMetal, glassMat = M.glass,
  door = false, lowerStone = false,
}) {
  const g = makeGroup('glazing', parent);
  g.position.set(x, y, z);
  g.rotation.y = rotation;
  addBox(g, frameMat, width, 0.075, 0.12, 0, 0.037, 0);
  addBox(g, frameMat, width, 0.07, 0.13, 0, height - 0.035, 0);
  addBox(g, frameMat, 0.075, height, 0.13, -width / 2, height / 2, 0);
  addBox(g, frameMat, 0.075, height, 0.13, width / 2, height / 2, 0);
  addBox(g, glassMat, width - 0.08, height - 0.14, 0.025, 0, height / 2, 0.005, { cast: false, receive: false });
  for (let i = 1; i < panes; i += 1) {
    addBox(g, frameMat, 0.045, height - 0.1, 0.09, -width / 2 + (i / panes) * width, height / 2, 0.01);
  }
  if (transom && transom < height - 0.2) {
    addBox(g, frameMat, width - 0.08, 0.035, 0.07, 0, transom, 0.012);
  }
  if (lowerStone) {
    addBox(g, M.stoneDark, width + 0.06, 0.16, 0.22, 0, 0.08, 0);
  }
  if (door) {
    const leafW = width / panes;
    for (const handleX of [-leafW * 0.38, leafW * 0.38]) {
      addCyl(g, M.brass, 0.014, 0.014, 0.5, 8, handleX, 1.03, 0.09, { cast: false });
      addCyl(g, M.brass, 0.014, 0.014, 0.13, 8, handleX, 0.43, 0.05, { rz: Math.PI / 2, cast: false });
    }
  }
  return g;
}

/* ── Operable entry door, used by the life-mode player ───── */

function addEntryDoor(parent, { x = 0, z = 5.48, width = 2.05, height = 2.9 } = {}) {
  const g = makeGroup('entry-door', parent);
  g.position.set(x, 0, z);
  const leafW = 1.0;
  const fixedW = width - leafW;
  const frameMat = M.blackMetal;

  // outer frame, track and threshold
  addBox(g, frameMat, width, 0.075, 0.13, 0, 0.037, 0);
  addBox(g, frameMat, width, 0.07, 0.14, 0, height - 0.035, 0);
  addBox(g, frameMat, 0.075, height, 0.14, -width / 2, height / 2, 0);
  addBox(g, frameMat, 0.075, height, 0.14, width / 2, height / 2, 0);
  addBox(g, frameMat, width - 0.08, 0.035, 0.06, 0, 2.34, 0.01);
  addBox(g, M.stoneDark, width + 0.04, 0.055, 0.24, 0, 0.028, 0, { cast: false });

  // fixed left sidelight
  const fixedX = -width / 2 + fixedW / 2;
  addBox(g, M.glass, fixedW - 0.08, height - 0.14, 0.025, fixedX, height / 2, 0.01, { cast: false, receive: false });
  addBox(g, frameMat, 0.05, height - 0.08, 0.1, 0, height / 2, 0.01);
  addBox(g, frameMat, fixedW, 0.055, 0.08, fixedX, 0.06, 0.02);
  addBox(g, frameMat, fixedW, 0.055, 0.08, fixedX, height - 0.06, 0.02);

  // the right half is the sliding leaf; it is left unmerged for gameplay
  const leaf = makeGroup('entry-door-leaf', g);
  leaf.position.set(leafW / 2, 0, 0.07);
  leaf.userData.noMerge = true;
  addBox(leaf, frameMat, leafW, 0.075, 0.1, 0, 0.037, 0);
  addBox(leaf, frameMat, leafW, 0.07, 0.1, 0, height - 0.035, 0);
  addBox(leaf, frameMat, 0.065, height, 0.1, -leafW / 2, height / 2, 0);
  addBox(leaf, frameMat, 0.065, height, 0.1, leafW / 2, height / 2, 0);
  addBox(leaf, M.glass, leafW - 0.1, height - 0.14, 0.022, 0, height / 2, 0, { cast: false, receive: false });
  addCyl(leaf, M.brass, 0.014, 0.014, 0.46, 8, leafW * 0.32, 1.06, 0.1, { cast: false });
  addCyl(leaf, M.brass, 0.013, 0.013, 0.12, 8, leafW * 0.32, 0.47, 0.06, { rz: Math.PI / 2, cast: false });

  g.userData.entryDoor = {
    group: g,
    leaf,
    closedX: leafW / 2,
    openX: -leafW / 2,
    leafWidth: leafW,
    height,
    z: 0.07,
  };
  // Expose the door from the façade group too: the level's front group may be
  // static-merged, but this metadata must remain reachable by life mode.
  parent.userData.entryDoor = g.userData.entryDoor;
  return g;
}

/* ── Timber slat screen ──────────────────────────────────── */

function addSlatScreen(parent, {
  x = 0, z = 0, y = 0, width = 2, height = 2.8, count = 19,
  slatW = 0.045, depth = 0.075, rotation = 0, mat = M.woodSlat, frame = true,
  cast = true,
}) {
  const g = makeGroup('timber-screen', parent);
  g.position.set(x, y, z);
  g.rotation.y = rotation;
  const span = width;
  for (let i = 0; i < count; i += 1) {
    const pos = count === 1 ? 0 : -span / 2 + (i / (count - 1)) * span;
    addBox(g, mat, slatW, height, depth, pos, height / 2, 0, { cast });
  }
  if (frame) {
    addBox(g, M.charredWood, width + slatW * 2, 0.06, depth + 0.045, 0, 0.03, 0);
    addBox(g, M.charredWood, width + slatW * 2, 0.06, depth + 0.045, 0, height - 0.03, 0);
    addBox(g, M.charredWood, slatW * 1.4, height, depth + 0.06, -width / 2 - slatW * 0.6, height / 2, 0);
    addBox(g, M.charredWood, slatW * 1.4, height, depth + 0.06, width / 2 + slatW * 0.6, height / 2, 0);
  }
  return g;
}

/* ── Balustrades ─────────────────────────────────────────── */

function addRail(parent, {
  x1 = 0, z1 = 0, x2 = 0, z2 = 0, y = 0, height = 1.03,
  postStep = 1.55, glass = true, frameMat = M.blackMetal,
}) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 0.1) return null;
  const g = makeGroup('railing', parent);
  g.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);
  g.rotation.y = -Math.atan2(dz, dx);

  addBox(g, frameMat, len, 0.055, 0.07, 0, height, 0);
  addBox(g, frameMat, len, 0.045, 0.055, 0, 0.03, 0);
  if (glass) {
    const panels = Math.max(2, Math.round(len / 1.5));
    const panelW = len / panels;
    for (let i = 0; i < panels; i += 1) {
      const cx = -len / 2 + panelW * (i + 0.5);
      addBox(g, M.glassRail, panelW - 0.08, height - 0.15, 0.022, cx, height / 2 + 0.03, 0, { cast: false, receive: false });
    }
  }
  const posts = Math.max(2, Math.ceil(len / postStep));
  for (let i = 0; i <= posts; i += 1) {
    const px = -len / 2 + (i / posts) * len;
    addBox(g, frameMat, 0.055, height, 0.055, px, height / 2, 0);
  }
  addBox(g, M.brass, len, 0.012, 0.05, 0, height + 0.035, 0, { cast: false });
  return g;
}

/* ── Stair ───────────────────────────────────────────────── */

function addStair(parent, {
  x = 1.35, zStart = 1.3, width = 1.7, height = FLOOR_TO_FLOOR,
  steps = 17, tread = 0.26, mat = M.oak, railSide = -1,
}) {
  const g = makeGroup('stair', parent);
  const rise = height / steps;
  for (let i = 0; i < steps; i += 1) {
    const top = (i + 1) * rise;
    const z = zStart - i * tread - tread / 2;
    addBox(g, mat, width, top, tread, 0, top / 2, z);
    addBox(g, M.oakLight, width - 0.03, 0.025, tread - 0.02, 0, top + 0.012, z, { cast: false });
    if (i % 3 === 0) addBox(g, M.fascia, width + 0.02, rise * 0.26, 0.025, 0, top - rise * 0.2, z - tread / 2 + 0.012, { cast: false });
  }
  g.position.x = x;
  const sideX = (width / 2 + 0.06) * railSide;
  const posts = [];
  for (let i = 0; i < steps; i += 3) {
    const baseY = (i + 1) * rise;
    const z = zStart - i * tread - tread / 2;
    addCyl(g, M.blackMetal, 0.018, 0.018, 0.94, 7, sideX, baseY + 0.47, z, { cast: false });
    posts.push(new THREE.Vector3(sideX, baseY + 0.94, z));
  }
  for (let i = 0; i < posts.length - 1; i += 1) {
    cylinderBetween(g, M.walnutDark, 0.023, 0.023, posts[i], posts[i + 1], 6, false);
  }
  // underside stringer shadow
  const stringerLen = Math.hypot(steps * tread, height);
  const midZ = zStart - (steps * tread) / 2;
  const stringer = addBox(g, M.charredWood, 0.08, 0.22, stringerLen, -width / 2 - 0.02, height / 2 - 0.12, midZ, { cast: false });
  stringer.rotation.x = -Math.atan2(height, steps * tread);
  addBox(g, M.charredWood, 0.08, 0.22, stringerLen, width / 2 + 0.02, height / 2 - 0.12, midZ, { cast: false }).rotation.x = -Math.atan2(height, steps * tread);
  return g;
}

/* ── Roof ────────────────────────────────────────────────── */

function buildRoof(parent) {
  const roof = makeGroup('roof', parent);
  roof.position.y = ROOF_Y;
  const x1 = -8.7;
  const x2 = 3.15;
  const z1 = -6.2;
  const z2 = 4.35;
  const w = x2 - x1;
  const d = z2 - z1;
  const cx = (x1 + x2) / 2;
  const cz = (z1 + z2) / 2;
  const skylightHole = { x1: 0.45, x2: 2.2, z1: -2.75, z2: 0.55 };

  addSlabWithHoles(roof, {
    x1, x2, z1, z2, thickness: 0.22, y: 0.22,
    holes: [skylightHole],
    mat: M.ceiling,
  });
  addFinishWithHoles(roof, {
    x1, x2, z1, z2, y: 0.29, thickness: 0.055,
    holes: [skylightHole],
    mat: M.roofTop,
  });

  // deep eave fascia
  addBox(roof, M.fascia, w + 0.04, 0.36, 0.12, cx, 0.08, z2 + 0.03);
  addBox(roof, M.fascia, w + 0.04, 0.36, 0.12, cx, 0.08, z1 - 0.03);
  addBox(roof, M.fascia, 0.12, 0.36, d, x2 + 0.03, 0.08, cz);
  addBox(roof, M.fascia, 0.12, 0.36, d, x1 - 0.03, 0.08, cz);
  addBox(roof, M.bronze, w + 0.12, 0.025, 0.03, cx, 0.27, z2 + 0.1, { cast: false });
  addBox(roof, M.bronze, w + 0.12, 0.025, 0.03, cx, 0.27, z1 - 0.1, { cast: false });

  // exposed rafters under the overhang
  for (let x = x1 + 0.24; x < x2; x += 0.42) {
    addBox(roof, M.woodSlat, 0.055, 0.075, 0.52, x, -0.06, z2 - 0.2, { cast: false });
  }
  for (let z = z1 + 0.25; z < z2; z += 0.42) {
    addBox(roof, M.woodSlat, 0.48, 0.075, 0.055, x2 - 0.2, -0.06, z, { cast: false });
  }

  // roof lantern over stair
  addBox(roof, M.bronze, 1.85, 0.16, 3.4, 1.32, 0.34, -1.1);
  addBox(roof, M.charredWood, 1.9, 0.08, 0.1, 1.32, 0.46, 0.55);
  addBox(roof, M.charredWood, 1.9, 0.08, 0.1, 1.32, 0.46, -2.75);
  addBox(roof, M.charredWood, 0.1, 0.08, 3.4, 0.42, 0.46, -1.1);
  addBox(roof, M.charredWood, 0.1, 0.08, 3.4, 2.22, 0.46, -1.1);
  addBox(roof, M.glassDark, 1.7, 0.03, 3.2, 1.32, 0.42, -1.1, { cast: false, receive: false });
  for (let z = -2.6; z < 0.5; z += 0.55) {
    addBox(roof, M.charredWood, 1.75, 0.035, 0.035, 1.32, 0.47, z, { cast: false });
  }

  // green roof / gravel garden
  addBox(roof, M.roofGravel, 8.8, 0.09, 2.15, -3.4, 0.275, -4.68, { cast: false });
  addBox(roof, M.stoneDark, 9.0, 0.16, 0.12, -3.4, 0.35, -3.55, { cast: false });
  addBox(roof, M.mulch, 6.8, 0.18, 1.05, -3.6, 0.38, -4.6);
  for (let i = 0; i < 6; i += 1) {
    createShrub(roof, {
      x: -7 + i * 1.25,
      z: -4.7 + (i % 2) * 0.22,
      y: 0.47,
      scale: 0.55 + (i % 3) * 0.12,
      seed: 301 + i,
      flower: i === 2,
    });
    createOrnamentalGrass(roof, { x: -6.5 + i * 1.2, z: -4.1, y: 0.47, scale: 0.8, seed: 401 + i });
  }
  createPine(roof, { x: -6.1, z: -4.35, y: 0.47, scale: 0.38, seed: 46 });
  addBox(roof, M.gravel, 2.2, 0.05, 0.85, 0.45, 0.29, -4.8, { cast: false });

  return roof;
}

/* ── Level 1 ─────────────────────────────────────────────── */

function buildLevel1(levels, parent) {
  const meta = LEVELS[0];
  const level = { ...meta, group: makeGroup('level-1', parent) };
  level.group.position.y = F1_Y;
  const shell = makeGroup('l1-shell', level.group);
  const front = makeGroup('l1-front', level.group);
  level.shell = shell;
  level.front = front;

  // floors
  addBox(level.group, M.oak, 15.78, 0.035, 10.78, 0, 0.018, 0, { cast: false });
  addBox(level.group, M.stoneLight, 5.0, 0.045, 3.35, -0.15, 0.037, 3.78, { cast: false });
  addBox(level.group, M.marbleDark, 5.3, 0.042, 3.8, -5.3, 0.04, -0.5, { cast: false });
  addBox(level.group, M.marbleDark, 2.5, 0.042, 3.0, -1.3, 0.04, -3.95, { cast: false });
  addBox(level.group, M.brass, 0.026, 0.046, 3.35, 2.45, 0.044, 3.78, { cast: false });
  addBox(level.group, M.brass, 5.0, 0.046, 0.024, -0.15, 0.044, 2.1, { cast: false });

  // exterior side walls with real window apertures
  addWindowedWall(shell, {
    axis: 'x', fixed: -HOUSE.halfD, start: -8, end: 8, openings: [[-7.25, -5.15], [-1.7, -0.65], [3.0, 6.2]],
  });
  addWindowedWall(shell, {
    axis: 'z', fixed: -HOUSE.halfW, start: -5.5, end: 5.5, openings: [[-4.8, -3.35], [0.2, 2.5]],
  });
  addWindowedWall(front, {
    axis: 'z', fixed: HOUSE.halfW, start: -5.5, end: 5.5, openings: [[-2.8, 1.0], [3.15, 4.4]], sill: 0.62, head: 2.7,
  });

  // corner structure and dark eave line
  for (const [x, z] of [[-8, -5.5], [-8, 5.5], [8, -5.5], [8, 5.5]]) {
    addBox(shell, M.charredWood, 0.22, WALL_H, 0.22, x, WALL_H / 2, z);
  }
  addBox(shell, M.fascia, 16.2, 0.13, 0.18, 0, WALL_H - 0.08, 5.44);
  addBox(shell, M.fascia, 0.18, 0.13, 11.1, -7.94, WALL_H - 0.08, 0);
  addBox(front, M.fascia, 0.18, 0.13, 11.1, 7.94, WALL_H - 0.08, 0);
  // split the stone base around the entry door so the threshold is walkable
  addBox(shell, M.stoneDark, 7.005, 0.42, 0.1, -4.5175, 0.21, 5.52);
  addBox(shell, M.stoneDark, 7.005, 0.42, 0.1, 4.5175, 0.21, 5.52);
  addBox(shell, M.stoneDark, 0.1, 0.42, 11.04, -8.03, 0.21, 0);
  addBox(shell, M.stoneDark, 0.1, 0.42, 11.04, 8.03, 0.21, 0);

  // south façade: window, entry portal, living-room glass
  addBox(front, M.plaster, 0.5, WALL_H, T, -7.75, WALL_H / 2, 5.47);
  addGlassWall(front, { x: -5.76, z: 5.45, width: 3.5, height: 3.05, panes: 2, door: false });
  addSlatScreen(front, { x: -3.38, z: 5.45, width: 1.32, height: 3.04, count: 15 });
  addGlassWall(front, { x: -1.82, z: 5.44, width: 1.48, height: 3.02, panes: 2 });
  addBox(front, M.charredWood, 0.2, 3.22, 0.28, -2.61, 1.61, 5.47);
  addBox(front, M.charredWood, 0.2, 3.22, 0.28, 2.45, 1.61, 5.47);
  addEntryDoor(front, { x: 0, z: 5.48, width: 2.05, height: 2.9 });
  addGlassWall(front, { x: 1.77, z: 5.44, width: 1.35, height: 3.02, panes: 2 });
  addGlassWall(front, { x: 4.92, z: 5.46, width: 4.9, height: 3.08, panes: 3, door: true });
  addSlatScreen(front, { x: 7.64, z: 5.46, width: 0.64, height: 3.06, count: 7, frame: false });
  addBox(front, M.charredWood, 16.1, 0.2, 0.18, 0, 3.16, 5.46);
  addBox(front, M.blackMetal, 1.95, 0.09, 0.22, 0, 2.97, 5.49);

  // entry canopy and steps
  addBox(front, M.fascia, 6.4, 0.14, 1.65, 0, 3.3, 6.25);
  addBox(front, M.woodSlat, 6.0, 0.06, 1.4, 0, 3.21, 6.24, { cast: false });
  for (let x = -3.0; x <= 3.0; x += 0.3) {
    addBox(front, M.woodSlat, 0.04, 0.09, 1.4, x, 3.16, 6.24, { cast: false });
  }
  addBox(front, M.blackMetal, 0.13, 2.85, 0.13, -3.05, 1.43, 7.0);
  addBox(front, M.blackMetal, 0.13, 2.85, 0.13, 3.05, 1.43, 7.0);
  addBox(shell, M.stoneLight, 7.2, 0.14, 1.7, 0, 0.07, 6.95);
  addBox(shell, M.stoneLight, 8.1, 0.12, 1.25, 0, 0.02, 7.9);
  for (const x of [-2.2, 2.2]) addDownlight(front, x, 3.14, 6.65);

  // interior partitions
  const inner = makeGroup('l1-interior-walls', level.group);
  // dining / kitchen / tea room spine
  wallAlongZ(inner, M.partition, -5.5, -2.4, -2.62, 3.15, 0, INNER_T);
  // The kitchen door needs a real hole, not a frame applied over solid wall.
  wallAlongZ(inner, M.partition, -2.4, -0.46, -2.62, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, 0.54, 0.9, -2.62, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, -0.46, 0.54, -2.62, 0.9, 2.25, INNER_T);
  wallAlongZ(inner, M.partition, 0.9, 2.7, -2.62, 3.15, 0, INNER_T);
  addBox(inner, M.walnutDark, 0.2, 0.1, 2.8, -2.62, 3.13, 3.55);
  // opening from foyer to dining, top beam only
  addBox(inner, M.walnutDark, 0.18, 0.34, 2.85, -2.62, 2.98, 4.1);
  addBox(inner, M.charredWood, 0.22, 3.0, 0.22, -2.62, 1.5, 2.72);
  addBox(inner, M.charredWood, 0.22, 3.0, 0.22, -2.62, 1.5, 5.42);

  // door connecting hall to kitchen
  addDoorFrame(inner, -2.62, 0.04, 0.95, 2.25, Math.PI / 2, M.walnutDark);

  // tea room wall with wide opening and sliding screen
  wallAlongX(inner, M.partition, -8, -5.6, -2.4, 3.12, 0, INNER_T);
  wallAlongX(inner, M.partition, -3.4, -2.62, -2.4, 3.12, 0, INNER_T);
  addBox(inner, M.partition, 2.2, 0.4, INNER_T, -4.5, 2.92, -2.4);
  addDoorFrame(inner, -4.5, -2.4, 2.18, 2.72, 0, M.charredWood);
  addSlatScreen(inner, { x: -5.55, z: -2.38, width: 1.1, height: 2.7, count: 11, slatW: 0.04, depth: 0.06 });

  // guest WC and service core
  wallAlongZ(inner, M.partition, -5.5, -2.4, 0.02, 3.15, 0, INNER_T);
  wallAlongX(inner, M.partition, -2.62, -1.78, -2.4, 3.15, 0, INNER_T);
  wallAlongX(inner, M.partition, -0.86, 0.02, -2.4, 3.15, 0, INNER_T);
  addBox(inner, M.partition, 0.92, 0.65, INNER_T, -1.32, 2.83, -2.4);
  addDoorFrame(inner, -1.32, -2.4, 0.9, 2.45, 0, M.walnutDark);
  addBox(inner, M.fascia, 0.16, 0.1, 3.04, 0.02, 3.13, -3.95);

  // staircase to level 2
  addStair(level.group, { x: 1.35, zStart: 1.3, width: 1.72, height: FLOOR_TO_FLOOR, railSide: -1 });

  // under-stair joinery
  addBox(inner, M.walnutDark, 1.72, 1.05, 0.48, 1.35, 0.53, -0.15);
  addBox(inner, M.brass, 1.55, 0.025, 0.02, 1.35, 1.06, 0.1, { cast: false });

  // suspended timber beams over living room, and warm coves
  for (let z = -4.25; z <= 4.6; z += 1.72) {
    addBox(level.group, M.charredWood, 5.3, 0.17, 0.14, 5.26, 3.14, z);
    addBox(level.group, M.windowWarm, 4.8, 0.018, 0.025, 5.26, 3.045, z, { cast: false });
  }
  addBox(level.group, M.charredWood, 0.15, 0.2, 9.4, 2.58, 3.13, 0.7);
  for (let z = -4.3; z <= 4.5; z += 1.45) addDownlight(level.group, 3.9, 3.19, z);
  addDownlight(level.group, -5.3, 3.19, 3.7);
  addDownlight(level.group, -5.3, 3.19, -1.2);
  addDownlight(level.group, 0.1, 3.19, 3.7);
  addDownlight(level.group, -5.2, 3.18, -4.2);

  levels[1] = level;
}

/* ── Level 2 ─────────────────────────────────────────────── */

function buildLevel2(levels, parent) {
  const meta = LEVELS[1];
  const level = { ...meta, group: makeGroup('level-2', parent) };
  level.group.position.y = F2_Y;
  const shell = makeGroup('l2-shell', level.group);
  const front = makeGroup('l2-front', level.group);
  level.shell = shell;
  level.front = front;

  const holes = [
    { x1: 0.32, x2: 2.35, z1: -2.95, z2: 1.45 },
    { x1: -2.45, x2: 0.08, z1: 2.05, z2: 5.32 },
  ];
  addSlabWithHoles(level.group, {
    x1: -8, x2: 8, z1: -5.5, z2: 5.5, thickness: 0.28, holes, mat: M.ceiling,
  });
  addFinishWithHoles(level.group, {
    x1: -8, x2: 8, z1: -5.5, z2: 5.5, thickness: 0.035, y: 0.035, holes, mat: M.oak,
  });
  // bath / service stone finishes
  addBox(level.group, M.marbleDark, 2.78, 0.025, 3.65, -6.6, 0.06, -1.58, { cast: false });
  addBox(level.group, M.marbleDark, 2.58, 0.025, 2.85, -3.9, 0.06, -1.75, { cast: false });
  addBox(level.group, M.marbleDark, 2.72, 0.025, 3.85, 3.8, 0.06, -3.56, { cast: false });
  // balcony slab and deep soffit
  addBox(level.group, M.ceiling, 16.0, 0.26, 1.68, 0, -0.13, 6.34);
  addBox(level.group, M.deck, 15.9, 0.045, 1.58, 0, 0.023, 6.34, { cast: false });
  for (let x = -7.85; x <= 7.85; x += 0.34) {
    addBox(level.group, M.deckSide, 0.012, 0.006, 1.55, x, 0.049, 6.34, { cast: false });
  }
  addBox(level.group, M.fascia, 16.15, 0.34, 0.14, 0, -0.1, 7.18);
  addBox(level.group, M.woodSlat, 15.6, 0.055, 0.24, 0, -0.02, 5.74, { cast: false });

  addRail(level.group, { x1: -8, z1: 7.12, x2: 8, z2: 7.12, y: 0.03, height: 1.04, postStep: 1.9 });
  addRail(level.group, { x1: -8, z1: 5.5, x2: -8, z2: 7.12, y: 0.03, height: 1.04 });
  addRail(level.group, { x1: 8, z1: 5.5, x2: 8, z2: 7.12, y: 0.03, height: 1.04 });

  // exterior walls
  addWindowedWall(shell, {
    axis: 'x', fixed: -HOUSE.halfD, start: -8, end: 8, openings: [[-7.0, -5.4], [-1.5, -0.3], [5.5, 7.0]], sill: 1.0, head: 2.5,
  });
  addWindowedWall(shell, {
    axis: 'z', fixed: -HOUSE.halfW, start: -5.5, end: 5.5, openings: [[0.6, 3.0], [-3.0, -1.6]], sill: 0.64, head: 2.65,
  });
  addWindowedWall(front, {
    axis: 'z', fixed: HOUSE.halfW, start: -5.5, end: 5.5, openings: [[1.3, 3.9]], sill: 0.58, head: 2.68,
  });

  // exterior trim
  for (const [x, z] of [[-8, -5.5], [-8, 5.5], [8, -5.5], [8, 5.5]]) {
    addBox(shell, M.charredWood, 0.2, WALL_H, 0.2, x, WALL_H / 2, z);
  }
  addBox(shell, M.fascia, 16.12, 0.12, 0.16, 0, WALL_H - 0.07, 5.5);
  addBox(shell, M.fascia, 0.16, 0.12, 11.05, -7.97, WALL_H - 0.07, 0);
  addBox(front, M.fascia, 0.16, 0.12, 11.05, 7.97, WALL_H - 0.07, 0);

  // south façade
  addGlassWall(front, { x: -5.28, z: 5.46, width: 5.25, height: 3.05, panes: 3, door: true });
  addSlatScreen(front, { x: -7.64, z: 5.46, width: 0.62, height: 3.04, count: 6 });
  addBox(front, M.plaster, 0.18, 3.1, 0.2, -2.66, 1.55, 5.46);
  addGlassWall(front, { x: -0.12, z: 5.46, width: 4.82, height: 3.05, panes: 4 });
  addSlatScreen(front, { x: -0.95, z: 5.39, width: 1.9, height: 3.0, count: 19, depth: 0.055 });
  addGlassWall(front, { x: 5.14, z: 5.46, width: 5.16, height: 3.07, panes: 3, door: true });
  addBox(front, M.charredWood, 0.75, 3.1, 0.18, 7.63, 1.55, 5.46);
  addSlatScreen(front, { x: 7.34, z: 5.38, width: 0.56, height: 3.02, count: 7, depth: 0.07 });
  addBox(front, M.charredWood, 16.1, 0.17, 0.18, 0, 3.18, 5.46);

  // interior partitions – master suite
  const inner = makeGroup('l2-interior-walls', level.group);
  wallAlongZ(inner, M.partition, -5.5, 2.0, -2.62, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, 3.02, 5.5, -2.62, 3.15, 0, INNER_T);
  addBox(inner, M.partition, INNER_T, 0.55, 1.0, -2.62, 2.88, 2.52);
  addDoorFrame(inner, -2.62, 2.5, 1.0, 2.62, Math.PI / 2, M.walnutDark);
  wallAlongX(inner, M.partition, -8, -4.85, 0.42, 3.15, 0, INNER_T);
  wallAlongX(inner, M.partition, -3.78, -2.62, 0.42, 3.15, 0, INNER_T);
  addBox(inner, M.partition, 1.08, 0.45, INNER_T, -4.3, 2.93, 0.42);
  addDoorFrame(inner, -4.3, 0.42, 1.05, 2.7, 0, M.walnutDark);
  wallAlongZ(inner, M.partition, -5.5, -4.28, -5.2, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, -3.2, 0.42, -5.2, 3.15, 0, INNER_T);
  addDoorFrame(inner, -5.2, -3.74, 1.05, 2.55, Math.PI / 2, M.walnutDark);
  wallAlongX(inner, M.partition, -5.2, -2.62, -3.18, 3.15, 0, INNER_T);

  // east wing. The old door at z=0.53 opened onto the stair cheek and was
  // unreachable. Close that slot and put the bedroom/study door on the clear
  // corridor section south of the stair.
  wallAlongZ(inner, M.partition, -5.5, 0.0, 2.47, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, 0.0, 1.05, 2.47, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, 1.05, 1.9, 2.47, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, 2.95, 5.5, 2.47, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, 1.9, 2.95, 2.47, 0.45, 2.7, INNER_T);
  addDoorFrame(inner, 2.47, 2.425, 1.05, 2.7, Math.PI / 2, M.walnutDark);
  wallAlongX(inner, M.partition, 2.47, 2.98, -1.52, 3.15, 0, INNER_T);
  wallAlongX(inner, M.partition, 3.98, 6.15, -1.52, 3.15, 0, INNER_T);
  wallAlongX(inner, M.partition, 7.15, 8, -1.52, 3.15, 0, INNER_T);
  addDoorFrame(inner, 3.48, -1.52, 0.95, 2.55, 0, M.walnutDark);
  addDoorFrame(inner, 6.65, -1.52, 0.95, 2.55, 0, M.walnutDark);
  wallAlongZ(inner, M.partition, -5.5, -1.52, 5.2, 3.15, 0, INNER_T);
  addDoorFrame(inner, 5.2, -2.8, 1.0, 2.5, Math.PI / 2, M.walnutDark);

  // void and stair guards
  addRail(level.group, { x1: 0.08, z1: 2.05, x2: 0.08, z2: 5.32, y: 0.035, height: 1.05 });
  addRail(level.group, { x1: -2.45, z1: 2.05, x2: 0.08, z2: 2.05, y: 0.035, height: 1.05 });
  addRail(level.group, { x1: -2.45, z1: 5.32, x2: 0.08, z2: 5.32, y: 0.035, height: 1.05 });
  addRail(level.group, { x1: 0.28, z1: -2.95, x2: 0.28, z2: 1.45, y: 0.035, height: 1.03 });
  // Leave a gap at the south edge of the stairwell: this is the landing where
  // the upper flight begins. Two short side stubs keep the guard readable.
  addRail(level.group, { x1: 0.28, z1: 1.45, x2: 0.52, z2: 1.45, y: 0.035, height: 1.03 });
  addRail(level.group, { x1: 2.18, z1: 1.45, x2: 2.35, z2: 1.45, y: 0.035, height: 1.03 });

  // staircase level 2 -> level 3
  addStair(level.group, { x: 1.35, zStart: 1.3, width: 1.72, height: FLOOR_TO_FLOOR, railSide: -1 });

  // Balcony planters. They sit 62 cm inside the glass rail and the plants use
  // a compact crown, so no branch or leaf can pass through the balustrade.
  const buildBalconyPlanter = (name, cx, seedBase, autumnAt = -1) => {
    const g = makeGroup(name, level.group);
    g.position.set(cx, 0, 6.5);
    const w = 2.2;
    const d = 0.52;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addBox(g, M.blackMetal, 0.045, 0.05, 0.045, sx * (w / 2 - 0.08), 0.025, sz * (d / 2 - 0.08), { cast: false });
      }
    }
    addBox(g, M.charredWood, w, 0.46, d, 0, 0.28, 0);
    // fine vertical slats give the timber box a crafted edge
    for (let i = 0; i < 10; i += 1) {
      const px = -w / 2 + 0.16 + i * 0.21;
      for (const side of [-1, 1]) {
        addBox(g, M.woodSlat, 0.034, 0.34, 0.012, px, 0.3, side * (d / 2 + 0.008), { cast: false });
      }
    }
    for (const zs of [-1, 1]) {
      addBox(g, M.blackMetal, w + 0.04, 0.025, 0.032, 0, 0.505, zs * (d / 2 + 0.01), { cast: false });
    }
    for (const xs of [-1, 1]) {
      addBox(g, M.blackMetal, 0.032, 0.025, d + 0.04, xs * (w / 2 + 0.01), 0.505, 0, { cast: false });
    }
    addBox(g, M.soil, w - 0.12, 0.06, d - 0.1, 0, 0.47, 0, { cast: false });
    // irrigation drip line, tucked just under the soil surface
    addCyl(g, M.blackMetal, 0.008, 0.008, w - 0.22, 5, 0, 0.505, 0.02, { rz: Math.PI / 2, cast: false });

    [-0.72, 0, 0.72].forEach((sx, i) => {
      createShrub(g, {
        x: sx,
        z: i % 2 ? 0.04 : -0.02,
        y: 0.5,
        scale: i === 1 ? 0.46 : 0.42,
        seed: seedBase + i * 7,
        autumn: i === autumnAt,
        flower: i === 1,
        spread: 0.9,
      });
    });
    createOrnamentalGrass(g, { x: -0.98, z: 0, y: 0.5, scale: 0.47, seed: seedBase + 20 });
    createOrnamentalGrass(g, { x: 0.98, z: 0.02, y: 0.5, scale: 0.4, seed: seedBase + 21 });
  };
  buildBalconyPlanter('balcony-planter-a', -6.7, 620, -1);
  buildBalconyPlanter('balcony-planter-b', 6.7, 630, 1);

  // ceiling beams and light coves
  for (let x = 3.1; x <= 7.4; x += 1.35) {
    addBox(level.group, M.walnutDark, 0.12, 0.16, 6.5, x, 3.16, 2.1);
  }
  addDownlight(level.group, -5.3, 3.18, 3.2);
  addDownlight(level.group, -0.1, 3.18, 4.1);
  addDownlight(level.group, 5.3, 3.18, 2.7);
  addDownlight(level.group, 6.7, 3.18, -3.5);

  levels[2] = level;
}

/* ── Level 3 ─────────────────────────────────────────────── */

function buildLevel3(levels, parent) {
  const meta = LEVELS[2];
  const level = { ...meta, group: makeGroup('level-3', parent) };
  level.group.position.y = F3_Y;
  const shell = makeGroup('l3-shell', level.group);
  const front = makeGroup('l3-front', level.group);
  level.shell = shell;
  level.front = front;

  const holes = [{ x1: 0.32, x2: 2.35, z1: -2.95, z2: 1.45 }];
  addSlabWithHoles(level.group, {
    x1: -8, x2: 8, z1: -5.5, z2: 6.4, thickness: 0.28, holes, mat: M.ceiling,
  });
  // interior oak finish
  addFinishWithHoles(level.group, {
    x1: -8, x2: 2.45, z1: -5.5, z2: 2.8, thickness: 0.04, y: 0.04, holes, mat: M.oak,
  });
  // terrace deck
  addBox(level.group, M.deck, 5.55, 0.045, 11.9, 5.225, 0.025, 0.45, { cast: false });
  addBox(level.group, M.deck, 10.45, 0.045, 3.6, -2.775, 0.025, 4.6, { cast: false });
  for (let z = -5.3; z < 6.3; z += 0.38) {
    addBox(level.group, M.deckSide, 5.5, 0.006, 0.012, 5.225, 0.05, z, { cast: false });
  }
  for (let z = 2.95; z < 6.35; z += 0.38) {
    addBox(level.group, M.deckSide, 10.4, 0.006, 0.012, -2.775, 0.05, z, { cast: false });
  }
  addBox(level.group, M.brass, 0.03, 0.052, 8.3, 2.45, 0.048, -1.35, { cast: false });
  addBox(level.group, M.brass, 10.45, 0.052, 0.03, -2.775, 0.048, 2.8, { cast: false });

  // outer fascia
  addBox(level.group, M.fascia, 16.12, 0.34, 0.14, 0, -0.1, 6.47);
  addBox(level.group, M.fascia, 0.14, 0.34, 11.9, 8.0, -0.1, 0.45);
  addBox(level.group, M.fascia, 0.14, 0.34, 11.9, -8.0, -0.1, 0.45);

  // outer walls – enclosed volume sits west, garden wraps east
  addWindowedWall(shell, {
    axis: 'x', fixed: -5.5, start: -8, end: 2.45, openings: [[-7.1, -5.4], [-1.5, 0.3]], sill: 0.95, head: 2.5,
  });
  addWindowedWall(shell, {
    axis: 'z', fixed: -8, start: -5.5, end: 2.8, openings: [[-3.3, -1.5], [0.4, 1.7]], sill: 0.85, head: 2.5,
  });

  // south + east glazing belongs to the cutaway set
  addGlassWall(front, { x: -2.78, z: 2.74, width: 10.4, height: 3.08, panes: 5, door: true, transom: 2.25 });
  addSlatScreen(front, { x: -6.95, z: 2.67, width: 1.7, height: 3.0, count: 17, depth: 0.055 });
  addBox(front, M.charredWood, 10.5, 0.16, 0.18, -2.78, 3.18, 2.75);
  addGlassWall(front, { x: 2.4, z: -1.35, width: 8.25, height: 3.08, rotation: Math.PI / 2, panes: 4, door: true });
  addSlatScreen(front, { x: 2.33, z: -4.6, width: 1.45, height: 3.0, rotation: Math.PI / 2, count: 14, depth: 0.06 });

  // perimeter rails, with planted edges
  addRail(level.group, { x1: -8, z1: 6.34, x2: 8, z2: 6.34, y: 0.055, height: 1.05, postStep: 2.0 });
  addRail(level.group, { x1: 8, z1: -5.5, x2: 8, z2: 6.34, y: 0.055, height: 1.05, postStep: 2.0 });
  addRail(level.group, { x1: -8, z1: 6.34, x2: -8, z2: 2.8, y: 0.055, height: 1.05 });

  // Planted verges are pulled 70 cm in from the glass rail; the old beds sat
  // against it and their crowns passed straight through the balustrade.
  const buildVerge = (cx, w, seedBase, flower) => {
    const g = makeGroup('terrace-verge', level.group);
    g.position.set(cx, 0, 5.65);
    const d = 0.44;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addBox(g, M.blackMetal, 0.04, 0.05, 0.04, sx * (w / 2 - 0.08), 0.025, sz * (d / 2 - 0.07), { cast: false });
      }
    }
    addBox(g, M.charredWood, w, 0.46, d, 0, 0.28, 0);
    for (let i = 0; i < Math.max(4, Math.floor(w / 0.21)); i += 1) {
      const px = -w / 2 + 0.16 + i * 0.21;
      for (const side of [-1, 1]) {
        addBox(g, M.woodSlat, 0.032, 0.34, 0.012, px, 0.3, side * (d / 2 + 0.008), { cast: false });
      }
    }
    for (const zs of [-1, 1]) {
      addBox(g, M.blackMetal, w + 0.04, 0.025, 0.03, 0, 0.505, zs * (d / 2 + 0.01), { cast: false });
    }
    for (const xs of [-1, 1]) {
      addBox(g, M.blackMetal, 0.03, 0.025, d + 0.04, xs * (w / 2 + 0.01), 0.505, 0, { cast: false });
    }
    addBox(g, M.soil, w - 0.12, 0.06, d - 0.1, 0, 0.47, 0, { cast: false });
    addCyl(g, M.blackMetal, 0.008, 0.008, w - 0.2, 5, 0, 0.505, 0.02, { rz: Math.PI / 2, cast: false });

    [-w * 0.23, w * 0.23].forEach((sx, i) => {
      createShrub(g, {
        x: sx,
        z: i % 2 ? -0.02 : 0.03,
        y: 0.5,
        scale: i === 0 ? 0.44 : 0.42,
        seed: seedBase + i * 9,
        autumn: i === 0,
        flower: flower && i === 1,
        spread: 0.9,
      });
    });
    createOrnamentalGrass(g, { x: 0.02, z: 0, y: 0.5, scale: 0.45, seed: seedBase + 20 });
    createOrnamentalGrass(g, { x: w * 0.34, z: 0.02, y: 0.5, scale: 0.38, seed: seedBase + 21 });
  };
  buildVerge(-6.4, 2.5, 711, false);
  buildVerge(-2.4, 2.1, 721, true);
  buildVerge(1.0, 1.8, 731, false);

  // long east planter, also moved inboard from the glass
  const eastBed = makeGroup('terrace-east-verge', level.group);
  eastBed.position.set(7.35, 0, 1.1);
  const ew = 0.46;
  const ed = 3.3;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(eastBed, M.blackMetal, 0.04, 0.05, 0.04, sx * (ew / 2 - 0.07), 0.025, sz * (ed / 2 - 0.09), { cast: false });
    }
  }
  addBox(eastBed, M.charredWood, ew, 0.46, ed, 0, 0.28, 0);
  for (let i = 0; i < 14; i += 1) {
    const pz = -ed / 2 + 0.18 + i * 0.21;
    addBox(eastBed, M.woodSlat, 0.012, 0.34, 0.033, -(ew / 2 + 0.008), 0.3, pz, { cast: false });
  }
  for (const xs of [-1, 1]) {
    addBox(eastBed, M.blackMetal, 0.03, 0.025, ed + 0.04, xs * (ew / 2 + 0.01), 0.505, 0, { cast: false });
  }
  for (const zs of [-1, 1]) {
    addBox(eastBed, M.blackMetal, ew + 0.04, 0.025, 0.03, 0, 0.505, zs * (ed / 2 + 0.01), { cast: false });
  }
  addBox(eastBed, M.soil, ew - 0.1, 0.06, ed - 0.14, 0, 0.47, 0, { cast: false });
  addCyl(eastBed, M.blackMetal, 0.008, 0.008, ed - 0.2, 5, 0.02, 0.505, 0, { rx: Math.PI / 2, cast: false });
  [-1.05, 0.1, 1.25].forEach((pz, i) => {
    createShrub(eastBed, {
      x: 0,
      z: pz,
      y: 0.5,
      scale: i === 1 ? 0.43 : 0.38,
      seed: 740 + i * 8,
      autumn: i === 2,
      flower: i === 1,
      spread: 0.86,
    });
  });
  createOrnamentalGrass(eastBed, { x: 0.02, z: -0.5, y: 0.5, scale: 0.4, seed: 760 });
  createOrnamentalGrass(eastBed, { x: 0.02, z: 2.0, y: 0.5, scale: 0.42, seed: 761 });

  // light timber pergola across the east terrace
  const pergola = makeGroup('pergola', level.group);
  const px1 = 3.15;
  const px2 = 7.62;
  const pz1 = -3.25;
  const pz2 = 4.95;
  for (const [x, z] of [[px1, pz1], [px1, pz2], [px2, pz1], [px2, pz2]]) {
    addBox(pergola, M.blackMetal, 0.16, 0.09, 0.16, x, 0.1, z);
    addBox(pergola, M.charredWood, 0.13, 2.84, 0.13, x, 1.49, z);
    addBox(pergola, M.brass, 0.17, 0.04, 0.17, x, 0.27, z, { cast: false });
  }
  addBox(pergola, M.charredWood, 0.14, 0.18, pz2 - pz1 + 0.3, px1, 2.91, (pz1 + pz2) / 2);
  addBox(pergola, M.charredWood, 0.14, 0.18, pz2 - pz1 + 0.3, px2, 2.91, (pz1 + pz2) / 2);
  addBox(pergola, M.charredWood, px2 - px1, 0.16, 0.14, (px1 + px2) / 2, 2.93, pz1);
  addBox(pergola, M.charredWood, px2 - px1, 0.16, 0.14, (px1 + px2) / 2, 2.93, pz2);
  for (let x = px1 + 0.18; x < px2; x += 0.28) {
    addBox(pergola, M.woodSlat, 0.045, 0.075, pz2 - pz1 + 0.15, x, 3.01, (pz1 + pz2) / 2);
  }
  // Grounded climbing vines replace the old floating shrub blobs on the posts.
  createClimbingVine(pergola, { x: px1, z: pz1, y: 0.05, height: 2.55, radius: 0.22, seed: 810 });
  createClimbingVine(pergola, { x: px1, z: pz2, y: 0.05, height: 2.55, radius: 0.22, seed: 812 });

  // interior partitions
  const inner = makeGroup('l3-interior-walls', level.group);
  wallAlongZ(inner, M.partition, -5.5, -4.42, -2.62, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, -3.42, 0.15, -2.62, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, 2.35, 2.8, -2.62, 3.15, 0, INNER_T);
  addDoorFrame(inner, -2.62, -3.92, 0.98, 2.55, Math.PI / 2, M.walnutDark);
  addBox(inner, M.partition, INNER_T, 0.5, 2.2, -2.62, 2.9, 1.25);
  addDoorFrame(inner, -2.62, 1.25, 2.16, 2.65, Math.PI / 2, M.charredWood);
  wallAlongX(inner, M.partition, -8, -2.62, -1.62, 3.15, 0, INNER_T);
  wallAlongZ(inner, M.partition, -5.5, -2.35, 0.02, 3.15, 0, INNER_T);
  wallAlongX(inner, M.partition, -2.62, -1.75, -2.9, 3.15, 0, INNER_T);
  wallAlongX(inner, M.partition, -0.75, 0.02, -2.9, 3.15, 0, INNER_T);
  addDoorFrame(inner, -1.25, -2.9, 0.96, 2.45, 0, M.walnutDark);

  // stairwell guard (the stair from level 2 arrives below)
  addRail(level.group, { x1: 0.28, z1: -2.95, x2: 0.28, z2: 1.45, y: 0.055, height: 1.03 });
  addRail(level.group, { x1: 0.28, z1: 1.45, x2: 2.35, z2: 1.45, y: 0.055, height: 1.03 });

  // hanging rice-paper lanterns under the pergola
  for (let z = -2.4; z <= 4.2; z += 1.65) {
    addCyl(level.group, M.blackMetal, 0.006, 0.006, 0.34, 5, 5.35, 2.76, z, { cast: false });
    addCyl(level.group, M.lampPaper, 0.15, 0.2, 0.24, 16, 5.35, 2.55, z, { cast: false });
  }

  levels[3] = level;
}

/* ── Shared base, steps, canopy and landscape walls ──────── */

function buildBase(parent) {
  const base = makeGroup('plinth', parent);
  addBox(base, M.stoneDark, 17.4, 0.32, 12.4, 0, 0.16, 0);
  addBox(base, M.stone, 16.9, 0.16, 11.9, 0, 0.39, 0);
  addBox(base, M.fascia, 17.0, 0.055, 0.1, 0, 0.33, 5.99);
  addBox(base, M.fascia, 0.1, 0.055, 12.0, 8.44, 0.33, 0);
  addBox(base, M.fascia, 0.1, 0.055, 12.0, -8.44, 0.33, 0);
  addBox(base, M.marbleDark, 5.5, 0.05, 1.5, 0, 0.47, 5.93, { cast: false });

  // covered stone veranda beneath the level-2 balcony
  addBox(base, M.travertine, 16.8, 0.45, 1.72, 0, 0.225, 6.36);
  addBox(base, M.fascia, 16.9, 0.1, 0.14, 0, 0.42, 7.22);
  addBox(base, M.stoneLight, 5.6, 0.14, 0.9, 0, 0.31, 7.6);
  addBox(base, M.stoneLight, 6.5, 0.15, 0.92, 0, 0.15, 8.05);
  addBox(base, M.gravel, 5.7, 0.02, 2.2, 0, 0.02, 9.2, { cast: false });

  // service plinth at back, subtly stepped
  addBox(base, M.stoneDark, 4.0, 0.28, 1.4, -4.0, 0.14, -6.55);
  return base;
}

export function buildArchitecture(scene) {
  const root = makeGroup('architecture', scene);
  const levels = {};
  const base = buildBase(root);
  buildLevel1(levels, root);
  buildLevel2(levels, root);
  buildLevel3(levels, root);
  const roof = buildRoof(root);

  // roof garden bed, a quiet fifth façade
  const cutaways = [levels[1].front, levels[2].front, levels[3].front];
  return { root, base, levels, roof, cutaways };
}

