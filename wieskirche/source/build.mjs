import {readFileSync,writeFileSync,copyFileSync} from 'node:fs'
import {buildSync} from 'esbuild'
const read=p=>readFileSync(p,'utf8')
const images=Object.fromEntries(['ceiling','altar'].map(k=>[k,'data:image/jpeg;base64,'+readFileSync('assets/'+k+'.jpg').toString('base64')]))
const js=buildSync({entryPoints:['src/app.js'],bundle:true,minify:true,legalComments:'inline',target:'es2021',write:false}).outputFiles[0].text
const html=read('src/layout.html').replace('/*STYLE*/',()=>read('src/style.css')).replace('/*APP*/',()=>('/*! '+read('tools/three/LICENSE')+' */\nwindow.images='+JSON.stringify(images)+';'+js.replaceAll('</script','<\\/script')))
writeFileSync('维斯朝圣教堂.html',html)
copyFileSync('tools/three/LICENSE','Three-LICENSE.txt')
console.log('Built offline HTML',Math.round(html.length/104857.6)/10,'MB')
