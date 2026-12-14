// Terraces continue past both transepts. The distant slates use a simpler
// gabled roof profile, with their ridges turned to match each street.
const {cos,sin,PI:pi,abs}=Math
const stone=0xfadfb9, slate=0x575785, wood=0x855672
export function district(b) {
  const {orient,box,roof,tri,pipe,spire,panel,orb}=b
  let seed=7184
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const swatch=[0xe1ab94,0xe0c89e,0xd2ad96,0xf2d7b2,0xeabf9e]
  function terrace(x,z,a,count) {
    orient(x,z,a)
    for(let i=0;i<count;i++) {
      const p=(i-(count-1)/2)*7.14, h=9+rnd()*5.3, c=swatch[i%5]
      const trim=rnd()>.6?wood:stone, pitch=3.44+rnd()*1.47
      box(p,h*.5,-3.84,7.14,h,7.65,c)
      roof(p,h,3.61,pitch,slate)
      for(const d of [0,-7.6])tri(p-3.57,h,p+3.57,h,p,h+pitch,d,c)
      for(const s of [-1,1]) {
        pipe(p+s*3.62,h,.12,p,h+pitch,.12,.14,trim,5)
        box(p+s*3.35,h*.5,.06,.201,h,.29,trim)
      }
      box(p+1.61,h+1.92,-3,.82,4.18,1.08,wood)
      box(p+1.61,h+4,-3,.95,.22,1.21,stone)
      for(let k=0;k<3;k++) {
        const y=h*(k+.5)/3
        box(p,y+h/6,.06,7.18,.14,.33,trim)
        box(p,y+h/6,-7.71,7.18,.17,.25,trim)
        for(const f of [-1,0,1]) {
          const u=p+2.16*f
          box(u,y,-7.71,1.29,2.14,.22,slate)
          box(u,y,-7.84,.095,2.15,.081,c)
          box(u,y+.12,-7.83,1.31,.101,.136,c)
          if(k===0 && f===0) {
            box(u,1.44,.045,1.83,2.87,.21,wood)
            for(const s of [-1,1])box(u+s*.98,1.5,.17,.23,3,.38,stone)
            box(u,2.93,.19,2.32,.23,.5,stone)
            for(let j=0;j<3;j++)box(u,.59+j*.82,.164,1.48,.64,.051,slate)
            orb(u+.64,1.22,.254,.09,.09,.084,0xf2bc61,6,3)
          } else {
            box(u,y,.06,1.31,2.27,.144,rnd()>.84?0xffba5c:slate)
            box(u,y-1.12,.13,1.55,.186,.373,stone)
            box(u,y+.31,.17,1.34,.09,.131,trim)
            box(u,y,.17,.086,2.29,.131,trim)
            for(const s of [-1,1]) box(u+s*.7,y,.13,.109,2.24,.26,stone)
          }
        }
      }
    }
  }
  terrace(35,-51,-pi/2,13);terrace(-35,-51,pi/2,13);terrace(0,-94,0,10)
  // Secondary ridges, narrow lanes and gardens below the flight path.
  for(let m=-7;m<=7;m++) for(let k=-8;k<=7;k++) {
    const x=m*20.8,z=k*20.2
    if((abs(x)<51 && z>=-108 && z<=69) || (x>90&&x<135)) continue
    const a=rnd()>.5?0:pi/2
    orient(x,z,a)
    for(let i=0;i<3;i++){
      const p=(i-1)*5.86, h=6.63+rnd()*8.7,half=5.12+rnd()*2
      const c=swatch[(rnd()*5)|0],r=rnd()>.74?0x955d60:slate
      box(p,h*.5,0,5.89,h,half*2,c)
      for(const s of [-1,1]){
        panel([p,h+2.86,half],[p,h+2.86,-half],[p+s*2.94,h,-half],[p+s*2.94,h,half],r)
        tri(p-2.94,h,p+2.94,h,p,h+2.86,half*s,c)
        for(let j=1;j<4;j++) {
          box(p,h*j*.25,half*s,4.89,.73,.11,slate)
        }
      }
      box(p-1.3,h+1.74,1.76,.64,3.56,.84,wood)
    }
    for(let i=0;i<4;i++) {
      const u=rnd()*18-9
      spire(u,0,8.13,.27,3.19,wood,5,.21)
      orb(u,4.06,8.13,1.47,2.14,1.37,rnd()<.5?0x7a9c75:0x95ae6a,6,4)
    }
  }
  orient(0,0,0)
  box(114,.024,0,37,.04,580,0x010106)
  for(let j=-3;j<=3;j++){
    box(114,.88,j*49,41,.48,5.14,stone)
    for(let n=0;n<5;n++)box(100+n*7,.52,j*49,.92,.94,5.91,wood)
  }
  for(let i=0;i<52;i++){
    const a=i*2*pi/52, r=201+rnd()*33
    orb(r*cos(a),-12,r*sin(a),28+rnd()*39,24+rnd()*35,28+rnd()*39,i%2?0x76927d:0x638389,12,6)
  }
}

