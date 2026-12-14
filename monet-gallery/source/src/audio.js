// A rubato étude. The two banks of parallel ninth chords share a high
// pentatonic voice. Sustain and hammer partials are synthesized at the keys.
const harmony=[
 [37,44,53,60,63,68,72,77], [42,49,56,61,65,68,73,80],
 [39,46,55,61,65,70,73,77], [44,51,58,61,66,70,75,78],
 [34,41,53,60,65,68,72,77], [32,39,51,58,63,68,70,75],
 [30,37,49,56,60,65,68,73], [37,44,53,58,63,68,72,75]
]
const phrases=[
 [[0,0],[.42,1],[.98,2],[1.01,3],[1.6,5],[2.37,6],[2.9,5],[3.54,4]],
 [[0,0],[.39,1],[.8,3],[1.2,5],[1.85,7],[2.26,6],[2.65,5],[3.31,3],[3.33,4]],
 [[0,0],[.07,2],[.85,1],[1.46,3],[1.5,4],[2.2,6],[3.15,5]],
 [[0,0],[.51,1],[.96,2],[1.33,3],[1.37,5],[2.42,4],[3.51,3]]
]
const rand=(lo,hi)=>lo+Math.random()*(hi-lo)
export class Soundscape{
 started=false
 active=false
 constructor(count){this.levels=Array(count).fill(0)}
 start(){
  if(this.started)return
  this.started=true
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC)return
  const c=this.c=new AC({latencyHint:'interactive'})
  this.active=true
  this.out=c.createGain();this.out.gain.value=0
  this.meter=c.createAnalyser();this.meter.fftSize=1024
  this.out.connect(this.meter).connect(c.destination)
  const gain=(amount,dest=this.out)=>{
   const n=c.createGain();n.gain.value=amount;n.connect(dest);return n
  }
  this.piano=gain(.57)
  const impulse=c.createBuffer(2,Math.floor(c.sampleRate*2.85),c.sampleRate)
  for(let i=0;i<2;i++){
   const a=impulse.getChannelData(i)
   for(let j=720;j<a.length;j++)a[j]=rand(-1,1)*(1-j/a.length)**3.6
  }
  const room=c.createConvolver();room.buffer=impulse;room.connect(gain(.47))
  this.piano.connect(room)
  this.buses=this.levels.map(()=>gain(0))
  this.buses.forEach(b=>b.connect(room))
  const wind=c.createBuffer(2,c.sampleRate*6,c.sampleRate)
  for(let s=0;s<2;s++){
   const a=wind.getChannelData(s)
   for(let i=0;i<a.length;i++)a[i]=rand(-1,1)
  }
  function wash(i,hz,q,level,period){
   const buf=c.createBufferSource();buf.buffer=wind;buf.loop=true
   const filter=c.createBiquadFilter()
   filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=q
   const volume=gain(level,this.buses[i])
   const lfo=c.createOscillator();lfo.frequency.value=1/period
   lfo.connect(gain(level*.48,volume.gain));lfo.start()
   buf.connect(filter).connect(volume)
   buf.start(0,rand(0,5))
  }
  const layer=wash.bind(this)
  layer(0,760,1.6,.112,3.7);layer(0,2240,1.1,.035,5.2)
  layer(1,210,.72,.22,5.6);layer(1,1270,1.2,.078,3.5)
  layer(2,242,2.45,.151,9);layer(2,683,1.2,.038,3)
  layer(3,421,1.6,.167,6.8);layer(3,2340,1.86,.044,2.86)
  layer(4,515,1.07,.132,5.6);layer(4,3180,1.19,.033,2.72)
  layer(5,94,1.42,.24,7.9);layer(5,2140,1.31,.041,3.05)
  layer(6,283,2.2,.069,7.4);layer(6,1443,2,.018,4.9)
  layer(7,260,.86,.225,6.9);layer(7,1620,.74,.149,6.6);layer(7,3860,.9,.044,3.35)
  this.phrase=0;this.next=c.currentTime+.08
  this.fx=this.levels.map(()=>0);this.lastMix=-1
  this.timer=setInterval(()=>this.schedule(),130)
  this.schedule()
  this.out.gain.setTargetAtTime(.83,c.currentTime,.34)
  c.resume().catch(()=>{this.active=false})
 }
 // Slightly inharmonic partials decay at different speeds. Two detuned
 // strings share the fundamental. Each voice stops after its own release.
 tone(bus,freq,at,length,amp,attack=.009,to=freq,pan=0){
  const c=this.c,osc=c.createOscillator(),g=c.createGain(),stereo=c.createStereoPanner()
  osc.frequency.value=freq;stereo.pan.value=pan
  if(to!==freq)osc.frequency.exponentialRampToValueAtTime(to,at+length)
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(amp,at+attack)
  g.gain.exponentialRampToValueAtTime(.000012,at+length)
  osc.connect(g).connect(stereo).connect(bus)
  osc.start(at);osc.stop(at+length+.01)
 }
 note(n,at,velocity){
  const f=440*2**((n-69)/12),sustain=Math.min(6.2,4.1*440/f)
  const pan=(n-57)*.013
  const partials=[[1,.82,1],[1.0018,.41,.89],[2.0007,.39,.65],[3.003,.18,.47],[4.014,.113,.26],[5.03,.054,.17],[7.082,.029,.09]]
  for(const [ratio,a,len] of partials)this.tone(this.piano,f*ratio,at,sustain*len,a*.147*velocity,.008,f*ratio,pan)
 }
 schedule(){
  const c=this.c
  if(c.state==='closed'||document.hidden||!this.active)return
  const t=c.currentTime
  if(this.next<t+.45){
   const at=Math.max(this.next,t+.04),chord=harmony[this.phrase%8]
   const play=phrases[(this.phrase+Math.floor(this.phrase/8))%4]
   const breath=rand(1.03,1.27)
   for(const [offset,index] of play)this.note(chord[index],at+offset*breath+rand(0,.018),rand(.58,.87)*(index<2?.78:1))
   this.next=at+breath*(this.phrase%4===3?5.35:4.55)
   this.phrase++
  }
  this.levels.forEach((v,i)=>{
   if(v<.022||this.fx[i]>t)return
   const b=this.buses[i],time=t+.04,pan=rand(-.75,.75)
   if(i===0){
    const f=rand(560,960)
    this.tone(b,f,time,.25,.035,.012,f*1.75,pan)
    if(Math.random()<.55)this.tone(b,f*1.1,time+.16,.14,.018,.009,f*1.85,pan)
    this.fx[i]=t+rand(.47,2.88)
   }else if(i===1){
    this.tone(b,96,time,4.88,.108,.95,95,-.4)
    this.tone(b,144.6,time,4.09,.037,.83,142,-.4)
    this.fx[i]=t+rand(13,24)
   }else if(i===2){
    for(const [ratio,amp] of [[1,.056],[2.01,.024],[2.4,.019],[3.03,.01],[4.2,.006]])
     this.tone(b,207.65*ratio,time,7,amp,.029,207.65*ratio,.25)
    this.fx[i]=t+rand(10.5,23)
   }else if(i===4){
    const f=rand(950,1510)
    for(const [offset,scale] of [[0,1],[.107,1.24],[.266,1.12],[.42,1.18],[.54,.94]])this.tone(b,f*scale,time+offset,.15,.016,.036,f*(scale+.25),pan)
    this.fx[i]=t+rand(2.5,7.4)
   }else if(i===5){
    if(Math.random()<.115){
     for(const f of [398,511,609])this.tone(b,f,time,1.72,.037,.31,f*.972,pan)
     this.fx[i]=t+rand(2.4,4.65)
    }else{
     for(const offset of [0,.184]){
      this.tone(b,93,time+offset,.33,.083,.016,64,pan*.5)
      this.tone(b,701,time+offset,.12,.016,.006,384,pan*.5)
     }
     this.fx[i]=t+rand(1.27,2.45)
    }
   }else if(i===6){
    const f=rand(1370,1510)
    for(let n=0;n<3;n++)this.tone(b,f+n*20,time+n*.109,.101,.018,.012,664,pan)
    this.fx[i]=t+rand(6.6,16)
   }else if(i===7){
    this.tone(b,644,time,.76,.037,.12,1217,pan)
    this.tone(b,1137,time+.285,1.07,.021,.15,712,pan)
    this.fx[i]=t+rand(5.3,12.6)
   }else{
    for(let n=0;n<3;n++)this.tone(b,rand(1920,2200),time+n*.16,.18,.009,.022,rand(2560,2960),pan)
    this.fx[i]=t+rand(3,8)
   }
  })
 }
 mix(levels){
  if(!this.c||!this.active)return
  const t=this.c.currentTime
  if(t-this.lastMix<.04)return
  this.lastMix=t
  for(let i=0;i<this.levels.length;i++){
   this.levels[i]=levels[i]
   this.buses[i].gain.setTargetAtTime(levels[i]*.84,t,.36)
  }
 }
 toggle(){
  if(!this.started)return this.start()
  if(!this.c)return
  this.active=!this.active
  this.out.gain.setTargetAtTime(this.active?.83:0,this.c.currentTime,.055)
  if(this.active){this.c.resume();this.next=this.c.currentTime+.13}
 }
 visible(on){
  if(this.c)(on?this.c.resume():this.c.suspend()).catch(()=>{})
 }
 status(){
  if(!this.c)return {active:false}
  const data=new Float32Array(this.meter.fftSize)
  this.meter.getFloatTimeDomainData(data)
  return {active:this.active,state:this.c.state,phrase:this.phrase,gains:this.buses.map(b=>b.gain.value),
   peak:data.reduce((a,b)=>Math.max(a,Math.abs(b)),0)}
 }
}
