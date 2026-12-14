import {checks} from './checks.js'
import {controls} from './interface.js'
import * as T from '../vendor/three.module.js'
import {kit} from './geometry.js'
import {palette,churchSky} from './materials.js'
import {nave,loft} from './nave.js'
import {sanctuary} from './sanctuary.js'
import {pavement} from './floor.js'
import {lighting,parameters,life} from './light.js'
import {pipeline} from './pipeline.js'
const loading=document.querySelector('#load')
function note(msg){if(QA)window.chrome?.webview?.postMessage(String(msg))}
function fail(e){
  note(e.stack||e);loading.style.display='grid';loading.textContent='无法渲染，请使用支持 WebGL 2 的硬件加速浏览器。 '+e.message
}
if(QA){
 const old=console.error
 console.error=(...x)=>{note(x.join(' '));old(...x)}
 window.addEventListener('error',e=>note(e.message))
}
async function main(){
  let canvas=document.getElementById('view')
  const renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'})
  renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
  renderer.shadowMap.type=T.PCFShadowMap
  renderer.info.autoReset=false
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(68,1,.033,45)
  camera.rotation.order='YXZ'
  scene.environment=churchSky(renderer)
  const u=parameters(),mat=await palette(ASSETS,u),ctx=kit(scene,mat)
  nave(ctx);loft(ctx);sanctuary(ctx);ctx.flush()
  const mirror=pavement(scene,mat,u),light=lighting(scene,ctx,u)
  life(scene,ctx,u)
  const post=pipeline(renderer,camera,u)
  let renderScale=1,slow=0,fast=0
  function resize(){
    let scale=renderScale*Math.min(window.devicePixelRatio,Math.sqrt(2800000/(innerWidth*innerHeight)))
    post.resize(innerWidth*scale,innerHeight*scale);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  }
  resize();window.addEventListener('resize',resize)
  let time=0,mode=1,ev=1
  function render(dt,force=false){
    time+=dt;light(mode,time,dt,force);u.uExposure.value*=ev;camera.updateMatrixWorld()
    renderer.info.reset();mirror(renderer,camera,force);post.draw(scene)
  }
  const set=(x,y,z,yaw,pitch,fov=68)=>{camera.position.set(x,y,z);camera.rotation.set(pitch,yaw,0);camera.fov=fov;camera.updateProjectionMatrix()}
  set(0,1.62,8.55,0,.235)
  const capture=()=>{
    const wide=innerWidth>=innerHeight
    const long=Math.min(3840,Math.max(2560,canvas.width,canvas.height))
    const width=wide?long:Math.round(long*camera.aspect),height=wide?Math.round(long/camera.aspect):long
    try{
      post.resize(width,height)
      render(0)
      return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
        if(!blob){reject(Error('PNG encoder failed'));return}
        if(QA){note('Photo '+width+'x'+height+' '+blob.size);resolve();return}
        const el=document.createElement('a')
        el.download='Asamkirche-'+['Morgen','Mittag','Abend','Nacht'][mode]+'-'+Date.now()+'.png'
        el.href=URL.createObjectURL(blob);el.click();setTimeout(()=>URL.revokeObjectURL(el.href),8000)
        resolve()
      },'image/png'))
    } finally {resize();render(0)}
  }
  const step=controls({camera,canvas,onMode:i=>mode=i,onSave:capture})
  render(0,true);loading.style.display='none'
  if(QA){
    await checks({step,render,note,camera,capture,renderer})
    const shots=[['nave',1,0,1.62,8.55,0,.235],['altar',1,0,1.62,-2.75,0,.56,74],['ceil',1,0,1.62,.38,0,1.54,77],['side',0,.12,1.62,4.7,-.88,.306,71],['night',3,0,1.62,7.95,0,.278],['loft',2,0,1.62,-3.5,Math.PI,.315],['photo',2,0,1.62,2.8,0,.28],['floor',0,0,1.62,7.73,.12,-.488],['close',1,2.952,1.62,4,-.069,.127,68],['stairs',2,.35,1.866,-6.16,.05,.874,77],['front',1,0,1.62,6.88,0,.33,75]]
    const take=()=>{let shot=shots.shift()
      if(!shot){note('done');return}
      let [id,idx,...params]=shot
      if(id==='photo'){document.getElementById('photo').click();document.getElementById('grid').click()}
      if(id==='floor')document.getElementById('quit').click()
      if(id==='close'||GALLERY)document.getElementById('hud').style.display='none'
      document.querySelector('[data-mode="'+idx+'"]').click()
      set(...params);render(.04,true);note(JSON.stringify(renderer.info.render));note('capture:'+id)}
    window.chrome.webview.addEventListener('message',e=>{if(e.data==='next')take()});take()
  }else{
    let prev=performance.now()
    function tick(now){
      const dt=T.MathUtils.clamp((now-prev)*.001,0,.064);prev=now
      // Reduce only the live buffer on slower GPUs. Photo output keeps its own resolution.
      if(dt>.031){slow++;fast=0}else if(dt<.019){fast++;slow=Math.max(0,slow-1)}else{slow=fast=0}
      if(slow>48&&renderScale>.66){renderScale-=.12;resize();slow=0}
      if(fast>280&&renderScale<.99){renderScale+=.12;resize();fast=0}
      ev=step(dt);render(dt);requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }
}
main().catch(fail)
