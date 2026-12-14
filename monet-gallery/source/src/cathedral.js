import * as THREE from 'three'
import { flight, constrain } from './rouenWalk.js'
import { choir, nave, crossing, sideTower } from './rouenStructure.js'
import { masonryShader, atmosphere } from './rouenShaders.js'
import { district } from './rouenDistrict.js'

// Rouen's west front. All silhouettes, shafts, mouldings and lancets are
// modelled in relief. Small carved details share a single indexed draw.
const pi = Math.PI, tau = 2 * pi
const { cos, sin, abs, sqrt, max, min } = Math
const stone = 0xffe4bf, chalk = 0xfff6e5, ochre = 0xe7ad84, rose = 0xf5bea5
const wood = 0x875473, iron = 0x5c5783, slate = 0x666ca1
const glass = 0x454c92, recess = 0xa48194

function mason(capacity=262144) {
  let n = 0, m = 0
  let positions = new Float32Array(capacity * 3)
  let colors = new Uint8Array(capacity * 3)
  let indices = new Uint32Array(capacity * 6)
  let tx = 0, tz = 0, sx = 0, cx = 1
  function orient(x, z, a) {
    tx = x; tz = z; sx = sin(a); cx = cos(a)
  }
  function extend(array) {
    const more = new array.constructor(capacity * (array===indices?6:3))
    more.set(array)
    return more
  }
  function vertex(x, y, z, c) {
    if (n + 4 >= capacity) {
      capacity *= 2
      positions = extend(positions)
      colors = extend(colors)
      indices = extend(indices)
    }
    const i = n++ * 3
    positions[i] = tx + x*cx + z*sx
    positions[i+1] = y
    positions[i+2] = tz + z*cx - x*sx
    colors[i] = c>>16; colors[i+1] = c>>8; colors[i+2] = c
  }
  function face(a,b,c,d) {
    indices[m++] = a; indices[m++] = b; indices[m++] = c
    if (d !== undefined) {
      indices[m++] = a; indices[m++] = c; indices[m++] = d
    }
  }
  function tri(x,y,u,v,r,s,z,c) {
    face(n,n+1,n+2)
    vertex(x,y,z,c); vertex(u,v,z,c); vertex(r,s,z,c)
  }
  function panel(a,b,c,d,color) {
    face(n,n+1,n+2,n+3)
    vertex(a[0],a[1],a[2],color);vertex(b[0],b[1],b[2],color)
    vertex(c[0],c[1],c[2],color);vertex(d[0],d[1],d[2],color)
  }
  // Section perpendicular to the shaft, including diagonal buttresses,
  // crockets, arch ribs, and individual folds in a carved stone mantle.
  function pipe(x,y,z,X,Y,Z,r,c,sides=7,top=r) {
    const dx=X-x,dy=Y-y,dz=Z-z
    const dist=sqrt(dx*dx+dy*dy+dz*dz)||1, side=sqrt(dx*dx+dz*dz)
    const ax=side>1e-7?dz/side:1,az=side>1e-7?-dx/side:0
    const bx=dy*az/dist,by=(dz*ax-dx*az)/dist,bz=-dy*ax/dist
    const k=n
    for(let i=0;i<sides;i++) {
      const a=tau*i/sides, u=cos(a),v=sin(a)
      const du=ax*u+bx*v,dv=by*v,dw=az*u+bz*v
      vertex(x+r*du,y+r*dv,z+r*dw,c);vertex(X+top*du,Y+top*dv,Z+top*dw,c)
    }
    for(let i=0;i<sides;i++) {
      const ix=k+i*2, j=k+((i+1)%sides)*2
      face(ix,ix+1,j+1,j)
    }
  }
  function orb(x,y,z,w,h,d,c,lon=8,lat=5) {
    let last=n
    for(let j=0;j<=lat;j++) {
      const a=pi*j/lat, u=sin(a), v=cos(a), start=n
      for(let i=0;i<lon;i++) {
        const theta=tau*i/lon
        vertex(x+w*u*cos(theta),y+h*v,z+d*u*sin(theta),c)
      }
      if(j>0) for(let i=0;i<lon;i++) {
        const k=(i+1)%lon
        face(last+i,last+k,start+k,start+i)
      }
      last=start
    }
  }
  function quad(x,y,z,w,h,c) {
    face(n,n+1,n+2,n+3)
    vertex(x-w/2,y-h/2,z,c); vertex(x+w/2,y-h/2,z,c)
    vertex(x+w/2,y+h/2,z,c); vertex(x-w/2,y+h/2,z,c)
  }
  function roof(x,y,w,h,c) {
    for(const s of [-1,1]) {
      face(n,n+1,n+2,n+3)
      vertex(x,y+h,.04,c); vertex(x,y+h,-7.62,c)
      vertex(x+s*w,y,-7.62,c); vertex(x+s*w,y,.04,c)
    }
  }
  function box(x,y,z,w,h,d,c) {
    const k = n
    for (const a of [z-d/2,z+d/2]) {
      vertex(x-w/2,y-h/2,a,c); vertex(x+w/2,y-h/2,a,c)
      vertex(x+w/2,y+h/2,a,c); vertex(x-w/2,y+h/2,a,c)
    }
    face(k,k+1,k+2,k+3); face(k+4,k+5,k+6,k+7)
    for(let i=0;i<4;i++) {
      const j=(i+1)%4
      face(k+i,k+j,k+4+j,k+4+i)
    }
  }
  // A triangular fillet, seen from +z. Width is measured across the ridge.
  function rib(x,y,u,v,z,w,c) {
    const len = sqrt((u-x)**2+(v-y)**2) || 1
    const dx = (v-y)*w*.5/len, dy = (x-u)*w*.5/len, k = n
    vertex(x-dx,y-dy,z,c); vertex(u-dx,v-dy,z,c)
    vertex(x+dx,y+dy,z,c); vertex(u+dx,v+dy,z,c)
    vertex(x,y,z+w*.68,c); vertex(u,v,z+w*.68,c)
    face(k,k+1,k+5,k+4); face(k+2,k+3,k+5,k+4)
  }
  function spire(x,y,z,r,h,c,sides=6,top=0) {
    const k=n
    for(let i=0;i<sides;i++){
      const a=tau*i/sides
      vertex(x+r*cos(a),y,z+r*sin(a),c)
      vertex(x+top*cos(a),y+h,z+top*sin(a),c)
    }
    for(let i=0;i<sides;i++){
      const u=k+2*i,v=k+2*((i+1)%sides)
      if(top)face(u,u+1,v+1,v)
      else face(u,u+1,v)
      if(i>0 && i<sides-1) {
        if(top)face(k+1,u+1,v+1)
        face(k,u,v)
      }
    }
  }
  function ring(x,y,z,r,w,c,steps=10) {
    for (let i=0;i<steps;i++) {
      const a=tau*i/steps, b=tau*(i+1)/steps
      rib(x+r*cos(a),y+r*sin(a),x+r*cos(b),y+r*sin(b),z,w,c)
    }
  }
  function disc(x,y,z,r,c,steps=12) {
    for (let i=0;i<steps;i++) {
      const a=tau*i/steps,b=tau*(i+1)/steps
      tri(x+r*cos(a),y+r*sin(a),x+r*cos(b),y+r*sin(b),x,y,z,c)
    }
  }
  // Two circular arcs meet in a point. y is the springline.
  function ogive(x,y,z,r,rise,w,c,infill,steps=8) {
    for (const s of [-1,1]) {
      let u=x+s*r,v=y
      for (let i=1;i<=steps;i++) {
        const a=i*pi/3/steps
        const px=x+s*r*(2*cos(a)-1),py=y+rise*sin(a)/.8660254
        if (infill) tri(x,y,u,v,px,py,z-.016,infill)
        if (w) rib(u,v,px,py,z,w,c)
        u=px; v=py
      }
    }
  }
  function foil(x,y,z,r,count=4) {
    disc(x,y,z,r,recess)
    ring(x,y,z+.02,r,.15*r,chalk,12)
    for(let i=0;i<count;i++) {
      const a=tau*i/count+pi/2
      ring(x+r*.49*cos(a),y+r*.49*sin(a),z+.03,r*.39,r*.12,stone,6)
    }
  }
  function lancet(x,y,z,w,h,fill=glass,c=stone,divided=false) {
    const r=w*.5,t=y+h-min(w*.86,h*.58)
    quad(x,(t+y)/2,z,w,t-y,fill)
    ogive(x,t,z+.016,r,y+h-t,w*.12,c,fill,5)
    for (const s of [-1,1]) rib(x+r*s,y,x+r*s,t,z,w*.12,c)
    rib(x-r,y,x+r,y,z,w*.13,c)
    if (!divided) return
    for(const sign of [-1,1]) {
      pipe(x+sign*r,y,z+.015,x+sign*r,t,z+.015,w*.055,c)
      pipe(x+sign*w*.25,y,z+.018,x+sign*w*.25,t-.2*w,z+.018,.018*w,iron,5)
      let u=x+r*sign, v=t
      for(let i=1;i<=6;i++) {
        const a=i*pi/18,px=x+sign*r*(2*cos(a)-1),py=t+(y+h-t)*sin(a)/.8660254
        pipe(u,v,z+.02,px,py,z+.02,w*.055,stone,6)
        u=px;v=py
      }
    }
    pipe(x,y,z+.022,x,t+.13*w,z+.022,w*.05,c)
    rib(x,y,x,t+.1*w,z+.035,w*.07,c)
    for (const s of [-1,1]) {
      ogive(x+s*w*.25,t-w*.23,z+.035,r*.5,w*.36,w*.07,c,null,4)
    }
    for(let v=y+.33*w;v<t-.31*w;v+=.41*w) rib(x-r,v,x+r,v,z+.022,w*.024,iron)
    ring(x,t+.34*w,z+.035,r*.32,w*.065,c)
  }
  function finial(x,y,z,w,h) {
    spire(x,y,z,w*.51,h*.89,stone)
    for (let j=0;j<5;j++) {
      const u=j*.16
      spire(x,y+h*u,z,w*(.68-.57*u),h*.075,j%2?chalk:rose,5,w*(.53-.56*u))
    }
    spire(x,y+h*.8,z,w*.16,h*.3,chalk,5)
    box(x,y+h*.94,z,w*.48,.06*h,w*.18,chalk)
  }
  function finish() {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.BufferAttribute(positions.slice(0,n*3),3))
    g.setAttribute('pigment',new THREE.BufferAttribute(colors.slice(0,n*3),3,true))
    g.setIndex(new THREE.BufferAttribute(indices.slice(0,m),1))
    return g
  }
  return {orient,box,quad,roof,tri,rib,spire,ring,disc,ogive,foil,lancet,finial,finish,panel,pipe,orb}
}

