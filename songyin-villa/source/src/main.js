import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildArchitecture } from './architecture.js';
import { buildInteriors } from './interiors.js';
import { buildGarden } from './garden.js';
import { createLighting } from './lighting.js';
import { createLabelLayer } from './labels.js';
import { LEVELS, VIEW_PRESETS, getFloorView, F1_Y, F2_Y, F3_Y, ROOF_Y } from './config.js';
import { mergeStaticMeshes } from './utils.js';
import { M } from './materials.js';
import { buildCollisionWorld } from './game/collisionWorld.js';
import { GameMode } from './game/gameMode.js';

const sceneRoot = document.getElementById('scene-root');
const loading = document.getElementById('loading');
const loadingBar = document.getElementById('loading-bar');
const loadingNote = document.getElementById('loading-note');
const errorScreen = document.getElementById('error-screen');

const state = {
  activeFloor: 0,
  cutaway: false,
  exploded: false,
  labels: true,
  roof: true,
  autoRotate: true,
  autoTime: false,
  time: 15.5,
  view: 'overview',
};

let renderer;
let scene;
let camera;
let controls;
let world;
let lighting;
let labelLayer;
let camTween = null;
let game = null;
let showcaseSnapshot = null;
let elapsed = 0;
let lastFrameTime = performance.now();
let uiRefreshAccumulator = 0;

