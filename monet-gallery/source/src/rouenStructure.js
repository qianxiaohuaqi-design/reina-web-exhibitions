// The nave has eight bays of 7.5m. The last two are closed by the sanctuary,
// with the ambulatory and radial chapels visible from above.
const {cos,sin,abs,sqrt,PI:pi}=Math
const tau=2*pi, stone=0xffe4bf, chalk=0xfff6e5, rose=0xeab699, slate=0x56668c, lead=0x7384a2,
  iron=0x535274, glass=0x444582, gold=0xfcc578, wine=0x8d4366, recess=0x958097
// Reserved pigment indices for luminous glass, stained tracery and candles.
const vitrage=0x010202, flame=0x010103, floor=0x010104

function lintel(b,x,y,z,w,h) {
  const {box,lancet,pipe,finial}=b
  lancet(x,y,z,w,h,glass,stone,true)
  box(x,y,z+.051,w+.42,.22,.53,stone)
  for(const d of [-1,1]) {
    const u=x+d*(w*.5+.09)
    pipe(u,y,z+.13,u,y+h-w*.6,z+.13,.108,stone,8)
    box(u,y+h-w*.6,z+.13,.37,.263,.38,rose)
    finial(u,y+h-w*.58,z+.13,.324,w*.53)
  }
}

export function sideTower(b,x,h,north) {
  const {orient,box,pipe,panel,finial,spire,foil}=b
  // Three additional faces wrap each belfry, including the narrow return
  // between the nave and each tower.
  for(const a of [pi/2,pi,-pi/2]){
    orient(x,-3.88,a)
    const z=a===pi?4.76:5.31
    for(let j=0;j<3;j++) {
      const y=j*h/3
      for(let k=-1;k<=1;k++) lintel(b,k*2.69,y+1.56,z+.03,2.3,h*.24)
      for(const v of [y+.4,y+h/3-.24]) box(0,v,z,9.74,.34,.64,stone)
      for(let i=-4;i<=4;i++) foil(i,y+h/3-1.1,z+.24,.431)
    }
    for(const sign of [-1,1]) {
      box(sign*4.19,h*.5,z,.68,h,.79,stone)
      for(let i=1;i<7;i++)box(sign*4.19,h*i/7,z+.14,.91,.216,.87,rose)
      finial(sign*4.19,h,z,.8,3.41)
    }
  }
  orient(x,-3.88,0)
  if(north) {
    const peak=[0,h+9,0]
    for(let i=0;i<4;i++) {
      const u=i*pi/2+pi/4, v=u+pi/2
      const a=[6.45*cos(u),h,6.45*sin(u)], d=[6.45*cos(v),h,6.45*sin(v)]
      panel(a,d,peak,peak,slate)
      pipe(...a,...peak,.12,lead)
      for(let j=1;j<9;j++){
        const q=j/10
        pipe(a[0]*q,h+9*(1-q),a[2]*q,d[0]*q,h+9*(1-q),d[2]*q,.047,lead,5)
      }
    }
    finial(0,h+8.43,0,.56,3.3)
  } else {
    spire(0,h,0,4.99,4.1,rose,12,4.96)
    spire(0,h+4.11,0,4.91,.68,slate,12,.09)
    for(let i=0;i<12;i++)pipe(4.94*cos(i*pi/6),h+4.15,4.94*sin(i*pi/6),0,h+4.86,0,.08,lead)
    finial(0,h+4.7,0,.61,1.64)
    for(let i=0;i<12;i++) {
      orient(x,-3.88,(i+.5)*tau/12)
      lintel(b,0,h+.12,4.866,1.69,3.85)
      finial(-1.29,h+3.44,4.87,.68,3.44)
      box(0,h+4.21,4.76,2.69,.23,.49,stone)
      for(let j=-2;j<=2;j++) b.ogive(j*.48,h+4.32,4.76,.253,.45,.078,stone,null,3)
    }
  }
  orient(0,0,0)
}

