import * as T from 'three'
import { arcadePaint, lobePoint } from './arcade-paint.js'

const { PI, sin, cos } = Math
const tau = 2 * PI
const white = 0xffffff, gilt = 0xe1b265, brass = 0xad7236, bright = 0xffdb95
const sand = 0xb79872, stone = 0x81614c, chalk = 0xe5c598, dark = 0x342531
const scarlet = 0x892925, lapis = 0x24395e, pine = 0x40534a
const gilded = new Set([gilt, brass, bright])
const sides = [-1, 1]
const V = (x, y, z) => new T.Vector3(x, y, z)

function materials() {
  const maps = arcadePaint()
  return Object.fromEntries(['stone','gold','lapis','scarlet','twist','vine','fresco'].map(name => {
    const metal = name === 'gold'
    const mat = new T.MeshStandardMaterial({
      name: 'Arcades • ' + name,
      vertexColors: true,
      map: maps[name] ?? null,
      side: T.DoubleSide,
      roughness: metal ? .4 : .79,
      metalness: metal ? .53 : .03,
    })
    return [name, mat]
  }))
}

// The westward and eastward walls and the apse can be culled independently.
// Use shared surface finishes, baking the room-space positions only once.
function workshop(scene, paints, name) {
  const batches = new Map()
  const matrix = new T.Matrix4(), transform = new T.Matrix4(), axes = new T.Matrix3()
  const p = V(), tint = new T.Color()
  const cube = new T.BoxGeometry(), orb = new T.SphereGeometry(1, 9, 6)
  const unit = V(1,1,1), identity = new T.Quaternion()
  function place(pose) {
    transform.makeRotationY(pose.angle).setPosition(pose.x,0,pose.z)
  }
  function add(g, color, origin = V(), scale = unit, rotation = identity, uv = [1,1,0,0]) {
    const surface = typeof color === 'string' ? color : gilded.has(color) ? 'gold' : 'stone'
    if (!batches.has(surface)) batches.set(surface, {positions:[], normals:[], colors:[], uvs:[], indices:[]})
    const b = batches.get(surface)
    const base = b.positions.length / 3
    tint.setHex(typeof color === 'string' ? white : color)
    matrix.compose(origin, rotation, scale).premultiply(transform)
    axes.getNormalMatrix(matrix)
    const a = g.attributes
    for(let i=0; i<a.position.count; i++) {
      p.fromBufferAttribute(a.position, i).applyMatrix4(matrix)
      b.positions.push(p.x,p.y,p.z)
      p.fromBufferAttribute(a.normal, i).applyNormalMatrix(axes)
      b.normals.push(p.x,p.y,p.z)
      b.colors.push(tint.r,tint.g,tint.b)
      b.uvs.push(a.uv.getX(i)*uv[0]+uv[2],a.uv.getY(i)*uv[1]+uv[3])
    }
    const index = g.index?.array
    for (let i=0; i<(index?.length ?? a.position.count); i++) b.indices.push(base + (index ? index[i] : i))
  }
  function finish() {
    for(const [id,b] of batches) {
      const geometry = new T.BufferGeometry()
      for(const [key,values] of Object.entries({position:b.positions, normal:b.normals, color:b.colors, uv:b.uvs})) {
        geometry.setAttribute(key,new T.Float32BufferAttribute(values,key==='uv'?2:3))
      }
      geometry.setIndex(b.indices)
      geometry.computeBoundingSphere()
      const part = new T.Mesh(geometry, paints[id])
      part.name = name + ' • ' + id
      part.receiveShadow = true
      part.castShadow = true
      scene.add(part)
    }
  }
  function box(color,x,y,z,w,h,d,uv) {
    add(cube,color,V(x,y,z),V(w,h,d),identity,uv)
  }
  function ball(color,x,y,z,rx,ry,rz,roll=0) {
    add(orb,color,V(x,y,z),V(rx,ry,rz),new T.Quaternion().setFromAxisAngle(V(0,0,1),roll))
  }
  function post(color,x,z,r,bottom,top,n=12) {
    const h=top-bottom
    const g=new T.CylinderGeometry(r,r,h,n,1,true,PI,tau)
    add(g,color,V(x,bottom+h/2,z),unit,identity,[1,h/(r*tau),0,0])
  }
  function turning(color,x,z,profile,n=14) {
    const pts=profile.map(([r,y])=>new T.Vector2(r,y))
    add(new T.LatheGeometry(pts,n),color,V(x,0,z))
  }
  function limb(color,a,b,r0,r1=r0,n=8) {
    const axis = b.clone().sub(a)
    add(new T.CylinderGeometry(r1,r0,axis.length(),n),color,a.clone().lerp(b,.5),unit,
      new T.Quaternion().setFromUnitVectors(V(0,1,0),axis.normalize()))
  }
  // Parametric relief. Planar UVs are overridden on the few parts with repeated ornament.
  function sheet(color,nu,nv,fn) {
    const g=new T.PlaneGeometry(1,1,nu,nv)
    const pos=g.attributes.position
    for(let j=0; j<=nv; j++) for(let i=0; i<=nu; i++) pos.setXYZ(j*(nu+1)+i,...fn(i,j))
    g.computeVertexNormals()
    add(g,color)
  }
  return { place, finish, box, ball, turning, post, limb, sheet }
}

