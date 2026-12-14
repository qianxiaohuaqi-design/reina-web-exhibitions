import * as T from 'three'
import {wood,rope} from './leHavre.js'
import {rng} from './paint.js'

export function traffic(scene,batch,smoke){
 const blue=0x384864,navy=0x353753,oak=0x815a4b,stone=0xc79b75,milk=0xe2c9a1
 const sail=batch(),liner=batch()
 // A billowing foresail and curved, reefed courses with separate seams.
 function canvas(a,b,c,d,side=1){
  const pts=[],idx=[]
  const point=(u,v)=>a.map((n,k)=>
   (1-v)*((1-u)*n+u*b[k])+v*((1-u)*c[k]+u*d[k])+(k===2?side*Math.sin(u*3.14)*(.14+.27*Math.sin(v*Math.PI)):0))
  for(let i=0;i<=12;i++){
   for(let j=0;j<=10;j++){
    pts.push(...point(i/12,j/10))
    if(i*j){let q=i*11+j;idx.push(q,q-1,q-11,q-1,q-12,q-11)}
   }
   if(i%2===0)for(let j=1;j<=8;j++)
    sail.line(point(i/12,(j-1)/8),point(i/12,j/8),.012,0xad8f76)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx)
  sail.put(geo,milk,0,0,0)
 }
 sail.hull(0,0,5.68,1.59,1.36,blue)
 sail.line([-4.4,1.36,0],[6.58,1.91,0],.074,oak)
 for(const s of [-1,1]){
  const a=1.95*s,h=s===1?7.86:9.17
  sail.line([a,1,0],[a-.26,h,0],.112,oak)
  sail.line([a-2,2.2,0],[a+1.38,2.2,0],.066,oak)
  canvas([a-1.96,2.25,0],[a+.92,2.29,0],[a-1.53,h-1.93,0],[a-.23,h-.61,0])
  rope(sail,[a-.26,h,0],[s*5.44,1.77,0],.11,.026,blue)
  for(const j of [-1,1]){
   for(let k=0;k<3;k++)rope(sail,[a-.26,h-.96,0],[a-.66+.49*k,1.28,j*1.02],.06,.014,navy)
  }
 }
 canvas([2.36,2,0],[5.96,1.94,0],[1.85,7.48,0],[1.89,7.5,0],-1)
 const yacht=wood(sail.finish(),.29)
 yacht.position.set(-16.3,0,1.4);yacht.rotation.y=.21
 scene.add(yacht)
 liner.hull(0,0,7.17,2.2,1.86,navy)
 liner.box(0,1.51,0,7.31,.33,2.33,oak)
 liner.box(-.44,2.01,0,6.37,.96,2.19,stone)
 liner.box(-.43,2.54,0,6.68,.142,2.42,milk)
 liner.box(1.41,3.02,0,1.84,.97,1.57,oak)
 liner.box(1.4,3.54,0,2.1,.134,1.86,milk)
 for(const s of [-1,1]){
  for(let j=-5;j<=5;j++)liner.box(j*.528-.41,2.08,s*1.106,.32,.374,.047,blue)
  for(let j=0;j<3;j++)liner.box(.86+j*.521,3.12,s*.794,.381,.411,.036,navy)
  liner.line([s*4.54,1.44,0],[s*4.54-.28,6.16,0],.081,oak)
  rope(liner,[s*4.54-.28,6.1,0],[s*6.38,2.08,0],.075,.022,navy)
  rope(liner,[s*4.54-.28,6.1,0],[0,2.5,0],.15,.023,navy)
  liner.line([-4,2.16,s*1.26],[4,2.16,s*1.26],.031,milk)
  for(let k=-6;k<=6;k++)liner.line([k*.63,1.41,1.26*s],[k*.63,2.16,s*1.26],.03,milk)
  for(let k=0;k<3;k++)liner.put(new T.CylinderGeometry(.398,.42,[2.6,.32,.45][k],18),[0x985441,0xdfad63,blue][k],s*.71-1.27,[3.6,4.78,5.11][k],0)
  smoke.unshift(new T.Vector3(16.8+s*.71-1.27,5.29,-7))
 }
 const steamer=wood(liner.finish(),.47)
 steamer.position.set(16.8,0,-7);steamer.rotation.y=-.075
 scene.add(steamer)
 const birds=[]
 for(let i=0;i<9;i++){
  const bird=new T.Group(),body=batch()
  body.blob(0,0,0,.193,.067,.073,milk)
  body.blob(.125,.068,0,.069,.071,.066,0xffebd7)
  body.line([.17,.055,0],[.26,.049,0],.026,stone)
  body.line([-.08,-.009,0],[-.278,.057,0],.056,blue)
  bird.add(body.finish())
  for(const s of [-1,1]){
   const wing=batch()
   wing.blob(0,.07,.19*s,.12,.035,.225,0xf7eada)
   wing.line([0,.07,s*.32],[-.051,.05,.51*s],.059,milk)
   wing.line([-.038,.058,s*.478],[-.102,-.032,s*.594],.037,blue)
   bird.add(wing.finish())
  }
  scene.add(bird);birds.push(bird)
 }
 // Low, translucent pockets with world-space thickness and noise, drifting
 // behind the navigable basin. No camera-facing cards along the route.
 const mist=new T.InstancedMesh(new T.SphereGeometry(1,24,12),new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{t:{value:0},density:{value:.35},color:{value:new T.Color()}},
  vertexShader:`varying vec3 p; varying vec3 n;
  void main(){p=position;n=(instanceMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(n,1.);}`,
  fragmentShader:`varying vec3 p;varying vec3 n;uniform float t,density;uniform vec3 color;
  void main(){
   vec3 q=n+vec3(t*.31,0.,0.);
   float thickness=max(0.,dot(p,normalize(cameraPosition-n)));
   float cloud=.76+.13*sin(q.x+q.z*.71+.7*sin(q.x*1.91))+.08*sin(q.z*1.3+q.y*2.);
   gl_FragColor=vec4(color,density*cloud*thickness*thickness);
  }`
 }),46)
 const r=rng(482),matrix=new T.Matrix4()
 for(let k=0;k<46;k++){
  const a=r()*6.28,d=34+r()*8
  matrix.makeScale(6+r()*8,.76+r()*2.85,5.6+r()*7)
  matrix.setPosition(Math.sin(a)*d,r()*2,Math.cos(a)*d)
  mist.setMatrixAt(k,matrix)
 }
 scene.add(mist)
 return (t,day,foam)=>{
  const u=mist.material.uniforms
  u.t.value=t;u.density.value=.1+.34*Math.max(0,1-day)+.14*Math.max(0,day-2)
  u.color.value.copy(foam).convertSRGBToLinear()
  yacht.rotation.x=.021*Math.sin(t);yacht.position.y=.07*Math.cos(t)
  steamer.rotation.x=.013*Math.cos(.85*t);steamer.position.y=.04*Math.sin(t*.74)
  birds.forEach((bird,i)=>{
   const a=t*(.113+.014*i)+i*1.71
   bird.position.set(Math.sin(a)*(9+i*1.63),3.31+.63*i+.7*Math.sin(1.34*a),-9+Math.cos(a)*(6+i))
   bird.rotation.y=a
   bird.children[1].rotation.x=-(bird.children[2].rotation.x=.21+.46*Math.sin(5*t+4*i)*Math.pow(Math.cos(a),2))
  })
 }
}
