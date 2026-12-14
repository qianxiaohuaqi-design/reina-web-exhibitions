import {forge,random,pi,tau,ink,teal,metal,steel,plum,gold,brass,copper,walnut,ivory,oak,slate} from './lazareIron.js'
const {sin,cos,abs}=Math
const sand=0xe1bf92, stucco=0xe9d4b8
export const tracks=[-8.61,-4.08,5.07,9.41]
export const bays=[-23,-15,-7,1,9,17,25,33]
export const columns=[-16.8,16.8]
const platforms=[[-14.21,7.41],[.52,4.85],[14.706,6.56]]

export function rails(mat) {
  const b=forge(mat,70000),r=random(1877)
  const {box,pipe}=b
  box(0,-.316,-28,42,.352,148,metal,5)
  for(const [x,w] of platforms) {
    box(x,.192,4.99,w,.8,57.7,sand,4)
    for(const d of [-1,1]){
      const u=x+d*(w*.5-.195)
      box(u,.537,5,.388,.134,57.693,ivory,4)
      box(u-d*.241,.597,4.99,.074,.012,57.68,gold,6)
      for(let k=0;k<58;k++)box(u,.601,-23.56+k,.39,.015,.034,walnut,9)
    }
    box(x,.425,-23.922,w,.364,.253,ivory,4)
  }
  box(0,.192,28.68,37,.8,12.97,sand,4)
  for(const x of tracks){
    for(const s of [-1,1]) {
      const u=x+s*.746
      box(u,.032,-39,.19,.051,117,ink,1)
      box(u,.081,-39,.072,.119,117,metal,1)
      box(u,.127,-39,.123,.052,117,steel,6)
      box(u+.017,.154,-39,.063,.009,117,0xc6b7b4,6)
    }
    for(let i=0;i<151;i++){
      const z=18.91-i*.773
      box(x,-.043,z,2.345,.141,.257,r()>.48?0x644c58:0x805658,9)
      if(i<72) for(const s of [-1,1]) {
        box(x+s*.914,.054,z,.105,.094,.127,copper,1)
        box(x+s*.566,.041,z,.109,.068,.167,metal,1)
      }
    }
    for(const s of [-1,1]){
      pipe(x+s*.74,.14,19.49,x+s*.74,1.21,19.49,.118,ink)
      pipe(x+s*.74,.113,17.63,x+s*.74,1.21,19.49,.107,teal)
      pipe(x+s*.74,1.23,19.5,x+s*.74,1.23,18.91,.16,ink,1,13,.21,true)
    }
    box(x,1.245,19.37,2.92,.376,.317,copper,9)
    for(let i=-4;i<=4;i+=2)box(x+i*.302,1.245,19.54,.214,.381,.028,ivory)
  }
  for(let i=0;i<2031;i++){
    const x=tracks[i%4]+(r()-.5)*3.351
    const w=r()*.129+.049
    box(x,-.096,-31*r()-r()*17+17,w,.096+r()*.05,w*.68,r()>.48?0x8d7679:0x837183,5)
  }
  return b.finish('Quais et traverses')
}

