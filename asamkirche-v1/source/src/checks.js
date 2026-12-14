import {verifyAudio} from './organ.js'
// Used only by the QA build. Execute normal controls and rendering before fixed comparison frames.
export async function checks({step,render,note,camera,capture,renderer}) {
  note('Audio '+JSON.stringify(await verifyAudio()))
  const event=(code,type='keydown')=>window.dispatchEvent(new KeyboardEvent(type,{code}))
  const advance=(n)=>{for(let i=0;i<n;i++)step(1/60)}
  const key=(code,n)=>{event(code);advance(n);event(code,'keyup');advance(50)}
  const click=id=>document.getElementById(id).click()
  const verify=(label,ok)=>{note((ok?'PASS ':'ERROR ')+label+' '+camera.position.toArray().map(v=>v.toFixed(3)).join(','))}
  const pos=camera.position
  key('KeyW',129)
  verify('walk',pos.z<6&&pos.z>2)
  key('KeyD',94)
  verify('pew guard',pos.x<.71&&pos.x>.6)
  key('Home',95);key('KeyD',139);key('KeyW',389)
  verify('side aisle',pos.x>2.95&&pos.z<-2)
  key('KeyW',192);verify('steps',pos.z===-6.373&&pos.y>1.96)
  key('Home',92);key('ArrowUp',111);verify('look',camera.rotation.x>1.55)
  key('Home',100);click('next');advance(94)
  verify('altar view',Math.abs(pos.z+3.34)<.05)
  click('next');advance(98);verify('vault view',camera.rotation.x>1.54)
  key('KeyH',1);verify('hide',document.getElementById('hud').inert)
  key('Slash',1);verify('guide',!document.getElementById('hud').inert&&document.getElementById('guide').open)
  click('close');key('Home',96);click('photo');click('grid')
  const f=document.getElementById('fov');f.value=47;f.dispatchEvent(new Event('input'));advance(99)
  verify('photo zoom',Math.abs(camera.fov-47)<.01)
  await capture()
  click('quit');key('Home',97)
  const waitFrame=()=>new Promise(ok=>requestAnimationFrame(ok))
  for(let i=0;i<8;i++){render(.017);await waitFrame()}
  let start=performance.now()
  event('KeyW')
  for(let i=0;i<70;i++){step(1/60);render(.01666);await waitFrame()}
  event('KeyW','keyup')
  note('WebGL2 navigation '+renderer.domElement.width+'x'+renderer.domElement.height+' '+(70000/(performance.now()-start)).toFixed(1)+' FPS')
  note('GL error '+renderer.getContext().getError())
  key('Home',100)
}
