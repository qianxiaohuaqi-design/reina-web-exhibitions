import * as THREE from 'three';
import { makeCanvasTexture, seededRandom } from './utils.js';

/* ───────────────────────────────────────────────────────────
   Procedural material library
   Everything is generated locally: no external HDRIs or textures.
   ─────────────────────────────────────────────────────────── */

function fillNoise(ctx, w, h, amount, alpha, rand, light = true) {
  for (let i = 0; i < amount; i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 0.4 + rand() * 1.7;
    const c = light ? 255 : 0;
    ctx.fillStyle = `rgba(${c},${c},${c},${rand() * alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function woodCanvas(base, grain, dark, seed = 1, planks = 0) {
  const rand = seededRandom(seed);
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i += 1) {
      const x = rand() * w;
      ctx.strokeStyle = `rgba(${grain},${0.025 + rand() * 0.08})`;
      ctx.lineWidth = 0.5 + rand() * 2.2;
      ctx.beginPath();
      ctx.moveTo(x, -20);
      let cx = x;
      for (let y = 0; y < h + 20; y += 18) {
        cx += (rand() - 0.5) * 5;
        ctx.lineTo(cx, y);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 7; i += 1) {
      const y = rand() * h;
      ctx.strokeStyle = `rgba(${dark},${0.05 + rand() * 0.1})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y + rand() * 10, w * 0.7, y - rand() * 8, w, y + rand() * 4);
      ctx.stroke();
    }
    if (planks) {
      for (let i = 0; i <= planks; i += 1) {
        const y = (i / planks) * h;
        ctx.fillStyle = 'rgba(22,16,10,.25)';
        ctx.fillRect(0, y, w, 2);
        ctx.fillStyle = 'rgba(255,245,224,.055)';
        ctx.fillRect(0, y + 2, w, 1);
      }
    }
    fillNoise(ctx, w, h, 900, 0.06, rand, false);
  }, 2, 2);
}

const plasterTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
  const rand = seededRandom(21);
  ctx.fillStyle = '#e5dfd1';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i += 1) {
    const c = rand() > 0.5 ? 255 : 80;
    ctx.fillStyle = `rgba(${c},${c},${c},${0.015 + rand() * 0.035})`;
    const r = 0.4 + rand() * 2;
    ctx.fillRect(rand() * w, rand() * h, r, r);
  }
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, 'rgba(255,255,255,.1)');
  g.addColorStop(0.55, 'rgba(110,102,86,.02)');
  g.addColorStop(1, 'rgba(255,255,255,.06)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});

const stoneTex = makeCanvasTexture(1024, 512, (ctx, w, h) => {
  const rand = seededRandom(37);
  ctx.fillStyle = '#a39f94';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 5000; i += 1) {
    const v = 90 + Math.floor(rand() * 100);
    ctx.fillStyle = `rgba(${v},${v},${v - 3},${0.02 + rand() * 0.08})`;
    ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 3, 1 + rand() * 2);
  }
  for (let i = 0; i < 10; i += 1) {
    const y = rand() * h;
    ctx.strokeStyle = `rgba(60,58,52,${0.03 + rand() * 0.06})`;
    ctx.lineWidth = 0.7 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x < w; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.02 + i) * 5 + (rand() - 0.5) * 6);
    ctx.stroke();
  }
  for (let i = 0; i < 8; i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.strokeStyle = 'rgba(55,53,48,.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 20 + rand() * 40, y + (rand() - 0.5) * 14);
    ctx.lineTo(x + 45 + rand() * 50, y + (rand() - 0.5) * 20);
    ctx.stroke();
  }
}, 2, 2);

const darkStoneTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
  const rand = seededRandom(43);
  ctx.fillStyle = '#3d403a';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 3800; i += 1) {
    const v = 22 + Math.floor(rand() * 64);
    ctx.fillStyle = `rgba(${v},${v + 2},${v},${0.03 + rand() * 0.12})`;
    ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 4, 1 + rand() * 3);
  }
  for (let i = 0; i < 24; i += 1) {
    ctx.strokeStyle = `rgba(210,205,188,${0.02 + rand() * 0.045})`;
    ctx.lineWidth = 0.5 + rand();
    ctx.beginPath();
    ctx.moveTo(rand() * w, 0);
    ctx.lineTo(rand() * w, h);
    ctx.stroke();
  }
}, 2, 2);

