import {furnishings} from './giverny-buildings.js'
import {flowerBeds,visitors} from './giverny-botany.js'
import * as THREE from 'three'

const {sin,cos,abs,PI,max,min,sqrt,hypot} = Math
const TAU = PI * 2
const clip = (x,a,b) => max(a,min(b,x))
const deck = x => .32 + 1.16 * max(0,1 - x*x/31.36)
const atBridge = z => abs(z+2.4) < .69

// Paths are a union of walkable surfaces. Project onto the closest edge only
// when leaving the union, so the jetty and flowers never snag the visitor.
const pathX = z => 1.22*sin((-11.5-z)*.81)
const seats=[[7.61,1.31,-1.89],[-6.36,-7.9,1.03],[3.83,-19.7,-.43]]
const onJetty = (x,z) => abs(x)<1.13 && z>4.52 && z<8.32 ||
  abs(z+6.3)<.96 && abs(x)>2.73 && abs(x)<5.82
function clearSeat(x,z) {
  for(const [cx,cz,angle] of seats) {
    const c=cos(angle),s=sin(angle)
    let u=(x-cx)*c-(z-cz)*s, v=(x-cx)*s+(z-cz)*c
    if(abs(u)<1.21 && abs(v)<.62) {
      if(1.21-abs(u)<.62-abs(v))u=u>0?1.21:-1.21
      else v=v>0?.62:-.62
      x=cx+c*u+s*v
      z=cz-s*u+c*v
    }
  }
  return {x,z}
}

function constrain(x,z) {
  let nearest=Infinity,outX=x,outZ=z
  function tryXZ(cx,cz){
    const d=(x-cx)**2+(z-cz)**2
    if(d<nearest){nearest=d;outX=cx;outZ=cz}
  }
  const r=hypot(x/5.64,(z+1.5)/9.22), R=hypot(x/8.25,(z+1.5)/11.9)
  const scale=R>1 ? R : min(1,max(.00001,r))
  let sx=x/scale, sz=(z+1.5)/scale-1.5
  if(abs(sz+2.4)<2.5) {
    const side=clip((2.5-abs(sz+2.4))/.98,0,1)
    sx=(sx<0?-1:1)*max(abs(sx),5.12+.79*side)
  }
  tryXZ(sx,sz)
  tryXZ(clip(x,-6.32,6.32),clip(z,-3.06,-1.74))
  tryXZ(clip(x,-.83,.83),clip(z,4.89,8.43))
  tryXZ((x<0?-1:1)*clip(abs(x),3.01,6.45),clip(z,-6.91,-5.69))
  const north=clip(z,-19.75,-11.23),center=pathX(north)
  tryXZ(clip(x,center-1.04,center+1.04),north)
  tryXZ(clip(x,-4.18,4.18),clip(z,-20.34,-18.93))
  const p=clearSeat(outX,outZ)
  p.y=1.54+(atBridge(p.z)?deck(p.x):onJetty(p.x,p.z) ? .365 : .32)
  return p
}

// Flying keeps the eye over the water, rather than under the planks. Rails
// are solid until the visitor rises above their caps, including from the ends.
function fly(x,y,z,old,trunks) {
  const outer=max(1,hypot(x/8.24,(z+1.5)/11.86))
  if(outer>1) {
    const u=x/outer,v=(z+1.5)/outer-1.5
    const b=clip(z,-20.4,-11.2),a=clip(x,pathX(b)-1.05,pathX(b)+1.05)
    const q=clip(x,-4.17,4.17),r=clip(z,-20.4,-18.96)
    if(hypot(q-x,r-z)<min(hypot(u-x,v-z),hypot(a-x,b-z))){x=q;z=r}
    else if(hypot(u-x,v-z)<hypot(a-x,b-z)){x=u;z=v}
    else { x=a; z=b }
  }
  const shore=hypot(x/5.21,(z+1.5)/8.71)
  const floor=.43+clip((shore-.794)*6,0,.43)
  const d=abs(z+2.4)
  const bridgeHeight=(deck(x)+.44)*clip((2.45-d)/1.32,0,1)
  y=clip(y,max(floor,bridgeHeight,onJetty(x,z) ? .81 : 0),7.5-clip((shore-.44)*8.1,0,4.32))
  if(d<1.36 && d>.64 && abs(x)<5.89 && y<deck(x)+1.49) {
    if(old && abs(old.x)>=5.89)x=Math.sign(old.x)*5.89
    else if(old && abs(old.z+2.4)<=.645) z=-2.4+Math.sign(z+2.4)*.64
    else if(old && abs(old.z+2.4)>=1.355)z=-2.4+Math.sign(z+2.4)*1.36
    else y=deck(x)+1.49
  }
  // Trunk proxies follow the tapered branch rather than the footprint of
  // the canopy. The same visitor may pass underneath a higher fork.
  for(const b of trunks) {
    if(y<b.y0-.18 || y>b.y1+.18) continue
    const t=clip((y-b.y0)/(b.y1-b.y0),0,1)
    const X=b.x0+t*b.dx, Z=b.z0+t*b.dz
    const margin=b.r0+t*b.dr+.21
    const dist=hypot(x-X,z-Z)
    if(dist<margin) {
      x=X+(dist<1e-5?1:(x-X)/dist)*margin
      z=Z+(dist<1e-5?0:(z-Z)/dist)*margin
    }
  }
  if(y<1.64)({x,z}=clearSeat(x,z))
  return {x,y,z}
}
// Shared chromatic adaptation. Colours on each dab or facet describe the
// pigment at noon. Dappled light, fog and shade evolve in world space.
const pigments = /* glsl */ `
  uniform float seconds, daylight, leafScale;
  uniform vec3 shadow, sunshine, mist, skyTop;
  float hash21(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
    a+=dot(a,a.yzx+19.19);
    return fract((a.x+a.y)*a.z);
  }
  float noise2D(vec2 x) {
    vec2 i=floor(x),f=fract(x);
    vec2 j=f*f*(3.-2.*f);
    return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),j.x),
               mix(hash21(i+vec2(0.,1.)),hash21(i+1.),j.x),j.y);
  }
  vec3 tint(vec3 c,float sun) {
    return c * mix(shadow,sunshine,clamp(sun,0.,1.)) + mist*.009;
  }
  vec3 air(vec3 col,float d) {
    float h=max(0.,d-7.);
    float density=.00087+.00084*(1.-smoothstep(0.,1.,daylight));
    return mix(col,mist,1.-exp(-density*h*h));
  }
`

