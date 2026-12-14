import * as T from 'three'
const {sin,cos,PI,abs,sqrt}=Math, tau=2*PI

// One curled specimen per level of detail. The low flower has its own
// folded corolla. A close flower gains four fluted petals, anthers, the
// seed capsule, a curved cylindrical stalk and lobed leaves.
function specimen(mode){
  const xyz=[],parts=[],triangles=[]
  function v(x,y,z,role,tone){
    xyz.push(x,y,z);parts.push(role,tone)
    return xyz.length/3-1
  }
  function radial(r,a,y,k,t){return v(cos(a)*r,y,sin(a)*r,k,t)}
  function quad(a,b,c,d){triangles.push(a,b,c,a,c,d)}
  if(mode==='grass'){
    const a=v(-.48,0,0,0,-.33),b=v(.39,0,.04,0,-.31)
    const c=v(-.12,.51,.34,0,.26),d=v(-.24,1,-.12,0,.57)
    triangles.push(a,b,c,c,b,d,a,c,d)
  }else if(mode==='distant'){
    const root=v(0,0,0,1,-.48),hip=v(.057,.47,-.024,1,.23)
    const tip=v(0,1,0,1,.18),side=v(-.039,.69,.035,1,-.07)
    quad(root,hip,tip,side)
    const centre=v(0,.999,0,2,-.72)
    for(let i=0;i<8;i++){
      const a=i*tau/8
      triangles.push(centre,radial(.91,a,1.071+.041*(i%2),2,.68),
        radial(.87,a+tau/8,1.071+.041*((i+1)%2),2,.44))
    }
  }else{
    for(let j=0;j<4;j++){
      const start=xyz.length/3
      for(let i=0;i<3;i++)radial(.036-j*.004,i*tau/3,j/3,1,i*.26-.37)
      if(j)for(let i=0;i<3;i++)quad(start-3+i,start-3+(i+1)%3,start+(i+1)%3,start+i)
    }
    for(let j=0;j<2;j++){
      const a=j*3.56+.71,h=.31+.25*j
      const start=radial(0,a,h,1,-.51)
      const left=radial(.74,a-.24,h+.14,1,-.18),right=radial(.79,a+.26,h+.11,1,.42)
      const mid=radial(.83,a,h+.17,1,.24),end=radial(1.42,a+.051,h+.27,1,.62)
      triangles.push(start,left,mid,start,mid,right,left,mid,end,right,mid,end)
    }
    for(let petal=0;petal<4;petal++){
      const centre=PI*.5*petal+.084*sin(petal*3.42)
      const outside=petal%2
      const lift=.083+.024*outside
      const start=xyz.length/3
      for(let i=0;i<4;i++){
        const f=i/3
        for(let j=0;j<6;j++){
          const q=j*.4-1
          const a=centre+q*(.82+.154*f)
          const crest=.014*sin(j*3.71+petal)*f+.007*cos(4.31*a)*f
          const y=1+lift*f*(.55+.45*f)+.021*f*q*q+crest
          const r=.036+f*(.98-.13*q*q+.073*cos(12.61*a)-.095*outside)
          radial(r,a,y,2,f-.49+.22*sin(q*7.11+petal))
          const k=start+i*6+j
          if(i&&j)quad(k-7,k-6,k,k-1)
        }
      }
    }
    const cap=v(0,1.06,0,4,.52)
    for(let j=0;j<10;j++){
      const a=j*tau/10
      const l=radial(.25,a,1.024,3,-.42)
      const r=radial(.25,a+tau/10,1.024,3,-.28)
      triangles.push(l,r,cap)
      const head=radial(.27,a,1.048+.013*cos(5*a),4,.17)
      triangles.push(l,head,r)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('part',new T.Float32BufferAttribute(parts,2))
  g.setIndex(triangles)
  return g
}

function plants(add,watch,mode){
  const near=mode==='close',broad=mode==='grass'
  const proto=specimen(mode),cells=new Map()
  function plant(x,y,z,r,h,phase,tilt,style,k){
    const cell=near?3.21:10.1
    const key=Math.floor(x/cell)*100+Math.floor(z/cell)
    let points=cells.get(key)
    if(!points)cells.set(key,points=[])
    points.push(x,y,z,r,h,phase,tilt,style,k)
  }
  function commit(){
    const geometries=[]
    for(const array of cells.values()){
      const g=new T.InstancedBufferGeometry()
      g.setAttribute('position',proto.attributes.position)
      g.setAttribute('part',proto.attributes.part)
      g.setIndex(proto.index)
      const buf=new T.InstancedInterleavedBuffer(new Float32Array(array),9)
      g.setAttribute('root',new T.InterleavedBufferAttribute(buf,3,0))
      g.setAttribute('form',new T.InterleavedBufferAttribute(buf,3,3))
      g.setAttribute('variety',new T.InterleavedBufferAttribute(buf,3,6))
      g.instanceCount=array.length/9
      const box=new T.Box3().setFromBufferAttribute(g.attributes.root)
      box.min.addScalar(-.24);box.max.add(new T.Vector3(.24,.91,.24))
      g.boundingSphere=box.getBoundingSphere(new T.Sphere())
      geometries.push(g)
    }
    cells.clear()
    const lod=near?'1.-smoothstep(2.64,4.19,d)':broad?'1.':'smoothstep(2.39,3.75,d)'
    const cpu=add('Val d’Argenteuil · '+mode,geometries,`
      attribute vec2 part;
      attribute vec3 root,form,variety;
      varying vec3 hue;
      varying vec2 brush;
      void main(){
        float k=variety.z;
        float style=variety.y;
        float d=distance(cameraPosition,root);
        float fade=`+lod+`;
        float angle=form.z;
        vec2 forward=vec2(sin(angle),cos(angle));
        vec2 across=vec2(forward.y,-forward.x);
        float high=position.y;
        float h=min(high,1.);
        float ripple=.123*sin(1.58*time+root.z*.72+root.x*.63+.52*sin(root.x*1.7))
          +.069*cos(2.01*time+root.x*1.31-root.z*.98)
          +.052*sin(1.17*time-.56*root.z+.38*root.x);
        float w=form.x;
        if(part.x<.5)w*=.36+.64*smoothstep(1.05,4.86,d);
        if(part.x>1.5){
          w*=fade;
          high+=form.x*(position.x*(k-.5)+.58*sin(angle)*position.z)/form.y*fade;
        }
        vec2 swing=(forward*variety.x+vec2(ripple,.36*ripple))*h*h*form.y;
        vec2 side=w*(position.x*across+position.z*forward)+swing;
        if(part.x>.5&&part.x<1.5)side=w*fade*(position.x*across+position.z*forward)+swing;
        vec3 p=root+vec3(side.x,high*form.y,side.y);
        float light=lightAt(root.xz);
        vec3 shade=meadow(root,k,light,h);
        vec3 c=shade;
        if(part.x<.5){
          c=mix(shade,ink[9],smoothstep(.9,.993,style)*.59);
          c*=.72+.36*h;
        }else if(part.x<1.5){
          c=mix(ink[14],shade,.31+.31*h);
        }else if(part.x<2.5){
          vec3 petal=style<.88?mix(ink[10],ink[11],sat((k-.65)*2.1+.11*part.y)):
            style<.946?mix(ink[3],ink[2],.84):mix(ink[5],vec3(.37,.46,.94),.74);
          c=mix(ink[5],petal,.66+.34*light);
          c=mix(c,ink[14],.66*smoothstep(.21,.68,-part.y));
          c+=part.y*vec3(.11,.088,.123);
        }else if(part.x<3.5)c=style<.88?vec3(.19,.116,.18):vec3(.81,.47,.22);
        else c=style<.88?mix(ink[14],ink[9],.43):ink[9];
        hue=haze(p,c+.076*part.y+.041*(k-.5));
        brush=position.xz*.16+vec2(.3*position.y)+root.xz*.16;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,`
      varying vec3 hue; varying vec2 brush;
      void main(){
        vec3 stroke=texture2D(bristles,brush).rgb-.5;
        paint(hue+.11*stroke.r+.09*stroke.g+stroke.b*vec3(.041,-.031,.064),1.);
      }
    `)
    if(near)watch(cpu,4.25)
  }
  return {plant,commit}
}

export function summerMeadow({add,watch,random,range,height,trail,redness,grounds,walkers}){
  const grass=plants(add,watch,'grass'),close=plants(add,watch,'close'),far=plants(add,watch,'distant')
  for(let j=0;j<88500;j++){
    const a=tau*random()
    const r=j<53300?sqrt(random())*16:sqrt(random())*33
    const x=r*cos(a),z=r*sin(a)+2
    if(grounds(x,z)<.15)continue
    const m=trail(x,z)
    const scale=m<.57?.28+.59*m:1
    const h=range(.2,.61)*(.91+.146*sin(x*1.9+z*.73)+.18*cos(z*1.7))*scale
    const w=r>16?range(.06,.19):range(.033,.108)
    grass.plant(x,height(x,z)-.035,z,w,h,range(0,tau),range(-.29,.42),random(),random())
  }
  // Density rises in broad sweeps over the left slope, broken into smaller
  // islands by a lower layer of wind-pressed grass.
  for(let i=0;i<310;i++){
    const a=tau*random(),r=sqrt(random())*24
    let x0=r*cos(a),z0=r*sin(a)
    if(i<191){x0=range(-12.4,3.04);z0=range(-11.6,9.4)}
    const wild=random()>.86
    for(let j=0;j<66;j++){
      const p=tau*random(),d=1.87*sqrt(random())
      const x=x0+cos(p)*d,z=z0+sin(p)*d
      if(grounds(x,z)<.14||trail(x,z)<.41)continue
      const concentration=redness(x,z)
      if(random()>.18+.84*concentration)continue
      const style=wild&&concentration<.65?range(.88,1):random()*.88
      const r=range(.042,.116)*(style>.88?.73:1)
      const h=range(.37,.79)+.106*sin(x*.83+z*1.37)
      const args=[x,height(x,z)-.033,z,r,h,tau*random(),range(-.34,.37),style,random()]
      if(walkers.some(([u,v,s])=>(u-x)**2+(v-z)**2<(.705*s)**2))continue
      far.plant(...args);close.plant(...args)
    }
  }
  grass.commit();far.commit();close.commit()
}
