// Garden joinery and Norman house. Faces are coloured independently to keep
// blue-green occlusion even when a detail is no larger than a single pixel.
export function furnishings({batch,deck,seats,rand,pick,dab}) {
  const {sin,cos,PI}=Math
  const timber=batch('Jetées and garden benches',{WOOD:1})
  const wall=batch('Maison rose · plaster, slate and green shutters',{STONE:1})
  const hardware=batch('Counterbored screws and forged iron')
  const green=0x417464,greenLight=0x749873,blue=0x25445b,blueLight=0x477784
  function box(b,x,y,z,w,h,d,lit,mid,shade,angle=0) {
    const c=cos(angle),s=sin(angle)
    const p=(i,j,k)=>[x+.5*(w*i*c+d*k*s),y+.5*h*j,z+.5*(d*k*c-w*i*s)]
    const a=p(-1,1,-1),e=p(1,1,-1),f=p(1,1,1),g=p(-1,1,1)
    const A=p(-1,-1,-1),E=p(1,-1,-1),F=p(1,-1,1),G=p(-1,-1,1)
    b.quad(a,e,f,g,lit)
    b.quad(a,A,E,e,mid)
    b.quad(g,f,F,G,mid,shade)
    b.quad(e,f,F,E,shade)
    b.quad(g,a,A,G,mid,shade)
    b.quad(A,E,F,G,shade)
  }
  // Slightly recessed slotted screw with a chased rim.
  function screw(x,y,z,slope=0) {
    function p(j,k,h) {
      const X=.016*k*cos(j*PI/4)
      return [x+X,y+h+slope*X,z+.016*k*sin(j*PI/4)]
    }
    for(let j=0;j<8;j++) {
      hardware.quad(p(j,1,.002),p(j+1,1,.002),p(j+1,.72,.004),p(j,.72,.004),j<4?0x283b47:0xcba977)
      const C=[x,y+.004,z]
      hardware.quad(C,p(j,.72,.004),p(j+1,.72,.004),C,j<3?0x9a7e56:0x8a7859)
    }
    const point=(u,v)=>[x+u,y+.005+u*slope,z+v]
    hardware.quad(point(-.01,-.002),point(.01,-.002),point(.01,.002),point(-.01,.002),0x192b45)
  }
  for(let i=0;i<58;i++) {
    const x=(i+.5)*11.2/58-5.6
    for(const s of [-1,1])screw(x,deck(x)+.013,-2.4+s*.722,-2.32*x/31.36)
  }
  const boards=[0xb89068,0xc89f79,0xceae81,0xb59b78,0xc19f7a,0xcfb58d]
  function pier(cx,cz,n,w,angle) {
    const c=cos(angle),s=sin(angle),length=.182*n
    const pt=(x,z)=>[cx+c*x+s*z,cz-s*x+c*z]
    const plank=(x,y,z,width,h,depth,lit,front,dark)=>{
      const [px,pz]=pt(x,z)
      box(timber,px,y,pz,width,h,depth,lit,front,dark,angle)
    }
    for(const sign of [-1,1]) {
      plank(sign*w*.39,.169,0,.114,.22,length,0x80694e,0x724e43,blue)
      for(let i=0;i<3;i++) {
        const z=length*.4*(i-1)
        plank(sign*w*.388,-.208,z,.146,.971,.157,0x897754,0x705347,blue)
      }
      plank(sign*(w*.5-.033),.38,0,.065,.076,length,0xb7845f,0x87664d,0x695155)
    }
    for(let i=0;i<n;i++){
      const z=.182*(i-(n-1)*.5)
      plank(0,.324,z,w+rand(-.02,.02),.082,.173,pick(boards),0x795844,0x413b49)
      for(const sign of [-1,1]){
        const [x,pz]=pt(sign*w*.39,z)
        screw(x,.365,pz)
      }
    }
  }
  pier(0,6.28,18,2,0)
  for(const s of [-1,1])pier(s*4.24,-6.3,16,1.72,Math.PI/2)
  for(const [cx,cz,a] of seats) {
    const slat=(x,y,z,w,h,d,iron=false)=>{
      const c=cos(a),s=sin(a)
      box(iron?hardware:timber,cx+x*c+z*s,y,cz-x*s+z*c,w,h,d,
        iron?blueLight:0x8bbc96,iron?blue:0x427368,iron?0x152f3d:0x204855,a)
    }
    for(let i=0;i<6;i++)slat(0,.814,-.26+.102*i,1.94,.049,.09)
    for(let i=0;i<5;i++)slat(0,.91+i*.111,-.277-.023*i,1.94,.083,.041)
    for(const sign of [-1,1]) {
      for(const end of [-1,1]){
        slat(sign*.82,.564,end*.216,.06,.484,.073,true)
        slat(sign*.82,.354,end*.216,.135,.047,.18,true)
      }
      slat(sign*.82,.759,0,.09,.071,.627,true)
      slat(sign*.82,1.06,-.394,.061,.617,.071,true)
      slat(sign*.89,.936,.169,.038,.232,.038,true)
      slat(sign*.89,1.061,-.019,.082,.055,.478)
    }
  }
  timber.finish()
  hardware.finish()

  const roof=0x4d5363,cream=0xffdba3
  const front=-21.78
  const facing=(x,y,z,w,h,d,t,m,b)=>box(wall,x,y,front+z,w,h,d,t,m,b)
  facing(0,2.92,-2.62,14.7,5.34,5.24,cream,0xf7ae95,0xd77f78)
  facing(0,.515,.04,14.8,.36,.22,0xebc89e,0xae8b7e,0x786571)
  facing(0,5.56,.052,14.96,.25,.28,0xcda07e,0x8d6556,0x584960)
  facing(0,3.02,.013,14.74,.083,.13,cream,0xe6b995,0xd8967a)
  function window(x,y,w,h,door) {
    facing(x,y,.087,w+.27,h+.21,.18,cream,cream,0xeac69c)
    facing(x,y,.19,w,h,.065,blue,green,blue)
    for(const sign of [-1,1]){
      for(let row=0;row<4;row++)facing(x+sign*w*.234,y+h*(row-1.5)*.237,.228,
        w*.406,h*.207,.017,blueLight,row===3?0x7fa2a5:pick([0x446475,0x729295,0x4f7380]),0x284756)
      const hinge=x+sign*(w*.766+.117)
      facing(hinge,y,.138,w*.454,h,.112,green,green,0x326054)
      for(let i=0;i<16;i++)facing(hinge,y+h*(i-7.5)/17,.201,w*.39,.056,.031,
        greenLight,pick([0x5c8561,0x588a70,0x487865]),0x205351)
      for(let i of [-1,1])facing(hinge,y+h*.344*i,.227,w*.44,.076,.042,greenLight,green,0x264c51)
    }
    facing(x,y-h*.5-.102,.16,w+.36,.116,.46,cream,0xe6bb89,0x795257)
    if(door) {
      facing(x,.898,.24,w,.68,.08,green,0x2b5f56,0x11394a)
      facing(x,.37,.46,w+.53,.12,.91,0xcdaf89,0xa48b7c,0x826a6a)
    }
  }
  for(let i=-3;i<=3;i++){
    window(i*2.14,4.169,.776,1.53,false)
    window(i*2.14,i===0?1.56:1.814,.894,i===0?2.28:1.587,i===0)
  }
  for(const sign of [-1,1]) {
    const x=sign*7.34
    const a=[x,5.45,front],b=[x,5.45,front-5.24],c=[x,7.17,front-2.62]
    wall.quad(a,b,c,a,0xc8877f)
    facing(sign*4.94,7.3,-2.73,.54,1.44,.56,0xbc7e67,0xbd7555,0x804957)
    facing(sign*4.94,8.009,-2.73,.659,.135,.665,cream,0x79524e,0x604350)
    for(let i=0;i<68;i++){
      const u=(i-34)*.226
      for(let j=0;j<12;j++) {
        const p=(x,t)=>[x,7.229-.142*t,front-2.62+sign*t*.249]
        wall.quad(p(u,j),p(u+.226,j),p(u+.226,j+1),p(u,j+1),
          pick([roof,0x586778,0x536071,0x474754]),0x36405a)
      }
    }
  }
  // The green trellis casts a scalloped silhouette in front of the plaster.
  for(let i=-4;i<=4;i++){
    if(i===0) continue
    facing(i*1.77,1.579,1.07,.067,2.52,.07,greenLight,green,blue)
    facing(i*1.77,2.877,.478,.076,.12,1.34,greenLight,green,blue)
    for(let j=0;j<62;j++) {
      const y=rand(.64,2.99),a=rand(0,6.283)
      dab(i*1.77+.166*cos(a),y,front+1.095+.16*sin(a),.18,.26,a,
        pick([0x258655,0x566641,0x428761,0x8ca64c,0xa64768]),.12)
    }
  }
  facing(0,2.904,1.07,14.66,.127,.119,greenLight,green,blue)
  for(let i=0;i<870;i++)dab(rand(-7.2,7.2),rand(2.61,3.13),front+rand(.77,1.26),.2,.28,rand(-1,1),
    pick([0x9f4965,0xe38086,0x527a39,0x3d734e,0x90a547,0x677a53]),.22)
  wall.finish()
}

