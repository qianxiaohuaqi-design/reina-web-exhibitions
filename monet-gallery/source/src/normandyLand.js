import * as T from 'three'

const {cos,sin,sqrt,hypot,abs,exp}=Math
const unit=v=>Math.max(0,Math.min(1,v))
const ramp=(a,b,x)=>{const p=unit((x-a)/(b-a));return p*p*(3-2*p)}

export const stacks=[
  [-2.42,0,2.41,4.34],[4.47,-5.8,2.06,3.54],[4.57,-20.45,1.62,2.86],
  [-12.2,7,2.17,3.84],[7,13.9,2.18,3.9],[-21.2,-16.8,1.64,2.91],
  [22.3,4,1.81,3.04],[-5.3,26,1.55,2.75],
]
export const farm={x:15.2,z:-14.9,y:1.27}
export const trees=[
  [8.2,-15.9,6.35,.68],[8.8,-19.4,7.2,.75],[12.2,-21.6,5,.78],
  [22.9,-10.6,7.2,.98],[23.4,-14.55,8.4,1.03],[22.7,-18.4,7,.85],
  [19,-21.1,5.8,.91],[19.6,-6.83,5.3,.88],
  [-11.9,-18.7,7,.85],[-15.4,-18.9,5.8,.72],[-16.6,-15.1,7.6,.9],
  [-16,-11.2,5.03,.99],[-15.4,-7.4,6.4,.77],
  [-19.6,9.1,6.8,.78],[-20.7,5.5,5.32,.79],
  [19.9,14.4,6.3,.85],[16.6,16.3,7.2,.9],[14.1,19.4,6,.79],
  [-3.6,19,4.9,1.01],[-.2,19.9,6.6,.74],
]

export const road=z=>3.7+.169*(8-z)+8.51*ramp(.6,-9.2,z)+1.14*sin(.37*(z-7))
export const roadside=(x,z)=>{
  const slope=5*(road(z+.1)-road(z-.1))
  return abs(x-road(z))/sqrt(1+slope*slope)
}
export const yard=(x,z)=>Math.max(abs(x-farm.x)-5.25,abs(z-farm.z-.58)-4.21)
export const cut=(x,z)=>ramp(-8.3,-10.3,x+sin(.45*z)*.71)*ramp(-7,-5,z)*ramp(23,19,z)
export function land(x,z){
  const rr=x*x+z*z
  const valley=.115*sin(x*.49+z*.18) + .09*sin(z*.43-x*.15)+.056*sin(.8*z+.38*x)
  const rise=4.6*exp(-((x+15)*(x+15)+(z-16)*(z-16))*.011)
    +2.47*exp(-((x-22)*(x-22)+(z-13)*(z-13))*.012)
    +1.83*exp(-((x-12)*(x-12)+(z+16)*(z+16))*.0072)
  const bottom=valley+rise+.34*ramp(11,28,z)
  const farmBlend=ramp(-.4,4,yard(x,z))
  const near=farm.y+(bottom-farm.y)*farmBlend
  if(rr<420)return near
  const haze=ramp(420,2800,rr)
  const hills=2.6+1.14*sin(.11*x+sin(z*.13))+.81*cos(.14*z-.12*x)+.76*sin(.058*x-.108*z)
  const far=ramp(1600,16000,rr)
  return near*(1-haze)+haze*(hills+valley+far*(8.2+4.9*sin(x*.041+z*.036)+3.2*cos(.055*z)+2.07*sin(.057*x-.031*z)))
}