function flyingButtress(b,x,z) {
  const {box,pipe,spire,finial,orb,panel}=b
  const d=Math.sign(x)
  box(x,7.43,z,1.19,14.86,1.4,stone)
  box(x+d*.46,4.59,z,.74,9.18,.83,rose)
  for(const y of [.61,3.81,9.23,11.77,14.7]) box(x,y,z,1.51,.33,1.61,stone)
  for(const sign of [-1,1]) pipe(x+.56*d,.39,z+sign*.4,x+.56*d,14.8,z+sign*.4,.131,chalk)
  finial(x,14.85,z,1.24,6.32)
  for(const sign of [-1,1])finial(x+.48*d,14.81,z+sign*.5,.5,2.62)
  for(const tier of [0,1]) {
    // Paired curved flyers, open spandrel and a sloping coping above.
    const y=11.4+3.02*tier
    let last=[x,y,z], lastTop=last
    for(let k=1;k<=12;k++) {
      const t=k/12, u=x+(6.7*d-x)*t
      const height=y+6.06*sqrt(1-(1-t)**2)
      const next=[u,height,z], top=[u,y+7.17*t+.64,z]
      pipe(...last,...next,.34,stone,8)
      for(const s of [-1,1]) {
        pipe(last[0],last[1]-.12,z+s*.29,u,height-.12,z+s*.29,.083,rose,5)
      }
      pipe(...lastTop,...top,.169,chalk,6)
      if(k%2===0) pipe(...top,...next,.141,stone,6)
      if(k<4)panel(last,lastTop,top,next,rose)
      last=next;lastTop=top
    }
  }
  // Stone water spout.
  pipe(x,14.55,z,x+1.19*d,14.98,z,.17,recess,6,.24)
  orb(x+1.23*d,14.98,z,.28,.227,.24,stone,7,4)
  spire(x+d*1.29,15.09,z,.18,.26,stone)
}

