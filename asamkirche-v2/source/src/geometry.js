import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

export const PI=Math.PI, TAU=2*PI
const cube=new T.BoxGeometry(), quad=new T.PlaneGeometry()
const sphere=new T.SphereGeometry(1,10,7), bead=new T.SphereGeometry(1,6,4)
const library=new Map()
const tiny=new T.SphereGeometry(1,4,3)
let compact=false
export function selectDetail(mobile){
  compact=mobile
  library.clear()
}
export function cache(key,make){
  if(!library.has(key)) library.set(key,make())
  return library.get(key)
}
function put(parent,obj,x,y,z){
  obj.position.set(x,y,z)
  parent.add(obj)
  return obj
}
export function group(parent,x=0,y=0,z=0,angle=0){
  const g=put(parent,new T.Group(),x,y,z)
  g.rotation.y=angle
  return g
}
export function mesh(g,m,geo,x=0,y=0,z=0,w=1,h=1,d=1){
  const o=put(g,new T.Mesh(geo,m),x,y,z)
  o.scale.set(w,h,d)
  return o
}
export function box(g,m,x,y,z,w,h,d){
  if(!(m.map||m.bumpMap))return mesh(g,m,cube,x,y,z,w,h,d)
  const wood=m.name==='wood'||m.name==='edge'
  // Stone and grain have a physical scale independent of the block dimensions.
  const geo=cache('block'+[wood,w,h,d],()=>{
    const b=cube.clone(),uv=b.attributes.uv
    for(let i=0;i<24;i++){
      const l=i<8?d:w,t=i>=8 && i<16?d:h
      const u=uv.getX(i),v=uv.getY(i)
      const k=wood?1.44:1.05
      if(wood && t>l)uv.setXY(i,v*t/k,u*l/k)
      else uv.setXY(i,u*l/k,v*t/k)
    }
    return b
  })
  return mesh(g,m,geo,x,y,z,w,h,d)
}
export const plane=(g,m,x,y,z,w,h)=>mesh(g,m,quad,x,y,z,w,h)
export const pearl=(g,m,x,y,z,w,h=w,d=w)=>mesh(g,m,compact?(w<.06?tiny:bead):(w<.055?bead:sphere),x,y,z,w,h,d)
export function rod(g,m,x,y,z,r,h,top=r,n=14){
  if(compact)n=Math.max(5,Math.ceil(n*.57))
  const k=top/r
  return mesh(g,m,cache('rod'+n+':'+k,()=>new T.CylinderGeometry(k,1,1,n)),x,y,z,r,h,r)
}
export function ring(g,m,x,y,z,w,h,r=.03,n=48){
  if(compact)n=Math.max(10,Math.ceil(n*.55))
  const k=r/w
  return mesh(g,m,cache('ring'+n+':'+k,()=>new T.TorusGeometry(1,k,compact?4:7,n)),x,y,z,w,h,w)
}
export function lathe(g,m,x,y,z,profile,n=16){
  if(compact && n===9){
    profile=[0,1,2,4,6,8,11].map(i=>profile[i])
    n=5
  }
  return mesh(g,m,cache('lathe'+n+':'+profile,()=>new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),n)),x,y,z)
}
export function grid(nx,ny,point,split=false){
  if(compact&&nx>=24){
    nx=Math.ceil(nx*.58)
    if(ny>8)ny=Math.ceil(ny*.58)
  }
  const pos=[],tex=[],idx=[]
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    const u=i/nx,v=j/ny,p=point(u,v)
    pos.push(p[0],p[1],p[2]); tex.push(p[3]??u,p[4]??v)
    if(i*j && (!split||j%2===1)){const d=j*(nx+1)+i,a=d-nx-2;idx.push(a,a+1,d,a,d,d-1)}
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
  geo.setIndex(idx);geo.computeVertexNormals()
  return geo
}
export function cord(g,m,p,r,steps=24,sides=6){
  if(compact){steps=Math.max(6,Math.ceil(steps*.55));sides=4}
  const a=typeof p==='function'?Array.from({length:steps+1},(_,i)=>p(i/steps)):p
  const curve=new T.CatmullRomCurve3(a.map(v=>new T.Vector3(...v)))
  return mesh(g,m,new T.TubeGeometry(curve,steps,r,sides,false))
}
// Sweep a closed moulding section along a scalloped cornice or rail.
export function ledge(g,m,l,r,y,z,depth,h,n=56){
  const half=h/2
  const profile=[[0,-half],[0,half],[-depth,half],[-depth,-half],[0,-half]]
  const geometry=grid(n,7,(u,v)=>{
    const x=l+(r-l)*u,[dz,dy]=profile[Math.floor((v*7+1)/2)]
    return [x,y+dy,z(x)+dz,u*(r-l)/2,(Math.round(v*7) & 2)?-dz*.56:dy/h+.5]
  },true)
  return mesh(g,m,geometry)
}
export function frame(g,m,x,y,z,w,h,r=.025,d=r*1.4){
  for(const s of [-1,1]){
    box(g,m,x+s*w/2,y,z,r,h,d)
    box(g,m,x,y+s*h/2,z,w+r,r,d)
  }
}

