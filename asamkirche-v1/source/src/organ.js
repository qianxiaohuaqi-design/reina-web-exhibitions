// Abendlicht · original voluntary in D minor, four voices and a Picardy third.
// Soprano / alto / tenor / pedal. Durations are in quarter notes.
const score = [
  // Two statements of the rising fourth
  ['- A4 D5:1.5 E5:.5', 'F4:2 A4:2', 'A3:2 F3 D4', 'D2:4'],
  ['F5:1.5 E5:.5 D5:2', 'A4:2 F4 G4', 'D4:2 Bb3 D4', 'C3:2 Bb2:2'],
  ['Bb4 D5 C#5:2', 'G4:2 E4 A4', 'D4 Bb3 A3 E4', 'G2:2 A2:2'],
  ['D5:3 C5', 'F4:2 A4:2', 'A3:2 F#3:2', 'D3:2 C3:2'],
  ['Bb4 A4:.5 G4:.5 Bb4 C5', 'G4:2 D4:2', 'D4 Bb3 G3:2', 'Bb2:2 G2:2'],
  ['D5:2 C#5:1.5 B4:.5', 'G4 F4 E4:2', 'Bb3:2 A3:2', 'E2:2 A2:2'],
  ['A4 D5:2 C#5', 'F4:2 G4:2', 'D4:2 Bb3 A3', 'F2:2 G2 A2'],
  ['D5:3 C5', 'F4:3 E4', 'A3:2 D4 Bb3', 'D2:3 C3'],

  // Relative major, upper voices in dialogue
  ['A4:2 G4 F4:.5 G4:.5', 'F4:2 C4:2', 'C4:2 G3:2', 'F2:2 E2:2'],
  ['A4 E5:.5 D5:.5 C5 B4:.5 A4:.5', 'F4:1.5 E4:.5 E4:2', 'A3 D4 A3:2', 'D3:2 C3:2'],
  ['D5:1.5 C5:.5 C5:2', 'F4:2 A4 G4', 'D4:2 C4:2', 'Bb2:2 A2:2'],
  ['Bb4:2 G4:1.5 E4:.5', 'F4:2 E4:2', 'D4:2 Bb3:2', 'G2:2 C3:2'],
  ['F4 A4 C5:1.5 Eb5:.5', 'C4:2 A4:2', 'A3:2 F4:2', 'F2:4'],
  ['D5:1.5 C5:.5 Bb4 D5', 'F4:2 G4:2', 'Bb3 D4:3', 'Bb2:2 G2:2'],
  ['E5:2 D5:.5 C5:.5 Bb4', 'G4:2 F4 E4', 'C4:2 Bb3:2', 'C3:2 E2:2'],
  ['A4:3 F#4', 'F4:2 E4 D4', 'C4:2 A3:2', 'F2:2 D3:2'],

  // Answer in G minor
  ['G4:2 Bb4 A4:.5 G4:.5', 'D4 G4:2 F4', 'Bb3:2 D4:2', 'G2:2 F2:2'],
  ['Eb5 D5:.5 C5:.5 D5:2', 'G4:2 F4:2', 'Bb3 G3 Bb3:2', 'Eb3:2 D3:2'],
  ['G4:1.5 A4:.5 Bb4 D5', 'Eb4:2 G4:2', 'C4:2 D4:2', 'C3:2 Bb2:2'],
  ['C#5:2 D5:1.5 C5:.5', 'G4:2 A4:2', 'E4:2 F#4:2', 'A2:2 D3:2'],
  ['Bb4:2 A4:.5 G4:.5 A4', 'D4 G4 F4:2', 'Bb3:2 D4:2', 'G2:2 F2:2'],
  ['G4:2 C#5:2', 'D4:2 E4:2', 'Bb3:2 G3:2', 'E2:2 A2:2'],
  ['D5 A4 Bb4 D5', 'F4:2 G4 E4', 'A3 D4:3', 'D3 C3 Bb2:2'],
  ['E5 D5:2 C#5', 'A4:2 G4:2', 'C#4 F4 E4:2', 'A2:4'],

  // Reprise, then a quiet plagal turn over the sustained D
  ['D5:2 A4 D5', 'F4:1.5 E4:.5 D4 F4', 'A3:2 F3 A3', 'D2:4'],
  ['F5:1.5 E5:.5 D5:2', 'A4:2 G4:2', 'D4:4', 'C3:2 Bb2:2'],
  ['Bb4 G4 C#5 E5', 'G4 D4 E4 G4', 'D4 Bb3 A3 C#4', 'G2:2 A2:2'],
  ['D5:3 C5', 'F4:2 A4:2', 'A3:2 F4 Eb4', 'D3:2 C3:2'],
  ['F5:1.5 Eb5:.5 D5 C5', 'Bb4:2 F4:2', 'D4:2 C4:2', 'Bb2:2 A2:2'],
  ['Bb4:2 G4:2', 'G4 F4 E4:2', 'D4:2 Bb3:2', 'G2:2 E2:2'],
  ['A4:2 D5:1.5 C#5:.5', 'E4:2 A4 G4', 'C#4:2 E4:2', 'A2:4'],
  ['D5:3 Bb4', 'F4:2 G4:2', 'A3:2 D4:2', 'D2:4'],
  ['A4:1.5 G4:.5 Bb4:2', 'F4:2 G4:2', 'D4:2 Bb3:2', 'D2:4'],
  ['A4:4', 'G4:2 E4:2', 'C#4:2 A3:2', 'A2:4'],
  ['D5:4', 'F#4:4', 'A3:4', 'D2:4']
]