const floorOffsets = { 1: 0, 2: 0, 3: 0, roof: 0 };
const explodeTargets = { 1: 0, 2: 2.15, 3: 4.3, roof: 6.45 };
const baseY = {
  1: F1_Y,
  2: F2_Y,
  3: F3_Y,
  roof: ROOF_Y,
};

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function setProgress(percent, note) {
  if (loadingBar) loadingBar.style.width = `${percent}%`;
  if (note && loadingNote) loadingNote.textContent = note;
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

function formatTime(t) {
  const totalMinutes = Math.round((t % 24) * 60);
  const h = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function init() {
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
  } catch (err) {
    showError(err);
    return;
  }
  if (!renderer.capabilities.isWebGL2) {
    showError(new Error('WebGL 2 unavailable'));
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 900 ? 1.45 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // The sun only moves when the time changes, so redraw the shadow atlas
  // on demand instead of once per camera frame.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.domElement.setAttribute('aria-label', '松隐三层新中式别墅三维视图，可拖拽旋转');
  sceneRoot.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 300);

  const mobile = window.innerWidth < 900;
  const startView = mobile ? VIEW_PRESETS.overviewMobile : VIEW_PRESETS.overview;
  camera.position.set(...startView.position);
  camera.fov = startView.fov;
  camera.updateProjectionMatrix();

  controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...startView.target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.rotateSpeed = 0.56;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.7;
  controls.screenSpacePanning = false;
  controls.minDistance = 5.5;
  controls.maxDistance = 74;
  controls.minPolarAngle = 0.08;
  controls.maxPolarAngle = Math.PI * 0.486;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.33;
  controls.enablePan = true;
  controls.update();

  initObservers();
  boot();
}

async function boot() {
  try {
    setProgress(8, 'RAISING THREE STOREYS');
    await nextFrame();
    const architecture = buildArchitecture(scene);
    setProgress(35, 'FURNISHING ROOMS');
    await nextFrame();
    buildInteriors(architecture.levels);
    setProgress(61, 'PLACING STONE · WATER · PINE');
    await nextFrame();
    const garden = buildGarden(scene);
    setProgress(78, 'FITTING INVISIBLE COLLISION');
    await nextFrame();
    // Build the collision layer before the visual meshes are batched: the
    // furniture groups still exist at this point, so we can derive clean AABBs.
    const collision = buildCollisionWorld(architecture);
    setProgress(82, 'BATCHING CARPENTRY');
    await nextFrame();
    // Fold the authored joinery into material batches; keep water, koi and
    // cutaway walls as independent objects.
    mergeStaticMeshes(architecture.base);
    for (const id of [1, 2, 3]) {
      const level = architecture.levels[id];
      mergeStaticMeshes(level.group, { exclude: [level.front] });
      mergeStaticMeshes(level.front);
    }
    mergeStaticMeshes(architecture.roof);
    mergeStaticMeshes(garden.root);
    setProgress(88, 'LIGHTING THE HOUSE');
    await nextFrame();
    lighting = createLighting({
      scene,
      renderer,
      levels: architecture.levels,
      garden,
    });
    setProgress(92, 'WRITING ROOM NAMES');
    await nextFrame();

    world = {
      ...architecture,
      garden,
      levels: architecture.levels,
      collision,
    };

    labelLayer = createLabelLayer({
      scene,
      levels: architecture.levels,
      camera,
      onSelect: handleLabelSelect,
    });

    game = new GameMode({
      scene,
      camera,
      renderer,
      controls,
      world,
      lighting,
      enterScene: enterLifeScene,
      exitScene: exitLifeScene,
    });

    lighting.applyTime(state.time);
    applyMode({ animateCamera: false });
    updateTimeUI();
    setProgress(92, 'WARMING LIFE MODE');
    await nextFrame();
    game.prewarm(renderer);
    setProgress(100, 'WELCOME HOME');
    await nextFrame();
    bindUI();
    $('#life-entry')?.addEventListener('click', () => game.start());
    syncFloorUI();
    syncToolUI();
    syncViewUI();
    updateInfoPanel();
    updateModeBadge();
    resize();
    await nextFrame();

    // First render compiles shaders while the curtain is still drawn.
    renderer.render(scene, camera);
    camera.updateMatrixWorld();
    labelLayer.update({
      activeFloor: state.activeFloor,
      enabled: state.labels,
      cutaway: state.cutaway,
      exploded: state.exploded,
      width: window.innerWidth,
      height: window.innerHeight,
    });

    setTimeout(() => {
      loading.classList.add('is-hidden');
      setTimeout(() => loading.remove(), 1200);
    }, 380);

    renderer.setAnimationLoop(tick);
    window.__SONGYIN__ = { scene, camera, renderer, controls, world, lighting, state, game, collision };
  } catch (err) {
    console.error(err);
    showError(err);
  }
}

function showError(err) {
  console.error(err);
  if (loading) loading.classList.add('is-hidden');
  if (errorScreen) errorScreen.hidden = false;
}

/* ── UI binding ───────────────────────────────────────────── */

function bindUI() {
  $$('.floor-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const floor = Number(btn.dataset.floor);
      selectFloor(floor);
    });
  });

  $$('.time-presets button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.autoTime = false;
      setTime(Number(btn.dataset.time));
      syncAtmosphereUI();
    });
  });

  const slider = $('#time-slider');
  slider?.addEventListener('input', () => {
    state.autoTime = false;
    setTime(Number(slider.value));
    syncAtmosphereUI();
  });

  $('#auto-time')?.addEventListener('click', () => {
    state.autoTime = !state.autoTime;
    syncAtmosphereUI();
  });

  $('#tool-cutaway')?.addEventListener('click', () => toggleCutaway());
  $('#tool-explode')?.addEventListener('click', () => toggleExplode());
  $('#tool-labels')?.addEventListener('click', () => toggleLabels());
  $('#tool-roof')?.addEventListener('click', () => toggleRoof());

  $('#orbit-toggle')?.addEventListener('click', () => {
    state.autoRotate = !state.autoRotate;
    controls.autoRotate = state.autoRotate && !camTween;
    syncViewUI();
  });

  $$('.view-dock [data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.view;
      if (view === 'overview') {
        state.view = 'overview';
        selectFloor(0);
      } else if (view === 'terrace') {
        state.view = 'terrace';
        if (state.activeFloor !== 3) {
          applyActiveFloor(3, { animateCamera: false, isolate: true });
        }
        state.autoRotate = false;
        controls.autoRotate = false;
        moveCamera(VIEW_PRESETS.terrace, 1.4);
        syncViewUI();
      } else {
        if (state.activeFloor !== 0) {
          applyActiveFloor(0, { animateCamera: false, isolate: false });
        }
        state.view = view;
        state.autoRotate = false;
        controls.autoRotate = false;
        moveCamera(VIEW_PRESETS[view], 1.5);
        syncViewUI();
      }
    });
  });

  $('#enter-house')?.addEventListener('click', () => {
    if (state.activeFloor === 0) selectFloor(1);
    else if (state.activeFloor === 1) selectFloor(2);
    else if (state.activeFloor === 2) selectFloor(3);
    else selectFloor(0);
  });

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', resize);

  renderer.domElement.addEventListener('pointerdown', () => {
    if (game?.active) return;
    sceneRoot.classList.add('is-dragging');
    if (state.autoRotate) {
      // Keep the user's choice, but allow precision while dragging.
      controls.autoRotate = false;
    }
  });
  window.addEventListener('pointerup', () => {
    sceneRoot.classList.remove('is-dragging');
    controls.autoRotate = state.autoRotate && !camTween;
  });

  controls.addEventListener('start', () => {
    camTween = null;
  });
}

