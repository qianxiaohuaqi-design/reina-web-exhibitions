import {chromium} from 'playwright'
import {PNG} from 'pngjs'
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const base=process.env.ASAM_URL || 'http://127.0.0.1:18272/'
const report={errors:[],frames:[]}
const dir='artifacts/visit'
mkdirSync(dir,{recursive:true})
const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu']})
async function pageFor(url,options={}){
  const p=await browser.newPage({viewport:{width:1440,height:900},...options})
  p.on('pageerror',e=>report.errors.push(String(e)))
  p.on('console',c=>{if(['warning','error'].includes(c.type()))report.errors.push(c.text().slice(0,600))})
  p.on('response',r=>{if(r.status()>=400)report.errors.push([r.status(),r.url().slice(0,250)])})
  p.on('requestfailed',r=>report.errors.push([r.failure(),r.url().slice(0,220)]))
  if(url.startsWith('file:'))p.on('request',req=>{if(req.url().startsWith('http'))report.errors.push('Unexpected network request in offline file')})
  await p.goto(url,{waitUntil:'load',timeout:40000})
  await p.locator('#loading').waitFor({state:'detached',timeout:25000})
  return p
}
const diag=p=>p.evaluate(()=>window.__THREE_GAME_DIAGNOSTICS__)
const shot=async(p,name)=>{await p.screenshot({path:dir+'/'+name+'.jpg',quality:93});report.frames.push({name,...await diag(p)})}
const click=(p,id)=>p.locator('#'+id).click({timeout:5000})
const pose=p=>diag(p).then(d=>d.pose)
const sleep=(p,t)=>p.waitForTimeout(t)
const hold=async(p,k,t)=>{await p.keyboard.down(k);await sleep(p,t);await p.keyboard.up(k);await sleep(p,180)}
async function perf(p){
  return await p.evaluate(async()=>{
    const intervals=[],counts=[]
    let last=await new Promise(requestAnimationFrame)
    for(let i=0;i<75;i++){
      const now=await new Promise(requestAnimationFrame)
      intervals.push(now-last);last=now
      counts.push(window.__THREE_GAME_DIAGNOSTICS__.renderer.triangles)
    }
    intervals.sort((a,b)=>a-b)
    return {meanFPS:75000/intervals.reduce((x,y)=>x+y),medianMS:intervals[37],p95MS:intervals[71],maxTriangles:Math.max(...counts)}
  })
}
try{
  const offline=await pageFor(new URL('../阿桑教堂·双击漫游.html',import.meta.url).href)
  await click(offline,'sound')
  await offline.waitForFunction(()=>document.getElementById('message').textContent.includes('晚祷'))
  await click(offline,'sound');await click(offline,'camera')
  const wait=offline.waitForEvent('download',{timeout:9000})
  await click(offline,'shutter')
  const download=await wait
  await download.saveAs(dir+'/shutter.png')
  const img=PNG.sync.read(readFileSync(dir+'/shutter.png'))
  assert.equal(img.width,1440)
  assert.ok(img.data.some((v,i)=>i%4===0&&v>210))
  await sleep(offline,1900);await shot(offline,'photo')
  await click(offline,'exit');await click(offline,'hide');await sleep(offline,420)
  await offline.mouse.click(672,465);await sleep(offline,450)
  assert.equal(await offline.locator('#hud').getAttribute('inert'),null)
  await click(offline,'help');await shot(offline,'manual')
  await click(offline,'up');await sleep(offline,690)
  await offline.close()
  console.log('offline file, audio, PNG, HUD and guide passed',report.errors)
  const p=await pageFor(base+'?qa')
  await sleep(p,400);await shot(p,'entrance')
  report.idle=await perf(p)
  await p.keyboard.down('w')
  report.movement=await perf(p)
  await p.keyboard.up('w');await shot(p,'walk')
  console.log('FPS',report.idle,report.movement)
  assert.ok((await pose(p))[2]<6.72)
  await p.keyboard.press('r');await sleep(p,450)
  await hold(p,'w',1440);await hold(p,'d',860)
  const x=(await pose(p))[0]
  assert.ok(x>.6&&x<=.76,'bench blocking x='+x)
  await p.keyboard.press('h')
  for(const [i,t] of [4,4,4,4,4].entries()){
    if(i===0)await p.keyboard.press(String(t))
    await sleep(p,410);await shot(p,'light'+i)
  }
  for(const k of ['3','1','2']){await p.keyboard.press(k);await sleep(p,145)}
  await sleep(p,1750)
  assert.equal((await diag(p)).mode,1)
  await p.mouse.move(659,750);await p.mouse.down();await p.mouse.move(659,110,{steps:12});await p.mouse.up()
  await sleep(p,500);assert.ok((await pose(p))[3]>1.47)
  await shot(p,'look-up')
  await p.mouse.wheel(0,-120);await sleep(p,500);assert.ok((await pose(p))[5]<60)
  await p.keyboard.press('r');await sleep(p,490)
  await p.keyboard.down('Shift');await hold(p,'w',4500);await p.keyboard.up('Shift')
  const z=(await pose(p))[2]
  assert.ok(z>=-5.57&&z<=-5.47,'altar boundary z='+z)
  await shot(p,'steps')
  for(const [name,v] of Object.entries({
    aisle:[3.13,1.62,3.77,.154,.265,1,68],floor:[.45,1.62,5.41,-.59,.123,2,74],
    vestibule:[-1.87,1.62,9.51,1.08,-.28,0,78],stepsSide:[-3.16,1.62,-5.52,.35,-.755,1,65]
  })){
    await p.evaluate(v=>window.testView(v),v)
    await sleep(p,420);await shot(p,name)
  }
  await p.keyboard.press('r');await p.keyboard.down('w')
  await sleep(p,250);await p.evaluate(()=>window.dispatchEvent(new Event('blur')))
  await p.keyboard.up('w');const rest=(await pose(p))[2];await sleep(p,275)
  assert.equal((await pose(p))[2],rest)
  assert.deepEqual((await diag(p)).wrongColor,[])
  await p.close()
  console.log('movement, light blend, drag, zoom, blur passed',report.errors)
  const touch=await pageFor(base+'?qa',{hasTouch:true,isMobile:true,viewport:{width:390,height:844},deviceScaleFactor:2})
  await shot(touch,'touch')
  const cdp=await touch.context().newCDPSession(touch)
  const drag=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]})
  const stick=await touch.locator('#stick').boundingBox()
  await drag('touchStart',stick.x+43,stick.y+10);await sleep(touch,850);await drag('touchEnd');await sleep(touch,270)
  assert.ok((await pose(touch))[2]<6.6)
  await drag('touchStart',258,540);await drag('touchMove',271,386);await drag('touchEnd');await sleep(touch,425)
  assert.ok((await pose(touch))[3]>.6)
  await touch.getByText('黄金暮色',{exact:true}).tap();await sleep(touch,380);assert.equal((await diag(touch)).mode,2)
  await touch.setViewportSize({width:320,height:600})
  await sleep(touch,360);await shot(touch,'narrow')
  assert.equal(await touch.evaluate(()=>innerWidth),320)
  for(const el of await touch.locator('button:visible').all()){
    const b=await el.boundingBox()
    assert.ok(b.x>=-1&&b.x+b.width<=321&&b.height>=43,JSON.stringify(b))
  }
  await touch.close()
  assert.deepEqual(report.errors,[])
  console.log('touch joystick, swipe, layout passed')
}finally{
  console.log('browser errors',report.errors)
  writeFileSync(dir+'/results.json',JSON.stringify(report,null,2))
  await browser.close()
}
