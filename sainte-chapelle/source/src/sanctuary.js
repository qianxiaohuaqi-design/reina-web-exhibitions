import * as THREE from 'three'

const { sin, cos, PI, sqrt } = Math
const V = (x, y, z) => new THREE.Vector3(x, y, z)
const sides = [-1, 1]
const TAU = 2 * PI
const gold = 0xe7af57, bronze = 0x916036, pale = 0xffdc8b, brass = 0xbd843c
const nightBlue = 0x233661, wine = 0x752526, ivory = 0xe9cda3, shadow = 0x382128
const metal = new Set([gold, bronze, pale, brass])
const up = V(0, 1, 0)

// Bake static ornament by surface finish. Each group retains its own culling bounds.
function workshop(root) {
  const finishes = [new THREE.MeshStandardMaterial({ name: 'Polychromie', roughness: .74, vertexColors: true, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ name: 'Or bruni', metalness: .58, roughness: .36, vertexColors: true, side: THREE.DoubleSide })]
  const buckets = finishes.map(() => ({ p: [], n: [], c: [], i: [] }))
  const matrix = new THREE.Matrix4(), normal = new THREE.Matrix3()
  const col = new THREE.Color(), v = V(), rotation = new THREE.Quaternion()
  const cube = new THREE.BoxGeometry(), gem = new THREE.OctahedronGeometry(), ball = new THREE.SphereGeometry(1, 8, 5)
  const unit = V(1,1,1), identity = new THREE.Quaternion()
  const cache = new Map()

  function append(geometry, tint, origin = V(), scale = unit, q = identity) {
    const b = buckets[+metal.has(tint)]
    matrix.compose(origin, q, scale)
    normal.getNormalMatrix(matrix)
    const { position: points, normal: axes } = geometry.attributes
    const base = b.p.length / 3
    col.setHex(tint)
    for (let i = 0; i < points.count; i++) {
      v.fromBufferAttribute(points,i).applyMatrix4(matrix)
      b.p.push(v.x,v.y,v.z)
      v.fromBufferAttribute(axes,i).applyNormalMatrix(normal)
      b.n.push(v.x,v.y,v.z)
      b.c.push(col.r,col.g,col.b)
    }
    const index = geometry.index?.array
    for (let i=0; i<(index?.length ?? points.count); i++) b.i.push(base + (index ? index[i] : i))
  }
  function finish(name) {
    buckets.forEach(({p,n,c,i},j) => {
      if (!i.length) return
      const g = new THREE.BufferGeometry()
      for (const [key,values] of Object.entries({position:p, normal:n, color:c})) {
        g.setAttribute(key,new THREE.Float32BufferAttribute(values,3))
      }
      g.setIndex(i)
      g.computeBoundingSphere()
      const mesh = new THREE.Mesh(g,finishes[j])
      mesh.name = name + ' · ' + finishes[j].name
      mesh.receiveShadow = mesh.castShadow = true
      root.add(mesh)
      p.length = n.length = c.length = i.length = 0
    })
  }
  function rod(a,b,r,c,top=r,n=8) {
    const axis = b.clone().sub(a), length = axis.length()
    const key = [top/r,n].join('/')
    if (!cache.has(key)) cache.set(key,new THREE.CylinderGeometry(top/r,1,1,n))
    append(cache.get(key),c,a.clone().lerp(b,.5),V(r,length,r),rotation.setFromUnitVectors(up,axis.normalize()))
  }
  function post(x,y,z,r,h,c,top=r,n=10) {
    rod(V(x,y,z),V(x,y+h,z),r,c,top,n)
  }
  function box(x,y,z,w,h,d,c,az=0) {
    append(cube,c,V(x,y,z),V(w,h,d),rotation.setFromAxisAngle(up,az))
  }
  function jewel(p,r,h,c,depth=r) {
    append(gem,c,p,V(r,h,depth))
  }
  function pearl(p,r,h,c) {
    append(ball,c,p,V(r,h,r))
  }
  // Each pair in a turned profile is (height above foot, radius).
  function turned(x,y,z,c,profile,n=10) {
    const points = []
    for (let i=0;i<profile.length;i+=2) points.push(new THREE.Vector2(profile[i+1],profile[i]))
    append(new THREE.LatheGeometry(points,n),c,V(x,y,z))
  }
  function pipe(points,r,c,n=5,closed=false,detail=1) {
    const path = new THREE.CatmullRomCurve3(points,closed)
    append(new THREE.TubeGeometry(path,(points.length - (closed ? 0 : 1))*detail,r,n,closed),c)
  }
  function medallion(x,y,z,r,c,lobes=4) {
    const ring = []
    for (let i=0;i<lobes*6;i++) {
      const t=TAU*i/(lobes*6), size=r*(.8+.2*cos(t*lobes))
      ring.push(V(x+cos(t)*size,y+sin(t)*size,z))
    }
    pipe(ring,r*.074,c,4,true)
  }
  return { append, finish, box, rod, post, jewel, pearl, turned, pipe, medallion }
}