function onKeyDown(event) {
  if (game?.active) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;

  if (event.key === '0' || event.key === '`') selectFloor(0);
  if (event.key === '1') selectFloor(1);
  if (event.key === '2') selectFloor(2);
  if (event.key === '3') selectFloor(3);
  if (event.key.toLowerCase() === 'c') toggleCutaway();
  if (event.key.toLowerCase() === 'e') toggleExplode();
  if (event.key.toLowerCase() === 'l') toggleLabels();
  if (event.key.toLowerCase() === 'r') toggleRoof();
  if (event.code === 'Space') {
    event.preventDefault();
    state.autoRotate = !state.autoRotate;
    controls.autoRotate = state.autoRotate && !camTween;
    syncViewUI();
  }
}

/* ── Scene state ──────────────────────────────────────────── */

function selectFloor(floor) {
  state.activeFloor = floor;
  state.exploded = false;
  state.autoRotate = false;
  controls.autoRotate = false;
  if (floor === 0) {
    state.cutaway = false;
    state.roof = true;
    state.view = 'overview';
    applyMode({ animateCamera: true, cameraPreset: VIEW_PRESETS.overview });
  } else {
    state.cutaway = true;
    state.roof = false;
    state.view = `floor-${floor}`;
    applyMode({ animateCamera: true, cameraPreset: getFloorView(floor, window.innerWidth < 900) });
  }
  syncFloorUI();
  syncToolUI();
  syncViewUI();
  updateInfoPanel();
  updateModeBadge();
}

function applyActiveFloor(floor, { animateCamera = false, isolate = true } = {}) {
  state.activeFloor = floor;
  state.exploded = false;
  if (floor === 0) {
    state.cutaway = false;
    state.roof = true;
  } else {
    state.cutaway = true;
    state.roof = false;
  }
  applyMode({ animateCamera, cameraPreset: floor === 0 ? VIEW_PRESETS.overview : getFloorView(floor, window.innerWidth < 900) });
  syncFloorUI();
  syncToolUI();
  syncViewUI();
  updateInfoPanel();
  updateModeBadge();
}

function enterLifeScene() {
  if (showcaseSnapshot) return;
  showcaseSnapshot = {
    state: { ...state },
    camera: camera.position.clone(),
    target: controls.target.clone(),
    fov: camera.fov,
    near: camera.near,
  };
  camTween = null;
  state.activeFloor = 0;
  state.cutaway = false;
  state.exploded = false;
  state.labels = false;
  state.autoRotate = false;
  state.autoTime = false;
  state.roof = true;
  state.view = 'life';
  controls.enabled = false;
  controls.autoRotate = false;
  applyMode({ animateCamera: false });
  document.body.classList.add('life-mode');
  renderer.shadowMap.needsUpdate = true;
}

