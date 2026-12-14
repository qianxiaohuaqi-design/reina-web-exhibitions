import {test} from 'node:test'
import assert from 'node:assert/strict'
import {works,front,approach,galleryMove,turn,width,radius} from '../src/navigation.js'
import * as nav from '../src/navigation.js'
test('eight distinct adjacent exhibits circle the rotunda in catalogue order',()=>{
 assert.equal(works.length,8)
 assert.equal(new Set(works.map(w=>w.key)).size,8)
 for(const [i,w] of works.entries()){
  assert.ok(Math.abs(turn(works[(i+1)%works.length].angle-w.angle)+Math.PI/4)<1e-6)
  assert.ok(w.pace>0&&w.anchor>1&&w.offset>0&&w.day>=0&&w.day<=3)
 }
})
test('every approach has a clear line to the canvas and its own audio fade',()=>{
 for(let i=0;i<works.length;i++){
  const home=front(i),near=front(i,2.3),door=front(i,1.9)
  assert.equal(approach(home,i).enter,false)
  assert.ok(approach(near,i).gain > approach(home,i).gain)
  assert.equal(approach(near,i).enter,false)
  assert.equal(approach(door,i).enter,true)
  assert.equal(approach({...door,yaw:door.yaw+Math.PI},i).enter,false)
  assert.equal(works.filter((w,j)=>approach(door,j).enter).length,1)
  for(let d=radius+.42;d>=2.13;d-=.03){
   const p=front(i,d),q=galleryMove(p.x,p.z)
   assert.ok(Math.hypot(q.x-p.x,q.z-p.z)<1e-5,'blocked '+i+' at '+d)
  }
 }
 assert.equal(approach({...front(0,.8),x:width/2+.09},0).enter,false)
})
test('walkable walls, benches and planters match the architecture',()=>{
 for(let i=0;i<160;i++){
  const q=galleryMove(19*Math.sin(i),19*Math.cos(i))
  for(let j=0;j<works.length;j++)assert.ok(approach(q,j).depth>=.35)
 }
 for(const [,,a] of nav.planters){
  for(let i=-10;i<=10;i++){
   const x=-11.052*Math.sin(a),z=-11.052*Math.cos(a)
   const q=galleryMove(x+i*.04*Math.cos(a),z-i*.04*Math.sin(a))
   assert.ok(Math.hypot(x-q.x,z-q.z)>.54)
  }
 }
 for(const [x,z] of [...nav.seats,...nav.planters]){
  const seat=galleryMove(x,z)
  assert.ok(Math.hypot(seat.x-x,seat.z-z)>.54)
 }
})
