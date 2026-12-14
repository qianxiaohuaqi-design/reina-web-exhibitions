import * as T from 'three'
import {forge,random,pi,tau,ink,teal,metal,steel,plum,gold,brass,copper,walnut,ivory,oak} from './lazareIron.js'
const {sin,cos}=Math

function drivingWheels(mat,r){
  const b=forge(mat,4096)
  const {pipe,ring}=b
  pipe(-.87,0,0,.87,0,0,.089,ink,1,12,.089,true)
  for(const s of [-1,1]){
    const x=.74*s
    ring(x,0,0,r-.067,.072,steel,1,24,true)
    ring(x,0,0,r-.143,.049,plum,1,20,true)
    pipe(x-.115,0,0,x+.115,0,0,.159,plum,1,12,.159,true)
    for(let i=0;i<14;i++) {
      const a=i*tau/14
      pipe(x,0,0,x,(r-.119)*sin(a),(r-.119)*cos(a),.046,copper,1,5)
    }
    pipe(x,.31,0,x+.149*s,.31,0,.089,brass,6,9,.089,true)
  }
  return b.finish('Roues motrices')
}

function locomotive(mat){
  const b=forge(mat,28000),r=random(273)
  const {box,pipe,post,ring,ball,pane}=b
  // Running board, leaf springs, wheel splashers and buffer beam.
  box(0,1.19,-4.27,2.02,.358,8.21,ink,1)
  box(0,1.49,-4.29,2.89,.159,8.03,teal,1)
  box(0,1.207,-.26,2.86,.419,.24,copper,1)
  box(0,1.205,-.122,.71,.264,.046,plum,1)
  for(const s of [-1,1]) {
    pipe(1.03*s,1.21,-.4,1.03*s,1.21,.18,.158,ink,1,12)
    pipe(1.03*s,1.21,.18,1.03*s,1.21,.28,.249,metal,1,16,.249,true)
    for(let j=0;j<17;j++)ball(1.451*s,1.483,-.54-j*.46,.036,.032,.034,brass,6,6,3)
    box(s*1.12,.851,-1.25,.436,.447,1.28,ink,1)
    pipe(s*1.129,.831,-1.84,s*1.129,.831,-.721,.29,teal,1,16,.29,true)
    for(const z of [-1.81,-.75])pipe(s*1.129,.831,z-.043,s*1.129,.831,z+.043,.313,brass,6,16,.313,true)
    for(const z of [-2.72,-4.58,-6.44]) {
      ring(s*1.23,1.011,z,.983,.067,teal,1,20,true,0,pi)
      for(let k=0;k<4;k++)box(s*1.11,1.19+k*.052,z,.116,.048,1.37-.12*k,metal,1)
    }
    // Bright marker lanterns with vents and hinged handles.
    const x=s*1.057
    box(x,1.944,-.39,.381,.589,.38,ink,1)
    pipe(x,1.95,-.242,x,1.95,-.117,.173,brass,6,15,.173,true)
    ball(x,1.95,-.117,.141,.141,.119,ivory,3,12,6)
    post(x,2.237,-.39,.161,.09,brass,6,.073)
    ring(x,2.34,-.39,.101,.018,ink,1,10,false,0,pi)
  }
  ring(0,.894,-.016,.127,.041,metal)
  for(let j=0;j<4;j++)ring(0,.701-j*.09,.017,.073,.018,ink,1,9,j%2===0)
  // Riveted boiler with repeated brass bands, domes and safety valve.
  pipe(0,2.43,-6.43,0,2.43,-.498,.944,teal,1,32,.944,true)
  pipe(0,2.43,-1.79,0,2.43,-.39,.958,ink,1,32,.958,true)
  for(let j=0;j<7;j++) {
    const z=-.569-j*.902
    pipe(0,2.43,z,0,2.43,z+.077,.988,j<2?metal:brass,j<2?1:6,32)
  }
  ring(0,2.43,-.363,.92,.062,metal,1,32)
  ring(0,2.43,-.317,.775,.045,brass,6,32)
  ball(0,2.43,-.368,.758,.76,.146,0x383c59,1,28,10)
  for(let j=0;j<26;j++){
    const a=j*tau/26
    ball(.859*cos(a),2.43+.859*sin(a),-.306,.031,.031,.032,steel,1,6,3)
  }
  for(const y of [2.17,2.69])box(.39,y,-.19,.71,.053,.061,metal,1)
  ring(0,2.43,-.111,.219,.026,steel,1,18)
  for(let j=0;j<3;j++){
    const a=j*pi/3
    pipe(.211*cos(a),2.43+.211*sin(a),-.113,-.211*cos(a),2.43-.211*sin(a),-.113,.018,steel,1)
  }
  pipe(0,2.43,-.33,0,2.43,-.02,.076,brass,6,12,.076,true)
  post(0,3.22,-1.17,.411,.318,metal,1,.277,24)
  post(0,3.49,-1.17,.27,.856,ink,1,.319,22)
  post(0,4.29,-1.17,.339,.128,brass,6,.427,24)
  post(0,4.42,-1.17,.438,.083,ink,1,.441,24)
  for(const z of [-3.37,-5.21]){
    post(0,3.16,z,.483,.302,teal,1,.379,18)
    post(0,3.41,z,.354,.377,brass,6,.342,18)
    ball(0,3.79,z,.344,.186,.344,gold,6,16,7)
  }
  post(.34,3.38,-5.68,.069,.764,gold,6)
  post(.34,4.11,-5.68,.116,.098,brass,6)
  for(const s of [-1,1]) {
    for(let j=0;j<9;j++) pipe(s*.91,2.77,-.6-j*.58,s*1.128,2.77,-.6-j*.58,.026,brass,6)
    pipe(s*1.111,2.77,-.57,s*1.111,2.77,-5.83,.038,brass,6)
    for(const y of [1.73,1.92,2.11])pipe(s*.982,y,-1.11,s*.982,y,-6.58,.041,copper,6)
    pipe(s*1.111,2.77,-.57,s*1.111,1.53,-.57,.04,brass,6)
    // Enclosed cab windows; leading and trailing footsteps.
    box(s*1.257,2.178,-7.13,.132,1.246,2.25,teal,1)
    for(const z of [-8.21,-7.13,-6.04]){
      post(s*1.253,2.81,z,.072,1.14,teal)
      box(s*1.262,2.17,z,.161,.953,.086,metal,1)
    }
    for(const y of [1.65,2.53,2.72,3.93])box(s*1.28,y,-7.14,.12,.067,2.287,brass,6)
    box(s*1.255,3.36,-7.128,.039,1.07,2.118,0x62627d,7)
    box(s*1.34,2.132,-7.09,.075,.457,1.31,plum,1)
    for(const v of [-1,1]){
      box(1.391*s,2.132+v*.192,-7.09,.029,.025,1.23,brass,6)
      box(1.391*s,2.132,-7.09+v*.594,.029,.384,.025,brass,6)
      for(const d of [-1,1])ball(1.413*s,2.132+d*.123,-7.09+v*.521,.024,.023,.021,brass,6,6,4)
    }
    // A raised "1877" nameplate on the cab, built from cast strokes.
    const digit=(index,u,v,U,V)=>{
      const z=-7.09-s*(index-1.5)*.224
      pipe(1.417*s,2.132+v,z-u*s,1.417*s,2.132+V,z-U*s,.021,brass,6,5)
    }
    digit(0,.02,-.124,.02,.124)
    digit(0,-.062,.066,.02,.124)
    for(const d of [-1,1])ring(1.416*s,2.132+.066*d,-7.09+s*.112,.063,.018,brass,6,10,true)
    for(const j of [2,3]){
      digit(j,-.078,.113,.079,.113)
      digit(j,.079,.113,-.048,-.123)
    }
    for(let j=0;j<4;j++)box(s*1.28,.41+j*.252,-7.9,.319,.077,.831,metal,1)
    for(const z of [-8.29,-7.57])pipe(s*1.34,.41,z,s*1.34,2.61,z,.035,brass,6)
  }
  for(const z of [-8.238,-6.028]){
    box(0,2.761,z,2.417,2.388,.14,teal,1)
    for(const s of [-1,1]){
      pipe(s*.663,3.498,z-.083,s*.663,3.498,z+.083,.293,metal,7,18,.293,true)
      ring(s*.663,3.498,z+.089,.301,.035,brass,6)
    }
  }
  for(let j=-9;j<9;j++){
    const a=j/9,d=(j+1)/9
    const pt=(v,z)=>[1.51*v,4.28-v*v*.269,z]
    pane(pt(a,-5.81),pt(d,-5.81),pt(d,-8.53),pt(a,-8.53),ink,1)
    pipe(...pt(a,-5.81),...pt(d,-5.81),.045,brass,6)
  }
  box(0,1.376,-10.19,2.62,.27,3.65,ink,1)
  box(0,2.22,-10.401,2.56,1.45,3.21,teal,1)
  for(const s of [-1,1]){
    for(const y of [1.57,2.72,2.91])box(s*1.296,y,-10.405,.101,.056,3.263,gold,6)
    for(let i=0;i<7;i++)box(s*1.314,2.164,-9.01-i*.451,.062,1.14,.056,steel,1)
  }
  for(let i=0;i<129;i++){
    const x=r()*2.26-1.13
    ball(x,3.084-.24*x*x+r()*.134,-8.99-2.82*r(),.17,.151,.189,r()>.5?ink:metal,1,5,3)
  }
  return b.finish('Locomotive à vapeur')
}

