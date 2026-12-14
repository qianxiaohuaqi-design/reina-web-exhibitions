import * as T from '../vendor/three.module.js'
import { PI, tau } from './geometry.js'

function canvas(w,h,paint) {
  const c=document.createElement('canvas');c.width=w;c.height=h
  paint(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c)
  t.colorSpace=T.SRGBColorSpace; t.anisotropy=8
  t.wrapS=t.wrapT=T.RepeatWrapping
  return t
}

// A studio of virtual strip lights and clerestories for the rough metal reflections.
export function churchSky(renderer) {
  const w=512,h=256, pixels=new Float32Array(w*h*4)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=4*(y*w+x),a=tau*x/w, v=y/h
    const spot=(s,t,sw,sh)=>Math.exp(-Math.pow(Math.sin(a-s)/sw,2)-Math.pow((v-t)/sh,2))
    const warm=spot(0,.46,.19,.2)*1.2 +spot(1.57,.56,.11,.15)*5+spot(1.57,.5,.04,.07)*12+
        spot(.3,.82,.74,.018)*3.2+spot(.76,.36,.025,.07)*3
    const cool=spot(0,.68,.14,.1)*9+spot(.56,.72,.13,.18)*3.8+spot(-.36,.7,.14,.15)*3
    const d=.022+v*v*.28+Math.sin(a*15)**12*.12
    pixels.set([d+warm+.95*cool,d*.9+warm*.71+cool,d*.82+.38*warm+cool*1.07,1],i)
  }
  const tex=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.FloatType)
  tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true
  const pmrem=new T.PMREMGenerator(renderer), result=pmrem.fromEquirectangular(tex)
  pmrem.dispose();tex.dispose()
  return result.texture
}

