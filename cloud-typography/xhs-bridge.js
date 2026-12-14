/* -*- coding: utf-8 -*-
 * xhs-bridge.js
 * 对齐小红书小工具在线能力文档（2026-11-29 核验），严格 ES2017 经典脚本。
 * 封装能力：getWindowInfo（胶囊避让）、vibrateShort、writeTempFile、
 * saveImageToPhotosAlbum、postNote（photo_publish）、share（9.53+）、Storage（9.46+）。
 */
(function (global) {
  'use strict';

  var MIN_VER_STORAGE = 9460;
  var MIN_VER_WINDOW_INFO = 9490;
  var MIN_VER_VIBRATE = 9500;
  var MIN_VER_SHARE = 9530;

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
      if (asyncVer > 0) {
        cachedBuildVersion = asyncVer;
      }
      return asyncVer;
    } catch (e) {
      return 0;
    }
  }

  function errTag(err) {
    if (!err) return 'unknown';
    if (typeof err.errCode !== 'undefined' && err.errCode !== null) {
      return 'code:' + err.errCode;
    }
    var msg = err.errMsg || err.message || '';
    return msg ? String(msg).slice(0, 36) : 'fail';
  }

  async function getWindowAvoidance() {
    var mt = getMiniTool();
    if (!mt || typeof mt.getWindowInfo !== 'function') {
      return null;
    }
    var ver = await getBuildVersion();
    if (ver > 0 && !isClientVersionAtLeast(ver, MIN_VER_WINDOW_INFO)) {
      return null;
    }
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

  async function saveImageToAlbum(pngDataUrl) {
    var mt = getMiniTool();
    if (!mt || typeof mt.saveImageToPhotosAlbum !== 'function') {
      return { ok: false, message: '请在小红书真机预览中使用「保存相册」功能' };
    }
    try {
      var targetPath = pngDataUrl;
      if (typeof mt.writeTempFile === 'function') {
        var tempRes = await mt.writeTempFile({ data: pngDataUrl });
        if (tempRes && tempRes.filePath) {
          targetPath = tempRes.filePath;
        }
      }
      await mt.saveImageToPhotosAlbum({ filePath: targetPath });
      return { ok: true, message: '高清云中明信片已保存到相册' };
    } catch (err) {
      var msg = err && (err.errMsg || err.message) ? String(err.errMsg || err.message) : '';
      var lower = msg.toLowerCase();
      if (lower.indexOf('auth') !== -1 || lower.indexOf('deny') !== -1 || lower.indexOf('permission') !== -1) {
        return { ok: false, message: '未获得相册权限，请在系统设置中开启' };
      }
      return { ok: false, message: '保存相册未完成（' + errTag(err) + '）' };
    }
  }

  async function postPhotoNote(pngDataUrl, opts) {
    var mt = getMiniTool();
    if (!mt || typeof mt.postNote !== 'function') {
      return { ok: false, message: '请在小红书真机预览中使用「一键发笔记」功能' };
    }
    var safeOpts = opts || {};
    var title = safeOpts.title || '云中来信';
    if (title.length > 20) {
      title = title.slice(0, 20);
    }
    var content = safeOpts.content || '把想说的话写进天空，召一只白鸽携信掠风。点下方「云中来信」也能写一封给天空的信。';
    try {
      var mediaUrl = pngDataUrl;
      if (typeof mt.writeTempFile === 'function') {
        var tempRes = await mt.writeTempFile({ data: pngDataUrl });
        if (tempRes && tempRes.filePath) {
          mediaUrl = tempRes.filePath;
        }
      }
      await mt.postNote({
        title: title,
        content: content,
        pageType: 'photo_publish',
        mediaInfo: {
          image_resources: [{ url: mediaUrl }]
        }
      });
      return { ok: true, message: '已唤起小红书图文发布页' };
    } catch (err) {
      return { ok: false, message: '唤起笔记发布页失败（' + errTag(err) + '）' };
    }
  }

  async function canUseShare() {
    var mt = getMiniTool();
    if (!mt || typeof mt.share !== 'function') return false;
    var ver = await getBuildVersion();
    if (ver > 0 && !isClientVersionAtLeast(ver, MIN_VER_SHARE)) return false;
    return true;
  }

  async function sharePostcardImage(pngDataUrl) {
    var mt = getMiniTool();
    if (!mt || typeof mt.share !== 'function') {
      return { ok: false, message: '当前客户端版本暂不支持直接分享图片' };
    }
    var ver = await getBuildVersion();
    if (ver > 0 && !isClientVersionAtLeast(ver, MIN_VER_SHARE)) {
      return { ok: false, message: '请升级小红书至 9.53+ 使用分享功能' };
    }
    try {
      var imgRes = pngDataUrl;
      if (typeof mt.writeTempFile === 'function') {
        var tempRes = await mt.writeTempFile({ data: pngDataUrl });
        if (tempRes && tempRes.filePath) {
          imgRes = tempRes.filePath;
        }
      }
      await mt.share({
        type: 'image',
        image_resource: imgRes
      });
      return { ok: true, message: '已唤起分享面板' };
    } catch (err) {
      return { ok: false, message: '分享未完成（' + errTag(err) + '）' };
    }
  }

  async function setStorageData(key, valueObj) {
    var serialized;
    try {
      serialized = JSON.stringify(valueObj);
    } catch (e) {
      return false;
    }
    var mt = getMiniTool();
    if (!mt || typeof mt.setStorage !== 'function') return false;
    var ver = await getBuildVersion();
    if (ver > 0 && !isClientVersionAtLeast(ver, MIN_VER_STORAGE)) return false;
    try {
      var res = await mt.setStorage({ key: key, data: serialized });
      return !!(res && res.errMsg === 'setStorage:ok');
    } catch (e2) {
      return false;
    }
  }

  async function getStorageData(key) {
    var mt = getMiniTool();
    if (!mt || typeof mt.getStorage !== 'function') return null;
    var ver = await getBuildVersion();
    if (ver > 0 && !isClientVersionAtLeast(ver, MIN_VER_STORAGE)) return null;
    try {
      var res = await mt.getStorage({ key: key });
      if (!res || res.data === null || typeof res.data === 'undefined') return null;
      return JSON.parse(res.data);
    } catch (e) {
      return null;
    }
  }

  global.XhsBridge = {
    getBuildVersion: getBuildVersion,
    getWindowAvoidance: getWindowAvoidance,
    vibrateLight: vibrateLight,
    saveImageToAlbum: saveImageToAlbum,
    postPhotoNote: postPhotoNote,
    canUseShare: canUseShare,
    sharePostcardImage: sharePostcardImage,
    setStorageData: setStorageData,
    getStorageData: getStorageData
  };
})(typeof window !== 'undefined' ? window : this);