function lowerWall(w, bay, idx) {
  const {width,apse}=bay
  const {box,post,turning,sheet}=w
  const count = apse ? 2 : 4
  const spacing = (width - (apse ? .42 : .84))/count
  const h = 1.035, spring = 2.325
  const r = spacing*.5, radius = (h*h+r*r)/(2*r)
  const angle = Math.acos((radius-r)/radius)
  box(lapis,0,1.925,-.138,width,3.85,.248)
  // Stepped plinth, painted band above the blind arches, window sill.
  for(const [a,b,depth,color] of [
    [0,.105,.413,stone],[.105,.136,.414,sand],[.136,.31,.32,dark],
    [.31,.357,.359,stone],[.357,.419,.374,sand],[.419,.434,.349,gilt],
    [3.439,3.49,.222,dark],[3.49,3.528,.268,gilt],[3.528,3.697,.228,'vine'],
    [3.697,3.73,.277,brass],[3.73,3.79,.305,sand],[3.79,3.837,.32,stone],[3.837,3.866,.33,gilt],
  ]) box(color,0,(a+b)/2,(depth-.028)/2,width,b-a,depth+.028,[width/1.08,1,0,0])

  for(let i=0; i<count; i++) {
    const x=(i-count/2+.5)*spacing
    const variant=(i+idx)%4
    box('fresco',x,1.93,.007,spacing,3.10,.046,[.248,1,variant*.25+.001,0])
    const foil = [
      [-.055,.029],[-.043,.072],[-.033,.079],[-.023,.036],
      [.022,.036],[.035,.075],[.047,.058],[.056,.028],
    ]
    // Both gilded contours wrap a strip of painted enamel, leaving the pearls in view.
    for(const offset of [0,4]) sheet(gilt,48,3,(i,j)=>{
      const [ax,ay]=lobePoint(i*tau/48), [a,d]=foil[offset+j]
      return [x+ax*(.356+a)*spacing, 1.93+.07*3.1+ay*(.14833+a*.41)*3.1, d]
    })
    // Two true circular segments meet at the crown. Join all profiles on the bisector.
    for (const sign of sides) {
      function rib(pigment,profile) {
        sheet(pigment,12,profile.length-1,(k,j)=>{
          const [offset,z]=profile[j], a=k*angle/12
          return [x+sign*(k===12?0:r-radius+(radius+offset)*cos(a)),
            spring+(k===12?h+offset/sin(a):(radius+offset)*sin(a)),z]
        })
      }
      rib(brass,[[-.123,.026],[-.11,.137],[-.08,.14],[-.049,.238],[.036,.205],[.055,.024]])
      rib(gilt,[[-.119,.135],[-.105,.179],[-.083,.19],[-.074,.142]])
      rib(lapis,[[-.078,.15],[-.043,.251],[.008,.247],[.018,.23]])
      rib(gilt,[[-.04,.251],[-.024,.286],[-.006,.29],[.012,.247]])
    }
  }
  for(let i=0; i<=count; i++) {
    const x=(i-count/2)*spacing
    const z=.172
    turning(sand,x,z,[[.06,.415],[.135,.42],[.135,.5],[.102,.54],[.08,.6]],10)
    turning(gilt,x,z,[[.076,.535],[.109,.552],[.113,.589],[.079,.61],[.057,.622]],12)
    post('twist',x,z,.072,.58,2.135)
    turning(gilt,x,z,[[.064,2.09],[.095,2.105],[.093,2.138],[.075,2.16],
      [.136,2.259],[.125,2.273],[.165,2.296],[.165,2.328],[.046,2.334]],12)
    leaves(w,x,z,2.13,.104,.135,7)
  }
}

