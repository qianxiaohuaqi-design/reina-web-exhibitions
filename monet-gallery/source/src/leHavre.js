import * as T from 'three'
import {colors,buffer} from './canot.js'
import {barrels,posts,dockLevel} from './quay.js'
import {rng} from './paint.js'

// Smooth lighting plus pigment embedded in local coordinates. Long warm grain
// along the planks, patches of blue in worn recesses and fine end-grain flecks.
export function wood(mesh,grain=1){
 const mat=mesh.material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 localPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPoint=position;')
  shader.fragmentShader=`varying vec3 localPoint;
   float speck(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
   }
   float fibre(vec3 p){
    vec3 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    vec3 a=vec3(1,0,0),b=a.zxy,c=a.yzx;
    return mix(mix(mix(speck(q),speck(q+a),f.x),mix(speck(q+b),speck(q+a+b),f.x),f.y),
    mix(mix(speck(q+c),speck(q+c+a),f.x),mix(speck(q+c+b),speck(q+1.),f.x),f.y),f.z);
   }
   `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 p=localPoint;
    float wash=fibre(p*4.8);
    p.yz+=wash*.009;
    float g=fibre(p*vec3(2.7,146.,119.))-.49;
    float m=fibre(p*vec3(8.,47.,39.))-.47;
    float light=(g*.55+m*.35+(wash-.5)*.45)*${grain.toFixed(3)};
    diffuseColor.rgb*=1.+light;
    diffuseColor.rgb+=vec3(.032,.041,.095)*max(0.,.66-wash);
    diffuseColor.rgb+=max(.0,g+m-.56)*vec3(.27,.21,.13);
    // The raised granite and the timber landing have different porosity.
    if(p.z>5.14 && p.y<.854){
     float granite=smoothstep(14.54,14.78,p.z);
     float pool=fibre(p*vec3(.94,1.,1.31))+wash*.15;
     vec3 ray=normalize(cameraPosition-p);
     float sheen=pow(1.-abs(ray.y),2.)*smoothstep(.52,.68,pool);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.53,.58),sheen*mix(.32,.72,granite));
     float contact=1.-smoothstep(.3,1.2,abs(p.z-21.6));
     diffuseColor.rgb*=1.-.24*contact;
    }
    `)
 }
 mat.customProgramCacheKey=()=>'dock'+grain
 return mesh
}
export function canot(){
 const data=new DataView(Uint8Array.from(atob(buffer),c=>c.charCodeAt(0)).buffer)
 const offset=2+data.getUint16(0,true)*6,n=(data.byteLength-offset)/7
 const pos=new Float32Array(n*9),rgb=new Float32Array(n*9)
 const pal=colors.map(c=>new T.Color('#'+c))
 for(let i=0;i<n;i++){
  const at=offset+i*7,color=pal[data.getUint8(at+6)]
  for(let j=0;j<3;j++){
   const v=2+data.getUint16(at+2*j,true)*6,k=i*9+j*3
   for(let d=0;d<3;d++)pos[k+d]=data.getInt16(v+2*d,true)*.0001
   color.toArray(rgb,k)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('color',new T.BufferAttribute(rgb,3))
 geo.computeVertexNormals()
 return wood(new T.Mesh(geo))
}
export function rope(b,a,end,sag=.35,r=.018,c=0xad845b,n=16){
 let prev=a
 for(let i=1;i<=n;i++){
  const t=i/n,pt=a.map((v,j)=>T.MathUtils.lerp(v,end[j],t)-(j===1?4*sag*t*(1-t):0))
  b.line(prev,pt,r,c);prev=pt
 }
}
function coil(b,x,y,z,rad=.2){
 for(let i=0;i<5;i++){
  const g=new T.TorusGeometry(rad-.022*i,.012,5,28).rotateX(Math.PI*.5)
  b.put(g,i%2?0xcfaa7a:0x9b7149,x,y+i*.002,z)
 }
}
export function quayside(scene,batch){
 const r=rng(243),b=batch(),iron=0x394254,blue=0x364f64,oak=0x785142,light=0xc5895c
 const rand=a=>a[Math.floor(r()*a.length)]
 const col=t=>new T.Color(t).multiplyScalar(.79+.36*r())
 const cylinder=(x,y,z,rad,h,c,s=1)=>b.put(new T.CylinderGeometry(rad*s,rad,h,16),c,x,y,z)
 function post(x,z,h){
  cylinder(x,h*.5-.14,z,.147,h+.28,oak)
  cylinder(x,h-.075,z,.157,.084,iron)
  cylinder(x,h,z,.136,.01,light)
  for(let j=0;j<3;j++)cylinder(x,h-.21-j*.026,z,.163,.022,j%2?0x9a674a:0xc38e60)
 }
 // Lapped weathered planks and a gentle ramp to the granite promenade.
 for(let i=0;i<40;i++){
  const z=5.18+(i+.5)*.24,y=dockLevel(z),slope=z>12.4?-.112:0
  const g=new T.BoxGeometry(4.04+r()*.06,.113,.235).rotateX(slope)
  b.put(g,col(rand([0x9b6951,0x976d54,0xaa7e60,0x805c4e])),0,y-.057,z)
  for(const x of [-1.68,-.69,.69,1.68]){
   cylinder(x,y,z,.019,.008,iron)
   if(r()<.4)b.line([x,y+.005,z],[x+r()*.33,y+.005,z+.01],.005,oak)
  }
 }
 for(const s of [-1,1]){
  b.box(1.82*s,.26,10, .16,.42,9.56,oak)
  for(const [k,z] of posts.entries()){
   const x=1.92*s,h=dockLevel(z)+.53
   post(x,z,h)
   if(k>0&&!(s>0&&k===1))rope(b,[x,dockLevel(posts[k-1])+.31,posts[k-1]],[x,h-.22,z],.19,.023)
  }
  b.line([1.85*s,-.12,5.5],[1.85*s,.44,8.5],.112,oak)
 }
 coil(b,-1.21,.554,6.13,.275);coil(b,1.24,.554,10.92)
 b.box(0,.1,19.95,54,1.29,10.6,blue)
 for(let i=-26;i<=26;i++){
  for(let k=0;k<3;k++)b.box(i,.68-.286*k,14.8,.991,.269,.43,col(0x968e8a))
  for(let j=0;j<9;j++)b.box(i+((j%2)*.5),.756,15.417+.85*j,.995,.112,.846,col(rand([0x847c7d,0x898385,0x908787])))
 }
 for(let i=-20;i<=20;i+=4){
  if(!i)continue
  cylinder(i,1.02,14.92,.124,.42,blue)
  cylinder(i,1.22,14.92,.189,.077,iron)
  cylinder(i,.852,14.92,.23,.07,iron)
  if(i%8===0)coil(b,i-.51,.83,15.21)
 }
 for(const [x,z] of barrels){
  for(const s of [-1,1]){
   const a=x+.34*s
   cylinder(a,1.075,z,.266,.52,oak,1.2)
   cylinder(a,1.562,z,.32,.47,light,.81)
   cylinder(a,1.794,z,.228,.026,oak)
   for(const k of [0,.12,.432,.54,.82,.92])cylinder(a,.86+k,z,.27+.072*Math.sin(k*3.34),.031,iron)
   for(let k=0;k<14;k++){
    const u=Math.cos(k*.4488),v=Math.sin(k*.4488)
    for(const [y,d] of [[.856,.266],[1.78,.265]])
     b.line([a+d*u,y,z+d*v],[a+.324*u,1.339,z+.324*v],.008,0x523a46)
   }
  }
 }
 // Rear elevation. Individual eaves, loading doors, transoms, slates, sills.
 for(let k=-5;k<=5;k++){
  const x=k*5.32,z=22.1+r()*.6,h=5.3+r()*3.45,w=5.17
  const shade=col(rand([0xc9866c,0xe2ac7f,0xcc9b7e,0x93a0aa,0xc4a98c]))
  b.box(x,h*.5,z+3,w,h,6,shade)
  b.box(x,1.18,z,w,.64,.18,0x968179)
  for(const s of [-1,1]){
   b.put(new T.BoxGeometry(w+.26,.165,3.84).rotateX(s*.52),blue,x,h+.84,z+3+s*1.603)
   b.box(x+s*2.48,h*.52,z,.215,h-.9,.16,col(0xb9846c))
  }
  b.box(x+1.38,h+1.3,z+2,.64,3.9,.63,shade)
  b.box(x+1.38,h+3.23,z+2,.77,.21,.76,oak)
  b.box(x,h-.15,z,w+.22,.19,.39,0xb19276)
  const frame=rand([0x52657a,0x457574,0x785454])
  for(let i=-5;i<=5;i++)b.box(x+.218*i,2.075,z-.1,.212,2.54,.11,col(frame))
  for(const s of [-1,1])b.line([x+s*1.1,.98,z-.18],[x,3.14,z-.18],.072,oak)
  if(k%3===0){
   b.put(new T.BoxGeometry(3.52,.103,1.1).rotateX(-.28),frame,x,3.47,z-.56)
   for(const s of [-1,1])b.line([x+1.49*s,2.79,z],[x+1.49*s,3.38,z-1.02],.055,oak)
  }
  for(let y=4.27;y<h-.5;y+=1.93){
   for(let i=-1;i<=1;i++){
    const u=x+i*1.54
    b.box(u,y,z-.09,1.02,1.55,.14,frame)
    for(const s of [-1,1])for(const t of [-1,1])
     b.box(u+s*.204,y+t*.318,z-.17,.343,.581,.05,col(r()<.17?0xffdf94:0x426185))
    b.box(u,y-.814,z-.18,1.13,.125,.31,0xf0c595)
    if(r()<.17){
     for(const s of [-1,1])
      b.put(new T.BoxGeometry(.476,1.51,.075).rotateY(-s*.09),col(frame),u+.236*s,y,z-.235)
    }
   }
  }
 }
 const lamps=[]
 for(const x of [-18,-10,-5,5,12,18]){
  const z=21.83
  cylinder(x,2.45,z,.062,3.27,iron);cylinder(x,1.11,z,.132,.64,blue,.63)
  cylinder(x,4.09,z,.18,.14,iron);cylinder(x,4.79,z,.35,.22,iron,.28)
  for(const s of [-1,1])for(const t of [-1,1])b.line([x+s*.11,4.13,z+t*.11],[x+s*.19,4.7,z+t*.19],.022,iron)
  const lamp=new T.Mesh(new T.CylinderGeometry(.248,.15,.568,4),new T.MeshBasicMaterial({color:0xffcf7a}))
  lamp.position.set(x,4.4,z);lamp.rotation.y=.7854;scene.add(lamp);lamps.push(lamp)
 }
 scene.add(wood(b.finish(),.94))
 return day=>{for(const lamp of lamps)lamp.material.color.set(day<.64||day>1.6?0xffde96:0xb6c6ca)}
}

