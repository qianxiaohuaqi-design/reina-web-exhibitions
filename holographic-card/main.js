/* -*- coding: utf-8 -*-
 * main.js (v1.3)
 * Studio Workbench Controller for Xiaohongshu MiniTool "全息闪卡" (ES2017 / Chrome 61).
 * Features:
 * - Bundled original cartoon starlight kitten demo card (./assets/demo-cat.webp)
 * - 3 patterns + 3 metallic foils (no "auto", default 1st)
 * - 5 sparkle zone modes + Custom Paint Mode with 2-finger pinch-to-zoom & pan (1.0x~3.5x)
 * - Unlimited 12-shape unified optical holographic light-art stickers (single-draw batched)
 * - Full-spectrum HSV custom color palette popover with live 3D card preview
 * - Custom 3D pose angle export (front-facing default + free drag + quick angles)
 * - Verified HD PNG save, HD Photo Note post, slimmer MP4 Live->Video auto-fallback, Clean record
 */
(function () {
  'use strict';

  var INTENSITY_MAP = {
    soft: 0.72,
    standard: 1.0,
    bold: 1.34
  };

  var VIDEO_PRESETS = {
    '720p': {
      width: 720,
      bps: 6500000,
      fps: 30,
      durationMs: 2400,
      label: '720P 高清',
      subText: '录 2.4s 720P 高清直发'
    },
    '1080p': {
      width: 1080,
      bps: 10000000,
      fps: 30,
      durationMs: 2400,
      label: '1080P 超清',
      subText: '录 2.4s 1080P 超清直发'
    }
  };

  var ZONE_TIPS = {
    full: '全图柔和珠光折射，点「自定义」可双指缩放并涂抹闪区',
    bg: '已自动抠出外围背景闪底，人物与主体保持清晰透亮',
    subject: '背景保持素净，仅让主体形象闪耀立体全息光泽',
    none: '已关闭全息闪底，可保留原图质感或搭配光绘贴纸点缀',
    custom: '已启用自定义闪区 · 再点「自定义」可继续双指缩放精修'
  };

  var STICKER_SLOTS = [
    [0.24, 0.22], [0.76, 0.22], [0.22, 0.74], [0.78, 0.74],
    [0.50, 0.16], [0.50, 0.82], [0.18, 0.48], [0.82, 0.50],
    [0.34, 0.32], [0.66, 0.66], [0.68, 0.34], [0.32, 0.66]
  ];

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function hexToRgb01(hex) {
    var clean = String(hex || '#66d2ff').replace('#', '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var n = parseInt(clean, 16);
    if (isNaN(n)) return [0.40, 0.82, 1.0];
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function rgb01ToHex(rgb) {
    function to2(v) {
      var h = clamp(Math.round((v || 0) * 255), 0, 255).toString(16);
      return h.length < 2 ? '0' + h : h;
    }
    return '#' + to2(rgb[0]) + to2(rgb[1]) + to2(rgb[2]);
  }

  function hsvToRgb01(hDeg, s, v) {
    var h = ((hDeg % 360) + 360) % 360;
    var c = v * s;
    var x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    var m = v - c;
    var r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return [clamp(r + m, 0, 1), clamp(g + m, 0, 1), clamp(b + m, 0, 1)];
  }

  function rgb01ToHsv(rgb) {
    var r = rgb[0], g = rgb[1], b = rgb[2];
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var d = max - min;
    var h = 0;
    var s = max === 0 ? 0 : d / max;
    var v = max;
    if (d !== 0) {
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (max === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    return [h, s, v];
  }

  function formatBytes(byteLen) {
    if (byteLen >= 1024 * 1024) {
      return (byteLen / (1024 * 1024)).toFixed(2) + ' MB';
    }
    return Math.max(1, Math.round(byteLen / 1024)) + ' KB';
  }

  // -------------------------------------------------------------------------
  // DOM References
  // -------------------------------------------------------------------------

  var appEl = document.getElementById('app');
  var canvas = document.getElementById('gl-canvas');
  var btnUpload = document.getElementById('btn-upload');
  var btnEmptyUpload = document.getElementById('btn-empty-upload');
  var btnGyro = document.getElementById('btn-gyro');
  var btnClean = document.getElementById('btn-clean');
  var btnExitClean = document.getElementById('btn-exit-clean');
  var btnResetZoom = document.getElementById('btn-reset-zoom');
  var zoomResetLabel = document.getElementById('zoom-reset-label');
  var stageHint = document.getElementById('stage-hint');
  var fileInput = document.getElementById('file-input');

  var fallbackEl = document.getElementById('webgl-fallback');
  var fallbackTitle = document.getElementById('fallback-title');
  var fallbackDesc = document.getElementById('fallback-desc');

  var panelMap = {
    style: document.getElementById('panel-style'),
    zone: document.getElementById('panel-zone'),
    sticker: document.getElementById('panel-sticker'),
    export: document.getElementById('panel-export')
  };
  var navTabs = document.querySelectorAll('.nav-tab');

  // Zone / Custom Brush UI
  var zoneTipBar = document.getElementById('zone-tip-bar');
  var zoneTipText = document.getElementById('zone-tip-text');
  var paintToolsBar = document.getElementById('paint-tools-bar');
  var brushSizeSlider = document.getElementById('brush-size-slider');
  var brushPreviewDot = document.getElementById('brush-preview-dot');
  var btnMaskFill = document.getElementById('btn-mask-fill');
  var btnMaskClear = document.getElementById('btn-mask-clear');
  var btnMaskUndo = document.getElementById('btn-mask-undo');
  var btnMaskDone = document.getElementById('btn-mask-done');

  // Sticker & Color UI
  var stickerTray = document.getElementById('sticker-tray');
  var stickerColorBar = document.getElementById('sticker-color-bar');
  var btnOpenPalette = document.getElementById('btn-open-palette');
  var customSwatchDot = document.getElementById('custom-swatch-dot');
  var stickerGlobalBar = document.getElementById('sticker-global-bar');
  var stickerEditBar = document.getElementById('sticker-edit-bar');
  var btnAutoSparkles = document.getElementById('btn-auto-sparkles');
  var stickerCountEl = document.getElementById('sticker-count');
  var btnClearStickers = document.getElementById('btn-clear-stickers');
  var stickerSizeSlider = document.getElementById('sticker-size-slider');
  var btnDeleteSticker = document.getElementById('btn-delete-sticker');
  var btnDeselectSticker = document.getElementById('btn-deselect-sticker');

  // Full Spectrum Custom Color Palette UI
  var palettePopover = document.getElementById('color-palette-popover');
  var btnClosePalette = document.getElementById('btn-close-palette');
  var btnConfirmPalette = document.getElementById('btn-confirm-palette');
  var cpSvWrap = document.getElementById('cp-sv-wrap');
  var cpSvCanvas = document.getElementById('cp-sv-canvas');
  var cpSvCursor = document.getElementById('cp-sv-cursor');
  var cpHueTrack = document.getElementById('cp-hue-track');
  var cpHueThumb = document.getElementById('cp-hue-thumb');
  var cpPreviewBox = document.getElementById('cp-preview-box');
  var cpHexText = document.getElementById('cp-hex-text');

  // Export Pose & Action UI
  var poseGroupEl = document.querySelector('[data-group="exportPose"]');
  var poseAngleBadge = document.getElementById('pose-angle-badge');
  var btnSavePng = document.getElementById('btn-save-png');
  var btnPostDynamic = document.getElementById('btn-post-dynamic');
  var btnDynamicSub = document.getElementById('btn-dynamic-sub');
  var btnPostPhoto = document.getElementById('btn-post-photo');
  var btnQuickClean = document.getElementById('btn-quick-clean');

  var progressOverlay = document.getElementById('progress-overlay');
  var progressTitle = document.getElementById('progress-title');
  var progressBar = document.getElementById('progress-bar');
  var progressText = document.getElementById('progress-text');
  var btnCancelExport = document.getElementById('btn-cancel-export');

  var resultModal = document.getElementById('result-modal');
  var resultTitle = document.getElementById('result-title');
  var resultBadge = document.getElementById('result-badge');
  var resultImg = document.getElementById('result-img');
  var resultNote = document.getElementById('result-note');
  var btnCloseResult = document.getElementById('btn-close-result');
  var btnConfirmSave = document.getElementById('btn-confirm-save');
  var toastEl = document.getElementById('toast');

  // -------------------------------------------------------------------------
  // Viewport Height & Host Capsule Avoidance
  // -------------------------------------------------------------------------

  function syncAppHeight() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 667;
    document.documentElement.style.setProperty('--app-height', vh + 'px');
  }

  function applyHostAvoidance() {
    if (window.xhs && window.xhs.miniTool) {
      document.documentElement.style.setProperty('--top-bar-offset', '44px');
    }
    window.XhsBridge.getWindowAvoidance().then(function (av) {
      if (!av) return;
      if (av.topButtonsBottom > 0) {
        var extraTop = Math.max(0, Math.round(av.topButtonsBottom - av.topSafe) + 6);
        document.documentElement.style.setProperty('--top-bar-offset', extraTop + 'px');
      }
      if (av.bottomSafe > 0) {
        document.documentElement.style.setProperty('--bottom-safe-offset', Math.round(av.bottomSafe) + 'px');
      }
    });
  }

  syncAppHeight();
  applyHostAvoidance();

  // -------------------------------------------------------------------------
  // State
  // -------------------------------------------------------------------------

  var state = {
    activeTab: 'style',
    pattern: 'silk_wave',
    foil: 'ice_silver',
    aspect: 'original',
    intensityKey: 'standard',

    // Sparkle zone & custom paint with pinch-zoom/pan
    zoneMode: 'full',         // 'full' | 'bg' | 'subject' | 'none' | 'custom'
    paintingMode: false,
    paintTool: 'brush',       // 'brush' | 'eraser'
    brushRadius: 0.08,
    paintingDown: false,
    lastPaintUV: null,
    strokeStartedAt: 0,
    paintZoom: 1.0,
    paintTargetZoom: 1.0,
    paintPanX: 0.0,
    paintPanY: 0.0,
    paintTargetPanX: 0.0,
    paintTargetPanY: 0.0,
    pinching: false,
    waitAllUp: false,

    // Unlimited 12-shape optical holographic stickers
    stickers: [],             // [{ u, v, kind, size, colorMode, rgb }]
    selectedStickerIdx: -1,
    draggingStickerIdx: -1,
    stickerColorMode: 2,      // 0=custom/preset RGB, 1=white, 2=rainbow
    stickerRgb: [0.40, 0.82, 1.0],
    autoSparkles: true,
    stickerPlaceSeq: 0,

    // Full Color Palette Popover state
    paletteOpen: false,
    cpH: 196,
    cpS: 0.60,
    cpV: 1.0,
    cpSnapshot: null,

    // Export pose & video quality preset
    exportPosePreset: 'front',
    videoQuality: '720p',

    // General interaction / lifecycle
    hasUserPhoto: false,
    cleanMode: false,
    exporting: false,
    cancelRequested: false,
    lowQuality: false,
    contextLost: false,
    rafId: 0,
    paused: false,
    slowFrameStreak: 0,

    // 3D orientation (degrees)
    curYaw: 0,
    curPitch: 8,
    curRoll: 0,
    curFloat: 0,
    lastPhase: 0.18,

    // Card rotation / pose drag
    draggingCard: false,
    dragStartX: 0,
    dragStartY: 0,
    dragBaseYaw: 0,
    dragBasePitch: 0,
    dragTargetYaw: 0,
    dragTargetPitch: 0,
    lastInteractTs: 0,
    hasInteracted: false,

    // Gyroscope target
    gyroYaw: 0,
    gyroPitch: 0,

    // Forge animation
    forgeStartTs: -1,

    // Source artwork & mask controller
    rawSource: null,
    analysis: null,
    maskCtrl: null,

    // Pending export PNG
    pendingPngDataUrl: ''
  };

  var toastTimer = null;
  function showToast(msg, durationMs) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, durationMs || 2200);
  }

  function showFallback(title, desc) {
    fallbackTitle.textContent = title;
    fallbackDesc.textContent = desc;
    fallbackEl.classList.remove('hidden');
  }

  function hideFallback() {
    fallbackEl.classList.add('hidden');
  }

  function syncZoomResetPill() {
    if (!btnResetZoom) return;
    var show = state.paintingMode && state.paintTargetZoom > 1.03 && !state.cleanMode;
    btnResetZoom.classList.toggle('hidden', !show);
    if (show && zoomResetLabel) {
      zoomResetLabel.textContent = state.paintTargetZoom.toFixed(1) + '× · 复位';
    }
  }

  function resetPaintTransform(instant) {
    state.paintTargetZoom = 1.0;
    state.paintTargetPanX = 0.0;
    state.paintTargetPanY = 0.0;
    if (instant) {
      state.paintZoom = 1.0;
      state.paintPanX = 0.0;
      state.paintPanY = 0.0;
    }
    syncZoomResetPill();
  }

  function syncEmptyUploadCta() {
    if (!btnEmptyUpload) return;
    var show = !state.hasUserPhoto && !state.paintingMode && !state.paletteOpen && !state.cleanMode;
    btnEmptyUpload.classList.toggle('hidden', !show);
  }

  function updateStageHint() {
    syncEmptyUploadCta();
    if (state.paletteOpen) {
      stageHint.classList.add('faded');
      return;
    }
    if (state.paintingMode) {
      if (state.paintTargetZoom > 1.03) {
        stageHint.textContent = '单指精细涂抹 · 双指可继续缩放或拖动画布';
      } else {
        stageHint.textContent = state.paintTool === 'eraser'
          ? '单指擦除不想闪的区域 · 双指张开可放大细节'
          : '单指涂抹闪光区 · 双指张开可放大卡面细节';
      }
      stageHint.classList.remove('faded');
      return;
    }
    if (!state.hasUserPhoto) {
      stageHint.textContent = '点卡片中央或左上角「换照片」开始制作';
      stageHint.classList.remove('faded');
      return;
    }
    if (state.activeTab === 'export') {
      stageHint.textContent = '单指拖动卡片自定义保存角度 · 默认正面朝前';
      stageHint.classList.remove('faded');
      return;
    }
    if (state.activeTab === 'sticker' && state.stickers.length > 0) {
      stageHint.textContent = '拖动卡面贴纸调整位置 · 点全色板可实时预览闪色';
      stageHint.classList.remove('faded');
      return;
    }
    if (state.hasInteracted) {
      stageHint.classList.add('faded');
    } else {
      stageHint.textContent = '轻拖把玩 3D 反光 · 点左上角换你的照片';
      stageHint.classList.remove('faded');
    }
  }

  // Initialize WebGL Engine
  var engine = null;
  try {
    engine = window.HoloEngine.create(canvas);
  } catch (err) {
    showFallback('当前设备暂不支持 3D 渲染', '未能初始化 WebGL 画布，请尝试升级小红书客户端或在其他设备体验。');
    return;
  }

  canvas.addEventListener('webglcontextlost', function (ev) {
    ev.preventDefault();
    state.contextLost = true;
    stopLoop();
    showFallback('3D 渲染已暂停', '系统回收了图形内存，点击或重新进入页面后可继续把玩。');
  }, false);

  canvas.addEventListener('webglcontextrestored', function () {
    try {
      engine = window.HoloEngine.create(canvas);
      if (state.rawSource) {
        applyArtworkSource(state.rawSource, false);
      }
      state.contextLost = false;
      hideFallback();
      startLoop();
    } catch (e) {
      showFallback('3D 渲染恢复失败', '请关闭并重新打开小工具以继续使用。');
    }
  }, false);

  function syncCanvasSize() {
    if (state.exporting || state.contextLost) return;
    var maxDpr = state.lowQuality ? 1.0 : 1.5;
    var maxPixels = state.lowQuality ? 1000000 : 2000000;
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    var rect = appEl.getBoundingClientRect();
    var w = Math.max(2, Math.round(rect.width * dpr));
    var h = Math.max(2, Math.round(rect.height * dpr));
    if (w * h > maxPixels) {
      var shrink = Math.sqrt(maxPixels / (w * h));
      w = Math.max(2, Math.round(w * shrink));
      h = Math.max(2, Math.round(h * shrink));
    }
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  window.addEventListener('resize', function () {
    syncAppHeight();
    syncCanvasSize();
  });
  syncCanvasSize();

  function applyArtworkSource(source, withForgePulse) {
    state.rawSource = source;
    var analysis = window.HoloAnalyzer.analyzeArtwork(source, state.aspect);
    var maskCtrl = window.HoloAnalyzer.createMaskController(analysis);

    var effectivePreset = state.zoneMode === 'custom' ? 'full' : state.zoneMode;
    if (state.zoneMode === 'custom') {
      state.zoneMode = 'full';
      setPaintingMode(false);
      syncZoneButtons();
    }
    maskCtrl.applyPreset(effectivePreset);

    state.analysis = analysis;
    state.maskCtrl = maskCtrl;
    engine.setArtwork(analysis, maskCtrl.getMaskCanvas());

    if (withForgePulse) {
      state.forgeStartTs = performance.now();
      window.XhsBridge.vibrateLight();
    }
  }

  // Start with a clean blank holographic card waiting for the user's photo
  applyArtworkSource(window.HoloAnalyzer.createBlankCardCanvas(), false);
  updateStageHint();

  // -------------------------------------------------------------------------
  // Export Pose Helpers
  // -------------------------------------------------------------------------

  function syncPoseButtons(activeKey) {
    if (!poseGroupEl) return;
    var segs = poseGroupEl.querySelectorAll('.seg');
    for (var i = 0; i < segs.length; i++) {
      segs[i].classList.toggle('active', segs[i].getAttribute('data-pose') === activeKey);
    }
  }

  function updatePoseReadout() {
    if (!poseAngleBadge) return;
    var y = Math.round(state.dragTargetYaw);
    var p = Math.round(state.dragTargetPitch);
    if (Math.abs(y) <= 1 && Math.abs(p) <= 1) {
      poseAngleBadge.textContent = '正面 0° · 拖卡调角度';
      return;
    }
    var hText = y < -1 ? ('左' + Math.abs(y) + '°') : (y > 1 ? ('右' + y + '°') : '正中');
    var vText = p > 1 ? ('仰' + p + '°') : (p < -1 ? ('俯' + Math.abs(p) + '°') : '');
    poseAngleBadge.textContent = vText ? (hText + ' ' + vText) : hText;
  }

  function setExportPose(poseKey, yaw, pitch) {
    state.exportPosePreset = poseKey;
    state.dragTargetYaw = clamp(yaw, -24.0, 24.0);
    state.dragTargetPitch = clamp(pitch, -17.0, 17.0);
    syncPoseButtons(poseKey);
    updatePoseReadout();
  }

  if (poseGroupEl) {
    poseGroupEl.addEventListener('click', function (ev) {
      var target = ev.target;
      while (target && target !== poseGroupEl && !target.classList.contains('seg')) {
        target = target.parentNode;
      }
      if (!target || target === poseGroupEl) return;
      var poseKey = target.getAttribute('data-pose') || 'front';
      var yaw = parseFloat(target.getAttribute('data-yaw')) || 0;
      var pitch = parseFloat(target.getAttribute('data-pitch')) || 0;
      setExportPose(poseKey, yaw, pitch);
      window.XhsBridge.vibrateLight();
    });
  }

  // -------------------------------------------------------------------------
  // Workbench Tab Navigation
  // -------------------------------------------------------------------------

  function switchTab(tabName) {
    if (state.activeTab === tabName) return;
    state.activeTab = tabName;

    if (state.paletteOpen) {
      closeColorPalette(false);
    }
    if (tabName !== 'zone' && state.paintingMode) {
      setPaintingMode(false);
    }
    if (tabName !== 'sticker' && state.selectedStickerIdx !== -1) {
      selectSticker(-1);
    }
    if (tabName === 'export') {
      setExportPose('front', 0, 0);
    }

    for (var key in panelMap) {
      if (panelMap.hasOwnProperty(key)) {
        panelMap[key].classList.toggle('hidden', key !== tabName);
        panelMap[key].classList.toggle('active', key === tabName);
      }
    }
    for (var i = 0; i < navTabs.length; i++) {
      var isAct = navTabs[i].getAttribute('data-tab') === tabName;
      navTabs[i].classList.toggle('active', isAct);
      navTabs[i].setAttribute('aria-selected', isAct ? 'true' : 'false');
    }
    updateStageHint();
    window.XhsBridge.vibrateLight();
  }

  for (var tIdx = 0; tIdx < navTabs.length; tIdx++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    })(navTabs[tIdx]);
  }

  // -------------------------------------------------------------------------
  // Tab 1: Style Controls (Pattern / Foil / Aspect / Intensity)
  // -------------------------------------------------------------------------

  function bindRadioGroup(groupName, itemSelector, onChange) {
    var groupEl = document.querySelector('[data-group="' + groupName + '"]');
    if (!groupEl) return;
    groupEl.addEventListener('click', function (ev) {
      var target = ev.target;
      while (target && target !== groupEl && !target.matches(itemSelector)) {
        target = target.parentNode;
      }
      if (!target || target === groupEl) return;
      var val = target.getAttribute('data-value');
      var all = groupEl.querySelectorAll(itemSelector);
      for (var i = 0; i < all.length; i++) {
        all[i].classList.toggle('active', all[i] === target);
      }
      onChange(val);
      window.XhsBridge.vibrateLight();
    });
  }

  bindRadioGroup('pattern', '.vcard', function (val) {
    state.pattern = val;
  });

  bindRadioGroup('foil', '.vcard', function (val) {
    state.foil = val;
  });

  bindRadioGroup('aspect', '.seg', function (val) {
    if (state.aspect !== val) {
      state.aspect = val;
      if (state.rawSource) {
        applyArtworkSource(state.rawSource, false);
      }
    }
  });

  bindRadioGroup('intensity', '.seg', function (val) {
    state.intensityKey = val;
  });

  bindRadioGroup('videoQuality', '.seg', function (val) {
    state.videoQuality = val === '1080p' ? '1080p' : '720p';
    var preset = VIDEO_PRESETS[state.videoQuality] || VIDEO_PRESETS['720p'];
    if (btnDynamicSub) {
      btnDynamicSub.textContent = preset.subText;
    }
  });

  // -------------------------------------------------------------------------
  // Tab 2: Sparkle Zone (5 Modes) & Pinch-Zoom Brush/Eraser Custom Paint
  // -------------------------------------------------------------------------

  function syncBrushDot() {
    if (!brushPreviewDot) return;
    var norm = clamp((state.brushRadius - 0.03) / (0.16 - 0.03), 0, 1);
    var px = Math.round(6 + norm * 11);
    brushPreviewDot.style.width = px + 'px';
    brushPreviewDot.style.height = px + 'px';
  }
  syncBrushDot();

  function syncZoneButtons() {
    var btns = document.querySelectorAll('[data-group="zoneMode"] .zbtn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-value') === state.zoneMode);
    }
    zoneTipText.textContent = ZONE_TIPS[state.zoneMode] || ZONE_TIPS.full;
  }

  function setPaintingMode(enabled) {
    state.paintingMode = enabled;
    appEl.classList.toggle('paint-mode', enabled);
    zoneTipBar.classList.toggle('hidden', enabled);
    paintToolsBar.classList.toggle('hidden', !enabled);
    if (!enabled) {
      resetPaintTransform(false);
    } else {
      syncZoomResetPill();
    }
    updateStageHint();
  }

  bindRadioGroup('zoneMode', '.zbtn', function (val) {
    state.zoneMode = val;
    if (val === 'custom') {
      setPaintingMode(true);
      showToast('已进入涂抹模式：单指涂抹，双指捏合可缩放画布', 2400);
    } else {
      setPaintingMode(false);
      if (state.maskCtrl) {
        state.maskCtrl.applyPreset(val);
        engine.updateMaskTexture(state.maskCtrl.getMaskCanvas());
      }
      if (val === 'bg' && state.analysis && !state.analysis.detectedCleanBg) {
        showToast('复杂背景已柔和区分，可点「自定义」双指放大精修', 2200);
      }
    }
    syncZoneButtons();
  });

  bindRadioGroup('paintTool', '.ptool', function (val) {
    state.paintTool = val;
    updateStageHint();
  });

  if (brushSizeSlider) {
    brushSizeSlider.addEventListener('input', function () {
      state.brushRadius = clamp(parseFloat(brushSizeSlider.value) || 0.08, 0.03, 0.16);
      syncBrushDot();
    });
  }

  if (btnResetZoom) {
    btnResetZoom.addEventListener('click', function () {
      resetPaintTransform(false);
      updateStageHint();
      window.XhsBridge.vibrateLight();
    });
  }

  if (btnMaskFill) {
    btnMaskFill.addEventListener('click', function () {
      if (!state.maskCtrl) return;
      state.maskCtrl.fillAll();
      engine.updateMaskTexture(state.maskCtrl.getMaskCanvas());
      window.XhsBridge.vibrateLight();
      showToast('已全图涂满，可切换橡皮擦去不想闪的地方', 1800);
    });
  }

  btnMaskClear.addEventListener('click', function () {
    if (!state.maskCtrl) return;
    state.maskCtrl.clearAll();
    engine.updateMaskTexture(state.maskCtrl.getMaskCanvas());
    window.XhsBridge.vibrateLight();
    showToast('已清空闪区，现在可用画笔自由涂抹想闪的地方', 1800);
  });

  btnMaskUndo.addEventListener('click', function () {
    if (!state.maskCtrl) return;
    if (state.maskCtrl.undo()) {
      engine.updateMaskTexture(state.maskCtrl.getMaskCanvas());
      window.XhsBridge.vibrateLight();
    } else {
      showToast('没有可撤销的笔触');
    }
  });

  btnMaskDone.addEventListener('click', function () {
    setPaintingMode(false);
    syncZoneButtons();
    window.XhsBridge.vibrateLight();
    showToast('自定义闪区已生效，轻拖卡片看 3D 反光');
  });

  // -------------------------------------------------------------------------
  // Tab 3: Unlimited 12 Optical Light-Art Stickers + Full Spectrum Color Palette
  // -------------------------------------------------------------------------

  function syncColorBarUi(cMode, rgb) {
    if (!stickerColorBar) return;
    var chips = stickerColorBar.querySelectorAll('.cchip, .cdot');
    var hex = rgb ? rgb01ToHex(rgb).toLowerCase() : '';
    var matchedPreset = false;

    for (var i = 0; i < chips.length; i++) {
      var el = chips[i];
      var cm = el.getAttribute('data-cmode');
      var isAct = false;
      if (cm === 'white') {
        isAct = cMode === 1;
      } else if (cm === 'rainbow') {
        isAct = cMode === 2;
      } else if (cm === 'preset') {
        var ph = (el.getAttribute('data-hex') || '').toLowerCase();
        if (cMode === 0 && ph === hex) {
          isAct = true;
          matchedPreset = true;
        }
      }
      el.classList.toggle('active', isAct);
    }

    if (btnOpenPalette) {
      var isCustomHex = cMode === 0 && !matchedPreset;
      btnOpenPalette.classList.toggle('active', isCustomHex);
      if (customSwatchDot) {
        if (isCustomHex) {
          customSwatchDot.style.background = hex;
        } else {
          customSwatchDot.style.background = 'linear-gradient(135deg, #ff7ab8 0%, #ffd059 35%, #66e6ff 70%, #b985ff 100%)';
        }
      }
    }
  }

  function applyColorChoice(cMode, rgb) {
    state.stickerColorMode = cMode;
    if (rgb) {
      state.stickerRgb = [rgb[0], rgb[1], rgb[2]];
    }
    if (state.selectedStickerIdx >= 0 && state.selectedStickerIdx < state.stickers.length) {
      var sel = state.stickers[state.selectedStickerIdx];
      sel.colorMode = cMode;
      sel.rgb = [state.stickerRgb[0], state.stickerRgb[1], state.stickerRgb[2]];
    }
    syncColorBarUi(cMode, state.stickerRgb);
  }

  if (stickerColorBar) {
    stickerColorBar.addEventListener('click', function (ev) {
      var target = ev.target;
      while (target && target !== stickerColorBar && !target.hasAttribute('data-cmode')) {
        target = target.parentNode;
      }
      if (!target || target === stickerColorBar) return;
      var cm = target.getAttribute('data-cmode');
      if (cm === 'white') {
        applyColorChoice(1, [1.0, 1.0, 1.0]);
      } else if (cm === 'rainbow') {
        applyColorChoice(2, state.stickerRgb);
      } else if (cm === 'preset') {
        var hex = target.getAttribute('data-hex') || '#66d2ff';
        applyColorChoice(0, hexToRgb01(hex));
      }
      window.XhsBridge.vibrateLight();
    });
  }

  // --- Full Spectrum HSV Custom Color Palette Logic ---

  var cpCtx = cpSvCanvas ? cpSvCanvas.getContext('2d') : null;

  function renderSvCanvas(hDeg) {
    if (!cpCtx || !cpSvCanvas) return;
    var w = cpSvCanvas.width;
    var h = cpSvCanvas.height;
    var pureRgb = hsvToRgb01(hDeg, 1, 1);
    var pureHex = rgb01ToHex(pureRgb);

    cpCtx.fillStyle = pureHex;
    cpCtx.fillRect(0, 0, w, h);

    var whiteGrad = cpCtx.createLinearGradient(0, 0, w, 0);
    whiteGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    whiteGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    cpCtx.fillStyle = whiteGrad;
    cpCtx.fillRect(0, 0, w, h);

    var blackGrad = cpCtx.createLinearGradient(0, 0, 0, h);
    blackGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    blackGrad.addColorStop(1, 'rgba(0, 0, 0, 1)');
    cpCtx.fillStyle = blackGrad;
    cpCtx.fillRect(0, 0, w, h);
  }

  function syncPaletteUi(applyLive) {
    var rgb = hsvToRgb01(state.cpH, state.cpS, state.cpV);
    var hex = rgb01ToHex(rgb).toUpperCase();

    if (cpSvCursor) {
      cpSvCursor.style.left = (state.cpS * 100).toFixed(2) + '%';
      cpSvCursor.style.top = ((1 - state.cpV) * 100).toFixed(2) + '%';
      cpSvCursor.style.backgroundColor = hex;
    }
    if (cpHueThumb) {
      cpHueThumb.style.left = clamp((state.cpH / 360) * 100, 0, 100).toFixed(2) + '%';
    }
    if (cpHueTrack) {
      cpHueTrack.setAttribute('aria-valuenow', String(Math.round(state.cpH)));
    }
    if (cpPreviewBox) {
      cpPreviewBox.style.background = hex;
    }
    if (cpHexText) {
      cpHexText.textContent = hex;
    }
    if (applyLive) {
      applyColorChoice(0, rgb);
    }
  }

  function openColorPalette() {
    if (!palettePopover) return;
    // Save snapshot so closing via X cleanly restores previous selection
    state.cpSnapshot = {
      mode: state.stickerColorMode,
      rgb: [state.stickerRgb[0], state.stickerRgb[1], state.stickerRgb[2]],
      selIdx: state.selectedStickerIdx,
      selMode: state.selectedStickerIdx >= 0 ? state.stickers[state.selectedStickerIdx].colorMode : null,
      selRgb: state.selectedStickerIdx >= 0 ? state.stickers[state.selectedStickerIdx].rgb.slice() : null
    };

    var initRgb = state.stickerColorMode === 0 ? state.stickerRgb : [0.22, 0.85, 0.78];
    if (state.selectedStickerIdx >= 0 && state.stickers[state.selectedStickerIdx].colorMode === 0) {
      initRgb = state.stickers[state.selectedStickerIdx].rgb;
    }
    var hsv = rgb01ToHsv(initRgb);
    state.cpH = hsv[0];
    state.cpS = hsv[1] < 0.05 ? 0.65 : hsv[1];
    state.cpV = hsv[2] < 0.15 ? 0.90 : hsv[2];

    renderSvCanvas(state.cpH);
    syncPaletteUi(true);
    state.paletteOpen = true;
    palettePopover.classList.remove('hidden');
    updateStageHint();
    window.XhsBridge.vibrateLight();
  }

  function closeColorPalette(commit) {
    if (!palettePopover || !state.paletteOpen) return;
    state.paletteOpen = false;
    palettePopover.classList.add('hidden');
    if (!commit && state.cpSnapshot) {
      state.stickerColorMode = state.cpSnapshot.mode;
      state.stickerRgb = state.cpSnapshot.rgb;
      if (
        state.cpSnapshot.selIdx >= 0 &&
        state.cpSnapshot.selIdx < state.stickers.length &&
        state.cpSnapshot.selMode !== null
      ) {
        state.stickers[state.cpSnapshot.selIdx].colorMode = state.cpSnapshot.selMode;
        state.stickers[state.cpSnapshot.selIdx].rgb = state.cpSnapshot.selRgb;
      }
      updateStickerUi();
    } else if (commit) {
      var finalRgb = hsvToRgb01(state.cpH, state.cpS, state.cpV);
      applyColorChoice(0, finalRgb);
      window.XhsBridge.vibrateLight();
    }
    state.cpSnapshot = null;
    updateStageHint();
  }

  function bindSurfaceDrag(el, onPoint) {
    if (!el) return;
    var active = false;
    function emit(clientX, clientY) {
      var rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      var nx = clamp((clientX - rect.left) / rect.width, 0, 1);
      var ny = clamp((clientY - rect.top) / rect.height, 0, 1);
      onPoint(nx, ny);
    }
    if (typeof window.PointerEvent !== 'undefined') {
      el.addEventListener('pointerdown', function (ev) {
        active = true;
        if (el.setPointerCapture) {
          try { el.setPointerCapture(ev.pointerId); } catch (e) {}
        }
        emit(ev.clientX, ev.clientY);
      });
      el.addEventListener('pointermove', function (ev) {
        if (active) emit(ev.clientX, ev.clientY);
      });
      var stopP = function () { active = false; };
      el.addEventListener('pointerup', stopP);
      el.addEventListener('pointercancel', stopP);
    } else {
      el.addEventListener('touchstart', function (ev) {
        active = true;
        if (ev.touches.length > 0) emit(ev.touches[0].clientX, ev.touches[0].clientY);
      }, { passive: true });
      el.addEventListener('touchmove', function (ev) {
        if (active && ev.touches.length > 0) emit(ev.touches[0].clientX, ev.touches[0].clientY);
      }, { passive: true });
      el.addEventListener('touchend', function () { active = false; }, { passive: true });
      el.addEventListener('mousedown', function (ev) { active = true; emit(ev.clientX, ev.clientY); });
      window.addEventListener('mousemove', function (ev) { if (active) emit(ev.clientX, ev.clientY); });
      window.addEventListener('mouseup', function () { active = false; });
    }
  }

  bindSurfaceDrag(cpSvWrap, function (nx, ny) {
    state.cpS = nx;
    state.cpV = 1.0 - ny;
    syncPaletteUi(true);
  });

  bindSurfaceDrag(cpHueTrack, function (nx) {
    state.cpH = nx * 360;
    renderSvCanvas(state.cpH);
    syncPaletteUi(true);
  });

  if (btnOpenPalette) {
    btnOpenPalette.addEventListener('click', openColorPalette);
  }
  if (btnClosePalette) {
    btnClosePalette.addEventListener('click', function () { closeColorPalette(false); });
  }
  if (btnConfirmPalette) {
    btnConfirmPalette.addEventListener('click', function () { closeColorPalette(true); });
  }

  function updateStickerUi() {
    var hasSel = state.selectedStickerIdx >= 0 && state.selectedStickerIdx < state.stickers.length;
    stickerGlobalBar.classList.toggle('hidden', hasSel);
    stickerEditBar.classList.toggle('hidden', !hasSel);
    if (hasSel) {
      var st = state.stickers[state.selectedStickerIdx];
      stickerSizeSlider.value = String(st.size);
      syncColorBarUi(st.colorMode, st.rgb);
    } else {
      syncColorBarUi(state.stickerColorMode, state.stickerRgb);
    }
    stickerCountEl.textContent = state.stickers.length > 0
      ? ('已贴 ' + state.stickers.length + ' 个 · 拖拽卡面可移动')
      : '左右滑动选 12 款 · 不限数量随心贴';
    updateStageHint();
  }

  function selectSticker(idx) {
    state.selectedStickerIdx = idx;
    updateStickerUi();
  }

  function nextStickerPosition() {
    var seq = state.stickerPlaceSeq++;
    if (seq < STICKER_SLOTS.length) {
      return STICKER_SLOTS[seq];
    }
    // Golden-angle spiral distribution for unlimited stickers so extras never pile on one pixel
    var k = seq - STICKER_SLOTS.length + 1;
    var angle = k * 2.3999632;
    var rad = 0.14 + 0.28 * ((k % 7) / 6.0);
    return [
      clamp(0.5 + Math.cos(angle) * rad, 0.12, 0.88),
      clamp(0.5 + Math.sin(angle) * rad, 0.12, 0.88)
    ];
  }

  stickerTray.addEventListener('click', function (ev) {
    var target = ev.target;
    while (target && target !== stickerTray && !target.classList.contains('st-btn')) {
      target = target.parentNode;
    }
    if (!target || target === stickerTray) return;

    var kind = parseInt(target.getAttribute('data-kind'), 10);
    if (isNaN(kind)) kind = 0;
    var slot = nextStickerPosition();

    state.stickers.push({
      u: slot[0],
      v: slot[1],
      kind: kind,
      size: 1.08,
      colorMode: state.stickerColorMode,
      rgb: [state.stickerRgb[0], state.stickerRgb[1], state.stickerRgb[2]]
    });
    selectSticker(state.stickers.length - 1);
    window.XhsBridge.vibrateLight();
    if (state.stickers.length <= 2) {
      showToast('已贴上卡片，拖动摆放并可点全色板换闪色', 1600);
    }
  });

  stickerSizeSlider.addEventListener('input', function () {
    if (state.selectedStickerIdx >= 0 && state.selectedStickerIdx < state.stickers.length) {
      state.stickers[state.selectedStickerIdx].size = parseFloat(stickerSizeSlider.value) || 1.0;
    }
  });

  btnDeleteSticker.addEventListener('click', function () {
    if (state.selectedStickerIdx >= 0 && state.selectedStickerIdx < state.stickers.length) {
      state.stickers.splice(state.selectedStickerIdx, 1);
      selectSticker(-1);
      window.XhsBridge.vibrateLight();
    }
  });

  btnDeselectSticker.addEventListener('click', function () {
    selectSticker(-1);
  });

  btnClearStickers.addEventListener('click', function () {
    if (state.stickers.length === 0) {
      showToast('当前没有自定义贴纸');
      return;
    }
    state.stickers = [];
    selectSticker(-1);
    window.XhsBridge.vibrateLight();
    showToast('已清空自定义贴纸');
  });

  btnAutoSparkles.addEventListener('click', function () {
    state.autoSparkles = !state.autoSparkles;
    btnAutoSparkles.classList.toggle('active', state.autoSparkles);
    btnAutoSparkles.setAttribute('aria-pressed', state.autoSparkles ? 'true' : 'false');
    btnAutoSparkles.textContent = state.autoSparkles ? '自动星芒：开' : '自动星芒：关';
    window.XhsBridge.vibrateLight();
  });

  // -------------------------------------------------------------------------
  // Gyroscope & Clean Screen-Record Mode
  // -------------------------------------------------------------------------

  var gyro = window.XhsBridge.createGyroController(function (yawDeg, pitchDeg) {
    state.gyroYaw = yawDeg;
    state.gyroPitch = pitchDeg;
  });

  function updateGyroUi() {
    var on = gyro.isActive();
    btnGyro.classList.toggle('active', on);
    btnGyro.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  btnGyro.addEventListener('click', function () {
    if (gyro.isActive()) {
      gyro.stop().then(function () {
        updateGyroUi();
        showToast('已关闭陀螺仪');
      });
      return;
    }
    gyro.start().then(function (res) {
      updateGyroUi();
      if (res.ok) {
        if (state.paintingMode) setPaintingMode(false);
        window.XhsBridge.vibrateLight();
        showToast('陀螺仪已开启，轻晃手机看全息反光');
      } else {
        showToast(res.reason || '当前环境暂不支持陀螺仪');
      }
    });
  });

  function setCleanMode(enabled) {
    if (enabled && state.paletteOpen) {
      closeColorPalette(true);
    }
    if (enabled && state.paintingMode) {
      setPaintingMode(false);
    }
    if (enabled && state.selectedStickerIdx !== -1) {
      selectSticker(-1);
    }
    state.cleanMode = enabled;
    appEl.classList.toggle('clean-mode', enabled);
    btnClean.classList.toggle('active', enabled);
    btnClean.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btnExitClean.classList.toggle('hidden', !enabled);
    syncZoomResetPill();
    syncEmptyUploadCta();
    if (enabled) {
      showToast('纯净录屏模式，点右下角可恢复界面', 1800);
    }
  }

  btnClean.addEventListener('click', function () {
    window.XhsBridge.vibrateLight();
    setCleanMode(!state.cleanMode);
  });

  btnQuickClean.addEventListener('click', function () {
    window.XhsBridge.vibrateLight();
    setCleanMode(true);
  });

  btnExitClean.addEventListener('click', function () {
    setCleanMode(false);
  });

  // -------------------------------------------------------------------------
  // Photo Upload (URL.createObjectURL + immediate revoke)
  // -------------------------------------------------------------------------

  btnUpload.addEventListener('click', function () {
    fileInput.value = '';
    fileInput.click();
  });

  if (btnEmptyUpload) {
    btnEmptyUpload.addEventListener('click', function () {
      fileInput.value = '';
      fileInput.click();
    });
  }

  fileInput.addEventListener('change', function () {
    var file = fileInput.files && fileInput.files[0];
    if (!file) return;
    if (file.type && file.type.indexOf('image/') !== 0) {
      showToast('请选择图片文件（暂不支持视频）');
      return;
    }

    function finishLoad(img) {
      state.hasUserPhoto = true;
      applyArtworkSource(img, true);
      state.hasInteracted = true;
      updateStageHint();
      showToast('全息镀膜完成 · 去「闪区」可抠背景或涂抹闪区');
    }

    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      var objUrl = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(objUrl);
        finishLoad(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(objUrl);
        showToast('图片读取失败，请换一张照片试试');
      };
      img.src = objUrl;
    } else {
      var reader = new FileReader();
      reader.onload = function () {
        var img2 = new Image();
        img2.onload = function () { finishLoad(img2); };
        img2.onerror = function () { showToast('图片读取失败，请换一张照片试试'); };
        img2.src = reader.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // -------------------------------------------------------------------------
  // Unified Multi-Touch Stage Gestures:
  //   - In Custom Paint Mode:
  //       * 2 fingers: Pinch-to-Zoom (1.0x~3.5x) + Pan anchored at midpoint
  //       * 1 finger: Brush / Eraser painting (auto-cancels accidental <100ms dot on pinch)
  //   - Outside Paint Mode:
  //       * Hit-test placed stickers for direct drag (except in Export pose tab)
  //       * Single-finger 3D card orbit / custom export pose drag
  // -------------------------------------------------------------------------

  var activePointers = {};
  var pinchStart = null;
  var smoothCenterY = 0.398;

  function getPointerList() {
    var list = [];
    for (var id in activePointers) {
      if (activePointers.hasOwnProperty(id)) {
        list.push(activePointers[id]);
      }
    }
    return list;
  }

  function applyPaintZoomAt(nextZoom, anchorX, anchorY, curMidX, curMidY, baseZoom, basePanX, basePanY) {
    var rect = appEl.getBoundingClientRect();
    var rw = Math.max(1, rect.width);
    var rh = Math.max(1, rect.height);
    var clampedZoom = clamp(nextZoom, 1.0, 3.5);
    var oldCenterX = 0.5 + basePanX;
    var oldCenterY = smoothCenterY + basePanY;
    var startMx = (anchorX - rect.left) / rw;
    var startMy = (anchorY - rect.top) / rh;
    var curMx = (curMidX - rect.left) / rw;
    var curMy = (curMidY - rect.top) / rh;
    var scale = clampedZoom / Math.max(1.0, baseZoom);
    var maxPan = Math.max(0.0, (clampedZoom - 1.0) * 0.44);
    var nextPanX = clamp(curMx + (oldCenterX - startMx) * scale - 0.5, -maxPan, maxPan);
    var nextPanY = clamp(curMy + (oldCenterY - startMy) * scale - smoothCenterY, -maxPan, maxPan);

    state.paintZoom = state.paintTargetZoom = clampedZoom;
    state.paintPanX = state.paintTargetPanX = nextPanX;
    state.paintPanY = state.paintTargetPanY = nextPanY;
    syncZoomResetPill();
    updateStageHint();
  }

  function beginPinchGesture(p1, p2) {
    // Undo any accidental single-finger brush tap that happened just as the 2nd finger touched down
    if (state.paintingDown && state.maskCtrl && (performance.now() - state.strokeStartedAt) < 120) {
      if (state.maskCtrl.undo()) {
        engine.updateMaskTexture(state.maskCtrl.getMaskCanvas());
      }
    }
    state.paintingDown = false;
    state.lastPaintUV = null;
    state.pinching = true;
    state.waitAllUp = true;

    pinchStart = {
      dist: Math.max(12, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
      midX: (p1.x + p2.x) * 0.5,
      midY: (p1.y + p2.y) * 0.5,
      zoom: state.paintZoom,
      panX: state.paintPanX,
      panY: state.paintPanY
    };
  }

  function findStickerHit(uv) {
    if (!uv || !uv.inside || state.stickers.length === 0) return -1;
    var bestIdx = -1;
    var bestDist = 0.095;
    for (var i = state.stickers.length - 1; i >= 0; i--) {
      var s = state.stickers[i];
      var d = Math.hypot(uv.u - s.u, uv.v - s.v);
      var hitR = Math.max(0.075, 0.068 * (s.size || 1.0));
      if (d <= hitR && d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  function handlePointerDown(id, clientX, clientY) {
    if (state.exporting || state.contextLost) return;
    state.hasInteracted = true;
    activePointers[id] = { x: clientX, y: clientY };
    var ptrs = getPointerList();

    // 1. Custom Paint Mode: 2-finger pinch-zoom & pan OR 1-finger brush/eraser
    if (state.paintingMode && state.maskCtrl) {
      if (ptrs.length >= 2) {
        beginPinchGesture(ptrs[0], ptrs[1]);
        return;
      }
      if (state.waitAllUp) return;

      var uv = engine.screenToCardUV(clientX, clientY);
      if (uv && uv.inside) {
        state.paintingDown = true;
        state.strokeStartedAt = performance.now();
        state.lastPaintUV = uv;
        state.maskCtrl.beginStroke();
        state.maskCtrl.paintStroke(
          uv.u, uv.v, uv.u, uv.v,
          state.brushRadius,
          state.paintTool === 'eraser'
        );
        engine.updateMaskTexture(state.maskCtrl.getMaskCanvas());
      }
      return;
    }

    if (ptrs.length > 1) return;

    // 2. Hit-test placed stickers for direct drag on card (disabled in Export pose tab)
    if (state.activeTab !== 'export' && !state.cleanMode) {
      var uvHit = engine.screenToCardUV(clientX, clientY);
      var stIdx = findStickerHit(uvHit);
      if (stIdx !== -1) {
        state.draggingStickerIdx = stIdx;
        if (state.activeTab === 'sticker') {
          selectSticker(stIdx);
        }
        window.XhsBridge.vibrateLight();
        return;
      }
      if (state.activeTab === 'sticker' && state.selectedStickerIdx !== -1) {
        selectSticker(-1);
      }
    }

    // 3. 3D card orbital drag / custom export pose drag
    state.draggingCard = true;
    state.dragStartX = clientX;
    state.dragStartY = clientY;
    state.dragBaseYaw = state.curYaw;
    state.dragBasePitch = state.curPitch;
    state.dragTargetYaw = state.curYaw;
    state.dragTargetPitch = state.curPitch;
    state.lastInteractTs = performance.now();
    updateStageHint();
  }

  function handlePointerMove(id, clientX, clientY) {
    if (activePointers.hasOwnProperty(id)) {
      activePointers[id].x = clientX;
      activePointers[id].y = clientY;
    }

    if (state.paintingMode && state.pinching && pinchStart) {
      var ptrs = getPointerList();
      if (ptrs.length >= 2) {
        var curDist = Math.max(12, Math.hypot(ptrs[1].x - ptrs[0].x, ptrs[1].y - ptrs[0].y));
        var curMidX = (ptrs[0].x + ptrs[1].x) * 0.5;
        var curMidY = (ptrs[0].y + ptrs[1].y) * 0.5;
        var nextZoom = pinchStart.zoom * (curDist / pinchStart.dist);
        applyPaintZoomAt(
          nextZoom,
          pinchStart.midX, pinchStart.midY,
          curMidX, curMidY,
          pinchStart.zoom, pinchStart.panX, pinchStart.panY
        );
      }
      return;
    }

    if (state.paintingDown && state.maskCtrl) {
      var uv = engine.screenToCardUV(clientX, clientY);
      if (uv && uv.inside) {
        var prev = state.lastPaintUV || uv;
        state.maskCtrl.paintStroke(
          prev.u, prev.v, uv.u, uv.v,
          state.brushRadius,
          state.paintTool === 'eraser'
        );
        engine.updateMaskTexture(state.maskCtrl.getMaskCanvas());
        state.lastPaintUV = uv;
      }
      return;
    }

    if (state.draggingStickerIdx !== -1 && state.draggingStickerIdx < state.stickers.length) {
      var uvDrag = engine.screenToCardUV(clientX, clientY);
      if (uvDrag) {
        state.stickers[state.draggingStickerIdx].u = clamp(uvDrag.u, 0.05, 0.95);
        state.stickers[state.draggingStickerIdx].v = clamp(uvDrag.v, 0.05, 0.95);
      }
      return;
    }

    if (state.draggingCard) {
      var rect = appEl.getBoundingClientRect();
      var span = Math.max(260, Math.min(rect.width, rect.height));
      var dx = (clientX - state.dragStartX) / span;
      var dy = (clientY - state.dragStartY) / span;
      state.dragTargetYaw = clamp(state.dragBaseYaw + dx * 52.0, -24.0, 24.0);
      state.dragTargetPitch = clamp(state.dragBasePitch - dy * 38.0, -17.0, 17.0);
      state.lastInteractTs = performance.now();
      if (state.activeTab === 'export' && !state.cleanMode) {
        state.exportPosePreset = 'custom';
        syncPoseButtons('custom');
        updatePoseReadout();
      }
    }
  }

  function handlePointerUp(id) {
    if (activePointers.hasOwnProperty(id)) {
      delete activePointers[id];
    }
    var remaining = getPointerList();

    if (remaining.length < 2) {
      state.pinching = false;
      pinchStart = null;
    }
    if (remaining.length === 0) {
      state.waitAllUp = false;
    }

    state.paintingDown = false;
    state.lastPaintUV = null;
    state.draggingStickerIdx = -1;
    if (state.draggingCard) {
      state.draggingCard = false;
      state.lastInteractTs = performance.now();
    }
  }

  if (typeof window.PointerEvent !== 'undefined') {
    canvas.addEventListener('pointerdown', function (ev) {
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
      }
      handlePointerDown(String(ev.pointerId), ev.clientX, ev.clientY);
    });
    canvas.addEventListener('pointermove', function (ev) {
      if (activePointers.hasOwnProperty(String(ev.pointerId))) {
        handlePointerMove(String(ev.pointerId), ev.clientX, ev.clientY);
      }
    });
    canvas.addEventListener('pointerup', function (ev) { handlePointerUp(String(ev.pointerId)); });
    canvas.addEventListener('pointercancel', function (ev) { handlePointerUp(String(ev.pointerId)); });
  } else {
    canvas.addEventListener('touchstart', function (ev) {
      for (var i = 0; i < ev.changedTouches.length; i++) {
        var t = ev.changedTouches[i];
        handlePointerDown('t' + t.identifier, t.clientX, t.clientY);
      }
    }, { passive: true });
    canvas.addEventListener('touchmove', function (ev) {
      for (var i = 0; i < ev.changedTouches.length; i++) {
        var t = ev.changedTouches[i];
        handlePointerMove('t' + t.identifier, t.clientX, t.clientY);
      }
    }, { passive: true });
    canvas.addEventListener('touchend', function (ev) {
      for (var i = 0; i < ev.changedTouches.length; i++) {
        handlePointerUp('t' + ev.changedTouches[i].identifier);
      }
    }, { passive: true });
    canvas.addEventListener('touchcancel', function (ev) {
      for (var i = 0; i < ev.changedTouches.length; i++) {
        handlePointerUp('t' + ev.changedTouches[i].identifier);
      }
    }, { passive: true });
    canvas.addEventListener('mousedown', function (ev) { handlePointerDown('mouse', ev.clientX, ev.clientY); });
    window.addEventListener('mousemove', function (ev) {
      if (activePointers.hasOwnProperty('mouse')) handlePointerMove('mouse', ev.clientX, ev.clientY);
    });
    window.addEventListener('mouseup', function () { handlePointerUp('mouse'); });
  }

  // Desktop / Simulator mouse-wheel zoom helper in Custom Paint Mode
  canvas.addEventListener('wheel', function (ev) {
    if (!state.paintingMode || state.exporting) return;
    ev.preventDefault();
    var factor = ev.deltaY < 0 ? 1.15 : (1.0 / 1.15);
    applyPaintZoomAt(
      state.paintZoom * factor,
      ev.clientX, ev.clientY,
      ev.clientX, ev.clientY,
      state.paintZoom, state.paintPanX, state.paintPanY
    );
  }, { passive: false });

  // -------------------------------------------------------------------------
  // Export 1: HD PNG Showcase Snapshot (Exact Current Custom Angle!)
  // -------------------------------------------------------------------------

  function computeExportDimensions(targetWidth) {
    var art = engine.getArtwork();
    var cardOutW = Math.round(targetWidth * 0.74);
    var cardOutH = Math.round(cardOutW / art.aspect);
    var outH = Math.round(cardOutH + targetWidth * 0.30);
    outH = clamp(outH, Math.round(targetWidth * 0.88), Math.round(targetWidth * 1.48));
    outH += outH % 2;
    return { w: targetWidth, h: outH };
  }

  function renderCleanSnapshot(widthPx, mimeType, quality, fitFrac) {
    var prevW = canvas.width;
    var prevH = canvas.height;
    var dim = computeExportDimensions(widthPx);
    canvas.width = dim.w;
    canvas.height = dim.h;

    var fit = typeof fitFrac === 'number' ? fitFrac : 0.78;
    engine.render({
      yawDeg: state.curYaw,
      pitchDeg: state.curPitch,
      rollDeg: state.curRoll,
      floatNorm: 0.0,
      phase: state.lastPhase,
      pattern: state.pattern,
      foil: state.foil,
      intensity: INTENSITY_MAP[state.intensityKey] || 1.0,
      forgeProgress: -1,
      maskOverlayAlpha: 0.0,
      stickers: state.stickers,
      autoSparkles: state.autoSparkles,
      selectedStickerIdx: -1,
      centerYFrac: 0.478,
      fitWFrac: fit,
      fitHFrac: fit,
      paintZoom: 1.0,
      paintPanX: 0.0,
      paintPanY: 0.0,
      lowQuality: false
    });

    var dataUrl = mimeType === 'image/jpeg'
      ? canvas.toDataURL('image/jpeg', quality || 0.95)
      : canvas.toDataURL('image/png');
    canvas.width = prevW;
    canvas.height = prevH;
    return dataUrl;
  }

  function renderCleanSnapshotPng(widthPx) {
    return renderCleanSnapshot(widthPx, 'image/png', 1.0, 0.78);
  }

  function openResultModal(pngDataUrl) {
    state.pendingPngDataUrl = pngDataUrl;
    var approxBytes = Math.round((pngDataUrl.length - 22) * 0.75);
    var yDeg = Math.round(state.curYaw);
    var pDeg = Math.round(state.curPitch);
    var poseDesc = (Math.abs(yDeg) <= 1 && Math.abs(pDeg) <= 1)
      ? '正面视角'
      : ('自定义角度 ' + yDeg + '° / ' + pDeg + '°');
    resultTitle.textContent = '高清闪卡图已生成';
    resultBadge.textContent = poseDesc + ' · ' + formatBytes(approxBytes);
    resultImg.src = pngDataUrl;
    var useAlbum = window.xhs && window.xhs.miniTool;
    btnConfirmSave.textContent = useAlbum ? '保存到相册' : '下载 PNG';
    resultNote.textContent = useAlbum
      ? '点「保存到相册」即可保存，也可返回调整卡片角度。'
      : '下载当前角度的高清闪卡，或返回调整角度后再生成。';
    resultModal.classList.remove('hidden');
  }

  function closeResultModal() {
    resultModal.classList.add('hidden');
    resultImg.removeAttribute('src');
    state.pendingPngDataUrl = '';
  }

  btnCloseResult.addEventListener('click', closeResultModal);
  resultModal.addEventListener('click', function (ev) {
    if (ev.target === resultModal) closeResultModal();
  });

  btnConfirmSave.addEventListener('click', function () {
    if (!state.pendingPngDataUrl) return;
    if (!(window.xhs && window.xhs.miniTool)) {
      var link = document.createElement('a');
      if (!('download' in link)) {
        resultNote.textContent = '请长按或右键点击预览图保存。';
        return;
      }
      link.download = '全息闪卡.png';
      link.href = state.pendingPngDataUrl;
      link.click();
      resultNote.textContent = '已请求下载。也可以长按或右键保存预览图。';
      return;
    }
    btnConfirmSave.disabled = true;
    btnConfirmSave.textContent = '保存中…';
    window.XhsBridge.saveImageDataUrl(state.pendingPngDataUrl).then(function (res) {
      btnConfirmSave.disabled = false;
      btnConfirmSave.textContent = '保存到相册';
      showToast(res.message || (res.ok ? '已保存到相册' : '保存未完成'), 2600);
      if (res.ok) window.XhsBridge.vibrateLight();
    });
  });

  btnSavePng.addEventListener('click', function () {
    if (state.exporting || state.contextLost) return;
    if (!state.hasUserPhoto) {
      showToast('请先上传一张照片，再导出高清闪卡');
      return;
    }
    state.exporting = true;
    try {
      var pngDataUrl = renderCleanSnapshotPng(960);
      state.exporting = false;
      syncCanvasSize();
      window.XhsBridge.vibrateLight();
      openResultModal(pngDataUrl);
    } catch (err) {
      state.exporting = false;
      syncCanvasSize();
      showToast('导出闪卡图失败，请稍后重试');
    }
  });

  if (btnPostPhoto) {
    btnPostPhoto.addEventListener('click', function () {
      if (state.exporting || state.contextLost) return;
      if (!state.hasUserPhoto) {
        showToast('请先上传一张照片，再发图文笔记');
        return;
      }
      state.exporting = true;
      try {
        var pngDataUrl = renderCleanSnapshotPng(960);
        state.exporting = false;
        syncCanvasSize();
        window.XhsBridge.vibrateLight();
        window.XhsBridge.postStaticPhotoNote(pngDataUrl).then(function (res) {
          showToast(res.message || (res.ok ? '已唤起发布页' : '发布未完成'), 2800);
        });
      } catch (err) {
        state.exporting = false;
        syncCanvasSize();
        showToast('生成图文闪卡失败，请稍后重试');
      }
    });
  }

  // -------------------------------------------------------------------------
  // Export 2: HD 30fps Continuous MP4 (720P 6.5Mbps default / 1080P 10Mbps)
  //           + Independent 1080P Cover + Live->Video Auto-Fallback
  // -------------------------------------------------------------------------

  btnCancelExport.addEventListener('click', function () {
    state.cancelRequested = true;
  });

  btnPostDynamic.addEventListener('click', function () {
    if (state.exporting || state.contextLost) return;
    if (!state.hasUserPhoto) {
      showToast('请先上传一张照片，再录制动态闪卡');
      return;
    }

    var mp4Mime = window.XhsBridge.detectMp4RecordingMime(canvas);
    if (!mp4Mime) {
      showToast('当前设备暂不支持网页直录 MP4，已推荐改用「纯净录屏」', 3200);
      return;
    }

    var preset = VIDEO_PRESETS[state.videoQuality] || VIDEO_PRESETS['720p'];
    state.exporting = true;
    state.cancelRequested = false;

    var prevW = canvas.width;
    var prevH = canvas.height;
    var dim = computeExportDimensions(preset.width);
    dim.w += dim.w % 2;
    dim.h += dim.h % 2;

    progressTitle.textContent = '正在录制 ' + preset.label + ' 动态闪卡';
    progressBar.style.width = '0%';
    progressText.textContent = '正在生成 1080P 高清封面与 ' + preset.label + ' 视频…';
    progressOverlay.classList.remove('hidden');

    var coverDataUrl = '';
    var stream = null;
    var recorder = null;
    var chunks = [];
    var recTimer = 0;

    function restoreStage() {
      if (recTimer) {
        cancelAnimationFrame(recTimer);
        recTimer = 0;
      }
      if (stream && typeof stream.getTracks === 'function') {
        try {
          var tracks = stream.getTracks();
          for (var ti = 0; ti < tracks.length; ti++) tracks[ti].stop();
        } catch (eTrack) {}
      }
      stream = null;
      progressOverlay.classList.add('hidden');
      canvas.width = prevW;
      canvas.height = prevH;
      state.exporting = false;
      syncCanvasSize();
    }

    try {
      // 1. Capture crisp independent 1080P cover image at exact current posed angle
      coverDataUrl = renderCleanSnapshot(1080, 'image/jpeg', 0.95, 0.80);

      // 2. Resize WebGL backbuffer to target HD video resolution & warm up frame 0
      canvas.width = dim.w;
      canvas.height = dim.h;

      function renderVideoFrame(tNorm) {
        var theta = tNorm * 2.0 * Math.PI;
        engine.render({
          yawDeg: 17.0 * Math.sin(theta),
          pitchDeg: 9.5 * Math.cos(theta),
          rollDeg: 1.8 * Math.sin(2.0 * theta + 0.35),
          floatNorm: Math.sin(theta - 0.55),
          phase: tNorm,
          pattern: state.pattern,
          foil: state.foil,
          intensity: INTENSITY_MAP[state.intensityKey] || 1.0,
          forgeProgress: -1,
          maskOverlayAlpha: 0.0,
          stickers: state.stickers,
          autoSparkles: state.autoSparkles,
          selectedStickerIdx: -1,
          centerYFrac: 0.478,
          fitWFrac: 0.80,
          fitHFrac: 0.80,
          paintZoom: 1.0,
          paintPanX: 0.0,
          paintPanY: 0.0,
          lowQuality: false
        });
      }

      renderVideoFrame(0);

      // 3. Smooth 30fps continuous H.264 stream (no conflicting requestFrame or 250ms slicing)
      stream = canvas.captureStream(preset.fps);
      try {
        recorder = new MediaRecorder(stream, {
          mimeType: mp4Mime,
          videoBitsPerSecond: preset.bps
        });
      } catch (recOptsErr) {
        recorder = new MediaRecorder(stream, { mimeType: mp4Mime });
      }

      recorder.ondataavailable = function (ev) {
        if (ev.data && ev.data.size > 0) {
          chunks.push(ev.data);
        }
      };

      recorder.onstop = function () {
        if (state.cancelRequested) {
          restoreStage();
          showToast('已取消动态录制');
          return;
        }
        var blob = new Blob(chunks, { type: 'video/mp4' });
        if (!blob || blob.size < 1000) {
          restoreStage();
          showToast('动态录制结果为空，请改用「纯净录屏」');
          return;
        }
        progressText.textContent = '已生成 ' + preset.label + '（' + formatBytes(blob.size) + '），唤起发布页…';
        var reader = new FileReader();
        reader.onload = function () {
          var videoDataUrl = reader.result;
          window.XhsBridge.postDynamicNote({
            videoDataUrl: videoDataUrl,
            coverDataUrl: coverDataUrl,
            quality: state.videoQuality
          }).then(function (res) {
            restoreStage();
            showToast(res.message || (res.ok ? '已唤起发布页' : '请改用纯净录屏'), 3400);
          });
        };
        reader.onerror = function () {
          restoreStage();
          showToast('动态读取失败，请改用「纯净录屏」');
        };
        reader.readAsDataURL(blob);
      };

      recorder.onerror = function () {
        restoreStage();
        showToast('当前设备录制 MP4 受限，请改用「纯净录屏」', 3000);
      };

      var durationMs = preset.durationMs;
      var recStart = performance.now();
      recorder.start();

      function stepRec(now) {
        if (state.cancelRequested || state.contextLost) {
          try { if (recorder.state === 'recording') recorder.stop(); } catch (e) {}
          return;
        }
        var elapsed = now - recStart;
        var t = clamp(elapsed / durationMs, 0, 1);

        renderVideoFrame(t);

        var pct = Math.round(t * 100);
        progressBar.style.width = pct + '%';
        progressText.textContent = '正在录制 ' + preset.label + '（' + dim.w + '×' + dim.h + '）' + pct + '%';

        if (elapsed < durationMs) {
          recTimer = requestAnimationFrame(stepRec);
        } else {
          try { if (recorder.state === 'recording') recorder.stop(); } catch (e2) { restoreStage(); }
        }
      }

      recTimer = requestAnimationFrame(stepRec);
    } catch (err) {
      restoreStage();
      showToast('当前设备录制 MP4 受限，建议点「纯净录屏」', 3000);
    }
  });

  // -------------------------------------------------------------------------
  // Main Render Loop + Lifecycle Pause + Dynamic Low-End Downgrade
  // -------------------------------------------------------------------------

  var startTs = performance.now();
  var prevTs = startTs;
  var smoothMaskOv = 0.0;

  function tick(now) {
    if (state.paused || state.contextLost) {
      state.rafId = 0;
      return;
    }
    state.rafId = requestAnimationFrame(tick);
    if (state.exporting) return;

    var rawMs = now - prevTs;
    prevTs = now;

    if (!state.lowQuality && rawMs > 55 && rawMs < 500) {
      state.slowFrameStreak++;
      if (state.slowFrameStreak >= 24) {
        state.lowQuality = true;
        syncCanvasSize();
      }
    } else if (rawMs <= 45) {
      state.slowFrameStreak = 0;
    }

    var dt = Math.min(0.05, Math.max(0.004, rawMs / 1000));
    var phase = ((now - startTs) / 4600) % 1.0;
    state.lastPhase = phase;
    var theta = phase * 2.0 * Math.PI;

    var autoYaw = 16.5 * Math.sin(theta);
    var autoPitch = 9.5 * Math.cos(theta);
    var autoRoll = 1.8 * Math.sin(2.0 * theta + 0.35);
    var autoFloat = Math.sin(theta - 0.55);

    var targetYaw, targetPitch, targetRoll, targetFloat;
    var followRate;

    if (state.paintingMode) {
      targetYaw = 0.0;
      targetPitch = 0.0;
      targetRoll = 0.0;
      targetFloat = 0.0;
      followRate = 12.0;
    } else if (state.draggingStickerIdx !== -1) {
      targetYaw = state.curYaw;
      targetPitch = state.curPitch;
      targetRoll = state.curRoll;
      targetFloat = 0.0;
      followRate = 10.0;
    } else if (state.activeTab === 'export' && !state.cleanMode) {
      targetYaw = state.dragTargetYaw;
      targetPitch = state.dragTargetPitch;
      targetRoll = clamp(state.dragTargetYaw * 0.06, -2.0, 2.0);
      targetFloat = 0.0;
      followRate = state.draggingCard ? 16.0 : 10.0;
    } else if (state.draggingCard) {
      targetYaw = state.dragTargetYaw;
      targetPitch = state.dragTargetPitch;
      targetRoll = clamp(state.dragTargetYaw * 0.08, -2.5, 2.5);
      targetFloat = autoFloat;
      followRate = 16.0;
    } else if (gyro.isActive()) {
      targetYaw = clamp(state.gyroYaw + autoYaw * 0.14, -22.0, 22.0);
      targetPitch = clamp(state.gyroPitch + autoPitch * 0.14, -15.0, 15.0);
      targetRoll = clamp(state.gyroYaw * 0.08, -2.5, 2.5);
      targetFloat = autoFloat;
      followRate = 10.0;
    } else {
      var idleSec = (now - state.lastInteractTs) / 1000;
      var autoBlend = state.lastInteractTs === 0 ? 1.0 : clamp((idleSec - 0.35) / 1.1, 0.0, 1.0);
      targetYaw = lerp(state.dragTargetYaw * 0.35, autoYaw, autoBlend);
      targetPitch = lerp(state.dragTargetPitch * 0.35, autoPitch, autoBlend);
      targetRoll = autoRoll * autoBlend;
      targetFloat = autoFloat;
      followRate = 5.5;
    }

    var k = 1.0 - Math.exp(-followRate * dt);
    state.curYaw = lerp(state.curYaw, targetYaw, k);
    state.curPitch = lerp(state.curPitch, targetPitch, k);
    state.curRoll = lerp(state.curRoll, targetRoll, k);
    state.curFloat = lerp(state.curFloat, targetFloat, 1.0 - Math.exp(-6.0 * dt));

    // Smooth paint zoom/pan reset when not actively pinching
    if (!state.pinching) {
      var kz = 1.0 - Math.exp(-12.0 * dt);
      state.paintZoom = lerp(state.paintZoom, state.paintTargetZoom, kz);
      state.paintPanX = lerp(state.paintPanX, state.paintTargetPanX, kz);
      state.paintPanY = lerp(state.paintPanY, state.paintTargetPanY, kz);
      if (Math.abs(state.paintZoom - state.paintTargetZoom) < 0.002) state.paintZoom = state.paintTargetZoom;
      if (Math.abs(state.paintPanX - state.paintTargetPanX) < 0.0005) state.paintPanX = state.paintTargetPanX;
      if (Math.abs(state.paintPanY - state.paintTargetPanY) < 0.0005) state.paintPanY = state.paintTargetPanY;
    }

    var targetCenterY = state.cleanMode ? 0.49 : (state.paletteOpen ? 0.335 : 0.398);
    smoothCenterY = lerp(smoothCenterY, targetCenterY, 1.0 - Math.exp(-9.0 * dt));

    var targetOv = state.paintingMode ? 0.88 : 0.0;
    smoothMaskOv = lerp(smoothMaskOv, targetOv, 1.0 - Math.exp(-10.0 * dt));

    var forgeProgress = -1;
    if (state.forgeStartTs >= 0) {
      var elapsed = (now - state.forgeStartTs) / 700;
      if (elapsed <= 1.0) {
        forgeProgress = elapsed;
      } else {
        state.forgeStartTs = -1;
      }
    }

    syncCanvasSize();

    var fitHFrac = state.cleanMode ? 0.70 : (state.paletteOpen ? 0.42 : (state.paintingMode ? 0.54 : 0.50));
    var fitWFrac = state.cleanMode ? 0.80 : (state.paletteOpen ? 0.68 : (state.paintingMode ? 0.78 : 0.75));

    engine.render({
      yawDeg: state.curYaw,
      pitchDeg: state.curPitch,
      rollDeg: state.curRoll,
      floatNorm: state.curFloat,
      phase: phase,
      pattern: state.pattern,
      foil: state.foil,
      intensity: INTENSITY_MAP[state.intensityKey] || 1.0,
      forgeProgress: forgeProgress,
      maskOverlayAlpha: smoothMaskOv,
      stickers: state.stickers,
      autoSparkles: state.autoSparkles,
      selectedStickerIdx: state.activeTab === 'sticker' ? state.selectedStickerIdx : -1,
      centerYFrac: smoothCenterY,
      fitWFrac: fitWFrac,
      fitHFrac: fitHFrac,
      paintZoom: state.paintZoom,
      paintPanX: state.paintPanX,
      paintPanY: state.paintPanY,
      lowQuality: state.lowQuality
    });
  }

  function startLoop() {
    if (state.rafId || state.paused || state.contextLost) return;
    prevTs = performance.now();
    state.rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      state.paused = true;
      stopLoop();
      if (gyro.isActive()) {
        gyro.stop().then(updateGyroUi);
      }
    } else {
      state.paused = false;
      startLoop();
    }
  });

  window.addEventListener('pagehide', function () {
    state.paused = true;
    stopLoop();
    if (gyro.isActive()) gyro.stop();
  });

  startLoop();
})();