function exitLifeScene() {
  if (!showcaseSnapshot) return;
  const snapshot = showcaseSnapshot;
  showcaseSnapshot = null;
  Object.assign(state, snapshot.state);
  camTween = null;
  controls.enabled = true;
  controls.target.copy(snapshot.target);
  camera.position.copy(snapshot.camera);
  camera.fov = snapshot.fov;
  camera.near = snapshot.near;
  camera.updateProjectionMatrix();
  lighting.applyTime(snapshot.state.time);
  applyMode({ animateCamera: false });
  controls.autoRotate = snapshot.state.autoRotate;
  controls.update();
  document.body.classList.remove('life-mode', 'game-paused', 'game-first-person');
  labelLayer?.measure();
  syncFloorUI();
  syncToolUI();
  syncViewUI();
  updateInfoPanel();
  updateModeBadge();
  updateTimeUI();
  renderer.shadowMap.needsUpdate = true;
}

function applyMode({ animateCamera = false, cameraPreset = null } = {}) {
  const { levels, roof, cutaways } = world;
  for (const id of [1, 2, 3]) {
    const level = levels[id];
    level.group.visible = state.activeFloor === 0 || state.activeFloor === id;
    level.group.position.y = baseY[id] + floorOffsets[id];
  }
  const roofAllowed = state.activeFloor === 0 || state.activeFloor === 3;
  roof.visible = state.roof && roofAllowed;
  roof.position.y = baseY.roof + floorOffsets.roof;
  cutaways.forEach((g) => { g.visible = !state.cutaway; });

  // Interior partitions turn into a light x-ray skin in cutaway view, so every
  // room can be read without losing the plan.
  const xray = state.cutaway;
  if (M.partition.transparent !== xray) {
    M.partition.transparent = xray;
    M.partition.opacity = xray ? 0.16 : 1;
    M.partition.depthWrite = !xray;
    M.partition.needsUpdate = true;
  }
  lighting?.setFloorFocus(state.activeFloor > 0);
  renderer.shadowMap.needsUpdate = true;

  if (animateCamera && cameraPreset) {
    moveCamera(cameraPreset, 1.5);
  }
  updateModeBadge();
}

function toggleCutaway() {
  state.cutaway = !state.cutaway;
  if (state.activeFloor === 0) {
    state.roof = !state.cutaway;
  }
  applyMode();
  syncToolUI();
  updateModeBadge();
}

function toggleExplode() {
  state.exploded = !state.exploded;
  state.autoRotate = false;
  controls.autoRotate = false;
  if (state.exploded) {
    state.activeFloor = 0;
    state.cutaway = true;
    state.roof = false;
    state.view = 'exploded';
    applyMode();
    moveCamera({
      position: window.innerWidth < 900 ? [29, 32, 36] : [24, 31, 35],
      target: [0, 8.4, 0.3],
      fov: window.innerWidth < 900 ? 44 : 37,
    }, 1.7);
  } else {
    state.cutaway = false;
    state.roof = true;
    state.view = 'overview';
    applyMode();
    moveCamera(VIEW_PRESETS.overview, 1.6);
  }
  syncFloorUI();
  syncToolUI();
  syncViewUI();
  updateInfoPanel();
  updateModeBadge();
}

function toggleLabels() {
  state.labels = !state.labels;
  syncToolUI();
}

function toggleRoof() {
  if (state.activeFloor === 1 || state.activeFloor === 2) return;
  state.roof = !state.roof;
  applyMode();
  syncToolUI();
  updateModeBadge();
}

function setTime(t) {
  state.time = ((t % 24) + 24) % 24;
  lighting.applyTime(state.time);
  updateTimeUI();
  updateModeBadge();
}