function riser(walk, plan, y, h, color, bevel=.009) {
  const shape = new THREE.Shape(plan.map(([x,z])=>new THREE.Vector2(x,-z)))
  const g = new THREE.ExtrudeGeometry(shape,{
    depth:h-2*bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1
  })
  walk.append(g.rotateX(-PI/2), color, V(0,y+bevel,0))
}

// The repeated gilt relief is cut in the silhouette of the Capetian fleur-de-lis.
function fleur(w,x,y,z,size,color) {
  const fleur = new THREE.Shape()
  fleur.moveTo(0,.56)
  fleur.bezierCurveTo(.093,.36,.203,.291,.11,.081)
  fleur.lineTo(.053,-.121)
  fleur.bezierCurveTo(.181,.349,.55,.163,.383,-.095)
  fleur.lineTo(.284,-.164)
  fleur.bezierCurveTo(.321,-.027,.216,.015,.132,-.148)
  fleur.lineTo(.218,-.202)
  fleur.lineTo(.142,-.246)
  fleur.lineTo(.198,-.369)
  fleur.lineTo(.069,-.307)
  fleur.lineTo(0,-.492)
  fleur.lineTo(-.069,-.307)
  fleur.lineTo(-.198,-.369)
  fleur.lineTo(-.142,-.246)
  fleur.lineTo(-.218,-.202)
  fleur.lineTo(-.132,-.148)
  fleur.bezierCurveTo(-.216,.015,-.321,-.027,-.284,-.164)
  fleur.lineTo(-.383,-.095)
  fleur.bezierCurveTo(-.55,.163,-.181,.349,-.053,-.121)
  fleur.lineTo(-.11,.081)
  fleur.bezierCurveTo(-.203,.291,-.093,.36,0,.56)
  const g = new THREE.ExtrudeGeometry(fleur,{depth:.095,curveSegments:5,
    bevelThickness:.025,bevelSegments:1,bevelSize:.019})
  w.append(g,color,V(x,y,z-size*.071),V(size,size,size))
  w.box(x,y-.196*size,z+.041*size,.43*size,.082*size,.04*size,pale)
}

function dais(w) {
  const { box, post, turned, jewel, medallion } = w
  const platform = [[-5.06,-9.46],[5.06,-9.46],[5.06,-14.22],[3.43,-16.11],[1.16,-17.32],
    [-1.16,-17.32],[-3.43,-16.11],[-5.06,-14.22]]
  riser(w,platform,.001,.396,0x6b4c45)
  riser(w,platform,.397,.084,0xb99b7a)
  for(const d of sides) {
    for(const y of [.052,.331]) box(d*3.458,y,-9.454,3.01,.022,.022,brass)
    for(let j=0;j<8;j++) {
      const x=d*(2.148+.369*j)
      jewel(V(x,.197,-9.443),.119,.101,0x3f3532,.016)
      jewel(V(x,.197,-9.435),.068,.058,brass,.017)
    }
  }
  for(let i=0;i<3;i++) {
    const x=2.39-.24*i,z=-8.13-.36*i
    const edge=[[-x,-9.46],[-x,z-.29],[.36-x,z],[x-.36,z],[x,z-.29],[x,-9.46]]
    riser(w,edge,i*.16+.001,.121,0x998172)
    riser(w,edge,i*.16+.122,.039,0xd7c3aa,.014)
    box(0,i*.16+.1,z+.011,(x-.36)*2,.012,.012,brass)
  }
  // Marble altar, recessed red and lapis panels and beaded edge.
  const z = -11.18
  for (const [y,width,h,depth,c] of [
    [.544,2.35,.13,1.05,shadow],[.635,2.28,.064,1.02,brass],[.98,2.16,.64,.94,wine],
    [1.31,2.26,.065,1.01,brass],[1.37,2.31,.075,1.06,ivory],[1.438,2.45,.08,1.16,0xf8edcf]
  ]) box(0,y,z,width,h,depth,c)
  for (let i=-3;i<=3;i++) {
    const x=i*.302
    box(x,.976,z+.474,.27,.532,.017,nightBlue)
    for(const dx of sides) box(x+dx*.124,.976,z+.487,.015,.551,.015,gold)
    for(const dy of sides) box(x,.976+dy*.271,z+.487,.261,.012,.015,gold)
    medallion(x,.976,z+.486,.108,pale)
    fleur(w,x,.976,z+.491,.137,i%2?brass:gold)
    for(const dy of sides) jewel(V(x,.976+dy*.187,z+.484),.024,.048,gold,.017)
  }
  for(let i=-3;i<=4;i++) {
    const x=(i-.5)*.302
    post(x,.655,z+.501,.024,.641,bronze)
    for (const y of [.652,1.24]) turned(x,y,z+.501,pale,[0,.043,.016,.043,.035,.032,.048,.032,.055,.04])
  }
  for (let i=-20;i<=20;i++) jewel(V(i*.055,1.369,z+.532),.024,.021,gold,.014)

  // Shallow stone niche at the back of the lower crossing.
  const rear=-16.586
  box(0,2.253,rear,2.303,3.545,.21,0xa5846c)
  for(let i=0;i<9;i++) {
    const y=.484+.37*i
    box(0,y,rear+.105,2.261,.007,.005,0x7d564a)
    for(let j=-1;j<=0;j++) box(j*.936+.253+.362*(i%2),y+.185,rear+.106,.008,.366,.006,0x805e54)
  }
  for(const d of sides) {
    column(w,1.054*d,rear+.161,.481,2.64,.105)
    box(d*1.076,1.563,rear+1.004,.14,2.167,1.873,wine)
    column(w,1.054*d,rear+1.081,.481,2.64,.098)
    arch(w,(x,y,z)=>V(x,y,rear+z),1.054,2.64,1.397,d*.547+.63,.076,gold)
  }
  const profile=[]
  for(let i=0;i<=32;i++) {
    const [u,h]=ogive(1.063,1.397,i/16-1)
    profile.push(new THREE.Vector2(u,2.64+h))
  }
  profile.push(new THREE.Vector2(1.167,2.64),new THREE.Vector2(1.167,4.22),
    new THREE.Vector2(-1.167,4.22),new THREE.Vector2(-1.167,2.64))
  w.append(new THREE.ExtrudeGeometry(new THREE.Shape(profile),{depth:1.88,bevelEnabled:false}),nightBlue,V(0,0,rear+.048))
  arch(w,(x,y)=>V(x,y,rear+1.939),1.054,2.64,1.397,0,.063,brass)
  for (const d of sides) column(w,1.054*d,rear+1.912,.481,2.64,.093)
}

