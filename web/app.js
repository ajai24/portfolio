const $=s=>document.querySelector(s),nav=$('nav'),menu=$('#menu'),modal=$('dialog')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
function highlight(){
let active='home'
for(const s of document.querySelectorAll('section'))if(s.getBoundingClientRect().top<140)active=s.id
if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)active='contact'
for(const a of nav.children)a.classList.toggle('active',a.hash==='#'+active)
}
onscroll=highlight
for(const a of document.querySelectorAll('.intro .social a'))$('#links').innerHTML+='<a href="'+a.href+'">'+a.ariaLabel+'</a>'
const skills={'Languages':'Python, C++, JavaScript, SQL','AI & machine learning':'TensorFlow, PyTorch, scikit-learn, OpenCV, NLP, Hugging Face Transformers','Generative AI':'LangGraph, LangChain, FAISS, Sentence Transformers, Whisper, Ollama','Web & databases':'FastAPI, React, Node.js, Express.js, MongoDB, SQLite','Data & tools':'Pandas, NumPy, Power BI, Tableau, GitHub, Postman, Jupyter Notebook'}
const projects=[
['AURA','AI agents work together to investigate software incidents and explain likely causes.','LangGraph · Python · FastAPI','When an application fails, the clues can be scattered across logs and database metrics. I used LangGraph to coordinate specialist agents that collect and compare this evidence.','A critic agent checks proposed causes for contradictions. The final report pairs each likely cause with evidence and a confidence score.'],
['Video Learning Assistant','Turn a video into searchable study notes, quizzes and a place to ask questions.','Whisper · FAISS · RAG','I used FFmpeg to extract audio and Whisper to turn speech into text. The assistant generates summaries, notes and quizzes from transcripts or documents.','When a learner asks a question, Sentence Transformers and FAISS find related passages. The language model uses these passages to answer from the study material.'],
['Multimodal Emotion Chatbot','A chatbot adapts its replies using cues from facial expressions, speech and text.','OpenCV · TensorFlow · Transformers','A short message can have different meanings depending on how someone says it. I combined language, facial and speech signals to estimate emotion in real time.','The chatbot uses the estimate alongside the conversation history to adjust its tone. The estimate is a cue, not a definitive reading of how the user feels.']]
const {sin,cos,PI}=Math
function paint(card,i){
 const c=card.firstChild.getContext('2d'),color=['#528fff','#b27aff','#36eed7'][i],g=c.createRadialGradient(400,200,0,400,200,470)
 g.addColorStop(0,color+'66');g.addColorStop(1,'#080e20');c.fillStyle=g;c.fillRect(0,0,800,400);c.translate(400,200);c.strokeStyle=color;c.fillStyle=color;c.shadowColor=color;c.shadowBlur=14
 function line(x,y,X,Y){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function dot(x,y,r){c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 if(!i){for(let k=0;k<34;k++){let x=sin(k*2.4)*(140+k*7),y=cos(k*2.4)*(70+k*4);line(0,0,x,y);line(x,y,sin((k+3)*2.4)*(161+k*7),cos((k+3)*2.4)*(82+k*4));dot(x,y,5)}for(let r=90;r>35;r-=11){c.beginPath();c.arc(0,0,r,0,7);c.stroke()}c.fillStyle='#dcefff';dot(0,0,27)}
 if(i===1){c.lineWidth=5;for(let x=-400;x<400;x+=10){let h=10+120*Math.abs(sin(x*.029)*cos(x*.061))*Math.exp(-x*x/80000);line(x,-h,x,h)}c.fillStyle='#221842';dot(0,0,75);c.fillStyle='#fff';c.beginPath();c.moveTo(-15,-31);c.lineTo(32,0);c.lineTo(-15,31);c.fill()}
 if(i===2){c.shadowBlur=0;for(let k=0;k<46;k++){c.beginPath();for(let x=-400;x<400;x++){let y=sin(x/72+k*.07)*cos(x/124)*130+(k-23)*2;c.lineTo(x,y)}c.stroke()}}
}
highlight()
const canvas=$('#art'),ctx=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion:reduce)'),pts=[],stars=[]
function knot(t){return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)]}
for(let j=0;j<490;j++){
 let t=j*2*PI/490,[x,y,z]=knot(t),[u,v,w]=knot(t+.001);u-=x;v-=y;w-=z
 let l=Math.hypot(u,v,w),m=Math.hypot(u,v)
 for(let k=0;k<86;k++){
 let a=k*2*PI/86+t*3,b=.69*cos(a),d=.69*sin(a)
 pts.push([x-b*v/m-d*w*u/l/m,y+b*u/m-d*w*v/l/m,z+d*m/l,k%7===0])
 }}
