import * as T from 'three'
import {random} from './lazareIron.js'
import {arrival} from './lazareTrain.js'

// The palette is mixed as paint in display space. Only the last step
// converts back to linear values for the shared impasto renderer.
const air=`
  uniform float day,t;
  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.173,.287,.124));
    q+=dot(q,q.zxy+17.13);
    return fract((q.x+q.y)*q.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  vec3 hour(vec3 x,vec3 y,vec3 z,vec3 w){
    return mix(mix(mix(x,y,smoothstep(0.,1.,day)),z,smoothstep(1.,2.,day)),w,smoothstep(2.,3.,day));
  }
  vec3 pearl(){
    return hour(vec3(.886,.811,.897),vec3(1.,.891,.711),vec3(1.,.709,.465),vec3(.681,.528,.747));
  }
  vec3 blue(){
    return hour(vec3(.472,.54,.783),vec3(.304,.588,.857),vec3(.421,.47,.771),vec3(.19,.217,.464));
  }
  vec3 cold(){
    return hour(vec3(.436,.418,.676),vec3(.364,.424,.638),vec3(.397,.365,.622),vec3(.314,.286,.533));
  }
  vec3 source(){
    return hour(vec3(1.,.823,.74),vec3(1.09,1.032,.887),vec3(1.17,.725,.409),vec3(.834,.413,.394));
  }
  vec3 sun(){
    return hour(vec3(-1.12,.461,-.81),vec3(-.31,.903,-.91),vec3(.8,.432,-.98),vec3(1.34,.12,-1.));
  }
  vec3 linearPaint(vec3 rgb){return pow(max(vec3(.02),rgb),vec3(2.2));}
`
const pigment=`
  ${air}
  uniform vec2 front;
  varying vec3 P,L;
  varying vec4 colorant;
  float grid(float q,float w){
    return 1.-smoothstep(w,w*2.17,abs(fract(q+.5)-.5));
  }
  // Analytic ironwork shadows. The roof's ridge rises to 17.66 m.
  float shade(vec3 p,vec3 s){
    float h=max(.0,(17.7-p.y)/s.y);
    h=max(0.,(17.7-p.y-.437*abs(p.x+h*s.x))/s.y);
    vec2 q=p.xz+h*s.xz;
    if(abs(q.x)>17.21 || q.y< -23. || q.y>33.)return 0.;
    float rafters=grid((q.y+23.)/8.,.032);
    float bracing=grid((q.y+23.)/1.6,.065);
    float bars=grid((abs(q.x)-1.3)/1.32,.077)*.41;
    float slab=smoothstep(10.9,12.4,abs(q.x));
    float trace=grid((abs(q.x)-.6)/8.+(q.y+23.)/8.,.021);
    return clamp(.132+.71*rafters+.466*bracing+bars+.24*trace+.73*slab,0.,1.);
  }
  float railway(vec3 p,vec3 s,float x,float z){
    float q=p.x-x;
    float contact=1.-smoothstep(.98,2.29,abs(q));
    float castTime=clamp(q/(s.x>.0?min(-.01,-s.x):max(.01,-s.x)),0.,3.38/s.y);
    float overlap=1.-smoothstep(1.14,1.93,abs(q+s.x*castTime));
    return max(overlap*.66,contact)*(1.-smoothstep(z+.24,z+1.,p.z+castTime*s.z));
  }
  void main(){
    int kind=int(colorant.a*255.+.5);
    vec3 c=colorant.rgb;
    vec3 v=normalize(cameraPosition-P),s=sun(),light=normalize(s);
    vec3 n=normalize(cross(dFdx(P),dFdy(P)));
    vec2 uv=abs(n.y)>.59?L.xz:abs(n.z)>.709?L.xy:L.zy;
    float d=distance(P,cameraPosition);
    float mottling=noise(uv*2.17+noise(uv*7.24))-.5;
    float dry=noise(uv*vec2(14.,4.3)+2.*mottling)-.5;
    float smudge=noise(uv*vec2(.863,.44)+.37*mottling)-.5;
    float occ=0., pool=0.;
    float N=dot(n,light);
    vec3 sunlit=source(), haze=pearl(), shadeBlue=cold();
    float canopy=1.-smoothstep(16.4,18.7,P.y+.436*abs(P.x));
    bool hall=P.z> -23. && P.z<34. && abs(P.x)<19.;
    if(hall&&kind!=2&&P.y<9.4) occ=shade(P,s);
    if(kind==4){
      vec2 p=uv*vec2(1.15,1.61)+.016*dry;
      p.x+=floor(p.y)*.5;
      float joint=max(grid(p.x,.007),grid(p.y,.013));
      c=mix(vec3(.638,.56,.602),vec3(.886,.797,.702),hash(floor(p)))*(.976-.217*joint);
      pool=clamp(.38+smudge*.862+dry*.493,0.,.81);
      float edge=abs(P.x-.52);
      if(edge>2.021&&edge<2.442)c+=vec3(.106,.111,.091);
    } else if(kind==5){
      float ballast=hash(floor(uv*14.+noise(uv*9.)));
      c=mix(vec3(.336,.312,.429),vec3(.656,.491,.474),.36*ballast+.54*(mottling+.5));
      pool=clamp(.54+smudge+dry*.31,0.,.88);
    } else if(kind==9){
      float grain=noise(uv*vec2(3.71,42.)+.7*mottling);
      c*=.84+.27*grain;
    } else if(kind==0){
      vec2 blocks=uv*vec2(.93,2.61);
      blocks.x+=floor(blocks.y)*.5;
      c*=.925+.114*hash(floor(blocks))-.069*max(grid(blocks.x,.026),grid(blocks.y,.042));
    }
    if(P.y<.76){
      float a=max(railway(P,s,-4.08,front.x),railway(P,s,5.07,front.y));
      a=max(a,max(railway(P,s,-8.61,15.3),railway(P,s,9.41,16.2)));
      occ=min(1.,occ+a);
    }
    vec3 reflected=mix(shadeBlue,blue(),.44+.32*n.y);
    vec3 dark=c*(.39+.096*n.y)+reflected*(.336+c*.21);
    vec3 warm=c*sunlit+sunlit*.111;
    float key=smoothstep(-.23,.88,N+.104*mottling)*(1.-.86*occ);
    vec3 col=mix(dark,warm,key);
    float rim=pow(1.-clamp(dot(n,v),0.,1.),2.3);
    if(kind==1||kind==6) {
      vec3 halfLight=normalize(light+v);
      float glint=pow(max(0.,dot(n,halfLight)),13.);
      col+=.127*rim*haze+.26*glint*sunlit;
      col+=.052*smudge;
      if(kind==6) col=mix(col,c*sunlit+.099,.36)+rim*.098;
    }
    if(kind==4||kind==5) {
      vec2 rfl=P.xz+.19*dry;
      float pools=pool*(.31+.69*smoothstep(.1,.96,1.-abs(v.y)));
      float sheen=.43+.57*noise(rfl*vec2(1.6,6.2));
      col=mix(col,mix(reflected,haze,.44+.29*sheen),pools*.64*sheen);
      col+=mottling*.077;
    }
    if(kind==2){
      float smoke=noise(P.xz*.164+P.y*.11+smudge*.27+vec2(t*.011,0.));
      float stripe=grid((P.z+23.)/1.6,.08)+grid((abs(P.x)-1.3)/1.32,.069);
      col=mix(blue(),haze,.25+.52*smoke);
      col=mix(col,vec3(1.,.976,.981)*sunlit,.273+.145*dry);
      col-=stripe*.084;
      col+=source()*.24*pow(max(0.,dot(-v,light)),12.);
    } else if(kind==3){
      col=mix(vec3(1.,.69,.31),vec3(1.,.941,.707),smoothstep(.73,1.,c.g));
      col+=.045*sin(P.y+t*2.);
    } else if(kind==7) {
      float glint=noise(uv*vec2(3.6,1.47));
      col=mix(col,mix(shadeBlue,haze,.37*glint),.39);
      if(c.r>.75)col=mix(col,vec3(1.,.713,.391),.44+.29*smoothstep(1.,3.,day));
    }
    col+=mottling*vec3(.143,.129,.143)+dry*vec3(.094,.076,.064)+smudge*vec3(.094,.046,-.019);
    float distanceFog=1.-exp(-d*mix(.0107,.0037,smoothstep(0.,1.,day)));
    float nearEnd=1.-smoothstep(-55.,-4.,P.z);
    float lightShaft=smoothstep(.02,.77,dot(-v,light))*nearEnd;
    float bloom=.12*nearEnd+.18*lightShaft;
    float veil=clamp(distanceFog+bloom+smoothstep(96.,177.,d)*.59,.0,.975);
    col=mix(col,mix(haze,blue(),.143+.28*smudge),veil);
    col+=.051*(col-.41);
    gl_FragColor=vec4(linearPaint(col),1.);
    #include <colorspace_fragment>
  }
`

