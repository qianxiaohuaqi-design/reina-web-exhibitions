import * as T from '../vendor/three.module.js'
export const PI=Math.PI, tau=PI*2, V=(...v)=>new T.Vector3(...v)

// A ruled surface with an explicit seam, suitable for the undulating cornices and vault.
export function grid(nx,ny,point) {
  const verts=[], uvs=[], ids=[]
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    let u=i/nx,v=j/ny,[x,y,z,a=u,b=v]=point(u,v)
    verts.push(x,y,z); uvs.push(a,b)
    let k=j*(nx+1)+i
    if(i<nx && j<ny) ids.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1)
  }
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
  g.setIndex(ids);g.computeVertexNormals()
  return g
}

export function kit(scene,mat) {
  const batches=new Map(), cache=new Map(), candles=[], windows=[]
  function add(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    if(!m) throw Error('Missing material at '+[x,y,z])
    const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z)
    if(!batches.has(m)) batches.set(m,[])
    batches.get(m).push([g,matrix])
  }
  // Merge static elements by material, preserving the author's vertex normals and UVs.
  function flush(){
    const meshes=[]
    for(const [m,list] of batches){
      let n=0,i=0
      for(const [g] of list) {n+=g.attributes.position.count;i+=g.index?.count||g.attributes.position.count}
      let pos=new Float32Array(3*n),normal=new Float32Array(n*3),uv=new Float32Array(n*2),idx=new (n>65535?Uint32Array:Uint16Array)(i)
      let off=0,j=0,p=V()
      for(const [g,a] of list){
        const {position,normal:norm,uv:t}=g.attributes
        for(let k=0;k<position.count;k++){
          p.fromBufferAttribute(position,k).applyMatrix4(a).toArray(pos,(off+k)*3)
          if(norm)p.fromBufferAttribute(norm,k).transformDirection(a).toArray(normal,(off+k)*3)
          if(t){uv[(k+off)*2]=t.getX(k);uv[(k+off)*2+1]=t.getY(k)}
        }
        if(g.index){for(const k of g.index.array)idx[j++]=off+k}
        else for(let k=0;k<position.count;k++)idx[j++]=off+k
        off+=position.count
      }
      const g=new T.BufferGeometry()
      for(const [k,arr,l] of [['position',pos,3],['normal',normal,3],['uv',uv,2]])g.setAttribute(k,new T.BufferAttribute(arr,l))
      g.setIndex(new T.BufferAttribute(idx,1))
      const mesh=new T.Mesh(g,m);mesh.name=m.name
      mesh.receiveShadow=true;mesh.castShadow=!m.transparent&&!m.userData.noShadow
      scene.add(mesh);meshes.push(mesh)
    }
    batches.clear();return meshes
  }
  const reuse=(k,f)=>{if(!cache.has(k))cache.set(k,f());return cache.get(k)}
  function box(m,x,y,z,w,h,d,ry=0,rz=0,rx=0){
    const g=reuse([w,h,d].join('/'),()=>{
      const geo=new T.BoxGeometry(w,h,d)
      if(!m.userData.panel){
        let t=geo.attributes.uv
        for(let j=0;j<t.count;j++){
          const f=Math.floor(j/8)
          t.setXY(j,t.getX(j)*(f===0?d:w)/1.65,t.getY(j)*(f===1?d:h)/1.65)
        }
      }
      return geo
    })
    add(g,m,x,y,z,rx,ry,rz)
  }
  function ball(m,x,y,z,a,b=a,c=a,ry=0,rz=0,n=10){add(reuse('s'+[a,b,c,n],()=>new T.SphereGeometry(1,n,Math.max(5,n/2|0)).scale(a,b,c)),m,x,y,z,0,ry,rz)}
  function lathe(m,x,y,z,profile,n=24,sy=1,sr=1){
    add(reuse('l'+[profile,n,sy,sr],()=>new T.LatheGeometry(profile.map(([v,r])=>new T.Vector2(r*sr,v*sy)),n)),m,x,y,z)
  }
  function cyl(m,x,y,z,r,h,t=r,n=24,rx=0,rz=0){
    add(reuse('c'+[r,h,t,n],()=>new T.CylinderGeometry(t,r,h,n)),m,x,y,z,rx,0,rz)
  }
  function tube(m,points,r,n=5,closed=false){
    let curve=new T.CatmullRomCurve3(points.map(p=>V(...p)),closed)
    add(new T.TubeGeometry(curve,Math.max(14,points.length+(closed?0:-1)),r,n,closed),m)
  }
  function ring(m,x,y,z,w,h,r,rot=0,n=48){
    let c=Math.cos(rot),s=Math.sin(rot)
    tube(m,Array.from({length:n},(_,i)=>[x+w*c*Math.cos(tau*i/n),y+h*Math.sin(tau*i/n),z-w*s*Math.cos(tau*i/n)]),r,7,true)
  }
  function panel(m,x,y,z,w,h,ry=0,disc=false){
    add(reuse('p'+[w,h,disc],()=>disc?new T.CircleGeometry(.5,60).scale(w,h,1):new T.PlaneGeometry(w,h)),m,x,y,z,0,ry)
  }
  // A pair of tapered spiral leaves with a central bud and chased ribs.
  function crest(x,y,z,size,ang=0,flip=1,material=mat.gold) {
    const c=Math.cos(ang),s=Math.sin(ang)
    const loc=(u,v,d)=>[x+size*(c*u+s*d),y+size*v*flip,z+size*(c*d-s*u)]
    for(const side of [-1,1]){
      const coords=[]
      for(let i=0;i<=26;i++){
        let t=i/26,theta=t*PI*2.38-2.25,r=.33*(1-t*.92)
        let u=(.27+Math.cos(theta)*r)*side, v=.34+Math.sin(theta)*r
        coords.push(loc(u,v,.04+.036*Math.sin(t*PI)))
      }
      tube(material,coords,.035*size,6)
      for(let j=0;j<4;j++){
        let a=j*.22+.12
        ball(material,...loc((.05+j*.082)*side,.15+j*.043,.063),size*.054,size*(.22-j*.023),.054*size,ang,-side*flip*a,8)
      }
    }
    ball(material,...loc(0,.27,.095),.073*size,.26*size,.07*size,ang,0,10)
  }
  function candle(x,y,z,h=.31,r=.032){
    lathe(mat.gold,x,y,z,[[0,r*1.25],[.01,r*1.49],[.032,r*1.68],[.053,r*1.35],[.065,r*.98],[.088,r*1.48],[.096,r*2.22],[.111,r*2.55],[.12,r*2.57],[.123,r*1.59],[.132,0]],16)
    cyl(mat.bronze,x,y+.072,z,r*1.26,.014,r*1.28,16)
    cyl(mat.bright,x,y+.119,z,r*2.6,.008,r*2.61,16)
    for(let i=0;i<3;i++){
      let a=2.095*i+y*2.18+x,hg=.013+.019*(1+Math.cos(a*3.609))
      ball(mat.wax,x+r*.94*Math.cos(a),y+h+.12-hg,z+r*.94*Math.sin(a),r*.127,hg,r*.138,0,0,6)
    }
    cyl(mat.wax,x,y+.123+h/2,z,r,h,r*.95,12)
    cyl(mat.woodDark,x,y+.13+h,z,r*.1,.032,r*.1,6)
    candles.push([x,y+.146+h,z])
  }
  return {add,box,lathe,ball,cyl,tube,ring,crest,panel,candle,candles,windows,flush,mat}
}
