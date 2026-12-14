/* -*- coding: utf-8 -*-
 * app.js — 《云中来信》小红书离线小工具主引擎
 * 严格 ES2017 经典脚本（兼容 Android 8.1 Chrome / WebView 61）：
 * - 不使用对象展开、可选链或空值合并运算符
 * - 作品集网页直接下载本地生成的 PNG，小红书端使用原生相册
 * - 接入小红书原生端能力：getWindowInfo / vibrateShort / saveImageToPhotosAlbum / postNote / share / Storage
 */
(function () {
  'use strict';

  var bridge = window.XhsBridge || null;

  var canvas = document.getElementById('cloudCanvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  // DOM 引用
  var skyStageEl = document.getElementById('skyStage');
  var staticFallback = document.getElementById('staticFallback');
  var skyHeaderEl = document.getElementById('skyHeader');
  var controlDockEl = document.getElementById('controlDock');
  var gestureHint = document.getElementById('gestureHint');
  var skyToast = document.getElementById('skyToast');

  var themeSwitcher = document.getElementById('themeSwitcher');
  var themeChips = Array.prototype.slice.call(document.querySelectorAll('.theme-chip'));
  var soundBtn = document.getElementById('soundBtn');
  var postcardBtn = document.getElementById('postcardBtn');
  var immersiveBtn = document.getElementById('immersiveBtn');
  var exitImmersiveBtn = document.getElementById('exitImmersiveBtn');
  var dockPostcardBtn = document.getElementById('dockPostcardBtn');

  var windSlider = document.getElementById('windSlider');
  var disorderSlider = document.getElementById('disorderSlider');
  var reachSlider = document.getElementById('reachSlider');
  var fontSizeSlider = document.getElementById('fontSizeSlider');
  var windValueEl = document.getElementById('windValue');
  var disorderValueEl = document.getElementById('disorderValue');
  var reachValueEl = document.getElementById('reachValue');
  var fontSizeValueEl = document.getElementById('fontSizeValue');
  var writeBtn = document.getElementById('writeBtn');
  var resetBtn = document.getElementById('resetBtn');

  // 写信浮层 DOM
  var writeModal = document.getElementById('writeModal');
  var writeBackdrop = document.getElementById('writeBackdrop');
  var closeWriteBtn = document.getElementById('closeWriteBtn');
  var cancelWriteBtn = document.getElementById('cancelWriteBtn');
  var presetChipsContainer = document.getElementById('presetChips');
  var presetChips = Array.prototype.slice.call(document.querySelectorAll('.preset-chip'));
  var layoutSwitcher = document.getElementById('layoutSwitcher');
  var layoutChips = Array.prototype.slice.call(document.querySelectorAll('.layout-chip'));
  var letterInput = document.getElementById('letterInput');
  var letterCountEl = document.getElementById('letterCount');
  var restoreDefaultBtn = document.getElementById('restoreDefaultBtn');
  var writeFeedbackEl = document.getElementById('writeFeedback');
  var applyLetterBtn = document.getElementById('applyLetterBtn');

  // 3:4 明信片浮层 DOM
  var postcardModal = document.getElementById('postcardModal');
  var postcardBackdrop = document.getElementById('postcardBackdrop');
  var closePostcardBtn = document.getElementById('closePostcardBtn');
  var postcardPreviewImg = document.getElementById('postcardPreviewImg');
  var stampCheckbox = document.getElementById('stampCheckbox');
  var refreshPostcardBtn = document.getElementById('refreshPostcardBtn');
  var postcardFeedbackEl = document.getElementById('postcardFeedback');
  var saveAlbumBtn = document.getElementById('saveAlbumBtn');
  var postNoteBtn = document.getElementById('postNoteBtn');
  var shareImageBtn = document.getElementById('shareImageBtn');

  // 默认英文书信正文（精炼舒展，适配手机竖屏晴空留白）
  var DEFAULT_PARAGRAPHS = [
    'Dear traveler,',
    'I folded these words into the morning drift—touch them to turn to mist, or hold the sky to call a white dove.',
    '— Sent by the wind'
  ];
  var DEFAULT_LETTER_TEXT = DEFAULT_PARAGRAPHS.join('\n\n');
  var MAX_MESSAGE_LENGTH = 360;

  // 4 套内置灵感诗笺
  var LETTER_PRESETS = {
    default: {
      id: 'default',
      layout: 'letter',
      text: DEFAULT_LETTER_TEXT
    },
    tagore: {
      id: 'tagore',
      layout: 'poem',
      text:
        'Stray birds of summer come to my window to sing and fly away.\n' +
        'And yellow leaves of autumn, which have no songs,\n' +
        'flutter and fall there with a sigh.\n' +
        '— Rabindranath Tagore'
    },
    dickinson: {
      id: 'dickinson',
      layout: 'poem',
      text:
        '"Hope" is the thing with feathers —\n' +
        'That perches in the soul —\n' +
        'And sings the tune without the words —\n' +
        'And never stops — at all —\n' +
        '— Emily Dickinson'
    },
    healing: {
      id: 'healing',
      layout: 'poem',
      text:
        '把没说完的心事折进风里\n' +
        '愿今日的晴空接住你的疲惫\n' +
        '那些散成云雾的字句\n' +
        '都会在更远的地方替你发光\n' +
        '— 寄自云端'
    }
  };

  // 四套晴空时刻主题
  var SKY_THEMES = {
    noon: {
      id: 'noon',
      labelCn: '晴午',
      skyStops: ['#4f9ae6', '#79baf2', '#b7ddfb', '#e6f4ff'],
      sunPos: { x: 0.76, y: 0.14 },
      sunCore: [255, 253, 245, 0.36],
      sunMid: [232, 246, 255, 0.13],
      sunEdge: [232, 246, 255, 0],
      glyphTop: 'rgba(255, 255, 255, 0.97)',
      glyphMid: 'rgba(249, 253, 255, 0.91)',
      glyphBottom: 'rgba(220, 240, 255, 0.80)',
      glyphBackGlow: 'rgba(225, 244, 255, 0.72)',
      glyphBackFill: 'rgba(218, 240, 255, 0.50)',
      glyphUnderRim: 'rgba(202, 234, 255, 0.42)',
      glyphMistyCore: 'rgba(255, 255, 255, 0.86)',
      glyphMistyHalo: 'rgba(235, 247, 255, 0.46)',
      doveShadow: 'rgba(255, 255, 255, 0.74)',
      doveBackWing: 'rgba(228, 243, 255, 0.88)',
      doveWingStops: ['rgba(255, 255, 255, 0.99)', 'rgba(251, 254, 255, 0.96)', 'rgba(232, 245, 255, 0.88)'],
      doveBodyStops: ['rgba(238, 248, 255, 0.92)', 'rgba(255, 255, 255, 0.99)', 'rgba(255, 255, 255, 0.98)'],
      featherFill: 'rgba(252, 254, 255, 0.92)',
      featherQuill: 'rgba(216, 236, 252, 0.72)',
      epilogueMain: 'rgba(255, 255, 255, 0.97)',
      epilogueSub: 'rgba(242, 250, 255, 0.86)',
      epilogueGlow: 'rgba(24, 78, 138, 0.44)',
      stampInk: 'rgba(26, 68, 114, 0.72)'
    },
    dawn: {
      id: 'dawn',
      labelCn: '晨曦',
      skyStops: ['#5f8ec9', '#90b0dc', '#dfcad2', '#fae7dc'],
      sunPos: { x: 0.81, y: 0.32 },
      sunCore: [255, 234, 210, 0.44],
      sunMid: [255, 218, 202, 0.16],
      sunEdge: [255, 218, 202, 0],
      glyphTop: 'rgba(255, 252, 247, 0.97)',
      glyphMid: 'rgba(255, 246, 240, 0.91)',
      glyphBottom: 'rgba(236, 224, 242, 0.82)',
      glyphBackGlow: 'rgba(255, 224, 204, 0.74)',
      glyphBackFill: 'rgba(250, 226, 216, 0.50)',
      glyphUnderRim: 'rgba(230, 216, 244, 0.44)',
      glyphMistyCore: 'rgba(255, 250, 246, 0.86)',
      glyphMistyHalo: 'rgba(255, 230, 218, 0.46)',
      doveShadow: 'rgba(255, 232, 214, 0.76)',
      doveBackWing: 'rgba(238, 228, 246, 0.88)',
      doveWingStops: ['rgba(255, 252, 247, 0.99)', 'rgba(255, 246, 238, 0.96)', 'rgba(248, 226, 218, 0.88)'],
      doveBodyStops: ['rgba(246, 236, 244, 0.93)', 'rgba(255, 253, 249, 0.99)', 'rgba(255, 248, 240, 0.98)'],
      featherFill: 'rgba(255, 249, 244, 0.92)',
      featherQuill: 'rgba(236, 216, 222, 0.72)',
      epilogueMain: 'rgba(255, 252, 248, 0.97)',
      epilogueSub: 'rgba(252, 242, 238, 0.86)',
      epilogueGlow: 'rgba(72, 50, 82, 0.42)',
      stampInk: 'rgba(66, 56, 94, 0.72)'
    },
    sunset: {
      id: 'sunset',
      labelCn: '晚霞',
      skyStops: ['#466eb0', '#8483ba', '#dda28e', '#f5cfa3'],
      sunPos: { x: 0.24, y: 0.56 },
      sunCore: [255, 224, 174, 0.48],
      sunMid: [250, 190, 152, 0.18],
      sunEdge: [250, 190, 152, 0],
      glyphTop: 'rgba(255, 250, 240, 0.97)',
      glyphMid: 'rgba(255, 241, 224, 0.91)',
      glyphBottom: 'rgba(234, 212, 224, 0.82)',
      glyphBackGlow: 'rgba(255, 214, 156, 0.78)',
      glyphBackFill: 'rgba(255, 218, 176, 0.52)',
      glyphUnderRim: 'rgba(255, 202, 148, 0.46)',
      glyphMistyCore: 'rgba(255, 247, 235, 0.87)',
      glyphMistyHalo: 'rgba(255, 218, 176, 0.46)',
      doveShadow: 'rgba(255, 218, 168, 0.78)',
      doveBackWing: 'rgba(236, 220, 236, 0.88)',
      doveWingStops: ['rgba(255, 249, 238, 0.99)', 'rgba(255, 240, 216, 0.96)', 'rgba(255, 220, 178, 0.90)'],
      doveBodyStops: ['rgba(244, 228, 234, 0.93)', 'rgba(255, 250, 242, 0.99)', 'rgba(255, 240, 216, 0.98)'],
      featherFill: 'rgba(255, 246, 232, 0.92)',
      featherQuill: 'rgba(236, 206, 184, 0.72)',
      epilogueMain: 'rgba(255, 250, 242, 0.97)',
      epilogueSub: 'rgba(255, 238, 220, 0.86)',
      epilogueGlow: 'rgba(72, 38, 62, 0.44)',
      stampInk: 'rgba(78, 48, 72, 0.74)'
    },
    dusk: {
      id: 'dusk',
      labelCn: '暮蓝',
      skyStops: ['#203a68', '#385f97', '#668ec0', '#9cbbe0'],
      sunPos: { x: 0.28, y: 0.78 },
      sunCore: [196, 226, 255, 0.28],
      sunMid: [152, 194, 242, 0.11],
      sunEdge: [152, 194, 242, 0],
      glyphTop: 'rgba(248, 252, 255, 0.95)',
      glyphMid: 'rgba(232, 244, 255, 0.89)',
      glyphBottom: 'rgba(188, 218, 248, 0.78)',
      glyphBackGlow: 'rgba(176, 218, 255, 0.74)',
      glyphBackFill: 'rgba(174, 216, 255, 0.46)',
      glyphUnderRim: 'rgba(160, 206, 255, 0.48)',
      glyphMistyCore: 'rgba(236, 247, 255, 0.84)',
      glyphMistyHalo: 'rgba(176, 216, 255, 0.44)',
      doveShadow: 'rgba(182, 220, 255, 0.74)',
      doveBackWing: 'rgba(196, 222, 248, 0.86)',
      doveWingStops: ['rgba(248, 252, 255, 0.98)', 'rgba(232, 245, 255, 0.94)', 'rgba(196, 226, 255, 0.88)'],
      doveBodyStops: ['rgba(208, 228, 250, 0.92)', 'rgba(248, 252, 255, 0.98)', 'rgba(234, 246, 255, 0.96)'],
      featherFill: 'rgba(238, 248, 255, 0.90)',
      featherQuill: 'rgba(182, 216, 248, 0.74)',
      epilogueMain: 'rgba(244, 250, 255, 0.97)',
      epilogueSub: 'rgba(210, 232, 255, 0.84)',
      epilogueGlow: 'rgba(12, 26, 56, 0.56)',
      stampInk: 'rgba(236, 246, 255, 0.82)'
    }
  };

  var params = {
    wind: Number(windSlider.value) / 100,
    disorder: Number(disorderSlider.value) / 100,
    reach: Number(reachSlider.value) / 100,
    fontScale: fontSizeSlider ? Number(fontSizeSlider.value) / 100 : 1
  };
  var isImmersive = false;
  var cachedSafeTop = 116;
  var cachedSafeBottom = 154;

  var currentThemeId = 'noon';
  var renderedSky = {
    stops: SKY_THEMES.noon.skyStops.map(hexToRgb),
    sunPos: { x: SKY_THEMES.noon.sunPos.x, y: SKY_THEMES.noon.sunPos.y },
    sunCore: SKY_THEMES.noon.sunCore.slice(),
    sunMid: SKY_THEMES.noon.sunMid.slice(),
    sunEdge: SKY_THEMES.noon.sunEdge.slice()
  };

  var width = window.innerWidth;
  var height = window.innerHeight;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);

  var baseFontSize = 30;
  var fontFamily =
    'Georgia, "Times New Roman", "Palatino Linotype", "Songti SC", "Noto Serif SC", "STSong", "SimSun", serif';
  var themeGlyphCaches = {
    noon: {},
    dawn: {},
    sunset: {},
    dusk: {}
  };
  var themeGlyphCounts = { noon: 0, dawn: 0, sunset: 0, dusk: 0 };
  var glyphMaskCache = {};
  var glyphMaskCount = 0;

  var sharedMeasureCanvas = document.createElement('canvas');
  var sharedMeasureCtx = sharedMeasureCanvas.getContext('2d');
  var sharedMaskCanvas = document.createElement('canvas');
  var sharedMaskCtx = sharedMaskCanvas.getContext('2d');
  var hasCtxFilter = typeof sharedMeasureCtx.filter === 'string';
  var puffSprite = null;

  var activeMessageText = null;
  var activeLayoutMode = 'letter';
  var pendingLayoutMode = 'letter';
  var currentPostcardDataUrl = '';
  var isPostcardBusy = false;

  var letters = [];
  var fadingOutLetters = [];
  var bgClouds = [];
  var cloudParticles = [];
  var windRibbons = [];
  var ambientWisps = [];
  var feathers = [];
  var hoveredLetter = null;

  var epilogueActive = false;
  var epilogueOpacity = 0;

  var camera = {
    targetX: 0,
    targetY: 0,
    x: 0,
    y: 0,
    focalLength: 820
  };

  var pointer = {
    isDown: false,
    pointerId: null,
    downTime: 0,
    downX: 0,
    downY: 0,
    x: width * 0.5,
    y: height * 0.5,
    prevX: width * 0.5,
    prevY: height * 0.5,
    vx: 0,
    vy: 0,
    longPressActive: false,
    longPressTimer: null,
    hasMovedFar: false,
    hasInteracted: false
  };

  var dove = {
    active: false,
    mode: 'none',
    releasing: false,
    opacity: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: -0.18,
    prevAngle: -0.18,
    bank: 0,
    wingPhase: 0,
    wingSpeed: 7.5,
    scale: 1,
    trailTimer: 0,
    featherCooldown: 0,
    headingX: 1,
    headingY: -0.15,
    deliveryElapsed: 0,
    deliveryDuration: 2.2,
    deliveryDir: 1,
    deliveryStartY: 0,
    deliveryEndY: 0,
    deliveryDroppedFeather: false
  };

  // -----------------------------------------------------------------
  // 基础工具函数
  // -----------------------------------------------------------------
  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function hexToRgb(hex) {
    var clean = hex.replace('#', '');
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  }

  function rgbToCss(rgb) {
    return 'rgb(' + Math.round(rgb[0]) + ', ' + Math.round(rgb[1]) + ', ' + Math.round(rgb[2]) + ')';
  }

  function rgbaToCss(rgba) {
    return 'rgba(' + Math.round(rgba[0]) + ', ' + Math.round(rgba[1]) + ', ' + Math.round(rgba[2]) + ', ' + rgba[3].toFixed(3) + ')';
  }

  function skyNoise(x, y, t) {
    return (
      Math.sin(x * 0.0042 + t * 0.75) * 0.52 +
      Math.cos(y * 0.0056 - t * 0.55) * 0.33 +
      Math.sin((x + y) * 0.0029 + t * 0.42) * 0.15
    );
  }

  function sanitizeMessageText(raw) {
    if (typeof raw !== 'string') return '';
    var normalized = raw
      .replace(/\r\n?/g, '\n')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim();
    if (!normalized) return '';
    return normalized.slice(0, MAX_MESSAGE_LENGTH);
  }

  function isValidLayout(mode) {
    return mode === 'letter' || mode === 'poem' || mode === 'vertical';
  }

  var toastHideTimer = null;
  var toastRemoveTimer = null;
  function showSkyToast(message, duration) {
    if (!skyToast) return;
    var ms = typeof duration === 'number' ? duration : 2400;
    clearTimeout(toastHideTimer);
    clearTimeout(toastRemoveTimer);
    skyToast.textContent = message;
    skyToast.hidden = false;
    requestAnimationFrame(function () {
      skyToast.classList.add('is-visible');
    });
    toastHideTimer = setTimeout(function () {
      skyToast.classList.remove('is-visible');
      toastRemoveTimer = setTimeout(function () {
        skyToast.hidden = true;
      }, 280);
    }, ms);
  }

  // -----------------------------------------------------------------
  // Web Audio 柔润晴空微风与玻璃风铃音景（默认静音，点击开启）
  // 低通布朗柔风 + 极轻五声调性暖底音 + 玻璃风铃泛音
  // -----------------------------------------------------------------
  var CHIME_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
  var soundEngine = {
    enabled: false,
    ctx: null,
    masterGain: null,
    breezeGain: null,
    breezeFilter1: null,
    breezeFilter2: null,
    padGain: null,
    brownBuffer: null,
    lastChimeAt: 0,
    nextAutoChimeAt: 0,

    ensureContext: function () {
      if (this.ctx) return true;
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      try {
        var actx = new AudioCtx();
        var masterGain = actx.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(actx.destination);

        // 生成 4 秒无缝循环的柔顺布朗气流缓冲（天然 -6dB/倍频程衰减，无高频雪花噪点）
        var sampleRate = actx.sampleRate;
        var length = Math.floor(sampleRate * 4);
        var buffer = actx.createBuffer(1, length, sampleRate);
        var data = buffer.getChannelData(0);
        var lastOut = 0;
        for (var i = 0; i < length; i++) {
          var white = Math.random() * 2 - 1;
          lastOut = (lastOut + 0.022 * white) / 1.022;
          data[i] = lastOut * 2.4;
        }
        var seam = 512;
        for (var j = 0; j < seam; j++) {
          var ratio = j / seam;
          data[j] = data[j] * ratio + data[length - seam + j] * (1 - ratio);
        }

        // 第 1 层：丝绒晴空柔风（高通去闷 + 双级温和低通 + 双慢速呼吸 LFO）
        var noiseSource = actx.createBufferSource();
        noiseSource.buffer = buffer;
        noiseSource.loop = true;

        var highpass = actx.createBiquadFilter();
        highpass.type = 'highpass';
        highpass.frequency.value = 58;
        highpass.Q.value = 0.5;

        var breezeFilter1 = actx.createBiquadFilter();
        breezeFilter1.type = 'lowpass';
        breezeFilter1.frequency.value = 260;
        breezeFilter1.Q.value = 0.55;

        var breezeFilter2 = actx.createBiquadFilter();
        breezeFilter2.type = 'lowpass';
        breezeFilter2.frequency.value = 480;
        breezeFilter2.Q.value = 0.6;

        var lfoFreqOsc = actx.createOscillator();
        var lfoFreqGain = actx.createGain();
        lfoFreqOsc.type = 'sine';
        lfoFreqOsc.frequency.value = 0.095;
        lfoFreqGain.gain.value = 65;
        lfoFreqOsc.connect(lfoFreqGain);
        lfoFreqGain.connect(breezeFilter1.frequency);

        var breezeGain = actx.createGain();
        breezeGain.gain.value = 0.08;

        var lfoAmpOsc = actx.createOscillator();
        var lfoAmpGain = actx.createGain();
        lfoAmpOsc.type = 'sine';
        lfoAmpOsc.frequency.value = 0.145;
        lfoAmpGain.gain.value = 0.018;
        lfoAmpOsc.connect(lfoAmpGain);
        lfoAmpGain.connect(breezeGain.gain);

        noiseSource.connect(highpass);
        highpass.connect(breezeFilter1);
        breezeFilter1.connect(breezeFilter2);
        breezeFilter2.connect(breezeGain);
        breezeGain.connect(masterGain);

        // 第 2 层：极轻晴空暖调和弦空气垫（C4 + G4 纯正弦微光）
        var padGain = actx.createGain();
        padGain.gain.value = 0.014;
        var padFilter = actx.createBiquadFilter();
        padFilter.type = 'lowpass';
        padFilter.frequency.value = 680;

        var padOsc1 = actx.createOscillator();
        padOsc1.type = 'sine';
        padOsc1.frequency.value = 261.63;
        var padOsc2 = actx.createOscillator();
        padOsc2.type = 'sine';
        padOsc2.frequency.value = 392.0;

        var padBreathOsc = actx.createOscillator();
        var padBreathGain = actx.createGain();
        padBreathOsc.type = 'sine';
        padBreathOsc.frequency.value = 0.07;
        padBreathGain.gain.value = 0.004;
        padBreathOsc.connect(padBreathGain);
        padBreathGain.connect(padGain.gain);

        padOsc1.connect(padFilter);
        padOsc2.connect(padFilter);
        padFilter.connect(padGain);
        padGain.connect(masterGain);

        noiseSource.start();
        lfoFreqOsc.start();
        lfoAmpOsc.start();
        padOsc1.start();
        padOsc2.start();
        padBreathOsc.start();

        this.ctx = actx;
        this.masterGain = masterGain;
        this.breezeGain = breezeGain;
        this.breezeFilter1 = breezeFilter1;
        this.breezeFilter2 = breezeFilter2;
        this.padGain = padGain;
        this.brownBuffer = buffer;
        this.nextAutoChimeAt = actx.currentTime + 2.4;
        return true;
      } catch (e) {
        return false;
      }
    },

    playChimeNote: function (freq, peakGain, duration, delaySec) {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      try {
        var actx = this.ctx;
        var start = actx.currentTime + (delaySec || 0);
        var dur = duration || 1.45;
        var peak = peakGain || 0.038;

        var filter = actx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 2400;

        var env = actx.createGain();
        env.gain.setValueAtTime(0.0001, start);
        env.gain.linearRampToValueAtTime(peak, start + 0.022);
        env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        var oscMain = actx.createOscillator();
        oscMain.type = 'sine';
        oscMain.frequency.setValueAtTime(freq, start);

        var oscOver = actx.createOscillator();
        oscOver.type = 'sine';
        oscOver.frequency.setValueAtTime(freq * 2, start);
        var overGain = actx.createGain();
        overGain.gain.value = 0.18;

        oscMain.connect(filter);
        oscOver.connect(overGain);
        overGain.connect(filter);
        filter.connect(env);
        env.connect(this.masterGain);

        oscMain.start(start);
        oscOver.start(start);
        oscMain.stop(start + dur + 0.06);
        oscOver.stop(start + dur + 0.06);
      } catch (e) {}
    },

    toggle: function () {
      if (!this.enabled) {
        if (!this.ensureContext()) return false;
        this.enabled = true;
        try {
          if (this.ctx.state === 'suspended') {
            this.ctx.resume().catch(function () {});
          }
          var now = this.ctx.currentTime;
          this.masterGain.gain.cancelScheduledValues(now);
          this.masterGain.gain.setTargetAtTime(1, now, 0.2);
          this.nextAutoChimeAt = now + 4.5 + Math.random() * 4;
          // 开启瞬间轻响两声欢迎风铃
          this.playChimeNote(659.25, 0.032, 1.3, 0.05);
          this.playChimeNote(783.99, 0.028, 1.5, 0.19);
        } catch (e) {}
      } else {
        this.enabled = false;
        if (this.ctx) {
          try {
            var nowOff = this.ctx.currentTime;
            this.masterGain.gain.cancelScheduledValues(nowOff);
            this.masterGain.gain.setTargetAtTime(0, nowOff, 0.1);
          } catch (e2) {}
        }
      }
      return this.enabled;
    },

    update: function (doveSpeed, doveOpacity) {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      try {
        var now = this.ctx.currentTime;
        var doveFactor = dove.active ? clamp(doveSpeed / 520, 0, 1) * doveOpacity : 0;
        var targetF1 = 165 + params.wind * 210 + doveFactor * 165;
        var targetF2 = 340 + params.wind * 280 + doveFactor * 220;
        var targetGain = 0.048 + params.wind * 0.095 + doveFactor * 0.065;
        var targetPad = 0.01 + params.wind * 0.008;

        this.breezeFilter1.frequency.setTargetAtTime(targetF1, now, 0.14);
        this.breezeFilter2.frequency.setTargetAtTime(targetF2, now, 0.14);
        this.breezeGain.gain.setTargetAtTime(targetGain, now, 0.14);
        this.padGain.gain.setTargetAtTime(targetPad, now, 0.25);

        // 微风偶发远处轻风铃，营造松弛治愈氛围
        if (params.wind > 0.14 && now >= this.nextAutoChimeAt) {
          var note = CHIME_SCALE[Math.floor(Math.random() * CHIME_SCALE.length)];
          this.playChimeNote(note, 0.018 + params.wind * 0.012, 1.85, 0);
          this.nextAutoChimeAt = now + 5.5 + Math.random() * 5.5;
        }
      } catch (e) {}
    },

    playDissolvePuff: function () {
      if (!this.enabled || !this.ctx || !this.brownBuffer || this.ctx.state !== 'running') return;
      try {
        var now = this.ctx.currentTime;
        if (now - this.lastChimeAt < 0.075) return;
        this.lastChimeAt = now;

        // 轻盈玻璃风铃单音 + 一缕温和低通气音
        var freq = CHIME_SCALE[Math.floor(Math.random() * CHIME_SCALE.length)];
        this.playChimeNote(freq, 0.036, 1.35, 0);

        var src = this.ctx.createBufferSource();
        src.buffer = this.brownBuffer;

        var filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.Q.value = 0.6;
        filter.frequency.setValueAtTime(360, now);
        filter.frequency.exponentialRampToValueAtTime(160, now + 0.28);

        var gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.045, now + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        src.start(now, Math.random() * 3.0, 0.34);
      } catch (e) {}
    },

    playDoveSwoosh: function () {
      if (!this.enabled || !this.ctx || !this.brownBuffer || this.ctx.state !== 'running') return;
      try {
        var now = this.ctx.currentTime;
        // 温润双级柔和掠风 + 轻快两音风铃
        var src = this.ctx.createBufferSource();
        src.buffer = this.brownBuffer;

        var filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.Q.value = 0.7;
        filter.frequency.setValueAtTime(180, now);
        filter.frequency.exponentialRampToValueAtTime(380, now + 0.24);
        filter.frequency.exponentialRampToValueAtTime(190, now + 0.58);

        var gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.085, now + 0.16);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        src.start(now, Math.random() * 2.8, 0.66);

        this.playChimeNote(783.99, 0.028, 1.4, 0.04);
        this.playChimeNote(1046.5, 0.024, 1.65, 0.16);
      } catch (e) {}
    }
  };

  // -----------------------------------------------------------------
  // 离屏云雾粒子精灵 & 字母贴图缓存（兼容 WebView 61 无 ctx.filter 降级）
  // -----------------------------------------------------------------
  function buildPuffSprite() {
    var size = 96;
    var off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    var octx = off.getContext('2d');
    var cx = size / 2;
    var cy = size / 2;

    var blobs = [
      { dx: 0, dy: 0, r: size * 0.46, a: 0.42 },
      { dx: -8, dy: -4, r: size * 0.34, a: 0.28 },
      { dx: 9, dy: 3, r: size * 0.32, a: 0.26 },
      { dx: 2, dy: -7, r: size * 0.28, a: 0.24 }
    ];

    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      var grad = octx.createRadialGradient(cx + b.dx, cy + b.dy, b.r * 0.06, cx + b.dx, cy + b.dy, b.r);
      grad.addColorStop(0, 'rgba(255, 255, 255, ' + b.a + ')');
      grad.addColorStop(0.45, 'rgba(248, 253, 255, ' + (b.a * 0.58) + ')');
      grad.addColorStop(0.78, 'rgba(226, 243, 255, ' + (b.a * 0.18) + ')');
      grad.addColorStop(1, 'rgba(226, 243, 255, 0)');
      octx.fillStyle = grad;
      octx.beginPath();
      octx.arc(cx + b.dx, cy + b.dy, b.r, 0, Math.PI * 2);
      octx.fill();
    }
    puffSprite = off;
  }

  function getGlyphMaskData(ch, fontSize, isItalic, pad) {
    var maskKey = ch + '_' + Math.round(fontSize) + '_' + (isItalic ? 'i' : 'n');
    if (glyphMaskCache[maskKey]) {
      return glyphMaskCache[maskKey];
    }

    var fontStr = (isItalic ? 'italic ' : '') + '400 ' + fontSize + 'px ' + fontFamily;
    sharedMeasureCtx.font = fontStr;
    var metrics = sharedMeasureCtx.measureText(ch);
    var advance = Math.max(metrics.width, fontSize * 0.28);
    var w = Math.ceil(advance + pad * 2);
    var h = Math.ceil(fontSize * 1.48 + pad * 2);
    var drawX = pad;
    var drawY = h * 0.5 + fontSize * 0.34;

    sharedMaskCanvas.width = w;
    sharedMaskCanvas.height = h;
    sharedMaskCtx.clearRect(0, 0, w, h);
    sharedMaskCtx.font = fontStr;
    sharedMaskCtx.textBaseline = 'alphabetic';
    sharedMaskCtx.fillStyle = '#ffffff';
    sharedMaskCtx.fillText(ch, drawX, drawY);

    var samplePoints = [];
    try {
      var imgData = sharedMaskCtx.getImageData(0, 0, w, h).data;
      var step = Math.max(3, Math.floor(fontSize / 11));
      for (var y = 0; y < h; y += step) {
        for (var x = 0; x < w; x += step) {
          var idx = (y * w + x) * 4 + 3;
          if (imgData[idx] > 90) {
            samplePoints.push({ dx: x - w * 0.5, dy: y - h * 0.5 });
          }
        }
      }
    } catch (e) {
      samplePoints.push({ dx: 0, dy: 0 });
    }

    if (glyphMaskCount > 450) {
      glyphMaskCache = {};
      glyphMaskCount = 0;
    }
    var data = { w: w, h: h, drawX: drawX, drawY: drawY, advance: advance, fontStr: fontStr, samplePoints: samplePoints };
    glyphMaskCache[maskKey] = data;
    glyphMaskCount++;
    return data;
  }

  function getGlyphAsset(ch, fontSize, isItalic, themeId) {
    var tid = themeId || currentThemeId;
    var cache = themeGlyphCaches[tid] || themeGlyphCaches.noon;
    var key = ch + '_' + Math.round(fontSize) + '_' + (isItalic ? 'i' : 'n');
    if (cache[key]) {
      return cache[key];
    }

    var theme = SKY_THEMES[tid] || SKY_THEMES.noon;
    var pad = Math.ceil(fontSize * 0.65);
    var mask = getGlyphMaskData(ch, fontSize, isItalic, pad);
    var w = mask.w;
    var h = mask.h;
    var drawX = mask.drawX;
    var drawY = mask.drawY;
    var fontStr = mask.fontStr;

    var lightVecX = theme.sunPos.x - 0.5;
    var lightVecY = theme.sunPos.y - 0.5;
    var backShiftX = -lightVecX * fontSize * 0.14;
    var underShiftY = Math.max(1.4, fontSize * 0.065 - lightVecY * fontSize * 0.06);

    var crisp = document.createElement('canvas');
    crisp.width = w;
    crisp.height = h;
    var cctx = crisp.getContext('2d');
    cctx.font = fontStr;
    cctx.textBaseline = 'alphabetic';

    // 第一层：天光方向柔光背影（同时以 shadowBlur 兜底老内核无 ctx.filter）
    cctx.save();
    if (hasCtxFilter) {
      cctx.filter = 'blur(' + Math.max(4.5, fontSize * 0.17) + 'px)';
    }
    cctx.shadowColor = theme.glyphBackGlow;
    cctx.shadowBlur = Math.max(10, fontSize * 0.3);
    cctx.fillStyle = theme.glyphBackFill;
    cctx.fillText(ch, drawX + backShiftX, drawY + underShiftY);
    cctx.restore();

    // 第二层：柔和底光边 + 轻微错位云絮毛边
    cctx.save();
    if (hasCtxFilter) {
      cctx.filter = 'blur(' + Math.max(2.2, fontSize * 0.075) + 'px)';
    }
    cctx.shadowColor = theme.glyphUnderRim;
    cctx.shadowBlur = Math.max(5, fontSize * 0.15);
    cctx.fillStyle = theme.glyphUnderRim;
    cctx.fillText(ch, drawX + backShiftX * 0.6, drawY + Math.max(1.5, fontSize * 0.055));
    cctx.restore();

    var cloudOffsets = [
      [-1.4, -0.8, 0.28],
      [1.5, -0.7, 0.26],
      [-0.9, 1.3, 0.24],
      [1.2, 1.2, 0.24]
    ];
    cctx.save();
    if (hasCtxFilter) {
      cctx.filter = 'blur(' + Math.max(1.8, fontSize * 0.062) + 'px)';
    } else {
      cctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
      cctx.shadowBlur = Math.max(4, fontSize * 0.14);
    }
    for (var i = 0; i < cloudOffsets.length; i++) {
      var co = cloudOffsets[i];
      cctx.fillStyle = 'rgba(255, 255, 255, ' + co[2] + ')';
      cctx.fillText(ch, drawX + co[0], drawY + co[1]);
    }
    cctx.restore();

    // 第三层：迎光云白主体渐变
    cctx.save();
    if (hasCtxFilter) {
      cctx.filter = 'blur(' + Math.max(0.55, fontSize * 0.016) + 'px)';
    }
    var grad = cctx.createLinearGradient(
      drawX - lightVecX * fontSize * 0.3,
      drawY - fontSize * 0.78,
      drawX + lightVecX * fontSize * 0.3,
      drawY + fontSize * 0.24
    );
    grad.addColorStop(0, theme.glyphTop);
    grad.addColorStop(0.66, theme.glyphMid);
    grad.addColorStop(1, theme.glyphBottom);
    cctx.fillStyle = grad;
    cctx.fillText(ch, drawX, drawY);
    cctx.restore();

    // 雾化态贴图（同时兼容无 ctx.filter 的双层大 shadowBlur 方案）
    var misty = document.createElement('canvas');
    misty.width = w;
    misty.height = h;
    var mctx = misty.getContext('2d');
    mctx.font = fontStr;
    mctx.textBaseline = 'alphabetic';
    if (hasCtxFilter) {
      mctx.filter = 'blur(' + Math.max(6.5, fontSize * 0.22) + 'px)';
      mctx.fillStyle = theme.glyphMistyCore;
      mctx.fillText(ch, drawX, drawY);
      mctx.filter = 'blur(' + Math.max(11, fontSize * 0.36) + 'px)';
      mctx.fillStyle = theme.glyphMistyHalo;
      mctx.fillText(ch, drawX, drawY);
    } else {
      mctx.shadowColor = theme.glyphMistyCore;
      mctx.shadowBlur = Math.max(16, fontSize * 0.48);
      mctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
      mctx.fillText(ch, drawX - 2, drawY);
      mctx.fillText(ch, drawX + 2, drawY);
      mctx.shadowColor = theme.glyphMistyHalo;
      mctx.shadowBlur = Math.max(24, fontSize * 0.65);
      mctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      mctx.fillText(ch, drawX, drawY);
    }

    if (themeGlyphCounts[tid] > 450) {
      themeGlyphCaches[tid] = {};
      themeGlyphCounts[tid] = 0;
      cache = themeGlyphCaches[tid];
    }
    var asset = { crisp: crisp, misty: misty, w: w, h: h, advance: mask.advance, samplePoints: mask.samplePoints };
    cache[key] = asset;
    themeGlyphCounts[tid]++;
    return asset;
  }

  function clearGlyphCaches() {
    themeGlyphCaches.noon = {};
    themeGlyphCaches.dawn = {};
    themeGlyphCaches.sunset = {};
    themeGlyphCaches.dusk = {};
    themeGlyphCounts.noon = 0;
    themeGlyphCounts.dawn = 0;
    themeGlyphCounts.sunset = 0;
    themeGlyphCounts.dusk = 0;
    glyphMaskCache = {};
    glyphMaskCount = 0;
  }

  // -----------------------------------------------------------------
  // 背景柔云与三排版文字布局引擎
  // -----------------------------------------------------------------
  function initBackgroundClouds() {
    bgClouds = [];
    var count = width < 700 ? 11 : 16;
    for (var i = 0; i < count; i++) {
      var depth = 0.25 + Math.random() * 0.75;
      bgClouds.push({
        x: Math.random() * (width + 360) - 180,
        y: Math.random() * height * 0.96,
        rx: (125 + Math.random() * 210) * (0.7 + depth * 0.6),
        ry: (46 + Math.random() * 86) * (0.7 + depth * 0.5),
        depth: depth,
        alpha: 0.08 + depth * 0.14,
        speed: 4 + depth * 12,
        phase: Math.random() * Math.PI * 2
      });
    }

    ambientWisps = [];
    var wispCount = width < 700 ? 14 : 24;
    for (var j = 0; j < wispCount; j++) {
      ambientWisps.push({
        x: Math.random() * width,
        y: Math.random() * height,
        len: 42 + Math.random() * 100,
        alpha: 0.04 + Math.random() * 0.08,
        speed: 14 + Math.random() * 22,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  var CJK_CHAR_RE = /[\u3000-\u303f\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff00-\uffef]/;
  var NO_LINE_START_PUNCT_RE = /^[，。、！？；：”’》」』）,.!?;:\])]/;
  var VERTICAL_ROTATE_RE = /[—–―…（）()《》〈〉「」『』【】“”‘’\-]/;
  var VERTICAL_PUNCT_SHIFT_RE = /[，。、]/;

  function tokenizeParagraph(para) {
    var tokens = [];
    var buffer = '';
    for (var i = 0; i < para.length; i++) {
      var ch = para.charAt(i);
      if (ch === ' ' || ch === '\t') {
        if (buffer) {
          tokens.push(buffer);
          buffer = '';
        }
        tokens.push(' ');
      } else if (CJK_CHAR_RE.test(ch)) {
        if (buffer) {
          tokens.push(buffer);
          buffer = '';
        }
        tokens.push(ch);
      } else {
        buffer += ch;
      }
    }
    if (buffer) tokens.push(buffer);
    return tokens;
  }

  function wrapParagraph(para, fontStr, maxTextWidth) {
    sharedMeasureCtx.font = fontStr;
    var tokens = tokenizeParagraph(para);
    var lines = [];
    var current = '';

    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (tok === ' ') {
        if (current && current.charAt(current.length - 1) !== ' ') {
          if (sharedMeasureCtx.measureText(current + ' ').width <= maxTextWidth) {
            current += ' ';
          } else {
            lines.push(current.replace(/\s+$/, ''));
            current = '';
          }
        }
        continue;
      }

      var candidate = current + tok;
      if (sharedMeasureCtx.measureText(candidate).width <= maxTextWidth) {
        current = candidate;
      } else if (current) {
        if (NO_LINE_START_PUNCT_RE.test(tok) && sharedMeasureCtx.measureText(candidate).width <= maxTextWidth + baseFontSize * 0.65) {
          lines.push(candidate.replace(/\s+$/, ''));
          current = '';
        } else {
          lines.push(current.replace(/\s+$/, ''));
          current = tok;
        }
      } else {
        var sub = '';
        for (var j = 0; j < tok.length; j++) {
          var nextSub = sub + tok.charAt(j);
          if (sharedMeasureCtx.measureText(nextSub).width > maxTextWidth && sub) {
            lines.push(sub);
            sub = tok.charAt(j);
          } else {
            sub = nextSub;
          }
        }
        current = sub;
      }
    }

    if (current.trim().length > 0) {
      lines.push(current.replace(/\s+$/, ''));
    }
    return lines;
  }

  function buildParagraphSpecs() {
    if (!activeMessageText) {
      return DEFAULT_PARAGRAPHS.map(function (text, idx) {
        return {
          text: text,
          isSalutation: idx === 0 && activeLayoutMode === 'letter',
          isSignature: idx === DEFAULT_PARAGRAPHS.length - 1,
          isBlank: false
        };
      });
    }

    var rawLines = activeMessageText.split('\n');
    var specs = [];
    var lastNonBlankIdx = -1;
    for (var k = 0; k < rawLines.length; k++) {
      if (rawLines[k].trim().length > 0) lastNonBlankIdx = k;
    }

    for (var i = 0; i < rawLines.length; i++) {
      var trimmed = rawLines[i].trim();
      if (!trimmed) {
        if (specs.length > 0 && !specs[specs.length - 1].isBlank) {
          specs.push({ text: '', isSalutation: false, isSignature: false, isBlank: true });
        }
        continue;
      }
      var isSignature = specs.length >= 1 && i === lastNonBlankIdx && /^(—|--|——|-\s)/.test(trimmed);
      specs.push({
        text: trimmed,
        isSalutation: false,
        isSignature: isSignature,
        isBlank: false
      });
    }
    return specs;
  }

  function getSafeBounds(isNarrow) {
    if (!isImmersive) {
      var headerRect = skyHeaderEl ? skyHeaderEl.getBoundingClientRect() : null;
      var dockRect = controlDockEl ? controlDockEl.getBoundingClientRect() : null;
      if (headerRect && headerRect.height > 0) {
        cachedSafeTop = Math.ceil(headerRect.bottom) + 22;
      }
      if (dockRect && dockRect.height > 0) {
        cachedSafeBottom = Math.ceil(height - dockRect.top) + 20;
      }
    }
    var topSafe = Math.max(isNarrow ? 116 : 96, cachedSafeTop);
    var bottomSafe = Math.max(isNarrow ? 156 : 142, cachedSafeBottom);
    return { topSafe: topSafe, bottomSafe: bottomSafe };
  }

  function createLetterEntity(cfg) {
    var asset = getGlyphAsset(cfg.char, cfg.fontSize, cfg.isItalic, currentThemeId);
    var homeZ = (Math.sin(cfg.id * 1.91) * 0.65 + Math.cos(cfg.id * 0.73) * 0.35) * 78;
    var waitDove = !!(cfg.waitingForDove && !cfg.alreadyGone);
    var startCondensing = (cfg.condense || waitDove) && !cfg.alreadyGone;

    return {
      id: cfg.id,
      char: cfg.char,
      isItalic: cfg.isItalic,
      asset: asset,
      fontSize: cfg.fontSize,
      homeX: cfg.homeX,
      homeY: cfg.homeY,
      homeZ: homeZ,
      x: cfg.homeX,
      y: cfg.homeY,
      z: startCondensing ? homeZ - 26 : homeZ,
      vx: 0,
      vy: 0,
      vz: 0,
      baseRot: cfg.baseRot || 0,
      rot: cfg.baseRot || 0,
      vRot: 0,
      tiltX: 0,
      tiltY: 0,
      driftX: 0,
      driftY: 0,
      driftRot: cfg.baseRot || 0,
      mistLevel: startCondensing ? 0.94 : 0,
      alpha: cfg.alreadyGone ? 0 : startCondensing ? 0 : 1,
      state: cfg.alreadyGone ? 'gone' : 'intact',
      dissolveProgress: cfg.alreadyGone ? 1 : 0,
      condenseProgress: startCondensing ? 0 : 1,
      condenseDelay: waitDove ? 0 : (startCondensing ? cfg.condenseDelay : 0),
      waitingForDove: waitDove,
      hoverLevel: 0,
      phase: cfg.id * 0.57 + Math.random() * Math.PI * 2,
      floatSpeed: 0.65 + (cfg.id % 7) * 0.11,
      disorderBiasX: (Math.random() - 0.35) * 1.4,
      disorderBiasY: (Math.random() - 0.55) * 1.2,
      disorderSpin: (Math.random() - 0.5) * 0.85,
      hitRadius: Math.max(cfg.fontSize * 0.58, cfg.advance * 0.72),
      wakeExposure: 0
    };
  }

  function layoutVerticalLetters(paraSpecs, cfg) {
    var availableHeight = Math.max(190, height - cfg.topSafe - cfg.bottomSafe);
    var scaleFactor = clamp(params.fontScale || 1, 0.7, 1.45);
    var baseCandidate = clamp(
      cfg.isNarrow ? width * 0.072 : Math.min(width * 0.042, height * 0.056),
      21,
      42
    );
    var candidateFontSize = clamp(baseCandidate * scaleFactor, 14, 58);

    var columns = [];
    var colStep = candidateFontSize * 1.62;
    var charStep = candidateFontSize * 1.18;

    for (var attempt = 0; attempt < 7; attempt++) {
      columns = [];
      colStep = candidateFontSize * (cfg.isNarrow ? 1.5 : 1.68);
      charStep = candidateFontSize * 1.18;

      for (var p = 0; p < paraSpecs.length; p++) {
        var spec = paraSpecs[p];
        if (spec.isBlank) continue;
        var cleanChars = Array.from(spec.text).filter(function (c) { return c !== '\t'; });
        var colFontSize = spec.isSignature ? candidateFontSize * 0.8 : candidateFontSize;
        var stepForCol = spec.isSignature ? colFontSize * 1.16 : charStep;
        var maxForCol = Math.max(4, Math.floor((availableHeight - colFontSize * 0.5) / stepForCol));

        var idx = 0;
        while (idx < cleanChars.length) {
          columns.push({
            chars: cleanChars.slice(idx, idx + maxForCol),
            fontSize: colFontSize,
            charStep: stepForCol,
            isSignature: spec.isSignature
          });
          idx += maxForCol;
        }
      }

      var totalWidth = Math.max(1, columns.length) * colStep;
      if (totalWidth <= cfg.maxTextWidth || candidateFontSize <= 14.5) break;
      candidateFontSize = Math.max(14, candidateFontSize * clamp(cfg.maxTextWidth / totalWidth, 0.74, 0.92));
    }

    baseFontSize = candidateFontSize;
    var totalCols = columns.length;
    var startColX = width * 0.5 + (Math.max(0, totalCols - 1) * colStep) * 0.5;

    var maxBodyHeight = 0;
    for (var m = 0; m < columns.length; m++) {
      if (!columns[m].isSignature) {
        maxBodyHeight = Math.max(maxBodyHeight, columns[m].chars.length * columns[m].charStep);
      }
    }
    if (maxBodyHeight === 0 && columns.length > 0) {
      maxBodyHeight = columns[0].chars.length * columns[0].charStep;
    }

    var usableCenterY = cfg.topSafe + availableHeight * 0.49;
    var baseTopY = Math.max(cfg.topSafe + baseFontSize * 0.58, usableCenterY - maxBodyHeight * 0.5 + baseFontSize * 0.5);

    var newLetters = [];
    var charGlobalId = 0;
    var activeDelivery = !!(cfg.preserveDelivery && dove.active && dove.mode === 'delivery');

    for (var colIdx = 0; colIdx < columns.length; colIdx++) {
      var col = columns[colIdx];
      var colX = startColX - colIdx * colStep;
      var colHeight = col.chars.length * col.charStep;
      var startY = baseTopY;
      if (col.isSignature && maxBodyHeight > colHeight) {
        startY = baseTopY + Math.min(maxBodyHeight - colHeight, availableHeight * 0.36);
      }

      for (var rowIdx = 0; rowIdx < col.chars.length; rowIdx++) {
        var ch = col.chars[rowIdx];
        if (ch !== ' ') {
          var id = charGlobalId;
          var alreadyGone = cfg.preserveGoneSet ? !!cfg.preserveGoneSet[id] : false;
          var isRotate = VERTICAL_ROTATE_RE.test(ch);
          var isPunctShift = VERTICAL_PUNCT_SHIFT_RE.test(ch);
          var homeX = colX + (isPunctShift ? col.fontSize * 0.14 : 0);
          var homeY = startY + rowIdx * col.charStep - (isPunctShift ? col.fontSize * 0.14 : 0);

          var waitDoveHere = cfg.deliveryWave
            ? true
            : (activeDelivery ? (dove.deliveryDir === 1 ? dove.x < homeX + 8 : dove.x > homeX - 8) : false);
          var condenseDelay = waitDoveHere ? 0 : 0.08 + colIdx * 0.09 + rowIdx * 0.018;

          newLetters.push(createLetterEntity({
            id: id,
            char: ch,
            isItalic: false,
            fontSize: col.fontSize,
            homeX: homeX,
            homeY: homeY,
            baseRot: isRotate ? Math.PI * 0.5 : 0,
            advance: col.fontSize,
            alreadyGone: alreadyGone,
            condense: cfg.condense || waitDoveHere,
            waitingForDove: waitDoveHere,
            condenseDelay: condenseDelay
          }));
        }
        charGlobalId++;
      }
    }

    return newLetters;
  }

  function layoutLetters(options) {
    var opts = options || {};
    var preserveGoneSet = opts.preserveGoneSet || null;
    var condense = !!opts.condense;
    var deliveryWave = !!opts.deliveryWave;
    var preserveDelivery = !!opts.preserveDelivery;

    var isNarrow = width < 720;
    var maxTextWidth = isNarrow ? Math.min(width * 0.82, 500) : Math.min(width * 0.74, 920);
    var safe = getSafeBounds(isNarrow);
    var topSafe = safe.topSafe;
    var bottomSafe = safe.bottomSafe;
    var paraSpecs = buildParagraphSpecs();

    if (activeLayoutMode === 'vertical') {
      letters = layoutVerticalLetters(paraSpecs, {
        preserveGoneSet: preserveGoneSet,
        condense: condense,
        deliveryWave: deliveryWave,
        preserveDelivery: preserveDelivery,
        topSafe: topSafe,
        bottomSafe: bottomSafe,
        maxTextWidth: maxTextWidth,
        isNarrow: isNarrow
      });
      hoveredLetter = null;
      updateEpilogueState();
      return;
    }

    var scaleFactor = clamp(params.fontScale || 1, 0.7, 1.45);
    var baseCandidate = clamp(
      isNarrow ? width * 0.062 : Math.min(width * 0.036, height * 0.056),
      20,
      44
    );
    var candidateFontSize = clamp(baseCandidate * scaleFactor, 14, 60);
    var availableHeight = Math.max(185, height - topSafe - bottomSafe);
    var isPoemMode = activeLayoutMode === 'poem';

    var layoutLines = [];
    var lineHeight = candidateFontSize * 1.48;
    var totalHeight = 0;

    for (var attempt = 0; attempt < 6; attempt++) {
      layoutLines = [];
      lineHeight = candidateFontSize * (isPoemMode ? (isNarrow ? 1.54 : 1.62) : (isNarrow ? 1.44 : 1.52));
      var paragraphGap = candidateFontSize * (isPoemMode ? 0.5 : 0.6);

      for (var pIndex = 0; pIndex < paraSpecs.length; pIndex++) {
        var spec = paraSpecs[pIndex];
        if (spec.isBlank) {
          layoutLines.push({ isGap: true, height: paragraphGap * 0.85 });
          continue;
        }
        var paraFontSize = spec.isSignature
          ? candidateFontSize * 0.82
          : spec.isSalutation
            ? candidateFontSize * 1.06
            : candidateFontSize;
        var isItalic = spec.isSalutation || spec.isSignature;
        var fontStr = (isItalic ? 'italic ' : '') + '400 ' + paraFontSize + 'px ' + fontFamily;

        var wrapped = wrapParagraph(spec.text, fontStr, maxTextWidth);
        for (var wIdx = 0; wIdx < wrapped.length; wIdx++) {
          var lineText = wrapped[wIdx];
          sharedMeasureCtx.font = fontStr;
          layoutLines.push({
            text: lineText,
            fontSize: paraFontSize,
            isItalic: isItalic,
            isSignature: spec.isSignature,
            lineWidth: sharedMeasureCtx.measureText(lineText).width
          });
        }

        if (pIndex < paraSpecs.length - 1 && !paraSpecs[pIndex + 1].isBlank) {
          var nextIsSig = paraSpecs[pIndex + 1].isSignature;
          if (!isPoemMode || nextIsSig) {
            layoutLines.push({ isGap: true, height: nextIsSig ? paragraphGap * 0.72 : paragraphGap });
          }
        }
      }

      totalHeight = 0;
      for (var tIdx = 0; tIdx < layoutLines.length; tIdx++) {
        totalHeight += layoutLines[tIdx].isGap ? layoutLines[tIdx].height : lineHeight;
      }

      if (totalHeight <= availableHeight || candidateFontSize <= 14.5) break;
      var ratio = Math.sqrt(availableHeight / totalHeight);
      candidateFontSize = Math.max(14, candidateFontSize * clamp(ratio, 0.72, 0.92));
    }

    baseFontSize = candidateFontSize;

    var blockWidth = maxTextWidth;
    if (activeMessageText || isPoemMode) {
      var maxMeasured = 0;
      for (var lIdx = 0; lIdx < layoutLines.length; lIdx++) {
        if (!layoutLines[lIdx].isGap) {
          maxMeasured = Math.max(maxMeasured, layoutLines[lIdx].lineWidth);
        }
      }
      blockWidth = clamp(maxMeasured, Math.min(180, maxTextWidth), maxTextWidth);
    }

    var startX = (width - blockWidth) * 0.5;
    var usableCenterY = topSafe + (height - topSafe - bottomSafe) * 0.49;
    var cursorY = Math.max(topSafe + baseFontSize * 0.58, usableCenterY - totalHeight * 0.5 + baseFontSize * 0.5);

    var newLetters = [];
    var charGlobalId = 0;
    var visualLineIndex = 0;
    var nonGapLines = 0;
    for (var nIdx = 0; nIdx < layoutLines.length; nIdx++) {
      if (!layoutLines[nIdx].isGap) nonGapLines++;
    }
    var activeDelivery = !!(preserveDelivery && dove.active && dove.mode === 'delivery');

    for (var i = 0; i < layoutLines.length; i++) {
      var line = layoutLines[i];
      if (line.isGap) {
        cursorY += line.height;
        continue;
      }

      var lFontStr = (line.isItalic ? 'italic ' : '') + '400 ' + line.fontSize + 'px ' + fontFamily;
      sharedMeasureCtx.font = lFontStr;

      var cursorX = startX;
      if (isPoemMode) {
        cursorX = (width - line.lineWidth) * 0.5;
      } else if (line.isSignature) {
        cursorX = startX + Math.max(0, blockWidth - line.lineWidth);
      } else if (activeMessageText && nonGapLines <= 3) {
        cursorX = (width - line.lineWidth) * 0.5;
      }

      for (var cIdx = 0; cIdx < line.text.length; cIdx++) {
        var ch = line.text.charAt(cIdx);
        var advance = sharedMeasureCtx.measureText(ch).width;
        if (ch !== ' ' && ch !== '\t') {
          var id = charGlobalId;
          var alreadyGone = preserveGoneSet ? !!preserveGoneSet[id] : false;
          var homeX = cursorX + advance * 0.5;
          var homeY = cursorY;

          var waitDoveHere = deliveryWave
            ? true
            : (activeDelivery ? (dove.deliveryDir === 1 ? dove.x < homeX + 8 : dove.x > homeX - 8) : false);
          var condenseDelay = waitDoveHere ? 0 : 0.08 + visualLineIndex * 0.07 + cIdx * 0.01;

          newLetters.push(createLetterEntity({
            id: id,
            char: ch,
            isItalic: line.isItalic,
            fontSize: line.fontSize,
            homeX: homeX,
            homeY: homeY,
            baseRot: 0,
            advance: advance,
            alreadyGone: alreadyGone,
            condense: condense || waitDoveHere,
            waitingForDove: waitDoveHere,
            condenseDelay: condenseDelay
          }));
        }
        charGlobalId++;
        cursorX += advance;
      }

      visualLineIndex++;
      cursorY += lineHeight;
    }

    letters = newLetters;
    hoveredLetter = null;
    updateEpilogueState();
  }

  // -----------------------------------------------------------------
  // 粒子、风痕与白鸽系统
  // -----------------------------------------------------------------
  function spawnCloudParticle(opts) {
    if (cloudParticles.length > 460) {
      cloudParticles.shift();
    }
    cloudParticles.push({
      x: opts.x,
      y: opts.y,
      vx: opts.vx || 0,
      vy: opts.vy || 0,
      size: opts.size || 24,
      grow: typeof opts.grow === 'number' ? opts.grow : 14,
      alpha: typeof opts.alpha === 'number' ? opts.alpha : 0.65,
      life: 0,
      maxLife: opts.maxLife || 1.6,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.9,
      stretch: opts.stretch || 1,
      angle: opts.angle || 0
    });
  }

  function dissolveLetter(letter, reason, pushVx, pushVy) {
    if (letter.state !== 'intact') return;
    var why = reason || 'click';
    var pvx = pushVx || 0;
    var pvy = pushVy || 0;
    letter.state = 'dissolving';
    letter.dissolveProgress = 0;

    if (why === 'click') {
      soundEngine.playDissolvePuff();
      if (bridge) bridge.vibrateLight();
    }

    var proj = project3D(letter.x, letter.y, letter.z);
    var pts = letter.asset.samplePoints;
    var targetCount = why === 'click' ? 28 : 16;
    var stride = Math.max(1, Math.floor(pts.length / targetCount));
    var ambientWindX = 18 + params.wind * 58;
    var ambientWindY = -8 - params.wind * 16;

    for (var i = 0; i < pts.length; i += stride) {
      var p = pts[i];
      var px = proj.sx + p.dx * proj.scale;
      var py = proj.sy + p.dy * proj.scale;
      var burstAngle = Math.atan2(p.dy, p.dx) + (Math.random() - 0.5) * 0.9;
      var burstSpeed = (why === 'click' ? 14 : 24) + Math.random() * 28;

      spawnCloudParticle({
        x: px,
        y: py,
        vx: Math.cos(burstAngle) * burstSpeed + ambientWindX * (0.45 + Math.random() * 0.55) + pvx * 0.32,
        vy: Math.sin(burstAngle) * burstSpeed + ambientWindY * (0.45 + Math.random() * 0.55) + pvy * 0.32,
        size: (14 + Math.random() * 19) * proj.scale,
        grow: 22 + Math.random() * 22,
        alpha: 0.42 + Math.random() * 0.32,
        maxLife: 1.35 + Math.random() * 1.1,
        stretch: why === 'wake' ? 1.55 : 1.15,
        angle: Math.atan2(pvy + ambientWindY, pvx + ambientWindX)
      });
    }
  }

  function getDoveWingTipWorld() {
    var s = dove.scale * (width < 700 ? 0.88 : 1.05);
    var flap = Math.sin(dove.wingPhase);
    var localTipX = -24 - flap * 5;
    var localTipY = -30 + flap * 32;
    var facingLeft = Math.cos(dove.angle) < 0;
    var flipY = facingLeft ? -1 : 1;

    var sx = localTipX * s;
    var sy = localTipY * flipY * s;
    var cosA = Math.cos(dove.angle);
    var sinA = Math.sin(dove.angle);

    return {
      x: dove.x + sx * cosA - sy * sinA,
      y: dove.y + sx * sinA + sy * cosA
    };
  }

  function spawnFeatherFromWingTip(count) {
    if (!dove.active || dove.opacity < 0.25) return;
    var n = count || 1;
    var tip = getDoveWingTipWorld();
    for (var i = 0; i < n; i++) {
      if (feathers.length >= 24) feathers.shift();
      feathers.push({
        x: tip.x + (Math.random() - 0.5) * 10,
        y: tip.y + (Math.random() - 0.5) * 8,
        vx: dove.vx * 0.14 + (Math.random() - 0.5) * 26,
        vy: dove.vy * 0.1 + 8 + Math.random() * 14,
        length: 12 + Math.random() * 6,
        width: 3.4 + Math.random() * 1.6,
        rot: Math.random() * Math.PI * 2,
        baseTilt: (Math.random() - 0.5) * 0.65,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 2.1 + Math.random() * 1.2,
        fallSpeed: 17 + Math.random() * 13,
        life: 0,
        maxLife: 3.1 + Math.random() * 1.4,
        alpha: 0.72 + Math.random() * 0.2
      });
    }
  }

  function emitDoveAirflow(dt) {
    dove.trailTimer += dt;
    var speed = Math.hypot(dove.vx, dove.vy);
    var dirX = dove.headingX;
    var dirY = dove.headingY;
    var perpX = -dirY;
    var perpY = dirX;
    var reachScale = 0.65 + params.reach * 1.15;

    if (dove.trailTimer >= 0.024) {
      dove.trailTimer = 0;
      var wingSpread = (16 + Math.sin(dove.wingPhase) * 8) * dove.scale;
      var ribbonCount = speed > 65 ? 2 : 1;

      for (var r = 0; r < ribbonCount; r++) {
        var side = r === 0 ? -1 : 1;
        var offset = (side * wingSpread * (0.65 + Math.random() * 0.55)) * reachScale * 0.72;
        var startX = dove.x - dirX * 14 + perpX * offset;
        var startY = dove.y - dirY * 14 + perpY * offset;

        windRibbons.push({
          points: [{ x: startX, y: startY }],
          vx: -dirX * (45 + speed * 0.16) + params.wind * 32 + (Math.random() - 0.5) * 18,
          vy: -dirY * (45 + speed * 0.16) - 6 + (Math.random() - 0.5) * 18,
          curl: (Math.random() - 0.5) * 1.6,
          width: 1.1 + Math.random() * 1.9,
          alpha: (0.22 + Math.min(speed / 500, 0.25)) * dove.opacity,
          life: 0,
          maxLife: 0.72 + Math.random() * 0.55,
          maxPoints: 15
        });
      }

      if (windRibbons.length > 84) {
        windRibbons.splice(0, windRibbons.length - 84);
      }

      var wakeOffset = (Math.random() - 0.5) * 34 * reachScale;
      spawnCloudParticle({
        x: dove.x - dirX * 18 + perpX * wakeOffset,
        y: dove.y - dirY * 18 + perpY * wakeOffset,
        vx: -dirX * (28 + speed * 0.12) + dirX * 12 + params.wind * 25,
        vy: -dirY * (28 + speed * 0.12) + dirY * 12 - 5,
        size: (18 + Math.random() * 19) * (0.85 + params.reach * 0.45),
        grow: 26 + Math.random() * 18,
        alpha: 0.24 * dove.opacity,
        maxLife: 0.95 + Math.random() * 0.65,
        stretch: 2.1 + Math.random() * 0.85,
        angle: Math.atan2(dirY, dirX)
      });
    }
  }

  function startDoveDelivery(duration) {
    if (pointer.isDown) return;
    var dur = duration || 2.35;
    var dir = activeLayoutMode === 'vertical' ? -1 : 1;
    dove.active = true;
    dove.mode = 'delivery';
    dove.releasing = false;
    dove.deliveryElapsed = 0;
    dove.deliveryDuration = dur;
    dove.deliveryDir = dir;
    dove.deliveryStartY = height * 0.52;
    dove.deliveryEndY = height * 0.28;
    dove.deliveryDroppedFeather = false;
    dove.x = dir === 1 ? -75 : width + 75;
    dove.y = dove.deliveryStartY;
    dove.vx = dir * (width / dur);
    dove.vy = -34;
    dove.headingX = dir;
    dove.headingY = -0.16;
    dove.angle = Math.atan2(dove.headingY, dove.headingX);
    dove.prevAngle = dove.angle;
    dove.opacity = 0;
    dove.wingSpeed = 8.4;
    soundEngine.playDoveSwoosh();
  }

  function project3D(x, y, z) {
    var cx = width * 0.5;
    var cy = height * 0.5;
    var scale = camera.focalLength / (camera.focalLength - z);
    return {
      sx: cx + (x - cx - camera.x * (z * 0.0045 + 0.35)) * scale,
      sy: cy + (y - cy - camera.y * (z * 0.0045 + 0.35)) * scale,
      scale: scale
    };
  }

  // -----------------------------------------------------------------
  // 指针交互（统一兼容触摸与 PC 模拟器）
  // -----------------------------------------------------------------
  function isAnyModalOpen() {
    return (writeModal && !writeModal.hidden) || (postcardModal && !postcardModal.hidden);
  }

  function findHitLetter(px, py) {
    var best = null;
    var bestDist = Infinity;
    for (var i = 0; i < letters.length; i++) {
      var l = letters[i];
      if (l.state !== 'intact' || l.alpha < 0.25) continue;
      var proj = project3D(l.x, l.y, l.z);
      var dist = Math.hypot(px - proj.sx, py - proj.sy);
      var radius = l.hitRadius * proj.scale;
      if (dist <= radius && dist < bestDist) {
        best = l;
        bestDist = dist;
      }
    }
    return best;
  }

  function summonDove(x, y) {
    pointer.longPressActive = true;
    var wasInteractive = dove.active && dove.mode === 'interactive';
    dove.active = true;
    dove.mode = 'interactive';
    dove.releasing = false;
    hoveredLetter = null;

    var enterDirX = Math.abs(pointer.vx) > 20 ? (pointer.vx > 0 ? 1 : -1) : 1;
    dove.x = x - enterDirX * 26;
    dove.y = y + 10;
    dove.vx = enterDirX * 80;
    dove.vy = -18;
    dove.headingX = enterDirX;
    dove.headingY = -0.15;
    dove.angle = Math.atan2(dove.headingY, dove.headingX);
    dove.prevAngle = dove.angle;
    dove.opacity = Math.max(dove.opacity, 0.15);

    if (!wasInteractive) {
      soundEngine.playDoveSwoosh();
      if (bridge) bridge.vibrateLight();
    }

    for (var i = 0; i < 6; i++) {
      spawnCloudParticle({
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 18,
        vx: enterDirX * (25 + Math.random() * 35),
        vy: -10 + (Math.random() - 0.5) * 22,
        size: 16 + Math.random() * 14,
        grow: 18,
        alpha: 0.28,
        maxLife: 0.9,
        stretch: 1.7,
        angle: dove.angle
      });
    }
  }

  function releaseDove() {
    if (dove.active && dove.mode === 'interactive' && !dove.releasing) {
      dove.releasing = true;
      var boost = 115;
      dove.vx = dove.vx * 0.55 + dove.headingX * boost;
      dove.vy = dove.vy * 0.55 + dove.headingY * boost - 38;
    }
  }

  function markInteracted() {
    if (!pointer.hasInteracted) {
      pointer.hasInteracted = true;
      if (gestureHint) gestureHint.classList.add('is-subtle');
    }
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (typeof e.button === 'number' && e.button !== 0 && e.pointerType === 'mouse') return;
    if (isAnyModalOpen()) return;
    e.preventDefault();
    markInteracted();

    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {}

    pointer.isDown = true;
    pointer.pointerId = e.pointerId;
    pointer.downTime = performance.now();
    pointer.downX = e.clientX;
    pointer.downY = e.clientY;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.prevX = e.clientX;
    pointer.prevY = e.clientY;
    pointer.vx = 0;
    pointer.vy = 0;
    pointer.hasMovedFar = false;
    pointer.longPressActive = false;

    clearTimeout(pointer.longPressTimer);
    pointer.longPressTimer = setTimeout(function () {
      if (pointer.isDown && !pointer.longPressActive) {
        summonDove(pointer.x, pointer.y);
      }
    }, 210);
  });

  canvas.addEventListener('pointermove', function (e) {
    var nx = e.clientX;
    var ny = e.clientY;
    camera.targetX = ((nx / Math.max(width, 1)) - 0.5) * 24;
    camera.targetY = ((ny / Math.max(height, 1)) - 0.5) * 18;

    if (!pointer.isDown) {
      if (e.pointerType !== 'touch' && !isAnyModalOpen()) {
        hoveredLetter = findHitLetter(nx, ny);
      }
      return;
    }
    if (e.pointerId !== pointer.pointerId) return;
    e.preventDefault();

    var dx = nx - pointer.x;
    var dy = ny - pointer.y;
    pointer.vx = lerp(pointer.vx, dx * 48, 0.35);
    pointer.vy = lerp(pointer.vy, dy * 48, 0.35);
    pointer.prevX = pointer.x;
    pointer.prevY = pointer.y;
    pointer.x = nx;
    pointer.y = ny;

    var totalMove = Math.hypot(nx - pointer.downX, ny - pointer.downY);
    if (totalMove > 14) {
      pointer.hasMovedFar = true;
      if (!pointer.longPressActive && performance.now() - pointer.downTime > 85) {
        clearTimeout(pointer.longPressTimer);
        summonDove(nx, ny);
      }
    }
  });

  canvas.addEventListener('pointerleave', function () {
    hoveredLetter = null;
  });

  function handlePointerEnd(e) {
    if (!pointer.isDown || e.pointerId !== pointer.pointerId) return;
    clearTimeout(pointer.longPressTimer);

    var elapsed = performance.now() - pointer.downTime;
    var moveDist = Math.hypot(e.clientX - pointer.downX, e.clientY - pointer.downY);

    if (!pointer.longPressActive && elapsed < 260 && moveDist < 16) {
      var hit = findHitLetter(e.clientX, e.clientY);
      if (hit) dissolveLetter(hit, 'click', 0, 0);
    } else if (pointer.longPressActive) {
      releaseDove();
    }

    pointer.isDown = false;
    pointer.pointerId = null;
    pointer.longPressActive = false;
  }

  canvas.addEventListener('pointerup', handlePointerEnd);
  canvas.addEventListener('pointercancel', handlePointerEnd);
  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  // -----------------------------------------------------------------
  // 天色切换、写信、3:4 明信片渲染与原生小红书发布/存相册
  // -----------------------------------------------------------------
  function persistPreferences() {
    if (!bridge) return;
    bridge.setStorageData('cloud_letter_prefs', {
      theme: currentThemeId,
      fontScale: params.fontScale
    });
  }

  function setSkyTheme(themeId, persist) {
    if (!SKY_THEMES[themeId] || currentThemeId === themeId) return;
    currentThemeId = themeId;

    if (themeId === 'noon') {
      document.body.removeAttribute('data-theme');
    } else {
      document.body.setAttribute('data-theme', themeId);
    }

    for (var i = 0; i < themeChips.length; i++) {
      var chip = themeChips[i];
      var isMatch = chip.getAttribute('data-theme') === themeId;
      chip.classList.toggle('is-active', isMatch);
      chip.setAttribute('aria-checked', isMatch ? 'true' : 'false');
    }

    for (var j = 0; j < letters.length; j++) {
      var l = letters[j];
      l.asset = getGlyphAsset(l.char, l.fontSize, l.isItalic, currentThemeId);
    }
    for (var k = 0; k < fadingOutLetters.length; k++) {
      var f = fadingOutLetters[k];
      f.asset = getGlyphAsset(f.char, f.fontSize, f.isItalic, currentThemeId);
    }

    if (persist && bridge) {
      bridge.vibrateLight();
      persistPreferences();
    }
  }

  if (themeSwitcher) {
    themeSwitcher.addEventListener('click', function (e) {
      var target = e.target;
      while (target && target !== themeSwitcher && !target.classList.contains('theme-chip')) {
        target = target.parentNode;
      }
      if (!target || !target.getAttribute) return;
      var tid = target.getAttribute('data-theme');
      if (tid) setSkyTheme(tid, true);
    });
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', function () {
      var isOn = soundEngine.toggle();
      soundBtn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      showSkyToast(isOn ? '已开启晴空微风声' : '已静音', 1500);
    });
  }

  // 生成 1080×1440（3:4 小红书黄金比例）高清云中明信片 PNG DataURL
  function renderPostcardDataUrl(includeStamp) {
    var nowSec = performance.now() / 1000;
    var outW = 1080;
    var outH = 1440;
    var off = document.createElement('canvas');
    off.width = outW;
    off.height = outH;
    var octx = off.getContext('2d', { alpha: false });

    // 1. 直接在 1080x1440 离屏画布铺满当前晴空渐变、太阳晕光与远景流云（任何屏幕比例均零接缝）
    var bgGrad = octx.createLinearGradient(0, 0, 0, outH);
    bgGrad.addColorStop(0, rgbToCss(renderedSky.stops[0]));
    bgGrad.addColorStop(0.38, rgbToCss(renderedSky.stops[1]));
    bgGrad.addColorStop(0.76, rgbToCss(renderedSky.stops[2]));
    bgGrad.addColorStop(1, rgbToCss(renderedSky.stops[3]));
    octx.fillStyle = bgGrad;
    octx.fillRect(0, 0, outW, outH);

    var sunX = outW * renderedSky.sunPos.x;
    var sunY = outH * renderedSky.sunPos.y;
    var sunGlow = octx.createRadialGradient(sunX, sunY, 18, sunX, sunY, outH * 0.68);
    sunGlow.addColorStop(0, rgbaToCss(renderedSky.sunCore));
    sunGlow.addColorStop(0.45, rgbaToCss(renderedSky.sunMid));
    sunGlow.addColorStop(1, rgbaToCss(renderedSky.sunEdge));
    octx.fillStyle = sunGlow;
    octx.fillRect(0, 0, outW, outH);

    var scaleBgX = outW / Math.max(width, 1);
    var scaleBgY = outH / Math.max(height, 1);
    for (var bi = 0; bi < bgClouds.length; bi++) {
      var bc = bgClouds[bi];
      octx.save();
      octx.translate(bc.x * scaleBgX, bc.y * scaleBgY);
      octx.scale((bc.rx * scaleBgX) / 60, (bc.ry * scaleBgY) / 60);
      octx.globalAlpha = bc.alpha;
      octx.drawImage(puffSprite, -60, -60, 120, 120);
      octx.restore();
    }

    // 2. 计算当前可见云字包围盒，等比居中映射到 3:4 黄金留白区（不裁字、不变形）
    var minX = Infinity;
    var maxX = -Infinity;
    var minY = Infinity;
    var maxY = -Infinity;
    var visibleCount = 0;
    for (var li = 0; li < letters.length; li++) {
      var lt = letters[li];
      if (lt.state === 'gone' || lt.alpha <= 0.05) continue;
      var lp = project3D(lt.x, lt.y, lt.z);
      var padChar = (lt.fontSize || 24) * 0.72;
      if (lp.x - padChar < minX) minX = lp.x - padChar;
      if (lp.x + padChar > maxX) maxX = lp.x + padChar;
      if (lp.y - padChar < minY) minY = lp.y - padChar;
      if (lp.y + padChar > maxY) maxY = lp.y + padChar;
      visibleCount++;
    }

    if (visibleCount < 3 || !isFinite(minX)) {
      minX = width * 0.1;
      maxX = width * 0.9;
      minY = height * 0.22;
      maxY = height * 0.78;
    } else {
      minX -= 22;
      maxX += 22;
      minY -= 26;
      maxY += 26;
    }

    var boxW = Math.max(120, maxX - minX);
    var boxH = Math.max(120, maxY - minY);
    var padSide = outW * 0.08;
    var padTop = outH * 0.11;
    var padBottom = includeStamp ? outH * 0.16 : outH * 0.11;
    var availW = outW - padSide * 2;
    var availH = outH - padTop - padBottom;
    var fitScale = clamp(Math.min(availW / boxW, availH / boxH), 0.95, 2.85);

    var centerSrcX = (minX + maxX) * 0.5;
    var centerSrcY = (minY + maxY) * 0.5;
    var targetCenterX = outW * 0.5;
    var targetCenterY = padTop + availH * 0.5;
    var offsetX = targetCenterX - centerSrcX * fitScale;
    var offsetY = targetCenterY - centerSrcY * fitScale;

    // 3. 将云字、云雾粒子、余韵文案、风丝、白羽与白鸽直接矢量清晰渲染到 1080x1440 画布
    var prevCtx = ctx;
    try {
      ctx = octx;
      octx.save();
      octx.translate(offsetX, offsetY);
      octx.scale(fitScale, fitScale);
      drawLetters(nowSec);
      drawCloudParticles();
      drawEpilogue(nowSec);
      drawWindRibbons();
      drawFeathers();
      drawWhiteDove();
      octx.restore();
    } finally {
      ctx = prevCtx;
    }

    // 4. 可选底部极简晴空邮戳（提升小红书明信片仪式感）
    if (includeStamp) {
      var theme = SKY_THEMES[currentThemeId] || SKY_THEMES.noon;
      var now = new Date();
      var months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      var dayStr = String(now.getDate());
      if (dayStr.length < 2) dayStr = '0' + dayStr;
      var stampText = months[now.getMonth()] + ' ' + dayStr + ' · ' + theme.labelCn + ' · 云中来信';

      octx.save();
      octx.fillStyle = theme.stampInk;
      octx.font = '500 24px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText(stampText, outW * 0.5, outH - 72);

      // 极克制暖色小火漆点
      octx.fillStyle = 'rgba(222, 132, 122, 0.78)';
      octx.beginPath();
      octx.arc(outW * 0.5, outH - 108, 4.5, 0, Math.PI * 2);
      octx.fill();
      octx.restore();
    }

    return off.toDataURL('image/png');
  }

  function refreshPostcardPreview() {
    var withStamp = stampCheckbox ? !!stampCheckbox.checked : true;
    currentPostcardDataUrl = renderPostcardDataUrl(withStamp);
    if (postcardPreviewImg) {
      postcardPreviewImg.src = currentPostcardDataUrl;
    }
  }

  function openPostcardModal() {
    if (!postcardModal) return;
    hoveredLetter = null;
    if (postcardFeedbackEl) postcardFeedbackEl.textContent = '';
    refreshPostcardPreview();
    postcardModal.hidden = false;
    postcardModal.setAttribute('aria-hidden', 'false');
    if (bridge) bridge.vibrateLight();
  }

  function closePostcardModal() {
    if (!postcardModal) return;
    postcardModal.hidden = true;
    postcardModal.setAttribute('aria-hidden', 'true');
    if (postcardFeedbackEl) postcardFeedbackEl.textContent = '';
  }

  if (postcardBtn) postcardBtn.addEventListener('click', openPostcardModal);
  if (dockPostcardBtn) dockPostcardBtn.addEventListener('click', openPostcardModal);
  if (closePostcardBtn) closePostcardBtn.addEventListener('click', closePostcardModal);
  if (postcardBackdrop) postcardBackdrop.addEventListener('click', closePostcardModal);
  if (stampCheckbox) stampCheckbox.addEventListener('change', refreshPostcardPreview);
  if (refreshPostcardBtn) {
    refreshPostcardBtn.addEventListener('click', function () {
      refreshPostcardPreview();
      if (postcardFeedbackEl) postcardFeedbackEl.textContent = '已重新定格当前晴空画面';
    });
  }

  if (saveAlbumBtn && !(window.xhs && window.xhs.miniTool)) {
    saveAlbumBtn.textContent = '下载明信片 PNG';
    saveAlbumBtn.addEventListener('click', function () {
      var link = document.createElement('a');
      if (!('download' in link) || !currentPostcardDataUrl) {
        postcardFeedbackEl.textContent = '请长按或右键点击预览图保存。';
        return;
      }
      link.download = '云中来信.png';
      link.href = currentPostcardDataUrl;
      link.click();
      postcardFeedbackEl.textContent = '已请求下载。也可以长按或右键保存预览图。';
    });
  } else if (saveAlbumBtn) {
    saveAlbumBtn.addEventListener('click', async function () {
      if (isPostcardBusy) return;
      isPostcardBusy = true;
      if (postcardFeedbackEl) postcardFeedbackEl.textContent = '正在保存到相册…';
      try {
        if (!currentPostcardDataUrl) refreshPostcardPreview();
        var res = bridge
          ? await bridge.saveImageToAlbum(currentPostcardDataUrl)
          : { ok: false, message: '请在小红书真机预览中保存相册' };
        if (postcardFeedbackEl) postcardFeedbackEl.textContent = res.message;
        if (res.ok) showSkyToast(res.message, 2200);
      } finally {
        isPostcardBusy = false;
      }
    });
  }

  if (postNoteBtn) {
    postNoteBtn.addEventListener('click', async function () {
      if (isPostcardBusy) return;
      isPostcardBusy = true;
      if (postcardFeedbackEl) postcardFeedbackEl.textContent = '正在唤起小红书发布页…';
      try {
        if (!currentPostcardDataUrl) refreshPostcardPreview();
        var theme = SKY_THEMES[currentThemeId] || SKY_THEMES.noon;
        var res = bridge
          ? await bridge.postPhotoNote(currentPostcardDataUrl, {
              title: '云中来信 · ' + theme.labelCn,
              content: '把想说的话写进天空，轻触字母化雾消散，长按召一只白鸽携信掠风。点下方小工具也能定制你的云中明信片。'
            })
          : { ok: false, message: '请在小红书真机预览中使用一键发笔记' };
        if (postcardFeedbackEl) postcardFeedbackEl.textContent = res.message;
      } finally {
        isPostcardBusy = false;
      }
    });
  }

  if (shareImageBtn) {
    shareImageBtn.addEventListener('click', async function () {
      if (isPostcardBusy) return;
      isPostcardBusy = true;
      try {
        if (!currentPostcardDataUrl) refreshPostcardPreview();
        var res = bridge
          ? await bridge.sharePostcardImage(currentPostcardDataUrl)
          : { ok: false, message: '当前环境暂不支持分享' };
        if (postcardFeedbackEl) postcardFeedbackEl.textContent = res.message;
      } finally {
        isPostcardBusy = false;
      }
    });
  }

  // 写信浮层逻辑
  function setPendingLayoutUI(mode) {
    pendingLayoutMode = isValidLayout(mode) ? mode : 'letter';
    for (var i = 0; i < layoutChips.length; i++) {
      var chip = layoutChips[i];
      var match = chip.getAttribute('data-layout') === pendingLayoutMode;
      chip.classList.toggle('is-active', match);
      chip.setAttribute('aria-checked', match ? 'true' : 'false');
    }
  }

  function clearActivePresetUI() {
    for (var i = 0; i < presetChips.length; i++) {
      presetChips[i].classList.remove('is-active');
    }
  }

  function updateLetterCounter() {
    if (!letterInput || !letterCountEl) return;
    letterCountEl.textContent = letterInput.value.length + ' / ' + MAX_MESSAGE_LENGTH;
  }

  function openWriteModal() {
    if (!writeModal) return;
    hoveredLetter = null;
    letterInput.value = activeMessageText || '';
    writeFeedbackEl.textContent = '';
    setPendingLayoutUI(activeLayoutMode);
    clearActivePresetUI();
    updateLetterCounter();
    writeModal.hidden = false;
    writeModal.setAttribute('aria-hidden', 'false');
  }

  function closeWriteModal() {
    if (!writeModal) return;
    writeModal.hidden = true;
    writeModal.setAttribute('aria-hidden', 'true');
    writeFeedbackEl.textContent = '';
  }

  function transitionOldLettersToMist() {
    var ambientWindX = 24 + params.wind * 64;
    for (var i = 0; i < letters.length; i++) {
      var l = letters[i];
      if (l.state === 'gone') continue;
      fadingOutLetters.push(Object.assign({}, l, {
        vx: l.vx + ambientWindX * (0.4 + Math.random() * 0.45) + (Math.random() - 0.5) * 28,
        vy: l.vy - 18 - Math.random() * 24,
        fadeLife: 0,
        fadeDuration: 0.46 + Math.random() * 0.18
      }));

      if (i % 2 === 0) {
        var proj = project3D(l.x, l.y, l.z);
        spawnCloudParticle({
          x: proj.sx,
          y: proj.sy,
          vx: ambientWindX * (0.55 + Math.random() * 0.4),
          vy: -14 - Math.random() * 20,
          size: (18 + Math.random() * 14) * proj.scale,
          grow: 26,
          alpha: 0.24 * l.alpha,
          maxLife: 1.05 + Math.random() * 0.45,
          stretch: 1.45,
          angle: -0.2
        });
      }
    }
  }

  function applyLetterContent(newTextOrNull, newLayoutMode) {
    transitionOldLettersToMist();
    activeMessageText = newTextOrNull;
    activeLayoutMode = isValidLayout(newLayoutMode) ? newLayoutMode : 'letter';
    epilogueActive = false;
    epilogueOpacity = 0;
    resetBtn.classList.remove('is-epilogue');
    startDoveDelivery(2.15);
    layoutLetters({
      preserveGoneSet: null,
      condense: true,
      deliveryWave: true
    });
  }

  if (presetChipsContainer) {
    presetChipsContainer.addEventListener('click', function (e) {
      var target = e.target;
      while (target && target !== presetChipsContainer && !target.classList.contains('preset-chip')) {
        target = target.parentNode;
      }
      if (!target || !target.getAttribute) return;
      var pid = target.getAttribute('data-preset');
      var preset = pid ? LETTER_PRESETS[pid] : null;
      if (!preset) return;

      letterInput.value = preset.text;
      updateLetterCounter();
      setPendingLayoutUI(preset.layout);
      for (var i = 0; i < presetChips.length; i++) {
        presetChips[i].classList.toggle('is-active', presetChips[i] === target);
      }
      writeFeedbackEl.textContent = '已填入灵感诗笺，点击「化作云字」即可放飞';
    });
  }

  if (layoutSwitcher) {
    layoutSwitcher.addEventListener('click', function (e) {
      var target = e.target;
      while (target && target !== layoutSwitcher && !target.classList.contains('layout-chip')) {
        target = target.parentNode;
      }
      if (!target || !target.getAttribute) return;
      var mode = target.getAttribute('data-layout');
      if (mode) setPendingLayoutUI(mode);
    });
  }

  if (writeBtn) writeBtn.addEventListener('click', openWriteModal);
  if (closeWriteBtn) closeWriteBtn.addEventListener('click', closeWriteModal);
  if (cancelWriteBtn) cancelWriteBtn.addEventListener('click', closeWriteModal);
  if (writeBackdrop) writeBackdrop.addEventListener('click', closeWriteModal);
  if (letterInput) {
    letterInput.addEventListener('input', function () {
      updateLetterCounter();
      clearActivePresetUI();
      writeFeedbackEl.textContent = '';
    });
  }

  if (applyLetterBtn) {
    applyLetterBtn.addEventListener('click', function () {
      var clean = sanitizeMessageText(letterInput.value);
      if (!clean) {
        writeFeedbackEl.textContent = '请先写下一段文字，或点选上方灵感诗笺。';
        return;
      }
      var isDefaultMatch = clean === DEFAULT_LETTER_TEXT && pendingLayoutMode === 'letter';
      applyLetterContent(isDefaultMatch ? null : clean, pendingLayoutMode);
      closeWriteModal();
    });
  }

  if (restoreDefaultBtn) {
    restoreDefaultBtn.addEventListener('click', function () {
      applyLetterContent(null, 'letter');
      closeWriteModal();
    });
  }

  // 参数绑定
  windSlider.addEventListener('input', function () {
    params.wind = Number(windSlider.value) / 100;
    windValueEl.textContent = windSlider.value + '%';
  });

  disorderSlider.addEventListener('input', function () {
    params.disorder = Number(disorderSlider.value) / 100;
    disorderValueEl.textContent = disorderSlider.value + '%';
  });

  reachSlider.addEventListener('input', function () {
    params.reach = Number(reachSlider.value) / 100;
    reachValueEl.textContent = reachSlider.value + '%';
  });

  var fontPrefSaveTimer = null;
  function applyFontScale(scaleVal, shouldPersist) {
    var clamped = clamp(scaleVal, 0.7, 1.45);
    params.fontScale = clamped;
    var pct = Math.round(clamped * 100);
    if (fontSizeSlider) fontSizeSlider.value = String(pct);
    if (fontSizeValueEl) fontSizeValueEl.textContent = pct + '%';

    var goneSet = {};
    var hasGone = false;
    for (var i = 0; i < letters.length; i++) {
      if (letters[i].state === 'gone' || letters[i].state === 'dissolving') {
        goneSet[letters[i].id] = true;
        hasGone = true;
      }
    }
    layoutLetters({
      preserveGoneSet: hasGone ? goneSet : null,
      condense: false,
      deliveryWave: false,
      preserveDelivery: dove.active && dove.mode === 'delivery'
    });

    if (shouldPersist) {
      clearTimeout(fontPrefSaveTimer);
      fontPrefSaveTimer = setTimeout(persistPreferences, 280);
    }
  }

  if (fontSizeSlider) {
    fontSizeSlider.addEventListener('input', function () {
      applyFontScale(Number(fontSizeSlider.value) / 100, true);
    });
  }

  function setImmersiveMode(enable) {
    isImmersive = !!enable;
    if (skyStageEl) {
      skyStageEl.classList.toggle('is-immersive', isImmersive);
    }
    if (immersiveBtn) {
      immersiveBtn.setAttribute('aria-pressed', isImmersive ? 'true' : 'false');
    }
    if (exitImmersiveBtn) {
      exitImmersiveBtn.hidden = !isImmersive;
    }
    if (bridge) bridge.vibrateLight();
    if (isImmersive) {
      showSkyToast('已收起设置 · 沉浸晴空', 1800);
    }
  }

  if (immersiveBtn) {
    immersiveBtn.addEventListener('click', function () {
      setImmersiveMode(true);
    });
  }

  if (exitImmersiveBtn) {
    exitImmersiveBtn.addEventListener('pointerdown', function (e) {
      e.stopPropagation();
    });
    exitImmersiveBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setImmersiveMode(false);
    });
  }

  resetBtn.addEventListener('click', function () {
    cloudParticles = [];
    windRibbons = [];
    feathers = [];
    fadingOutLetters = [];
    dove.active = false;
    dove.mode = 'none';
    dove.releasing = false;
    dove.opacity = 0;
    epilogueActive = false;
    epilogueOpacity = 0;
    resetBtn.classList.remove('is-epilogue');
    layoutLetters({ preserveGoneSet: null, condense: true, deliveryWave: false });
    if (bridge) bridge.vibrateLight();
  });

  function updateEpilogueState() {
    if (letters.length === 0) {
      epilogueActive = false;
    } else {
      var goneCount = 0;
      for (var i = 0; i < letters.length; i++) {
        if (letters[i].state === 'gone') goneCount++;
      }
      epilogueActive = goneCount / letters.length > 0.9;
    }
    resetBtn.classList.toggle('is-epilogue', epilogueActive);
  }

  // -----------------------------------------------------------------
  // 主物理更新与渲染循环
  // -----------------------------------------------------------------
  function update(dt, t) {
    var targetTheme = SKY_THEMES[currentThemeId] || SKY_THEMES.noon;
    var skyLerp = Math.min(1, dt * 7.5);
    for (var s = 0; s < 4; s++) {
      var targetRgb = hexToRgb(targetTheme.skyStops[s]);
      for (var c = 0; c < 3; c++) {
        renderedSky.stops[s][c] = lerp(renderedSky.stops[s][c], targetRgb[c], skyLerp);
      }
      renderedSky.sunCore[s] = lerp(renderedSky.sunCore[s], targetTheme.sunCore[s], skyLerp);
      renderedSky.sunMid[s] = lerp(renderedSky.sunMid[s], targetTheme.sunMid[s], skyLerp);
      renderedSky.sunEdge[s] = lerp(renderedSky.sunEdge[s], targetTheme.sunEdge[s], skyLerp);
    }
    renderedSky.sunPos.x = lerp(renderedSky.sunPos.x, targetTheme.sunPos.x, skyLerp);
    renderedSky.sunPos.y = lerp(renderedSky.sunPos.y, targetTheme.sunPos.y, skyLerp);

    camera.x = lerp(camera.x, camera.targetX, Math.min(1, dt * 3.5));
    camera.y = lerp(camera.y, camera.targetY, Math.min(1, dt * 3.5));

    var baseSkySpeed = 0.55 + params.wind * 1.9;
    for (var bc = 0; bc < bgClouds.length; bc++) {
      var cloud = bgClouds[bc];
      cloud.x += cloud.speed * baseSkySpeed * dt;
      cloud.y += Math.sin(t * 0.25 + cloud.phase) * 2.5 * dt;
      if (cloud.x - cloud.rx > width + 180) {
        cloud.x = -cloud.rx - 140;
        cloud.y = Math.random() * height * 0.92;
      }
    }

    for (var wi = 0; wi < ambientWisps.length; wi++) {
      var wisp = ambientWisps[wi];
      wisp.x += wisp.speed * (0.45 + params.wind * 2.1) * dt;
      wisp.y += Math.sin(t * 0.9 + wisp.phase) * 5 * dt;
      if (wisp.x - wisp.len > width + 40) {
        wisp.x = -wisp.len - 20;
        wisp.y = Math.random() * height;
      }
    }

    dove.featherCooldown = Math.max(0, dove.featherCooldown - dt);
    if (dove.active) {
      dove.prevAngle = dove.angle;

      if (dove.mode === 'delivery') {
        dove.deliveryElapsed += dt;
        var p = clamp(dove.deliveryElapsed / dove.deliveryDuration, 0, 1);
        var smoothP = p * p * (3 - 2 * p);
        var startX = dove.deliveryDir === 1 ? -65 : width + 65;
        var endX = dove.deliveryDir === 1 ? width + 85 : -85;
        var nextX = lerp(startX, endX, smoothP);
        var arch = Math.sin(p * Math.PI) * (-height * 0.085);
        var wave = Math.sin(p * Math.PI * 2.2) * 14;
        var nextY = lerp(dove.deliveryStartY, dove.deliveryEndY, smoothP) + arch + wave;

        var safeDt = Math.max(dt, 0.001);
        dove.vx = (nextX - dove.x) / safeDt;
        dove.vy = (nextY - dove.y) / safeDt;
        dove.x = nextX;
        dove.y = nextY;

        var dSpeed = Math.hypot(dove.vx, dove.vy) || 1;
        dove.headingX = dove.vx / dSpeed;
        dove.headingY = dove.vy / dSpeed;
        dove.angle = Math.atan2(dove.headingY, dove.headingX);
        dove.wingSpeed = 7.8 + Math.sin(p * Math.PI) * 2.4;
        dove.wingPhase += dove.wingSpeed * dt;

        var fadeIn = p < 0.14 ? p / 0.14 : 1;
        var fadeOut = p > 0.82 ? (1 - p) / 0.18 : 1;
        dove.opacity = clamp(fadeIn * fadeOut * 0.95, 0, 1);

        if (!dove.deliveryDroppedFeather && p > 0.44 && p < 0.62) {
          dove.deliveryDroppedFeather = true;
          spawnFeatherFromWingTip(Math.random() < 0.45 ? 2 : 1);
        }
        if (dove.opacity > 0.12) emitDoveAirflow(dt);
        if (p >= 1) {
          dove.active = false;
          dove.mode = 'none';
          dove.opacity = 0;
        }
      } else if (!dove.releasing) {
        dove.opacity = Math.min(1, dove.opacity + dt * 4.5);
        var dx = pointer.x - dove.x;
        var dy = pointer.y - dove.y;
        dove.vx += (dx * 13.5 - dove.vx * 5.4) * dt;
        dove.vy += (dy * 13.5 - dove.vy * 5.4) * dt;

        if (Math.hypot(dx, dy) < 18) {
          dove.vx += Math.cos(t * 2.2) * 18 * dt;
          dove.vy += Math.sin(t * 3.1) * 14 * dt;
        }

        dove.x += dove.vx * dt;
        dove.y += dove.vy * dt;

        var speed = Math.hypot(dove.vx, dove.vy);
        if (speed > 14) {
          dove.headingX = lerp(dove.headingX, dove.vx / speed, Math.min(1, dt * 8.5));
          dove.headingY = lerp(dove.headingY, dove.vy / speed, Math.min(1, dt * 8.5));
          var hLen = Math.hypot(dove.headingX, dove.headingY) || 1;
          dove.headingX /= hLen;
          dove.headingY /= hLen;
        }

        dove.angle = Math.atan2(dove.headingY, dove.headingX);
        var crossTurn = dove.headingX * dove.vy - dove.headingY * dove.vx;
        dove.bank = lerp(dove.bank, clamp(crossTurn * 0.0025, -0.55, 0.55), Math.min(1, dt * 6));
        dove.wingSpeed = lerp(dove.wingSpeed, 6.2 + Math.min(speed * 0.018, 6.5), Math.min(1, dt * 5));
        dove.wingPhase += dove.wingSpeed * dt;

        var angleDelta = dove.angle - dove.prevAngle;
        while (angleDelta > Math.PI) angleDelta -= Math.PI * 2;
        while (angleDelta < -Math.PI) angleDelta += Math.PI * 2;
        var turnRate = Math.abs(angleDelta) / Math.max(dt, 0.001);

        if ((Math.abs(dove.bank) > 0.24 || turnRate > 1.8) && dove.featherCooldown <= 0 && Math.random() < 0.38) {
          spawnFeatherFromWingTip(Math.random() < 0.35 ? 2 : 1);
          dove.featherCooldown = 0.55 + Math.random() * 0.55;
        }
        emitDoveAirflow(dt);
      } else {
        dove.opacity -= dt * 1.15;
        dove.vx *= Math.pow(0.92, dt * 60);
        dove.vy = dove.vy * Math.pow(0.94, dt * 60) - 22 * dt;
        dove.x += dove.vx * dt;
        dove.y += dove.vy * dt;
        dove.wingPhase += 5.4 * dt;
        dove.angle = Math.atan2(dove.vy, dove.vx);

        if (dove.opacity > 0.18) {
          emitDoveAirflow(dt);
        } else if (dove.opacity <= 0) {
          dove.active = false;
          dove.mode = 'none';
          dove.releasing = false;
          dove.opacity = 0;
        }
      }
    }

    for (var ri = windRibbons.length - 1; ri >= 0; ri--) {
      var r = windRibbons[ri];
      r.life += dt;
      if (r.life >= r.maxLife) {
        windRibbons.splice(ri, 1);
        continue;
      }
      var head = r.points[0];
      var cosA = Math.cos(r.curl * dt);
      var sinA = Math.sin(r.curl * dt);
      var nvx = r.vx * cosA - r.vy * sinA;
      var nvy = r.vx * sinA + r.vy * cosA;
      r.vx = nvx * Math.pow(0.975, dt * 60);
      r.vy = nvy * Math.pow(0.975, dt * 60);
      r.points.unshift({ x: head.x + r.vx * dt, y: head.y + r.vy * dt });
      if (r.points.length > r.maxPoints) r.points.pop();
    }

    for (var fi = fadingOutLetters.length - 1; fi >= 0; fi--) {
      var fl = fadingOutLetters[fi];
      fl.fadeLife += dt;
      var prog = clamp(fl.fadeLife / fl.fadeDuration, 0, 1);
      fl.x += fl.vx * dt;
      fl.y += fl.vy * dt;
      fl.mistLevel = clamp(fl.mistLevel + dt * 1.8, 0, 1);
      fl.alpha = Math.max(0, (1 - prog) * 0.9);
      if (prog >= 1) fadingOutLetters.splice(fi, 1);
    }

    var reachPx = (95 + params.reach * 235) * (width < 700 ? 0.8 : 1);
    var doveSpeed = Math.hypot(dove.vx, dove.vy);
    var windStrength = params.wind;
    var disorderStrength = params.disorder;
    var sweptLetterThisFrame = false;
    var stateChangedToGone = false;

    for (var li = 0; li < letters.length; li++) {
      var l = letters[li];
      if (l.state === 'gone') continue;

      var isHovered = l === hoveredLetter && l.state === 'intact';
      l.hoverLevel = lerp(l.hoverLevel, isHovered ? 1 : 0, Math.min(1, dt * (isHovered ? 10 : 6)));

      if (l.waitingForDove) {
        var deliveryRunning = dove.active && dove.mode === 'delivery';
        var dovePassed = deliveryRunning && (
          dove.deliveryDir === 1 ? dove.x >= l.homeX + 8 : dove.x <= l.homeX - 8
        );
        if (!deliveryRunning || dovePassed) {
          l.waitingForDove = false;
          l.condenseDelay = 0;
        } else {
          l.alpha = 0;
          continue;
        }
      }

      if (l.condenseProgress < 1) {
        if (l.condenseDelay > 0) {
          l.condenseDelay = Math.max(0, l.condenseDelay - dt);
        } else {
          l.condenseProgress = Math.min(1, l.condenseProgress + dt * 1.9);
          var ease = 1 - Math.pow(1 - l.condenseProgress, 3);
          l.alpha = ease;
          l.mistLevel = (1 - ease) * 0.94;
          l.z = lerp(l.homeZ - 26, l.homeZ, ease);
        }
      }

      if (l.state === 'dissolving') {
        l.dissolveProgress += dt * 2.15;
        l.mistLevel = clamp(l.mistLevel + dt * 2.4, 0, 1);
        l.alpha = Math.max(0, 1 - l.dissolveProgress);
        l.x += (l.vx + 16 + windStrength * 45) * dt;
        l.y += (l.vy - 10) * dt;
        if (l.dissolveProgress >= 1) {
          l.state = 'gone';
          l.alpha = 0;
          stateChangedToGone = true;
        }
        continue;
      }

      var n = skyNoise(l.homeX, l.homeY, t * (0.65 + windStrength * 0.9));
      var floatX = Math.sin(t * l.floatSpeed + l.phase) * (2.5 + disorderStrength * 11) + n * windStrength * 16;
      var floatY = Math.cos(t * l.floatSpeed * 0.86 + l.phase) * (3.2 + disorderStrength * 12);
      var floatZ = Math.sin(t * 0.55 + l.phase) * (10 + disorderStrength * 26);

      var targetDriftX = l.disorderBiasX * disorderStrength * 34 + windStrength * disorderStrength * 28;
      var targetDriftY = l.disorderBiasY * disorderStrength * 24 - windStrength * disorderStrength * 9;
      var targetDriftRot = l.baseRot + l.disorderSpin * disorderStrength * 0.28 + n * windStrength * 0.08;

      l.driftX = lerp(l.driftX, targetDriftX, Math.min(1, dt * 0.7));
      l.driftY = lerp(l.driftY, targetDriftY, Math.min(1, dt * 0.7));
      l.driftRot = lerp(l.driftRot, targetDriftRot, Math.min(1, dt * 0.8));

      var anchorX = l.homeX + l.driftX + floatX;
      var anchorY = l.homeY + l.driftY + floatY;
      var anchorZ = l.homeZ + floatZ;

      var springK = lerp(2.8, 0.55, clamp(disorderStrength * 0.6 + l.mistLevel * 0.65, 0, 1));
      l.vx += (anchorX - l.x) * springK * dt;
      l.vy += (anchorY - l.y) * springK * dt;
      if (l.condenseProgress >= 1) {
        l.vz += (anchorZ - l.z) * 1.8 * dt;
      }

      l.vx += (windStrength * 14 + n * windStrength * 22) * dt;
      l.vy += (-windStrength * 3.5 + Math.cos(t * 0.9 + l.phase) * windStrength * 8) * dt;

      if (dove.active && dove.mode === 'interactive' && dove.opacity > 0.1 && l.condenseProgress > 0.4) {
        var proj = project3D(l.x, l.y, l.z);
        var rx = proj.sx - dove.x;
        var ry = proj.sy - dove.y;
        var along = rx * dove.headingX + ry * dove.headingY;
        var across = -rx * dove.headingY + ry * dove.headingX;

        var wakeCenterShift = -reachPx * 0.28;
        var normAlong = (along - wakeCenterShift) / (reachPx * 1.18);
        var normAcross = across / (reachPx * 0.68);
        var wakeDist = Math.hypot(normAlong, normAcross);

        if (wakeDist < 1) {
          var influence = Math.pow(1 - wakeDist, 1.65) * dove.opacity;
          if (influence > 0.32) sweptLetterThisFrame = true;
          var airSpeed = 120 + Math.min(doveSpeed, 620) * 0.95;
          var vortexSign = across >= 0 ? 1 : -1;
          var perpX = -dove.headingY;
          var perpY = dove.headingX;

          l.vx += (dove.headingX * airSpeed * 1.85 + perpX * vortexSign * airSpeed * 0.42) * influence * dt * 2.2;
          l.vy += (dove.headingY * airSpeed * 1.85 + perpY * vortexSign * airSpeed * 0.42) * influence * dt * 2.2;
          l.vz += (18 + Math.sin(l.phase + t * 4) * 35) * influence * dt * 2.0;
          l.vRot += vortexSign * influence * (1.8 + doveSpeed * 0.004) * dt;

          l.mistLevel = clamp(l.mistLevel + influence * dt * (1.15 + doveSpeed * 0.0024), 0, 1);
          l.wakeExposure += influence * dt * (1.35 + doveSpeed * 0.0032);

          if (Math.random() < influence * 0.3) {
            spawnCloudParticle({
              x: proj.sx + (Math.random() - 0.5) * l.fontSize * 0.4,
              y: proj.sy + (Math.random() - 0.5) * l.fontSize * 0.4,
              vx: dove.headingX * (45 + doveSpeed * 0.25) + (Math.random() - 0.5) * 20,
              vy: dove.headingY * (45 + doveSpeed * 0.25) - 6 + (Math.random() - 0.5) * 20,
              size: 12 + Math.random() * 14,
              grow: 18,
              alpha: 0.28 * influence,
              maxLife: 0.95 + Math.random() * 0.65,
              stretch: 1.9,
              angle: dove.angle
            });
          }

          if (l.wakeExposure > 0.56 && l.mistLevel > 0.54) {
            dissolveLetter(l, 'wake', dove.vx + dove.headingX * 90, dove.vy + dove.headingY * 90);
            continue;
          }
        }
      }

      var drag = Math.pow(0.915, dt * 60);
      l.vx *= drag;
      l.vy *= drag;
      l.vz *= Math.pow(0.9, dt * 60);
      l.vRot *= Math.pow(0.89, dt * 60);

      l.x += l.vx * dt;
      l.y += l.vy * dt;
      if (l.condenseProgress >= 1) {
        l.z = clamp(l.z + l.vz * dt, -160, 180);
      }
      l.rot += l.vRot * dt;
      l.rot = lerp(l.rot, l.driftRot, Math.min(1, dt * 1.1));

      if (l.condenseProgress >= 1 && l.mistLevel > 0 && l.mistLevel < 0.72) {
        l.mistLevel = Math.max(0, l.mistLevel - dt * 0.08);
      }

      l.tiltY = clamp(l.vx * 0.0022 + Math.sin(t * 0.7 + l.phase) * disorderStrength * 0.14, -0.42, 0.42);
      l.tiltX = clamp(l.vy * 0.0022 + Math.cos(t * 0.6 + l.phase) * disorderStrength * 0.12, -0.35, 0.35);
    }

    if (sweptLetterThisFrame && dove.active && dove.mode === 'interactive' && dove.featherCooldown <= 0 && Math.random() < 0.28) {
      spawnFeatherFromWingTip(Math.random() < 0.3 ? 2 : 1);
      dove.featherCooldown = 0.6 + Math.random() * 0.65;
    }

    if (stateChangedToGone) updateEpilogueState();
    epilogueOpacity = lerp(epilogueOpacity, epilogueActive ? 1 : 0, Math.min(1, dt * 2.4));

    for (var fei = feathers.length - 1; fei >= 0; fei--) {
      var f = feathers[fei];
      f.life += dt;
      if (f.life >= f.maxLife) {
        feathers.splice(fei, 1);
        continue;
      }
      f.swayPhase += f.swaySpeed * dt;
      var windX = 16 + params.wind * 56 + skyNoise(f.x, f.y, t * 0.9) * 18;
      f.vx = lerp(f.vx, windX + Math.cos(f.swayPhase) * 24, Math.min(1, dt * 1.8));
      f.vy = lerp(f.vy, f.fallSpeed + Math.sin(f.swayPhase * 2) * 4, Math.min(1, dt * 2.2));
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.rot = f.baseTilt + Math.sin(f.swayPhase) * 0.48;
    }

    for (var pi = cloudParticles.length - 1; pi >= 0; pi--) {
      var cp = cloudParticles[pi];
      cp.life += dt;
      if (cp.life >= cp.maxLife) {
        cloudParticles.splice(pi, 1);
        continue;
      }
      var pn = skyNoise(cp.x, cp.y, t * 1.1);
      cp.vx += (params.wind * 18 + pn * 16) * dt;
      cp.vy += (-6 + Math.cos(t + cp.rot) * 9) * dt;
      cp.vx *= Math.pow(0.975, dt * 60);
      cp.vy *= Math.pow(0.975, dt * 60);
      cp.x += cp.vx * dt;
      cp.y += cp.vy * dt;
      cp.size += cp.grow * dt;
      cp.rot += cp.vRot * dt;
    }

    soundEngine.update(doveSpeed, dove.opacity);
  }

  function drawSkyBackground() {
    var grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, rgbToCss(renderedSky.stops[0]));
    grad.addColorStop(0.38, rgbToCss(renderedSky.stops[1]));
    grad.addColorStop(0.76, rgbToCss(renderedSky.stops[2]));
    grad.addColorStop(1, rgbToCss(renderedSky.stops[3]));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    var sx = width * renderedSky.sunPos.x;
    var sy = height * renderedSky.sunPos.y;
    var sunGlow = ctx.createRadialGradient(
      sx - camera.x * 0.6,
      sy - camera.y * 0.6,
      10,
      sx,
      sy,
      Math.max(width, height) * 0.68
    );
    sunGlow.addColorStop(0, rgbaToCss(renderedSky.sunCore));
    sunGlow.addColorStop(0.45, rgbaToCss(renderedSky.sunMid));
    sunGlow.addColorStop(1, rgbaToCss(renderedSky.sunEdge));
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, width, height);

    for (var i = 0; i < bgClouds.length; i++) {
      var c = bgClouds[i];
      ctx.save();
      ctx.translate(c.x - camera.x * c.depth * 0.55, c.y - camera.y * c.depth * 0.45);
      ctx.scale(c.rx / 60, c.ry / 60);
      ctx.globalAlpha = c.alpha;
      ctx.drawImage(puffSprite, -60, -60, 120, 120);
      ctx.restore();
    }

    ctx.save();
    ctx.lineCap = 'round';
    for (var j = 0; j < ambientWisps.length; j++) {
      var w = ambientWisps[j];
      var gradLine = ctx.createLinearGradient(w.x, w.y, w.x + w.len, w.y - 6);
      gradLine.addColorStop(0, 'rgba(255, 255, 255, 0)');
      gradLine.addColorStop(0.5, 'rgba(255, 255, 255, ' + w.alpha + ')');
      gradLine.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.strokeStyle = gradLine;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(w.x, w.y);
      ctx.quadraticCurveTo(w.x + w.len * 0.5, w.y - 5, w.x + w.len, w.y - 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSingleGlyph(l, t, isFadingOut) {
    var proj = project3D(l.x, l.y, l.z);
    var depthAlpha = clamp(0.84 + (l.z + 100) / 520, 0.66, 1);
    var baseAlpha = l.alpha * depthAlpha;
    if (baseAlpha <= 0.01) return;

    var hover = isFadingOut ? 0 : (l.hoverLevel || 0);
    var tremorX = hover > 0.01 ? Math.sin(t * 14 + l.id * 1.7) * 1.35 * hover : 0;
    var tremorY = hover > 0.01 ? Math.cos(t * 11 + l.id * 2.3) * 1.0 * hover : 0;
    var tremorRot = hover > 0.01 ? Math.sin(t * 12 + l.id) * 0.03 * hover : 0;
    var hoverScale = 1 + hover * 0.045;

    var scaleX = proj.scale * Math.cos(l.tiltY) * hoverScale;
    var scaleY = proj.scale * Math.cos(l.tiltX) * hoverScale;
    var w = l.asset.w;
    var h = l.asset.h;

    var depthDeviation = clamp(Math.abs(l.z) / 110, 0, 1);
    var depthMist = lerp(0.08, 0.22, depthDeviation);
    var effectiveMist = clamp(depthMist + l.mistLevel * (1 - depthMist), 0, 1);

    ctx.save();
    ctx.translate(proj.sx + tremorX, proj.sy + tremorY);
    ctx.rotate(l.rot + tremorRot);
    ctx.scale(scaleX, scaleY);

    var crispAlpha = baseAlpha * clamp(1 - effectiveMist * 0.92, 0, 1);
    if (crispAlpha > 0.01) {
      ctx.globalAlpha = crispAlpha;
      ctx.drawImage(l.asset.crisp, -w * 0.5, -h * 0.5, w, h);
    }

    var mistAlpha = baseAlpha * clamp(effectiveMist * 1.15, 0, 1);
    if (mistAlpha > 0.01) {
      var mistExpand = 1 + effectiveMist * 0.24;
      ctx.globalAlpha = mistAlpha * 0.9;
      ctx.drawImage(
        l.asset.misty,
        -w * 0.5 * mistExpand,
        -h * 0.5 * mistExpand,
        w * mistExpand,
        h * mistExpand
      );
    }

    ctx.restore();
  }

  function drawLetters(t) {
    var renderList = [];
    for (var f = 0; f < fadingOutLetters.length; f++) {
      renderList.push({ item: fadingOutLetters[f], fading: true });
    }
    for (var i = 0; i < letters.length; i++) {
      if (letters[i].state !== 'gone') {
        renderList.push({ item: letters[i], fading: false });
      }
    }
    renderList.sort(function (a, b) { return a.item.z - b.item.z; });
    for (var r = 0; r < renderList.length; r++) {
      drawSingleGlyph(renderList[r].item, t, renderList[r].fading);
    }
  }

  function drawEpilogue(t) {
    if (epilogueOpacity <= 0.01) return;
    var theme = SKY_THEMES[currentThemeId] || SKY_THEMES.noon;
    var pulse = 0.9 + Math.sin(t * 1.15) * 0.08;
    var cx = width * 0.5 - camera.x * 0.28;
    var cy = height * 0.45 - camera.y * 0.24;
    var mainSize = clamp(width < 700 ? width * 0.054 : width * 0.026, 19, 30);
    var subSize = clamp(mainSize * 0.48, 12, 15);

    ctx.save();
    ctx.globalAlpha = epilogueOpacity * pulse;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = theme.epilogueGlow;
    ctx.shadowBlur = 16;

    ctx.font = 'italic 400 ' + mainSize + 'px ' + fontFamily;
    ctx.fillStyle = theme.epilogueMain;
    ctx.fillText('The wind has delivered your letter.', cx, cy);
    ctx.fillText('The wind has delivered your letter.', cx, cy);

    ctx.shadowBlur = 10;
    ctx.font = '400 ' + subSize + 'px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillStyle = theme.epilogueSub;
    ctx.fillText('云散风清 · 信已寄达', cx, cy + mainSize * 1.32);
    ctx.restore();
  }

  function drawWindRibbons() {
    if (windRibbons.length === 0) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (var i = 0; i < windRibbons.length; i++) {
      var r = windRibbons[i];
      if (r.points.length < 3) continue;
      var progress = r.life / r.maxLife;
      var alpha = r.alpha * Math.sin(progress * Math.PI);
      if (alpha <= 0.008) continue;

      var head = r.points[0];
      var tail = r.points[r.points.length - 1];
      var grad = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
      grad.addColorStop(0, 'rgba(255, 255, 255, ' + alpha + ')');
      grad.addColorStop(0.55, 'rgba(242, 250, 255, ' + (alpha * 0.65) + ')');
      grad.addColorStop(1, 'rgba(235, 248, 255, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = r.width * (1 - progress * 0.35);
      ctx.beginPath();
      ctx.moveTo(r.points[0].x, r.points[0].y);
      for (var j = 1; j < r.points.length - 1; j++) {
        var xc = (r.points[j].x + r.points[j + 1].x) * 0.5;
        var yc = (r.points[j].y + r.points[j + 1].y) * 0.5;
        ctx.quadraticCurveTo(r.points[j].x, r.points[j].y, xc, yc);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFeathers() {
    if (feathers.length === 0) return;
    var theme = SKY_THEMES[currentThemeId] || SKY_THEMES.noon;
    for (var i = 0; i < feathers.length; i++) {
      var f = feathers[i];
      var progress = f.life / f.maxLife;
      var fadeIn = progress < 0.12 ? progress / 0.12 : 1;
      var fadeOut = progress > 0.55 ? 1 - (progress - 0.55) / 0.45 : 1;
      var alpha = f.alpha * fadeIn * Math.max(0, fadeOut);
      if (alpha <= 0.01) continue;

      var flutterScaleY = 0.55 + 0.45 * Math.abs(Math.cos(f.swayPhase * 0.7));
      var hl = f.length * 0.5;
      var hw = f.width * flutterScaleY;

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.globalAlpha = alpha;
      ctx.shadowColor = theme.doveShadow;
      ctx.shadowBlur = 5;

      ctx.fillStyle = theme.featherFill;
      ctx.beginPath();
      ctx.moveTo(-hl, 0.4);
      ctx.bezierCurveTo(-hl * 0.35, -hw * 1.15, hl * 0.45, -hw * 0.95, hl, -0.3);
      ctx.bezierCurveTo(hl * 0.5, hw * 0.88, -hl * 0.3, hw * 1.05, -hl, 0.4);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = theme.featherQuill;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(-hl * 0.9, 0.3);
      ctx.quadraticCurveTo(0, -hw * 0.15, hl * 0.85, -0.2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawDoveWingShape(tipX, tipY, rootFrontX, rootFrontY, rootBackX, rootBackY, featherSpread) {
    // 带 4 瓣初级飞羽尾缘弧度的精致白鸽翅膀轮廓（比例克制匀称，告别细长尖角）
    var midLeadX = lerp(rootFrontX, tipX, 0.52) + 3.2;
    var midLeadY = lerp(rootFrontY, tipY, 0.56) - 1.2;

    var p1x = lerp(tipX, rootBackX, 0.26) - featherSpread * 0.45;
    var p1y = lerp(tipY, rootBackY, 0.20) + 2.8;
    var p2x = lerp(tipX, rootBackX, 0.50) - featherSpread * 0.3;
    var p2y = lerp(tipY, rootBackY, 0.44) + 3.8;
    var p3x = lerp(tipX, rootBackX, 0.74) - featherSpread * 0.15;
    var p3y = lerp(tipY, rootBackY, 0.70) + 3.2;

    ctx.beginPath();
    ctx.moveTo(rootFrontX, rootFrontY);
    ctx.quadraticCurveTo(midLeadX, midLeadY, tipX, tipY);
    // 4 瓣柔和飞羽缘
    ctx.quadraticCurveTo(tipX - 3.6, tipY + 3.2, p1x, p1y);
    ctx.quadraticCurveTo(p1x - 2.4, p1y + 2.2, p2x, p2y);
    ctx.quadraticCurveTo(p2x - 2.0, p2y + 2.0, p3x, p3y);
    ctx.quadraticCurveTo(lerp(p3x, rootBackX, 0.55), lerp(p3y, rootBackY, 0.55) + 1.8, rootBackX, rootBackY);
    ctx.closePath();
  }

  function drawWhiteDove() {
    if (!dove.active || dove.opacity <= 0.01) return;
    var theme = SKY_THEMES[currentThemeId] || SKY_THEMES.noon;
    var flap = Math.sin(dove.wingPhase);
    var flapSecondary = Math.sin(dove.wingPhase - 0.5);
    var facingLeft = Math.cos(dove.angle) < 0;
    var s = dove.scale * (width < 700 ? 0.96 : 1.12);

    ctx.save();
    ctx.translate(dove.x, dove.y);
    ctx.rotate(dove.angle);
    if (facingLeft) ctx.scale(1, -1);
    ctx.scale(s, s);
    ctx.globalAlpha = dove.opacity;

    ctx.shadowColor = theme.doveShadow;
    ctx.shadowBlur = 12;

    // 1. 远侧翅膀（比例收短，位于躯干后方，柔和分层）
    var backTipX = -9.5 - flapSecondary * 3.2;
    var backTipY = -14.5 + flapSecondary * 11.5;
    ctx.fillStyle = theme.doveBackWing;
    drawDoveWingShape(backTipX, backTipY, 3.2, -3.2, -7.8, -0.5, 2.2);
    ctx.fill();

    // 2. 扇形层次尾羽（3 片叠合的柔和鸽尾羽）
    var tailAngles = [-0.24, -0.02, 0.19];
    var tailLens = [14.5, 16.2, 13.8];
    for (var ti = 0; ti < tailAngles.length; ti++) {
      ctx.save();
      ctx.translate(-9.5, 0.6);
      ctx.rotate(tailAngles[ti] + flap * 0.035);
      var tl = tailLens[ti];
      ctx.fillStyle = ti === 1 ? theme.doveBodyStops[1] : theme.doveBodyStops[0];
      ctx.beginPath();
      ctx.moveTo(0, -1.8);
      ctx.quadraticCurveTo(-tl * 0.62, -3.4, -tl, -0.5);
      ctx.quadraticCurveTo(-tl * 0.62, 2.8, 0, 2.2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 3. 衔于喙尖的精致火漆小信封
    ctx.save();
    ctx.shadowBlur = 5;
    ctx.shadowColor = 'rgba(42, 102, 162, 0.18)';
    var envSwing = Math.sin(dove.wingPhase * 0.5 - 0.35) * 0.08;
    ctx.translate(21.6, 2.6);
    ctx.rotate(0.14 + envSwing);

    var ew = 12.2;
    var eh = 8.4;
    ctx.fillStyle = 'rgba(255, 253, 247, 0.97)';
    ctx.strokeStyle = 'rgba(130, 178, 222, 0.58)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.rect(-ew * 0.5, -eh * 0.5, ew, eh);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(122, 168, 212, 0.64)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-ew * 0.46, -eh * 0.42);
    ctx.lineTo(0, eh * 0.08);
    ctx.lineTo(ew * 0.46, -eh * 0.42);
    ctx.stroke();

    ctx.fillStyle = 'rgba(222, 128, 118, 0.86)';
    ctx.beginPath();
    ctx.arc(0, eh * 0.06, 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. 圆润流畅的鸽身、弧颈与头部
    var bodyGrad = ctx.createLinearGradient(-12, -8, 14, 9);
    bodyGrad.addColorStop(0, theme.doveBodyStops[1]);
    bodyGrad.addColorStop(0.6, theme.doveBodyStops[2]);
    bodyGrad.addColorStop(1, theme.doveBodyStops[0]);
    ctx.fillStyle = bodyGrad;

    ctx.beginPath();
    // 从额头上方出发，绕圆润鸽头、修长脖颈、饱满胸腹与流线背部闭合
    ctx.moveTo(17.8, -4.6);
    ctx.bezierCurveTo(16.6, -7.8, 12.2, -7.8, 10.2, -5.2);
    ctx.bezierCurveTo(6.2, -4.4, -1.5, -4.4, -11.5, -1.8);
    ctx.quadraticCurveTo(-13.8, 0.4, -11.2, 2.6);
    ctx.bezierCurveTo(-4.8, 6.4, 4.5, 7.2, 11.4, 3.6);
    ctx.bezierCurveTo(14.6, 2.0, 17.6, 0.2, 18.6, -2.4);
    ctx.quadraticCurveTo(18.6, -3.6, 17.8, -4.6);
    ctx.closePath();
    ctx.fill();

    // 柔和暖色小喙（精准衔住信封一角）
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(232, 176, 146, 0.96)';
    ctx.beginPath();
    ctx.moveTo(17.8, -3.7);
    ctx.lineTo(22.4, -1.9);
    ctx.lineTo(17.9, -1.2);
    ctx.closePath();
    ctx.fill();

    // 灵动小眼与微弱高光
    ctx.fillStyle = 'rgba(54, 78, 108, 0.85)';
    ctx.beginPath();
    ctx.arc(15.2, -4.1, 0.92, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(15.5, -4.35, 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. 近侧主翼（收短后的匀称翼展 + 初级飞羽瓣 + 细羽脉 + 肩部覆羽）
    var frontTipX = -8.5 - flap * 4.2;
    var frontTipY = -15.5 + flap * 15.8;
    var wingGrad = ctx.createLinearGradient(5, -2, frontTipX, frontTipY);
    wingGrad.addColorStop(0, theme.doveWingStops[0]);
    wingGrad.addColorStop(0.68, theme.doveWingStops[1]);
    wingGrad.addColorStop(1, theme.doveWingStops[2]);
    ctx.fillStyle = wingGrad;
    drawDoveWingShape(frontTipX, frontTipY, 5.8, -2.0, -7.8, 1.8, 3.0);
    ctx.fill();

    // 极克制的羽脉分隔线，让翅膀更有羽毛层次而非平涂色块
    ctx.save();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(136, 178, 218, 0.26)';
    ctx.lineWidth = 0.72;
    ctx.lineCap = 'round';
    var ribs = [0.28, 0.52, 0.74];
    for (var ri = 0; ri < ribs.length; ri++) {
      var rf = ribs[ri];
      ctx.beginPath();
      ctx.moveTo(lerp(4.2, -4.5, rf), lerp(-1.2, 0.8, rf));
      ctx.quadraticCurveTo(
        lerp(2.0, frontTipX, 0.55) - rf * 2.5,
        lerp(-0.5, frontTipY, 0.55) + rf * 1.5,
        lerp(frontTipX, -7.8, rf) - 1.2,
        lerp(frontTipY, 1.8, rf) + 2.2
      );
      ctx.stroke();
    }

    // 肩部柔和覆羽高光层
    ctx.fillStyle = theme.doveWingStops[0];
    ctx.globalAlpha = dove.opacity * 0.76;
    ctx.beginPath();
    ctx.moveTo(5.2, -1.8);
    ctx.quadraticCurveTo(lerp(5.2, frontTipX, 0.44), lerp(-1.8, frontTipY, 0.44) - 0.8, lerp(5.2, frontTipX, 0.54), lerp(-1.8, frontTipY, 0.46) + 2.0);
    ctx.quadraticCurveTo(-1.2, 2.2, -6.4, 1.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  function drawCloudParticles() {
    for (var i = 0; i < cloudParticles.length; i++) {
      var p = cloudParticles[i];
      var progress = p.life / p.maxLife;
      var env = progress < 0.16
        ? progress / 0.16
        : Math.pow(1 - (progress - 0.16) / 0.84, 1.45);
      var alpha = p.alpha * env;
      if (alpha <= 0.008) continue;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle + p.rot * 0.2);
      ctx.scale(p.stretch, 1);
      ctx.globalAlpha = alpha;
      var r = p.size * 0.5;
      ctx.drawImage(puffSprite, -r, -r, p.size, p.size);
      ctx.restore();
    }
  }

  function renderScene(t) {
    drawSkyBackground();
    drawLetters(t);
    drawCloudParticles();
    drawEpilogue(t);
    drawWindRibbons();
    drawFeathers();
    drawWhiteDove();
  }

  // -----------------------------------------------------------------
  // 宿主避让、视口同步、前后台节能暂停与启动引导
  // -----------------------------------------------------------------
  function updateViewportCssVar() {
    document.documentElement.style.setProperty('--app-height', window.innerHeight + 'px');
  }

  function handleResize(isInitial) {
    updateViewportCssVar();

    var goneSet = {};
    var hasGone = false;
    for (var i = 0; i < letters.length; i++) {
      if (letters[i].state === 'gone' || letters[i].state === 'dissolving') {
        goneSet[letters[i].id] = true;
        hasGone = true;
      }
    }

    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    clearGlyphCaches();
    initBackgroundClouds();
    if (isInitial) {
      if (staticFallback) {
        staticFallback.classList.add('is-hidden');
      }
      startDoveDelivery(2.35);
    }
    layoutLetters({
      preserveGoneSet: hasGone ? goneSet : null,
      condense: !!isInitial,
      deliveryWave: !!isInitial,
      preserveDelivery: !isInitial && dove.active && dove.mode === 'delivery'
    });
  }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { handleResize(false); }, 120);
  });

  // 异步接入小红书宿主窗口避让、分享入口探测与上次偏好恢复
  async function initXhsHostCapabilities() {
    if (!bridge) return;
    try {
      var avoid = await bridge.getWindowAvoidance();
      if (avoid) {
        var topOffset = Math.max(12, Math.ceil(avoid.topButtonsBottom + 8));
        document.documentElement.style.setProperty('--host-top-offset', topOffset + 'px');
        if (avoid.bottomSafe > 0) {
          document.documentElement.style.setProperty('--host-bottom-offset', Math.ceil(avoid.bottomSafe) + 'px');
        }
        // 顶部安全区更新后微调一次文字版心（若开场白鸽正在送信，严格保持未掠过的文字不可见）
        requestAnimationFrame(function () {
          var goneSet = {};
          var hasGone = false;
          for (var i = 0; i < letters.length; i++) {
            if (letters[i].state === 'gone' || letters[i].state === 'dissolving') {
              goneSet[letters[i].id] = true;
              hasGone = true;
            }
          }
          layoutLetters({
            preserveGoneSet: hasGone ? goneSet : null,
            condense: false,
            deliveryWave: false,
            preserveDelivery: dove.active && dove.mode === 'delivery'
          });
        });
      }
    } catch (e) {}

    try {
      var shareOk = await bridge.canUseShare();
      if (shareImageBtn) {
        shareImageBtn.hidden = !shareOk;
      }
    } catch (e2) {}

    try {
      var saved = await bridge.getStorageData('cloud_letter_prefs');
      if (saved && saved.theme && SKY_THEMES[saved.theme]) {
        setSkyTheme(saved.theme, false);
      }
      if (saved && typeof saved.fontScale === 'number' && isFinite(saved.fontScale)) {
        applyFontScale(saved.fontScale, false);
      }
    } catch (e3) {}
  }

  // 页面不可见时暂停 RAF 省电，恢复时重置时间差防跳帧
  var rafId = 0;
  var isPaused = false;
  var lastTime = performance.now();

  function animate(now) {
    if (isPaused) {
      rafId = 0;
      return;
    }
    var dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    var t = now / 1000;

    update(dt, t);
    renderScene(t);
    rafId = requestAnimationFrame(animate);
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      isPaused = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else {
      isPaused = false;
      lastTime = performance.now();
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    }
  });

  // 启动小工具
  buildPuffSprite();
  handleResize(true);
  initXhsHostCapabilities();
  rafId = requestAnimationFrame(animate);
})();