export function daylight(scene){
  const uniforms={t:{value:0},day:{value:1.1},front:{value:new T.Vector2()}}
  const iron=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
    vertexShader:`
      varying vec3 P,L;
      varying vec4 colorant;
      attribute vec4 pigment;
      void main(){
        P=(modelMatrix*vec4(position,1.)).xyz;
        L=position;
        colorant=pigment;
        gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }
    `,fragmentShader:pigment})
  const sky=new T.Mesh(new T.SphereGeometry(210,24,14),new T.ShaderMaterial({
    uniforms,side:T.BackSide,depthWrite:false,
    vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;
      }
    `,
    fragmentShader:`
      ${air}
      varying vec3 dir;
      void main(){
        vec3 v=normalize(dir);
        vec2 p=v.xz/(.31+max(0.,v.y))*vec2(3.14,5.12)-t*.017;
        float v1=noise(p*.86)+.25*noise(2.31*p)+.112*noise(6.1*p);
        vec3 c=mix(pearl(),blue(),smoothstep(.007,.65,v.y));
        c=mix(c,pearl(),smoothstep(.47,1.13,v1)*.71);
        c+=pow(max(0.,dot(v,normalize(sun()))),19.)*.38*source();
        gl_FragColor=vec4(linearPaint(c),1.);
        #include <colorspace_fragment>
      }
    `
  }))
  sky.frustumCulled=false;sky.name='Ciel de Paris'
  scene.add(sky)
  return {iron,uniforms,sky}
}

// World-space steam volumes. Each puff retains the position of the engine
// when it was released. Larger, thinner layers accumulate under the rafters.
export function steam(scene,uniforms){
  const r=random(1677),parts=[]
  for(let e=0;e<2;e++) {
    for(let k=0;k<34;k++) parts.push({engine:e,phase:(k+r()*.7)/34,d:1.4*r(),scale:.69+.45*r(),life:8.14+r()*1.27})
    for(let k=0;k<19;k++) parts.push({engine:e,phase:k/19,d:r()-.5,jet:true,side:k%2?1:-1,scale:.6+r()*.34,life:2.81+r()*.47})
  }
  for(let k=0;k<31;k++)parts.push({mist:true,phase:r(),x:(r()-.5)*32,y:.46+r()*7.4,z:-14-r()*39,d:r(),scale:2.9+r()*4.14})
  const vapor=new T.InstancedMesh(new T.SphereGeometry(1,16,12),new T.ShaderMaterial({
    uniforms,depthWrite:false,transparent:true,
    vertexShader:`
      varying vec3 q,p,tint;
      void main(){
        tint=instanceColor;
        q=position;
        p=(instanceMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,
    fragmentShader:`
      ${air}
      varying vec3 q,p,tint;
      void main(){
        vec3 v=normalize(cameraPosition-p);
        float chord=max(0.,dot(normalize(q),v));
        vec2 a=vec2(p.x+.48*p.z,p.y-.39*p.z)+vec2(-.26,-.53)*t;
        float cloud=noise(a*1.39+noise(a*.63));
        float scud=.69*cloud+.24*noise(a*3.3)+.16*noise(a*6.28);
        float w=clamp(chord*chord*1.13+scud*1.16-.592,0.,1.);
        float alpha=tint.x*w*smoothstep(.0,.38,chord)*smoothstep(.04,.87,distance(cameraPosition,p));
        float top=clamp(.12+.49*q.y+.68*scud+.16*tint.z,0.,1.);
        vec3 c=mix(cold(),mix(pearl(),vec3(1.,.988,.962),.24),top);
        c=mix(c,vec3(.337,.319,.479),tint.y*.62);
        c+=.14*scud*source()+.086*(1.-chord)*pearl();
        gl_FragColor=vec4(linearPaint(c),alpha);
        #include <colorspace_fragment>
      }
    `
  }),parts.length)
  vapor.name='Panaches et nuées';vapor.frustumCulled=false
  scene.add(vapor)
  const m=new T.Matrix4(),color=new T.Color()
  return t=>{
    for(let k=0;k<parts.length;k++){
      const v=parts[k]
      let x,y,z,d,alpha,dark,white
      if(v.mist){
        x=v.x+2.32*Math.sin(.147*t+v.phase*6.28)
        y=v.y+.44*Math.sin(.273*t+v.phase*6.28)
        z=v.z;d=v.scale;alpha=.181;dark=.17;white=.48
        m.makeScale(d*1.67,d*.72,d)
      }else{
        const age=(t/v.life+v.phase)%1, a=age*v.life, e=v.engine
        const origin=e?5.07:-4.08
        z=arrival(t-a,e)
        const fade=1-Math.pow(age,2.48)
        if(v.jet){
          x=origin+(1.08+.921*age+v.d*.43)*v.side
          y=.67+age*.82+.28*v.d
          z-=1.21+age*3.21
          d=v.scale*(.291+age*.91)
          alpha=.462*fade;dark=.08;white=.94
          m.makeScale(d,d*.81,d*1.46)
        }else{
          x=origin+(e?1:-1)*(.793*a)+2.24*age*Math.sin(3.23*a+v.phase*14.)
          y=4.43+(8.1+v.d*1.44)*(1-Math.exp(-a*.302))
          z+=-1.17-1.1*a+age*2.*Math.cos(2.71*a)
          d=v.scale*(.523+age*4.6)
          alpha=.564*fade;dark=.121+.47*(1.-age);white=.42*age
          m.makeScale(d*1.37,d*.94,d*1.53)
        }
      }
      m.setPosition(x,y,z)
      vapor.setMatrixAt(k,m);vapor.setColorAt(k,color.setRGB(alpha,dark,white))
    }
    vapor.instanceMatrix.needsUpdate=true
    vapor.instanceColor.needsUpdate=true
  }
}