function facade(b) {
  const { box,quad,tri,rib,spire,ring,disc,ogive,foil,lancet,finial,pipe,orb,panel } = b
  function roseWindow(x,y,z,r) {
    disc(x,y,z,r,glass,48)
    for(const [d,w,c] of [[1.07,.095,stone],[1,.055,chalk],[.91,.06,rose],[.55,.033,stone],[.24,.045,chalk]]) {
      ring(x,y,z+.04,r*d,w*r,c,48)
    }
    for(let i=0;i<16;i++) {
      const a=tau*i/16, u=cos(a), v=sin(a)
      rib(x+u*r*.21,y+v*r*.21,x+u*r*.91,y+v*r*.91,z+.06,r*.033,stone)
      pipe(x+u*r*.21,y+v*r*.21,z+.082,x+u*r*.91,y+v*r*.91,z+.082,.079,stone)
      for(let j=0;j<6;j++){
        const d=.22+j*.118,h=d+.118,q=a+pi/8
        const pal=[0x6871a0,0x6b5388,0x854e7a,0x4984aa,0x6f72a8]
        panel([x+d*r*u,y+d*r*v,z+.01],[x+h*r*u,y+h*r*v,z+.01],
          [x+h*r*cos(q),y+h*r*sin(q),z+.01],[x+d*r*cos(q),y+d*r*sin(q),z+.01],
          pal[(i+j*3)%5])
        pipe(x+h*r*u,y+h*r*v,z+.019,x+h*r*cos(q),y+h*r*sin(q),z+.019,.029,iron,5)
      }
      const ang=a+tau/32
      for(const [d,scale] of [[.73,.134],[.438,.078]]) {
        const px=x+r*d*cos(ang),py=y+r*d*sin(ang)
        disc(px,py,z+.03,r*scale,[0x965b98,0x6874b6,0x6b99c1,0xad6388][i%4])
        ring(px,py,z+.072,r*scale,r*.032,chalk)
        if(d>.6) ring(px,py,z+.08,r*scale*.5,r*.026,rose,6)
        if(d>.6) for(let k=0;k<6;k++){
          const t=k*pi/3
          pipe(px+cos(t)*r*scale*.51,py+sin(t)*r*scale*.51,z+.079,px+cos(t)*r*scale,
            py+sin(t)*r*scale,z+.079,.046,stone,5)
        }
      }
    }
    foil(x,y,z+.1,r*.214,6)
  }
  function gable(x,y,z,r,h) {
    tri(x-r,y,x+r,y,x,y+h,z,stone)
    tri(x-r*.84,y,x+r*.84,y,x,y+h*.87,z+.04,recess)
    for(const s of [-1,1]) {
      rib(x+s*r,y,x,y+h,z+.02,r*.105,chalk)
      rib(x+s*.91*r,y,x,y+h*.91,z+.08,r*.045,ochre)
      for(let i=0;i<12;i++){
        const f=i/12, px=x+s*r*(1-f),py=y+h*f
        spire(px,py,z+.09,r*.052,h*.062,stone,4)
      }
    }
    finial(x,y+h-.27,z+.09,r*.16,r*.48)
    foil(x,y+h*.455,z+.16,r*.234,5)
    for (let i=-3;i<=3;i++) {
      const w=r*.174, h1=h*(.24-.02*abs(i))
      lancet(x+i*w,y,z+.1,w,h1,wood,stone)
    }
  }
  function saint(x,y,z,w,h) {
    const slant=sin(x*3.13)*.12
    spire(x,y,z,.58*w,h*.06,rose,8,w*.69)
    spire(x,y+h*.06,z,.72*w,h*.04,chalk,8,w*.62)
    spire(x,y+h*.1,z,.52*w,h*.54,stone,12,w*.37)
    orb(x,y+h*.637,z,.46*w,.15*h,.39*w,stone)
    orb(x,y+h*.838,z,.26*w,.116*h,.31*w,ochre)
    orb(x+w*slant,y+h*.852,z+w*.185,.195*w,.081*h,.22*w,stone)
    orb(x+w*slant,y+h*.844,z+w*.401,.048*w,.022*h,.069*w,stone,7,5)
    spire(x,y+h*.91,z,.281*w,h*.072,stone,8,.109*w)
    for(let i=-4;i<=4;i++) {
      const s=i/4,a=s*1.45
      pipe(x+sin(a)*w*.48,y+h*.12,z+cos(a)*w*.493,
        x+w*(sin(a)*.31+.087),y+h*(.583-.07*abs(s)),z+cos(a)*w*.32,
        w*.061,i%2?stone:chalk,5,w*.037)
    }
    for(const d of [-1,1]) {
      pipe(x+d*w*.38,y+h*.71,z,x+d*w*.519,y+h*.535,z+.21*w,w*.17,stone,7)
      pipe(x+d*w*.519,y+h*.535,z+.21*w,x+d*.055*w,y+h*(.61+d*.03),z+.49*w,w*.17,chalk,7,w*.106)
      orb(x+d*.075*w,y+h*(.611+d*.03),z+.49*w,.08*w,.038*h,.087*w,rose,6,4)
      orb(x+d*.21*w,y+h*.126,z+w*.39,.153*w,.028*h,.239*w,stone,6,4)
    }
    if(w>.47 && h>2.47 && y<4) {
      const cx=x+w*slant,cy=y+h*.852,cz=z+w*.185
      // Eye sockets, divided curls, draping sleeves and a jewelled clasp.
      for(const d of [-1,1]) {
        orb(cx+d*.084*w,cy+.005*h,cz+.193*w,.052*w,.0082*h,.024*w,0x927081)
        pipe(cx+d*.027*w,cy+.022*h,cz+.213*w,cx+d*.14*w,cy+.023*h,cz+.153*w,.022*w,rose)
        for(let j=0;j<5;j++) {
          const off=.18+.035*sin(j*2+x)
          orb(cx+d*off*w,cy+(.05-.029*j)*h,cz+.08*w,w*.063,.027*h,w*.086,ochre,7,4)
        }
        for(let k=0;k<5;k++) {
          const u=.344+.024*k
          pipe(x+d*.389*w,y+h*.706,z+w*.14,x+d*u*w,y+h*(.46-.061*k),z+w*.394,
            w*.057,k%2?rose:stone,7,w*.032)
        }
        for(let j=0;j<7;j++) {
          const f=j/7,g=(j+1)/7
          pipe(x+d*w*.41*f,y+h*(.676+.073*f*f),z+w*(.404-.18*f*f),
            x+d*w*.41*g,y+h*(.676+.073*g*g),z+w*(.404-.18*g*g),w*.043,chalk)
        }
      }
      const hood=sin(x*9.24)>.2
      orb(cx,cy-.029*h,cz+.198*w,w*.071,.006*h,w*.025,rose)
      if(hood) {
        pipe(cx,cy-.038*h,cz+.148*w,cx-w*.021,cy-.118*h,cz+.197*w,w*.142,ochre,9,w*.012)
      } else {
        ring(cx,cy,z-.054*w,.397*w,.078*w,ochre,18)
      }
      orb(x,y+.676*h,z+w*.433,.093*w,.017*h,w*.046,ochre)
      if(sin(x*3.4)>.1){
        box(x-.119*w,y+h*.6,z+.514*w,.34*w,.13*h,w*.109,rose)
        box(x-.119*w,y+h*.6,z+.582*w,.283*w,.109*h,w*.026,stone)
        box(x-.119*w,y+h*.6,z+.599*w,.033*w,.077*h,w*.016,ochre)
        box(x-.119*w,y+h*.615,z+.599*w,.168*w,.008*h,w*.016,ochre)
      } else pipe(x+.252*w,y+.298*h,z+.552*w,x+.221*w,y+.754*h,z+.46*w,.027*w,ochre)
      for(let j=0;j<7;j++){
        const t=j/6
        pipe(x-.38*w,y+h*(.43-.037*t),z+.327*w,x+w*.29,y+h*(.569-.079*t),z+.428*w,
          w*.039,j%2?rose:stone,5)
      }
    }
    spire(x,y+h*1.03,z,.72*w,h*.18,stone,8)
    for(let j=0;j<5;j++) spire(x+.62*w*cos(j*pi/4),y+h*.99,z+.62*w*sin(j*pi/4),.141*w,h*.14,chalk,5)
  }
  function portal(x,z,r) {
    // Gradually recessed archivolts and the carved tympanum.
    const y=.51, h=r*1.24
    if(x) quad(x,y+h/2,z+.01,r*1.28,h,wood)
    ogive(x,y+h,z+.04,r*.64,r*.97,r*.05,stone,wood)
    for(let i=0;i<8;i++) {
      const s=.65+i*.05, depth=z+.08+i*.178
      ogive(x,y+h,depth,r*s,r*s*1.51,r*.063,i%2?stone:ochre, i===0?recess:null,13)
      for(const d of [-1,1]) {
        const px=x+r*s*d
        rib(px,y,px,y+h,depth,r*.063,i%2?stone:rose)
        pipe(px,y,depth,px,y+h,depth,r*.034,i%2?stone:rose,10)
        for(const f of [.07,.116,.19,.922,.976]) spire(px,y+h*f,depth,r*.045,.146,stone,9,r*.038)
        let lastX=px,lastY=y+h
        for(let j=1;j<=18;j++){
          const a=pi/3*j/18
          const nx=x+d*r*s*(2*cos(a)-1),ny=y+h+r*s*1.744*sin(a)
          pipe(lastX,lastY,depth,nx,ny,depth,r*.033,i%2?chalk:stone,7)
          lastX=nx;lastY=ny
        }
        if (i<7) {
          const rx=r*(s+.05)
          quad(x+d*(r*s+rx)/2,y+h/2,depth-.01,rx-r*s+.015,h,recess)
          // Splayed inner surfaces connect each pair of deep chamfers.
          for(let j=0;j<=13;j++){
            const a=pi/3*j/13
            const q=2*cos(a)-1, l=1.744*sin(a)
            if(j>0 && i%2===0) spire(x+d*r*s*q,y+h+r*s*l,depth+.037,.025*r,.078*r,chalk,4)
          }
        }
      }
    }
    // Full-depth tapered jambs are hidden in front view until the viewer moves.
    for (const d of [-1,1]) {
      for(let i=0;i<7;i++) {
        const s=.65+i*.05
        box(x+d*r*(s+.026),y+h/2,z+.14+i*.178,r*.052,h,.23,recess)
        ogive(x,y+h,z+.09+i*.178,r*(s+.027),r*(s+.027)*1.51,r*.058,recess,null,14)
      }
      for(let i=0;i<3;i++) {
        const u=x+d*r*(.704+i*.099)
        saint(u,y+h*.21,z+.642+i*.36,r*.129,h*.58)
      }
      if(x) for(let i=0;i<2;i++) {
        const w=r*.245, u=x+d*r*(.177+i*.28)
        for(let j=0;j<3;j++) {
          const py=y+h*(.1+j*.29)
          box(u,py+.102*h,z+.035,w,.26*h,.04,iron)
          lancet(u,py,z+.061,.84*w,.225*h,wood,ochre)
        }
      }
    }
    if(x) box(x,y+h/2,z+.23,.093*r,h,.39,stone)
    box(x,y+h,z+.22,1.35*r,.057*r,.38,stone)
    if(x) saint(x,y+.21*h,z+.47,r*.11,h*.66)
    for(let k=0;k<3;k++) {
      const count=9-2*k, yy=y+h+r*(.05+k*.195)
      for(let j=0;j<count;j++) {
        const px=x+r*(j-(count-1)/2)*.114
        spire(px,yy,z+.125,.056*r,.135*r,j%2?rose:stone,5,.034*r)
        spire(px,yy+.13*r,z+.125,.034*r,.058*r,stone,5)
      }
      rib(x-r*(count*.057),yy,x+r*(count*.057),yy,z+.162,r*.041,stone)
    }
    for (const d of [-1,1]) {
      const px=x+d*r
      box(px,y+h/2,z+1.18,r*.17,h,.55,stone)
      for(const f of [.07,.16,.9,1]) box(px,y+h*f,z+1.22,r*.212,r*.089,.65,rose)
      finial(px,y+h,z+1.21,r*.15,h*.47)
    }
    gable(x,y+h+r*.46,z+.49,r*.96,r*1.93)
    // Bring the outermost projecting archivolts in front of the gable.
    ogive(x,y+h,z+1.46,r*1.024,r*1.55,r*.072,chalk,null,18)
  }
  function buttress(x,top,z,width) {
    const n = top>37?4:3
    const h=top/n
    box(x,top/2,z-.83,width,top,1.7,stone)
    for(let i=0;i<n;i++) {
      const y=i*h, w=width*(1-.1*i)
      for (const s of [-1,1]) {
        box(x+w*s*.367,y+h*.5,z+.13,w*.18,h,.55,stone)
        rib(x+w*s*.367,y,x+w*s*.367,y+h,z+.4,w*.158,chalk)
      }
      lancet(x,y+h*.19,z+.07,w*.56,h*.66,recess,stone)
      saint(x,y+.23*h,z+.34,w*.32,min(h*.45,w*2.42))
      for(const f of [.09,.96]) box(x,y+f*h,z+.19,w*1.06,.32,.84,rose)
      for(const s of [-1,1]) finial(x+s*w*.44,y+h*.89,z+.21,w*.36,2.33)
    }
    finial(x,top,z,width*.81,5.3)
  }

  box(0,19.925,-3,6.6,25.75,6,stone)
  for(const s of [-1,1]) {
    box(9.2*s,16.4,-3,11.8,32.8,6,stone)
    // Open oak doors with coffered field panels and bronze strap hinges.
    b.orient(3.21*s,-1.36,-s*pi*.5)
    box(0,3.68,0,3.21,6.35,.19,wood)
    for(let j=0;j<4;j++)for(let i=0;i<2;i++) {
      const u=(i-.5)*1.49,y=1.36+j*1.52
      box(u,y,.132,1.32,1.39,.095,iron)
      box(u,y,.19,1.15,1.23,.07,wood)
      foil(u,y,.229,.432)
    }
    for(const v of [.62,2.11,5.19,6.76]){
      box(0,v,.179,3.25,.122,.07,iron)
      for(let k=-4;k<=4;k++)orb(k*.33,v,.223,.039,.04,.035,ochre,6,4)
    }
    ring(s,1.78,.316,.144,.052,ochre,12)
    b.orient(0,0,0)
  }
  for (const s of [-1,1]) {
    const x=10.35*s
    portal(x,.04,3.68)
    for(let i=-2;i<=2;i++) {
      lancet(x+i*1.51,13.25,.08,1.45,9.4,i%2?recess:slate,stone,true)
      gable(x+i*1.51,21.56,.4,.74,2.1)
      finial(x+i*1.51-.72,21,.47,.44,3.68)
    }
    for(let i=-1;i<=1;i++) lancet(x+i*2.49,24.52,.17,2.24,5.88,slate,stone,true)
    buttress(6.21*s,34,1.87,1.41)
    buttress(14.51*s,36,2.06,1.58)
  }
  for(let i=-4;i<=4;i++) lancet(i*1.2,9,.04,1.15,10.6,slate,stone,true)
  roseWindow(0,24.31,.27,4.99)
  for(const s of [-1,1]) {
    for(const h of [19.85,28.43]) foil(4.58*s,h,.29,.81)
    for (const y of [23.98,31.52,32.86]) box(10.34*s,y,.3,8.36,.35,.76,stone)
  }
  portal(0,.22,5.34)
  for(let i=-14;i<=14;i++) {
    lancet(i*.98,30.18,.31,.96,2.22,recess,stone)
    if(i%2===0) finial(i*.98,32.9,.13,.52,2.2)
    foil(i*.98,33.23,.26,.45)
  }
  for(const y of [29.97,32.66,33.76]) box(0,y,.3,30,.22,.86,stone)
  b.orient(0,-6.05,pi)
  roseWindow(0,18.4,.035,4.38)
  b.orient(0,0,0)
  for (const s of [-1,1]) {
    const x=s*20.46, north=s<0, height=north?38:42.6, stage=height/3
    box(x,height/2,-3.88,10.6,height,9.5,stone)
    for(let j=0;j<3;j++) {
      const y=j*stage, count=north?3:2
      for(let i=0;i<count;i++) {
        const w=8.29/count,u=x+w*(i-(count-1)/2)
        lancet(u,y+stage*.165,1.02,w*.87,stage*.702,j?glass:slate,stone,true)
        gable(u,y+stage*.663,1.22,w*.46,stage*.273)
        finial(u-w*.48,y+stage*.73,1.28,.56,3.55)
      }
      for(let i=-4;i<=4;i++) foil(x+i*1.04,y+stage-.65,1.11,.48)
      for(const v of [y+stage-.15,y+stage-1.25]) box(x,v,1.01,10.9,.24,1.04,stone)
      if(j===0) for(const side of [-1,1]) buttress(x+side*4.49,height,1.97,1.24)
    }
    sideTower(b,x,height,north)
  }
  for(let i=0;i<5;i++) box(0,.051+i*.103,1,51.5-i*.41,.103,6.88-i*.68,stone)
  box(0,.247,-3.12,6.65,.529,6.34,stone)
  for(let z=-.21;z> -6;z-=1.41) {
    for(const s of [-1,1]){
      spire(3.17*s,.5,z,.23,4.09,stone,9,.21)
      spire(3.17*s,4.44,z,.36,.21,rose,8,.4)
    }
    for (const d of [-1,1]) {
      let u=d*3.15, v=4.65
      for(let j=1;j<=12;j++){
        const a=j*pi/36, px=d*3.15*(2*cos(a)-1),py=4.65+2.23*sin(a)/.866
        const endZ=max(-6.11,z-1.415)
        panel([u,v,z],[px,py,z],[px,py,endZ],[u,v,endZ],j%2?stone:0xe3c5a7)
        pipe(u,v,z,px,py,z,.164,stone,8)
        if(z> -1) panel([u,v,z],[px,py,z],[px,7.08,z],[u,7.08,z],rose)
        u=px;v=py
      }
    }
  }
}


