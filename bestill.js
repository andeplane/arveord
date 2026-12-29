'use strict';
const $=id=>document.getElementById(id);
const text=(id,value)=>{$(id).textContent=value};
const stages=Array.from(document.querySelectorAll('.stage'));
const steps=Array.from(document.querySelectorAll('[data-step]'));
const form=$('details');
const people={
 liv:['Liv Vikedal','I 1954 reiste Liv fra Lauvhamn til Bergen. Åtte år senere åpnet hun systue ved kaia.'],
 helga:['Helga Vikedal','Helga lærte bort søm på kjøkkenet til moren Marta. I 1954 fulgte hun datteren Liv til båten.'],
 marta:['Marta Vikedal','I 1926 åpnet Marta kjøkkenet sitt for bygdas sykurs. På en regningslapp telte hun opp kaffekoppene.']
};
const param=new URLSearchParams(location.search).get('person');
const first=Object.hasOwn(people,param)?param:'liv';
const person=()=>form.elements.person.value;
const today=new Date();
today.setHours(12,0,0,0);
function localDay(days){
 const d=new Date(today);
 d.setDate(d.getDate()+days);
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
const pretty=day=>new Intl.DateTimeFormat('nb-NO',{day:'numeric',month:'long',year:'numeric'}).format(new Date(day+'T12:00:00'));
const money=n=>new Intl.NumberFormat('nb-NO',{maximumFractionDigits:2,useGrouping:'always'}).format(n)+' kr';
const amount=copies=>14900+(copies-1)*1490;
let current=0,farthest=0;
function split(sum,count){
 const base=Math.floor(sum/count),left=sum%count;
 if(count===1)return 'Én giver · '+money(sum);
 if(!left)return count+' givere · '+money(base)+' hver';
 const part=(n,v)=>(n===1?'Én gir ':n+' gir ')+money(v)+(n>1?' hver':'');
 return part(left,base+1)+' og '+part(count-left,base).toLowerCase()+'.';
}
function chosen(){
 return {person:person(),copies:+$('copies').value,givers:+$('givers').value,date:$('date').value,greeting:$('greeting').value.trim(),recipient:$('recipient').value.trim(),sender:$('sender').value.trim(),total:amount(+$('copies').value),occasion:$('occasion').value};
}
function update(){
 const data=chosen();
 text('story',people[data.person][1]);
 text('person-name',people[data.person][0]);
 text('counter',data.greeting.length+' av 240 tegn');
 for(const btn of document.querySelectorAll('[data-control]')){
  const val=+$(btn.dataset.control).value;
  btn.disabled=btn.dataset.delta==='1'?val>=12:val<=1;
 }
 const valid=$('copies').validity.valid&&$('givers').validity.valid;
 const label=valid?money(data.total):'–';
 text('total',label);text('running-total',label);
 $('extras-row').hidden=!valid||data.copies===1;
 text('extras-label',(data.copies-1)+(data.copies===2?' ekstra bok':' ekstra bøker'));
 text('extras',money((data.copies-1)*1490));
 const division=valid?split(data.total,data.givers):'Velg fra 1 til 12 bøker og givere.';
 text('split',division);text('share',division);
 text('time-note',data.date&&data.date<localDay(56)?'Under åtte uker igjen. Du kan gi gavekortet først og boka senere.':'Beregn rundt åtte uker. Datoen er et ønske og reserveres ikke.');
}
const names={recipient:'Skriv hvem gaven er til.',sender:'Skriv hvem den er fra.',copies:'Velg fra 1 til 12 bøker.',givers:'Velg fra 1 til 12 givere.',date:'Velg en dato fra i morgen og framover.',contact:'Fyll inn et eksempelnavn.',email:'Skriv en gyldig eksempeladresse for e-post.',address:'Fyll inn en gateadresse.',zip:'Bruk fire sifre i postnummeret.',city:'Fyll inn et poststed.'};
function validate(i){
 for(const field of stages[i].querySelectorAll('[required]')){
  if(!field.value.trim()||!field.validity.valid){
   if(current!==i)show(i);
   const message=names[field.id];
   text('error',message);$('error').hidden=false;
   field.setAttribute('aria-invalid','true');
   field.setCustomValidity(message);field.focus();field.reportValidity();
   return false;
  }
 }
 return true;
}
function review(){
 const data=chosen();
 text('family-info',people[data.person][0]+' · '+(photos.size ? photos.size+(photos.size===1?' lokalt bilde':' lokale bilder'):'Ingen egne bilder'));
 text('gift-info',data.occasion+' · Til '+data.recipient+' fra '+data.sender+'\n'+data.copies+(data.copies===1?' bok':' bøker')+' · '+split(data.total,data.givers));
 text('greeting-info',data.greeting);
 text('delivery-info',[$('contact').value,$('email').value,$('address').value+', '+$('zip').value+' '+$('city').value,'Ønsket levering '+pretty(data.date)].join('\n'));
 text('checkout-total','Totalpris '+money(data.total)+' inkludert frakt i Norge.');
}
function show(i,focus=true){
 current=i;
 farthest=Math.max(i,farthest);
 stages.forEach((stage,j)=>stage.hidden=i!==j);
 steps.forEach((b,j)=>{
  b.disabled=j>farthest;
  if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 });
 $('back').hidden=i===0;
 $('running').hidden=i!==0;
 $('next').hidden=i===3;
 $('confirm').hidden=i!==3;
 $('error').hidden=true;
 $('next').firstChild.textContent=['Til gaven ','Til levering ','Se over ',''][i];
 update();
 if(i===3)review();
 document.title=['Familien','Gaven','Levering','Se over'][i]+' · Bestilling · Arveord';
 if(focus){
  stages[i].querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
 }
}
function go(i){
 for(let prev=0;prev<i;prev++)if(!validate(prev))return;
 show(i);
}
steps.forEach((b,i)=>b.onclick=()=>go(i));
document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>go(+b.dataset.edit));
$('back').onclick=()=>go(current-1);
function clearError(input){
 input.setCustomValidity('');input.removeAttribute('aria-invalid');$('error').hidden=true;
}
form.oninput=e=>{clearError(e.target);update()};
for(const b of document.querySelectorAll('[data-control]')){
 b.onclick=()=>{
  const field=$(b.dataset.control);
  field.value=Math.max(1,Math.min(12,Math.round(+field.value)+Number(b.dataset.delta)));
  clearError(field);update();
 };
}
const photos=new Set();
function removePhoto(item){
 URL.revokeObjectURL(item.url);
 item.node.remove();
 photos.delete(item);
 text('photo-status',photos.size?photos.size+' av 12 bilder valgt.':'');
}
$('images').onchange=e=>{
 const list=Array.from(e.target.files);e.target.value='';
 let skipped=0;
 for(const f of list){
  if(photos.size===12||f.size>10000000||!['image/jpeg','image/png','image/webp'].includes(f.type)){skipped++;continue}
  const item={node:document.createElement('div'),url:URL.createObjectURL(f)};
  const img=document.createElement('img'),button=document.createElement('button');
  img.alt='Forhåndsvisning av '+f.name;
  img.onerror=()=>{if(photos.has(item)){removePhoto(item);text('photo-status','Et bilde kunne ikke åpnes. Velg en annen fil.')}};
  img.src=item.url;button.type='button';button.textContent='Fjern';button.setAttribute('aria-label','Fjern '+f.name);
  button.onclick=()=>{removePhoto(item);$('images').focus()};
  item.node.append(img,button);photos.add(item);$('preview').append(item.node);
 }
 text('photo-status',photos.size+' av 12 bilder valgt.'+(skipped?' Noen filer falt utenfor grensene over.':''));
};
function finish(){
 const data=chosen();
 try{
  sessionStorage.removeItem('arveord.project');
  sessionStorage.removeItem('arveord.family');
  sessionStorage.setItem('arveord.demo',JSON.stringify(data));
  $('storage-warning').hidden=true;
 }catch{$('storage-warning').hidden=false}
 $('receipt-info').replaceChildren();
 const rows=[
  ['Utgangspunkt',people[data.person][0]],
  ['Gave til',data.recipient+' · '+data.occasion],
  ['Familieboka',data.copies+(data.copies===1?' eksemplar':' eksemplarer')],
  ['Ønsket levering',pretty(data.date)],
  ['Privat slektstre','12 måneder'],
  ['Totalpris inkl. frakt',money(data.total)],
  ['Spleis',split(data.total,data.givers)],
  ['Belastet','0 kr']
 ];
 for(const [label,value] of rows){
  const dt=document.createElement('dt'),dd=document.createElement('dd');
  dt.textContent=label;dd.textContent=value;$('receipt-info').append(dt,dd);
 }
 text('card-occasion',data.occasion);
 text('card-to',data.recipient);
 text('card-from',data.sender);
 text('card-message',data.greeting);
 for(const item of photos)removePhoto(item);
 form.reset();
 text('delivery-info','');
 $('order').hidden=true;
 $('receipt').hidden=false;
 document.title='Bestillingsoversikt · Arveord';
 $('thanks-title').focus({preventScroll:true});
 window.scrollTo(0,0);
}
form.onsubmit=e=>{
 e.preventDefault();
 if(!$('receipt').hidden)return;
 if(current<3){go(current+1);return}
 if(e.submitter!==$('confirm'))return;
 for(let i=0;i<3;i++)if(!validate(i))return;
 finish();
};
function start(focus){
 form.reset();
 $('order').hidden=false;$('receipt').hidden=true;
 form.elements.person.value=first;
 $('date').min=localDay(1);$('date').max='9999-12-31';$('date').value=localDay(70);
 farthest=0;show(0,focus);
}
$('restart').onclick=()=>start(true);
$('print-gift').onclick=()=>window.print();
start(false);
try{
 const raw=sessionStorage.getItem('arveord.plan');
 if(raw!==null){
  sessionStorage.removeItem('arveord.plan');
  const p=JSON.parse(raw);
  if(Number.isInteger(p?.givers)&&p.givers>=1&&p.givers<=10)$('givers').value=p.givers;
  if(typeof p?.date==='string'&&/^\d{4}-\d\d-\d\d$/.test(p.date)){
   $('date').value=p.date;
   if(!$('date').validity.valid){
    $('date').value=localDay(70);
    const note=document.createElement('p');
    note.className='sub';note.textContent='Datoen i gaveplanen var ugyldig eller allerede passert. Vi har foreslått en dato ti uker fram i tid.';
    $('time-note').after(note);
   }
  }
  update();
 }
}catch{}
