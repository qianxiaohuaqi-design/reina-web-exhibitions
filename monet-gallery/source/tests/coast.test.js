import {test} from 'node:test'
import assert from 'node:assert/strict'
import {cliffs} from '../src/cliffs.js'
import {CameraRig} from '../src/camera.js'
test('Étretat path stays above the tide and the natural arch is open in flight',()=>{
 const w=cliffs(),c=new CameraRig(w,w.spawn,w.fov,3.6)
 function step(n,move){for(let i=0;i<n;i++)c.step(1/60,{forward:0,right:0,up:0,...move})}
 step(300,{forward:1})
 assert.ok(c.pose.z>6.5&&c.pose.z<10&&c.pose.y>1.6)
 c.fly();c.pitch=0;step(40,{up:1});step(420,{forward:1})
 assert.ok(c.pose.z< -29&&c.pose.y<8)
 c.fly();assert.equal(c.mode,'walk')
 for(let j=-890;j<619;j++){
  const launch=w.constrain(j*.025,-100)
  const next=w.flight(launch.x,launch.y+.05,launch.z,launch)
  assert.ok(next.y>launch.y,'trapped near x='+launch.x)
 }
 let p={x:11,y:4,z:0}
 for(let i=0;i<420;i++)p=w.flight(11,4,p.z-.08,p)
 assert.ok(p.z> -20&&p.z< -10)
})