// Polonceau-style triangulated girders, iron columns with fluted capitals,
// curving haunches, arched gallery windows and a raised clerestory.
export function shed(mat) {
  const b=forge(mat,150000)
  const {box,pipe,post,ring,pane,ball}=b
  function gable(z,reverse) {
    const d=reverse?-1:1
    for(let j=-14;j<=14;j++){
      const x=j*1.105,y=17.15-abs(x)*.438
      pipe(x,9.76,z,x,y,z,.041,teal)
      if(j!==0) {
        const u=x-Math.sign(x)*1.105
        pane([x,9.87,z],[x,y,z],[u,y+.492,z],[u,9.87,z],0xb6cce2,2)
      }
    }
    box(0,9.52,z,33.78,.625,.42,teal,1)
    box(0,9.93,z,33.86,.184,.58,steel,1)
    for(let i=-7;i<=7;i++)ring(i*2.22,9.52,z+.211*d,.219,.032,brass,6,9)
    const y=11.34
    for(const r of [1.41,1.55])ring(0,y,z+.107*d,r,.087,teal,1,36)
    for(let i=0;i<12;i++){
      const a=tau*i/12
      pipe(0,y,z+.124*d,cos(a)*1.35,y+sin(a)*1.35,z+.124*d,.047,teal)
    }
  }
  for(const z of bays) {
    const height=u=>17.45-u*.437
    for(const s of [-1,1]) {
      const x=s*16.8
      post(x,.51,z,.299,8.91,teal,1,.226,14)
      for(const [y,h,r] of [[.556,.291,.506],[.85,.211,.423],[1.12,.126,.374],[1.39,.145,.336],
        [5.92,.156,.285],[7.65,.141,.327],[8.11,.18,.383],[8.46,.338,.433],[8.9,.46,.599]]) {
        post(x,y,z,r,h,h<.15?brass:metal,h<.15?6:1,r*1.03,10)
      }
      for(let i=0;i<8;i++) {
        const a=i*tau/8
        pipe(x+.299*cos(a),1.48,z+.299*sin(a),x+.231*cos(a),7.8,z+.231*sin(a),.035,steel,1,5)
      }
      // Inner curved bracket spanning column and truss.
      let last=[x,5.54,z]
      for(let i=1;i<=15;i++) {
        const t=i*pi/30,p=[s*(12.96+3.84*cos(t)),5.54+3.84*sin(t),z]
        pipe(...last,...p,.117,teal,1,7)
        if(i%2===0)pipe(...p,p[0],9.65,z,.042,ink)
        last=p
      }
      ring(s*15.63,8.46,z,.544,.053,metal,1,18)
      ring(s*14.43,8.94,z,.296,.043,brass,1,15)
      for(const y of [0,.54])pipe(s*.03,17.45-y,z,x,height(16.8)-y,z,.132,ink,1,7)
      for(let k=0;k<21;k++){
        const u=k*.8,q=u+.8
        const h=height(u)
        pipe(s*u,h-(k%2?.54:0),z,s*q,height(q)-(k%2?0:.54),z,.059,metal)
        if(k%3===0) ball(s*u,h-.497,z+.11,.094,.094,.047,copper,6,6,3)
      }
      // The lower tie has a shallow, inverted V. Hanging rods terminate
      // in copper collars, clearly visible against the bright exhaust.
      pipe(0,11.33,z,x,9.446,z,.08,teal)
      pipe(0,11.61,z,x,9.727,z,.047,metal)
      for(let i=1;i<=5;i++) {
        const u=2.8*i, y=11.33-u*.112
        pipe(u*s,y-.08,z,u*s,height(u)-.43,z,.052,teal)
        post(u*s,y-.1,z,.128,.35,copper)
        pipe(u*s,y,z,(u-2.8)*s,height(u-2.8)-.39,z,.063,teal)
      }
      for(const u of [2.8,8.4,14]){
        const y=11.33-u*.112
        pipe(u*s,y,z,(u+2.8)*s,height(u+2.8)-.31,z,.059,metal)
      }
    }
    post(0,10.98,z,.096,6.57,teal)
    post(0,10.89,z,.186,.697,brass,6)
  }
  for(const s of [-1,1]){
    box(s*16.8,9.82,5,.47,.453,56.65,teal,1)
    box(s*16.8,9.13,5,.58,.199,56.65,steel,1)
    for(let k=0;k<12;k++){
      const u=1.3+k*1.32,q=u+1.32
      const h=x=>17.66-x*.437
      const a=(x,z)=>[s*x,h(x),z]
      pane(a(u,-23.24),a(q,-23.24),a(q,33.14),a(u,33.14),k<8?0xc7d7e3:slate,k<8?2:1)
      box(s*u,h(u),5,.149,.141,56.61,teal,1)
    }
    for(let j=0;j<=35;j++) {
      const z=-23+j*1.6
      pipe(s*1.31,17.09,z,s*17.1,10.19,z,.055,metal)
      post(s*1.29,17.076,z,.065,1.128,teal)
    }
    box(s*1.3,17.61,5,.079,.92,56,0xe2d6bf,2)
    pane([s*1.5,18.16,-23],[s*1.5,18.16,33],[0,18.69,33],[0,18.69,-23],metal,1)
    for(let k=0;k<7;k++) {
      const z=-19+k*8,x=s*16.78
      for(let j=0;j<10;j++){
        const u=z-3.9+j*.78
        pipe(x,9.11,u,x,9.8,u+.78,.061,metal)
      }
      for(const d of [-1,1]){
        pipe(x,5.78,z+4*d,x,9.12,z+d,.112,teal)
        ring(x,8.13,z+2.9*d,.497,.064,teal,1,13,true)
      }
    }
  }
  gable(-23.08,false);gable(33,true)
  return b.finish('Verrière de la gare')
}


