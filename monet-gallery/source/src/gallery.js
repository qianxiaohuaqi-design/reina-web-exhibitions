import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {architecture,furniture,orchard,domeHeight,dusk} from './rotunda.js'
import {rng} from './paint.js'
import {works,width,height,radius,center,seats} from './navigation.js'

const vertex=`
varying vec3 p;
varying vec2 st;
void main(){
 st=uv;
 p=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`
const shared=`
varying vec3 p;
varying vec2 st;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float N(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
uniform sampler2D occlusion;
uniform mat4 toSun;
uniform float dusk;
float shade(vec3 pos){
 vec3 s=(toSun*vec4(pos,1.)).xyz*.5+.5;
 float v=0.;
 if(max(abs(s.x-.5),abs(s.y-.5))>.495)return 0.;
 for(int i=0;i<16;i++){
  float a=float(i)*2.39996;
  vec2 delta=vec2(cos(a),sin(a))*sqrt(float(i))*.00082;
  v+=step(textureLod(occlusion,s.xy+delta,0.).r+.0014,s.z);
 }
 return v*.0625;
}
float gauss(float d){return exp(-d*d);}
float light(vec3 v){
 // Project the curving ribs of the skylight onto floor and wall.
 vec2 q=v.xz+vec2(.69,.79)*(6.11-v.y);
 float r=length(q);
 float band=min(abs(r-2.55),min(abs(r-4.29),min(abs(r-6.05),abs(r-7.72))));
 float bars=abs(sin(atan(q.y,q.x)*20.))*r*.05;
 float thick=abs(sin(atan(q.y,q.x)*4.))*r*.25;
 float rim=smoothstep(8.68,9.4,r);
 float transom=.27*gauss(band*6.4)+.32*gauss(bars*8.45)+.29*gauss(thick*5.5);
 return max(.0,(1.-rim)*(1.-.17*transom)*smoothstep(.44,1.03,r))*(1.-.86*shade(v));
}
void emitColor(vec3 c){
 gl_FragColor=vec4(c*c,1.);
 #include <colorspace_fragment>
}`
const wall=`
void main(){
 vec2 v=p.xz;
 float a=atan(-v.x,-v.y);
 float k=mod(a+.3926991,.7853982)-.3926991;
 float x=length(v)*sin(k),y=p.y;
 vec2 rect=abs(vec2(x+.028,y-2.405))-vec2(3.097,1.827);
 float dist=length(max(rect,0.));
 float wash=gauss((abs(x)-1.39)*.8)*gauss((y-4.21)*1.05);
 float corner=smoothstep(3.26,4.18,abs(x));
 float head=gauss((y-4.84)*5.);
 float lamp=gauss((abs(x)-1.46)*2.25)*gauss((y-4.53)*1.48);
 float plaster=N(vec2(a*16.,y*1.85))+.45*N(vec2(a*149.,y*19.));
 float ao=.13*exp(-max(.0,5.01-y)*5.)+.088*corner+.154*exp(-y*5.1);
 ao+=.184*exp(-dist*7.2)+.235*exp(-dist*29.)+.083*gauss((y-.226)*65.);
 float paint=.778+.016*cos(a*3.0)+.027*sin(a*2.)+.02*(plaster-.74)-ao;
 vec3 c=vec3(paint)+vec3(.039,.026,.014);
 c+=vec3(1.,.88,.71)*(.12*wash+.194*lamp+.134*head+.035*gauss((y-.265)*15.));
 c+=light(p)*vec3(.214,.175,.118)-vec3(.074,.069,.052)*shade(p);
 c+=.016*(N(p.xz*96.+y*72.)-.5);
 c-=corner*gauss((y-1.5)*.88)*.091;
 if(y<.214)c*=.847+.09*smoothstep(.01,.065,y);
 if(abs(y-.19)<.012)c=vec3(.72,.591,.35);
 if(y<.036)c*=.77;
 float sconce=gauss((abs(x)-1.49)/(.44+max(0.,5.08-y)*.36))*gauss((y-4.12)*.59);
 vec3 twilight=c*vec3(.36,.389,.554)+vec3(.031,.026,.018);
 twilight+=vec3(1.,.673,.329)*(.53*sconce+.31*head+.12*gauss((y-.27)*12.));
 twilight+=vec3(.10,.082,.044)*exp(-dist*1.3);
 emitColor(mix(c,twilight,dusk));
}`
const ceiling=`
void main(){
 float r=length(p.xz);
 float a=atan(p.x,p.z);
 vec2 q=p.xz;
 float pane=hash(vec2(floor(a*6.366198),floor((r-.8)/1.75)));
 float clouds=N(q*.58)+.42*N(q*1.63)+.18*N(q*4.);
 vec3 col=mix(vec3(.498,.702,.891),vec3(1.02,1.,.945),smoothstep(.31,1.14,clouds));
 col=mix(col,vec3(1.,.979,.918),.11+.13*smoothstep(5.,9.23,r));
 col+=.058*(pane-.5)+.06*cos(a+.83)+.024;
 col-=.13*exp(-abs(r-9.24)*5.2);
 if(r<.72)col=vec3(1.,.94,.794);
 if(r>9.24){
  float shade=.797-.24*gauss((r-9.62)*3.37)-.26*gauss((r-10.69)*3.);
  col=vec3(shade+.048,shade+.016,shade-.034)+.11*gauss((r-9.92)*4.2);
  col+=.083*pow(.5+.5*cos(a*8.),8.);
 }
 vec3 twilight=mix(vec3(.058,.118,.259),vec3(.595,.385,.483),smoothstep(.21,1.,r/9.3))+.096*(clouds-.75);
 twilight+=.54*step(.9982,hash(floor(q*30.)));
 if(r>9.23)twilight=col*vec3(.61,.49,.48)+vec3(.38,.206,.083)*gauss((r-9.9)*3.);
 emitColor(mix(col,twilight,dusk));
}`
const stone=`
uniform sampler2D tDiffuse;
varying vec4 reflection;
float contact(vec2 pt,vec2 pos,float a){
 vec2 s=mat2(cos(a),sin(a),-sin(a),cos(a))*(pt-pos);
 float d=length(max(abs(s)-vec2(1.39,.349),0.));
 float f=length(max(abs(vec2(abs(s.x)-.96,s.y))-vec2(.092,.29),0.));
 return .30*exp(-3.9*d)+.35*exp(-17.*f);
}
float edge(float d,float t,float aa){return 1.-smoothstep(t-aa,t+aa,abs(d));}
void main(){
 vec2 v=p.xz;
 float a=atan(v.y,v.x);
 float r=length(v);
 float aa=max(.0001,fwidth(r)*.56);
 vec2 tile=mat2(.92388,-.382683,.382683,.92388)*v/1.84+.5;
 vec2 seam=abs(fract(tile+.5)-.5);
 vec2 fuzz=max(fwidth(tile),vec2(.0004));
 float grid=1.-min(1.,min(seam.x/fuzz.x,seam.y/fuzz.y));
 float base=N(v*1.1)+.5*N(v*3.7)+.28*N(v*14.);
 vec2 vein=v*vec2(.77,1.58)+base*.76;
 float tex=N(vein*3.)+.42*N(vein*12.)+.16*N(v*92.);
 float crevice=exp(-abs(tex-.62)*42.);
 float n=hash(floor(tile));
 float val=.657+.02*n+.041*(tex-.73)+.045*(base-.8)-.032*crevice-.087*grid;
 vec3 c=vec3(val+.045,val+.024,val-.006);
 float border=max(edge(r-8.14,.133,aa),edge(r-3.64,.088,aa));
 c=mix(c,vec3(.391,.413,.392)+.14*(tex-.6),border);
 float gilt=max(max(edge(abs(r-8.14)-.174,.018,aa),edge(abs(r-3.64)-.122,.016,aa)),edge(r-8.52,.012,aa));
 c=mix(c,vec3(.879,.722,.424),gilt);
 float ray=light(p);
 c+=ray*vec3(.337,.293,.219)-vec3(.075,.067,.034)*shade(p);
 c-=.227*exp(-max(0.,10.74-r)*3.3);
 float potDist=length(vec2(r-9.97,(mod(a+.00001,.7853982)-.3926991)*r));
 c-=.31*exp(-max(0.,potDist-.26)*6.)+.098*exp(-potDist*1.22);
 ${seats.map(([x,z,a])=>'c-=contact(v,vec2('+x+','+z+'),'+a+');').join('\n')}
 vec2 uv=reflection.xy/reflection.w;
 float frost=.00145+.0022*smoothstep(0.,9.,r);
 uv+=(vec2(base,tex)-.8)*.0052;
 vec3 m=vec3(0.);
 for(int i=0;i<14;i++){
  float a=float(i)*2.39996;
  vec2 u=uv+vec2(cos(a)*.57,sin(a))*sqrt(float(i))*frost;
  m+=texture2D(tDiffuse,u).rgb/14.;
 }
 float g=1.-normalize(cameraPosition-p).y;
 c=mix(c,c*vec3(.412,.417,.506)+vec3(.18,.099,.03)*gauss((r-9.64)*1.21),dusk);
 c=mix(c,sqrt(m),.108+.52*g*g+dusk*.126);
 c+=.017*(hash(gl_FragCoord.xy)-.5);
 emitColor(c);
}`
function raw(fragment){
 return new T.ShaderMaterial({vertexShader:vertex,fragmentShader:shared+fragment,side:T.DoubleSide,uniforms:{dusk}})
}
function shell(){
 const verts=[],idx=[]
 for(let i=0;i<=720;i++){
  const a=i*Math.PI/360
  let r=11.448
  for(const w of works)r=Math.min(r,(radius+.14)/Math.max(.01,Math.cos(w.angle-a)))
  for(const y of [-.05,5.47])verts.push(-r*Math.sin(a),y,-r*Math.cos(a))
  if(i){const j=i*2;idx.push(j-2,j-1,j,j,j-1,j+1)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx)
 return g
}
function frame(){
 // Mitered gilt sight edge, dark hollows, rubbed brass rails and outer walnut lip.
 const pos=[],col=[],indices=[]
 const profile=[
 [-.006,0,0x39231b],[.009,.017,0xe0b664],[.018,.019,0xffe1a2],[.022,.009,0x805029],
 [.029,.01,0xa98552],[.038,.036,0xe6b868],[.051,.041,0xa37030],[.061,.032,0x70411c],
 [.072,.045,0xad7938],[.081,.051,0xf1cd8e],[.094,.05,0xc5944f],[.103,.039,0x765131],
 [.107,.012,0x452a19],[.107,-.15,0x59412b]
 ]
 let i=0
 for(const [size,z,hex] of profile){
  const color=new T.Color(hex)
  for(const [x,y,k] of [[-1,-1,.84],[1,-1,.91],[1,1,1.12],[-1,1,1]]){
   pos.push(x*(width/2+size),y*(height/2+size),z)
   col.push(color.r*k,color.g*k,color.b*k)
  }
  if(i>0)for(let k=0;k<4;k++){
   const j=i+k,n=i+(k+1)%4
   indices.push(j-4,j,n,n,n-4,j-4)
  }
  i+=4
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(indices)
 return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
}
function plaque(w){
 const cv=document.createElement('canvas');cv.width=768;cv.height=440
 const c=cv.getContext('2d')
 c.fillStyle='#efede5';c.fillRect(0,0,768,440);c.fillStyle='#3a342c'
 c.font='bold 40px Georgia';c.fillText('CLAUDE  MONET',50,85)
 c.font='56px STSong, SimSun, serif';c.fillText(w.name,50,195)
 c.font='italic 37px Georgia';c.fillText(w.fr,50,259)
 c.fillRect(50,298,662,2)
 c.font='32px Georgia';c.fillText(w.year+'     /     Huile sur toile',50,368)
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return new T.Mesh(new T.PlaneGeometry(.337,.193),new T.MeshBasicMaterial({map:tex}))
}
function motes(scene){
 const random=rng(830),pts=[]
 for(let i=0;i<1050;i++){
  const a=random()*Math.PI*2,r=2+random()*7.3
  pts.push(Math.cos(a)*r,random()*4.95,Math.sin(a)*r)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const time={value:0}
 const dust=new T.Points(geometry,new T.ShaderMaterial({
  uniforms:{time},transparent:true,depthWrite:false,
  vertexShader:`uniform float time;varying float faint;
   void main(){
    vec3 pos=position;
    pos.x+=.24*sin(time*.16+pos.y);
    pos.y+=.12*sin(time*.42+pos.z);
    faint=.12+.27*pow(.5+.5*cos(pos.x*7.+time*.56),3.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
    gl_PointSize=clamp(18./gl_Position.w,1.,5.);
   }`,
  fragmentShader:`varying float faint;void main(){
    gl_FragColor=vec4(1.,.933,.715,faint*(1.-smoothstep(.0,.5,distance(gl_PointCoord,vec2(.5)))));
  }`
 }))
 scene.add(dust)
 return t=>time.value=t
}
export function gallery(targets){
 const scene=new T.Scene()
 scene.background=new T.Color(0xf8f6ee)
 scene.add(new T.HemisphereLight(0xfffaf0,0x9998ab,2.35))
 const key=new T.DirectionalLight(0xffebc9,2.1);key.position.set(4,6,-4);scene.add(key)
 const plaster=new T.Mesh(shell(),raw(wall))
 scene.add(plaster)
 const profile=[]
 for(let k=0;k<=48;k++){
  const r=9.29*k/48
  profile.push(new T.Vector2(r,domeHeight(r)+.015))
 }
 profile.push(new T.Vector2(9.34,5.36),new T.Vector2(11.55,5.36))
 scene.add(new T.Mesh(new T.LatheGeometry(profile,160),raw(ceiling)))
 const objects=new T.Scene()
 architecture(objects);furniture(objects);orchard(objects)
 const sun=new T.OrthographicCamera(-13.3,13.3,13.3,-13.3,.1,56)
 sun.position.set(13.8,20,15.8);sun.lookAt(0,0,0);sun.updateMatrixWorld()
 const shadow=new T.WebGLRenderTarget(2048,2048)
 shadow.depthTexture=new T.DepthTexture(2048,2048,T.UnsignedIntType)
 const sharedLight={
  toSun:{value:new T.Matrix4().multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse)},
  occlusion:{value:shadow.depthTexture}}
 Object.assign(plaster.material.uniforms,sharedLight)
 sharedLight.dusk=dusk
 const floor=new Reflector(new T.CircleGeometry(11.64,160),{multisample:0,textureWidth:960,textureHeight:600,
  shader:{uniforms:Reflector.ReflectorShader.uniforms,
   vertexShader:'uniform mat4 textureMatrix;varying vec4 reflection;'+vertex.replace('st=uv;', 'st=uv;reflection=textureMatrix*vec4(position,1.);'),
   fragmentShader:shared+stone}})
 Object.assign(floor.material.uniforms,sharedLight)
 floor.rotation.x=-Math.PI/2;scene.add(floor)
 const art=[],model=frame()
 for(const [i,w] of works.entries()){
  const group=new T.Group();group.rotation.y=w.angle;scene.add(group)
  const canvas=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map:targets[i].texture}))
  canvas.position.set(0,center,-radius)
  const border=model.clone();border.position.copy(canvas.position)
  const label=plaque(w);label.position.set(width/2+.411,1.496,-radius-.109)
  label.scale.setScalar(1.2)
  const back=new T.Mesh(new T.BoxGeometry(.421,.243,.028),new T.MeshBasicMaterial({color:0xb39365}))
  back.position.set(label.position.x,1.49,-radius-.126)
  group.add(canvas,border,label,back);art.push(canvas)
 }
 // The furniture and stonework are stationary. Store the sun's depth
 // once for the contact shadows, including leaf silhouettes on the walls.
 function bake(renderer){
  const previous=renderer.getRenderTarget()
  objects.overrideMaterial=new T.MeshBasicMaterial({side:T.DoubleSide})
  renderer.setRenderTarget(shadow);renderer.render(objects,sun);renderer.setRenderTarget(previous)
  objects.overrideMaterial.dispose();objects.overrideMaterial=null
  scene.add(...objects.children.slice())
 }
 const floatDust=motes(scene)
 return {scene,art,bake,update(t,light=0){dusk.value=light;floatDust(t)}}
}
