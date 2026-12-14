import * as T from 'three'

const {cos,sin,PI,hypot,abs,max}=Math
const tau=PI*2
const palette=new Map()
function tint(hex) {
  if(!palette.has(hex))palette.set(hex,new T.Color(hex))
  return palette.get(hex)
}
// Material role is an attribute, keeping one draw for whole sections of
// a hedge or village, including the powder resting on the wood.
export function forms(light) {
  const points=[],directions=[],colors=[],index=[],roles=[]
  function vertex(x,y,z,nx,ny,nz,hex,role=2,gain=1) {
    const c=tint(hex)
    points.push(x,y,z)
    directions.push(nx,ny,nz)
    colors.push(c.r*gain,c.g*gain,c.b*gain)
    roles.push(role)
    return roles.length-1
  }
  function quad(a,b,c,d,n,hex,role=2) {
    const k=vertex(...a,...n,hex,role)
    vertex(...b,...n,hex,role)
    vertex(...c,...n,hex,role)
    index.push(k,k+1,k+2)
    if(d!==a){
      vertex(...d,...n,hex,role)
      index.push(k,k+2,k+3)
    }
  }
  function box(x,y,z,w,h,d,hex,role=2) {
    const l=x-w*.5,r=x+w*.5,a=y-h*.5,b=y+h*.5,c=z-d*.5,e=z+d*.5
    const A=[l,a,c],B=[r,a,c],C=[r,a,e],D=[l,a,e]
    const U=[l,b,c],V=[r,b,c],W=[r,b,e],X=[l,b,e]
    quad(A,B,C,D,[0,-1,0],hex,role)
    quad(U,V,W,X,[0,1,0],hex,role)
    quad(U,V,B,A,[0,0,-1],hex,role)
    quad(W,X,D,C,[0,0,1],hex,role)
    quad(A,D,X,U,[-1,0,0],hex,role)
    quad(B,C,W,V,[1,0,0],hex,role)
  }
  function rod(a,b,r,s,hex,role=2,segments=5) {
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=hypot(dx,dy,dz)
    if(len<1e-6)return
    const x=dx/len,y=dy/len,z=dz/len,flat=hypot(x,z)
    const ux=flat>.001?z/flat:1,uz=flat>.001?-x/flat:0
    const vx=y*uz,vy=z*ux-x*uz,vz=-y*ux
    const base=roles.length
    for(let i=0;i<segments;i++) {
      const u=cos(i*tau/segments),v=sin(i*tau/segments)
      const nx=u*ux+v*vx,ny=v*vy,nz=u*uz+v*vz
      vertex(a[0]+nx*r,a[1]+ny*r,a[2]+nz*r,nx,ny,nz,hex,role)
      vertex(b[0]+nx*s,b[1]+ny*s,b[2]+nz*s,nx,ny,nz,hex,role)
      const j=base+2*i,k=base+2*((i+1)%segments)
      index.push(j,k,j+1,k,k+1,j+1)
      if(i>0&&i<segments-1&&r>.027) index.push(base,j,k,base+1,j+1,k+1)
    }
  }
  // Tilted ovoids for pillows of snow, feathers, fallen fruit and stones.
  function oval(x,y,z,w,h,d,hex,role=1,angle=0,segments=7,rings=4) {
    const base=roles.length,c=cos(angle),s=sin(angle)
    for(let j=0;j<=rings;j++){
      const v=j*PI/rings
      for(let i=0;i<segments;i++) {
        const a=i*tau/segments,nx=cos(a)*sin(v),nz=sin(a)*sin(v),ny=-cos(v)
        const k=role===1?1+.085*sin(x*2.4+z+j*3.2+a*4.):1
        vertex(x+(nx*w*c-ny*h*s)*k,y+(nx*w*s+ny*h*c)*k,z+nz*d*k,
          nx*c-ny*s,nx*s+ny*c,nz,hex,role)
        if(j===rings)continue
        const u=base+j*segments+i,q=base+j*segments+(i+1)%segments
        if(j>0)index.push(u,q,q+segments)
        if(j<rings-1)index.push(u,q+segments,u+segments)
      }
    }
  }
  function add(name,role='cast') {
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(points,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(directions,3))
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    g.setAttribute('surface',new T.Float32BufferAttribute(roles,1))
    g.setIndex(index)
    points.length=directions.length=colors.length=roles.length=index.length=0
    return light.add(g,name,role)
  }
  function cell(a,b,c,d) {index.push(a,b,c,a,c,d)}
  return {vertex,cell,quad,box,rod,oval,add}
}

