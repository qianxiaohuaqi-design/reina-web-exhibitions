import * as T from '../vendor/three.module.js'
import {PI,tau,grid} from './geometry.js'

export function sanctuary(ctx){
  const {add,box,cyl,tube,ring,crest,candle,lathe,ball,panel,mat:m}=ctx
  box(m.rosso,0,5.97,-11.18,8.41,13,.42)
  panel(m.plaster,0,8.42,-10.928,7.93,5.24)
  for(const s of [-1,1]){
    panel(m.inlay,s*2.854,4.18,-10.922,2.31,7.08)
    box(m.wine,s*3.776,4.084,-9.757,.628,8.27,2.64)
    box(m.rosso,s*3.494,4.086,-9.75,.571,8.35,1.827)
    panel(m.plaster,s*3.182,5.96,-9.73,1.93,3.657,-s*PI/2)
  }
  for(let i=0;i<3;i++){
    let front=-5.88-i*.295
    box(m.slate,0,i*.141+.071,(front-11.04)/2,7.98,.142,front+11.04)
    box(m.pearl,0,i*.141+.113,front,7.96,.055,.072)
    box(m.gold,0,i*.141+.072,front+.012,7.965,.017,.031)
  }
  // High altar, a white and gold tabernacle and a carved predella.
  for(let [y,w,h,z,d,a] of [[.496,3.793,.155,-7.58,1.25,m.bronze],[.605,3.66,.071,-7.58,1.198,m.gold],
     [.972,3.52,.674,-7.58,1.066,m.wine],[1.318,3.706,.107,-7.572,1.194,m.gold],[1.412,3.856,.117,-7.571,1.31,m.pearl],
     [1.593,3.1,.257,-7.98,.55,m.rosso],[1.756,3.24,.079,-7.98,.65,m.gold]]){
    box(a,0,y,z,w,h,d)
  }
  for(let i=-2;i<=2;i++)panel(m.inlay,i*.67,.966,-7.043,.647,.592)
  panel(m.rosso,0,.971,-7.011,.947,.662,0,true)
  ring(m.gold,0,.974,-6.98,.478,.331,.037)
  const cross=(x,y,z,k,a)=>{
    box(a,x,y,z,.084*k,1.22*k,.076*k)
    box(a,x,y+.221*k,z,.729*k,.086*k,.082*k)
    for(const [dx,dy] of [[0,.601],[0,-.6],[-.364,.22],[.364,.22]])ball(a,x+dx*k,y+dy*k,z,.08*k,.079*k,.075*k)
  }
  cross(0,.967,-6.932,.402,m.gold)
  for(const s of [-1,1]){
    for(let j=0;j<5;j++) candle(s*(.674+.249*j),1.47,-7.166-.061*j,.27+.084*j,.032)
    for(let j=0;j<3;j++){
      let x=s*(1.79+j*.39),y=1.454-.086*j,z=-6.824-.037*j
      lathe(m.bright,x,.423,z,[[0,.163],[.054,.161],[.093,.119],[.13,.116],[.2,.073],[.27,.09],[.4,.039],[.63,.078],[.678,.057],[.78,.034],[.9,.087],[1,.053]],16,y-.423)
      candle(x,y,z,.49+.056*j,.042)
    }
  }
  box(m.wine,0,3.319,-9.952,3.433,4.397,.731)
  panel(m.altar,0,3.56,-9.487,2.958,4.341)
  for(const s of [-1,1]){
    box(m.gold,s*1.51,3.532,-9.429,.123,4.44,.139)
    box(m.bronze,s*1.633,3.56,-9.431,.133,4.391,.175)
    for(let j=0;j<6;j++){
      let y=1.38+j*.688
      box(m.bronze,s*1.547,y+.104,-9.364,.142,.175,.237)
      crest(s*1.547,y,-9.317,.592,0)
    }
  }
  for(const [y,r,a] of [[1.39,.123,m.gold],[5.737,.083,m.gold],[5.878,.079,m.bronze]]){
    cyl(a,0,y,-9.41,r,3.44,r,12,0,PI/2)
  }
  // Four Solomonic columns. The shaft's centre and its fluted cross section turn together.
  for(const s of [-1,1])for(const j of [0,1]){
    let x=(j?2.878:1.954)*s,z=j?-8.524:-8.109
    const bot=1.512,ht=j?4.53:5.198,dir=s*(j?-1:1),sz=j?.895:1
    for(let [y,h,w,a] of [[.513,.19,.978,m.slate],[.658,.11,.897,m.gold],[.946,.503,.807,m.rosso],[1.233,.104,.942,m.bronze],[1.311,.09,1,m.gold]]){
      box(a,x,y,z,w*sz,h,w*sz)
    }
    panel(m.inlay,x,.942,z+.411*sz,.684*sz,.436)
    const base=[[0,.414],[.075,.427],[.118,.363],[.167,.35],[.18,.383],[.25,.371],[.286,.286],[.344,.311],[.38,.32]]
    lathe(m.gold,x,1.331,z,base,32,1,sz)
    const top=bot+ht
    const pos=(u,v,offset=0)=>{
      let k=tau*(v*2.57)*dir, a=u*tau+k*.844, scale=Math.sin(v*PI)**.5
      let r=sz*(.253+.029*scale+.018*Math.cos(tau*7*u)) +offset
      return [x+.128*scale*Math.sin(k)+r*Math.cos(a),bot+ht*v,z+.128*scale*Math.cos(k)+r*Math.sin(a),u*2,v*4]
    }
    add(grid(70,156,(u,v)=>pos(u,v)),m.gold)
    for(let k=0;k<7;k++)tube(k%2?m.bright:m.bronze,Array.from({length:85},(_,l)=>pos((k+.5)/7,l/84,.008).slice(0,3)),.013,5)
    for(let k=0;k<23;k++){
      let v=.046+k*.04, pt=pos(0,v,.032)
      ball(m.gold,...pt.slice(0,3),.05,.09,.054,-v*tau*dir*2.2,.51)
    }
    lathe(m.gold,x,top-.12,z,[[0,.298],[.056,.35],[.118,.357],[.16,.289],[.34,.413],[.46,.433],[.49,.492],[.58,.49]],28,1,sz)
    for(let k=0;k<12;k++){
      let a=tau*k/12
      ball(m.bright,x+.363*sz*Math.cos(a),top+.148,z+.364*sz*Math.sin(a),.114,.247,.091,-a,-.311)
    }
    crest(x,top-.167,z+.373,.842)
    for(let [dh,h,w,a] of [[.49,.128,1.07,m.pearl],[.633,.158,1.228,m.rosso],[.748,.083,1.275,m.gold]]){
      box(a,x,top+dh,z,w*sz,h,w*sz)
    }
    crest(x,top+.776,z+.161,1.108)
  }
  // Reredos and broken pediment.
  for(const s of [-1,1]){
    const arc=Array.from({length:47},(_,i)=>{
      let t=i/46
      return [s*(.386+2.869*t),7.698+.924*Math.sin(PI*(t+.13))-.457*t,-8.242-.183*t]
    })
    for(const [y,r,a] of [[0,.218,m.rosso],[.202,.074,m.gold],[-.182,.057,m.gold]])tube(a,arc.map(([x,b,z])=>[x,b+y,z]),r,10)
    for(const [x,y,z] of [arc[0],arc[46]]){
      ball(m.bronze,x,y,z,.228,.23,.242)
      ball(m.gold,x,y,z+.169,.189,.186,.102)
      ball(m.rosso,x,y,z+.232,.127,.135,.092)
    }
    for(let k=0;k<4;k++){
      let [x,y,z]=arc[6+k*11];ball(m.gold,x,y+.279,z,.117,.121,.115);crest(x,y+.216,z,.956,0,1)
    }
    panel(m.plaster,s*2.829,8.854,-10.79,2.024,2.71)
    crest(s*2.613,8.063,-9.926,1.633)
  }
  let Y=6.998,Z=-9.19
  cyl(m.bronze,0,Y,Z-.329,1.114,.646,1.096,64,PI/2)
  panel(m.sun,0,Y,Z,2.065,2.065,0,true)
  for(const [r,w,a] of [[1.058,.06,m.bright],[1.171,.105,m.gold],[1.302,.043,m.bright]]){
    ring(a,0,Y,Z+.019,r,r,w,0,88)
  }
  for(let j=0;j<108;j++){
    let a=tau*j/108, r=1.31,h=.168+.44*(.5+.5*Math.sin(j*19.371))+(j%3?0:.617)
    cyl(j%3?m.gold:m.bright,Math.sin(a)*(r+h/2),Y+Math.cos(a)*(r+h/2),Z+.08,.039,h,.002,6,0,-a)
    if(j%3===0)ball(m.bright,Math.sin(a)*1.171,Y+Math.cos(a)*1.171,Z+.131,.062)
  }
  cyl(m.bronze,0,Y,Z+.126,.046,.258,.046,12,PI/2)
  cross(0,Y-.088,Z+.273,1.048,m.woodDark)
  ball(m.gold,0,5.647,Z+.168,.149,.178,.34)
  crest(0,5.39,Z+.427,1.288)
  // Domed ciborium set on the altar.
  box(m.pearl,0,1.924,-7.645,.876,.89,.639)
  panel(m.inlay,0,1.928,-7.313,.69,.769)
  for(const s of [-1,1])cyl(m.gold,.4*s,1.91,-7.296,.062,.866,.059,16)
  lathe(m.gold,0,2.311,-7.636,[[0,.512],[.079,.519],[.121,.401],[.24,.368],[.36,.252],[.418,.119],[.466,.096],[.49,0]],28)
  cross(0,2.991,-7.635,.382,m.gold)
}