export function crossing(b) {
  const {orient,box,pipe,spire,finial,ring,disc,panel,ogive}=b
  // Main and side roofs. Standing seams and stone coping catch raking light.
  for(const s of [-1,1]) {
    const x=s*6.8
    box(x,18.72,-36,.7,13.63,60,stone)
    box(13.05*s,6.19,-36,1.24,12.38,60,stone)
    panel([0,32,-5.8],[0,32,-66],[x*1.07,25.3,-66],[x*1.07,25.3,-5.8],slate)
    panel([x,14.32,-5.8],[x,14.32,-66],[13.98*s,12.3,-66],[13.98*s,12.3,-5.8],lead)
    for(let k=0;k<=48;k++){
      const z=-6-k*1.25
      pipe(0,32,z,x*1.07,25.3,z,.047,lead,5)
      pipe(x,14.32,z,13.98*s,12.3,z,.036,slate,5)
    }
    for(const y of [14.76,24.47,25.12]) box(x,y,-36,1.04,.29,60.18,rose)
    for(let k=0;k<8;k++){
      const z=-9.75-7.5*k
      if(abs(z+41)<7.4)continue
      orient(0,z,s*pi*.5)
      lintel(b,0,15.28,7.19,4.92,8.77)
      lintel(b,0,2.09,13.75,4.66,9.05)
      for(let j=-3;j<=3;j++) b.foil(j*.94,24.59,7.293,.384)
      orient(0,0,0)
    }
    for(let i=0;i<=8;i++) {
      const z=-6-7.5*i
      if(abs(z+41)<7 || i===0)continue
      box(x,19.96,z,1.38,10.88,.91,stone)
      finial(x*1.02,25.21,z,.86,3.19)
      flyingButtress(b,s*15.21,z)
      box(s*14.29,5.68,z,1.61,11.36,1.26,stone)
    }
    // Transept terminal rose and processional door.
    orient(0,-41,s*pi/2)
    box(0,12.37,18.32,13.51,24.74,9.89,stone)
    b.tri(-6.75,24.69,6.75,24.69,0,31.89,23.26,rose)
    disc(0,17.68,23.29,4.96,glass,48)
    for(const r of [1.4,3.57,4.92,5.22])ring(0,17.68,23.36,r,.21,stone,36)
    for(let i=0;i<14;i++) {
      const a=tau*i/14
      pipe(cos(a)*1.41,17.68+sin(a)*1.41,23.38,cos(a)*4.93,17.68+sin(a)*4.93,23.38,.097,stone)
      b.foil(cos(a+pi/14)*3.99,17.68+sin(a+pi/14)*3.99,23.37,.684)
    }
    b.lancet(0,.12,23.32,6.42,11.54,0x76536a,stone,true)
    for(let k=0;k<4;k++) ogive(0,6.17,23.4+.146*k,3.24+k*.251,5.52+k*.21,.263,stone)
    for(const d of [-1,1]) {
      box(d*5.99,12.56,23.35,1.119,25.12,1.13,stone)
      finial(d*5.99,25.12,23.52,1.23,5.24)
      pipe(d*6.8,24.69,23.32,0,31.89,23.32,.21,chalk)
      panel([0,32,0],[0,32,23.44],[d*6.95,24.61,23.44],[d*6.95,24.61,0],slate)
      panel([d*6.6,13.33,6.71],[d*6.6,25.04,6.71],[d*6.6,25.04,22.64],[d*6.6,13.33,22.64],stone)
      for(let j=0;j<21;j++)pipe(0,32,j*1.17,d*6.95,24.61,j*1.17,.04,lead,5)
    }
    orient(0,0,0)
    // Both returns of each transept, including the upper spandrel above
    // the aisle roof and the passage beneath the projecting cornice.
    for(const d of [-1,1]){
      orient(18.4*s,-41,d===1?0:pi)
      for(const u of [-2.17,2.17]) {
        lintel(b,u,2.04,6.85,3.47,8.97)
        lintel(b,u,14.61,6.85,3.52,9.28)
      }
      for(let i=-4;i<=4;i++)b.foil(i,12.34,6.93,.454)
      for(const y of [.67,11.62,13.09,13.56,24.14])box(0,y,6.89,9.42,.27,.48,stone)
      for(const u of [-4.12,0,4.12]) {
        box(u,12.29,6.91,.54,24.58,.58,rose)
        pipe(u,.42,7.24,u,24.61,7.24,.152,chalk)
        finial(u,24.62,7.07,.73,3.72)
      }
      orient(10.42*s,-41,d===1?0:pi)
      for(const u of [-1.52,1.52])lintel(b,u,15.31,6.72,2.55,8.27)
      for(const y of [14.6,24.17])box(0,y,6.86,6.63,.21,.57,stone)
    }
    orient(10.96*s,-6,pi)
    lintel(b,0,16.8,.09,5.12,11.19)
    for(let j=-3;j<=3;j++)b.foil(j,30.16,.181,.48)
    for(const y of [15.61,29.18,31.21])box(0,y,.13,8.12,.33,.53,stone)
    orient(0,0,0)
  }
  pipe(0,32,-6,0,32,-66,.19,lead)
  for(let k=0;k<20;k++) finial(0,32,-7-k*3,.27,.86)
  // A perforated octagonal lantern under the tapering iron flèche.
  orient(0,-41,0)
  box(0,30,0,13.4,11.08,13.4,stone)
  spire(0,35.5,0,6.64,7.23,recess,8,6.54)
  for(let i=0;i<4;i++) {
    orient(0,-41,i*pi*.5)
    for(let k=-4;k<=4;k++)b.lancet(k*1.28,31.22,6.73,1.13,3.57,recess,stone)
    for(const y of [30.79,35.21])box(0,y,6.84,13.61,.29,.57,stone)
  }
  for(let i=0;i<8;i++) {
    orient(0,-41,(i+.5)*pi/4)
    for(const d of [-1,1])lintel(b,d*1.18,35.95,6.17,1.86,6.35)
    box(0,42.8,6.19,5.51,.41,.81,stone)
    finial(2.59,42.87,6.26,1.01,7.24)
    pipe(2.59,35.19,6.26,2.59,42.8,6.26,.473,stone)
    for(let j=-2;j<=2;j++)b.foil(j,43.52,6.32,.46)
  }
  orient(0,-41,0)
  for(const x of [-5.7,5.7])for(const z of [-5.7,5.7]) {
    spire(x,35.51,z,1.42,6.09,stone,8,1.2)
    spire(x,41.6,z,1.29,8.31,lead,8)
    finial(x,49.47,z,.48,1.44)
  }
  spire(0,42.75,0,4.25,31.42,slate,12,.09)
  for(let i=0;i<12;i++) {
    const angle=i*tau/12, next=(i+1)*tau/12
    const point=(k,a=angle)=>[(5.61-k*.45)*cos(a),42.96+k*2.57,(5.61-k*.45)*sin(a)]
    pipe(...point(0),...point(12),.13,iron,7,.058)
    for(let k=0;k<12;k++) {
      pipe(...point(k),...point(k,next),.075,lead,6)
      pipe(...point(k),...point(k+1,next),.051,lead,5)
      pipe(...point(k,next),...point(k+1),.051,iron,5)
      if(k%2===0)spire(...point(k),.128,.48,lead,5)
    }
  }
  pipe(0,73,0,0,77.37,0,.078,gold)
  pipe(-.92,76.2,0,.92,76.2,0,.074,gold)
  b.orb(0,74.47,0,.29,.33,.29,gold)
  orient(0,0,0)
}

