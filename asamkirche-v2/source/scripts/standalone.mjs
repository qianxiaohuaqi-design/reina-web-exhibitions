// Build a portable, file://-safe edition from the exact production bundle.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
const read=path=>readFileSync(path,'utf8')
const files={}
for(const dir of ['art','audio','relief','stone']){
  for(const name of readdirSync('dist/'+dir)){
    const path=dir+'/'+name
    const mime=name.endsWith('.mp3')?'audio/mpeg':'image/jpeg'
    files[path]='data:'+mime+';base64,'+readFileSync('dist/'+path).toString('base64')
  }
}
const credits=read('docs/fresco.md')+'\n\n## Three.js\n\n'+read('node_modules/three/LICENSE')
writeFileSync('dist/fresco.md',credits)
let page=read('dist/index.html')
const script=page.match(/<script [^>]*src="([^"]+\.js)"[^>]*><\/script>/)
const style=page.match(/<link [^>]*href="([^"]+\.css)"[^>]*>/)
if(!script||!style)throw Error('Missing script or CSS bundle')
const code=read('dist/'+script[1]).replaceAll('</script','<\\/script')
if(/\bimport\s*[(]/.test(code)) throw Error('Unexpected dynamic import')
page=page.replace(style[0],()=>'<style>'+read('dist/'+style[1])+'</style>').replace(script[0],'')
page=page.replace('</body>',()=>'<script>globalThis.asamFiles='+JSON.stringify(files)+';'+
  'document.querySelector("#manual a").href=URL.createObjectURL(new Blob(['+JSON.stringify(credits)+'],{type:"text/plain;charset=utf-8"}))</script>'+
  '<script type="module">'+code+'</script></body>')
const output='阿桑教堂·双击漫游.html'
writeFileSync(output,page)
console.log(output,(Buffer.byteLength(page)/1048576).toFixed(2),'MiB')

