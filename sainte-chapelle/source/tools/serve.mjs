import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

const root=resolve('dist')
const types={'.js':'text/javascript','.webp':'image/webp','.html':'text/html','.css':'text/css','.txt':'text/plain'}
const port=Number(process.env.PORT||5413)
createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://127.0.0.1')
    const path=resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname))
    if(!path.startsWith(root+sep)||!types[extname(path)])throw new Error()
    const file=await readFile(path)
    res.writeHead(200,{'Content-Type':types[extname(path)]+'; charset=utf-8','Cache-Control':'no-cache'})
    res.end(file)
  }catch{res.writeHead(404).end()}
}).listen(port,'127.0.0.1',()=>console.log('Sainte-Chapelle http://127.0.0.1:'+port+'/'))
