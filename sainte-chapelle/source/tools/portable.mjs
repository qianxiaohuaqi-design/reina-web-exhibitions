import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const get=name=>readFile(resolve('dist',name),'utf8')
let html=await get('index.html')
const script=html.match(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/)
const style=html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
if(!script||!style)throw new Error('Expected one JS and one CSS entry in dist/index.html')
const code=await get(script[1]),css=await get(style[1])
const credits=await get('glass/credits.txt')
const mit=await readFile('node_modules/three/LICENSE','utf8')
await writeFile('dist/three-license.txt',mit)
const art={}
for(const name of ['rose','nave1','nave2','nave3']){
 const bytes=await readFile('dist/glass/'+name+'.webp')
 art[name]='data:image/webp;base64,'+bytes.toString('base64')
}
const inline='window.embeddedArt='+JSON.stringify(art)+';\nwindow.embeddedCredits='+JSON.stringify(credits+'\n\n'+mit)+';\n'+code
html=html.replace(style[0],()=>'<style>'+css+'</style>').replace(script[0],()=>'<script type="module">'+inline.replace(/<\/script/gi,'<\\/script')+'</script>')
await writeFile('巴黎圣礼拜堂.html',html)
console.log('Portable HTML built, '+(Buffer.byteLength(html)/1048576).toFixed(2)+' MiB')
