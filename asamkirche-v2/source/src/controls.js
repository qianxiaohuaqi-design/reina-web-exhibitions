import {clamp,walk} from './navigation.js'
import {createOrgan} from './organ.js'

export function controls(canvas,camera,lights,save){
  const $=id=>document.getElementById(id)
  const hud=$('hud'),manual=$('manual'),stick=$('stick'),organ=createOrgan()
  const buttons=[...document.querySelectorAll('[data-mode]')]
  const held=new Set(),points=new Map()
  const still=matchMedia('(prefers-reduced-motion: reduce)')
  let photo=false,hidden=false,mode=1,desiredZoom=camera.fov,pitch=camera.rotation.x,yaw=0
  let vx=0,vz=0,padX=0,padY=0,joystick,dragged=false,startX,startY,pinch=0,timer,hideGuide
  for(let i=0;i<32;i++){
    const ray=document.createElementNS('http://www.w3.org/2000/svg','path')
    ray.setAttribute('d',i%2?'M0 14V19':'M0 13.5L.65 16L0 24L-.65 16Z')
    ray.setAttribute('transform','rotate('+i*11.25+')')
    $('seal').appendChild(ray)
  }
  function toast(message){
    const el=$('message')
    el.textContent=message;el.classList.add('shown')
    clearTimeout(timer);timer=setTimeout(()=>el.classList.remove('shown'),1800)
  }
  function quiet(){ $('guide').classList.add('quiet');clearTimeout(hideGuide) }
  hideGuide=setTimeout(quiet,8300)
  function choose(id,snap=false){
    mode=id
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===id)))
    lights.change(id)
    if(snap || still.matches)lights.update(3,0)
  }
  buttons.forEach((b,i)=>{
    // Chromium can suppress the compatibility click immediately after a fast pan.
    b.onpointerup=e=>{
      if(e.pointerType==='touch' && b.contains(document.elementFromPoint(e.clientX,e.clientY)) && i!==mode)choose(i)
    }
    b.onclick=()=>{if(i!==mode)choose(i)}
  })
  function visibility(value){
    hidden=value;hud.classList.toggle('conceal',hidden)
    hud.inert=hidden;quiet()
  }
  function setPhoto(enabled){
    visibility(false);photo=enabled
    hud.classList.toggle('photo',photo)
    $('camera').setAttribute('aria-pressed',String(photo))
  }
  function zoom(delta){
    desiredZoom=clamp(desiredZoom+delta,24,92)
    quiet()
  }
  async function capture(){
    try{
      const blob=await save()
      if(!blob)throw Error()
      const link=document.createElement('a')
      link.download='Asamkirche-'+buttons[mode].textContent.trim()+'-'+Date.now()+'.png'
      link.href=URL.createObjectURL(blob)
      link.click();setTimeout(()=>URL.revokeObjectURL(link.href),15000)
      toast('照片已生成')
    }catch{toast('照片保存失败，请重试')}
  }
  async function sound(){
    const enabled=!organ.enabled
    $('sound').setAttribute('aria-pressed',String(enabled))
    try{
      await organ.setEnabled(enabled)
      if(organ.enabled===enabled)toast(enabled?'管风琴 · D 小调晚祷':'管风琴已关闭')
    }catch{$('sound').setAttribute('aria-pressed','false');toast('音频载入失败，请重试')}
  }
  async function fullscreen(){
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
    catch{toast('浏览器暂不支持全屏')}
  }
  function release(){
    held.clear();points.clear();joystick=undefined;vx=0;vz=0;padX=0;padY=0
    stick.firstElementChild.style.transform=''
  }
  function home(){
    release()
    camera.position.set(0,1.62,7.27)
    pitch=.276;yaw=0;desiredZoom=camera.aspect<1?78:61
    manual.close()
  }
  function lookUp(){
    pitch=Math.PI*.49;desiredZoom=80;manual.close()
  }
  $('up').onclick=lookUp;$('home').onclick=home
  $('wide').onclick=()=>zoom(6);$('tele').onclick=()=>zoom(-6)
  $('camera').onclick=()=>setPhoto(true);$('exit').onclick=()=>setPhoto(false)
  $('full').onclick=fullscreen;$('shutter').onclick=capture
  $('sound').onclick=sound;$('volume').oninput=e=>organ.setVolume(+e.currentTarget.value/100)
  $('hide').onclick=()=>visibility(true)
  $('help').onclick=()=>{release();manual.showModal()}
  manual.onclick=e=>{
    if(e.target!==manual)return
    const b=manual.getBoundingClientRect()
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)manual.close()
  }
  window.addEventListener('blur',release)
  // Keep space available for the shutter after a pointer click.
  hud.addEventListener('click',e=>{if(e.detail>0)e.target.closest('button')?.blur()})
  document.addEventListener('visibilitychange',release)
  window.addEventListener('pagehide',e=>{if(!e.persisted)organ.dispose()})
  const hotkeys={
    KeyR:home,KeyT:lookUp,KeyH:()=>visibility(!hidden),KeyM:sound,
    KeyP:()=>setPhoto(!photo),KeyF:fullscreen,Space:capture,
    Escape:()=>{if(hidden)visibility(false);else if(photo)setPhoto(false)},
    Digit1:()=>choose(0),Digit2:()=>choose(1),Digit3:()=>choose(2),Digit4:()=>choose(3)
  }
  const moveKeys=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight']
  window.addEventListener('keydown',e=>{
    if(manual.open||e.ctrlKey||e.metaKey||e.altKey)return
    if(e.code==='Space'&&e.target.matches('button:focus-visible')&&!photo)return
    if(hotkeys[e.code]){
      e.preventDefault()
      if(!e.repeat)hotkeys[e.code]()
    }else if(moveKeys.includes(e.code)){
      e.preventDefault();held.add(e.code);quiet()
    }
  })
  window.addEventListener('keyup',e=>held.delete(e.code))
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(clamp(e.deltaY*.047,-9,9))},{passive:false})
  function distance(){
    const [a,b]=points.values()
    return Math.hypot(a.x-b.x,a.y-b.y)
  }
  canvas.onpointerdown=e=>{
    if(e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    document.activeElement?.blur()
    startX=e.clientX;startY=e.clientY
    points.set(e.pointerId,{x:startX,y:startY})
    dragged=points.size>1
    if(points.size===2)pinch=distance()
  }
  canvas.onpointermove=e=>{
    const p=points.get(e.pointerId)
    if(!p)return
    const dx=e.clientX-p.x,dy=e.clientY-p.y
    p.x=e.clientX;p.y=e.clientY
    if(points.size>1){
      const next=distance()
      zoom((pinch-next)*.14);pinch=next
      return
    }
    if(Math.hypot(p.x-startX,p.y-startY)>4){dragged=true;quiet()}
    const amount=(e.pointerType==='touch'?.0052:.0034)*camera.fov/61
    yaw-=dx*amount
    pitch=clamp(pitch-dy*amount,-1.51,1.569)
  }
  function endLook(e){
    if(!points.delete(e.pointerId))return
    if(e.type==='pointerup'&&hidden&&!dragged&&points.size===0)visibility(false)
  }
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=endLook
  stick.onpointerdown=e=>{
    if(joystick!==undefined)return
    joystick=e.pointerId;stick.setPointerCapture(e.pointerId);quiet()
    stick.onpointermove(e)
  }
  stick.onpointermove=e=>{
    if(e.pointerId!==joystick)return
    const rect=stick.getBoundingClientRect(),dx=e.clientX-rect.left-rect.width/2,dy=e.clientY-rect.top-rect.height/2
    const amount=Math.max(32,Math.hypot(dx,dy))
    padX=dx/amount;padY=dy/amount
    stick.firstElementChild.style.transform='translate('+padX*25+'px,'+padY*25+'px)'
  }
  stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{
    if(e.pointerId!==joystick)return
    joystick=undefined;padX=0;padY=0;stick.firstElementChild.style.transform=''
  }
  const down=(a,b)=>Number(held.has(a)||held.has(b))
  function tick(dt){
    const speed=photo?1.017:down('ShiftLeft','ShiftRight')?3.4:1.92
    const right=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')+padX
    const back=down('KeyS','ArrowDown')-down('KeyW','ArrowUp')+padY
    const scale=speed/Math.max(1,Math.hypot(right,back))
    const damp=still.matches?1:1-Math.exp(-dt*20)
    const rot=camera.rotation
    rot.x+=(pitch-rot.x)*damp;rot.y+=(yaw-rot.y)*damp
    const c=Math.cos(rot.y),s=Math.sin(rot.y)
    vx+=((right*c+back*s)*scale-vx)*damp
    vz+=((back*c-right*s)*scale-vz)*damp
    if(Math.abs(vx)+Math.abs(vz)>.001){
      const {x,z}=walk(camera.position,vx*dt,vz*dt)
      camera.position.x=x;camera.position.z=z
    }
    if(Math.abs(desiredZoom-camera.fov)>.001){
      camera.fov+=(desiredZoom-camera.fov)*damp
      camera.updateProjectionMatrix()
    }
    const text=Math.round(camera.fov)+'°'
    if($('fov').textContent!==text)$('fov').textContent=text
  }
  return {tick,choose,quiet,visibility,release,still,
    setView(x,y,z,rx,ry,fov){
      release();pitch=rx;yaw=ry;desiredZoom=fov
      camera.position.set(x,y,z);camera.rotation.set(rx,ry,0,'YXZ');camera.fov=fov;camera.updateProjectionMatrix()
    },
    resize(fov){desiredZoom=fov},
    get mode(){return mode}
  }
}