const paintVert = /* glsl */ `
  varying vec3 ink, world;
  varying float dist;
  ${pigments}
  #if defined(LEAVES) || defined(ROCK)
    attribute vec3 centre;
    attribute vec4 brush;
  #endif
  #ifdef LEAVES
    attribute vec2 axis;
    varying vec2 local;
  #endif
  mat2 turn(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main() {
    vec3 pos=position;
    vec3 pigment=color;
    #ifdef USE_INSTANCING
      pos=(instanceMatrix*vec4(pos,1.)).xyz;
    #endif
    #ifdef LEAVES
      // Folded leaf with a midrib. Absolute orientation is independent of the camera.
      local=position.xy;
      pos*=vec3(brush.x,brush.y,brush.x)*leafScale;
      pos.xz=turn(axis.y)*pos.xz;
      pos.yz=turn(axis.x)*pos.yz;
      pos.xz=turn(brush.z)*pos.xz;
      pos+=centre;
      pigment*=.91+position.x*.16+position.y*.16+position.z*.26;
      pos.x+=brush.w*(.084*sin(seconds*1.1+pos.z+pos.x)+.033*sin(seconds*2.+pos.y+pos.z));
      pos.y+=brush.w*.036*cos(seconds*1.4+pos.x+pos.z*.72);
    #endif
    #ifdef ROCK
      pos*=brush.xyz;
      pos.xz=turn(brush.w)*pos.xz;
      pos+=centre;
      pigment*=.72+.47*position.y-.19*position.x;
    #endif
    #ifdef LILIES
      float phase=pos.z*2.1+pos.x*1.13+seconds*1.9;
      pos.x+=.034*cos(phase*.52);
      pos.y+=.013*sin(phase)+.007*cos(phase*.43);
    #endif
    #ifdef HERB
      float bend=clamp(pos.y-.32,0.,1.2);
      pos.x+=bend*bend*.028*sin(seconds*1.34+pos.z+pos.x);
      pos.z+=bend*.021*cos(seconds*1.7+pos.z*2.);
    #endif
    #ifdef CREATURE
      #ifdef INSECT
        float angle=sin(seconds*23.+modelMatrix[3].x*4.)*.98+.26;
        pos.xy=turn(sign(pos.x)*angle)*pos.xy;
      #endif
      #ifdef KOI
        pos.x+=sin(seconds*6.+pos.z*14.)*.032*smoothstep(.0,.21,-pos.z);
      #endif
      pos=(modelMatrix*vec4(pos,1.)).xyz;
    #endif
    float light=dot(pigment,vec3(.35,.5,.15));
    float sun=smoothstep(.025,.53,light);
    float fleck=noise2D(pos.xz*2.3+pos.y*.42+.17*sin(pos.x+seconds*.5));
    float glade=noise2D(pos.xz*.64-pos.y*.51+fleck*.27+.61*(daylight-1.));
    float offset=glade*.73+fleck*.27;
    ink=tint(pigment,sun*.72+offset*.58-.15)*(.77+offset*.48);
    #ifdef WOOD
      float spot=smoothstep(.47,.69,offset);
      ink*=vec3(.74,.86,.96)+vec3(.88,.71,.38)*spot;
      ink+=spot*vec3(.043,.039,.008)*sunshine;
    #endif
    vec4 view=viewMatrix*vec4(pos,1.);
    world=pos;
    dist=length(view.xyz);
    gl_Position=projectionMatrix*view;
  }
`
const paintFrag = /* glsl */ `
  varying vec3 ink, world;
  varying float dist;
  ${pigments}
  #ifdef GROUND
    uniform vec3 seats[3];
  #endif
  #ifdef LEAVES
    varying vec2 local;
  #endif
  void main(){
    vec3 col=ink;
    vec2 p=world.xz;
    float close=1.-smoothstep(3.,10.,dist);
    #ifdef LEAVES
      float vein=1.-smoothstep(.015,.084,abs(local.x));
      float folds=abs(fract(local.y*4.6-abs(local.x)*.86)-.5);
      col*=.93+vein*.37+(.5-folds)*.38;
      if(dist<.069) discard;
    #endif
    #ifdef GROUND
      float grit=noise2D(p*143.);
      float ochre=noise2D(p*16.+grit*.7);
      float flecks=noise2D(p*2.35+ochre*.27);
      float humid=1.-smoothstep(.065,.35,world.y+.09*ochre);
      float path=abs(world.x-1.22*sin((-11.5-world.z)*.81));
      path=min(path,max(abs(world.x)-4.2,abs(world.z+19.83)-.05));
      float garden=smoothstep(10.93,12.5,-world.z)*(1.-smoothstep(1.06,1.65,path+.54*(flecks-.5)));
      vec3 sand=tint(vec3(.62,.5,.31),.86);
      vec2 ring=(p+vec2(0.,1.5))/vec2(6.72,10.36);
      float edge=abs(length(ring)-1.)*mix(6.72,10.36,clamp(abs(ring.y),0.,1.));
      float shore=1.-smoothstep(.84,1.51,edge+(flecks-.5)*.64+(ochre-.5)*.42);
      vec3 turf=tint(mix(vec3(.084,.179,.049),vec3(.29,.345,.106),flecks),.38);
      vec3 dust=mix(vec3(.38,.268,.19),sand,clamp(.7*flecks+.53*ochre,0.,1.));
      col=mix(turf,dust,max(shore,garden));
      float grass=smoothstep(.3,.72,flecks*.65+ochre*.27+grit*.17);
      col=mix(col,tint(vec3(.18,.24,.054),.32),grass*.33);
      col=mix(col,tint(vec3(.068,.075,.054)+vec3(.04,.11,.013)*grass,.18),humid*.86);
      float fleck=noise2D(p*2.9+.16*sin(seconds*.75+p.x)+ochre*.25);
      float glade=noise2D(p*.64+fleck*.32+.66*(daylight-1.));
      col*=mix(vec3(.48,.61,.91),vec3(1.39,1.27,1.),smoothstep(.36,.61,glade*.72+fleck*.28));
      col*=.65+ochre*.37+grit*.29;
      float shade=1.-smoothstep(.06,.6,abs(abs(p.x)-.4)+abs(p.y-7.6));
      for(int i=0;i<3;i++){
        float a=seats[i].z;
        vec2 rel=p-seats[i].xy;
        rel=mat2(cos(a),sin(a),-sin(a),cos(a))*rel;
        float d=max(abs(rel.x)-.88,abs(rel.y)-.23);
        shade=max(shade,1.-smoothstep(-.08,.36,d));
      }
      col*=mix(vec3(1.),vec3(.38,.46,.68),shade);
      col+=vec3(.074,.054,.029)*smoothstep(.6,.88,grit*ochre);
    #endif
    #ifdef WOOD
      vec2 b=abs(p.y+2.4)<1.2 && abs(p.x)<5.68 && abs(p.y+2.4)<.927 ? p : p.yx;
      b+=world.y*vec2(1.5,.11);
      float knot=noise2D(b*vec2(4.,2.));
      float fibre=noise2D(b*vec2(118.,6.)+knot*4.);
      float grain=noise2D(b*vec2(47.,2.)+knot*2.);
      float chip=noise2D((world.xy+world.z*vec2(.16,1.))*21.+fibre*.73);
      col*=.64+fibre*.39+grain*.32;
      col=mix(col,tint(vec3(.44,.255,.126),.54),smoothstep(.71,.91,chip*.77+grain*.23)*.67);
      col+=vec3(.04,.039,.028)*smoothstep(.61,.86,fibre);
    #endif
    #ifdef BARK
      float wood=noise2D(vec2(world.x+world.z,world.y*.16)*29.+noise2D(world.zy*2.)*.29);
      col*=.7+.58*wood;
    #endif
    #ifdef LILIES
      float vein=noise2D(p*vec2(72.,33.));
      col*=.83+.31*vein;
    #endif
    #ifdef STONE
      float chalk=noise2D((world.xy+world.z*vec2(.5,1.))*16.);
      col*=.88+.26*chalk;
    #endif
    if(close>.01) {
      vec2 grain=world.xy+world.z*vec2(.32,1.);
      float ridges=noise2D(grain*vec2(82.,137.));
      col*=1.+close*.15*(ridges-.5);
    }
    gl_FragColor=vec4(air(col,dist),1.);
    #include <colorspace_fragment>
  }
`

