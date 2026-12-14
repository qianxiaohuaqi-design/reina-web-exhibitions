import * as T from '../vendor/three.module.js'
import {PI,tau,grid} from './geometry.js'
import {buildPews} from './pews.js'

export function nave(ctx) {
  const {add,box,cyl,ball,lathe,ring,tube,panel,crest,candle,mat:m}=ctx
  const bays=[-6,-2,2,6]
  const profile=[[0,.295],[.05,.295],[.087,.252],[.13,.28],[.17,.28],[.196,.25],[.225,.232],[.24,.245],[.27,.246],[.296,.212],[.31,.212]]
  const turn=[[0,.085],[.05,.088],[.08,.059],[.11,.055],[.15,.073],[.22,.08],[.29,.06],[.39,.029],[.46,.04],[.48,.064],[.51,.064],[.53,.046],[.57,.076],[.62,.076]]
  for(const s of [-1,1]){
    const rot=-s*PI/2
    box(m.wine,s*4.16,1.8,0,.3,3.6,22.1)
    box(m.pearl,s*4.18,6.88,0,.32,6.65,22.1)
    for(const [y,d,h,a] of [[.14,.35,.28,m.slate],[.32,.32,.082,m.gold],[.66,.18,.6,m.rosso],[.98,.22,.08,m.bronze],[1.058,.24,.06,m.gold],[3.18,.27,.22,m.rosso],[4.45,.22,.22,m.blue],[7.34,.32,.31,m.pearl],[9.94,.3,.4,m.blue]]){
      box(a,s*(4.02-d/2),y,0,d,h,22)
    }
    for(const z of [-10,-8,-4,0,4,8,10]){
      // Projecting paired pilasters and fluted capitals.
      box(m.rosso,s*3.86,1.8,z,.42,3.34,.76)
      for(const [y,d,h,mat] of [[.14,.68,.28,m.slate],[.47,.57,.42,m.wine],[.755,.62,.127,m.gold],[3.12,.63,.255,m.bronze],[3.34,.75,.21,m.rosso],[4.25,.4,.31,m.blue],[7.39,.72,.26,m.pearl],[7.58,.86,.11,m.gold]]){
        box(mat,s*(4.02-d/2),y,z,d,h,d*1.27)
      }
      for(const j of [-1,1]){
        const Z=z+j*.214
        cyl(m.rosso,s*3.63,1.86,Z,.188,1.96,.16,20)
        lathe(m.gold,s*3.63,.77,Z,profile,16,.84,.78)
        lathe(m.gold,s*3.63,3.14,Z,profile,16,-1.11,.81)
      }
      box(m.rosso,s*3.83,5.9,z,.38,3.22,.75)
      cyl(m.rosso,s*3.56,5.85,z,.283,2.61,.242,28)
      lathe(m.gold,s*3.56,4.41,z,profile,24,1.13,1.22)
      lathe(m.gold,s*3.56,7.31,z,profile,24,-1.38,1.31)
      for(let i=0;i<8;i++){
        let a=tau*i/8
        ball(m.gold,s*3.56+.26*Math.cos(a),7.109,z+.26*Math.sin(a),.118,.236,.105,-a,-.36)
      }
      crest(s*3.246,6.86,z,.76,rot)
      panel(m.inlay,s*3.33,8.81,z,.655,1.77,rot)
      box(m.pearl,s*3.7,8.81,z,.73,1.83,.72)
      crest(s*3.26,8.46,z,.92,rot)
    }
    for(const [i,z] of bays.entries()){
      panel(m.inlay,s*3.985,2.105,z,2.93,2.126,rot)
      // Recessed devotional roundels and arched frames.
      panel(m.wine,s*3.91,2.12,z,1.94,2.18,rot,true)
      panel((s===1?[m.christ,m.peter,m.cecilia,m.madonna]:[m.madonna,m.paul,m.joseph,m.peter])[i],s*3.86,2.09,z,1.43,1.82,rot,true)
      for(const [a,b,r,mat] of [[.74,.935,.057,m.gold],[.836,1.016,.069,m.bronze],[.885,1.054,.031,m.bright]]){
        ring(mat,s*3.839,2.09,z,a,b,r,rot)
      }
      crest(s*3.71,2.955,z,.77,rot)
      crest(s*3.72,1.246,z,.62,rot,-1)
      for(const j of [-1,1]){
        let Z=z+j*1.201
        box(m.rosso,s*3.801,.654,Z,.522,.602,.367)
        box(m.bronze,s*3.761,.937,Z,.549,.071,.419)
        box(m.rosso,s*3.78,3.15,Z,.497,.1,.402)
        panel(m.inlay,s*3.537,.641,Z,.287,.452,rot)
        cyl(m.rosso,s*3.7,2.08,Z,.134,2.03,.12,18)
        for(let k of [-1,1])lathe(m.gold,s*3.7,2.08+k*1.1,Z,profile,16,-k*.81,.69)
        // Wall candelabra with curled brass arms.
        const zz=z+j*.884
        ball(m.bronze,s*3.773,1.41,zz,.136,.244,.167)
        ring(m.gold,s*3.684,1.406,zz,.146,.212,.019,rot,22)
        ball(m.bright,s*3.661,1.418,zz,.076,.096,.078)
        tube(m.gold,[[s*3.8,1.45,zz],[s*3.6,1.48,zz],[s*3.44,1.32,zz],[s*3.28,1.37,zz],[s*3.258,1.59,zz]],.036,8)
        ball(m.gold,s*3.258,1.53,zz,.061,.12,.06)
        candle(s*3.258,1.58,zz,.307,.039)
        for(const k of [-1,1]){
          tube(m.gold,[[s*3.29,1.38,zz],[s*3.28,1.5,zz+.083*k],[s*3.3,1.468,zz+.204*k],[s*3.302,1.55,zz+.22*k]],.015)
          candle(s*3.302,1.54,zz+.22*k,.218,.026)
        }
      }
      panel(m.plaster,s*3.995,5.95,z,3.28,3.08,rot)
      panel(m.blue,s*3.966,6.02,z,1.9,2.79,rot,true)
      panel(m.glass,s*3.915,6.096,z,1.56,2.265,rot,true)
      for(const [a,b,r,mat] of [[.8,1.15,.045,m.bright],[.88,1.24,.055,m.bronze],[.966,1.32,.081,m.pearl],[1.06,1.39,.047,m.gold]]){
        ring(mat,s*3.85,6.096,z,a,b,r,rot)
      }
      crest(s*3.725,7.25,z,1.23,rot)
      crest(s*3.72,4.976,z,.98,rot,-1)
      for(const j of [-1,1]){
        panel(m.inlay,s*3.894,5.79,z+j*1.364,.414,2.224,rot)
        for(let l=0;l<3;l++)crest(s*3.71,5.03+l*.561,z+j*1.207,.58,rot,l%2?1:-1)
      }
      panel(m.plaster,s*3.978,8.94,z,3.61,1.944,rot)
      panel(m.blue,s*3.935,8.97,z,2.83,1.594,rot,true)
      panel(m.fresco,s*3.894,8.97,z,2.56,1.39,rot,true)
      ring(m.gold,s*3.866,8.97,z,1.317,.73,.086,rot)
      ring(m.bright,s*3.866,8.97,z,1.41,.806,.03,rot)
      for(const j of [-1,1])crest(s*3.617,8.583,z+j*1.36,.74,rot)
    }
    for(const [level,upper] of [[3.35,false],[7.61,true]]){
      const edge=z=>s*((upper?3.274:3.227)+.315*Math.cos(PI*z/2)+.046*Math.cos(PI*z))
      const height=upper?.71:1
      const band=(offset,y,h,mat,d=.18)=>{
        const p=(u,v)=>{let z=21.84*u-10.92;return [edge(z)-s*offset,level+(y+v*h)*height,z, (z+12)/(mat===m.inlay?.73:1.6),mat===m.inlay?v:v*h/.9]}
        add(grid(256,1,p),mat)
        for(let k of [0,1]) add(grid(256,1,(u,v)=>{
          let [x,y,z]=p(u,k);return [x+(s*4.036-x)*v,y,z,u*12,v]
        }),mat)
      }
      for(const [a,y,h,mat] of [[-.109,-.223,.11,m.bronze],[-.047,-.113,.09,m.gold],[0,-.023,.17,m.rosso],[.034,.147,.073,m.gold],[.087,.22,.067,m.pearl],[.097,.287,.06,m.gold],[-.013,.347,.16,m.inlay],[.042,.507,.07,m.gold]]){
        band(a,y,h,mat)
      }
      for(let n=-48;n<=48;n++){
        let z=n*.223, x=edge(z)
        lathe(n%4?m.gold:m.pearl,x,level+.574*height,z,turn,10,height,.99)
      }
      for(let [y,r,a] of [[1.176,.084,m.bronze],[1.234,.065,m.gold],[1.304,.041,m.bright]]){
        tube(a,Array.from({length:185},(_,i)=>{let z=-10.96+i*21.92/184;return [edge(z),level+y*height,z]}),r,8)
      }
      for(let z of [...bays,-8,-4,0,4,8]){
        let x=edge(z)-s*.116
        panel(m.inlay,x,level+.788*height,z,.641,.835*height,rot,true)
        ring(m.gold,x-s*.014,level+.788*height,z,.334,.441*height,.053,rot,28)
        crest(x-s*.07,level+.45*height,z,.62,rot)
        crest(x-s*.068,level-.05,z,.812,rot,-1)
        // A chased festoon hangs on either side of the cartouche.
        for(let j of [-1,1]){
          const pts=Array.from({length:17},(_,n)=>{
            let t=n/16, b=z+j*(.21+t*.89)
            let y=level+height*(.53-.238*Math.sin(t*PI)-.12*t)
            return [edge(b)-s*.131,y,b]
          })
          tube(m.bronze,pts,.036,5)
          for(let n=1;n<16;n++){
            let [X,Y,Z]=pts[n]
            ball(n%2?m.bright:m.gold,X-s*.024,Y,Z,.031,.071,.034,rot,j*.66*(-1)**n,7)
          }
        }
        ball(m.gold,x,level+1.293*height,z,.108,.122,.11)
      }
    }
    for(let [a,y,r,mat] of [[3.51,9.61,.163,m.pearl],[3.45,9.78,.084,m.gold],[3.34,9.885,.115,m.bronze],[3.29,9.98,.056,m.gold]]){
      cyl(mat,s*a,y,0,r,21.95,r,14,PI/2)
      box(m.pearl,s*3.73,y+.012,0,.57,r*1.66,21.96)
    }
  }
  // The main vault is a continuous UV surface. Its longitudinal curvature meets the end walls.
  add(grid(104,144,(u,v)=>{
    let t=(u-.5)*PI, z=(.5-v)*22
    return [3.66*Math.sin(t),9.9+2.53*Math.cos(t)*(.57+.43*Math.cos(z/7.1)),z,1-u,1-v]
  }),m.fresco)
  for(const s of [-1,1]){
    const perimeter=Array.from({length:101},(_,i)=>{
      const a=i*PI/100
      let x=3.25*Math.cos(a),z=s*(8.27+2.32*Math.sin(a))
      return [x,9.875+Math.sqrt(1-(x/3.66)**2)*2.53*(.57+.43*Math.cos(z/7.1)),z]
    })
    tube(m.gold,perimeter,.119,9)
    tube(m.bronze,perimeter.map(([x,y,z])=>[x*1.025,y+.033,z+s*.172]),.114,9)
    for(let i=0;i<120;i++){
      let z=(i/119-.5)*16.58
      let y=9.86+Math.sqrt(1-(3.25/3.66)**2)*2.53*(.57+.43*Math.cos(z/7.1))
      ball(m.gold,s*3.254,y,z,.076,.084,.072,0,0,8)
    }
  }
  buildPews(ctx)
}