export function choir(b) {
  const {orient,box,panel,finial,pipe,spire}=b
  const onArc=(a,r,h)=>[r*cos(a),h,-66-r*sin(a)]
  for(let k=0;k<9;k++){
    const a=k*pi/9,c=(k+1)*pi/9
    for(const [r,y,h] of [[13.64,0,12.39],[7.08,12.26,25.33]]) {
      panel(onArc(a,r,y),onArc(c,r,y),onArc(c,r,h),onArc(a,r,h),stone)
      pipe(...onArc(a,r,y),...onArc(a,r,h),.32,stone)
      finial(...onArc(a,r,h),.55,2.51)
    }
    panel(onArc(a,13.99,12.31),onArc(c,13.99,12.31),onArc(c,6.91,14.42),onArc(a,6.91,14.42),lead)
    panel(onArc(a,7.36,25.26),onArc(c,7.36,25.26),[0,32,-66],[0,32,-66],slate)
    pipe(...onArc(a,7.36,25.26),0,32,-66,.09,lead)
    orient(0,-66,pi*.5+(a+c)*.5)
    lintel(b,0,2.51,13.56,3.23,8.39)
    lintel(b,0,15.3,7.08,1.86,8.37)
    if(k%2===0) {
      spire(0,.06,12.61,2.24,6.91,stone,8,2.24)
      spire(0,6.9,12.61,2.49,4.17,slate,8)
      b.lancet(0,1.42,14.86,1.39,4.51,glass,stone,true)
    }
    orient(0,0,0)
  }
}


function litRose(b,x,y,z,R){
  const {ring,pipe,disc}=b
  disc(x,y,z,R,vitrage,56)
  for(const r of [.15,.25,.58,.89,1,1.06]) ring(x,y,z+.1,r*R,r>1?.38:.137,stone,48)
  for(let i=0;i<16;i++) {
    const a=tau*i/16,u=cos(a),v=sin(a),px=x+u*R*.714,py=y+v*R*.714
    pipe(x+u*R*.15,y+v*R*.15,z+.13,x+u*R,y+v*R,z+.13,.067,stone)
    const angle=a+pi/16
    ring(x+cos(angle)*R*.716,y+sin(angle)*R*.716,z+.12,.135*R,.109,stone,12)
    ring(x+cos(angle)*R*.462,y+sin(angle)*R*.462,z+.13,.079*R,.092,stone,10)
    ring(px,py,z+.14,.056*R,.061,gold,8)
  }
}

function candelabra(b,x,y,z,h,span,count) {
  const {pipe,spire,orb}=b
  pipe(x,y,z,x,y+h,z,.054,gold)
  spire(x,y,z,.21,.14,rose,8,.091)
  orb(x,y+h,z,.103,.18,.103,gold)
  for(let i=0;i<count;i++){
    const angle=tau*i/count,d=span*cos(angle),e=span*sin(angle)
    pipe(x,y+h-.49,z,x+d,y+h-.19,z+e,.036,gold,6)
    pipe(x+d,y+h-.19,z+e,x+d,y+h,z+e,.031,gold,6)
    spire(x+d,y+h,z+e,.043,.135,gold,7,.104)
    spire(x+d,y+h+.138,z+e,.047,.24,chalk,6,.046)
    orb(x+d,y+h+.408,z+e,.046,.091,.046,flame,6,4)
  }
}

