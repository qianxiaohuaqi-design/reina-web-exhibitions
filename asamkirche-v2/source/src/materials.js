import * as T from 'three'

export function materials() {
  const loader=new T.TextureLoader()
  function texture(name,color=false,repeat=1,repeatY=repeat){
    const promise=new Promise((resolve,reject)=>{
      loader.load(globalThis.asamFiles?.[name+'.jpg'] ?? './'+name+'.jpg',resolve,undefined,()=>reject(Error('纹理加载失败 '+name)))
    })
    return promise.then(t=>{
      if(color)t.colorSpace=T.SRGBColorSpace
      t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeatY);t.anisotropy=4
      return t
    })
  }
  const maps={}
  const jobs=[]
  function add(k,p){jobs.push(p.then(t=>maps[k]=t))}
  for(const name of ['pearl','rosso','verde','walnut','gilt','patina','rough','pavement','cut']){
    const floor=name==='pavement'||name==='cut'
    add(name,texture('stone/'+name,!['patina','rough','cut'].includes(name),floor?3:1,floor?7.5:1))
  }
  for(const key of ['panel','frieze'])for(const chan of ['color','normal','orm']){
    add(key+chan,texture('relief/'+key+'-'+chan,chan==='color'))
  }
  for(const label of ['ceiling','painting1','painting2','painting3','painting4'])add(label,texture('art/'+label,true))
  return Promise.all(jobs).then(()=>create(maps))
}

