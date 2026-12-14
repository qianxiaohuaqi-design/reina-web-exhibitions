import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { M, NIGHT_EMISSIVE } from './materials.js';
import { clamp, lerp, smoothstep } from './utils.js';

/* ───────────────────────────────────────────────────────────
   Sky, sun, moon, stars, interior lamps and animated atmosphere
   ─────────────────────────────────────────────────────────── */

const SKY_KEYS = [
  {
    t: 0, top: '#050b16', bottom: '#101a28', fog: '#0a111b', sun: '#9babc2', sunInt: 0.02,
    hemiSky: '#25344a', hemiGround: '#11160f', hemiInt: 0.22, ambient: '#26364e', ambInt: 0.14,
    night: 1, exposure: 0.92, env: 0.08,
  },
  {
    t: 5.2, top: '#1d2b40', bottom: '#bd7c60', fog: '#2e3037', sun: '#ffba83', sunInt: 0.35,
    hemiSky: '#5a6276', hemiGround: '#333124', hemiInt: 0.34, ambient: '#4d4b52', ambInt: 0.18,
    night: 0.8, exposure: 0.94, env: 0.12,
  },
  {
    t: 6.6, top: '#4e6d8f', bottom: '#e8b38d', fog: '#847a70', sun: '#ffc18a', sunInt: 1.2,
    hemiSky: '#8c9bb0', hemiGround: '#544b37', hemiInt: 0.48, ambient: '#6f6b69', ambInt: 0.24,
    night: 0.28, exposure: 0.98, env: 0.24,
  },
  {
    t: 8.5, top: '#7ba7c4', bottom: '#e3e2d5', fog: '#b6b7aa', sun: '#fff0d0', sunInt: 2.25,
    hemiSky: '#c6d3db', hemiGround: '#6b6a56', hemiInt: 0.62, ambient: '#a7aaa5', ambInt: 0.26,
    night: 0, exposure: 1.02, env: 0.36,
  },
  {
    t: 12.5, top: '#5c93b9', bottom: '#eee7d6', fog: '#c8c5b8', sun: '#fff4d8', sunInt: 2.85,
    hemiSky: '#d6e1e4', hemiGround: '#77735c', hemiInt: 0.68, ambient: '#c0c1ba', ambInt: 0.28,
    night: 0, exposure: 1.06, env: 0.42,
  },
  {
    t: 16.2, top: '#85a7b9', bottom: '#efe4ca', fog: '#c7bca5', sun: '#ffe3af', sunInt: 2.15,
    hemiSky: '#d8d6c7', hemiGround: '#75654d', hemiInt: 0.58, ambient: '#b8ada0', ambInt: 0.25,
    night: 0.02, exposure: 1.02, env: 0.34,
  },
  {
    t: 18.1, top: '#56506a', bottom: '#e39462', fog: '#907466', sun: '#ffad6f', sunInt: 0.8,
    hemiSky: '#8a7a86', hemiGround: '#544736', hemiInt: 0.42, ambient: '#786769', ambInt: 0.2,
    night: 0.38, exposure: 1.0, env: 0.2,
  },
  {
    t: 19.4, top: '#27354c', bottom: '#b56f5c', fog: '#4b3c40', sun: '#dca680', sunInt: 0.18,
    hemiSky: '#4b5670', hemiGround: '#2c2922', hemiInt: 0.3, ambient: '#4d5063', ambInt: 0.16,
    night: 0.78, exposure: 0.95, env: 0.12,
  },
  {
    t: 21.0, top: '#07101e', bottom: '#142235', fog: '#0b131f', sun: '#9eb2cc', sunInt: 0.02,
    hemiSky: '#26374e', hemiGround: '#12170f', hemiInt: 0.22, ambient: '#27364b', ambInt: 0.14,
    night: 1, exposure: 0.92, env: 0.08,
  },
  {
    t: 24, top: '#050b16', bottom: '#101a28', fog: '#0a111b', sun: '#9babc2', sunInt: 0.02,
    hemiSky: '#25344a', hemiGround: '#11160f', hemiInt: 0.22, ambient: '#26364e', ambInt: 0.14,
    night: 1, exposure: 0.92, env: 0.08,
  },
];

function makeColor(hex) {
  return new THREE.Color(hex);
}