export const crates=[[-1.34,14.3,1],[1.83,10.13,1],[1.86,9.18,2],[-1.38,-11.55,2],
  [2.15,-2.98,1],[-13.17,14.1,2],[12.43,-13.17,1],[-9.25,29.89,2],[9,29.52,1]]
export const benches=[[-13.51,-7],[-13.51,5],[13.85,-1],[13.85,8],[.46,-19.55]]
export const lamps=[[-1.02,-7.1],[2.12,-.82],[-1.01,-21.85],[-11.34,20.01],[11.95,20.01],
 [-11.34,-18.2],[11.95,-18.2],[-12,27],[12,27]]
export const clockPos=[3.97,6.72,6.94]

export function fittings(mat){
  const b=forge(mat,47000)
  const {box,ring,pipe,at,post,pane,ball}=b
  // Brass-bound trunks and oak parcels on all three quays.
  for(const [x,z,count] of crates) {
    at(x,.601,z,.32*sin(x+z))
    for(let j=0;j<count;j++) {
      const y=.57*j+.28
      box(0,y,0,.827,.549,.794,j?walnut:oak,9)
      for(const d of [-1,1]) {
        box(0,y+d*.219,0,.864,.084,.824,j?plum:gold,9)
        box(d*.267,y,0,.062,.565,.84,j?brass:metal,j?6:1)
        if(!j) {
          pipe(-.37,y-.221,.404*d,.37,y+.221,.404*d,.046,gold,9,4)
          box(d*.421,y,0,.041,.087,.386,walnut,9)
        } else {
          box(0,y+.073,d*.421,.198,.166,.034,brass,6)
          ring(.422*d,y-.021,0,.101,.018,gold,6,10,true,pi,tau)
        }
      }
    }
  }
  for(const [x,z] of benches) {
    at(x,.606,z,x<1?pi/2:-pi/2)
    for(const d of [-1,1]){
      for(const t of [-1,1])pipe(1.053*d,0,t*.324,1.053*d,.461,t*.251,.052,teal)
      pipe(d*1.053,.38,-.229,d*1.053,1.13,-.377,.047,ink)
      ring(d*1.053,.556,0,.311,.044,teal,1,15,true,0,pi)
    }
    for(let k=-2;k<=2;k++)box(0,.447,k*.127,2.54,.094,.114,oak,9)
    for(let k=0;k<4;k++)box(0,.64+.132*k,-.264-.023*k,2.54,.112,.091,oak,9)
  }
  at()
  for(const [x,z] of lamps) {
    post(x,.51,z,.196,.431,ink)
    post(x,.813,z,.158,.86,teal,1,.102)
    post(x,1.572,z,.082,2.499,teal,1,.061)
    for(const y of [.712,1.55,3.69,3.91])post(x,y,z,.151,.137,brass,6,.096)
    post(x,3.92,z,.091,.304,ink,1,.265)
    post(x,4.186,z,.226,.56,ivory,3,.314,8)
    post(x,4.726,z,.393,.236,ink,1,.091)
    for(let j=0;j<8;j++){
      const a=j*pi/4
      pipe(x+.225*cos(a),4.19,z+.225*sin(a),x+.323*cos(a),4.747,z+.323*sin(a),.021,ink)
    }
    ball(x,5.011,z,.079,.123,.079,brass,6)
  }
  // Suspended double-faced clock. Tick marks and hands are geometry.
  at(...clockPos)
  const radius=.952
  pipe(0,0,-.206,0,0,.206,radius,teal,1,48,radius,true)
  for(const s of [-1,1]){
    pipe(0,0,s*.205,0,0,s*.224,.866,ivory,3,48,.866,true)
    ring(0,0,s*.213,.897,.064,brass,6,48)
    ring(0,0,s*.238,.803,.018,ink,1,45)
    for(let j=0;j<60;j++){
      const a=j*pi/30,u=cos(a),v=sin(a),len=j%5?.718:.586
      pipe(.767*u,.767*v,s*.257,len*u,len*v,s*.257,j%5?.011:.034,ink,1,5)
    }
    ball(0,0,s*.355,.073,.073,.024,gold,6)
    ring(s*1.21,.174,0,.274,.047,teal)
    pipe(s*1.479,.23,0,s*.37,1.11,0,.049,teal)
    pipe(s*.417,.89,0,s*.417,4.039,0,.043,ink)
    pipe(s*.417,2.13,0,s*.417,4.039,2.06,.047,ink)
    ring(.219*s,1.124,0,.174,.041,brass,6)
  }
  post(0,.95,0,.106,.641,brass,6,.041)
  box(0,4.023,1.01,1.342,.161,2.44,metal,1)
  return b.finish('Bagages et horloge')
}