// One smooth projected shadow atlas. Its CPU cost is paid only while the sun
// moves, keeping the number of shadow lookups per wheat blade independent of
// the number of trees, roofs, hedges and stacks in the landscape.
export function shadowAtlas(uniforms){
  const size=512,scale=size/82
  const field=new Uint8Array(size*size)
  const tex=new T.DataTexture(field,size,size,T.RedFormat)
  tex.magFilter=tex.minFilter=T.LinearFilter
  uniforms.shade={value:tex}
  let lastDay=-10
  return function updateShadows(day) {
    if(Math.abs(lastDay-day)<.002)return
    lastDay=day
    field.fill(0)
    const sun=uniforms.sun.value
    const len=hypot(sun.x,sun.z), u=-sun.x/len, v=-sun.z/len
    function cast(x,z,w,h,top,amount=1,base=0) {
      const slope=.46/Math.max(.135,sun.y)
      x+=u*slope*base
      z+=v*slope*base
      const l=(h-base)*slope
      const span=Math.max(w,top)+1.7
      const xa=Math.max(0,Math.floor((Math.min(x,x+u*l)-span)*scale+size/2))
      const xb=Math.min(size,Math.ceil((Math.max(x,x+u*l)+span)*scale+size/2))
      const za=Math.max(0,Math.floor((Math.min(z,z+v*l)-span)*scale+size/2))
      const zb=Math.min(size,Math.ceil((Math.max(z,z+v*l)+span)*scale+size/2))
      for(let j=za;j<zb;j++){
        const b=(j+.5-size/2)/scale-z
        for(let i=xa;i<xb;i++){
          const a=(i+.5-size/2)/scale-x
          const t=Math.min(l,Math.max(0,u*a+v*b))
          const r=w+(top-w)*ramp(.31*l,l,t)
          const d=sqrt((a-u*t)**2+(b-v*t)**2)
          const shade=255*amount*ramp(r+.18+t*.085,r-.19,d)
          const k=i+j*size
          if(shade>field[k])field[k]=shade
        }
      }
    }
    for(const [x,z,r,h] of stacks)cast(x,z,r*1.05,h,.23*r)
    for(const side of [-1,1])cast(farm.x+side*4.907,farm.z+4.67,.56,.9,.32,.75)
    for(const [x,z,h,r] of trees){
      cast(x,z,.19,h*.81,.12,.83)
      cast(x,z,r*1.12,h,r*.47,.81,h*.21)
    }
    for(let i=-3;i<=3;i++){
      cast(farm.x+i,farm.z,1.01,5.7,.52,.92)
      cast(farm.x+i,farm.z+1.8,1.06,2.7,.75,.87)
      cast(farm.x+i,farm.z-1.8,1.06,2.7,.75,.87)
    }
    tex.needsUpdate=true
  }
}

export function countryside({add}){
  // Warped, continuous land mesh. Ruts and raised verges are formed before
  // the vertices are uploaded, using the same topography as the walk camera.
  const floor=new T.PlaneGeometry(96,96,218,218)
  floor.rotateX(-Math.PI/2)
  const p=floor.attributes.position, profile=[],edge=[]
  function warp(q){ return q+Math.sign(q)*Math.pow(Math.max(abs(q)-30,0),2)*.51 }
  for(let i=0;i<p.count;i++){
    const x=warp(p.getX(i)),z=warp(p.getZ(i))
    const distance=roadside(x,z), d=yard(x,z)
    const band=ramp(-15,-10,z)*ramp(33,26,z)
    const ridges=exp(-((distance-1.58)**2)*9)*.105
    const depression=exp(-((distance-.61)**2)*24)*.062
    const y=land(x,z)+(ridges-depression)*band*ramp(-.4,.2,d)
    p.setXYZ(i,x,y-.014,z)
    profile.push(Math.min(distance,4),Math.min(d,4),band)
    edge.push(cut(x,z))
  }
  floor.setAttribute('track',new T.Float32BufferAttribute(profile,3))
  floor.setAttribute('cut',new T.Float32BufferAttribute(edge,1))
  floor.computeVertexNormals()
  add('Coteaux, ornières et chaumes',floor,`
    attribute vec3 track;
    attribute float cut;
    varying vec3 point, grad;
    varying vec4 path;
    void main(){
      point=position; path=vec4(track,cut);
      grad=normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }
  `,`
    varying vec3 point, grad;
    varying vec4 path;
    void main(){
      vec2 p=point.xz;
      float r=length(p);
      vec3 f=texture2D(dabs,p*.44).rgb;
      vec3 g=texture2D(dabs,p*.114).rgb;
      float t=texture2D(grain,p*.039).r;
      float light=sunlight(p);
      float grit=(f.b-.5)*.15+(g.r-.5)*.19;
      vec3 col=field(point,.15+.54*f.r,0.,light);
      float furrow=sin((p.x+.57*sin(p.y*.31))*9.2+g.r*.47);
      vec3 harvested=mix(ink[9]*.81,ink[11],.41+.18*furrow+.16*f.r);
      col=mix(col,mix(ink[12],harvested,light),path.w);
      float bank=path.x+(f.b-.5)*.18+(g.g-.5)*.19;
      float pathMix=max((1.-smoothstep(1.02,1.32,bank))*path.z,1.-smoothstep(-.26,.11,path.y+(f.b-.5)*.21));
      float wheel=(1.-smoothstep(.015,.164,abs(bank-.6)))*path.z;
      float centre=(1.-smoothstep(.025,.39,bank))*path.z;
      vec3 dirt=mix(ink[8],ink[11],.64+.32*grit-.25*wheel-.11*centre);
      dirt=mix(ink[12],dirt,light*.91)+grit-.103*wheel+.04*t;
      col=mix(col,dirt,pathMix);
      float parcels=smoothstep(.04,.86,.5+.31*sin(p.x*.29+.3*sin(p.y*.19))+.29*cos(.32*p.y+.15*sin(p.x*.63)));
      float strip=sin((p.y+.34*p.x+.27*sin(p.x*.21))*2.18);
      vec3 crop=mix(ink[8],ink[11],parcels*.74+.081*strip);
      crop=mix(crop,ink[6],smoothstep(43.,104.,r)*.91);
      crop+=.22*dot(grad,sun)+grit*.5;
      col=mix(col,crop,smoothstep(23.,44.,r));
      col+=grit+.12*dot(grad,sun)+.036*(t-.5);
      paint(mix(mist(point,col),mix(ink[5],ink[6],parcels),smoothstep(54.,166.,r)*.54),1.);
    }
  `)
}

