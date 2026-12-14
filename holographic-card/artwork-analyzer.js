/* -*- coding: utf-8 -*-
 * artwork-analyzer.js (v1.2)
 * Offline artwork analysis, edge-gated border-flood background cutout,
 * and interactive custom brush/eraser sparkle mask controller (ES2017).
 */
(function (global) {
  'use strict';

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function smoothstep(edge0, edge1, x) {
    var t = clamp((x - edge0) / (edge1 - edge0 + 1e-8), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function rgbToHsv(r, g, b) {
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var d = max - min;
    var h = 0;
    var s = max === 0 ? 0 : d / max;
    var v = max;
    if (d !== 0) {
      if (max === r) {
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      } else if (max === g) {
        h = ((b - r) / d + 2) / 6;
      } else {
        h = ((r - g) / d + 4) / 6;
      }
    }
    return [h * 360, s, v];
  }

  /**
   * Pure clean blank collector card base before user uploads a photo.
   */
  function createBlankCardCanvas() {
    var w = 540, h = 720;
    var canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext('2d');
    var g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#17233b');
    g.addColorStop(0.5, '#101a2f');
    g.addColorStop(1, '#0b1324');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    return canvas;
  }

  function blurFloatMask(src, w, h, radius) {
    var tmp = new Float32Array(w * h);
    var dst = new Float32Array(w * h);
    var kSize = radius * 2 + 1;
    for (var y = 0; y < h; y++) {
      var row = y * w;
      for (var x = 0; x < w; x++) {
        var sum = 0;
        for (var dx = -radius; dx <= radius; dx++) {
          var sx = x + dx;
          if (sx < 0) sx = 0;
          if (sx >= w) sx = w - 1;
          sum += src[row + sx];
        }
        tmp[row + x] = sum / kSize;
      }
    }
    for (var y2 = 0; y2 < h; y2++) {
      for (var x2 = 0; x2 < w; x2++) {
        var sum2 = 0;
        for (var dy = -radius; dy <= radius; dy++) {
          var sy = y2 + dy;
          if (sy < 0) sy = 0;
          if (sy >= h) sy = h - 1;
          sum2 += tmp[sy * w + x2];
        }
        dst[y2 * w + x2] = sum2 / kSize;
      }
    }
    return dst;
  }

  function computeEdgeFloodBgMask(px, sobMag, w, h) {
    var total = w * h;
    var visited = new Uint8Array(total);
    var bgBin = new Float32Array(total);
    var queue = new Int32Array(total);

    var borderIndices = [];
    for (var x = 0; x < w; x++) {
      borderIndices.push(x);
      borderIndices.push((h - 1) * w + x);
    }
    for (var y = 1; y < h - 1; y++) {
      borderIndices.push(y * w);
      borderIndices.push(y * w + (w - 1));
    }

    var bucketCount = {};
    var bestKey = '';
    var bestCnt = -1;
    for (var i = 0; i < borderIndices.length; i++) {
      var o = borderIndices[i] * 4;
      var key = (px[o] >> 4) + ',' + (px[o + 1] >> 4) + ',' + (px[o + 2] >> 4);
      var c = (bucketCount[key] || 0) + 1;
      bucketCount[key] = c;
      if (c > bestCnt) {
        bestCnt = c;
        bestKey = key;
      }
    }

    var parts = bestKey.split(',');
    var br0 = parseInt(parts[0], 10) * 16 + 8;
    var bg0 = parseInt(parts[1], 10) * 16 + 8;
    var bb0 = parseInt(parts[2], 10) * 16 + 8;

    var sumR = 0, sumG = 0, sumB = 0, sumN = 0;
    for (var j = 0; j < borderIndices.length; j++) {
      var o2 = borderIndices[j] * 4;
      var dr = px[o2] - br0;
      var dg = px[o2 + 1] - bg0;
      var db = px[o2 + 2] - bb0;
      if (dr * dr + dg * dg + db * db < 42 * 42) {
        sumR += px[o2];
        sumG += px[o2 + 1];
        sumB += px[o2 + 2];
        sumN++;
      }
    }
    var refR = sumN > 0 ? sumR / sumN : br0;
    var refG = sumN > 0 ? sumG / sumN : bg0;
    var refB = sumN > 0 ? sumB / sumN : bb0;

    var qh = 0, qt = 0;
    var seedTolSq = 56 * 56;
    for (var k = 0; k < borderIndices.length; k++) {
      var bi = borderIndices[k];
      if (visited[bi]) continue;
      var bo = bi * 4;
      var sdr = px[bo] - refR;
      var sdg = px[bo + 1] - refG;
      var sdb = px[bo + 2] - refB;
      if (sdr * sdr + sdg * sdg + sdb * sdb <= seedTolSq && sobMag[bi] < 0.45) {
        visited[bi] = 1;
        bgBin[bi] = 1.0;
        queue[qt++] = bi;
      }
    }

    var globalTolSq = 66 * 66;
    var stepTolSq = 28 * 28;
    var edgeBarrier = 0.38;

    while (qh < qt) {
      var cur = queue[qh++];
      var cx = cur % w;
      var cy = (cur - cx) / w;
      var co = cur * 4;
      var cr = px[co], cg = px[co + 1], cb = px[co + 2];

      var nbs = [
        cx > 0 ? cur - 1 : -1,
        cx < w - 1 ? cur + 1 : -1,
        cy > 0 ? cur - w : -1,
        cy < h - 1 ? cur + w : -1
      ];
      for (var n = 0; n < 4; n++) {
        var ni = nbs[n];
        if (ni < 0 || visited[ni]) continue;
        if (sobMag[ni] >= edgeBarrier) continue;
        var no = ni * 4;
        var nr = px[no], ng = px[no + 1], nb = px[no + 2];
        var dgr = nr - refR, dgg = ng - refG, dgb = nb - refB;
        var dsr = nr - cr, dsg = ng - cg, dsb = nb - cb;
        if (
          dgr * dgr + dgg * dgg + dgb * dgb <= globalTolSq &&
          dsr * dsr + dsg * dsg + dsb * dsb <= stepTolSq
        ) {
          visited[ni] = 1;
          bgBin[ni] = 1.0;
          queue[qt++] = ni;
        }
      }
    }

    var coverage = qt / total;
    if (coverage >= 0.08 && coverage <= 0.92) {
      return {
        mask: blurFloatMask(bgBin, w, h, 2),
        detectedCleanBg: true
      };
    }

    var fallback = new Float32Array(total);
    for (var fy = 0; fy < h; fy++) {
      var vn = fy / Math.max(1, h - 1) - 0.5;
      for (var fx = 0; fx < w; fx++) {
        var un = fx / Math.max(1, w - 1) - 0.5;
        var edgeDist = Math.max(Math.abs(un) * 2.0, Math.abs(vn) * 2.0);
        fallback[fy * w + fx] = smoothstep(0.42, 0.92, edgeDist);
      }
    }
    return {
      mask: blurFloatMask(fallback, w, h, 2),
      detectedCleanBg: false
    };
  }

  function analyzeArtwork(source, aspectMode) {
    var srcW = source.naturalWidth || source.videoWidth || source.width || 512;
    var srcH = source.naturalHeight || source.videoHeight || source.height || 512;
    var srcAspect = srcW / Math.max(1, srcH);

    var targetAspect = srcAspect;
    if (aspectMode === 'classic') {
      targetAspect = 0.75;
    } else {
      targetAspect = clamp(srcAspect, 0.56, 1.65);
    }

    var sx = 0, sy = 0, sw = srcW, sh = srcH;
    if (Math.abs(srcAspect - targetAspect) > 0.005) {
      if (srcAspect > targetAspect) {
        sw = srcH * targetAspect;
        sx = (srcW - sw) * 0.5;
      } else {
        sh = srcW / targetAspect;
        sy = (srcH - sh) * 0.5;
      }
    }

    var maxTex = 1440;
    var texW, texH;
    if (targetAspect >= 1.0) {
      texW = Math.min(maxTex, Math.max(512, Math.round(sw)));
      texH = Math.max(256, Math.round(texW / targetAspect));
    } else {
      texH = Math.min(maxTex, Math.max(512, Math.round(sh)));
      texW = Math.max(256, Math.round(texH * targetAspect));
    }

    var artCanvas = document.createElement('canvas');
    artCanvas.width = texW;
    artCanvas.height = texH;
    var artCtx = artCanvas.getContext('2d');
    artCtx.imageSmoothingEnabled = true;
    artCtx.imageSmoothingQuality = 'high';
    artCtx.drawImage(source, sx, sy, sw, sh, 0, 0, texW, texH);

    var aMax = 224;
    var aw = targetAspect >= 1 ? aMax : Math.max(96, Math.round(aMax * targetAspect));
    var ah = targetAspect >= 1 ? Math.max(96, Math.round(aMax / targetAspect)) : aMax;

    var aCanvas = document.createElement('canvas');
    aCanvas.width = aw;
    aCanvas.height = ah;
    var aCtx = aCanvas.getContext('2d');
    aCtx.drawImage(artCanvas, 0, 0, aw, ah);
    var px = aCtx.getImageData(0, 0, aw, ah).data;
    var totalPx = aw * ah;

    var lumaArr = new Float32Array(totalPx);
    var satArr = new Float32Array(totalPx);
    var valArr = new Float32Array(totalPx);

    var hueBins = new Float32Array(36);
    var hueR = new Float32Array(36);
    var hueG = new Float32Array(36);
    var hueB = new Float32Array(36);
    var hueW = new Float32Array(36);

    for (var i = 0; i < totalPx; i++) {
      var o = i * 4;
      var r = px[o] / 255;
      var g = px[o + 1] / 255;
      var b = px[o + 2] / 255;
      lumaArr[i] = 0.299 * r + 0.587 * g + 0.114 * b;
      var hsv = rgbToHsv(r, g, b);
      satArr[i] = hsv[1];
      valArr[i] = hsv[2];

      if (hsv[1] > 0.20 && hsv[2] > 0.14) {
        var bin = Math.min(35, Math.floor(hsv[0] / 10));
        var wt = hsv[1] * (0.35 + 0.65 * hsv[2]);
        hueBins[bin] += wt;
        hueR[bin] += r * wt;
        hueG[bin] += g * wt;
        hueB[bin] += b * wt;
        hueW[bin] += wt;
      }
    }

    var primaryBin = 0;
    var maxBinW = -1;
    for (var bIdx = 0; bIdx < 36; bIdx++) {
      if (hueBins[bIdx] > maxBinW) {
        maxBinW = hueBins[bIdx];
        primaryBin = bIdx;
      }
    }
    var primaryAccent = [0.38, 0.56, 0.90];
    if (hueW[primaryBin] > 1) {
      primaryAccent = [
        hueR[primaryBin] / hueW[primaryBin],
        hueG[primaryBin] / hueW[primaryBin],
        hueB[primaryBin] / hueW[primaryBin]
      ];
    }

    var secBin = (primaryBin + 12) % 36;
    var secMax = -1;
    for (var sIdx = 0; sIdx < 36; sIdx++) {
      var distBin = Math.min(Math.abs(sIdx - primaryBin), 36 - Math.abs(sIdx - primaryBin));
      if (distBin >= 5 && hueBins[sIdx] > secMax) {
        secMax = hueBins[sIdx];
        secBin = sIdx;
      }
    }
    var secondaryAccent = [0.76, 0.60, 0.66];
    if (hueW[secBin] > 1) {
      secondaryAccent = [
        hueR[secBin] / hueW[secBin],
        hueG[secBin] / hueW[secBin],
        hueB[secBin] / hueW[secBin]
      ];
    }

    var sobMag = new Float32Array(totalPx);
    for (var y = 1; y < ah - 1; y++) {
      var row = y * aw;
      for (var x = 1; x < aw - 1; x++) {
        var tl = lumaArr[row - aw + x - 1];
        var tc = lumaArr[row - aw + x];
        var tr = lumaArr[row - aw + x + 1];
        var ml = lumaArr[row + x - 1];
        var mr = lumaArr[row + x + 1];
        var bl = lumaArr[row + aw + x - 1];
        var bc = lumaArr[row + aw + x];
        var br = lumaArr[row + aw + x + 1];
        var gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
        var gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
        sobMag[row + x] = Math.hypot(gx, gy);
      }
    }

    var bgInfo = computeEdgeFloodBgMask(px, sobMag, aw, ah);
    var bgMask = bgInfo.mask;

    var foilBrightArr = new Float32Array(totalPx);
    for (var fi = 0; fi < totalPx; fi++) {
      var vibrant = smoothstep(0.28, 0.56, satArr[fi]) * smoothstep(0.22, 0.50, valArr[fi]);
      var inkLine = smoothstep(0.32, 0.80, sobMag[fi]) * (0.40 + 0.60 * vibrant);
      var highlight = smoothstep(0.78, 0.96, lumaArr[fi]) * (1.0 - bgMask[fi] * 0.85);
      foilBrightArr[fi] = clamp(0.60 * highlight + 0.48 * inkLine, 0, 1);
    }

    // Subtle auto anchors: 2 metallic corners + up to 3 high-contrast subject highlights
    var anchors = [
      { u: 0.06, v: 0.065, size: 0.84, weight: 0.90 },
      { u: 0.94, v: 0.935, size: 0.84, weight: 0.90 }
    ];
    var spots = [];
    for (var sy2 = 6; sy2 < ah - 6; sy2 += 3) {
      for (var sx2 = 6; sx2 < aw - 6; sx2 += 3) {
        var si = sy2 * aw + sx2;
        if (bgMask[si] > 0.45) continue;
        if (lumaArr[si] > 0.82 && sobMag[si] > 0.22) {
          var darkNb = 0;
          var dOffs = [-3, 3, -3 * aw, 3 * aw];
          for (var di = 0; di < 4; di++) {
            if (lumaArr[si + dOffs[di]] < 0.52) darkNb++;
          }
          if (darkNb >= 2) {
            spots.push({
              score: lumaArr[si] * 0.6 + sobMag[si] * 0.8 + darkNb * 0.25,
              u: sx2 / aw,
              v: sy2 / ah
            });
          }
        }
      }
    }
    spots.sort(function (a, b) { return b.score - a.score; });
    var pickedSpots = [];
    for (var sp = 0; sp < spots.length && pickedSpots.length < 3; sp++) {
      var cand = spots[sp];
      var ok = true;
      for (var pp = 0; pp < pickedSpots.length; pp++) {
        if (Math.hypot(cand.u - pickedSpots[pp].u, cand.v - pickedSpots[pp].v) < 0.18) {
          ok = false;
          break;
        }
      }
      if (ok) {
        pickedSpots.push(cand);
        anchors.push({ u: cand.u, v: cand.v, size: 0.76, weight: 0.88 });
      }
    }

    return {
      artCanvas: artCanvas,
      aspect: texW / texH,
      texWidth: texW,
      texHeight: texH,
      gridW: aw,
      gridH: ah,
      bgMask: bgMask,
      detectedCleanBg: bgInfo.detectedCleanBg,
      foilBrightArr: foilBrightArr,
      primaryAccent: primaryAccent,
      secondaryAccent: secondaryAccent,
      anchors: anchors
    };
  }

  /**
   * Interactive Mask Controller:
   * Presets: 'full' | 'bg' | 'subject' | 'none'
   * Custom painting: inherits active preset mask so user can refine with brush/eraser/size/fill/clear/undo!
   */
  function createMaskController(analysis) {
    var w = analysis.gridW;
    var h = analysis.gridH;
    var total = w * h;
    var bgMask = analysis.bgMask;
    var foilArr = analysis.foilBrightArr;

    var maskCanvas = document.createElement('canvas');
    maskCanvas.width = w;
    maskCanvas.height = h;
    var mCtx = maskCanvas.getContext('2d');
    var imgData = mCtx.createImageData(w, h);
    var md = imgData.data;

    var holoBuf = new Float32Array(total);
    var undoStack = [];
    var MAX_UNDO = 15;

    function pushUndo() {
      undoStack.push(new Float32Array(holoBuf));
      if (undoStack.length > MAX_UNDO) undoStack.shift();
    }

    function syncCanvas() {
      for (var i = 0; i < total; i++) {
        var o = i * 4;
        md[o] = Math.round(clamp(holoBuf[i], 0, 1) * 255);
        md[o + 1] = Math.round(clamp(foilArr[i], 0, 1) * 255);
        md[o + 2] = Math.round(clamp(bgMask[i], 0, 1) * 255);
        md[o + 3] = 255;
      }
      mCtx.putImageData(imgData, 0, 0);
      return maskCanvas;
    }

    function applyPreset(mode) {
      if (mode === 'bg') {
        for (var i = 0; i < total; i++) holoBuf[i] = bgMask[i];
      } else if (mode === 'subject') {
        for (var j = 0; j < total; j++) holoBuf[j] = 1.0 - bgMask[j];
      } else if (mode === 'none') {
        for (var n = 0; n < total; n++) holoBuf[n] = 0.0;
      } else {
        for (var k = 0; k < total; k++) holoBuf[k] = 0.88;
      }
      return syncCanvas();
    }

    function fillAll() {
      pushUndo();
      for (var i = 0; i < total; i++) holoBuf[i] = 0.92;
      return syncCanvas();
    }

    function clearAll() {
      pushUndo();
      for (var i = 0; i < total; i++) holoBuf[i] = 0.0;
      return syncCanvas();
    }

    function beginStroke() {
      pushUndo();
    }

    function paintStroke(u0, v0, u1, v1, radiusNorm, erase) {
      var x0 = u0 * (w - 1);
      var y0 = v0 * (h - 1);
      var x1 = u1 * (w - 1);
      var y1 = v1 * (h - 1);
      var rPx = Math.max(3.5, radiusNorm * Math.min(w, h));
      var dist = Math.hypot(x1 - x0, y1 - y0);
      var steps = Math.max(1, Math.ceil(dist / Math.max(1.5, rPx * 0.25)));

      for (var s = 0; s <= steps; s++) {
        var frac = steps === 0 ? 0 : s / steps;
        var cx = x0 + (x1 - x0) * frac;
        var cy = y0 + (y1 - y0) * frac;
        var minX = Math.max(0, Math.floor(cx - rPx));
        var maxX = Math.min(w - 1, Math.ceil(cx + rPx));
        var minY = Math.max(0, Math.floor(cy - rPx));
        var maxY = Math.min(h - 1, Math.ceil(cy + rPx));

        for (var yy = minY; yy <= maxY; yy++) {
          var dy = yy - cy;
          var row = yy * w;
          for (var xx = minX; xx <= maxX; xx++) {
            var d = Math.hypot(xx - cx, dy);
            if (d <= rPx) {
              var falloff = 1.0 - smoothstep(rPx * 0.45, rPx, d);
              var idx = row + xx;
              if (erase) {
                holoBuf[idx] = holoBuf[idx] * (1.0 - falloff * 0.90);
              } else {
                holoBuf[idx] = Math.max(holoBuf[idx], falloff);
              }
            }
          }
        }
      }
      return syncCanvas();
    }

    function undo() {
      if (undoStack.length === 0) return false;
      holoBuf = undoStack.pop();
      syncCanvas();
      return true;
    }

    applyPreset('full');

    return {
      applyPreset: applyPreset,
      fillAll: fillAll,
      clearAll: clearAll,
      beginStroke: beginStroke,
      paintStroke: paintStroke,
      undo: undo,
      canUndo: function () { return undoStack.length > 0; },
      getMaskCanvas: function () { return maskCanvas; }
    };
  }

  global.HoloAnalyzer = {
    createBlankCardCanvas: createBlankCardCanvas,
    analyzeArtwork: analyzeArtwork,
    createMaskController: createMaskController
  };
})(typeof window !== 'undefined' ? window : this);
