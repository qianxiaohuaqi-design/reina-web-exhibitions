export const bays = []
for(let i=0;i<4;i++) bays.push({x:-5.9,z:9.225-6.15*i,angle:Math.PI/2,width:6.15,apse:false})
for(let i=-3;i<=3;i++){
  const angle=-i*Math.PI/7, r=5.9*Math.cos(Math.PI/14)
  bays.push({x:-Math.sin(angle)*r,z:-12.3-Math.cos(angle)*r,angle,width:11.8*Math.sin(Math.PI/14),apse:true})
}
for(let i=0;i<4;i++) bays.push({x:5.9,z:-9.225+6.15*i,angle:-Math.PI/2,width:6.15,apse:false})

export const clamp=(v,a,b)=>Math.min(Math.max(v,a),b)
export function smooth(a,b,v){
  const f=clamp((v-a)/(b-a),0,1)
  return f*f*(3-2*f)
}
export function move(pos,dx,dz,blocks) {
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.11))
  const free=(x,z)=>!blocks.some(b=>Math.abs(x-b.x)<b.hx+.29 && Math.abs(z-b.z)<b.hz+.29)
  for(let i=0;i<n;i++){
    const x=clamp(pos.x+dx/n,-4.83,4.83), z=clamp(pos.z+dz/n,-15,11.30)
    if(free(x,pos.z)) pos.x=x
    if(free(pos.x,z)) pos.z=z
  }
}
export function solar(hour){
  const night=smooth(17.8,20.9,hour)
  const day=clamp((hour-6)/13,0,1)
  const yaw=(day-.48)*2.34-.56*night
  const height=.25+.68*Math.sin(day*Math.PI)+.32*night
  const c=Math.cos(height)
  return {dir:[c*Math.cos(yaw),Math.sin(height),c*Math.sin(yaw)],night,
    warmth:1-smooth(6,11,hour)+smooth(13,18,hour)*(1-night)}
}
