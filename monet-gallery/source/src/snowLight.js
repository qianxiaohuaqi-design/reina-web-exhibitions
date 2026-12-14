import * as T from 'three'

const noise=/* glsl */`
  uniform float time, day;
  uniform vec3 sunrise, air, high, shade, sunlight, sun;
  float hash(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float cloud(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
`
// All receivers share an orthographic view of the sun. It only needs a new
// depth image as the hour changes. No global renderer shadow state is touched.
export function winterLight(scene){
  const light=new T.OrthographicCamera(-23,23,23,-23,.1,99)
  const depth=new T.WebGLRenderTarget(1536,1536)
  depth.depthTexture=new T.DepthTexture(1536,1536,T.UnsignedIntType)
  const proxy=new T.Scene(), depthInk=new T.MeshDepthMaterial({side:T.DoubleSide})
  const values={time:{value:0},day:{value:0},sun:{value:new T.Vector3()},
    shadowView:{value:new T.Matrix4()},occluders:{value:depth.depthTexture}}
  const keys=['sunrise','air','high','shade','sunlight']
  const palette=[
    [0xffe4ac,0xf4cebe,0x899bca,0x637ab9,0xffe1b1],
    [0xffffe2,0xf4f4ec,0x659ad5,0x527eca,0xfff8e7],
    [0xffc476,0xf1a29b,0x7a81c1,0x655caa,0xffba83],
    [0xf9a385,0xb784a2,0x344480,0x514995,0xc68db1]
  ].map(stage=>stage.map(hex=>new T.Color(hex)))
  keys.forEach(key=>values[key]={value:new T.Color()})
  let rendered=-1
  function update(t,day){
    values.time.value=t
    values.day.value=day
    const i=Math.min(2,Math.floor(day)),f=day-i
    keys.forEach((key,j)=>values[key].value.copy(palette[i][j]).lerp(palette[i+1][j],f))
    const x=[-1.06,-.11,1.14,1.4],y=[.21,1.46,.345,.205]
    values.sun.value.set(T.MathUtils.lerp(x[i],x[i+1],f),T.MathUtils.lerp(y[i],y[i+1],f),-1).normalize()
  }
  function shadow(renderer) {
    if(rendered===values.day.value)return
    rendered=values.day.value
    light.position.copy(values.sun.value).multiplyScalar(42)
    light.lookAt(0,0,0)
    light.updateMatrixWorld()
    values.shadowView.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
    const old=renderer.getRenderTarget()
    try {
      renderer.setRenderTarget(depth)
      renderer.render(proxy,light)
    } finally { renderer.setRenderTarget(old) }
  }
  const sky=new T.Mesh(new T.SphereGeometry(95,32,20),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,uniforms:values,
    vertexShader:`varying vec3 direction;
    void main(){
      direction=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
      gl_Position.z=gl_Position.w*.999998;
    }`,
    fragmentShader:noise+/* glsl */`
    varying vec3 direction;
    void main(){
      vec3 d=normalize(direction);
      vec2 p=d.xz/max(.19,d.y+.24)*2.5;
      p.x+=time*.011;
      float cl=cloud(p)*.68+cloud(p*3.7)*.23+cloud(p*11.)*.09;
      float halo=pow(max(.0,dot(d,sun)),7.);
      vec3 c=mix(air,high,smoothstep(-.11,.78,d.y));
      c=mix(c,mix(sunrise,air,.6),smoothstep(.39,.75,cl)*.67);
      c+=sunrise*(halo*.42+.17*exp(-max(.0,d.y)*7.));
      c+=vec3(.17,.13,.12)*pow(max(.0,dot(d,sun)),245.);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`
  }))
  sky.frustumCulled=false
  sky.name='Ciel · winter light'
  scene.add(sky)
  const material=new T.ShaderMaterial({
    uniforms:values,vertexColors:true,side:T.DoubleSide,
    vertexShader:`
      attribute float surface;
      varying float kind;
      varying vec3 world,body,normalW;
      void main(){
        vec4 result=modelMatrix*vec4(position,1.);
        world=result.xyz;
        normalW=mat3(modelMatrix)*normal;
        body=color;
        kind=surface;
        gl_Position=projectionMatrix*viewMatrix*result;
      }`,
    fragmentShader:noise+/* glsl */`
      varying vec3 world,body,normalW;
      varying float kind;
      uniform mat4 shadowView;
      uniform sampler2D occluders;
      float shadow(vec3 w,vec3 n){
        vec3 uv=(shadowView*vec4(w+n*.025+sun*.023,1.)).xyz*.5+.5;
        if(max(abs(uv.x-.5),abs(uv.y-.5))>.495)return 0.;
        float k=0.;
        vec2 dir=vec2(.00052,.00023);
        for(int i=0;i<7;i++){
          k+=step(textureLod(occluders,uv.xy+dir,0.).x,uv.z-.00026);
          dir=mat2(.6428,.766,-.766,.6428)*dir;
        }
        return k/7.;
      }
      void main(){
        vec3 n=normalize(normalW);
        float dist=length(cameraPosition-world);
        float key=clamp(.26+dot(n,sun)*.88,.0,1.);
        vec2 p=world.xz;
        vec2 grain=world.xy+world.z*vec2(.71,-.3);
        float dry=cloud((abs(n.y)>.6?p:grain)*39.);
        float bodyShadow=kind>2.5?0.:shadow(world,n);
        vec3 col;
        if(kind<1.5){
          float h=cloud(p*1.3+.17*dry);
          float fleck=cloud(p*vec2(8.,24.)+h);
          float ridge=cloud(p*vec2(29.,71.)+.42*fleck);
          float cool=clamp(.49-.58*n.y+.3*(.56-key)+1.07*bodyShadow+.22*(.5-h),0.,1.);
          if(kind>.5)cool=.79*cool+.04;
          vec3 c=mix(sunlight,mix(shade,high,.16),cool);
          if(kind<.5){
            // A slender double line of footsteps from the gate, including
            // displaced snow at each edge of the depression.
            float k=floor((p.y+.1)*2.);
            vec2 q=vec2(p.x+2.48-.15*sin(k*1.1)-.034*k,fract((p.y+.1)*2.)-.51);
            float edge=length(q*vec2(12.4,3.8))+.22*(dry-.5);
            float track=1.-smoothstep(.54,1.19,edge);
            float pock=1.-smoothstep(.0,.26,abs(edge-.96));
            c=mix(c,shade,(track*.57)*(1.-smoothstep(11.,15.,abs(p.y))));
            c+=sunlight*pock*.074;
            float band=1.-smoothstep(.06,.29,abs(abs(p.x-6.76-sin(p.y*.42)*.5)-.63));
            c=mix(c,shade,band*.32*smoothstep(1.4,4.5,p.y));
            c*=1.-.26*(1.-smoothstep(.31,.96,abs(p.y)))*(1.-smoothstep(7.43,8.3,abs(p.x)));
          }
          float sparkle=pow(dry,11.)*max(0.,sin(world.x*8.+world.z*21.+time));
          col=c*body*(.778+.16*h+.155*fleck+.128*ridge)+sparkle*.17;
        } else if(kind<2.5) {
          float bark=cloud(vec2(world.x+world.z,world.y*.126)*34.+dry*.65);
          float chip=cloud(grain*17.+bark*.52);
          col=body*mix(shade*.85+vec3(.32,.32,.45),sunlight*1.1,key*(1.-bodyShadow*.81));
          col*=.73+.39*bark+.21*chip;
          col+=vec3(.036,.032,.029)*smoothstep(.64,.88,bark);
        } else if(kind<3.5) {
          col=body*(.76+.55*key+.1*(dry-.5));
        } else {
          col=mix(body,vec3(1.,.526,.122),smoothstep(1.6,2.96,day)*.9);
        }
        float haze=1.-exp(-.00234*pow(max(.0,dist-5.2),1.91));
        col=mix(col,mix(air,high,.29),haze*.94);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  })
  function add(geometry,name,role='cast'){
    const mesh=new T.Mesh(geometry,material)
    mesh.name=name
    if(role==='cast')proxy.add(new T.Mesh(geometry,depthInk))
    if(role==='ground')mesh.onBeforeRender=shadow
    scene.add(mesh)
    return mesh
  }
  update(0,.22)
  return {add,update,uniforms:values}
}

