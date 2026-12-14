import * as T from 'three'
import {CameraRig} from './camera.js'
import {gallery} from './gallery.js'
import {garden} from './garden.js'
import {harbor} from './harbor.js'
import {cathedral} from './cathedral.js'
import {hay} from './hay.js'
import {poppies} from './poppies.js'
import {station} from './station.js'
import {magpie} from './magpie.js'
import {cliffs} from './cliffs.js'
import {painter} from './paint.js'
import {works,width,height,center,front,turn,clamp,approach,galleryMove} from './navigation.js'
import {Soundscape} from './audio.js'

const factories={garden,harbor,cathedral,hay,poppies,station,magpie,cliffs}
const total=works.length,two=n=>String(n).padStart(2,'0')
const $=sel=>document.querySelector(sel),all=sel=>[...document.querySelectorAll(sel)]
const canvas=$('#view'),body=document.body,panel=$('#panel'),hour=$('#hour')
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const testing=new URLSearchParams(location.search).has('inspect')
const audio=new Soundscape(total)
const touch=matchMedia('(pointer:coarse)').matches
const lerp=T.MathUtils.lerp,ease=t=>t*t*(3-2*t),now=()=>performance.now()/1000
const keys=new Set(),stick={x:0,z:0},speed={x:0,z:0}
let renderer,camera,hall,draw,worlds,frames,mainCamera,aspect,portrait
let selected=0,inside=false,photo=false,trip=null,pause=false,clock=0,previous=0,frame=0
let pose=front(0),yaw=pose.yaw,pitch=pose.pitch,grab=null,hover=-1
let rig=null,roll=0,pinch=null,lastTap=null,hint=0
let lampTarget=0,lamp=0
let activeDay=works[0].day,previewSide=0
const ray=new T.Raycaster(),cursor=new T.Vector2()
function setCamera(cam,p,fov,ratio){
 cam.position.set(p.x,p.y,p.z)
 cam.rotation.set(p.pitch,p.yaw,0,'YXZ')
 cam.aspect=ratio;cam.fov=fov;cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
function fit(){
 aspect=innerWidth/innerHeight;portrait=aspect<.8
 renderer.setPixelRatio(Math.min(touch?1.5:1.8,devicePixelRatio,Math.sqrt(3600000/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight,false)
}
function home(i){
 return front(i,portrait?10.97:aspect<1.12?10.19:9.82)
}
function spawn(i){
 const p={...worlds[i].spawn}
 if(portrait){if(i===4){p.x=2;p.z=9;p.y=1.829;p.yaw=-.025}if(i===6)p.yaw=.19;if(i===3)p.yaw=-.21;if(i===1)p.yaw=.034}
 return p
}
function defaultLens(i){
 return worlds[i].fov+(portrait?(i===3?10:19):0)
}
const hallLens=()=>portrait?76:aspect>1.86?52:57
function lens(){
 return inside?rig.fov:trip?.lens??hallLens()
}
function sync(){
 pose=rig.pose;pitch=rig.pitch;yaw=rig.yaw
}
function showMode(){
 clearTimeout(hint)
 const mode=rig?.mode
 const detail=mode==='detail',flight=mode==='flight',boat=mode==='boat'
 $('#board').hidden=!inside||selected!==1||detail||flight
 $('#board span').textContent=boat?'回到岸上':'登船'
 $('#fly').hidden=detail||boat
 $('#fly span').textContent=flight?'返回步道':'自由摄影'
 $('#leave').hidden=!detail
 $('#lift').hidden=!flight
 const tip=$('#cue')
 tip.textContent=touch?(detail?'拖动环绕 · 双指缩放':flight?'拖动环顾 · 右侧升降':'摇杆移动 · 双击细看 · 双指变焦'):
 detail?'拖动环绕　滚轮调整距离　Esc 退出':flight?'WASD 飞行　Q 降低 / E 升高　C 返回':boat?'WASD 驾船　拖动环顾　B 靠岸':'WASD 行走　滚轮前后移动　双击细看　Ctrl + 滚轮变焦'
 tip.hidden=!inside
 if(inside)hint=setTimeout(()=>tip.hidden=true,6400)
}
function mode(action,point){
 if(!inside||trip||panel.open)return
 if(action==='board'&&$('#board').hidden||action==='fly'&&$('#fly').hidden)return
 release()
 if(rig[action](point)===false)return
 sync();showMode()
}
function focusAt(e){
 if(!inside||photo||trip)return
 mode('inspect',draw.pick(e.clientX/innerWidth,1-e.clientY/innerHeight,mainCamera))
}
function menuText(i){
 selected=i
 const w=works[i]
 for(const el of all('.name'))el.textContent=w.name
 for(const el of all('.french'))el.textContent=w.fr+'  ·  '+w.year
 $('#count').textContent=two(i+1)+'  /  '+two(total)
 $('#enter').setAttribute('aria-label','进入'+w.name)
 hour.value=activeDay=w.day
 paintTime()
}
function paintTime(){
 const i=Math.round(+hour.value),ticks=all('.ticks button')
 ticks.forEach((el,n)=>el.classList.toggle('active',i===n))
 hour.setAttribute('aria-valuetext',ticks[i].textContent)
}
function updateTime(value){
 hour.value=value;works[selected].day=+hour.value
 paintTime()
}
function setPose(p){
 pose={...p};pitch=p.pitch;yaw=p.yaw
}
function release(){
 keys.clear();speed.x=speed.z=roll=0;grab=pinch=lastTap=null;stick.x=stick.z=0
 rig?.stop()
 $('#stick div').style.transform=''
}
function setPhoto(value){
 photo=value
 body.classList.toggle('photo',photo);$('#hud').inert=photo
 if(photo)$('#cue').hidden=true
}
function changeScene(entering,i){
 if(inside)worlds[selected].voyage?.land()
 inside=entering;body.classList.toggle('world',inside)
 menuText(i);setPose(inside?spawn(i):home(i))
 rig=inside?new CameraRig(worlds[i],pose,defaultLens(i),works[i].pace):null
 if(rig)sync()
 showMode()
 canvas.classList.remove('on-art');hover=-1;previewSide=0
}
function travel(kind,i=selected){
 if(panel.open||!Number.isInteger(i)||!works[i])return
 if(trip){
  if(trip.kind==='look'&&(kind==='enter'||kind==='look'))trip.queued={kind,i}
  if(trip.kind==='enter'&&kind==='back')trip.queued={kind,i}
  return
 }
 release();setPhoto(false);document.activeElement?.blur()
 if(kind==='look'&&i===selected&&inside)kind='reset'
 const length=kind==='look'?.94:kind==='reset'?.58:kind==='enter'&&approach(pose,i).depth<2.65?.86:1.34
 trip={kind,i,start:now(),length:reduced?.32:length,from:{...pose},prev:selected,swapped:false}
 if(kind==='look'||kind==='enter')menuText(i)
 body.classList.toggle('passing',kind!=='look')
}
function blendPose(a,b,f){
 for(const key of ['x','y','z','pitch'])pose[key]=lerp(a[key],b[key],f)
 pose.yaw=a.yaw+turn(b.yaw-a.yaw)*f
 yaw=pose.yaw;pitch=pose.pitch
}
function transition(time){
 const tr=trip,{kind,i,from}=tr
 const u=clamp((time-tr.start)/tr.length,0,1),m=ease(u)
 const entering=kind==='enter',exiting=kind==='back'
 const mid=entering?.78:exiting?.21:.5
 const jumped=kind==='look'&&(Math.abs(turn(works[i].angle-from.yaw))>1.8||Math.hypot(from.x,from.z)>3)
 const simple=reduced||jumped||kind==='reset'
 const pivot=simple?.5:mid
 const amount=simple?Math.sin(u*Math.PI)**2:Math.exp(-(((u-pivot)/.125)**2))*(entering?.18:.86)
 $('#wash').style.opacity=kind==='look'&&!simple?'0':String(amount)
 if(simple){
  if(!tr.swapped&&u>=.5){
   changeScene(entering||kind==='reset'&&inside,i)
   tr.swapped=true
  }
 }else if(kind==='look'){
  blendPose(from,home(i),m)
 }else{
  const near=front(i,.94*Math.min(height,width/aspect)/2/Math.tan(T.MathUtils.degToRad(hallLens()/2)))
  near.y=center;near.pitch=0
  if(u>=mid&&!tr.swapped){changeScene(entering,i);tr.swapped=true}
  if(entering&&u<mid){
   const dist=approach(from,i).depth
   if(dist<2.62){
    const close=front(i,Math.min(2.26,dist*.94))
    near.x=close.x;near.z=close.z
   }
   const f=ease(u/mid)
   const distAtSeam=approach(near,i).depth
   const seamLens=T.MathUtils.radToDeg(2*Math.atan(.994*Math.min(height,width/aspect)/(2*distAtSeam)))
   tr.lens=lerp(hallLens(),seamLens,f)
   blendPose(from,near,f)
  }else if(exiting&&u>=mid)blendPose(near,home(i),ease((u-mid)/(1-mid)))
 }
 if(u>=1){
  trip=null;$('#wash').style.opacity=0;body.classList.remove('passing')
  if(tr.queued)travel(tr.queued.kind,tr.queued.i)
 }
}
function walk(dt){
 const press=(a,b)=>+(keys.has(a)||keys.has(b))
 const forward=press('KeyW','ArrowUp')-press('KeyS','ArrowDown')-stick.z
 const lateral=press('KeyD','ArrowRight')-press('KeyA','ArrowLeft')+stick.x
 if(inside){
  rig.step(dt,{forward,right:lateral,up:press('KeyE','PageUp')-press('KeyQ','PageDown'),fast:keys.has('ShiftLeft')||keys.has('ShiftRight')})
  sync()
  return
 }
 const damping=1-Math.exp(-dt*17)
 pose.yaw+=(yaw-pose.yaw)*damping;pose.pitch+=(pitch-pose.pitch)*damping
 const rate=(keys.has('ShiftLeft')?1.7:1)*2.77/Math.max(1,Math.hypot(forward,lateral))
 const cos=Math.cos(pose.yaw),sin=Math.sin(pose.yaw)
 speed.x=lerp(speed.x,(lateral*cos-forward*sin)*rate,damping)
 speed.z=lerp(speed.z,(-lateral*sin-forward*cos)*rate,damping)
 const step=roll*(1-Math.exp(-dt*10))
 roll-=step
 if(Math.abs(speed.x)+Math.abs(speed.z)+Math.abs(step)>.001){
  const n=Math.ceil(dt*100)
  for(let j=0;j<n;j++)Object.assign(pose,galleryMove(pose.x+(speed.x*dt-sin*step)/n,pose.z+(speed.z*dt-cos*step)/n))
 }
 let best=-1,score=0
 for(let i=0;i<total;i++){
  const a=approach(pose,i)
  if(a.enter){travel('enter',i);return}
  const az=works[i].angle+Math.atan2(a.side,a.depth)
  const k=Math.cos(az-pose.yaw)
  if(k>score){score=k;best=i}
 }
 if(best!==selected&&best>=0)menuText(best)
}
function preview(i,target=frames[i],initial=false){
 const a=approach(pose,i),sp={...worlds[i].spawn}
 // Off-axis perspective keeps the virtual window fixed as the eye moves.
 const proximity=initial?0:clamp(1-a.depth/7,0,1)
 const path=trip?.kind==='enter'&&i===selected?ease(clamp((now()-trip.start)/trip.length/.78,0,1)):0
 if(portrait&&path>0){
  const end=spawn(i)
  for(const k of ['x','y','z','pitch'])sp[k]=lerp(sp[k],end[k],path)
  sp.yaw+=turn(end.yaw-sp.yaw)*path
 }
 const parallax=initial?0:(1-path)*Math.tanh(a.side*(.31+.52*proximity))
 const off=parallax*works[i].offset,up=initial?0:(pose.y-1.57)*.33*(1-path)
 const anchor=works[i].anchor,ratio=width/height
 const frameLens=T.MathUtils.radToDeg(2*Math.atan(Math.tan(T.MathUtils.degToRad(defaultLens(i)/2))*Math.max(1,aspect/ratio)))
 setCamera(camera,sp,lerp(worlds[i].fov,frameLens,path),ratio)
 camera.translateX(off);camera.translateY(up);camera.updateMatrixWorld()
 const m=camera.projectionMatrix.elements
 m[8]=-off*m[0]/anchor;m[9]=-up*m[5]/anchor
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
 draw(worlds[i],camera,target,clock,works[i].day)
}
const volume=works.map(()=>0)
function render(time){
 const dt=pause?0:clamp(time-previous,0,.07);previous=time
 if(!pause){
  clock+=dt*(reduced?.20:1)
  if(trip)transition(time)
  else if(!panel.open)walk(dt)
  activeDay=lerp(activeDay,+hour.value,1-Math.exp(-dt*16))
  if(Math.abs(activeDay-(+hour.value))<.0005)activeDay=+hour.value
 }
 renderer.info.reset()
 if(!inside){
  // Visible works take turns updating. A moving observer gets immediate parallax.
  const moving=!!trip||!!grab||Math.hypot(speed.x,speed.z,roll)>.01
  if((moving&&!touch)||frame%2===0)preview(selected)
  if(!trip&&frame%(moving?2:4)===1){
   for(let n=0;n<total;n++){
    previewSide=(previewSide+1)%total
    const i=previewSide,a=approach(pose,i)
    if(i===selected||Math.cos(works[i].angle+Math.atan2(a.side,a.depth)-pose.yaw)<.24)continue
    preview(i);break
   }
  }
 }
 setCamera(mainCamera,pose,lens(),aspect)
 if(inside)draw(worlds[selected],mainCamera,null,clock,activeDay)
 else {
  lamp=lerp(lamp,lampTarget,reduced?1:1-Math.exp(-dt*3.55))
  hall.update(clock,lamp);renderer.render(hall.scene,mainCamera)
 }
 for(let i=0;i<total;i++)volume[i]=inside?+(i===selected):approach(pose,i).gain
 audio.mix(volume)
 frame++
}
function tick(){
 render(now());requestAnimationFrame(tick)
}
function hit(e){
 if(inside||trip||photo)return -1
 cursor.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)
 ray.setFromCamera(cursor,mainCamera)
 return hall.art.indexOf(ray.intersectObjects(hall.art,false)[0]?.object)
}
function soundUI(){
 const active=audio.active
 $('#sound').classList.toggle('playing',active)
 $('#sound use').setAttribute('href',active?'#soundwave':'#silent')
 $('#sound').setAttribute('aria-label',active?'关闭声音':'开启声音')
 $('#sound').title=(active?'关闭':'开启')+'声音 (M)'
}
function gesture(e){
 if(!audio.started&&e.target.closest?.('#sound')==null&&e.code!=='KeyM'){
  audio.start();soundUI()
 }
}
function dialog(index){
 release();$('#catalog').hidden=!index;$('#instructions').hidden=index
 $('h2').textContent=index?'作品目录':'操作指南'
 if(index)for(const [id,el] of all('#catalog button').entries())el.setAttribute('aria-current',String(id===selected))
 panel.showModal();panel.scrollTop=0
 if(index)$('#catalog [aria-current="true"]').scrollIntoView({block:"nearest"})
}
function listen(){
 window.addEventListener('resize',fit)
 window.addEventListener('blur',release)
 document.addEventListener('visibilitychange',()=>{release();audio.visible(!document.hidden)})
 document.addEventListener('pointerdown',gesture,true)
 document.addEventListener('keydown',gesture,true)
 canvas.addEventListener('wheel',e=>{
  e.preventDefault()
  if(trip||panel.open)return
  const delta=clamp(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?360:1),-360,360)
  if(inside)rig.wheel(delta,e.ctrlKey||e.metaKey)
  else roll=clamp(roll-delta*.007,-5,5)
 },{passive:false})
 canvas.addEventListener('dblclick',e=>{if(e.pointerType!=='touch'&&!e.sourceCapabilities?.firesTouchEvents)focusAt(e)})
 canvas.addEventListener('pointerdown',e=>{
  if(inside&&grab&&!pinch&&e.pointerType==='touch'){
   grab.drag=true
   pinch={id:e.pointerId,px:e.clientX,py:e.clientY}
   lastTap=null
   pinch.distance=Math.hypot(e.clientX-grab.px,e.clientY-grab.py)
   canvas.setPointerCapture(e.pointerId)
   return
  }
  if(grab||trip||e.button!==0)return
  document.activeElement?.blur()
  grab={id:e.pointerId,x:e.clientX,y:e.clientY,px:e.clientX,py:e.clientY,yaw,pitch,drag:false}
  canvas.setPointerCapture(e.pointerId)
 })
 canvas.addEventListener('pointermove',e=>{
  if(!grab){
   if(e.pointerType==='mouse'){
    hover=hit(e);canvas.classList.toggle('on-art',hover>=0)
   }
   return
  }
  if(pinch){
   if(e.pointerId!==grab.id&&e.pointerId!==pinch.id)return
   const finger=e.pointerId===grab.id?grab:pinch
   finger.px=e.clientX;finger.py=e.clientY
   const d=Math.max(8,Math.hypot(pinch.px-grab.px,pinch.py-grab.py))
   rig.wheel(Math.log(Math.max(8,pinch.distance)/d)/.0018,rig.mode!=='detail')
   pinch.distance=d;return
  }
  if(e.pointerId!==grab.id||trip)return
  grab.px=e.clientX;grab.py=e.clientY
  const dx=e.clientX-grab.x,dy=e.clientY-grab.y
  if(Math.hypot(dx,dy)>4)grab.drag=true
  if(grab.drag){
   const k=2.64/Math.max(560,Math.min(1150,innerWidth))*(inside&&rig.mode!=='detail'?clamp(rig.fov/52,.29,1.13):1)
   yaw=grab.yaw+dx*k;pitch=clamp(grab.pitch+dy*k,-1.50,1.50)
   if(rig){rig.yaw=yaw;rig.pitch=pitch}
  }
 })
 function finishPointer(e){
  if(!grab)return
  if(pinch&&(e.pointerId===pinch.id||e.pointerId===grab.id)){
   const next=e.pointerId===grab.id?pinch:grab
   grab={...next,x:next.px,y:next.py,yaw,pitch,drag:true}
   pinch=null
  }else if(grab.id===e.pointerId)grab=null
 }
 canvas.addEventListener('pointerup',e=>{
  if(pinch){finishPointer(e);return}
  if(!grab||e.pointerId!==grab.id)return
  if(!grab.drag&&!trip){
   if(photo)setPhoto(false)
   else if(inside&&e.pointerType==='touch'){
    if(lastTap&&now()-lastTap.time<.38&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<28)focusAt(e)
    else lastTap={time:now(),x:e.clientX,y:e.clientY}
   }
   else {const i=hit(e);if(i>=0)travel('enter',i)}
  }
  grab=null
 })
 for(const event of ['lostpointercapture','pointercancel'])canvas.addEventListener(event,finishPointer)
 const pad=$('#stick')
 const joy=e=>{
  if(!pad.hasPointerCapture(e.pointerId))return
  const b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,z=e.clientY-b.top-b.height/2
  const r=Math.max(25,Math.hypot(x,z))
  stick.x=x/r;stick.z=z/r
  $('#stick div').style.transform='translate('+stick.x*23+'px,'+stick.z*23+'px)'
 }
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);joy(e)}
 pad.onpointermove=joy
 pad.onlostpointercapture=pad.onpointercancel=()=>{stick.x=stick.z=0;$('#stick div').style.transform=''}
 $('#light').onclick=()=>{
  if(inside||trip)return
  lampTarget=1-lampTarget
  body.classList.toggle('evening',!!lampTarget)
  $('#light').setAttribute('aria-pressed',String(!!lampTarget))
  $('#light').setAttribute('aria-label',lampTarget?'切换日光展厅':'切换暮光展厅')
  $('#light').title=(lampTarget?'切换日光展厅':'切换暮光展厅')+' (L)'
  $('#light use').setAttribute('href',lampTarget?'#sunIcon':'#moonIcon')
 }
 $('#index').onclick=()=>dialog(true)
 $('#help').onclick=()=>dialog(false)
 $('#close').onclick=()=>panel.close()
 panel.onclick=e=>{const b=panel.getBoundingClientRect();if(e.target===panel&&(e.clientX<b.x||e.clientY<b.y||e.clientX>b.right||e.clientY>b.bottom))panel.close()}
 $('#sound').onclick=()=>{audio.toggle();soundUI()}
 for(const button of all('#lift button')){
  button.onpointerdown=e=>{button.setPointerCapture(e.pointerId);keys.add(button.dataset.key)}
  button.onlostpointercapture=()=>keys.delete(button.dataset.key)
 }
 $('#board').onclick=()=>mode('board')
 $('#fly').onclick=()=>mode('fly')
 $('#leave').onclick=()=>mode('leave')
 $('#back').onclick=()=>travel('back')
 $('#restore').onclick=()=>travel('reset')
 $('#camera').onclick=()=>setPhoto(true)
 $('#expand').onclick=async()=>{
  if(!document.fullscreenEnabled)return
  try{
   if(document.fullscreenElement)await document.exitFullscreen()
   else await document.documentElement.requestFullscreen()
  }catch{$('#expand').title='当前浏览器未允许全屏'}
 }
 document.addEventListener('fullscreenchange',()=>{
  const active=document.fullscreenElement
  $('#expand use').setAttribute('href',active?'#contract':'#full')
  $('#expand').title=active?'退出全屏 (F)':'全屏 (F)'
 })
 if(!document.fullscreenEnabled)$('#expand').hidden=true
 $('#prev').onclick=()=>travel('look',(selected+total-1)%total)
 $('#next').onclick=()=>travel('look',(selected+1)%total)
 $('#enter').onclick=$('#invitation').onclick=()=>travel('enter')
 all('.ticks button').forEach((b,i)=>{b.onclick=()=>updateTime(i)})
 hour.oninput=()=>updateTime(+hour.value)
 window.addEventListener('keyup',e=>keys.delete(e.code))
 window.addEventListener('keydown',e=>{
  if(panel.open||e.ctrlKey||e.altKey||e.metaKey)return
  if(e.target===hour&&e.code.startsWith('Arrow')){
   e.preventDefault()
   updateTime(clamp(+hour.value+(['ArrowUp','ArrowRight'].includes(e.code)?.05:-.05),0,3))
   return
  }
  if(e.code==='Enter'&&e.target.closest?.('button'))return
  if(e.code.startsWith('Arrow'))e.preventDefault()
  if(e.repeat)return
  if(trip){
   if(e.code==='Enter'&&trip.kind==='look')travel('enter')
   if(e.code==='Escape'&&trip.kind==='enter')travel('back')
   return
  }
  keys.add(e.code)
  if(e.code==='Escape')photo?setPhoto(false):inside&&(rig.mode==='walk'?travel('back'):mode('leave'))
  else if(e.code==='KeyC')mode('fly')
  else if(e.code==='KeyB'&&selected===1)mode('board')
  else if(e.code==='KeyH')setPhoto(!photo)
  else if(e.code==='KeyM')$('#sound').click()
  else if(e.code==='KeyF')$('#expand').click()
  else if(e.code==='KeyR')travel('reset')
  else if(e.key==='?')dialog(false)
  else if(!inside){
   if(e.code==='KeyL')$('#light').click()
   if(e.code==='Enter')travel('enter')
   if(/^Digit[1-8]$/.test(e.code))travel('look',Number(e.code.slice(-1))-1)
  }
 })
}
function inspectors(){
 window.__THREE_GAME_DIAGNOSTICS__={get renderer(){return {...renderer.info.render,...renderer.info.memory,render:{...renderer.info.render},memory:{...renderer.info.memory}}},get state(){
  return {pose:{...pose},lamp,mode:rig?.mode,fov:lens(),focus:rig?.mode==='detail'?rig.focus:null,selected,inside,photo,day:activeDay,trip:trip?.kind,frame,audio:audio.status(),volume:[...volume]}
 }}
 window.__THREE_GAME_TEST_HOOKS__={
  moveTo(p){if(rig){Object.assign(rig.pose,p);rig.align();sync()}else setPose({...pose,...p});render(now())},
  setPausedForScreenshot(value){pause=value},
  async setState(name){
   const i=['gallery',...works.map(w=>w.key)].indexOf(name)
   if(i<0)throw Error(name)
   release();clock=2;trip=null;setPhoto(false);changeScene(i>0,Math.max(0,i-1))
   for(let j=0;j<total;j++)preview(j)
   render(now());return {state:name}
  }}
}
// Allow a paint before compiling geometry and shaders for the next work.
// Background tabs can postpone animation frames until the visitor returns.
async function progress(fraction,title){
 $('#load').style.setProperty('--progress',fraction)
 $('#load small').textContent=title
 await new Promise(done=>document.hidden?setTimeout(done,0):requestAnimationFrame(()=>setTimeout(done,0)))
}
async function init(){
 await progress(.045,'光影与色彩')
 renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 renderer.info.autoReset=false
 camera=new T.PerspectiveCamera(53,1,.05,360)
 mainCamera=camera.clone()
 fit()
 draw=painter(renderer)
 const w=touch?720:1120
 frames=works.map(()=>new T.WebGLRenderTarget(w,Math.round(w*height/width),{depthBuffer:false}))
 hall=gallery(frames)
 worlds=[]
 hall.bake(renderer)
 const cv=document.createElement('canvas')
 cv.width=608;cv.height=Math.round(cv.width*height/width)
 const ctx=cv.getContext('2d'),im=ctx.createImageData(cv.width,cv.height)
 // Downsample, gamma encode and orient the catalogue on the GPU in one pass.
 const pixels=new Uint8Array(im.data.buffer),thumb=new T.WebGLRenderTarget(cv.width,cv.height,{depthBuffer:false})
 const card=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  depthTest:false,depthWrite:false,uniforms:{painting:{value:null}},
  vertexShader:'varying vec2 at;void main(){at=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D painting;varying vec2 at;void main(){gl_FragColor=vec4(pow(texture2D(painting,at).rgb,vec3(1./2.2)),1.);}'
 }))
 card.frustumCulled=false
 for(let i=0;i<total;i++){
  const titleText=two(i+1)+' / '+two(total)+'　'+works[i].name
  await progress(.1+i*.89/total,titleText)
  worlds[i]=factories[works[i].key]();worlds[i].index=i
  await progress(.1+(i+.58)*.89/total,titleText)
  preview(i,frames[i],true)
  card.material.uniforms.painting.value=frames[i].texture
  renderer.setRenderTarget(thumb);renderer.render(card,camera);renderer.setRenderTarget(null)
  renderer.readRenderTargetPixels(thumb,0,0,cv.width,cv.height,pixels)
  ctx.putImageData(im,0,0)
  const btn=document.createElement('button'),img=new Image()
  img.src=cv.toDataURL('image/jpeg',.86);img.alt=''
  const title=document.createElement('span'),date=document.createElement('small')
  title.textContent=works[i].name;date.textContent=works[i].year
  btn.setAttribute('aria-label',two(i+1)+' '+works[i].name+' '+works[i].place)
  btn.dataset.work=i
  img.alt=''
  const info=document.createElement('em')
  info.textContent=two(i+1)+'　'+works[i].place
  title.append(date);btn.append(img,title,info);$('#catalog').append(btn)
  btn.onclick=()=>{panel.close();travel('look',i)}
 }
 thumb.dispose();card.material.dispose();card.geometry.dispose()
 await progress(1,'光影与色彩')
 fit();changeScene(false,0)
 listen();soundUI()
 if(testing)inspectors()
 tick()
 $('#load').classList.add('done')
 if(testing)$('#load').hidden=true
}
const ready=init()
if(testing)window.__THREE_GAME_TEST_HOOKS__={
 async setState(name){await ready;return window.__THREE_GAME_TEST_HOOKS__.setState(name)},
 async setPausedForScreenshot(value){await ready;return window.__THREE_GAME_TEST_HOOKS__.setPausedForScreenshot(value)}
}
ready.catch(e=>{console.error(e);$('#load small').textContent='展厅未能加载，请开启浏览器的 WebGL 2 硬件加速后重新打开。'})
