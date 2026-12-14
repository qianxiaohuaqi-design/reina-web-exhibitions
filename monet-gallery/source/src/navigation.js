export const works=[
 {key:'garden',name:'睡莲与日本桥',fr:'Le Bassin aux nymphéas',year:'1899',day:.95,place:'吉维尼',pace:2.38,anchor:10,offset:1.14},
 {key:'harbor',name:'印象·日出',fr:'Impression, soleil levant',year:'1872',day:0,place:'勒阿弗尔',pace:2.72,anchor:11,offset:1.3},
 {key:'cathedral',name:'鲁昂大教堂',fr:'La Cathédrale de Rouen',year:'1892 – 1894',day:1.2,place:'鲁昂',pace:4,anchor:34,offset:3.6},
 {key:'hay',name:'干草堆',fr:'Les Meules',year:'1890 – 1891',day:2,place:'吉维尼',pace:2.82,anchor:10,offset:1.24},
 {key:'poppies',name:'虞美人花田',fr:'Coquelicots',year:'1873',day:1,place:'阿让特伊',pace:2.95,anchor:12,offset:1.33},
 {key:'station',name:'圣拉扎尔车站',fr:'La Gare Saint-Lazare',year:'1877',day:1.1,place:'巴黎',pace:3.4,anchor:10,offset:1.86},
 {key:'magpie',name:'喜鹊',fr:'La Pie',year:'1868 – 1869',day:.22,place:'埃特勒塔',pace:2.69,anchor:11,offset:1.12},
 {key:'cliffs',name:'埃特勒塔的峭壁',fr:'L’Aiguille et la Porte d’Aval',year:'约 1885 – 1886',day:1.77,place:'埃特勒塔',pace:3.6,anchor:36,offset:2.45}
].map((w,i)=>({...w,angle:-i*Math.PI/4}))
export const radius=10.65,width=5.97,height=3.43,center=2.455
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export const turn=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function front(i,dist=9.82){
 const yaw=works[i].angle,r=dist-radius
 return {x:r*Math.sin(yaw),z:r*Math.cos(yaw),y:1.57,yaw,pitch:.064}
}
export function approach(p,i){
 const a=works[i].angle,c=Math.cos(a),s=Math.sin(a)
 const side=p.x*c-p.z*s, depth=radius+p.x*s+p.z*c
 const distance=Math.hypot(depth,Math.max(0,Math.abs(side)-width/2))
 return {side,depth,gain:clamp(1-distance/5.55,0,1)**1.5,enter:depth<2.24&&Math.abs(side)<width/2-.08&&Math.cos(a-p.yaw)>.48}
}
function polar(a,d){return [-d*Math.sin(a),-d*Math.cos(a),a]}
export const seats=[1,5,9,13].map(n=>polar(n*Math.PI/8,6.42))
export const planters=[1,3,5,7,9,11,13,15].map(n=>polar(n*Math.PI/8,9.97))
export function galleryMove(x,z){
 const scale=Math.max(1,Math.hypot(x,z)/(radius+.08))
 x/=scale; z/=scale
 for(const {angle:a} of works){
  const c=Math.cos(a),s=Math.sin(a), push=Math.max(0,-(x*s+z*c)-radius+.41)
  x+=push*s; z+=push*c
 }
 // A planter and the column behind it share a continuous capsule.
 for(const [px,pz,a] of planters){
  const s=Math.sin(a),c=Math.cos(a),along=clamp(-(x*s+z*c)-9.97,0,1.082)
  const cx=px-s*along,cz=pz-c*along
  const dist=Math.hypot(x-cx,z-cz)
  if(dist<.74){
   const dir=dist<1e-6?(along===0?Math.atan2(c,s):-a):Math.atan2(z-cz,x-cx)
   x=cx+.74*Math.cos(dir);z=cz+.74*Math.sin(dir)
  }
 }
 for(const [cx,cz,a] of seats){
  const c=Math.cos(a),s=Math.sin(a)
  let u=(x-cx)*c-(z-cz)*s,v=(x-cx)*s+(z-cz)*c
  if(Math.abs(u)<1.69&&Math.abs(v)<.67){
   if(1.69-Math.abs(u)<.67-Math.abs(v))u=u>0?1.69:-1.69
   else v=v>0?.67:-.67
   x=cx+u*c+v*s;z=cz-u*s+v*c
  }
 }
 return {x,z,y:1.57}
}
