import {V,workshop} from './argenteuilModel.js'

const {sin,cos,PI}=Math,tau=PI*2

// A promenade seen from behind. Both groups are sculpted all the way round;
// the pose is held like a tableau while muslin, ribbons and hems catch the air.
export function promenade({walkers,range,height,add}){
  const {face,round,mass,sweep,render}=workshop(add,range)
  for(const [index,[x,z,scale]] of walkers.entries()){
    const child=index%2===1, near=index<2
    const floor=height(x,z)
    const turn=[.77,.82,-2.14,-2.06][index]
    const dark=0x273754,ivory=0xfff3db,pearl=0xdcdada,rose=0xca4843
    const skin=child?0xf7bb8e:0xedaf86,hair=child?0xa76c3f:0x503339
    const blue=child?0xc9dbe3:near?0x577c9c:0x454260
    const skirt=child?0xf5e4c3:near?0x556a8c:0x38465a
    const trim=child?0x8faec3:near?0xa5c1c7:0x807894
    const shadow=child?0xb9afb6:near?0x32425e:0x29344a
    const sash=child?0x4b7895:0x2e465e
    const unit=(a,b,c)=>V(x+scale*a,floor+scale*b,z+scale*c)
    const at=(a,b,c)=>unit(cos(turn)*a+sin(turn)*c,b,cos(turn)*c-sin(turn)*a)
    function tube(color,p,q,r,s=r,n=7){
      round(color,at(...p),at(...q),r*scale,s*scale,n)
    }
    function oval(color,centre,rx,ry,rz,count=14){
      sweep(color,count,8,(i,a)=>{
        const phi=PI*i/8
        return at(centre[0]+rx*sin(phi)*cos(a),centre[1]-ry*cos(phi),centre[2]-rz*sin(phi)*sin(a))
      },3)
    }
    function rings(color,rows,n=28,pleat=0){
      sweep(color,n,rows.length-1,(i,a)=>{
        const [y,rx,rz,q=0,u=0]=rows[i]
        const f=1+pleat*(.73*cos(9*a+1.5*y)+.51*sin(13*a-.7*y))
        return at(u+rx*cos(a)*f,y,q-rz*sin(a)*f)
      },3)
    }
    function ribbon(color,points,widths){
      let prev
      for(let i=0;i<points.length;i++){
        const [x,y,z]=points[i],w=widths[i]
        const next=[at(x-w,y,z-.018),at(x,y+.013,z+.007),at(x+w,y,z-.001)]
        if(prev)for(let j=0;j<2;j++)face(color,prev[j],prev[j+1],next[j+1],next[j],range(.91,1.09),3)
        prev=next
      }
    }
    // Walking shoes and stockings under the turned hem.
    for(const s of [-1,1]){
      const u=.094*s,w=.097*s
      tube(pearl,[u,.11,w],[u*.78,.51,-.07*s],.061,.079)
      oval(0x523442,[u,.065,w-.044],.079,.069,.14)
      oval(0x484059,[u,.124,w+.009],.065,.1,.077)
    }
    const base=child?.43:.095
    const radius=child?.367:.459
    function drape(f,a,over=0){
      const y=base+(.993-base)*f
      const wave=.062*sin(11*a+1.73*y)+.033*sin(19*a-.63*y)
      const r=(radius-(radius-.149)*Math.pow(f,1.22))*(1+wave)+over
      const hem=(.02*sin(7*a)+.018*cos(3*a))*(1-f)
      const train=.12*(1-f)+.057*sin(f*PI)
      return at(r*cos(a)+.012*(1-f)*sin(2*a),y+hem,train-r*sin(a)*1.09)
    }
    const n=near?66:42
    sweep((i,j)=>i<2?shadow:(j%6===1?blue:skirt),n,15,(i,a)=>drape(i/15,a),3)
    for(const [k,color] of [[.037,trim],[.083,shadow],[.145,trim]]){
      sweep(color,n,1,(i,a)=>drape(k+.021*i,a,.009),3)
    }
    if(!child){
      // Gather the overskirt up at the sides. The bustle trails behind the waist.
      sweep((i,j)=>i===0?trim:(j%5===2?skirt:blue),60,7,(i,a)=>{
        const f=i/7,v=.34+.14*cos(a*2)-.11*sin(a)
        const y=.977-(1-f)*v
        const r=.159+.31*(1-f)*v/.46+.021*sin(a*10+f)*sin(PI*f)
        return at(r*cos(a),y+.017*sin(13*a)*(1-f),.023+.15*(1-f)-r*sin(a)*.94)
      },3)
      oval(shadow,[0,.881,.212],.182,.117,.168)
    }
    rings(blue,[
      [.947,.164,.154,.022],[1.037,.151,.14,.026],[1.141,.188,.173,-.002],
      [1.251,.224,.176,-.043],[1.339,.215,.145,-.027],[1.397,.184,.119,-.024],
      [1.439,.091,.089,-.035],
    ],36,.031)
    rings(sash,[[.928,.188,.174,.026],[.993,.175,.166,.021],[1.014,.162,.148,.021]],36,.017)
    for(const side of [-1,1]){
      oval(sash,[.091*side,.98,.228],.091,.051,.043)
      ribbon(sash,[[.017,.958,.231],[.11*side,.908,.379],[.168*side,.79,.398],
        [.151*side,.66,.407],[.194*side,.52,.497]],[.021,.041,.048,.047,.032])
    }
    oval(dark,[0,.99,.236],.041,.059,.042)
    rings(skin,[[1.31,.071,.079,-.03],[1.458,.058,.071,-.046],[1.516,.069,.074,-.042]],15)
    rings(ivory,[[1.341,.253,.176,-.019],[1.403,.2,.139,-.026],
      [1.42,.13,.109,-.025],[1.438,.079,.082,-.04],[1.466,.077,.081,-.04]],44,.037)

    // Sleeves lean away from the chest; the gloves are articulated separately.
    for(const side of [-1,1]){
      const right=side===1
      const elbow=right?[.283,1.104,.015]:[-.304,1.135,-.013]
      const hand=right?[.35,1.172,-.168]:child?[-.268,1.03,-.248]:[-.395,.93,-.152]
      const shoulder=[side*.211,1.326,-.023]
      oval(blue,shoulder,.106,.122,.113)
      tube(blue,shoulder,elbow,.102,.075,14)
      oval(blue,elbow,.077,.085,.081)
      const wrist=elbow.map((n,i)=>n+(hand[i]-n)*.821)
      tube(skirt,elbow,wrist,.085,.056,14)
      tube(ivory,wrist,hand,.06,.039,12)
      oval(child?skin:ivory,hand,.054,.05,.061)
      oval(child?skin:ivory,[hand[0]-.029,hand[1]+.034,hand[2]-.01],.021,.026,.041,10)
      for(let j=0;j<3;j++){
        oval(child?skin:ivory,[hand[0]+.024,hand[1]+.016*j-.018,hand[2]-.038],.024,.013,.031,8)
      }
      if(child&&!right){
        for(let k=0;k<7;k++){
          const phi=k*2.34
          const pos=[hand[0]+.079*cos(phi),hand[1]+.161+.078*sin(phi),hand[2]-.133]
          tube(0x477548,hand,pos,.006,.004,4)
          mass(k%3?0xf54537:ivory,at(...pos),.029,.024,.029)
        }
      }
    }

    // A shaded profile with cheek, nose, a fine brow and a tied chignon.
    const size=child?1.22:1
    const faceY=child?1.612:1.588
    const mask=(u,v,w)=>[u*size,faceY+v*size,-.069+w*size]
    rings(skin,[[-.115,.03,.051,-.047],[-.105,.057,.071,-.032],[-.059,.084,.083,-.014],
      [-.016,.096,.104,.001],[.061,.099,.101,.008],[.109,.072,.087,.011],[.128,0,0,.01]]
      .map(([y,r,d,z])=>[faceY+y*size,r*size,d*size,-.069+z*size]),23)
    oval(skin,mask(0,-.026,-.109),.015*size,.023*size,.02*size,9)
    for(const side of [-1,1]){
      oval(skin,mask(side*.092,-.031,.012),.016,.028,.018,10)
      tube(0x674045,mask(side*.021,.011,-.103),mask(side*.063,.007,-.08),.004,.002,5)
      tube(0x513c46,mask(side*.024,-.014,-.104),mask(side*.053,-.013,-.094),.003,.003,5)
    }
    for(const s of [-1,1])tube(0xa75656,mask(s*.023,-.059,-.094),mask(0,-.065,-.1),.002,.005,5)
    oval(hair,mask(.0,.033,.041),.107*size,.117*size,.112*size,19)
    for(let k=0;k<13;k++){
      const a=-1.43+k*.237
      oval(hair,mask(.093*sin(a),-.026+.019*cos(a),.097*cos(a)+.031),
        .027*size,.065*size,.031*size,9)
    }
    if(!child)oval(hair,mask(0,-.039,.143),.078,.065,.072)
    const hatY=faceY+.079*size
    const straw=child?0xe3b161:0xf1deaf
    // The brim bends down over the forehead and sweeps up at the back.
    sweep((i,j)=>i===5?0xb59162:straw,52,5,(i,a)=>{
      const r=(.092+.029*i)*size
      return at(r*cos(a),hatY-.031*sin(a)+.006*sin(a*4),-.045-r*sin(a))
    },3)
    rings(straw,[[hatY-.01,.145*size,.157*size,-.045],[hatY+.089,.137*size,.142*size,-.045],
      [hatY+.114,.112*size,.126*size,-.043],[hatY+.125,0,0,-.044]],33)
    const hatBand=child?dark:rose
    rings(hatBand,[[hatY+.009,.151*size,.164*size,-.045],[hatY+.048,.145*size,.157*size,-.045]],34)
    if(!child){
      for(let j=0;j<8;j++){
        const a=.35*j-.67
        mass(j%2?rose:ivory,at(.143*cos(a),hatY+.059+.027*cos(5*a),.13*sin(a)-.041),.033,.027,.028)
      }
      ribbon(rose,[[-.061,hatY+.04,.121],[-.09,hatY-.016,.171],[-.093,hatY-.115,.198],
        [-.119,1.501,.176],[-.178,1.418,.119]],[.019,.026,.045,.028,.039])
      const base=at(.35,1.172,-.168)
      const apex=unit(.827,2.056,.532)
      const axis=apex.clone().sub(base).normalize()
      const tangent=V(0,1,0).cross(axis).normalize(),side=axis.clone().cross(tangent).normalize()
      function canopy(f,a){
        const r=(.632+.014*cos(10*a))*scale*f
        const dip=scale*(.22*f*f+.006*cos(10*a)*f+.013*Math.pow(f,4)*cos(10*a))
        return apex.clone().addScaledVector(tangent,r*cos(a)).addScaledVector(side,r*sin(a)).addScaledVector(axis,-dip)
      }
      const green=near?[0x487a6d,0x578d78,0x68997d]:[0x435769,0x566a6c,0x43586a]
      round(0x654642,base.clone().addScaledVector(axis,-.146),apex,.012,.008)
      round(0xd4aa6a,apex,apex.clone().addScaledVector(axis,.096),.019,.009)
      sweep((i,j)=>green[Math.floor(j/7)%3],70,8,(i,a)=>canopy(i/8,a))
      sweep(0xc5d3ae,70,1,(i,a)=>canopy(.877+i*.032,a).addScaledVector(axis,.005))
      sweep(0x254d49,70,1,(i,a)=>canopy(1,a).addScaledVector(axis,-i*.018))
      for(let rib=0;rib<10;rib++){
        const a=tau*rib/10
        const join=base.clone().lerp(apex,.662)
        round(0x6b5643,join,canopy(.42,a),.006,.004,5)
        for(let k=0;k<6;k++)round(0x2c574c,canopy(k/6,a),canopy((k+1)/6,a),.007,.007,4)
      }
    }
  }
  render('Promenade dans les coquelicots')
}
