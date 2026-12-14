import * as T from 'three'
import {summerMeadow} from './argenteuilMeadow.js'
import {orchard,manor} from './argenteuilModel.js'
import {promenade} from './argenteuilFigures.js'

// Paint mixes, in the order morning, high sun, golden hour and evening.
const pigments=[
  ['aac5e1','418ccd','787cc3','434f8b'], // overhead
  ['ffdcc9','d4eafa','ffbf7d','f39392'], // horizon
  ['fff8e8','fffef5','fff1cf','f4a79e'], // edges of cloud
  ['ceb6c5','abc6dc','eb96a3','9573ab'], // undersides
  ['ffe4de','fff9dd','ffbf84','f38b8a'], // direct light
  ['78659c','425a8a','644483','463c81'], // shade
  ['c5acd0','8bc1bd','c483b5','926da3'], // reflected sky
  ['bab58a','91b641','d2a048','93615f'], // summer greens
  ['72a294','4e9577','877966','5f5b81'],
  ['eff2be','e3e575','ffdc5e','dc8775'], // tips
  ['f26068','ee251c','f83219','d42551'], // vermilion
  ['ffaaaa','ff7240','ff9935','f75864'],
  ['a9bfcd','87b8ce','d7a393','9b79a0'], // distant air
  ['fff9d8','fffef0','fff2b6','ff9567'], // sun
  ['535d88','235453','585482','343962'], // deep foliage
  ['b89599','c8be7a','db8c63','9c6774'], // path
]

const max=Math.max, {abs,sin,cos,exp,hypot}=Math
const sat=x=>Math.min(1,max(0,x))
const blend=(a,b,x)=>{const u=sat((x-a)/(b-a));return u*u*(3-2*u)}
const house=[1.82,-24.6,.39]
const woodland=[
  [-12.7,-10.7,6.03,2.32],[-15,-4.2,5.66,2.39],
  [-18,1.83,4.3,2.66],[-14,10.9,7.24,2.36],[-6.8,16,4.3,2.22],
  [3.28,16.57,6.8,2.67],[13.5,11.2,5.12,2.29],
  [17.4,3.41,6.7,2.65],[16.94,-5.23,7.32,2.64],
  [11.55,-11.87,6.66,2.68],[16.42,-16.3,5.4,1.85],
  [7.67,-16.38,4.26,1.74],[-5.78,-18.22,5.92,2.4],
  [-11.14,-16.28,4.77,1.85],[-12.7,-22.2,7.24,2.87],
  [10.89,-22.9,6.62,2.34],[-6.04,-25.64,7.1,2.53],
]
const walkers=[
  [2.31,4.05,1.0,.19],[.84,4.51,.623,.08],
  [-7.81,-4.86,.95,1],[-6.18,-3.76,.656,.7],
]
const grounds=(x,z)=>max(abs(x-house[0])-4.56,abs(z-house[1])-3.49)
function height(x,z){
  const width=x*x+z*z
  const slope=3.03*exp(-((x+10)**2/76+(z+6)**2/85))
  const right=.94*exp(-((x-12)**2/84+(z+6)**2/129))
  const rear=2.72*exp(-((x-6)**2/148+(z-21)**2/76))
  const mod=.077*cos(.68*x+.18*z)+.063*sin(.47*z-.23*x)+.027*cos(.51*x+.93*z)
  const village=house[2]+blend(-.3,2.8,grounds(x,z))*(mod+slope+right+rear-house[2])
  if(width<735)return village
  const low=blend(735,3520,width)
  const hills=sin(.063*x+.012*z)+cos(.089*z-.033*x)+.92*sin(.11*x-.093*z)
  return village+(hills+2)*low+blend(2600,15000,width)*(6.8+3.61*cos(.08*x+.033*z)+2.97*sin(.069*z-.033*x))
}
function trail(x,z){
  const middle=3.1+1.23*sin((z-2)*.28)+.58*sin(.074*x+.45*z)
  return abs(x-middle)
}
function redness(x,z){
  const main=exp(-(((x+4.6)-.54*z)**2/32+(z-1)**2/115))
  const bank=exp(-((x+9.4)**2/37+(z+6.9)**2/38))
  const rear=exp(-((x+2.8)**2/76+(z-14)**2/53))
  const berries=.5+.25*cos(.63*z+.51*x)+.25*sin(.72*x-.24*z+cos(.53*z))
  return sat(.028+(.12+.87*berries)*max(main*1.72,bank*1.51,rear*1.1)+
    .37*exp(-((x-11.1)**2/13+(z+2)**2/58)))
}

