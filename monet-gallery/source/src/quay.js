import {clamp} from './navigation.js'

export const posts=[5.44,8.52,11.6,14.58]
export const barrels=[[-7,15.8],[9,15.8],[-15,20.1],[5,20.6],[15,19.6],[-3.3,20.5]]
export const dockLevel=z=>.54+.27*clamp((z-12.4)/2.4,0,1)
export const mooring=4.22
export function quay(boat,boats){
 const fixed=[[-16.3,1.4,6,3.1],[16.8,-7,7,3.6]]
 function constrain(x,z,oldX,oldZ){
  x=clamp(x,-21,21);z=clamp(z,5.55,21.18)
  // Slide along either the jetty or the embankment, including inside corners.
  if(z<15.12&&Math.abs(x)>1.54){
   if(oldZ>=15.12)z=15.12
   else x=Math.sign(x)*1.54
  }
  for(const [a,b] of barrels){
   const d=Math.hypot(x-a,z-b)
   if(d<1.02){x=a+(x-a)*1.02/(d||1);z=Math.max(15.12,b+(z-b)*1.02/(d||1))}
  }
  return {x,z,y:dockLevel(z)+1.58}
 }
 const bay=(x,z,radius)=>{
  for(const [a,b,w,d] of [...fixed,...boats.map(([x,z,s])=>[x,z,s*2.1,s*2.1])]){
   const u=(x-a)/(w+radius),v=(z-b)/(d+radius),l=Math.hypot(u,v)
   if(l<1){x=a+(w+radius)*u/(l||1);z=b+(d+radius)*v/(l||1)}
  }
  return {x,z}
 }
 // Position, half extents and clearance height of solid harbour features.
 const solids=[
  [16.8,-7,7.32,2,2.37],[16.36,-7,3.63,1.52,2.87],[18.21,-7,1.26,1.14,3.82],
  ...[-1,1].flatMap(s=>[[15.53+s*.71,-7,.64,.71,5.55],[16.62+s*4.54,-7+s*.34,.39,.35,6.39]]),
  [-16.3,1.4,5.84,1.57,1.94],[-16.3,1.4,6.25,.99,8.15],[-18.35,1.76,.41,.42,9.42],
  ...barrels.map(([a,b])=>[a,b,.91,.57,2.02]),
  ...posts.flatMap(p=>[-1,1].map(s=>[s*1.92,p,.35,.35,dockLevel(p)+.78])),
  ...[-20,-16,-12,-8,-4,4,8,12,16,20].map(x=>[x,14.92,.44,.46,1.51])
 ]
 function flight(x,y,z,old){
  x=clamp(x,-23,23);z=clamp(z,-21.5,21.25);y=clamp(y,.23,17)
  if(z>14.36||Math.abs(x)<2.24&&z>5.01)y=Math.max(y,dockLevel(z)+.19)
  function block(cx,cz,w,d,top){
   if(y>=top)return
   const dx=x-cx,dz=z-cz,u=w-Math.abs(dx),v=d-Math.abs(dz)
   if(u<=0||v<=0)return
   if(old?.y>=top)y=top
   else if(u<v)x=cx+Math.sign(dx||1)*w
   else z=cz+Math.sign(dz||1)*d
  }
  for(const box of solids)block(...box)
  block(boat.position.x,boat.position.z,.94,2.32,.91)
  for(const [a,b,s,rot] of boats){
   const u=Math.abs(Math.cos(rot)),v=Math.abs(Math.sin(rot))
   block(a,b,s*(u*2.11+v*.74)+.41,s*(v*2.11+u*.74)+.21,s*.83)
   block(a,b,s*(u*.97+v*.32)+.42,s*(v*.97+u*.32)+.22,s*1.71)
  }
  return {x,y,z}
 }
 let cruise=false,active=false,time=0
 function place(x,z){
  boat.position.set(x,.026*Math.sin(time*1.26),z)
  return {x,y:1.17+boat.position.y,z}
 }
 const voyage={
  land(){
   active=cruise=false
   place(mooring,8.64)
   boat.rotation.y=Math.PI/2
  },
  board(){
   active=cruise=true
   return {...place(mooring,8.64),yaw:0,pitch:-.115}
  },
  sail(p,dx,dz,dt){
   if(Math.hypot(dx,dz)>.0005)cruise=false
   if(cruise)dz=-Math.min(1.53,Math.max(0,p.z+4.1)*.56)*dt
   let x=clamp(p.x+dx,-21.5,21.5),z=clamp(p.z+dz,-19,12.3)
   ;({x,z}=bay(x,z,2.25))
   if(Math.abs(x)<4.16&&z>2.9){
    if(p.z>2.9)x=Math.sign(p.x||1)*4.16
    else z=2.9
   }
   return place(x,z)
  },
  animate(t){
   time=t
   boat.position.y=.026*Math.sin(t*1.26)
   boat.rotation.z=.017*Math.sin(t*1.46);boat.rotation.x=.035*Math.cos(t*.87)
   if(!active)boat.position.x=mooring+.065*Math.cos(t*.54)
  }
 }
 voyage.land()
 return {constrain,flight,voyage}
}

