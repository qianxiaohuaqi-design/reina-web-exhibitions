// A miniature pastorale in D, 6/8. The three manuals share a single virtual room.
const bars=[
 ['D','F2A d2A'],['A','BAG E2F'],['Bm','G2F EFD'],['A','E3 A3'],
 ['D','FGA d2e'],['G','fed B2A'],['Em','GAB AGF'],['A','E3 E2A'],
 ['F#m','c2d ecA'],['Bm','d2e fdB'],['Em','e2f gec'],['A','f2e e2A'],
 ['D','a2f d2A'],['G','Bgf e2d'],['A','cde ABc'],['D','d3 d2A'],
 ['G','B2d g2f'],['D','e2d A2F'],['Em','G2B e2d'],['Bm','c2B F3'],
 ['G','GAB d2B'],['D','ABc f2d'],['Em','edB G2F'],['A','E3 A3'],
 ['D','F2A d2A'],['A','BAG E2F'],['Bm','G2F EFD'],['A','E3 A2A'],
 ['D','dcd f2d'],['G','BAG e2d'],['A','cBA GFE'],['D','D3 D3']
]
const chords={
 D:[38,50,57,62,66],A:[33,52,57,61,64],Bm:[35,50,54,59,62],
 G:[31,50,55,59,62],Em:[40,52,55,59,64],'F#m':[42,49,54,57,61]
}
const notes={D:62,E:64,F:66,G:67,A:69,B:71,c:73,d:74,e:76,f:78,g:79,a:81}
export function createOrgan(ctx,dest=ctx.destination){
  const room=ctx.createConvolver(),bus=ctx.createGain(),wet=ctx.createGain(),output=ctx.createGain()
  bus.connect(output);bus.connect(room);room.connect(wet).connect(output);output.connect(dest)
  bus.gain.value=.52;wet.gain.value=.74;output.gain.value=.0001
  const impulse=ctx.createBuffer(2,Math.ceil(ctx.sampleRate*4.9),ctx.sampleRate)
  for(let c=0;c<2;c++){
    let data=impulse.getChannelData(c),prev=0
    for(let i=0;i<data.length;i++){
      let t=i/ctx.sampleRate
      prev=.66*prev+.34*(Math.random()*2-1)
      data[i]=prev*Math.exp(-1.51*t)*Math.max(0,Math.min(1,(t-.034)*21))
    }
    for(let t of [.053,.084,.116,.173,.228])data[Math.floor((t+c*.0052)*ctx.sampleRate)]=1.9*Math.exp(-t*6)
  }
  room.buffer=impulse
  const stops=[
    [0,1,.34,.208,.12,.057,.044,.022,.01,.012],
    [0,1,.166,.21,.078,.084,.022,.024,.009],
    [0,1,.195,.082,.043,.016,.007]
  ].map(h=>ctx.createPeriodicWave(new Float32Array(h.length),Float32Array.from(h)))
  function pipe(n,t,length,amp,stop,pan,cents=0){
    const osc=ctx.createOscillator(),g=ctx.createGain(),stereo=ctx.createStereoPanner()
    osc.setPeriodicWave(stops[stop])
    stereo.pan.value=pan
    osc.frequency.value=440*2**((n-69)/12)
    osc.detune.setValueAtTime(cents-4.8,t)
    osc.detune.linearRampToValueAtTime(cents,t+.069)
    osc.connect(g).connect(stereo).connect(bus)
    let v=g.gain
    v.setValueAtTime(0,t);v.linearRampToValueAtTime(amp,t+.057)
    v.linearRampToValueAtTime(amp*.85,t+Math.max(.083,length-.045))
    v.setTargetAtTime(0,t+length,.051)
    osc.start(t);osc.stop(t+length+.35)
  }
  const beat=.322
  function bar(i,t){
    let [name,line]=bars[i%bars.length],ch=chords[name],tick=0
    let strength=.94+.082*Math.sin(i*.47)
    for(let [,key,b] of line.matchAll(/([A-Ga-g])(\d)?/g)){
      let d=Number(b||1),len=d*beat*(d===1?.87:.938),m=notes[key]
      pipe(m,t+tick*beat,len,.137*strength,0,.18)
      pipe(m+12,t+tick*beat+.011,len*.983,.031*strength,2,-.22,2.74)
      tick+=d
    }
    pipe(ch[0],t,beat*5.74,.106,1,-.07)
    pipe(ch[1],t+.024,beat*2.86,.058,2,.133,-1.4)
    pipe(ch[2],t+.015,beat*5.68,.059,1,-.244,.9)
    for(let k=0;k<3;k++)pipe(ch[3+k%2],t+beat*(1+1.5*k),beat*1.43,.063,2,-.27,-2.13)
    pipe(ch[1]+12,t+beat*3,beat*2.73,.048,1,.291,-.69)
  }
  let pos=0,next=0,timer
  function schedule(){
    if(next<ctx.currentTime)next=ctx.currentTime+.05
    while(next<ctx.currentTime+2.1){bar(pos++,next);next+=beat*6}
  }
  return {
    bar,
    start(){
      output.gain.setTargetAtTime(.84,ctx.currentTime,.211)
      if(!timer){schedule();timer=setInterval(schedule,390)}
    },
    pause(){output.gain.setTargetAtTime(.0001,ctx.currentTime,.117);clearInterval(timer);timer=null},
    output
  }
}