function create(t){
  const m={}
  const shared=m.atmosphere={flamePower:{value:1},skyPower:{value:1},mirrorMap:{value:null},viewport:{value:new T.Vector2()}}
  function pbr(name,params,occluder=false){
    const mat=new T.MeshStandardMaterial({side:T.DoubleSide,...params})
    mat.userData.occluder=occluder
    mat.name=name
    mat.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,shared)
      shader.vertexShader='varying vec3 room;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',`
        #include <worldpos_vertex>
        vec4 localRoom=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          localRoom=instanceMatrix * localRoom;
        #endif
        room=(modelMatrix*localRoom).xyz;
      `)
      const floor=name==='pavement'
      shader.fragmentShader='varying vec3 room; uniform float flamePower,skyPower; uniform sampler2D mirrorMap; uniform vec2 viewport;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        // Occlusion under the galleries, indirect light from above and nearby candle banks.
        vec3 q=vec3(abs(room.x),room.y,room.z);
        float perimeter=smoothstep(2.35,4.2,q.x);
        float recess=exp(-abs(q.y-4.92)*2.)+.75*exp(-abs(q.y-10.61)*2.);
        float dim=mix(.34+.156*skyPower,.99,smoothstep(1.0,10.7,q.y));
        dim*=1.-.52*recess*perimeter;
        float cZ=mod(q.z,4.4)-2.2;
        vec3 wallFire=vec3(q.x-3.55,q.y-2.23,cZ);
        vec3 altarFire=vec3(q.x-1.4,q.y-2.16,q.z+7.64);
        float incense=.18/(.09+dot(wallFire,wallFire))+.5/(.24+dot(altarFire,altarFire));
        float pool=exp(-.66*abs(q.z+8.6)-.34*abs(q.y-8.1));
        outgoingLight*=dim*mix(vec3(.828,.93,1.1),vec3(1.),smoothstep(2.,8.,q.y));
        if(q.y<1.05)outgoingLight*=mix(.5+.268*skyPower,1.,smoothstep(0.,.55,q.y));
        float lambert=clamp(dot(normal, normalize(vViewPosition)),0.,1.)*.75+.25;
        outgoingLight+=diffuseColor.rgb*(1.-.913*metalnessFactor)*lambert*(vec3(1.,.38,.105)*incense*flamePower*.64+pool*skyPower*vec3(.38,.232,.12));
        ${floor?`
        vec2 uvFloor=gl_FragCoord.xy/viewport;
        vec2 warp=normal.xy*.009;
        vec3 reflectance=textureLod(mirrorMap,vec2(uvFloor.x,1.-uvFloor.y)+warp,1.8+roughnessFactor*1.7).rgb;
        float grazing=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);
        outgoingLight=mix(outgoingLight,reflectance,.058+.185*grazing);
        float banks=smoothstep(.78,1.17,q.x)*(1.-smoothstep(2.52,3.04,q.x))*smoothstep(-4.3,-3.68,q.z)*(1.-smoothstep(5.82,6.45,q.z));
        outgoingLight*=1.-.82*banks-.16*perimeter;
        `:''}
        #include <opaque_fragment>
      `)
    }
    mat.customProgramCacheKey=()=>name==='pavement'?'nave-floor':'nave-surface'
    m[name]=mat;return mat
  }
  function basic(name,color,map=null){
    const mat=new T.MeshBasicMaterial({color,map,side:T.DoubleSide})
    mat.name=name;m[name]=mat;return mat
  }
  const patina={bumpMap:t.patina,bumpScale:.035,roughnessMap:t.rough}
  pbr('gold',{...patina,map:t.gilt,color:0xe2d8cb,metalness:.945,roughness:.37})
  pbr('bright',{...patina,color:0xffdb94,metalness:.952,roughness:.305})
  pbr('bronze',{...patina,map:t.gilt,color:0x9e7660,metalness:.82,roughness:.59})
  pbr('silver',{...patina,color:0xb1b2b6,metalness:.87,roughness:.43})
  pbr('red',{...patina,map:t.rosso,roughness:.48,metalness:.095},true)
  pbr('slate',{...patina,map:t.verde,roughness:.51,metalness:.12},true)
  pbr('cream',{...patina,map:t.pearl,roughness:.64},true)
  pbr('plaster',{...patina,color:0xdbc6a4,roughness:.92})
  pbr('wood',{map:t.walnut,color:0xd8b89b,bumpMap:t.walnut,bumpScale:.004,roughness:.4,roughnessMap:t.rough},true)
  pbr('edge',{map:t.walnut,roughness:.31,roughnessMap:t.rough},true)
  pbr('ebony',{color:0x221619,roughness:.46})
  pbr('silk',{color:0x791127,bumpMap:t.patina,bumpScale:.003,roughness:.48,metalness:.18})
  pbr('wax',{color:0xffdfad,roughness:.68,emissive:0x532000})
  pbr('pavement',{map:t.pavement,bumpMap:t.cut,bumpScale:.027,roughness:.31,metalness:.08})
  for(const k of ['panel','frieze'])pbr(k,{map:t[k+'color'],normalMap:t[k+'normal'],metalnessMap:t[k+'orm'],roughnessMap:t[k+'orm'],metalness:1,roughness:1})
  for(let i=1;i<=4;i++){
    const map=t['painting'+i]
    pbr('painting'+i,{map,emissiveMap:map,emissive:0x4c453d,roughness:1})
  }
  basic('ceiling',0xffffff,t.ceiling)
  basic('glass',0xffdfa5)
  basic('sun',0xffe2ac)
  const flame=basic('fire',0xffc050)
  // Each candle has its own phase. Pin the bottom at the wick, move the tip.
  shared.clock={value:0}
  flame.customProgramCacheKey=()=>'wick'
  flame.onBeforeCompile=shader=>{
    shader.uniforms.flameTime=shared.clock
    shader.vertexShader='uniform float flameTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        float phase=dot(instanceMatrix[3].xyz,vec3(14.,3.8,12.3));
        float tip=clamp(position.y*.5+.5,0.,1.);
        transformed.xz*=1.19-.77*tip;
        transformed.x+=tip*tip*.52*sin(phase+flameTime*7.7);
        transformed.y+=tip*(.19+.21*sin(flameTime*11.7+phase)+.097*cos(flameTime*6.36-phase));
      #endif
    `)
  }
  basic('inner',0xffefae)
  return m
}

// A virtual nave with cool rooflights, amber niches and a luminous clerestory for the gilding.
export function environment(renderer,scene){
  const room=new T.Scene()
  room.background=new T.Color(0x231511)
  function card(x,y,z,w,h,color,energy){
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(energy)}))
    o.position.set(x,y,z);o.lookAt(0,0,0);room.add(o)
  }
  card(0,6,0,9,16,0xfff8e2,.695)
  card(0,-5,0,7,16,0xb27454,.128)
  for(const s of [-1,1]){
    card(0,2,9*s,3,7,0xffefd1,2.41)
    for(let i=-2;i<=2;i++){
      card(s*4,2,i*3,.7,3.55,0xfff5ea,i%2===0?4.75:1.26)
      card(s*3,-1,i*3,.23,2.5,0xffca87,3.87)
    }
  }
  const pmrem=new T.PMREMGenerator(renderer)
  scene.environment=pmrem.fromScene(room,.025,.05,40).texture
  pmrem.dispose();room.children.forEach(o=>{o.geometry.dispose();o.material.dispose()})
}