function houses(b) {
  const {box,quad,tri,rib,orient,roof,spire,pipe,orb,panel} = b
  let seed=1894
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function row(x,z,rotation) {
    orient(x,z,rotation)
    for(let i=-4;i<=4;i++) {
      const px=i*7.16, h=12.4+sin(i*48+rotation*2)*1.71+(rand()-.5)*2.1
      const c=[0xe2c1ac,0xf2d8b4,0xefc6ae,0xe6ac9a,0xeedbae][(i+5)%5]
      const timber=i%3===0, frame=timber?wood:stone, awning=[0xd57858,0x588e91,0xe9ab66][(i+6)%3]
      box(px,h/2,-3.85,7.17,h,7.65,c)
      for(let j=0;j<4;j++) {
        const sy=h*(1+j)/4
        box(px,sy,.09,7.22,.2,.35,frame)
        for(let k=-1;k<=1;k++) {
          const u=px+k*2.17,y=sy-h*.126,w=j===0?1.69:1.23, v=h*.165
          if(timber) {
            box(u-1.01,y,.08,.16,h/4,.14,wood)
            if(k===1) box(u+1.01,y,.08,.16,h/4,.14,wood)
          }
          if (j===0) {
            box(u,y-.24,.06,w,v+.49,.22,k===0?wood:slate)
            box(u,y+.83,.48,2.19,.32,1.17,awning)
            for(let f=-2;f<=2;f++) box(u+f*.43,y+.83,1.07,.19,.32,.05,stone)
            for(let f=-1;f<=1;f++) {
              box(u+f*.67,y-.08,.22,.084,v+.37,.15,rose)
              if(f!==0) box(u,y+f*.79,.21,w,.086,.15,rose)
            }
          } else {
            box(u,y,0,w,v,.16,rand()<.17?0xffc26d:slate)
            for(const s of [-1,1]) box(u+s*w*.5,y,.11,.106,v,.15,frame)
            box(u,y,.13,.074,v,.15,c)
            box(u,y,.12,w,.074,.14,c)
            box(u,y-v*.5,.16,w+.34,.111,.32,stone)
            if (j===1 || (j===2 && rand()<.28)) {
              box(u,y-v*.5+.11,.38,w+.11,.24,.33,wood)
              for(let f=0;f<21;f++) {
                const py=y-v*.5+.26+rand()*.21, q=u+(rand()-.5)*w
                const petals=[0xc84859,0xee8479,0xf5b983,0x749866,0x798a61],t=.41+rand()*.21
                pipe(q,y-v*.5+.175,.44,q,py,t,.022,0x628567,4)
                if(f%5>2){
                  orb(q,py,t,.118,.058,.087,petals[f%5],5,3)
                } else {
                  orb(q,py,t+.042,.042,.038,.036,0xffcb73,5,3)
                  for(let a=0;a<5;a++){
                    const x=cos(a*tau/5),v=sin(a*tau/5)
                    const root=[q+.018*x,py+.018*v,t+.03],tip=[q+.106*x,py+.106*v,t+.066]
                    const left=[q+.072*x+.044*v,py+.072*v-.044*x,t+.025]
                    const right=[q+.072*x-.044*v,py+.072*v+.044*x,t+.031]
                    panel(root,left,tip,right,petals[f%5])
                  }
                }
              }
            }
          }
        }
      }
      const peak=h+4.32
      roof(px,h,3.62,4.32,slate)
      tri(px-3.58,h,px+3.58,h,px,peak,0,timber?c:slate)
      tri(px-3.58,h,px+3.58,h,px,peak,-7.61,c)
      for(let j=0;j<4;j++) {
        const y=h*(j+.5)/4
        box(px,h*(j+1)/4,-7.69,7.17,.16,.32,frame)
        for(const k of [-1,0,1]) {
          box(px+k*2.07,y,-7.725,1.21,h*.163,.22,slate)
          box(px+k*2.07,y,-7.87,.088,h*.164,.099,c)
        }
      }
      for(const s of [-1,1]){
        rib(px+s*3.66,h,px,peak,.17,.275,frame)
        if (timber) rib(px+s*.2,h,px+s*1.86,h+2.1,.13,.13,wood)
      }
      box(px,h+.93,0,1.3,1.7,.12,iron)
      box(px+2.29,h+1.55,-1.3,.8,4.77,.92,ochre)
      box(px+2.29,h+3.92,-1.3,1.05,.18,1.06,rose)
    }
    // Plane trees and fluted stone tubs at the outer edge of the square.
    for(const p of [-19,-9.5,0,9.5,19]) {
      if (rotation===pi && p===0) continue
      const h=4.1+rand()*1.42
      spire(p,0,2.8,.59,.66,ochre,9,.73)
      spire(p,.61,2.8,.79,.15,stone,9,.79)
      spire(p,.74,2.8,.19,h,wood,6,.083)
      spire(p,.75,2.8,.69,.031,0x745245,12,.69)
      for(let j=0;j<16;j++) {
        const a=tau*j/16
        pipe(p+.591*cos(a),.03,2.8+.591*sin(a),p+.71*cos(a),.61,2.8+.71*sin(a),.047,stone,5)
      }
      for(let j=0;j<16;j++) {
        const angle=j*2.399, distance=sqrt(j/16)*1.88
        const ux=p+distance*cos(angle), uz=2.8+distance*sin(angle), uy=h+2.71-1.28*distance+rand()*.96
        const stemX=p+cos(angle)*.66, stemZ=2.8+sin(angle)*.66
        pipe(p,h*(.39+.024*j),2.8,stemX,uy-1.16,stemZ,.083,wood,7,.067)
        pipe(stemX,uy-1.16,stemZ,ux,uy-.4,uz,.073,wood,6,.026)
        orb(ux,uy,uz,.64,.65,.61,0x557b56,7,5)
        for(let f=0;f<9;f++) {
          const angle=f*2.399+j, level=(f-4)/4
          const d=.594*sqrt(1-level*level),x=ux+cos(angle)*d,z=uz+sin(angle)*d
          const y=uy+.57*level
          pipe(ux,uy-.41,uz,x,y,z,.038,wood,5,.016)
          orb(x,y,z,.396,.351,.423,0x557b56,6,4)
        }
        for(let f=0;f<124;f++) {
          const a=rand()*tau, v=rand()*2-1, r=sqrt(1-v*v)*(.77+rand()*.58), dy=v*1.16
          const x=ux+cos(a)*r,y=uy+dy,z=uz+r*sin(a)
          const w=rand()*.158+.091, lean=rand()-.75
          const greens=[0x36596c,0x557658,0x709776,0x919b55,0xc6bd68,0xe8ce7a]
          const col=greens[Math.floor(rand()*3+(dy>0?2:0)+(j<9?1:0))]
          const dx=cos(a)*w,dz=sin(a)*w
          const A=[x-dx,y,z-dz],C=[x+dx,y+lean*w,z+dz],M=[x,y+.041,z]
          panel(A,[x-dz*.45,y-w*.43,z+dx*.45],C,M,col)
          panel(A,[x+dz*.45,y+w*.39,z-dx*.45],C,M,col)
        }
      }
    }
  }
  row(0,52,pi); row(-29,26,pi*.5); row(29,26,-pi*.5)
  orient(0,0,0)
  box(0,-.102,-20,790,.2,790,stone)
}
 