// True two-centred Gothic arches with vertical tangents at impost level.
function ogive(width,rise,t) {
  const radius=(width*width+rise*rise)/(2*width)
  const angle=Math.acos(1-width/radius)*(1-Math.abs(t))
  return [Math.sign(t)*(width-radius*(1-cos(angle))), radius*sin(angle)]
}
function arch(w, at, halfWidth, y, height, offset, r, c, segments=16) {
  const pts=[]
  for(let i=0;i<=segments;i++) {
    const [dx,dy]=ogive(halfWidth,height,2*i/segments-1)
    pts.push(at(dx,y+dy,offset))
  }
  w.pipe(pts,r,c,6)
}

function column(w,x,z,y,top,r) {
  const { post, turned, jewel } = w
  post(x,y,z,r*1.74,.127,shadow,r*1.74,8)
  turned(x,y+.127,z,gold,[0,r*1.66,.055,r*1.66,.1,r*1.25,.134,r*1.25,.146,r*1.4,.173,r*1.32,.20,r])
  post(x,y+.317,z,r,top-y-.49,wine)
  for(let i=0;i<6;i++) {
    const t=TAU*i/6,dx=cos(t),dz=sin(t)
    post(x+r*dx,y+.282,z+r*dz,.212*r,top-y-.43,i%2?gold:brass,.2*r,6)
    jewel(V(x+1.32*r*dx,top-.09,z+1.32*r*dz),r*.35,.093,pale)
  }
  turned(x,top-.21,z,brass,[0,r,.018,r*1.18,.051,r*1.12,.16,r*1.48,.173,r*1.59,.21,r*1.59])
  post(x,top-.055,z,r*1.72,.059,gold,r*1.72,8)
}

const axisZ = -13.18