// Curled, keeled acanthus leaves flare out of the bell of the capital.
function leaves(w,x,z,y,rise,radius,count) {
  for (let i=0;i<count;i++) {
    const a=tau*i/count
    w.sheet(i%2 ? gilt : bright,4,5,(u,v)=>{
      const bend=[.6,.76,.92,1.1,1.17,1.06][v]
      const h=[0,.38,.73,1,1.02,.83][v]
      const width=[.1,.47,.55,.34,.22,.06][v]
      const pos=a+(u-2)*.5*width*tau/count
      const r=radius*(bend+(u===2?.095:0))
      return [x+sin(pos)*r,y+rise*(h-Math.abs(u-2)*.042),z+cos(pos)*r]
    })
  }
}

function pier(w,idx) {
  const {post,turning}=w
  const z=.21
  turning(stone,0,z,[[.526,0],[.526,.115],[.475,.176],[.465,.295],
    [.495,.333],[.495,.39],[.428,.45],[.312,.48]],12)
  turning(gilt,0,z,[[.473,.195],[.484,.231],[.475,.254]],12)
  post(dark,0,.106,.295,.42,13.87,12)
  const shafts = [[0,.344,.18,idx%2?'lapis':'scarlet']]
  for(const sign of sides) {
    shafts.push([.215*sign,.278,.103,idx%2?'scarlet':'lapis'],
      [.307*sign,.189,.058,'twist'],[.334*sign,.069,.1,'lapis'])
  }
  for(const [x,d,r,pattern] of shafts) {
    const n=r>.13?18:12
    post(pattern,x,d,r,.58,13.765,n)
    turning(gilt,x,d,[[r*1.06,.412],[r*1.3,.483],[r*1.21,.531],[r*.96,.557],
      [r*1.13,.596],[r*1.11,.63],[r*.97,.656]],n)
    for(const y of [3.565,13.548]) {
      turning(gilt,x,d,[[r*.97,y],[r*1.16,y+.026],[r*1.16,y+.079],[r*.97,y+.104]],n)
    }
  }
  turning(brass,0,z,[[.27,13.586],[.398,13.743],[.472,13.966],[.479,14.08]],18)
  leaves(w,0,z,13.645,.312,.448,17)
  turning(gilt,0,z,[[.386,13.961],[.517,14.007],[.522,14.065],
    [.477,14.087],[.525,14.112],[.532,14.15],[.015,14.15]],16)
}

