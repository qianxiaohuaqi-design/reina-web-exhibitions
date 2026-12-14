import test from 'node:test'
import assert from 'node:assert/strict'
import { bays } from '../src/world.js'

test('Eight nave and seven choir windows join continuously from west to west',()=>{
  assert.equal(bays.length,15)
  assert.equal(bays.filter(b=>b.apse).length,7)
  let end=[-5.9,12.3]
  for(const b of bays){
    const dx=b.width/2*Math.cos(b.angle), dz=-b.width/2*Math.sin(b.angle)
    assert.ok(Math.hypot(b.x-dx-end[0],b.z-dz-end[1])<1e-6)
    end=[b.x+dx,b.z+dz]
  }
  assert.ok(Math.hypot(end[0]-5.9,end[1]-12.3)<1e-6)
})

import { move, solar } from '../src/world.js'
test('A large displacement cannot pass through the altar or pier and diagonal walking slides',()=>{
 const p={x:0,z:0}, blocks=[{x:0,z:-9,hx:2.4,hz:1.2}]
 move(p,0,-22,blocks)
 assert.ok(p.z>=-7.55 && p.z<-7.3)
 move(p,20,-2,blocks)
 assert.ok(p.x>4.5 && p.x<4.9)
 move(p,0,45,blocks)
 assert.ok(p.z<=11.4)
})
test('The clock sweeps continuously from east through south to west with candlelight after dusk',()=>{
 assert.ok(solar(6).dir[2]<-.5)
 assert.ok(solar(12).dir[0]>.35)
 assert.ok(solar(18).dir[2]>.5)
 assert.equal(solar(12).night,0)
 assert.equal(solar(22).night,1)
 for(let h=6;h<=22;h+=.025){
  const s=solar(h), next=solar(h+.025)
  assert.ok(Math.abs(s.night-next.night)<.03)
  assert.ok(Math.abs(s.dir[0]-next.dir[0])<.03)
  assert.ok(Math.abs(Math.hypot(...s.dir)-1)<1e-5)
 }
})