export function locomotion(){
  const bodies=[
    ...stacks.map(([x,z,r,h])=>({x,z,r:r*1.107+.68,top:land(x,z)+h+.53})),
    ...trees.map(([x,z,h,r])=>({x,z,r:r*1.39+.38,top:land(x,z)+h+.58})),
  ]
  const blocks=[
    [farm.x,farm.z,4.76,3.59,6.24],
    [farm.x+1.96,farm.z+.3,.81,1.12,7.36],
    [farm.x-4.87,farm.z+4.66,.58,.91,1.62],
    [farm.x+4.96,farm.z+4.66,.58,.91,1.62],
  ]
  function correct(x,y,z,old,fly){
    const maxR=fly ? 32.8 : 31.45
    const factor=Math.max(1,hypot(x,z)/maxR)
    x/=factor; z/=factor
    const safeGround=land(x,z)+(fly ? 1.02 : 1.57)
    if(!fly)y=safeGround
    else y=Math.max(safeGround,Math.min(24,y))
    // Resolve overlap on the shortest axis and slide along solid surfaces.
    for(let k=0;k<2;k++){
      for(const item of bodies){
        if(fly&&y>=item.top)continue
        const dx=x-item.x,dz=z-item.z,dd=dx*dx+dz*dz
        if(dd>=item.r*item.r)continue
        const d=sqrt(dd)
        if(fly&&old?.y>=item.top&&item.top-y<item.r-d+.04){
          y=item.top; continue
        }
        const a=d<.00001?Math.atan2((old?.z??z+1)-item.z,(old?.x??x)-item.x):Math.atan2(dz,dx)
        x=item.x+cos(a)*item.r
        z=item.z+sin(a)*item.r
      }
      for(const [cx,cz,rx,rz,h] of blocks){
        const top=farm.y+h
        if(fly&&y>=top)continue
        const dx=x-cx,dz=z-cz
        const gapX=rx-abs(dx),gapZ=rz-abs(dz)
        if(gapX<=0||gapZ<=0)continue
        if(fly&&old?.y>=top&&top-y<Math.min(gapX,gapZ)+.04)y=top
        else if(gapX<gapZ)x=cx+Math.sign(dx||1)*rx
        else z=cz+Math.sign(dz||1)*rz
      }
    }
    return {x,y:fly?Math.max(y,land(x,z)+1.02):land(x,z)+1.57,z}
  }
  function constrain(x,z,oldX,oldZ){
    return correct(x,0,z,{x:oldX,z:oldZ},false)
  }
  function flight(x,y,z,old){
    return correct(x,y,z,old,true)
  }
  return {constrain,flight}
}