function moveCamera(preset, duration = 1.4) {
  if (!preset) return;
  const presetPos = window.innerWidth < 900 && preset === VIEW_PRESETS.overview
    ? VIEW_PRESETS.overviewMobile.position
    : preset.position;
  const targetPos = preset.target;
  camTween = {
    start: performance.now(),
    duration: duration * 1000,
    fromPos: camera.position.clone(),
    toPos: new THREE.Vector3(...presetPos),
    fromTarget: controls.target.clone(),
    toTarget: new THREE.Vector3(...targetPos),
    fromFov: camera.fov,
    toFov: preset.fov ?? camera.fov,
  };
  state.autoRotate = false;
  controls.autoRotate = false;
  syncViewUI();
}

/* ── UI sync ─────────────────────────────────────────────── */

function syncFloorUI() {
  $$('.floor-btn').forEach((btn) => {
    btn.classList.toggle('is-active', Number(btn.dataset.floor) === state.activeFloor);
  });
}

function syncToolUI() {
  const cut = $('#tool-cutaway');
  const exp = $('#tool-explode');
  const lab = $('#tool-labels');
  const roof = $('#tool-roof');
  cut?.classList.toggle('is-on', state.cutaway);
  exp?.classList.toggle('is-on', state.exploded);
  lab?.classList.toggle('is-on', state.labels);
  roof?.classList.toggle('is-on', state.roof);
  if (roof) {
    const disabled = state.activeFloor === 1 || state.activeFloor === 2;
    roof.disabled = disabled;
    roof.title = disabled ? '单层查看时屋顶不可见' : '显示屋顶 (R)';
  }
  if (cut) cut.setAttribute('aria-pressed', String(state.cutaway));
  if (exp) exp.setAttribute('aria-pressed', String(state.exploded));
  if (lab) lab.setAttribute('aria-pressed', String(state.labels));
  if (roof) roof.setAttribute('aria-pressed', String(state.roof));
}

function syncViewUI() {
  const orbit = $('#orbit-toggle');
  orbit?.classList.toggle('is-on', state.autoRotate);
  const dockButtons = $$('.view-dock [data-view]');
  const map = { overview: 'overview', entry: 'entry', garden: 'garden', terrace: 'terrace', exploded: '' };
  dockButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.view === map[state.view]));
  const auto = $('#auto-time');
  auto?.classList.toggle('is-on', state.autoTime);
  auto?.setAttribute('aria-pressed', String(state.autoTime));
}

function updateInfoPanel() {
  const infoIndex = $('#info-index');
  const infoEn = $('#info-en');
  const infoTitle = $('#info-title');
  const infoDesc = $('#info-desc');
  const roomTags = $('#room-tags');
  const enter = $('#enter-house span');
  if (!infoIndex) return;

  if (state.activeFloor === 0) {
    infoIndex.textContent = state.exploded ? 'EXPLODED AXONOMETRIC' : 'OVERVIEW';
    infoEn.textContent = 'THE WHOLE HOUSE';
    infoTitle.textContent = '山院入画';
    infoDesc.textContent = '以白墙、深木、青石为骨，三重檐口层层退让。前庭水景、侧院松影与空中茶园，共同围合出一座可游可居的当代东方宅邸。';
    roomTags.innerHTML = '<span>前庭</span><span>水庭</span><span>观景阳台</span><span>空中茶园</span>';
    enter.textContent = '展开室内';
    return;
  }

  const meta = LEVELS.find((item) => item.id === state.activeFloor);
  if (!meta) return;
  infoIndex.textContent = meta.code;
  infoEn.textContent = meta.en;
  infoTitle.textContent = `${meta.name} · ${meta.title}`;
  infoDesc.textContent = meta.desc;
  roomTags.innerHTML = meta.rooms
    .map(([name, , area]) => `<span>${name}${area ? ` ${area}㎡` : ''}</span>`)
    .join('');
  enter.textContent = state.activeFloor === 3 ? '回到全栋' : `前往${meta.name === '一层' ? '二层' : '三层'}`;
}

