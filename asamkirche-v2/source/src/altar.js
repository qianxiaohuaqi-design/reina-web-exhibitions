import {PI,TAU,group,box,rod,lathe,pearl,plane,frame,ring,cord,crest,ledge,grid,mesh,rayStar} from './geometry.js'
import {rail,candle,garland} from './fixtures.js'

// The shaft undulates around a displaced central axis. Gilded grapevine fillets
// follow the differential profile, alternating between polished and chased gold.
function solomon(g,m,x,z,dir,scale){
  const a=group(g,x,5.258,z)
  a.scale.set(scale,1,scale)
  for(const [y,w,h,mat] of [[.14,.97,.31,m.red],[.35,.906,.134,m.bright],[.55,.784,.288,m.slate],[.741,.91,.096,m.gold]]){
    box(a,mat,0,y,0,w,h,w)
  }
  lathe(a,m.gold,0,.765,0,[[.431,0],[.456,.052],[.452,.108],[.385,.135],[.345,.221],[.39,.267],[.374,.303],[.298,.322]],26)
  const height=4.371
  function surface(u,t,off=0){
    const phi=t*TAU*3.2*dir,theta=TAU*u+phi
    const swing=.106*Math.pow(Math.max(0,Math.sin(PI*t)),.53)
    const r=.304+.029*Math.cos(6*PI*u)+.009*Math.sin(24*PI*u)-.03*t+.026*Math.sin(PI*t)+off
    return [r*Math.cos(theta)+swing*Math.cos(phi),1.076+height*t,r*Math.sin(theta)+swing*Math.sin(phi),u*2,t*5]
  }
  mesh(a,m.gold,grid(60,96,(u,t)=>surface(u,t)))
  for(let i=0;i<3;i++){
    for(const [k,mat,r] of [[0,m.bright,.025],[.115,m.bronze,.024]]){
      cord(a,mat,t=>surface(i/3+k,t,.004),r,102)
    }
    for(let j=1;j<39;j++){
      const t=j/40
      const p=surface(i/3+.054,t,.014)
      pearl(a,m.bright,...p.slice(0,3),.038,.071,.037).rotation.z=.65*dir
    }
  }
  lathe(a,m.bright,0,5.413,0,[[.305,0],[.351,.046],[.348,.103],[.291,.138],[.303,.26],[.436,.547],[.507,.618],[.525,.714]],27)
  for(let j=0;j<8;j++){
    const cap=group(a,0,5.77,0,j*PI/4)
    crest(cap,m.gold,0,0,.375,.385,.671)
    crest(cap,m.bright,0,.241,.454,.387,.32,PI)
  }
  box(a,m.red,0,6.211,0,1.046,.196,1.043)
  box(a,m.gold,0,6.339,0,1.11,.08,1.11)
}
function glory(g,m){
  const a=group(g,0,8.339,-10.399)
  // Recessed, leaded oculus with several concentric surrounds and repoussé rays.
  pearl(a,m.sun,0,0,.011,.842,1.013,.048)
  for(const [r,w,d,mat] of [[.247,.018,.093,m.bronze],[.586,.019,.09,m.bronze],[.791,.037,.098,m.bronze],
    [.852,.063,.073,m.bright],[.959,.105,.016,m.gold],[1.063,.036,.112,m.bright]]){
    ring(a,mat,0,0,d,r,r*1.188,w,72)
  }
  for(let i=0;i<12;i++){
    const angle=i*PI/6,radial=group(a)
    radial.scale.y=1.191
    radial.rotation.z=0
    const h=group(radial)
    h.rotation.z=angle
    box(h,m.bronze,0,.521,.079,.018,.54,.023)
    pearl(h,m.gold,0,.972,.118,.073,.084,.054)
  }
  rayStar(a,m.bright,0,0,-.097,.908,2.16,77,1.176)
  rayStar(a,m.gold,0,0,-.118,1.01,1.84,60,1.205).rotation.z=.054
  for(const s of [-1,1]){
    crest(a,m.gold,0,s*1.42,.165,1.18,1.014,s===1?0:PI)
    for(const t of [-1,1])crest(a,m.gold,s*1.063,t*.872,.124,.796,.741,-s*t*1.05)
  }
}
function drapery(g,m){
  box(g,m.silk,0,3.054,-10.23,4.55,4.732,.122)
  for(const s of [-1,1]){
    const cloth=(u,t)=>{
      const w=.54+.741*Math.abs((t-.41)*2)
      const x=2.108-.493*Math.pow(t,3)-w*u
      return [s*x,.564+4.52*t,-9.723+.118*Math.cos(10*PI*u+t*2)+.112*Math.sin(t*PI)+.14*u]
    }
    mesh(g,m.silk,grid(64,28,cloth))
    cord(g,m.gold,t=>cloth(1,t),.04,55)
    for(let j=0;j<2;j++){
      const swag=(u,t)=>[s*2.136*u,5.144-.175*t-(.451+t*.42)*Math.sin(PI*u),-9.272+.035*Math.sin(t*PI*7)+.133*Math.sin(u*PI)+j*.108]
      if(!j)mesh(g,m.silk,grid(50,28,swag))
      cord(g,m.bright,u=>swag(u,j),.034,43)
    }
  }
}
function monstrance(g,m){
  const h=group(g,0,3.556,-8.974)
  rayStar(h,m.bright,0,0,0,.516,1.519,64,1.013)
  rayStar(h,m.gold,0,0,-.084,.632,1.717,41,1.11)
  for(const s of [-1,1]){
    crest(h,m.bright,0,s*.994,.157,1.21,.744,s===1?0:PI)
    for(const j of [-1,1])crest(h,m.cream,j*.669,s*.707,.047,.609,.52,-j*s*.671)
  }
  pearl(h,m.bronze,0,0,.116,.616,.78,.134)
  pearl(h,m.silk,0,0,.206,.464,.56,.078)
  for(let j=0;j<4;j++)ring(h,j%2?m.gold:m.bright,0,0,.231,.468+j*.064,.58+j*.084,.039)
  for(let i=0;i<29;i++){
    const a=i*TAU/29
    pearl(h,m.cream,.586*Math.cos(a),.721*Math.sin(a),.286,.046)
  }
  // Sculpted cross with trefoil terminals.
  box(h,m.bright,0,0,.314,.073,.79,.056)
  box(h,m.bright,0,.128,.31,.564,.072,.064)
  for(const [x,y] of [[0,.394],[0,-.394],[-.284,.127],[.284,.127]]){
    pearl(h,m.gold,x,y,.324,.072,.078,.048)
  }
  rayStar(h,m.bright,0,.126,.3,.029,.216,17)
}
function table(g,m){
  for(let i=0;i<4;i++){
    const w=8.42-i*.427,front=-5.85-.313*i
    box(g,i%2?m.slate:m.red,0,.081+.165*i,(front-11.12)/2,w,.164,front+11.12)
    box(g,m.cream,0,.14+.165*i,front,w+.036,.048,.096)
    box(g,m.gold,0,.097+.165*i,front+.012,w,.017,.049)
  }
  for(const [y,w,h,d,mat] of [
    [.749,3.678,.178,1.478,m.slate],[.887,3.517,.108,1.37,m.gold],
    [1.321,3.297,.802,1.184,m.cream],[1.761,3.561,.098,1.397,m.gold],
    [1.869,3.725,.134,1.503,m.cream],[2.012,2.141,.176,.723,m.red],
    [2.154,1.632,.098,.668,m.bright]]){
    box(g,mat,0,y,-8.273,w,h,d)
  }
  for(const y of [1.815,1.923])box(g,m.bright,0,y,-7.522,3.733,.017,.024)
  for(let i=-15;i<=15;i++)pearl(g,m.bright,i*.117,1.866,-7.521,.02,.024,.025)
  plane(g,m.frieze,0,1.326,-7.661,2.946,.633)
  frame(g,m.gold,0,1.326,-7.64,3.029,.687,.056)
  crest(g,m.bright,0,1.32,-7.573,.829,.692)
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      const x=s*(1.119+i*.248)
      rod(g,m.gold,x,2.041,-7.921,.051,.216)
      candle(g,m,x,2.139,-7.921,.316+i*.109,.039)
    }
    for(let i=0;i<3;i++){
      const x=s*(2.071+i*.45),z=-7.046,h=.984+i*.364
      lathe(g,m.gold,x,.654,z,[[.17,0],[.18,.062],[.137,.122],[.074,.243],[.045,h-.179],[.105,h-.095],[.107,h]],14)
      candle(g,m,x,.65+h,z,.431,.044)
    }
  }
  cord(g,m.bronze,[[0,2.436,-8.392],[0,2.469,-8.807],[0,3.53,-9.082]],.107,14,10)
  lathe(g,m.gold,0,2.192,-8.247,[[.376,0],[.428,.046],[.308,.106],[.312,.516],[.356,.536],[.237,.659],[.024,.772]],22)
  crest(g,m.bright,0,2.517,-7.948,.44,.521)
}

