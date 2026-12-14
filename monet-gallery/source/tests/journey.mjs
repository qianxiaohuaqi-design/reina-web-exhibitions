import {chromium} from 'playwright-core'
import {mkdir,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const browser=await chromium.launch({channel:'chrome'})
const url=process.env.GALLERY_URL||'http://127.0.0.1:5318/'
const out=process.env.EVIDENCE_DIR||'artifacts/visit-v3'
await mkdir(out,{recursive:true})
const errors=[],views=[]
const summary={errors,views}
const create=async options=>{
 const p=await browser.newPage(options)
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text())}})
 p.on('response',r=>{if(!r.ok()&&r.status()!==304)errors.push(r.url()+' '+r.status())})
 p.setDefaultTimeout(90000)
 return p
}
const page=await create({viewport:{width:1280,height:720}})
const state=()=>page.evaluate(()=>window.__THREE_GAME_DIAGNOSTICS__.state)
const wait=ms=>page.waitForTimeout(ms)
const key=k=>page.keyboard.press(k)
const ready=async()=>{
 await page.waitForFunction(()=>!window.__THREE_GAME_DIAGNOSTICS__.state.trip)
 await wait(100)
}
const photo=async name=>{
 await page.screenshot({path:out+'/'+name+'.jpg',quality:89})
 const s=await state()
 views.push({name,frame:s.frame,position:s.pose,selected:s.selected,inside:s.inside,day:s.day,level:s.audio.peak})
}
async function checkTime(i,hours){
 for(const h of hours){
  await page.locator('.ticks button').nth(h).click()
  await wait(540)
  assert.ok(Math.abs((await state()).day-h)<.03)
  await photo(i+'-'+['morning','noon','sunset','dusk'][h])
 }
}
async function drag(x,y,dx,dy){
 await page.mouse.move(x,y);await page.mouse.down()
 await page.mouse.move(x+dx,y+dy,{steps:9});await page.mouse.up()
}
try{
 await page.goto(url+'?inspect')
 await page.waitForSelector('#load.done',{state:'attached'})
 await wait(850)
 const first=await state()
 assert.ok(!first.inside&&!first.audio.active)
 await page.keyboard.down('Shift')
 await page.keyboard.press('Digit1')
 await page.keyboard.up('Shift')
 await wait(1200)
 assert.deepEqual(errors,[])
 await ready()
 assert.equal((await state()).selected,0)
 assert.ok((await state()).frame>first.frame)
 const heard=(await state()).audio
 assert.equal(heard.state,'running')
 assert.ok(heard.peak>0)
 summary.piano=heard
 await key('m');await wait(620);assert.ok((await state()).audio.peak<.0001)
 await key('m');await wait(250)
 await page.click('#help');await key('Escape')
 await photo('01-hall')
 await page.keyboard.down('w')
 await page.waitForFunction(()=>window.__THREE_GAME_DIAGNOSTICS__.state.volume[0]>.12)
 summary.leak=await state()
 await photo('02-approach')
 await page.waitForFunction(()=>window.__THREE_GAME_DIAGNOSTICS__.state.trip==='enter')
 await page.keyboard.up('w')
 await photo('03-cross')
 await ready()
 assert.ok((await state()).inside)
 assert.ok((await state()).audio.gains[0]>.3)
 await photo('04-garden')
 await key('h');await page.waitForSelector('#hud',{state:'hidden'})
 await wait(360);await photo('05-photo')
 await page.mouse.click(600,385);assert.equal((await state()).photo,false)
 await page.keyboard.down('d')
 await wait(600)
 await page.keyboard.up('d')
 assert.ok((await state()).pose.x>.54)
 await drag(500,300,300,65);await wait(240)
 await photo('06-move')
 await page.click('#restore');await ready()
 assert.ok((await state()).pose.x<.35)
 await checkTime(0,[0,1,2,3])
 await key('Escape');await ready()
 assert.equal((await state()).inside,false)
 await page.click('#next');await ready()
 assert.equal((await state()).selected,1)
 await photo('07-harbor-frame')
 for(const i of [1,2,3]){
  if(i===2){
   await page.click('#index');await photo('08-index')
   await page.locator('#catalog button').nth(2).click();await ready()
  }
  if(i===3){await key('4');await ready()}
  assert.equal((await state()).selected,i)
  await page.mouse.click(640,306)
  await wait(440)
  if(i===2)await photo('09-transition')
  await ready()
  assert.ok((await state()).inside)
  const bounds=await page.locator('#back').boundingBox()
  assert.ok(bounds.x<100)
  const b=await page.locator('#hour').boundingBox()
  await drag(b.x+10,b.y+17,b.width-19,0);await wait(560)
  assert.ok((await state()).day>2.9)
  await photo(i+'-dusk')
  await checkTime(i,[1,2])
  await page.locator('.ticks button').first().click();await wait(560)
  assert.ok((await state()).day<.05)
  await photo(i+'-morning')
  await page.keyboard.down('w');await wait(420);await page.keyboard.up('w')
  await drag(1150,380,-1020,10);await wait(260)
  await photo(i+'-reverse')
  await page.click('#back');await ready()
  assert.equal((await state()).inside,false)
 }
 await page.click('#prev');await ready();assert.equal((await state()).selected,2)
 await photo('10-cathedral-frame')
 await key('2');await key('Enter');await ready()
 assert.ok((await state()).inside&& (await state()).selected===1)
 await page.keyboard.down('d')
 await wait(300);await page.evaluate(()=>window.dispatchEvent(new Event('blur')))
 const beforeBlur=await state()
 await wait(250)
 assert.equal((await state()).pose.x,beforeBlur.pose.x)
 await page.keyboard.up('d')
 await page.close()
 const mobile=await create({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
 await mobile.goto(url+'?inspect')
 await mobile.waitForSelector('#load.done',{state:'attached'})
 await mobile.tap('#invitation')
 await mobile.waitForSelector('body.world:not(.passing)')
 await mobile.tap('#camera');await mobile.touchscreen.tap(200,350)
 await mobile.tap('#back');await mobile.waitForSelector('body:not(.world):not(.passing)')
 await mobile.setViewportSize({width:450,height:320})
 const dirBounds=await mobile.locator('#index').boundingBox()
 const titleBounds=await mobile.locator('#enter').boundingBox()
 assert.ok(dirBounds.x+dirBounds.width<titleBounds.x)
 await mobile.close()
 summary.touch=true
 const offline=await create({viewport:{width:1120,height:720},offline:true})
 await offline.goto(pathToFileURL(resolve('双击启动.html')).href)
 await offline.waitForSelector('#load.done',{state:'attached'})
 await offline.mouse.click(560,320)
 await offline.waitForSelector('body.world:not(.passing)')
 await offline.keyboard.press('Escape')
 await offline.waitForSelector('body:not(.world):not(.passing)')
 await offline.close()
 summary.offline=true
 assert.deepEqual(errors,[])
 console.log(JSON.stringify({checks:views.length,errors,offline:summary.offline,mobile:summary.touch,piano:summary.piano,leak:summary.leak.audio}))
}finally{
 await writeFile(out+'/journey.json',JSON.stringify(summary,null,2))
 await browser.close()
}
