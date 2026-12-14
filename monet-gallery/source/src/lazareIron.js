import * as T from 'three'

export const ink=0x34374e, teal=0x40616a, steel=0x8394ae, metal=0x565978,
  copper=0xb46550, ivory=0xffe6bb, gold=0xd89957, plum=0x792f42,
  brass=0xe8b774, oak=0xa36549, walnut=0x714750, slate=0x676589
export const pi=Math.PI,tau=pi*2
const {cos,sin,sqrt}=Math
export function random(seed){
  return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}

// One indexed mesh per moving assembly or section of the hall. The fourth
// pigment channel selects iron, glass, brass, flagstone, timber or lamplight.
export function forge(mat,cap=65536) {
  let n=0,m=0,p=new Float32Array(cap*3),c=new Uint8Array(cap*4),f=new Uint32Array(cap*6)
  function more(a){
    const out=new a.constructor(a.length*2)
    out.set(a)
    return out
  }
  let X=0,Y=0,Z=0,S=0,C=1
  function at(x=0,y=0,z=0,a=0){X=x;Y=y;Z=z;S=sin(a);C=cos(a)}
  function vertex(x,y,z,col,mode=0){
    if(n+4>=cap){cap*=2;p=more(p);c=more(c);f=more(f)}
    const i=n*3,j=n*4
    p[i]=X+x*C+z*S;p[i+1]=Y+y;p[i+2]=Z+z*C-x*S
    c[j]=col>>16;c[j+1]=col>>8;c[j+2]=col;c[j+3]=mode
    return n++
  }
  function face(a,b,d,e){
    if(m+6>=f.length)f=more(f)
    f[m++]=a;f[m++]=b;f[m++]=d
    if(e!==undefined){f[m++]=a;f[m++]=d;f[m++]=e}
  }
  function box(x,y,z,w,h,d,col,mode){
    const k=n
    for(const t of [-.5,.5]){
      vertex(x-w*.5,y-h*.5,z+d*t,col,mode);vertex(x+w*.5,y-h*.5,z+d*t,col,mode)
      vertex(x+w*.5,y+h*.5,z+d*t,col,mode);vertex(x-w*.5,y+h*.5,z+d*t,col,mode)
    }
    face(k,k+1,k+2,k+3);face(k+4,k+5,k+6,k+7)
    for(let i=0;i<4;i++) {
      const j=(i+1)%4
      face(k+i,k+j,k+j+4,k+i+4)
    }
  }
  function pane(a,b,d,e,col,mode){
    const k=n
    vertex(...a,col,mode);vertex(...b,col,mode);vertex(...d,col,mode);vertex(...e,col,mode)
    face(k,k+1,k+2,k+3)
  }
  function pipe(x,y,z,u,v,w,r,col,mode=1,sides=6,r2=r,caps=false){
    const dx=u-x,dy=v-y,dz=w-z,l=sqrt(dx*dx+dy*dy+dz*dz)||1,j=sqrt(dx*dx+dz*dz)
    const ax=j?dz/j:1,az=j?-dx/j:0,bx=dy*az/l,by=(dz*ax-dx*az)/l,bz=-dy*ax/l
    const k=n
    for(let i=0;i<sides;i++){
      const a=i*tau/sides
      const px=ax*cos(a)+bx*sin(a),py=by*sin(a),pz=az*cos(a)+bz*sin(a)
      vertex(x+r*px,y+r*py,z+r*pz,col,mode)
      vertex(u+r2*px,v+r2*py,w+r2*pz,col,mode)
    }
    for(let i=0;i<sides;i++){
      const l=k+2*i,q=k+2*((i+1)%sides)
      face(l,l+1,q+1,q)
      if(caps && i>0 && i<sides-1) {face(k,l,q);face(k+1,l+1,q+1)}
    }
  }
  function post(x,y,z,r,h,col,mode=1,r2=r,segs=9){
    pipe(x,y,z,x,y+h,z,r,col,mode,segs,r2,true)
  }
  function ball(x,y,z,w,h,d,col,mode=0,seg=9,rows=5){
    for(let j=0;j<=rows;j++){
      const a=pi*j/rows,k=n
      for(let i=0;i<seg;i++){
        const t=i*tau/seg
        vertex(x+w*sin(a)*cos(t),y+h*cos(a),z+d*sin(a)*sin(t),col,mode)
      }
      if(j)for(let i=0;i<seg;i++){
        const a=k+i,b=k+(i+1)%seg
        face(a,b,b-seg,a-seg)
      }
    }
  }
  // Raised bead along a circular arc, optionally turned into the YZ plane.
  function ring(x,y,z,r,w,col,mode=1,steps=16,side=false,start=0,end=tau){
    const k=n,seg=6
    for(let i=0;i<=steps;i++){
      const a=start+(end-start)*i/steps
      for(let j=0;j<seg;j++){
        const q=j*tau/seg,dx=cos(a)*(r+w*cos(q)),dy=sin(a)*(r+w*cos(q)),dz=w*sin(q)
        vertex(x+(side?dz:dx),y+dy,z+(side?dx:dz),col,mode)
      }
      if(i)for(let j=0;j<seg;j++){
        const l=k+i*seg+j,v=k+i*seg+(j+1)%seg
        face(l,v,v-seg,l-seg)
      }
    }
  }
  function finish(name){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(p.slice(0,n*3),3))
    g.setAttribute('pigment',new T.BufferAttribute(c.slice(0,n*4),4,true))
    g.setIndex(new T.BufferAttribute(n<65535?new Uint16Array(f.subarray(0,m)):f.slice(0,m),1))
    const mesh=new T.Mesh(g,mat)
    mesh.name=name
    return mesh
  }
  return {box,post,ball,pipe,pane,ring,at,finish}
}