export function altar(g,m){
  box(g,m.slate,0,6.584,-11.121,8.927,13.182,.394)
  box(g,m.red,0,8.314,-10.785,5.631,5.145,.317)
  for(const s of [-1,1]){
    plane(g,m.panel,s*2.815,8.45,-10.684,1.134,4.233)
    box(g,m.red,s*2.575,2.754,-8.436,1.144,5.434,1.822)
    box(g,m.slate,s*2.575,2.669,-7.476,.823,4.371,.106)
    plane(g,m.panel,s*2.575,2.837,-7.411,.673,3.463)
    for(const j of [-1,1]){
      rod(g,m.cream,s*2.575+j*.483,2.803,-7.471,.135,4.414,.124)
      for(const y of [1.022,4.66])rod(g,m.gold,s*2.575+j*.483,y,-7.471,.171,.153)
    }
    for(const y of [1.143,4.505])crest(g,m.gold,s*2.575,y,-7.345,.707,.854)
    for(const y of [.861,4.79])box(g,m.gold,s*2.575,y,-7.517,1.282,.143,.606)
  }
  drapery(g,m);monstrance(g,m);table(g,m)
  const bend=x=>-8.502+1.73*Math.sin(x*.452)**2
  rail(g,m,-3.965,3.965,5.24,bend,true)
  // Matching plinths connect the rear pair to the balcony.
  for(const s of [-1,1]){
    box(g,m.red,s*1.53,5.138,-9.309,1.228,.313,1.873)
    solomon(g,m,s*1.553,-9.531,-s,.928)
    solomon(g,m,s*2.438,-8.128,s,1.094)
    garland(g,m,s*1.77,5.028,x=>bend(x)+.069,1.604,.361)
    crest(g,m.gold,s*2.466,4.855,-6.997,.974,.954)
  }
  glory(g,m)
  const wave=x=>bend(x)+.444+.28*Math.cos(x*3)
  for(const [y,d,h,mat] of [[11.657,.29,.193,m.bright],[11.885,.188,.34,m.red],[12.111,.345,.137,m.gold],[12.229,.429,.133,m.cream]]){
    ledge(g,mat,-4.37,4.37,y,x=>wave(x)+d,4.16,h)
  }
  for(let i=-3;i<=3;i++)crest(g,m.gold,i,11.794,wave(i)+.469,.963,1.272,i*.074)
  garland(g,m,0,11.635,-7.713,4.627,.489)
  box(g,m.bronze,0,11.761,-7.921,.164,.246,1.443)
  const a=group(g,0,11.633,-7.274)
  rayStar(a,m.gold,0,0,-.198,.41,1.425,51)
  box(a,m.bronze,0,0,.016,.152,2.448,.133)
  box(a,m.bronze,0,.277,.014,1.549,.15,.142)
  box(a,m.bright,0,0,.093,.067,2.438,.027)
  box(a,m.bright,0,.273,.093,1.541,.065,.026)
  for(const s of [-1,1]){
    crest(a,m.bright,.78*s,.27,.076,.287,.4,-s*PI/2)
    crest(a,m.gold,0,1.211*s,.091,.348,.453,s>0?0:PI)
  }
}

