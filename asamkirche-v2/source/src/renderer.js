import * as T from 'three'

// Integrate a Gaussian shaft along the view ray analytically. Clip its effective
// length at the first opaque fragment (depth texture), including when inside it.
const finish=`
uniform sampler2D hdr,depth;
uniform mat4 unproject,viewToWorld;
uniform vec3 eye,tint;
uniform float beam,time,corona;
varying vec2 uv0;
float shaft(vec3 origin,vec3 axis,vec3 ray,float travel,float width){
  vec3 v=normalize(axis),o=eye-origin;
  float d=dot(ray,v);
  vec3 projected=ray-v*d;
  float rate=dot(projected,projected)+.003;
  float t=-dot(o,projected)/rate;
  vec3 q=o+ray*t;
  float y=dot(q,v);
  float radius=width*(1.+.051*max(y,0.));
  vec3 offset=(q-v*y)/radius;
  float spread=radius*inversesqrt(rate);
  float entry=smoothstep(-spread,spread,t)*smoothstep(-spread,spread,travel-t);
  float mask=smoothstep(-.34,1.73,y)*(1.-smoothstep(5.1,10.7,y));
  float stripes=.72+.262*cos(offset.z*9.6+.25*sin(time*.21))+.148*cos(offset.z*22.);
  return entry*mask*stripes*exp(-dot(offset,offset)*1.16)*min(2.1,spread);
}
void main(){
  vec4 p=unproject*vec4(uv0*2.-1.,texture2D(depth,uv0).r*2.-1.,1.);
  vec3 v=(viewToWorld*vec4(p.xyz/p.w,0.)).xyz;
  float dist=length(v);
  vec3 ray=v/dist;
  vec3 color=texture2D(hdr,uv0).rgb;
  float intensity=shaft(vec3(-4.22,8.34,-4.4),vec3(.626,-1.,.22),ray,dist,.584)
    +.46*shaft(vec3(-4.22,8.32,.05),vec3(.754,-1.,.38),ray,dist,.79)
    +.32*shaft(vec3(-4.22,8.28,4.4),vec3(.754,-1.,.38),ray,dist,.67)
    +.317*shaft(vec3(4.24,8.46,-4.41),vec3(-.584,-1.,.376),ray,dist,.572);
  color+=intensity*beam*tint*.201;
  vec3 center=vec3(0.,8.34,-10.31)-eye;
  float along=dot(center,ray);
  float radius=length(center-ray*along);
  float inFront=smoothstep(-4.67,-.12,dist-along)*step(.01,along);
  color+=vec3(1.,.449,.078)*corona*.304*exp(-radius*1.708)*inFront;
  vec3 soft=textureLod(hdr,uv0,3.45).rgb*.34+textureLod(hdr,uv0,5.27).rgb*.4+textureLod(hdr,uv0,6.38).rgb*.26;
  color+=max(vec3(0.),soft-.146)*.124;
  color+=vec3(.006,.007,.009)*(1.-exp(-dist*.085));
  color*=1.-.29*smoothstep(.21,.73,distance(vec2(.5),uv0));
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  gl_FragColor.rgb+=(grain-.5)/188.;
}`

export function pipeline(renderer,camera,scene,m,light,mobile){
  const hdr=renderer.extensions.has('EXT_color_buffer_float')
  const settings={type:hdr?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}
  const screen=new T.WebGLRenderTarget(1,1,{...settings,samples:mobile?0:2,depthTexture:new T.DepthTexture(1,1)})
  const mirror=new T.WebGLRenderTarget(1,1,settings)
  const reflected=camera.clone()
  const floor=scene.children.find(o=>o.material===m.pavement)
  m.atmosphere.mirrorMap.value=mirror.texture
  const pass=new T.ShaderMaterial({
    uniforms:{...light,hdr:{value:screen.texture},depth:{value:screen.depthTexture},eye:{value:camera.position},
      unproject:{value:camera.projectionMatrixInverse},viewToWorld:{value:camera.matrixWorld}},
    depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:finish
  })
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),pass)
  quad.frustumCulled=false
  const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const omissions=scene.children.filter(o=>o===floor||o.isPoints||
    (o.isInstancedMesh && o.count>56)||[m.gold,m.bronze,m.bright,m.frieze].includes(o.material))
  let lastMirror=-1,prevLight=-1,prevYaw,prevPitch
  renderer.info.autoReset=false
  function size(w,h){
    screen.setSize(w,h)
    const ratio=Math.min(.5,680/w)
    mirror.setSize(Math.ceil(w*ratio),Math.ceil(h*ratio))
    m.atmosphere.viewport.value.set(w,h)
    lastMirror=-1
  }
  function draw(t,force=false){
    renderer.info.reset()
    const moved=camera.position.x!==reflected.position.x||camera.position.z!==reflected.position.z||
      Math.abs(camera.rotation.y-prevYaw)>.0008||Math.abs(camera.rotation.x-prevPitch)>.0008||Math.abs(camera.fov-reflected.fov)>.02
    if(camera.rotation.x<camera.fov*.009 && (force||lastMirror<0||moved||prevLight!==light.beam.value)){
      prevLight=light.beam.value;prevYaw=camera.rotation.y;prevPitch=camera.rotation.x
      reflected.copy(camera)
      reflected.position.y*=-1;reflected.rotation.set(-prevPitch,prevYaw,0,'YXZ')
      for(const o of omissions)o.visible=false
      renderer.setRenderTarget(mirror)
      renderer.render(scene,reflected)
      for(const o of omissions)o.visible=true
      lastMirror=t
    }
    renderer.setRenderTarget(screen)
    renderer.render(scene,camera)
    renderer.setRenderTarget(null)
    renderer.render(quad,ortho)
  }
  return {size,draw}
}

