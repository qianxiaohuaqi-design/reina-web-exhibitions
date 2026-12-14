import * as T from 'three'
import {transition} from './navigation.js'

const levels=[
  // sky, direct, reflections, glass, oculus, shafts, warmth, candles, fresco, exposure
  [.52,1.45,.43,1.15,3.51,.776,.14,1.17,1.27,.895],
  [.952,2.18,.564,1.52,4.83,1.05,.215,.846,1.93,.884],
  [.531,1.976,.407,1.235,4.36,.89,1,1.132,1.412,.931],
  [.165,.21,.181,.084,.452,.053,.02,1.68,.338,1.069]
]
const clouds=new T.Color(0xbad4ff),honey=new T.Color(0xffa34d),dusk=new T.Color(0x8494d4)
function mix(c,a,b,k,power){ c.copy(a).lerp(b,k).multiplyScalar(power) }

export function lighting(renderer,scene,m,flames,mobile){
  const blend=transition(levels[1]),sky=new T.HemisphereLight(0xffedd3,0xad7963,1)
  const sun=new T.DirectionalLight(0xffe0a8,2)
  sun.position.set(-6.92,11.4,-4.74);sun.target.position.set(0,2,0)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-13.1,right:13.1,top:12.2,bottom:-11.5,near:.1,far:31})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.setScalar(mobile?1024:2048);sun.shadow.bias=-.00045
  sun.shadow.normalBias=.016;sun.shadow.radius=2.48
  scene.add(sun,sky,sun.target)
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
  const practical=(x,y,z,color,range)=>{
    const p=new T.PointLight(color,1,range,2)
    p.position.set(x,y,z);scene.add(p);return p
  }
  const halo=practical(0,8.3,-9.586,0xffb445,8.4)
  const shrine=practical(0,3.6,-6.35,0xffcb99,6.7)
  const low=practical(0,2.29,1.34,0xffbc7f,6.8)
  const warm=new T.Color(0xffbb69),pale=new T.Color(0xffefce),rose=new T.Color(0xffac77)
  const flameGlow=particles(scene,flames,false)
  const dustGlow=particles(scene,null,true)
  const light={beam:{value:1},tint:{value:new T.Color()},corona:{value:1},time:{value:0}}
  return {
    light,
    change(i){blend.to(levels[i])},
    update(dt,t){
      const [power,direct,env,pane,disc,shaft,w,candle,ceiling,exp]=blend.advance(dt)
      const flicker=1+.058*Math.sin(t*5.076)+.049*Math.sin(t*9.38)+.053*Math.sin(t*12.34)
      renderer.toneMappingExposure=exp
      scene.environmentIntensity=env
      sky.intensity=power*1.03
      mix(sky.color,clouds,pale,w,1)
      mix(sun.color,pale,honey,w,1);sun.intensity=direct
      halo.intensity=disc*2.21;shrine.intensity=4.37*candle*flicker
      low.intensity=(1.61*power+candle)*flicker
      mix(m.glass.color,clouds,warm,w,pane)
      mix(m.ceiling.color,dusk,pale,Math.min(1,w+.54*power),ceiling)
      m.sun.color.setRGB(1,.531,.064).multiplyScalar(disc)
      m.fire.color.setRGB(1,.317,.032).multiplyScalar(candle*flicker*4.4)
      m.inner.color.setRGB(1,.793,.433).multiplyScalar(candle*6.2)
      m.atmosphere.flamePower.value=flicker*candle;m.atmosphere.skyPower.value=power
      light.beam.value=shaft;light.corona.value=disc
      mix(light.tint.value,clouds,rose,w,1)
      m.atmosphere.clock.value=t;light.time.value=t
      for(const fx of [flameGlow,dustGlow]){
        fx.time.value=t;fx.power.value=fx===dustGlow?.412+.69*shaft:candle
        fx.scale.value=renderer.domElement.height
      }
    }
  }
}

function particles(scene,flames,dust){
  let seed=23
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const pos=[],attrs=[]
  const count=dust?2011:flames.length
  for(let i=0;i<count;i++){
    if(dust)pos.push((random()-.5)*6.87,.58+random()*9.716,(i<1250?random()*5.89-10:random()*18-9))
    else pos.push(...flames[i].toArray())
    attrs.push(random()*12,random())
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geom.setAttribute('seed',new T.Float32BufferAttribute(attrs,2))
  const uniforms={time:{value:0},power:{value:1},scale:{value:900}}
  const mat=new T.ShaderMaterial({
    uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
      attribute vec2 seed;
      uniform float time,power,scale;
      varying float v;
      void main(){
        vec3 p=position;
        float phase=time*(.32+seed.y*.31)+seed.x;
        ${dust?'p+=vec3(sin(phase),cos(phase*.64),sin(.75*phase))*.228;':''}
        vec4 vp=modelViewMatrix*vec4(p,1.);
        float d=max(.01,-vp.z);
        gl_Position=projectionMatrix*vp;
        gl_PointSize=${dust?'clamp((.004+seed.y*.021)*scale/d,1.,4.7)':'clamp(.987*scale/d,4.,440.)'};
        v=power*${dust?'(.17+.61*seed.y)*smoothstep(.34,2.3,d)*(.68+.31*sin(2.*phase))':'(.89+.11*cos(17.*phase))'};
      }`,
    fragmentShader:`
      varying float v;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        float a=${dust?'pow(max(0.,1.-r*r),2.)*.79':'(.45*exp(-r*6.)+1.51*exp(-r*19.))*(1.-smoothstep(.72,1.,r))'};
        gl_FragColor=vec4(${dust?'vec3(1.,.735,.298)':'vec3(1.,.339,.055)'}*a*v,1.);
      }`
  })
  const points=new T.Points(geom,mat)
  points.name=dust?'Gold dust':'Candle aureoles';points.renderOrder=2
  scene.add(points)
  return uniforms
}