for(let j=0;j<450;j++)stars.push([Math.random(),Math.random(),Math.random()])
let angle=.27,target=.27,last=0
$('#home').onpointermove=e=>target=.27+(e.clientX/innerWidth-.6)*.56
$('#home').onpointerleave=()=>target=.27
function draw(t=0){
 const W=canvas.width,H=canvas.height,S=Math.min(W,H)*.123
 ctx.clearRect(0,0,W,H);ctx.fillStyle='#78aaff'
 for(let [x,y,s] of stars){ctx.globalAlpha=s*.65;ctx.fillRect(x*W,y*H,2*s+1,2*s+1)}
 let f=angle+.09*sin(t*.0004),c=cos(f),s=sin(f),r=.32+.12*sin(t*.0003),C=cos(r),D=sin(r)
 ctx.globalCompositeOperation='lighter'
 for(const [x,y,z,h] of pts){
 let a=c*x+s*z,b=c*z-s*x,X=a*C-y*D,Y=a*D+y*C
 let size=S*(h?.018:.011)+.55
 ctx.fillStyle=b>.78?'#59bdff':b>-.2?'#286bff':'#254cde'
 ctx.globalAlpha=Math.min(1,(b+2.1)*.225+(h?.23:0))
 ctx.fillRect(W*.51+S*X,H*.5+S*(Y+.18),size,size)}
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1
}
function resize(){canvas.width=canvas.clientWidth*2;canvas.height=canvas.clientHeight*2;draw()}
resize();addEventListener('resize',resize)
function animate(t){if(t-last>60&&!reduced.matches&&scrollY<innerHeight){last=t;angle+=(target-angle)*.14;draw(t)}requestAnimationFrame(animate)}
requestAnimationFrame(animate)

