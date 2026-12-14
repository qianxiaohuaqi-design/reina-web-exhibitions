import * as T from '../vendor/three.module.js'
import {PI,tau,V} from './geometry.js'
export const parameters=()=>({
  uCandle:{value:1},uDay:{value:1},uTime:{value:0},uTint:{value:new T.Color(1,.86,.64)},
  uHaze:{value:1},uExposure:{value:1},uSky:{value:1}
})
const stops=[
 // daylight, candle, shafts, exposure, environment, window intensity, fresco, tint, sky, altar
  [.52,.98,.55,1.04,.41,2.66,.67,0xffdfba,0xb0cbe7,.36],
  [1,.85,1.0,1.0,.52,3.72,.815,0xffe1af,0xd9e7ff,.45],
  [.64,1.22,.92,1.08,.48,3.71,.62,0xffab57,0xf8c5a0,.36],
  [.075,1.57,.037,1.19,.188,.255,.153,0xffab54,0x809ace,.118]
]
export function lighting(scene,ctx,u){
  const {mat:m}=ctx
  const sky=new T.HemisphereLight(0xffffef,0x86563f,1), key=new T.DirectionalLight(0xffe7c9,2.2)
  key.position.set(3.49,9.47,-4.39);key.target.position.set(-1.98,1.6,.55)
  key.castShadow=true;key.shadow.mapSize.set(2048,2048)
  Object.assign(key.shadow.camera,{left:-9.5,right:9.5,top:12,bottom:-11,near:.33,far:24})
  key.shadow.normalBias=.022;key.shadow.bias=-.00022;key.shadow.radius=2
  const sun=new T.PointLight(0xffce78,15,8,1.65);sun.position.set(0,6.92,-8.43)
  const lit=new T.PointLight(0xffbd79,6,6,1.87);lit.position.set(.34,2.75,-6.44)
  const fill=new T.DirectionalLight(0xffecd7,1.01);fill.position.set(-4,3,6)
  scene.add(sky,key,key.target,sun,lit,fill)
  scene.background=new T.Color(0x261912)
  const start=new T.Color(),dest=new T.Color(),now=[],target=[]
  let index=-1
  return (v,t,dt,instant=false)=>{
    if(index!==v){index=v;target.splice(0,10,...stops[v]);dest.set(target[7]);start.set(target[8])}
    const factor=instant?1:1-Math.exp(-dt*2.49)
    for(let i=0;i<target.length;i++)now[i]=T.MathUtils.lerp(now[i]??target[i],target[i],factor)
    u.uTime.value=t;u.uDay.value=now[0];u.uCandle.value=now[1];u.uHaze.value=now[2];u.uExposure.value=now[3]
    u.uTint.value.lerp(dest,factor);sky.color.lerp(start,factor)
    sky.intensity=.195+now[0]*.56;key.intensity=now[0]*2.13
    key.color.copy(u.uTint.value);fill.color.copy(sky.color)
    fill.intensity=.13+now[0]*.481
    sun.intensity=now[0]*8+.27;sun.color.copy(u.uTint.value)
    lit.intensity=(2.19+now[0]*2.71)*(.969+.031*Math.sin(t*4.52))
    scene.environmentIntensity=now[4]
    m.glass.color.copy(sky.color).multiplyScalar(now[5])
    m.sun.color.copy(u.uTint.value).multiplyScalar(1.13+now[0]*6.1)
    m.fresco.emissiveIntensity=now[6];m.fresco.emissive.copy(sky.color)
    m.altar.emissiveIntensity=now[9]
  }
}

export function life(scene,ctx,u){
  const pos=[],phase=[]
  let rng=773
  const random=()=>{rng=(rng*16807)%2147483647;return rng/2147483647}
  for(let i=0;i<2850;i++){
    pos.push((random()-.5)*6.31,.35+random()*8.52,random()*16.52-8.73)
    phase.push(random()*tau)
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geom.setAttribute('phase',new T.Float32BufferAttribute(phase,1))
  const dust=new T.Points(geom,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:u,
    vertexShader:`attribute float phase;uniform float uTime,uDay;varying float strength;
      void main(){
        vec3 p=position;
        p.x+=cos(uTime*.189+phase)*.21;p.y+=sin(uTime*.154+phase*2.)*.319;
        vec4 v=modelViewMatrix*vec4(p,1.);
        strength=(.43+.41*sin(uTime*1.06+phase*5.))*(.18+uDay)*smoothstep(.4,2.,-v.z)*(1.-smoothstep(6.,15.,-v.z));
        gl_Position=projectionMatrix*v;gl_PointSize=clamp(12./-v.z,1.,3.8);
      }`,
    fragmentShader:`varying float strength; void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.67,1.,.39,strength*(1.-smoothstep(.05,.5,d)));}`
  }))
  scene.add(dust)
  const sprites=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
  sprites.setAttribute('centre',new T.InstancedBufferAttribute(new Float32Array(ctx.candles.flat()),3))
  sprites.instanceCount=ctx.candles.length
  const flames=new T.Mesh(sprites,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    vertexShader:`attribute vec3 centre;uniform float uTime;varying vec2 local;varying float amp;
      void main(){float p=dot(centre,vec3(17.,38.,9.));
        amp=.98+.091*sin(p+uTime*9.)+.069*sin(p*1.73+uTime*17.);
        vec4 v=modelViewMatrix*vec4(centre,1.);local=position.xy;
        v.xy+=vec2(position.x+.0028*sin(p+uTime*5.),position.y+.041*amp);
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader:`varying vec2 local; varying float amp; uniform float uCandle;
      void main(){
        float d=length(local);
        float f=length(vec2((local.x+.004*sin(local.y*60.))*(1.+clamp(local.y*10.,-.36,.9)),local.y*.33/amp));
        float blaze=1.-smoothstep(.006,.016,f);
        float aura=pow(max(0.,1.-2.*d),6.)*.44+.115*exp(-d*7.);
        gl_FragColor=vec4((vec3(1.,.358,.062)*aura*uCandle+vec3(6.,3.3,.92)*blaze)*amp,1.);
      }`
  }))
  flames.frustumCulled=false;scene.add(flames)
}
