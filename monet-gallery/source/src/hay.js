import * as THREE from 'three'
import {land,shadowAtlas,locomotion,countryside} from './normandyLand.js'
import {haystacks} from './normandyStacks.js'
import {meadow} from './normandyMeadow.js'
import {farmhouse,poplars} from './normandyFarm.js'

// The four columns are dawn, midday, late sun and twilight. Paint is mixed in
// perceptual channel space here, then converted to linear on leaving each material.
const paints = [
  ['a7bbd6', '5799d1', '9899ce', '505089'], // zenith
  ['f5b5ad', 'accde4', 'f89491', 'be77a4'], // low sky
  ['fff7d4', 'fff6ca', 'ffdb89', 'ff9868'], // light on the horizon
  ['ffdbca', 'fffdfa', 'fff0bf', 'f6ab92'], // clouds
  ['d8cddb', 'faeac5', 'ffc492', 'da8a9d'], // air
  ['91a2c2', '9eb6ca', 'c695ac', '926993'], // far hills
  ['7f82a6', '7797a4', '927ca7', '69588b'], // near hills
  ['505888', '436966', '70557a', '483e75'], // deepest trees
  ['9194a2', '94ab6a', 'cca282', 'a86876'], // sunward sides
  ['ce9d98', 'de9950', 'df7151', 'b15364'], // field, low notes
  ['f6d6a2', 'f5dc79', 'ffc44b', 'f48a50'], // field, high notes
  ['fdf5d2', 'fff6bf', 'ffed96', 'ffb360'], // glints
  ['666699', '455188', '5b4396', '453870'], // shadow pools
  ['989ace', '908fbc', 'b17db5', '9968a8'], // reflected light
  ['5a5489', '8b4c49', '83365b', '563464'], // hay, low
  ['b6768c', 'e28d38', 'e35c34', 'c54652'], // hay, middle
  ['ebb58a', 'ffc54f', 'ff9627', 'ed6c37'], // hay, high
  ['fff4ba', 'fff892', 'fff574', 'ffb534'], // edge
  ['6a74a2', '478480', '9e729c', '715481'], // flecks
  ['fff9ca', 'ffffff', 'ffffd1', 'ff9a5f'], // disc
]

const shared = /* glsl */`
uniform vec3 ink[20];
uniform vec3 sun;
uniform float time;
uniform float day;
uniform sampler2D shade,dabs,grain;
float sat(float x) { return clamp(x,0.,1.); }
float sunlight(vec2 p){
  return 1.-texture2D(shade,p/82.+.5).r;
}
vec3 mist(vec3 p, vec3 hue) {
  float dist = length(cameraPosition-p);
  float q = smoothstep(4.,62.,dist);
  float added = .19 * max(0.,1.-day) * smoothstep(2.,20.,dist);
  float glint = pow(max(0.,dot(normalize(p-cameraPosition),sun)),10.);
  return mix(hue, mix(ink[4],ink[2],.62*glint), sat(q*(.64+.21*glint)+added));
}
vec3 field(vec3 p, float seed, float tip, float light) {
  float x=p.x,z=p.z;
  float wave = .48+.19*sin(z*1.6+x*.3+.6*sin(x*1.9)) + .16*sin(x*.67+z*2.2)
    + .13*sin(x*.86-z*.47)+.07*cos(3.2*z+x*2.31);
  float tone = sat(.92*wave+(seed-.5)*.57+.18*tip);
  vec3 a = mix(ink[9],ink[10],tone);
  a = mix(a,ink[11],smoothstep(.62,1.1,tone+.18*tip));
  vec3 b = mix(ink[12],ink[13],sat(.68*wave+.42*seed+.19*tip));
  vec3 value = mix(b,a,light);
  float cool = smoothstep(.88,.98,.38*wave+.72*seed);
  return mix(value,ink[18],cool*.88) + .04*(seed-.5);
}
`

const output = /* glsl */`
void paint(vec3 rgb, float opacity) {
  gl_FragColor = sRGBTransferEOTF(vec4(clamp(rgb,0.,1.),opacity));
  #include <colorspace_fragment>
}
`


