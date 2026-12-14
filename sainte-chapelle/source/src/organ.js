import { rng } from './finishes.js'

// Original slow processional in D Dorian. The four ranks breathe independently.
// Time is scheduled on the audio clock so long render frames never alter pitch.
const score=[
 [38,50,57,65,69,72],[33,52,60,64,67,64],[34,53,57,62,65,67],[29,53,60,65,69,72],
 [36,52,55,64,67,71],[31,50,59,62,67,69],[33,52,57,64,72,71],[38,53,57,62,69,65],
 [41,53,60,64,69,72],[36,55,60,64,76,74],[31,50,58,62,70,69],[38,50,57,65,69,67],
 [34,53,58,62,65,62],[36,52,55,60,64,67],[33,52,57,62,69,67],[33,52,57,61,64,64],
]
function cathedral(ctx){
  const random=rng(214)
  const n=Math.ceil(ctx.sampleRate*7.6)
  const impulse=ctx.createBuffer(2,n,ctx.sampleRate)
  for(let c=0;c<2;c++){
    const data=impulse.getChannelData(c)
    let slow=0
    for(let i=0;i<n;i++){
      const t=i/ctx.sampleRate
      slow=slow*.61+.39*(random()*2-1)
      data[i]=slow*Math.min(1,Math.max(0,(t-.025)*7))*Math.exp(-.98*t)
    }
    for(const tap of [.031,.048,.073,.109,.151,.22]){
      data[Math.floor((tap+c*.0023)*ctx.sampleRate)]+=.96
    }
  }
  const convolver=ctx.createConvolver()
  convolver.buffer=impulse
  return convolver
}
export function createOrgan(){
  let ctx,master,bus,analyser,interval,sleep,registers
  let on=false,index=0,next=0
  const rnd=rng(7493)
  function init(){
    ctx=new AudioContext()
    master=ctx.createGain()
    master.gain.value=0
    analyser=ctx.createAnalyser()
    master.connect(analyser).connect(ctx.destination)
    bus=ctx.createBiquadFilter()
    bus.type='lowpass';bus.frequency.value=3440;bus.Q.value=-1
    const wet=ctx.createGain(),dry=ctx.createGain()
    wet.gain.value=2.85;dry.gain.value=.38
    bus.connect(cathedral(ctx)).connect(wet).connect(master)
    bus.connect(dry).connect(master)
    registers=[
      [0,1,.42,.095,.051,.034,.009,.015],
      [0,1,.31,.39,.139,.038,.045,.018,.012,.007],
      [0,1,.08,.24,.056,.04,.012,.008],
    ].map(spectrum=>ctx.createPeriodicWave(new Float32Array(spectrum.length),new Float32Array(spectrum)))
  }
  function pipe(midi,rank,amp,start,duration,pan){
    const osc=ctx.createOscillator(),gate=ctx.createGain(),stereo=ctx.createStereoPanner()
    osc.setPeriodicWave(registers[rank])
    osc.frequency.value=440*2**((midi-69)/12)
    const drift=rnd()*4-2
    osc.detune.setValueAtTime(drift-4,start)
    osc.detune.linearRampToValueAtTime(drift,start+.13)
    osc.detune.linearRampToValueAtTime(drift+.8,start+duration)
    gate.gain.setValueAtTime(0,start)
    gate.gain.linearRampToValueAtTime(amp,start+.27+rnd()*.2)
    gate.gain.linearRampToValueAtTime(amp*.87,start+duration-.15)
    gate.gain.setTargetAtTime(0,start+duration-.09,.145)
    stereo.pan.value=pan
    osc.connect(gate).connect(stereo).connect(bus)
    osc.start(start);osc.stop(start+duration+1)
    osc.onended=()=>{osc.disconnect();gate.disconnect();stereo.disconnect()}
  }
  function schedule(){
    while(next<ctx.currentTime+1.2){
      const chord=score[index%score.length]
      const span=4.72+.41*Math.sin(index*1.16)
      const dynamic=.83+.18*Math.sin(index*Math.PI/8)
      chord.slice(0,4).forEach((note,i)=>pipe(note,i===0?0:1,dynamic*[.091,.057,.054,.042][i],next+.033*i,span,[-.22,.32,-.36,.18][i]))
      const legato=chord[4]===chord[5]
      pipe(chord[4],2,.062*dynamic,next+.136,legato?span:span*.63,.09)
      if(!legato)pipe(chord[5],2,.046*dynamic,next+span*.645,span*.36,-.07)
      if(index%4===0)pipe(chord[4]+12,2,.009,next+.24,span*.85,-.28)
      index++;next+=span
    }
  }
  async function toggle(){
    if(!ctx)init()
    clearTimeout(sleep);clearInterval(interval)
    on=!on
    const now=ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setTargetAtTime(on?.69:0,now,on?.32:.082)
    if(on){
      if(ctx.state!=='running')await ctx.resume()
      if(!on)return false
      next=Math.max(next,ctx.currentTime+.04)
      schedule();interval=setInterval(schedule,350)
    }else{
      sleep=setTimeout(()=>{if(!on)ctx.suspend()},600)
    }
    return on
  }
  function level(){
    if(!ctx)return 0
    const a=new Float32Array(analyser.fftSize)
    analyser.getFloatTimeDomainData(a)
    return Math.sqrt(a.reduce((sum,x)=>sum+x*x,0)/a.length)
  }
  document.addEventListener('visibilitychange',()=>{
    if(!ctx||!on)return
    if(document.hidden)ctx.suspend()
    else ctx.resume()
  })
  return {toggle,level}
}