function coaches(mat,paint,short=false) {
  const b=forge(mat,27000)
  const {box,pipe,pane,ring}=b
  const len=short?3:4
  for(let j=0;j<len;j++){
    b.at(0,0,-6.8-j*13.4)
    box(0,1.23,0,2.59,.379,12.92,ink,1)
    box(0,2.428,0,2.761,2.228,12.749,paint,9)
    for(const s of [-1,1]) {
      for(const y of [1.45,2.244,3.346])box(s*1.401,y,0,.067,.068,12.88,brass,6)
      for(let i=-4;i<=4;i++){
        const z=i*1.38
        box(s*1.402,2.813,z,.098,.989,1.129,walnut,9)
        box(s*1.461,2.832,z,.057,.82,.943,(j+i)%3?0x5f6889:0xcf8654,7)
        box(s*1.506,2.832,z,.039,.855,.049,walnut,9)
        box(s*1.415,1.841,z,.072,.529,1.14,walnut,9)
        box(s*1.469,1.841,z,.061,.426,1.054,paint,9)
        if(i%3===0){
          box(s*1.53,1.131,z,.267,.119,1.1,ink,1)
          pipe(s*1.542,2.047,z+.37,s*1.542,2.432,z+.37,.029,gold,6)
        }
      }
      box(0,2.337,6.407*s,1.138,2.42,.124,walnut,9)
      box(0,2.83,6.493*s,.834,.88,.132,steel,7)
      box(0,1.298,6.519*s,2.81,.29,.13,copper,1)
      for(const z of [-4.63,-3.27,3.27,4.63]){
        pipe(.63*s,.689,z,.88*s,.689,z,.539,ink,1,13,.539,true)
        box(.952*s,1.089,z,.117,.18,1.419,teal,1)
      }
      for(const d of [-1,1]) {
        pipe(s*.921,1.226,6.393*d,s*.921,1.226,6.66*d,.136,ink,1,9,.177,true)
        box(s*.972,2.79,6.391*d,.519,.774,.117,steel,7)
      }
    }
    for(let k=-5;k<5;k++){
      const a=k/5,d=(k+1)/5
      const pt=(v,z)=>[v*1.562,3.907-.331*v*v,z]
      pane(pt(a,6.53),pt(d,6.53),pt(d,-6.53),pt(a,-6.53),metal,1)
      for(const s of [-1,1])pipe(...pt(a,6.53*s),...pt(d,6.53*s),.065,ink,1)
    }
    box(0,3.612,0,2.86,.21,12.97,metal,1)
    for(let k=0;k<6;k++)box(0,3.942,-4.89+k*1.96,.653,.11,.619,ink,1)
  }
  return b.finish('Voitures de voyageurs')
}

