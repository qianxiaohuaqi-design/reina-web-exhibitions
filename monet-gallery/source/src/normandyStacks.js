import * as T from 'three'
import {land,stacks} from './normandyLand.js'
const {sin,cos,PI}=Math, tau=2*PI

// The historical 'meule' has a dense, tied lower body protected by an
// overhanging thatch of loosely laid straw. Contour and colour change at
// the break between these two methods of stacking.
const profile=[
  [0,.889],[.083,.914],[.16,.881],[.255,.923],[.342,.91],[.388,.883],
  [.411,.931],[.435,1.008],[.464,.994],[.514,.93],[.609,.822],[.71,.666],
  [.786,.522],[.86,.405],[.918,.3],[.957,.203],[.99,.101],[1,.052],[1.008,0],
]
const lighting=`
  vec3 bale(vec3 p, vec2 n, float elev, float k, float face){
    float cap=smoothstep(.385,.469,elev);
    float light=dot(n,sun.xz)+sun.y*cap*.91;
    float nearEye=1.-smoothstep(1.,6.,distance(p,cameraPosition));
    float fibre=.086*sin(dot(p,vec3(4.1,8.8,-3.5)))+.067*cos(dot(p,vec3(7.4,-5.,2.7)));
    float warm=light+(k-.50)*.62+fibre;
    float lip=1.-smoothstep(.01,.107,abs(elev-.394));
    float shadow=1.-smoothstep(.21,.51,elev);
    vec3 c=mix(ink[14],ink[15],sat(.31+.44*cap+.13*elev+.58*warm));
    c=mix(c,ink[16],smoothstep(-.32,.84,warm+.22*cap));
    c=mix(c,ink[12],sat(.205-.23*warm+.17*shadow-.265*cap+.24*lip));
    c*=1.-.15*lip-.17*(1.-smoothstep(0.,.1,elev));
    c=mix(c,ink[17],smoothstep(.12,1.17,warm+.15*cap)*(.45+.29*cap));
    float halo=1.-abs(dot(n,normalize(cameraPosition.xz-p.xz+vec2(.00001))));
    float gold=smoothstep(.54,.99,halo)*smoothstep(-.54,.329,light);
    c=mix(c,ink[17],.71*gold);
    c=mix(c,ink[18],smoothstep(.913,.99,k)*.72);
    // Sky-blue cool glints and salmon bounce light sit in the violet shade.
    vec3 bounce=mix(ink[13],ink[16],smoothstep(.456,.909,k));
    float raised=smoothstep(.64,.92,k+face*.28);
    c=mix(c,bounce,(.17+.23*nearEye)*raised*(1.-smoothstep(-.4,.7,light)));
    float soft=smoothstep(.57,1.09,light)*nearEye;
    c*=1.-soft*(.091+.09*(1.-k));
    return mist(p,c+vec3(.19,.177,.131)*(k-.49)+face*.104);
  }
`
const fragment=`
  varying vec3 matPoint;
  varying vec2 surface;
  void main(){
    vec3 p=matPoint;
    float elev=surface.x;
    vec2 uv=vec2(p.x-.77*p.z,p.y)+vec2(.72*p.z-.34*p.x,.11*p.x+.07*p.z);
    vec3 base=texture2D(dabs,uv*.92+p.zy*.37).rgb-.5;
    float cap=smoothstep(.4,.48,elev);
    vec2 transverse=vec2(p.x*1.27+p.z*.84,p.y*5.4+.57*p.x+.35*p.z);
    vec2 vertical=vec2(p.x*4.81-p.z*4.2+.33*p.y,p.y*1.31);
    vec3 straw=texture2D(dabs,mix(transverse,vertical,cap)+base.r*.01).rgb-.5;
    float shade=.19*base.r+.21*straw.r+.13*straw.g+.051*base.b;
    vec3 chroma=straw.b*vec3(.147,.04,-.092)+base.b*vec3(-.051,.053,.113);
    float phase=dot(p,vec3(6.91,19.4,5.13));
    float grooves=sin(mix(p.y+.31*p.x,p.x+.46*p.z,cap)*1093.+1.63*sin(phase)+.59*base.g);
    shade+=.062*grooves*(1.-smoothstep(.62,1.8,distance(cameraPosition,p)));
    vec3 rgb=hue+(shade+chroma)*surface.y;
    paint(rgb,1.);
  }
`

