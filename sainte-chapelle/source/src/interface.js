import { clamp,move,smooth } from './world.js'
import { hud,icon,times } from './hud.js'
import { createOrgan } from './organ.js'
import './style.css'

const $=selector=>document.querySelector(selector)
const digits=x=>String(x).padStart(2,'0')
export function controls(canvas,camera,state,obstacles){
  hud()
  const media=matchMedia('(prefers-reduced-motion:reduce)')
  const body=document.body.classList,dialog=$('dialog')
  const music=createOrgan()
  const keys=new Set()
  const angles=camera.rotation,loc=camera.position
  const upright=innerWidth<innerHeight
  const views=[
    ['中殿',0,7.8,upright?.376:.327,0],
    ['南侧彩窗',-3.76,2.36,.544,-1.22],
    ['圣髑台',0,-4.52,.425,0],
    ['星辰拱顶',0,-2.86,1.43,0],
    ['玫瑰花窗',0,-3.34,.594,Math.PI],
  ]
  let view=0,yaw=0,pitch=views[0][3],fov=upright?85:72,at=state.hour
  let speedX=0,speedZ=0,stickX=0,stickY=0,eye=1.65,tour=null
  let timer,drag,stick=null,pendingSave=false,showName=true
  angles.x=pitch
  camera.fov=fov
  function info(message){
    const n=$('#notice')
    clearTimeout(timer);n.textContent=message;n.classList.add('show')
    timer=setTimeout(()=>n.classList.remove('show'),1900)
  }
  function hide(h){
    body.toggle('hidden',h);$('#overlay').inert=h
    if(h){info('按 H 或轻点画面恢复界面');resetStick()}else $('#notice').classList.remove('show')
  }
  function photo(enabled){
    body.toggle('photo',enabled)
    if(!enabled){eye=1.65;body.remove('grid')}
    hide(false)
    if(enabled)info(matchMedia('(pointer:coarse)').matches?'点圆形快门保存，点 × 退出':'Enter 保存照片 · P 退出摄影')
    $('#grid').setAttribute('aria-pressed',body.contains('grid'))
  }
  async function audio(){
    try{
      const playing=await music.toggle()
      const button=$('#music')
      button.innerHTML=icon(playing?'sound':'mute')
      button.title=(playing?'关闭':'开启')+'管风琴 (M)'
      button.setAttribute('aria-label',button.title)
      button.setAttribute('aria-pressed',playing)
      info(playing?'管风琴已开启':'管风琴已静音')
    }catch(e){console.error(e);info('无法开启音频，请检查浏览器声音设置')}
  }
  async function full(){
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
    catch{info('当前浏览器不支持全屏')}
  }
  function go(i){
    view=(i+views.length)%views.length
    const [name,x,z,p,a]=views[view]
    $('#view').textContent=name;showName=true
    const y=angles.y+Math.atan2(Math.sin(a-angles.y),Math.cos(a-angles.y))
    tour={x,z,p,y,x0:loc.x,z0:loc.z,p0:angles.x,y0:angles.y,elapsed:0}
    fov=innerWidth<innerHeight?85:72
    speedX=speedZ=0
  }
  function free(){
    if(tour){yaw=angles.y;pitch=angles.x;tour=null}
    if(showName){$('#view').textContent='自由漫游';showName=false}
  }
  function grid(){body.toggle('grid');$('#grid').setAttribute('aria-pressed',body.contains('grid'))}
  function resetStick(){
    stick=null;stickX=stickY=0;$('#joystick span').style.transform=''
  }
  function clear(){keys.clear();drag=null;resetStick();speedX=speedZ=0}
  function help(){clear();dialog.showModal()}
  const actions={
    music:audio,full,help,hide:()=>hide(true),close:()=>dialog.close(),
    prev:()=>go(view-1),next:()=>go(view+1),photo:()=>photo(true),exit:()=>photo(false),
    grid,save:()=>pendingSave=true,
  }
  // Browsers may suppress the compatibility click after a touch pan.
  // Handle the touch release once, while preserving keyboard and mouse clicks.
  function bind(button,fn){
    let press,handled=-Infinity
    button.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch')press={x:e.clientX,y:e.clientY,id:e.pointerId}
    })
    button.addEventListener('pointercancel',()=>press=null)
    button.addEventListener('pointerup',e=>{
      if(e.pointerType!=='touch'||press?.id!==e.pointerId)return
      const distance=Math.hypot(press.x-e.clientX,press.y-e.clientY)
      press=null;handled=performance.now()
      if(distance<14){button.blur();fn()}
    })
    button.onclick=e=>{
      if(e.detail>0&&performance.now()-handled<600)return
      button.blur();fn()
    }
  }
  for(const [id,fn] of Object.entries(actions))bind($('#'+id),fn)
  dialog.onclick=e=>{if(e.target===dialog&&(!e.target.contains(document.elementFromPoint(e.clientX,e.clientY))||e.offsetX<0||e.offsetY<0||e.offsetX>dialog.clientWidth||e.offsetY>dialog.clientHeight))dialog.close()}
  const range=$('#hour'),zoom=$('#fov'),time=$('#display')
  const presets=[...document.querySelectorAll('[data-hour]')]
  for(const btn of presets)bind(btn,()=>{at=Number(btn.dataset.hour)})
  range.oninput=()=>{at=+range.value/60;state.hour=at}
  zoom.oninput=()=>{fov=+zoom.value}
  range.onpointerup=zoom.onpointerup=e=>e.target.blur()
  canvas.addEventListener('pointerdown',e=>{
    if(drag||e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    canvas.focus({preventScroll:true})
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,dist:0}
  })
  canvas.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    drag.dist+=Math.hypot(dx,dy)
    if(drag.dist>2){
      free()
      const sensitivity=(e.pointerType==='touch'?.005:.0037)*fov/72
      yaw-=dx*sensitivity
      pitch=clamp(pitch-dy*sensitivity,-1.54,1.561)
    }
    drag.x=e.clientX;drag.y=e.clientY
  })
  canvas.addEventListener('pointerup',e=>{
    if(drag?.id!==e.pointerId)return
    if(drag.dist<4&&body.contains('hidden'))hide(false)
    drag=null
  })
  canvas.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)drag=null})
  canvas.addEventListener('wheel',e=>{
    e.preventDefault()
    fov=clamp(fov+Math.sign(e.deltaY)*3,26,94)
  },{passive:false})
  const pad=$('#joystick')
  pad.onpointerdown=e=>{if(stick!=null)return;stick=e.pointerId;pad.setPointerCapture(stick);pad.onpointermove(e)}
  pad.onpointermove=e=>{
    if(stick!==e.pointerId)return
    const rect=pad.getBoundingClientRect(),x=e.clientX-rect.x-rect.width/2,y=e.clientY-rect.y-rect.height/2
    const d=Math.max(30,Math.hypot(x,y))
    stickX=x/d;stickY=y/d
    $('#joystick span').style.transform='translate('+stickX*26+'px,'+stickY*26+'px)'
  }
  pad.onlostpointercapture=pad.onpointerup=pad.onpointercancel=e=>{if(e.pointerId===stick)resetStick()}
  window.addEventListener('blur',clear)
  document.addEventListener('visibilitychange',clear)
  window.addEventListener('keyup',e=>keys.delete(e.code))
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||dialog.open)return
    const key=e.code
    if(e.target instanceof HTMLInputElement&&key.startsWith('Arrow'))return
    if(key.startsWith('Arrow'))e.preventDefault()
    keys.add(key)
    if(e.repeat)return
    if(key==='KeyH')hide(!body.contains('hidden'))
    if(key==='KeyP')photo(!body.contains('photo'))
    if(key==='KeyM')audio()
    if(key==='KeyF')full()
    if(key==='KeyR')go(0)
    if(/^Digit[1-5]$/.test(key))go(Number(key.slice(5))-1)
    if(key==='Slash')help()
    if(key==='Escape'){
      if(body.contains('hidden'))hide(false)
      else if(body.contains('photo'))photo(false)
    }
    if(body.contains('photo')){
      if(key==='KeyG')grid()
      if(key==='Enter'&&!(e.target instanceof HTMLButtonElement))pendingSave=true
    }
  })
  function capture(){
    pendingSave=false
    const timestamp=time.value.replace(':','')
    canvas.toBlob(blob=>{
      if(!blob){info('保存失败');return}
      const a=document.createElement('a')
      a.href=URL.createObjectURL(blob)
      a.download='Sainte-Chapelle-'+timestamp+'-'+Date.now()+'.png'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),20000)
      info('已生成无界面照片')
    },'image/png')
  }
  const down=(...k)=>k.some(code=>keys.has(code))?1:0
  let prevTime=-1
  function step(dt){
    const damp=rate=>media.matches?1:1-Math.exp(-rate*dt)
    const dx=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')+stickX
    const dz=down('KeyS','ArrowDown')-down('KeyW','ArrowUp')+stickY
    if(dx||dz)free()
    if(tour){
      const o=tour
      const t=media.matches?1:smooth(0,1.48,o.elapsed+=dt)
      // The path stays in the clear aisle even from the corners of the apse steps.
      const x=o.x0+(o.x-o.x0)*t,z=o.z0+(o.z-o.z0)*t
      move(loc,x-loc.x,z-loc.z,obstacles)
      angles.x=pitch=o.p0+(o.p-o.p0)*t
      angles.y=yaw=o.y0+(o.y-o.y0)*t
      // All preset destinations lie inside the aisle. A reduced-motion
      // jump must not inherit the slide displacement from an intervening step.
      if(t===1){loc.x=o.x;loc.z=o.z;tour=null}
    }else{
      angles.y+=(yaw-angles.y)*damp(20);angles.x+=(pitch-angles.x)*damp(20)
      const v=(down('ShiftLeft','ShiftRight')?4.25:2.26)/Math.max(1,Math.hypot(dx,dz))
      const c=Math.cos(angles.y),s=Math.sin(angles.y)
      speedX+=((c*dx+s*dz)*v-speedX)*damp(13)
      speedZ+=((-s*dx+c*dz)*v-speedZ)*damp(13)
      move(loc,speedX*dt,speedZ*dt,obstacles)
    }
    if(body.contains('photo'))eye=clamp(eye+(down('KeyE')-down('KeyQ'))*dt*1.6,.42,3.86)
    loc.y+=(eye-loc.y)*damp(11)
    camera.fov+=(fov-camera.fov)*damp(13)
    camera.updateProjectionMatrix()
    if(+zoom.value!==fov||!$('#degrees').value){zoom.value=fov;$('#degrees').value=Math.round(fov)+'°'}
    state.hour+=(at-state.hour)*damp(6.2)
    if(Math.abs(at-state.hour)<.002)state.hour=at
    const minute=Math.round(state.hour*60)
    if(minute!==prevTime){
      prevTime=minute
      range.value=minute
      time.value=digits(Math.floor(minute/60))+':'+digits(minute%60)
      range.setAttribute('aria-valuetext',time.value)
      $('.solar').style.setProperty('--at',(minute-360)/9.6+'%')
      presets.forEach((btn,i)=>btn.setAttribute('aria-pressed',Math.abs(minute-times[i]*60)<=1))
    }
  }
  return {step,music,after:photograph=>{if(pendingSave)photograph(capture)},setHour(h){at=state.hour=h},go}
}
