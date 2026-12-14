import * as T from 'three'
import {winterLight} from './snowLight.js'
import {bird,forms} from './snowForms.js'

const {sin,cos,PI,hypot,abs,max,min,exp}=Math
const tau=2*PI,clip=(x,a,b)=>max(a,min(b,x))
const ground=(x,z)=>{
  const dune=.09*sin(z*.82+x*.37)+.06*sin(x*1.25-z*.43)+.034*sin(x*1.81+z*1.2)
  const hedge=.176*exp(-z*z*.95)*clip((abs(x+2.48)-.84)*4,0,1)*clip(8.55-abs(x),0,1)
  const hill=max(0,hypot(x,z)-16)
  return dune+hedge+hill*.14*(1.58+.57*sin(x*.26)+.5*cos(z*.44))
}

export function magpie() {
  const scene=new T.Scene()
  const light=winterLight(scene)
  const {vertex,cell,box,quad,oval,rod,add}=forms(light)
  let seed=61093
  const chance=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const rand=(a,b)=>a+(b-a)*chance()
  const pick=arr=>arr[Math.floor(chance()*arr.length)]
  const white=0xfffcff,powder=0xf3f5ff
  const timber=[0x957056,0x996c50,0x684f49,0x574553,0x85615b,0xaa7750]
  const twigs=[0x60444d,0x82604e,0x73514a,0xa67659,0xab7d5b]
  const obstacles=[]
  const crown=(x,y,z,w,h,d)=>oval(x,y,z,w,h,d,pick([white,powder,white]))
  // Sample the same drifting ground profile under the eye and every object.
  // Inner rings have finer sampling for the cornices next to the fence.
  const coords=[]
  for(let i=-122;i<=122;i++)coords.push(i*.174+Math.sign(i)*max(0,abs(i)-98)**2*.091)
  const span=coords.length
  for(let j=0;j<span;j++)for(let i=0;i<span;i++){
    const x=coords[i],z=coords[j],y=ground(x,z)
    const k=vertex(x,y,z,(ground(x-.05,z)-y)*19,1,(ground(x,z-.05)-y)*19,white,0,rand(.954,1.03))
    if(i&&j)cell(k,k-1,k-span-1,k-span)
  }
  const land=add('Normandie · rolling drifts','ground')
  land.renderOrder=-5

  const fence=(l,r,z)=>{
    obstacles.push({x:(l+r)*.5,z,w:(r-l)*.5,d:.31,h:1.66})
    const n=Math.ceil((r-l)/.39)
    for(let i=0;i<=n;i++) {
      const x=l+(r-l)*i/n,y=ground(x,z)
      const h=.89+.07*sin(1.83*x)+rand(-.073,.06)
      const bottom=[x,y-.16,z],top=[x+rand(-.047,.047),h+.078,z+rand(-.072,.072)]
      const radius=i%4?.033:.066
      rod(bottom,top,radius*1.2,radius,pick(timber),2,7)
      if(i%4===0)crown(top[0],top[1],top[2],.102,.072,.096)
      if(i===n)break
      const next=l+(r-l)*(i+1)/n
      // Bent, alternating hazel rods. Each runs behind one stake and in
      // front of the next, with snow caught in the topmost weave.
      for(let k=0;k<12;k++) {
        const offset=(k%2?.073:-.073)*(i%2?1:-1)
        const y=.073+k*.067+.037*sin(x*1.83+k*.3)
        const a=[x-.018,y,z+offset],b=[next+.018,y+.037*cos(x*1.83+k*.3),z-offset]
        rod(a,b,rand(.021,.039),rand(.019,.033),pick(twigs),2,5)
        if(k>8&&chance()<.43)rod([a[0],a[1]+.024,a[2]],[b[0],b[1]+.03,b[2]],.027,.026,powder,1,5)
      }
      const mx=(x+next)*.5
      crown(mx,.92+.055*sin(mx*1.83),z,.378,rand(.138,.255),.31)
      crown(mx,.812+.054*sin(mx*1.83),z+.098,.415,.134,.239)
      for(const side of [-1,1]){
        crown(mx+rand(-.17,.17),y+.042,z+side*.155,.373,rand(.12,.26),rand(.19,.32))
        for(let k=0;k<5;k++){
          const u=rand(x,next),d=side*rand(.063,.223)
          const a=[u,.41,z+d],b=[u+rand(-.28,.28),rand(.83,1.31),z+d+.063]
          rod(a,b,.012,.003,pick(twigs),2,4)
          if(k%2)rod([u,.687,z+d+.024],[b[0]+rand(-.25,.24),b[1]-.075,b[2]],.008,.002,pick(twigs),2,4)
        }
      }
    }
  }
  fence(-8.27,-3.46,0)
  fence(-1.47,8.04,0)
  const gateX=-2.465
  obstacles.push({x:gateX,z:0,w:1.02,d:.097,h:1.42})
  obstacles.push({x:gateX,z:0,w:.376,d:.113,h:1.876,bird:true})
  for(const side of [-1,1]){
    const x=gateX+side*.959
    box(x,.594,0,.136,1.51,.145,0x644747)
    crown(x,1.353,0,.12,.086,.125)
    box(x-side*.103,.632,.022,.071,1.167,.085,0x865e4b)
    for(const y of [.187,.953])box(x,y,.116,.235,.053,.032,0x364258)
  }
  for(let j=0;j<5;j++){
    const y=.183+.246*j
    box(gateX,y,.013,1.807,.075,.11,pick(timber))
    for(let i=0;i<9;i++){
      const x=gateX+(i-4)*.184
      crown(x,y+.061,.013,.174,j===4?.057:.034,.101)
    }
    for(const side of [-1,1]){
      const x=gateX+side*.851
      oval(x,y,.077,.014,.014,.009,0x2e3448,2)
    }
  }
  rod([gateX-.845,.158,-.093],[gateX+.845,1.102,-.093],.043,.046,0x936748,2,6)
  // A half-buried latch and twisted hinge wire remain visible up close.
  for(let i=0;i<12;i++){
    const loop=k=>[gateX-.936+.038*cos(k*.524),.956+.079*sin(k*.524),.15]
    rod(loop(i),loop(i+1),.008,.008,0x253753)
  }
  add('La Pie · willow hurdles, split gate and iron latch')
  const animateBird=bird(light,gateX,1.278,0)

  const limbs=[]
  // Fine branches are tubes in three dimensions. Powder lies only along
  // upward-facing ridges; fork angle, diameter and base hue vary together.
  function tree(X,Z,H,depth) {
    const Y=ground(X,Z)
    const mainRadius=H*rand(.023,.041)*(depth<3?.58:1),bark=pick(timber)
    if(abs(X)<17&&abs(Z)<18)obstacles.push({x:X,z:Z,r:mainRadius+.11,h:H*.8})
    function branch(base,a,len,tilt,r,l) {
      const p=[base[0]+len*cos(a)*sin(tilt),base[1]+len*cos(tilt),base[2]+len*sin(a)*sin(tilt)]
      const wood=l<2?pick(twigs):bark
      if(depth>2 && r>.042 && l>1) {
        const vec=p.map((v,i)=>v-base[i])
        limbs.push({base,vec,length2:len*len,r})
      }
      const taper=l===0 ? .22 : .62
      const arch=cos(a*6.3+p[0]*2.31)*len*.068
      const mid=[(base[0]+p[0])*.5+arch,(base[1]+p[1])*.5-arch,(base[2]+p[2])*.5+arch*.7]
      if(l>0 && depth>2) {
        rod(base,mid,r,r*.837,wood,2,l>2?7:4)
        rod(mid,p,r*.835,r*taper,wood,2,l>2?7:4)
      } else rod(base,p,r,r*taper,wood,2,l>2?7:4)
      if(l>1 || (l===1&&chance()>.23)) {
        const lift=r*.63
        const A=[base[0]-.38*r,base[1]+lift,base[2]-.57*r]
        const B=[p[0]-.26*r,p[1]+.73*lift,p[2]-.43*r]
        if(l>0 && depth>2){
          const M=[mid[0]-r*.236,mid[1]+r*.72,mid[2]-r*.45]
          rod(A,M,r*.62+.011,r*.77+.018,powder,1,5)
          rod(M,B,r*.77+.018,r*.47+.005,powder,1,5)
        }else rod(A,B,r*.54+.011,r*.34+.005,powder,1,4)
        if(depth>=4&&l>2)crown(p[0],p[1]+.043,p[2],r*1.16,r*.91,r*1.09)
      }
      if(l<1){
        for(let k=0;k<(depth>2?3:2);k++){
          const az=a+sin(4.25*p[0]+1.24*p[2]+k*2.4)*1.81
          const distance=len*(.36+.24*cos(az))
          const P=[p[0]+distance*cos(az),p[1]+len*(.42+k*.15),p[2]+distance*sin(az)]
          rod(p,P,r*.38,.002,wood,2,3)
          if(depth>2&&k===1){
            const q=[P[0]+.12*cos(az-1.35),P[1]+.14,P[2]+.12*sin(az-1.35)]
            rod(P,q,.005,.001,0x674c56,2,3)
          }
        }
        return
      }
      const t=tilt*.78
      branch(p,a+rand(-.39,.39),len*rand(.58,.81),clip(t+rand(-.23,.45),.11,1.91),r*.69,l-1)
      branch(p,a+rand(.88,2.08),len*rand(.59,.85),clip(t+rand(.28,.99),.23,1.82),r*.54,l-1)
      if(l>1||chance()<.56)branch(p,a-rand(.79,2.64),len*rand(.42,.76),clip(t+rand(-.028,.74),.19,1.73),r*.53,l-1)
    }
    const fork=[X+rand(-.17,.17),Y+H*.33,Z+rand(-.15,.15)]
    rod([X,Y-.26,Z],fork,mainRadius,mainRadius*.68,bark,2,9)
    rod([X-mainRadius*.79,Y,Z-mainRadius*.45],[fork[0]-mainRadius*.49,fork[1],fork[2]-mainRadius*.32],mainRadius*.33,mainRadius*.24,powder,1,5)
    for(let i=0;i<4;i++){
      const a=i*1.57+rand(-.42,.42),r=mainRadius*rand(1.28,2.03)
      if(depth>=3)crown(X+cos(a)*r,Y+.033,Z+sin(a)*r,r*1.43,r*.64,r*1.11)
      branch(fork,a,H*rand(.245,.355),i===0?.043:rand(.36,1.24),mainRadius*rand(.41,.67),depth)
    }
  }
  for(const [x,z,h,d] of [[.69,-1.24,5,4],[2.49,-1.48,5.35,4],[4.67,-1.23,6.65,4],
    [7.02,-1.12,6.53,4],[-5.73,-1.42,4.16,3],[-7.49,-1.83,5.1,3],
    [-12.65,3.86,5.51,3],[12.62,3.39,5.06,3],[7.29,9.72,6.2,4],
    [-5.73,12.26,5.28,3],[-11.27,-9.3,5.96,3],[10.21,-11.67,6.13,3],
    [-3.3,-12.45,5.2,3],[2.11,-13.19,3.89,3],[-2.2,14.13,4.15,3]])tree(x,z,h,d)
  add('Verger · pollards, orchard and snowy boughs')
  for(let i=0;i<86;i++){
    const a=i*tau/86,r=rand(19.1,34.5)
    tree(cos(a)*r,sin(a)*r,rand(3.9,9.74),i%3===0?2:1)
  }
  add('Bocage · frost on the far hills','distance')
  // Rectangular cottages face either path. The plaster end walls and both
  // roof pitches are modeled, as are the shutters on the garden side.
  const chimneys=[]
  function cottage(x,z,w,d,h,isNear) {
    const y=ground(x,z)+h
    const a=x-w/2,b=x+w/2
    const peak=y+d*.402
    const plaster=pick([0xb69781,0xcb9981,0xb3987d,0xd3b59a])
    const slate=pick([0x4c516c,0x55485a,0x715666])
    const close=isNear || (abs(x)-w/2<16.4 && abs(z)-d/2<16.9)
    if(close)obstacles.push({x,z,w:w/2+.253,d:d/2+.273,h:peak+.49})
    box(x,y-h*.5-.22,z,w,h+.44,d,plaster)
    box(x,y-h+.035,z,w+.14,.42,d+.08,0x877372)
    for(const side of [-1,1]){
      const wallX=x+side*w/2,C=z+side*(d*.5+.26)
      const base=[wallX,y,z-d*.5]
      quad(base,[wallX,y,z+d*.5],[wallX,peak,z],base,[side,0,0],plaster)
      const front=(X,u)=>[X,y-.08+u,C],apex=(X,u)=>[X,peak+u,z]
      const roof=(offset,color,role)=>{
        const l=a-.23,r=b+.23
        quad(front(l,offset),front(r,offset),apex(r,offset),apex(l,offset),[0,.77,.63*side],color,role)
      }
      roof(-.11,slate,2)
      roof(.176,powder,1)
      box(x,y-.143,C,w+.49,.12,.114,slate)
      box(x,y+.021,C,w+.49,.226,.119,white,1)
      for(const X of [a-.23,b+.23])quad(front(X,-.11),apex(X,-.11),apex(X,.176),front(X,.176),[X<x?-1:1,0,0],powder,1)
      if(isNear) {
        for(let i=0;i<=w*4;i++) {
          const X=a-.049+i*.25
          crown(X,y+.12,C,.238,rand(.094,.151),.176)
          if(chance()>.49)rod([X,y+.021,C],[X+.004,y-rand(.16,.39),C],.023,.002,0xc8d9eb,1,6)
        }
        for(let i=0;i<14;i++){
          const u=rand(.17,.94)
          oval(rand(a,b),y+.138+u*(peak-y+.09),z+(C-z)*(1-u),
            rand(.33,.89),.126,.205,white,1,0,8)
        }
      }
      const n=w>7.4?4:2,face=z+side*d*.5
      for(let k=-n;k<=n;k+=2) {
        const X=x+k*w/(2*(n+1)),door=(k===0),H=door?1.97:1.09
        const Y=door?y-h+1.034:y-.385-H*.5
        box(X,Y,face,.86,H+.156,.12,0x6f5553)
        box(X,Y,face+side*.062,.705,H,.058,0x4a505f,door?2:4)
        if(!isNear && !door && abs(z)>25)continue
        if(door) {
          for(let i=-2;i<=2;i++)box(X+.137*i,Y,face+side*.101,.127,H,.046,pick(timber))
          for(const t of [-1,1])box(X,Y+.632*t,face+side*.138,.726,.096,.047,0x4b4b60)
          box(X,Y-1.08,face+side*.239,1.28,.14,.566,0x968d92)
          crown(X,Y-1.003,face+side*.377,.628,.083,.249)
          oval(X+.213,Y,face+side*.154,.051,.042,.049,0xbb844b,2)
          if(isNear){
            for(let sign of [-1,1]) {
              rod([X+sign*.497,Y+.674,face+side*.02],[X+sign*.497,Y+1.077,face+side*.52],.035,.038,0x574143)
            }
            box(X,Y+1.114,face+side*.295,1.31,.101,.628,0x5c4753)
            for(let j=-3;j<=3;j++)crown(X+j*.177,Y+1.185,face+side*.306,.288,.088,.389)
            box(X+.579,Y+.477,face+side*.207,.151,.216,.157,0xf5b562,4)
            for(let v of [-1,1])box(X+.579,Y+.477+v*.132,face+side*.207,.199,.052,.205,0x423945)
          }
        } else {
          box(X,Y,face+side*.119,.048,H,.078,0x79685c)
          for(const t of [-1,1]) {
            box(X,Y+.191*t,face+side*.109,.72,.044,.081,0x897667)
            box(X+.586*t,Y,face+side*.054,.301,H+.06,.094,0x495e69)
            for(let i=-3;i<=3;i++)box(X+.586*t,Y+i*.144,face+side*.107,.264,.092,.043,pick([0x557070,0x677782,0x5e6573]))
          }
          box(X,Y-H*.5-.087,face+side*.087,1.06,.136,.281,0x766970)
          crown(X,Y-H*.5-.014,face+side*.162,.535,.063,.129)
        }
      }
      if(isNear) {
        for(let i=0;i<12;i++) {
          crown(rand(a,b),y-h+.053,face+side*.123,.67,rand(.15,.29),.39)
          const X=wallX+.018*side,Z=z+(i%2?.392:-.392)*d
          box(X,y-i*.195-.086,Z,.083,.159,d*.188,0xa38472)
        }
      }
    }
    const chimneyX=x+.312*w
    box(chimneyX,peak+.27,z,.439,1.163,.507,0x8d5e56)
    box(chimneyX,peak+.835,z,.589,.149,.623,0x684755)
    crown(chimneyX,peak+.938,z,.377,.119,.354)
    if(isNear)chimneys.push([chimneyX,peak+.984,z])
    if(close)obstacles.push({x:chimneyX,z,r:.36,h:peak+1.14})
    rod([a-.23,peak+.11,z],[b+.23,peak+.11,z],.173,.173,powder,1,8)
  }
  cottage(5.67,-8.2,7.94,4.27,2.49,true)
  cottage(-13.23,-6.38,4.32,4.33,2.31,true)
  cottage(-9.29,9.51,5.12,3.96,2.54,true)
  cottage(6.66,13.8,6.76,3.36,2.71,true)
  for(const [x,z] of [[11.7,-17.55],[1.7,-24.4],[-22,-18.9],[19,-4],[20,7],[-19,.74],[.61,22],[-13.32,19]])cottage(x,z,rand(4.6,7.7),rand(3.63,5.16),rand(2.44,3.58),false)
  add('Maisons · plaster, slate, shutters and icicles')

  // Split logs, billets and a snow-capped stone well behind the viewer.
  for(const [x,z] of [[10.76,-8.55],[-5.63,10.2],[-13.57,-3.43]]) {
    const y=ground(x,z)
    obstacles.push({x,z,w:.75,d:1.01,h:1.32})
    for(let row=0;row<5;row++)for(let i=0;i<8-row;i++) {
      const Z=z+(i-(7-row)*.5)*.257,Y=y+.096+row*.218
      const L=rand(.561,.677)
      rod([x-L,Y,Z],[x+L,Y,Z],.131,.132,pick(timber),2,9)
      for(const sign of [-1,1]){
        const X=x+sign*L
        oval(X,Y,Z,.013,.118,.121,0xe1aa64,2,0,10,7)
        oval(X+sign*.009,Y,Z,.008,.069,.073,0x9d6544,2)
      }
      if(row===4)crown(x,Y+.126,Z,.741,.171,.227)
    }
  }
  const wellX=2.53,wellZ=10.79,wellY=ground(wellX,wellZ)
  obstacles.push({x:wellX,z:wellZ,r:1.04,h:2.36})
  for(let j=0;j<4;j++)for(let i=0;i<14;i++) {
    const a=tau*i/14+j*.224
    const x=wellX+.688*cos(a),z=wellZ+.688*sin(a)
    const pos=(u,r,h)=>[wellX+r*cos(u),wellY+j*.226-.036+h,wellZ+r*sin(u)]
    const L=a-.223,R=a+.223,stone=pick([0x856e68,0x766477,0x797186])
    const edge=rand(.216,.231)
    quad(pos(L,.89,0),pos(R,.89,0),pos(R,.89,edge),pos(L,.89,edge),[cos(a),0,sin(a)],stone)
    quad(pos(L,.53,0),pos(R,.53,0),pos(R,.53,edge),pos(L,.53,edge),[-cos(a),0,-sin(a)],0x584d60)
    quad(pos(L,.53,edge),pos(R,.53,edge),pos(R,.89,edge),pos(L,.89,edge),[0,1,0],stone)
    if(j===3)crown(x,wellY+.92,z,.294,.107,.254)
  }
  for(let side of [-1,1])box(wellX+side*.758,wellY+1.09,wellZ,.144,2.37,.145,0x6b4f46)
  rod([wellX-.929,wellY+1.91,wellZ],[wellX+.941,wellY+1.91,wellZ],.108,.103,0x654944,2,10)
  crown(wellX,wellY+2.01,wellZ,1.117,.087,.129)
  rod([wellX,wellY+1.919,wellZ],[wellX,wellY+.166,wellZ],.019,.019,0x9e7459)
  for(let i=-3;i<=3;i++) {
    const X=wellX+i*.033
    rod([X-.019,wellY+1.91,wellZ],[X+.019,wellY+1.91,wellZ],.137,.137,0xbe925c,2,12)
  }
  // A child's sledge, with bent ash runners, at the edge of the yard.
  const sx=-3.88,sz=11.07,baseY=ground(sx,sz)
  obstacles.push({x:sx,z:sz,w:.843,d:.366,h:.51})
  for(let v of [-1,1]){
    const z=sz+v*.307
    const p=a=>[sx+.639+.354*sin(a),baseY+.271-.255*cos(a),z]
    for(let i=0;i<8;i++)rod(p(i*.268),p((i+1)*.268),.028,.028,0x804748)
    rod([sx-.835,baseY+.016,z],p(0),.027,.027,0x804748)
    for(let t of [-1,1])box(sx+.48*t,baseY+.18,z,.056,.276,.073,0x884d45)
  }
  for(let i=-2;i<=2;i++)box(sx,baseY+.334,sz+i*.146,1.37,.056,.123,pick([0x9c5647,0x9d483c,0xaa6542]))
  add('Cour · well and split beech')
  // Rolled margins, exposed osiers and desaturated red winter hips break up
  // long areas of snow without intruding on the central gate silhouette.
  for(let i=0;i<371;i++){
    const a=rand(0,tau),r=rand(8.6,23),x=r*cos(a),z=r*sin(a),y=ground(x,z)
    if(abs(x)<4.63 && z<7.95)continue
    const h=rand(.068,.295)
    crown(x,y-.076,z,rand(.28,.71),h,rand(.25,.47))
    if(i%3===0){
      for(let j=0;j<5;j++) {
        const tip=[x+rand(-.31,.31),y+rand(.19,.64),z+rand(-.27,.27)]
        rod([x,y-.046,z],tip,.012,.004,pick(twigs),2,4)
        if(chance()>.57)oval(...tip,.028,.037,.026,0x9e4946,2,0,5,3)
      }
    }
  }
  add('Églantines · hips peeking through the drifts','detail')
  // Light powder in the air, and chimney vapour made of drifting glints.
  function weather(smoke) {
    const geo=new T.BufferGeometry()
    const p=[]
    if(smoke) {
      chimneys.forEach(pos=>{for(let i=0;i<62;i++) p.push(...pos)})
    } else {
      for(let i=0;i<2610;i++)p.push(rand(-19,19),rand(0,11),rand(-18,18))
    }
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
    const dust=new T.Points(geo,new T.ShaderMaterial({
      uniforms:light.uniforms,transparent:true,depthWrite:false,
      defines:smoke?{SMOKE:1}:{},
      vertexShader:`
        uniform float time;
        varying float opacity;
        void main(){
          float f=fract(float(gl_VertexID)*.618034);
          vec3 q=position;
          #ifdef SMOKE
            float k=fract(.18*time+f);
            q.y+=k*2.7;
            q.x+=k*(.94+sin(k*4.+time*.64)*.41);
            q.z+=sin(f*82.+time)*.25*k;
            opacity=.13*(1.-k)*(1.-k);
            float size=134.+225.*k;
          #else
            q.y=mod(position.y-time*(.26+.49*f),11.);
            q.x+=1.43*sin(time*.37+q.z)+sin(position.x+time)*.18;
            q.z+=.74*cos(time*.63+position.x);
            opacity=.77*smoothstep(.04,.77,q.y);
            float size=7.+26.*f;
          #endif
          vec4 v=viewMatrix*vec4(q,1.);
          opacity*=smoothstep(.4,1.1,-v.z);
          gl_Position=projectionMatrix*v;
          gl_PointSize=clamp(size/max(.15,-v.z),.8,72.);
        }`,
      fragmentShader:`
        uniform vec3 air;
        varying float opacity;
        void main(){
          float a=1.-smoothstep(.04,.5,length(gl_PointCoord-.5));
          gl_FragColor=vec4(mix(air,vec3(1.),.59),opacity*a);
          #include <colorspace_fragment>
        }`
    }))
    dust.frustumCulled=false
    dust.name=smoke?'Cheminées · wisps':'Neige · drifting flakes'
    scene.add(dust)
  }
  weather(false)
  weather(true)

  function move(x,y,z,prev,walk) {
    x=clip(x,-15.71,15.71)
    z=clip(z,-15.32,16.34)
    for(let pass=0;pass<2;pass++)for(const o of obstacles) {
      if(!walk && y>o.h+.21)continue
      const a=x-o.x,b=z-o.z,pad=walk?.275:.157
      if(o.r) {
        const d=hypot(a,b)
        if(!walk && d<o.r+pad && prev && prev.y>=o.h+.21 && prev.y>=y){y=o.h+.211;continue}
        if(d<o.r+pad) {
          x=o.x+(o.r+pad)*(d>.001?a/d:1)
          z=o.z+(o.r+pad)*(d>.001?b/d:0)
        }
      } else {
        const w=o.w+pad,d=o.d+pad
        if(abs(a)>=w || abs(b)>=d)continue
        if(!walk && prev && prev.y>=o.h+.21 && prev.y>=y) {
          y=o.h+.211
          continue
        }
        if(w-abs(a)<d-abs(b))x=o.x+(a>0?w:-w)
        else z=o.z+(b>0?d:-d)
      }
    }
    if(!walk)for(const b of limbs){
      const [X,Y,Z]=b.base,[u,v,w]=b.vec
      const t=clip(((x-X)*u+(y-Y)*v+(z-Z)*w)/b.length2,0,1)
      const dx=x-X-u*t,dy=y-Y-v*t,dz=z-Z-w*t
      const d2=dx*dx+dy*dy+dz*dz,minD=b.r+.144
      if(d2<minD*minD){
        const push=minD/max(.001,Math.sqrt(d2))-1
        x+=dx*push
        y+=dy*push
        z+=dz*push
      }
    }
    return {x,z,y:walk?ground(x,z)+1.57:clip(y,ground(x,z)+.49,9.2)}
  }
  const spawn={...move(0,0,7.35,null,true),yaw:0,pitch:-.041}
  return {
    scene,spawn,index:6,fov:48,
    constrain(x,z){return move(x,0,z,null,true)},
    flight(x,y,z,old){return move(x,y,z,old,false)},
    update(t,day){light.update(t,day);animateBird(t)}
  }
}

