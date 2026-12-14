import * as T from '../vendor/three.module.js'
import {createOrgan} from './organ.js'

const icons={
  sunrise:'<path d="M2 17h20M5 20h14M7 14a5 5 0 0 1 10 0M12 6V3M4 13H2M22 13h-2M5 6l2 2M19 6l-2 2"/>',
  sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.2 2.2m11.2 11.2 2.2 2.2M4.2 19.8l2.2-2.2M17.6 6.4l2.2-2.2"/>',
  dusk:'<path d="M2 16h20M5 19h14M9 22h6M5.5 16a6.5 6.5 0 0 1 13 0M12 6V2M3.5 6l2.3 2.4M20.5 6l-2.3 2.4M4 12H2m20 0h-2"/>',
  moon:'<path d="M20.7 14.1A9 9 0 0 1 9.9 3.3a9 9 0 1 0 10.8 10.8Z"/><path d="M17 3v6M14 6h6"/>',
  mute:'<path d="M11 4 6 9H2v6h4l5 5zM16 9.5l5 5m0-5-5 5"/>',
  play:'<path d="M11 4 6 9H2v6h4l5 5zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>',
  photo:'<path d="M4 7h3l2-3h6l2 3h3q2 0 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  full:'<path d="M4 10V4h6M14 4h6v6M4 14v6h6M14 20h6v-6"/>',
  exit:'<path d="M4 10h6V4M14 4v6h6M4 14h6v6M14 20v-6h6"/>',
  help:'<circle cx="12" cy="12" r="9.25"/><path d="M9.3 9a2.8 2.8 0 1 1 4.2 2.34c-1.2.8-1.5 1.17-1.5 2.4M12 16.5v.2"/>',
  hide:'<path d="m3 3 18 18M8.8 5.7Q16 3 22 12a21 21 0 0 1-3.2 3.9M5.1 7.4 2 12q5.6 8.6 14.2 5.9M9 10a3.4 3.4 0 0 0 5 5"/>',
  mouse:'<rect x="5.5" y="2" width="13" height="20" rx="6.5"/><path d="M12 6v4"/>',
  left:'<path d="m14.5 6-6 6 6 6"/>',right:'<path d="m9.5 6 6 6-6 6"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  grid:'<rect x="2" y="3" width="20" height="18" rx="1.5"/><path d="M8.67 3v18m6.66 0V3M2 9h20M2 15h20"/>',
  compass:'<path d="m15.6 8.4-2 5.2-5.2 2 2-5.2z"/><circle cx="12" cy="12" r="9"/>'
}
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>'
const emblem='<svg class="emblem" viewBox="-26 -26 52 52" aria-hidden="true">'+Array.from({length:48},(_,i)=>'<path transform="rotate('+i*7.5+')" d="M0 12v'+(i%2?6:i%6?10:13)+'"/>').join('')+'<circle r="10"/><circle r="8.3"/><path style="stroke-width:1.5" d="M0 -6V6M-4-2h8"/></svg>'
const $=id=>document.getElementById(id)
const action=(id,name,k)=>'<button class="icon" type="button" id="'+id+'" title="'+name+'" aria-label="'+name+'">'+svg(k)+'</button>'
const modes=['晨曦微光','午后圣光','黄金暮色','深夜烛火']
const views=[
  ['中殿',0,8.55,0,.235,68],
  ['主祭坛',0,-3.34,0,.49,74],
  ['天顶壁画',0,.28,0,1.546,82],
  ['洛可可回廊',-.36,4.87,-.94,.53,69],
  ['管风琴',0,-2.22,Math.PI,.335,66]
]
const clamp=T.MathUtils.clamp, damp=T.MathUtils.damp
const ui=`
  <div class="shades"></div>
  <header><div id="brand">${emblem}<div><h1>ASAMKIRCHE</h1><p>慕尼黑<span>·</span>阿桑教堂</p></div></div>
    <div id="tools">
      ${action('music','管风琴 · M','mute')}${action('photo','摄影模式 · P','photo')}${action('full','全屏 · F','full')}${action('hide','隐藏界面 · H 或双击恢复','hide')}${action('help','操作指南 · ?','help')}
    </div>
  </header>
  <footer>
    <div id="hint"><span class="key">W</span><span class="key">A</span><span class="key">S</span><span class="key">D</span> 移动 <i></i>${svg('mouse')} 拖动环视</div>
    <div id="modes" class="dock">${modes.map((l,i)=>'<button data-mode="'+i+'" title="'+l+' · '+(i+1)+'">'+svg(['sunrise','sun','dusk','moon'][i])+l+'</button>').join('')}</div>
    <nav>${action('prev','上个视角 · [','left')}<span id="place"></span>${action('next','下个视角 · ]','right')}</nav>
  </footer>
  <div id="photobar" class="dock">
    <label>视角<input type="range" id="fov" min="32" max="94" step="1"><output id="degrees"></output></label>
    <label>曝光<input type="range" id="exp" min="-1.5" max="1.5" step="0.1" value="0"><output id="ev">0 EV</output></label>
    ${action('grid','构图网格 · G','grid')}
    <button id="snap">${svg('photo')} 保存照片</button>${action('quit','退出摄影 · P','close')}
  </div>
  <div id="lines" hidden></div>
  <div id="touch"><b></b></div>
  <dialog id="guide"><div>${action('close','关闭','close')}<h2>漫游指南</h2></div>
  ${[['前后左右移动','W A S D'],['环视与仰望','鼠标拖动 / 方向键'],['调整视角','滚轮'],['返回中殿','Home'],['切换观景位置','[　]'],['切换光照','1　2　3　4'],['管风琴与混响','M'],['摄影模式 / 构图网格','P　/　G'],['保存无界面照片','空格'],['隐藏或恢复界面','H / 双击画面'],['全屏','F']].map(([l,k])=>'<div class="item">'+l+'<span>'+k+'</span></div>').join('')}
  <p>触屏可用左下方摇杆移动，在画面上滑动环视。双击画面恢复界面。</p></dialog>`