// A strand has a ridged triangular section, a bent axis and a pinched tip.
// Unit topology is shared. The three local axes are reconstructed on the GPU.
function tipGeometry(){
  const g=new T.BufferGeometry()
  const positions=[],indices=[]
  for(const y of [0,.57]){
    for(let i=0;i<3;i++){
      positions.push(.58*cos(i*tau/3),y,.58*sin(i*tau/3))
    }
  }
  positions.push(0,1,0)
  for(let i=0;i<3;i++){
    const j=(i+1)%3
    indices.push(i,j,i+3,j,j+3,i+3,i+3,j+3,6)
  }
  indices.push(0,2,1)
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setIndex(indices)
  return g
}

export function haystacks({range,random,add,watch}){
  const baseTip=tipGeometry()
  const bodyXYZ=[],bodyInfo=[],bodyIndices=[]
  const locks=[],shafts=[]
  stacks.forEach(([x,z,r,h],index)=>{
    const floor=land(x,z),origin=floor-.185
    const twist=range(-.11,.085)
    const cant=range(-.097,.082)
    function radiusAt(y){
      let k=1
      while(profile[k][0]<y)k++
      const [h0,r0]=profile[k-1],[h1,r1]=profile[k]
      return r0+(y-h0)*(r1-r0)/(h1-h0)
    }
    function contour(a,elev,push=0){
      const y=Math.max(0,Math.min(elev,1.008))
      const radius=radiusAt(y)
      const thatch=y>.404
      const warp=.014*sin(a*16+y*13)+.023*sin(a*7-y*6)+.011*sin(a*31+y*21)
        +.039*sin(a*3+index+y*3.4)+.012*sin(49*a+3*y+index)
      const layer=y*62.1+.83*sin(4*a+y*8)+.36*sin(11*a)
      const swell=thatch ? .009*sin(a*39+y*5) : .014*sin(layer)+.006*sin(2*layer+.53)
      const width=r*radius*(1+warp+swell)+push
      const u=x+width*cos(a)-(.21+twist)*y*y
      const v=z+width*sin(a)+(.066+cant)*y
      const base=origin+(h+.185)*y
      const change=radius*(.043*cos(a*7)+.051*sin(a*4-y*8)+.108*sin(a*2+index))
      const footing=y<.40?(land(u,v)-floor)*(1-y/.40):0
      return [u,base+change+footing,v]
    }
    const steps=index<2?131:54, levels=index<2?72:39
    const start=bodyXYZ.length/3
    for(let j=0;j<=levels;j++){
      const e=1.008*j/levels
      for(let k=0;k<steps;k++){
        const angle=tau*k/steps
        const coords=contour(angle,e)
        const level=.37+.088*cos(59.1*e+sin(angle*8))+.09*random()
        bodyXYZ.push(...coords)
        bodyInfo.push(angle,e,level)
        const a=start+steps*j+k,b=start+steps*j+(k+1)%steps
        if(j)bodyIndices.push(a-steps,a,b,b,b-steps,a-steps)
      }
    }
    function stratum(fine,count){
      const g=new T.InstancedBufferGeometry()
      g.setAttribute('position',baseTip.attributes.position)
      g.setIndex(baseTip.index)
      g.instanceCount=count
      const attributes=new Float32Array(count*10)
      for(let i=0;i<count;i++){
        let y=range(.019,1.0)
        const scattered=i<count*.093
        const fringe=i>count*.85
        if(fringe)y=range(.411,.501)
        if(scattered)y=.029
        const cap=y>.398
        const a=tau*random()
        const k=random()*(fine ? .75 : .88)+(fine ? .24 : .044)
        const width=fine?range(.0026,.008):range(.013,.039)
        let start,delta
        if(scattered){
          const phi=a+range(-1.41,1.41)
          const span=r*range(.92,1.36)
          const u=x+span*cos(a),v=z+span*sin(a)
          start=[u,land(u,v)+range(.017,.055),v]
          const l=range(.081,.39)
          const uu=u+l*cos(phi),vv=v+l*sin(phi)
          delta=[uu-u,land(uu,vv)-start[1]+.046,vv-v]
        }else{
          const bias=range(-.008,fine ? .103 : .036)
          start=contour(a,y,bias)
          const len=range(.099,fine ? .332 : .272)
          if(cap){
            const shift=(y>.793 ? .168 : .043)*range(-1,1)
            const out=fringe?range(.034,.15):range(.019,.083)
            const end=contour(a+shift,Math.max(.439,y-len/h),bias+out)
            delta=[end[0]-start[0],-.86*len,end[2]-start[2]]
          }else{
            const direction=sin(57*y+sin(7*a))<0 ? -1:1
            const b=a+direction*len/r
            const dy=range(-.095,.019)-.098*len
            const end=contour(b,y+dy/h,bias+range(-.013,.066))
            delta=[end[0]-start[0],end[1]-start[1],end[2]-start[2]]
          }
        }
        attributes.set([...start,...delta,a,y,k,width],10*i)
      }
      const values=new T.InstancedInterleavedBuffer(attributes,10)
      g.setAttribute('anchor',new T.InterleavedBufferAttribute(values,3,0))
      g.setAttribute('axis',new T.InterleavedBufferAttribute(values,3,3))
      g.setAttribute('info',new T.InterleavedBufferAttribute(values,4,6))
      g.boundingSphere=new T.Sphere(new T.Vector3(x,origin+h*.43,z),r*1.56)
      return g
    }
    locks.push(stratum(false,index===0?6960:index===1?5310:2120))
    shafts.push(stratum(true,index===0?11800:index===1?8400:3920))
  })

  const body=new T.BufferGeometry()
  body.setAttribute('position',new T.Float32BufferAttribute(bodyXYZ,3))
  body.setAttribute('info',new T.Float32BufferAttribute(bodyInfo,3))
  body.setIndex(bodyIndices)
  body.computeVertexNormals()
  add('Les meules · assises',body,lighting+`
    attribute vec3 info;
    varying vec3 matPoint;
    varying vec2 surface;
    void main(){
      vec2 outward=vec2(cos(info.x),sin(info.x));
      matPoint=position;
      surface=vec2(info.y,1.);
      float ridge=dot(outward,normal.xz)+normal.y*.61;
      hue=bale(position,outward,info.y,info.z,ridge*.46-.45);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }
  `,fragment)
  function strands(geometries,fine){
    const shader=lighting+`
      attribute vec3 anchor,axis;
      attribute vec4 info;
      varying vec3 matPoint;
      varying vec2 surface;
      void main(){
        vec2 outward=vec2(cos(info.x),sin(info.x));
        vec3 normal=vec3(outward.x,0.,outward.y);
        vec3 dir=normalize(axis+vec3(.00001));
        vec3 right=normalize(cross(normal,dir)+vec3(0.,.0001,0.));
        vec3 up=cross(dir,right);
        float t=position.y;
        float fade=`+(fine?'1.-smoothstep(2.84,4.91,length(anchor-cameraPosition))':'1.')+`;
        vec3 bend=up*(.009+.014*info.z)*sin(t*3.1415);
        vec3 side=right*position.x+up*position.z;
        vec3 p=anchor+fade*(axis*t+bend+side*info.w*(1.-.29*t));
        p.x+=t*t*.008*sin(1.94*time+anchor.y*4.+anchor.z);
        float normalLight=dot(side,sun)+t*.44+side.y;
        float value=info.z;
        hue=bale(p,outward,info.y,value,normalLight);
        matPoint=anchor+axis*t;
        surface=vec2(info.y,.72);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `
    const meshes=add(fine?'Barbes de paille':'Liasses et brins',geometries,shader,fragment)
    if(fine)watch(meshes,4.91)
  }
  strands(locks,false)
  strands(shafts,true)
}
