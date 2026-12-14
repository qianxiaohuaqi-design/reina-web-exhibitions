import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {rng} from './paint.js'
import {quay} from './quay.js'
import {canot,quayside,wood,rope} from './leHavre.js'
import {traffic} from './traffic.js'

const noise=`
uniform float t;
uniform vec3 sun,zenith,haze,fire,foam,deep;
varying vec3 wp;
float hash(vec2 p) {vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float N(vec2 p) {
 vec2 q=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);
}
`
const sky=`
void main(){
 vec3 d=normalize(wp-cameraPosition);
 vec2 p=d.xy+vec2(d.z*.5,0.);
 p.x+=t*.003;
 float billow=N(p*vec2(6.,15.));
 float bank=N(p*vec2(3.,14.)+.45*billow)+.42*N(p*vec2(12.,45.))+.17*N(p*vec2(24.,92.));
 vec3 col=mix(haze,zenith,clamp(d.y*1.94+(.5-billow)*.33,0.,1.));
 col=mix(col,foam,.47*smoothstep(.46,1.22,bank));
 float dist=distance(d,sun);
 col=mix(col,haze,.6*exp(-dist*3.2));
 col+=vec3(.23,.09,.018)*exp(-dist*5.)+vec3(.10,.035,0.)*exp(-dist*19.);
 col+=(billow-.5)*vec3(.105,.085,.067)+.054*(bank-.68);
 col=mix(col,fire,1.-smoothstep(.031,.035,dist));
 gl_FragColor=vec4(col*col,1.);
}`
const sea=`
uniform sampler2D tDiffuse;
varying vec4 refl;
void main(){
 vec3 ray=normalize(wp-cameraPosition);
 vec2 p=wp.xz;
 float depth=clamp(-ray.y*2.3,0.,1.);
 float roll=N(p*vec2(.59,1.3)+vec2(.08,-.31)*t);
 vec2 q=vec2(p.x*1.65,p.y*6.9+roll*1.42-t*.56);
 float wave=N(q+vec2(t*.15,0.))+.44*N(q*1.88+vec2(1.5,-t*.45))+.32*N(q*.43+t*.22);
 float flake=smoothstep(.93,1.23,wave);
 vec3 c=mix(foam,deep,pow(depth,.7)*.93);
 c+=vec3(.15,.11,.055)*(roll-.5);
 c=mix(c,haze,.42*flake);
 c+=(wave-.89)*vec3(.29,.272,.218);
 vec2 st=refl.xy/refl.w;
 st+=vec2(.016*(wave-.9),.044*(roll-.5)+.025*(wave-.8))*min(.29+depth,1.);
 vec3 mirror=sqrt(texture2D(tDiffuse,clamp(st,.001,.999)).rgb);
 float dark=(1.-smoothstep(.19,.72,mirror.g))*.74;
 c=mix(c,mirror*.94,.14+dark);
 float x=length(normalize(ray.xz)-normalize(sun.xz))+.028*(roll-.5);
 float beam=exp(-x/(.044+.082*depth))*exp(-abs(ray.y+sun.y)*2.1);
 c=mix(c,haze,beam*.45);
 float spark=smoothstep(1.17,1.35,wave+beam*.53-x*.92-.2*depth);
 c=mix(c,mix(fire,vec3(1.,.88,.44),.26+roll*.38),spark*smoothstep(.04,.52,beam)*.96);
 c+=vec3(.08,.075,.058)*smoothstep(1.19,1.33,wave)*roll;
 c=max(c,vec3(.08,.13,.22));
 gl_FragColor=vec4(c*c,1.);
}`
// Model the ships as colored geometry batches. Coordinates sit at the waterline.
function batch(){
 const pieces=[], up=new T.Vector3(0,1,0)
 function put(g,color,x,y,z,rz=0){
  if(g.index)g=g.toNonIndexed()
  g.deleteAttribute('uv');g.deleteAttribute('normal')
  const c=new T.Color(color), a=new Float32Array(g.attributes.position.count*3)
  for(let i=0;i<a.length;i+=3)c.toArray(a,i)
  g.setAttribute('color',new T.BufferAttribute(a,3))
  pieces.push(g.rotateZ(rz).translate(x,y,z))
 }
 function line(a,b,width,color){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),v=end.clone().sub(start),m=start.lerp(end,.5)
  const g=new T.CylinderGeometry(width*.74,width,v.length(),5)
  put(g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())),color,m.x,m.y,m.z)
 }
 function blob(x,y,z,s,h,d,c,r=0){put(new T.IcosahedronGeometry(1,1).scale(s,h,d),c,x,y,z,r)}
 function box(x,y,z,w,h,d,c){put(new T.BoxGeometry(w,h,d),c,x,y,z)}
 function hull(x,z,w,h,d,c){
  const pts=[],idx=[]
  for(let i=0;i<=16;i++){
   const u=i/8-1, k=1-u*u
   for(let s of [-1,1]){
    pts.push(x+u*w,yHull(u)*h,z+s*d*k, x+u*w*.89,-.16*h,z+s*d*k*.59)
   }
   if(i>0){
    const j=4*i
    for(const [a,b] of [[0,1],[2,3],[0,2]])idx.push(j+a,j+b,j+a-4,j+b,j+b-4,j+a-4)
   }
  }
  function yHull(u){return .68+.32*u*u+.087*u}
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx)
  put(g,c,0,0,0)
 }
 function finish(){
  const geo=mergeGeometries(pieces)
  geo.computeVertexNormals()
  return new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 }
 return {put,line,blob,box,hull,finish}
}
function rowboat(hull,passengers){
 const b=batch(),{blob,line,box,finish}=b
 const navy=0x243951, coat=0x364565,boot=0x342d40
 const craft=new T.Group()
 craft.add(hull.clone())
 for(let s of [-1,1]){
  if(!passengers){
   line([-1.41,.49,s*.32],[.96,.414,s*.375],.029,0xc18c5a)
   blob(-1.25,.49,s*.332,.365,.034,.077,0x97614b)
   continue
  }
  const x=s<0?-.389:.58,stand=s>0
  const h=stand?1.05:.816,c=stand?navy:coat,skin=0x996655
  blob(x,h-.177,0,.156,.329,.226,c,-.145)
  blob(x+.041,h+.005,0,.129,.115,.239,coat)
  blob(x-.014,h-.43,0,.186,.135,.212,c)
  for(const t of [-1,1]){
   const knee=x+(stand?.109:.299)
   line([x,h-.41,t*.106],[knee,.445,t*.127],.097,navy)
   line([knee,.47,t*.13],[knee+.065,.162,t*.143],.078,c)
   blob(knee+.118,.163,t*.142,.14,.058,.069,boot)
   line([x+.016,h+.006,t*.176],[x+.129,h-.241,t*.225],.083,c)
   line([x+.127,h-.232,t*.225],[x+.373,h-.292,t*.104],.069,coat)
   blob(x+.365,h-.284,t*.1,.071,.057,.054,skin)
  }
  line([x+.03,h+.05,0],[x+.049,h+.195,0],.091,skin)
  blob(x+.05,h+.231,0,.119,.146,.111,skin)
  blob(x+.015,h+.262,0,.128,.144,.122,boot)
  blob(x+.161,h+.215,0,.026,.042,.032,skin)
  blob(x+.06,h+.335,0,.195,.042,.169,navy,-.055)
  blob(x+.042,h+.393,0,.134,.078,.13,c)
  blob(x+.098,h+.17,0,.082,.083,.106,boot)
  blob(x+.055,h+.066,0,.128,.054,.143,stand?0x775055:0x514357)
  line([x+.386,h-.268,-s*.12],[x-.53,-.047,s*1.59],.036,0x865843)
  blob(x-.48,.022,s*1.46,.064,.122,.236,navy,-.65)
 }
 rope(b,[1.61,.54,.208],[1.93,.698,-.046],.027,.017)
 craft.add(wood(finish(),.36))
 return craft
}
export function harbor(){
 const scene=new T.Scene(),r=rng(848),ships=batch()
 const U={t:{value:0},sun:{value:new T.Vector3()}}
 const swatches={
  zenith:['6095b6','498dd2','816997','3b4688'],haze:['ecc6ab','ffedbd','ffad6e','bd779f'],
  fire:['ff481d','fff9c5','ff6424','fd4a50'],foam:['9fb8c6','bbe2e2','c79492','837aab'],
  deep:['326197','1b6797','524780','303875']
 }
 for(const k in swatches){
  U[k]={value:new T.Color()}
  swatches[k]=swatches[k].map(hex=>new T.Color('#'+hex).convertLinearToSRGB())
 }
 function vertex(reflect){return `varying vec3 wp;
 ${reflect?'uniform mat4 textureMatrix; varying vec4 refl;':''}
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;
 ${reflect?'refl=textureMatrix*vec4(position,1.);':''}
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`}
 const dome=new T.Mesh(new T.SphereGeometry(222,36,20),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,vertexShader:vertex(false),fragmentShader:noise+sky,uniforms:U
 }))
 dome.renderOrder=-5
 const water=new Reflector(new T.PlaneGeometry(320,320),{
  clipBias:.002,textureWidth:920,textureHeight:536,multisample:0,
  shader:{uniforms:Reflector.ReflectorShader.uniforms,vertexShader:vertex(true),fragmentShader:noise+sea}
 })
 Object.assign(water.material.uniforms,U)
 water.rotation.x=-Math.PI/2
 scene.add(dome,water)
 const smoke=[]
 // Interrupted skyline, chimneys, square rigging, cranes and distant steam traffic.
 for(let a=0;a<16;a++){
  const group=new T.Group()
  group.rotation.y=a*Math.PI/8
  const q=batch(),z=-49-r()*27
  for(let k=0;k<24;k++){
   let x=r()*26-13,h=.6+r()*3.2
   const c=r()<.46?0x506080:0x907b8a
   q.box(x,h*.46,z+r()*2,1+r()*3,h,2,c)
   if(r()<.35){
    const top=h+2+r()*4
    q.line([x,0,z],[x,top,z],.22,0x3e5377)
    if(smoke.length<38 && r()>.34){
     const start=new T.Vector3(x,top,z).applyAxisAngle(new T.Vector3(0,1,0),group.rotation.y)
     smoke.push(start)
    }
   }
  }
  group.add(q.finish());scene.add(group)
 }
 for(let i=0;i<13;i++){
  const a=i*2.4+1.2,d=27+r()*18
  const x=Math.sin(a)*d,z=Math.cos(a)*d,c=0x334f70
  if((Math.abs(x)<6&&z<0)||(Math.abs(x)<27&&z>16))continue
  ships.hull(x,z,3.2+r()*2,1.1,.93,c)
  ships.box(x,.93,z,4,.73,1.4,0x59647a)
  ships.box(x+.23,2,z,.5,2.4,.48,c)
  for(const s of [-1,1]){
   let top=3.2+r()*3.7
   const x1=x+s*2
   ships.line([x1,.7,z],[x1+s*.27,top,z],.067,c)
   ships.line([x1+s*.27,top,z],[x+s*3.8,.8,z],.025,0x3c5063)
   ships.line([x1+s*.27,top*.87,z],[x-s,1,z],.024,c)
   ships.line([x1-.86,top*.69,z],[x1+.91,top*.71,z],.042,c)
  }
 }
 for(const side of [-1,1]){
  for(let i=0;i<5;i++){
   const x=side*(8+r()*18),z=-28-r()*19,h=3+r()*5,c=0x455578
   ships.line([x,0,z],[x,h,z],.154,c)
   ships.box(x,h*.75,z,1.1,.55,1,c)
   ships.line([x,h*.65,z],[x-side*3.4,h*1.12,z],.09,c)
   ships.line([x,h,z],[x-side*3.4,h*1.12,z],.037,c)
   ships.line([x-side*3.4,h*1.12,z],[x-side*3.4,h*.58,z],.028,c)
   ships.box(x,.21,z,6.8,.5,3,c)
  }
 }
 scene.add(ships.finish())
 const boats=[[-2.05,-1.25,1,.65],[-.3,-9.8,.85,.32],[5.8,-14,.88,.99],[-12.5,-6,.84,2.2],[16.4,3,.91,-.4],[-10.4,10,1.1,-1],[13.5,9,.85,.46]]
 const skiff=canot(),original=rowboat(skiff,true)
 const player=rowboat(skiff,false)
 player.rotation.order='YXZ';scene.add(player)
 const routes=quay(player,boats)
 const quayUpdate=quayside(scene,batch),trafficUpdate=traffic(scene,batch,smoke)
 const ambient=new T.HemisphereLight(0xffeddf,0x9a9ada,2.09)
 const key=new T.DirectionalLight(0xffdcac,1.92)
 scene.add(ambient,key)
 const skiffs=boats.map(([x,z,s,a])=>{
  let obj=original.clone()
  obj.rotation.order='YXZ';obj.scale.setScalar(s);obj.position.set(x,0,z);obj.rotation.y=a
  scene.add(obj);return obj
 })
 // Round volumes retain a soft silhouette even when seen from the side.
 const puffs=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`varying float alpha;
   void main(){
    vec4 p=instanceMatrix*vec4(position,1.);
    float thickness=max(0.,dot(position,normalize(cameraPosition-p.xyz)));
    alpha=thickness*thickness*.175*(1.-smoothstep(1.73,3.14,length(instanceMatrix[0].xyz)));
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(.133,.126,.225,alpha);}`
 }),smoke.length*8)
 const tmp=new T.Object3D()
 puffs.frustumCulled=false
 scene.add(puffs)
 const sunX=[.135,.29,-.12,-.21],sunY=[.116,.433,.092,.017]
 scene.fog=new T.FogExp2(0x9eb1c2,.026)
 function update(t,day){
  const i=Math.min(2,Math.floor(day)),f=day-i,lerp=a=>T.MathUtils.lerp(a[i],a[i+1],f)
  for(const [k,ramp] of Object.entries(swatches))U[k].value.copy(ramp[i]).lerp(ramp[i+1],f)
  U.sun.value.set(lerp(sunX),lerp(sunY),-1).normalize()
  U.t.value=t
  quayUpdate(day);routes.voyage.animate(t)
  trafficUpdate(t,day,U.foam.value)
  key.position.copy(U.sun.value);key.position.y+=.46
  key.intensity=lerp([2.35,2.85,2.43,.88])
  ambient.intensity=lerp([1.86,2.38,1.98,1.64])
  key.color.copy(U.haze.value).lerp(U.fire.value,.14).convertSRGBToLinear()
  ambient.color.copy(U.foam.value).lerp(new T.Color(.99,.96,.97),.44).convertSRGBToLinear()
  scene.fog.color.copy(U.foam.value).lerp(U.haze.value,.31).convertSRGBToLinear()
  scene.fog.density=lerp([.029,.018,.023,.033])
  skiffs.forEach((boat,b)=>{
   const a=t*.9+b
   boat.rotation.z=.034*Math.cos(1.7*a);boat.rotation.x=.052*Math.sin(a)
   boat.position.y=.046*Math.sin(1.7*a)
   boat.position.x=boats[b][0]+.24*Math.sin(a*.22)
  })
  smoke.forEach((v,j)=>{
   for(let k=0;k<8;k++){
    const drift=(k+t*.49+j)%8
    tmp.position.copy(v);tmp.position.y+=Math.sqrt(drift)+.15*Math.sin(drift*2+j)
    tmp.position.x-=drift*1.06
    tmp.scale.set(.63+drift*.337,.66+drift*.139,.65+drift*.195)
    tmp.updateMatrix();puffs.setMatrixAt(j*8+k,tmp.matrix)
   }
  })
  puffs.instanceMatrix.needsUpdate=true
 }
 return {...routes,scene,spawn:{x:0,y:2.12,z:8.35,yaw:0,pitch:-.063},fov:48,update}
}
