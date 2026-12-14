import { controls } from './interface.js'
import * as T from 'three'
import { bays, solar } from './world.js'
import { finishes } from './finishes.js'
import { buildArchitecture, glassTextures } from './architecture.js'
import { buildArcade } from './arcade.js'
import { buildSanctuary } from './sanctuary.js'
import { illumination } from './light.js'
import { pipeline, dust } from './pipeline.js'

async function start(){
  const canvas=document.querySelector('#hall')
  const renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance'})
  renderer.info.autoReset=false
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(72,1,.06,80)
  camera.rotation.order='YXZ'
  camera.position.set(0,1.65,7.8)
  const loading=glassTextures()
  const tex=finishes()
  buildArcade(scene,bays)
  const sanctuary=buildSanctuary(scene)
  buildArchitecture(scene,tex,await loading)
  const light=illumination(renderer,scene,tex)
  canvas.addEventListener('webglcontextrestored',()=>light.invalidate())
  const mote=dust(scene,light)
  const pipe=pipeline(renderer,scene,camera,light)
  const state={hour:10+52/60}
  const controller=controls(canvas,camera,state,sanctuary.obstacles)
  // Temporarily render the same pose at print resolution. toBlob copies the
  // drawing buffer before the normal frame and size are restored.
  function photograph(copy){
    const {clientWidth:w,clientHeight:h}=document.documentElement
    const mobile=matchMedia('(pointer:coarse)').matches
    const longSide=mobile?1920:2560
    const scale=Math.min(longSide/Math.max(w,h),Math.sqrt((mobile?2200000:4400000)/(w*h)))
    if(scale<=renderer.getPixelRatio()){copy();return}
    try{
      renderer.setDrawingBufferSize(w,h,scale)
      pipe.resize();pipe.draw(state.hour)
      copy()
    }finally{
      resize()
      pipe.draw(state.hour)
    }
  }
  const qa=new URLSearchParams(location.search).has('qa')
  let scripted=false
  function resize(){
    const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2650000/(w*h))))
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    pipe.resize()
  }
  window.addEventListener('resize',resize);resize()
  const timer=new T.Timer()
  timer.connect(document)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let ticks=0
  function frame(){
    timer.update()
    const dt=Math.min(.065,timer.getDelta())
    if(!scripted)controller.step(dt)
    if(!reduced.matches)ticks+=dt
    sanctuary.update(ticks,solar(state.hour).night)
    mote(ticks)
    pipe.draw(state.hour)
    controller.after(photograph)
    if(qa){
      const {render,memory}=renderer.info
      window.__THREE_GAME_DIAGNOSTICS__={renderer:{calls:render.calls,triangles:render.triangles,...memory}}
    }
  }
  if(qa){
    window.chapelle={scene,camera,renderer,state,frame,controller,pose(s){scripted=s}}
  }
  frame()
  document.querySelector('#loading').remove()
  renderer.setAnimationLoop(frame)
}
start().catch(e=>{
  console.error(e)
  document.querySelector('#loading').textContent='场景未能加载。请用 Chrome 或 Edge 打开「巴黎圣礼拜堂.html」，并启用硬件加速和 WebGL 2。'
})
