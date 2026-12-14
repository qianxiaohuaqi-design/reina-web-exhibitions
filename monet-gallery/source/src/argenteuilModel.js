import * as T from 'three'
const {cos,sin,PI,sqrt}=Math, tau=2*PI
export const V=(...args)=>new T.Vector3(...args)
const Y=V(0,1,0),X=V(1,0,0)
const cross=(a,b)=>new T.Vector3().crossVectors(a,b).normalize()
const offset=(o,u,r,v,s)=>o.clone().addScaledVector(u,r).addScaledVector(v,s)

// A baked colour-and-normal mesh keeps thousands of beams, clay
// shingles, window shutters, pleats and branches in a handful of drawing calls.
export function workshop(add,range){
  const positions=[],rgb=[],index=[],paints=new Map(),tags=[]
  function vertex(p,hex,k,tag){
    if(!paints.has(hex))paints.set(hex,new T.Color(hex).convertLinearToSRGB())
    const c=paints.get(hex)
    positions.push(p.x,p.y,p.z)
    rgb.push(c.r*k,c.g*k,c.b*k)
    tags.push(tag)
    return tags.length-1
  }
  function face(hex,a,b,c,d=null,k=1,tag=0){
    const ia=vertex(a,hex,k,tag),ib=vertex(b,hex,k,tag),ic=vertex(c,hex,k,tag)
    index.push(ia,ib,ic)
    if(d)index.push(ia,ic,vertex(d,hex,k,tag))
  }
  function beam(col,a,b,w,d=w,roll=0){
    const dir=b.clone().sub(a).normalize()
    const side=cross(dir,Math.abs(dir.y)>.999?X:Y)
    if(roll)side.applyAxisAngle(dir,roll)
    const up=cross(dir,side)
    const section=o=>[
      offset(o,side,-w/2,up,-d/2),offset(o,side,w/2,up,-d/2),
      offset(o,side,w/2,up,d/2),offset(o,side,-w/2,up,d/2),
    ]
    const p=section(a),q=section(b)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      face(col,p[i],p[j],q[j],q[i],range(.93,1.04))
    }
    face(col,p[3],p[2],p[1],p[0],.78)
    face(col,q[0],q[1],q[2],q[3],1.11)
  }
  function box(col,o,x,y,z){beam(col,V(o.x-x*.5,o.y,o.z),V(o.x+x*.5,o.y,o.z),z,y)}
  function round(col,a,b,r0,r1,n=8,bark=0){
    const dir=b.clone().sub(a).normalize()
    const u=cross(dir,Math.abs(dir.y)>.98?X:Y),v=cross(dir,u)
    let prev
    for(let j=0;j<=n;j++){
      const theta=tau*j/n
      const p=offset(a,u,r0*cos(theta),v,r0*sin(theta))
      const q=offset(b,u,r1*cos(theta),v,r1*sin(theta))
      if(prev){
        face(col,prev[0],p,q,prev[1],range(.81,1.09),bark)
        face(col,prev[1],q,b,null,1.1,bark)
        face(col,prev[0],a,p,null,.67,bark)
      }
      prev=[p,q]
    }
  }
  function mass(col,c,r,h,z,tag=0,n=7){
    let prev
    const rows=tag===2&&n>6 ? 6 : 4
    for(let i=0;i<=rows;i++){
      const phi=i*PI/rows
      const ring=[]
      for(let j=0;j<n;j++){
        const a=tau*(j+i*.21)/n
        const f=sin(phi)*range(.74,1.13)
        const irregular=rows===6?sin(5.43*j+2.11*i+c.x)*h*.14*sin(phi):0
        const p=V(c.x+r*f*cos(a),c.y-h*cos(phi)+irregular,c.z-z*f*sin(a))
        ring.push(p)
      }
      if(i){
        for(let j=0;j<n;j++){
          const k=(j+1)%n
          if(i===1)face(col,prev[j],ring[k],ring[j],null,range(.74,.96),tag)
          else if(i===rows)face(col,prev[j],prev[k],ring[j],null,range(.98,1.17),tag)
          else face(col,prev[j],prev[k],ring[k],ring[j],range(.84,1.14),tag)
        }
      }
      prev=ring
    }
  }

  // A swept surface uses shared vertices for smooth cloth or skin. Tangent
  // shapes such as scallops, flounces and brim edges come from sample().
  function sweep(color,count,rows,sample,role=0){
    const start=tags.length
    for(let i=0;i<=rows;i++){
      for(let j=0;j<count;j++){
        const p=sample(i,j*tau/count,j)
        const col=typeof color==='function'?color(i,j):color
        vertex(p,col,1,role)
        if(i){
          const a=start+i*count+j,b=start+i*count+(j+1)%count
          index.push(a-count,a,b,b,b-count,a-count)
        }
      }
    }
  }
  function render(name){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    g.setAttribute('pigment',new T.Float32BufferAttribute(rgb,3))
    g.setAttribute('kind',new T.Float32BufferAttribute(tags,1))
    g.setIndex(index)
    g.computeVertexNormals()
    return add(name,g,`
      attribute vec3 pigment;
      attribute float kind;
      varying vec3 hue,anchor,perp;
      varying float role;
      void main(){
        role=kind;anchor=position;perp=normal;
        vec3 p=position;
        if(kind>1.5&&kind<2.5){
          p.x+=.096*sin(time*1.59+position.x*.46+position.z*.72)*smoothstep(1.5,5.,position.y);
          p.y+=.037*sin(time*1.18+position.x*1.31-position.z*2.7);
        }
        if(kind>2.5)p.x+=.014*sin(time*1.51+position.x*4.57-position.z*3.11);
        float key=dot(sun,normalize(normal));
        float tone=sat(.52+.16*normal.y+.39*key);
        float luma=dot(pigment,vec3(.24,.63,.13));
        vec3 shadow=mix(ink[5],ink[6],luma);
        vec3 warm=mix(ink[4],vec3(1.),.21);
        vec3 base=mix(.66*pigment+.32*shadow,pigment*warm*1.18,tone);
        vec3 c=base*(.89+.19*key+.11*normal.y);
        if(kind>1.5&&kind<2.5)c=mix(c,mix(ink[14],ink[7],tone),.26);
        if(kind>.5&&kind<1.5)c*=.91;
        hue=haze(p,c);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,`
      varying vec3 hue,anchor,perp;
      varying float role;
      void main(){
        vec3 n=abs(perp);
        vec2 uv=n.y>.71?anchor.xz:n.x>.69?anchor.zy:anchor.xy;
        vec3 shortMark=texture2D(bristles,uv*.994).rgb-.5;
        vec3 broad=texture2D(bristles,uv*.391).rgb-.5;
        float edge=.139*shortMark.r+.123*shortMark.g+.131*broad.r;
        if(role>1.5&&role<2.5){
          if(broad.g+shortMark.r*.33<-.312)discard;
          edge+=broad.b*.21;
        }else if(role>.5&&role<1.5){
          edge+=.132*(texture2D(bristles,uv*vec2(3.29,.31)).r-.5);
        }
        vec3 pigment=edge+broad.b*vec3(-.124,.058,.102);
        paint(hue+pigment*(role>2.5?.63:1.),1.);
      }
    `)
  }
  return {vertex,face,round,mass,sweep,beam,box,render}
}

export function orchard({height,woodland,random,range,add}){
  const {mass,round,render}=workshop(add,range)
  const foliage=new T.InstancedBufferGeometry()
  foliage.setAttribute('position',new T.Float32BufferAttribute([
    -.1,0,0, .51,.44,-.13, .02,.55,.25,-.49,.48,.05, .096,1,0,
  ],3))
  foliage.setIndex([0,1,2,0,2,3,1,4,2,2,4,3])
  const leaves=[]
  const bark=0x735047
  const palette=[0x265751,0x486846,0x3c7250,0x799445,0x536836,0x6f8541]
  for(const [idx,[x,z,h,w]] of woodland.entries()){
    const y=height(x,z)
    const blossom=idx%5===2
    let from=V(x,y-.28,z)
    const trunk=[from]
    for(let i=1;i<=4;i++){
      const top=V(x+.15*sin(i*1.83),y+i*.175*h,z+.114*cos(i*1.93))
      round(bark,from,top,.294-i*.05,.234-i*.047,8,1)
      trunk.push(top);from=top
    }
    for(let n=0;n<5;n++){
      const a=n*tau/5
      round(0x7a574a,V(x,y+.45,z),V(x+.847*cos(a),y-.06,z+.847*sin(a)),.166,.029,5,1)
    }
    for(let j=0;j<10;j++){
      const a=j*2.397
      const start=trunk[1+j%3]
      const b=V(x+cos(a)*w*.352,y+h*(.49+.026*j),z+sin(a)*w*.352)
      round(bark,start,b,.127,.056,5,1)
      for(let branch=0;branch<3;branch++){
        const theta=a+.47*(branch-1)
        const length=w*range(.41,.911)*(1-j*.061)
        const c=V(x+length*cos(theta),b.y+h*range(.081,.244),z+length*sin(theta))
        round(0x675147,b,c,.058,.019,5,1)
        const size=range(.23,.432)*w
        mass(palette[(branch+j)%6],c,size,size*.872,size*.92,2,6)
        for(let n=0;n<27;n++){
          const phi=tau*random(),co=range(-.93,.92)
          const spread=sqrt(1.-co*co)*size*range(.641,1.056)
          leaves.push(c.x+spread*cos(phi),c.y+size*co*.91,c.z+spread*sin(phi),
            range(.082,.218),range(.159,.418),phi,random()+(blossom?.58:0))
        }
      }
    }
  }
  for(let j=0;j<157;j++){
    const a=tau*random(),r=range(35,62)
    const x=cos(a)*r,z=sin(a)*r,y=height(x,z)
    const h=range(2.7,6.44),w=range(1.07,2.84)
    round(bark,V(x,y-.24,z),V(x,y+h*.61,z),.18,.107,5,1)
    for(let k=0;k<5;k++){
      const phi=tau*k/5
      const dx=k===4?0:cos(phi)*w*.58,dz=k===4?0:sin(phi)*w*.58
      mass(palette[(j+k)%6],V(x+dx,y+h*(k===4?.84:.586),z+dz),w*.84,h*.29,w*.8,2,5)
    }
  }
  render('Le verger · troncs et feuillage')
  const values=new T.InstancedInterleavedBuffer(new Float32Array(leaves),7)
  foliage.setAttribute('root',new T.InterleavedBufferAttribute(values,3,0))
  foliage.setAttribute('form',new T.InterleavedBufferAttribute(values,4,3))
  foliage.instanceCount=leaves.length/7
  const leafMesh=add('Les fleurs des arbres',foliage,`
    attribute vec3 root;
    attribute vec4 form;
    varying vec3 hue;
    void main(){
      float t=position.y;
      float a=form.z+.24*t+.14*sin(time*1.62+root.y*2.57+root.x*1.57);
      vec2 n=vec2(cos(a),sin(a));
      bool flower=form.w>1.;
      vec2 side=(position.z*n+position.x*vec2(-n.y,n.x))*form.x+t*.128*n;
      vec3 p=root+vec3(side.x,form.y*t,side.y)*(flower?.52:1.);
      p.x+=.096*sin(time*1.59+p.x*.46+p.z*.72)*smoothstep(1.5,5.,p.y);
      p.y+=.037*sin(time*1.18+p.x*1.31-p.z*2.7);
      float light=sat(.25+.37*dot(n,sun.xz)+t*.31+.14*form.w);
      vec3 col=flower?mix(vec3(.98,.65,.68),ink[2],light):
        mix(ink[14],ink[7],light);
      hue=haze(p,col+.19*position.z);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }
  `,`varying vec3 hue;
    void main(){paint(hue,1.);}
  `)
  leafMesh.frustumCulled=false
}

export function manor({add,range,house}){
  const {box,beam,round,face,mass,render}=workshop(add,range)
  const at=(x,y,z)=>V(x+house[0],y+house[2],z+house[1])
  const block=(hex,x,y,z,w,h,d)=>box(hex,at(x,y,z),w,h,d)
  const white=0xfff1d6,clay=0xb7583e,stone=0xeab989,shadow=0x52516a,trim=0x7d9a95,glass=0x385878
  // A two-storey plastered maison with a hipped roof and blue-green shutters.
  block(white,0,2.0,0,7,4.32,4.84)
  block(stone,0,.106,0,7.15,.374,4.96)
  block(stone,0,2.16,0,7.23,.125,5.01)
  block(white,0,4.08,0,7.43,.26,5.14)
  for(const side of [-1,1]){
    const z=side*2.46
    for(const edge of [-1,1])for(let j=0;j<14;j++){
      block(j%2?0xf1c593:0xf9e1bb,edge*3.392,.331+.267*j,z*.977,
        j%2?.326:.24,.232,j%2?.245:.324)
    }
    for(let level=0;level<2;level++)for(let col=0;col<3;col++){
      const x=(col-1)*2.1,y=1.191+1.872*level
      if(col===1&&level===0)continue
      block(shadow,x,y,z,1.082,1.486,.091)
      for(let k=0;k<2;k++)for(let j=0;j<3;j++){
        block((k+j)%3===1?0x7495a8:glass,x+(k-.5)*.47,y+(j-1)*.439,z*1.032,.43,.387,.056)
      }
      for(const dx of [-.47,0,.47])block(white,x+dx,y,z*1.045,.059,1.396,.052)
      for(const dy of [-.671,-.231,.231,.671])block(white,x,y+dy,z*1.045,1.038,.058,.05)
      for(const s of [-1,1]){
        block(0x3e6968,x+s*.767,y,z*1.02,.409,1.427,.06)
        for(let j=0;j<12;j++)block(trim,x+s*.767,y-.582+j*.106,z*1.037,.346,.089,.061)
      }
      block(stone,x,y-.763,z*1.022,1.29,.112,.24)
      block(stone,x,y+.761,z*1.022,1.26,.097,.21)
      if(level===0){
        block(clay,x,y-.722,z*1.083,.98,.185,.224)
        for(let j=0;j<16;j++){
          const dx=range(-.46,.46),h=range(.57,.75)
          mass(0x638745,at(x+dx,h,z*1.082),.092,.103,.111,0,5)
          mass(j%2?0xf95848:0xffaf86,at(x+dx,h+.088,z*1.094),.07,.071,.07,0,5)
        }
      }
    }
    block(stone,0,1.11,z,1.547,2.08,.092)
    block(0x467676,0,1.054,z*1.032,1.22,1.958,.086)
    for(const dx of [-.271,.271])for(const dy of [.61,1.443]){
      block(0x618a81,dx,dy,z*1.054,.483,.735,.037)
      block(0x41675f,dx,dy,z*1.069,.418,.68,.025)
    }
    mass(0xfed078,at(.372,1.04,z*1.109),.059,.051,.067)
    block(0xe2b687,0,.08,z*1.122,1.771,.185,.342)
    block(0xf4d4b3,0,.204,z*1.067,1.62,.146,.257)
    block(clay,0,4.255,z*1.112,7.651,.147,.112)
    const tileColors=[0xcc6f50,0xd8754e,0xb85c44,0xc34b40,0xa24e44]
    const tileColor=()=>tileColors[Math.floor(range(0,5))]
    for(let row=0;row<16;row++){
      const t=row/16,u=(row+1)/16
      const front=(q,f)=>at((3.812-q*1.978)*f,4.306+1.791*q,side*2.78*(1-q))
      const hip=(q,f)=>at(side*(3.812-q*1.978),4.31+1.791*q,2.78*(1-q)*f)
      for(let i=0;i<28;i++){
        const a=i/14-1,b=(i+1)/14-1
        face(tileColor(),front(t,a),front(t,b),front(u,b),front(u,a))
      }
      for(let i=0;i<19;i++){
        const a=i*2/19-1,b=(i+1)*2/19-1
        face(tileColor(),hip(t,a),hip(t,b),hip(u,b),hip(u,a))
      }
    }
    for(const edge of [-1,1]){
      round(clay,at(1.84*edge,6.105,0),at(3.81*edge,4.326,side*2.78),.086,.09)
    }
    for(let j=0;j<11;j++)block(j%2?0xbb714b:0xd1865c,side*2.42,4.79+.151*j,-.34,.46,.141,.614)
    block(0xe6b485,side*2.42,6.37,-.34,.573,.138,.729)
    for(const dz of [-.199,.199])round(clay,at(side*2.42,6.39,-.34+dz),at(side*2.42,6.612,-.34+dz),.098,.119)
    for(const y of [1.21,3.08])for(const z0 of [-1.11,1.11]){
      const x=side*3.517
      block(0xaf7c60,x,y,z0,.106,1.466,1.147)
      block(glass,x*1.018,y,z0,.08,1.318,.96)
      for(const dz of [-.492,0,.492])block(white,x*1.036,y,z0+dz,.052,1.396,.066)
      for(const dy of [-.63,-.21,.21,.63])block(white,x*1.036,y+dy,z0,.054,.06,1.047)
      block(stone,x*1.018,y-.766,z0,.26,.108,1.302)
    }
  }
  round(clay,at(-1.88,6.109,0),at(1.88,6.109,0),.102,.1)
  render('Maison blanche à toit rouge')
}
