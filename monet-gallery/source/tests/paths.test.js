import {test} from 'node:test'
import assert from 'node:assert/strict'
import {garden} from '../src/garden.js'
import {locomotion,road,land} from '../src/normandyLand.js'
import {constrain as stone} from '../src/rouenWalk.js'
import {CameraRig} from '../src/camera.js'

test('garden dock gives three metres of walking; both approaches join the bridge',()=>{
 const g=garden(),c=new CameraRig(g,g.spawn,53,2.38)
 for(let i=0;i<180;i++)c.step(1/60,{forward:1,right:0,up:0})
 assert.ok(g.spawn.z-c.pose.z>2.98)
 assert.equal(c.pose.z,4.89)
 for(const sign of [-1,1]){
  const end=Math.acos(-.9/10.23)
  for(let i=0;i<=300;i++){
   const a=i*end/300,x=6.61*Math.sin(a)*sign,z=-1.5+10.23*Math.cos(a)
   const p=g.constrain(x,z)
   assert.ok(Math.hypot(p.x-x,p.z-z)<.05)
  }
  for(let i=0;i<=640;i++){
   const x=sign*(6.4-i/100),p=g.constrain(x,-2.4)
   assert.ok(Math.abs(p.x-x)<.0001)
   if(i===640)assert.ok(p.y>3)
  }
 }
})
test('cathedral entry joins the nave and stone walls stop forward steps',()=>{
 let q={x:-1.6,z:33.9}
 for(let i=0;i<2400;i++)q=stone(q.x,q.z-.04,q.x,q.z)
 assert.ok(q.z< -57&&q.z> -58)
 q={x:7,z:33.9}
 for(let i=0;i<1000;i++)q=stone(q.x,q.z-.04,q.x,q.z)
 assert.ok(q.z>=3.12&&q.z<3.18)
})
test('Normandy path is traversable up to the cottage and keeps a safe eye height',()=>{
 const field=locomotion()
 let q={x:road(8.65),z:8.65}
 for(let i=1;i<1880;i++){
  const z=8.65-i*.01,x=road(z)
  q=field.constrain(x,z,q.x,q.z)
  assert.ok(Math.hypot(q.x-x,q.z-z)<.05)
  const p=field.flight(q.x,-2,q.z,q)
  assert.ok(p.y>=land(q.x,q.z)+1)
 }
})
