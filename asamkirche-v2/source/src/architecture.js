import {PI,TAU,mesh,grid,box,rod,lathe,pearl,plane,frame,ring,cord,crest,ledge,group,rayStar,batch,selectDetail} from './geometry.js'
import {sconce,windowBay,mural,rail,garland} from './fixtures.js'
import {rows} from './navigation.js'
import {altar} from './altar.js'
import * as T from 'three'

function seating(root,m,mobile){
  // A common profile for the carved cheek of every walnut bench.
  const cheek=new T.Shape()
  cheek.moveTo(-.31,.02);cheek.lineTo(.32,.02);cheek.lineTo(.26,.12)
  cheek.bezierCurveTo(.24,.51,.32,.78,.34,.96)
  cheek.bezierCurveTo(.36,1.12,.06,1.07,.1,.93)
  cheek.bezierCurveTo(.16,.74,-.19,.79,-.28,.66)
  cheek.bezierCurveTo(-.46,.53,-.15,.48,-.2,.23)
  cheek.lineTo(-.31,.02)
  const shape=new T.ExtrudeGeometry(cheek,{depth:.09,bevelSegments:mobile?1:2,bevelThickness:.016,bevelSize:.016,curveSegments:mobile?3:6})
  shape.setIndex(Array.from({length:shape.attributes.position.count},(_,i)=>i))
  for(const s of [-1,1])for(const z of rows){
    const g=group(root,s*1.84,0,z)
    box(g,m.wood,0,.489,-.043,1.58,.086,.435)
    box(g,m.edge,0,.48,-.264,1.61,.054,.041)
    box(g,m.wood,0,.346,.067,1.51,.195,.088)
    const back=group(g,0,.73,.205)
    back.rotation.x=.118
    box(back,m.wood,0,0,0,1.55,.52,.075)
    box(back,m.edge,0,.271,0,1.58,.07,.136)
    rod(back,m.edge,0,.295,.054,.028,1.58,.028,10).rotation.z=PI/2
    for(const i of [-1,1]){
      const x=.38*i
      frame(back,m.edge,x,-.01,.052,.678,.36,.035,.038)
      frame(back,m.ebony,x,-.01,.042,.61,.29,.012,.014)
      for(const a of [-.24,.24])pearl(back,m.bright,x+a,.213,.052,.017)
      const side=group(g,i*.774,0,0,PI/2)
      mesh(side,m.wood,shape,0,0,-.045)
      box(side,m.edge,0,.052,0,.658,.104,.153)
      for(const k of [-1,1]){
        crest(side,m.bronze,-.1,.69,.064*k,.231,.41,.4).rotation.y=k<0?PI:0
        ring(side,m.edge,-.215,.946,.067*k,.087,.078,.023,18)
        pearl(side,m.gold,-.215,.946,.067*k,.037,.037,.016)
        for(const f of [-1,1])pearl(side,m.bronze,f*.163,.124,.069*k,.018)
      }
    }
    box(g,m.edge,0,.14,-.288,1.54,.068,.106)
  }
}

