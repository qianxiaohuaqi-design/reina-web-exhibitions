/* -*- coding: utf-8 -*-
 * holo-engine.js (v1.3)
 * Native WebGL1 + GLSL 3D Holographic Card Engine (ES2017 / Chrome 61).
 * Features:
 * - Zero artificial center oval cutout; obeys live user-editable mask texture
 * - Pearlescent mother-of-pearl holo blending so pure-white backgrounds shine cleanly
 * - 3 visually distinct patterns (silk_wave / radial_sunburst / cosmos)
 * - 3 lush metallic foils (ice_silver / gold / mystic_purple_gold)
 * - 8-layer brushed metallic physical thickness + chamfered bevel + Sobel ink emboss
 * - Unlimited 12-shape luminous optical light-art stickers via single-draw batched quads
 * - Exact screenToCardUV() supporting pinch-zoom & pan during custom sparkle painting
 */
(function (global) {
  'use strict';

  var FOIL_PALETTES = {
    ice_silver: {
      base: [0.76, 0.88, 0.98],
      spec: [0.97, 0.99, 1.00],
      rim: [0.50, 0.84, 1.00],
      dark: [0.18, 0.28, 0.42],
      emboss: [0.78, 0.95, 1.00],
      rainbowShift: 0.0
    },
    gold: {
      base: [0.88, 0.70, 0.30],
      spec: [1.00, 0.96, 0.72],
      rim: [1.00, 0.78, 0.26],
      dark: [0.38, 0.25, 0.08],
      emboss: [1.00, 0.91, 0.60],
      rainbowShift: 0.14
    },
    mystic_purple_gold: {
      base: [0.72, 0.54, 0.92],
      spec: [0.99, 0.92, 1.00],
      rim: [0.96, 0.74, 0.56],
      dark: [0.25, 0.14, 0.38],
      emboss: [0.94, 0.80, 1.00],
      rainbowShift: 0.36
    }
  };

  var PATTERN_INDEX = {
    silk_wave: 0,
    radial_sunburst: 1,
    cosmos: 2
  };

  var STICKER_FLOATS_PER_VERT = 12;

  // -------------------------------------------------------------------------
  // Matrix Math Helpers
  // -------------------------------------------------------------------------

  function rotMatrix3(rx, ry, rz) {
    var cx = Math.cos(rx), sx = Math.sin(rx);
    var cy = Math.cos(ry), sy = Math.sin(ry);
    var cz = Math.cos(rz), sz = Math.sin(rz);

    var r00 = cz * cy - sz * sx * sy;
    var r01 = -sz * cx;
    var r02 = cz * sy + sz * sx * cy;

    var r10 = sz * cy + cz * sx * sy;
    var r11 = cz * cx;
    var r12 = sz * sy - cz * sx * cy;

    var r20 = -cx * sy;
    var r21 = sx;
    var r22 = cx * cy;

    return [r00, r01, r02, r10, r11, r12, r20, r21, r22];
  }

  function buildPerspective4(fovYRad, aspect, near, far) {
    var f = 1.0 / Math.tan(fovYRad * 0.5);
    var nf = 1.0 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  }

  function buildCardMVP(proj, R, tx, ty, tz, scaleX, scaleY, zLocal) {
    var zOffX = R[2] * zLocal;
    var zOffY = R[5] * zLocal;
    var zOffZ = R[8] * zLocal;

    var m = [
      R[0] * scaleX, R[3] * scaleX, R[6] * scaleX, 0,
      R[1] * scaleY, R[4] * scaleY, R[7] * scaleY, 0,
      R[2],          R[5],          R[8],          0,
      tx + zOffX,    ty + zOffY,    tz + zOffZ,    1
    ];

    var out = new Float32Array(16);
    for (var c = 0; c < 4; c++) {
      var c0 = m[c * 4 + 0];
      var c1 = m[c * 4 + 1];
      var c2 = m[c * 4 + 2];
      var c3 = m[c * 4 + 3];
      for (var r = 0; r < 4; r++) {
        out[c * 4 + r] =
          proj[0 * 4 + r] * c0 +
          proj[1 * 4 + r] * c1 +
          proj[2 * 4 + r] * c2 +
          proj[3 * 4 + r] * c3;
      }
    }
    return out;
  }

  function projectCardUVToScreen(mvp, u, v, width, height) {
    var lx = u - 0.5;
    var ly = 0.5 - v;
    var cx = mvp[0] * lx + mvp[4] * ly + mvp[12];
    var cy = mvp[1] * lx + mvp[5] * ly + mvp[13];
    var cw = mvp[3] * lx + mvp[7] * ly + mvp[15];
    var invW = 1.0 / (cw + 1e-6);
    var ndcX = cx * invW;
    var ndcY = cy * invW;
    return [
      (ndcX * 0.5 + 0.5) * width,
      (0.5 - ndcY * 0.5) * height
    ];
  }

  function unprojectScreenToCardUV(px, py, width, height, viewState) {
    if (!viewState) return null;
    var ndcX = (px / Math.max(1, width)) * 2.0 - 1.0;
    var ndcY = 1.0 - (py / Math.max(1, height)) * 2.0;

    var tanHalf = Math.tan(viewState.fovY * 0.5);
    var dx = ndcX * tanHalf * viewState.viewAspect;
    var dy = ndcY * tanHalf;
    var dz = -1.0;

    var R = viewState.R;
    var nx = R[2], ny = R[5], nz = R[8];
    var cx = viewState.cardCenterX || 0.0, cy = viewState.cardCenterY, cz = -viewState.camDist;

    var denom = dx * nx + dy * ny + dz * nz;
    if (Math.abs(denom) < 1e-5) return null;
    var tHit = (cx * nx + cy * ny + cz * nz) / denom;
    if (tHit <= 0) return null;

    var hx = dx * tHit - cx;
    var hy = dy * tHit - cy;
    var hz = dz * tHit - cz;

    var locX = R[0] * hx + R[3] * hy + R[6] * hz;
    var locY = R[1] * hx + R[4] * hy + R[7] * hz;

    var u = locX / viewState.cardWorldW + 0.5;
    var v = 0.5 - locY / viewState.cardWorldH;
    return {
      u: u,
      v: v,
      inside: u >= 0.0 && u <= 1.0 && v >= 0.0 && v <= 1.0
    };
  }

  // -------------------------------------------------------------------------
  // GLSL Shaders (WebGL1, Chrome 61 compatible)
  // -------------------------------------------------------------------------

  var FULLSCREEN_VS = [
    'attribute vec2 aPos;',
    'varying vec2 vScreenUV;',
    'void main() {',
    '  vScreenUV = aPos * 0.5 + 0.5;',
    '  gl_Position = vec4(aPos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var QUAD_VS = [
    'attribute vec2 aPos;',
    'uniform mat4 uMVP;',
    'varying vec2 vUV;',
    'void main() {',
    '  vUV = vec2(aPos.x + 0.5, 0.5 - aPos.y);',
    '  gl_Position = uMVP * vec4(aPos, 0.0, 1.0);',
    '}'
  ].join('\n');

  var BG_FS = [
    'precision highp float;',
    'varying vec2 vScreenUV;',
    'uniform vec2 uRes;',
    'uniform vec2 uCenterUV;',
    'uniform vec3 uPrimary;',
    'uniform vec3 uSecondary;',
    'uniform vec3 uFoilRim;',
    'uniform vec2 uTilt;',
    'uniform float uFloatY;',
    'uniform float uPhase;',
    'uniform float uForge;',
    '',
    'float hash11(float p) {',
    '  p = fract(p * 0.1031);',
    '  p *= p + 33.33;',
    '  p *= p + p;',
    '  return fract(p);',
    '}',
    '',
    'void main() {',
    '  vec2 uv = vec2(vScreenUV.x, 1.0 - vScreenUV.y);',
    '  float aspect = uRes.x / max(uRes.y, 1.0);',
    '  vec2 d = (uv - uCenterUV) * vec2(aspect, 1.0);',
    '  float r = length(d) * 1.48;',
    '',
    '  vec3 normPri = uPrimary / max(1.0, max(uPrimary.r, max(uPrimary.g, uPrimary.b)) * 1.15);',
    '  vec3 centerTint = vec3(0.062, 0.098, 0.160) * 0.68 + normPri * 0.075;',
    '  vec3 midTint = vec3(0.032, 0.052, 0.088) * 0.72 + uSecondary * 0.028;',
    '  vec3 edgeTint = vec3(0.011, 0.016, 0.028);',
    '  float wCenter = exp(-r * r * 1.55);',
    '  float wMid = exp(-r * r * 0.62);',
    '  vec3 col = edgeTint + (midTint - edgeTint) * wMid + (centerTint - midTint) * wCenter;',
    '',
    '  float horiz = exp(-pow((uv.y - (uCenterUV.y + 0.34)) / 0.20, 2.0)) * exp(-pow((uv.x - 0.5) * 1.6, 2.0));',
    '  col += horiz * (normPri * 0.022 + vec3(0.009, 0.016, 0.026));',
    '',
    '  float theta = uPhase * 6.2831853;',
    '  float breath = 0.84 + 0.16 * sin(2.0 * theta + 0.2) + uForge * 0.42;',
    '  vec2 auraCenter = uCenterUV + vec2(uTilt.x * 0.09, -uTilt.y * 0.06 + uFloatY * 0.04);',
    '  vec2 ad1 = (uv - auraCenter) * vec2(aspect / 0.48, 1.0 / 0.40);',
    '  float aura1 = exp(-dot(ad1, ad1) * 1.55) * 0.28 * breath;',
    '  vec2 ad2 = (uv - (auraCenter + vec2(0.10, 0.06))) * vec2(aspect / 0.38, 1.0 / 0.32);',
    '  float aura2 = exp(-dot(ad2, ad2) * 1.75) * 0.12 * (0.86 + 0.14 * cos(2.0 * theta));',
    '  vec3 aCol1 = clamp(normPri * 0.70 + uFoilRim * 0.36, 0.0, 1.0);',
    '  vec3 aCol2 = clamp(uSecondary * 0.55 + vec3(0.18, 0.12, 0.16), 0.0, 1.0);',
    '  col += aura1 * aCol1 + aura2 * aCol2;',
    '',
    '  vec2 pxCoord = uv * uRes;',
    '  float minSide = min(uRes.x, uRes.y);',
    '  for (int i = 0; i < 22; i++) {',
    '    float fi = float(i) + 1.0;',
    '    float x0 = 0.05 + 0.90 * hash11(fi * 17.31);',
    '    float y0 = 0.05 + 0.90 * hash11(fi * 43.17);',
    '    float ax = 0.014 + 0.036 * hash11(fi * 7.91);',
    '    float ay = 0.012 + 0.030 * hash11(fi * 13.73);',
    '    float fx = hash11(fi * 29.1) > 0.5 ? 2.0 : 1.0;',
    '    float px = 6.2831853 * hash11(fi * 53.7);',
    '    float py = 6.2831853 * hash11(fi * 71.3);',
    '    float rise = hash11(fi * 19.7) > 0.45 ? 1.0 : 0.0;',
    '    float pu = x0 + ax * sin(theta * fx + px);',
    '    float pv = rise > 0.5 ? fract(y0 - uPhase) : (y0 + ay * cos(theta + py));',
    '    float edgeFade = rise > 0.5 ? pow(sin(3.14159265 * pv), 1.4) : 1.0;',
    '    float twFreq = hash11(fi * 61.9) > 0.5 ? 2.0 : 1.0;',
    '    float tw = 0.36 + 0.64 * pow(0.5 + 0.5 * sin(theta * twFreq + px), 1.8);',
    '    float rad = (0.0055 + 0.013 * hash11(fi * 37.3)) * minSide;',
    '    float dist = length(pxCoord - vec2(pu, pv) * uRes);',
    '    float core = exp(-pow(dist / (rad * 0.55), 2.0));',
    '    float halo = 0.38 * exp(-pow(dist / (rad * 1.45), 2.0));',
    '    float alpha = (0.14 + 0.26 * hash11(fi * 83.1)) * edgeFade * tw;',
    '    vec3 pCol = mod(fi, 3.0) < 1.0 ? clamp(uFoilRim * 0.85 + 0.20, 0.0, 1.0) :',
    '                (mod(fi, 3.0) < 2.0 ? vec3(0.62, 0.90, 1.0) : clamp(uPrimary * 1.15 + 0.20, 0.0, 1.0));',
    '    col += ((core + halo) * alpha) * (pCol * 0.78 + 0.22) + (core * core * alpha * 0.44);',
    '  }',
    '',
    '  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);',
    '}'
  ].join('\n');

  var SHADOW_FS = [
    'precision highp float;',
    'varying vec2 vUV;',
    'uniform float uAspect;',
    'uniform float uHover;',
    '',
    'float sdRoundRect(vec2 p, vec2 b, float r) {',
    '  vec2 q = abs(p) - (b - vec2(r));',
    '  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;',
    '}',
    '',
    'void main() {',
    '  vec2 p = (vUV - 0.5) * vec2(uAspect, 1.0) * 1.32;',
    '  vec2 halfExt = vec2(uAspect * 0.48, 0.48);',
    '  float r = 0.066 * min(uAspect, 1.0);',
    '  float d = sdRoundRect(p, halfExt, r);',
    '  float softSpread = 0.135 + (1.0 - uHover) * 0.032;',
    '  float coreSpread = 0.058 + (1.0 - uHover) * 0.014;',
    '  float penumbra = 1.0 - smoothstep(-0.02, softSpread, d);',
    '  float umbra = 1.0 - smoothstep(-0.03, coreSpread, d);',
    '  float a = clamp(penumbra * 0.40 + umbra * 0.42, 0.0, 0.76) * (0.86 + 0.14 * uHover);',
    '  gl_FragColor = vec4(0.008, 0.014, 0.028, a);',
    '}'
  ].join('\n');

  var EDGE_FS = [
    'precision highp float;',
    'varying vec2 vUV;',
    'uniform float uAspect;',
    'uniform float uAA;',
    'uniform mat3 uRotMat;',
    'uniform float uSliceIdx;',
    'uniform float uNumSlices;',
    'uniform vec3 uFoilBase;',
    'uniform vec3 uFoilSpec;',
    'uniform vec3 uFoilRim;',
    'uniform vec3 uFoilDark;',
    '',
    'float sdRoundRect(vec2 p, vec2 b, float r) {',
    '  vec2 q = abs(p) - (b - vec2(r));',
    '  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;',
    '}',
    '',
    'void main() {',
    '  vec2 p = (vUV - 0.5) * vec2(uAspect, 1.0);',
    '  vec2 halfExt = vec2(uAspect * 0.5, 0.5) - vec2(0.002);',
    '  float cornerR = 0.066 * min(uAspect, 1.0);',
    '  float d = sdRoundRect(p, halfExt, cornerR);',
    '  float alpha = 1.0 - smoothstep(-uAA, uAA, d);',
    '  if (alpha < 0.01) discard;',
    '',
    '  float eps = 0.0025;',
    '  vec2 grad = vec2(',
    '    sdRoundRect(p + vec2(eps, 0.0), halfExt, cornerR) - sdRoundRect(p - vec2(eps, 0.0), halfExt, cornerR),',
    '    sdRoundRect(p + vec2(0.0, eps), halfExt, cornerR) - sdRoundRect(p - vec2(0.0, eps), halfExt, cornerR)',
    '  );',
    '  vec2 n2 = normalize(grad + vec2(1e-5));',
    '  vec3 ew = normalize(uRotMat * vec3(n2.x, -n2.y, 0.0));',
    '',
    '  vec3 L1 = normalize(vec3(-0.45, 0.50, 0.74));',
    '  vec3 L2 = normalize(vec3(0.65, -0.35, 0.67));',
    '  float ndl1 = max(dot(ew, L1), 0.0);',
    '  float ndl2 = max(dot(ew, L2), 0.0);',
    '',
    '  float depthT = (uSliceIdx - 1.0) / max(1.0, uNumSlices - 1.0);',
    '  float layerBand = 0.88 + 0.12 * sin(uSliceIdx * 1.95);',
    '  if (abs(uSliceIdx - 5.0) < 0.5) layerBand *= 0.80;',
    '  float ao = (1.0 - 0.34 * depthT) * layerBand;',
    '',
    '  float ang = atan(p.y, p.x);',
    '  float brush = 0.86 + 0.14 * (0.55 * sin(ang * 140.0 + (p.x + p.y) * 55.0) + 0.45 * sin((vUV.x + vUV.y) * 90.0 + uSliceIdx * 1.3));',
    '  float spec = pow(ndl1, 8.0) * 0.92 + pow(ndl2, 6.0) * 0.54;',
    '',
    '  vec3 col = (uFoilDark * (0.45 + 0.55 * (1.0 - ndl1)) + uFoilBase * (0.35 + 0.65 * ndl1 + 0.25 * ndl2)) * ao * brush;',
    '  col += (spec * ao) * (uFoilSpec * 0.72 + uFoilRim * 0.28);',
    '  gl_FragColor = vec4(clamp(col, 0.0, 1.0), alpha);',
    '}'
  ].join('\n');

  var CARD_FS = [
    'precision highp float;',
    'varying vec2 vUV;',
    'uniform sampler2D uArtTex;',
    'uniform sampler2D uMaskTex;',
    'uniform vec2 uTexSize;',
    'uniform float uAspect;',
    'uniform float uAA;',
    'uniform mat3 uRotMat;',
    'uniform vec2 uTilt;',
    'uniform int uPatternMode;',
    'uniform float uIntensity;',
    'uniform float uForgeSweep;',
    'uniform float uForgeAlpha;',
    'uniform float uMaskOverlay;',
    'uniform float uRainbowShift;',
    'uniform vec3 uFoilBase;',
    'uniform vec3 uFoilSpec;',
    'uniform vec3 uFoilRim;',
    'uniform vec3 uFoilDark;',
    'uniform vec3 uFoilEmboss;',
    '',
    'float sdRoundRect(vec2 p, vec2 b, float r) {',
    '  vec2 q = abs(p) - (b - vec2(r));',
    '  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;',
    '}',
    '',
    'vec3 spectralRainbow(float p) {',
    '  vec3 c = 0.55 + 0.45 * cos(6.2831853 * (vec3(p + uRainbowShift) + vec3(0.00, 0.31, 0.64)));',
    '  return clamp(c, 0.0, 1.0);',
    '}',
    '',
    'vec3 screenBlend(vec3 a, vec3 b) {',
    '  return 1.0 - (1.0 - clamp(a, 0.0, 1.0)) * (1.0 - clamp(b, 0.0, 1.0));',
    '}',
    '',
    'float lumaOf(vec3 c) {',
    '  return dot(c, vec3(0.299, 0.587, 0.114));',
    '}',
    '',
    'float hash21(vec2 p) {',
    '  p = fract(p * vec2(123.34, 456.21));',
    '  p += dot(p, p + 45.32);',
    '  return fract(p.x * p.y);',
    '}',
    '',
    'float evalPatternRidge(vec2 uv, out float patField) {',
    '  vec2 d = vec2((uv.x - 0.50) * uAspect, uv.y - 0.50);',
    '  float r = length(d);',
    '  float ang = atan(d.y, d.x);',
    '  if (uPatternMode == 1) {',
    '    float rays = pow(0.5 + 0.5 * sin(ang * 28.0 + sin(r * 7.0) * 0.45), 2.1);',
    '    float fineRays = pow(0.5 + 0.5 * sin(ang * 56.0 - r * 3.0), 2.6);',
    '    float rings = pow(0.5 + 0.5 * sin(r * 54.0), 1.8);',
    '    patField = ang * 4.5 + r * 32.0;',
    '    return clamp(0.66 * rays + 0.24 * fineRays + 0.25 * rings, 0.0, 1.0);',
    '  } else if (uPatternMode == 2) {',
    '    float acc = 0.0;',
    '    vec2 g1 = uv * vec2(7.5 * max(uAspect, 0.6), 7.5);',
    '    vec2 id1 = floor(g1);',
    '    vec2 f1 = fract(g1) - 0.5;',
    '    for (int oy = -1; oy <= 1; oy++) {',
    '      for (int ox = -1; ox <= 1; ox++) {',
    '        vec2 nb = id1 + vec2(float(ox), float(oy));',
    '        float rnd = hash21(nb);',
    '        if (rnd > 0.36) {',
    '          vec2 jit = (vec2(hash21(nb + 7.1), hash21(nb + 19.3)) - 0.5) * 0.72;',
    '          float rad = 0.14 + 0.24 * hash21(nb + 31.7);',
    '          vec2 ddV = f1 - vec2(float(ox), float(oy)) - jit;',
    '          float dd = length(ddV);',
    '          float orb = exp(-pow(dd / rad, 2.0)) * 0.72;',
    '          float ring = exp(-pow((dd - rad * 0.86) / (rad * 0.20), 2.0)) * 0.85;',
    '          float star = (rnd > 0.72 ? 1.0 : 0.0) * (exp(-abs(ddV.y) * 28.0) * exp(-abs(ddV.x) * 7.0) + exp(-abs(ddV.x) * 28.0) * exp(-abs(ddV.y) * 7.0));',
    '          acc = max(acc, orb + ring + star * 0.85);',
    '        }',
    '      }',
    '    }',
    '    patField = acc * 12.0 + uv.x * 6.0 - uv.y * 5.0;',
    '    return clamp(acc, 0.0, 1.0);',
    '  } else {',
    '    float wv1 = uv.y * 26.0 + 2.4 * sin(uv.x * 7.5 + uv.y * 3.2) + 1.3 * cos(uv.x * 13.0 - uv.y * 5.0);',
    '    float wv2 = (uv.x * 0.65 + uv.y * 0.75) * 34.0 + 1.8 * sin(uv.x * 10.5 - uv.y * 8.2);',
    '    patField = wv1 * 0.65 + wv2 * 0.35;',
    '    float p1 = pow(0.5 + 0.5 * sin(wv1), 1.45);',
    '    float p2 = pow(0.5 + 0.5 * sin(wv2), 1.65);',
    '    return clamp(0.68 * p1 + 0.38 * p2, 0.0, 1.0);',
    '  }',
    '}',
    '',
    'void main() {',
    '  vec2 uv = vUV;',
    '  vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);',
    '  float minDim = min(uAspect, 1.0);',
    '  vec2 halfExt = vec2(uAspect * 0.5, 0.5) - vec2(0.002);',
    '  float cornerR = 0.066 * minDim;',
    '  float sdf = sdRoundRect(p, halfExt, cornerR);',
    '  float cardAlpha = 1.0 - smoothstep(-uAA, uAA, sdf);',
    '  if (cardAlpha < 0.01) discard;',
    '',
    '  float eps = 0.0025;',
    '  vec2 sdfGrad = vec2(',
    '    sdRoundRect(p + vec2(eps, 0.0), halfExt, cornerR) - sdRoundRect(p - vec2(eps, 0.0), halfExt, cornerR),',
    '    sdRoundRect(p + vec2(0.0, eps), halfExt, cornerR) - sdRoundRect(p - vec2(0.0, eps), halfExt, cornerR)',
    '  );',
    '  vec2 sdfN = normalize(sdfGrad + vec2(1e-5));',
    '',
    '  float bevelW = 0.022 * minDim;',
    '  float outerRimSolid = smoothstep(-bevelW * 0.58, -bevelW * 0.14, sdf) * cardAlpha;',
    '  float bevelSheen = smoothstep(-bevelW, -bevelW * 0.16, sdf) * cardAlpha;',
    '  float bevelSlope = clamp((sdf + bevelW) / bevelW, 0.0, 1.0) * cardAlpha;',
    '  float pinCenter = -(bevelW + 0.0095 * minDim);',
    '  float innerPin = exp(-pow((sdf - pinCenter) / (0.0026 * minDim), 2.0)) * cardAlpha;',
    '',
    '  float perimAng = atan(p.y, p.x);',
    '  float brushed = 0.86 + 0.14 * (0.55 * sin(perimAng * 140.0 + (p.x + p.y) * 55.0) + 0.30 * sin(perimAng * 310.0 - (p.x - p.y) * 75.0) + 0.15 * cos((p.x + p.y) * 120.0));',
    '',
    '  vec3 art = texture2D(uArtTex, uv).rgb;',
    '  vec4 masks = texture2D(uMaskTex, uv);',
    '  float userHolo = masks.r;',
    '  float foilAccent = masks.g;',
    '  float artLuma = lumaOf(art);',
    '',
    '  vec3 L1 = normalize(vec3(-0.42, 0.52, 0.74));',
    '  vec3 L2 = normalize(vec3(0.62, -0.32, 0.72));',
    '  vec3 V = vec3(0.0, 0.0, 1.0);',
    '  vec3 H1 = normalize(L1 + V);',
    '  vec3 H2 = normalize(L2 + V);',
    '',
    '  vec3 L1loc = vec3(',
    '    uRotMat[0][0] * L1.x + uRotMat[0][1] * L1.y + uRotMat[0][2] * L1.z,',
    '    uRotMat[1][0] * L1.x + uRotMat[1][1] * L1.y + uRotMat[1][2] * L1.z,',
    '    uRotMat[2][0] * L1.x + uRotMat[2][1] * L1.y + uRotMat[2][2] * L1.z',
    '  );',
    '  vec2 lDir2 = normalize(vec2(L1loc.x, -L1loc.y) + vec2(1e-5));',
    '',
    '  float tx = uTilt.x;',
    '  float ty = uTilt.y;',
    '  float tiltMag = clamp(length(uTilt) / 0.34, 0.0, 1.15);',
    '',
    '  float patField = 0.0;',
    '  float patFieldTmp = 0.0;',
    '  float patRidge = evalPatternRidge(uv, patField);',
    '  float pe = 0.003;',
    '  float patGx = evalPatternRidge(uv + vec2(pe, 0.0), patFieldTmp) - evalPatternRidge(uv - vec2(pe, 0.0), patFieldTmp);',
    '  float patGy = evalPatternRidge(uv + vec2(0.0, pe), patFieldTmp) - evalPatternRidge(uv - vec2(0.0, pe), patFieldTmp);',
    '  vec2 patN = normalize(vec2(patGx, patGy) + vec2(1e-5));',
    '  float facetDot = max(dot(patN, lDir2), 0.0);',
    '  float facetGlow = pow(facetDot, 1.45) * (0.30 + 0.70 * patRidge);',
    '',
    '  vec2 gxCoord = uv * vec2(uAspect * 420.0, 420.0);',
    '  float gA = 0.5 + 0.5 * sin((gxCoord.x * 0.72 + gxCoord.y * 0.69) * 0.90);',
    '  float gB = 0.5 + 0.5 * sin((gxCoord.x * 0.65 - gxCoord.y * 0.76) * 0.66);',
    '  float grating = 0.68 * gA + 0.32 * gB;',
    '',
    '  vec2 flGrid = uv * vec2(uAspect * 150.0, 150.0);',
    '  vec2 flId = floor(flGrid);',
    '  vec2 flF = fract(flGrid) - 0.5;',
    '  float flProb = hash21(flId + 11.7);',
    '  float flAng = hash21(flId + 73.1) * 6.2831853;',
    '  float tiltAng = atan(ty, tx + 1e-4);',
    '  float flFlash = pow(max(cos(flAng - tiltAng * 2.0 - (uv.x + uv.y) * 3.0), 0.0), 11.0);',
    '  float flShape = smoothstep(0.45, 0.08, length(flF));',
    '  float flakes = (flProb > 0.94 ? 1.0 : 0.0) * flShape * flFlash;',
    '',
    '  float phaseA = 0.88 * uv.x + 0.52 * uv.y + tx * 3.25 + ty * 2.40 + 0.32 * sin(patField * 0.30);',
    '  vec3 rainbowA = spectralRainbow(phaseA);',
    '  float layerAW = (0.28 + 0.72 * patRidge) * (0.45 + 0.55 * facetGlow);',
    '',
    '  float phaseB = -0.58 * uv.x + 0.94 * uv.y - tx * 2.75 + ty * 3.30 + 0.42 * grating;',
    '  vec3 rainbowB = spectralRainbow(phaseB);',
    '  float layerBW = (0.30 + 0.70 * grating);',
    '',
    '  vec3 holoRgb = rainbowA * layerAW * 0.74 + rainbowB * layerBW * 0.44;',
    '  float effectiveHolo = clamp(userHolo * (0.62 + 0.38 * tiltMag) * uIntensity, 0.0, 1.0);',
    '',
    '  vec3 rgb = art;',
    '  float darkWeight = 1.0 - smoothstep(0.62, 0.92, artLuma);',
    '  vec3 screened = screenBlend(rgb, clamp(holoRgb * 0.95, 0.0, 1.0));',
    '  rgb = mix(rgb, screened, effectiveHolo * darkWeight * 0.74);',
    '',
    '  float lightWeight = smoothstep(0.55, 0.92, artLuma);',
    '  vec3 pearlBase = mix(rainbowA, rainbowB, 0.36);',
    '  vec3 pearlTint = mix(vec3(1.0), 0.56 + 0.44 * pearlBase, (0.36 + 0.64 * patRidge) * (0.58 + 0.42 * grating));',
    '  vec3 pearled = rgb * pearlTint;',
    '  float ridgeSpec = pow(patRidge, 2.8) * (0.35 + 0.65 * facetDot);',
    '  pearled = mix(pearled, mix(uFoilSpec, pearlBase, 0.38), ridgeSpec * 0.24 * effectiveHolo);',
    '  rgb = mix(rgb, pearled, effectiveHolo * lightWeight * 0.76);',
    '',
    '  float silkCrest = pow(patRidge, 2.9) * (0.35 + 0.65 * facetDot) * (0.55 + 0.45 * grating);',
    '  rgb = screenBlend(rgb, clamp((silkCrest * userHolo * 0.32 * uIntensity) * (0.55 * rainbowA + 0.45 * uFoilSpec), 0.0, 1.0));',
    '',
    '  vec3 flakeDark = (flakes * userHolo * 0.88 * uIntensity) * (0.50 + 0.50 * rainbowB);',
    '  rgb = mix(rgb + flakeDark, mix(rgb, rainbowB * 0.88 + 0.12, flakes * userHolo * 0.55 * uIntensity), lightWeight * 0.7);',
    '',
    '  // SAR Line-Art Micro-Emboss',
    '  vec2 ts = 1.45 / max(uTexSize, vec2(256.0));',
    '  float tl = lumaOf(texture2D(uArtTex, uv + vec2(-ts.x, -ts.y)).rgb);',
    '  float tc = lumaOf(texture2D(uArtTex, uv + vec2(0.0, -ts.y)).rgb);',
    '  float tr = lumaOf(texture2D(uArtTex, uv + vec2(ts.x, -ts.y)).rgb);',
    '  float ml = lumaOf(texture2D(uArtTex, uv + vec2(-ts.x, 0.0)).rgb);',
    '  float mr = lumaOf(texture2D(uArtTex, uv + vec2(ts.x, 0.0)).rgb);',
    '  float bl = lumaOf(texture2D(uArtTex, uv + vec2(-ts.x, ts.y)).rgb);',
    '  float bc = lumaOf(texture2D(uArtTex, uv + vec2(0.0, ts.y)).rgb);',
    '  float br = lumaOf(texture2D(uArtTex, uv + vec2(ts.x, ts.y)).rgb);',
    '  float sobX = -tl + tr - 2.0 * ml + 2.0 * mr - bl + br;',
    '  float sobY = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;',
    '  float sobMag = length(vec2(sobX, sobY));',
    '  float embWeight = smoothstep(0.18, 0.60, sobMag);',
    '  vec2 sobN = (vec2(sobX, sobY) / (sobMag + 1e-4)) * embWeight;',
    '  float embDot = dot(sobN, lDir2);',
    '  float embHi = pow(max(embDot, 0.0), 1.3);',
    '  float embLo = max(-embDot, 0.0);',
    '  vec3 embTint = uFoilEmboss * 0.65 + rainbowA * 0.35;',
    '  rgb += (embHi * 0.36 * (0.45 + 0.55 * userHolo) * (0.62 + 0.38 * tiltMag) * uIntensity) * embTint;',
    '  rgb *= (1.0 - embLo * 0.07);',
    '',
    '  // Diagonal Specular Glass Glare Sweep + Moving Spotlight',
    '  float sCoord = (uv.x - 0.5) * 0.8290376 - (uv.y - 0.5) * 0.5591929;',
    '  float sweepCenter = tx * 1.18 + ty * 0.72;',
    '  float glareR = exp(-pow((sCoord - sweepCenter - 0.014) / 0.064, 2.0));',
    '  float glareG = exp(-pow((sCoord - sweepCenter) / 0.064, 2.0));',
    '  float glareB = exp(-pow((sCoord - sweepCenter + 0.014) / 0.064, 2.0));',
    '  vec3 glarePri = vec3(glareR, glareG, glareB);',
    '  float glareSec = exp(-pow((sCoord - sweepCenter + 0.155) / 0.125, 2.0));',
    '  float etchMod = 0.72 + 0.28 * (0.65 * patRidge + 0.35 * grating);',
    '  vec3 glassGlint = (glarePri * 0.28 + glareSec * 0.10) * etchMod * (0.72 + 0.28 * uIntensity);',
    '  vec3 sweepPrism = mix(vec3(1.0), 0.72 + 0.28 * rainbowA, glareG * userHolo * lightWeight * 0.85);',
    '  rgb *= sweepPrism;',
    '  vec3 prismSweep = (glareG * userHolo * 0.34 * uIntensity * darkWeight) * rainbowA;',
    '  rgb = screenBlend(rgb, clamp(glassGlint + prismSweep, 0.0, 1.0));',
    '',
    '  if (uForgeAlpha > 0.005) {',
    '    float fBand = exp(-pow((sCoord - uForgeSweep) / 0.085, 2.0));',
    '    vec3 fCol = (uFoilSpec * 0.60 + rainbowA * 0.40) * fBand * uForgeAlpha * 0.85;',
    '    rgb = screenBlend(rgb, clamp(fCol, 0.0, 1.0));',
    '  }',
    '',
    '  vec2 spotPos = vec2(0.50 + tx * 0.78, 0.48 - ty * 0.72);',
    '  vec2 sd = vec2((uv.x - spotPos.x) * 1.15, uv.y - spotPos.y);',
    '  float spotlight = exp(-dot(sd, sd) / 0.18);',
    '  rgb = rgb * (0.95 + 0.09 * spotlight) + (spotlight * 0.04 * darkWeight) * uFoilSpec;',
    '',
    '  float foilEnergy = clamp(glareG * 0.85 + spotlight * 0.42 + facetGlow * 0.35, 0.0, 1.3) * uIntensity;',
    '  rgb = screenBlend(rgb, clamp((foilAccent * userHolo * foilEnergy * 0.36) * (uFoilSpec * 0.65 + rainbowA * 0.35), 0.0, 1.0));',
    '  float pinSpec = (0.32 + 0.68 * clamp(glareG * 1.1 + spotlight * 0.55, 0.0, 1.0)) * brushed;',
    '  rgb = mix(rgb, uFoilBase * 0.65 + uFoilSpec * 0.35, innerPin * 0.45);',
    '  rgb = screenBlend(rgb, clamp((innerPin * pinSpec * 0.55) * uFoilSpec, 0.0, 1.0));',
    '',
    '  // 3D Chamfered Metallic Bevel Rim',
    '  float slopeRad = bevelSlope * 0.96;',
    '  vec3 nLoc = vec3(sdfN.x * sin(slopeRad), -sdfN.y * sin(slopeRad), cos(slopeRad));',
    '  vec3 nw = normalize(uRotMat * nLoc);',
    '  float ndh1 = max(dot(nw, H1), 0.0);',
    '  float ndh2 = max(dot(nw, H2), 0.0);',
    '  float ndl1 = max(dot(nw, L1), 0.0);',
    '  float bSpec = pow(ndh1, 24.0) * 1.55 + pow(ndh2, 16.0) * 0.90 + pow(ndh1, 5.0) * 0.40;',
    '  vec3 bMetal = (uFoilDark * (1.0 - ndl1) + uFoilBase * (0.48 + 0.52 * ndl1)) * brushed;',
    '  bMetal += (bSpec * brushed) * (uFoilSpec * 0.70 + uFoilRim * 0.30);',
    '  bMetal += (bevelSlope * 0.22 * pow(ndh1, 3.0)) * rainbowA;',
    '  bMetal = clamp(bMetal, 0.0, 1.0);',
    '',
    '  float rimMix = clamp(outerRimSolid * 0.94 + bevelSheen * 0.32, 0.0, 1.0);',
    '  rgb = mix(rgb, bMetal, rimMix);',
    '  rgb += (bevelSheen * pow(ndh1, 32.0) * 0.58) * uFoilSpec;',
    '',
    '  // Custom Paint Mode Visual Mask Overlay',
    '  if (uMaskOverlay > 0.01) {',
    '    float hatch = 0.85 + 0.15 * sin((uv.x * uAspect + uv.y) * 90.0);',
    '    vec3 ovCol = mix(vec3(0.28, 0.82, 1.0), vec3(0.76, 0.52, 1.0), uv.x * 0.6 + uv.y * 0.4);',
    '    rgb = mix(rgb, ovCol * hatch, userHolo * uMaskOverlay * 0.42);',
    '  }',
    '',
    '  float frontNz = clamp(uRotMat[2][2], 0.5, 1.0);',
    '  rgb *= (0.92 + 0.08 * frontNz);',
    '',
    '  gl_FragColor = vec4(clamp(rgb, 0.0, 1.0), cardAlpha);',
    '}'
  ].join('\n');

  // Program 5a: Subtle Periodic Foreground Bokeh Motes (lightweight fullscreen pass)
  var BOKEH_FS = [
    'precision highp float;',
    'varying vec2 vScreenUV;',
    'uniform vec2 uRes;',
    'uniform float uPhase;',
    'uniform vec3 uPrimary;',
    'uniform vec3 uFoilRim;',
    '',
    'float hash11(float p) {',
    '  p = fract(p * 0.1031);',
    '  p *= p + 33.33;',
    '  p *= p + p;',
    '  return fract(p);',
    '}',
    '',
    'void main() {',
    '  vec2 uv = vec2(vScreenUV.x, 1.0 - vScreenUV.y);',
    '  vec2 px = uv * uRes;',
    '  vec3 accRGB = vec3(0.0);',
    '  float accA = 0.0;',
    '  float theta = uPhase * 6.2831853;',
    '  float minSide = min(uRes.x, uRes.y);',
    '  for (int j = 0; j < 10; j++) {',
    '    float fj = float(j) + 31.0;',
    '    float x0 = 0.04 + 0.92 * hash11(fj * 11.73);',
    '    float y0 = 0.06 + 0.88 * hash11(fj * 29.41);',
    '    if (abs(x0 - 0.5) < 0.22 && abs(y0 - 0.44) < 0.20) {',
    '      x0 = x0 < 0.5 ? 0.12 : 0.88;',
    '    }',
    '    float ax = 0.018 + 0.032 * hash11(fj * 7.3);',
    '    float ay = 0.016 + 0.030 * hash11(fj * 19.1);',
    '    float p1 = 6.2831853 * hash11(fj * 41.9);',
    '    float p2 = 6.2831853 * hash11(fj * 59.3);',
    '    float rise = mod(fj, 2.0) < 1.0 ? 1.0 : 0.0;',
    '    float pu = x0 + ax * sin(theta + p1);',
    '    float pv = rise > 0.5 ? fract(y0 - uPhase) : (y0 + ay * cos(theta + p2));',
    '    float fade = rise > 0.5 ? pow(sin(3.14159265 * pv), 1.4) : 1.0;',
    '    float tw = 0.32 + 0.68 * pow(0.5 + 0.5 * sin(theta * 2.0 + p1), 2.0);',
    '    float rad = (0.0038 + 0.0072 * hash11(fj * 67.1)) * minSide;',
    '    vec2 dd = px - vec2(pu, pv) * uRes;',
    '    float dist = length(dd);',
    '    float glow = exp(-pow(dist / (rad * 0.58), 2.0)) + 0.34 * exp(-pow(dist / (rad * 1.45), 2.0));',
    '    float ma = clamp((0.20 + 0.28 * hash11(fj * 89.7)) * fade * tw * glow, 0.0, 0.58);',
    '    vec3 pCol = mod(fj, 2.0) < 1.0 ? mix(uFoilRim, vec3(1.0), 0.42) : clamp(uPrimary * 1.2 + 0.28, 0.0, 1.0);',
    '    accRGB = pCol * ma + accRGB * (1.0 - ma);',
    '    accA = ma + accA * (1.0 - ma);',
    '  }',
    '  gl_FragColor = vec4(clamp(accRGB, 0.0, 1.0), clamp(accA, 0.0, 1.0));',
    '}'
  ].join('\n');

  // Program 5b: Unlimited 12-Shape Luminous Optical Light-Art Stickers (Single-Draw Batched Quads!)
  var STICKER_VS = [
    'attribute vec2 aLocal;',
    'attribute vec4 aPosSize;',
    'attribute vec4 aColor;',
    'attribute vec2 aMeta;',
    'uniform vec2 uRes;',
    'varying vec2 vOffsetPx;',
    'varying vec4 vPosSize;',
    'varying vec4 vColor;',
    'varying vec2 vMeta;',
    'void main() {',
    '  float bound = aPosSize.z * 1.38;',
    '  vec2 off = aLocal * bound;',
    '  vec2 px = aPosSize.xy + off;',
    '  vec2 ndc = vec2((px.x / max(uRes.x, 1.0)) * 2.0 - 1.0, 1.0 - (px.y / max(uRes.y, 1.0)) * 2.0);',
    '  vOffsetPx = off;',
    '  vPosSize = aPosSize;',
    '  vColor = aColor;',
    '  vMeta = aMeta;',
    '  gl_Position = vec4(ndc, 0.0, 1.0);',
    '}'
  ].join('\n');

  var STICKER_FS = [
    'precision highp float;',
    'varying vec2 vOffsetPx;',
    'varying vec4 vPosSize;',
    'varying vec4 vColor;',
    'varying vec2 vMeta;',
    'uniform float uPhase;',
    'uniform float uRollRad;',
    'uniform float uIntensity;',
    'uniform vec2 uTilt;',
    '',
    'vec3 prismHue(float t) {',
    '  vec3 c = 0.52 + 0.48 * cos(6.2831853 * (vec3(t) + vec3(0.00, 0.32, 0.65)));',
    '  return clamp(c, 0.0, 1.0);',
    '}',
    '',
    'float sdSeg(vec2 p, vec2 a, vec2 b) {',
    '  vec2 pa = p - a, ba = b - a;',
    '  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);',
    '  return length(pa - ba * h);',
    '}',
    '',
    'float sdHeart(vec2 p) {',
    '  p.x = abs(p.x);',
    '  p.y = -p.y + 0.34;',
    '  if (p.y + p.x > 1.0) {',
    '    return length(p - vec2(0.25, 0.75)) - 0.35355;',
    '  }',
    '  return sqrt(min(dot(p - vec2(0.0, 1.0), p - vec2(0.0, 1.0)), dot(p - 0.5 * max(p.x + p.y, 0.0), p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y);',
    '}',
    '',
    'vec2 evalFourStar(vec2 r, float sz) {',
    '  float th = max(1.1, sz * 0.042);',
    '  float hRay = exp(-pow(abs(r.y) / th, 1.65)) * exp(-pow(abs(r.x) / (sz * 0.54), 1.15));',
    '  float vRay = exp(-pow(abs(r.x) / th, 1.65)) * exp(-pow(abs(r.y) / (sz * 0.54), 1.15));',
    '  float d1 = (r.x + r.y) * 0.70710678;',
    '  float d2 = (r.x - r.y) * 0.70710678;',
    '  float mini = sz * 0.24;',
    '  float m1 = exp(-pow(abs(d2) / (th * 0.85), 1.65)) * exp(-pow(abs(d1) / mini, 1.3));',
    '  float m2 = exp(-pow(abs(d1) / (th * 0.85), 1.65)) * exp(-pow(abs(d2) / mini, 1.3));',
    '  float dist = length(r);',
    '  float core = exp(-pow(dist / (sz * 0.085), 2.0)) * 1.15 + 0.88 * (hRay + vRay) + 0.34 * (m1 + m2);',
    '  float halo = 0.52 * exp(-pow(dist / (sz * 0.28), 2.0)) + 0.45 * (hRay + vRay);',
    '  return vec2(core, halo);',
    '}',
    '',
    'vec2 evalSixStar(vec2 r, float sz) {',
    '  float th = max(1.05, sz * 0.036);',
    '  float rl = sz * 0.52;',
    '  float a0 = exp(-pow(abs(r.y) / th, 1.6)) * exp(-pow(abs(r.x) / rl, 1.15));',
    '  vec2 r1 = vec2(r.x * 0.5 - r.y * 0.866025, r.x * 0.866025 + r.y * 0.5);',
    '  vec2 r2 = vec2(r.x * 0.5 + r.y * 0.866025, -r.x * 0.866025 + r.y * 0.5);',
    '  float a1 = exp(-pow(abs(r1.y) / th, 1.6)) * exp(-pow(abs(r1.x) / (rl * 0.94), 1.15));',
    '  float a2 = exp(-pow(abs(r2.y) / th, 1.6)) * exp(-pow(abs(r2.x) / (rl * 0.94), 1.15));',
    '  float dist = length(r);',
    '  float rays = a0 + a1 + a2;',
    '  float core = exp(-pow(dist / (sz * 0.09), 2.0)) * 1.18 + 0.82 * rays;',
    '  float halo = 0.56 * exp(-pow(dist / (sz * 0.32), 2.0)) + 0.42 * rays;',
    '  return vec2(core, halo);',
    '}',
    '',
    'vec2 laserStroke(float d, float width, float haloW) {',
    '  float line = exp(-pow(abs(d) / (width * 1.15), 1.65));',
    '  float halo = 0.88 * exp(-pow(abs(d) / (haloW * 1.15), 1.45));',
    '  return vec2(line, halo);',
    '}',
    '',
    'void main() {',
    '  float sz = vPosSize.z;',
    '  float inten = vPosSize.w * uIntensity;',
    '  float kind = vMeta.x;',
    '  float isSel = vMeta.y < 0.0 ? 1.0 : 0.0;',
    '  float seedVal = abs(vMeta.y) - 1.0;',
    '  vec2 d = vOffsetPx;',
    '  float ca = cos(uRollRad);',
    '  float sa = sin(uRollRad);',
    '  vec2 r = vec2(d.x * ca + d.y * sa, -d.x * sa + d.y * ca);',
    '  float dist = length(r);',
    '  vec2 lf = vec2(0.0);',
    '',
    '  if (kind < 0.5) {',
    '    lf = evalFourStar(r, sz * (0.56 + 0.44 * min(inten, 1.2)));',
    '  } else if (kind < 1.5) {',
    '    float sL = sz * (0.56 + 0.44 * min(inten, 1.2));',
    '    vec2 a = evalFourStar(r + vec2(sz * 0.16, -sz * 0.06), sL * 0.88);',
    '    vec2 b = evalFourStar(r - vec2(sz * 0.29, -sz * 0.22), sL * 0.52);',
    '    lf = max(a, b * 0.95);',
    '  } else if (kind < 2.5) {',
    '    lf = evalSixStar(r, sz * (0.56 + 0.44 * min(inten, 1.2)));',
    '  } else if (kind < 3.5) {',
    '    vec2 s1 = evalFourStar(r - vec2(-sz * 0.26, -sz * 0.16), sz * 0.54);',
    '    vec2 s2 = evalFourStar(r - vec2(sz * 0.08, -sz * 0.26), sz * 0.36);',
    '    vec2 s3 = evalFourStar(r - vec2(sz * 0.26, sz * 0.10), sz * 0.48);',
    '    vec2 s4 = evalFourStar(r - vec2(-sz * 0.10, sz * 0.24), sz * 0.34);',
    '    lf = max(max(s1, s2), max(s3, s4));',
    '  } else if (kind < 4.5) {',
    '    vec2 hp = r / (sz * 0.44);',
    '    float hd = sdHeart(hp);',
    '    lf = laserStroke(hd, 0.075, 0.26);',
    '    lf.y += smoothstep(0.04, -0.18, hd) * 0.22;',
    '    vec2 spk = evalFourStar(r - vec2(sz * 0.28, -sz * 0.22), sz * 0.38);',
    '    lf = max(lf, spk);',
    '  } else if (kind < 5.5) {',
    '    vec2 p1 = (r + vec2(sz * 0.12, -sz * 0.08)) / (sz * 0.36);',
    '    vec2 p2 = (r - vec2(sz * 0.24, -sz * 0.18)) / (sz * 0.23);',
    '    float h1 = sdHeart(vec2(p1.x * 0.96 - p1.y * 0.26, p1.x * 0.26 + p1.y * 0.96));',
    '    float h2 = sdHeart(vec2(p2.x * 0.96 + p2.y * 0.26, -p2.x * 0.26 + p2.y * 0.96));',
    '    vec2 l1 = laserStroke(h1, 0.085, 0.28);',
    '    vec2 l2 = laserStroke(h2, 0.10, 0.32);',
    '    lf = max(l1, l2);',
    '    lf.y += (smoothstep(0.04, -0.16, h1) + smoothstep(0.04, -0.16, h2)) * 0.18;',
    '  } else if (kind < 6.5) {',
    '    vec2 mp = r / (sz * 0.42);',
    '    float md = max(length(mp) - 0.86, -(length(mp - vec2(0.38, -0.22)) - 0.74));',
    '    lf = laserStroke(md, 0.075, 0.26);',
    '    lf.y += smoothstep(0.04, -0.14, md) * 0.26;',
    '    vec2 spk = evalFourStar(r - vec2(sz * 0.18, -sz * 0.10), sz * 0.40);',
    '    lf = max(lf, spk);',
    '  } else if (kind < 7.5) {',
    '    vec2 dp = r / (sz * 0.44);',
    '    float dd = abs(dp.x) * 1.28 + abs(dp.y) * 0.82 - 0.84;',
    '    lf = laserStroke(dd, 0.070, 0.25);',
    '    lf.y += smoothstep(0.04, -0.18, dd) * 0.16;',
    '    vec2 spk = evalFourStar(r, sz * 0.48);',
    '    lf = max(lf, spk * 0.85);',
    '  } else if (kind < 8.5) {',
    '    vec2 cp = r / (sz * 0.50);',
    '    float tNorm = clamp((cp.x + 0.85) / 1.33, 0.0, 1.0);',
    '    float curveY = mix(0.42, -0.28, tNorm) - 0.16 * sin(tNorm * 3.14159);',
    '    float dTail = abs(cp.y - curveY) + max(0.0, -cp.x - 0.85) + max(0.0, cp.x - 0.48);',
    '    float taper = smoothstep(0.0, 0.95, tNorm);',
    '    float tailCore = exp(-pow(dTail / (0.045 + 0.035 * taper), 1.6)) * taper;',
    '    float tailHalo = exp(-pow(dTail / (0.18 + 0.10 * taper), 1.5)) * taper * 0.78;',
    '    vec2 head = evalFourStar(r - vec2(sz * 0.24, -sz * 0.14), sz * 0.62);',
    '    vec2 dust = evalFourStar(r - vec2(-sz * 0.14, sz * 0.06), sz * 0.28);',
    '    lf = max(vec2(tailCore, tailHalo), max(head, dust * 0.8));',
    '  } else if (kind < 9.5) {',
    '    vec2 bp = r / (sz * 0.46);',
    '    vec2 sp2 = vec2(abs(bp.x), bp.y);',
    '    float dLoop = length((sp2 - vec2(0.48, -0.06)) * vec2(0.88, 1.35)) - 0.42;',
    '    float dRib = sdSeg(sp2, vec2(0.10, 0.06), vec2(0.44, 0.72));',
    '    vec2 wL = laserStroke(dLoop, 0.075, 0.24);',
    '    vec2 rL = laserStroke(dRib, 0.068, 0.22);',
    '    vec2 knot = evalFourStar(r, sz * 0.42);',
    '    lf = max(max(wL, rL), knot);',
    '    lf.y += smoothstep(0.03, -0.14, dLoop) * 0.16;',
    '  } else if (kind < 10.5) {',
    '    vec2 kp = r / (sz * 0.44);',
    '    float kr = length(kp);',
    '    float ka = atan(kp.y, kp.x);',
    '    float kd = kr - (0.54 + 0.32 * cos(ka * 5.0));',
    '    lf = laserStroke(kd, 0.072, 0.24);',
    '    lf.y += smoothstep(0.04, -0.16, kd) * 0.18;',
    '    vec2 coreS = evalFourStar(r, sz * 0.36);',
    '    lf = max(lf, coreS);',
    '  } else {',
    '    vec2 cp2 = r / (sz * 0.46);',
    '    float d1 = sdSeg(cp2, vec2(-0.62, 0.44), vec2(0.62, 0.44));',
    '    float d2 = sdSeg(cp2, vec2(-0.62, 0.44), vec2(-0.74, -0.26));',
    '    float d3 = sdSeg(cp2, vec2(-0.74, -0.26), vec2(-0.30, 0.08));',
    '    float d4 = sdSeg(cp2, vec2(-0.30, 0.08), vec2(0.0, -0.52));',
    '    float d5 = sdSeg(cp2, vec2(0.0, -0.52), vec2(0.30, 0.08));',
    '    float d6 = sdSeg(cp2, vec2(0.30, 0.08), vec2(0.74, -0.26));',
    '    float d7 = sdSeg(cp2, vec2(0.74, -0.26), vec2(0.62, 0.44));',
    '    float dc = min(min(min(d1, d2), min(d3, d4)), min(min(d5, d6), d7));',
    '    lf = laserStroke(dc, 0.068, 0.23);',
    '    vec2 tipC = evalFourStar(r - vec2(0.0, -sz * 0.24), sz * 0.34);',
    '    vec2 tipL = evalFourStar(r - vec2(-sz * 0.34, -sz * 0.12), sz * 0.24);',
    '    vec2 tipR = evalFourStar(r - vec2(sz * 0.34, -sz * 0.12), sz * 0.24);',
    '    lf = max(lf, max(tipC, max(tipL, tipR)));',
    '  }',
    '',
    '  float cMode = vColor.w;',
    '  vec3 haloColor;',
    '  vec3 coreColor = vec3(1.0);',
    '  if (cMode > 1.5) {',
    '    float rPhase = uTilt.x * 2.6 + uTilt.y * 2.0 + uPhase + (r.x + r.y) / max(sz, 1.0) * 0.42 + seedVal;',
    '    haloColor = prismHue(rPhase);',
    '    coreColor = mix(haloColor, vec3(1.0), 0.78);',
    '  } else if (cMode > 0.5) {',
    '    haloColor = vec3(0.55, 0.84, 1.00);',
    '    coreColor = vec3(1.00, 1.00, 1.00);',
    '  } else {',
    '    haloColor = vColor.rgb;',
    '    coreColor = mix(vColor.rgb, vec3(1.0), 0.78);',
    '  }',
    '',
    '  float coreW = clamp(lf.x * min(inten, 1.35), 0.0, 1.0);',
    '  float haloW = clamp(lf.y * min(inten, 1.25), 0.0, 0.96);',
    '  float stA = clamp(max(coreW * 0.98, haloW * 0.82), 0.0, 0.98);',
    '  vec3 stCol = mix(haloColor, coreColor, clamp(coreW * 0.92, 0.0, 1.0));',
    '',
    '  vec3 accRGB = clamp(stCol, 0.0, 1.0) * stA;',
    '  float accA = stA;',
    '',
    '  if (isSel > 0.5) {',
    '    float ringR = sz * 0.64;',
    '    float ring = exp(-pow((dist - ringR) / 2.0, 2.0));',
    '    float dash = step(0.0, sin(atan(d.y, d.x) * 14.0));',
    '    float ra = ring * (0.50 + 0.50 * dash);',
    '    vec3 ringCol = vec3(0.52, 0.92, 1.0);',
    '    accRGB = ringCol * ra + accRGB * (1.0 - ra);',
    '    accA = ra + accA * (1.0 - ra);',
    '  }',
    '',
    '  if (accA < 0.004) discard;',
    '  gl_FragColor = vec4(clamp(accRGB, 0.0, 1.0), clamp(accA, 0.0, 1.0));',
    '}'
  ].join('\n');

  // -------------------------------------------------------------------------
  // WebGL Helpers
  // -------------------------------------------------------------------------

  function compileShader(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      var log = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error('Shader compile failed: ' + log);
    }
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    var vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      var log = gl.getProgramInfoLog(prog);
      gl.deleteProgram(prog);
      throw new Error('Program link failed: ' + log);
    }
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return prog;
  }

  function createTexture(gl) {
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
  }

  // -------------------------------------------------------------------------
  // Engine Factory
  // -------------------------------------------------------------------------

  function createHoloEngine(canvas) {
    var gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    }) || canvas.getContext('experimental-webgl', {
      alpha: false,
      antialias: true,
      preserveDrawingBuffer: true
    });

    if (!gl) {
      throw new Error('当前设备暂不支持 WebGL 渲染');
    }

    var bgProg = createProgram(gl, FULLSCREEN_VS, BG_FS);
    var shadowProg = createProgram(gl, QUAD_VS, SHADOW_FS);
    var edgeProg = createProgram(gl, QUAD_VS, EDGE_FS);
    var cardProg = createProgram(gl, QUAD_VS, CARD_FS);
    var bokehProg = createProgram(gl, FULLSCREEN_VS, BOKEH_FS);
    var stickerProg = createProgram(gl, STICKER_VS, STICKER_FS);

    var fsBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, fsBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    var quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), gl.STATIC_DRAW);

    var stickerBuf = gl.createBuffer();
    var stickerCap = 64;
    var stickerVertData = new Float32Array(stickerCap * 6 * STICKER_FLOATS_PER_VERT);

    var artTex = createTexture(gl);
    var maskTex = createTexture(gl);

    function getUniforms(prog, names) {
      var map = {};
      for (var i = 0; i < names.length; i++) {
        map[names[i]] = gl.getUniformLocation(prog, names[i]);
      }
      return map;
    }

    var uBg = getUniforms(bgProg, [
      'uRes', 'uCenterUV', 'uPrimary', 'uSecondary', 'uFoilRim',
      'uTilt', 'uFloatY', 'uPhase', 'uForge'
    ]);
    var uSh = getUniforms(shadowProg, ['uMVP', 'uAspect', 'uHover']);
    var uEd = getUniforms(edgeProg, [
      'uMVP', 'uAspect', 'uAA', 'uRotMat', 'uSliceIdx', 'uNumSlices',
      'uFoilBase', 'uFoilSpec', 'uFoilRim', 'uFoilDark'
    ]);
    var uCard = getUniforms(cardProg, [
      'uMVP', 'uArtTex', 'uMaskTex', 'uTexSize', 'uAspect', 'uAA',
      'uRotMat', 'uTilt', 'uPatternMode', 'uIntensity',
      'uForgeSweep', 'uForgeAlpha', 'uMaskOverlay', 'uRainbowShift',
      'uFoilBase', 'uFoilSpec', 'uFoilRim', 'uFoilDark', 'uFoilEmboss'
    ]);
    var uBokeh = getUniforms(bokehProg, ['uRes', 'uPhase', 'uPrimary', 'uFoilRim']);
    var uSticker = getUniforms(stickerProg, ['uRes', 'uPhase', 'uRollRad', 'uIntensity', 'uTilt']);

    var aBgPos = gl.getAttribLocation(bgProg, 'aPos');
    var aShPos = gl.getAttribLocation(shadowProg, 'aPos');
    var aEdPos = gl.getAttribLocation(edgeProg, 'aPos');
    var aCardPos = gl.getAttribLocation(cardProg, 'aPos');
    var aBokehPos = gl.getAttribLocation(bokehProg, 'aPos');
    var aStLocal = gl.getAttribLocation(stickerProg, 'aLocal');
    var aStPosSize = gl.getAttribLocation(stickerProg, 'aPosSize');
    var aStColor = gl.getAttribLocation(stickerProg, 'aColor');
    var aStMeta = gl.getAttribLocation(stickerProg, 'aMeta');

    var artwork = {
      aspect: 0.75,
      texWidth: 540,
      texHeight: 720,
      primaryAccent: [0.38, 0.58, 0.92],
      secondaryAccent: [0.76, 0.62, 0.68],
      anchors: []
    };

    var lastViewState = null;
    var QUAD_CORNERS = [
      [-1, -1], [1, -1], [-1, 1],
      [-1, 1],  [1, -1], [1, 1]
    ];

    function setArtwork(analysis, maskCanvas) {
      artwork = analysis;
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.bindTexture(gl.TEXTURE_2D, artTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, analysis.artCanvas);
      if (maskCanvas) updateMaskTexture(maskCanvas);
    }

    function updateMaskTexture(maskCanvas) {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.bindTexture(gl.TEXTURE_2D, maskTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, maskCanvas);
    }

    function bindFullscreen(loc) {
      gl.bindBuffer(gl.ARRAY_BUFFER, fsBuf);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    }

    function bindCardQuad(loc) {
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    }

    function render(opts) {
      var w = canvas.width;
      var h = canvas.height;
      if (w < 2 || h < 2) return;

      gl.viewport(0, 0, w, h);
      gl.disable(gl.DEPTH_TEST);

      var viewAspect = w / h;
      var cardAspect = artwork.aspect;
      var foil = FOIL_PALETTES[opts.foil] || FOIL_PALETTES.ice_silver;
      var patIdx = typeof PATTERN_INDEX[opts.pattern] === 'number' ? PATTERN_INDEX[opts.pattern] : 0;
      var intensity = typeof opts.intensity === 'number' ? opts.intensity : 1.0;

      var rx = (opts.pitchDeg || 0) * Math.PI / 180;
      var ry = (opts.yawDeg || 0) * Math.PI / 180;
      var rz = (opts.rollDeg || 0) * Math.PI / 180;
      var R = rotMatrix3(rx, ry, rz);
      var rotColMajor = new Float32Array([
        R[0], R[3], R[6],
        R[1], R[4], R[7],
        R[2], R[5], R[8]
      ]);

      var txTilt = Math.sin(ry);
      var tyTilt = Math.sin(rx);
      var floatNorm = opts.floatNorm || 0;
      var phase = opts.phase || 0;
      var centerYFrac = typeof opts.centerYFrac === 'number' ? opts.centerYFrac : 0.41;

      var forgeProg = typeof opts.forgeProgress === 'number' ? opts.forgeProgress : -1;
      var forgeActive = forgeProg >= 0 && forgeProg <= 1;
      var forgeSweep = forgeActive ? (-0.95 + forgeProg * 1.90) : -5.0;
      var forgeAlpha = forgeActive ? Math.sin(forgeProg * Math.PI) : 0.0;

      // Pass 1: Studio Backdrop
      gl.disable(gl.BLEND);
      gl.useProgram(bgProg);
      bindFullscreen(aBgPos);
      gl.uniform2f(uBg.uRes, w, h);
      gl.uniform2f(uBg.uCenterUV, 0.5, centerYFrac);
      gl.uniform3fv(uBg.uPrimary, artwork.primaryAccent);
      gl.uniform3fv(uBg.uSecondary, artwork.secondaryAccent);
      gl.uniform3fv(uBg.uFoilRim, foil.rim);
      gl.uniform2f(uBg.uTilt, txTilt, tyTilt);
      gl.uniform1f(uBg.uFloatY, floatNorm);
      gl.uniform1f(uBg.uPhase, phase);
      gl.uniform1f(uBg.uForge, forgeAlpha);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      var fovY = 34 * Math.PI / 180;
      var camDist = 3.45;
      var proj = buildPerspective4(fovY, viewAspect, 0.2, 20.0);
      var frustumH = 2.0 * camDist * Math.tan(fovY * 0.5);
      var frustumW = frustumH * viewAspect;

      var fitWFrac = typeof opts.fitWFrac === 'number' ? opts.fitWFrac : 0.74;
      var fitHFrac = typeof opts.fitHFrac === 'number' ? opts.fitHFrac : 0.52;
      var paintZoom = typeof opts.paintZoom === 'number' ? Math.max(1.0, Math.min(4.0, opts.paintZoom)) : 1.0;
      var paintPanX = typeof opts.paintPanX === 'number' ? opts.paintPanX : 0.0;
      var paintPanY = typeof opts.paintPanY === 'number' ? opts.paintPanY : 0.0;

      var baseCardWorldH = Math.min(frustumH * fitHFrac, (frustumW * fitWFrac) / cardAspect);
      var cardWorldH = baseCardWorldH * paintZoom;
      var cardWorldW = cardWorldH * cardAspect;

      var worldCenterY = (0.5 - centerYFrac) * frustumH;
      var floatWorldY = -floatNorm * (baseCardWorldH * 0.022);
      var cardCenterX = paintPanX * frustumW;
      var cardCenterY = worldCenterY + floatWorldY - paintPanY * frustumH;

      lastViewState = {
        fovY: fovY,
        viewAspect: viewAspect,
        camDist: camDist,
        R: R,
        cardCenterX: cardCenterX,
        cardCenterY: cardCenterY,
        cardWorldW: cardWorldW,
        cardWorldH: cardWorldH
      };

      var cardPxH = (cardWorldH / frustumH) * h;
      var aaWidth = Math.max(0.0012, 1.35 / Math.max(120, cardPxH));

      // Pass 2: Floating Drop Shadow
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(shadowProg);
      bindCardQuad(aShPos);

      var hoverNorm = (floatNorm + 1.0) * 0.5;
      var shScale = 0.96 + 0.03 * (1.0 - hoverNorm);
      var shDx = -txTilt * cardWorldW * 0.14;
      var shDy = -cardWorldH * 0.13 - tyTilt * cardWorldH * 0.10 - floatWorldY * 0.42;
      var mvpShadow = buildCardMVP(
        proj, R,
        cardCenterX + shDx, cardCenterY + shDy, -camDist - 0.06,
        cardWorldW * 1.32 * shScale,
        cardWorldH * 1.32 * shScale * 0.94,
        -0.06
      );
      gl.uniformMatrix4fv(uSh.uMVP, false, mvpShadow);
      gl.uniform1f(uSh.uAspect, cardAspect);
      gl.uniform1f(uSh.uHover, hoverNorm);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // Pass 3: Brushed Metallic Card Thickness Slices
      var numSlices = opts.lowQuality ? 4 : 8;
      var totalThickness = Math.min(cardWorldW, cardWorldH) * 0.052;
      var sliceStep = totalThickness / numSlices;

      gl.useProgram(edgeProg);
      bindCardQuad(aEdPos);
      gl.uniform1f(uEd.uAspect, cardAspect);
      gl.uniform1f(uEd.uAA, aaWidth);
      gl.uniformMatrix3fv(uEd.uRotMat, false, rotColMajor);
      gl.uniform1f(uEd.uNumSlices, numSlices);
      gl.uniform3fv(uEd.uFoilBase, foil.base);
      gl.uniform3fv(uEd.uFoilSpec, foil.spec);
      gl.uniform3fv(uEd.uFoilRim, foil.rim);
      gl.uniform3fv(uEd.uFoilDark, foil.dark);

      for (var s = numSlices; s >= 1; s--) {
        var mvpSlice = buildCardMVP(proj, R, cardCenterX, cardCenterY, -camDist, cardWorldW, cardWorldH, -s * sliceStep);
        gl.uniformMatrix4fv(uEd.uMVP, false, mvpSlice);
        gl.uniform1f(uEd.uSliceIdx, s);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      // Pass 4: Holographic Front Face
      var mvpFront = buildCardMVP(proj, R, cardCenterX, cardCenterY, -camDist, cardWorldW, cardWorldH, 0.0);
      gl.useProgram(cardProg);
      bindCardQuad(aCardPos);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, artTex);
      gl.uniform1i(uCard.uArtTex, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, maskTex);
      gl.uniform1i(uCard.uMaskTex, 1);

      gl.uniformMatrix4fv(uCard.uMVP, false, mvpFront);
      gl.uniform2f(uCard.uTexSize, artwork.texWidth, artwork.texHeight);
      gl.uniform1f(uCard.uAspect, cardAspect);
      gl.uniform1f(uCard.uAA, aaWidth);
      gl.uniformMatrix3fv(uCard.uRotMat, false, rotColMajor);
      gl.uniform2f(uCard.uTilt, txTilt, tyTilt);
      gl.uniform1i(uCard.uPatternMode, patIdx);
      gl.uniform1f(uCard.uIntensity, intensity);
      gl.uniform1f(uCard.uForgeSweep, forgeSweep);
      gl.uniform1f(uCard.uForgeAlpha, forgeAlpha);
      gl.uniform1f(uCard.uMaskOverlay, opts.maskOverlayAlpha || 0.0);
      gl.uniform1f(uCard.uRainbowShift, foil.rainbowShift || 0.0);
      gl.uniform3fv(uCard.uFoilBase, foil.base);
      gl.uniform3fv(uCard.uFoilSpec, foil.spec);
      gl.uniform3fv(uCard.uFoilRim, foil.rim);
      gl.uniform3fv(uCard.uFoilDark, foil.dark);
      gl.uniform3fv(uCard.uFoilEmboss, foil.emboss);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // Pass 5a: Subtle Foreground Bokeh Motes
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(bokehProg);
      bindFullscreen(aBokehPos);
      gl.uniform2f(uBokeh.uRes, w, h);
      gl.uniform1f(uBokeh.uPhase, phase);
      gl.uniform3fv(uBokeh.uPrimary, artwork.primaryAccent);
      gl.uniform3fv(uBokeh.uFoilRim, foil.rim);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // Pass 5b: Unlimited 12-Shape Luminous Light-Art Stickers + Optional Auto Anchors (Single Batched Draw!)
      var sweepCenter = txTilt * 1.18 + tyTilt * 0.72;
      var theta = phase * 2.0 * Math.PI;
      var baseStarPx = Math.max(24.0, Math.min(w, h) * 0.082) * paintZoom;
      var selectedIdx = typeof opts.selectedStickerIdx === 'number' ? opts.selectedStickerIdx : -1;

      var combined = [];
      var userStickers = opts.stickers || [];
      // Render auto anchors first so user stickers always layer crisply above them
      if (opts.autoSparkles !== false && artwork.anchors) {
        for (var ai = 0; ai < artwork.anchors.length; ai++) {
          var anc = artwork.anchors[ai];
          combined.push({
            u: anc.u,
            v: anc.v,
            size: anc.size || 0.78,
            weight: anc.weight || 0.88,
            kind: 0,
            colorMode: 1,
            rgb: [1.0, 1.0, 1.0],
            isUser: false,
            isSelected: false,
            seed: ai * 0.23
          });
        }
      }
      for (var ui = 0; ui < userStickers.length; ui++) {
        var us = userStickers[ui];
        combined.push({
          u: us.u,
          v: us.v,
          size: us.size || 1.0,
          weight: 1.12,
          kind: us.kind || 0,
          colorMode: typeof us.colorMode === 'number' ? us.colorMode : 2,
          rgb: us.rgb || [0.55, 0.86, 1.0],
          isUser: true,
          isSelected: ui === selectedIdx,
          seed: (ui % 32) * 0.19
        });
      }

      if (combined.length > 0) {
        if (combined.length > stickerCap) {
          while (stickerCap < combined.length) stickerCap *= 2;
          stickerVertData = new Float32Array(stickerCap * 6 * STICKER_FLOATS_PER_VERT);
        }

        var ptr = 0;
        for (var i = 0; i < combined.length; i++) {
          var st = combined[i];
          var projPx = projectCardUVToScreen(mvpFront, st.u, st.v, w, h);
          var sAnc = (st.u - 0.5) * 0.8290376 - (st.v - 0.5) * 0.5591929;
          var sweepHit = Math.exp(-Math.pow((sAnc - sweepCenter) / 0.16, 2));
          var forgeHit = forgeActive ? Math.exp(-Math.pow((sAnc - forgeSweep) / 0.16, 2)) * forgeAlpha : 0.0;
          var idleTw = Math.pow(0.5 + 0.5 * Math.sin(2.0 * theta + i * 1.35), 2.4);

          var stInt = st.isUser
            ? (0.86 + 0.44 * Math.pow(sweepHit, 1.4) + 0.30 * forgeHit + 0.14 * idleTw) * st.weight
            : (0.14 + 0.88 * Math.pow(sweepHit, 2.0) + 0.42 * forgeHit + 0.15 * idleTw) * st.weight;

          var sxPx = projPx[0];
          var syPx = projPx[1];
          var szPx = baseStarPx * st.size;
          var clampedInt = Math.min(1.35, stInt);
          var cr = st.rgb[0], cg = st.rgb[1], cb = st.rgb[2], cm = st.colorMode;
          var kindVal = st.kind;
          var metaY = st.isSelected ? -(st.seed + 1.0) : (st.seed + 1.0);

          for (var c = 0; c < 6; c++) {
            var corner = QUAD_CORNERS[c];
            stickerVertData[ptr++] = corner[0];
            stickerVertData[ptr++] = corner[1];
            stickerVertData[ptr++] = sxPx;
            stickerVertData[ptr++] = syPx;
            stickerVertData[ptr++] = szPx;
            stickerVertData[ptr++] = clampedInt;
            stickerVertData[ptr++] = cr;
            stickerVertData[ptr++] = cg;
            stickerVertData[ptr++] = cb;
            stickerVertData[ptr++] = cm;
            stickerVertData[ptr++] = kindVal;
            stickerVertData[ptr++] = metaY;
          }
        }

        var strideBytes = STICKER_FLOATS_PER_VERT * 4;
        gl.useProgram(stickerProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, stickerBuf);
        gl.bufferData(gl.ARRAY_BUFFER, stickerVertData.subarray(0, ptr), gl.DYNAMIC_DRAW);

        if (aStLocal >= 0) {
          gl.enableVertexAttribArray(aStLocal);
          gl.vertexAttribPointer(aStLocal, 2, gl.FLOAT, false, strideBytes, 0);
        }
        if (aStPosSize >= 0) {
          gl.enableVertexAttribArray(aStPosSize);
          gl.vertexAttribPointer(aStPosSize, 4, gl.FLOAT, false, strideBytes, 2 * 4);
        }
        if (aStColor >= 0) {
          gl.enableVertexAttribArray(aStColor);
          gl.vertexAttribPointer(aStColor, 4, gl.FLOAT, false, strideBytes, 6 * 4);
        }
        if (aStMeta >= 0) {
          gl.enableVertexAttribArray(aStMeta);
          gl.vertexAttribPointer(aStMeta, 2, gl.FLOAT, false, strideBytes, 10 * 4);
        }

        gl.uniform2f(uSticker.uRes, w, h);
        gl.uniform1f(uSticker.uPhase, phase);
        gl.uniform1f(uSticker.uRollRad, rz * 0.8);
        gl.uniform1f(uSticker.uIntensity, intensity);
        gl.uniform2f(uSticker.uTilt, txTilt, tyTilt);
        gl.drawArrays(gl.TRIANGLES, 0, combined.length * 6);

        if (aStLocal >= 0) gl.disableVertexAttribArray(aStLocal);
        if (aStPosSize >= 0) gl.disableVertexAttribArray(aStPosSize);
        if (aStColor >= 0) gl.disableVertexAttribArray(aStColor);
        if (aStMeta >= 0) gl.disableVertexAttribArray(aStMeta);
      }
    }

    function screenToCardUV(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return null;
      var sx = ((clientX - rect.left) / rect.width) * canvas.width;
      var sy = ((clientY - rect.top) / rect.height) * canvas.height;
      return unprojectScreenToCardUV(sx, sy, canvas.width, canvas.height, lastViewState);
    }

    return {
      setArtwork: setArtwork,
      updateMaskTexture: updateMaskTexture,
      render: render,
      screenToCardUV: screenToCardUV,
      getArtwork: function () { return artwork; },
      isContextLost: function () { return typeof gl.isContextLost === 'function' ? gl.isContextLost() : false; }
    };
  }

  global.HoloEngine = {
    create: createHoloEngine
  };
})(typeof window !== 'undefined' ? window : this);