// Gilded reliefs on the two spandrels. Model the drapery in the round so that
// the folds and the alternating feather layers break up grazing highlights.
function archivoltAngel(w,d) {
  const { jewel, pipe, pearl, turned, rod }=w
  const x=d*1.411,y=3.401,z=axisZ+1.758
  const p=(u,h,r)=>V(x+u*d,y+h,z+r)
  const skin=0xd19b77
  turned(x,y-.054,z,brass,[0,.023,.051,.105,.085,.143,.125,.15,.139,.114])
  rod(p(0,.014,-.145),p(0,.014,0),.11,brass)
  const robe=new THREE.LatheGeometry([[.13,.062],[.12,.134],[.086,.338],[.103,.483],[.066,.567],[.045,.61]].map(([r,h])=>new THREE.Vector2(r,h)),36)
  const pos=robe.attributes.position
  for(let i=0;i<pos.count;i++) {
    const h=pos.getY(i),angle=Math.atan2(pos.getX(i),pos.getZ(i))
    const pleat=1+.148*cos(9*angle+h*4)
    pos.setXYZ(i,-d*h*h*.23+pos.getX(i)*pleat,h+.009*cos(5*angle),pos.getZ(i)*pleat)
  }
  robe.computeVertexNormals()
  w.append(robe,d>0?0x4a6b75:0xad493c,V(x,y,z))
  for(let i=0;i<4;i++) {
    const a=i*.033
    pipe([p(-.115+a,.092,.078),p(-.077+a,.252,.07),p(-.052+a,.366,.081),p(-.105+a,.54,.07)],.008,pale)
  }
  for(const side of sides) for(let k=0;k<6;k++) {
    const dx=side>0?.224:.306
    const u=(dx-k*.015)*side-.059
    rod(p(-.029,.418,-.063),p(u,.848-.079*k,-.11),.041,k%2?gold:ivory,.005,6)
  }
  pearl(p(-.094,.661,-.018),.092,.107,brass)
  pearl(p(-.126,.649,.039),.066,.084,skin)
  jewel(p(-.184,.644,.082),.016,.022,skin)
  for (let i=0;i<6;i++) {
    const t=PI*i/5
    pearl(p(-.122-.055*cos(t),.686+.037*sin(t),.071),.024,.029,gold)
  }
  pearl(p(-.154,.656,.096),.01,.004,bronze)
  pearl(p(-.161,.619,.09),.011,.003,wine)
  const halo=[]
  for(let i=0;i<24;i++) halo.push(p(-.099+.126*cos(i*TAU/24),.671+.126*sin(i*TAU/24),-.057))
  pipe(halo,.015,pale,6,true)
  for(const s of sides) {
    const elbow=p(-.092+s*.079,.397,.084),wrist=p(-.194+s*.013,.499,.132)
    rod(p(-.071+s*.064,.523,.021),elbow,.048,ivory,.039,8)
    rod(elbow,wrist,.039,gold,.028,8)
    pearl(wrist,.026,.044,skin)
  }
}