export function garden() {
  const scene = new THREE.Scene()
  const trunks=[]
  const flight=(x,y,z,old)=>fly(x,y,z,old,trunks)
  const spawn = {x:.1, y:1.86, z:7.88, yaw:0, pitch:-.136}
  let seed = 3308
  const random = () => ((seed = (Math.imul(seed,1664525)+1013904223)>>>0) / 4294967296)
  const rand = (lo,hi) => lo+random()*(hi-lo)
  const pick = colors => colors[Math.floor(random()*colors.length)]
  const colors = new Map()
  function pigment(hex) {
    if(typeof hex!=='number') return hex
    if(!colors.has(hex)) colors.set(hex,new THREE.Color(hex))
    return colors.get(hex)
  }
  const u={
    seconds:{value:0},daylight:{value:1},leafScale:{value:1},shadow:{value:new THREE.Color()},sunshine:{value:new THREE.Color()},
    mist:{value:new THREE.Color()},skyTop:{value:new THREE.Color()},
    seats:{value:seats.map(([x,z,angle])=>new THREE.Vector3(x,z,angle))}
  }
  function paint(defines) {
    return new THREE.ShaderMaterial({
      side:THREE.DoubleSide, uniforms:u, vertexShader:paintVert,
      fragmentShader:paintFrag, vertexColors:true, defines
    })
  }
  function batch(name,defines={}) {
    const pts=[],inks=[],idx=[]
    function vertex(xyz,col) {
      const c=pigment(col)
      pts.push(...xyz)
      inks.push(c.r,c.g,c.b)
    }
    function quad(a,b,c,d,col,back=col) {
      const base=pts.length/3
      vertex(a,col);vertex(b,col);vertex(c,back)
      idx.push(base,base+1,base+2)
      if(d!==a) {
        vertex(d,back)
        idx.push(base,base+2,base+3)
      }
    }
    function finish() {
      const geo=new THREE.BufferGeometry()
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3))
      geo.setAttribute('color',new THREE.Float32BufferAttribute(inks,3))
      geo.setIndex(idx)
      pts.length=inks.length=idx.length=0
      const mesh=new THREE.Mesh(geo,paint(defines))
      mesh.name=name
      scene.add(mesh)
      return mesh
    }
    return {quad,finish}
  }
  // A compact shared hull for every leaf. Dimensions, yaw, pitch, roll, wind
  // and colour vary per instance, and the fold produces a real edge on rotation.
  const points=[],strokes=[],tints=[],axes=[]
  function dab(x,y,z,w,h,angle,color,sway=.35,gain=1,tilt=0) {
    if((abs(x)<4.25 && z< -10.96 && z> -20.2) &&
       (abs(x-pathX(z))<1.56 || z< -18.58) && y<3.85) return
    if(y>1.04 && y<2.76 && z> -14.74) {
      const inner=hypot(x/5.19,(z+1.5)/8.78)
      const outer=hypot(x/8.94,(z+1.5)/12.57)
      if(inner>1 && outer<1) {
        const r=inner-1<1-outer?inner:outer
        x/=r
        z=(z+1.5)/r-1.5
      }
    }
    if(onJetty(x,z) && y<2.5) return
    if(y<1.39)for(const [sx,sz] of seats)if(hypot(x-sx,z-sz)<1.14)return
    const c=pigment(color),v=points.length*2.399964
    if(y<2.5 && w>.418 && z> -20) {w*=.58;h*=.56}
    points.push(x,y,z)
    strokes.push(w*.5,h*.5,v,sway)
    tints.push(c.r*gain,c.g*gain,c.b*gain)
    axes.push(tilt || angle, v*.71)
  }
  function finishDabs() {
    const g = new THREE.InstancedBufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute([
      0,-1,0, -.89,-.26,-.16, -.64,.54,-.23, 0,1,-.37, .53,.56,-.08, .94,-.26,-.07, 0,.08,.29
    ],3))
    g.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6])
    g.instanceCount=points.length/3
    function pack(name,array,stride) {
      const output=new Float32Array(array.length)
      let i=0
      for(let pass=0;pass<5;pass++) for(let k=pass;k<g.instanceCount;k+=5)
        for(let j=0;j<stride;j++) output[i++]=array[stride*k+j]
      g.setAttribute(name,new THREE.InstancedBufferAttribute(output,stride))
      array.length=0
    }
    pack('centre',points,3)
    pack('brush',strokes,4)
    pack('axis',axes,2)
    pack('color',tints,3)
    const leaves = new THREE.Mesh(g,paint({LEAVES:1}))
    leaves.name='Clumps of cupped, windblown leaves'
    leaves.frustumCulled=false
    scene.add(leaves)
    return g
  }
  // Cambered deck with layered ribs, caps, stringers and independent planks.
  const bridge=batch('Giverny · Japanese footbridge',{WOOD:1})
  const timber=[0x589a83,0x336d68,0x407d6c,0x76ac87,0x629f8b]
  const lightMint=[0xb4d39a,0x97c796,0xcfe5ac,0x8ac5ab]
  const midMint=[0x49967f,0x337976,0x50a384,0x418c81,0x66aa81]
  const shadowMint=[0x204568,0x22515e,0x376979,0x355569,0x246261]
  const levels=[0x2b515d,0x448173,0x6eb288,0xa2daac]
  function beam(x0,x1,base,h,cz,depth,top,side,lower) {
    const at=(x,y,z)=>[x,deck(x)+base+y,cz+z*depth/2]
    const a=at(x0,h,-1),b=at(x1,h,-1),c=at(x1,h,1),d=at(x0,h,1)
    const e=at(x0,0,-1),f=at(x1,0,-1),g=at(x1,0,1),i=at(x0,0,1)
    bridge.quad(a,b,c,d,top)
    bridge.quad(i,g,f,e,lower)
    bridge.quad(a,b,f,e,side,lower)
    bridge.quad(d,c,g,i,side,lower)
    bridge.quad(a,d,i,e,side,lower)
    bridge.quad(b,c,g,f,side,lower)
  }
  for(let k=0;k<58;k++) {
    const a=11.2/58*k-5.6,b=a+11.2/58
    beam(a,b,-.125,.121,-2.4,2.16,0x325463,0x285772,0x20375b)
    beam(a+.004,b-.004,-.092,.105,-2.4,2.21,pick(timber),pick(midMint),0x244c5d)
  }
  for(const side of [-1,1]) {
    const center=-2.4+.954*side
    for(let k=0;k<40;k++) {
      const a=11.2/40*k-5.6,b=a+11.2/40
      beam(a,b,-.3,.186,center,.22,pick(midMint),pick(shadowMint),0x233b59)
      beam(a,b,-.34,.06,center,.245,0x4a9187,0x2c7469,0x25345d)
      beam(a,b,.095,.078,center,.12,pick(lightMint),pick(midMint),pick(shadowMint))
      beam(a,b,.515,.057,center,.075,0x88c896,0x4b9e83,0x285768)
      beam(a,b,.95,.092,center,.125,0x9ece97,pick(midMint),0x255e6a)
      beam(a,b,1.042,.032,center,.155,pick(lightMint),0x9bd3a8,0x6da989)
    }
    for(let k=0;k<=10;k++) {
      const x=1.096*(k-5)
      const tall=k%2===0
      const y=deck(x)
      const radius=tall ? .104 : .078
      function post(elevation,h,r,v) {
        function p(i,dy) {return [x+r*cos(i*TAU/8),y+elevation+dy,center+r*sin(i*TAU/8)]}
        for(let i=0;i<8;i++){
          const tint=clip(Math.floor(1.55+cos((i-2.8)*TAU/8)*1.44)+v,0,3)
          bridge.quad(p(i,h),p(i+1,h),p(i+1,0),p(i,0),levels[tint],levels[max(0,tint-1)])
          if(i%2===0) bridge.quad(p(i,h),p(i+1,h),p(i+2,h),[x,y+elevation+h,center],0xbfd593)
        }
      }
      post(0,tall?1.24:1.146,radius,0)
      post(0,.21,radius*1.3,-1)
      post(.19,.046,radius*1.43,0)
      post(tall?1.11:1.04,.065,radius*1.4,1)
      post(tall?1.204:1.114,.042,radius*1.24,1)
      if(k!==10) for(let j=1;j<4;j++) {
        const a=x+1.096*j/4
        beam(a-.018,a+.018,.16,.355,center,.045,0x86c587,pick(midMint),0x3c7382)
      }
    }
  }
  bridge.finish()
  // A low bank, a dappled ochre path and an outer grove. Geometry follows
  // the same two ellipses used for the walking boundary.
  const earth=batch('Promenade · ochre gravel and moss',{GROUND:1})
  const pathPalette=[0xb3ad7e,0xc3b289,0xbaa994,0xd5bc8b,0xc6af7b]
  const vergePalette=[0x668144,0x829a50,0xb5b462,0x4a7d55,0x99a35f]
  const darkLeaves=[0x183c45,0x315955,0x304664,0x25564a,0x30655b,0x3a7558]
  const greenLeaves=[0x407d60,0x37745c,0x558a48,0x688c4c,0x438869,0x5a8655]
  const sunLeaves=[0x84ae50,0xa3b95c,0xc7cc69,0x72a461,0x679554,0xdcd879]
  const willowPalette=[0xaac14f,0xcdd369,0xa4bf6e,0x9cc169,0x83ad51,0x8bb665]
  const lilacs=[0x64568e,0xd8bde3,0xb09acb,0x9283cb,0x7882c0,0xefe1ed]
  const irises=[0xc4456b,0xe56197,0xf59fe0,0xb65d83,0xe0d8fa,0xf49978]
  function bank(angle,r) {
    const ripple = .12*sin(angle*27)+.1*sin(angle*15)
    const dx = max(0,1-r*2)*ripple
    const h = r<0 ? .32+r : .32
    return [(5.38+r+dx)*cos(angle),h,-1.5+(8.95+r+dx)*sin(angle)]
  }
  const steps=[-1.07,-.53,-.18,0,.26,.51,.8,1.08,1.4,1.74,2.1,2.45,2.7,2.95,3.25,3.8,4.4,5.4,7.4,11,18,27]
  for(let i=1;i<steps.length;i++) {
    const near=steps[i-1],far=steps[i]
    for(let j=0;j<176;j++) {
      const a=j*TAU/176,b=(j+1)*TAU/176
      const palette = near<-.12 ? darkLeaves : near<.4 || near>2.3 ? vergePalette : pathPalette
      earth.quad(bank(a,near),bank(b,near),bank(b,far),bank(a,far),pick(palette),pick(palette))
    }
  }
  earth.finish()

  // Each tree has a bent trunk and split boughs under clumps of brushwork.
  const trees=batch('Grove · trunks and distant underpainting',{BARK:1})
  const wood=[0x353b50,0x534357,0x685957,0x786e50,0x3a424e,0x466455]
  function branch(x0,y0,z0,x1,y1,z1,base,tip,segments=6,palette=wood) {
    if(base>.13 && y1>y0 && y0<5 && abs(x0)<11 && z0<12 && z0> -22 && base<1) {
      trunks.push({x0,y0,z0,y1,dx:x1-x0,dz:z1-z0,r0:base,dr:tip-base})
    }
    for(let i=0;i<segments;i++) {
      const a=i*TAU/segments,b=(i+1)*TAU/segments
      trees.quad([x0+base*cos(a),y0,z0+base*sin(a)],[x0+base*cos(b),y0,z0+base*sin(b)],
        [x1+tip*cos(b),y1,z1+tip*sin(b)],[x1+tip*cos(a),y1,z1+tip*sin(a)],pick(palette),pick(palette))
    }
  }
  function leaves(x,y,z,r,h,n,palette,scale) {
    for(let i=0;i<n;i++) {
      const a=rand(0,TAU),dy=rand(-1,1),s=rand(.3,1)*sqrt(1-dy*dy)
      const dx=s*cos(a), dz=s*sin(a)
      const size=scale*rand(.56,1.65)
      dab(x+dx*r,y+dy*h,z+dz*r,size,size*rand(.32,.91),rand(-1.6,1.6),
        pick(palette),.3,.89+.25*dy-.16*dx+rand(-.21,.34))
    }
  }
  for(let k=0;k<140;k++) {
    const a=k*TAU/140
    const [x,y,z]=bank(a,rand(9,15))
    if(abs(x)<12.4 && z< -12)continue
    const h=rand(6,15),p=pick([greenLeaves,darkLeaves])
    branch(x,y-1,z,x*.99,h*.5,z*.95,2,2.7,6,darkLeaves)
    branch(x*.99,h*.5,z*.95,x+1,h,z,2.7,1,6,p)
    leaves(x,h*.69,z,2.5,h*.5,90,p,1.4)
  }
  for(let k=0;k<66;k++) {
    const a=k*TAU/66
    const [x,y,z]=bank(a,rand(3.8,7.4))
    if(abs(x)<5 && z< -12)continue
    const h=rand(4,11),w=rand(.16,.45),dx=rand(-1.5,1.5),dz=rand(-1,1)
    branch(x,y-.1,z,x+dx*.58,h*.45,z+dz*.32,w*1.26,w*.8)
    for(let b=0;b<3;b++) {
      const sx=x+dx+rand(-2.2,2.2),sz=z+dz+rand(-2.25,2.25),sy=h+rand(-1.65,1.3)
      branch(x+dx*.58,h*.45,z+dz*.32,sx,sy,sz,w*.69,.052)
      const sun=(sin(sx*2+sz*.6)+cos(sz*1.2)+random())>1
      leaves(sx,sy,sz,2.02,2.36,85,sun?greenLeaves:darkLeaves,.94)
      leaves(sx-.58,sy+.58,sz,2,2,43,sun?sunLeaves:greenLeaves,.54)
    }
    const bush=rand(1,2.6)
    leaves(x,bush*.48,z,2.2,bush,65,greenLeaves,.64)
  }
  // Spires of iris and banks of flowers give depth to the view looking away
  // from the pond and peep through the bridge's rails.
  for(let k=0;k<172;k++){
    const [x,,z]=bank(k*TAU/172,rand(3.32,3.97))
    const h=rand(.42,1.75)
    const palette=pick([sunLeaves,greenLeaves,willowPalette])
    leaves(x,.43,z,.78,h*.79,27,darkLeaves,.34)
    leaves(x,h*.54+.26,z,.71,h*.54,25,palette,.31)
    if(k%4===1 || k%9===2) leaves(x,h+.25,z,.61,.29,38,pick([lilacs,irises]),.135)
  }

  // Hanging branches carry paired lanceolate leaves. A low wind moves their
  // distal ends more than their roots. Hues shift together in small curtains.
  const twigs=batch('Willow whips',{HERB:1})
  function willow(x,y,z,w,length,count) {
    for(let i=0;i<count;i++) {
      let xx=x+rand(-w,w),zz=z+rand(-w*.52,w*.52)
      let h=y+rand(-.45,.33),l=rand(.34,1.03)*length
      const lean=rand(-.37,.42),drift=rand(-.2,.18)
      const tint=pick([willowPalette,sunLeaves,greenLeaves,greenLeaves])
      const step=rand(.097,.16)
      for(let j=0;j<7;j++){
        const pt=(k,v)=>[xx+lean*k/7+.071*sin(k*l/7*3+zz)+v,h-l*k/7,zz+drift*k/7]
        twigs.quad(pt(j,-.006),pt(j,.006),pt(j+1,.004),pt(j+1,-.004),0x405d30,0x759754)
      }
      for(let d=0;d<l;d+=step) {
        let f=d/l, a=f*lean+.086*sin(d*3+zz)+rand(-.053,.053)
        let gain=.88+f*.31+rand(-.26,.24)
        if(h-d<.13) break
        dab(xx+a,h-d,zz+drift*f,rand(.037,.099),rand(.2,.41),rand(-.56,.56)+lean*.38,
          pick(tint), f*.8,gain)
      }
    }
  }
  willow(-5.2,5.77,2.89,1.44,6.24,78)
  willow(5.3,6.42,1.09,1.42,6.43,75)
  willow(-4.35,5.9,-4.7,2.6,5.41,90)
  willow(4.75,5.6,-6.8,2.68,5.05,84)
  willow(-2.1,6.6,5.1,1.14,4.12,30)
  willow(3.9,7.9,4.33,1.33,5.12,33)
  willow(-2.6,7.1,-10.2,1.75,5.35,49)
  for(let side of [-1,1]) {
    for(const z of [2.2,-5.1]) {
      const x=side*8.96
      branch(x,.08,z,x+side*.76,3.1,z+.6,.36,.18)
      branch(x+side*.76,3.1,z+.6,x-3.24*side,5.78,z,.19,.094)
      for(let k=0;k<8;k++){
        const px=5.4*side+rand(-2.35,1.98),pz=z+rand(-1.39,1.44),py=rand(5.18,7.2)
        leaves(px,py,pz,1.58,1.12,171,pick([greenLeaves,darkLeaves]),.47)
        leaves(px-.41,py+.38,pz,1.41,.96,70,sunLeaves,.34)
      }
    }
  }
  // The arched canopy shelters the northern path. Leave headroom below
  // the boughs so each side of the promenade opens onto the house.
  const seedAtTrees=seed
  for(const sign of [-1,1]) {
    branch(sign*5.3,.12,-13.3,sign*4.84,4.7,-12.4,.39,.266)
    branch(sign*4.84,4.7,-12.4,sign*1.12,6.48,-10.39,.259,.084)
    branch(sign*4.84,4.7,-12.4,sign*3.12,5.64,-14.42,.229,.084)
    for(let i=0;i<13;i++) {
      const x=sign*rand(.13,5.22),z=rand(-13.3,-9.7)
      leaves(x,rand(5.19,7.11),z,1.39,1.74,116,pick([greenLeaves,darkLeaves]),.58)
      leaves(x-.18,rand(4.43,5.81),z,1.41,.74,67,sunLeaves,.35)
    }
    for(let i=0;i<12;i++) {
      const x=sign*rand(4.35,8.34),z=rand(-21,-12.3)
      branch(x,.15,z,x+rand(-1,1),rand(6,9.2),z+.27,.32,.08)
      leaves(x,4.4,z,1.8,3.55,210,greenLeaves,.9)
      leaves(x-.28,2.1,z,1.37,1.78,180,darkLeaves,.44)
    }
  }
  seed=seedAtTrees
  twigs.finish()
  trees.finish()
  for(let i=0;i<230;i++){
    let a=i*TAU/230
    const [x,,z]=bank(a,-.25)
    if(abs(z+2.4)<1.3 || onJetty(x,z)) continue
    const h=rand(.26,1.11)
    for(let k=0;k<18;k++) {
      const v=rand(.35,1)*h
      dab(x+rand(-.24,.24),.13+v*.39,z+rand(-.2,.2),rand(.025,.119),v,
        rand(-.87,.87),pick(k%5?greenLeaves:sunLeaves),.29)
    }
    if(i%6===0) leaves(x,h,z,.26,.22,18,pick([lilacs,irises]),.129)
  }
  // Wisteria on the end posts. The centre of the bridge is kept clear.
  for(let i=0;i<66;i++) {
    let x=rand(3.34,5.46)*(i%2?1:-1)
    let z=i%5?-1.35:-3.42
    let y=deck(x)+1.051
    leaves(x,y,z,.23,.136,18,pick([greenLeaves,sunLeaves]),.135)
    if(i%3!==0) {
      const h=rand(.14,.65)
      for(let j=0;j<22;j++) {
        const d=random()
        const w=.104*(1-d)+.036
        dab(x+rand(-w,w),y-h*d-.032,z+rand(-w,w)+(z>-2?.127:-.127),
          rand(.044,.12),rand(.038,.099),rand(-1.46,1.46),pick(lilacs),.27)
      }
    }
  }
  const seedBefore=seed
  furnishings({batch,deck,seats,rand,pick,dab})
  const hidden=flowerBeds({scene,batch,paint,rand,pick,bank,pathX,onJetty,deck,pigment})
  const fauna=visitors({batch,pick,rand})
  hidden.push(...fauna.submerged)
  seed=seedBefore
  const leavesGeometry=finishDabs()

  // Pigments on the water: split heart-shaped pads, their lower shadows,
  // and three tiers of cupped petals. Each pad floats with its own phase.
  const lilies=batch('Water lilies · pads and cups',{LILIES:1})
  const pads=[0x369080,0x4c9a77,0x8da550,0x4b8685,0x9ebb65,0x659560,0x38796f,0x548572]
  const blooms=[
    [0xa52d6a,0xee5a97,0xff9fc3,0xffdfed],
    [0xa96295,0xffbbce,0xffeddf,0xffffec],
    [0xe36a76,0xff819d,0xffcfa8,0xfff7c9]
  ]
  function flower(x,z,r,base) {
    const palette=pick(blooms)
    for(let j=0;j<23;j++){
      const a=j*2.399963
      const f=j/23
      const span=r*(1.09-f*.77)
      const h=r*(.3+.38*f+rand(0,.12))
      function petal(t,v) {
        const tip=sin(PI*t)**.78
        const d=span*t, off=r*v*(.161-.048*f)*tip
        const lift=h*(.61*t+.39*t*t)+.041*r*v*v*tip
        return [x+d*cos(a)+off*sin(a),base+lift,z+d*sin(a)-off*cos(a)]
      }
      for(let k=0;k<4;k++)for(const v of [-1,1]){
        const t=k/4
        lilies.quad(petal(t,0),petal(t,v),petal(t+.25,v),petal(t+.25,0),
          palette[k===0?0:1],palette[k>=2?3:2])
      }
    }
    for(let j=0;j<28;j++){
      const a=j*2.4,rr=r*.198*sqrt(j/28)
      const c=cos(a)*rr,s=sin(a)*rr,h=rand(.245,.36)*r
      const root=[x+c*.49,base,z+s*.49]
      const tip=[x+c,base+h+.016*r,z+s]
      for(let k=0;k<3;k++){
        const side=u=>[x+c+.029*r*cos(u*TAU/3),base+h-.048*r,z+s+.029*r*sin(u*TAU/3)]
        lilies.quad(root,side(k),tip,side(k+1),0xeb8d28,0xffdc56)
      }
    }
  }
  const padsPlaced=[]
  function pad(x,z,r,bloom) {
    let size=r
    for(const [px,pz,pr] of padsPlaced) {
      const d=hypot(x-px,z-pz)
      size=min(size,d-pr-.003)
    }
    if(size<.062) return
    r=size
    padsPlaced.push([x,z,r])
    const theta=rand(-2,4),y=rand(.031,.039),hue=pick(pads)
    const rim=pigment(hue).clone().lerp(pigment(0xc3d572),rand(.1,.4))
    const vein=pigment(hue).clone().lerp(pigment(0xd6e29b),.22)
    const shadow=pigment(hue).clone().lerp(pigment(0x263d52),.72)
    const u=rand(.77,1.02),center=[x,y,z]
    function edge(a,f,lift=0) {
      const w=r*(1+.042*sin(a*7.+x)+.026*cos(a*13.+z))
      const fold=r*(.028*sin(a*4.)+.018*sin(a*7.+x))
      return [x+f*w*cos(a),y+f*f*(fold+.046*r)+lift,z+f*w*sin(a)*u]
    }
    for(let j=0;j<24;j++){
      const a=theta+5.86*j/24,b=a+5.86/24
      const A=edge(a,1),B=edge(b,1)
      const mid=edge(a,.63),next=edge(b,.63)
      lilies.quad(center,mid,next,center,hue,hue)
      lilies.quad(mid,next,B,A,hue,rim)
      lilies.quad(A,B,edge(b,1,-.009),edge(a,1,-.009),hue,shadow)
      if(j%2===0) {
        const root=[x,y+.002,z]
        lilies.quad(root,edge(a,.86,.0015),edge(a+.017,.86,.0015),root,vein,hue)
      }
    }
    // Close both cut edges, then grow a curved stalk down into the silt.
    for(const a of [theta,theta+5.86]){
      lilies.quad(center,edge(a,1),edge(a,1,-.009),[x,y-.009,z],hue,shadow)
    }
    if(bloom || r>.155) {
      const p=(i,j)=>[x+.012*cos(i*TAU/4)+.076*j*j,y-(.68+y)*j,z+.012*sin(i*TAU/4)+.091*j]
      for(let i=0;i<4;i++)for(let j=0;j<3;j++) {
        lilies.quad(p(i,j/3),p(i+1,j/3),p(i+1,(j+1)/3),p(i,(j+1)/3),0x336547,0x324a48)
      }
    }
    if(bloom)flower(x,z,r*rand(.81,1.08),y+.001)
  }
  const clusters=[
    [-1.89,4.68,1.12,36],[.98,4.01,.78,23],[2.36,5.2,1.4,44],[-.41,5.85,.81,16],
    [-3.15,2.49,1.74,55],[3.27,1.46,1.84,52],[-1.04,1.24,.63,16],
    [1.4,.09,.96,21],[-3.9,-.2,1.37,21],
    [2.7,-5.2,1.63,46],[-2.84,-6.22,2.08,56],[-.8,-8.83,1.38,37],
    [1.73,-8,1.72,46],[-.2,-4.97,.9,21]
  ]
  const candidates=[]
  for(const [cx,cz,size,count] of clusters) {
    for(let i=0;i<count;i++){
      const a=2.4*i,s=size*sqrt((i+.09)/count)*rand(.79,1.1)
      const r=rand(.093,.237)
      const x=cx+cos(a)*s,z=cz+sin(a)*s*.68
      if(!onJetty(x,z) && hypot(x/4.76,(z+1.5)/8.38)<1 && abs(z+2.4)>1.3)
        candidates.push([x,z,r,(i%6===0||random()<.084)&&r>.128])
    }
  }
  for(const candidate of candidates.sort((a,b)=>b[3]-a[3]))pad(...candidate)
  hidden.push(lilies.finish())

  const sky = new THREE.Mesh(new THREE.SphereGeometry(52,32,16),new THREE.ShaderMaterial({
    uniforms:u, side:THREE.BackSide,depthWrite:false,
    vertexShader: `varying vec3 vPos; void main(){
      vPos=position-cameraPosition;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,
    fragmentShader: /* glsl */`
      varying vec3 vPos;
      ${pigments}
      void main(){
        vec3 d=normalize(vPos);
        vec2 p=d.xz/(max(.01,d.y)+.26)*4.;
        p.x+=seconds*.011;
        float c=.72*noise2D(p)+.2*noise2D(p*4.8)+.08*noise2D(p*12.);
        vec3 sky=mix(mist,skyTop,smoothstep(.15,.86,d.y));
        sky=mix(sky,mist,smoothstep(.42,.88,c)*.88);
        gl_FragColor=vec4(sky,1.);
        #include <colorspace_fragment>
      }
    `
  }))
  sky.name='Giverny · light through the trees'
  scene.add(sky)
  // Planar reflection, rendered from the current viewer. Flip both world
  // height and local up so the mirrored camera remains right-handed.
  const mirror = new THREE.WebGLRenderTarget(640,416)
  const reflected = new THREE.PerspectiveCamera()
  const flip = new THREE.Matrix4().makeScale(1,-1,1)
  const water = new THREE.Mesh(new THREE.PlaneGeometry(13,20),new THREE.ShaderMaterial({
    uniforms:{ ...u, image:{value:mirror.texture} }, transparent:true,depthWrite:true,
    vertexShader: /* glsl */`
      varying vec3 world;
      varying vec4 screen;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        screen=projectionMatrix*viewMatrix*vec4(world,1.);
        gl_Position=screen;
      }
    `,
    fragmentShader: /* glsl */`
      uniform sampler2D image;
      varying vec3 world;
      varying vec4 screen;
      ${pigments}
      void main(){
        vec2 p=world.xz;
        vec2 uv=screen.xy/screen.w*vec2(.5,-.5)+.5;
        float t=seconds;
        float d=distance(world,cameraPosition);
        float slow=noise2D(p*vec2(1.8,5.4)+vec2(.16,-.46)*t);
        float ripple=noise2D(p*vec2(4.1,22.)+vec2(-.47,.87)*t+slow*1.4);
        float grain=noise2D(p*vec2(12.,58.)+vec2(.4,.7)*t);
        vec2 jitter=vec2(.016*(ripple-.5)+.024*(slow-.5),.088*(ripple-.5)+.053*(grain-.5)+.05*(slow-.5));
        vec3 mirrorInk=texture2D(image,uv+jitter*clamp(9./d,.41,1.1)).rgb;
        float bed=noise2D(p*.66+ripple*.39);
        float jade=smoothstep(.22,.87,bed);
        float glare=pow(1.-smoothstep(.44,1.,normalize(cameraPosition-world).y),.8);
        vec3 pigment=mix(vec3(.108,.095,.235),vec3(.018,.221,.185),jade);
        vec3 lake=mix(tint(pigment,.33),mirrorInk,.51+.24*glare);
        float shafts=smoothstep(.43,.92,noise2D(p*vec2(.75,.24)+ripple*.25+slow*.17));
        float gap=smoothstep(.34,.92,slow*.67+grain*.33);
        lake=mix(lake,mix(skyTop,mist,.42),gap*(.22+.84*shafts));
        float bridgeShade=1.-smoothstep(.81,1.62,abs(p.y+2.7)+grain*.35);
        lake=mix(lake,lake*vec3(.46,.57,.79)+vec3(.013,.019,.043),bridgeShade);
        float sparkle=smoothstep(.76,.932,ripple*.56+grain*.44)*(.21+.79*shafts);
        lake+=vec3(.71,.61,.41)*sunshine*sparkle*(1.-bridgeShade);
        float tenebra=1.-smoothstep(.0,.31,max(abs(p.x)-.97,abs(p.y-6.27)-1.69));
        lake*=1.-tenebra*.38;
        float below=normalize(cameraPosition-world).y;
        float clarity=smoothstep(.38,.94,below)*(1.-smoothstep(2.2,5.,d));
        gl_FragColor=vec4(air(lake,d),mix(.97,.4,clarity));
        #include <colorspace_fragment>
      }
    `
  }))
  water.name='Pond · broken reflection'
  water.rotation.x=-PI/2
  water.position.z=-1.5
  water.onBeforeRender=(renderer,_,camera)=>{
    const target=renderer.getRenderTarget()
    reflected.projectionMatrix.copy(camera.projectionMatrix)
    reflected.projectionMatrixInverse.copy(camera.projectionMatrixInverse)
    reflected.matrix.multiplyMatrices(flip,camera.matrixWorld).multiply(flip)
    reflected.matrixAutoUpdate=false
    reflected.matrixWorldNeedsUpdate=true
    water.visible=false
    for(const obj of hidden)obj.visible=false
    const count=leavesGeometry.instanceCount
    leavesGeometry.instanceCount=Math.ceil(count/5)
    u.leafScale.value=1.64
    try {
      renderer.setRenderTarget(mirror)
      renderer.render(scene,reflected)
    } finally {
      leavesGeometry.instanceCount=count
      u.leafScale.value=1
      renderer.setRenderTarget(target)
      for(const obj of hidden)obj.visible=true
      water.visible=true
    }
  }
  scene.add(water)

  const stages = [
    [0xa5ace4,0xffddce,0xf5d8c3,0x8fb2dd],
    [0xd3eeff,0xfffcf0,0xfff5cb,0x77bbd5],
    [0xae9fdd,0xffb272,0xffc078,0xb97da5],
    [0x8781bf,0xd292c1,0xef9eaa,0x695c9e]
  ]
  const lighting=[u.shadow,u.sunshine,u.mist,u.skyTop]
  function update(t,day) {
    const prev=clip(Math.floor(day),0,2), f=clip(day-prev,0,1)
    fauna.move(t)
    u.seconds.value=t
    u.daylight.value=day
    for(let i=0;i<lighting.length;i++) {
      lighting[i].value.copy(pigment(stages[prev][i])).lerp(pigment(stages[prev+1][i]),f)
    }
  }
  update(0,.95)
  return { scene,spawn,constrain,flight,fov:53,update }
}