// Both services ease to a halt without wrapping through the viewer.
// Axle angles and the connecting rods use actual travel distance.
export function rollingStock(scene,mat){
  const shell=locomotive(mat)
  const driver=drivingWheels(mat,.873), bogie=drivingWheels(mat,.553)
  const ochre=coaches(mat,0xb17449), burgundy=coaches(mat,0x804357)
  for(const [x,z,template] of [[-8.61,15.3,ochre],[9.41,16.2,burgundy]]){
    const cars=template.clone()
    cars.position.set(x,0,z)
    scene.add(cars)
  }
  function engine(x,template) {
    const root=new T.Group()
    root.position.x=x
    const train=shell.clone(),cars=template.clone()
    cars.position.z=-12.38
    root.add(train,cars);scene.add(root)
    const wheel=[]
    for(const z of [-2.72,-4.58,-6.44,-.897,-9.62,-11.063]){
      const big=z<=-2&&z>=-7,r=big?.873:.553
      const item=(big?driver:bogie).clone()
      item.position.set(0,.148+r,z)
      root.add(item);wheel.push({item,r})
    }
    const rods=forge(mat,1024)
    for(const s of [-1,1]) {
      rods.box(.921*s,1.021,-4.58,.086,.144,3.83,steel,1)
      for(const z of [-2.72,-4.58,-6.44])rods.pipe(.838*s,1.021,z,.986*s,1.021,z,.122,brass,6,10,.122,true)
    }
    const rod=rods.finish('Bielles')
    root.add(rod)
    return z=>{
      root.position.z=z
      for(const {item,r} of wheel)item.rotation.x=z/r
      rod.position.set(0,.31*cos(z/.873),.31*sin(z/.873))
    }
  }
  const left=engine(-4.08,burgundy),right=engine(5.07,ochre)
  return (a,b)=>{left(a);right(b)}
}
export function arrival(t,i) {
  return i? -6.1+10.7*Math.sin(.119*t+.014):6.72+2.41*Math.sin(.216*t+.67)
}

