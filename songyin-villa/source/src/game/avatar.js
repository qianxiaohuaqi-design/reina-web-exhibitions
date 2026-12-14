import * as THREE from 'three';
import { addRounded, addCyl, addSphere } from '../utils.js';

/**
 * A deliberately replaceable, low-poly "resident" avatar.
 *
 * It is not a final art asset: the body is a compact segmented rig with simple
 * procedural locomotion.  A later GLB/VRM avatar can implement the same small
 * adapter surface (update / setViewMode / setFacing) without touching the
 * player, camera or interaction systems.
 */
export class AvatarAdapter {
  constructor(scene) {
    this.root = new THREE.Group();
    this.root.name = 'player-avatar';
    this.root.userData.noMerge = true;
    scene.add(this.root);

    this.body = new THREE.Group();
    this.body.name = 'avatar-body';
    this.root.add(this.body);

    const skin = new THREE.MeshStandardMaterial({ color: 0xe6c5aa, roughness: 0.82 });
    const hair = new THREE.MeshStandardMaterial({ color: 0x20231f, roughness: 0.9 });
    const coat = new THREE.MeshStandardMaterial({ color: 0xe9e2d4, roughness: 0.86 });
    const coatShadow = new THREE.MeshStandardMaterial({ color: 0xb9ad9a, roughness: 0.92 });
    const ink = new THREE.MeshStandardMaterial({ color: 0x262b28, roughness: 0.9 });
    const accent = new THREE.MeshStandardMaterial({ color: 0x527f7a, roughness: 0.75 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xb08a50, roughness: 0.48, metalness: 0.25 });
    const shoe = new THREE.MeshStandardMaterial({ color: 0x1c1e1b, roughness: 0.95 });
    this.materials = [skin, hair, coat, coatShadow, ink, accent, brass, shoe];

    // hips / torso
    addRounded(this.body, ink, 0.3, 0.2, 0.23, 0.06, 0, 0.82, 0, { cast: false });
    addRounded(this.body, coat, 0.35, 0.47, 0.25, 0.08, 0, 1.08, 0, { cast: false });
    addRounded(this.body, coatShadow, 0.34, 0.09, 0.255, 0.035, 0, 0.87, 0.005, { cast: false });
    addRounded(this.body, accent, 0.355, 0.035, 0.255, 0.012, 0, 0.92, 0.006, { cast: false });
    addRounded(this.body, coat, 0.19, 0.16, 0.2, 0.04, 0, 1.36, 0, { cast: false });

    // neck / head / hair silhouette
    addCyl(this.body, skin, 0.053, 0.06, 0.1, 8, 0, 1.37, 0, { cast: false });
    const head = addSphere(this.body, skin, 0.145, 0, 1.49, 0.005, { cast: false, widthSegments: 16, heightSegments: 12 });
    head.scale.set(0.92, 1.05, 0.9);
    addSphere(this.body, hair, 0.157, 0, 1.535, -0.018, { cast: false, widthSegments: 16, heightSegments: 10 }).scale.set(1.01, 0.76, 1.02);
    addSphere(this.body, hair, 0.13, 0, 1.43, -0.105, { cast: false, widthSegments: 14, heightSegments: 9 }).scale.set(1.0, 1.15, 0.7);
    // a short fringe and a small side lock
    addRounded(this.body, hair, 0.23, 0.08, 0.08, 0.03, 0, 1.585, 0.105, { cast: false, rx: -0.16 });
    addRounded(this.body, hair, 0.055, 0.24, 0.07, 0.025, -0.13, 1.46, 0.07, { cast: false, rz: 0.08 });
    // eyes / brows / mouth: tiny graphic marks rather than realism
    for (const sx of [-1, 1]) {
      addSphere(this.body, ink, 0.013, sx * 0.048, 1.5, 0.128, { cast: false, widthSegments: 8, heightSegments: 6 });
      addRounded(this.body, hair, 0.056, 0.009, 0.008, 0.003, sx * 0.048, 1.532, 0.13, { cast: false });
    }
    addRounded(this.body, coatShadow, 0.055, 0.009, 0.006, 0.003, 0, 1.445, 0.131, { cast: false });
    addSphere(this.body, skin, 0.018, 0, 1.475, 0.136, { cast: false, widthSegments: 8, heightSegments: 5 });
    // brass hairpin
    addCyl(this.body, brass, 0.008, 0.008, 0.16, 6, 0.095, 1.57, -0.04, { rz: 0.8, cast: false });
    addSphere(this.body, accent, 0.018, 0.155, 1.6, -0.03, { cast: false });

    // arms (shoulder → elbow → hand)
    this.arms = [];
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.name = side < 0 ? 'arm-left' : 'arm-right';
      shoulder.position.set(side * 0.205, 1.27, 0);
      this.body.add(shoulder);
      addCyl(shoulder, coat, 0.052, 0.045, 0.27, 7, 0, -0.135, 0, { cast: false });
      const elbow = new THREE.Group();
      elbow.position.y = -0.27;
      shoulder.add(elbow);
      addCyl(elbow, coatShadow, 0.043, 0.035, 0.24, 7, 0, -0.12, 0, { cast: false });
      addSphere(elbow, skin, 0.043, 0, -0.255, 0.01, { cast: false, widthSegments: 8, heightSegments: 6 });
      this.arms.push({ shoulder, elbow, side });
    }