const oakTex = woodCanvas('#9a7959', '99,68,40', '61,36,18', 13);
const walnutTex = woodCanvas('#5b4030', '48,27,15', '25,15,9', 18, 0);
const charredTex = woodCanvas('#2b2721', '116,99,74', '12,10,8', 23, 9);
const deckTex = woodCanvas('#80694f', '134,106,74', '47,33,21', 29, 11);

const tatamiTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
  const rand = seededRandom(73);
  ctx.fillStyle = '#c9b98d';
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 8) {
    ctx.strokeStyle = 'rgba(92,74,45,.13)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let x = 0; x < w; x += 16) {
    ctx.strokeStyle = 'rgba(255,249,225,.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let i = 0; i < 900; i += 1) {
    ctx.fillStyle = `rgba(74,57,31,${rand() * 0.05})`;
    ctx.fillRect(rand() * w, rand() * h, 1, 1);
  }
}, 2, 2);

const lawnTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
  const rand = seededRandom(91);
  ctx.fillStyle = '#4e6039';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 12000; i += 1) {
    const g = 65 + Math.floor(rand() * 65);
    ctx.strokeStyle = `rgba(${Math.floor(g * 0.58)},${g},${Math.floor(g * 0.38)},${0.18 + rand() * 0.4})`;
    ctx.lineWidth = 0.4 + rand() * 1.1;
    const x = rand() * w;
    const y = rand() * h;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 3, y - 2 - rand() * 5);
    ctx.stroke();
  }
  for (let i = 0; i < 15; i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 15 + rand() * 45;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(26,41,22,.04)');
    grad.addColorStop(1, 'rgba(26,41,22,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}, 7, 7);

const gravelTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
  const rand = seededRandom(93);
  ctx.fillStyle = '#b5aea1';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i += 1) {
    const v = 110 + Math.floor(rand() * 120);
    ctx.fillStyle = `rgba(${v},${v - 2},${v - 7},${0.2 + rand() * 0.55})`;
    ctx.beginPath();
    ctx.ellipse(rand() * w, rand() * h, 0.8 + rand() * 3.4, 0.6 + rand() * 2.3, rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}, 5, 5);

function rugTexture(seed, base, border, accent, pattern = 'frame') {
  return makeCanvasTexture(1024, 640, (ctx, w, h) => {
    const rand = seededRandom(seed);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    const edge = 32;
    ctx.strokeStyle = border;
    ctx.lineWidth = 10;
    ctx.strokeRect(edge, edge, w - edge * 2, h - edge * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(edge + 19, edge + 19, w - (edge + 19) * 2, h - (edge + 19) * 2);
    contextsPattern(ctx, w, h, accent, pattern);
    for (let i = 0; i < 2200; i += 1) {
      ctx.fillStyle = `rgba(255,250,235,${rand() * 0.045})`;
      ctx.fillRect(rand() * w, rand() * h, 1, 1 + rand() * 2);
    }
  });
}

function contextsPattern(ctx, w, h, color, pattern) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.28;
  if (pattern === 'frame') {
    const unit = 48;
    for (let x = 80; x < w - 80; x += unit) {
      for (let y = 80; y < h - 80; y += unit) {
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, 20, 20);
        ctx.strokeRect(x + 30, y + 30, 20, 20);
      }
    }
  } else if (pattern === 'waves') {
    for (let y = 95; y < h - 80; y += 42) {
      ctx.beginPath();
      for (let x = 90; x < w - 90; x += 8) {
        ctx.lineTo(x, y + Math.sin(x * 0.055) * 6);
      }
      ctx.stroke();
    }
  } else if (pattern === 'grid') {
    for (let x = 90; x < w - 80; x += 52) {
      ctx.beginPath();
      ctx.moveTo(x, 80);
      ctx.lineTo(x, h - 80);
      ctx.stroke();
    }
    for (let y = 92; y < h - 80; y += 52) {
      ctx.beginPath();
      ctx.moveTo(80, y);
      ctx.lineTo(w - 80, y);
      ctx.stroke();
    }
  }
  ctx.restore();
}

const rugA = rugTexture(51, '#b7ac95', '#625846', '#8e7958', 'frame');
const rugB = rugTexture(52, '#69735f', '#3d4438', '#b7b5a1', 'waves');
const rugC = rugTexture(53, '#c3b8a6', '#80725d', '#a28d6f', 'grid');
const rugD = rugTexture(54, '#887465', '#534338', '#c8b99f', 'waves');
const runner = rugTexture(55, '#7d7666', '#514a3e', '#b6ab96', 'frame');

const latticeTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = '#2d2b24';
  ctx.lineCap = 'square';
  const cell = 64;
  for (let x = 0; x <= w; x += cell) {
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
    for (let y = 0; y <= h; y += cell) {
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 18, y + 18, cell - 36, cell - 36);
      ctx.lineWidth = 1.4;
      ctx.strokeRect(x + 30, y + 30, cell - 60, cell - 60);
      if ((x / cell + y / cell) % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(x + 18, y + 18);
        ctx.lineTo(x + cell - 18, y + cell - 18);
        ctx.stroke();
      }
    }
  }
  for (let y = 0; y <= h; y += cell) {
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
});

function inkArtTexture(seed, variant = 0) {
  const rand = seededRandom(seed);
  const palettes = [
    ['#e8e0d0', '#5d6154', '#2c3029'],
    ['#e4ddcd', '#6a6252', '#39352b'],
    ['#e9e2d2', '#4d5a58', '#27302e'],
    ['#eae1d0', '#72624e', '#3b3024'],
  ];
  const [bg, mid, dark] = palettes[variant % palettes.length];
  return makeCanvasTexture(640, 960, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i += 1) {
      ctx.fillStyle = `rgba(80,70,52,${rand() * 0.025})`;
      ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 3, 1 + rand() * 3);
    }
    const sunX = w * (0.22 + rand() * 0.38);
    const sunY = h * (0.2 + rand() * 0.14);
    const sunR = 48 + rand() * 24;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR);
    sunGrad.addColorStop(0, 'rgba(153,92,64,.3)');
    sunGrad.addColorStop(0.82, 'rgba(153,92,64,.12)');
    sunGrad.addColorStop(1, 'rgba(153,92,64,0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();

    const layers = 4;
    for (let layer = 0; layer < layers; layer += 1) {
      const baseY = h * (0.42 + layer * 0.1);
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, baseY);
      for (let x = 0; x <= w; x += 32) {
        const peak = Math.sin(x * 0.012 + layer * 2.7) * 35 + Math.sin(x * 0.029 + layer) * 15;
        ctx.lineTo(x, baseY - Math.abs(peak) - rand() * 7);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, baseY - 100, 0, h);
      const alpha = 0.13 + layer * 0.11;
      g.addColorStop(0, `rgba(52,58,48,${alpha * 0.35})`);
      g.addColorStop(1, `rgba(40,44,37,${alpha})`);
      ctx.fillStyle = g;
      ctx.fill();
    }

    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.2;
    ctx.globalAlpha = 0.62;
    const treeX = w * (0.62 + rand() * 0.15);
    const treeY = h * 0.75;
    ctx.beginPath();
    ctx.moveTo(treeX, h * 0.9);
    ctx.bezierCurveTo(treeX - 15, treeY + 60, treeX + 26, treeY, treeX + 2, treeY - 100);
    ctx.stroke();
    for (let b = 0; b < 6; b += 1) {
      const by = treeY - 20 - b * 22;
      const dir = b % 2 === 0 ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(treeX + 2, by);
      ctx.quadraticCurveTo(treeX + dir * 34, by - 10, treeX + dir * (40 + rand() * 30), by - 28 - rand() * 20);
      ctx.stroke();
      ctx.fillStyle = `rgba(38,48,35,${0.12 + rand() * 0.16})`;
      for (let j = 0; j < 8; j += 1) {
        ctx.beginPath();
        ctx.ellipse(treeX + dir * (30 + rand() * 55), by - 20 - rand() * 40, 3 + rand() * 5, 1 + rand() * 2, rand(), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    const text = ['松风', '山居', '云水', '听雨'][variant % 4];
    ctx.save();
    ctx.fillStyle = dark;
    ctx.globalAlpha = 0.82;
    ctx.font = '38px "Songti SC","STSong","SimSun",serif';
    ctx.textAlign = 'center';
    for (let i = 0; i < text.length; i += 1) {
      ctx.fillText(text[i], w * 0.13, h * 0.22 + i * 50);
    }
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = '#8c3e31';
    ctx.fillRect(w * 0.095, h * 0.22 + text.length * 50 + 13, 30, 30);
    ctx.fillStyle = 'rgba(238,228,208,.9)';
    ctx.font = '15px "Songti SC",serif';
    ctx.fillText('隐', w * 0.095 + 15, h * 0.22 + text.length * 50 + 35);
    ctx.restore();

    ctx.globalAlpha = 0.6;
    for (let i = 0; i < 26; i += 1) {
      ctx.fillStyle = `rgba(31,36,29,${0.1 + rand() * 0.2})`;
      ctx.beginPath();
      ctx.arc(rand() * w, h * 0.58 + rand() * h * 0.34, 0.8 + rand() * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  });
}

const inkArts = [inkArtTexture(101, 0), inkArtTexture(102, 1), inkArtTexture(103, 2), inkArtTexture(104, 3)];

const glowTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
  const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(255,238,195,.95)');
  g.addColorStop(0.18, 'rgba(255,215,148,.52)');
  g.addColorStop(0.5, 'rgba(238,173,93,.13)');
  g.addColorStop(1, 'rgba(238,173,93,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});

const fabricTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
  const rand = seededRandom(111);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 3) {
    ctx.fillStyle = 'rgba(70,60,45,.055)';
    ctx.fillRect(x, 0, 1, h);
  }
  for (let y = 0; y < h; y += 3) {
    ctx.fillStyle = 'rgba(255,255,255,.1)';
    ctx.fillRect(0, y, w, 1);
  }
  for (let i = 0; i < 250; i += 1) {
    ctx.fillStyle = `rgba(60,50,35,${rand() * 0.035})`;
    ctx.fillRect(rand() * w, rand() * h, 1, 1);
  }
}, 3, 3);

const calligraphyTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#3b3024';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 1700; i += 1) {
    ctx.fillStyle = `rgba(218,186,133,${Math.random() * 0.04})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1 + Math.random() * 4);
  }
  ctx.strokeStyle = '#b9935d';
  ctx.lineWidth = 5;
  ctx.strokeRect(22, 22, w - 44, h - 44);
  ctx.fillStyle = '#d7b77f';
  ctx.textAlign = 'center';
  ctx.font = '94px "Songti SC","STSong","SimSun",serif';
  ctx.fillText('松', w / 2, 210);
  ctx.fillText('隐', w / 2, 330);
  ctx.fillStyle = '#973f32';
  ctx.fillRect(w - 115, h - 128, 58, 58);
  ctx.fillStyle = '#dfcba8';
  ctx.font = '24px "Songti SC",serif';
  ctx.fillText('居', w - 86, h - 90);
});

/* ── Materials ───────────────────────────────────────────── */

// A grayscale bark relief texture.  It is a bump map, so the existing wood
// colour stays intact while close-up trunks gain vertical fissures.
const barkRand = seededRandom(313);
const barkBump = makeCanvasTexture(256, 512, (ctx, w, h) => {
  ctx.fillStyle = '#7f7f7f';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i += 1) {
    const x = barkRand() * w;
    const light = barkRand() > 0.45;
    ctx.strokeStyle = light ? `rgba(255,255,255,${0.08 + barkRand() * 0.15})` : `rgba(0,0,0,${0.06 + barkRand() * 0.12})`;
    ctx.lineWidth = 0.6 + barkRand() * 2.4;
    ctx.beginPath();
    ctx.moveTo(x, -10);
    let cx = x;
    for (let y = 0; y < h + 10; y += 18) {
      cx += (barkRand() - 0.5) * 4.5;
      ctx.lineTo(cx, y);
    }
    ctx.stroke();
  }
  fillNoise(ctx, w, h, 900, 0.12, barkRand, false);
  fillNoise(ctx, w, h, 500, 0.08, barkRand, true);
}, 2, 3);
barkBump.colorSpace = THREE.NoColorSpace;

export const M = {
  plaster: new THREE.MeshStandardMaterial({ map: plasterTex, color: 0xf3ecdf, roughness: 0.96 }),
  plasterCool: new THREE.MeshStandardMaterial({ map: plasterTex, color: 0xe2ded3, roughness: 0.96 }),
  plasterWarm: new THREE.MeshStandardMaterial({ map: plasterTex, color: 0xe8ddc9, roughness: 0.95 }),
  ceiling: new THREE.MeshStandardMaterial({ color: 0xe8e1d2, roughness: 0.94 }),
  ceilingDark: new THREE.MeshStandardMaterial({ color: 0x35342e, roughness: 0.8 }),

  stone: new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xd3cdc0, roughness: 0.86 }),
  stoneDark: new THREE.MeshStandardMaterial({ map: darkStoneTex, color: 0xb9b5a7, roughness: 0.88 }),
  stoneLight: new THREE.MeshStandardMaterial({ color: 0xc9c1b1, roughness: 0.8 }),
  travertine: new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xddd3bf, roughness: 0.78 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0x9a978d, roughness: 0.91 }),
  earth: new THREE.MeshStandardMaterial({ color: 0x4a4032, roughness: 1 }),
  gravel: new THREE.MeshStandardMaterial({ map: gravelTex, color: 0xd6cebe, roughness: 1 }),
  moss: new THREE.MeshStandardMaterial({ color: 0x5e7048, roughness: 1 }),
  mulch: new THREE.MeshStandardMaterial({ color: 0x3d3327, roughness: 1 }),

  oak: new THREE.MeshStandardMaterial({ map: oakTex, color: 0xd2ae83, roughness: 0.63 }),
  oakLight: new THREE.MeshStandardMaterial({ map: oakTex, color: 0xe6cba5, roughness: 0.7 }),
  walnut: new THREE.MeshStandardMaterial({ map: walnutTex, color: 0x9a7150, roughness: 0.6 }),
  walnutDark: new THREE.MeshStandardMaterial({ map: walnutTex, color: 0x5f4130, roughness: 0.66 }),
  charredWood: new THREE.MeshStandardMaterial({ map: charredTex, color: 0x4a4136, roughness: 0.76 }),
  woodSlat: new THREE.MeshStandardMaterial({ map: charredTex, color: 0x504336, roughness: 0.74 }),
  deck: new THREE.MeshStandardMaterial({ map: deckTex, color: 0xb08b64, roughness: 0.72 }),
  deckSide: new THREE.MeshStandardMaterial({ map: deckTex, color: 0x6f553b, roughness: 0.78 }),

  blackMetal: new THREE.MeshStandardMaterial({ color: 0x1e211d, metalness: 0.72, roughness: 0.39 }),
  darkMetal: new THREE.MeshStandardMaterial({ color: 0x2b2d28, metalness: 0.64, roughness: 0.48 }),
  bronze: new THREE.MeshStandardMaterial({ color: 0x8c683d, metalness: 0.72, roughness: 0.36 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xb18a55, metalness: 0.82, roughness: 0.3 }),
  copper: new THREE.MeshStandardMaterial({ color: 0x9d6341, metalness: 0.7, roughness: 0.42 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x9a9d97, metalness: 0.85, roughness: 0.35 }),

  roof: new THREE.MeshStandardMaterial({ color: 0x252822, metalness: 0.35, roughness: 0.62 }),
  roofTop: new THREE.MeshStandardMaterial({ color: 0x34372f, roughness: 0.87 }),
  fascia: new THREE.MeshStandardMaterial({ color: 0x1b1d19, metalness: 0.2, roughness: 0.54 }),
  roofGravel: new THREE.MeshStandardMaterial({ map: gravelTex, color: 0x9b978c, roughness: 1 }),

  glass: new THREE.MeshPhysicalMaterial({
    color: 0xaac8c4,
    metalness: 0.08,
    roughness: 0.07,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
    envMapIntensity: 1.3,
  }),
  glassRail: new THREE.MeshPhysicalMaterial({
    color: 0xbfd4cf,
    metalness: 0.05,
    roughness: 0.05,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
  glassDark: new THREE.MeshPhysicalMaterial({
    color: 0x354643,
    metalness: 0.3,
    roughness: 0.1,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),

  fabricCream: new THREE.MeshStandardMaterial({ map: fabricTex, color: 0xd9cfbd, roughness: 0.98 }),
  fabricSand: new THREE.MeshStandardMaterial({ map: fabricTex, color: 0xc1b299, roughness: 0.99 }),
  fabricInk: new THREE.MeshStandardMaterial({ map: fabricTex, color: 0x555a4e, roughness: 0.98 }),
  fabricSage: new THREE.MeshStandardMaterial({ map: fabricTex, color: 0x7f8671, roughness: 0.98 }),
  fabricRust: new THREE.MeshStandardMaterial({ map: fabricTex, color: 0x945c45, roughness: 0.97 }),
  fabricBlue: new THREE.MeshStandardMaterial({ map: fabricTex, color: 0x667477, roughness: 0.98 }),
  linenWhite: new THREE.MeshStandardMaterial({ map: fabricTex, color: 0xece4d5, roughness: 0.95 }),
  linenDark: new THREE.MeshStandardMaterial({ map: fabricTex, color: 0x5c5e54, roughness: 0.96 }),
  leather: new THREE.MeshStandardMaterial({ color: 0x6e503a, roughness: 0.56, metalness: 0.02 }),
  leatherDark: new THREE.MeshStandardMaterial({ color: 0x40342a, roughness: 0.62 }),
  velvet: new THREE.MeshStandardMaterial({ color: 0x4d5d4c, roughness: 0.82 }),
  curtain: new THREE.MeshStandardMaterial({
    map: fabricTex,
    color: 0xd9d0bf,
    roughness: 1,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
  curtainDark: new THREE.MeshStandardMaterial({
    map: fabricTex,
    color: 0x807767,
    roughness: 1,
    transparent: true,
    opacity: 0.7,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),

  ceramicWhite: new THREE.MeshStandardMaterial({ color: 0xece6da, roughness: 0.27, metalness: 0.02 }),
  ceramicCeladon: new THREE.MeshStandardMaterial({ color: 0x97a89a, roughness: 0.24, metalness: 0.01 }),
  ceramicSand: new THREE.MeshStandardMaterial({ color: 0xbaa58c, roughness: 0.5 }),
  ceramicBlack: new THREE.MeshStandardMaterial({ color: 0x262721, roughness: 0.22 }),
  terracotta: new THREE.MeshStandardMaterial({ color: 0x9b5c3f, roughness: 0.82 }),
  terracottaDark: new THREE.MeshStandardMaterial({ color: 0x6e3f2d, roughness: 0.9 }),
  soil: new THREE.MeshStandardMaterial({ color: 0x3b3122, roughness: 1 }),
  candle: new THREE.MeshStandardMaterial({ color: 0xe9dcc1, roughness: 0.7 }),
  mirror: new THREE.MeshPhysicalMaterial({ color: 0xdce4de, metalness: 0.82, roughness: 0.12, envMapIntensity: 1.4 }),
  marble: new THREE.MeshStandardMaterial({ color: 0xded8ca, roughness: 0.34, metalness: 0.05 }),
  marbleDark: new THREE.MeshStandardMaterial({ color: 0x73766f, roughness: 0.42, metalness: 0.04 }),
  tv: new THREE.MeshStandardMaterial({ color: 0x070908, roughness: 0.18, metalness: 0.35 }),
  water: new THREE.MeshPhysicalMaterial({
    color: 0x355954,
    roughness: 0.08,
    metalness: 0.04,
    transparent: true,
    opacity: 0.8,
    side: THREE.DoubleSide,
  }),

  lampPaper: new THREE.MeshStandardMaterial({
    color: 0xf4e8ce,
    roughness: 0.65,
    emissive: 0xffb867,
    emissiveIntensity: 0.5,
    transparent: true,
    opacity: 0.93,
  }),
  lampGlow: new THREE.MeshBasicMaterial({ color: 0xffc678, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
  windowWarm: new THREE.MeshStandardMaterial({
    color: 0x66543c,
    roughness: 0.3,
    emissive: 0xffb066,
    emissiveIntensity: 0.12,
    transparent: true,
    opacity: 0.6,
  }),

  leafDark: new THREE.MeshStandardMaterial({ color: 0x2e422b, roughness: 0.94, side: THREE.DoubleSide }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x435a37, roughness: 0.93, side: THREE.DoubleSide }),
  leafLight: new THREE.MeshStandardMaterial({ color: 0x697c4b, roughness: 0.92, side: THREE.DoubleSide }),
  leafAutumn: new THREE.MeshStandardMaterial({ color: 0x754735, roughness: 0.92, side: THREE.DoubleSide }),
  leafRust: new THREE.MeshStandardMaterial({ color: 0x966149, roughness: 0.92, side: THREE.DoubleSide }),
  bamboo: new THREE.MeshStandardMaterial({ color: 0x6e7c43, roughness: 0.84 }),
  bambooLeaf: new THREE.MeshStandardMaterial({ color: 0x526b3b, roughness: 0.92, side: THREE.DoubleSide }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x4a3d2f, roughness: 0.98, bumpMap: barkBump, bumpScale: 0.022 }),
  trunkLight: new THREE.MeshStandardMaterial({ color: 0x6e5a43, roughness: 0.98, bumpMap: barkBump, bumpScale: 0.014 }),
  flowerPink: new THREE.MeshStandardMaterial({ color: 0xc7868a, roughness: 0.8, side: THREE.DoubleSide }),
  flowerWhite: new THREE.MeshStandardMaterial({ color: 0xe3ded0, roughness: 0.8, side: THREE.DoubleSide }),
  lotusLeaf: new THREE.MeshStandardMaterial({ color: 0x3f6047, roughness: 0.75, side: THREE.DoubleSide }),
  koiOrange: new THREE.MeshStandardMaterial({ color: 0xd77742, roughness: 0.55, emissive: 0x481a08, emissiveIntensity: 0.15 }),
  koiWhite: new THREE.MeshStandardMaterial({ color: 0xe7dcc8, roughness: 0.55 }),
  stoneRock: new THREE.MeshStandardMaterial({ color: 0x77766e, roughness: 0.92, flatShading: true }),
  stoneRockDark: new THREE.MeshStandardMaterial({ color: 0x55564f, roughness: 0.95, flatShading: true }),
  screen: new THREE.MeshStandardMaterial({
    map: latticeTex,
    color: 0xb0a48e,
    roughness: 0.7,
    transparent: false,
    alphaTest: 0.3,
    side: THREE.DoubleSide,
  }),
  latticeFine: new THREE.MeshStandardMaterial({
    map: latticeTex,
    color: 0x8e816b,
    roughness: 0.72,
    transparent: false,
    alphaTest: 0.3,
    side: THREE.DoubleSide,
  }),
  tatami: new THREE.MeshStandardMaterial({ map: tatamiTex, color: 0xb8a77b, roughness: 0.98 }),
  paper: new THREE.MeshStandardMaterial({ color: 0xe6ddcc, roughness: 0.98 }),
  runner: new THREE.MeshStandardMaterial({ map: runner, roughness: 1 }),
};

M.partition = new THREE.MeshStandardMaterial({
  map: plasterTex,
  color: 0xebe3d5,
  roughness: 0.95,
  transparent: false,
  opacity: 1,
  depthWrite: true,
});

M.rugA = new THREE.MeshStandardMaterial({ map: rugA, color: 0xc1b29e, roughness: 1 });
M.rugB = new THREE.MeshStandardMaterial({ map: rugB, color: 0xb5b6a8, roughness: 1 });
M.rugC = new THREE.MeshStandardMaterial({ map: rugC, color: 0xc1b39f, roughness: 1 });
M.rugD = new THREE.MeshStandardMaterial({ map: rugD, color: 0xb6a793, roughness: 1 });

M.artA = new THREE.MeshStandardMaterial({ map: inkArts[0], roughness: 0.92 });
M.artB = new THREE.MeshStandardMaterial({ map: inkArts[1], roughness: 0.92 });
M.artC = new THREE.MeshStandardMaterial({ map: inkArts[2], roughness: 0.92 });
M.artD = new THREE.MeshStandardMaterial({ map: inkArts[3], roughness: 0.92 });
M.artList = [M.artA, M.artB, M.artC, M.artD];
M.calligraphy = new THREE.MeshStandardMaterial({ map: calligraphyTex, roughness: 0.85 });

M.glowTexture = glowTex;
M.glowSprite = new THREE.SpriteMaterial({
  map: glowTex,
  color: 0xffcf8e,
  transparent: true,
  opacity: 0,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});

M.lawn = new THREE.MeshStandardMaterial({ map: lawnTex, color: 0x93a17d, roughness: 1 });
M.lawnLight = new THREE.MeshStandardMaterial({ map: lawnTex, color: 0xb2b899, roughness: 1 });

export const NIGHT_EMISSIVE = [
  { material: M.lampPaper, base: 0.5 },
  { material: M.windowWarm, base: 0.12 },
];

export function cloneLatticeMaterial(repeatX = 1, repeatY = 1) {
  const map = latticeTex.clone();
  map.needsUpdate = true;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  return new THREE.MeshStandardMaterial({
    map,
    color: 0x9f927b,
    roughness: 0.72,
    alphaTest: 0.3,
    side: THREE.DoubleSide,
  });
}

export function makeArtMaterial(variant = 0) {
  return [M.artA, M.artB, M.artC, M.artD][variant % 4];
}
