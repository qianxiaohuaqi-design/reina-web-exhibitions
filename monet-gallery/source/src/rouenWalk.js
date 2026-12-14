// Geometry is in metres. The swept camera uses a clearance envelope around
// carved stone instead of testing individual petals, crockets and flutes.
const { max, min, abs, hypot, ceil }=Math
const clamp=(x,a,b)=>max(a,min(b,x))
const tread=(x,z)=>abs(x)<26&&z>-5 ? clamp((4.55-z)*.276,0,.52) :
  abs(x)<13&&z>-67&&z<=-5 ? .52 : 0

function clear(x,y,z) {
  const a=abs(x), axial=abs(z+41)
  if(y>79) return true
  if(y<21.8) {
    if(z>50.36 || z< -92 || a>(z< -7?33.4:27.43)) return false
    // Fluted planters, then the wider stand of leaves.
    if(y<10.9){
      const r=y<2.95?1.14:3.61
      if(z>=3 && hypot(a-26.2,abs(Math.round((z-26)/9.5)*9.5-z+26))<r) return false
      if(hypot(z-49.2,min(abs(a-9.5),abs(a-19)))<r) return false
    }
  }

  // Doorway, vestibule, central aisle and side aisles. A continuous clear
  // route runs down either side of the centre line from the square.
  if(z<=3.15 && z> -6.76 && a<2.55+max(0,z-.98)*.58 && y<6.35-.19*a*a) return true
  if(z<= -6.76 && z>= -57.38) {
    const station=abs(z+18.25+Math.round((-z-18.25)/15)*15)
    if((y>9.19 && station<1.84 && a<1.83) || (y<2.91 &&
      hypot(a-10.78,abs(z+10.75+Math.round((-z-10.75)/15)*15))<.74)) return false
    if(a<4.42 && y<16.46) return true
    if(a<11.31 && y<7.45 && z> -56) {
      const along=abs(z+7+Math.round((-z-7)/7.5)*7.5)
      return a>7.16 || along>1.67
    }
  }
  // Main front, flanking towers, and aisle roofs.
  if(a<15.45 && z> -6.85 && z<3.12 && y<42.53) return false
  if(a>14.06 && a<26.81 && z> -10.06 && z<3.09 && y<52.4) return false
  if(z> -81.55 && z< -5.2) {
    const d=hypot(a,min(0,z+66))
    if(d<17.7 && y<23.55) return false
    if(d<8.11 && y<34.15) return false
    if(axial<8.57 && a<24.96 && y<35.9) return false
    if(hypot(a,axial)<(y<52?10.02:max(1.31,6.1-(y-48)*.185)) && y<78.2) return false
  }
  return true
}

function sweep(x,y,z,old,walk) {
  x=clamp(x,-70,70); z=clamp(z,-110,72)
  y=clamp(y,1.62,112)
  let px=old.x, pz=old.z, py=old.y
  const dx=x-px, dy=y-py, dz=z-pz
  const n=max(1,ceil(max(abs(dx),abs(dy),abs(dz))/.18))
  for(let k=0;k<n;k++) {
    if(clear(px+dx/n,py,pz)) px+=dx/n
    if(clear(px,py,pz+dz/n)) pz+=dz/n
    const ground=1.62+tread(px,pz)
    const height=walk ? ground : max(ground,py+dy/n)
    if(clear(px,height,pz)) py=height
  }
  return {x:px,y:py,z:pz}
}
export function constrain(x,z,oldX=x,oldZ=z){
  const old={x:oldX,y:1.62+tread(oldX,oldZ),z:oldZ}
  if(!clear(old.x,old.y,old.z)) return {x:-1.6,y:1.62,z:33.9}
  return sweep(x,old.y,z,old,true)
}
export function flight(x,y,z,old){
  return sweep(x,y,z,old || {x:-1.6,y:1.62,z:33.9},false)
}
