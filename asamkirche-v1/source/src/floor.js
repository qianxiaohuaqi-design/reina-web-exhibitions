import * as T from '../vendor/three.module.js'
import {PI} from './geometry.js'
export function pavement(scene,mat,u) {
  const c=document.createElement('canvas')
  c.width=1536;c.height=3072
  const ctx=c.getContext('2d'), scale=192
  ctx.fillStyle='#30241e';ctx.fillRect(0,0,c.width,c.height)
  ctx.translate(c.width/2,c.height/2)
  ctx.scale(scale,scale)
  ctx.save();ctx.rotate(PI/4)
  let seed=1923
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  function tile(x,y,w,h,a,mul){
    let img=a.map.image
    ctx.save();ctx.translate(x,y)
    ctx.drawImage(img,rand()*300,rand()*300,img.width*.73,img.height*.73,.004,.004,w-.008,h-.008)
    ctx.fillStyle='rgba(15,12,10,'+(1-mul)+')';ctx.fillRect(.004,.004,w-.008,h-.008)
    ctx.strokeStyle='rgba(240,228,198,.31)';ctx.lineWidth=.0035;ctx.strokeRect(.005,.005,w-.01,h-.01)
    ctx.restore()
  }
  for(let i=-14;i<=14;i++)for(let j=-14;j<=14;j++){
    let white=(i+j)%2!==0
    tile(i*.7,j*.7,.7,.7,mat.pearl,(white?.745:.221)+rand()*.079)
  }
  ctx.restore()
  for(const side of [-1,1]){
    for(let k=-8;k<8;k++)tile(side*.773-.112,k,.224,1,mat.rosso,.88)
    for(const [x,a,w] of [[.652,'#342621',.044],[.674,'#d5ae68',.011],[.859,'#d5ae68',.012],[.883,'#372721',.04]]){
      ctx.fillStyle=a;ctx.fillRect(side*x-w/2,-8,w,16)
    }
    for(let k=-16;k<16;k++){
      ctx.save();ctx.translate(side*.767,k*.5);ctx.rotate(PI/4)
      ctx.fillStyle='#cfb175';ctx.fillRect(-.053,-.053,.106,.106)
      ctx.fillStyle='#33261f';ctx.fillRect(-.035,-.035,.07,.07)
      ctx.restore()
    }
  }
  let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  map.wrapT=T.RepeatWrapping;map.repeat.y=22/16;map.offset.y=-3/16;map.anisotropy=8
  const rt=new T.WebGLRenderTarget(640,384,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  const reflect=new T.PerspectiveCamera(),matrix=new T.Matrix4(), material=new T.MeshStandardMaterial({map,roughness:.49,metalness:.17})
  material.onBeforeCompile=sh=>{
    Object.assign(sh.uniforms,u,{reflectionMap:{value:rt.texture},mirrorMatrix:{value:matrix}})
    sh.vertexShader='varying vec3 vFloor;\n'+sh.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvFloor=(modelMatrix*vec4(transformed,1.)).xyz;')
    sh.fragmentShader='varying vec3 vFloor;uniform sampler2D reflectionMap; uniform mat4 mirrorMatrix;uniform float uDay,uCandle;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
      vec4 q=mirrorMatrix*vec4(vFloor,1.);
      vec2 coords=q.xy/q.w*.5+.5;
      float X=abs(vFloor.x),Z=vFloor.z;
      float underPew=(smoothstep(.59,1.17,X)-smoothstep(2.63,2.95,X))*(smoothstep(-4.16,-3.45,Z)-smoothstep(6.75,7.18,Z));
      float zRow=abs(mod(Z-6.6+.56,1.12)-.56);
      float ao=(1.-underPew*(.52+.37*exp(-zRow*6.)))*(1.-.79*smoothstep(3.1,4.,X));
      vec3 col=textureLod(reflectionMap,coords,1.31+diffuseColor.r*2.42).rgb;
      float glancing=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);
      float cand=length(vec2(X-3.14,abs(mod(Z,4.)-2.)-.88));
      float sunStreak=exp(-pow(abs(Z+1.5+vFloor.x*.87)*1.48,2.))*.75;
      outgoingLight=(outgoingLight*.269+col*(.069+.36*glancing)+diffuseColor.rgb*(vec3(1.,.46,.12)* .38*uCandle/(.6+cand*cand)+sunStreak*uDay))*ao;
      #include <opaque_fragment>`)
  }
  const plane=new T.Mesh(new T.PlaneGeometry(8.12,22),material)
  plane.rotation.x=-PI/2;plane.receiveShadow=true;scene.add(plane)
  let prev='',n=0,last=-1
  return (renderer,camera,force)=>{
    const key=camera.matrixWorld.elements.map(a=>a.toFixed(4)).join(',')+camera.fov.toFixed(2)+u.uDay.value.toFixed(2)
    if(!force&&(prev===key?u.uTime.value-last<.125:++n%2===0))return
    prev=key;last=u.uTime.value
    reflect.position.copy(camera.position);reflect.position.y*=-1
    let dir=camera.getWorldDirection(new T.Vector3());dir.y*=-1
    reflect.up.set(0,-1,0);reflect.lookAt(dir.add(reflect.position))
    reflect.projectionMatrix.copy(camera.projectionMatrix)
    reflect.updateMatrixWorld()
    matrix.multiplyMatrices(reflect.projectionMatrix,reflect.matrixWorldInverse)
    plane.visible=false;renderer.setRenderTarget(rt);renderer.render(scene,reflect);plane.visible=true;renderer.setRenderTarget(null)
  }
}
