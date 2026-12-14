import * as THREE from 'three'

const {cos,sin,PI,abs,max}=Math
const TAU=2*PI

// A small botany kit. Rings of lifted petals, twisted standards and curved
// blades are solid-world surfaces. Local copies are transformed on the GPU.
export function flowerBeds({scene,batch,paint,rand,pick,bank,pathX,onJetty,deck,pigment}) {
  function instance(name,build,defines={HERB:1}) {
    const mesh=batch(name,defines)
    build(mesh)
    const template=mesh.finish()
    scene.remove(template)
    const transforms=[]
    const place=(x,y,z,scale=1,rot=rand(0,TAU),yscale=scale)=>{
      transforms.push(x,y,z,scale,rot,yscale)
    }
    place.finish=()=>{
      const clones=new THREE.InstancedMesh(template.geometry,template.material,transforms.length/6)
      const m=new THREE.Matrix4(),s=new THREE.Vector3()
      for(let i=0;i<transforms.length;i+=6) {
        const [x,y,z,w,a,h]=transforms.slice(i,i+6)
        m.makeRotationY(a).scale(s.set(w,h,w)).setPosition(x,y,z)
        clones.setMatrixAt(i/6,m)
      }
      clones.name=name
      scene.add(clones)
      return clones
    }
    return place
  }
  function stem(b,low,high,r,top,shade=0x275149,light=0x69874f) {
    for(let i=0;i<5;i++) {
      const p=(o,a,w)=>[o[0]+cos(a*TAU/5)*w,o[1],o[2]+sin(a*TAU/5)*w]
      b.quad(p(low,i,r),p(low,i+1,r),p(high,i+1,top),p(high,i,top),
        i<2?shade:light,light)
    }
  }
  function blade(b,x,y,z,a,w,h,d,palette) {
    function pos(t,v) {
      const radius=d*t
      return [x+cos(a)*radius+sin(a)*v*w,y+h*(t*1.54-t*t*.55)-abs(v)*.36*w,z+sin(a)*radius-cos(a)*v*w]
    }
    const shade=palette[0],bright=palette[1]
    for(let side of [-1,1]) {
      const A=pos(0,0),B=pos(.46,.88*side),C=pos(.73,side*.74),D=pos(1,0),E=pos(.51,0)
      b.quad(A,B,E,A,shade,bright)
      b.quad(E,B,C,D,shade,bright)
    }
  }
  function rose(b,palette) {
    const h=rand(.71,.97)
    const O=[.037,h,.025]
    stem(b,[0,0,0],O,.012,.006)
    for(let j=0;j<8;j++) {
      const v=j*.088+.095,a=2.4*j,r=rand(.14,.23)
      const twig=[cos(a)*r,v+.046,sin(a)*r]
      stem(b,[.037*v,v,.018*v],twig,.004,.002)
      for(let k of [-1,0,1])blade(b,...twig,a+.98*k,.046,.052,.117,[0x204e43,k===0?0x92ac58:0x618557])
    }
    for(let j=0;j<26;j++) {
      const a=2.4*j
      const f=j/26,r=.111-.086*f
      const point=(t,v)=>{
        const radius=r*(t-.27*t*t+.12*v*v*t)+.017*t
        const angle=a+v*(.64-.056*f)+t*.34
        const y=h+.107*t*(.7+.37*f)+.032*f-.023*v*v*t
        return [O[0]+cos(angle)*radius,y,O[2]+sin(angle)*radius]
      }
      for(let k=-2;k<2;k++) {
        const v=k*.5,n=(k+1)*.5
        b.quad(point(.04,v),point(.04,n),point(.72,n),point(.72,v),palette[0],palette[1])
        b.quad(point(.72,v),point(.72,n),point(1,n),point(1,v),palette[1],j>18?palette[1]:palette[2])
      }
    }
  }
  function iris(b,palette) {
    for(let i=0;i<7;i++)blade(b,0,.02,0,i*2.4,.035,rand(.37,.77),rand(.083,.31),[0x1b6657,0x77ae69])
    const h=.8
    stem(b,[0,0,0],[0,h,0],.013,.008)
    for(let j=0;j<6;j++){
      const a=j*PI/3,upright=j%2===1
      const point=(v,t)=>{
        const r=upright?.057*sin(t*2.72):.136*sin(t*1.96)
        const w=v*.068*sin(t*2.51)
        const curl=sin(v*6+t*1.5)*.012*t
        const y=h+(upright?.146*t:.095*sin(t*PI)-.049*t)+curl-.016*v*v
        return [cos(a)*r+sin(a)*w,y,sin(a)*r-cos(a)*w]
      }
      for(let k=0;k<4;k++)for(let u=-2;u<2;u++){
        const v=u*.5,t=k/4
        b.quad(point(v,t),point(v+.5,t),point(v+.5,t+.25),point(v,t+.25),
          k===1&&!upright&&u===0?0xffbb36:palette[k<2?0:1],palette[k===3?2:1])
      }
    }
  }
  function wisteria(b){
    stem(b,[0,-.64,0],[0,0,0],.003,.008,0x637246,0x7f9268)
    for(let k=0;k<25;k++){
      const a=k*2.4,v=k/25
      const y=-.019-k*.024
      const r=.084-.062*v
      function p(s,t){
        const d=r*(.16+.84*t)
        const w=s*r*.53
        return [cos(a)*d+sin(a)*w,y-t*.038-.016*s*s,sin(a)*d-cos(a)*w]
      }
      const tip=pick([0xc4b6f9,0xffcdef,0xaba3dc,0x9c91de,0xf5dfed])
      for(const side of [-1,1]) {
        const center=[0,y,0]
        b.quad(center,p(side,.57),p(0,.52),center,0x674d96,0x9480c9)
        b.quad(p(0,.52),p(side,.57),p(side*.84,.95),p(0,1.1),0x9777c6,tip)
        b.quad(p(0,1.1),p(side*.84,.95),p(side*.32,.47),p(0,.28),tip,0x654d87)
      }
    }
  }
  const scarlet=instance('Centifolia · cerise',b=>rose(b,[0x872656,0xe85578,0xffc6b9]))
  const blush=instance('Centifolia · blush',b=>rose(b,[0xb7396b,0xff9699,0xffedd4]))
  const blue=instance('Irises · indigo',b=>iris(b,[0x4c4f9d,0x8178d0,0xe0cafa]))
  const white=instance('Irises · ivory',b=>iris(b,[0xc99763,0xffeba2,0xffffe7]))
  const lilac=instance('Wisteria · pendant racemes',wisteria)
  const blooms=[scarlet,blush,blue,white]
  for(let i=0;i<99;i++) {
    const a=i*TAU/99
    const variety=pick(blooms)
    for(let k=0;k<3;k++) {
      const [x,y,z]=bank(a+rand(-.017,.018),rand(3.03,3.56))
      if(abs(x-pathX(z))>1.63 || z> -10.6) variety(x,y-.054,z,rand(.69,1.41))
    }
    const [x,y,z]=bank(a,-.134)
    if(!onJetty(x,z) && abs(z+2.4)>1.37) pick([blue,white,blue])(x,y-.03,z,rand(.57,1.02))
  }
  for(const side of [-1,1]) {
    for(let i=0;i<56;i++) {
      const z=rand(-18.65,-12.84)
      const x=pathX(z)+rand(1.45,2.39)*side
      pick(blooms)(x,.3,z,rand(.8,1.54))
    }
    for(let i=0;i<16;i++) {
      const x=rand(3.52,5.39)*side
      const z=i%4===0?-3.58:-1.22
      lilac(x,deck(x)+1.082,z,rand(.68,1.05))
    }
    for(let i=0;i<22;i++)lilac(side*rand(.39,6.97),2.87,-20.46,rand(.63,1.19))
  }
  for(let f of [...blooms,lilac])f.finish()

  // Irregular pebbles, flint, moss and a wet ledge. The reflected image
  // omits the pebbles and fish because they are below the waterline.
  const vertices=[],tones=[],rocks=[]
  function rock(x,y,z,r,color,aspect) {
    const c=pigment(color)
    vertices.push(x,y,z)
    tones.push(c.r,c.g,c.b)
    rocks.push(r,r*aspect,r*rand(.41,.89),rand(0,TAU))
  }
  const gravel=[0xc6a87e,0x99836d,0xc1ad94,0x867b79,0xd3ba8d,0xdcc395]
  const moss=[0x326158,0x9a9d55,0x697833,0x77855b,0x537557,0x766f71]
  for(let i=0;i<4110;i++) {
    const [x,y,z]=bank(rand(0,TAU),rand(.06,3.28))
    if(!onJetty(x,z))rock(x,y-.004,z,rand(.014,.057),pick(gravel),rand(.15,.46))
  }
  for(let i=0;i<650;i++){
    const z=rand(-20.29,-11.8),x=z< -19?rand(-4.1,4.1):pathX(z)+rand(-1.08,1.08)
    rock(x,.316,z,rand(.014,.05),pick(gravel),rand(.15,.38))
  }
  for(let i=0;i<939;i++){
    const [x,y,z]=bank(rand(0,TAU),rand(-.58,-.053))
    if(!onJetty(x,z))rock(x,y-.023,z,rand(.047,.24),pick(moss),rand(.42,.76))
  }
  for(let i=0;i<740;i++){
    const x=rand(-4.69,4.69),z=rand(-9.53,6.89)
    rock(x,-.615,z,rand(.063,.264),pick(moss),rand(.34,.65))
  }
  const g=new THREE.InstancedBufferGeometry()
  const shape=new THREE.IcosahedronGeometry(1,0)
  g.setAttribute('position',shape.attributes.position)
  g.setAttribute('centre',new THREE.InstancedBufferAttribute(new Float32Array(vertices),3))
  g.setAttribute('brush',new THREE.InstancedBufferAttribute(new Float32Array(rocks),4))
  g.setAttribute('color',new THREE.InstancedBufferAttribute(new Float32Array(tones),3))
  g.instanceCount=vertices.length/3
  const gravelMesh=new THREE.Mesh(g,paint({ROCK:1}))
  gravelMesh.name='Gravel, wet flint and moss'
  gravelMesh.frustumCulled=false
  scene.add(gravelMesh)
  const floor=batch('Pond bed · silt and underwater stems',{GROUND:1})
  floor.quad([-6,-.64,-11],[6,-.64,-11],[6,-.64,8],[-6,-.64,8],0x324849,0x63766a)
  for(let i=0;i<326;i++){
    const x=rand(-4.9,4.9),z=rand(-9.84,7.14)
    blade(floor,x,-.642,z,rand(0,TAU),.038,rand(.26,.54),.31,[0x163f46,0x589363])
  }
  return [gravelMesh,floor.finish()]
}