// A relief crest: tapered, folded acanthus blades curl out of two opposing volutes.
function crestGeometry(small,hero){
  if(compact){hero=false}
  const parts=[]
  function blade(f,width,n=14){
    parts.push(grid(Math.ceil(n*(compact?(small?.207:.43):small?.395:hero?1.19:.679)),hero?4:2,(u,v)=>{
      const [x,y,z]=f(u),a=f(u-.001),b=f(u+.001)
      const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1
      const w=width*(.05+Math.sin(PI*u)**.64)*(1+.12*Math.cos(6*PI*u))
      const k=(v*2-1)*w/l
      return [x+k*dy,y-k*dx,z+w*(1-Math.abs(2*v-1)**.75)*.95]
    }))
  }
  for(const s of [-1,1]){
    blade(t=>{
      const a=2.1-t*TAU*1.18,r=.32*(1-t)+.022
      return [s*(.24+r*Math.cos(a)),.014+r*Math.sin(a),.065+.04*t]
    },.086,26)
    blade(t=>[s*(.035+.11*Math.sin(t*PI)+.32*t*t),-.02-.45*t+.13*t**5,.036+.09*Math.sin(t*PI)],.088)
    for(let i=0;i<(small&&compact?1:3);i+=small||compact?2:1) blade(t=>[s*(.09+.1*i+(.18+i*.055)*t),.2-.084*i+.24*Math.sin(t*2.7)+.035*t,.03+t*.12],.065,9)
    for(let i=0;i<(small&&compact?0:3);i+=small||compact?2:1) blade(t=>[s*(.013*t+i*.075*Math.sin(t*1.95)),-.11+.62*t-.05*i*t,.12+.06*Math.sin(t*PI)],.052,9)
  }
  blade(t=>[0,-.07-.49*t,.14+.045*Math.sin(PI*t)],.083)
  return mergeGeometries(parts)
}
export function crest(g,m,x,y,z,w=1,h=w,angle=0){
  const o=mesh(g,m,cache('crest'+[w<.47,w>.76&&z<0],()=>crestGeometry(w<.47,w>.76&&z<0)),x,y,z,w,h,Math.min(w,h))
  o.rotation.z=angle
  return o
}
export function rayStar(g,m,x,y,z,r1,r2,count,stretch=1){
  const geo=cache('star'+[r1,r2,count],()=>{
    const vertices=[],idx=[],uv=[]
    for(let i=0;i<count;i++){
      const a=i*TAU/count,angle=PI*.94/count,len=r2*(.78+.22*Math.cos(i*2.4))
      const j=i*4
      for(const [theta,r,bump] of [[a-angle,r1,0],[a,r1,.092],[a+angle,r1,0],[a,len,0]]){
        vertices.push(r*Math.cos(theta),r*Math.sin(theta),bump); uv.push(r,theta)
      }
      idx.push(j,j+3,j+1,j+1,j+3,j+2)
    }
    const b=new T.BufferGeometry()
    b.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    b.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    b.setIndex(idx);b.computeVertexNormals()
    return b
  })
  return mesh(g,m,geo,x,y,z,1,stretch,1)
}

// Bake unique trim meshes into one indexed buffer per finish, instance repeated ornaments.
export function batch(scene,root){
  root.updateMatrixWorld(true)
  const materials=new Map()
  root.traverse(o=>{
    if(!o.isMesh)return
    if(!materials.has(o.material))materials.set(o.material,new Map())
    const geometries=materials.get(o.material)
    if(!geometries.has(o.geometry))geometries.set(o.geometry,[])
    geometries.get(o.geometry).push(o.matrixWorld)
  })
  for(const [m,geometries] of materials){
    function add(o){
      o.name=m.name;o.castShadow=!!m.userData.occluder;o.receiveShadow=true
      scene.add(o)
    }
    const parts=[]
    for(const [geometry,transforms] of geometries){
      if(transforms.length>=12 && geometry.attributes.position.count>30){
        const instanced=new T.InstancedMesh(geometry,m,transforms.length)
        transforms.forEach((matrix,i)=>instanced.setMatrixAt(i,matrix))
        instanced.computeBoundingSphere();add(instanced)
      }else for(const matrix of transforms)parts.push(geometry.clone().applyMatrix4(matrix))
    }
    if(parts.length)add(new T.Mesh(mergeGeometries(parts),m))
  }
  root.clear();library.clear()
}

