import * as T from 'three'
import {clamp} from './navigation.js'

export function rng(seed){
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
// A periodic relief plate. RG locates the source of each dab, B mixes pigment,
// alpha is ridged impasto. Broken bristle ends are individual, not screen noise.
function brushPlate(){
 const n=768,buf=new Uint8Array(n*n*4),r=rng(678)
 buf.fill(128)
 for(let j=0;j<30800;j++){
  const x=r()*n,y=r()*n, a=x*2*Math.PI/n,b=y*2*Math.PI/n
  const dir=.55*Math.sin(a*5+Math.sin(8*b))+.51*Math.cos(b*9+a*2)+(r()-.5)*1.6
  const cx=Math.cos(dir),cy=Math.sin(dir),rx=4+r()*9,ry=1.35+r()*3
  const tone=30+195*r(),base=2*r(),p=3*r()
  for(let i=-14;i<=14;i++)for(let k=-14;k<=14;k++){
   const u=(cx*i+cy*k)/rx,v=(-cy*i+cx*k)/ry+.16*u*u
   // Bristles can cut the squared tangential term to 0.6 at most.
   // Skip pixels guaranteed to lie outside the widest possible profile.
   if(v*v+.599*u*u>1)continue
   const bristle=Math.sin(v*13+p+.33*u)+.6*Math.sin(v*29+base)
   const depth=1-v*v-u*u*(1+bristle*.25)
   if(depth<0 || depth<.24*r())continue
   const o=(((Math.floor(x)+i+n)%n)+((Math.floor(y)+k+n)%n)*n)*4
   buf[o]=128-i*8;buf[o+1]=128-k*8
   buf[o+2]=tone+bristle*9
   buf[o+3]=clamp(122+33*v+bristle*19+(depth<.18?(v>0?55:-65):0),0,255)
  }
 }
 const plate=new T.DataTexture(buf,n,n)
 plate.wrapS=plate.wrapT=T.RepeatWrapping
 plate.magFilter=T.LinearFilter;plate.minFilter=T.LinearMipmapLinearFilter
 plate.generateMipmaps=true;plate.needsUpdate=true
 return plate
}

// Reconstruct the point on the mesh from the current perspective depth.
// The brush coordinates are measured in metres. Each scale is fixed in space,
// with a continuous blend between neighbouring levels when the lens changes.
const pigment=`
varying vec2 vUv;
uniform vec2 size;
uniform sampler2D sceneMap,plate,depthMap;
uniform mat4 unproject,viewProjection;
uniform vec3 eye;
uniform float time,day,strength,pixelAngle;
uniform int motif;
vec3 paint(vec2 p){
 return sqrt(max(texture2D(sceneMap,clamp(p,.0001,.9999)).rgb,vec3(.0)));
}
vec3 world(vec2 uv,float depth){
 vec4 p=unproject*vec4(2.*vec3(uv,depth)-1.,1.);
 return p.xyz/p.w;
}
vec2 project(vec3 p){
 vec4 v=viewProjection*vec4(p,1.);
 return v.xy/v.w*.5+.5;
}
void main(){
 vec2 uv=vUv;
 float z=texture2D(depthMap,uv).x;
 vec3 point=world(uv,z),ray=normalize(point-eye);
 bool sky=z>.999995;
 if(sky)point=ray*90.;
 float depth=sky?90.:length(point-eye);
 float footprint=max(.000035,depth*pixelAngle);
 vec3 dx=dFdx(point),dy=dFdy(point);
 vec3 n=cross(dx,dy);
 n/=max(1.e-12,length(n));
 // Choose two material planes. We never rotate the grain towards the viewer.
 float top=sky?0.:smoothstep(.53,.84,abs(n.y));
 bool water=(motif==0||motif==1||motif==7)&&abs(point.y)<(motif==7?.151:.07)&&top>.65;
 float vert=sky?.39:water?.415:motif==2?1.78:motif==5?1.42:(motif==3||motif==4)?.85:motif==6?.71:1.18;
 vec3 coord=point;
 if(water){coord.z+=time*.056;coord.x+=.045*sin(point.z*1.6-time);}
 vec2 onWall=vec2(coord.z*.654+coord.x,coord.y+.136*coord.x-.255*coord.z);
 vec2 onGround=vec2(coord.x+.27*coord.z,coord.z-.22*coord.x);
 float oct=log2(max(.045,footprint*712.));
 float span=exp2(floor(oct)),blend=smoothstep(0.,1.,fract(oct));
 // Blend samples, never interpolated UV coordinates. Even a small change
 // in the depth derivative on a curved surface must not drag the brush.
 vec2 base=(top>.999?onGround:onWall)*vec2(1.,1./vert);
 if(sky)base=vec2(atan(ray.x,-ray.z),asin(clamp(ray.y,-1.,1.))/.53)*90.;
 vec4 small=textureLod(plate,base/span,.24);
 vec4 large=textureLod(plate,base/(span*2.),.24);
 if(top>.001&&top<=.999){
  vec2 groundUV=onGround*vec2(1.,1./vert)/span;
  small=mix(small,textureLod(plate,groundUV,.24),top);
  large=mix(large,textureLod(plate,groundUV*.5,.24),top);
 }
 vec4 s=mix(small,large,blend);
 vec2 secondary=sky?base:vec2(coord.z*.81+coord.x,coord.y-.65*coord.z+coord.x*.19);
 vec2 u=(secondary.yx+coord.z*.13)*2.1/span,v=(secondary*.35+coord.xy*.04)/span;
 vec4 d=mix(textureLod(plate,u+.12,.85),textureLod(plate,u*.5+.12,.85),blend);
 vec4 l=mix(textureLod(plate,v-.23,.0),textureLod(plate,v*.5-.23,.0),blend);
 vec2 dip=((small.rg-.5)*(1.-blend)+2.*(large.rg-.5)*blend)*span*.039;
 vec3 along=mix(vec3(.81,.04,.39),vec3(1.,0.,.18),top);
 vec3 across=mix(vec3(0.,1.,0.),vec3(-.23,0.,.96),top);
 vec3 shifted=point+along*dip.x+across*dip.y*vert;
 vec2 uv2=project(shifted+(sky?eye:vec3(0.)));
 vec2 offset=clamp(uv2-uv,vec2(-8.)/size,vec2(8.)/size);
 float z2=texture2D(depthMap,uv+offset).x;
 float edge=1.-smoothstep(footprint*3.,footprint*9.,distance(world(uv+offset,z2),world(uv,z)));
 vec3 raw=paint(uv);
 vec3 load=paint(uv+offset);
 float hard=smoothstep(.05,.35,length(raw-load));
 vec3 col=mix(raw,load,(.29+.28*edge)*(1.-hard*.55));
 col=mix(col,paint(uv+offset*.42),.16);
 float lum=dot(col,vec3(.26,.59,.15));
 vec3 shadow=mix(vec3(.146,.157,.35),vec3(.11,.266,.36),s.b);
 col=mix(col,shadow,.245*(1.-smoothstep(.01,.41,lum)));
 col=lum+(col-lum)*1.085;
 float mist=1.-smoothstep(.0,1.,day);
 float dusk=smoothstep(2.,3.,day);
 float gold=exp(-pow(abs(day-2.)*2.,2.));
 col+=vec3(.01,.013,.04)*mist+vec3(.044,.006,-.021)*gold+vec3(.002,-.005,.034)*dusk;
 // Relief ridges catch a warmer raking light late in the day.
 float relief=(s.a-.48)*.252+(d.a-.48)*.08;
 float diffuse=.82+.3*abs(dot(n,normalize(vec3(day-1.25,.54,.3))));
 float value=(s.b-.5)*.174+(l.b-.5)*.069+(d.b-.5)*.035;
 vec3 chroma=(s.b-.5)*vec3(.067,-.029,-.095)+(d.b-.5)*vec3(-.052,.012,.077);
 col+=(value+relief*diffuse+chroma+.006*sin(time*.87+l.b*9.+s.b*6.))*(1.-.36*lum);
 col*=1.023-.074*dot(uv-.5,uv-.5);
 col=clamp(col,.025,1.);
 gl_FragColor=vec4(mix(raw*raw,col*col,strength),1.);
 #include <colorspace_fragment>
}`

export function painter(renderer){
 function target(){
  const r=new T.WebGLRenderTarget(32,32)
  r.depthTexture=new T.DepthTexture(32,32,T.UnsignedIntType)
  r.depthTexture.minFilter=r.depthTexture.magFilter=T.NearestFilter
  return r
 }
 const buffer=target(),portalBuffer=target()
 const post=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uniforms={sceneMap:{value:null},depthMap:{value:null},plate:{value:brushPlate()},time:{value:0},
  unproject:{value:new T.Matrix4()},viewProjection:{value:new T.Matrix4()},eye:{value:new T.Vector3()},
  day:{value:0},size:{value:new T.Vector2()},strength:{value:1},pixelAngle:{value:0},motif:{value:0}}
 const vertexShader='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}'
 const quad=new T.PlaneGeometry(2,2)
 const material=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,vertexShader,fragmentShader:pigment})
 post.add(new T.Mesh(quad,material))
 function draw(world,camera,dest,t,day,strength=1){
  const w=dest?dest.width:renderer.domElement.width,h=dest?dest.height:renderer.domElement.height
  const src=dest?portalBuffer:buffer
  src.setSize(w,h)
  camera.updateMatrixWorld(true)
  uniforms.sceneMap.value=src.texture;uniforms.depthMap.value=src.depthTexture;uniforms.size.value.set(w,h)
  uniforms.day.value=day;uniforms.time.value=t;uniforms.strength.value=strength
  uniforms.eye.value.copy(camera.position)
  uniforms.unproject.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse)
  uniforms.viewProjection.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  uniforms.pixelAngle.value=2/(camera.projectionMatrix.elements[5]*h)
  uniforms.motif.value=world.index??0
  world.update(t,day,camera)
  renderer.setRenderTarget(src);renderer.render(world.scene,camera)
  renderer.setRenderTarget(dest);renderer.render(post,cam)
  renderer.setRenderTarget(null)
 }
 // Read one depth sample only on a double click. This also picks GPU-displaced
 // petals, moving water and thin branches without raycasting every triangle.
 const pickScene=new T.Scene(),pickTarget=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const sample={value:new T.Vector2()},bytes=new Uint8Array(4)
 pickScene.add(new T.Mesh(quad,new T.ShaderMaterial({
  vertexShader,uniforms:{depthMap:{value:buffer.depthTexture},at:sample},
  fragmentShader:`uniform vec2 at;uniform sampler2D depthMap;
   void main(){float d=floor(texture2D(depthMap,at).x*16777215.+.25);
   gl_FragColor=vec4(floor(d/65536.),mod(floor(d/256.),256.),mod(d,256.),255.)/255.;}`
 })))
 draw.pick=(u,v,camera)=>{
  sample.value.set(u,v)
  renderer.setRenderTarget(pickTarget);renderer.render(pickScene,cam)
  renderer.readRenderTargetPixels(pickTarget,0,0,1,1,bytes);renderer.setRenderTarget(null)
  const depth=(bytes[0]*65536+bytes[1]*256+bytes[2])/16777215
  if(depth>.999995)return null
  return new T.Vector3(u*2-1,v*2-1,depth*2-1).unproject(camera)
 }
 return draw
}