export function loft(ctx){
  const {box,cyl,lathe,ring,panel,crest,ball,mat:m}=ctx
  box(m.wine,0,6,11.13,8.46,13,.3)
  box(m.woodDark,0,1.762,10.894,3.2,3.53,.22)
  for(const s of [-1,1]){
    box(m.wood,s*.665,1.625,10.739,1.32,3.25,.13)
    for(let j=0;j<3;j++){
      box(m.woodDark,s*.67,.576+j*1.023,10.649,1.051,.871,.06)
      panel(m.inlay,s*.67,.576+j*1.023,10.611,.87,.682,PI)
    }
    ball(m.gold,s*.149,1.157,10.546,.055)
    box(m.rosso,s*1.72,1.767,10.57,.37,3.53,.61)
    panel(m.plaster,s*2.705,2.27,10.918,1.59,3.27,PI)
  }
  for(let [y,w,h,d,a] of [[3.49,8.05,.28,2.13,m.rosso],[3.656,8.019,.092,2.19,m.gold],[3.908,7.97,.42,2.072,m.woodDark],[4.133,8,.09,2.197,m.gold],[4.55,6.8,.73,1.29,m.rosso],[4.937,6.86,.08,1.39,m.gold]]){
    box(a,0,y,11-d/2,w,h,d)
  }
  for(let i=-5;i<=5;i++)panel(m.inlay,i*.63,3.908,8.943,.623,.402,PI)
  for(let i=-4;i<=4;i++)crest(i*.73,4.307,9.594,.665,PI)
  for(let i=-18;i<=18;i++){
    let x=i*.158, h=1.96+2.36*(1-Math.abs(i)/21)+.541*Math.cos(i*PI/6)
    let z=10.21-.237*Math.cos(i*PI/6)
    cyl(m.pearl,x,4.981+h/2,z,.076,h,.076,12)
    for(let y of [5.24,4.936+h])cyl(m.gold,x,y,z,.087,.084,.087,12)
    box(m.woodDark,x,5.49,z-.074,.096,.134,.018)
  }
  for(let i=-2;i<=2;i++){
    let x=i*1.503, h=5.03-Math.abs(i)*1.061
    box(m.wood,x,4.94+h/2,9.795,.155,h,.35)
    crest(x,4.683+h,9.554,.866,PI)
  }
  crest(0,9.294,9.472,1.96,PI)
}