const shared=`
  uniform vec3 ink[16],sun;
  uniform float time,day;
  uniform sampler2D shade,grain,bristles;
  float sat(float v){return clamp(v,0.,1.);}
  float lightAt(vec2 p){return 1.-texture2D(shade,p/72.+.5).x;}
  vec3 haze(vec3 p,vec3 colour){
    float d=distance(cameraPosition,p);
    float fog=smoothstep(4.,63.,d);
    float dawn=.238*max(0.,1.-day)*smoothstep(1.6,24.,d);
    float glow=pow(max(0.,dot(sun,normalize(p-cameraPosition))),7.);
    return mix(colour,mix(ink[12],ink[1],.18+.44*glow),sat(.72*fog+dawn+.13*fog*glow));
  }
  vec3 meadow(vec3 p,float tint,float lit,float tip){
    float mixGreen=sat(.48+.23*sin(.56*p.x+.28*p.z)+.15*cos(.81*p.z+.32*p.x)
      +.11*cos(.98*p.x-.93*p.z)+.32*(tint-.51)-.39*smoothstep(-.2,8.,p.x));
    vec3 grass=mix(ink[8],ink[7],mixGreen);
    grass=mix(grass,ink[9],sat(tip*(.27+tint*.32)+.23*tint-.11));
    vec3 shadow=mix(ink[5],ink[6],sat(.23+.48*tip+.23*tint));
    return mix(shadow,grass,lit)+.091*(tint-.45);
  }
`
const finalColour=`
  void paint(vec3 hue,float a){
    gl_FragColor=sRGBTransferEOTF(vec4(clamp(hue,0.,1.),a));
    #include <colorspace_fragment>
  }
`

function grainTextures(random){
  const N=256,noise=new Uint8Array(N*N),pigment=new Uint8Array(N*N*4).fill(128)
  for(let j=0;j<noise.length;j++)noise[j]=255*random()
  for(let dab=0;dab<6100;dab++){
    const x=Math.floor(random()*N),y=Math.floor(random()*N),a=2.18*random()-.97
    const u=cos(a),v=sin(a),width=1.33+1.64*random(),len=2.2+3.14*random()
    const r=26+204*random(),b=32+192*random(),phase=6*random()
    for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){
      const s=(u*i+v*j)/len,q=(u*j-v*i)/width
      const groove=sin(q*13.62+phase+.91*s)
      if(q*q+s*s*(1.+.29*groove)>1)continue
      const k=4*((x+i+N)%N+N*((y+j+N)%N))
      pigment[k]=r+17*groove
      pigment[k+1]=128+61*q+39*groove
      pigment[k+2]=b
    }
  }
  function texture(data,format){
    const tex=new T.DataTexture(data,N,N,format)
    tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
    tex.generateMipmaps=true;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
    return {value:tex}
  }
  return {grain:texture(noise,T.RedFormat),bristles:texture(pigment,T.RGBAFormat)}
}

// Soft directional contact fields are shared by the land, stems and petals.
// The texture is rebuilt only during a change of daylight.
function castShadows(uniforms){
  const size=512,scale=size/72,data=new Uint8Array(size*size)
  const shade=new T.DataTexture(data,size,size,T.RedFormat)
  shade.minFilter=shade.magFilter=T.LinearFilter
  uniforms.shade={value:shade}
  let last=-1
  return function update(day){
    if(abs(day-last)<.002)return
    last=day
    data.fill(0)
    const s=uniforms.sun.value,hr=hypot(s.x,s.z),dx=-s.x/hr,dz=-s.z/hr
    const rise=.64*hr/max(.157,s.y)
    function pool(x,z,rad,l,amount,soft){
      const span=rad+soft
      const left=max(0,Math.floor((Math.min(x,x+dx*l)-span)*scale+size/2))
      const end=Math.min(size,Math.ceil((max(x,x+dx*l)+span)*scale+size/2))
      const start=max(0,Math.floor((Math.min(z,z+dz*l)-span)*scale+size/2))
      const bottom=Math.min(size,Math.ceil((max(z,z+dz*l)+span)*scale+size/2))
      for(let row=start;row<bottom;row++){
        const v=(row+.5-size/2)/scale-z
        for(let col=left;col<end;col++){
          const u=(col+.5-size/2)/scale-x
          const t=Math.min(l,max(0,u*dx+v*dz))
          const d=Math.sqrt((u-t*dx)**2+(v-t*dz)**2)
          const val=255*amount*blend(rad+soft,max(.041,rad-soft),d)
          const k=col+row*size
          if(val>data[k])data[k]=val
        }
      }
    }
    for(const [x,z,h,w] of woodland){
      pool(x,z,.245,h*rise*.6,.73,.159)
      pool(x+dx*h*rise*.32,z+dz*h*rise*.32,w*.92,rise*h*.41,.77,.68)
    }
    for(const [x,z,r] of walkers){
      pool(x,z,.39*r,1.51*rise*r,.83,.18)
      if(r>.9)pool(x+.51+dx*rise*1.89,z+dz*rise*1.89,.657,0,.62,.26)
    }
    for(let i=-3;i<=3;i++)pool(house[0]+i,house[1],2.26,4.9*rise,.83,.38)
    shade.needsUpdate=true
  }
}

