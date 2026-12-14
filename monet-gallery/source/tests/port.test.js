import {test} from 'node:test'
import assert from 'node:assert/strict'
import {quay} from '../src/quay.js'
import {CameraRig} from '../src/camera.js'
const spawn={x:0,y:2.12,z:8.35,yaw:0,pitch:-.07}
const mock={position:{set(x,y,z){Object.assign(this,{x,y,z})}},rotation:{}}
const setup=()=>new CameraRig(quay(mock,[[-2,-1,1,.6]]),spawn,48,2.72)
function advance(c,forward,right=0,n=270){
 for(let i=0;i<n;i++)c.step(1/60,{forward,right,up:0})
}
test('walk to end of pier, turn onto solid quay and stay out of warehouses',()=>{
 const c=setup()
 advance(c,1)
 assert.ok(c.pose.z>=5.2&&c.pose.z<5.8)
 advance(c,0,1)
 assert.ok(c.pose.x<2.2)
 advance(c,-1)
 advance(c,0,1)
 assert.ok(c.pose.x>12&&c.pose.z>15.3)
 advance(c,-1)
 assert.ok(c.pose.z<22)
})
test('board, cruise, steer, avoid pier and land at starting position',()=>{
 const c=setup()
 c.board();assert.ok(c.pose.x>2.7&&c.pose.y<1.6)
 advance(c,0)
 assert.ok(c.pose.z<5)
 advance(c,1)
 assert.ok(c.pose.z<-6)
 advance(c,-1,0,600)
 assert.ok(c.pose.z<12.7)
 advance(c,0,-1)
 assert.ok(c.pose.x>=2.95)
 c.leave()
 assert.equal(c.mode,'walk');assert.deepEqual(c.pose,spawn)
})

test('flight stops at the steamer cabin, quay barrels, docked skiff and mast',()=>{
 const c=setup()
 for(const [a,y,z,x] of [[11,2.05,-7,12.99],[2,1.31,20.6,4.34],[2.6,.41,8.64,3.55],[12,4.21,-7,15.12]]){
  let p={x:a,y,z}
  for(let i=0;i<130;i++)p=c.world.flight(p.x+.05,y,z,p)
  assert.ok(p.x<=x,[x,p.x].join(' to '))
 }
})