function updateModeBadge() {
  const text = $('#mode-text');
  if (!text) return;
  if (state.exploded) text.textContent = '分层分解 · 结构轴测';
  else if (state.activeFloor > 0) {
    const meta = LEVELS.find((item) => item.id === state.activeFloor);
    text.textContent = `${meta.code} · ${state.cutaway ? '剖视模式' : '外观模式'}`;
  } else if (state.cutaway) text.textContent = '全栋剖视 · 空间漫游';
  else text.textContent = '外观全览 · 庭院';
}

function updateTimeUI() {
  const clockEl = $('#clock');
  const phaseEl = $('#phase');
  const slider = $('#time-slider');
  if (clockEl) clockEl.textContent = formatTime(state.time);
  if (phaseEl) {
    const phase = lighting ? lighting.state.phase : '午后';
    phaseEl.textContent = `${phase} · 晴`;
  }
  if (slider && document.activeElement !== slider) slider.value = String(state.time);
  const orb = $('#sun-orb');
  if (orb && lighting) {
    orb.classList.toggle('is-night', lighting.state.night > 0.62);
    orb.classList.toggle('is-dusk', lighting.state.night <= 0.62 && lighting.state.night > 0.18);
  }
  $$('.time-presets button').forEach((btn) => {
    btn.classList.toggle('is-active', Math.abs(Number(btn.dataset.time) - state.time) < 0.45);
  });
  $('#auto-time')?.classList.toggle('is-on', state.autoTime);
  $('#auto-time')?.setAttribute('aria-pressed', String(state.autoTime));
}

function syncAtmosphereUI() {
  syncViewUI();
  updateTimeUI();
}

/* ── Labels ───────────────────────────────────────────────── */

function handleLabelSelect(data) {
  if (data.floor > 0) {
    if (state.activeFloor !== data.floor) {
      selectFloor(data.floor);
    } else {
      // A second click on a room label gently re-centres the floor view.
      const view = getFloorView(data.floor, window.innerWidth < 900);
      const base = baseY[data.floor];
      moveCamera({
        position: view.position,
        target: [data.x * 0.55, base + 1.35, data.z * 0.55],
        fov: view.fov,
      }, 1.0);
    }
    return;
  }

  if (data.name === '水庭') {
    if (state.activeFloor !== 0) applyActiveFloor(0, { animateCamera: false });
    state.view = 'garden';
    moveCamera(VIEW_PRESETS.garden, 1.4);
  } else if (data.name === '听松亭') {
    if (state.activeFloor !== 0) applyActiveFloor(0, { animateCamera: false });
    moveCamera({ position: [21, 8, -2.5], target: [10.8, 1.8, -10], fov: 37 }, 1.3);
  } else if (data.name === '月洞门') {
    if (state.activeFloor !== 0) applyActiveFloor(0, { animateCamera: false });
    moveCamera({ position: [-4, 5.5, 17], target: [-11.5, 1.5, 5], fov: 38 }, 1.3);
  } else if (data.name === '屋顶花园') {
    if (state.activeFloor !== 0) applyActiveFloor(0, { animateCamera: false });
    state.roof = true;
    applyMode();
    syncToolUI();
    moveCamera({ position: [14, 24, 27], target: [-1, 10.5, -1], fov: 36 }, 1.3);
  }
  syncViewUI();
}

/* ── Animation loop ───────────────────────────────────────── */