// Four curved webs form each storey. Their common diagonal seams carry gilded ribs.
function canopy(w, span, foot, spring, rise, upper) {
  const { pipe, jewel, medallion, rod, box, post } = w
  const crown=spring+rise
  function surface(x,z) {
    const a=Math.min(1,Math.abs(x/span)),b=Math.min(1,Math.abs(z/span))
    const radius=(span*span+rise*rise)/(2*span),distance=span*(1-Math.min(a,b))
    const height=sqrt(Math.max(0,distance*(2*radius-distance)))
    return V(x,spring+height+.043*(1-Math.max(a,b)),axisZ+z)
  }
  const segments=32
  const shell=new THREE.PlaneGeometry(span*2,span*2,segments,segments)
  const pos=shell.attributes.position
  for (let i=0;i<pos.count;i++) {
    const p=surface(pos.getX(i),pos.getY(i))
    pos.setXYZ(i,p.x,p.y,p.z)
  }
  shell.computeVertexNormals()
  w.append(shell,nightBlue)
  for(const sx of sides) for(const sz of sides) {
    column(w,span*sx,axisZ+span*sz,foot,spring,upper ? .112 : .151)
    const path=[]
    for (let i=0;i<=16;i++) {
      const [x]=ogive(span,rise,1-i/16)
      path.push(surface(x*sx,x*sz).add(V(0,-.028,0)))
    }
    pipe(path,.068,wine,6,false,2)
    pipe(path.map(p=>p.add(V(0,-.059,0))),.028,gold,6,false,2)
  }
  for(let ix=-8;ix<=8;ix++) for(let iz=-8;iz<=8;iz++) {
    if(Math.abs(ix)===Math.abs(iz)||(ix+iz)%2) continue
    const p=surface(ix*span/9,iz*span/9)
    jewel(p.add(V(0,-.018,0)),.036,.045,pale,.036)
  }
  jewel(V(0,crown+.024,axisZ),.187,.174,pale)
  for(let i=0;i<4;i++) {
    const a=i*PI/2
    const at=(x,y,d=0)=>V(x*cos(a)+(span+d)*sin(a),y,axisZ+(span+d)*cos(a)-x*sin(a))
    const cap=crown+(upper?1.31:.23)
    const spandrel=[]
    for(let k=0;k<=32;k++) {
      const [dx,dy]=ogive(span,rise,2*k/32-1)
      spandrel.push(new THREE.Vector2(dx,spring+dy))
    }
    spandrel.push(new THREE.Vector2(span,upper?crown-.43:cap))
    if(upper) spandrel.push(new THREE.Vector2(0,cap))
    spandrel.push(new THREE.Vector2(-span,upper?crown-.43:cap))
    const panel = new THREE.ExtrudeGeometry(new THREE.Shape(spandrel),{depth:.079,bevelEnabled:false})
    panel.rotateY(a)
    w.append(panel,upper?wine:nightBlue,at(0,0,-.048))
    arch(w,at,span,spring,rise,.036,.105,brass,28)
    arch(w,at,span-.049,spring,rise-.05,.106,.036,pale,26)
    arch(w,at,span+.065,spring,rise+.07,.124,.026,gold,28)
    arch(w,at,span-.128,spring,rise-.154,.002,.032,gold,24)
    if(upper) {
      for(const d of sides) {
        rod(at(d*span,crown-.43,.04),at(0,cap,.04),.07,brass)
        rod(at(d*span,crown-.60,.08),at(0,cap-.17,.08),.025,pale)
        // A pierced-looking trefoil crest and foliate crockets along the gable.
        for(let k=1;k<6;k++) {
          const t=k/6,p=at(d*span*t,cap-1.74*t,.043)
          jewel(p,.072,.145,gold)
          jewel(p.clone().add(V(.071*d*cos(a),.067,-.071*d*sin(a))),.047,.069,pale)
        }
      }
      const disc=[]
      for(let j=0;j<32;j++) {
        const t=TAU*j/32,r=.224+.061*cos(4*t)
        disc.push(at(cos(t)*r,crown+.536+sin(t)*r,.036))
      }
      pipe(disc,.025,pale,5,true)
      jewel(at(0,crown+.536,.049),.132,.194,brass)
    } else if (i===0) {
      // Gilded leaves on either side of the central archivolt.
      for(const d of sides) {
        archivoltAngel(w,d)
        medallion(span*d*.579,crown-.163,axisZ+span+.037,.145,gold,5)
        fleur(w,span*d*.579,crown-.163,axisZ+span+.038,.194,pale)
        for(let k=1;k<11;k++) {
          const [x,y]=ogive(span+.041,rise+.01,d*k/11)
          jewel(at(x,spring+y,.16),.041,.062,pale)
        }
      }
    }
  }
  if(upper) {
    // Four airy pinnacles at the returns of the tracery.
    for(const dx of sides) for(const dz of sides) {
      const x=span*dx,z=axisZ+dz*span
      post(x,spring,z,.114,rise-.26,bronze)
      post(x,crown-.31,z,.218,.098,gold)
      for(let i=0;i<6;i++) {
        const x0=x+.157*cos(i*PI/3),z0=z+.157*sin(i*PI/3)
        post(x0,crown-.23,z0,.024,.51,ivory,.019,5)
        post(x0,crown+.251,z0,.062,.341,gold,.004,6)
      }
      post(x,crown+.225,z,.213,.085,brass)
      post(x,crown+.312,z,.193,1.03,ivory,.009,8)
      for(let n=0;n<4;n++) post(x,crown+.31+.206*n,z,.207-.035*n,.04,gold)
      jewel(V(x,crown+1.37,z),.062,.144,pale)
    }
    mainCross(w,0,crown+1.22,axisZ+span,.82)
  } else {
    box(0,crown+.243,axisZ,3.79,.23,3.79,wine)
    for (const [dy,sz,h,c] of [[.09,3.78,.052,gold],[.154,3.87,.053,brass],[.319,3.865,.036,pale],[.394,3.94,.122,ivory]]) {
      box(0,crown+dy,axisZ,sz,h,sz,c)
    }
    for(let i=-13;i<=13;i++) {
      if (i%2===0) fleur(w,i*.139,crown+.241,axisZ+1.899,.139,gold)
      else jewel(V(i*.139,crown+.241,axisZ+1.891),.043,.084,pale,.05)
    }
  }
}

