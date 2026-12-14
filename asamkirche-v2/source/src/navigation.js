export const rows=Array.from({length:10},(_,i)=>-3.65+i*1.05)
export const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))

// Substep against the two banks of pews. Resolve axes separately to slide along an edge.
export function walk({x,z},dx,dz) {
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.07))
  function clear(a,b){
    const t=Math.abs(a)
    return t<=.76 || t>=2.93 || b<=rows[0]-.55 || b>=rows.at(-1)+.56
  }
  for(let i=0;i<n;i++){
    const a=clamp(x+dx/n,-3.32,3.32)
    if(clear(a,z)) x=a
    const b=clamp(z+dz/n,-5.56,10.25)
    if(clear(x,b)) z=b
  }
  return {x,z}
}

export function transition(initial,duration=1.6){
  let t=1,value=[...initial],source=initial,dest=initial
  return {
    to(v){ source=value.slice(); dest=v; t=0 },
    advance(dt){
      t=Math.min(1,t+dt/duration)
      const w=t*t*(3-2*t)
      for(let i=0;i<dest.length;i++) value[i]=t===1? dest[i]:source[i]+(dest[i]-source[i])*w
      return value
    }
  }
}