export function timekeeper(scene,mat){
  const hands=[]
  for(const s of [-1,1]){
    for(const [i,length,width] of [[0,.474,.052],[1,.636,.029],[2,.731,.013]]){
      const b=forge(mat,24)
      b.pipe(0,-.109,0,0,length,0,width,i===2?copper:ink,1,6,width*.6,true)
      const p=b.finish('Aiguille')
      p.position.set(clockPos[0],clockPos[1],clockPos[2]+s*(.276+.038*i))
      scene.add(p);hands.push({p,s,i})
    }
  }
  return (t,day)=>{
    const hours=5.759+4*day+t/3600
    for(const {p,s,i} of hands)p.rotation.z=-s*tau*(i===0?hours/12:i===1?hours:t/60)
  }
}

function opening(b,x,y,z,w,h,c,sections=5){
  const {box,pipe,pane,ring}=b
  const r=w*.5,v=y+h-r
  box(x,(y+v)*.5,z,w,v-y,.141,c,7)
  for(let j=0;j<16;j++){
    const a=j*pi/16,d=(j+1)*pi/16
    const p=[x+r*cos(a),v+r*sin(a),z+.07],q=[x+r*cos(d),v+r*sin(d),z+.07]
    pane([x,v,z+.07],p,q,[x,v,z+.07],c,7)
    if(j%2===0)pipe(x,v,z+.104,...p,.043,metal,1,5)
  }
  for(const [size,d,col] of [[r,.102,teal],[r+.141,.087,ivory]])ring(x,v,z+.087,size,d,col,1,18,false,0,pi)
  for(let k=0;k<=sections;k++) box(x-r+w*k/sections,(y+v)*.5,z+.11,.091,v-y,.101,teal,1)
  for(let i=0;i<5;i++) box(x,y+(v-y)*i/4,z+.142,w,.085,.111,teal,1)
}
export function stationBuilding(mat){
  const b=forge(mat,137000)
  const {box,post,pipe,at,ring}=b
  function wall(x,z,a,k) {
    at(x,0,z,a)
    const span=k*8
    box(0,5,-2.227,span+.28,10,4.51,stucco)
    box(0,10.12,-2.23,span+.65,.331,4.89,slate,1)
    for(const y of [.781,1.18,6.139,9.641])box(0,y,.143,span,.241,.474,sand)
    for(let j=0;j<k;j++){
      const u=-span*.5+4+j*8
      opening(b,u,1.387,.057,6.475,7.712,j%3===0?0xc98b62:0x506885,7)
      for(const d of [-1,1]){
        box(u+3.571*d,5,.179,.52,9.47,.491,sand)
        box(u+3.571*d,1.439,.18,.71,1.76,.692,stucco)
        box(u+.841*d,1.924,.235,1.627,2.697,.296,walnut,9)
        box(u+.841*d,2.479,.399,1.38,1.269,.088,metal,7)
        for(let w=-1;w<2;w++)box(u+.841*d+w*.39,2.48,.472,.046,1.268,.092,brass,6)
        box(u+.841*d,1.222,.407,1.413,.857,.107,oak,9)
      }
      box(u,3.544,.129,4.083,.249,.781,sand)
      if(j%2) {
        box(u,3.949,.331,3.791,.546,.166,teal,1)
        for(const s of [-1,1])box(u,3.949+s*.216,.415,3.845,.033,.026,brass,6)
        const count=j%3+1
        for(let i=0;i<count;i++)box(u+(i-(count-1)/2)*.137,3.949,.433,.056,.246,.041,ivory,3)
      }
    }
  }
  wall(0,33.72,pi,5)
  for(const s of [-1,1])wall(18.48*s,5,-pi*.5*s,7)
  return b.finish('Salle des pas perdus')
}

