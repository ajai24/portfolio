import fs from 'node:fs'
fs.mkdirSync('dist/server',{recursive:true})
fs.cpSync('.openai','dist/.openai',{recursive:true})
const assets={}
for(const f of fs.readdirSync('web'))assets['/'+f]=fs.readFileSync('web/'+f,'base64')
fs.writeFileSync('dist/server/index.js','const assets='+JSON.stringify(assets)+';\n'+fs.readFileSync('server.mjs','utf8'))
