import {engine} from './engine.js'
import {createOrgan} from './organ.js'
import {clamp,places,floorHeight,collide,pose} from './walk.js'
import {iconsInit} from './icons.js'
const $=id=>document.getElementById(id),ui=document.body.classList
const surface=$('view'),menu=$('menu'),guide=$('guide'),stick=$('stick')
const period=[...document.querySelectorAll('.times button')]
const labels=['阿尔卑斯晨光','圣洁正午','玫瑰金落日','静谧月夜烛火']
const safePitch=Math.PI*.49994
let where=0,view=pose(0),aim={...view},app,ctx,music,enabled=false,atCeiling=false,returnPitch=.18,returnFov=74
let exposure=1,toastTimer,moveX=0,moveZ=0,stickX=0,stickZ=0,travelling=false,shot=false,clock=0
let key=new Set(),pointers=new Map()
iconsInit()
function tell(text){
  clearTimeout(toastTimer)
  $('toast').innerText=text;$('toast').style.opacity=1
  toastTimer=setTimeout(()=>$('toast').style.opacity=0,1860)
}
function tipOff(){$('tip').style.opacity=0}
function closeMenu(){
  menu.hidden=true
  $('places').setAttribute('aria-expanded','false')
}
function reveal(){
  tipOff();closeMenu()
  ui.toggle('clean')
  if(ui.contains('clean'))$('toast').style.opacity=0
}
function release(){
  if(document.pointerLockElement)document.exitPointerLock()
}
function help(){
  guide.hidden=!guide.hidden
  key.clear();closeMenu();release();tipOff()
}
function switchTime(i){
  period.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
  app.select(i);tipOff();closeMenu()
  if(!ui.contains('clean'))tell(labels[i])
}
period.forEach((b,i)=>b.onclick=()=>switchTime(i))
function ceiling(on){
  atCeiling=on
  $('look').setAttribute('aria-pressed',on)
  $('look').querySelector('span').textContent=on?'平视':'仰望'
}
function go(i){
  if(travelling)return
  travelling=true;closeMenu();tipOff();key.clear()
  $('veil').style.opacity=1
  setTimeout(()=>{
    where=i
    view=pose(i);aim={...view};ceiling(i===1)
    if(atCeiling){returnPitch=.15;returnFov=72}
    moveX=moveZ=0
    $('place').textContent=places[i][0]
    $('focal').value=view.fov
    for(let [j,b] of [...menu.children].entries())b.classList.toggle('selected',i===j)
    requestAnimationFrame(()=>requestAnimationFrame(()=>{$('veil').style.opacity=0;travelling=false}))
  },270)
}
places.forEach(([name],i)=>{
  let b=document.createElement('button')
  b.innerHTML='<span>0'+(i+1)+'</span>'+name
  b.onclick=()=>go(i)
  if(i===0)b.className='selected'
  menu.append(b)
})
$('places').onclick=()=>{
  tipOff()
  menu.hidden=!menu.hidden
  $('places').setAttribute('aria-expanded',!menu.hidden)
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.locations'))closeMenu()})
function look(){
  tipOff()
  if(atCeiling){
    aim.pitch=returnPitch;aim.fov=returnFov;ceiling(false)
  }else{
    returnPitch=aim.pitch>.88?.13:aim.pitch;returnFov=aim.fov
    aim.pitch=safePitch;aim.fov=Math.max(88,aim.fov);ceiling(true)
  }
  $('focal').value=aim.fov
}
async function sound(){
  try{
    if(!ctx){ctx=new AudioContext();music=createOrgan(ctx)}
    if(!enabled){
      await ctx.resume();music.start();enabled=true
    }else{
      music.pause();enabled=false
      setTimeout(()=>{if(!enabled)ctx.suspend()},820)
    }
    $('music').setAttribute('aria-pressed',enabled)
    $('music').setAttribute('aria-label',enabled?'暂停管风琴':'播放管风琴')
    tipOff()
  }catch(e){console.error(e);tell('无法启动音频，请检查浏览器声音权限')}
}
async function full(){
  try{if(document.fullscreenElement)await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()}catch{tell('当前窗口不支持全屏')}
}
function photo(){
  closeMenu();tipOff();release()
  ui.remove('clean')
  ui.toggle('shoot')
  if(ui.contains('shoot')){
    ui.toggle('grid',$('grid').getAttribute('aria-pressed')==='true')
    $('focal').value=aim.fov;exposure=Number($('expose').value)
  }else exposure=1
}
$('grid').onclick=()=>{
  $('grid').setAttribute('aria-pressed',ui.toggle('grid'))
}
$('focal').oninput=e=>{aim.fov=+e.target.value}
$('expose').oninput=e=>{exposure=+e.target.value}
function resize(){
  const s=Math.min(devicePixelRatio,Math.sqrt(2690000/(innerWidth*innerHeight)),2)
  app.resize(innerWidth*s,innerHeight*s)
}
function save(){
  if(shot||!ui.contains('shoot'))return
  shot=true
  try{
    const s=Math.min(3200/Math.max(innerWidth,innerHeight),Math.sqrt(5540000/(innerWidth*innerHeight)))
    app.resize(innerWidth*s,innerHeight*s)
    view.exposure=exposure;view.fov=aim.fov
    for(let i=0;i<5;i++)app.draw(view,0)
    surface.toBlob(blob=>{
      if(blob){
        let a=document.createElement('a'),url=URL.createObjectURL(blob)
        a.href=url;a.download='Wieskirche-'+new Date().toISOString().replace(/[:.]/g,'-')+'.png';a.click()
        setTimeout(()=>URL.revokeObjectURL(url),4000)
        tell('照片已导出 · PNG')
      }else tell('导出未成功，请重试')
    },'image/png')
  }finally{resize();shot=false}
}
$('look').onclick=look;$('help').onclick=help;$('full').onclick=full;$('hide').onclick=reveal;$('music').onclick=sound
$('photo').onclick=$('leave').onclick=photo;$('snap').onclick=save
guide.querySelector('.close').onclick=help
guide.onclick=e=>{if(e.target===guide)help()}
const keys={KeyH:reveal,KeyP:photo,KeyG:look,KeyF:full,KeyM:sound,KeyV:()=>go((where+1)%places.length),Home:()=>go(0),Slash:help}
addEventListener('keydown',e=>{
  if(!app||e.ctrlKey||e.altKey||e.metaKey)return
  if(e.code==='Escape'){
    if(!guide.hidden)help()
    else if(!menu.hidden)closeMenu()
    else if(ui.contains('clean'))reveal()
    else if(ui.contains('shoot'))photo()
    else release()
    return
  }
  if(!guide.hidden)return
  key.add(e.code);tipOff()
  if(e.repeat)return
  if(keys[e.code])keys[e.code]()
  if(e.code==='Enter'&&ui.contains('shoot')){e.preventDefault();save()}
  if(/^Digit[1-4]$/.test(e.code))switchTime(+e.code.at(-1)-1)
})
addEventListener('keyup',e=>key.delete(e.code))
addEventListener('blur',()=>{key.clear();pointers.clear();stopStick()})
function zoom(delta){
  aim.fov=clamp(aim.fov+delta,30,110);$('focal').value=aim.fov
}
function turn(x,y){
  const rate=.00248*aim.fov/70
  aim.yaw-=rate*x;aim.pitch=clamp(aim.pitch-rate*y,-1.511,safePitch)
  if(atCeiling&&aim.pitch<1.26)ceiling(false)
}
surface.onwheel=e=>{tipOff();zoom(e.deltaY*(e.deltaMode===1?1:.036))}
surface.onpointerdown=e=>{
  tipOff();closeMenu()
  if(document.pointerLockElement)return
  surface.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,d:0})
}
surface.onpointermove=e=>{
  if(document.pointerLockElement){turn(e.movementX,e.movementY);return}
  const p=pointers.get(e.pointerId)
  if(!p)return
  const dx=e.clientX-p.x,dy=e.clientY-p.y
  p.d+=Math.hypot(dx,dy)
  if(pointers.size===2){
    const q=[...pointers.values()].find(o=>o!==p)
    zoom(.207*(Math.hypot(q.x-p.x,q.y-p.y)-Math.hypot(q.x-e.clientX,q.y-e.clientY)))
  }else turn(dx,dy)
  p.x=e.clientX;p.y=e.clientY
}
surface.onpointerup=e=>{
  const p=pointers.get(e.pointerId)
  if(p&&p.d<5&&ui.contains('clean'))reveal()
  pointers.delete(e.pointerId)
}
surface.onpointercancel=e=>pointers.delete(e.pointerId)
surface.ondblclick=async e=>{
  if(e.pointerType==='touch'||!surface.requestPointerLock)return
  try{await surface.requestPointerLock()}catch{tell('拖动鼠标也可环视')}
}
function joy(e){
  const r=stick.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,z=e.clientY-r.y-r.height/2
  const scale=Math.max(Math.hypot(x,z),30)
  stickX=x/scale;stickZ=z/scale
  stick.firstChild.style.transform='translate('+stickX*26+'px,'+stickZ*26+'px)'
}
function stopStick(){stickX=stickZ=0;stick.firstChild.style.transform=''}
stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);joy(e)}
stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))joy(e)}
stick.onpointerup=stick.onpointercancel=stopStick
const down=(code)=>Number(key.has(code))
function frame(now){
  let dt=Math.min(.092,(now-clock)*.001);clock=now
  if(!travelling&&guide.hidden){
    let dx=down('KeyD')-down('KeyA')+stickX,dz=down('KeyS')-down('KeyW')+stickZ
    let speed=(key.has('ShiftLeft')||key.has('ShiftRight')?5.23:2.51)/Math.max(Math.hypot(dx,dz),1)
    moveX+=(dx*speed-moveX)*(1-Math.exp(-12*dt));moveZ+=(dz*speed-moveZ)*(1-Math.exp(-12*dt))
    turn(538*dt*(down('ArrowRight')-down('ArrowLeft')),456*dt*(down('ArrowDown')-down('ArrowUp')))
    if(Math.abs(moveX)+Math.abs(moveZ)>.003){
      let c=Math.cos(view.yaw),s=Math.sin(view.yaw)
      let n=Math.ceil(dt/.018)
      for(let i=0;i<n;i++)collide(view,(moveX*c+moveZ*s)*dt/n,(-moveX*s+moveZ*c)*dt/n)
      view.y=1.685+(Math.abs(view.x)<5.82?floorHeight(view.z):0)
      if(atCeiling&&Math.abs(moveZ)+Math.abs(moveX)>1.25)look()
    }
    for(let name of ['yaw','pitch','fov']){
      let diff=aim[name]-view[name]
      let rate=name==='fov'?9:name==='pitch'&&Math.abs(diff)>.27?5:19
      view[name]+=Math.abs(diff)<.00003?diff:diff*(1-Math.exp(-rate*dt))
    }
    view.exposure+=(exposure-view.exposure)*(1-Math.exp(-14*dt))
  }
  app.draw(view,dt)
  requestAnimationFrame(frame)
}
async function run(){
  app=await engine(surface)
  resize();addEventListener('resize',resize)
  app.draw(view,0)
  requestAnimationFrame(()=>{
    $('loading').style.opacity=0
    setTimeout(()=>$('loading').hidden=true,650)
    setTimeout(tipOff,5350)
    clock=performance.now();requestAnimationFrame(frame)
  })
}
run().catch(e=>{
  console.error(e)
  $('loading').querySelector('p').innerText='未能启动。请使用已启用硬件加速的最新版 Chrome 或 Edge。'
})
