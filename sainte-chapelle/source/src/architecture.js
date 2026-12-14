import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { westMural } from './arcade-paint.js'
import { bays } from './world.js'

const V=(...a)=>new T.Vector3(...a)
const tau=Math.PI*2
const arch=t=>.76*Math.sqrt(Math.max(0,1-t*t))+.24*(1-Math.abs(t))
const series=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
const crown=(x,y,z,w,h,n=20)=>series(n,u=>{
  const t=Math.sin((u-.5)*Math.PI)
  return V(x+t*w,y+arch(t)*h,z)
})
function grid(nx,ny,at){
  const xyz=[],uv=[],ix=[]
  for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++){
    const [x,y,z,u,v]=at(i/nx,j/ny)
    xyz.push(x,y,z);uv.push(u,v)
    const a=j*(nx+1)+i
    if(i&&j)ix.push(a-nx-2,a-nx-1,a,a-nx-2,a,a-1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ix);g.computeVertexNormals()
  return g
}
export async function glassTextures(){
  const loader=new T.TextureLoader()
  return Promise.all(['nave1','nave2','nave3','rose'].map(async name=>{
    const tex=await loader.loadAsync(window.embeddedArt?.[name]??'./glass/'+name+'.webp')
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
    return tex
  }))
}
export function buildArchitecture(scene,tex,windows){
  const material=(name,color,roughness=.72,metalness=.04,map=null)=>
    new T.MeshStandardMaterial({name,color,roughness,metalness,map,side:T.DoubleSide})
  const gold=material('Or bruni',0xe6af55,.35,.66)
  const pale=material('Calcaire',0xc7a67d)
  const dark=material('Ombre',0x392627)
  const bronze=material('Bronze',0x926139,.52,.48)
  const carmine=material('Laque',0x8c2925)
  const iron=material('Plomb',0x231b20,.55,.43)
  const vault=material('Ciel étoilé',0xffffff,.8,0,tex.vault)
  const royal=material('Fleurs de lys',0xffffff,.83,0,tex.royal)
  const wood=material('Chêne',0x52211c,.62)
  const glass=windows.map((map,i)=>{
    const m=new T.MeshBasicMaterial({name:'Vitrail '+i,map,side:T.DoubleSide})
    m.userData.glass=true
    return m
  })
  const groups=new Map()
  const basis=new T.Matrix4()
  function add(m,g){
    if(!groups.has(m))groups.set(m,[])
    if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
    g.applyMatrix4(basis)
    groups.get(m).push(g)
  }
  function box(m,x,y,z,w,h,d){
    add(m,new T.BoxGeometry(w,h,d).translate(x,y,z))
  }
  function shaft(m,x,z,base,top,r,rt=r,n=10){
    add(m,new T.CylinderGeometry(rt,r,top-base,n).translate(x,(base+top)/2,z))
  }
  function torus(m,x,y,z,r,d,n=40){
    add(m,new T.TorusGeometry(r,d,6,n).translate(x,y,z))
  }
  function tube(m,points,r,n=6){
    const curve=new T.CatmullRomCurve3(points)
    add(m,new T.TubeGeometry(curve,points.length-1,r,n,false))
  }
  function ringlet(x,y,z,r,n=4){
    torus(bronze,x,y,z,r,.048,28)
    torus(gold,x,y,z+.04,r,.017,28)
    const pts=series(n*8,u=>{
      const a=tau*u, rad=r*(.75+.18*Math.cos(a*n))
      return V(x+rad*Math.sin(a),y+rad*Math.cos(a),z+.025)
    })
    tube(iron,pts,.028,5)
    tube(gold,pts.map(v=>v.clone().add(V(0,0,.022))),.009,4)
  }
  // Tracery is cut from the same glass as the lancets. Each light occupies a quarter of its atlas.
  function roundGlass(mat,x,y,z,r,u,v,scale){
    const g=new T.CircleGeometry(r,48)
    const uv=g.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,u+(uv.getX(i)-.5)*scale,v+(uv.getY(i)-.5)*scale*.375)
    add(mat,g.translate(x,y,z))
  }
  function bay(b,k){
    const {x,z,angle,width,apse}=b
    basis.makeRotationY(angle).setPosition(x,0,z)
    const half=apse?1.082:2.575, foot=3.8, head=apse?15.88:16.18
    const peak=apse?17.48:19.12
    const count=apse?2:4, pitch=half*2/count, mat=glass[k%3]
    box(dark,0,11.92,-.32,width+.03,16.4,.32)
    for(const s of [-1,1]){
      box(carmine,s*(half+width/2)/2,9.15,-.06,width/2-half,10.73,.25)
      shaft(pale,s*half,.02,foot,14.12,.118)
      shaft(gold,s*(half-.07),.118,foot,14.12,.027)
      shaft(bronze,s*(half+.11),.093,foot,14.12,.062)
    }
    for(let i=0;i<count;i++){
      const mid=-half+(i+.5)*pitch, r=pitch/2-.056
      const col=apse&&k%3===0?i+1:(i+(k%4))%4
      const end=head-(apse?.85:1.03)
      add(mat,grid(20,12,(u,v)=>{
        const t=Math.sin((u-.5)*Math.PI)
        const h=end-foot+arch(t)*(head-end)
        return [mid+r*t,foot+v*h,0,(col+.5+t*.494)/4,.003+v*h/(head-foot)*.991]
      }))
      tube(bronze,crown(mid,end,.044,r,head-end),.067)
      tube(gold,crown(mid,end,.1,r,head-end),.015,5)
      if(i){
        const x0=mid-pitch/2
        shaft(iron,x0,.01,foot,end+.08,.086)
        shaft(bronze,x0,.08,foot,end+.08,i===2?.084:.046)
        shaft(gold,x0,i===2?.16:.121,foot,end+.08,.014,.014,6)
        shaft(gold,x0,.074,end-.075,end+.018,.081,.098)
      }
    }
    for(let i=1;i<=(apse?7:8);i++){
      box(iron,0,foot+i*1.41,.065,half*2,.037,.051)
    }
    for(const s of [-1,1]){
      const cx=s*(apse?.48:1.294),cy=apse?16.13:16.39,r=apse?.39:.586
      roundGlass(mat,cx,cy,.01,r,.51+s*.168,.376,.232)
      ringlet(cx,cy,.06,r,apse?3:4)
      if(!apse){
        tube(pale,crown(cx,15.1,.063,1.285,2.24),.082)
        tube(bronze,crown(cx,15.11,.134,1.285,2.24),.038)
        tube(gold,crown(cx,15.11,.168,1.285,2.24),.013,5)
      }
    }
    const cy=apse?16.87:17.74,r=apse?.377:.883
    roundGlass(mat,0,cy,.01,r,.38,.64,.247)
    ringlet(0,cy,.056,r,apse?3:6)
    if(!apse)for(const s of [-1,1]){
      const mx=s*.436
      roundGlass(mat,mx,16.536,.002,.247,.621,.42,.14)
      ringlet(mx,16.536,.055,.242,3)
    }
    const top=apse?17.85:19.49
    for(const [m,rx,d,thick] of [[pale,.026,.02,.144],[bronze,.055,.126,.085],[gold,-.035,.19,.026],[carmine,.181,.15,.057],[gold,.216,.19,.019]]){
      tube(m,crown(0,14.05,d,half+rx,peak-14.05+rx,32),thick,8)
    }
    // Four triangular webs in each nave bay, one radial web per apse face.
    // Their two sloping edges meet on the exact same diagonal rib curve.
    const reach=apse?Math.hypot(x,z+12.3):5.9
    web(width/2,reach,top,apse)
  }
  function web(span,depth,edge,apse){
    const a=14.05, apex=20.6
    const point=(t,r)=>{
      const x=span*r*t,z=depth*(1-r)
      const y=a+(apex-a)*arch(t*r)+(edge-apex)*r*r*arch(t)
      return V(x,y,z)
    }
    add(vault,grid(30,24,(u,v)=>{
      const t=Math.sin((u-.5)*Math.PI), r=Math.sin((1-v)*Math.PI/2)
      const p=point(t,r)
      return [p.x,p.y,p.z,p.x/1.78,(p.z+p.y*.61)/1.78]
    }))
    const edgePts=series(32,t=>point(Math.sin((t-.5)*Math.PI),1))
    tube(bronze,edgePts,.114)
    tube(gold,edgePts.map(p=>p.clone().add(V(0,-.055,.1))),.034)
    const edges=apse?[-1]:[-1,1]
    // Transverse webs already share their slant ribs with the side webs.
    if(span>5)return
    if(apse && basis.elements[12]>5) edges.push(1)
    for(const s of edges){
      const path=series(25,v=>point(s,Math.cos(v*Math.PI/2)))
      const tangent=V(s*span,0,-depth).normalize()
      const across=V(-tangent.z,0,tangent.x)
      for(const [m,r,shift,drop] of [[carmine,.155,0,.0],[pale,.056,.127,.045],[pale,.056,-.127,.045],[bronze,.096,0,.103],[gold,.045,0,.17],[gold,.018,.104,.119],[gold,.018,-.104,.119]]){
        tube(m,path.map((p,i)=>{
          const d=i/(path.length-1)*Math.PI/2
          return p.clone().addScaledVector(across,shift).addScaledVector(tangent,-drop*Math.cos(d)).add(V(0,-drop*Math.sin(d),0))
        }),r)
      }
    }
  }
  bays.forEach(bay)
  for(let i=0;i<4;i++){
    for(const s of [-1,1]){
      const z=9.225-i*6.15+s*3.075
      basis.makeRotationY(s===1?Math.PI:0).setPosition(0,0,z)
      web(5.9,3.075,20.6,false)
      if(s===1||i===3){
        for(const [m,r,y,d] of [[carmine,.196,14.03,0],[pale,.088,14.0,.157],[bronze,.094,13.93,.02],[gold,.048,13.778,0],[gold,.026,13.90,.173],[gold,.026,13.90,-.173]]){
          tube(m,crown(0,y,d,5.78,6.55,52),r,8)
        }
      }
    }
  }
  basis.identity()
  for(const z of [-12.3,-9.225,-3.075,3.075,9.225]){
    shaft(bronze,0,z,20.27,20.67,.24,.43,16)
    shaft(gold,0,z,20.23,20.32,.16,.34,16)
    for(let i=0;i<12;i++){
      const a=i*tau/12
      add(gold,new T.SphereGeometry(.115,8,5).scale(1,1.17,1).translate(Math.sin(a)*.326,20.32,z+Math.cos(a)*.326))
    }
  }
  // Western façade. Two doors, painted tympanum, openwork tribune and rose.
  basis.makeRotationY(Math.PI).setPosition(0,0,12.3)
  box(royal,0,10.3,-.37,11.84,20.64,.49)
  const roseY=13.61
  add(glass[3],new T.CircleGeometry(4.52,128).translate(0,roseY,.017))
  for(const [m,r,z,w] of [[dark,4.76,.008,.25],[carmine,4.87,.1,.115],[gold,4.88,.207,.035],[bronze,4.6,.13,.125],[gold,4.54,.235,.042],[pale,4.73,.18,.07]]){
    torus(m,0,roseY,z,r,w,120)
  }
  for(let i=0;i<88;i++){
    const a=i*tau/88
    add(gold,new T.SphereGeometry(.047,6,4).translate(4.72*Math.cos(a),roseY+4.72*Math.sin(a),.248))
  }
  box(carmine,0,3.82,-.062,11.74,7.66,.216)
  box(royal,0,4.56,.067,11.7,6.0,.056)
  for(const [m,y,d,h] of [[dark,.21,.5,.42],[bronze,.46,.54,.075],[pale,3.26,.32,.25],[gold,3.42,.39,.065],[bronze,4.96,.32,.14],[gold,5.085,.4,.076],[dark,7.45,.58,.3],[gold,7.61,.68,.068],[bronze,8.77,.52,.17],[gold,8.88,.61,.046]]){
    box(m,0,y,d/2-.04,11.76,h,d)
  }
  for(const side of [-1,1]){
    for(const x of [2.12,3.74,5.36]){
      shaft(bronze,x*side,.2,.32,5.11,.148)
      shaft(gold,x*side,.315,.32,5.11,.048)
      for(const y of [.52,2.28,3.4,5.04])shaft(gold,x*side,.22,y-.09,y+.09,.166,.212)
    }
    for(const x of [2.93,4.55]){
      box(wood,side*x,1.36,.12,1.34,1.75,.139)
      tube(pale,crown(side*x,2.28,.254,.81,.94),.107)
      tube(gold,crown(side*x,2.28,.345,.81,.94),.025)
      ringlet(side*x,4.24,.217,.61,4)
    }
    const mid=side*1.005
    box(wood,mid,2.143,.31,1.96,4.286,.245)
    for(let i=0;i<8;i++)box(dark,side*(.09+i*.245),2.143,.436,.023,4.286,.024)
    for(const y of [.49,1.61,2.73,3.85]){
      box(iron,mid,y,.46,1.976,.098,.044)
      for(let j=0;j<6;j++)
        add(gold,new T.SphereGeometry(.035,7,5).translate(side*(.14+j*.335),y,.5))
    }
    for(const x of [-.76,.76]){
      const brace=new T.BoxGeometry(.102,4.22,.086).rotateZ(x*.14)
      add(bronze,brace.translate(mid+x*.83,2.1,.48))
    }
    torus(gold,side*.245,1.18,.546,.133,.024,24)
    shaft(gold,side*1.99,.42,0,4.25,.071)
    tube(pale,crown(mid,4.23,.33,.986,.8),.088)
    tube(gold,crown(mid,4.23,.425,.986,.8),.029)
  }
  shaft(bronze,0,.41,0,5,.074)
  for(const [j,x] of [-3.89,0,3.89].entries()){
    const radius=x===0?1.99:1.87
    tube(bronze,crown(x,5.09,.188,radius,2.23),.145)
    tube(gold,crown(x,5.09,.32,radius,2.23),.041)
    const mural=material('Fresque '+j,0xffffeb,.71,.13,westMural(j))
    add(mural,grid(42,8,(u,v)=>{
      const t=Math.sin((u-.5)*Math.PI),h=arch(t)*v
      return [x+1.758*t,5.132+2.05*h,.164,t*.5+.5,h]
    }))
    tube(gold,crown(x,5.11,.198,1.765,2.071),.028)
  }
  for(let i=0;i<22;i++){
    const x=(i-10.5)*.519
    box(dark,x,8.165,.051,.526,1.08,.26)
    shaft(pale,x-.2595,.32,7.62,8.34,.051)
    shaft(gold,x-.2595,.32,8.24,8.34,.062,.084)
    tube(bronze,crown(x,8.34,.32,.26,.331,12),.052,5)
    tube(gold,crown(x,8.34,.361,.26,.331,12),.016,4)
  }
  basis.identity()
  for(const [name,map,w,repeat,y] of [['Dallage',tex.pavement,11.92,4.38,0],['Opus',tex.opus,2.14,2.14,.003]]){
    const mat=material(name,0xffffff,.49,.06,map)
    mat.userData.floor=true
    map.repeat.set(w/repeat,30.72/repeat)
    map.offset.x=.5-(w/repeat)*.5
    const floor=new T.Mesh(new T.PlaneGeometry(w,30.72).rotateX(-Math.PI/2).translate(0,y,-2.96),mat)
    floor.name=name;scene.add(floor)
  }
  for(const [mat,collection] of groups){
    const obj=new T.Mesh(mergeGeometries(collection),mat)
    obj.name=mat.name
    scene.add(obj)
  }
}
