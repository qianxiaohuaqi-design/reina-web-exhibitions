import * as T from 'three'

export function rng(seed) {
  return () => ((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
const tau=Math.PI*2
function tile(size,paint) {
  const c=document.createElement('canvas')
  c.width=c.height=size
  const g=c.getContext('2d')
  g.scale(size/1024,size/1024)
  paint(g)
  const map=new T.CanvasTexture(c)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  return map
}
function radial(g,x,y,count,fn){
  g.save()
  g.translate(x,y)
  for(let i=0;i<count;i++){fn(i);g.rotate(tau/count)}
  g.restore()
}
function disc(g,x,y,r,col,line,w=2){
  g.beginPath();g.arc(x,y,r,0,tau)
  g.fillStyle=col;g.fill()
  if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke()}
}
function star(g,x,y,r,n,col){
  g.beginPath()
  for(let i=0;i<2*n;i++){
    const d=i%2?r*.36:r, a=i*Math.PI/n
    g.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)
  }
  g.closePath()
  g.fillStyle=col;g.fill()
}
function lily(g,x,y,s,col){
  g.save();g.translate(x,y);g.scale(s,s)
  g.fillStyle=col
  g.fill(new Path2D('M0 -65 Q-23 -39 -11 -18 Q-3 -3 -4 6 L-9 6 C-21 -56 -65 -26 -39 2 Q-31 -19 -15 6 L-17 11 Q-19 23 -31 24 Q-12 35 -7 12 Q-11 36 0 45 Q11 36 7 12 Q12 35 31 24 Q19 23 17 11 L15 6 C31 -19 39 2 39 2 C65 -26 21 -56 9 6 L4 6 Q3 -3 11 -18 Q23 -39 0 -65 Z'))
  g.fillRect(-19,5,38,7);g.restore()
}
export function finishes(){
  const rand=rng(631), gold='#c8914d',cream='#ecd3a4',wine='#962f27',blue='#254063',ink='#372a29'
  const vault=tile(1024,g=>{
    g.fillStyle='#173676';g.fillRect(0,0,1024,1024)
    for(let i=0;i<8;i++)for(let j=0;j<4;j++){
      const x=j*256+64+(i%2)*128,y=i*128+64
      star(g,x,y,25,8,'#10214f');star(g,x,y,21,8,'#ffcf69')
      disc(g,x,y,4,'#ffedbe')
    }
  })
  const royal=tile(1024,g=>{
    g.fillStyle=blue;g.fillRect(0,0,1024,1024)
    for(let i=0;i<8;i++) for(let j=0;j<4;j++){
      lily(g,64+j*256+i%2*128,64+i*128,.79,gold)
    }
  })
  const pavement=tile(2048,g=>{
    g.fillStyle='#533e36';g.fillRect(0,0,1024,1024)
    for(let i=0;i<10;i++)for(let j=0;j<10;j++){
      g.save();g.translate(i*102.4,j*102.4)
      const l=64+rand()*9
      g.fillStyle='hsl('+(31+rand()*7)+' 28% '+l+'%)'
      g.fillRect(.6,.6,101.2,101.2)
      g.strokeStyle='#ffe8c66a';g.lineWidth=1.2;g.strokeRect(1.3,1.3,99,99)
      if((i+j)%2===0){
        g.save();g.rotate(Math.PI/4)
        g.fillStyle=ink;g.fillRect(-10,-10,20,20)
        g.fillStyle=i%2?wine:blue;g.fillRect(-8,-8,16,16)
        g.restore()
        star(g,0,0,7,4,gold)
      }
      g.restore()
    }
    // Complete ornaments where the grout runs across the wrapping seam.
    for(let i=0;i<=10;i++)for(let j=0;j<=10;j++)if((i+j)%2===0){
      g.save();g.translate(i*102.4,j*102.4);g.rotate(Math.PI/4)
      g.fillStyle=ink;g.fillRect(-10,-10,20,20)
      g.fillStyle=i%2?wine:blue;g.fillRect(-8,-8,16,16)
      star(g,0,0,7,4,cream);g.restore()
    }
  })
  const opus=tile(2048,g=>{
    g.fillStyle='#cfb48e';g.fillRect(0,0,1024,1024)
    for(let side=0;side<2;side++){
      g.save();if(side){g.translate(1024,0);g.scale(-1,1)}
      for(const [x,w,c] of [[2,12,ink],[20,7,wine],[35,65,ink],[108,5,blue],[120,15,wine],[143,4,ink]]){
        g.fillStyle=c;g.fillRect(x,0,w,1024)
      }
      for(let i=0;i<16;i++){
        const y=32+i*64
        disc(g,67,y,28,blue,cream,4)
        radial(g,67,y,5,()=>disc(g,14,0,7,cream))
        disc(g,67,y,7,wine,gold)
      }
      g.restore()
    }
    for(const y of [-512,512,1536]) {
      for(const [r,col] of [[353,ink],[347,cream],[334,blue],[310,cream],[302,wine],[289,cream],[283,ink]])disc(g,512,y,r,col)
      radial(g,512,y,48,()=>disc(g,322,0,6,cream))
      radial(g,512,y,8,()=>{
        g.save();g.rotate(Math.PI/4)
        g.fillStyle=cream;g.fillRect(-192,-192,384,384)
        g.restore()
      })
      radial(g,512,y,8,()=>{
        g.fillStyle=blue;g.fillRect(-168,-168,336,336)
        disc(g,237,0,27,wine,ink,3);star(g,237,0,21,8,cream)
      })
      radial(g,512,y,4,()=>lily(g,0,-128,.77,cream))
      disc(g,512,y,89,wine,cream,7);lily(g,512,y+11,1.27,cream)
    }
    for(const x of [245,779]) for(const y of [0,1024]){
      disc(g,x,y,81,blue,ink,5);disc(g,x,y,73,blue,cream,4)
      radial(g,x,y,8,()=>disc(g,45,0,15,wine,cream,3))
      star(g,x,y,48,8,gold)
    }
    for(const x of [166,858])for(const y of [232,792])star(g,x,y,19,8,blue)
    for(const y of [0,1024]){
      disc(g,512,y,171,ink);disc(g,512,y,165,wine,cream,8)
      radial(g,512,y,8,()=>{
        disc(g,97,0,47,blue,cream,5);star(g,97,0,38,6,gold)
        disc(g,97,0,11,wine)
      })
      disc(g,512,y,57,ink,cream,6);star(g,512,y,42,8,cream)
    }
    g.strokeStyle='#46332d55';g.lineWidth=1
    for(let i=0;i<1024;i+=128){g.strokeRect(i,0,128,1024);g.strokeRect(0,i,1024,128)}
  })
  const wear=tile(1024,g=>{
    g.fillStyle='#999';g.fillRect(0,0,1024,1024)
    for(let size=8;size<=1024;size*=2){
      const layer=document.createElement('canvas');layer.width=layer.height=size
      const ctx=layer.getContext('2d')
      const pixels=ctx.createImageData(size,size)
      for(let i=0;i<pixels.data.length;i+=4){
        const r=Math.floor(rand()*255)
        pixels.data.set([r,r,r,255],i)
      }
      ctx.putImageData(pixels,0,0)
      g.globalAlpha=size<32?.36:size<512?.2:.34
      g.drawImage(layer,0,0,1024,1024)
    }
    g.globalAlpha=1
    for(let i=0;i<3200;i++){
      g.fillStyle=rand()>.5?'#ededed55':'#1c1c1c62'
      g.fillRect(rand()*1024,rand()*1024,.4+rand()*2,rand()*1.1)
    }
  })
  wear.colorSpace=T.NoColorSpace;wear.anisotropy=2
  return {vault,royal,pavement,opus,wear}
}
