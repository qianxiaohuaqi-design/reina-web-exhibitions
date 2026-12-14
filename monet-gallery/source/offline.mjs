import {readFileSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
const get=path=>readFileSync(path,'utf8')
const license=get('node_modules/three/LICENSE')
const html=get('dist/index.html')
 .replace(/<link rel="stylesheet"[^>]*href="([^"]+)">/g,(_,file)=>'<style>'+get(resolve('dist',file))+'</style>')
 .replace(/<script type="module"[^>]*src="([^"]+)"><\/script>/g,(_,file)=>{
  const script=get(resolve('dist',file)).replace(/<\/script/gi,'<\\/script')
  return '<script type="module">\n/*\n'+license+'\n*/\n'+script+'\n</script>'
 })
if(html.includes('src="./assets/')||html.includes('href="./assets/'))throw Error('External resource in offline file')
writeFileSync('双击启动.html',html)
writeFileSync('dist/THREE-LICENSE.txt',license)
console.log('Built 双击启动.html (offline)')
