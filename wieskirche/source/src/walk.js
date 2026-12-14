import {rects,circles,outer} from './nave.js'
export const clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
export const places=[
  ['中殿全景',0,10.16,0,.302,74],
  ['天顶湿壁画',0,0,0,Math.PI*.4999,101],
  ['洛可可讲道坛',-1.05,-4.17,.69,.433,69],
  ['主祭坛',0,-11.31,0,.33,68],
  ['管风琴楼座',0,-3.71,Math.PI,.318,67],
  ['北侧环廊',-10.79,2.84,-.369,.201,76]
]
export function floorHeight(z){
  let h=0
  for(let i=0;i<3;i++){
    let s=clamp((-10.58-z-i*.48)/.48,0,1)
    h+=.15*s*s*(3.-2.*s)
  }
  return h
}
export function collide(pos,dx,dz){
  const rad=.282
  let x=pos.x+dx,z=pos.z+dz
  // Keep the eye inside the ambulatory polygon or the choir. Slide along the obstruction.
  for(let pass=0;pass<3;pass++){
    if(z< -10.43&&Math.abs(x)<5.82){x=clamp(x,-4.036,4.036);z=Math.max(z,-20.092)}
    else{
      z=clamp(z,-13.975,13.84)
      for(let i=0;i<outer.length;i++){
        if(i===5||i===11)continue
        const [a,b]=outer[i],[c,d]=outer[i+1],l=Math.hypot(c-a,d-b)
        let nx=(b-d)/l,nz=(c-a)/l
        let distance=(x-a)*nx+(z-b)*nz-.557
        if(distance<0){x-=nx*distance;z-=nz*distance}
      }
    }
    for(let [cx,cz,r] of circles){
      let u=x-cx,v=z-cz,dist=Math.hypot(u,v)
      if(dist<r+rad&&dist>1e-6){
        x=cx+u*(r+rad)/dist;z=cz+v*(r+rad)/dist
      }
    }
    for(let [cx,cz,w,d] of rects){
      let px=x-cx,pz=z-cz,lx=w+rad-Math.abs(px),lz=d+rad-Math.abs(pz)
      if(lx>0&&lz>0){
        if(lx<lz)x+=Math.sign(px||1)*lx
        else z+=Math.sign(pz||1)*lz
      }
    }
  }
  pos.x=x;pos.z=z
}
export function pose(i){
  const [,x,z,yaw,pitch,fov]=places[i]
  return {x,y:1.685+floorHeight(z),z,yaw,pitch,fov,exposure:1}
}
