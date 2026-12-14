import * as T from '../vendor/three.module.js'
const vertexShader=`varying vec2 coord;
void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`
function pass(text,uniforms){
  return new T.ShaderMaterial({vertexShader,fragmentShader:'varying vec2 coord;\n'+text,uniforms,depthWrite:false,depthTest:false})
}
export function pipeline(r,cam,u){
  const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:4})
  const blurA=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false}),blurB=blurA.clone()
  const screen=new T.Mesh(new T.PlaneGeometry(2,2))
  screen.frustumCulled=false
  const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const blur=pass(`
    uniform sampler2D inputMap;uniform vec2 stepXY;uniform float cut;
    vec3 pixel(vec2 p){
      vec3 c=min(texture2D(inputMap,p).rgb,vec3(9.));
      return c*smoothstep(cut-.48,cut+.6,max(max(c.r,c.g),c.b));
    }
    void main(){
      vec3 c=pixel(coord)*.227027;
      for(int i=1;i<3;i++){
        float f=i==1?1.384615:3.230769;
        vec2 v=stepXY*f;
        c+=(pixel(coord+v)+pixel(coord-v))*(i==1?.316216:.07027);
      }
      gl_FragColor=vec4(c,1.);
    }`,{inputMap:{value:null},stepXY:{value:new T.Vector2()},cut:{value:1}})
  const final=pass(`
    uniform sampler2D frame,bloom,distances;
    uniform mat4 eye,invProjection;
    uniform float uHaze,uDay,uExposure;
    uniform vec3 uTint;
    // Integrate a tapered luminous shaft along the visible portion of the eye ray.
    float beam(vec3 p,vec3 d,float len,vec3 origin,vec3 axis,float radius){
      vec3 rel=p-origin;
      float a=dot(d,axis), b=dot(rel,axis);
      float k=max(.015,1.-a*a);
      float t=clamp((a*b-dot(rel,d))/k,0.,len);
      float h=clamp(b+a*t,0.,12.);
      vec3 q=rel+d*t-axis*h;
      float w=radius+h*(.02+.052*radius);
      float v=dot(q,q)/(w*w);
      float edge=smoothstep(0.,.9,h)*(1.-smoothstep(6.,11.4,h))*smoothstep(0.,w*1.7,t);
      float stripe=.68+.32*cos(16.*q.z+q.y*6.);
      return stripe*exp(-v*1.9)*edge*radius/(w*sqrt(k))*(.5+.5*smoothstep(0.,w,len-t));
    }
    vec3 viewAt(vec2 uv){
      vec4 a=invProjection*vec4(uv*2.-1.,texture2D(distances,uv).r*2.-1.,1.);
      return a.xyz/a.w;
    }
    // Paired depth samples estimate contact shading in the ornament and the bench feet.
    float occlusion(vec2 uv,vec3 v){
      vec3 n=normalize(cross(dFdx(v),dFdy(v)));
      vec2 r=min(vec2(.039),vec2(.111)/vec2(invProjection[0].x,invProjection[1].y)/max(.5,-v.z));
      float sum=0.;
      vec2 dir=vec2(1.,0.);
      for(int i=0;i<6;i++){
        vec2 stepXY=dir*r*(.13+.149*float(i));
        for(int j=0;j<2;j++){
          vec3 delta=viewAt(uv+stepXY)-v;
          float d2=dot(delta,delta);
          float proj=dot(n,delta)-.002;
          sum+=max(proj*inversesqrt(.00001+d2)-.09,0.)/(1.+d2*21.);
          stepXY=-stepXY;
        }
        dir=mat2(.362,.932,-.932,.362)*dir;
      }
      return max(.48,1.-sum*.157);
    }
    vec3 film(vec3 x){
      x=max(x-.001,vec3(0.));
      return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
    }
    void main(){
      vec2 uv=coord;
      vec3 c=texture2D(frame,uv).rgb;
      vec4 loc=invProjection*vec4(uv*2.-1.,texture2D(distances,uv).r*2.-1.,1.);
      vec3 viewPos=loc.xyz/loc.w; c*=occlusion(uv,viewPos); vec3 end=mat3(eye)*viewPos;
      float L=length(end);vec3 ray=end/L, p=eye[3].xyz;
      vec3 A=normalize(vec3(-.86,-1.,.47)),B=normalize(vec3(.79,-1.,.31));
      float v=0.;
      for(int i=0;i<4;i++){
        float z=float(i)*4.-6.;
        v+=beam(p,ray,L,vec3(3.92,6.42,z),A,.63)*(i==0||i==2?1.:.55);
        v+=beam(p,ray,L,vec3(3.92,6.33,z-.49),A,.149)*.53;
        v+=beam(p,ray,L,vec3(3.92,6.67,z+.07),A,.192)*.41;
        v+=beam(p,ray,L,vec3(-3.92,6.17,z),B,.598)*.29;
      }
      vec3 O=vec3(0.,6.998,-9.12);
      vec3 rel=O-p;
      float t=clamp(dot(rel,ray),0.,L);
      float R=length(rel-ray*t);
      vec3 haze=uTint*(v*.115*uHaze+(.025+.167*uDay)*exp(-R*1.12));
      c+=haze+texture2D(bloom,uv).rgb*.088;
      c=mix(c,vec3(.125,.105,.103)*(.28+.72*uDay),1.-exp(-L*.0021));
      c=film(c*uExposure*.84);
      c=c*vec3(.96,.965,1.02)+vec3(.002,.003,.005)*(1.-smoothstep(.01,.18,c.r));
      c*=1.-smoothstep(.12,.77,length(uv-.5))*.253;
      c=pow(c,vec3(.454545));
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      gl_FragColor=vec4(c+(noise-.5)/225.,1.);
    }`,{...u,frame:{value:target.texture},bloom:{value:blurB.texture},distances:{value:target.depthTexture},eye:{value:cam.matrixWorld},invProjection:{value:cam.projectionMatrixInverse}})
  let w,h
  function resize(width,height){
    w=Math.floor(width);h=Math.floor(height);r.setSize(w,h,false)
    target.samples=w*h>3000000?2:4
    target.setSize(w,h)
    blurA.setSize(Math.ceil(w/4),Math.ceil(h/4));blurB.setSize(blurA.width,blurA.height)
  }
  function draw(scene){
    r.setRenderTarget(target);r.render(scene,cam)
    screen.material=blur
    const b=blur.uniforms
    for(let i=0;i<4;i++){
      let hor=i%2===0
      b.inputMap.value=i===0?target.texture:hor?blurB.texture:blurA.texture
      b.cut.value=i===0?1.29:-1.
      let size=i>1?11.:3.1
      b.stepXY.value.set(hor?size/w:0,hor?0:size/h)
      r.setRenderTarget(hor?blurA:blurB);r.render(screen,ortho)
    }
    screen.material=final;r.setRenderTarget(null);r.render(screen,ortho)
  }
  return {draw,resize}
}
