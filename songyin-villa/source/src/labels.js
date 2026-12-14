import * as THREE from 'three';

/**
 * Room annotations are DOM elements anchored to invisible 3D objects.
 * This keeps typography crisp, while allowing collision-aware decluttering.
 */
const ROOM_LABELS = [
  // level 1
  { floor: 1, name: '玄关', en: 'FOYER', area: 16, x: -0.1, y: 1.55, z: 3.85, kind: 'interior', priority: 3 },
  { floor: 1, name: '客厅', en: 'LIVING', area: 41, x: 5.3, y: 1.75, z: 0.1, kind: 'interior', priority: 1 },
  { floor: 1, name: '餐厅', en: 'DINING', area: 24, x: -5.2, y: 1.55, z: 3.3, kind: 'interior', priority: 2 },
  { floor: 1, name: '厨房', en: 'KITCHEN', area: 19, x: -5.2, y: 1.55, z: -1.0, kind: 'interior', priority: 4 },
  { floor: 1, name: '茶室', en: 'TEA ROOM', area: 18, x: -5.2, y: 1.45, z: -4.0, kind: 'interior', priority: 3 },
  { floor: 1, name: '客卫', en: 'GUEST WC', area: 5, x: -1.25, y: 1.5, z: -4.1, kind: 'interior', priority: 6 },
  { floor: 1, name: '楼梯厅', en: 'STAIR HALL', area: 14, x: 1.25, y: 1.8, z: -0.5, kind: 'interior', priority: 6 },

  // level 2
  { floor: 2, name: '主卧', en: 'MASTER SUITE', area: 31, x: -5.2, y: 1.7, z: 2.0, kind: 'interior', priority: 1 },
  { floor: 2, name: '主卫', en: 'MASTER BATH', area: 13, x: -6.4, y: 2.25, z: -1.3, kind: 'interior', priority: 4 },
  { floor: 2, name: '衣帽间', en: 'WALK-IN', area: 9, x: -3.8, y: 2.35, z: -2.0, kind: 'interior', priority: 4 },
  { floor: 2, name: '次卧', en: 'BEDROOM', area: 25, x: 5.7, y: 1.7, z: 2.15, kind: 'interior', priority: 2 },
  { floor: 2, name: '书房', en: 'STUDY', area: 14, x: 6.55, y: 1.55, z: -3.8, kind: 'interior', priority: 3 },
  { floor: 2, name: '观景阳台', en: 'BALCONY', area: 23, x: 0.1, y: 1.2, z: 6.35, kind: 'terrace', priority: 2 },
  { floor: 2, name: '挑空玄关', en: 'VOID', area: 0, x: -1.15, y: 0.4, z: 3.65, kind: 'interior', priority: 5 },
  { floor: 2, name: '楼梯厅', en: 'STAIR HALL', area: 0, x: 1.3, y: 1.6, z: -3.9, kind: 'interior', priority: 6 },
  { floor: 2, name: '次卫', en: 'BATH', area: 8, x: 3.85, y: 1.5, z: -3.7, kind: 'interior', priority: 6 },

  // level 3
  { floor: 3, name: '云端茶室', en: 'TEA LOUNGE', area: 29, x: -5.3, y: 1.65, z: 0.9, kind: 'interior', priority: 1 },
  { floor: 3, name: '客房', en: 'GUEST ROOM', area: 23, x: -5.0, y: 2.5, z: -3.6, kind: 'interior', priority: 2 },
  { floor: 3, name: '卫浴', en: 'BATH', area: 9, x: -1.3, y: 1.5, z: -4.0, kind: 'interior', priority: 5 },
  { floor: 3, name: '观景露台', en: 'SKY TERRACE', area: 60, x: 5.2, y: 1.4, z: 1.6, kind: 'terrace', priority: 1 },
  { floor: 3, name: '空中花园', en: 'ROOF GARDEN', area: 26, x: -3.8, y: 1.05, z: 5.55, kind: 'terrace', priority: 3 },

  // garden / architecture
  { floor: 0, name: '入户', en: 'ENTRY', area: 0, x: 0, y: 3.7, z: 16.0, kind: 'exterior', priority: 5, overview: true },
  { floor: 0, name: '前庭', en: 'COURTYARD', area: 0, x: 1.8, y: 0.55, z: 12.7, kind: 'exterior', priority: 2, overview: true },
  { floor: 0, name: '水庭', en: 'WATER GARDEN', area: 0, x: 11.3, y: 0.55, z: 11.2, kind: 'exterior', priority: 1, overview: true },
  { floor: 0, name: '听松亭', en: 'TEA PAVILION', area: 0, x: 11.1, y: 4.05, z: -10.1, kind: 'exterior', priority: 3, overview: true },
  { floor: 0, name: '月洞门', en: 'MOON GATE', area: 0, x: -12.4, y: 2.7, z: 3.1, kind: 'exterior', priority: 4, overview: true },
  { floor: 0, name: '屋顶花园', en: 'GREEN ROOF', area: 0, x: -3.8, y: 11.75, z: -3.1, kind: 'exterior', priority: 4, overview: true },
  { floor: 0, name: '空中露台', en: 'SKY TERRACE', area: 0, x: 5.3, y: 8.25, z: 4.7, kind: 'terrace', priority: 4, overview: true },
];