// Local, seamless pigment and broken bristles. The same texture is projected
// differently on laid straw, stone, timber and the ground; it never follows
// the camera. Red holds pigment, green ridges and blue the cool flecks.
function strokes(random){
  const n=256, pixels=new Uint8Array(n*n*4).fill(128)
  for(let i=0;i<4900;i++){
    const x=Math.floor(random()*n),y=Math.floor(random()*n)
    const theta=.31*sinAt(x,y)+.89*(random()-.5)
    const ca=Math.cos(theta),sa=Math.sin(theta),h=1+random()*1.5,w=2.3+random()*4.16
    const hue=random(),tone=34+random()*184, phase=random()*6
    for(let dx=-7;dx<=7;dx++)for(let dy=-5;dy<=5;dy++){
      const q=(dy*ca-dx*sa)/h, s=(dy*sa+dx*ca)/w
      const bristle=Math.sin(phase+q*9.31+s*.84)
      const depth=1.-q*q-s*s*(1.+.31*bristle)
      if(depth<0)continue
      const o=4*((x+dx+n)%n + n*((y+dy+n)%n))
      pixels[o]=Math.max(0,Math.min(255,tone+24*bristle))
      pixels[o+1]=Math.max(0,Math.min(255,128+q*68+33*bristle+(depth<.19?Math.sign(q)*56:0)))
      pixels[o+2]=Math.round(255*hue)
    }
  }
  function sinAt(x,y){return Math.sin((3*x+y)*Math.PI*2/n)}
  const tex=new THREE.DataTexture(pixels,n,n)
  tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearMipmapLinearFilter
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping
  tex.generateMipmaps=true
  tex.needsUpdate=true
  return tex
}

