/* -*- coding: utf-8 -*-
 * xhs-bridge.js (v1.2)
 * Strictly aligned with Xiaohongshu MiniTool online contract (2026-11-19).
 * Adds automatic fallback chain for dynamic publishing:
 *   slides_edit (Live Photo, 9.43+) -> video_publish (Video Note)
 * with explicit stage diagnostic messages + direct HD photo_publish helper.
 */
(function (global) {
  'use strict';

  var MIN_VER_SAVE_ALBUM = 9420;
  var MIN_VER_LIVE_PHOTO = 9430;
  var MIN_VER_WINDOW_INFO = 9490;
  var MIN_VER_VIBRATE = 9500;
  var MIN_VER_GYRO = 9500;

  var cachedBuildVersion = null;

  function getMiniTool() {
    if (typeof window !== 'undefined' && window.xhs && window.xhs.miniTool) {
      return window.xhs.miniTool;
    }
    return null;
  }

  function readBuildVersion(launchOptions) {
    var env = launchOptions && launchOptions.miniToolEnv;
    return Number(env && env.buildVersion) || 0;
  }

  function getClientVersion(buildVersion) {
    return Math.floor((Number(buildVersion) || 0) / 1000);
  }

  function isClientVersionAtLeast(buildVersion, minVer) {
    return getClientVersion(buildVersion) >= minVer;
  }

  async function getBuildVersion() {
    if (cachedBuildVersion !== null && cachedBuildVersion > 0) {
      return cachedBuildVersion;
    }
    var xhs = typeof window !== 'undefined' ? window.xhs : null;
    var syncVer = readBuildVersion(xhs && xhs.launchOptions);
    if (syncVer > 0) {
      cachedBuildVersion = syncVer;
      return syncVer;
    }
    var mt = getMiniTool();
    if (!mt || typeof mt.getLaunchOptions !== 'function') {
      return 0;
    }
    try {
      var opts = await mt.getLaunchOptions();
      var asyncVer = readBuildVersion(opts);
      if (asyncVer > 0) cachedBuildVersion = asyncVer;
      return asyncVer;
    } catch (e) {
      return 0;
    }
  }

  async function getWindowAvoidance() {
    var mt = getMiniTool();
    if (!mt || typeof mt.getWindowInfo !== 'function') return null;
    var buildVer = await getBuildVersion();
    if (buildVer > 0 && !isClientVersionAtLeast(buildVer, MIN_VER_WINDOW_INFO)) return null;
    try {
      var info = await mt.getWindowInfo();
      if (!info) return null;

      var topSafe = 0;
      if (info.safeArea && typeof info.safeArea.top === 'number') {
        topSafe = Math.max(topSafe, info.safeArea.top);
      }
      if (typeof info.statusBarHeight === 'number') {
        topSafe = Math.max(topSafe, info.statusBarHeight);
      }

      var bottomSafe = 0;
      if (
        info.safeArea &&
        typeof info.safeArea.bottom === 'number' &&
        typeof info.windowHeight === 'number'
      ) {
        bottomSafe = Math.max(0, info.windowHeight - info.safeArea.bottom);
      }

      var topButtonsBottom = topSafe;
      var mb = info.menuButtons;
      if (mb) {
        if (mb.capsule && mb.capsule.width > 0 && mb.capsule.height > 0) {
          topButtonsBottom = Math.max(topButtonsBottom, mb.capsule.bottom);
        }
        if (mb.back && mb.back.width > 0 && mb.back.height > 0) {
          topButtonsBottom = Math.max(topButtonsBottom, mb.back.bottom);
        }
        if (mb.share && mb.share.width > 0 && mb.share.height > 0) {
          topButtonsBottom = Math.max(topButtonsBottom, mb.share.bottom);
        }
      }

      return {
        topSafe: topSafe,
        bottomSafe: bottomSafe,
        topButtonsBottom: topButtonsBottom
      };
    } catch (e) {
      return null;
    }
  }

  function vibrateLight() {
    var mt = getMiniTool();
    if (!mt || typeof mt.vibrateShort !== 'function') return;
    getBuildVersion().then(function (ver) {
      if (ver > 0 && !isClientVersionAtLeast(ver, MIN_VER_VIBRATE)) return;
      try {
        var ret = mt.vibrateShort({ type: 'light' });
        if (ret && typeof ret.catch === 'function') {
          ret.catch(function () {});
        }
      } catch (e) {}
    });
  }

  function createGyroController(onTiltUpdate) {
    var active = false;
    var busy = false;
    var handler = null;
    var intYaw = 0;
    var intPitch = 0;
    var lastTime = 0;

    function clamp(v, lo, hi) {
      return v < lo ? lo : v > hi ? hi : v;
    }

    function hasGyroApi(mt) {
      return (
        !!mt &&
        typeof mt.startGyroscope === 'function' &&
        typeof mt.stopGyroscope === 'function' &&
        typeof mt.onGyroscopeChange === 'function' &&
        typeof mt.offGyroscopeChange === 'function'
      );
    }

    async function stop() {
      if (!active && !handler) return;
      active = false;
      var mt = getMiniTool();
      var cb = handler;
      handler = null;
      intYaw = 0;
      intPitch = 0;
      if (mt && hasGyroApi(mt)) {
        try {
          await mt.stopGyroscope();
        } catch (e) {
        } finally {
          try {
            if (cb) mt.offGyroscopeChange(cb);
          } catch (e2) {}
        }
      }
    }

    async function start() {
      if (active) return { ok: true };
      if (busy) return { ok: false, reason: '正在开启陀螺仪，请稍候' };

      var mt = getMiniTool();
      if (!hasGyroApi(mt)) {
        return { ok: false, reason: '当前环境暂不支持陀螺仪，单指拖拽即可 3D 把玩' };
      }

      var buildVer = await getBuildVersion();
      if (buildVer > 0 && !isClientVersionAtLeast(buildVer, MIN_VER_GYRO)) {
        return { ok: false, reason: '需更新小红书至 9.50+ 启用陀螺仪，可继续单指拖拽' };
      }

      busy = true;
      intYaw = 0;
      intPitch = 0;
      lastTime = performance.now();

      handler = function (frame) {
        if (!active || !frame) return;
        var now = performance.now();
        var dt = Math.min(0.12, Math.max(0.01, (now - lastTime) / 1000));
        lastTime = now;

        var wx = typeof frame.x === 'number' ? frame.x : 0;
        var wy = typeof frame.y === 'number' ? frame.y : 0;
        var decay = Math.pow(0.26, dt);
        intYaw = clamp(intYaw * decay + wy * dt * 38.0, -20.0, 20.0);
        intPitch = clamp(intPitch * decay + wx * dt * 30.0, -14.0, 14.0);
        onTiltUpdate(intYaw, intPitch);
      };

      try {
        mt.onGyroscopeChange(handler);
        await mt.startGyroscope({ interval: 'ui' });
        active = true;
        busy = false;
        return { ok: true };
      } catch (err) {
        try { mt.offGyroscopeChange(handler); } catch (e2) {}
        handler = null;
        active = false;
        busy = false;
        return { ok: false, reason: '陀螺仪开启未成功，可继续单指拖拽把玩' };
      }
    }

    return {
      start: start,
      stop: stop,
      isActive: function () { return active; }
    };
  }

  function detectMp4RecordingMime(canvas) {
    if (!canvas || typeof canvas.captureStream !== 'function') return null;
    if (typeof window === 'undefined' || typeof window.MediaRecorder !== 'function') return null;
    if (typeof window.MediaRecorder.isTypeSupported !== 'function') return null;
    // Prefer H.264 High / Main profiles for crisp holographic detail before Baseline fallback
    var candidates = [
      'video/mp4;codecs=avc1.640028',
      'video/mp4;codecs=avc1.64001F',
      'video/mp4;codecs=avc1.4D4028',
      'video/mp4;codecs=avc1.4D401F',
      'video/mp4;codecs=avc1',
      'video/mp4;codecs=h264',
      'video/mp4;codecs=avc1.42E01E',
      'video/mp4'
    ];
    for (var i = 0; i < candidates.length; i++) {
      try {
        if (window.MediaRecorder.isTypeSupported(candidates[i])) {
          return candidates[i];
        }
      } catch (e) {}
    }
    return null;
  }

  function errTag(err) {
    if (!err) return 'unknown';
    if (typeof err.errCode !== 'undefined' && err.errCode !== null) {
      return 'code:' + err.errCode;
    }
    var msg = err.errMsg || err.message || '';
    return msg ? String(msg).slice(0, 32) : 'fail';
  }

  async function saveImageDataUrl(dataUrl) {
    var mt = getMiniTool();
    if (!mt || typeof mt.saveImageToPhotosAlbum !== 'function') {
      return { ok: false, message: '请在小红书真机预览中使用相册保存功能' };
    }
    var ver = await getBuildVersion();
    if (ver > 0 && !isClientVersionAtLeast(ver, MIN_VER_SAVE_ALBUM)) {
      return { ok: false, message: '请升级小红书客户端至 9.42+ 后保存相册' };
    }

    try {
      var targetPath = dataUrl;
      if (typeof mt.writeTempFile === 'function') {
        var tempRes = await mt.writeTempFile({ data: dataUrl });
        if (tempRes && tempRes.filePath) targetPath = tempRes.filePath;
      }
      await mt.saveImageToPhotosAlbum({ filePath: targetPath });
      return { ok: true, message: '高清闪卡图已保存到相册' };
    } catch (err) {
      var msg = err && (err.errMsg || err.message) ? String(err.errMsg || err.message) : '';
      var lower = msg.toLowerCase();
      if (lower.indexOf('auth') !== -1 || lower.indexOf('deny') !== -1 || lower.indexOf('permission') !== -1) {
        return { ok: false, message: '未获得相册权限，请在系统设置中开启' };
      }
      return { ok: false, message: '保存相册未完成（' + errTag(err) + '）' };
    }
  }

  /**
   * Automatic fallback chain for dynamic publishing:
   * Step 1: writeTempFile for cover PNG & recorded MP4
   * Step 2: try postNote(slides_edit / live_photo_resources) if client >= 9.43
   * Step 3: if rejected, seamlessly retry postNote(video_publish / video_resources)
   */
  async function postDynamicNote(opts) {
    var mt = getMiniTool();
    if (!mt || typeof mt.postNote !== 'function' || typeof mt.writeTempFile !== 'function') {
      return {
        ok: false,
        stage: 'env',
        message: '请在小红书真机内使用动态发布（或点下方纯净录屏）'
      };
    }

    var coverPath = '';
    var videoPath = '';
    try {
      var coverRes = await mt.writeTempFile({ data: opts.coverDataUrl });
      coverPath = coverRes && coverRes.filePath ? coverRes.filePath : '';
    } catch (e1) {
      return { ok: false, stage: 'temp_cover', message: '封面缓存失败（' + errTag(e1) + '），请改用纯净录屏' };
    }

    try {
      var videoRes = await mt.writeTempFile({ data: opts.videoDataUrl });
      videoPath = videoRes && videoRes.filePath ? videoRes.filePath : '';
    } catch (e2) {
      var is1080 = opts && opts.quality === '1080p';
      var hint = is1080
        ? '1080P 视频较大写入受限（' + errTag(e2) + '），建议切换 720P 重试'
        : '动态视频写入失败（' + errTag(e2) + '），请改用纯净录屏';
      return { ok: false, stage: 'temp_video', message: hint };
    }

    if (!coverPath || !videoPath) {
      return { ok: false, stage: 'temp_empty', message: '临时文件路径为空，建议改用纯净录屏' };
    }

    var ver = await getBuildVersion();
    var canLive = ver === 0 || isClientVersionAtLeast(ver, MIN_VER_LIVE_PHOTO);

    // Try Live Photo first
    if (canLive) {
      try {
        await mt.postNote({
          title: opts.title || '我的 3D 全息闪卡',
          content: opts.content || '用全息闪卡小工具做的 3D 实况闪卡，点下方小工具也能定制同款',
          pageType: 'slides_edit',
          mediaInfo: {
            live_photo_resources: [{ url: coverPath, video_url: videoPath }]
          }
        });
        return { ok: true, stage: 'live', message: '已唤起实况闪卡发布页' };
      } catch (liveErr) {
        // Fall through to standard video_publish automatically!
        try {
          await mt.postNote({
            title: opts.title || '我的 3D 全息闪卡',
            content: opts.content || '用全息闪卡小工具做的 3D 动态闪卡，点下方小工具也能定制同款',
            pageType: 'video_publish',
            mediaInfo: {
              video_resources: { video_url: videoPath, cover_url: coverPath }
            }
          });
          return { ok: true, stage: 'video_fallback', message: '已自动切换为动态视频发布页' };
        } catch (vidErr) {
          return {
            ok: false,
            stage: 'post_both_fail',
            message: '动态发布未唤起（' + errTag(vidErr) + '），建议用「纯净全屏」录屏'
          };
        }
      }
    }

    try {
      await mt.postNote({
        title: opts.title || '我的 3D 全息闪卡',
        content: opts.content || '用全息闪卡小工具做的 3D 动态闪卡，点下方小工具也能定制同款',
        pageType: 'video_publish',
        mediaInfo: {
          video_resources: { video_url: videoPath, cover_url: coverPath }
        }
      });
      return { ok: true, stage: 'video', message: '已唤起动态视频发布页' };
    } catch (vidErr2) {
      return {
        ok: false,
        stage: 'post_video_fail',
        message: '动态发布未唤起（' + errTag(vidErr2) + '），建议用「纯净全屏」录屏'
      };
    }
  }

  async function postStaticPhotoNote(pngDataUrl) {
    var mt = getMiniTool();
    if (!mt || typeof mt.postNote !== 'function') {
      return { ok: false, message: '请在小红书真机预览中使用一键发笔记' };
    }
    try {
      var mediaUrl = pngDataUrl;
      if (typeof mt.writeTempFile === 'function') {
        var res = await mt.writeTempFile({ data: pngDataUrl });
        if (res && res.filePath) mediaUrl = res.filePath;
      }
      await mt.postNote({
        title: '我的 3D 全息闪卡',
        content: '刚做好的 3D 全息闪卡，点下方小工具也能传自己的图定制同款',
        pageType: 'photo_publish',
        mediaInfo: {
          image_resources: [{ url: mediaUrl }]
        }
      });
      return { ok: true, message: '已唤起高清图文发布页' };
    } catch (err) {
      return { ok: false, message: '唤起图文发布页失败（' + errTag(err) + '）' };
    }
  }

  global.XhsBridge = {
    getBuildVersion: getBuildVersion,
    getWindowAvoidance: getWindowAvoidance,
    vibrateLight: vibrateLight,
    createGyroController: createGyroController,
    detectMp4RecordingMime: detectMp4RecordingMime,
    saveImageDataUrl: saveImageDataUrl,
    postDynamicNote: postDynamicNote,
    postStaticPhotoNote: postStaticPhotoNote
  };
})(typeof window !== 'undefined' ? window : this);