function tick() {
  const now = performance.now();
  const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
  lastFrameTime = now;
  elapsed += dt;

  if (game?.active) {
    game.update(dt);
    animateWorld(dt);
    renderer.render(scene, camera);
    return;
  }

  if (state.autoTime) {
    state.time = (state.time + dt * 0.12) % 24;
    lighting.applyTime(state.time);
    uiRefreshAccumulator += dt;
    if (uiRefreshAccumulator > 0.12) {
      updateTimeUI();
      uiRefreshAccumulator = 0;
    }
  }

  if (camTween) {
    const t = Math.min(1, (performance.now() - camTween.start) / camTween.duration);
    const e = t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
    camera.position.lerpVectors(camTween.fromPos, camTween.toPos, e);
    controls.target.lerpVectors(camTween.fromTarget, camTween.toTarget, e);
    camera.fov = THREE.MathUtils.lerp(camTween.fromFov, camTween.toFov, e);
    camera.updateProjectionMatrix();
    if (t >= 1) {
      camTween = null;
      controls.autoRotate = state.autoRotate;
    }
  }

  controls.update();

  const explodeSpeed = 1 - Math.exp(-4.8 * dt);
  let settling = false;
  for (const id of [1, 2, 3]) {
    const goal = state.exploded ? explodeTargets[id] : 0;
    floorOffsets[id] += (goal - floorOffsets[id]) * explodeSpeed;
    if (Math.abs(goal - floorOffsets[id]) > 0.002) settling = true;
    world.levels[id].group.position.y = baseY[id] + floorOffsets[id];
  }
  {
    const goal = state.exploded ? explodeTargets.roof : 0;
    floorOffsets.roof += (goal - floorOffsets.roof) * explodeSpeed;
    if (Math.abs(goal - floorOffsets.roof) > 0.002) settling = true;
    world.roof.position.y = baseY.roof + floorOffsets.roof;
  }
  if (settling) renderer.shadowMap.needsUpdate = true;

  animateWorld(dt);

  if (labelLayer) {
    camera.updateMatrixWorld();
    labelLayer.update({
      activeFloor: state.activeFloor,
      enabled: state.labels,
      cutaway: state.cutaway,
      exploded: state.exploded,
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }
  updateCompass();
  renderer.render(scene, camera);
}

function animateWorld(dt) {
  if (!world) return;
  const water = world.garden.water;
  if (water?.uniforms) water.uniforms.uTime.value = elapsed;

  for (const koi of world.garden.koi) {
    const t = elapsed * koi.speed + koi.phase;
    const rx = 2.0;
    const rz = 0.95;
    const x = koi.cx + Math.cos(t) * rx;
    const z = koi.cz + Math.sin(t * 0.9) * rz;
    const dx = -Math.sin(t) * rx * koi.speed;
    const dz = Math.cos(t * 0.9) * rz * 0.9 * koi.speed;
    koi.group.position.set(x, 0.052 + Math.sin(elapsed * 1.3 + koi.phase) * 0.006, z);
    koi.group.rotation.y = Math.atan2(-dz, dx);
  }

  const fireflies = world.garden.fireflies;
  if (fireflies && lighting.state.night > 0.05) {
    const positions = fireflies.geometry.attributes.position;
    for (let i = 0; i < fireflies.base.length; i += 1) {
      const b = fireflies.base[i];
      const offset = elapsed * b.speed + b.phase;
      positions.setXYZ(
        i,
        b.x + Math.sin(offset) * b.amp,
        b.y + Math.cos(offset * 1.3) * b.amp * 0.7,
        b.z + Math.cos(offset * 0.8) * b.amp,
      );
    }
    positions.needsUpdate = true;
  }

}

function updateCompass() {
  const needle = $('.compass-needle');
  if (!needle) return;
  const dx = camera.position.x - controls.target.x;
  const dz = camera.position.z - controls.target.z;
  const angle = Math.atan2(dx, dz) * (180 / Math.PI);
  needle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
}

function resize() {
  if (!renderer || !camera) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 900 ? 1.45 : 1.75));
  renderer.setSize(w, h);
  labelLayer?.measure();
}

function initObservers() {
  const observer = new ResizeObserver(() => {
    if (!labelLayer) return;
    labelLayer.measure();
  });
  observer.observe(document.getElementById('label-layer'));
}

init();