export function createLabelLayer({ scene, levels, camera, onSelect }) {
  const layer = document.getElementById('label-layer');
  const items = [];
  const sizes = new Map();

  for (const data of ROOM_LABELS) {
    const anchor = new THREE.Object3D();
    anchor.position.set(data.x, data.y, data.z);
    if (data.floor === 0) {
      scene.add(anchor);
    } else {
      const level = levels[data.floor];
      level.group.add(anchor);
    }

    const el = document.createElement('button');
    el.className = `room-label${data.kind === 'exterior' ? ' is-exterior' : ''}${data.kind === 'terrace' ? ' is-terrace' : ''}`;
    el.type = 'button';
    el.setAttribute('aria-label', `${data.name} ${data.en}${data.area ? ` ${data.area}平方米` : ''}`);
    el.innerHTML = `
      <span class="label-card">
        <b>${data.name}</b>
        <em>${data.en}</em>
        ${data.area ? `<small>${data.area}㎡</small>` : ''}
      </span>
      <span class="label-stem"></span>
      <span class="label-pin"></span>
    `;
    el.addEventListener('click', () => onSelect?.(data));
    layer.appendChild(el);

    items.push({
      ...data,
      anchor,
      el,
      stem: el.querySelector('.label-stem'),
      visible: false,
      screenX: 0,
      screenY: 0,
      depth: 0,
      lastShown: false,
    });
  }

  // Cache approximate element sizes after fonts settle.
  function measure() {
    sizes.clear();
    items.forEach((item) => {
      const card = item.el.querySelector('.label-card');
      sizes.set(item.el, {
        w: item.el.offsetWidth || (item.area ? 132 : 112),
        h: item.el.offsetHeight || 48,
        cardH: card?.offsetHeight || 28,
      });
    });
  }
  requestAnimationFrame(measure);
  if (document.fonts?.ready) document.fonts.ready.then(measure);
  window.addEventListener('resize', measure);

  const projected = new THREE.Vector3();
  const world = new THREE.Vector3();

  function update({
    activeFloor = 0,
    enabled = true,
    cutaway = false,
    exploded = false,
    width = window.innerWidth,
    height = window.innerHeight,
  }) {
    if (!enabled) {
      items.forEach((item) => hide(item));
      return 0;
    }

    const showAll = activeFloor === 0 && (cutaway || exploded);
    let candidates = items.filter((item) => {
      if (item.floor === 0) {
        if (activeFloor === 0) return item.overview || showAll;
        return false;
      }
      if (activeFloor !== 0 && item.floor !== activeFloor) return false;
      if (activeFloor === 0 && !showAll) return false;
      return levels[item.floor]?.group.visible !== false;
    });

    // Priorities tighten the visual hierarchy; closest / most important rooms win.
    candidates = candidates.sort((a, b) => {
      if (a.floor !== b.floor) return a.floor - b.floor;
      return a.priority - b.priority;
    });
    if (showAll) candidates = candidates.slice(0, 12);

    const placed = [];
    let shown = 0;
    for (const item of items) {
      if (!candidates.includes(item)) hide(item);
    }

    for (const item of candidates) {
      item.anchor.getWorldPosition(world);
      projected.copy(world).project(camera);
      const sx = (projected.x * 0.5 + 0.5) * width;
      const sy = (-projected.y * 0.5 + 0.5) * height;
      const inFront = projected.z > -1 && projected.z < 1;
      const onScreen = sx > -40 && sx < width + 40 && sy > -20 && sy < height + 30;
      const size = sizes.get(item.el) || { w: 130, h: 46, cardH: 28 };
      const lifts = activeFloor > 0 ? [0, 32, 64, 98, 134, 172] : [0, 32, 66];
      let chosen = null;
      for (const lift of lifts) {
        const top = sy - (size.h + lift) - 6;
        if (top < 68) continue;
        // Only the card must be collision-free; the thin leader may cross
        // other stems like a printed plan annotation.
        const box = {
          left: sx - size.w / 2,
          right: sx + size.w / 2,
          top,
          bottom: top + size.cardH + 6,
        };
        if (box.left < 4 || box.right > width - 4) continue;
        const overlaps = placed.some((b) => !(box.right + 4 < b.left || box.left > b.right + 4 || box.bottom + 4 < b.top || box.top > b.bottom + 4));
        if (!overlaps) {
          chosen = { box, lift };
          break;
        }
      }

      if (!inFront || !onScreen || !chosen) {
        hide(item);
        continue;
      }

      placed.push(chosen.box);
      item.visible = true;
      shown += 1;
      item.screenX = sx;
      item.screenY = sy;
      item.depth = projected.z;
      item.stem.style.height = `${14 + chosen.lift}px`;
      item.el.style.left = `${sx.toFixed(1)}px`;
      item.el.style.top = `${sy.toFixed(1)}px`;
      item.el.style.zIndex = `${Math.round((1 - projected.z) * 1000)}`;
      if (!item.lastShown) {
        item.el.classList.add('is-visible');
        item.lastShown = true;
      }
    }
    return shown;
  }

  function hide(item) {
    if (item.lastShown) {
      item.el.classList.remove('is-visible');
      item.lastShown = false;
    }
    item.visible = false;
  }

  return { items, update, measure };
}