function navigation(){
  const bodies=woodland.map(([x,z,h,w])=>[x,z,.78,w*1.24+.13,height(x,z)+.344*h,height(x,z)+h+1.54])
  for(const [x,z,r] of walkers){
    const floor=height(x,z)
    if(r>.82)bodies.push([x+.26*r,z+.16*r,.963*r,1.28*r,floor+1.07*r,floor+2.47*r])
    else bodies.push([x,z,.461,.461,floor,floor+2.14*r])
  }
  for(const body of bodies)body.push(height(body[0],body[1])+1.52)
  function move(x,y,z,prev,air){
    const factor=max(1,hypot(x,z+4.8)/26.8)
    x/=factor; z=(z+4.8)/factor-4.8
    const eye=air?Math.min(19,max(height(x,z)+1.02,y)):height(x,z)+1.52
    y=eye
    for(let pass=0;pass<16;pass++){
      const beforeX=x,beforeZ=z
      if(air)y=max(y,height(x,z)+1.02)
      for(const [cx,cz,base,width,shoulder,top,standing] of bodies){
        if(air&&y>=top)continue
        const r=base+(width-base)*blend(shoulder-.43,shoulder+.58,air?y:standing)
        const u=x-cx,v=z-cz,dist=hypot(u,v)
        if(dist>=r-.00001)continue
        if(air&&prev?.y>=top&&top-y<r-dist+.06){y=top;continue}
        const a=dist<.0001?Math.atan2((prev?.z??z+1)-cz,(prev?.x??x)-cx):Math.atan2(v,u)
        x=cx+r*cos(a); z=cz+r*sin(a)
      }
      const rx=x-house[0],rz=z-house[1]
      const a=4.32-abs(rx),b=3.16-abs(rz),top=house[2]+6.76
      if(a>0&&b>0&&y<top){
        if(air&&prev?.y>=top)y=top
        else if(a<b)x=house[0]+4.32*Math.sign(rx||1)
        else z=house[1]+3.16*Math.sign(rz||1)
      }
      if(abs(x-beforeX)+abs(z-beforeZ)<.00001)break
    }
    return {x,y:air?max(y,height(x,z)+1.02):height(x,z)+1.52,z}
  }
  return {
    constrain(x,z,oldX,oldZ){return move(x,0,z,{x:oldX,z:oldZ},false)},
    flight(x,y,z,old){return move(x,y,z,old,true)},
  }
}

