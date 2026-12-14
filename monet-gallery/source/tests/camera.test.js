import {test} from 'node:test'
import assert from 'node:assert/strict'
import {CameraRig} from '../src/camera.js'

const home={x:0,y:1.62,z:5,yaw:0,pitch:0}
const plane={
 constrain(x,z){return {x,y:home.y,z:Math.max(-1,z)}},
 flight(x,y,z){return {x,y:Math.max(.2,y),z:Math.max(-1,z)}}
}
function run(c,move={},seconds=1){
 for(let i=0;i<60*seconds;i++)c.step(1/60,{forward:0,right:0,up:0,fast:false,...move})
}
test('wheel moves physically, respects the bank and optical zoom stays in place',()=>{
 const c=new CameraRig(plane,home,53,2.5)
 c.wheel(-140,false);run(c)
 assert.ok(c.pose.z<4.3&&c.pose.z>3)
 assert.equal(c.fov,53)
 c.wheel(-1700,false);run(c,{},2)
 assert.equal(c.pose.z,-1)
 c.wheel(-400,true);run(c)
 assert.ok(c.fov<37)
 assert.equal(c.pose.z,-1)
 c.reset();assert.deepEqual(c.pose,home)
})
test('flight leaves the path and restores the exact walk position',()=>{
 const c=new CameraRig(plane,home,53,2.5)
 c.fly();run(c,{up:1});assert.ok(c.pose.y>3.6)
 c.fly();assert.deepEqual(c.pose,home);assert.equal(c.mode,'walk')
})
test('focusing changes radius and dragging circles a fixed subject; exit restores lens',()=>{
 const c=new CameraRig(plane,home,53,2.5)
 c.inspect({x:0,y:1.62,z:0})
 run(c)
 assert.ok(c.pose.z>0&&c.pose.z<3)
 const start=c.pose.z
 c.yaw=Math.PI/2;run(c)
 assert.ok(c.pose.x>0&&Math.abs(c.pose.x-start)<.01)
 c.wheel(-100);run(c)
 assert.ok(c.pose.x<start)
 c.leave();assert.deepEqual(c.pose,home);assert.equal(c.fov,53)
})
test('off-centre detail glides in without jumping sideways or skipping the swept collision path',()=>{
 let maxStep=0
 const world={...plane,flight(x,y,z,p){
  maxStep=Math.max(maxStep,Math.hypot(x-p.x,y-p.y,z-p.z))
  return {x,y,z}
 }}
 const c=new CameraRig(world,home,55,2.5)
 c.inspect({x:8,y:1.62,z:-5})
 run(c,{},1/60)
 assert.ok(Math.hypot(c.pose.x,c.pose.z-5)<.42)
 run(c)
 assert.ok(c.pose.x>5)
 assert.ok(maxStep<.091)
})
