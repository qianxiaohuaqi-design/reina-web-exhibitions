import * as T from 'three'
import {materials,environment} from './materials.js'
import {buildChurch} from './architecture.js'
import {lighting} from './light.js'
import {pipeline} from './renderer.js'
import {controls} from './controls.js'
const canvas=document.querySelector('canvas')
const inspect=new URLSearchParams(location.search).has('qa')
const status=document.querySelector('#loading')
async function start(){
  const mobile=matchMedia('(pointer: coarse)').matches || innerWidth<700
  const renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance',alpha:false})
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.outputColorSpace=T.SRGBColorSpace
  renderer.setClearColor(0x160d0b)
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(61,1,.045,57)
  camera.rotation.order='YXZ'
  camera.position.set(0,1.62,7.27);camera.rotation.x=.276
  const m=await materials()
  environment(renderer,scene)
  const flames=buildChurch(scene,m,mobile)
  const lights=lighting(renderer,scene,m,flames,mobile)
  const render=pipeline(renderer,camera,scene,m,lights.light,mobile)
  let time=0,last=performance.now(),paused=false
  const ui=controls(canvas,camera,lights,()=>{
    render.draw(time,true)
    return new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  })
  function resize(){
    const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight
    camera.aspect=w/h
    camera.fov=camera.aspect<1?78:61
    ui.resize(camera.fov);camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:1.65))
    renderer.setSize(w,h,false)
    render.size(canvas.width,canvas.height)
  }
  resize()
  window.addEventListener('resize',resize)
  function frame(now){
    const dt=paused?0:Math.max(0,Math.min(.074,(now-last)*.001))
    last=now
    if(!paused)ui.tick(dt)
    if(!ui.still.matches)time+=dt
    lights.update(dt,time)
    render.draw(time)
    if(inspect){
      const {render:r,memory:b}=renderer.info
      window.__THREE_GAME_DIAGNOSTICS__={renderer:{calls:r.calls,triangles:r.triangles,points:r.points,geometries:b.geometries,textures:b.textures},time,
        pose:[...camera.position.toArray(),camera.rotation.x,camera.rotation.y,camera.fov],mode:ui.mode,shadow:sunInfo(),
        environment:!!scene.environment,wrongColor:scene.children.filter(o=>o.material?.map&&o.material.map.colorSpace!==T.SRGBColorSpace).map(o=>o.name)}
    }
    requestAnimationFrame(frame)
  }
  function sunInfo(){
    return {on:renderer.shadowMap.enabled,casters:scene.children.filter(o=>o.castShadow).length,map:mobile?1024:2048}
  }
  if(inspect)window.testView=([x,y,z,pitch,yaw,mode=1,fov=61])=>{
    ui.setView(x,y,z,pitch,yaw,fov)
    ui.choose(mode,true);lights.update(2,time);render.draw(time,true)
  }
  if(inspect){
    window.__THREE_GAME_TEST_HOOKS__={
      setPausedForScreenshot(p){paused=p},
      setState(state){
        const view={
          nave:[0,1.62,7.27,.276,0,1,mobile?78:61],
          morning:[.46,1.62,4.2,.39,.045,0,66],
          altar:[0,1.62,-1.74,.575,0,1,66],
          vault:[0,1.62,0,1.565,0,1,76],
          dusk:[-.39,1.62,3.1,.302,-.26,2,63],
          midnight:[0,1.62,6.67,.25,0,3,61],
          organ:[.2,1.62,1,.26,Math.PI,0,63]
        }[state]
        if(!view)throw Error(state)
        ui.visibility(state!=='nave');time=1.25
        window.testView(view)
        return {state}
      }
    }
  }
  frame(last);status.remove()
  canvas.style.visibility='visible'
}
start().catch(e=>{console.error(e);status.textContent='无法进入教堂 · '+e.message})