export function paris(mat){
  const b=forge(mat,131072)
  const {box,pane,at,pipe}=b
  const r=random(3358)
  function street(x,z,a,count,near) {
    at(x,0,z,a)
    for(let j=0;j<count;j++){
      const px=(j-(count-1)*.5)*10.05, h=(near?12:13)+r()*7.16
      const c=[0xe3ae88,0xdac2a4,0xf3d499,0xdca18c,0xd0aca1][j%5]
      box(px,h*.5,-4,10.09,h,8,c)
      const cap=(x,z)=>[px+x,h+3.28,z]
      for(const d of [-1,1]) {
        pane([px-5.18,h,-4+4.21*d],[px+5.18,h,-4+4.21*d],cap(4.06,-4+2.36*d),cap(-4.06,-4+2.36*d),slate)
        pane([px+5.18*d,h,.21],[px+5.18*d,h,-8.21],cap(4.06*d,-6.36),cap(4.06*d,-1.64),slate)
      }
      box(px,h+3.32,-4,8.17,.18,4.76,metal,1)
      for(const d of [-1,1]){
        box(px+d*3.08,h+3.19,-3.88,.883,3.24,1.48,c)
        box(px+d*3.08,h+4.766,-3.88,1.041,.234,1.63,copper)
      }
      for(let k=0;k<5;k++) {
        const y=h*(k+.5)/5
        if(near)box(px,y+h*.1,.153,10.08,.137,.374,sand)
        for(let m=-2;m<=2;m++) {
          const u=px+m*1.861
          box(u,y,.073,1.075,h*.132,.127,r()<.216?0xffc367:0x6c6683,7)
          if(near) {
            box(u,y,.152,.067,h*.133,.097,sand)
            if(k===1||k===3)box(u,y-.7,.27,1.62,.174,.792,ivory)
          }
        }
        if(near && (k===1||k===3)) {
          for(const q of [-.42,-.09])box(px,y+q,.628,9.77,.053,.055,ink,1)
          for(let j=0;j<26;j++)box(px-4.72+j*.371,y-.338,.624,.042,.612,.065,ink,1)
        }
      }
      for(const d of [-1,0,1]){
        box(px+2.793*d,h+.838,-.718,1.43,1.86,1.32,c)
        box(px+2.793*d,h+.938,-.021,.86,1.18,.186,metal,7)
        box(px+2.793*d,h+1.784,-.608,1.59,.16,1.48,ink,1)
      }
    }
  }
  for(const s of [-1,1]){
    street(24.74*s,-55,-s*pi/2,7,true)
    street(34*s,10,-s*pi/2,6,true)
    street(53*s,-16,-s*pi/2,16,false)
  }
  street(0,-86,0,6,true);street(0,52,pi,8,true)
  street(0,-114,0,12,false);street(0,78,pi,12,false)
  at()
  box(0,-.571,-12,440,.339,450,0x9b8e81,5)
  // Road bridge and rail-side signals at the mouth of the station.
  for(const z of [-62,-55]) {
    box(0,6.05,z,46,.668,.33,metal,1)
    box(0,8.08,z,46,.166,.242,teal,1)
    for(let i=-15;i<15;i++){
      for(const d of [-1,1])pipe(i*1.5,7.132+.923*d,z,(i+1)*1.5,7.132-.923*d,z,.085,teal)
    }
  }
  box(0,6.11,-58.5,47,.373,7.23,walnut,9)
  for(const x of [-17,0,17])box(x,3,-58.5,.79,6,8.34,sand)
  for(const x of [-12,-1.2,1.38,13]) {
    const z=-34+x*.25
    b.post(x,-.1,z,.131,6.5,teal)
    box(x-.71,5.956,z,1.73,.21,.21,copper,1)
    box(x-1.176,5.956,z,.347,.22,.219,ivory)
    b.ball(x,5.63,z+.131,.16,.166,.131,x>0?0xdc6b43:0x84d894,3)
  }
  return b.finish('Paris et pont de l’Europe')
}