function stairTurret(w,d) {
  const { rod, post, jewel, pipe }=w
  const x=d*2.83,z=axisZ-.12,r=.752,h=4.845
  const rim=(a,y,s=r)=>V(x+d*s*cos(a),y,z+s*sin(a))
  post(x,.481,z,.115,h-.481,bronze)
  // Each helical stair climbs 16 cm. Rounded rail follows the outer stringer.
  const turn=TAU/16, rail=[]
  for(let i=0;i<27;i++) {
    const t=PI+(i-27)*turn,p=rim(t,.481+4.364*i/27),q=rim(t+turn,p.y)
    riser(w,[[x,z],[p.x,p.z],[q.x,q.z]],p.y,4.364/27,0xa37e56,.004)
    if(i<26) {
      rail.push(rim(t,p.y+.854))
      rod(p,rail[i],.024,gold)
    }
  }
  w.box(d*2.21,4.75,z-.215,.65,.19,.68,brass)
  pipe(rail,.042,brass,6)
  rod(rail.at(-1),V(d*1.93,5.382,z+.109),.039,brass)
  post(d*1.93,4.765,z+.109,.042,.643,gold)
  jewel(V(d*1.93,5.418,z+.109),.071,.119,pale)
  for(let i=0;i<12;i++) {
    const t=i*TAU/12, p=rim(t,.481)
    rod(p,rim(t,4.47),.047,i%2?gold:brass)
    for(const y of [.88,3.69,4.03]) jewel(rim(t,y),.079,.126,pale)
    const at=(u,y)=>rim(t+(u+.195)*TAU/12/.39,y)
    arch(w,at,.195,3.69,.34,0,.026,pale,8)
    arch(w,at,.195,4.11,.31,0,.023,gold,8)
  }
  for(const y of [.542,3.605,3.685,4.438,4.502]) {
    const ring=Array.from({length:12},(_,i)=>rim(i*TAU/12,y))
    pipe(ring,.041,brass,6,true)
  }
}

function sideGalleries(w) {
  const { box, post, jewel, medallion }=w
  const z=axisZ+1.6
  for(const d of sides) {
    stairTurret(w,d)
    for(const [y,h,width,c] of [[3.71,.19,1.284,wine],[3.634,.054,1.338,gold],[3.838,.071,1.364,ivory]]) {
      box(3.214*d,y,z-.56,3.296,h,width,c)
    }
    for(let i=0;i<2;i++) {
      const center=(2.405+i*1.61)*d
      const at=(u,y,depth)=>V(center+u,y,z+depth)
      column(w,(3.21+i*1.61)*d,z,.48,2.47,.107)
      column(w,(3.21+i*1.61)*d,z-1.1,.48,2.47,.092)
      for(const depth of [0,-1.1]) {
        arch(w,at,.804,2.47,1.18,depth,.06,gold)
        arch(w,at,.707,2.47,1.019,depth,.024,pale)
        for(const j of sides) {
          const x=center+j*.605
          post(x,3.042,z+depth,.023,.635,brass)
          medallion(x,3.432,z+depth,.145,brass,3)
        }
      }
      for (let j=0;j<5;j++) {
        const x=center+(j-2)*.322
        post(x-.161,3.861,z,.029,.57,brass)
        arch(w,(u,y)=>V(x+u,y,z),.161,4.169,.25,0,.021,gold,8)
        jewel(V(x,4.389,z),.034,.068,pale)
      }
      post(center+.805,3.861,z,.029,.57,brass)
      box(center,4.464,z,1.64,.075,.112,gold)
    }
  }
}

function mainCross(w,x,y,z,h) {
  const { box, jewel, post, pearl } = w
  post(x,y,z,h*.113,.067*h,brass,.073*h)
  post(x,y+.059*h,z,h*.048,.192*h,gold,.025*h)
  box(x,y+h*.566,z,h*.057,h*.805,h*.052,gold)
  box(x,y+h*.685,z,h*.524,h*.053,h*.056,gold)
  box(x,y+h*.565,z+h*.028,h*.021,h*.75,.006,pale)
  box(x,y+h*.685,z+h*.031,h*.482,h*.019,.005,pale)
  for(const [dx,dy] of [[0,.971],[-.255,.685],[.255,.685]]) {
    jewel(V(x+dx*h,y+dy*h,z),h*.06,h*.068,pale)
    for(const s of sides) pearl(V(x+(dx?dx:s*.041)*h,y+(dy+(dx?s*.039:0))*h,z),.026*h,h*.027,gold)
  }
  jewel(V(x,y+.685*h,z+.037*h),h*.06,h*.071,0x9e2721)
  for(let k=0;k<12;k++) {
    const t=TAU*k/12
    w.rod(V(x+.045*h*cos(t),y+h*(.685+.045*sin(t)),z),V(x+.135*h*cos(t),y+h*(.685+.135*sin(t)),z),.011*h,pale,.003*h,4)
  }
}

