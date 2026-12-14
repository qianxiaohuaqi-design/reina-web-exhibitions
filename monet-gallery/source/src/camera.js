import {clamp,turn} from './navigation.js'
const damp=(dt,rate)=>1-Math.exp(-dt*rate)
const mix=(a,b,k)=>a+(b-a)*k

// A wheel step changes distance. Only a modified wheel changes focal length.
export class CameraRig{
 constructor(world,home,fov,pace){
  this.world=world;this.home={...home};this.base=fov;this.pace=pace
  this.reset()
 }
 reset(){
  this.stack=[]
  this.pose={...this.home};this.mode='walk';this.fov=this.target=this.base
  this.align()
 }
 align(){
  this.yaw=this.pose.yaw;this.pitch=this.pose.pitch
  this.stop()
 }
 stop(){this.impulse=this.vx=this.vy=this.vz=0}
 enter(mode){
  this.stack.push({mode:this.mode,pose:{...this.pose},fov:this.fov})
  this.mode=mode; this.align()
 }
 leave(){
  if(!this.stack.length)return
  if(this.mode==='boat')this.world.voyage.land()
  const memo=this.stack.pop()
  this.mode=memo.mode;this.pose=memo.pose;this.fov=this.target=memo.fov
  this.align()
 }
 fly(){
  if(this.mode==='detail')this.leave()
  if(this.mode==='flight')this.leave()
  else this.enter('flight')
 }
 board(){
  if(!this.world.voyage)return
  while(this.mode==='detail'||this.mode==='flight')this.leave()
  if(this.mode==='boat'){this.leave();return}
  this.enter('boat')
  this.pose=this.world.voyage.board();this.align()
 }
 inspect(point){
  if(!point)return false
  const p=this.pose,x=p.x-point.x,y=p.y-point.y,z=p.z-point.z
  const dist=Math.hypot(x,y,z)
  if(dist<.09||dist>140)return false
  if(this.mode!=='detail')this.enter('detail')
  this.stop();this.focus={...point}
  this.pitch=-Math.asin(clamp(y/dist,-.998,.998))
  this.yaw=Math.atan2(x,z)
  this.orbitYaw=this.yaw;this.orbitPitch=this.pitch
  this.age=0
  this.distance=dist;this.radius=clamp(dist*.53,.24,2.65)
  this.target=Math.min(40,this.fov)
  return true
 }
 wheel(delta,optical=false){
  if(optical)this.target=clamp(this.target*Math.exp(delta*.0018),14,91)
  else if(this.mode==='detail')this.radius=clamp(this.radius*Math.exp(.0016*delta),.135,32)
  else this.impulse=clamp(this.impulse-delta*.0075,-8,8)
 }
 step(dt,{forward,right,up,fast}){
  const p=this.pose,k=damp(dt,16)
  p.yaw+=turn(this.yaw-p.yaw)*k;p.pitch=mix(p.pitch,this.pitch,k)
  const air=this.mode==='flight'
  const boost=fast?2:1
  const rate=boost*this.pace*(air?1.52:1)/Math.max(1,Math.hypot(forward,right,up))
  const slide=this.impulse*damp(dt,10)
  this.impulse-=slide
  this.fov=mix(this.fov,this.target,k)
  const s=Math.sin(p.yaw),c=Math.cos(p.yaw)
  if(this.mode==='detail'){
   this.yaw+=right*dt*1.04
   this.pitch=clamp(this.pitch-up*dt,-1.47,1.47)
   this.radius=clamp(this.radius*Math.exp(-forward*dt*boost),.135,32)
   // The orbit starts on the eye-to-hit ray, independent of the direction
   // the lens faces. Turn gently to frame the subject during the dolly.
   this.age+=dt
   this.orbitYaw+=turn(this.yaw-this.orbitYaw)*k
   this.orbitPitch=mix(this.orbitPitch,this.pitch,k)
   const follow=damp(dt,6.7*Math.min(1,this.age*6.7))
   this.distance=mix(this.distance,this.radius,follow)
   const orbit=Math.cos(this.orbitPitch)*this.distance,q=this.focus
   const x=q.x+orbit*Math.sin(this.orbitYaw),y=q.y-Math.sin(this.orbitPitch)*this.distance,z=q.z+orbit*Math.cos(this.orbitYaw)
   const dx=x-p.x,dy=y-p.y,dz=z-p.z
   const count=Math.max(1,Math.ceil(Math.hypot(dx,dy,dz)/.078))
   for(let i=0;i<count;i++){
    const next={x:p.x+dx/count,y:p.y+dy/count,z:p.z+dz/count}
    Object.assign(p,this.world.flight?.(next.x,next.y,next.z,p)??next)
   }
   const azimuth=Math.atan2(p.x-q.x,p.z-q.z)
   const elevation=Math.atan2(q.y-p.y,Math.hypot(q.x-p.x,q.z-p.z))
   const lock=Math.min(1,this.age*3)
   p.yaw+=turn(azimuth-p.yaw)*lock
   p.pitch=mix(p.pitch,elevation,lock)
   if(Math.hypot(p.x-x,p.y-y,p.z-z)>.02){
    this.pitch=this.orbitPitch=elevation;this.yaw=this.orbitYaw=azimuth
    this.distance=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z)
   }
   return
  }
  const tilt=air?Math.sin(p.pitch):0,flat=air?Math.cos(p.pitch):1
  this.vx=mix(this.vx,(right*c-forward*flat*s)*rate,k)
  this.vz=mix(this.vz,(-right*s-forward*flat*c)*rate,k)
  this.vy=mix(this.vy,(up+forward*tilt)*rate,k)
  const dx=this.vx*dt-s*slide*flat,dz=this.vz*dt-c*slide*flat,dy=this.vy*dt+slide*tilt
  if(this.mode==='boat'){
   Object.assign(p,this.world.voyage.sail(p,dx,dz,dt))
   return
  }
  if(air){
   const n=Math.max(1,Math.ceil(Math.hypot(dx,dz,dy)/.08))
   for(let j=0;j<n;j++){
    const x=p.x+dx/n,y=p.y+dy/n,z=p.z+dz/n
    Object.assign(p,this.world.flight?.(x,y,z,p)??{x,y,z})
   }
   return
  }
  if(Math.abs(dx)+Math.abs(dz)<.000001)return
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.05))
  for(let j=0;j<n;j++)Object.assign(p,this.world.constrain(p.x+dx/n,p.z+dz/n,p.x,p.z))
 }
}