// Height field of the sculpted stone. March along the current sunlight
// vector in the shader for soft changing contact shadows at any time of day.
function reliefMap(list,top=false) {
  const N=top?768:1024, scale=N/(top?192:64)
  const pixels=new Uint8Array(N*N)
  for(const geo of list) {
  const p=geo.attributes.position.array, f=geo.index.array
  const off=top?96:32, base=top?116:1, u=top?2:1, v=top?1:2
  for(let i=0;i<f.length;i+=3) {
    const ia=3*f[i], ib=3*f[i+1], ic=3*f[i+2]
    const ax=(p[ia]+off)*scale, ay=(p[ia+u]+base)*scale, az=p[ia+v]
    const bx=(p[ib]+off)*scale, by=(p[ib+u]+base)*scale, bz=p[ib+v]
    const cx=(p[ic]+off)*scale, cy=(p[ic+u]+base)*scale, cz=p[ic+v]
    const dx=bx-ax, dy=by-ay, ex=cx-ax, ey=cy-ay, det=dx*ey-dy*ex
    if(abs(det)<1e-4 || max(az,bz,cz)<0) continue
    const x0=max(0,Math.ceil(min(ax,bx,cx))), x1=min(N-1,Math.floor(max(ax,bx,cx)))
    const y0=max(0,Math.ceil(min(ay,by,cy))), y1=min(N-1,Math.floor(max(ay,by,cy)))
    for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) {
      const u=((x-ax)*ey-(y-ay)*ex)/det, v=((y-ay)*dx-(x-ax)*dy)/det
      if (u>=0 && v>=0 && u+v<=1) {
        const z=(az+(bz-az)*u+(cz-az)*v)*(top?3.1875:51)
        const j=y*N+x
        if(z>pixels[j]) pixels[j]=min(255,z)
      }
    }
  }
  }
  const tex=new THREE.DataTexture(pixels,N,N,THREE.RedFormat)
  tex.magFilter=tex.minFilter=THREE.LinearFilter
  tex.needsUpdate=true
  return tex
}