function reliquary(w) {
  const { box, post, jewel }=w
  const pedestal=4.845,z=axisZ+.18
  box(0,pedestal+.064,z,2.08,.126,1.23,wine)
  box(0,pedestal+.148,z,2.12,.054,1.247,brass)
  for(const d of sides) {
    for(let i=-3;i<=3;i++) {
      const x=i*.264
      post(x-.132,pedestal+.159,z+d*.562,.026,.766,gold)
      arch(w,(u,y)=>V(x+u,y,z+d*.562),.132,pedestal+.712,.215,0,.026,pale,10)
      jewel(V(x,pedestal+.899,z+d*.562),.055,.12,gold)
    }
    post(.924,pedestal+.159,z+d*.562,.026,.766,gold)
    box(0,pedestal+.968,z+d*.562,1.996,.105,.1,brass)
    for(const j of sides) post(j*.943,pedestal+.98,z+d*.562,.067,.234,pale,.008)
  }
  box(0,pedestal+.982,z,1.993,.122,1.055,brass)
  for(const d of sides) {
    for(let i=0;i<4;i++) {
      const u=i*.274
      post(d*.924,pedestal+.159,z-.411+u,.033,.766,gold)
    }
  }
}

function taper(w,lights,x,y,z,h,r,altar) {
  w.turned(x,y,z,gold,[0,r,.014,r*1.67,.036,r*2.04,.047,r*2.04,.053,r*.71],8)
  w.post(x,y+.049,z,r,h,0xffe7ba,.91*r,8)
  w.post(x,y+h+.048,z,.004,.022,shadow,.003,4)
  lights.push({x,y:y+h+.114,z,altar})
}

function candlesticks(w,lights) {
  mainCross(w,0,1.478,-11.36,1.217)
  for(const d of sides) {
    for(let i=0;i<3;i++) {
      const x=d*(.493+i*.283), z=-11.29+.108*i, y=1.478
      const height=.33-i*.051
      w.turned(x,y,z,gold,[0,.116,.028,.116,.045,.082,.067,.052,.084,.036,.115,.057,.148,.033,height,.024],12)
      taper(w,lights,x,y+height,z,.296-i*.026,.031,true)
    }
    const x=2.789*d,z=-9.98
    w.turned(x,.481,z,brass,[0,.211,.044,.211,.062,.181,.103,.148,.14,.124,.186,.107,.262,.073,.303,.126,.392,.074,.445,.095,1.025,.049,1.116,.091,1.181,.112,1.283,.053,1.394,.049],12)
    for(let i=0;i<6;i++) {
      const t=TAU*i/6
      const pt=(r,y)=>V(x+r*cos(t),y,z+r*sin(t))
      w.pipe([pt(.052,1.649),pt(.128,1.624),pt(.235,1.613),pt(.309,1.681),pt(.338,1.804)],.022,gold,8,false,4)
      w.jewel(pt(.121,.682),.052,.157,gold)
      const p=pt(.338,1.804)
      taper(w,lights,p.x,p.y,p.z,.253,.032,true)
    }
    taper(w,lights,x,1.868,z,.379,.039,true)
  }
}

function chandelier(w,lights,x,z) {
  const { post, jewel, turned, pipe, rod }=w
  // Short, interlocking oval links below the iron pendant rod.
  for(let i=0;i<7;i++) {
    const a=PI/4+i*PI/2
    const link=Array.from({length:12},(_,k)=>{
      const t=k*TAU/12
      return V(x+.067*cos(t)*cos(a),6.445+i*.187+.121*sin(t),z+.067*cos(t)*sin(a))
    })
    pipe(link,.022,i%2 ? gold : bronze,5,true)
  }
  post(x,7.645,z,.034,12.56,shadow,.034,8)
  for(let i=0;i<17;i++) {
    const y=7.687+i*.756
    jewel(V(x,y,z),.07,.13,brass)
    post(x,y-.018,z,.061,.036,gold,.061,8)
  }
  // At a bay midline the vault profile is 20.6 - 1.11 * (x / 5.9)^2.
  const soffit=20.6-1.11*(x/5.9)**2
  turned(x,soffit-.537,z,brass,[0,.044,.063,.097,.124,.051,.207,.096,.286,.142,.31,.166,
    .362,.166,.408,.203,.44,.263,.493,.303,.655,.303],16)
  post(x,soffit-.117,z,.269,.047,gold,.309,16)
  for(let i=0;i<12;i++) {
    const t=TAU*i/12
    jewel(V(x+.264*cos(t),soffit-.076,z+.264*sin(t)),.105,.133,i%2 ? gold : pale)
  }
  // Bronze baluster, spun drip cups, curled arms and four suspension stays.
  turned(x,4.483,z,brass,[0,.008,.079,.049,.121,.026,.161,.086,.206,.126,.288,.15,.339,.115,
    .357,.188,.394,.188,.439,.112,.481,.077,.542,.052,.571,.082,.608,.082,
    .636,.047,1.08,.024,1.139,.072,1.226,.042,1.318,.094,1.386,.094,1.473,.036,1.644,.02,1.855,.032],12)
  for(const [y,r] of [[4.859,.199],[5.071,.094],[5.873,.114],[6.309,.07]]) post(x,y,z,r,.037,pale,r,12)
  for(let i=0;i<8;i++) {
    const t=TAU*(i+.5)/8
    const pt=(r,y)=>V(x+r*cos(t),y,z+r*sin(t))
    pipe([pt(.136,4.876),pt(.188,4.956),pt(.238,5.002),pt(.329,4.976),pt(.406,4.886),
      pt(.532,4.823),pt(.623,4.846),pt(.697,4.928),pt(.705,5.021),pt(.687,5.091)],.024,gold,6,false,2)
    pipe([pt(.315,4.978),pt(.379,5.036),pt(.431,5.062),pt(.482,5.013),
      pt(.468,4.967),pt(.422,4.978)],.015,brass,5,false,2)
    jewel(pt(.53,4.783),.032,.078,pale)
    const p=pt(.687,5.091)
    taper(w,lights,p.x,p.y,p.z,.286,.034,false)
    if(i%2===0) {
      rod(pt(.238,5.002),pt(.046,5.833),.009,brass,.009,5)
      jewel(pt(.143,5.411),.038,.092,pale)
    }
  }
}