// A low sample rate is sufficient for these soft stops. Even the top partial
// of the 4-foot flute lies below Nyquist. Cache only the finished stereo loop.
const rate = 24000
const size = 2048
function pipe(partials) {
  const table = new Float32Array(size + 1)
  partials.forEach((gain, k) => {
    for (let i = 0; i < size; i++) {
      table[i] += gain * Math.sin(2 * Math.PI * (k + 1) * i / size + k * 1.17)
    }
  })
  table[size] = table[0]
  return table
}

function noise(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 2147483648 - 1
  }
}

function playPipe(left, right, start, seconds, frequency, pan, amp, table, random) {
  const offset = Math.floor(start * rate)
  const attack = Math.floor(rate * (.035 + 4.8 / frequency))
  const hold = Math.floor(rate * seconds)
  const release = Math.floor(rate * (.06 + 3 / frequency))
  const l = amp * Math.sqrt(1 - pan)
  const r = amp * Math.sqrt(1 + pan)
  const step = frequency * size / rate
  let phase = (random() + 1) * .5 * size
  let air = 0
  for (let j = 0; j < hold + release; j++) {
    const key = phase | 0
    let value = table[key] + (table[key + 1] - table[key]) * (phase - key)
    phase += step
    if (j < attack) {
      // A pipe takes a few cycles to speak. Wind noise and pitch settle together.
      const x = j / attack
      air += .38 * (random() - air)
      value = value * x * x * (3 - 2*x) + air * .16 * x * (1 - x)
      phase -= step * .012 * (1 - x) ** 2
    } else if (j >= hold) {
      const x = (j - hold) / release
      value *= 1 - x * x * (3 - 2*x)
    }
    if (phase >= size) phase -= size
    left[offset + j] += value * l
    right[offset + j] += value * r
  }
}

async function renderMusic(context) {
  const principal = pipe([1, .42, .32, .15, .09, .056, .032, .018, .009])
  const flute = pipe([1, .091, .23, .031, .056, .012, .019])
  const gedackt = pipe([1, .13, .31, .042, .067, .025, .02])
  const subbass = pipe([1, .31, .19, .062, .033])
  const voices = [
    [principal, flute, 2, .28, .082, -.12],
    [gedackt, flute, 1, .23, .057, .2],
    [flute, principal, 1, .32, .058, -.22],
    [principal, subbass, .5, .72, .063, 0]
  ]
  const random = noise(1733)
  const beats = score.map((_, bar) => {
    if (bar >= 32) return [1.18, 1.32, 1.55][bar - 32]
    if (bar % 8 === 7) return 1.19
    return 60 / (bar >= 8 && bar < 16 ? 59 : 55) + .023 * Math.cos(bar * 1.5)
  })
  const length = beats.reduce((sum, beat) => sum + 4 * beat, 2.25)
  const music = context.createBuffer(2, Math.ceil(length * rate), rate)
  const left = music.getChannelData(0), right = music.getChannelData(1)
  let time = 0, last = performance.now()
  for (let bar = 0; bar < score.length; bar++) {
    const beat = beats[bar]
    const expression = bar >= 31 ? .82 : bar >= 23 ? 1.09 : bar >= 16 ? .85 : .96
    score[bar].forEach((line, v) => {
      const [main, extra, multiple, mix, level, pan] = voices[v]
      let pos = 0
      for (const token of line.split(' ')) {
        const [name, duration = '1'] = token.split(':')
        if (name !== '-') {
          const pc = {C:0, D:2, E:4, F:5, G:7, A:9, B:11}[name[0]]
          const alter = name[1] === '#' ? 1 : name[1] === 'b' ? -1 : 0
          const midi = pc + alter + 12 * (1 + Number(name.at(-1)))
          const hz = 432 * 2 ** ((midi - 69 + .014 * Math.sin(19 * midi + v)) / 12)
          const start = time + pos * beat + .011 + random() * .009
          const span = beat * Number(duration) - (v === 3 ? .091 : .048)
          const place = pan + (midi % 2 ? .105 : -.105)
          const amp = level * expression * (1 + .024 * random())
          playPipe(left, right, start, span, hz, place, amp, main, random)
          const tune = 1 + (v % 2 ? -.0016 : .0014) + .0004 * random()
          playPipe(left, right, start + .005, span, hz * multiple * tune,
            -place * .8, amp * mix, extra, random)
        }
        pos += Number(duration)
      }
    })
    time += 4 * beat
    // Share frame time with the renderer during the first start.
    if (performance.now() - last > 7) {
      await new Promise(resolve => setTimeout(resolve, 0))
      if (context.state === 'closed') return null
      last = performance.now()
    }
  }
  return music
}

