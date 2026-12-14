import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { solar } from './world.js'

const U=value=>({value})
export const lightGLSL=`
uniform mat4 sunMatrix;
uniform sampler2D sunColor, sunDepth;
uniform vec3 sunDirection, sunlight;
uniform float candle, amber;
vec3 solarUV(vec3 p){return (sunMatrix * vec4(p,1.)).xyz*.5+.5;}
float visibleSun(vec3 q){
  return smoothstep(-.0006,.0001,texture2D(sunDepth,q.xy).r-q.z);
}
`
const stoneGLSL=`
uniform sampler2D wearMap;
varying vec3 hall;
#ifdef PAVING
 uniform sampler2D mirror;
 uniform mat4 mirrorMatrix;
#endif
`+lightGLSL
// A fine relief from multiscale wear, in world units, keeps the relief stable
// across procedural pieces with unrelated UVs. Dampen it in the distance.
const relief=`
vec2 grainUV=hall.xz+hall.y*vec2(.634,.938);
float grain=texture2D(wearMap,grainUV*.61).r-.5;
float patina=texture2D(wearMap,grainUV*.174).r-.5;
float fleck=texture2D(wearMap,grainUV*2.9).r-.5;
float pitting=grain*.44+patina*.62+fleck*.28;
float castMetal=smoothstep(.26,.49,metalnessFactor);
roughnessFactor=clamp(roughnessFactor+(.92*grain+.66*patina)*(.42+.83*castMetal),.21,.93);
float verdigris=castMetal*(1.-smoothstep(-.235,-.086,pitting));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.034,.066,.046),.57*verdigris);
float reliefHeight=pitting;
#ifdef PAVING
  reliefHeight+=.18*texture2D(map,vMapUv).g;
#endif
vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
vec3 rx=cross(dy,normal),ry=cross(normal,dx);
float area=dot(dx,rx);
vec3 slope=(rx*dFdx(reliefHeight)+ry*dFdy(reliefHeight))*sign(area);
normal=normalize(normal-clamp(slope*(.00135+.00125*castMetal)/max(abs(area),1.e-8),vec3(-.11),vec3(.11)));
`
const surface=`
vec3 nWorld=normalize(transformDirectionByInverseViewMatrix(normal,viewMatrix));
float age=clamp(1.+grain*.72+patina*1.24+fleck*.36,.38,1.42);
vec3 direction=normalize(cameraPosition-hall);
vec3 q=solarUV(hall+nWorld*.037);
vec2 offset=vec2(.00034,.00019);
float visibility=.32*visibleSun(q)+.17*(
 visibleSun(q+vec3(offset,0.))+visibleSun(q-vec3(offset,0.))+
 visibleSun(q+vec3(-offset.y,offset.x,0.))+visibleSun(q-vec3(-offset.y,offset.x,0.)));
vec3 rays=mix(texture2D(sunColor,q.xy,.18).rgb,textureLod(sunColor,q.xy,2.38).rgb,.34);
float caustic=min(rays.x,min(rays.y,rays.z));
rays=max(vec3(0.),rays-caustic*.49);
float ndl=max(dot(nWorld,sunDirection),0.);
vec3 transmitted=(rays*rays*1.46+rays*.55)*sunlight*visibility;
vec3 shine=normalize(direction+sunDirection);
float glint=pow(max(0.,dot(nWorld,shine)),mix(18.,98.,metalnessFactor));
outgoingLight+=transmitted*ndl*(diffuseColor.rgb+.035+glint*(.31+metalnessFactor));
vec3 lamp=hall-vec3(hall.x<0.?-3.45:3.45,5.45,clamp((floor(hall.z/6.15)+.5)*6.15,-9.225,9.225));
float pool=(.32+.68*smoothstep(.1,1.55,length(lamp)))/(.39+dot(lamp,lamp));
vec3 bounce=vec3(1.,.392,.088)*(.07+candle*1.01);
outgoingLight+=bounce*(diffuseColor.rgb+.046)*(max(dot(nWorld,-normalize(lamp)),0.)+.23)*pool*3.55;
float roof=smoothstep(13.,20.5,hall.y);
outgoingLight+=roof*(.135-.049*candle)*vec3(.6,.73,1.0)*diffuseColor.rgb;
float distanceWall=5.68-abs(hall.x);
float edgeAO=.48+.52*smoothstep(-.28,.98,min(distanceWall,12.-hall.z)+hall.y*.28);
float bottomAO=.52+.48*smoothstep(-.12,.45,hall.y);
#ifdef PAVING
 bottomAO=.99;
 float dais=max(abs(hall.x)-2.4,hall.z+8.1);
 edgeAO*=.54+.46*smoothstep(-.2,.57,min(dais,hall.z+9.44));
 vec4 projected=mirrorMatrix*vec4(hall,1.);
 vec2 st=projected.xy/projected.w*.5+.5;
 st+=vec2(patina+grain,grain+fleck)*vec2(.003,.016);
 float gloss=pow(1.-abs(dot(direction,nWorld)),3.);
 vec3 glimmer=textureLod(mirror,clamp(st,.002,.998),2.3+patina*3.3).rgb;
 outgoingLight+=glimmer*(.055+.36*gloss)*(.98+grain*2.4+patina*1.05);
#else
 if(hall.y>3.9)edgeAO=mix(edgeAO,1.,.74);
#endif
outgoingLight*=age*bottomAO*edgeAO*vec3(.73,.78,.87);
`
function enrich(mat,uniforms){
  const isGlass=mat.userData.glass
  if(!mat.isMeshStandardMaterial&&!isGlass)return
  const floor=mat.userData.floor
  const vertex=`varying vec3 hall;\n`
  mat.customProgramCacheKey=()=>isGlass?'enamel':floor?'inlay':'paint'
  mat.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms)
    shader.vertexShader=vertex+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec4 hallPos=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        hallPos=instanceMatrix*hallPos;
      #endif
      hall=(modelMatrix*hallPos).xyz;
    `)
    if(!isGlass)shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+relief)
    const code=isGlass?`
      float height=smoothstep(3.8,17.,hall.y);
      vec3 inward=normalize(vec3(-hall.x,0.,-min(0.,hall.z+12.3)+min(0.,11.8-hall.z)*12.));
      float incidence=max(0.,dot(-inward,sunDirection));
      float key=pow(incidence,3.)*(1.32+amber);
      vec3 radiance=mix(vec3(1.08,1.15,1.49),vec3(1.62,1.16,.91),amber);
      radiance+=key*vec3(1.09,.91,.61);
      radiance=mix(radiance,vec3(.084,.16,.53),candle);
      float lead=min(outgoingLight.r,min(outgoingLight.g,outgoingLight.b));
      outgoingLight=(outgoingLight-.14*lead)*radiance*(.6+.66*height)*smoothstep(.005,.089,max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)));
    `:surface
    shader.fragmentShader=(isGlass?vertex+lightGLSL:(floor?'#define PAVING\n':'')+stoneGLSL)+shader.fragmentShader.replace('#include <opaque_fragment>',code+'\n#include <opaque_fragment>')
  }
}
export function illumination(renderer,scene,tex){
  function environment(){
    const pmrem=new T.PMREMGenerator(renderer)
    const room=new RoomEnvironment()
    scene.environment=pmrem.fromScene(room,.05).texture
    room.dispose();pmrem.dispose()
  }
  environment()
  const fill=new T.HemisphereLight(0xffeadf,0xa58083,1.03)
  const key=new T.DirectionalLight(0xffd9ae,.85)
  const rim=new T.DirectionalLight(0x9ebcff,.53)
  rim.position.set(-4,6,-7)
  const shrine=new T.PointLight(0xffbb6f,15,10,1.68)
  shrine.position.set(0,5.9,-8.35)
  scene.add(fill,key,rim,shrine)
  // A transmission buffer records only the backs of sun-facing windows.
  // A second depth pass stops their light at every moulding and column.
  const lens=new T.OrthographicCamera(-19,19,18,-18,.2,85)
  const target=new T.Vector3(0,9,-2.8)
  const colorRT=new T.WebGLRenderTarget(2048,2048,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  const depthRT=new T.WebGLRenderTarget(2048,2048,{depthTexture:new T.DepthTexture(2048,2048)})
  const reflection=new T.WebGLRenderTarget(720,448,{type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  const reflectCam=new T.PerspectiveCamera()
  const u={sunColor:U(colorRT.texture),sunDepth:U(depthRT.depthTexture),sunMatrix:U(new T.Matrix4()),
    mirror:U(reflection.texture),mirrorMatrix:U(new T.Matrix4()),
    wearMap:U(tex.wear),sunlight:U(new T.Vector3()),sunDirection:U(new T.Vector3()),candle:U(0),amber:U(0)}
  const panels=new T.Scene(), solids=new T.Scene(), black=new T.MeshBasicMaterial({color:0,side:T.DoubleSide})
  const floor=[]
  scene.updateMatrixWorld(true)
  scene.traverse(obj=>{
    if(!obj.isMesh)return
    const m=obj.material
    enrich(m,u)
    if(m.userData.floor){floor.push(obj);return}
    if(m.userData.glass||m.isMeshStandardMaterial){
      if(m.name==='Ombre'||m.name==='Fleurs de lys'||m.name==='Ciel étoilé')return
      const proxy=obj.clone(false)
      proxy.matrix.copy(obj.matrixWorld)
      proxy.matrixAutoUpdate=false
      if(m.userData.glass){
        proxy.material=new T.MeshBasicMaterial({map:m.map,side:T.BackSide})
        panels.add(proxy)
      }else{
        proxy.material=black
        solids.add(proxy)
      }
    }
  })
  const sky=new T.Color(0xffecdd),evening=new T.Color(0xffb578),midnight=new T.Color(0x738de0)
  let last=-100
  function update(h){
    if(Math.abs(last-h)<.003)return
    last=h
    const {dir,night,warmth}=solar(h)
    const intensity=(1-night)*1.1+.075
    u.sunDirection.value.fromArray(dir)
    u.candle.value=night;u.amber.value=warmth
    u.sunlight.value.set(4.2+3.4*warmth,4.01+.25*warmth,4.3-2.4*warmth).multiplyScalar(intensity)
    fill.color.copy(sky).lerp(evening,warmth*.49).lerp(midnight,night)
    fill.intensity=.39-.21*night
    key.position.copy(u.sunDirection.value)
    key.color.copy(sky).lerp(evening,warmth).lerp(midnight,night)
    key.intensity=.245-.175*night
    rim.intensity=.245-.15*night
    scene.environmentIntensity=.134-.101*night
    shrine.intensity=8+night*2.5
    lens.position.copy(target).addScaledVector(u.sunDirection.value,42)
    lens.lookAt(target);lens.updateMatrixWorld()
    u.sunMatrix.value.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse)
    renderer.setRenderTarget(colorRT);renderer.render(panels,lens)
    renderer.setRenderTarget(depthRT);renderer.render(solids,lens)
    renderer.setRenderTarget(null)
  }
  let previous=''
  function reflect(camera,h){
    const k=camera.matrixWorld.elements.join()+camera.fov+' '+camera.aspect+' '+h.toFixed(2)
    if(k===previous)return
    previous=k
    reflectCam.copy(camera,false)
    reflectCam.position.y*=-1
    reflectCam.rotation.x*=-1
    reflectCam.updateMatrixWorld()
    u.mirrorMatrix.value.multiplyMatrices(reflectCam.projectionMatrix,reflectCam.matrixWorldInverse)
    floor.forEach(o=>o.visible=false)
    renderer.setRenderTarget(reflection);renderer.render(scene,reflectCam)
    floor.forEach(o=>o.visible=true)
    renderer.setRenderTarget(null)
  }
  return {u,update,reflect,invalidate(){last=-100;previous='';environment()}}
}