function apostle(w,idx) {
  const {ball,limb,turning,box,sheet}=w
  const m=idx%2?1:-1
  const mantle=[lapis,pine,scarlet,sand][idx%4]
  const robe=[sand,stone,chalk,gilt][idx%4]
  const hair=[0x675142,0x9b7447,0xb89b79,0x564132][idx%4]
  const base=3.895
  const z=.516
  turning(brass,0,.454,[[.167,3.445],[.23,3.63],[.332,3.78],[.336,3.826]],12)
  leaves(w,0,.454,3.49,.27,.298,9)
  turning(gilt,0,.454,[[.281,3.764],[.345,3.813],[.349,3.853],
    [.307,3.886],[.302,base],[.008,base]],12)
  for(const s of sides) ball(stone,s*.087,base+.045,z+.064,.064,.048,.116)

  // The apron and mantle meet at one diagonal seam. All the rows share the same
  // angular samples so that a fold cannot poke through the outer fabric.
  function garment(color,start,end) {
    sheet(color,44,end-start,(i,j)=>{
      const a=tau*i/44, row=j+start
      const drop=.74+.27*sin(a)*m+.08*cos(2*a)
      const seam=1.407-drop
      let radius, h
      if(row<8) {
        const t=Math.max(0,(row-2)/6)
        const hem=.053+.017*cos(3*a)
        h=row<2?hem:hem+.032+(seam-hem-.032)*t
        const fold=1+(.122-.044*h)*cos(11*a+h*.82)+.047*sin(6*a-h)
        radius=row===0?.012:(.23-.029*t)*fold
      } else {
        const t=Math.max(0,(row-9)/10)
        h=seam+drop*t+(row===8?0:.005)
        const fold=.019*cos(7*a+4*(1-t)*drop)+.009*cos(14*a-t*3)
        radius=row===8?.201*(1+(.122-.044*h)*cos(11*a+h*.82)+.047*sin(6*a-h)):.255+fold-.043*t
        if(row===20) {h=1.449;radius=.082}
      }
      return [sin(a)*radius-m*.022*sin(h*3),base+h,z+cos(a)*radius*.706]
    })
  }
  garment(stone,0,1)
  garment(gilt,1,2)
  garment(robe,2,8)
  garment(gilt,8,10)
  garment(mantle,10,20)
  limb(gilt,V(0,base+1.4,z),V(0,base+1.44,z),.116,.093)
  ball(sand,0,base+1.46,z,.075,.102,.072)
  const cy=base+1.595
  const cx=.027*m
  ball(chalk,cx,cy,z+.017,.124,.161,.122)
  ball(hair,cx,cy+.033,z-.026,.143,.173,.126)
  for(let i=-4;i<=4;i++) {
    const a=i*.48
    ball(hair,cx+.116*sin(a),cy+.026+.125*cos(a),z+.065,.043,.05,.044,a)
  }
  for(const side of sides) {
    const ex=cx+side*.046
    ball(hair,ex,cy+.008,z+.13,.036,.009,.008,.18*side)
    ball(stone,ex,cy-.008,z+.128,.021,.006,.007)
    ball(sand,cx+side*.119,cy-.029,z+.026,.017,.043,.021)
  }
  ball(sand,cx,cy-.037,z+.134,.019,.044,.027)
  if(idx%4!==2) {
    for(let i=-3;i<=3;i++) {
      ball(hair,cx+i*.023,cy-.119+.013*Math.abs(i),z+.093,.032,.092-.012*Math.abs(i),.043,i*.146)
    }
  }
  ball(0x965c42,cx,cy-.077,z+.135,.031,.007,.009)
  // Gathered sleeves and hands, one raised, the other carrying a consecration cross.
  for(const s of sides) {
    const y=base+(m===s ? 1.168 : 1.04)
    const elbow=V(.221*s,base+.996,z+.04)
    const hand=V((m===s ? .229 : .096)*s,y,z+(m===s ? .226 : .177))
    const cuff=elbow.clone().lerp(hand,m===s ? .59 : .84)
    limb(mantle,V(.172*s,base+1.312,z),elbow,.089,.103)
    ball(mantle,.215*s,base+1.32,z,.083,.102,.102)
    ball(mantle,elbow.x,elbow.y,elbow.z,.105,.124,.108)
    limb(mantle,elbow,cuff,.115,.048)
    limb(gilt,elbow.clone().lerp(cuff,.68),cuff,.078,.055)
    limb(sand,cuff,hand,.047,.037)
    ball(chalk,hand.x,hand.y,hand.z,.047,.066,.049,s*.23)
    if(m===s) {
      for(let j=0;j<4;j++) ball(sand,hand.x,hand.y+.034-.021*j,hand.z+.034,.038,.011,.015)
      ball(chalk,hand.x-.034*s,hand.y+.008,hand.z+.009,.019,.038,.021,s*.6)
    }
  }
  const x=-m*.076
  limb(gilt,V(x,base+1.104,.704),V(x,base+1.104,.754),.142,.142,16)
  limb(lapis,V(x,base+1.104,.751),V(x,base+1.104,.769),.12,.12,16)
  box(bright,x,base+1.104,.779,.035,.213,.021)
  box(bright,x,base+1.104,.779,.194,.035,.021)
  const staff=.228*m
  limb(brass,V(staff,base,.624),V(staff,base+1.73,.78),.015)
  if(idx%3===0) box(gilt,staff,base+1.62,.77,.198,.027,.027)
  ball(gilt,staff,base+1.747,.78,.036,.064,.036)
}

export function buildArcade(scene,bays) {
  const shared = materials()
  let w
  for(let i=0; i<=bays.length; i++) {
    const bay=bays[Math.min(i,bays.length-1)]
    if(i===0 || i===4 || i===11) {
      w?.finish()
      w=workshop(scene,shared,['Nord','Chevet','Sud'][i===0 ? 0 : i===4 ? 1 : 2])
    }
    if(i<bays.length) {
      w.place(bay)
      lowerWall(w,bay,i)
    }
    const dx=bay.width*(i===bays.length ? .5 : -.5)
    const angle=i>0 && i<bays.length ? (bay.angle+bays[i-1].angle)/2 : bay.angle
    w.place({x:bay.x+dx*cos(bay.angle),z:bay.z-dx*sin(bay.angle),angle})
    pier(w,i)
    if(i>0 && i<15 && i!==7 && i!==8) apostle(w,i)
  }
  w.finish()
}
