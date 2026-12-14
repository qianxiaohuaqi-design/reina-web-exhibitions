import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {rng} from './paint.js'
import {clamp} from './navigation.js'
import {seaLight} from './alabaster.js'
import {canot} from './leHavre.js'
const {sin,cos,abs,sqrt,hypot,PI,max,min,pow}=Math,tau=PI*2
const foot=x=>7.28-.016*min(24,abs(x))**2+.83*sin(x*.39)+.44*sin(x*.188)
const earth=(x,z)=>{
 const d=z-foot(x)
 return d*(.134+.018*sin(x*.37))+.046*sin(x*1.239+z*.48)+.064*cos(z*.56)+.32*max(0,z-22)+.008*max(0,min(23,abs(x))-12)**2-2.4*max(0,-x-25)
}
const under=x=>-1.67+12.68*pow(max(0,1-((x+.16)/6.56)**2),.565)
const ridge=x=>14.1+4.94*Math.tanh((x-.62)*.139)+.72*sin(x*.42)+.37*sin(.93*x)+1.3*sin(x*.13)+3.21*Math.exp(-(((x+2.46)*.25)**2))
const axis=x=>-24.6+.12*x+.86*sin(x*.31)
const thick=x=>1.94+4.27*clamp((x+6.32)/18,0,1)
const sailboats=[[-32,-27,.82],[-47,-72,1.42],[-36,-82,.71],[-15,-68,.68],[1.82,-52,.82]]
const rocks=[[-8.04,-24,2.72,1.56],[-15.54,-26.86,3.28,2.21],[-11.2,4.1,1.92,1.26],[-9.9,5.4,1.07,.73],[8.42,2.84,2.04,1.04],[5.82,4.66,1.16,.69],[-6.72,6.92,.74,.56],[-7.9,7.6,.55,.47],[10.24,6.28,.84,1.15],[12.5,7.24,.78,.69]]
function grid(rows,cols,point){
 const coords=[],idx=[]
 for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
  coords.push(...point(k/cols,j/rows))
  if(j*k){const a=coords.length/3-1,b=a-cols-1;idx.push(b-1,a-1,b,b,a-1,a)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 g.setIndex(idx);return g
}
function stonework(scene,material,r){
 // The arch is a continuous closed loft. The lower half of each section
 // forms a real vaulted opening, exposed on the far side of the headland.
 const arch=grid(112,290,(s,v)=>{
  const x=-10.65+s*39.1,a=v*tau
  const top=ridge(x),base=under(x)
  const end=sqrt(clamp((x+10.65)/3.76,0,1))
  const slope=cos(a),face=sin(a),y=(top+base)*.5+Math.sign(slope)*pow(abs(slope),.33)*(top-base)*.5
  const stratum=.031*sin(4.31*y+.17*x)+.022*sin(y*2.67+.47*x)
  const pits=.088*sin(x*7.1+.19*y)+.34*sin(x*1.91-.24*y)+.26*sin(2.8*x-.091*y+.75*cos(.54*x))
  const d=thick(x)+pits+stratum+.099*sin(y*1.33+x*4)+.072*cos(x*12.8+v*55)*sin(x*3.5-y*.82)
  const lump=.12*sin(v*37+x*11)+.17*sin(x*4+a)+.12*cos(y*4.46)
  return [x+.208*sin(y*.8+v*12)*end+.051*cos(x*6+y*.78),-1.45+(y+1.45)*pow(end,.46)+lump*end,axis(x)+Math.sign(face)*pow(abs(face),.66)*d*end]
 })
 const needle=grid(109,58,(s,v)=>{
  const a=s*tau
  const side=(.118+2.9*(1-v)**.63)*(.83+.17*sin(a*3+v)+.09*sin(6*a+v*17)+.073*sin(a*11-v*3)+.065*cos(a*17+v*58))
  return [-15.35+.83*v+.39*sin(v*7)+side*cos(a),-1.42+16.21*v+.18*sin(a*7+v*12),-26.87+.85*side*sin(a)+.43*sin(v*2.78)]
 })
 const bank=grid(66,280,(s,v)=>{
  const z=-34+76*s,x=23.7+1.28*cos(z*.36)+.87*sin(z*.64)+.58*sin(z*1.61)
  const h=19+2.63*sin(z*.242)+2.65*cos(z*.371)+.45*sin(z*2.63)
  return [x+1.28*v-.96*sin(PI*v)+.41*sin(z*4.5+v)+.126*sin(v*135+z*.28)+max(0,v-.91)*100,h*v-1.6+.17*sin(z*1.4+v*66),z+.191*cos(v*23+s*14)]
 })
 const rear=grid(45,230,(s,v)=>{
  const x=s*79-46,z=30+sin(x*.44)+1.47*sin(x*.16)+.55*cos(x*2.35)
  return [x+.25*cos(v*3.45+x),v*(11.9+3.65*cos(x*.24)+sin(x*.94))+3,z+v+max(0,v-.78)*36+.079*sin(v*88+s*8.)]
 })
 const g=mergeGeometries([arch,needle,bank,rear])
 const mass=new T.Mesh(g,material);mass.name='Aval · voûte, aiguille et falaises';scene.add(mass)
 const cells=[]
 for(const [x,z,w,h] of rocks){
  for(let k=0;k<8;k++){
   const s=k===0?1:r()*.48+.22,dx=k===0?0:(r()-.5)*2.2*w,dz=k===0?0:(r()-.5)*w*1.86
   cells.push(new T.DodecahedronGeometry(1,1).scale(w*s,h*s,w*s*.76).rotateY(r()*PI).translate(x+dx,max(-.11,earth(x+dx,z+dz)-.07),z+dz))
  }
 }
 for(let k=0;k<100;k++){
  const x=18+r()*6,z=r()*44-16,s=r()**2*2.47+.44
  cells.push(new T.DodecahedronGeometry(s,1).scale(1,.56+r(),1.15).rotateY(r()*PI).translate(x,max(0,earth(x,z))-.28*s,z))
 }
 scene.add(new T.Mesh(mergeGeometries(cells),material))
}
function shingle(scene,r){
 const p=[],col=[],ids=[]
 function vert(x,y,z,c,k){
  p.push(x,y,z);col.push(c.r*k,c.g*k,c.b*k)
 }
 const stones=[0x645872,0x90707b,0xb18367,0xa29b8a,0xd2b497,0xe9d2ad,0x7b858e].map(v=>new T.Color(v))
 const meadow=[0x526d45,0x8b9b46,0xbeac50,0xd3c073,0x698045].map(v=>new T.Color(v))
 for(let i=0;i<4760;i++){
  const x=r()*41-23,z=foot(x)+r()*15,y=earth(x,z)
  if(y<-.05)continue
  const s=.017+.117*r()**3,d=.37+r()*.47,c=stones[Math.floor(r()*7)]
  const a=r()*6.28,at=p.length/3
  vert(x,y+s*.405,z,c,1.32)
  for(let j=0;j<7;j++){
   const u=cos(j*tau/6)*s,v=sin(j*tau/6)*s*d
   const X=cos(a)*u-sin(a)*v,Z=sin(a)*u+cos(a)*v
   vert(x+.8*X,y+s*.228+.13*Z,z+.8*Z,c,.97+r()*.24)
   vert(x+X,y-.033+.13*Z,z+Z,c,.36+r()*.21)
   if(j){const m=at+2*j+1;ids.push(at,m-2,m,m-2,m-1,m,m,m-1,m+1)}
  }
 }
 for(let k=0;k<2110;k++){
  const x=-27+r()*45,z=19.9+5.78*r()+1.84*sin(.73*x),y=earth(x,z)
  if(abs(x+1)<1.32)continue
  for(let j=0;j<7;j++){
   const s=.094+r()*.415,dx=.38*(r()-.5),dz=.32*(r()-.5),a=p.length/3,c=meadow[Math.floor(r()*5)]
   vert(x+dx-.019,y-.12,z+dz,c,.59)
   vert(x+dx+.021,y-.12,z+dz+.012,c,.82)
   vert(x+dx+s*(r()-.2),y+s,z+dz+.08,c,1.45);ids.push(a,a+1,a+2)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.setIndex(ids);g.computeVertexNormals()
 scene.add(new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})))
}
function beachHuts(scene,r){
 const shapes=[]
 const box=(x,y,z,w,h,d,c,a=0)=>{
  const g=new T.BoxGeometry(w,h,d).rotateZ(a).translate(x,y,z)
  const rgb=new T.Color(c),v=[]
  for(let i=0;i<g.attributes.position.count;i++)v.push(rgb.r,rgb.g,rgb.b)
  g.setAttribute('color',new T.Float32BufferAttribute(v,3))
  shapes.push(g)
 }
 const sand=0xffe2ad,roof=0x544565
 for(const [k,x] of [-18.1,-15.35,-12.6,-9.85,-7.1,4.49,7.24,10,12.75].entries()){
  const z=26.73+.35*sin(k),y=earth(x,z-.96)
  const c=[0x3a6994,0xd0613e,0x5e8d8b,0xb76f68][k%4]
  box(x,y+.84,z,2.26,2.82,1.87,sand)
  box(x,y-.21,z-1.21,2.32,.24,.73,0x805347)
  box(x,y+1.06,z-.95,1.11,2.16,.19,c)
  box(x,y+1.12,z-1.06,.78,1.7,.09,0xf2d397)
  for(let j=-3;j<=3;j++)box(x+j*.109,y+1.12,z-1.12,.065,1.69,.04,c)
  for(const s of [-1,1]){
   for(let j=0;j<3;j++)box(x+s*(.689+j*.192),y+1.04,z-.943,.091,2.4,.09,c)
   box(x+s*.62,y+2.54,z,1.48,.124,2.27,roof,-s*.45)
   box(x+s*.62,y+2.54,z-1.148,1.49,.132,.033,sand,-s*.45)
  }
  for(let j=0;j<6;j++)box(x,y+2.27+j*.098,z,2.32-j*.39,.103,1.91,j%2?c:sand)
 }
 const petals=[0xffdc50,0xffda90,0xffad9a,0xfff2fa,0xe59ebe]
 for(let k=0;k<172;k++){
  const x=r()*36-21,z=20.83+2.79*r()+1.73*sin(x*.68)
  if(abs(x+1)<1.7)continue
  const size=.17+r()*.279,c=petals[k%5]
  for(let j=0;j<8;j++){
   const d=r()*6.28,h=r()*.41
   const a=x+size*cos(d),b=z+size*sin(d),t=earth(a,b)+h
   box(a,t-h*.5,b,.013,h,.014,0x689045)
   if(j%2===0)box(a,t,b,.069,.043,.052,c,r())
  }
 }
 scene.add(new T.Mesh(mergeGeometries(shapes),new T.MeshLambertMaterial({vertexColors:true})))
}
function marine(scene){
 const hull=canot(),sailing=[]
 for(const [x,z,s] of sailboats){
  const group=new T.Group()
  group.add(hull.clone())
  const mast=new T.Mesh(new T.CylinderGeometry(.025,.056,4.55,8),new T.MeshLambertMaterial({color:0x603f3e}))
  mast.position.y=2.47;group.add(mast)
  for(const side of [-1,1]){
   const sail=grid(8,7,(u,v)=>[side*(.072+u*(1-v)*1.64),.75+v*(side===1?3.14:3.9),.38*sin(u*PI)*(1-v)])
   sail.computeVertexNormals()
   group.add(new T.Mesh(sail,new T.MeshLambertMaterial({color:side===1?0xffd699:0xfff3c7,side:T.DoubleSide})))
  }
  group.scale.setScalar(s);group.position.set(x,0,z);scene.add(group);sailing.push(group)
 }
 for(const [x,z,yaw] of [[-6.4,16,.34],[9.17,13.68,-.35]]){
  const skiff=hull.clone();skiff.position.set(x,earth(x,z)+.04,z);skiff.rotation.set(-.23,yaw,.035)
  scene.add(skiff)
 }
 const gulls=[]
 const white=new T.MeshLambertMaterial({color:0xfff4db})
 for(let i=0;i<12;i++){
  const bird=new T.Group()
  bird.add(new T.Mesh(new T.SphereGeometry(.09,9,6).scale(2,.77,.76),white))
  for(const s of [-1,1]){
   const g=grid(6,3,(u,v)=>[(u-.5)*(.26-.19*v)-.13*v*v,.119*sin(PI*v)+.021*sin(u*PI),s*(.013+.56*v)])
   g.computeVertexNormals()
   const wing=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,color:0xffeed6}))
   bird.add(wing)
  }
  scene.add(bird);gulls.push(bird)
 }
 return t=>{
  sailing.forEach((m,i)=>{m.rotation.x=.083*sin(t+i);m.rotation.z=.054*sin(t*1.74+i);m.position.y=.117*cos(t+i);m.position.x=sailboats[i][0]+2.7*sin(.103*t+i)})
  gulls.forEach((bird,i)=>{
   const a=t*(.145+.005*i)+i*1.65
   bird.position.set(-4+(11+i)*sin(a),4.3+.69*i+1.53*cos(a*2.),-9.6+(6+i*.52)*cos(a))
   bird.rotation.y=a;bird.children[1].rotation.x=-(bird.children[2].rotation.x=.38*sin(5*t+3*i))
  })
 }
}
const rockClearance=w=>w*1.46+.21
function walk(x,z){
 x=clamp(x,-22.25,14.37)
 // Each parabola lies outside the corresponding boulder's flight disk.
 // This also keeps the shore path continuous where the rocks overlap.
 let tide=foot(x)+1.2
 for(const [a,b,w] of rocks){
  const r=rockClearance(w)+.06
  tide=max(tide,b+r-(x-a)**2/(2*r))
 }
 z=clamp(z,tide,24.42)
 for(const [a,b] of [[-6.4,16],[9.17,13.68]]){
  const u=2.42-abs(x-a),v=1.48-abs(z-b)
  if(min(u,v)>0){if(u<v)x=a+Math.sign(x-a||1)*2.42;else z=b+Math.sign(z-b||1)*1.48}
 }
 return {x,z,y:earth(x,z)+1.58}
}
function flight(x,y,z,old){
 const safe=(x,y,z)=>{
  if(x>=14.58||z>=24.77||x<=-27.58||z<=-41.68)return false
  if(abs(z-axis(x))<thick(x)+1.22&&x> -11&&y<ridge(x)+.93&&y>under(x)-.86)return false
  if(hypot(x+15.04,z+26.8)<max(1.19,3.42-.139*y)&&y<15.52)return false
  for(const [a,b,w,h] of rocks)if(y<h+max(0,earth(x,z))+.43&&hypot(x-a,z-b)<rockClearance(w))return false
  if(y<earth(x,z)+1.01&&((abs(x+6.4)<2.41&&abs(z-16)<1.49)||(abs(x-9.17)<2.41&&abs(z-13.68)<1.49)))return false
  return true
 }
 if(!safe(x,old.y,old.z))x=old.x
 if(!safe(x,old.y,z))z=old.z
 y=clamp(y,max(.35,earth(x,z)+.53),30)
 if(!safe(x,y,z))y=old.y
 return {x,y,z}
}
export function cliffs(){
 const scene=new T.Scene(),r=rng(917)
 const light=seaLight(scene)
 stonework(scene,light.stone,r)
 const ground=grid(128,196,(u,v)=>{
  const x=-40+75*u,z=foot(x)-4+45*v
  return [x,earth(x,z),z]
 })
 scene.add(new T.Mesh(ground,light.sand))
 shingle(scene,r)
 beachHuts(scene,r)
 const move=marine(scene)
 function update(t,day){light.update(t,day);move(t)}
 update(0,1.77)
 return {scene,index:7,spawn:{...walk(0,15.64),yaw:.025,pitch:.107},fov:54,update,constrain:walk,flight}
}

