import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
// Palette values are painter's sRGB swatches. The shader encodes them once
// for the linear scene buffer used by the shared oil-paint pass.
const palettes={
 sky:['7f9bcd','448fd1','8574b6','39316e'],cloud:['fff0d5','ffffed','ffbf99','d68195'],
 mist:['f4c6ac','dcecf2','ffd492','cf82ac'],sunColor:['ff9c57','fff7bd','ffdc71','ff7278'],
 midsea:['61a4b2','28b7bc','4b9fae','636093'],deep:['495ba3','285f9a','354987','2a3670'],
 shadow:['6b6dae','4760a1','6555a2','4c4085'],chalk:['ffd8bb','fbe6bc','ffab66','d97488'],
 shore:['c2abb7','c6ae93','ca8775','986681'],grass:['939855','93ac47','ac8529','545271']
}
const shared=`
uniform float sec,day;
uniform vec3 sunDir,sky,cloud,mist,sunColor,midsea,deep,shadow,chalk,shore,grass;
varying vec3 P;
float h(vec2 q){
 vec3 a=fract(q.xyx*.1031);a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float N(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);
}
float foot(float x){return 7.28-.016*min(576.,x*x)+.83*sin(x*.39)+.44*sin(x*.188);}
vec3 air(vec3 c,float d){
 float opacity=1.-exp(-.000056*d*d*(1.84-.88*smoothstep(0.,1.,day)));
 return mix(c,mix(mist,sky,.21),min(.88,opacity));
}
void pigment(vec3 c){c=clamp(c,.02,1.);gl_FragColor=vec4(c*c,1.);}
`
const skyShader=`
void main(){
 vec3 ray=normalize(P-cameraPosition);
 vec2 q=vec2(ray.x+.72*ray.z+sec*.004,ray.y+.14*ray.z);
 float cloudiness=N(q*vec2(4.,7.)+.41*N(q*vec2(3.,13.)));
 float billows=cloudiness+.46*N(q*vec2(8.,24.))+.26*N(q*vec2(17.,55.))+.17*N(q*vec2(49.,110.));
 float lightBand=exp(-abs(ray.y-.164)*8.);
 vec3 c=mix(mist,sky,smoothstep(-.075,.53,ray.y+.145*cloudiness));
 c=mix(c,mix(cloud,mist,.31),smoothstep(.83,1.29,billows)*.84);
 c+=.056*(billows-.7)+.052*lightBand;
 float d=length(sunDir-ray);
 c+=sunColor*(.26*exp(-d*3.7)+.24*exp(-d*14.));
 c=mix(c,vec3(1.,.959,.797),1.-smoothstep(.022,.027,d));
 pigment(c);
}`
const stoneShader=`
void main(){
 vec3 n=normalize(cross(dFdx(P),dFdy(P)));
 vec2 v=vec2(P.x+.784*P.z,P.y);
 float chip=N(v*vec2(6.,4.)+P.x*.98);
 float strata=N(v*vec2(.12,2.35)+.36*chip+.34*sin(P.z*.78));
 float rain=N(v*vec2(2.7,.21)+.34*chip)+.6*N(v*vec2(7.3,.86));
 float flint=N(v*vec2(.27,13.5)+rain);
 float sun=dot(n,normalize(vec3(sunDir.x*1.36,.41+.7*sunDir.y,.64)));
 float blocks=N(v*vec2(.53,.24)+.53*chip);
 float light=smoothstep(-.42,.93,sun*.73+.33*(rain-.8)+.35*(strata-.5)+.53*(blocks-.5));
 light*=.32+.68*smoothstep(-.3,3.6,P.y);
 vec3 c=mix(shadow,chalk,light);
 c+=.13*(strata-.5)+.092*(flint-.5)+.089*(chip-.5);
 c+=vec3(.035,-.025,.026)*sin(P.y*3.+2.*chip);
 c=mix(c,grass*(.61+.57*light)+.12*(rain-.6),smoothstep(.37,.69,n.y)*smoothstep(6.,10.,P.y));
 c+=vec3(.115,.055,.01)*smoothstep(.38,.74,blocks)*smoothstep(2.,12.,P.y);
 c=mix(c,deep*(.54+.36*rain),.72*(1.-smoothstep(.22,1.5,P.y+.35*chip)));
 pigment(air(c,distance(cameraPosition,P)));
}`
const beachShader=`
void main(){
 vec2 q=P.xz;
 float v=N(q*1.4)+.48*N(q*6.)+.23*N(q*27.);
 float sand=N(q*102.)-.48;
 float slope=foot(q.x);
 float wet=1.-smoothstep(.4,3.1,q.y-slope+.26*sin(sec+q.x)+.47*v);
 float grassland=smoothstep(18.,24.1,q.y+.14*abs(q.x)+v);
 vec3 c=mix(shore,grass,grassland)*(.78+.27*v+.15*sand);
 c=mix(c,mix(shadow,mist,.26+.31*v),wet*.66);
 c=mix(c,shadow,.45*smoothstep(14.,27.,q.x+2.*v));
 c*=1.-.17*(1.-smoothstep(1.1,2.8,length((q-vec2(-6.4,16.))*vec2(.73,1.38))));
 c*=1.-.17*(1.-smoothstep(1.1,2.8,length((q-vec2(9.17,13.68))*vec2(.73,1.38))));
 c+=wet*.134*max(0.,sin(P.x*.22+P.z*.6));
 pigment(air(c,distance(cameraPosition,P)));
}`
const seaShader=`
uniform sampler2D tDiffuse;
varying vec4 uvMirror;
void main(){
 vec2 p=P.xz;
 float t=sec;
 vec3 ray=normalize(P-cameraPosition);
 float depth=clamp(.13-ray.y,0.,1.);
 float tide=foot(p.x)-p.y+smoothstep(24.,32.,-p.x)*99.;
 float swell=N(p*vec2(.31,.86)-vec2(.15,.31)*t);
 float edge=N(p*vec2(.86,3.42)-vec2(.11,.53)*t+1.45*swell);
 float grain=N(p*vec2(4.,18.)-.81*t+.86*edge);
 float sea=swell+.65*edge+.34*grain;
 vec3 c=mix(mix(mist,midsea,.62),midsea,smoothstep(.025,.172,-ray.y));
 float pocket=.54*smoothstep(.64,1.16,sea)+.34*smoothstep(.15,.6,-ray.y);
 c=mix(c,deep,pocket);
 vec2 st=uvMirror.xy/uvMirror.w;
 st+=vec2((swell-.5)*.022,(sea-1.)*.082+grain*.012);
 vec3 m=sqrt(texture2D(tDiffuse,clamp(st,.001,.999)).rgb);
 float dark=1.-smoothstep(.31,.85,m.g);
 c=mix(c,m,clamp(.14+.58*dark,.13,.75)*smoothstep(.027,.087,-ray.y));
 c+=.24*(edge-.5)+.084*(grain-.5)+.10*(swell-.5);
 float x=length(normalize(ray.xz)-normalize(sunDir.xz));
 float fire=exp(-x*6.9-abs(ray.y+sunDir.y)*1.5);
 c=mix(c,sunColor,fire*(.22+.93*smoothstep(.98,1.55,sea)));
 float dash=smoothstep(1.38,1.59,sea);
 float wave=sin(tide*1.96+t*1.32+swell*1.16+p.x*.19);
 float shoreBreak=(1.-smoothstep(1.,9.,tide))*smoothstep(.63,1.52,wave+.62*edge+.47*grain);
 float tideLine=(1.-smoothstep(.01,1.31,tide+1.3*(edge-.4)));
 float arch=length((p-vec2(-8.,-23.7))*vec2(1.,.82))-2.42;
 float needle=length((p-vec2(-15.35,-26.8))*vec2(.83,1.))-2.43;
 float spray=(1.-smoothstep(.21,2.31,min(arch,needle)+swell-.72))*smoothstep(.7,1.51,sea);
 float white=clamp(shoreBreak+dash*.67+.96*tideLine+spray,0.,1.);
 c=mix(c,mix(mist,vec3(.98,1.,.993),.71),white*.91);
 c=mix(mix(mist,deep,.33),c,smoothstep(.003,.054,-ray.y));
 pigment(c);
}`
const vertex=`varying vec3 P;
 void main(){
  P=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`