export function bird(light,x,y,z) {
  const {oval,rod,add}=forms(light)
  const blue=0x1b2240,ink=0x13152f,pearl=0xfff1dc
  const egg=(x,y,z,w,h,d,c,a=0)=>oval(x,y,z,w,h,d,c,3,a,16,9)
  // The claws hold still while the breast, tail and head have separate pivots.
  for(const sign of [-1,1]) {
    const Z=sign*.036,step=.022*sign
    rod([x-.046,y+.155,z+Z],[x-.013+step,y,z+Z],.011,.007,ink,3)
    for(let j=-1;j<=1;j++) {
      const k=j===-1?-.063:.063
      rod([x-.013+step,y+.007,z+Z],[x+k+step,y,z+Z+j*.02],.006,.004,ink,3)
      rod([x+k+step,y,z+Z+j*.02],[x+k+step,y-.016,z+Z+j*.02],.004,.001,ink,3)
    }
  }
  add('La Pie · claws','detail')
  egg(-.014,0,0,.187,.107,.099,blue,.39)
  egg(.043,-.016,0,.119,.097,.103,pearl,.38)
  egg(.108,.063,0,.099,.103,.099,ink,.36)
  for(let side of [-1,1]) {
    egg(-.041,.023,side*.077,.165,.081,.041,0x22294b,.36)
    egg(.006,.051,side*.096,.085,.048,.029,pearl,.41)
    for(let i=0;i<8;i++){
      const a=[-.019,.029-i*.009,side*(.119-.002*i)]
      const b=[-.237+i*.006,-.048-i*.011,side*.076]
      oval((a[0]+b[0])*.5,(a[1]+b[1])*.5,side*(.094+.001*i),.112,.012,.014,
        i%2?0x194656:0x225467,3,.376+i*.014,10,5)
    }
  }
  const body=add('La Pie · breast and coverts','detail')
  body.position.set(x,y+.174,z)
  for(let j=-3;j<=3;j++) {
    const end=[-.442+.011*abs(j),-.079+.004*j,j*.011]
    rod([0,0,j*.009],end,.015,.009,j%2===0?0x173442:0x22243e,3,7)
    oval(...end,.019,.007,.008,0x204357,3,.24,8,5)
  }
  const tail=add('La Pie · blue-black tail','detail')
  tail.position.set(x-.117,y+.148,z)
  egg(.02,.018,0,.095,.089,.086,ink,.21)
  egg(.004,.074,0,.053,.031,.065,0x1f2948)
  rod([.082,.018,0],[.195,-.008,0],.036,.0015,blue,3,10)
  rod([.075,.003,0],[.179,-.018,0],.021,.002,ink,3,8)
  for(const sign of [-1,1]) {
    egg(.066,.041,.068*sign,.019,.018,.009,0x455073)
    egg(.067,.042,.072*sign,.014,.014,.007,0x101229)
    egg(.073,.047,.079*sign,.0046,.0046,.0026,pearl)
  }
  const head=add('La Pie · head and beak','detail')
  head.position.set(x+.122,y+.307,z)
  return t=>{
    body.scale.y=1+.019*sin(t*3.5)
    tail.rotation.z=-.032+.047*sin(t*1.7)-.121*max(0,cos(t*2.6))**9
    head.rotation.z=.061*sin(t*1.3)-.54*max(0,sin(t*1.49))**17
    head.rotation.y=-.4+.71*Math.tanh(sin(.79*t)*2.)
  }
}