// Small groups of swifts wheel in front of the transept. Wings close on
// each turn and stretch into a glide during the longer straight passes.
function swifts(uniforms) {
  const shape=[]
  for(let i=0;i<15;i++) for(const s of [-1,1]) {
    const edge=.34*s, tip=.56*s
    shape.push(0,0,.09,i, edge,.03,.05,i, 0,.02,-.11,i,
      edge,.03,.05,i, tip,-.03,-.1,i, 0,.02,-.11,i,
      s*.03,0,.145,i, 0,.02,-.11,i, s*.1,0,-.27,i)
  }
  const g=new THREE.BufferGeometry()
  const data=new THREE.InterleavedBuffer(new Float32Array(shape),4)
  g.setAttribute('position',new THREE.InterleavedBufferAttribute(data,3,0))
  g.setAttribute('bird',new THREE.InterleavedBufferAttribute(data,1,3))
  const flock=new THREE.Mesh(g,new THREE.ShaderMaterial({
    uniforms,side:THREE.DoubleSide,
    vertexShader:`
      attribute float bird;
      uniform float elapsed;
      void main(){
        float phase=bird*.097+floor(bird/5.)*1.66;
        float angle=.302*elapsed+phase+.077*sin(bird*81.);
        float arc=14.37+1.9*cos(bird*51.);
        vec3 center=vec3(arc*cos(angle),15.51+5.3*sin(2.*angle)+2.31*cos(bird*34.),17.+10.*sin(angle));
        vec3 v=position;
        float flap=sin(elapsed*13.71+bird*23.2)*max(.0,cos(1.7*elapsed+bird*.62));
        v.y+=abs(v.x)*(.36+.76*flap)+v.x*.52;
        v.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*v.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(center+v*.71,1.);
      }
    `,
    fragmentShader:`
      void main(){
        gl_FragColor=vec4(.048,.051,.121,1.);
        #include <colorspace_fragment>
      }
    `
  }))
  flock.frustumCulled=false
  return flock
}

