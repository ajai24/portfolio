const common={'cache-control':'private, no-store','x-content-type-options':'nosniff'}
const reply=(data,status=200)=>Response.json(data,{status,headers:common})
const error=(message,status=400)=>reply({message},status)
const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',webp:'image/webp'}
const db='portfolio.json'
export default {async fetch(req,env){
 try{
 const u=new URL(req.url), p=u.pathname==='/'?'/index.html':u.pathname, h=req.headers, bucket=env.BUCKET
 const owner=Boolean(h.get('oai-authenticated-user-id'))&&h.get('oai-authenticated-user-email')?.toLowerCase()==='ajai72455@gmail.com'
 if(req.method==='GET'){
 if(Object.hasOwn(assets,p))return new Response(Uint8Array.from(atob(assets[p]),c=>c.charCodeAt(0)),{headers:{...common,'content-type':types[p.split('.').pop()]}})
 if(p==='/api/items'){
 const file=await bucket.get(db)
 return reply({owner:!!owner,...(file?await file.json():{revision:'0',items:[]})})
 }
 if(/^\/uploads\/[a-f0-9-]{36}\.(jpg|png|webp|pdf)$/.test(p)){
 const obj=await bucket.get(p.slice(1))
 if(obj)return new Response(obj.body,{headers:{...common,'content-type':types[p.split('.').pop()],'content-security-policy':"default-src 'none'; sandbox"}})
 }
 return error('Not found',404)
 }
 if(!owner||h.get('x-portfolio')!=='edit'||(h.get('origin')&&new URL(h.get('origin')).host!==u.host))return error('Only the portfolio owner can make changes.',403)
 if(p!='/api/items'||req.method!=='POST')return error('Method not allowed',405)
 if(Number(h.get('content-length'))>5500000)return error('Choose a file under 5 MB.')
 const form=await req.formData(),get=k=>String(form.get(k)||'').trim(),file=await bucket.get(db)
 const state=file?await file.json():{revision:'0',items:[]}
 const conflict=()=>error('This portfolio was updated elsewhere. Refresh before editing.',409)
 if(get('revision')!==state.revision)return conflict()
 const id=get('id')||crypto.randomUUID(),old=state.items.find(i=>i.id===id),kind=get('kind')
 if(!/^[a-z0-9-]{1,50}$/.test(id)||!['project','certificate','skill'].includes(kind))return error('Invalid entry.')
 const item={id,kind,order:old?.order||Date.now()}
 if(get('remove')==='yes')item.removed=true
 else{
 for(const [key,max] of Object.entries({title:100,description:1200,stack:300,link:800,year:4})){
 item[key]=get(key)
 if(item[key].length>max)return error('Please shorten the '+key+'.')
 }
 if(!item.title||kind==='project'&&!item.description)return error('Enter all required fields.')
 if(item.year&&!/^\d{4}$/.test(item.year))return error('Enter a four-digit year.')
 if(item.link&&(!URL.canParse(item.link)||new URL(item.link).protocol!=='https:'))return error('Use a valid https:// link.')
 item.path=get('clear')?'':old?.path||''
 const f=form.get('upload')
 if(f?.size){
 if(f.size>5242880)return error('Choose a file up to 5 MB.')
 const bytes=await f.arrayBuffer(),head=String.fromCharCode(...new Uint8Array(bytes,0,Math.min(16,bytes.byteLength)))
 const ext=head.startsWith('%PDF-')?'pdf':head.startsWith('\x89PNG\r\n\x1a\n')?'png':head.startsWith('\xff\xd8\xff')?'jpg':head.startsWith('RIFF')&&head.slice(8,12)==='WEBP'?'webp':''
 if(!ext||ext==='pdf'&&kind!=='certificate'||kind==='skill')return error('Unsupported file format.')
 item.path='/uploads/'+crypto.randomUUID()+'.'+ext
 await bucket.put(item.path.slice(1),bytes)
 }
 }
 const next={revision:crypto.randomUUID(),items:[item,...state.items.filter(i=>i.id!==id)]}
 const saved=await bucket.put(db,JSON.stringify(next),{onlyIf:file?{etagMatches:file.etag}:{etagDoesNotMatch:'*'}})
 if(!saved){if(item.path&&item.path!==old?.path)await bucket.delete(item.path.slice(1));return conflict()}
 if(old?.path&&old.path!==item.path)await bucket.delete(old.path.slice(1)).catch(()=>{})
 return reply({owner:true,...next})
 }catch{return error('Could not access portfolio storage. Please try again.',503)}
}}