export function poppies(){
  const scene=new T.Scene()
  let seed=190387
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const range=(a,b)=>a+random()*(b-a)
  const palette=pigments.map(row=>row.map(s=>new T.Color('#'+s).convertLinearToSRGB()))
  const uniforms={ink:{value:palette.map(row=>row[1].clone())},time:{value:0},day:{value:1},
    sun:{value:new T.Vector3()},...grainTextures(random)}
  const shadows=castShadows(uniforms)
  const lod=[]
  function add(name,geometry,vertex,fragment,options={}){
    const mat=new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:shared+vertex,
      fragmentShader:shared+finalColour+fragment,...options})
    const list=Array.isArray(geometry)?geometry:[geometry]
    const meshes=list.map(g=>{
      const mesh=new T.Mesh(g,mat)
      mesh.name=name
      scene.add(mesh)
      return mesh
    })
    return Array.isArray(geometry)?meshes:meshes[0]
  }
  function watch(meshes,limit){
    for(const mesh of meshes){
      const {center,radius}=mesh.geometry.boundingSphere
      lod.push({mesh,center,distance:(radius+limit)**2})
    }
  }
  const sky=add('Les nuages de juillet',new T.SphereGeometry(1,28,16),`
    varying vec3 way;
    void main(){
      way=position;
      vec4 p=projectionMatrix*viewMatrix*vec4(position,0.);
      gl_Position=p.xyww;
    }
  `,`
    varying vec3 way;
    float noiseAt(vec2 p){return texture2D(grain,p/256.).r;}
    void main(){
      vec3 d=normalize(way);
      float height=max(0.,d.y);
      vec2 p=d.xz/(.32+height);
      p.x+=time*.0083;
      float w=noiseAt(p*4.38);
      vec2 u=p*vec2(3.12,2.84)+.31*w;
      float base=.51*noiseAt(u)+.26*noiseAt(u*2.1+7.)+.142*noiseAt(u*4.72)+.087*noiseAt(u*9.3);
      float detail=noiseAt(u*15.39);
      float body=smoothstep(.414,.573,base+.067*(detail-.5));
      float side=noiseAt((u+vec2(.04,-.22))*1.93);
      vec3 white=mix(ink[3],ink[2],sat(.58*side+2.74*(base-.434)+.19*detail));
      vec3 sky=mix(ink[1],ink[0],smoothstep(-.038,.47,height));
      vec3 col=mix(sky,white,body*smoothstep(-.054,.135,height));
      float dist=length(sun-d);
      col=mix(col,ink[4],.66*exp(-dist*7.));
      col+=.046*(detail-.5)+.067*(noiseAt(u*31.3)-.5);
      paint(mix(col,ink[13],1.-smoothstep(.029,.037,dist)),1.);
    }
  `,{side:T.BackSide,depthWrite:false})
  sky.renderOrder=6;sky.frustumCulled=false

  const ground=new T.PlaneGeometry(81,81,199,199)
  ground.rotateX(-Math.PI/2)
  const pos=ground.attributes.position,cover=[]
  const warp=v=>v+Math.sign(v)*max(0,abs(v)-28)**2*1.18
  for(let i=0;i<pos.count;i++){
    const x=warp(pos.getX(i)),z=warp(pos.getZ(i))
    pos.setXYZ(i,x,height(x,z)-.016,z)
    cover.push(redness(x,z),Math.min(3,trail(x,z)),Math.min(3,grounds(x,z)))
  }
  ground.setAttribute('cover',new T.Float32BufferAttribute(cover,3))
  ground.computeVertexNormals()
  add('Prairies ondulantes',ground,`
    attribute vec3 cover;
    varying vec3 point,gradient,track;
    void main(){
      track=cover;gradient=normal;point=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }
  `,`
    varying vec3 point,gradient,track;
    void main(){
      vec3 pigment=texture2D(bristles,point.xz*.38).rgb-.5;
      vec3 marks=texture2D(bristles,point.xz*.089).rgb-.5;
      float lit=lightAt(point.xz);
      float grass=.28+.26*pigment.r+.42*marks.r;
      vec3 hue=meadow(point,grass,lit,.2);
      float clearing=1.-smoothstep(.14,.74,track.y+.28*marks.r+.31*pigment.b);
      clearing=max(clearing,1.-smoothstep(-.48,.28,track.z+.31*marks.g));
      hue=mix(hue,mix(ink[5],ink[15],lit),clearing*.73);
      hue=mix(hue,ink[10],.61*track.x*smoothstep(.184,.481,marks.b+pigment.r*.33));
      hue+=.133*dot(sun,gradient)+.149*pigment.g+.17*marks.r;
      float outcrop=smoothstep(20.,56.,length(point.xz));
      vec3 hill=mix(ink[7],ink[8],.52+.32*sin(.298*point.x+.28*sin(point.z*.62))+.19*cos(point.z*.38));
      hill+=.24*dot(gradient,sun)-.097+marks.b*.22;
      hue=mix(hue,hill,outcrop);
      paint(haze(point,hue),1.);
    }
  `)

  const world={scene,uniforms,random,range,height,trail,redness,grounds,walkers,woodland,house,add,watch}
  summerMeadow(world)
  seed=1170
  orchard(world)
  manor(world)
  promenade(world)

  const xList=[-.47,-.585,.686,.48],yList=[.175,.88,.212,.081],zList=[-.92,.26,-.91,-.97]
  function update(t,day,camera){
    uniforms.day.value=day;uniforms.time.value=t
    const i=Math.min(2,Math.floor(day)),f=day-i,k=f*f*(3-2*f)
    const angle=a=>a[i]+(a[i+1]-a[i])*k
    uniforms.sun.value.set(angle(xList),angle(yList),angle(zList)).normalize()
    for(let j=0;j<palette.length;j++)uniforms.ink.value[j].copy(palette[j][i]).lerp(palette[j][i+1],k)
    shadows(day)
    if(camera)for(const {mesh,center,distance} of lod)mesh.visible=camera.position.distanceToSquared(center)<distance
  }
  update(0,1)
  return {scene,index:4,spawn:{x:0,y:height(0,9.6)+1.52,z:9.6,yaw:0,pitch:-.065},fov:53,...navigation(),update}
}