export function seaLight(scene){
 const u={sunDir:{value:new T.Vector3()},sec:{value:0},day:{value:0}}
 for(const [name,arr] of Object.entries(palettes)){
  u[name]={value:new T.Color()}
  if(typeof arr[0]==='string')palettes[name]=arr.map(hex=>new T.Color('#'+hex).convertLinearToSRGB())
 }
 const mat=(fragment,side=T.DoubleSide)=>new T.ShaderMaterial({uniforms:u,side,vertexShader:vertex,fragmentShader:shared+fragment})
 const dome=new T.Mesh(new T.SphereGeometry(244,48,24),mat(skyShader,T.BackSide))
 dome.material.depthWrite=false;dome.renderOrder=-9;scene.add(dome)
 const water=new Reflector(new T.PlaneGeometry(332,332,124,145),{textureWidth:912,textureHeight:544,clipBias:.002,multisample:0,
  shader:{uniforms:Reflector.ReflectorShader.uniforms,fragmentShader:shared+seaShader,
    vertexShader:`uniform float sec;uniform mat4 textureMatrix;varying vec3 P;varying vec4 uvMirror;
     void main(){
      vec3 q=position;
      q.z=.084*sin(.54*q.x+q.y*1.18+sec*1.45)+.054*sin(.52*q.y-.73*q.x+sec*1.02);
      P=(modelMatrix*vec4(q,1.)).xyz;
      uvMirror=textureMatrix*vec4(q,1.);
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
     }`}})
 water.rotation.x=-Math.PI*.5
 Object.assign(water.material.uniforms,u)
 scene.add(water)
 scene.fog=new T.FogExp2(0xedccbb,.015)
 const hemi=new T.HemisphereLight(0xfce6db,0x8778bb,1.87),sun=new T.DirectionalLight(0xffdaa8,2.01)
 scene.add(sun,hemi)
 function update(t,day){
  const i=Math.min(2,Math.floor(day)),f=day-i,blend=a=>T.MathUtils.lerp(a[i],a[i+1],f)
  u.sec.value=t;u.day.value=day
  for(const [name,a] of Object.entries(palettes))u[name].value.copy(a[i]).lerp(a[i+1],f)
  u.sunDir.value.set(blend([-.44,.31,-.693,-.812]),blend([.118,.94,.102,.025]),-1).normalize()
  sun.position.set(u.sunDir.value.x,.45+u.sunDir.value.y,.46)
  sun.color.copy(u.chalk.value).convertSRGBToLinear()
  hemi.color.copy(u.mist.value).convertSRGBToLinear();hemi.intensity=blend([2.68,2.31,2.46,1.84])
  scene.fog.color.copy(u.mist.value).convertSRGBToLinear()
 }
 return {stone:mat(stoneShader),sand:mat(beachShader),update}
}
