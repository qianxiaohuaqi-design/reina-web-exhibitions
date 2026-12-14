import * as THREE from 'three';
import { addBox, addRounded, clamp, TAU } from '../utils.js';
import { F1_Y, F2_Y } from '../config.js';
import { M } from '../materials.js';
import { AvatarAdapter } from './avatar.js';
import {
  PLAYER_HEIGHT,
  PLAYER_RADIUS,
  EYE_HEIGHT,
} from './collisionWorld.js';

const WALK_SPEED = 2.15;
const RUN_SPEED = 4.05;
const ACCEL = 12;
const GRAVITY = 15.5;
const JUMP_SPEED = 4.8;
const MOUSE_SENSITIVITY = 0.0021;
const THIRD_FOV = 54;
const FIRST_FOV = 71;
const START_MINUTES = 8 * 60;

function formatClock(minutes) {
  const total = ((minutes % 1440) + 1440) % 1440;
  const h = Math.floor(total / 60);
  const m = Math.floor(total % 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function shortestAngle(from, to) {
  let d = (to - from + Math.PI) % TAU;
  if (d < 0) d += TAU;
  return d - Math.PI;
}

function horizontalDistance(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

export class GameMode {
  constructor({
    scene,
    camera,
    renderer,
    controls,
    world,
    lighting,
    enterScene,
    exitScene,
  }) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.controls = controls;
    this.world = world;
    this.collision = world.collision;
    this.lighting = lighting;
    this.enterScene = enterScene;
    this.exitScene = exitScene;

    this.active = false;
    this.paused = false;
    this.starting = false;
    this.transitioning = false;
    this.sleeping = false;
    this.wasLocked = false;
    this.yaw = 0;
    this.pitch = -0.12;
    this.cameraDistance = 3.25;
    this.viewMode = 'third';
    this.speed = 0;
    this.facing = Math.PI;
    this.clock = { day: 1, minutes: START_MINUTES, speed: 1 };
    this.lightAccumulator = 0;
    this.hudAccumulator = 0;
    this.keys = new Set();
    this.currentInteraction = null;
    this.doorOpen = false;
    this.doorAnim = null;
    this.curtainProgress = 0;
    this.curtainTarget = 0;
    this.lampOn = false;
    this.sitting = false;
    this.standPosition = new THREE.Vector3();
    this.sleepToken = 0;
    this.toastTimer = null;
    this.cameraSnap = true;

    this.player = {
      position: new THREE.Vector3(0, F1_Y + 0.045, 2.6),
      grounded: true,
      vy: 0,
      sitting: false,
    };

    this.avatar = new AvatarAdapter(scene);
    this.avatar.setVisible(false);
    this.buildCurtains();
    this.buildLamp();
    this.bindHud();
    this.bindInput();
    this.bindPointerLock();
    this.interactions = this.createInteractions();
  }

  /* ── visible game props ───────────────────────────────── */

  buildCurtains() {
    // The third-person camera must not slip behind the curtain plane: stop it
    // just inside the glass, otherwise the fabric fills the screen.
    this.collision.cameraBoxes.push({
      minX: 2.38, maxX: 7.38,
      minY: 0.45, maxY: 3.32,
      minZ: 5.2, maxZ: 5.34,
    });

    const group = new THREE.Group();
    group.name = 'game-curtains';
    group.position.set(7.25, F1_Y + 0.045, 5.31);
    group.visible = false;
    // 12 soft vertical folds, pivoting from the right jamb so they can draw
    // across the living-room glazing and collapse to the right.
    for (let i = 0; i < 13; i += 1) {
      const x = -4.55 + i * 0.37;
      addRounded(group, M.curtain, 0.32, 2.74, 0.11, 0.055, x, 1.37, (i % 3) * 0.015, {
        cast: false,
        receive: true,
      });
    }
    addBox(group, M.blackMetal, 4.85, 0.035, 0.04, -2.28, 2.82, 0, { cast: false });
    this.curtainGroup = group;
    this.scene.add(group);
  }

  buildLamp() {
    this.lampLight = new THREE.PointLight(0xffc17b, 0, 5.5, 2);
    this.lampLight.position.set(3.2, 1.42, 4.25);
    this.scene.add(this.lampLight);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xffc67c,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });
    this.lampGlow = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), glowMat);
    this.lampGlow.position.copy(this.lampLight.position);
    this.lampGlow.visible = false;
    this.scene.add(this.lampGlow);
  }

  createInteractions() {
    return [
      {
        id: 'entry-door',
        position: new THREE.Vector3(0.5, 1.0, 5.42),
        range: 2.1,
        verticalRange: 1.8,
        label: () => (this.doorOpen ? '关上推拉门' : '打开推拉门'),
        action: () => this.toggleDoor(),
      },
      {
        id: 'reading-lamp',
        position: new THREE.Vector3(3.2, 1.0, 4.25),
        range: 1.7,
        verticalRange: 1.5,
        label: () => (this.lampOn ? '关掉阅读灯' : '打开阅读灯'),
        action: () => this.toggleLamp(),
      },
      {
        id: 'curtains',
        position: new THREE.Vector3(4.9, 1.0, 5.18),
        range: 2.15,
        verticalRange: 1.5,
        label: () => (this.curtainTarget > 0.5 ? '拉开窗帘' : '拉上窗帘'),
        action: () => this.toggleCurtains(),
      },
      {
        id: 'sofa',
        position: new THREE.Vector3(6.2, 0.95, 0.1),
        range: 1.8,
        verticalRange: 1.4,
        label: () => (this.sitting ? '起身' : '坐下'),
        action: () => (this.sitting ? this.stand() : this.sit()),
      },
      {
        id: 'bed',
        position: new THREE.Vector3(-5.2, F2_Y + 1.0, 1.85),
        range: 2.0,
        verticalRange: 1.5,
        label: () => '睡一觉',
        action: () => this.sleep(),
      },
    ];
  }

  /* ── lifecycle ────────────────────────────────────────── */

  prewarm(renderer) {
    // Compile the avatar and the dynamic curtain material while the loading
    // screen is still up. In software renderers the first cold compile can
    // otherwise freeze the first seconds of play.
    const avatarWasVisible = this.avatar.root.visible;
    const curtainsWereVisible = this.curtainGroup.visible;
    const curtainScale = this.curtainGroup.scale.x;
    this.avatar.root.visible = true;
    this.avatar.setViewMode('third');
    this.curtainGroup.visible = true;
    this.curtainGroup.scale.x = 1;
    renderer.compile(this.scene, this.camera);
    this.curtainGroup.visible = curtainsWereVisible;
    this.curtainGroup.scale.x = curtainScale;
    this.avatar.root.visible = avatarWasVisible;
  }

  start() {
    if (this.active) return;
    this.active = true;
    this.paused = false;
    this.transitioning = false;
    this.sleeping = false;
    this.starting = true;
    this.wasLocked = false;
    this.clock.day = 1;
    this.clock.minutes = START_MINUTES;
    this.clock.speed = 1;
    this.lightAccumulator = 0;
    this.hudAccumulator = 0;
    this.curtainProgress = 0;
    this.curtainTarget = 0;
    this.curtainGroup.visible = false;
    this.curtainGroup.scale.x = 0.02;
    this.lampOn = false;
    this.lampLight.intensity = 0;
    this.lampGlow.visible = false;
    this.sitting = false;
    this.player.sitting = false;
    this.avatar.setSitting(false);
    this.doorOpen = false;
    this.doorAnim = null;
    this.resetDoor();
    this.keys.clear();
    this.setView('third', true);

    const startX = 0;
    const startZ = 2.6;
    const ground = this.collision.getGroundY(startX, startZ, F1_Y);
    this.player.position.set(startX, ground, startZ);
    this.player.vy = 0;
    this.player.grounded = true;
    this.yaw = 0;
    this.pitch = -0.12;
    this.cameraDistance = 3.25;
    this.facing = Math.PI;
    this.speed = 0;

    this.avatar.setVisible(true);
    this.avatar.setViewMode(this.viewMode);
    this.avatar.setFacing(this.facing);
    this.avatar.root.position.copy(this.player.position);

    this.lighting.setFloorFocus(false);
    this.lighting.applyTime(START_MINUTES / 60);
    this.camera.near = 0.08;
    this.camera.fov = THIRD_FOV;
    this.camera.updateProjectionMatrix();
    this.enterScene?.();
    this.updateCamera(true);
    this.updateHud(true);
    this.updateInteraction();

    document.body.classList.add('life-mode');
    this.ui.hidden = false;
    this.ui.classList.remove('is-paused');
    this.pauseEl.hidden = true;
    this.updateViewUi();
    this.updateSpeedUi();
    this.updateClockUi();
    this.setLockHint(true);
    this.showToast('点击画面锁定鼠标 · WASD 移动 · E 交互 · Esc 释放');
    setTimeout(() => { this.starting = false; }, 600);
  }

  stop() {
    if (!this.active) return;
    this.active = false;
    this.paused = false;
    this.transitioning = false;
    this.sleeping = false;
    this.sleepToken += 1;
    this.clearKeys();
    if (document.pointerLockElement) document.exitPointerLock();
    this.avatar.setVisible(false);
    this.curtainGroup.visible = false;
    this.lampLight.intensity = 0;
    this.lampGlow.visible = false;
    this.lampOn = false;
    this.sitting = false;
    this.player.sitting = false;
    this.avatar.setSitting(false);
    this.setDoorImmediate(false);
    this.ui.hidden = true;
    this.pauseEl.hidden = true;
    this.setLockHint(false);
    this.ui.classList.remove('is-paused');
    this.fadeEl.style.opacity = '0';
    document.body.classList.remove('life-mode', 'game-paused', 'game-first-person');
    this.exitScene?.();
  }

  pause() {
    if (!this.active || this.paused || this.transitioning) return;
    this.paused = true;
    this.clearKeys();
    if (document.pointerLockElement) document.exitPointerLock();
    this.pauseEl.hidden = false;
    this.setLockHint(false);
    this.ui.classList.add('is-paused');
    document.body.classList.add('game-paused');
  }

  resume() {
    if (!this.active) return;
    this.paused = false;
    this.pauseEl.hidden = true;
    this.ui.classList.remove('is-paused');
    document.body.classList.remove('game-paused');
    this.cameraSnap = true;
    this.setLockHint(true);
    this.requestLock();
  }

  requestLock() {
    const canvas = this.renderer.domElement;
    if (document.pointerLockElement === canvas) return;
    try {
      const result = canvas.requestPointerLock?.();
      if (result?.catch) result.catch(() => {});
    } catch {
      this.showToast('点击画面锁定鼠标后即可环视');
    }
  }

  bindPointerLock() {
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement === this.renderer.domElement) {
        this.wasLocked = true;
        this.setLockHint(false);
        this.showToast('鼠标已锁定 · 按 Esc 释放');
        return;
      }
      if (this.active && !this.paused) {
        if (!this.starting && this.wasLocked) this.pause();
        else this.setLockHint(true);
      }
    });
    document.addEventListener('pointerlockerror', () => {
      if (this.active) {
        this.setLockHint(true);
        this.showToast('鼠标锁定失败：点击画面重试，Esc 可暂停');
      }
    });
    this.renderer.domElement.addEventListener('click', () => {
      if (this.active && !this.paused) this.requestLock();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.active) this.pause();
    });
  }

  /* ── input ────────────────────────────────────────────── */

  bindHud() {
    this.ui = document.getElementById('game-ui');
    this.clockEl = document.getElementById('game-clock-time');
    this.dayEl = document.getElementById('game-clock-day');
    this.phaseEl = document.getElementById('game-phase');
    this.speedBtn = document.getElementById('game-speed-btn');
    this.viewBtn = document.getElementById('game-view-btn');
    this.pauseBtn = document.getElementById('game-pause-btn');
    this.pauseEl = document.getElementById('game-pause');
    this.resumeBtn = document.getElementById('game-resume');
    this.exitBtn = document.getElementById('game-exit');
    this.crosshairEl = document.getElementById('game-crosshair');
    this.interactEl = document.getElementById('game-interact');
    this.interactText = document.getElementById('game-interact-text');
    this.lockHint = document.getElementById('game-lock-hint');
    this.toastEl = document.getElementById('game-toast');
    this.fadeEl = document.getElementById('game-fade');

    this.lockHint?.addEventListener('click', () => this.requestLock());
    this.speedBtn?.addEventListener('click', () => this.cycleSpeed());
    this.viewBtn?.addEventListener('click', () => this.toggleView());
    this.pauseBtn?.addEventListener('click', () => this.pause());
    this.resumeBtn?.addEventListener('click', () => this.resume());
    this.exitBtn?.addEventListener('click', () => this.stop());
  }

  bindInput() {
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));
    document.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this.renderer.domElement.addEventListener('wheel', (e) => this.onWheel(e), { passive: false });
    window.addEventListener('blur', () => {
      if (this.active) this.clearKeys();
    });
  }

  onKeyDown(event) {
    if (!this.active) return;
    if (this.paused) {
      if (event.code === 'Escape') this.resume();
      return;
    }
    if (this.transitioning) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    if (event.code === 'Escape') {
      event.preventDefault();
      this.pause();
      return;
    }
    if (event.code === 'KeyV') {
      event.preventDefault();
      this.toggleView();
      return;
    }
    if (event.code === 'KeyT') {
      event.preventDefault();
      this.cycleSpeed();
      return;
    }
    if (event.code === 'KeyE') {
      event.preventDefault();
      this.interact();
      return;
    }
    if (event.code === 'Space') {
      event.preventDefault();
      if (!this.sitting && this.player.grounded) {
        this.player.vy = JUMP_SPEED;
        this.player.grounded = false;
      }
      return;
    }
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'ShiftRight'].includes(event.code)) {
      this.keys.add(event.code);
      if (this.sitting) this.stand(true);
    }
  }

  onKeyUp(event) {
    this.keys.delete(event.code);
  }

  onMouseMove(event) {
    if (!this.active || this.paused) return;
    if (document.pointerLockElement !== this.renderer.domElement) return;
    this.yaw -= event.movementX * MOUSE_SENSITIVITY;
    this.pitch = clamp(this.pitch - event.movementY * MOUSE_SENSITIVITY * 0.9, -1.02, 0.64);
    this.cameraSnap = false;
  }

  onWheel(event) {
    if (!this.active || this.paused) return;
    event.preventDefault();
    this.cameraDistance = clamp(this.cameraDistance + event.deltaY * 0.0018, 1.8, 4.4);
  }

  clearKeys() {
    this.keys.clear();
  }

  setLockHint(visible) {
    if (!this.lockHint) return;
    this.lockHint.hidden = !visible;
  }

  /* ── frame ────────────────────────────────────────────── */

  update(dt) {
    if (!this.active) return;
    const safeDt = Math.min(dt, 0.055);

    if (this.doorAnim) this.updateDoor(safeDt);
    this.updateCurtains(safeDt);
    if (!this.paused) {
      if (!this.transitioning) this.updateMovement(safeDt);
      if (!this.transitioning && !this.sleeping) this.updateClock(safeDt);
    }
    this.updateCamera();
    this.updateInteraction();
    this.hudAccumulator += safeDt;
    if (this.hudAccumulator > 0.12) {
      this.hudAccumulator = 0;
      this.updateHud();
    }
  }

  updateMovement(dt) {
    if (this.sitting) {
      this.avatar.update(dt, { speed: 0, moving: false });
      return;
    }
    const forwardInput = (this.keys.has('KeyW') ? 1 : 0) - (this.keys.has('KeyS') ? 1 : 0);
    const rightInput = (this.keys.has('KeyD') ? 1 : 0) - (this.keys.has('KeyA') ? 1 : 0);
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const move = forward.multiplyScalar(forwardInput).add(right.multiplyScalar(rightInput));
    const moving = move.lengthSq() > 0.001;
    if (moving) move.normalize();
    const running = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const targetSpeed = moving ? (running ? RUN_SPEED : WALK_SPEED) : 0;
    this.speed = THREE.MathUtils.lerp(this.speed, targetSpeed, 1 - Math.exp(-ACCEL * dt));

    if (moving) {
      const targetFacing = Math.atan2(move.x, move.z);
      this.facing += shortestAngle(this.facing, targetFacing) * Math.min(1, dt * 10);
      if (this.viewMode === 'first') this.facing = this.yaw + Math.PI;
    }

    if (this.speed > 0.01 && moving) {
      const dx = move.x * this.speed * dt;
      const dz = move.z * this.speed * dt;
      const next = this.collision.moveHorizontal(this.player.position, dx, dz, this.player.position.y);
      this.player.position.x = next.x;
      this.player.position.z = next.z;
    }

    const oldY = this.player.position.y;
    this.player.vy -= GRAVITY * dt;
    let nextY = oldY + this.player.vy * dt;
    const ground = this.collision.getGroundY(
      this.player.position.x,
      this.player.position.z,
      oldY,
    );
    if (nextY <= ground + 0.001) {
      this.player.position.y = ground;
      this.player.vy = 0;
      this.player.grounded = true;
    } else if (this.player.grounded && nextY < ground + 0.46) {
      // follow descending treads and small steps without briefly floating
      this.player.position.y = ground;
      this.player.vy = 0;
      this.player.grounded = true;
    } else {
      this.player.position.y = nextY;
      this.player.grounded = false;
    }

    this.avatar.root.position.copy(this.player.position);
    if (this.viewMode !== 'first') {
      this.avatar.setFacing(this.facing);
      const groundBelow = this.collision.getGroundY(
        this.player.position.x,
        this.player.position.z,
        this.player.position.y + 0.1,
      );
      this.avatar.shadow.position.y = Math.max(0.012, groundBelow - this.player.position.y + 0.012);
    }
    this.avatar.update(dt, { speed: this.speed, moving });
  }

  updateClock(dt) {
    this.clock.minutes += dt * this.clock.speed;
    while (this.clock.minutes >= 1440) {
      this.clock.minutes -= 1440;
      this.clock.day += 1;
    }
    this.lightAccumulator += dt;
    if (this.lightAccumulator > 0.45) {
      this.lightAccumulator = 0;
      this.lighting.applyTime(this.clock.minutes / 60);
    }
  }

  updateCamera(force = false) {
    if (!this.active) return;
    const targetHeight = this.sitting ? 0.92 : 1.3;
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const target = new THREE.Vector3(
      this.player.position.x,
      this.player.position.y + targetHeight,
      this.player.position.z,
    ).addScaledVector(right, 0.15);

    if (this.viewMode === 'first') {
      const eye = new THREE.Vector3(
        this.player.position.x,
        this.player.position.y + EYE_HEIGHT,
        this.player.position.z,
      );
      const forward = new THREE.Vector3(
        -Math.sin(this.yaw) * Math.cos(this.pitch),
        Math.sin(this.pitch),
        -Math.cos(this.yaw) * Math.cos(this.pitch),
      );
      this.camera.position.copy(eye);
      this.camera.lookAt(eye.clone().add(forward));
      if (this.camera.fov !== FIRST_FOV) {
        this.camera.fov = FIRST_FOV;
        this.camera.updateProjectionMatrix();
      }
      this.camera.updateMatrixWorld();
      return;
    }

    const back = new THREE.Vector3(
      Math.sin(this.yaw) * Math.cos(this.pitch),
      -Math.sin(this.pitch),
      Math.cos(this.yaw) * Math.cos(this.pitch),
    );
    let desired = target.clone().addScaledVector(back, this.cameraDistance);
    // While seated the camera target intentionally lies inside the sofa's
    // collision box. Ignore the spring-arm hit test for that pose; otherwise
    // the camera collapses into the cushion.
    if (!this.sitting) {
      const hit = this.collision.segmentHit(target, desired);
      if (hit < 1) {
        const safe = Math.max(0.12, hit * 0.97);
        desired = target.clone().lerp(desired, safe);
      }
    }
    const camGround = this.collision.getGroundY(
      desired.x,
      desired.z,
      this.player.position.y + 0.4,
    );
    desired.y = Math.max(desired.y, camGround + 0.24);
    desired.y = Math.min(desired.y, this.player.position.y + 2.68);

    if (force || this.cameraSnap) {
      this.camera.position.copy(desired);
      this.cameraSnap = false;
    } else {
      this.camera.position.lerp(desired, 1 - Math.exp(-16 * 0.016));
    }
    this.camera.lookAt(target);
    if (this.camera.fov !== THIRD_FOV) {
      this.camera.fov = THIRD_FOV;
      this.camera.updateProjectionMatrix();
    }
    // In tight corners the spring arm can only sit ~1 m behind the head. Hide
    // the avatar body in that fallback so the camera never fills the screen
    // with the back of the head.
    this.avatar.setOccluded(this.camera.position.distanceTo(target) < 1.32);
    this.camera.updateMatrixWorld();
  }

  getLookDirection() {
    if (this.viewMode === 'first') {
      return new THREE.Vector3(
        -Math.sin(this.yaw) * Math.cos(this.pitch),
        Math.sin(this.pitch),
        -Math.cos(this.yaw) * Math.cos(this.pitch),
      ).normalize();
    }
    const target = new THREE.Vector3(
      this.player.position.x,
      this.player.position.y + (this.sitting ? 0.92 : 1.3),
      this.player.position.z,
    );
    return target.sub(this.camera.position).normalize();
  }

  updateInteraction() {
    if (!this.interactEl) return;
    const eye = new THREE.Vector3(
      this.player.position.x,
      this.player.position.y + (this.sitting ? 0.8 : 1.25),
      this.player.position.z,
    );
    const look = this.getLookDirection();
    let best = null;
    let bestScore = Infinity;
    for (const item of this.interactions) {
      const dy = Math.abs((item.position.y) - (this.player.position.y + 0.7));
      if (dy > item.verticalRange) continue;
      const dist = horizontalDistance(this.player.position, item.position);
      if (dist > item.range) continue;
      if (this.viewMode === 'first') {
        const to = item.position.clone().sub(eye).normalize();
        if (to.dot(look) < 0.22) continue;
      }
      if (dist < bestScore) {
        bestScore = dist;
        best = item;
      }
    }
    this.currentInteraction = best;
    const visible = Boolean(best) && !this.transitioning;
    this.interactEl.hidden = !visible;
    if (best) this.interactText.textContent = best.label();
  }

  interact() {
    if (!this.active || this.paused || this.transitioning) return;
    if (this.currentInteraction) this.currentInteraction.action();
  }

  updateHud(force = false) {
    if (!this.ui || this.ui.hidden) return;
    this.updateClockUi();
    this.updateSpeedUi();
    this.updateViewUi();
    if (this.currentInteraction) {
      this.interactText.textContent = this.currentInteraction.label();
    }
  }

  updateClockUi() {
    if (this.clockEl) this.clockEl.textContent = formatClock(this.clock.minutes);
    if (this.dayEl) this.dayEl.textContent = `DAY ${String(this.clock.day).padStart(2, '0')}`;
    if (this.phaseEl) this.phaseEl.textContent = this.lighting.state.phase || '清晨';
  }

  updateSpeedUi() {
    if (this.speedBtn) this.speedBtn.textContent = `时间 ×${this.clock.speed}`;
  }

  updateViewUi() {
    if (this.viewBtn) this.viewBtn.textContent = this.viewMode === 'first' ? '第一人称' : '第三人称';
    this.ui?.classList.toggle('is-first-person', this.viewMode === 'first');
    document.body.classList.toggle('game-first-person', this.viewMode === 'first');
  }

  /* ── actions ──────────────────────────────────────────── */

  setView(mode, force = false) {
    if (this.sitting && mode === 'first') return;
    if (!force && mode === this.viewMode) return;
    this.viewMode = mode;
    this.avatar.setViewMode(mode);
    this.updateViewUi();
    this.cameraSnap = true;
    this.showToast(mode === 'first' ? '已切换第一人称 · V 切回第三人称' : '已切换第三人称');
  }

  toggleView() {
    if (this.transitioning) return;
    this.setView(this.viewMode === 'third' ? 'first' : 'third');
  }

  cycleSpeed() {
    const values = [1, 4, 12];
    const index = values.indexOf(this.clock.speed);
    this.clock.speed = values[(index + 1) % values.length];
    this.updateSpeedUi();
    this.showToast(`时间流速 ×${this.clock.speed}`);
  }

  resetDoor() {
    const door = this.world.levels[1]?.front?.userData?.entryDoor;
    if (!door?.leaf) return;
    door.leaf.position.x = door.closedX;
    this.collision.setEntryDoorOpen(false);
  }

  setDoorImmediate(open) {
    const door = this.world.levels[1]?.front?.userData?.entryDoor;
    if (!door?.leaf) return;
    this.doorOpen = open;
    door.leaf.position.x = open ? door.openX : door.closedX;
    this.collision.setEntryDoorOpen(open);
    this.doorAnim = null;
  }

  toggleDoor() {
    const door = this.world.levels[1]?.front?.userData?.entryDoor;
    if (!door?.leaf || this.doorAnim) return;
    this.doorOpen = !this.doorOpen;
    this.doorAnim = {
      from: door.leaf.position.x,
      to: this.doorOpen ? door.openX : door.closedX,
      t: 0,
    };
    this.showToast(this.doorOpen ? '推拉门已打开' : '推拉门已关上');
  }

  updateDoor(dt) {
    const door = this.world.levels[1]?.front?.userData?.entryDoor;
    if (!door?.leaf || !this.doorAnim) return;
    this.doorAnim.t = Math.min(1, this.doorAnim.t + dt / 0.65);
    const e = 1 - (1 - this.doorAnim.t) ** 3;
    door.leaf.position.x = THREE.MathUtils.lerp(this.doorAnim.from, this.doorAnim.to, e);
    this.collision.setEntryDoorOpen(this.doorOpen);
    if (this.doorAnim.t >= 1) this.doorAnim = null;
  }

  toggleCurtains() {
    this.curtainTarget = this.curtainTarget > 0.5 ? 0 : 1;
    this.showToast(this.curtainTarget > 0.5 ? '窗帘缓缓合上' : '窗帘拉开');
  }

  updateCurtains(dt) {
    if (!this.curtainGroup) return;
    const diff = this.curtainTarget - this.curtainProgress;
    if (Math.abs(diff) < 0.001) {
      this.curtainGroup.visible = this.curtainProgress > 0.01;
      return;
    }
    this.curtainProgress += Math.sign(diff) * Math.min(Math.abs(diff), dt * (this.curtainTarget > this.curtainProgress ? 1.65 : 1.9));
    this.curtainGroup.visible = this.curtainProgress > 0.01;
    this.curtainGroup.scale.x = 0.02 + Math.max(0, Math.min(1, this.curtainProgress)) * 0.98;
  }

  toggleLamp() {
    this.lampOn = !this.lampOn;
    this.lampLight.intensity = this.lampOn ? 10 : 0;
    this.lampGlow.visible = this.lampOn;
    this.showToast(this.lampOn ? '阅读灯亮了' : '阅读灯关了');
  }

  sit() {
    if (this.sitting) return;
    this.standPosition.copy(this.player.position);
    this.sitting = true;
    this.player.sitting = true;
    this.player.position.set(6.2, F1_Y + 0.045, 0.08);
    this.player.vy = 0;
    this.player.grounded = true;
    this.speed = 0;
    this.avatar.setSitting(true);
    this.avatar.setFacing(-Math.PI / 2);
    this.avatar.root.position.copy(this.player.position);
    this.yaw = -Math.PI / 2;
    this.pitch = -0.09;
    this.cameraDistance = 2.3;
    this.cameraSnap = true;
    this.setView('third', true);
    this.showToast('坐下 · 按 E 起身');
  }

  stand(fromMovement = false) {
    if (!this.sitting) return;
    this.sitting = false;
    this.player.sitting = false;
    this.player.position.copy(this.standPosition);
    const ground = this.collision.getGroundY(
      this.player.position.x,
      this.player.position.z,
      this.player.position.y,
    );
    this.player.position.y = ground;
    this.avatar.setSitting(false);
    this.avatar.setFacing(this.facing);
    this.avatar.root.position.copy(this.player.position);
    this.pitch = -0.12;
    this.cameraDistance = 3.25;
    this.cameraSnap = true;
    this.showToast('起身');
    if (fromMovement) this.keys.clear();
  }

  sleep() {
    if (this.transitioning) return;
    this.transitioning = true;
    this.sleeping = true;
    this.clearKeys();
    this.fadeEl.style.opacity = '1';
    this.sleepToken += 1;
    const token = this.sleepToken;
    setTimeout(() => {
      if (!this.active || token !== this.sleepToken) return;
      this.clock.day += 1;
      this.clock.minutes = 7 * 60;
      this.lightAccumulator = 0;
      this.lighting.applyTime(7);
      this.updateClockUi();
      this.fadeEl.style.opacity = '0';
      setTimeout(() => {
        if (!this.active || token !== this.sleepToken) return;
        this.transitioning = false;
        this.sleeping = false;
        this.showToast(`第 ${this.clock.day} 天 · 早上好`);
      }, 520);
    }, 620);
  }

  /* ── toast ────────────────────────────────────────────── */

  showToast(text, duration = 2600) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('is-visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastEl.classList.remove('is-visible');
    }, duration);
  }
}
