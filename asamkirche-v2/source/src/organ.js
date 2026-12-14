// The score, pipe registrations and circular hall convolution live in scripts/organ.py.
export function createOrgan() {
  let context, gain, source, loading, idle
  let enabled = false, volume = 0.55, disposed = false, change = 0

  function fade() {
    if (!gain) return
    const t = context.currentTime
    const level = enabled && !document.hidden ? volume * volume : 0
    gain.gain.setTargetAtTime(level, t, level ? 0.11 : 0.06)
  }

  async function load(ctx) {
    const res = await fetch(globalThis.asamFiles?.['audio/vespers.mp3'] ?? new URL('./audio/vespers.mp3', document.baseURI))
    if (!res.ok) throw Error('管风琴音轨加载失败')
    return ctx.decodeAudioData(await res.arrayBuffer())
  }

  async function sync() {
    const id = ++change
    clearTimeout(idle)
    if (!enabled || document.hidden) {
      fade()
      if (context) {
        if (document.hidden) await context.suspend()
        else idle = setTimeout(() => context.suspend().catch(() => {}), 550)
      }
      return
    }
    if (!context) {
      context = new AudioContext({ latencyHint: 'playback' })
      gain = context.createGain()
      gain.gain.value = 0
      gain.connect(context.destination)
    }
    // Unlock synchronously in the click handler. Share the decode across rapid toggles.
    const resume = context.resume()
    loading ??= load(context)
    const [buffer] = await Promise.all([loading, resume])
    if (id !== change) return
    if (!source) {
      source = context.createBufferSource()
      source.buffer = buffer
      source.loop = true
      source.connect(gain)
      source.start()
    }
    fade()
  }

  async function setEnabled(value) {
    if (disposed) return
    enabled = Boolean(value)
    const id = change + 1
    try {
      await sync()
    } catch (error) {
      if (id !== change) return
      enabled = false
      loading = undefined
      await context?.suspend()
      throw error
    }
  }

  function visibility() {
    if (enabled) setEnabled(true).catch(() => {})
  }
  document.addEventListener('visibilitychange', visibility)

  return {
    setEnabled,
    get enabled() { return enabled },
    get volume() { return volume },
    setVolume(value) {
      if (Number.isFinite(value)) volume = Math.min(1, Math.max(0, value))
      fade()
    },
    dispose() {
      if (disposed) return
      disposed = true
      enabled = false
      change++
      document.removeEventListener('visibilitychange', visibility)
      clearTimeout(idle)
      source?.stop()
      context?.close()
      context = gain = source = loading = undefined
    }
  }
}
