import app from './dist/server/index.js'
import assert from 'node:assert/strict'
const data=new Map()
const env={BUCKET:{async get(k){return data.get(k)},async delete(k){data.delete(k)},async put(k,b){data.set(k,{etag:'v',json:()=>JSON.parse(b),body:b});return true}}}
const run=(body,email,origin='https://test')=>app.fetch(new Request('https://test/api/items',{method:body?'POST':'GET',headers:{origin,'x-portfolio':'edit',...(email?{'oai-authenticated-user-email':email,'oai-authenticated-user-id':'sample'}:{})},body}),env)
const owner='ajai72455@gmail.com',f=new FormData()
assert.equal((await run(f)).status,403)
assert.equal((await run(f,'ajaikannan.m2023ai-ds@sece.ac.in')).status,403)
assert.equal((await run(f,'other@example.com')).status,403)
assert.equal((await run(f,owner,'https://other')).status,403)
assert.equal((await (await run(null,owner)).json()).owner,true)
for(const kind of ['certificate','project','skill']){
f.set('kind',kind);f.set('title','test');f.set('description','demo');f.set('revision',(await (await run()).json()).revision)
if(kind==='certificate')f.set('upload',new Blob(['%PDF-1.7']),'file.pdf')
if(kind==='project')f.set('upload',new Blob([new Uint8Array([255,216,255])]),'project.jpg')
if(kind==='skill')f.delete('upload')
const r=await run(f,owner);assert.equal(r.status,200);assert.equal((await run(f,owner)).status,409)
const a=await r.json();assert.equal(a.items[0].kind,kind)
if(a.items[0].path)assert.equal((await app.fetch(new Request('https://test'+a.items[0].path),env)).status,200)
}
assert.equal((await (await run()).json()).items.length,3)
console.log('Passed')