// Candle haloes, and dust suspended only in the shafts crossing the nave.
// The motes depth-test against each shaft, jamb and window moulding.
function candlelight(geo,uniforms) {
  const data=[],p=geo.attributes.position.array, c=geo.attributes.pigment.array
  let last=-1
  for(let i=0;i<c.length;i+=3){
    if(c[i]===1 && c[i+2]===3){
      if(last!==i-3) data.push(p[i],p[i+1]-.07,p[i+2],1)
      last=i
    }
  }
  let seed=1893
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<1100;i++) data.push((rand()-.5)*21,1+rand()*10,-7-57*rand(),0)
  const buffer=new THREE.InterleavedBuffer(new Float32Array(data),4)
  const g=new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.InterleavedBufferAttribute(buffer,3,0))
  g.setAttribute('candle',new THREE.InterleavedBufferAttribute(buffer,1,3))
  const light=new THREE.Points(g,new THREE.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`
      uniform float elapsed,day;
      attribute float candle;
      varying float strength,kind;
      void main(){
        vec3 p=position;
        float phi=position.x*31.73+position.y*12.87+elapsed;
        kind=candle;
        if(candle<.5){
          p+=vec3(.24*sin(phi*.46),.28*cos(phi*.63),.12*cos(phi*.58));
        }
        vec4 view=modelViewMatrix*vec4(p,1.);
        float dist=max(1.,-view.z);
        float fade=1.-smoothstep(23.,55.,dist);
        strength=(.16+.11*sin(phi*1.37))*fade*(1.-candle)+(.42+.06*cos(phi*4.))*candle;
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(mix(7.,363.,candle)/dist,1.4,72.);
      }`,
    fragmentShader:`
      varying float strength,kind;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        float light=pow(max(0.,1.-r),1.25+1.7*kind);
        gl_FragColor=vec4(1.,.67-.31*kind,.39-.31*kind,strength*light);
      }`
  }))
  return light
}

