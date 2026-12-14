import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { lightGLSL } from './light.js'
import { rng } from './finishes.js'

const vs=`
varying vec2 screenUV;
void main(){screenUV=uv;gl_Position=vec4(position.xy,0.,1.);}
`
const march=`
varying vec2 screenUV;
uniform mat4 fromClip;
uniform sampler2D zScene;
uniform vec3 eye;
`+lightGLSL+`
void main(){
  vec4 p=fromClip*vec4(screenUV*2.-1.,texture2D(zScene,screenUV).r*2.-1.,1.);
  vec3 delta=p.xyz/p.w-eye;
  float lengthRay=min(length(delta),34.);
  vec3 view=normalize(delta);
  vec3 a=solarUV(eye),b=solarUV(eye+view*lengthRay);
  vec3 light=vec3(0.);
  float randomOffset=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  // Integrate scattering along the visible segment only, including shadows.
  for(int i=0;i<36;i++){
    float t=(float(i)+randomOffset)/36.;
    vec3 q=mix(a,b,t);
    vec3 flux=textureLod(sunColor,q.xy,2.56).rgb;
    float shade=visibleSun(q);
    float cloud=.18+2.45*smoothstep(.085,.29,dot(flux,vec3(.25,.5,.25)));
    light+=flux*cloud*shade;
  }
  float phase=.59+pow(max(dot(view,sunDirection),0.),4.)*1.98;
  vec3 radiance=light*sunlight*lengthRay*(.0056/36.)*phase;
  gl_FragColor=vec4(radiance,lengthRay*.03);
}
`
const grade=`
varying vec2 screenUV;
uniform sampler2D beauty,zScene,volume;
uniform vec2 pixel;
uniform float candle,amber;
float depth(vec2 uv){
 float z=texture2D(zScene,uv).r;
 return 4.8/(80.-z*79.94);
}
float contact(vec2 uv){
 float center=depth(uv);
 vec2 v=vec2(.713,.701);
 float sum=0.;
 for(int i=0;i<12;i++){
    float s=(.0025+.0021*float(i))*min(1.,5./center);
    vec2 shift=v*s*vec2(pixel.x/pixel.y,1.);
    float d=center-depth(uv+shift);
    float e=center-depth(uv-shift);
    sum+=smoothstep(.005,.055,d)*(1.-smoothstep(.14,.45,d))*smoothstep(-.025,.041,d+e);
    v=mat2(-.737,.675,-.675,-.737)*v;
 }
 return 1.-.72*sum/12.;
}
void main(){
 vec2 st=screenUV;
 vec3 raw=texture2D(beauty,st).rgb;
 vec3 glow=vec3(0.);
 for(int i=2;i<=6;i++){
    vec3 c=textureLod(beauty,st,float(i)).rgb;
    glow+=max(c-.19,0.)*(.036+candle*.053);
 }
 vec3 veil=texture2D(volume,st).rgb;
 float dist=depth(st);
 vec3 air=mix(vec3(.073,.076,.123),vec3(.185,.098,.061),amber);
 air=mix(air,vec3(.018,.024,.061),candle);
 vec3 color=mix(raw*contact(st),air,1.-exp(-dist*(.0034+.001*candle)))+veil+glow;
 vec2 c=st-.5;
 color*=1.-dot(c,c)*.62;
 // Soft shoulder preserves the individual coloured channels in the glass.
 color*=.83;
 color=max(vec3(0.),color-.004);
 color=(color*(2.34*color+.119))/(color*(2.24*color+.84)+.167);
 color=mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,1.025);
 gl_FragColor=vec4(max(color,vec3(0.)),1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.005;
}
`
export function pipeline(renderer,scene,camera,lights){
  const hdr=renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType
  const target=new T.WebGLRenderTarget(8,8,{type:hdr,depthTexture:new T.DepthTexture(8,8),generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,samples:2})
  const mist=new T.WebGLRenderTarget(4,4,{type:hdr,depthBuffer:false})
  const u={...lights.u,zScene:{value:target.depthTexture},beauty:{value:target.texture},volume:{value:mist.texture},
    eye:{value:camera.position},fromClip:{value:new T.Matrix4()},pixel:{value:new T.Vector2()}}
  const pass=fragmentShader=>new FullScreenQuad(new T.ShaderMaterial({
    uniforms:u,vertexShader:vs,fragmentShader,depthTest:false,depthWrite:false}))
  const air=pass(march),finish=pass(grade)
  function resize(){
    const {width:w,height:h}=renderer.domElement
    target.setSize(w,h);mist.setSize(Math.ceil(w*.48),Math.ceil(h*.48))
    u.pixel.value.set(1/w,1/h)
  }
  function draw(h){
    renderer.info.reset()
    camera.updateMatrixWorld()
    lights.update(h)
    if(camera.rotation.x<camera.fov*Math.PI/360)lights.reflect(camera,h)
    u.fromClip.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse)
    renderer.setRenderTarget(target)
    renderer.render(scene,camera)
    renderer.setRenderTarget(mist)
    air.render(renderer)
    renderer.setRenderTarget(null)
    finish.render(renderer)
  }
  return {resize,draw}
}

export function dust(scene,lights){
  const r=rng(119)
  const g=new T.BufferGeometry(),points=[]
  for(let i=0;i<3600;i++)points.push((r()-.5)*10.8,.35+r()*14,12-r()*26)
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  const clock={value:0}
  const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{...lights.u,clock},vertexShader:lightGLSL+`
      uniform float clock;
      varying vec3 tint;
      void main(){
        vec3 p=position;
        p.x+=.16*sin(position.y*15.+clock*.33);
        p.y+=.22*sin(position.z*1.454+clock*.23);
        p.z+=.15*cos(position.x*11.+clock*.29);
        vec3 q=solarUV(p);
        vec3 lit=textureLod(sunColor,q.xy,2.1).rgb*sunlight*visibleSun(q);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(12./-mv.z,1.2,4.6);
        tint=(vec3(.098,.067,.029)+lit*.93)*smoothstep(.3,2.,-mv.z);
      }`,fragmentShader:`
      varying vec3 tint;
      void main(){gl_FragColor=vec4(tint,1.-smoothstep(.0,.5,length(gl_PointCoord-.5)));}
    `})
  const motes=new T.Points(g,material)
  motes.name='Poussière'
  scene.add(motes)
  return t=>clock.value=t
}
