'use strict';
const $=id=>document.getElementById(id);
const put=(id,t)=>$(id).textContent=t;
const names={marta:'Marta',helga:'Helga',liv:'Liv'};
const raw=(key)=>{
 try{
  const v=JSON.parse(sessionStorage.getItem('arveord.'+key));
  return v&&typeof v==='object'?v:{};
 }catch{return {}}
};
function store(key,obj){
 try{sessionStorage.setItem('arveord.'+key,JSON.stringify(obj));return true}
 catch{$('warning').hidden=false;return false}
}
const clean=(value,fallback,length)=>typeof value==='string'?value.slice(0,length):fallback;
const range=(n,max,min=0)=>Number.isInteger(n)&&n>=min&&n<=max?n:min;
const currency=n=>n.toLocaleString('nb-NO',{useGrouping:'always'})+' kr';
const demo=raw('demo');
const date=typeof demo.date==='string'&&/^\d{4}-\d\d-\d\d$/.test(demo.date)?new Date(demo.date+'T12:00:00'):null;
const copies=range(demo.copies,12,1);
const book={
 person:Object.hasOwn(names,demo.person)?demo.person:'liv',
 copies,givers:range(demo.givers,12,1),
 date:date&&Number.isFinite(date.getTime())?demo.date:'',
 greeting:clean(demo.greeting,'Du har fortalt oss så mange historier fra kaia. Nå vil vi gi deg noen av dem tilbake. Gratulerer med dagen!',240),
 recipient:clean(demo.recipient,'Mamma',48),
 sender:clean(demo.sender,'Barna dine',70),
 total:14900+(copies-1)*1490,
 occasion:clean(demo.occasion,'70-årsdag',48)
};
const cached=raw('project');
const project={
 stage:range(cached.stage,5),
 note:clean(cached.note,'',500),
 resolved:cached.resolved===true
};
const save=()=>store('project',project);
const rows=[
 ['Utgangspunkt',names[book.person]+' Vikedal'],
 ['Til',book.recipient],
 ['Anledning',book.occasion],
 ['Antall bøker',copies],
 ['Ønsket levering',book.date?date.toLocaleDateString('nb-NO',{day:'numeric',month:'short',year:'numeric'}):'Ikke avtalt'],
 ['Totalpris',currency(book.total)],
 ['Belastet','0 kr']
];
for(const [key,value] of rows){
 const dt=document.createElement('dt'),dd=document.createElement('dd');
 dt.textContent=key;dd.textContent=value;
 $('summary').append(dt,dd);
}
const stages=Array.from(document.querySelectorAll('.stage'));
const buttons=Array.from(document.querySelectorAll('[data-step]'));
const active=()=>Math.min(3,project.stage);
const greeting=$('greeting'),note=$('note');
greeting.value=book.greeting;note.value=project.note;
put('recipient',book.recipient);put('sender','Fra '+book.sender);
function locks(){
 const locked=project.stage>=3;
 greeting.readOnly=note.readOnly=locked;
 $('save-greeting').hidden=locked;
 $('save-note').hidden=locked;
 $('resolved').disabled=locked;
 $('saved-note').hidden=!project.note;
 $('resolved').checked=project.resolved;
 put('note-text',project.note);
 put('counter',greeting.value.length+' av 240 tegn');
 put('approval-info',locked?'Trykkingen er ferdig. Start på nytt for å redigere.':project.note&&!project.resolved?'Gå gjennom den lagrede merknaden før du godkjenner.':'Sjekk hilsenen før du godkjenner boka for trykk.');
 $('approve').disabled=!locked&&!!project.note&&!project.resolved&&note.value.trim()===project.note;
 $('approve').textContent=locked?'Se levering →':project.stage===2?'Til trykk →':'Godkjenn korrekturen →';
}
function show(i,focus=true){
 const current=Math.min(i,active());
 stages.forEach((s,n)=>s.hidden=n!==current);
 buttons.forEach((b,n)=>{
  b.disabled=n>active();
  b.firstElementChild.textContent=n<active()||project.stage===5?'✓':String(n+1);
  if(current===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 });
 locks();
 if(current===2){
  put('production',copies+(copies===1?' eksemplar':' eksemplarer')+' av «Der båten la til» med 48 sider i stiv perm. Her er hilsenen som står i boka.');
  put('greeting-preview','Til '+book.recipient+'\n'+book.greeting+'\nFra '+book.sender);
  $('print').textContent=project.stage>2?'Se levering →':'Til trykk →';
 }
 if(current===3){
  const done=project.stage-3;
  put('delivery-title',['Ferdig innbundet','På vei til familien','Boka er framme'][done]);
  put('delivery-message',[
   'Vi har pakket '+(copies===1?'boka':'alle '+copies+' bøkene')+' i én eske. Pakken er klar til å sendes.',
   'Pakken er på vei til mottakeren. Neste steg viser hva familien får tilgang til.',
   'Gaven til '+book.recipient+' har kommet fram. Nå kan familien lese boka og utforske slektstreet sammen.'
  ][done]);
  [...$('tracking').children].forEach((li,n)=>li.classList.toggle('done',n<=done));
  ['send','deliver','share'].forEach((id,n)=>$(id).hidden=n!==done);
 }
 if(focus){
  stages[current].querySelector('h2').focus({preventScroll:true});
  document.querySelector('.steps').scrollIntoView({block:'start'});
 }
}
function advance(stage){
 project.stage=stage;save();show(active());
}
function reopen(){
 if(project.stage===2){project.stage=1;save();show(1,false)}
}
function saveGreeting(){
 if(project.stage>2)return;
 if(book.greeting!==greeting.value.trim())reopen();
 book.greeting=greeting.value.trim();
 greeting.value=book.greeting;
 put('saved',store('demo',book)?'Hilsenen er lagret i denne fanen.':'Kunne ikke lagre hilsenen.');
 locks();
}
function saveNote(){
 if(project.stage>2)return;
 const value=note.value.trim();
 if(value!==project.note){reopen();project.resolved=false}
 project.note=value;
 note.value=value;
 const ok=save();
 put('note-status',ok?(value?'Merknaden er lagret i denne fanen.':'Merknaden er fjernet.'):'Kunne ikke lagre merknaden.');
 locks();
}
function pending(){
 if(book.greeting!==greeting.value.trim())saveGreeting();
 if(note.value.trim()!==project.note)saveNote();
}
$('save-greeting').onclick=saveGreeting;
$('save-note').onclick=saveNote;
greeting.oninput=()=>{reopen();put('saved','');locks()};
note.oninput=()=>{reopen();put('note-status','');locks()};
$('resolved').onchange=()=>{
 project.resolved=$('resolved').checked;
 if(!project.resolved)reopen();
 save();locks();
};
buttons.forEach((btn,n)=>btn.onclick=()=>{pending();show(n)});
document.querySelectorAll('[data-back]').forEach(btn=>btn.onclick=()=>{pending();show(+btn.dataset.back)});
document.querySelectorAll('a').forEach(link=>link.addEventListener('click',pending));
$('to-proof').onclick=()=>project.stage===0?advance(1):show(1);
$('approve').onclick=()=>{
 if(project.stage>2){show(3);return}
 pending();
 if(project.note&&!project.resolved){$('resolved').focus();return}
 advance(2);
};
$('print').onclick=()=>project.stage===2?advance(3):show(3);
$('send').onclick=()=>advance(4);
$('deliver').onclick=()=>advance(5);
$('reset').onclick=()=>$('restart').showModal();
$('cancel').onclick=()=>$('restart').close();
$('reset-ok').onclick=()=>{
 $('restart').close();project.note='';project.resolved=false;note.value='';
 greeting.value=book.greeting;
 put('saved','');put('note-status','');
 document.querySelectorAll('details').forEach(d=>d.open=false);
 advance(0);
};
show(active(),false);
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()});
