import * as T from '../tools/three/build/three.module.js'
import {finish,V,pi} from './carving.js'
import {build} from './nave.js'
import {candles} from './furniture.js'
import * as gl from './shaders.js'

const presets=[
  [[.883,.861,.868],[1.07,.937,.799],[1.02,1.15,1.31],[.652,.454,.253],[.586,.422,.228],[1,.467,.338],0],
  [[.946,.938,.939],[1.2,1.17,1.16],[.805,.995,1.203],[.554,.489,.362],[.424,.395,.322],[1,.613,.102],0],
  [[.824,.715,.751],[1.329,.787,.573],[.961,.707,.797],[.834,.394,.18],[.548,.291,.166],[-1,.41,.477],.14],
  [[.231,.311,.478],[.259,.392,.658],[.093,.169,.334],[.139,.215,.41],[.058,.112,.224],[-1,.621,-.233],1]
]
function target(w,h,depth=false,reflect=false,byte=false){
  const t=new T.WebGLRenderTarget(w,h,{type:byte?T.UnsignedByteType:T.HalfFloatType,depthBuffer:depth,
    minFilter:reflect?T.LinearMipmapLinearFilter:T.LinearFilter,generateMipmaps:reflect})
  if(depth)t.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType)
  return t
}
export async function engine(canvas){
  let r=new T.WebGLRenderer({canvas,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true})
  r.info.autoReset=false
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(69,1,.06,80), mirror=cam.clone()
  mirror.layers.set(1)
  cam.rotation.order=mirror.rotation.order='YXZ'
  let size=new T.Vector2(),slopes=new T.Vector2(),grain=new Uint8Array(256*256),zero=new T.Texture()
  let rng=124621
  const rand=()=>((rng=Math.imul(rng,1664525)+1013904223|0)>>>0)/4294967296
  for(let i=0;i<grain.length;i++)grain[i]=rand()*256
  let noise=new T.DataTexture(grain,256,256,T.RedFormat)
  noise.wrapS=noise.wrapT=T.RepeatWrapping
  noise.minFilter=T.LinearMipmapLinearFilter;noise.magFilter=T.LinearFilter;noise.generateMipmaps=true;noise.needsUpdate=true
  const loader=new T.TextureLoader()
  const loading=Promise.all([loader.loadAsync(window.images.ceiling),loader.loadAsync(window.images.altar)])
  const uniforms={}
  const set=(key,value)=>uniforms[key]?uniforms[key].value=value:uniforms[key]={value}
  const main=target(2,2,true),mirrorBuffer=target(2,2,true,true),ao=target(2,2)
  const names=['base','horizon','sky','direct','beamTint','sunDir']
  names.forEach(name=>set(name,new V()))
  for(let [key,value] of Object.entries({grains:noise,night:0,resolution:size,slopes,worldView:cam.matrixWorld,
    clockTime:0,fade:0,depthImage:main.depthTexture,mainImage:main.texture,airImage:ao.texture,
    reflecting:false,mirrorTex:zero,exposure:1,mapA:zero,mapB:zero,sunA:new T.Matrix4(),sunB:new T.Matrix4()}))set(key,value)
  const baseMat=new T.ShaderMaterial({vertexShader:gl.vertex,fragmentShader:gl.fragment,uniforms,side:T.DoubleSide})
  const onlyDepth=new T.ShaderMaterial({vertexShader:gl.vertex,fragmentShader:gl.depthFrag,side:T.DoubleSide})
  build();finish(scene,baseMat)
  scene.updateMatrixWorld(true)
  const screenCamera=new T.Camera(),plane=new T.PlaneGeometry(2,2)
  const passes=[gl.occlusion,gl.grade].map(fragmentShader=>new T.Mesh(plane,new T.ShaderMaterial({vertexShader:gl.screen,fragmentShader,uniforms,depthTest:false,depthWrite:false})))
  const history=[target(2,2,false,false,true),target(2,2,false,false,true)]
  let previous='',count=0,frame=0
  set('history',zero);set('historyWeight',0)
  const blit=new T.Mesh(plane,new T.ShaderMaterial({vertexShader:gl.screen,
    fragmentShader:`uniform sampler2D history;uniform vec2 resolution;
    uniform float historyWeight;varying vec2 tc;
    void main(){
      vec3 c=texture2D(history,tc).rgb;
      if(historyWeight<.25){
        vec2 o=.69/resolution;
        vec3 a=texture2D(history,tc+o).rgb,b=texture2D(history,tc-o).rgb;
        vec3 d=texture2D(history,tc+vec2(o.x,-o.y)).rgb,e=texture2D(history,tc+vec2(-o.x,o.y)).rgb;
        vec3 avg=(a+b+d+e)*.25;
        c=mix(c,avg,smoothstep(.17,.6,length(a-b)+length(d-e)+length(c-avg))*.381);
      }
      gl_FragColor=vec4(c,1.);
    }`,uniforms,depthTest:false,depthWrite:false}))
  const maps=[]
  function daylight(i){
    if(maps[i])return maps[i]
    const shadowCamera=new T.OrthographicCamera(-24,24,21,-21,.3,95)
    const center=new V(0,5,-4)
    shadowCamera.position.copy(center).addScaledVector(new V(...presets[i][5]).normalize(),47)
    shadowCamera.lookAt(center)
    shadowCamera.updateMatrixWorld()
    const matrix=new T.Matrix4().multiplyMatrices(shadowCamera.projectionMatrix,shadowCamera.matrixWorldInverse)
    const depth=target(3072,3072,true,false,true)
    scene.overrideMaterial=onlyDepth
    r.setRenderTarget(depth);r.render(scene,shadowCamera);r.setRenderTarget(null)
    scene.overrideMaterial=null
    maps[i]={matrix,depth}
    return maps[i]
  }
  let from=1,to=1,next=1,mix=1
  function lighting(dt){
    if(mix>=1&&next!==to){from=to;to=next;mix=0}
    mix=Math.min(1,mix+dt/1.72)
    if(mix===1)from=to
    let f=mix*mix*(3.-2.*mix)
    names.forEach((name,k)=>uniforms[name].value.fromArray(presets[from][k]).lerp(new V(...presets[to][k]),f))
    uniforms.sunDir.value.normalize()
    set('night',T.MathUtils.lerp(presets[from][6],presets[to][6],f))
    let a=daylight(from),b=daylight(to)
    set('sunA',a.matrix);set('mapA',a.depth.depthTexture)
    set('sunB',b.matrix);set('mapB',b.depth.depthTexture)
    set('fade',from===to?0:f)
  }
  const atmosphere=new T.Scene()
  function particles(count,candle){
    const coords=[],data=[]
    for(let i=0;i<count;i++){
      if(candle)coords.push(...candles[i].toArray())
      else coords.push((rand()-.5)*22,rand()*12,rand()*32-7)
      data.push(rand()*6.28,.48+rand())
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(coords,3))
    geo.setAttribute('sizes',new T.Float32BufferAttribute(data,2))
    let mat=new T.ShaderMaterial({uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
      vertexShader:`
        attribute vec2 sizes;
        varying float amp;
        uniform float clockTime,night;
        uniform vec2 resolution;
        void main(){
          vec3 p=position;
          float t=clockTime,phase=sizes.x;
          `+(candle?`amp=(.151+.661*night)*(.951+.056*sin(t*4.1+phase)+.046*sin(t*8.3-phase));`:`
          p.x+=.19*sin(phase+t*.37);p.y+=.27*cos(t*.241+phase);p.z+=.18*sin(t*.29+phase);
          amp=(.259+.174*sin(phase*11.+t*.857))*(1.-night*.79);`)+`
          vec4 eye=viewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*eye;
          float d=max(.5,-eye.z);
          gl_PointSize=clamp(resolution.y*`+(candle?'1.38/d,4.,256.':'.018*sizes.y/d,1.,6.')+`);
          `+(candle?'':'amp*=smoothstep(.61,2.2,d)*(1.-smoothstep(7.,23.,d));')+`
        }`,
      fragmentShader:`varying float amp;
        void main(){
          float d=length(gl_PointCoord-.5)*2.;
          `+(candle?`float b=pow(max(0.,1.-d),3.)*.44+exp(-d*15.)*.95;
          gl_FragColor=vec4(1.,.49,.134,b*amp);`:`
          gl_FragColor=vec4(1.,.907,.654,amp*smoothstep(1.,.0,d));`)+`
        }`})
    atmosphere.add(new T.Points(geo,mat))
  }
  particles(1300,false);particles(candles.length,true)
  const [ceiling,altar]=await loading
  for(let img of [ceiling,altar])img.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy())
  set('painting',ceiling);set('reredos',altar)
  window.images=null
  function resize(w,h){
    w=Math.round(w);h=Math.round(h)
    count=0;previous='';history.forEach(t=>t.setSize(w,h))
    size.set(w,h);cam.aspect=mirror.aspect=w/h;r.setSize(w,h,false)
    main.setSize(w,h);mirrorBuffer.setSize(Math.ceil(w*.38),Math.ceil(h*.38));ao.setSize(Math.ceil(w*.5),Math.ceil(h*.5))
    set('depthImage',main.depthTexture)
  }
  let time=0
  function draw(view,dt){
    time+=dt;r.info.reset()
    set('clockTime',time);set('exposure',view.exposure)
    lighting(dt)
    cam.position.set(view.x,view.y,view.z)
    cam.rotation.set(view.pitch,view.yaw,0)
    mirror.position.set(view.x,-view.y,view.z)
    mirror.rotation.set(-view.pitch,view.yaw,0)
    cam.fov=mirror.fov=view.fov
    const signature=[view.x,view.y,view.z,view.yaw,view.pitch,view.fov,view.exposure].map(n=>n.toFixed(5)).join(':')
    if(signature!==previous||mix!==1)count=0
    previous=signature
    const seq=[[-.375,-.125],[.375,.125],[-.125,.375],[.125,-.375],[-.3125,.3125],[.3125,-.3125],[.0625,.0625],[-.0625,-.0625]]
    const shift=count?seq[frame%8]:[0,0]
    cam.setViewOffset(size.x,size.y,...shift,size.x,size.y)
    mirror.updateProjectionMatrix()
    slopes.set(Math.tan(cam.fov*pi/360)*cam.aspect,Math.tan(cam.fov*pi/360))
    if(!count||frame%6===0){
      set('reflecting',true);set('mirrorTex',zero)
      r.setRenderTarget(mirrorBuffer);r.render(scene,mirror)
    }
    set('reflecting',false);set('mirrorTex',mirrorBuffer.texture)
    r.setRenderTarget(main);r.render(scene,cam)
    r.autoClear=false;r.render(atmosphere,cam);r.autoClear=true
    r.setRenderTarget(ao);r.render(passes[0],screenCamera)
    set('historyWeight',count/(count+1));set('history',history[1].texture)
    r.setRenderTarget(history[0]);r.render(passes[1],screenCamera)
    set('history',history[0].texture)
    r.setRenderTarget(null);r.render(blit,screenCamera)
    history.reverse();count=Math.min(7,count+1);frame++
  }
  return {draw,resize,select:i=>{next=i},stats:r.info.render,instant(i){from=to=next=i;mix=1}}
}
