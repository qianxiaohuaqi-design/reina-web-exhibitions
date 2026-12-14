import {pi,tau,sin,cos,sqrt,pow,abs,max,min,V,plaster,white,ivory,shadow,gold,leaf,antique,silver,mint,rose,blush,red,stone,blue,slate,onyx,wood,dark,oak,wine,floor,glass,fresco,canvas,flame,group,world,box,ball,cyl,turned,ring,grid,put,rod,curve,scroll,shell,rosette,cartouche,panel} from './carving.js'
import {furnish,lights,candles,choir,balcony} from './furniture.js'
export const circles=[],rects=[]
export function block(x,z,w,d){rects.push([x,z,w/2,d/2])}
const pairs=[]
export const outer=[]
export function join(a,b,fn){
  let x=b[0]-a[0],z=b[1]-a[1]
  group((a[0]+b[0])*.5,0,(a[1]+b[1])*.5,Math.atan2(-z,x),()=>fn(Math.hypot(x,z)))
}
export function column(x,z,h,r,m=white,foot=stone){
  group(x,0,z,0,()=>{
    box(foot,0,.44,0,1.18,.88,1.18)
    box(shadow,0,.1,0,1.31,.2,1.31)
    box(ivory,0,.84,0,1.24,.14,1.24)
    turned(white,0,0,0,[[.62,.9],[.62,.95],[.58,1],[.53,1.02],[.52,1.12],[.56,1.15],[.56,1.21],[.49,1.27],[.49,1.34]])
    ring(gold,0,1.04,0,.546,.023)
    turned(m,0,0,0,[[.52,1.22],[.48,1.37],[.485,2.8],[.46,5.5],[.412,6.86],[.48,6.94],[.48,7.05],[.42,7.11]],40)
    ring(white,0,6.91,0,.471,.04)
    ring(gold,0,7.01,0,.462,.037)
    turned(ivory,0,0,0,[[.44,6.99],[.49,7.33],[.55,7.53],[.62,7.68],[.64,7.79],[.72,7.88]])
    for(let i=0;i<10;i++)group(0,0,0,i*tau/10,()=>{
      ball(gold,0,7.28,.482,.103,.284,.061,0,0,.18,8)
      ball(leaf,0,7.23,.55,.023,.18,.021,0,0,.23,8)
      for(let s of [-1,1])ball(gold,s*.086,7.31,.531,.056,.145,.04,-s*.46,0,.14,8)
      ball(leaf,0,7.513,.61,.102,.069,.09)
    })
    for(let i=0;i<4;i++)group(0,0,0,i*pi/2,()=>{
      for(let s of [-1,1])scroll(s*.39,7.62,.567,.443,s,.23*s)
      shell(0,7.5,.599,.29)
    })
    box(white,0,7.91,0,1.43,.13,1.43)
    box(gold,0,7.99,0,1.36,.045,1.36)
    box(plaster,0,8.05,0,1.49,.09,1.49)
  },r/.49,h/8.09,r/.49)
}
const archivolts=new Map()
export function arch(w,y,rise,top,d,m=plaster,decor=true){
  let key=[w,y,rise,top,d].join(',')
  if(!archivolts.has(key)){
    const arr=[]
    const bottom=u=>y+rise*sin(pi*u),x=u=>-w*.5*cos(pi*u)
    for(let s of [-1,1])arr.push(grid(40,1,(u,v)=>[x(u),bottom(u)*(1-v)+top*v,d*s*.5]))
    arr.push(grid(40,1,(u,v)=>[x(u),bottom(u),(v-.5)*d]))
    archivolts.set(key,arr)
  }
  for(let g of archivolts.get(key))put(g,m)
  if(!decor)return
  for(let [rad,q,z,c] of [[.05,.087,.02,white],[.137,.034,.053,gold],[.23,.052,.015,ivory],[.36,.019,.012,leaf]]){
    let pts=[]
    for(let i=0;i<=18;i++){
      let a=i*pi/18
      pts.push([-(w*.5+rad)*cos(a),y+(rise+rad)*sin(a),d*.5+z])
    }
    curve(c,pts,q,q,40,7)
  }
  shell(0,y+rise-.15,d*.5+.14,.55)
  for(let s of [-1,1]){
    scroll(.54*s,y+rise+.06,d*.5+.18,.46,s,-.42*s)
    scroll(w*.42*s,y+rise*.74,d*.5+.105,.52,s,-1.12*s)
  }
}
// The glass is set into deep splayed reveals. The lower and upper openings share a sill profile.
const panes=new Map()
export function windowWall(length,bottom,spring,top,width,roseWindow=false){
  const a=width*.5,rise=width*.41,wall=.54
  for(let s of [-1,1]){
    box(plaster,s*(length+width)*.25,top*.5,-wall/2,(length-width)*.5+.075,top,wall)
    for(let [y,h,d,m] of [[.24,.48,.66,stone],[.51,.085,.72,ivory],[1.28,.09,.63,stone],[1.36,.06,.66,white]]){
      box(m,s*(length+width)*.25,y,-.26,(length-width)*.5,h,d)
    }
    box(white,s*(a+.108),(spring+bottom)*.5,.014,.25,spring-bottom,.14)
    box(ivory,s*(a+.26),(spring+bottom)*.5,.035,.05,spring-bottom,.045)
    box(shadow,s*a,(spring+bottom)*.5,-.28,.054,spring-bottom,.17)
  }
  box(plaster,0,bottom*.5,-wall/2,width,bottom,wall)
  for(let [y,h,d,m] of [[.24,.48,.66,stone],[.51,.085,.72,ivory],[1.28,.09,.63,stone],[1.36,.06,.66,white]])box(m,0,y,-.26,width,h,d)
  box(white,0,bottom-.075,-.11,width+.66,.15,.98)
  box(ivory,0,bottom-.19,-.06,width+.41,.10,.69)
  group(0,0,-wall/2,0,()=>arch(width,spring,rise,top,wall,plaster,false))
  for(let [rad,q,c] of [[.065,.09,white],[.225,.045,ivory],[.285,.014,gold]]){
    let pts=Array.from({length:17},(_,i)=>[-(a+rad)*cos(i*pi/16),spring+(rise+rad)*sin(i*pi/16),.061])
    curve(c,pts,q,q,32)
  }
  let key=[bottom,spring,width].join(',')
  if(!panes.has(key))panes.set(key,grid(32,1,(u,v)=>[(u-.5)*width,bottom+v*(spring-bottom+rise*sqrt(max(0,1-(2*u-1)**2))),-.445,u,v]))
  put(panes.get(key),glass)
  for(let i=-2;i<=2;i++){
    let x=i*width/6,h=spring+rise*sqrt(1-(x/a)**2)-bottom
    box(slate,x,bottom+h/2,-.414,i? .026:.052,h,.049)
  }
  let rows=Math.ceil((spring-bottom)/.81)
  for(let i=1;i<=rows;i++)box(slate,0,bottom+i*(spring-bottom)/rows,-.38,width,i%3?.03:.063,.058)
  for(let i=1;i<8;i++)rod(slate,[0,spring,-.39],[a*cos(pi*i/8),spring+rise*sin(pi*i/8),-.39],.018)
  shell(0,spring+rise+.022,.149,.44)
  for(let s of [-1,1])scroll(s*.53,spring+rise+.17,.145,.49,s,-s*.28,ivory)
  if(roseWindow){
    let y=(spring+rise+top)/2+.14
    ball(glass,0,y,.031,1.45,1.01,.06,0,0,0,40)
    ring(white,0,y,.04,1.52,.12,.70,true,60)
    ring(gold,0,y,.13,1.43,.03,.70,true,52)
    for(let i=-1;i<=1;i++)box(slate,i*.69,y,.105,.042,i?1.74:2,.038)
    box(slate,0,y,.11,2.9,.04,.04)
    for(let s of [-1,1])scroll(s*1.61,y,.17,.68,s,.6*s)
  }
}
function vault(){
  // Image coordinates are measured on the uncropped fisheye photograph.
  const dome=grid(200,56,(u,v)=>{
    let t=u*tau, k=1-.116*v*v, f=v*k/.884
    let x=10.02*sin(t)*v,z=13.45*cos(t)*v
    return [x,16.69-2.65*v*v-1.89*v**6,z,.501-.358*sin(t)*f,.5+.387*cos(t)*f]
  })
  put(dome,fresco)
  // The raised filet follows the curvature of the painted vault.
  function bead(a,offset){
    let k=.785+.017*cos(8*a)-.009*cos(16*a)+.122*Math.exp(-17*sin(a)**2)+offset
    return [10.02*sin(a)*k,16.69-2.65*k*k-1.89*k**6-.028,13.45*cos(a)*k]
  }
  for(let [offset,r,c] of [[-.004,.033,leaf],[.006,.015,gold],[.017,.055,white],[.028,.019,gold]]){
    curve(c,Array.from({length:145},(_,i)=>bead(i*tau/144,offset)),r,r,360,7)
  }
  for(let j=0;j<144;j++){
    let a=j*tau/144,[x,y,z]=bead(a,.016)
    if(j%9===0){
      group(x,y-.066,z,-a,()=>shell(0,0,0,.301),1,1,1,0,-pi/2)
    }else ball(leaf,x,y-.058,z,.045)
  }
  for(let [rx,rz,y,t,m] of [[9.95,13.38,12.15,.16,white],[9.82,13.24,12.28,.072,gold],[9.72,13.09,12.52,.068,leaf],[9.65,13,12.67,.107,white],[9.51,12.82,12.90,.05,gold]]){
    ring(m,0,y,0,rx,t,rz/rx,false,160)
  }
  for(let i=0;i<96;i++){
    const a=i*tau/96
    group(9.51*sin(a),12.82,12.82*cos(a),Math.atan2(-sin(a)/9.51,-cos(a)/12.82),()=>{
      if(i%4===0){
        shell(0,-.15,.09,.67)
        for(let s of [-1,1])scroll(.56*s,-.01,.09,.52,s,-s*.26)
      }else ball(leaf,0,0,.03,.074)
    })
  }
  // Annular ceiling behind the pierced arcade.
  put(grid(160,1,(u,v)=>[(9.94+6*v)*sin(tau*u),12.19+.32*v,(13.35+6*v)*cos(tau*u)]),plaster)
}
function pier(a){
  const x=9.42*sin(a),z=-12.86*cos(a),angle=Math.atan2(-12.86*sin(a),9.42*cos(a))
  pairs.push([x,z])
  group(x,0,z,angle,()=>{
    for(let s of [-1,1]){
      let c=world(.68*s,0,0);circles.push([c.x,c.z,.87])
      column(.68*s,0,8.08,.49)
    }
    box(plaster,0,8.57,0,2.72,1.02,1.38)
    for(let [y,w,h,d,m] of [[8.15,2.98,.16,1.67,white],[8.29,2.87,.10,1.54,ivory],[8.91,2.93,.14,1.66,white],[9,3.06,.064,1.78,gold],[9.135,3.27,.22,1.95,white],[9.29,3.35,.115,2,ivory]]){
      box(m,0,y,0,w,h,d)
    }
    for(let s of [-1,1]){
      box(ivory,s*.72,8.61,.713,.94,.6,.127)
      rosette(s*.72,8.61,.814,.245)
    }
    box(plaster,0,10.77,-.014,2.77,2.92,1.42)
    for(let s of [-1,1]){
      scroll(s*1.01,11.44,.793,.95,s,.34*s,ivory)
      scroll(s*.97,11.54,.88,.82,s,.34*s)
      scroll(s*1.16,9.97,.78,.62,s,-1.2*s)
      ball(white,s*.99,10.62,.734,.28,.72,.21,-s*.33)
    }
    cartouche(0,10.56,.774,1.68,2.04,ivory)
    panel(fresco,0,10.6,.914,1.36,1.56,cos(a)>0?[.287,.36,.435,.541]:[.622,.47,.767,.615],true)
    shell(0,11.56,.964,.83)
  })
}
export function build(){
  box(floor,0,-.16,-4,32,.32,45)
  vault()
  for(let a of [36,72,108,144,216,252,288,324])pier(a*pi/180)
  pairs.forEach((a,i)=>join(a,pairs[(i+1)%8],len=>{
    let end=len>9,w=len-2.49
    // Close the corners above the entablature.
    for(let s of [-1,1]){
      box(plaster,s*(len-.99)/2,10.58,0,1.48,3.27,1.12)
      box(white,s*(len-1.03)/2,9.135,0,1.55,.23,1.69)
    }
    arch(w,9.04,end?2.79:2.27,12.26,1.21)
    group(0,0,0,pi,()=>archTrim(w,end?2.79:2.27))
    if(end)for(let s of [-1,1]){
      scroll(3.127*s,11.734,.716,.764,s,-.588*s)
      scroll(3.703*s,11.258,.724,.586,s,-.887*s,ivory)
      curve(white,[[.1*s,12.213,.651],[1.37*s,12.192,.66],[2.44*s,12.06,.667],[3.27*s,11.422,.667]],.071,.047,24)
      curve(gold,[[.1*s,12.218,.697],[1.37*s,12.198,.713],[2.44*s,12.065,.719],[3.27*s,11.429,.709]],.028,.016,24)
      rosette(3.831*s,11.918,.689,.25)
    }
    if(!end)for(let s of [-1,1]){
      scroll(s*1.59,11.5,.684,.58,s,-.48*s,ivory)
      rosette(s*2.01,11.81,.655,.215)
    }
  }))
  for(let s of [1,-1]){
    const points=[28,52,77,103,128,152].map(a=>[s*13.56*sin(a*pi/180),-16.6*cos(a*pi/180)])
    if(s<0)points.reverse()
    outer.push(...points)
    for(let i=0;i<5;i++){
      join(points[i],points[i+1],len=>{
        windowWall(len,3.37,7.80,12.75,min(3.48,len-.91),true)
        if(i===2){
          cartouche(0,2.21,.11,1.32,1.32,blush)
          rosette(0,2.21,.23,.25)
        }
      })
    }
    for(let i=1;i<5;i++){
      const [x,z]=points[i]
      group(x,0,z,Math.atan2(-x,-z*.67),()=>{
        box(white,0,6.24,0,1.15,12.48,.49)
        box(stone,0,.58,0,1.29,1.16,.67)
        box(ivory,0,1.21,0,1.4,.12,.78)
        for(let y of [3,7.92,9.12,11.99]){
          box(white,0,y,0,1.5,.24,.83)
          box(gold,0,y+.07,0,1.51,.041,.86)
        }
        cartouche(0,5.71,.28,.91,1.57,i%2?blush:mint)
        shell(0,5.42,.362,.48)
        lights(0,2.43,.35,1)
      })
      circles.push([x,z,.92])
    }
  }
  const back=16.6*cos(28*pi/180)
  group(0,0,back,pi,()=>windowWall(12.98,6.38,9.88,12.7,3.8))
  for(let s of [-1,1]){
    box(plaster,6.15*s,6.19,-back,.98,12.42,.62)
    box(plaster,5.89*s,6.16,-12.53,.44,12.32,4.42)
    block(5.89*s,-12.53,.6,4.42)
  }
  choir();balcony(back);furnish()
}
function archTrim(w,rise){
  for(let [r,t,m] of [[.08,.094,white],[.18,.028,leaf]]){
    curve(m,Array.from({length:17},(_,i)=>[-(w/2+r)*cos(i*pi/16),9.04+(rise+r)*sin(i*pi/16),.62]),t,t,36)
  }
}
