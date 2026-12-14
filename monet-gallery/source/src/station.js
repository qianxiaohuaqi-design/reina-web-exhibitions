import * as T from 'three'
import {daylight,steam} from './lazareAtmosphere.js'
import {shed,stationBuilding,paris,rails,fittings,crates,benches,lamps,clockPos,bays,timekeeper} from './lazareHall.js'
import {rollingStock,arrival} from './lazareTrain.js'

// Three raised platforms join in the concourse behind the buffer stops.
// The track clearances cover the travel of both steam engines, so even a
// stationary camera cannot be hit by the moving rods or chimney.
const {max,min,abs,hypot,ceil}=Math
const clamp=(x,a,b)=>max(a,min(b,x))
const eye=2.207
const spawn={x:.31,y:eye,z:17.35,yaw:.127,pitch:.172}
function platform(x,z){
  return z>=-23.43 && z<32.29 && abs(x)<17.46 &&
    (z>=22.76 || (x>-1.54&&x<2.508) || x< -10.93 || x>11.77)
}
function free(x,y,z,walking) {
  if(y>26.41)return true
  if(z>=32.31 || z< -50 || abs(x)>17.47)return false
  if((walking || y<5.04) && !platform(x,z))return false
  if(z> -23.82 && y>8.37 && y<19.41)return false
  if(z< -23.82 && y<5.04)return false
  if(z<=-29 && y<7.31)return false
  if(y<5.3)for(const [u,v] of lamps)if(hypot(x-u,z-v)<(y>3.8?.674:.431))return false
  if(y<2.48)for(const [u,v] of benches)if(abs(x-u)<.78&&abs(z-v)<1.69)return false
  for(const [u,v,n] of crates)if(y<.97+n*.61&&abs(x-u)<.829&&abs(z-v)<.866)return false
  if(abs(x)>16.01) {
    for(const q of bays)if(abs(z-q)<(y>5.16?4:.884))return false
  }
  if(abs(x)>13.13 && y>5.12&&z> -23.83) {
    for(const q of bays)if(abs(z-q)<.75)return false
  }
  if(y>5.36 && abs(x-clockPos[0])<1.96 && abs(z-clockPos[2])<.72)return false
  return true
}
function travel(x,y,z,old,walking) {
  x=clamp(x,-56,56);z=clamp(z,-78,46);y=clamp(y,eye,73)
  let u=old.x,v=old.y,w=old.z
  const n=max(1,ceil(max(abs(x-u),abs(y-v),abs(z-w))/.173))
  const dx=(x-u)/n,dy=(y-v)/n,dz=(z-w)/n
  for(let k=0;k<n;k++){
    if(free(u+dx,v,w,walking))u+=dx
    if(free(u,v+dy,w,walking))v+=dy
    if(free(u,v,w+dz,walking))w+=dz
  }
  return {x:u,y:v,z:w}
}
export function station(){
  const scene=new T.Scene()
  const {iron,uniforms,sky}=daylight(scene)
  scene.add(rails(iron),shed(iron),stationBuilding(iron),paris(iron),fittings(iron))
  const motion=rollingStock(scene,iron)
  const hands=timekeeper(scene,iron)
  const vapor=steam(scene,uniforms)
  return {
    index:5,scene,spawn:{...spawn},fov:57,
    constrain(x,z,oldX=x,oldZ=z){
      const start=free(oldX,eye,oldZ,true)?{x:oldX,y:eye,z:oldZ}:spawn
      return travel(x,eye,z,start,true)
    },
    flight(x,y,z,old=spawn){return travel(x,y,z,old,false)},
    update(t,day,camera){
      uniforms.t.value=t;uniforms.day.value=day
      sky.position.copy(camera.position)
      const a=arrival(t,0),b=arrival(t,1)
      uniforms.front.value.set(a,b);motion(a,b);vapor(t);hands(t,day)
    }
  }
}