export function hay() {
  let seed = 37217
  function random() {
    seed = Math.imul(seed,1664525) + 1013904223 | 0
    return (seed >>> 0) / 4294967296
  }
  const range = (a,b) => a + (b-a)*random()
  const colors = paints.map(row=>row.map(hex=>new THREE.Color('#'+hex).convertLinearToSRGB()))
  const uniforms = {
    time:{value:0}, day:{value:2}, sun:{value:new THREE.Vector3()},
    ink:{value:colors.map(c=>c[2].clone())},
    dabs:{value:strokes(random)},
  }
  const shade=shadowAtlas(uniforms)
  const scene=new THREE.Scene()
  const spawn={x:0,y:land(0,8.65)+1.57,z:8.65,yaw:0,pitch:.037}
  const lod=[]
  function watch(meshes,cutoff){
    for(const mesh of meshes){
      const bounds=mesh.geometry.boundingSphere
      lod.push({mesh,centre:bounds.center,limit:(cutoff+bounds.radius)**2})
    }
  }
  function add(name,geometry,vertex,fragment='',options={}) {
    const mat=new THREE.ShaderMaterial({
      uniforms, side:THREE.DoubleSide,
      vertexShader:shared + 'varying vec3 hue;\n' + vertex,
      fragmentShader:shared + output + 'varying vec3 hue;\n' +
        (fragment || 'void main(){paint(hue,1.); }'),
      ...options,
    })
    const group=Array.isArray(geometry)
    const meshes=[]
    for(const shape of group?geometry:[geometry]){
      const mesh=new THREE.Mesh(shape,mat)
      mesh.name=name
      mesh.frustumCulled=group
      scene.add(mesh)
      meshes.push(mesh)
    }
    return group?meshes:meshes[0]
  }

  // A sky painted in broken, gently sliding veils. The sky follows the eye
  // to keep the sun at the same elevation as the visitor crosses the meadow.
  const grain = new Uint8Array(256*256)
  for(let i=0;i<grain.length;i++) grain[i]=random()*256
  const cloud = new THREE.DataTexture(grain,256,256,THREE.RedFormat)
  cloud.wrapS=cloud.wrapT=THREE.RepeatWrapping
  cloud.magFilter=cloud.minFilter=THREE.LinearFilter
  cloud.needsUpdate=true
  uniforms.grain = {value:cloud}
  const sky=add('Ciel et grand soleil',new THREE.SphereGeometry(1,36,16),`
    void main(){
      hue=position;
      vec4 pos=projectionMatrix*viewMatrix*vec4(position,0.);
      gl_Position=pos.xyww;
    }
  `,`

    float clouds(vec2 p){return texture2D(grain,p/256.).r;}
    void main(){
      vec3 d=normalize(hue);
      float h=max(0.,d.y);
      vec2 p=d.xz/(.14+h);
      p.x+=time*.006;
      float haze=clouds(p*2.3);
      float streak=clouds(p*vec2(7.,17.)+haze*1.6);
      float rag=clouds(p*vec2(21.,69.)+streak*1.3);
      float detail=clouds(p*vec2(79.,147.));
      float mass=.40*haze+.36*streak+.17*rag+.07*detail;
      h+=.05*(rag-.5)+.14*(mass-.5);
      vec3 sky=mix(ink[2],ink[1],smoothstep(-.02,.29,h));
      sky=mix(sky,ink[0],smoothstep(.13,.61,h));
      float wisp=smoothstep(.36,.78,mass)*smoothstep(-.02,.18,h);
      sky=mix(sky,ink[3],.81*wisp);
      float r=length(d-sun);
      float corona=exp(-r*5.)+.18*exp(-r*2.);
      sky=mix(sky,ink[2],sat(corona));
      sky=mix(sky,ink[19],.79*exp(-r*10.));
      sky+=(detail-.5)*.039+(rag-.5)*.034;
      float rim=r+.0025*(detail-.5);
      paint(mix(sky,ink[19],1.-smoothstep(.031,.036,rim)),1.);
    }
  `,{side:THREE.BackSide,depthWrite:false})
  sky.renderOrder=4


  const world={add,watch,uniforms,random,range}
  countryside(world)
  meadow(world)
  seed=974
  haystacks(world)
  farmhouse(world)
  poplars(world)

  // A stone hamlet in the gap in the trees, with dark slate roof planes.
  const village=[], values=[]
  function cottage(x,z,w,h,d,spire){
    const face=(tone,...corners)=>{
      for(const [u,v,q] of corners) {
        village.push(x+u*w,land(x,z)-.39+h*v,z+q*d)
        values.push(tone)
      }
    }
    const a=[-1,0,-1], b=[1,0,-1], c=[1,0,1], e=[-1,0,1]
    const A=[-1,1,-1], B=[1,1,-1], C=[1,1,1], E=[-1,1,1]
    const peak=spire?1.8:1.52
    const s=[spire?0:-1,peak,0], t=[spire?0:1,peak,0]
    face(.98,e,c,C,C,E,e)
    face(.78,c,b,B,B,C,c,B,C,t)
    face(.7,b,a,A,A,B,b)
    face(.68,a,e,E,E,A,a,E,A,s)
    face(.27,E,C,t,t,s,E)
    face(.08,A,B,t,t,s,A)
  }
  for(const [u,v] of [[3.3,-43],[-35,29],[18,43],[46,-13]]){
    for(let i=0;i<12;i++){
      cottage(u+range(-6,6),v+range(-3,3),range(.55,1.61),range(1.33,2.69),.8,false)
    }
    cottage(u-1.4,v+1.5,.52,4.32,.49,true)
  }
  const houses=new THREE.BufferGeometry()
  houses.setAttribute('position',new THREE.Float32BufferAttribute(village,3))
  houses.setAttribute('value',new THREE.Float32BufferAttribute(values,1))
  add('Le clocher',houses,`
    attribute float value;
    void main() {
      vec3 tone=mix(ink[7],ink[11],value);
      hue=mist(position,tone);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }
  `)

  const pollen=new THREE.BufferGeometry()
  const specks=[]
  for(let i=0;i<1600;i++){
    const x=range(-29,29),z=range(-27,31)
    specks.push(x,land(x,z)+range(.31,4.58),z)
  }
  pollen.setAttribute('position',new THREE.Float32BufferAttribute(specks,3))
  const fireflies=new THREE.Points(pollen,new THREE.ShaderMaterial({
    uniforms, transparent:true, depthWrite:false,
    vertexShader:`
      uniform float time;
      varying float flicker;
      void main(){
        vec3 p=position;
        p.x+=.84*sin(.57*time+p.z)+.24*sin(1.12*time+p.y);
        p.y+=.21*sin(.82*time+p.x);
        p.z+=.58*cos(.31*time+p.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        flicker=.52+.47*sin(time*1.5+p.x*2.32+p.z*3.44);
        gl_PointSize=clamp(117./gl_Position.w,2.,24.);
      }
    `,
    fragmentShader:output+`
      varying float flicker;
      void main(){
        float r=length(gl_PointCoord-.5);
        float a=exp(-r*r*19.)*.45+.82*exp(-r*r*220.);
        paint(vec3(1.,.956,.59),a*flicker);
      }
    `,
  }))
  fireflies.name='Poussière d’or'
  scene.add(fireflies)

  const sx=[-.49,-.07,.192,.56], sy=[.174,1.32,.193,.085]
  function update(t,day,camera) {
    uniforms.time.value=t
    uniforms.day.value=day
    const i=Math.min(2,Math.max(0,Math.floor(day))), f=day-i
    const q=f*f*(3-2*f)
    for(let j=0;j<colors.length;j++)
      uniforms.ink.value[j].copy(colors[j][i]).lerp(colors[j][i+1],q)
    uniforms.sun.value.set(
      sx[i]+(sx[i+1]-sx[i])*f,
      sy[i]+(sy[i+1]-sy[i])*q,-1,
    ).normalize()
    shade(day)
    if(camera)for(const {mesh,centre,limit} of lod)mesh.visible=camera.position.distanceToSquared(centre)<limit
  }
  update(0,2)
  return {scene,spawn,fov:55,index:3,...locomotion(),update}
}