function interpolateKey(t) {
  let a = SKY_KEYS[0];
  let b = SKY_KEYS[1];
  for (let i = 0; i < SKY_KEYS.length - 1; i += 1) {
    if (t >= SKY_KEYS[i].t && t <= SKY_KEYS[i + 1].t) {
      a = SKY_KEYS[i];
      b = SKY_KEYS[i + 1];
      break;
    }
  }
  const local = (t - a.t) / Math.max(0.0001, b.t - a.t);
  const mix = smoothstep(0, 1, local);
  const colorKeys = ['top', 'bottom', 'fog', 'sun', 'hemiSky', 'hemiGround', 'ambient'];
  const out = {};
  colorKeys.forEach((k) => {
    out[k] = makeColor(a[k]).lerp(makeColor(b[k]), mix);
  });
  ['sunInt', 'hemiInt', 'ambInt', 'night', 'exposure', 'env'].forEach((k) => {
    out[k] = lerp(a[k], b[k], mix);
  });
  return out;
}

function createSky() {
  const uniforms = {
    uTop: { value: new THREE.Color('#5c93b9') },
    uBottom: { value: new THREE.Color('#eee7d6') },
    uSunColor: { value: new THREE.Color('#fff4d8') },
    uSunDirection: { value: new THREE.Vector3(0.3, 0.8, 0.4).normalize() },
    uMoonDirection: { value: new THREE.Vector3(-0.3, -0.8, -0.4).normalize() },
    uNight: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform vec3 uTop;
      uniform vec3 uBottom;
      uniform vec3 uSunColor;
      uniform vec3 uSunDirection;
      uniform vec3 uMoonDirection;
      uniform float uNight;
      varying vec3 vWorld;
      void main() {
        vec3 dir = normalize(vWorld);
        float h = clamp(dir.y, -0.15, 1.0);
        vec3 col = mix(uBottom, uTop, pow(max(h, 0.0), 0.56));
        float horizon = exp(-abs(h) * 8.0) * 0.25;
        col += uBottom * horizon * 0.16;
        float sunDot = dot(dir, uSunDirection);
        float sunDisc = smoothstep(0.9991, 0.99955, sunDot);
        float sunHalo = pow(max(sunDot, 0.0), 90.0) * 0.55 + pow(max(sunDot, 0.0), 12.0) * 0.09;
        float sunAbove = smoothstep(-0.05, 0.06, uSunDirection.y);
        col += uSunColor * (sunDisc * 1.8 + sunHalo) * sunAbove;
        float moonDot = dot(dir, uMoonDirection);
        float moonDisc = smoothstep(0.99935, 0.99972, moonDot);
        float moonHalo = pow(max(moonDot, 0.0), 110.0) * 0.28;
        col += vec3(0.64, 0.71, 0.8) * (moonDisc * 0.9 + moonHalo) * uNight;
        // very subtle warm band at the horizon
        col += vec3(0.05, 0.035, 0.02) * exp(-abs(h) * 24.0) * (1.0 - uNight * 0.6);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(145, 48, 28), mat);
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  return { sky, uniforms };
}

function createStars() {
  const count = 720;
  const positions = new Float32Array(count * 3);
  const rand = (() => {
    let s = 3341;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();
  for (let i = 0; i < count; i += 1) {
    const a = rand() * Math.PI * 2;
    const y = 0.16 + rand() * 0.84;
    const r = Math.sqrt(1 - y * y);
    positions[i * 3] = Math.cos(a) * r * 132;
    positions[i * 3 + 1] = y * 132;
    positions[i * 3 + 2] = Math.sin(a) * r * 132;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xdfe6e4,
    size: 0.46,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
  });
  const stars = new THREE.Points(geo, mat);
  stars.frustumCulled = false;
  stars.renderOrder = -90;
  return { stars, mat };
}

function addInteriorLight(parent, x, y, z, baseIntensity, color = 0xffc17d, distance = 9) {
  const light = new THREE.PointLight(color, 0, distance, 1.8);
  light.position.set(x, y, z);
  light.castShadow = false;
  light.userData.baseIntensity = baseIntensity;
  parent.add(light);
  return light;
}

export function createLighting({ scene, renderer, levels, garden }) {
  scene.background = new THREE.Color('#10140f');
  scene.fog = new THREE.Fog('#b6b7aa', 62, 165);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envMap = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.36;

  const { sky, uniforms } = createSky();
  scene.add(sky);
  const { stars, mat: starMat } = createStars();
  scene.add(stars);

  // sun and moon discs
  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(2.5, 18, 12),
    new THREE.MeshBasicMaterial({ color: 0xffedc2, fog: false }),
  );
  scene.add(sunDisc);
  const moonDisc = new THREE.Mesh(
    new THREE.SphereGeometry(2.0, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0xe9ebe0, fog: false }),
  );
  scene.add(moonDisc);

  // key light
  const sunLight = new THREE.DirectionalLight(0xfff3d6, 2.4);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 95;
  sunLight.shadow.camera.left = -30;
  sunLight.shadow.camera.right = 30;
  sunLight.shadow.camera.top = 30;
  sunLight.shadow.camera.bottom = -30;
  sunLight.shadow.bias = -0.00035;
  sunLight.shadow.normalBias = 0.035;
  scene.add(sunLight);
  scene.add(sunLight.target);
  sunLight.target.position.set(0, 0, 0);

  const fillLight = new THREE.DirectionalLight(0xaabccc, 0.32);
  fillLight.position.set(-20, 12, -24);
  scene.add(fillLight);

  const hemi = new THREE.HemisphereLight(0xd8e3e6, 0x6d6552, 0.6);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xb4b8b2, 0.25);
  scene.add(ambient);

  const interiorLights = [];
  const addRoom = (floor, x, y, z, base, color, distance = 8) => {
    const parent = levels[floor].group;
    const light = addInteriorLight(parent, x, y, z, base, color, distance);
    interiorLights.push(light);
  };
  addRoom(1, 5.35, 2.5, 0.2, 28, 0xffbd76, 8.5);
  addRoom(1, -5.2, 2.45, 3.4, 21, 0xffc27e, 7.2);
  addRoom(1, -5.2, 2.25, -4.0, 17, 0xffb96b, 6.2);
  addRoom(1, 0.0, 3.15, 3.7, 12, 0xffc584, 6.0);
  addRoom(2, -5.2, 2.4, 2.0, 22, 0xffbd76, 7.5);
  addRoom(2, 5.8, 2.4, 2.2, 19, 0xffc582, 7.0);
  addRoom(2, 6.4, 2.2, -3.7, 13, 0xffbd76, 5.5);
  addRoom(3, -5.2, 2.4, 0.9, 20, 0xffc37e, 7.0);
  addRoom(3, -5.0, 2.3, -3.6, 13, 0xffb96b, 5.8);

  const gardenLights = [
    addInteriorLight(garden.root, 0, 2.1, 13.4, 13, 0xffb76a, 8),
    addInteriorLight(garden.root, 11.2, 1.2, 11.0, 9, 0xffc17a, 6.5),
    addInteriorLight(garden.root, 11.1, 2.4, -10.1, 17, 0xffb56b, 7.5),
    addInteriorLight(garden.root, -12.4, 1.6, 3.1, 8, 0xffb66c, 5.5),
  ];
  gardenLights[2].castShadow = false;

  // Moon fill for night
  const moonLight = new THREE.DirectionalLight(0x9bb3ce, 0);
  moonLight.position.set(-20, 28, 20);
  scene.add(moonLight);

  const state = {
    time: 15.5,
    night: 0,
    day: 1,
    phase: '午后',
    sunAltitude: 0.8,
    sunDirection: new THREE.Vector3(),
    moonDirection: new THREE.Vector3(),
    floorFocus: false,
  };

  const tmpColor = new THREE.Color();
  let currentKey = SKY_KEYS[4];

  function refreshInteriorLevels() {
    const key = currentKey;
    const night = key?.night ?? 0;
    const warm = clamp(night * 1.2 + 0.06, 0, 1);
    const presentation = state.floorFocus ? 0.36 : 0;
    interiorLights.forEach((light) => {
      light.intensity = light.userData.baseIntensity * Math.min(1.12, warm + presentation);
    });
    gardenLights.forEach((light) => {
      light.intensity = light.userData.baseIntensity * (0.16 + night * 0.95);
    });
    hemi.intensity = key.hemiInt + (state.floorFocus ? 0.08 : 0);
    ambient.intensity = key.ambInt + (state.floorFocus ? 0.055 : 0);
  }

  function setFloorFocus(value) {
    state.floorFocus = Boolean(value);
    refreshInteriorLevels();
  }

  function applyTime(time) {
    const t = ((time % 24) + 24) % 24;
    state.time = t;
    const key = interpolateKey(t);
    currentKey = key;
    state.night = key.night;
    state.day = 1 - key.night;
    state.phase = getPhaseName(t);

    // sky
    uniforms.uTop.value.copy(key.top);
    uniforms.uBottom.value.copy(key.bottom);
    uniforms.uSunColor.value.copy(key.sun);
    uniforms.uNight.value = key.night;

    const angle = ((t - 6) / 12) * Math.PI;
    const sunDir = new THREE.Vector3(Math.cos(angle) * 0.8, Math.sin(angle) * 1.05, 0.43).normalize();
    const moonDir = new THREE.Vector3(-sunDir.x, Math.abs(sunDir.y) * 0.8 + 0.18, -sunDir.z * 0.6).normalize();
    state.sunAltitude = sunDir.y;
    state.sunDirection.copy(sunDir);
    state.moonDirection.copy(moonDir);
    uniforms.uSunDirection.value.copy(sunDir);
    uniforms.uMoonDirection.value.copy(moonDir);

    const sunRadius = 112;
    sunDisc.position.copy(sunDir).multiplyScalar(sunRadius);
    sunDisc.visible = sunDir.y > -0.03;
    moonDisc.position.copy(moonDir).multiplyScalar(sunRadius);
    moonDisc.visible = key.night > 0.25;
    sunDisc.material.color.copy(key.sun);
    moonDisc.material.opacity = clamp(key.night, 0, 1);

    // key light moves below/above horizon, switching to moon at night
    const lightIsSun = sunDir.y > 0.03;
    const lightDir = lightIsSun ? sunDir : moonDir;
    sunLight.position.copy(lightDir).multiplyScalar(45);
    sunLight.target.position.set(0, 0, 0);
    sunLight.intensity = lightIsSun ? key.sunInt : key.night * 0.45;
    sunLight.color.copy(lightIsSun ? key.sun : new THREE.Color(0x9fb7d2));
    fillLight.intensity = lerp(0.05, 0.34, 1 - key.night);
    fillLight.color.copy(key.hemiSky);
    moonLight.intensity = key.night * 0.4;
    moonLight.color.set('#92aac6');

    hemi.color.copy(key.hemiSky);
    hemi.groundColor.copy(key.hemiGround);
    hemi.intensity = key.hemiInt;
    ambient.color.copy(key.ambient);
    ambient.intensity = key.ambInt;

    renderer.toneMappingExposure = key.exposure;
    scene.environmentIntensity = key.env;
    scene.fog.color.copy(key.fog);
    scene.fog.near = lerp(38, 70, 1 - key.night);
    scene.fog.far = lerp(120, 170, 1 - key.night);
    scene.background.copy(key.fog);

    // stars
    starMat.opacity = key.night * 0.92;
    stars.visible = key.night > 0.03;

    // interiors
    refreshInteriorLevels();

    // lamp shades and emissive surfaces
    NIGHT_EMISSIVE.forEach(({ material, base }) => {
      material.emissiveIntensity = base * (0.28 + key.night * 3.1);
    });
    M.glowSprite.opacity = clamp(key.night * 0.74 + 0.03, 0, 0.8);

    // water palette
    if (garden.water?.uniforms) {
      const u = garden.water.uniforms;
      u.uDeep.value.copy(tmpColor.set('#4d7270').lerp(new THREE.Color('#09212a'), key.night));
      u.uShallow.value.copy(tmpColor.set('#91aa91').lerp(new THREE.Color('#1d3b44'), key.night));
      u.uSky.value.copy(tmpColor.set('#e6e8d8').lerp(new THREE.Color('#17283a'), key.night));
      u.uSun.value.copy(tmpColor.set('#ffe7b8').lerp(new THREE.Color('#9aaec2'), key.night));
    }
    if (garden.fireflies) {
      garden.fireflies.material.opacity = key.night > 0.45 ? (key.night - 0.45) * 1.4 : 0;
    }

    // scene light labels for UI
    renderer.shadowMap.needsUpdate = true;
    state.exposure = key.exposure;
    return state;
  }

  function updateSkyRotation() {
    sky.position.set(0, 0, 0);
    stars.rotation.y = state.time * 0.005;
  }

  applyTime(15.5);
  return {
    state,
    sunLight,
    moonLight,
    hemi,
    ambient,
    interiorLights,
    gardenLights,
    applyTime,
    updateSkyRotation,
    setFloorFocus,
    envMap,
  };
}

export function getPhaseName(t) {
  if (t < 4.8) return '深夜';
  if (t < 6.3) return '破晓';
  if (t < 9.2) return '清晨';
  if (t < 11.4) return '上午';
  if (t < 13.8) return '正午';
  if (t < 16.6) return '午后';
  if (t < 18.4) return '黄昏';
  if (t < 20.0) return '暮色';
  return '夜晚';
}