const base=projects.map(([title,summary,stack,a,b],i)=>({kind:'project',title,summary,description:a+'\n\n'+b,stack,year:'2026',id:'p'+i,art:i}))
Object.entries(skills).forEach(([title,stack],i)=>base.push({kind:'skill',title,stack,id:'s'+i}))
;['AI Agent Engineering','Python','Mastering Data Structures & Algorithms using C and C++'].forEach((title,i)=>base.push({title,id:'c'+i,kind:'certificate',year:i===2?'2023':'2026',stack:'Udemy',link:'https://www.udemy.com/certificate/UC-'+['31aab05f-2de9-4db6-a231-59c0312bc019','ee0e88ea-424d-44dc-a3e8-264d2fd0933f','0e2117a6-161c-4280-b920-40d51b2fa0af'][i]+'/'}))
let state={owner:false,items:[]},all=[]
function el(parent,tag,text='',cls=''){
 const e=document.createElement(tag);e.textContent=text;e.className=cls;parent.append(e);return e
}
function link(parent,label,url){
 const e=el(parent,'a',label,'resource');e.href=url;e.target='_blank';e.rel='noopener noreferrer'
}
const box=$('dialog div')
function openBox(){box.replaceChildren();if(!modal.open)modal.showModal();modal.scrollTop=0}
function details(it){
 openBox();el(box,'time',it.year);el(box,'h2',it.title)
 if(it.path)el(box,'img').src=it.path
 el(box,'p',it.description);el(box,'div',it.stack,'stack')
 if(it.link)link(box,'View project',it.link)
}
function render(){
 all=[...state.items.filter(x=>!base.some(y=>y.id===x.id)).sort((a,b)=>b.order-a.order),...base.map(x=>state.items.find(y=>y.id===x.id)||x)].filter(x=>!x.removed)
 for(const sel of ['.grid','#tools','#certs'])$(sel).replaceChildren()
 all.forEach((it,i)=>{
 if(it.kind==='project'){
 const card=el($('.grid'),'div','','card')
 if(it.path)el(card,'img').src=it.path
 else{const canvas=el(card,'canvas');canvas.width=800;canvas.height=400;paint(card,it.art??i%3)}
 const body=el(card,'div','','body');el(body,'h3',it.title)
 el(body,'p',it.summary||(it.description.length>138?it.description.slice(0,135)+'…':it.description));el(body,'div',it.stack,'stack')
 el(body,'button','Project details ＋').onclick=()=>details(it)
 }else if(it.kind==='skill'){
 const row=el($('#tools'),'article');el(row,'h3',it.title);if(it.stack)el(row,'p',it.stack)
 }else{
 const row=el($('#certs'),'article');el(row,'time',[it.stack,it.year].filter(Boolean).join(' · '));el(row,'h3',it.title)
 if(it.path)link(row,'View certificate',it.path)
 if(it.link)link(row,it.path?'Verify credential':'View credential',it.link)
 }
 })
 if(state.owner&&!$('#manage')){
 const edit=el($('.bar'),'button','Edit portfolio','btn');edit.id='manage';edit.onclick=()=>manage('project')
 }
 highlight()
}
const labels={project:'Project',certificate:'Certificate',skill:'Skill'}
function manage(kind){
 openBox();el(box,'small','Owner only');el(box,'h2','Edit portfolio')
 const tabs=el(box,'div','','tabs')
 for(const [k,name] of Object.entries(labels))el(tabs,'button',name+'s',k===kind?'chosen':'').onclick=()=>manage(k)
 el(box,'button','＋ Add '+kind,'btn primary').onclick=()=>formFor({kind})
 for(const item of all.filter(x=>x.kind===kind)){
 const row=el(box,'div','','editrow');el(row,'span',item.title);el(row,'button','Edit').onclick=()=>formFor(item)
 }
}
function formFor(it){
 const kind=it.kind,project=kind==='project',skill=kind==='skill'
 openBox();el(box,'small','Owner only');el(box,'h2',(it.id?'Edit ':'Add ')+kind)
 const form=el(box,'form')
 function field(key,text,max,required=false,type='text'){
 const label=el(form,'label',text+(required?' *':''))
 const input=el(label,type==='area'?'textarea':'input')
 if(type!=='area')input.type=type
 input.name=key;input.maxLength=max;input.value=it[key]||'';input.required=required;return input
 }
 field('title',skill?'Skill or category name':'Title',100,true)
 if(project)field('description','Project description',1200,true,'area')
 field('stack',skill?'Related skills (optional)':project?'Technologies':'Issued by',300)
 if(!skill){
 const year=field('year','Year',4);year.pattern='[0-9]{4}';year.inputMode='numeric';if(!it.id)year.value=new Date().getFullYear()
 field('link',project?'Project or GitHub link':'Credential link',800,false,'url').placeholder='https://'
 if(it.path){link(form,'Current file',it.path);field('clear','Remove current file',10,false,'checkbox').value='yes'}
 const up=field('upload',project?'Project image · up to 5 MB':'PDF or image · up to 5 MB',100,false,'file')
 up.accept='image/png,image/jpeg,image/webp'+(project?'':',application/pdf')
 }
 const status=el(form,'div','','status');status.setAttribute('role','alert')
 const buttons=el(form,'div','','actions')
 const save=el(buttons,'button','Save '+kind,'btn primary')
 const cancel=el(buttons,'button','Cancel');cancel.type='button';cancel.onclick=()=>manage(kind)
 if(it.id){const del=el(buttons,'button','Delete','danger');del.type='button';del.onclick=()=>{if(confirm('Delete '+it.title+' from your portfolio?'))submit(true)}}
 form.onsubmit=e=>{e.preventDefault();submit(false)}
 async function submit(remove){
 const data=remove?new FormData():new FormData(form)
 if(data.get('upload')?.size>5242880){status.textContent='Choose a file up to 5 MB.';return}
 data.set('kind',kind);data.set('id',it.id||'');data.set('revision',state.revision)
 if(remove)data.set('remove','yes')
 status.textContent='Saving…'
 for(const b of buttons.children)b.disabled=true
 try{
 const res=await fetch('/api/items',{method:'POST',headers:{'X-Portfolio':'edit'},body:data})
 const value=await res.json()
 if(!res.ok)throw Error(value.message)
 state=value;render();manage(kind);el(box,'div',remove?'Entry deleted.':'Changes saved.','notice')
 }catch(e){status.textContent=e.message||'Save failed. Try again.'}
 finally{for(const b of buttons.children)b.disabled=false}
 }
}
render()
async function load(){
 try{const r=await fetch('/api/items',{cache:'no-store'});if(!r.ok)throw Error();state=await r.json();render()}
 catch{const retry=el($('.intro'),'button','Updates unavailable. Retry','resource');retry.onclick=()=>{retry.remove();load()}}
}
load()