function flameCloud(root,lights) {
  const vertices=[],uv=[],info=[],index=[]
  for(const [i,l] of lights.entries()) {
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
      vertices.push(l.x,l.y,l.z)
      uv.push(a,b)
      info.push(i*15.571,l.altar?1:0)
    }
    const base=i*4
    index.push(base,base+1,base+2,base,base+2,base+3)
  }
  const geometry=new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geometry.setAttribute('phase',new THREE.Float32BufferAttribute(info,2))
  geometry.setIndex(index)
  const uniforms={uClock:{value:0},uDark:{value:0}}
  const material=new THREE.ShaderMaterial({
    name:'Flammes', uniforms, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
    vertexShader:`
      attribute vec2 phase;
      uniform float uClock, uDark;
      varying vec2 vLocal;
      varying float vGlow, vBend;
      void main(){
        vLocal = uv;
        float flutter = .073*sin(phase.x+uClock*7.91)+.044*sin(phase.x*2.41+uClock*18.2);
        vGlow = mix(.035+.24*phase.y,1.,uDark) * (1.+flutter);
        vBend = flutter;
        vec4 p = modelViewMatrix * vec4(position,1.);
        p.xy += uv*.47;
        gl_Position = projectionMatrix * p;
      }
    `,
    fragmentShader:`
      varying vec2 vLocal;
      varying float vGlow, vBend;
      void main(){
        float d = length(vLocal);
        float y = vLocal.y * (8.4 + vBend*4.);
        float x = (vLocal.x - vBend*max(0.,y)*.09) * (22. + 8.*y);
        float wick = 1.-smoothstep(.55,1.21,length(vec2(x,y)));
        float halo = .25*exp(-5.8*d) + 1.9*exp(-17.*d);
        vec3 color = vec3(1.,.357,.064)*halo + vec3(4.5,2.8,1.25)*wick;
        gl_FragColor = vec4(color*vGlow,1.-smoothstep(.78,1.,d));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  })
  const mesh=new THREE.Mesh(geometry,material)
  mesh.name='Veilleuses'
  mesh.frustumCulled=false
  root.add(mesh)
  return uniforms
}

export function buildSanctuary(scene) {
  const root=new THREE.Group()
  root.name='Tribune des reliques'
  scene.add(root)
  const w=workshop(root), lights=[]
  dais(w)
  candlesticks(w,lights)
  w.finish('Autel')
  canopy(w,1.6,.481,2.47,1.92,false)
  sideGalleries(w)
  w.finish('Tribune')
  canopy(w,1.34,4.845,8.073,1.673,true)
  reliquary(w)
  w.finish('Ciborium')
  for (let bay=0;bay<4;bay++) {
    for (const d of sides) chandelier(w,lights,3.45*d,9.225-6.15*bay)
    w.finish('Lustres '+(bay+1))
  }
  const emitters=sides.map(d=>{
    const p=new THREE.PointLight(0xffb262,1.5,6.5,2)
    p.position.set(1.34*d,2.235,-10.444)
    root.add(p)
    return p
  })
  const uniforms=flameCloud(root,lights)
  const obstacles=[{x:0,z:-14,hx:2.4,hz:5.9},{x:0,z:-14.72,hx:5.9,hz:5.28}]
  function update(t,night) {
    uniforms.uClock.value=t
    uniforms.uDark.value=night
    for(let i=0;i<2;i++) {
      emitters[i].intensity=(1.75+night*4.61)*(1+.032*sin(7.1*t+i)+.017*sin(16.3*t+2*i))
    }
  }
  return {update,obstacles}
}