export async function palette(sources,uniforms) {
  const images={}
  await Promise.all(Object.entries(sources).map(async([key,src])=>{
    const im=new Image();im.src=src;await im.decode();images[key]=im
  }))
  const maps={}
  for(const [key,im] of Object.entries(images)){
    let t=maps[key]=new T.Texture(im)
    t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true
  }
  const panel=(x,y,image=images.panels)=>canvas(768,768,(ctx,w,h)=>{
    let a=image.width/2
    ctx.drawImage(image,x*a+5,y*a+5,a-10,a-10,0,0,w,h)
  })
  const gridGlass=canvas(768,1024,(c,w,h)=>{
    const g=c.createRadialGradient(361,443,1,384,512,690)
    g.addColorStop(0,'#fffff6');g.addColorStop(.6,'#ffefd5');g.addColorStop(1,'#a18d65')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    c.lineWidth=4;c.strokeStyle='#705234'
    for(let j=-24;j<25;j++){
      c.beginPath()
      c.moveTo(j*73,0);c.lineTo(j*73+730,h);c.moveTo(j*73,0);c.lineTo(j*73-730,h);c.stroke()
    }
    c.lineWidth=12;c.strokeStyle='#5c4125'
    for(let j=1;j<=3;j++){
      c.beginPath();c.moveTo(0,j*h/4);c.lineTo(w,j*h/4);c.stroke()
      c.beginPath();c.moveTo(j*w/4,0);c.lineTo(j*w/4,h);c.stroke()
    }
  })
  const sun=canvas(1024,1024,(c,w,h)=>{
    c.translate(512,512)
    let g=c.createRadialGradient(0,0,5,0,0,520)
    g.addColorStop(0,'#fffdf1');g.addColorStop(.54,'#ffe2a4');g.addColorStop(.88,'#efad4a');g.addColorStop(1,'#ffe499')
    c.fillStyle=g;c.fillRect(-512,-512,1024,1024)
    for(let j=0;j<48;j++){
      c.rotate(tau/48);c.strokeStyle='#9d5926';c.lineWidth=j%4===0?6:2
      c.beginPath();c.moveTo(j%4===0?118:243,0);c.lineTo(513,0);c.stroke()
      c.beginPath();c.arc(414,27,33,0,tau);c.stroke()
    }
    for(let r of [123,132,239,253,363,379,454,480,497]){
      c.lineWidth=5;c.beginPath();c.arc(0,0,r,0,tau);c.stroke()
    }
  })
  const mat={}
  function finish(name,color,map,metalness,roughness,bumpScale=0,extra={}){
    let m=mat[name]=new T.MeshStandardMaterial({color,map:map||null,metalness,roughness,side:T.DoubleSide,...extra})
    m.name=name
    if(bumpScale) {m.bumpMap=map;m.bumpScale=bumpScale}
    m.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,uniforms)
      shader.vertexShader='varying vec3 vChapel;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvChapel=(modelMatrix*vec4(transformed,1.)).xyz;')
      shader.fragmentShader='varying vec3 vChapel; uniform float uCandle, uDay, uTime; uniform vec3 uTint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 p=vChapel;
        float rise=smoothstep(1.4,9.0,p.y);
        float alcove=abs(mod(p.z,4.)-2.);
        float d=length(vec3((abs(p.x)-3.17),p.y-1.95,abs(alcove-0.88)));
        float altarD=length(vec3(abs(p.x)-1.37,p.y-1.85,p.z+7.24));
        float flame=(0.95+.06*sin(uTime*3.7+p.z*5.)+.03*sin(uTime*11.2+p.x*1.2));
        float pools=(1./(.16+d*d*2.) + 1.55/(.19+altarD*altarD*1.4))*flame;
        float sideShade=smoothstep(2.75,4.1,abs(p.x));
        float under=1.-.44*sideShade*(exp(-abs(p.y-3.39)*3.)+exp(-abs(p.y-7.64)*3.));
        float edge=1.-.45*sideShade*(.55+.45*cos(1.570796*p.z));
        float ao=mix(0.57,1.21,rise)*under*edge;
        float windowD=length(vec3((abs(p.x)-3.85),p.y-6.12,alcove*.88));
        float haloD=length(vec3(p.x,p.y-6.94,p.z+9.34));
        float back=2.6/(.5+haloD*haloD*.62)+.65/(.6+windowD*windowD);
        vec3 indirect=(.005+.23*diffuseColor.rgb)*vec3(1.,.61,.33)*min(pools,2.28)*.146*uCandle;
        vec2 projected=vec2(p.x+.86*(6.42-p.y)-3.92,mod(p.z-.47*(6.42-p.y),4.)-2.);
        float spot=exp(-dot(projected*vec2(.79,1.38),projected*vec2(.79,1.38))*1.84)*uDay;
        float aperture=.2+.8*smoothstep(.025,.084,abs(projected.y));
        float specGate=.14+.86*abs(dot(inverseTransformDirection(normal,viewMatrix),normalize(vec3(.86,1.,-.47))));
        float lower=mix(.58,1.,smoothstep(.18,5.35,p.y));
        float shade=1.-.43*exp(-pow(abs(p.y-3.2)*1.3,2.))*(1.-smoothstep(-8.4,-6.05,-abs(p.z)));
        ao*=lower*shade*(.63+.37*smoothstep(-.75,.9,sin(2.03*p.z+p.y*.78)+.2*p.x));
        float dark=1.-.38*exp(-.83*abs(p.y-1.68))*smoothstep(2.58,3.96,abs(p.x));
        outgoingLight=outgoingLight*ao*dark+indirect*(.29+diffuseColor.rgb*1.15)
          +uTint*spot*aperture*specGate*diffuseColor.rgb*1.36
          +diffuseColor.rgb*uTint*back*uDay*.157;
        #include <opaque_fragment>
      `)
    }
    return m
  }
  const W=0xffffff
  finish('gold',W,maps.leaf,.91,.248,.003)
  finish('bright',0xffedcc,maps.leaf,.89,.207,.0016)
  finish('bronze',0x96674a,maps.leaf,.88,.33,.004)
  finish('pearl',W,maps.pearl,.07,.43,.003)
  finish('blue',0x84999c,maps.pearl,.1,.46,.003)
  finish('slate',0x4c4545,maps.pearl,.22,.37,.005)
  finish('rosso',W,maps.rosso,.12,.33,.002)
  finish('wine',0x865958,maps.rosso,.12,.33,.002)
  finish('wood',W,maps.wood,.03,.4,.003)
  finish('woodDark',0x955f4a,maps.wood,.05,.38,.003)
  finish('redVelvet',0x6c1220,null,0,.87)
  finish('wax',0xffecbb,null,0,.55,0,{emissive:0xff8130,emissiveIntensity:.068})
  finish('inlay',W,panel(0,0),.48,.385,.026)
  finish('plaster',W,panel(1,0),.19,.44,.023)
  finish('madonna',W,panel(0,1),.02,.52)
  finish('peter',W,panel(1,1),.02,.52)
  for(const [i,name] of ['christ','cecilia','paul','joseph'].entries())finish(name,W,panel(i%2,i>>1,images.portraits),.02,.55)
  finish('fresco',W,maps.fresco,0,.83,.004,{emissiveMap:maps.fresco,emissive:W})
  finish('altar',W,maps.altar,.16,.47,.023,{emissiveMap:maps.altar,emissive:0xffe6c1})
  for(const k of ['inlay','plaster','madonna','peter','altar','fresco'])mat[k].userData.panel=true
  for(const [name,map] of [['glass',gridGlass],['sun',sun]]) {
    const m=mat[name]=new T.MeshBasicMaterial({map,side:T.DoubleSide})
    m.userData.noShadow=true;m.name=name
  }
  return mat
}
