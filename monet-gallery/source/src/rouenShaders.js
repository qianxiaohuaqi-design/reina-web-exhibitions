export const atmosphere = `
  uniform float day, elapsed;
  vec3 blendHour(vec3 a,vec3 b,vec3 c,vec3 d){
    return mix(mix(mix(a,b,smoothstep(0.,1.,day)),c,smoothstep(1.,2.,day)),d,smoothstep(2.,3.,day));
  }
  float hash(vec2 x){
    vec3 p=fract(vec3(x.xyx)*vec3(.1513,.2371,.1349));
    p+=dot(p,p.zxy+23.);
    return fract((p.x+p.y)*p.z);
  }
  float noise(vec2 x){
    vec2 p=floor(x), q=fract(x);
    q=q*q*(3.-2.*q);
    return mix(mix(hash(p),hash(p+vec2(1,0)),q.x),
      mix(hash(p+vec2(0,1)),hash(p+1.),q.x),q.y);
  }
  vec3 haze(){
    return blendHour(vec3(.87,.80,.93),vec3(1.,.89,.79),vec3(1.,.78,.56),vec3(.99,.49,.51));
  }
`
export const masonryShader = `
  varying vec3 vPos,vPigment;
  uniform sampler2D relief, heights;
  ${atmosphere}
  // Broken cobalt, vermilion and citrine panes held by an iron lattice.
  vec3 jewels(vec2 p) {
    vec2 q=vec2(p.x+p.y,p.y-p.x)*2.47;
    vec2 edge=abs(fract(q)-.5);
    float lead=smoothstep(.389,.484,max(edge.x,edge.y));
    float d=hash(floor(q));
    vec3 hue=d<.26?vec3(.18,.42,.984):d<.46?vec3(.92,.24,.395):
      d<.69?vec3(.25,.75,.99):d<.83?vec3(1.,.79,.29):vec3(.62,.46,.955);
    float medallion=length(fract(vec2(p.x*.746,p.y*.68))-.5);
    hue=mix(hue,vec3(1.,.86,.53),1.-smoothstep(.015,.041,abs(medallion-.381)));
    hue*=.84+.24*noise(p*.98);
    return mix(hue,vec3(.175,.135,.36),lead*.85);
  }
  float bay(float z){return mod(z+14.5,7.5)-3.75;}
  vec3 paneLight(vec3 p,vec3 sun){
    float dir=sign(sun.x);
    float travel=12.2-dir*p.x;
    vec2 hitPoint=vec2(bay(p.z+travel*.45+day),p.y+travel*(.32+.32*sun.y));
    float w=1.-smoothstep(2.14,2.72,abs(hitPoint.x));
    w*=smoothstep(1.95,2.59,hitPoint.y)*(1.-smoothstep(9.32,10.65,hitPoint.y+hitPoint.x*hitPoint.x*.183));
    vec2 ripple=hitPoint+vec2(.1,.094)*noise(p.xz*2.);
    return w*(.69+.25*sun.y)*smoothstep(0.,.48,abs(sun.x))*
      mix(jewels(ripple),jewels(ripple*.6+.21),.49);
  }
  vec3 navePaint(vec3 p,vec3 n,vec3 sun,vec3 dark,vec3 key,vec3 c){
    float u=abs(p.x), y=p.y, z=p.z;
    float across=dot(n,normalize(vec3(sun.x,.81,.25)));
    bool window=vPigment.r<.01 && vPigment.b<.0099;
    bool candle=vPigment.r<.01 && vPigment.b>.01 && vPigment.b<.013;
    vec3 transmitted=paneLight(p,sun);
    float wallGlow=.7*smoothstep(7.,12.,u)+.47*smoothstep(12.,20.,y);
    float sconce=1.-smoothstep(.0,3.8,length(vec2(mod(z+14.5,15.)-3.75,y-2.24))+abs(u-10.78)*.43);
    float nearDoor=(1.-smoothstep(.0,13.,-z))*(1.-smoothstep(.0,4.8,u));
    float shaft=(.62+.38*noise(p.xz*.3))*smoothstep(-.2,1.,across);
    vec3 stone=mix(dark,vec3(.765,.679,.618)*c,.29+.41*shaft);
    stone+=wallGlow*vec3(.113,.112,.145)+key*(.212*nearDoor+.21*shaft);
    stone+=transmitted*.386+vec3(.341,.155,.08)*sconce;
    stone+=vec3(.245,.144,.091)*(1.-smoothstep(.5,7.1,abs(z+61.4)));
    if(abs(p.z+65.14)<.57 && distance(p.xy,vec2(0.,16.7))<5.58) stone*=.73;
    if(p.y<.524) {
      vec2 uv=p.xz;
      // Limestone and violet marble inlay, mirrored bands and lozenges.
      vec2 tile=vec2(uv.x+uv.y,uv.x-uv.y)*.79;
      float joints=smoothstep(.45,.5,max(abs(fract(tile.x)-.5),abs(fract(tile.y)-.5)));
      float ivory=mod(floor(tile.x)+floor(tile.y),2.);
      float border=abs(u-2.73);
      float ring=abs(length(vec2(p.x,bay(p.z)))-1.27);
      vec3 inset=mix(vec3(.36,.347,.535),vec3(.78,.721,.677),ivory);
      if(border<.49) inset=border<.277 ? vec3(.427,.26,.39):vec3(.82,.64,.39);
      if(ring<.105)inset=vec3(.85,.683,.419);
      if(u>3.51) inset=mix(inset,vec3(.624,.56,.594),.67);
      float seam=hash(floor(tile))*.079-joints*.06;
      float pillar=length(vec2(u-5.87,mod(z+10.75,7.5)-3.75));
      vec3 stoneTile=(inset+seam)*(.55+.25*smoothstep(1.,3.,pillar));
      vec3 ray=normalize(p-cameraPosition);
      float fresnel=pow(max(0.,1.+ray.y),2.);
      vec2 echo=vec2(bay(p.z+ray.z*3.),p.x+ray.x*3.);
      vec3 glint=vec3(.34,.25,.36)+vec3(.19,.19,.05)*noise(echo*.96);
      stone=stoneTile+transmitted*.56+nearDoor*key*.31+glint*fresnel*.28;
    }
    if(window){
      vec2 q=(p.z< -64. || p.z> -6.5)?p.xy:vec2(p.z,p.y);
      stone=jewels(q)*(.89+.19*sun.y)+key*.096;
      if(p.z< -64. && y>11.) {
        vec2 delta=p.xy-vec2(.0,16.7);
        float ray=atan(delta.y,delta.x);
        float wheel=sin(ray*8.+length(delta)*.71);
        stone+=wheel*vec3(.058,-.014,-.064);
      }
    }
    if(candle) stone=vec3(1.,.92,.52)+.05*sin(elapsed*6.+p.x);
    return stone;
  }
  float castShade(vec3 p, vec3 sun){
    float amount=0.;
    for(int j=0;j<11;j++){
      float stepSize=.31+float(j)*.43+float(j*j)*.184;
      vec3 q=p+stepSize*sun;
      float y=texture2D(heights,(q.xz+vec2(96.,116.))/192.).r*80.;
      amount=max(amount,smoothstep(.09,.79,y-q.y)*(1.-stepSize*.014));
    }
    return amount;
  }
  void main(){
    vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));
    vec2 uv=abs(n.y)>.67?vPos.xz:vec2(abs(n.x)>.735?vPos.z:vPos.x,vPos.y);
    bool plaza = vPos.y<0.;
    bool interior=vPos.z< -6.01 && vPos.z> -65.58 && vPos.y>.02 &&
      vPos.y<24.36 && abs(vPos.x)<(vPos.y>12.?6.42:12.31);
    bool river=vPigment.r<.01 && vPigment.b>.021;
    vec3 source = vPigment;
    vec3 sun=blendHour(vec3(-2.4,.63,1.),vec3(-.62,1.14,1.),vec3(1.72,.58,1.),vec3(2.24,.19,1.));
    float lit=max(0.,dot(n,normalize(sun)));
    float shadow=0.;
    if(vPos.z<4. && vPos.z>=0. && !plaza && abs(vPos.x)<26.){
      for(int j=0;j<9;j++){
        float t=float(j)*.078+.14;
        t+=.022*float(j*j);
        vec2 p=(vPos.xy+vec2(32.,1.)+sun.xy*t)/64.;
        float d=texture2D(relief,p).r*5.-vPos.z-t;
        shadow=max(shadow,smoothstep(.02,.27,d)*(1.-t*.136));
      }
      vec2 q=vec2(abs(vPos.x),vPos.y);
      float vault=max(1.-smoothstep(.84,1.07,length(q/vec2(4.11,10.74))),
                      1.-smoothstep(.84,1.07,length((q-vec2(10.35,0.))/vec2(2.86,7.9))));
      shadow=max(shadow,vault*.94*(1.-smoothstep(.27,1.56,vPos.z)));
    } else if(!plaza && vPos.z>4.){
      // The shopfronts receive warmth reflected from the square.
      lit=max(lit,.24+.12*noise(uv*.56));
      if(source.r>.97 && source.b<.5) lit+=.52;
      if(source.g>source.b && source.b<.48){
        lit=max(lit,.52);
      }
    }
    if(plaza){
      uv=vPos.xz;
      vec2 blocks=uv*vec2(1.47,2.46)+.052*noise(uv*4.);
      blocks.x+=floor(blocks.y)*.5;
      vec2 mortar=abs(fract(blocks)-.5);
      float joint=smoothstep(.418,.504,max(mortar.x,mortar.y));
      float block=hash(floor(blocks));
      source=mix(vec3(.684,.601,.666),vec3(.97,.91,.81),block)*(.996-joint*.28);
      lit+=.19*(fract(blocks.y)-.5)*joint;
      if(abs(uv.x)<85. && abs(uv.y+20.)<85.) {
        shadow=castShade(vPos,sun);
        float d=uv.y>0. ? min(29.-abs(uv.x),min(52.-uv.y,uv.y-3.)):min(35.-abs(uv.x),uv.y+94.);
        shadow=max(shadow,.44*(1.-smoothstep(0.,4.,d)));
      }
      float field=smoothstep(126.,189.,max(abs(uv.x),abs(uv.y+14.)));
      source=mix(source,vec3(.48,.74,.61),field);
    } else if(!interior && vPos.z< -8. && abs(n.y)>.51 && vPos.y<33. && abs(vPos.x)<27. && vPos.z> -86.) {
      shadow=castShade(vPos,sun);
    } else if(vPos.z<0. && vPos.z> -6.2 && abs(vPos.x)<3.34 && vPos.y<7.14){
      shadow=.8;
    }
    // Pitted limestone and shallow chisel marks, fixed in world space.
    if(!plaza && source.r>.62 && abs(n.y)<.7) {
      vec2 coursing=uv*vec2(1.037,2.75);
      coursing.x+=floor(coursing.y)*.5;
      vec2 gap=abs(fract(coursing)-.5);
      float seam=smoothstep(.462,.505,max(gap.x,gap.y));
      source*=.938+.113*hash(floor(coursing))-.109*seam;
      lit-=seam*.026;
    }
    float grain=noise(uv*vec2(5.,2.)+noise(uv*12.))-.5;
    float wash=noise(uv*.38+grain*.21)-.5;
    float fleck=noise(uv*vec2(3.1,5.9)+vec2(uv.y,uv.x)*1.3)-.5;
    vec3 key=blendHour(vec3(.99,.79,.8),vec3(1.1,1.02,.86),vec3(1.03,.765,.48),vec3(1.02,.518,.475));
    vec3 fill=blendHour(vec3(.555,.534,.83),vec3(.575,.553,.776),vec3(.61,.486,.74),vec3(.53,.342,.649));
    float amount=smoothstep(.02,.69,lit+.1*wash+.075*grain+.045*fleck);
    amount*=1.-.91*min(1.,shadow);
    vec3 dark=fill*(.45+.53*source);
    dark*=.84+.12*n.y+.115*lit;
    vec3 bright=key*mix(pow(source,vec3(1.12)),vec3(1.),.15);
    vec3 color=mix(dark,bright,amount);
    if(vPos.z<2.8 && vPos.z>.016 && abs(vPos.x)<5.4 && vPos.y<6.6) {
      float shade=smoothstep(.33,.99,abs(vPos.x)*.15);
      color*=1.-shade*.067;
    }
    if(vPigment.g>vPigment.r*1.25 && vPigment.g>vPigment.b*1.14 && vPos.z>3.){
      vec2 leaves=vPos.xy+vec2(.65,.54)*vPos.z;
      float flecks=noise(leaves*vec2(11.,19.)+3.*noise(leaves*3.));
      float dapple=noise(leaves*vec2(2.,4.))*.36+flecks*.51+lit*.19;
      color=mix(vec3(.141,.289,.288),vec3(.847,.827,.342),smoothstep(.17,.93,dapple));
      color+=vec3(-.054,.07,.027)*(1.-lit);
    }
    if(interior) color=navePaint(vPos,n,sun,dark,key,source);
    if(river)color=mix(vec3(.28,.59,.76),haze(),.48*noise(uv*vec2(.25,2.1)+elapsed*.13));
    float bark=noise(vec2(uv.x*37.,uv.y*9.)+noise(uv*4.))-.5;
    color+=bark*vec3(.151,.117,.095)*(1.-smoothstep(8.,41.,distance(cameraPosition,vPos)));
    color+=wash*vec3(.145,.079,-.046)+grain*vec3(.16,.18,.16)+fleck*vec3(.11,.058,-.035);
    float dist=distance(vPos,cameraPosition);
    float fog=mix(.0048,.0011,smoothstep(0.,1.,day))*(interior?.56:1.);
    float veil=1.-exp(-dist*fog);
    float farFog=smoothstep(75.,221.,dist);
    color=mix(color,haze(),max(veil,farFog));
    gl_FragColor=vec4(pow(max(vec3(.045),color),vec3(2.18)),1.);
    #include <colorspace_fragment>
  }
`