export function cathedral() {
  const scene = new THREE.Scene()
  const uniforms={day:{value:1.2},elapsed:{value:0}}
  function build(fn,capacity) {
    const b=mason(capacity)
    fn(b)
    return b.finish()
  }
  const front=build(facade,307200), body=build(crossing,156000), east=build(choir,24000)
  const town=build(houses,454000), lanes=build(district,108000)
  const interior=build(nave,128000)
  const material = new THREE.ShaderMaterial({
    uniforms:{...uniforms,relief:{value:reliefMap([front])},heights:{value:reliefMap([front,body,east,town,lanes],true)}},
    side:THREE.DoubleSide,
    vertexShader:`
      attribute vec3 pigment;
      varying vec3 vPos,vPigment;
      void main(){
        vPos=position; vPigment=pigment;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:masonryShader
  })
  const surfaces=[front,body,east,town,lanes,interior].map((geo,i)=>{
    const mesh=new THREE.Mesh(geo,material)
    mesh.name=['Façade occidentale','Flèche et transept','Chevet','Place','Rouen','Nef'][i]
    scene.add(mesh)
    return mesh
  })
  const sparks=candlelight(interior,uniforms), flock=swifts(uniforms)
  const frustum=new THREE.Frustum(), viewClip=new THREE.Matrix4()
  const west=new THREE.Box3(new THREE.Vector3(-14,0,-6.71),new THREE.Vector3(14,25,1))
  const doorway=new THREE.Box3(new THREE.Vector3(-3.5,0,-6.65),new THREE.Vector3(3.5,7.2,.22))
  scene.add(flock,sparks)
  const sky=new THREE.Mesh(new THREE.SphereGeometry(110,24,16),new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,uniforms,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;
      }`,
    fragmentShader:`
      varying vec3 ray;
      ${atmosphere}
      void main(){
        vec3 d=normalize(ray);
        vec3 zenith=blendHour(vec3(.42,.54,.805),vec3(.22,.54,.86),vec3(.49,.59,.826),vec3(.263,.258,.545));
        vec3 sky=mix(haze(),zenith,smoothstep(-.15,.68,d.y));
        vec2 uv=d.xz/(max(.0,d.y)+.21)*vec2(3.,7.)+.016*elapsed;
        float vapor=.65*noise(uv)+.24*noise(uv*2.88)+.11*noise(uv*6.12);
        sky=mix(sky,haze(),smoothstep(.42,.88,vapor)*.63);
        sky+=smoothstep(-.12,.25,d.y)*(.5-vapor)*vec3(.084,.046,-.032);
        gl_FragColor=vec4(pow(sky,vec3(2.18)),1.);
        #include <colorspace_fragment>
      }`
  }))
  sky.frustumCulled=false
  scene.add(sky)
  return {
    scene, spawn:{x:-1.6,y:1.62,z:33.9,yaw:0,pitch:.402}, fov:55,
    constrain,flight,
    update(t,day,camera){
      uniforms.day.value=day
      uniforms.elapsed.value=t
      sky.position.copy(camera.position)
      const p=camera.position
      const inside=p.z< -6.77 && p.z> -58 && Math.abs(p.x)<11.5 && p.y<16.6
      // Only the western portal can reveal the square from inside. Avoid
      // submitting the entire town when looking up the nave.
      if(inside){
        camera.updateMatrixWorld(true)
        frustum.setFromProjectionMatrix(viewClip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
      }
      surfaces[0].visible=!inside || frustum.intersectsBox(west)
      surfaces[3].visible=!inside || frustum.intersectsBox(doorway)
      flock.visible=surfaces[3].visible
      surfaces[5].visible=inside || (p.z>=-6.77 && p.y<10+Math.max(0,p.z) && Math.abs(p.x)<32)
      sparks.visible=surfaces[5].visible
      surfaces[2].visible=!inside && (p.y>14 || p.z< -4 || Math.abs(p.x)>21)
      surfaces[1].visible=!inside
      surfaces[4].visible=!inside
    }
  }
}

