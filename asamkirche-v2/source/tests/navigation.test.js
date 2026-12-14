import {test} from 'node:test'
import assert from 'node:assert/strict'
import {walk} from '../src/navigation.js'
test('central and side aisles connect behind the last bench, no clipping through the pews or steps',()=>{
  const at=(x,z,dx,dz)=>walk({x,z},dx,dz)
  assert.ok(at(0,2,6,0).x < 0.9)
  assert.ok(at(0,8,6,0).x > 3.1)
  assert.ok(at(3.13,8,0,-20).z < -5)
  assert.ok(at(0,8,0,-30).z > -5.9)
  assert.ok(at(1.8,8,0,-20).z > 5.8)
  assert.ok(at(0,0,0,50).z < 10.7)
  assert.ok(at(0,8,-25,0).x > -3.6)
})
test('changing time during an unfinished blend preserves the current light, then settles at its new target',async()=>{
  const {transition}=await import('../src/navigation.js')
  const b=transition([0,1])
  b.to([1,0])
  const middle=b.advance(0.6).slice()
  assert.ok(middle[0]>0 && middle[0]<1)
  b.to([.4,.8])
  assert.deepEqual(b.advance(0),middle)
  assert.deepEqual(b.advance(5),[.4,.8])
})
