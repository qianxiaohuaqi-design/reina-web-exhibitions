import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {box} from '../src/geometry.js'
test('textured marble has constant scale across horizontal and vertical faces',()=>{
  const mesh=box(new T.Group(),new T.MeshStandardMaterial({map:new T.Texture()}),0,0,0,5,5,.2)
  const {position,uv}=mesh.geometry.attributes
  for(let i=0;i<24;i+=4){
    const u=slot=>new T.Vector2().fromBufferAttribute(uv,slot)
    const p=slot=>new T.Vector3().fromBufferAttribute(position,slot).multiply(mesh.scale)
    const scale=k=>p(i).distanceTo(p(k))/u(i).distanceTo(u(k))
    assert.ok(Math.abs(scale(i+1)-scale(i+2))<.0001)
  }
})