    // legs (hip → knee → foot)
    this.legs = [];
    for (const side of [-1, 1]) {
      const hip = new THREE.Group();
      hip.name = side < 0 ? 'leg-left' : 'leg-right';
      hip.position.set(side * 0.105, 0.8, 0);
      this.body.add(hip);
      addCyl(hip, ink, 0.065, 0.052, 0.35, 7, 0, -0.175, 0, { cast: false });
      const knee = new THREE.Group();
      knee.position.y = -0.35;
      hip.add(knee);
      addCyl(knee, ink, 0.045, 0.035, 0.3, 7, 0, -0.15, 0, { cast: false });
      addRounded(knee, shoe, 0.105, 0.07, 0.19, 0.03, 0, -0.38, 0.045, { cast: false });
      this.legs.push({ hip, knee, side });
    }

    // soft contact shadow; the sun shadow map stays static for performance
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
    });
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.34, 20), shadowMat);
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.012;
    this.shadow.renderOrder = 2;
    this.root.add(this.shadow);

    this.phase = 0;
    this.idlePhase = 0;
    this.speed = 0;
    this.facing = Math.PI;
    this.sitting = false;
    this.viewMode = 'third';
    this.occluded = false;
    this.root.visible = false;
  }

  setOccluded(value) {
    this.occluded = Boolean(value);
    this.body.visible = this.viewMode !== 'first' && !this.occluded;
    this.shadow.visible = this.viewMode !== 'first' && !this.occluded;
  }

  setVisible(value) {
    this.root.visible = Boolean(value);
  }

  setViewMode(mode) {
    this.viewMode = mode;
    this.body.visible = mode !== 'first' && !this.occluded;
    this.shadow.visible = mode !== 'first' && !this.occluded;
  }

  setFacing(angle) {
    this.facing = angle;
    this.root.rotation.y = angle;
  }

  setSitting(value) {
    this.sitting = Boolean(value);
    if (this.sitting) {
      this.body.position.y = -0.34;
      this.legs[0].hip.rotation.x = -1.25;
      this.legs[1].hip.rotation.x = -1.25;
      this.legs[0].knee.rotation.x = 1.15;
      this.legs[1].knee.rotation.x = 1.15;
      this.arms[0].shoulder.rotation.x = -0.35;
      this.arms[1].shoulder.rotation.x = -0.35;
    } else {
      this.body.position.y = 0;
      this.legs[0].hip.rotation.x = 0;
      this.legs[1].hip.rotation.x = 0;
      this.legs[0].knee.rotation.x = 0;
      this.legs[1].knee.rotation.x = 0;
      this.arms[0].shoulder.rotation.x = 0;
      this.arms[1].shoulder.rotation.x = 0;
    }
  }

  update(dt, { speed = 0, moving = false } = {}) {
    this.speed = speed;
    this.idlePhase += dt * 1.7;

    if (this.sitting) {
      const breathe = Math.sin(this.idlePhase * 0.8) * 0.006;
      this.body.position.y = -0.34 + breathe;
      return;
    }

    const walkAmount = THREE.MathUtils.clamp(speed / 2.2, 0, 1.4);
    if (moving && speed > 0.05) {
      this.phase += dt * (4.1 + speed * 1.65);
      const swing = Math.sin(this.phase) * 0.5 * walkAmount;
      this.legs[0].hip.rotation.x = swing;
      this.legs[1].hip.rotation.x = -swing;
      this.legs[0].knee.rotation.x = Math.max(0, -Math.sin(this.phase)) * 0.45 * walkAmount;
      this.legs[1].knee.rotation.x = Math.max(0, Math.sin(this.phase)) * 0.45 * walkAmount;
      this.arms[0].shoulder.rotation.x = -swing * 0.7;
      this.arms[1].shoulder.rotation.x = swing * 0.7;
      this.arms[0].elbow.rotation.x = 0.12 + Math.max(0, Math.sin(this.phase)) * 0.15;
      this.arms[1].elbow.rotation.x = 0.12 + Math.max(0, -Math.sin(this.phase)) * 0.15;
      this.body.position.y = Math.abs(Math.sin(this.phase * 2)) * 0.018;
      this.body.rotation.z = Math.sin(this.phase) * 0.012;
    } else {
      const t = Math.min(1, dt * 8);
      this.legs[0].hip.rotation.x *= 1 - t;
      this.legs[1].hip.rotation.x *= 1 - t;
      this.legs[0].knee.rotation.x *= 1 - t;
      this.legs[1].knee.rotation.x *= 1 - t;
      this.arms[0].shoulder.rotation.x = Math.sin(this.idlePhase * 0.8) * 0.02;
      this.arms[1].shoulder.rotation.x = -Math.sin(this.idlePhase * 0.8) * 0.02;
      this.arms[0].elbow.rotation.x *= 1 - t;
      this.arms[1].elbow.rotation.x *= 1 - t;
      this.body.position.y = Math.sin(this.idlePhase) * 0.004;
      this.body.rotation.z = 0;
    }
  }

  getHeadWorldPosition(target = new THREE.Vector3()) {
    return target.set(0, 1.52, 0).applyMatrix4(this.root.matrixWorld);
  }
}
