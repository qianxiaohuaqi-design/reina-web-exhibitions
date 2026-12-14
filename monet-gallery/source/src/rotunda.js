import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {rng} from './paint.js'
import {planters,seats} from './navigation.js'
const {sin,cos,PI}=Math,tau=2*PI
export const dusk={value:0}
const brass=0xba8d51,champagne=0xe7ca8d,ivory=0xf6f1e7,bronze=0x635447
// All mouldings, skylight members and columns share one vertex-colour batch.
function pieces(){
 const coords=[],normals=[],colors=[],indices=[]
 const point=new T.Vector3(),vector=new T.Vector3()
 const transform=new T.Matrix4(),nm=new T.Matrix3(),o=new T.Object3D()
 function put(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const base=coords.length/3,P=g.attributes.position,N=g.attributes.normal
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.updateMatrix()
  transform.copy(o.matrix);nm.getNormalMatrix(transform)
  const rgb=new T.Color(c).convertLinearToSRGB()
  for(let i=0;i<P.count;i++){
   point.fromBufferAttribute(P,i).applyMatrix4(transform)
   vector.fromBufferAttribute(N,i).applyMatrix3(nm)
   colors.push(rgb.r,rgb.g,rgb.b)
   coords.push(point.x,point.y,point.z);normals.push(vector.x,vector.y,vector.z)
  }
  if(g.index)for(const v of g.index.array)indices.push(v+base)
  else for(let j=0;j<P.count;j++)indices.push(j+base)
 }
 function rod(a,b,w,color,w2=w,n=7){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),axis=end.clone().sub(start),length=axis.length()
  const geo=new T.CylinderGeometry(w2,w,length,n)
  geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize()))
  const mid=start.lerp(end,.5)
  put(geo,color,mid.x,mid.y,mid.z)
 }
 function mesh(material,name){
  const geo=new T.BufferGeometry()
  for(const [k,src] of [['position',coords],['normal',normals],['color',colors]])geo.setAttribute(k,new T.Float32BufferAttribute(src,3))
  geo.setIndex(indices)
  const m=new T.Mesh(geo,material);m.name=name
  return m
 }
 return {put,rod,mesh}
}
function material(fragment){
 return new T.ShaderMaterial({
  side:T.DoubleSide,vertexColors:true,uniforms:{dusk},
  vertexShader:`varying vec3 v,n,ink;void main(){
   n=mat3(modelMatrix)*normal;ink=color;v=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
  }`,
  fragmentShader:`uniform float dusk;varying vec3 v,n,ink;
  float hash(vec2 q){vec3 a=fract(q.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  void main(){
   vec3 N=normalize(n);
   vec3 sun=normalize(vec3(-.71,1.,-.32));
   vec3 eye=normalize(cameraPosition-v);
   float edge=1.-abs(dot(eye,N));
   float shine=pow(max(dot(reflect(-sun,N),eye),0.),22.);
   vec3 c=ink;
   ${fragment}
   vec3 blue=c*vec3(.351,.376,.51);
   float rim=smoothstep(4.61,5.19,v.y)*(1.-smoothstep(5.28,5.36,v.y));
   float goldMetal=smoothstep(.18,.33,ink.r-ink.b);
   blue+=vec3(1.,.674,.285)*(.17*max(0.,N.y)+rim*.64+.29*goldMetal*(.5+shine));
   blue+=vec3(.104,.064,.05)*smoothstep(1.,4.88,v.y);
   c=mix(c,blue,dusk);
   gl_FragColor=vec4(c*c,1.);
   #include <colorspace_fragment>
  }`
 })
}
const stoneMaterial=()=>material(`
 float gold=smoothstep(.13,.23,ink.r-ink.b);
 float angle=atan(v.z,v.x);
 float bright=max(.0,dot(N,sun));
 float up=N.y*.5+.5;
 float soft=.5+.5*cos(angle*8.);
 float seam=1.-smoothstep(.09,.77,v.y);
 float lum=.62+.21*up+.225*bright+.065*soft-.23*seam;
 float reflected=.16*abs(dot(eye,N))+.22*shine;
 float lamp=smoothstep(1.,1.23,ink.r*1.23)*.19*smoothstep(4.5,5.45,v.y);
 c*=lum+reflected*gold+lamp;
 c+=vec3(.99,.81,.53)*gold*(.08+.18*pow(edge,3.)+.32*shine);
 c+=vec3(.024,.023,.04)*(1.-bright);
 c+=.014*(hash(floor(v.xz*1450.+v.y*281.))-.5);
`)
export const domeHeight=r=>5.43+1.38*(1-r*r/(9.29*9.29))
export function architecture(scene){
 const b=pieces()
 const ring=(r,y,w,c)=>b.put(new T.TorusGeometry(r,w,9,192),c,0,y,0,PI*.5)
 // Radial crystal canopy. The glass is carried by both hoops and arched bars.
 for(const [r,w,c] of [[.68,.045,brass],[.82,.02,champagne],[2.55,.032,bronze],[4.29,.037,bronze],[6.05,.037,bronze],[7.72,.038,bronze],[9.18,.07,brass]]){
  ring(r,domeHeight(r)-.025,w,c)
 }
 for(let i=0;i<40;i++){
  const a=tau*i/40,major=i%5===0
  const curve=[]
  for(let k=0;k<=10;k++){
   const r=.68+.858*k
   curve.push(new T.Vector3(r*cos(a),domeHeight(r)-.032,r*sin(a)))
  }
  b.put(new T.TubeGeometry(new T.CatmullRomCurve3(curve),18,major?.061:.021,7,false),major?brass:0x776e5b)
 }
 // Layered plaster and burnished metal reveal around the light well.
 for(const [r,y,w,c] of [
  [9.19,5.412,.071,champagne],[9.28,5.34,.126,ivory],[9.43,5.26,.032,brass],
  [9.56,5.29,.083,ivory],[9.72,5.27,.078,ivory],[9.89,5.34,.022,champagne],
  [10.52,5.22,.128,ivory],[10.49,5.12,.023,brass],[10.57,5.06,.065,0xe1dacc],
  [10.72,4.998,.095,ivory],[10.72,4.879,.023,champagne]]){
   ring(r,y,w,c)
 }
 for(const [x,z,a] of planters){
  const axis=11.052,px=-sin(a)*axis,pz=-cos(a)*axis
  for(const [y,h,r,c] of [[.11,.22,.479,ivory],[.253,.066,.467,brass],[.34,.104,.434,ivory],[.426,.075,.389,ivory],[4.48,.084,.382,brass],[4.59,.12,.437,ivory],[4.76,.2,.46,ivory],[4.9,.072,.528,champagne]]){
   b.put(new T.CylinderGeometry(r,r,h,36),c,px,y,pz)
  }
  b.put(new T.CylinderGeometry(.322,.351,4.05,32),0xc2b7a9,px,2.454,pz)
  for(let h=0;h<22;h++){
   const u=h*tau/22
   b.rod([px+.339*cos(u),.45,pz+.339*sin(u)],[px+.311*cos(u),4.45,pz+.311*sin(u)],.033,ivory,.029,8)
  }
  for(let h=0;h<12;h++){
   const u=h*tau/12
   b.put(new T.SphereGeometry(1,8,5).scale(.053,.094,.053),0xe9deca,px+.443*cos(u),4.747,pz+.443*sin(u))
  }
 }
 // Narrow museum spotlights recessed into the underside of the gallery ring.
 for(let i=0;i<8;i++){
  const a=i*PI/4
  for(const offset of [-.135,.135]){
   const k=a+offset,x=10.09*sin(k),z=10.09*cos(k)
   b.put(new T.CylinderGeometry(.089,.113,.12,16),bronze,x,5.293,z)
   b.put(new T.CylinderGeometry(.079,.079,.014,16),0xfff5c4,x,5.22,z)
  }
 }
 scene.add(b.mesh(stoneMaterial(),'Galerie · marbre et laiton'))
}
export function furniture(scene){
 const wood=pieces(),metal=pieces()
 const rounded=(x,y,z,r)=>new RoundedBoxGeometry(x,y,z,2,r)
 for(const [x,z,a] of seats){
  const add=(batch,g,c,u,y,v)=>batch.put(g,c,x+u*cos(a)+v*sin(a),y,z-u*sin(a)+v*cos(a),0,a)
  for(let k=-3;k<=3;k++){
   add(wood,rounded(2.78,.094,.094,.014),k%2?0xab673f:0xb77949,0,.47,.104*k)
  }
  add(metal,rounded(2.54,.072,.508,.02),0x553725,0,.385,0)
  for(const s of [-1,1]){
   const u=.96*s
   add(metal,rounded(.154,.305,.576,.042),0x745138,u,.198,0)
   add(metal,rounded(.193,.041,.616,.017),brass,u,.05,0)
   add(metal,rounded(.157,.018,.581,.002),champagne,u,.281,0)
  }
 }
 scene.add(metal.mesh(stoneMaterial(),'Banquettes · piétement'))
 scene.add(wood.mesh(material(`
  float a=floor(atan(-v.x,-v.z)*4./3.141593)*.785398+.392699;
  vec2 uv=vec2(dot(v.xz,vec2(cos(a),-sin(a))),dot(v.xz,vec2(sin(a),cos(a))));
  float weave=sin(uv.y*975.+sin(uv.x*12.)*.69+sin(uv.y*51.+uv.x)*2.);
  c*=.52+.34*N.y+.063*weave+.055*hash(floor(uv*vec2(18.,420.)));
  c+=.078*shine+.092*pow(edge,4.);
 `),'Banquettes · chêne'))
}
export function orchard(scene){
 const pots=pieces(),limbs=pieces(),leaves=pieces(),r=rng(412)
 for(const [i,[x,z,a]] of planters.entries()){
  const tall=i%2===0||i===7
  const path=[[.306,.025],[.312,.064],[.268,.077],[.34,.24],[.411,.55],[.407,.676],[.429,.693],[.43,.729],[.398,.747],[.374,.717],[.354,.62]]
  pots.put(new T.LatheGeometry(path.map(p=>new T.Vector2(...p)),48),0xe4dac4,x,0,z)
  for(const [rad,y,w,hex] of [[.422,.718,.018,brass],[.311,.047,.019,brass],[.408,.638,.009,champagne]]){
   pots.put(new T.TorusGeometry(rad,w,6,38),hex,x,y,z,PI*.5)
  }
  pots.put(new T.CylinderGeometry(.361,.3,.06,36),0x5d503c,x,.646,z)
  const leaf=(cx,cy,cz,angle,lift,size,c)=>{
   const g=new T.BufferGeometry()
   const p=[0,0,0,.34,.026,.142,.49,.094,0,.34,.026,-.142,1,.18,0]
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex([0,1,2,2,3,0,1,4,2,2,4,3]);g.computeVertexNormals()
   leaves.put(g.scale(size,size,size),c,cx,cy,cz,0,angle,lift)
  }
  const palette=tall?[0x29462b,0x516b32,0x7a884e,0x809555,0x566d3f]:[0x344e39,0x536a35,0x778643,0x9b9a52,0x52704f]
  const base=[x,.66,z],fork=[x+.08*sin(a+1),tall?1.49:1.22,z-.035]
  limbs.rod(base,fork,.048,0x775234,.033)
  for(let k=0;k<12;k++){
   const u=k*2.4+a,reach=.15+r()*.42,h=(tall?1.83:1.46)+r()*(tall?1.12:.67)
   const mid=[fork[0]+.34*reach*cos(u),fork[1]+.27+r()*.15,fork[2]+.34*reach*sin(u)]
   const v=[x+reach*cos(u),h,z+reach*sin(u)]
   limbs.rod(fork,mid,.018,0x65462e,.012,5)
   limbs.rod(mid,v,.012,0x654934,.008,5)
   for(let j=0;j<5;j++){
    const angle=u+j*2.4
    const t=j*.17+.29
    const branch=v.map((n,d)=>n*t+mid[d]*(1-t))
    const tip=[branch[0]+.24*cos(angle),branch[1]+.12+.15*r(),branch[2]+.24*sin(angle)]
    limbs.rod(branch,tip,.006,0x695135,.0025,4)
    for(let m=0;m<15;m++){
     const s=r(),point=tip.map((n,d)=>n*s+branch[d]*(1-s))
     leaf(...point,angle+r()*6.2,r()*1.72-.85,.102+r()*.148,palette[Math.floor(r()*5)])
    }
   }
  }
 }
 scene.add(pots.mesh(stoneMaterial(),'Jardinières'))
 scene.add(limbs.mesh(stoneMaterial(),'Oliviers · bois'))
 scene.add(leaves.mesh(material(`
  float l=abs(dot(N,sun));
  float a=cos(atan(v.z,v.x)*8.)*.5+.5;
  c*=.65+.45*l+.19*a+.09*(v.y-1.85);
  c+=vec3(.092,.083,.024)*(1.-l)+.054*shine;
 `),'Oliviers · feuilles'))
}
