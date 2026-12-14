import { chromium } from 'playwright'
import { PNG } from 'pngjs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const root='docs/checks'
const live=process.env.URL||'http://127.0.0.1:5413/'
const local=pathToFileURL('巴黎圣礼拜堂.html').href
const results={},faults=[]
const inspect=await import('../../.agents/skills/threejs-qa-release/scripts/inspect-threejs-canvas.mjs').catch(()=>null)
const browser=await chromium.launch({channel:process.env.BROWSER||'chrome',headless:true,args:['--ignore-gpu-blocklist','--enable-webgl']})
const waitFrames=async(p,n)=>p.evaluate(n=>new Promise(resolve=>{
 const t0=performance.now()
 const times=[]
 let prev=t0
 function check(){
   const t=performance.now()
   times.push(t-prev);prev=t
   if(times.length===n){
     const {render,memory}=chapelle.renderer.info
     resolve({fps:Math.round(n*1000/(t-t0)),p95ms:Math.round(times.sort((a,b)=>a-b)[Math.floor(n*.95)]),render,memory})
   }else requestAnimationFrame(check)
 }
 requestAnimationFrame(check)
}),n)
async function open(mode,url,mobile=false){
 const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},hasTouch:mobile,isMobile:mobile,deviceScaleFactor:mobile?2:1,acceptDownloads:true})
 p.on('pageerror',e=>faults.push(e.message))
 p.on('console',msg=>{if(msg.type()==='error')faults.push(msg.text().slice(0,640))})
 p.on('requestfailed',req=>faults.push('failed '+req.url().slice(0,160)))
 p.on('response',req=>{if(req.status()>=400)faults.push(req.url().slice(0,160)+' '+req.status())})
 if(url===local)await p.context().setOffline(true)
 if(inspect){
   const report=await inspect.inspectPage(p,{url:url+'?qa',out:root,wait:1900,mobile,screenshotPath:root+'/'+mode+'.png'})
   console.log(inspect.summarize(report,root+'/results.json'))
   results[mode]={gpu:report.gpu,...report.result}
   assert.ok(report.result.ok,report.result.error)
 }else{
   await p.goto(url+'?qa')
 }
 await p.waitForFunction(()=>window.chapelle&&!document.querySelector('#loading'))
 if(!inspect)await p.screenshot({path:root+'/'+mode+'.png'})
 return p
}
const pos=p=>p.evaluate(()=>chapelle.camera.position.toArray())
const shot=(p,n)=>p.screenshot({path:root+'/'+n+'.jpg',quality:92,scale:'css'})
async function desktop(){
 const p=await open('built',live)
 console.log('desktop ready')
 results.idle=await waitFrames(p,48)
 console.log(results.idle)
 await p.keyboard.down('w')
 await p.waitForTimeout(400)
 results.walk=await waitFrames(p,90)
 await p.keyboard.up('w')
 const moved=await pos(p)
 assert.ok(moved[2]<7.3)
 await p.keyboard.down('d')
 await p.waitForTimeout(200)
 await p.evaluate(()=>window.dispatchEvent(new Event('blur')))
 await p.waitForTimeout(100)
 const stop=await pos(p)
 await p.waitForTimeout(300)
 assert.deepEqual(await pos(p),stop)
 console.log('walk',results.walk)
 await p.mouse.move(710,660);await p.mouse.down()
 await p.mouse.move(860,170,{steps:14});await p.mouse.up()
 await p.waitForTimeout(350)
 assert.ok(await p.evaluate(()=>chapelle.camera.rotation.x>1.44))
 await shot(p,'look-up')
 await p.keyboard.press('5')
 await p.waitForFunction(()=>Math.abs(chapelle.camera.position.z+3.34)<.01)
 await p.locator('[data-hour="6"]').click()
 await p.waitForFunction(()=>chapelle.state.hour===6)
 await shot(p,'rose-dawn')
 await p.locator('#music').click()
 await p.waitForTimeout(1350)
 const level=()=>p.evaluate(()=>chapelle.controller.music.level())
 const rms=await level()
 assert.ok(rms>.0005&&rms<.55,'audio amplitude '+rms)
 await p.keyboard.press('m');await p.waitForTimeout(900)
 const muted=await level()
 assert.ok(muted<.0005)
 await p.keyboard.press('m');await p.waitForTimeout(850)
 results.audio={rms,muted,resumed:await level()}
 assert.ok(results.audio.resumed>.0005)
 console.log(results.audio)
 await p.keyboard.press('m')
 const bar=await p.locator('#hour').boundingBox()
 await p.mouse.move(bar.x+12,bar.y+20)
 await p.mouse.down()
 await p.mouse.move(bar.x+bar.width-10,bar.y+20,{steps:25});await p.mouse.up()
 assert.ok(await p.evaluate(()=>chapelle.state.hour>21.7))
 await p.keyboard.press('1')
 await p.waitForFunction(()=>chapelle.camera.position.z>7.79)
 await p.waitForTimeout(900)
 await shot(p,'evening-ui')
 await p.keyboard.press('h')
 await p.waitForTimeout(350)
 assert.equal(await p.locator('#overlay').evaluate(el=>getComputedStyle(el).opacity),'0')
 await p.mouse.click(714,485)
 assert.equal(await p.locator('body').evaluate(el=>el.classList.contains('hidden')),false)
 await p.keyboard.press('p')
 await p.keyboard.press('g')
 assert.ok(await p.locator('#framing').isVisible())
 await p.keyboard.down('e');await p.waitForTimeout(570);await p.keyboard.up('e')
 assert.ok((await pos(p))[1]>1.95)
 await p.mouse.wheel(0,-123);await p.waitForTimeout(180)
 assert.ok(await p.evaluate(()=>chapelle.camera.fov<71))
 await p.waitForTimeout(1600);await shot(p,'photo-ui')
 const download=p.waitForEvent('download')
 await p.keyboard.press('Enter')
 const photo=await download
 await photo.saveAs(root+'/photograph.png')
 const image=PNG.sync.read(await readFile(root+'/photograph.png'))
 assert.ok(image.width===2560&&image.height===1600)
 const samples=image.data.filter((v,i)=>i%4===1)
 assert.ok(samples.some(v=>v>150)&&samples.some(v=>v<25))
 results.download={name:photo.suggestedFilename(),width:image.width,height:image.height}
 await p.keyboard.press('Escape')
 await p.locator('#help').click()
 await p.locator('summary').click()
 await shot(p,'help')
 await p.keyboard.press('Escape')
 await p.keyboard.press('f');await p.waitForTimeout(430)
 results.fullscreen=await p.evaluate(()=>!!document.fullscreenElement)
 if(results.fullscreen)await p.keyboard.press('f')
 await p.waitForTimeout(350)
 for(const [width,height] of [[1024,768],[820,1180],[768,1024],[320,640]]){
   await p.setViewportSize({width,height})
   await p.waitForTimeout(270)
   await shot(p,'layout-'+width)
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 }
 await p.setViewportSize({width:1024,height:768})
 await p.evaluate(()=>new Promise(r=>{
   const c=document.querySelector('canvas')
   c.addEventListener('webglcontextrestored',()=>r(),{once:true})
   c.addEventListener('webglcontextlost',()=>setTimeout(()=>chapelle.renderer.forceContextRestore(),240),{once:true})
   chapelle.renderer.forceContextLoss()
 }))
 await p.waitForTimeout(1250)
 await shot(p,'restored')
 results.contextRestored=await p.evaluate(()=>!chapelle.renderer.getContext().isContextLost())
 assert.ok(results.contextRestored)
 await p.close()
}
async function touch(){
 const p=await open('touch',live,true)
 assert.deepEqual(await p.evaluate(()=>[innerWidth,innerHeight]),[390,844])
 const pad=await p.locator('#joystick').boundingBox()
 const cdp=await p.context().newCDPSession(p)
 const finger=(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points})
 const x=pad.x+pad.width/2,y=pad.y+pad.height/2
 await finger('touchStart',[{x,y}])
 await finger('touchMove',[{x,y:y-40}])
 await p.waitForTimeout(550)
 await finger('touchEnd',[])
 const moved=await pos(p)
 assert.ok(moved[2]<7.4)
 await finger('touchStart',[{x:255,y:425}])
 await finger('touchMove',[{x:185,y:284}]);await finger('touchEnd',[])
 await p.waitForTimeout(300)
 assert.ok(await p.evaluate(()=>chapelle.camera.rotation.x>.8))
 await p.locator('[data-hour="18"]').tap()
 await p.waitForTimeout(2000)
 await p.waitForFunction(()=>chapelle.state.hour===18,null,{timeout:3000})
 await shot(p,'touch-play')
 await p.locator('#hide').tap()
 await p.touchscreen.tap(170,300)
 await p.locator('#photo').tap()
 await p.waitForTimeout(2400)
 assert.ok(await p.locator('#save').isVisible())
 await shot(p,'touch-photo')
 await p.close()
}
async function offline(){
 const p=await open('offline',local)
 await p.locator('[data-hour="12"]').click()
 await p.waitForFunction(()=>chapelle.state.hour===12)
 await p.locator('#next').click()
 await p.waitForFunction(()=>chapelle.camera.position.x<-3.74)
 await p.waitForTimeout(350)
 await shot(p,'offline-noon')
 await p.emulateMedia({reducedMotion:'reduce'})
 await p.evaluate(()=>chapelle.camera.position.set(-2.7,1.65,-9.1))
 await p.keyboard.press('3')
 await waitFrames(p,3)
 assert.deepEqual((await pos(p)).filter((_,i)=>i!==1),[0,-4.52])
 await p.close()
}
await mkdir(root,{recursive:true})
try{
 for(const fn of [desktop,touch,offline]){
   if(process.argv[2]&&process.argv[2]!==fn.name)continue
   try{await fn()}catch(e){console.error(e.message);faults.push(e.stack.slice(0,580))}
 }
}finally{
 await browser.close()
 results.faults=faults
 await writeFile(root+'/results.json',JSON.stringify(results,null,2))
 console.log('faults',faults)
 if(faults.length)process.exitCode=1
}
