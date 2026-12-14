import {PI,TAU,mesh,grid,box,rod,lathe,pearl,plane,frame,ring,cord,crest,ledge,group} from './geometry.js'

export function candle(g,m,x,y,z,h=.3,r=.038){
  rod(g,m.bronze,x,y+.016,z,r*2.4,.032,r*2.4)
  rod(g,m.gold,x,y+.056,z,r*1.7,.058,r*2.22)
  rod(g,m.wax,x,y+.08+h/2,z,r,h)
  const wick=y+.08+h
  rod(g,m.ebony,x,wick+.014,z,.006,.035,.005,6)
  const f=pearl(g,m.fire,x,wick+.062,z,r*.56,.061,r*.56)
  f.rotation.z=x*.095
  pearl(g,m.inner,x,wick+.048,z,r*.6,.036,r*.6)
  m.flames.push(f)
}
export function sconce(g,m,x,y,z){
  const base=group(g,x,y,z)
  pearl(base,m.bronze,0,0,0,.115,.21,.07)
  crest(base,m.bright,0,.035,.048,.24,.45)
  for(let i=-1;i<2;i++){
    const xx=i*.195,yy=.16-Math.abs(i)*.12,zz=.32-Math.abs(i)*.11
    cord(base,m.gold,[[0,0,0],[xx*.3,-.078,.1],[xx,-.12,zz],[xx,yy,zz]],.022,12)
    pearl(base,m.bright,xx,yy-.035,zz,.047,.056,.047)
    candle(base,m,xx,yy,zz,.21,.029)
  }
}
export function arch(g,m,x,y,z,r,h,depth=.045,weight=.07){
  cord(g,m,u=>[x-r*Math.cos(PI*u),y+h*Math.sin(PI*u),z],weight,36,8)
  for(const s of [-1,1])box(g,m,x+s*r,y/2,z,2*weight,y,depth)
}
export function mural(g,m,id,x,y,z,w,h,lift=.18){
  const range=[[0,0,0,0],[.15,.85,.12,.85],[.15,.85,.12,.85],[.22,.78,.085,.793],[.216,.81,.33,.85]][id]
  const [u0,u1,v0,v1]=range
  mesh(g,m['painting'+id],grid(40,1,(u,v)=>{
    const t=v*(1-lift+lift*Math.sin(u*PI))
    return [(u-.5)*w,t*h,0,u0+(u1-u0)*u,v0+(v1-v0)*t]
  }),x,y,z)
  for(const [r,p,mat] of [[.124,.002,m.bronze],[.084,.083,m.gold],[.031,.166,m.bright]]){
    cord(g,mat,t=>[x+w*(t-.5),y+h*(1-lift+lift*Math.sin(t*PI)),z+p],r,34)
    for(const s of [-1,1])box(g,mat,x+s*w*.5,y+h*(1-lift)*.5,z+p,r*2,h*(1-lift),r*1.4)
  }
  box(g,m.gold,x,y,z+.06,w+.2,.105,.165)
}
export function windowBay(g,m,x,y,z,w,h){
  const w2=w/2,archH=w*.46,base=h-archH
  const win=group(g,x,y,z)
  mesh(win,m.glass,grid(32,1,(u,v)=>[(u-.5)*w,(base+Math.sin(u*PI)*archH)*v,0]))
  for(const [mat,depth,r] of [[m.slate,.03,.146],[m.gold,.128,.07],[m.bright,.185,.021]]){
    cord(win,mat,u=>[(u-.5)*w,base+Math.sin(u*PI)*archH,depth],r,32)
    for(const s of [-1,1])box(win,mat,s*w2,base/2,depth,r*2,base,r*1.6)
  }
  for(let i=1;i<6;i++){
    const H=base+Math.sin(i*PI/6)*archH
    box(win,m.bronze,(i/6-.5)*w,H/2,.05,.024,H,.034)
    box(win,m.bronze,0,i*base/5,.04,w,.027,.035)
  }
  for(let i=-1;i<=1;i++)ring(win,m.bronze,w2*i*.66,base*.65,.08,w*.153,w*.252,.019,23)
  crest(win,m.gold,0,h+.07,.12,.52,.46)
}
export function rail(g,m,l,r,y,z,upper=false){
  for(const [dy,dz,h,d,mat] of [
    [-.285,-.09,.32,1.86,m.slate],[-.422,-.004,.072,.2,m.gold],[-.338,.048,.084,.22,m.red],
    [-.23,.064,.135,.17,m.frieze],[-.136,.08,.052,.23,m.bright],[-.048,.14,.152,1.87,m.red],
    [.045,.155,.041,.245,m.gold],[.104,.122,.076,.28,m.cream],[.722,.118,.104,.32,m.red],
    [.788,.147,.046,.36,m.bright],[.838,.125,.049,.3,m.slate]
  ]){
    if(mat===m.frieze)mesh(g,mat,grid(128,1,(u,v)=>{
      const x=l+(r-l)*u
      return [x,y+dy+(v-.5)*h,z(x)+dz,u*Math.round((r-l)*1.25),v]
    }))
    else ledge(g,mat,l,r,y+dy,x=>z(x)+dz,d,h,110)
  }
  const count=Math.round((r-l)/.245)
  for(let i=0;i<=count;i++){
    const x=l+(r-l)*i/count,bz=z(x)-.023
    if(i%10===0){
      box(g,m.red,x,y+.398,bz,.36,.565,.266)
      plane(g,m.panel,x,y+.406,bz+.135,.28,.476)
      continue
    }
    lathe(g,upper?m.cream:m.red,x,y+.135,bz,
      [[.088,0],[.088,.055],[.049,.084],[.072,.124],[.089,.16],[.08,.217],[.041,.309],[.04,.398],[.064,.425],[.052,.475],[.084,.5],[.084,.544]],9)
    rod(g,m.gold,x,y+.39,bz,.064,.044,.056,9)
  }
}
export function garland(g,m,x,y,z,w,sag=.36){
  function point(t){
    const a=x+(t-.5)*w
    const front=typeof z==='function'?z(a):z
    return [a,y-sag*Math.sin(PI*t),front+.094*Math.sin(PI*t)]
  }
  cord(g,m.bronze,point,.03,20)
  for(let i=0;i<=16;i++){
    const [a,b,c]=point(i/16)
    const k=i%4===0?.065:.035
    pearl(g,i%2?m.gold:m.bright,a,b,c,k,k*1.42,k).rotation.z=.35*Math.sin(i)
    if(i%4===0)crest(g,m.gold,a,b,c,.162,.19,i===8?PI:(i-8)*.19)
  }
}