function pier(b,x,z) {
  const {pipe,spire,orb}=b
  for(const [y,h,r,t,c] of [[.51,.21,.991,.991,rose],[.72,.24,.96,.877,stone],
    [.96,.116,.87,.83,chalk],[1.07,.22,.81,.69,rose],[1.29,8.08,.68,.68,stone],
    [9.3,.31,.733,.92,stone],[9.59,.22,1.01,1.01,rose],[9.81,5.09,.53,.49,chalk],
    [14.68,.25,.68,.88,stone],[14.93,.29,.88,.88,rose]]) spire(x,y,z,r,h,c,12,t)
  for(let i=0;i<12;i++) {
    const a=tau*i/12,u=x+.665*cos(a),v=z+.665*sin(a)
    pipe(u,1.17,v,u,9.29,v,.137,i%2?chalk:stone,8)
    spire(u,1.08,v,.188,.3,stone,8,.136)
    spire(u,9.01,v,.139,.39,rose,7,.246)
    orb(u,9.35,v,.18,.214,.18,stone,6,4)
    if(i%2===0) {
      pipe(u,9.81,v,u,14.91,v,.148,stone,7)
      spire(u,14.74,v,.152,.37,rose,7,.23)
    }
  }
}

export function nave(b) {
  const {orient,box,panel,lancet,pipe,ring,ogive,disc,orb,spire,finial}=b
  box(0,.303,-36.11,25.01,.434,60.2,floor)
  // Behind the return of the west face, a deep gallery frames the door.
  orient(0,-6.04,pi)
  for(const d of [-1,1]) {
    lancet(7.71*d,1.1,.14,4.13,8.51,vitrage,stone,true)
    for(let i=0;i<4;i++)lancet((i*1.54+.77)*d,8.06,.09,1.48,5.42,recess,stone)
  }
  for(let k=0;k<4;k++)ogive(0,6.75,.02+.12*k,3.19+k*.258,4.17+k*.36,.3,stone)
  orient(0,0,0)
  // High clerestory, triforium, side chapels and the aisle vaults.
  for(const s of [-1,1]) {
    box(6.36*s,18.52,-36.06,.4,11.87,60.13,stone)
    box(6.14*s,11.98,-36.06,.78,1.64,60.13,rose)
    box(6.06*s,11.37,-36.06,1.12,.24,60.13,stone)
    box(12.37*s,6.19,-36.06,.27,11.51,60.13,stone)
    box(9.06*s,11.48,-36.06,6.77,.33,60.13,stone)
    for(const y of [1.15,2.2,10.75,11.13])box(12.2*s,y,-36,.331,.24,59.92,rose)
    for(const y of [12.79,15.93,16.11])box(5.93*s,y,-36,.72,.22,59.94,stone)
    for(let i=0;i<=8;i++) {
      const z=-7-i*7.5
      if(i<8) {
        const mid=z-3.75
        orient(0,mid,-s*pi/2)
        lancet(0,2.39,-12.17,5.13,8.09,vitrage,stone,true)
        lancet(0,16.21,-6.12,5.03,6.67,vitrage,stone,true)
        for(let k=-2;k<=2;k++)lancet(k*1.27,12.94,-6.11,1.21,2.79,k%2?glass:vitrage,stone)
        for(let t=0;t<3;t++)ogive(0,9.41,-5.95+t*.24,3.74-t*.121,4.23-t*.209,.361,t%2?rose:stone)
        orient(0,0,0)
        // Slender banded voussoirs bridge the spandrel above the walkable aisle.
        for(let k=0;k<17;k++) {
          const q=(k-8)/8, arch=9.41+4.21*sqrt(1-((abs(q)+1)*.5)**2)/.866
          if(arch<13.22)box(5.86*s,(arch+13.21)*.5,mid+q*3.59,.91,13.25-arch,.489,stone)
        }
        if(i%2===0) candelabra(b,10.78*s,.56,mid,1.47,.24,5)
      }
      if(i<8) pier(b,5.87*s,z)
      spire(12.09*s,.52,z,.59,8.83,stone,9,.47)
      for(let j=0;j<=12;j++) {
        const a=j*pi/12,d=j===12?a:(j+1)*pi/12
        if(j<12) pipe((9+3.09*cos(a))*s,8.91+2.19*sin(a),z,(9+3.09*cos(d))*s,8.91+2.19*sin(d),z,.185,stone)
      }
    }
  }
  // Groin vault. Four independently generated webs meet the diagonal
  // ribs. Interior geometry is closed by a higher shell under the roof.
  box(0,24.44,-36,13.7,.43,60,rose)
  for(let i=0;i<8;i++) {
    const mid=-10.75-i*7.5
    const pt=(u,v)=>[5.96*u,15.04+7.75*sqrt(Math.max(0,1-Math.min(u*u,v*v)))+.52*(1-u*u)*(1-v*v),mid+3.75*v]
    for(let a=-6;a<6;a++)for(let c=-5;c<5;c++) {
      const q=a/6,p=c/5
      panel(pt(q,p),pt(q+1/6,p),pt(q+1/6,p+.2),pt(q,p+.2),i%2?stone:0xf3d4b7)
    }
    for(const s of [-1,1])for(let k=0;k<20;k++){
      const a=cos(pi*k/20),q=cos(pi*(k+1)/20)
      const p=pt(a,s*a),t=pt(q,s*q)
      pipe(...p,...t,.189,stone)
      pipe(p[0],p[1]-.124,p[2],t[0],t[1]-.124,t[2],.113,rose,6)
      if(s===1) {
        pipe(...pt(a,1),...pt(q,1),.233,stone)
        pipe(...pt(a,0),...pt(q,0),.131,rose)
      }
    }
    pipe(0,22.79,mid-3.75,0,22.79,mid+3.75,.129,stone)
    orb(0,23.04,mid,.461,.363,.461,gold)
    if(i%2===1 && i<7){
      const h=11+.43*i
      pipe(0,23,mid,0,h,mid,.04,iron)
      candelabra(b,0,h-1.1,mid,1.37,1.27,15)
      candelabra(b,0,h-.17,mid,1.87,.72,8)
      for(let j=0;j<12;j++){
        const a=j*tau/12,q=(j+1)*tau/12
        pipe(1.27*cos(a),h+.23,mid+1.27*sin(a),1.27*cos(q),h+.23,mid+1.27*sin(q),.093,gold)
        if(j%2===0)pipe(1.27*cos(a),h+.23,mid+1.27*sin(a),0,h+2.61,mid,.033,gold)
      }
    }
  }
  // Sanctuary screen and rose on the east end.
  box(0,6.06,-65.62,25.64,12.12,.611,stone)
  box(0,18.42,-65.62,13.51,12.6,.611,stone)
  litRose(b,0,16.7,-65.14,5.26)
  for(let j=-3;j<=3;j++)lancet(j*2.72,2.16,-65.04,2.66,8.69,vitrage,stone,true)
  for(const d of [-1,1]) {
    for(let k=0;k<5;k++) {
      const x=d*(6.36+k*1.09)
      const h=k===0?17.3:10.54-k*.26
      pipe(x,1.1,-64.43,x,h,-64.43,.324,stone,8)
      finial(x,h,-64.43,.77,k===0?2.6:1.58)
    }
    for(let i=0;i<4;i++)candelabra(b,d*(2.39+i*.87),.9,-60.63,1.94+i*.35,.286,5)
  }
  for(let k=0;k<5;k++) box(0,.596+.13*k,-62.06,14.9-k*.96,.136,7.06-k*.68,rose)
  box(0,1.91,-61.41,3.92,1.44,1.32,wine)
  box(0,2.65,-61.41,4.47,.179,1.59,chalk)
  pipe(0,2.68,-62,0,8.87,-62,.136,gold)
  pipe(-1.61,6.91,-62,1.61,6.91,-62,.126,gold)
  for(let i=-3;i<=3;i++)if(i!==0)candelabra(b,i*.561,2.73,-61.67,.93,.129,3)
}

