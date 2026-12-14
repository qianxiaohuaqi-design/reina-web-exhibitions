export const vertex=`
attribute vec4 finish;
varying vec4 mt;
varying vec3 P,N;
varying vec2 st;
void main(){
  vec4 world=instanceMatrix*vec4(position,1.);
  mat3 M=mat3(instanceMatrix);
  N=normalize(M*(normal/vec3(dot(M[0],M[0]),dot(M[1],M[1]),dot(M[2],M[2]))));
  P=world.xyz;
  mt=finish; st=uv;
  gl_Position=projectionMatrix*viewMatrix*world;
}`
export const depthFrag=`
varying vec4 mt;
void main(){
  if(abs(mt.w-5.)<.1||mt.w>7.5)discard;
  gl_FragColor=vec4(1.);
}`
export const shared=`
uniform vec3 sky,horizon,direct,base,beamTint;
uniform vec2 resolution;
uniform vec3 sunDir;
uniform float night,clockTime,fade;
uniform sampler2D mapA,mapB;
uniform mat4 sunA,sunB;
float saturate(float a){return clamp(a,0.,1.);}
float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float lit(vec3 q,sampler2D image){
  return step(q.z,textureLod(image,q.xy,0.).r);
}
vec3 coords(mat4 matrix,vec3 p){
  return (matrix*vec4(p,1.)).xyz*.5+.5;
}
`
export const fragment=shared+`
uniform sampler2D grains,painting,reredos,mirrorTex;
uniform bool reflecting;
varying vec4 mt;
varying vec3 P,N;
varying vec2 st;
float field(vec2 p){
  return texture2D(grains,p/256.).r;
}
float fbm(vec2 p){
  mat2 turn=mat2(1.65,1.24,-1.23,1.65);
  float v=.5*field(p);p=turn*p;
  v+=.26*field(p);p=turn*p;
  v+=.143*field(p);p=turn*p;
  v+=.073*field(p)+.035*field(turn*p);
  return v;
}
float stonePattern(vec2 p,float strength){
  float n=fbm(p*1.58);
  float k=fbm(p*4.+vec2(3.,1.6)*n);
  float v=abs(.522-fbm(p*1.25+vec2(k,n)*1.4));
  return ((n-.49)*.49+(k-.48)*.59+.26*exp(-v*114.)-.091*exp(-v*31.))*strength;
}
float pcf(sampler2D img,mat4 mat,vec3 n,float spread){
  vec3 q=coords(mat,P+.036*n);
  q.z-=.00045;
  float a=noise(gl_FragCoord.xy)*6.28;
  vec2 d=vec2(cos(a),sin(a))*spread;
  float v=0.;
  for(int i=0;i<9;i++){
    v+=lit(vec3(q.xy+d*sqrt(float(i)+.25),q.z),img);
    d=mat2(-.737,.675,-.675,-.737)*d;
  }
  return v/9.;
}
float fall(vec3 p){
  return 1./(1.+dot(p,p));
}
void main(){
  float type=floor(mt.a+.5);
  if(reflecting && (type==4. || P.y<.001))discard;
  vec3 v=normalize(cameraPosition-P);
  vec3 n=normalize(N); if(dot(n,v)<0.)n=-n;
  vec3 col=mt.rgb;
  vec2 uv=vec2(P.x+.51*P.z,P.y+.65*P.z-.27*P.x);
  vec3 Q=vec3(abs(P.x),P.y,P.z);
  float side=smoothstep(4.5,13.,Q.x);
  float choir=1.-smoothstep(-13.,-9.8,P.z);
  float fine=field(uv*325.);
  float speck=(fine-.5);
  float refl=.0;
  if(type<.5){
    col*=.98+.052*field(uv*1.85)+speck*.044+.023*(field(uv*32.)-.5);
  }else if(type<1.5){
    col*=.913+field(uv*11.)*.151+speck*.113;
  }else if(type<2.5){
    float s=stonePattern(uv,1.);
    col+=s*mix(.29,.99,smoothstep(.086,.26,abs(col.r-col.b)))+speck*.037;
  }else if(type<3.5){
    vec2 t=abs(n.y)>.61?P.xz:vec2(P.x+P.z,P.y);
    float f=fbm(t*vec2(1.678,17.)+2.1*field(t*1.99));
    col*=.79+.37*f+.039*sin(67.*f)+speck*.034;
  }else if(type<4.5){
    vec2 c=vec2(P.x+P.z,P.x-P.z)*.759;
    vec2 edge=min(fract(c),1.-fract(c));
    float line=min(edge.x,edge.y);
    float check=mod(floor(c.x)+floor(c.y),2.);
    float offset=field(floor(c)*16.12);
    float marble=stonePattern(P.xz*.94+offset*28.,.42);
    col=mix(vec3(.875,.802,.705),vec3(.726,.651,.558),check)+marble+.092*(offset-.5);
    col*=.79+.21*smoothstep(.0,max(.014,fwidth(line)),line);
    col+=.044*exp(-abs(line-.019)*131.);
    refl=.152+.058*check+.109*pow(1.-abs(v.y),2.);
    float pew=1.-smoothstep(2.21,2.57,abs(Q.x-3.98));
    float row=1.-smoothstep(7.1,7.91,abs(Q.z-1.47));
    float skirt=1.-smoothstep(.0,.65,abs(fract((P.z-8.59)/1.19+.5)-.5));
    col*=1.-pew*row*(.12+.169*skirt);
    for(int i=0;i<2;i++){
      vec2 t=vec2(Q.x,abs(P.z))-(i==0?vec2(5.536,10.405):vec2(8.959,3.974));
      col*=1.-.361*exp(-.654*dot(t,t));
    }
  }else if(type<5.5){
    vec2 p=vec2(.81*(P.x+P.z),P.y);
    float cells=field(floor(p*8.)*2.);
    float y=smoothstep(3.3,11.4,P.y);
    float sun=pow(max(dot(-v,sunDir),0.),10.);
    vec3 clouds=mix(horizon,sky,y*.92);
    float small=abs(fract((p.x+p.y)*3.75)-.5)+abs(fract((p.x-p.y)*3.75)-.5);
    float etch=.023*smoothstep(.46,.486,small);
    clouds*=.971+.068*cells-etch;
    gl_FragColor=vec4(clouds+direct*(sun*.47)+night*.039*step(.985,field(floor(uv*23.)*11.)),1.);
    return;
  }else if(type<7.5){
    col=type<6.5?texture2D(painting,st).rgb:texture2D(reredos,st).rgb;
    col=mix(col,vec3(1.,.919,.81),type<6.5?.047:.026);
    col+=speck*.047;
  }else{gl_FragColor=vec4(2.,1.51,.704,1.);return;}
  // Broad sky from the clerestory, cooler bounce from the limestone below.
  float wall=dot(n,normalize(vec3(P.x*.095,.51-P.y*.036,P.z*.035+.12)));
  float wrap=.771+.147*n.y+.165*wall+.128*dot(n,vec3(.83,.28,.213));
  wrap+=.104*side+.077*smoothstep(.5,8.2,P.y);
  wrap-=.137*exp(-abs(P.y)*1.85);
  wrap-=.051*choir;
  if(type>5.5)wrap=mix(wrap,1.013,.808);
  if(type==4.)wrap=1.;
  vec3 ambient=base*wrap+vec3(-.041,-.008,.035)*(1.-saturate(wrap-.36))*(1.-night);
  float windowBounce=exp(-abs(Q.x-12.4)*.59)*exp(-abs(P.y-6.9)*.245)*(.5+.5*abs(n.x));
  ambient+=sky*(.256*windowBounce+.035*choir);
  float room=smoothstep(.15,4.7,P.y)*(1.-smoothstep(7.,11.,P.y));
  float shafts=pow(max(.0,.5+.5*cos(P.z*.967)),1.7);
  ambient+=sky*room*side*(.062+.131*shafts)*max(.0,n.z*.314+n.x*sign(P.x));
  ambient+=sky*pow(1.-abs(dot(v,n)),3.)*.118;
  float spot=0.;
  float slope=max(dot(n,sunDir),0.);
  if(slope>0. && type<5.5){
    float r=reflecting?.00036:.00061;
    spot=pcf(mapA,sunA,n,r);
    if(fade>.001)spot=mix(spot,pcf(mapB,sunB,n,r),fade);
    spot*=smoothstep(-24.3,-18.,P.z);
  }
  vec3 I=ambient+direct*spot*(.16+.84*sqrt(slope));
  vec3 r=reflect(-v,n);
  float fres=pow(1.-abs(dot(v,n)),3.);
  vec3 warm=vec3(1.,.559,.232);
  float glow=fall((Q-vec3(3.57,2.67,-10.14))*.806)+fall((Q-vec3(7.58,2.57,1.97))*.932);
  glow+=fall((Q-vec3(3.29,2.94,-19.012))*.699)+fall((Q-vec3(1.61,3.16,-21.259))*.637)*1.49;
  glow+=fall((Q-vec3(1.21,2.213,-14.14))*1.449);
  glow+=fall((vec3(Q.xy,abs(P.z))-vec3(9.71,3.211,10.032))*1.17);
  glow+=fall((vec3(Q.xy,abs(P.z))-vec3(12.369,3.211,3.481))*1.17);
  glow+=fall((Q-vec3(2.834,3.012,13.821))*1.061);
  I+=warm*glow*(.041+.693*night)*(.966+.034*sin(clockTime*4.21+P.z));
  I+=warm*fall((P-vec3(0.,6.21,-21.63))*.28)*(.236+.291*night);
  vec3 color=col*I;
  // Simplified surrounding room in polished mouldings and organ pipes.
  float ribbon=pow(abs(sin(atan(r.x,r.z)*5.+P.y*.191)),8.);
  float hi=pow(saturate(dot(r,sunDir)),29.);
  float sheen=pow(max(r.y,0.),6.)+.51*ribbon+.49*fres;
  if(type==1. && col.b>col.r*.91){
    float facet=abs(dot(normalize(vec2(n.x+.0001,n.z)),normalize(v.xz+vec2(.0001))));
    float strip=.48+.76*pow(facet,9.)+.56*exp(-abs(facet-.62)*14.);
    color=col*I*strip+sky*(.056+.13*facet);
  }else if(type==1.){
    float env=.622+.399*smoothstep(-.26,.47,r.y)+.365*ribbon+.115*sin(r.y*17.);
    color=col*(I*env+(.108+.054*night)*warm);
    color+=(hi*.771+pow(ribbon,5.)*.123+pow(saturate(r.y),21.)*.241)*mix(vec3(1.),col,.32)*(.963-.65*night);
  }else if(type==2.||type==3.){
    color+=base*(sheen*.086+hi*.12)*(type==3.?.66:1.);
  }else if(type==4.){
    vec2 tc=gl_FragCoord.xy/resolution;
    vec3 reflected=textureLod(mirrorTex,vec2(tc.x,1.-tc.y)+.003*(field(P.xz*9.)-.5),2.78).rgb;
    color=mix(color,reflected,refl)+direct*spot*.076;
  }
  float depth=distance(cameraPosition,P);
  color=mix(color,base*vec3(.985,.975,.966),min(.121,.00217*max(0.,depth-4.)));
  gl_FragColor=vec4(color,1.);
}`
export const screen=`
varying vec2 tc;
void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}
`
export const occlusion=shared+`
uniform sampler2D depthImage,mainImage;
uniform mat4 worldView;
uniform vec2 slopes;
varying vec2 tc;
vec3 local(vec2 p){
  p=(floor(p*resolution)+.5)/resolution;
  float z=texture2D(depthImage,p).r;
  float d=4.8/(80.-z*79.94);
  return vec3((p*2.-1.)*slopes,-1.)*d;
}
vec3 delta(vec2 q,vec3 p){
  vec2 bUV=(floor(tc*resolution+.25)+.5)/resolution;
  vec3 f=local(bUV+q)-p,b=p-local(bUV-q);
  return abs(f.z)<abs(b.z)?f:b;
}
void main(){
  vec2 inv=1./resolution;
  vec3 p=local((floor(tc*resolution+.25)+.5)/resolution);
  vec3 normal=normalize(cross(delta(vec2(inv.x,0),p),delta(vec2(0,inv.y),p)));
  float seed=noise(gl_FragCoord.xy+floor(clockTime*16.));
  float a=seed*6.283;
  vec2 dir=vec2(cos(a),sin(a));
  float ao=0.;
  vec3 light=vec3(0.);
  float radius=min(135.,resolution.y*.54/(-p.z*slopes.y));
  for(int i=0;i<20;i++){
    float k=(float(i)+.57)/20.;
    vec2 offset=dir*inv;
    vec3 s=local(tc+offset*(2.+k*k*radius))-p;
    float d2=dot(s,s)+.000001;
    ao+=max(0.,dot(normal,s)*inversesqrt(d2)-.129)*max(0.,1.-d2*.95);
    vec3 smp=texture2D(mainImage,tc+offset*(2.+k*k*resolution.y*.068)).rgb;
    light+=smp*smoothstep(.939,.995,max(smp.r,smp.b));
    dir=mat2(-.737,.675,-.675,-.737)*dir;
  }
  // Integrate scattered light along the actual view ray in sun shadow space.
  vec3 eye=worldView[3].xyz;
  vec3 ray=mat3(worldView)*p;
  float len=length(ray);
  float beams=0.;
  float span=min(28.,len);
  vec3 startA=coords(sunA,eye), endA=coords(sunA,eye+ray*(span/len));
  vec3 startB=coords(sunB,eye), endB=coords(sunB,eye+ray*(span/len));
  for(int i=0;i<24;i++){
    float t=(float(i)+seed)/24.;
    float d=lit(mix(startA,endA,t),mapA);
    if(fade>.001)d=mix(d,lit(mix(startB,endB,t),mapB),fade);
    vec3 q=eye+ray*t*(span/len);
    float planeCoord=q.y*1.58-q.x*sunDir.y*sign(sunDir.x)*1.58/max(abs(sunDir.x),.2);
    float shafts=.71+.47*pow(max(.0,cos(planeCoord*2.6)),4.)+.36*pow(max(.0,cos(planeCoord*6.8)),6.);
    beams+=d*shafts;
  }
  float fwd=max(0.,dot(sunDir,ray/len));
  vec3 scatter=beamTint*(beams/24.)*min(1.,span*.068)*(1.89+fwd*fwd*2.03);
  gl_FragColor=vec4(light*.011+scatter,clamp(1.-ao*.115,.382,1.));
}`
export const grade=shared+`
uniform sampler2D mainImage,airImage,depthImage;
uniform float exposure,historyWeight;
uniform sampler2D history;
varying vec2 tc;
void main(){
  vec3 c=texture2D(mainImage,tc).rgb;
  vec4 air=vec4(0.);
  vec2 d=1.48/resolution;
  float center=texture2D(depthImage,tc).r;
  float weights=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
    vec2 pos=tc+d*vec2(x,y);
    vec4 a=texture2D(airImage,pos);
    float w=1./(1.+abs(center-texture2D(depthImage,pos).r)*4500.);
    air.rgb+=a.rgb/9.;air.a+=w*a.a;weights+=w;
  }
  float ao=air.a/weights;
  c*=mix(vec3(.069,.099,.181),vec3(1.),ao);
  c+=air.rgb*(1.-.57*c);
  float vignette=dot(tc-.5,tc-.5);
  c=(c-.41)*1.069+.407;
  c*=exposure*(1.022-.237*vignette);
  c+=vec3(.005,.011,.021);
  vec3 top=max(vec3(0.),c-.826);
  c=min(c,vec3(.826))+.175*(1.-exp(-top*5.72));
  c+=(noise(gl_FragCoord.xy)-.5)*.009;
  if(historyWeight>0.)c=mix(c,texture2D(history,tc).rgb,historyWeight);
  gl_FragColor=vec4(c,1.);
}`
