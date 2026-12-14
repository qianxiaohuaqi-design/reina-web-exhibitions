import * as T from '../tools/three/build/three.module.js'
export const pi=Math.PI, tau=2*pi, {sin,cos,sqrt,pow,abs,max,min}=Math, V=T.Vector3
// The fourth channel selects the surface finish in the lighting shader.
export const plaster=['f3ece2',0], white=['fff7eb',0], ivory=['f6e5c9',0], shadow=['c3ae97',0],
  gold=['daa34b',1], leaf=['f4c473',1], antique=['a36a28',1], silver=['cbcbd0',1],
  mint=['add2c5',2], rose=['cf8175',2], blush=['f2c7b4',2], red=['9d4947',2],
  stone=['dfc7af',2], blue=['91b6c7',2], slate=['6c7c8a',2], onyx=['453635',2], 
  wood=['754431',3], dark=['41251e',3], oak=['955f3d',3], wine=['943736',0], 
  floor=['ffffff',4], glass=['ffffff',5], fresco=['ffffff',6], canvas=['ffffff',7], flame=['fff6c1',8]
let parent=new T.Matrix4()
const batches=new Map(), primitives=new Map()
function matrix(x,y,z,ry=0,rz=0,rx=0,sx=1,sy=1,sz=1){
  return new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).scale(new V(sx,sy,sz)).setPosition(x,y,z)
}
export function group(x,y,z,ry,fn,sx=1,sy=sx,sz=sx,rz=0,rx=0){
  let prev=parent
  parent=parent.clone().multiply(matrix(x,y,z,ry,rz,rx,sx,sy,sz))
  fn();parent=prev
}
export function world(x,y,z){return new V(x,y,z).applyMatrix4(parent)}
function memo(key,fn){if(!primitives.has(key))primitives.set(key,fn());return primitives.get(key)}
export function put(geo,m,x=0,y=0,z=0,sx=1,sy=1,sz=1,ry=0,rz=0,rx=0){
  if(!batches.has(geo))batches.set(geo,[])
  batches.get(geo).push([parent.clone().multiply(matrix(x,y,z,ry,rz,rx,sx,sy,sz)),m])
}
export function finish(scene,material){
  for(const [g,list] of batches){
    const mesh=new T.InstancedMesh(g,material,list.length), props=[]
    for(let i=0;i<list.length;i++){
      const [mat,[rgb,kind]]=list[i],color=parseInt(rgb,16)
      mesh.setMatrixAt(i,mat)
      props.push((color>>16)/255,((color>>8)&255)/255,(color&255)/255,kind)
    }
    g.setAttribute('finish',new T.InstancedBufferAttribute(new Float32Array(props),4))
    mesh.frustumCulled=list.length<300
    if(list.length<80||g.index.count<=64||list.length>5000||g.type==='BoxGeometry'||g.type==='LatheGeometry'||g.type==='CylinderGeometry')mesh.layers.enable(1)
    scene.add(mesh)
  }
  batches.clear();primitives.clear()
}
export function box(m,x,y,z,w,h,d,ry=0,rz=0,rx=0){put(memo('box',()=>new T.BoxGeometry()),m,x,y,z,w,h,d,ry,rz,rx)}
export function ball(m,x,y,z,w,h=w,d=w,rz=0,ry=0,rx=0,n=10){
  put(memo('ball'+n,()=>new T.SphereGeometry(1,n,Math.max(5,n/2))),m,x,y,z,w,h,d,ry,rz,rx)
}
export function cyl(m,x,y,z,r,h,ratio=1,n=24,rz=0,rx=0){
  put(memo('c'+n+':'+ratio,()=>new T.CylinderGeometry(ratio,1,1,n)),m,x,y,z,r,h,r,0,rz,rx)
}
export function turned(m,x,y,z,prof,n=32){
  let g=memo('p'+prof.join()+'|'+n,()=>new T.LatheGeometry(prof.map(([r,h])=>new T.Vector2(r,h)),n))
  put(g,m,x,y,z)
}
export function ring(m,x,y,z,r,t,scale=1,vertical=false,n=36){
  put(memo('t'+n+'_'+(t/r).toFixed(4),()=>new T.TorusGeometry(1,t/r,6,n)),m,x,y,z,r,r*scale,r,0,0,vertical?0:pi/2)
}
export function grid(nx,ny,fn){
  const pos=[],uv=[],idx=[]
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    let u=i/nx,v=j/ny,[x,y,z,s=u,t=v]=fn(u,v)
    pos.push(x,y,z);uv.push(s,t)
    if(j&&i){let a=j*(nx+1)+i;idx.push(a-nx-2,a-nx-1,a,a-nx-2,a,a-1)}
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
  return g
}
export function panel(m,x,y,z,w,h,rect,oval=false){
  let [l,t,r,b]=rect
  let g=memo('panel'+oval+rect.join(),()=>grid(oval?72:1,1,(u,v)=>{
    let a=oval?v*cos(tau*u):2*u-1, c=oval?v*sin(tau*u):2*v-1
    return [a/2,c/2,0,l+(r-l)*(1+a)/2,1-b+(b-t)*(1+c)/2]
  }))
  put(g,m,x,y,z,w,h,1)
}
export function rod(m,p,q,r,r2=r,n=8){
  const start=new V(...p),end=new V(...q),a=end.clone().sub(start),b=end.add(start).multiplyScalar(.5)
  const prev=parent
  parent=parent.clone().multiply(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),a.clone().normalize())).setPosition(b))
  cyl(m,0,0,0,r,a.length(),r2/r,n);parent=prev
}
// A tapered sweep gives the scrolls a raised, cut edge and casts real shadows.
export function curve(m,pts,r,end=r,segments=24,sides=6){
  const key='s'+pts.flat().join(',')+'|'+[r,end,segments,sides].join(',')
  let g=memo(key,()=>{
    let path=new T.CatmullRomCurve3(pts.map(p=>new V(...p)))
    let f=path.computeFrenetFrames(segments,false)
    return grid(sides,segments,(u,v)=>{
      let i=Math.round(v*segments)
      let w=(r+(end-r)*v)
      return path.getPointAt(v).addScaledVector(f.normals[i],cos(tau*u)*w).addScaledVector(f.binormals[i],sin(tau*u)*w).toArray()
    })
  })
  put(g,m)
}
export function scroll(x,y,z,size,mirror=1,rot=0,m=gold){
  group(x,y,z,0,()=>{
    curve(m,[[-.64,-.57,0],[-.22,-.44,.02],[.23,-.32,.07],[.48,-.04,.09],[.45,.29,.105],[.2,.46,.1],[-.06,.43,.09],[-.22,.23,.1],[-.17,.02,.12],[.02,-.05,.14],[.13,.09,.15]],.088,.034,22)
    ball(leaf,.11,.115,.14,.088)
    curve(leaf,[[-.58,-.49,.055],[-.24,-.34,.09],[.14,-.26,.12],[.34,-.12,.14]],.028,.008,7,4)
    ball(m,-.23,-.49,.012,.26,.059,.063,.27)
    ball(m,-.06,-.53,.012,.215,.05,.05,-.1)
  },size*mirror,size,size,rot)
}
export function shell(x,y,z,size,m=gold){
  group(x,y,z,0,()=>{
    for(let i=-4;i<=4;i++){
      let a=i*.239,h=.48-.012*i*i
      ball(i%2?m:leaf,sin(a)*h,cos(a)*h,.01,h*.265,h,.13,-a,0,.17,8)
    }
    ball(m,0,0,0,.21,.13,.13)
    for(let s of [-1,1]) scroll(.32*s,.02,0,.38,s,-.33*s,m)
  },size)
}
export function rosette(x,y,z,r,m=gold,n=8){
  for(let i=0;i<n;i++){
    let a=i*tau/n
    ball(m,r*.59*sin(a)+x,r*.59*cos(a)+y,z,r*.21,r*.45,r*.23,-a,0,.13,8)
  }
  ball(leaf,x,y,z+r*.12,r*.335)
}
export function cartouche(x,y,z,w,h,m=mint){
  group(x,y,z,0,()=>{
    ball(m,0,0,0,.5,.51,.074,0,0,0,24)
    for(let [a,b,c] of [[.5,.04,white],[.461,.018,gold],[.42,.009,leaf]])ring(c,0,0,.041,a,b,1,true,48)
    for(let s of [-1,1]){
      scroll(s*.46,.21,.05,.32,s,.44*s)
      scroll(s*.42,-.24,.04,.29,s,-1.23*s)
      curve(white,[[s*.17,-.5,.06],[s*.47,-.33,.05],[s*.59,.02,.04],[s*.42,.39,.05],[s*.12,.57,.05]],.032,.066,16)
    }
    shell(0,.451,.09,.29)
    rosette(0,-.5,.09,.102)
  },w,h,w)
}