// Pairs of wings share a hinge in local space. Fish tails are deformed around
// the caudal peduncle, independent of the animal's swimming trajectory.
export function visitors({batch,pick,rand}) {
  const list=[], submerged=[]
  for(let i=0;i<16;i++) {
    const koi=i<6, butterfly=i>=6 && i<11
    const animal=batch(koi?'Koi · pond':butterfly?'Butterfly · iris': 'Dragonfly · shore',
      {CREATURE:1,...(koi?{KOI:1}:{INSECT:1})})
    let body=koi?0xe55a2d:butterfly?0x463250:0x269e9c
    const tips=koi?0xffda94:butterfly?pick([0xffc85d,0xff8b61,0xefbff9,0xffefb9]):0xacecf6
    const L=koi?.33:butterfly?.057:.109
    const section=(t,a)=>{
      const r=(koi?.053:butterfly?.007:.005)*(.31+.69*sin(PI*t))
      return [r*cos(a),r*sin(a),L*(t-.5)]
    }
    for(let t=0;t<8;t++)for(let j=0;j<6;j++){
      const a=j*TAU/6,c=a+TAU/6
      animal.quad(section(t/8,a),section(t/8,c),section((t+1)/8,c),section((t+1)/8,a),
        koi&&sin(t*2+i+j)>0?0xffecce:body,j<3?tips:body)
    }
    for(let sign of [-1,1]){
      if(koi){
        animal.quad([0,.014,-.151],[0,.064,-.23],[0,-.039,-.217],[0,-.018,-.151],tips,body)
        animal.quad([.034*sign,.012,.063],[.104*sign,.016,.013],[.093*sign,0,-.03],[.034*sign,.014,.01],body,tips)
      } else {
        for(let k=0;k<2;k++){
          function wing(a,s){
            const x=.038+.036*cos(a),z=(.019+.017*sin(a))*(k?1:-1)
            return [x*sign*s, .008*s, z*s+x*(k?.19:-.084)]
          }
          for(let j=0;j<12;j++) {
            const a=TAU*j/12,b=a+TAU/12,base=[0,0,k?.019:-.016]
            animal.quad(base,wing(a,.84),wing(b,.84),base,body,tips)
            animal.quad(wing(a,.84),wing(a,1),wing(b,1),wing(b,.84),tips,butterfly?0x49395a:0x578ea3)
          }
        }
      }
    }
    const mesh=animal.finish()
    const x=rand(-3.26,3.26),z=koi?rand(1.92,5.31):rand(-7.89,4.93)
    if(koi)submerged.push(mesh)
    list.push({mesh,x,z,phase:i*2.4,koi,butterfly})
  }
  function move(time) {
    for(const {mesh,x,z,phase,koi,butterfly} of list) {
      const a=time*(koi?.42:.86)+phase,b=a*.73+phase
      mesh.position.set(x+1.04*cos(a),koi?-.26+.093*cos(a):butterfly?1.37+.39*sin(b):.57+.22*cos(a*2),
        z+.94*sin(b))
      mesh.rotation.y=Math.atan2(-1.04*sin(a),.686*cos(b))
    }
  }
  return {move,submerged}
}