export function controls({camera,canvas,onMode,onSave}){
  $('hud').innerHTML=ui
  const toast=document.createElement('div');toast.id='toast';document.body.append(toast)
  const hud=$('hud'),guide=$('guide'),stick=$('touch')
  let yaw=0,pitch=.235,fov=68,photo=false,hidden=false,playing=false,view=0,atView=true,trip=null
  let drag=null,pad=null,axisX=0,axisY=0,vX=0,vZ=0,clearToast,exposure=0,lastTouch=0
  const keys=new Set(),organ=createOrgan()
  const tell=str=>{toast.textContent=str;toast.classList.add('on');clearTimeout(clearToast);clearToast=setTimeout(()=>toast.classList.remove('on'),1900)}
  function go(index){
    view=(index+views.length)%views.length
    const [label,x,z,a,p,f]=views[view]
    $('place').textContent=label
    let r=camera.rotation.y
    yaw=r+Math.atan2(Math.sin(a-r),Math.cos(a-r));pitch=p;fov=f
    // Return from a side aisle via a short fade, never through a solid pew.
    if(Math.abs(camera.position.x)>.68){
      camera.position.set(x,1.62,z)
      canvas.animate([{opacity:.18},{opacity:1}],{duration:490})
    }
    trip={t:0,from:camera.position.clone(),x,z,ry:r,rx:camera.rotation.x,f:camera.fov}
    vX=vZ=0;atView=true;readouts()
  }
  function manual(){
    if(trip){trip=null;pitch=camera.rotation.x;yaw=camera.rotation.y;fov=camera.fov}
    if(atView){$('place').textContent='自由漫游';atView=false}
  }
  function select(i){
    onMode(i)
    document.querySelectorAll('[data-mode]').forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)))
  }
  function readouts(){
    $('fov').value=fov;$('degrees').textContent=Math.round(fov)+'°'
    $('ev').textContent=(exposure>0?'+':'')+exposure.toFixed(1)+' EV'
  }
  function hide(){
    hidden=!hidden;hud.classList.toggle('hidden',hidden)
    hud.inert=hidden;canvas.classList.toggle('clear',hidden)
    if(hidden)tell('按 H 或双击画面恢复界面')
    else toast.classList.remove('on')
  }
  function photography(){
    if(hidden)hide()
    photo=!photo;hud.classList.toggle('photo',photo)
    $('lines').hidden=true;$('grid').setAttribute('aria-pressed','false')
    if(!photo){exposure=0;$('exp').value=0}
    readouts()
  }
  function toggleGrid(){
    if(!photo)return
    $('lines').hidden=!$('lines').hidden;$('grid').setAttribute('aria-pressed',String(!$('lines').hidden))
  }
  async function sound(){
    playing=!playing
    $('music').innerHTML=svg(playing?'play':'mute');$('music').setAttribute('aria-pressed',String(playing))
    try{await organ.setPlaying(playing);if(!hidden)tell(playing?'管风琴 · Abendlicht':'已静音')}
    catch{playing=false;$('music').innerHTML=svg('mute');$('music').setAttribute('aria-pressed','false');tell('声音未能启动，请再次点击')}
  }
  const reset=()=>{keys.clear();axisX=axisY=vX=vZ=0;pad=drag=null;stick.firstChild.style.transform=''}
  function help(){reset();if(hidden)hide();if(guide.open)guide.close();else guide.showModal()}
  async function full(){
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
    catch{tell('可使用浏览器全屏键 F11')}
  }
  document.addEventListener('fullscreenchange',()=>$('full').innerHTML=svg(document.fullscreenElement?'exit':'full'))
  async function save(){
    try{await onSave();tell('已生成无界面照片')}
    catch{tell('保存失败，请检查浏览器下载权限')}
  }
  const actions={music:sound,photo:photography,full,hide,help,prev:()=>go(view-1),next:()=>go(view+1),quit:photography,grid:toggleGrid,close:help,snap:save}
  for(const [k,fn] of Object.entries(actions))$(k).onclick=()=>{$(k).blur();fn()}
  for(const el of document.querySelectorAll('[data-mode]'))el.onclick=()=>{el.blur();select(+el.dataset.mode)}
  $('exp').oninput=e=>{exposure=+e.target.value;readouts()}
  $('fov').oninput=e=>{manual();fov=+e.target.value;readouts()}
  guide.addEventListener('click',e=>{if(e.target===guide)guide.close()})
  let lastTouchStamp=-1000
  canvas.addEventListener('dblclick',e=>{if(e.timeStamp-lastTouchStamp>620)hide()})
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return
    if(e.pointerType==='touch'){lastTouchStamp=e.timeStamp;if(e.timeStamp-lastTouch<295&&lastTouch>0){hide();lastTouch=0;return}lastTouch=e.timeStamp}
    canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,id:e.pointerId}
  })
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(dx||dy)manual()
    const sensitivity=(e.pointerType==='touch'?.0051:.00336)*fov/68
    yaw-=dx*sensitivity;pitch=clamp(pitch-dy*sensitivity,-1.469,1.567)
    drag.x=e.clientX;drag.y=e.clientY
  })
  canvas.onlostpointercapture=()=>{drag=null}
  canvas.addEventListener('wheel',e=>{e.preventDefault();manual();fov=clamp(fov+Math.sign(e.deltaY)*3.4,32,94);readouts()},{passive:false})
  stick.onpointerdown=e=>{pad=e.pointerId;stick.setPointerCapture(pad);stick.onpointermove(e)}
  stick.onpointermove=e=>{
    if(e.pointerId!==pad)return
    const rc=stick.getBoundingClientRect(),x=(e.clientX-rc.left-rc.width/2)/31,y=(e.clientY-rc.top-rc.height/2)/31,l=Math.max(1,Math.hypot(x,y))
    axisX=x/l;axisY=y/l;stick.firstChild.style.transform='translate('+axisX*26+'px,'+axisY*26+'px)'
  }
  stick.onlostpointercapture=()=>{axisX=axisY=0;pad=null;stick.firstChild.style.transform=''}
  const bindings={KeyH:hide,KeyP:photography,KeyF:full,KeyM:sound,KeyG:toggleGrid,Space:save,Slash:help,Home:()=>go(0),BracketLeft:actions.prev,BracketRight:actions.next}
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||guide.open)return
    const k=e.code
    if(k==='Escape'){if(hidden)hide();else if(photo)photography();return}
    if(e.target.tagName==='INPUT'&&k.startsWith('Arrow'))return
    if(e.target.tagName==='BUTTON'&&k==='Space')return
    if(k==='Space'||k.startsWith('Arrow')||k==='Home')e.preventDefault()
    keys.add(k);if(e.repeat)return
    if(/^Digit[1-4]$/.test(k))select(Number(k[5])-1)
    else bindings[k]?.()
  })
  window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',reset)
  window.addEventListener('pagehide',e=>{if(!e.persisted)organ.dispose()})
  $('place').textContent=views[0][0];select(1)
  function step(dt) {
    const active=k=>Number(keys.has(k))
    let x=active('KeyD')-active('KeyA')+axisX,z=active('KeyS')-active('KeyW')+axisY
    const dx=active('ArrowLeft')-active('ArrowRight'),dy=active('ArrowUp')-active('ArrowDown')
    if(x||z||dx||dy)manual()
    const pos=camera.position,r=camera.rotation
    if(trip){
      trip.t=Math.min(1,trip.t+dt/1.42)
      const t=trip.t*trip.t*(3-2*trip.t),mix=T.MathUtils.lerp
      pos.x=mix(trip.from.x,trip.x,t);pos.z=mix(trip.from.z,trip.z,t)
      r.y=mix(trip.ry,yaw,t);r.x=mix(trip.rx,pitch,t);camera.fov=mix(trip.f,fov,t)
      if(trip.t===1)trip=null
    }else{
      pitch=clamp(pitch+dy*dt*1.16,-1.469,1.567);yaw+=dx*dt*1.46
      r.y=damp(r.y,yaw,19,dt);r.x=damp(r.x,pitch,19,dt);camera.fov=damp(camera.fov,fov,13,dt)
      const speed=(photo?.86:keys.has('ShiftLeft')?2.86:1.78)/Math.max(1,Math.hypot(x,z))
      const a=Math.cos(r.y),b=Math.sin(r.y)
      vX=damp(vX,(a*x+b*z)*speed,12,dt);vZ=damp(vZ,(-b*x+a*z)*speed,12,dt)
      const move=(ax,az)=>{
        let X=clamp(pos.x+ax,-3.036,3.036),Z=clamp(pos.z+az,-6.373,10.15)
        if(Math.abs(X)>.702&&Math.abs(X)<2.955&&Z>-4.04&&Z<7.15)return
        pos.x=X;pos.z=Z
      }
      move(vX*dt,0);move(0,vZ*dt)
    }
    const stair=T.MathUtils.smoothstep(-pos.z,5.73,6.49)
    pos.y=1.62+.38*stair
    camera.updateProjectionMatrix()
    return 2**exposure
  }
  return step
}
