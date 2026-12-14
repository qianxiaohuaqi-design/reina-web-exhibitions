import * as T from 'three'
import {land,road,roadside,yard,cut,farm} from './normandyLand.js'
const {sin,cos,sqrt,abs,PI}=Math
const tau=2*PI

// One mesh per species. The simple brush marks of the distant field are replaced here
// by folded blades, tapered culms, seed coats, awns and fluted petals.
function botanical(species){
  const positions=[], attributes=[], indices=[]
  function point(x,y,z,part,tone=0){
    positions.push(x,y,z)
    attributes.push(part,tone)
    return positions.length/3-1
  }
  function triangle(a,b,c){indices.push(a,b,c)}
  function quad(a,b,c,d){indices.push(a,b,c,a,c,d)}
  function radial(a,r,y,part,tone=0,cx=0,cz=0){
    return point(cx+r*cos(a),y,cz+r*sin(a),part,tone)
  }
  function tube(r,h,n=3){
    let prev
    for(let j=0;j<=3;j++){
      const f=j/3, radius=r*(1-.48*f)
      const start=positions.length/3
      for(let i=0;i<n;i++){
        radial(tau*i/n,radius,h*f,1,i/n-.48)
      }
      for(let i=0; j>0&&i<n;i++)quad(prev+i,prev+(i+1)%n,start+(i+1)%n,start+i)
      prev=start
    }
  }
  function leaf(angle,y,r,dy,width,kind){
    const a=radial(angle,0,y,kind,-.6)
    const b=radial(angle+.29*width,r*.47,y+.58*dy,kind,-.2)
    const c=radial(angle,r*.48,y+.71*dy,kind,.84)
    const d=radial(angle-.29*width,r*.47,y+.58*dy,kind,.11)
    const e=radial(angle-.095,r,y+dy,kind,.33)
    triangle(a,b,c); triangle(a,c,d); triangle(b,c,e); triangle(c,d,e)
  }
  if(species==='blade'){
    const base=point(-.61,0,0,0,-.4), edge=point(.54,0,.11,0,0)
    const crease=point(-.13,.47,.49,0,.43), tip=point(-.08,1,-.12,0,.09)
    triangle(base,edge,crease); triangle(crease,edge,tip)
    triangle(base,crease,tip)
  }
  if(species==='ear'){
    tube(.0059,.953)
    leaf(1,.31,.136,.27,.42,2)
    leaf(4.13,.53,.112,.22,.51,2)
    for(let i=0;i<10;i++){
      const angle=2.91*i
      const h=.73+.022*i
      const low=radial(angle,.003,h,3,-.56)
      const mid=radial(angle,.024,h+.027,3,.62)
      const edge=radial(angle+.91,.013,h+.026,3,.032)
      const opposite=radial(angle-.92,.013,h+.027,3,-.08)
      const tip=radial(angle,.022,h+.052,3,.89)
      triangle(low,mid,edge); triangle(low,opposite,mid)
      triangle(mid,tip,edge); triangle(mid,opposite,tip)
      triangle(edge,opposite,tip); triangle(edge,low,opposite)
      const barb=radial(angle,.042,h+.116,3,.84)
      triangle(tip,barb,mid)
    }
  }
  if(species==='bloom'){
    tube(.0065,1)
    leaf(-2.12,.55,.14,.16,1,2)
    leaf(.98,.22,.17,.1,.74,2)
    const petalCount=7
    for(let i=0;i<petalCount;i++){
      const a=i*tau/petalCount
      const core=radial(a,.007,1,4,-.95)
      const b=radial(a-.45,.044,1.012,4,-.35)
      const c=radial(a,.048,1.037,4,.2)
      const d=radial(a+.48,.047,1.006,4,-.24)
      const lift=.011*cos(i*2.4)
      const e=radial(a-.421,.075,1.043+lift,4,.32)
      const f=radial(a,.093,1.068+lift,4,.73)
      const g=radial(a+.431,.075,1.037+lift,4,.51)
      const fl=radial(a-.237,.089,1.067+lift,4,.53)
      const fr=radial(a+.232,.09,1.053+lift,4,.65)
      triangle(core,b,c);triangle(core,c,d)
      quad(b,c,fl,e);triangle(c,f,fl);triangle(c,fr,f);quad(c,d,g,fr)
    }
    const peak=point(0,1.037,0,5,.72)
    for(let j=0;j<7;j++){
      triangle(peak,radial(tau*j/7,.028,1.008,5,-.19),
        radial(tau*(j+1)/7,.028,1.008,5,.12))
    }
  }
  if(species==='stone'){
    const centre=point(.13,.79,0,6,.87)
    let prev
    for(let j=0;j<=5;j++){
      const angle=tau*j/5
      const e=radial(angle,1,-.35,6,-.73)
      const f=radial(angle+.21,.78,.46+.11*cos(angle*3),6,.2+sin(angle)*.42)
      if(prev){
        quad(prev[0],e,f,prev[1]);triangle(prev[1],f,centre)
      }
      prev=[e,f]
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('part',new T.Float32BufferAttribute(attributes,2))
  g.setIndex(indices)
  return g
}

// Rooted, deterministic batches. Distant ears hide in the lower growth before
// leaving the draw list, so walking between batches never causes a hard seam.
function batch(species,cellSize,cutoff,add,watch){
  const shape=botanical(species), chunks=new Map()
  function plant(x,y,z,r,h,bend,angle,style,salt){
    const id=(x*x+z*z>700&&species==='blade') ?
      5000+Math.floor(Math.atan2(z,x)*4/PI):
      100*Math.floor(x/cellSize)+Math.floor(z/cellSize)
    let points=chunks.get(id)
    if(!points)chunks.set(id,points=[])
    points.push(x,y,z,r,h,bend,angle,style,salt)
  }
  function finish(){
    const tiles=[]
    for(const points of chunks.values()){
      const tile=new T.InstancedBufferGeometry()
      tile.setAttribute('position',shape.attributes.position)
      tile.setAttribute('part',shape.attributes.part)
      tile.setIndex(shape.index)
      const count=points.length/9
      const data=new T.InstancedInterleavedBuffer(new Float32Array(points),9)
      for(const [offset,key] of ['root','form','seed'].entries()){
        tile.setAttribute(key,new T.InterleavedBufferAttribute(data,3,offset*3))
      }
      tile.instanceCount=count
      const bounds=new T.Box3().setFromBufferAttribute(tile.attributes.root)
      tile.boundingSphere=bounds.expandByScalar(1.08).getBoundingSphere(new T.Sphere())
      tiles.push(tile)
    }
    chunks.clear()
    const shader=`
      attribute vec3 root,form,seed;
      attribute vec2 part;
      varying vec2 brush;
      const float farLimit=`+cutoff.toFixed(1)+`;
      void main(){
        float a=seed.x;
        float h=position.y;
        float dist=length(root-cameraPosition);
        float size=1.-smoothstep(farLimit*.7,farLimit,dist);
        float c=cos(a),s=sin(a);
        vec2 crosswise=vec2(c,-s);
        vec2 forward=vec2(s,c);
        float ripple=.17*sin(time*1.62+root.x*.92+root.z*.52+sin(root.z*1.1))
          +.082*cos(time*1.93-root.z*1.77+root.x*.33);
        vec2 motion=vec2(ripple,ripple*.41)*form.y+forward*form.z;
        float swaying=min(1.,h)*min(1.,h);
        if(part.x>5.5)motion=vec2(0.);
        float width=form.x;
        if(part.x<.5)width*=.36+.64*smoothstep(1.76,5.3,dist);
        vec2 side=(crosswise*position.x+forward*position.z)*width+motion*swaying;
        if(part.x>3.5&&part.x<5.5)h+=.42*(seed.z-.5)*position.x+.51*sin(a)*position.z;
        vec3 p=root+size*vec3(side.x,h*form.y,side.y);
        float lit=sunlight(root.xz);
        float k=seed.z;
        vec3 grain=field(root,k,h,lit);
        vec3 colour=grain;
        if(part.x<.5){
          colour=mix(grain,ink[18],smoothstep(.965,1.,seed.y)*.7)*(.82+.2*h);
        }else if(part.x<2.5){
          colour=mix(ink[7],mix(ink[8],ink[10],.45),.38+lit*.37+h*.19);
          colour=mix(colour,grain,seed.y<0. ? .77 : .21);
        }else if(part.x<3.5){
          colour=mix(grain,ink[11],sat(.56+.33*part.y)*(.33+.67*lit));
        }else if(part.x<4.5){
          vec3 petal=seed.y<.37?vec3(.99,.167,.156):
            seed.y<.67?vec3(.988,.966,.85):
            seed.y<.9?vec3(.41,.48,.945):vec3(1.,.59,.14);
          colour=mix(ink[12],petal,.51+.45*lit)+.136*(k-.46);
          colour=mix(colour,ink[12],.43*max(0.,-part.y))+.063*position.x;
        }else if(part.x<5.5){
          colour=seed.y<.37?ink[7]:ink[16];
        }else{
          colour=mix(ink[12],mix(ink[8],ink[3],seed.y*.67),.25+.59*lit);
        }
        hue=mist(p,colour+part.y*.17);
        brush=vec2(position.x,position.y)*vec2(.18,.31)+root.xz*.41;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `
    const meshes=add('Champ · '+species,tiles,shader,`
      varying vec2 brush;
      void main(){
        vec3 d=texture2D(dabs,brush).rgb-.5;
        paint(hue+.094*d.r+.076*d.g,1.);
      }
    `)
    if(cutoff<100)watch(meshes,cutoff)
  }
  return {plant,finish}
}

export function meadow({range,random,add,watch}){
  const blades=batch('blade',11,122,add,watch)
  const ears=batch('ear',5,8.2,add,watch)
  const flowers=batch('bloom',8,20.5,add,watch)
  const pebbles=batch('stone',11,18,add,watch)
  function clear(x,z){
    if(yard(x,z)<.01)return true
    if(z<-14||z>32)return false
    const d=roadside(x,z)
    return d<1.21&&!(d<.19&&random()>.83)
  }
  for(let i=0;i<108000;i++){
    const a=random()*tau
    const far=i>=83200
    const r=far?range(20,48):24*sqrt(random())
    const z=cos(a)*r+2,x=sin(a)*r
    if(clear(x,z))continue
    const spared=1-.68*cut(x,z)
    const h=range(.12,.52)*(.82+.23*sin(x*.8-z*1.5)+.18*cos(z*1.21+x*1.9))*spared
    const w=far?range(.11,.34):range(.034,.115)
    blades.plant(x,land(x,z)-.06,z,w,h+.05,range(-.115,.15)*spared,tau*random(),random(),random())
  }
  // Rows of clipped stubble on the brow of the hill.
  for(let i=0;i<6400;i++){
    const z=range(-5,20),x=-9-Math.floor(20*random())*.684-.57*sin(z*.31)+range(-.066,.066)
    blades.plant(x,land(x,z)-.048,z,.027,range(.11,.2),range(-.05,.05),tau*random(),.11,random())
  }
  for(let i=0;i<10900;i++){
    const a=tau*random()
    const r=24*sqrt(random())
    const x=r*cos(a),z=r*sin(a)+2
    if(clear(x,z)||random()<cut(x,z)*.96)continue
    const h=range(.38,.79)*(.94+.144*cos(x*.84-z*1.22))
    ears.plant(x,land(x,z)-.04,z,range(.52,.87),h,range(-.19,.19),tau*random(),-1,random())
  }
  for(let i=0;i<561;i++){
    const angle=random()*tau,r=range(1.3,25.8)
    let cx=cos(angle)*r,cz=sin(angle)*r+3
    if(i<100){cz=range(-10,19);cx=road(cz)+(i%2?1.62:-1.62)}
    const tint=random()
    for(let j=0;j<7;j++){
      const x=cx+range(-.82,.84),z=cz+range(-.77,.84)
      if(clear(x,z)||random()<cut(x,z)*.87)continue
      const h=range(.31,.72)
      flowers.plant(x,land(x,z)-.032,z,range(.42,.96),h,range(-.18,.19),tau*random(),tint,random())
    }
  }
  for(let i=0;i<2090;i++){
    const z=range(-10.5,27),x=road(z)+range(-1.52,1.52)
    const d=roadside(x,z)
    const trench=expSquare(d-.6,.15)
    const base=land(x,z)-.015-.059*trench+expSquare(d-1.58,.34)*.103
    const radius=range(.015,.047)*(d>.88?1.55:1)
    pebbles.plant(x,base,z,radius,radius*range(.41,.87),0,tau*random(),random(),random())
  }
  for(let i=0;i<710;i++){
    const x=farm.x+range(-5.2,5.2),z=farm.z+range(-3.4,4.7)
    const r=range(.02,.061)
    pebbles.plant(x,land(x,z)-.022,z,r,r*.61,0,tau*random(),random(),random())
  }
  blades.finish();ears.finish();flowers.finish();pebbles.finish()
}
function expSquare(delta,width){return Math.exp(-(delta*delta)/(width*width))}