function chapel(context) {
  const sr = context.sampleRate
  const ir = context.createBuffer(2, Math.ceil(sr * 5.6), sr)
  const random = noise(1746)
  const gain = .91 / Math.sqrt(.10 * sr)
  for (let c = 0; c < 2; c++) {
    const data = ir.getChannelData(c)
    // Side galleries, opposite wall, sanctuary, vaulted ceiling.
    const paths = c ? [16, 27, 43, 51, 77, 96] : [13, 32, 40, 57, 71, 99]
    paths.forEach((ms, i) => {
      const index = Math.round(ms * sr / 1000)
      const level = [.23, -.19, .16, .15, -.12, .09][i]
      data[index] = .62 * level
      data[index + 1] = .38 * level
    })
    // Stereo diffuse field. High frequencies die away before low ones.
    let filtered = 0
    for (let i = Math.round(.036 * sr); i < data.length; i++) {
      const t = i / sr - .036
      const damping = Math.min(.94, 20100 / (sr * (1 + t * 1.4)))
      filtered += damping * (random() - filtered)
      data[i] += filtered * gain * Math.min(1, t * 20) * Math.exp(-1.51 * t)
    }
  }
  return ir
}

export async function verifyAudio(){
  const ctx=new OfflineAudioContext(2,48000*9,48000)
  const music=await renderMusic(ctx)
  const voice=ctx.createBufferSource(), room=ctx.createConvolver(), dry=ctx.createGain(), wet=ctx.createGain()
  voice.buffer=music;room.normalize=false;room.buffer=chapel(ctx);dry.gain.value=.62;wet.gain.value=.79
  voice.connect(dry).connect(ctx.destination)
  voice.connect(room).connect(wet).connect(ctx.destination)
  voice.start();voice.stop(4)
  const output=await ctx.startRendering()
  function rms(start,end,channel){
    const data=output.getChannelData(channel).subarray(start*48000,end*48000)
    return Math.sqrt(data.reduce((s,v)=>s+v*v,0)/data.length)
  }
  return {duration:music.duration,left:rms(1,4,0),right:rms(1,4,1),tail:rms(4.2,6.7,0)}
}

export function createOrgan() {
  let context, output, startTask, pauseTimer
  let playing = false, disposed = false
  async function prepare() {
    const music = await renderMusic(context)
    if (disposed || !music) return
    const source = context.createBufferSource()
    source.buffer = music
    source.loop = true
    const hall = context.createConvolver()
    hall.normalize = false
    hall.buffer = chapel(context)
    const direct = context.createGain(), reflected = context.createGain()
    direct.gain.value = .62
    reflected.gain.value = .79
    source.connect(direct).connect(output)
    source.connect(hall).connect(reflected).connect(output)
    source.start()
  }
  function fade(target, constant) {
    const now = context.currentTime
    output.gain.cancelScheduledValues(now)
    output.gain.setTargetAtTime(target, now, constant)
  }
  async function setPlaying(enabled) {
    if (disposed) return
    playing = Boolean(enabled)
    clearTimeout(pauseTimer)
    if (!playing) {
      if (!context) return
      fade(0, .21)
      pauseTimer = setTimeout(() => {
        if (!disposed && !playing) context.suspend().catch(() => {})
      }, 1850)
      return
    }
    if (!context) {
      const Audio = window.AudioContext || window.webkitAudioContext
      context = new Audio({ latencyHint: 'playback' })
      output = context.createGain()
      output.gain.value = 0
      output.connect(context.destination)
    }
    await context.resume()
    if (disposed || !playing) return
    if (!startTask) startTask = prepare()
    await startTask
    if (playing && !disposed) fade(1, .41)
  }
  function dispose() {
    if (disposed) return
    disposed = true
    clearTimeout(pauseTimer)
    if (!context) return
    fade(0, .018)
    setTimeout(() => context.close().catch(() => {}), 140)
  }
  return { setPlaying, dispose }
}
