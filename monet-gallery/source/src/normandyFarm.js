import * as T from 'three'
import {farm,trees,land} from './normandyLand.js'
const {cos,sin,PI,sqrt}=Math, tau=2*PI
const V=(...args)=>new T.Vector3(...args)
const Y=V(0,1,0),X=V(1,0,0)
const cross=(a,b)=>new T.Vector3().crossVectors(a,b).normalize()
const offset=(o,u,r,v,s)=>o.clone().addScaledVector(u,r).addScaledVector(v,s)

// A baked colour-and-normal mesh keeps thousands of beams, individual slate
// shingles, window louvres, bricks and branches in a handful of drawing calls.
function workshop(add,range){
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
  function render(name){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    g.setAttribute('pigment',new T.Float32BufferAttribute(rgb,3))
    g.setAttribute('kind',new T.Float32BufferAttribute(tags,1))
    g.setIndex(index)
    g.computeVertexNormals()
    add(name,g,`
      attribute vec3 pigment;
      attribute float kind;
      varying vec3 anchor,normalWorld;
      varying float role;
      void main(){
        role=kind;
        anchor=position;
        normalWorld=normal;
        vec3 p=position;
        if(kind>1.5){
          p.x+=.089*sin(time*1.42+p.x*.51+p.z*.22)*smoothstep(2.,7.,p.y);
          p.y+=.024*sin(time*1.8+p.x*1.21+p.z*3.9);
        }
        float n=dot(normal,sun);
        float warm=sat(.52+.43*n+.14*normal.y);
        float hueLum=dot(pigment,vec3(.28,.56,.16));
        vec3 bounce=mix(ink[12],ink[13],hueLum);
        vec3 key=mix(vec3(1.),ink[3],.53);
        vec3 c=mix(.73*pigment+.26*bounce,pigment*key*1.21,warm);
        c*=.91+.16*n+.091*normal.y;
        if(kind>1.5){
          c=mix(c,mix(ink[7],ink[8],warm),.32);
        }else if(kind>.5){
          c*=.84+.19*smoothstep(0.,2.,p.y);
        }
        hue=mist(p,c);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,`
      varying vec3 anchor,normalWorld;
      varying float role;
      void main(){
        vec3 p=anchor;
        vec3 n=abs(normalize(normalWorld));
        vec2 uv=n.y>.68?p.xz:n.x>.68?p.zy:p.xy;
        vec3 d=texture2D(dabs,uv*.76).rgb-.5;
        vec3 chips=texture2D(dabs,uv*vec2(.29,.481)).rgb-.5;
        float bark=role>.5&&role<1.5 ? .17*(texture2D(dabs,uv*vec2(3.4,.23)).r-.5) : 0.;
        vec3 impasto=.125*d.r+.157*d.g+chips.b*vec3(-.113,.021,.111)+.124*chips.r+bark;
        if(role>1.5){
          vec2 branch=vec2(p.x+p.z*.63,p.y+p.z*.21);
          vec3 green=texture2D(dabs,branch*.28).rgb-.5;
          float depth=texture2D(dabs,branch*.72).r;
          if(green.r+.47*(depth-.5)<-.332)discard;
          impasto+=green*vec3(.22,.17,.17)+green.r*.148;
        }
        paint(hue+impasto,1.);
      }
    `)
  }
  return {face,beam,box,round,mass,render}
}

export function farmhouse({add,range}){
  const {face,beam,box,round,mass,render}=workshop(add,range)
  const dark=0x543b49,timber=0x835443,stucco=0xffdfad,oak=0xb86f40
  const slate=0x63516d,white=0xffedcd,slat=0x397874,blue=0x35506b
  const point=(x,y,z)=>V(farm.x+x,farm.y+y,farm.z+z)
  const block=(c,x,y,z,w,h,d)=>box(c,point(x,y,z),w,h,d)
  const bar=(c,a,b,d,w=d)=>beam(c,point(...a),point(...b),d,w)
  const rod=(c,a,b,r,s=r,n=9)=>round(c,point(...a),point(...b),r,s,n)
  block(stucco,0,1.31,0,7.82,2.98,4.99)
  for(const side of [-1,1]){
    // Each gable has a stone plinth, raking bargeboards, plaster and a
    // smaller pair of braces about an attic window.
    const x=3.91*side
    face(stucco,point(x,2.79,-2.5),point(x,2.79,2.5),point(x,5.35,0))
    for(const z of [-2.45,-1.46,-.6,.6,1.46,2.45]){
      bar(timber,[x,.14,z],[x,5.31-Math.abs(z)*1.02,z],.125)
    }
    for(const y of [.28,2.5,2.78]){
      bar(dark,[x,y,-2.5],[x,y,2.5],.165,.14)
    }
    for(const s of [-1,1]){
      bar(dark,[x,2.8,s*2.48],[x,5.34,0],.136)
      bar(timber,[x,2.82,s*1.4],[x,3.84,.59*s],.13)
      bar(timber,[x,.34,s*.59],[x,2.48,s*1.5],.145)
      bar(timber,[x,2.48,s*1.5],[x,.39,s*2.35],.122)
    }
    block(blue,x*1.012,3.51,0,.11,.99,.86)
    for(const z of [-.43,0,.43])block(white,x*1.03,3.51,z,.063,1.01,.038)
    for(const y of [3,3.51,4.02])block(white,x*1.03,y,0,.063,.054,.891)
    for(let j=0;j<3;j++)for(let k=0;k<14;k++){
      block((j+k)%3?0xa67972:0xcda38a,x*1.004,.054+j*.115,
        (k-6.5)*.346,.116,.102,.328)
    }
    const z=2.51*side
    for(const y of [.34,2.46,2.76])bar(dark,[-4,y,z],[4,y,z],.148,.123)
    for(const u of [-3.83,-3.33,-1.31,-.735,.735,1.31,3.33,3.83]){
      bar(timber,[u,.235,z],[u,2.79,z],.122)
    }
    for(const mirror of [-1,1]){
      bar(timber,[1.28*mirror,.4,z],[.74*mirror,2.44,z],.102)
      bar(timber,[3.33*mirror,.37,z],[3.88*mirror,2.45,z],.108)
    }
    for(let j=0;j<3;j++)for(let k=0;k<22;k++){
      const u=(k-10.5)*.35+.08*(j%2)
      block((k+2*j)%3?0xbb876f:0xb67a6d,u,.053+j*.122,z,.329,.108,.168)
    }
    // Heavy planked door, strap hinges, brass handle, two steps.
    block(dark,0,1.13,z,1.47,2.31,.14)
    for(let k=0;k<9;k++)block(k%2?oak:0xb06a44,(k-4)*.132,1.11,z*1.037,.124,2.09,.094)
    for(const y of [.41,1.8])block(timber,0,y,z*1.061,1.18,.127,.061)
    for(const y of [.44,1.76]){
      block(slate,-.30,y,z*1.08,.61,.062,.036)
      for(const u of [-.52,-.36,-.16]){
        mass(0xe4b061,point(u,y,z*1.093),.022,.022,.017)
      }
    }
    mass(0xfecb67,point(.411,1.06,z*1.103),.07,.073,.061)
    block(0xd9af8e,0,.063,z*1.196,1.81,.195,.59)
    block(0xd4ad8a,0,.221,z*1.104,1.58,.15,.47)
    bar(dark,[-.75,2.27,z*1.018],[.75,2.27,z*1.018],.22,.161)
    for(const u of [-2.31,2.31]){
      block(dark,u,1.51,z,1.25,1.53,.136)
      block(blue,u,1.51,z*1.031,1.08,1.35,.062)
      for(const dx of [-.27,.27])for(const dy of [-.44,0,.44]){
        block(range(0,1)<.42?0x698da1:0x457092,u+dx,1.51+dy,z*1.048,.45,.36,.027)
      }
      for(const dx of [-.523,0,.523])block(white,u+dx,1.51,z*1.062,.061,1.389,.055)
      for(let k=0;k<4;k++)block(white,u,.831+.456*k,z*1.062,1.104,.06,.052)
      for(const edge of [-1,1]){
        const mid=u+edge*.805
        block(0x25595c,mid,1.51,z*1.038,.44,1.38,.083)
        for(let k=0;k<15;k++)block(slat,mid,.914+k*.083,z*1.059,.349,.065,.049)
        for(const dy of [-.645,.645])block(0x549587,mid,1.51+dy,z*1.065,.45,.095,.056)
      }
      block(white,u,.793,z*1.061,1.31,.096,.23)
      block(0xbf6449,u,.706,z*1.122,1.035,.19,.251)
      for(let k=0;k<29;k++){
        const dx=range(-.45,.45),v=range(-.087,.087)
        const y=range(.84,1.07)
        bar(0x466749,[u+dx,.768,z*1.12],[u+dx+.015,y,z*1.12+v],.018)
        mass(0x689048,point(u+dx,.859,z*1.12+v),.112,.09,.085,0,5)
        const col=[0xef373f,0xffd055,0xfe92a4,0xfff0de][k%4]
        mass(col,point(u+dx+.016,y,z*1.12+v),.073,.048,.068,0,5)
      }
    }
    // Two sloping roof decks with a shingled surface, ridge and eaves.
    const tile=[0xa44e48,0xb86a55,0x9f5348,0x914550,0xba614b]
    const roofAt=v=>5.47-.989*v
    bar(timber,[-4.29,2.49,3.03*side],[4.29,2.49,3.03*side],.16,.178)
    face(dark,point(-4.25,5.46,0),point(4.25,5.46,0),
      point(4.25,2.45,3.05*side),point(-4.25,2.45,3.05*side))
    for(let row=0;row<18;row++){
      const start=row*3.04/18,end=start+.192
      const shift=(row%2)*.109
      for(let k=0;k<39;k++){
        const a=-4.23+shift+k*.216,b=a+.214
        const e=range(.493,.997)*.033
        face(tile[Math.floor(range(0,5))],
          point(a,roofAt(start)+.024,start*side),point(b,roofAt(start)+.024,start*side),
          point(b,roofAt(end)+.05+e,end*side),point(a,roofAt(end)+.046+e,end*side))
        face(0x7d4552,
          point(a,roofAt(end)+.046+e,end*side),point(b,roofAt(end)+.05+e,end*side),
          point(b,roofAt(end)+.011,end*side),point(a,roofAt(end)+.011,end*side))
      }
    }
    for(let k=0;k<18;k++){
      const u=-4.2+k*.494
      bar(timber,[u,5.45,.0],[u,2.386,3.016*side],.102,.128)
      bar(0xc89f78,[u,2.33,2.452*side],[u,2.411,2.96*side],.083)
    }
    for(const end of [-1,1]){
      bar(0xb46649,[end*4.28,5.57,.0],[end*4.28,2.497,3.085*side],.17,.19)
    }
  }
  for(let k=0;k<29;k++){
    const x=k*.299-4.31
    rod(0xcd7a57,[x,5.587,0],[x+.296,5.587,0],.138,.13)
  }
  block(0x885253,1.96,5.44,.3,.801,2.52,.769)
  for(let i=0;i<17;i++)for(let k=0;k<3;k++){
    const z=.3+(k-1)*.271,x=1.96+(k-1)*.272
    const color=(k+i)%3?0xbb684d:0x994c4b
    for(const s of [-1,1]){
      block(color,x,4.22+i*.147,.3+s*.381,.261,.129,.08)
      block(color,1.96+s*.396,4.218+i*.147,z,.071,.128,.252)
    }
  }
  block(0xefbd8e,1.96,6.71,.3,1.017,.164,.942)
  for(const x of [1.74,2.156]){
    rod(0x994852,[x,6.75,.3],[x,7.029,.3],.173,.127)
    rod(0xc46a54,[x,7.009,.3],[x,7.081,.3],.148)
    rod(dark,[x,7.081,.3],[x,7.094,.3],.106)
  }

  // Rain butts just beyond the main door, with oak staves and iron hoops.
  for(const [x,z] of [[-4.87,4.27],[-4.87,4.94],[4.96,4.24],[4.96,4.91]]){
    rod(0x965f48,[x,.01,z],[x,.43,z],.254,.313,14)
    rod(0x9a6341,[x,.43,z],[x,.85,z],.313,.247,14)
    for(const y of [.106,.31,.62,.78]){
      const r=.332-.161*Math.abs(.43-y)
      rod(slate,[x,y,z],[x,y+.037,z],r,r,14)
    }
    rod(dark,[x,.852,z],[x,.883,z],.241,.261,16)
    rod(0x426f7b,[x,.884,z],[x,.889,z],.235,.235,16)
  }
  render('Maison à colombages · volets, tuiles et bouquets')
}

export function poplars({add,range,random}){
  const {mass,round,render}=workshop(add,range)
  const foliage=new T.InstancedBufferGeometry()
  foliage.setAttribute('position',new T.Float32BufferAttribute([
    0,0,0, .46,.45,-.12, .05,.57,.23, -.49,.42,.06, -.11,1,0,
  ],3))
  foliage.setIndex([0,1,2,0,2,3,1,4,2,2,4,3])
  const leaves=[]
  const bark=0x79515a
  function leaf(x,y,z,w,h,a,v){
    leaves.push(x,y,z,w,h,a,v)
  }
  for(const [x,z,h,w] of trees){
    const y=land(x,z)
    const lean=range(-.24,.21)
    const centre=e=>V(x+lean*e,y+h*e,z+.082*sin(7*e))
    for(let i=0;i<5;i++){
      round(bark,centre(i*.17),centre((i+1)*.17),w*(.21-.036*i),w*(.174-.036*i),9,1)
    }
    for(let i=0;i<6;i++){
      const a=tau*i/6
      round(bark,V(x,y+.43,z),V(x+w*.59*cos(a),y-.064,z+w*.59*sin(a)),w*.115,.028,6,1)
    }
    for(let j=0;j<27;j++){
      const e=(j+.4)/27
      const theta=j*2.409
      const scale=.24+.76*sqrt(sin(e*PI))
      const radial=range(.49,.81)*scale*w
      const from=centre(.162+.696*e)
      const to=centre(.29+.642*e)
      to.x+=radial*cos(theta);to.z+=radial*sin(theta)
      round(bark,from,to,.057,.017,5,1)
      const color=[0x477363,0x858747,0x667654,0x526456,0x8a9056][j%5]
      mass(color,to,.51*scale*w,h*.094,.51*scale*w,2,8)
      for(let k=0;k<(e<.26?53:29);k++){
        const phi=random()*tau
        const lateral=range(.17,.598)*scale*w
        leaf(to.x+lateral*cos(phi),to.y+range(-.97,.85)*.097*h,to.z+lateral*sin(phi),
          range(.061,.197),range(.127,.379),phi,random())
      }
    }
    mass(0x647745,centre(.953),.245*w,.064*h,.246*w,2,7)
  }

  // Hedgerows around the valley. Their broad, opaque canopies remain solid
  // viewed from above, including at the furthest allowed camera height.
  for(let i=0;i<158;i++){
    const a=range(0,tau),r=range(44,79)
    const x=cos(a)*r,z=sin(a)*r
    const width=range(.58,1.38),h=range(2.3,5.6)
    const y=land(x,z)-.36
    round(bark,V(x,y,z),V(x,y+h*.92,z),width*.17,.051,4,1)
    for(let k=0;k<5;k++){
      const theta=tau*k/5
      const radius=k===4?0:.68*width
      const top=y+h*(k===4?.84:.58)
      mass(k%2===0?0x739457:0x67705e,
        V(x+radius*cos(theta),top,z+radius*sin(theta)),
        width*.87,h*.36,width*.77,2,5)
    }
  }
  render('Peupliers · fourches et ramures')
  foliage.instanceCount=leaves.length/7
  const data=new T.InstancedInterleavedBuffer(new Float32Array(leaves),7)
  foliage.setAttribute('root',new T.InterleavedBufferAttribute(data,3,0))
  foliage.setAttribute('form',new T.InterleavedBufferAttribute(data,4,3))
  add('Feuilles de peuplier',foliage,`
    attribute vec3 root;
    attribute vec4 form;
    void main(){
      float h=position.y;
      float a=form.z+.29*h+.16*sin(time*2.7+root.x*2.74+root.z*4.);
      vec2 f=vec2(cos(a),sin(a));
      vec2 side=f*(position.z*form.x+h*.056)+vec2(f.y,-f.x)*position.x*form.x;
      vec3 p=root+vec3(side.x,form.y*h,side.y);
      p.x+=.089*sin(time*1.42+p.x*.51+p.z*.22)*smoothstep(2.,7.,p.y);
      p.y+=.026*sin(time*1.8+p.x*1.21+p.z*3.9);
      float tone=sat(.21+.36*dot(f,sun.xz)+.33*form.w+.39*h);
      vec3 leaf=mix(ink[7],ink[8],tone);
      leaf=mix(leaf,ink[10],.22*smoothstep(.8,1.,tone));
      hue=mist(p,leaf+position.z*.19);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }
  `)
}
