import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const gallery=process.argv.includes('--gallery')
const qa=gallery||process.argv.includes('--qa')
const bin=process.env.ESBUILD_BINARY_PATH || (process.platform==='win32'?'node_modules/@esbuild/win32-x64/esbuild.exe':'node_modules/.bin/esbuild')
const js=execFileSync(path.resolve(bin),['src/main.js','--bundle','--minify','--format=iife','--legal-comments=inline','--define:QA='+qa,'--define:GALLERY='+gallery],{encoding:'utf8',maxBuffer:1e7})
const assets={}
for(const name of ['wood.jpg','leaf.jpg','pearl.jpg','rosso.jpg','fresco.png','panels.png','altar.png','portraits.png']){
 const [k,s]=name.split('.')
 assets[k]='data:image/'+(s==='png'?'png':'jpeg')+';base64,'+fs.readFileSync('assets/'+name).toString('base64')
}
const license=fs.readFileSync('vendor/LICENSE','utf8')
if(qa)fs.mkdirSync('qa',{recursive:true})
const data=fs.readFileSync('src/template.html','utf8').replace('/*css*/',()=>fs.readFileSync('src/style.css','utf8')).replace('/*app*/',()=> '/*! '+license+' */\nconst ASSETS='+JSON.stringify(assets)+';\n'+js.replaceAll('</script','<\\/script'))
const out=qa?'qa/test.html':'阿桑教堂.html'
fs.writeFileSync(out,data);console.log(out+'  '+(Buffer.byteLength(data)/1048576).toFixed(2)+' MiB')