function pier(g,m,x){
  box(g,m.red,x,2.5,.34,.62,5,.625)
  for(const [y,w,h,depth,mat] of [
    [.135,.87,.27,.803,m.slate],[.3,.836,.061,.82,m.gold],[.42,.802,.18,.748,m.cream],
    [.56,.742,.095,.78,m.red],[.64,.753,.063,.75,m.bronze],[3.55,.75,.086,.709,m.gold],
    [3.644,.86,.127,.753,m.red],[3.73,.89,.06,.784,m.bright],[4.37,.923,.163,.91,m.cream],
    [4.48,1.05,.121,.981,m.gold],[4.604,1.074,.144,1.031,m.red]]){
    box(g,mat,x,y,depth/2,w,h,depth)
  }
  box(g,m.slate,x,2.087,.654,.36,2.81,.041)
  frame(g,m.gold,x,2.087,.694,.358,2.8,.027,.025)
  for(const i of [1.218,2.942])plane(g,m.panel,x,i,.677,.328,1.01)
  crest(g,m.bright,x,4.045,.72,.745,.74)
  for(const s of [-1,1]){
    rod(g,m.red,x+s*.32,2.09,.531,.112,2.87,.097)
    rod(g,m.gold,x+s*.32,.724,.531,.146,.095,.11)
    crest(g,m.gold,x+s*.396,4.197,.72,.42,.481,-s*.711)
  }
  sconce(g,m,x,1.93,.708)
}
function bay(g,m,id,side){
  const x=4.4*id
  const h=4.455
  box(g,m.slate,x,2.5,.059,4.42,5.1,.112)
  box(g,m.red,x,2.43,.158,3.95,4.73,.124)
  if(Math.abs(id)===2){
    // Entry and sanctuary have paired inset panels instead of large murals.
    for(const s of [-1,1]){
      plane(g,m.panel,x+s*.803,2.145,.234,1.333,2.88)
      frame(g,m.gold,x+s*.803,2.145,.256,1.37,2.94,.045)
      crest(g,m.gold,x+s*.803,3.65,.301,.69,.757)
    }
    plane(g,m.frieze,x,4.03,.247,2.157,.496)
  }else{
    const image=id===0?(side===1?3:4):id===1?1:2
    const w=id===0?3.24:2.2
    mural(g,m,image,x,.62,.245,w,3.773,.223)
    if(id!==0)for(const s of [-1,1]){
      rod(g,m.cream,x+s*1.46,2.097,.405,.158,2.968,.142)
      for(const y of [.663,3.421,3.566])rod(g,m.gold,x+s*1.46,y,.405,.206,.098,.2)
      crest(g,m.gold,x+s*1.46,3.679,.58,.515,.53,s*.3)
    }
  }
  for(const [y,d,r,mat] of [[3.5,.372,.15,m.slate],[3.665,.427,.072,m.gold],[3.75,.44,.033,m.bright]]){
    cord(g,mat,u=>[x-1.93*Math.cos(u*PI),y+1.025*Math.sin(u*PI),d],r,40,8)
  }
  crest(g,m.gold,x,h+.07,.488,1.068,.741)
  garland(g,m,x,4.917,.92,3.32,.432)
  for(const s of [-1,1]){
    crest(g,m.gold,x+s*1.33,4.342,.552,.532,.68,-s*.676)
    box(g,m.red,x+s*1.888,5.679,.317,.592,.86,.635)
    box(g,m.cream,x+s*1.888,6.004,.327,.641,.14,.652)
    rod(g,m.red,x+s*1.888,8.29,.3,.258,4.425,.218,16)
    for(const y of [6.11,6.248,10.16,10.36])rod(g,m.gold,x+s*1.888,y,.3,.301,.102,.29)
  }
  windowBay(g,m,x,6.35,.193,1.92,3.502)
  for(const s of [-1,1]){
    plane(g,m.panel,x+s*1.4,8.135,.138,.411,3.492)
    frame(g,m.bright,x+s*1.4,8.135,.173,.443,3.536,.028)
    crest(g,m.gold,x+s*1.722,10.24,.542,.68,.712)
  }
  garland(g,m,x,10.367,.649,3.452,.27)
  // A pleated wine-coloured banner over selected balustrades.
  if(id%2===0){
    function valance(u,v){
      const xx=x+(u-.5)*1.557
      return [xx,5.347+.138*Math.pow(u*2-1,2)+v*.738,curve(xx)+.207+.047*Math.cos(TAU*u*13)+.049*v]
    }
    mesh(g,m.silk,grid(80,5,valance))
    cord(g,m.bright,u=>valance(u,0),.023,72)
    for(let i=0;i<18;i++){
      const [X,Y,Z]=valance(i/17,0)
      rod(g,m.gold,X,Y-.047,Z,.02,.109,.011,6)
    }
    crest(g,m.gold,x,5.766,curve(x)+.31,.398,.463)
  }
}
function curve(x){return 1.034+.258*Math.cos(x*TAU/4.4)+.113*Math.cos(x*TAU/8.8)}
function sideWall(root,m,s){
  const g=group(root,s*4.4,0,0,-s*PI/2)
  box(g,m.plaster,0,6,-.11,22.4,12,.32)
  for(const [y,h,d,mat] of [[.203,.405,.475,m.slate],[.428,.076,.502,m.gold],[.514,.1,.43,m.red],[.608,.048,.46,m.cream]]){
    box(g,mat,0,y,d/2,22.2,h,d)
  }
  for(let i=-2;i<=2;i++)bay(g,m,i,s)
  for(let i=-3;i<3;i++){
    const x=2.2+4.4*i
    pier(g,m,x)
    crest(g,m.gold,x,11.724,.564,.886,.971)
  }
  rail(g,m,-11.2,11.2,5.24,curve)
  rail(g,m,-11.2,11.2,10.95,x=>curve(x)*.797,true)
  for(const [dy,dz,h,mat] of [[0,0,.265,m.red],[.134,.066,.068,m.bright],[.248,.089,.156,m.cream],[.342,.179,.053,m.gold]]){
    ledge(g,mat,-11.1,11.1,11.931+dy,x=>curve(x)*.78+dz,1.6,h,128)
  }
}
function vault(root,m){
  // Shallow barrel vault with rounded returns at both ends. UVs follow the arc, spanning one painted field.
  mesh(root,m.ceiling,grid(70,90,(a,b)=>{
    const theta=(a-.5)*2.61,phi=(b-.5)*2.52
    return [4.63*Math.sin(theta),11.41+4.28*Math.cos(theta)*(.15+.85*Math.cos(phi)),11.742*Math.sin(phi),.89-.82*b,.227+.547*a]
  }))
  for(const s of [-1,1]){
    for(const [offset,size,mat] of [[-.13,.13,m.red],[0,.066,m.gold],[.093,.035,m.bright]]){
      cord(root,mat,t=>{
        const z=11.742*Math.sin((t-.5)*2.52)
        const x=4.34-.78*curve(z)
        return [x*s,11.41+4.28*Math.sqrt(1-(x/4.63)**2)*(.15+.85*Math.cos((t-.5)*2.52))+offset,z]
      },size,138)
    }
    for(let j=-4;j<=4;j++){
      const z=j*2.2
      crest(root,m.gold,(4.32-curve(z)*.87)*s,12.419,z,.825,1.172).rotation.y=-s*PI/2
    }
  }
}
function entry(root,m){
  const g=group(root,0,0,11.1,PI)
  box(g,m.red,0,6.43,-.18,8.851,12.86,.396)
  for(const s of [-1,1]){
    const x=s*.741
    box(g,m.wood,x,1.869,.124,1.46,3.74,.26)
    for(const y of [.966,2.75]){
      frame(g,m.edge,x,y,.274,1.226,1.534,.114,.087)
      frame(g,m.bronze,x,y,.309,1.088,1.37,.035)
      plane(g,m.panel,x,y,.271,.871,1.201)
    }
    ring(g,m.gold,s*.152,1.357,.372,.077,.11,.022,21)
    pearl(g,m.gold,s*.152,1.45,.321,.056)
    box(g,m.slate,s*1.704,1.937,.239,.363,3.86,.54)
    plane(g,m.panel,s*1.707,2.251,.524,.321,2.732)
    plane(g,m.panel,s*2.774,2.343,.044,1.252,3.57)
    sconce(g,m,s*2.699,2.396,.186)
  }
  for(const mat of [m.gold,m.red])cord(g,mat,u=>[-1.98*Math.cos(PI*u),3.736+.855*Math.sin(u*PI),mat===m.gold?.474:.309],mat===m.gold?.09:.185,36)
  rayStar(g,m.gold,0,3.893,.346,.13,.77,40,.689)
  crest(g,m.bright,0,3.976,.41,.49,.557)
  rail(g,m,-4.4,4.4,5.241,x=>1.42+.55*Math.cos(x*1.287))
  windowBay(g,m,0,6.051,.096,3.688,5.07)
  for(const s of [-1,1]){
    const cx=2.26*s
    box(g,m.wood,cx,5.729,.602,1.724,.97,.903)
    box(g,m.gold,cx,6.138,.827,1.818,.102,.608)
    box(g,m.wood,cx,8.215,.575,1.68,4.271,.759)
    for(let i=-5;i<=5;i++){
      const x=cx+i*.139,h=3.869-Math.abs(i)*.237
      rod(g,m.silver,x,6.187+h/2,.979,.067,h)
      rod(g,m.ebony,x,6.534, .979,.068,.066)
      rod(g,m.gold,x,6.146+h,.979,.079,.064)
    }
    for(const d of [-1,1]){
      box(g,m.gold,cx+d*.835,8.137,.975,.104,4.03,.121)
      crest(g,m.gold,cx+d*.635,9.315,1.035,.545,.869,d*.434)
    }
    cord(g,m.bright,t=>[cx+(t-.5)*1.815,9.7+.69*Math.cos(t*TAU-PI),1.031],.117,26)
    crest(g,m.gold,cx,10.364,1.084,.886,1.165)
  }
  ledge(g,m.red,-4.41,4.41,11.654,x=>.753+.172*Math.cos(2*x),1.1,.65)
  ledge(g,m.gold,-4.41,4.41,11.949,x=>.885+.172*Math.cos(2*x),1.1,.113)
}
export function buildChurch(scene,m,mobile=false){
  selectDetail(mobile)
  const root=new T.Group()
  m.flames=[]
  const floor=plane(root,m.pavement,0,0,0,8.85,22.45)
  floor.rotation.x=-PI/2
  seating(root,m,mobile)
  for(const s of [-1,1])sideWall(root,m,s)
  entry(root,m);vault(root,m);altar(root,m)
  root.updateMatrixWorld(true)
  const flames=m.flames.map(f=>f.getWorldPosition(new T.Vector3()))
  m.flames.length=0
  batch(scene,root)
  return flames
}

