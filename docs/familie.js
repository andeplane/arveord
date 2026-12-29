'use strict';
const $=id=>document.getElementById(id);
const ids=['marta','helga','liv'];
const profiles=[
 ['Marta',1879,'Marta lånte ut kjøkkenet sitt da datteren skulle holde sykurs. På en regning fra krambua står åtte navn og tre ord med blyant. «Låne to kopper.»','Det manglet to kopper',4],
 ['Helga',1903,'I 1926 inviterte Helga seks elever til et kurs i lapping og omsøm. Mange år senere står hun ved båten og retter på kragen til datteren Liv.','Den siste knappen',5],
 ['Liv',1930,'Liv dro til Bergen i 1954 med en koffert og en rutete kjole. Åtte år senere flyttet hun hjem og åpnet systue i det gamle postrommet ved kaia.','Et skilt ved kaia',7]
];
const kin=[['Deg','Datter','Datterdatter'],['Mor','Deg','Datter'],['Mormor','Mor','Deg']];
const photos=[
 ['kaia','Tre generasjoner på kaia','Lauvhamn · Sommeren 1954','Fra venstre står Helga, Liv og Marta. Årstallet bygger på det familien forteller.',[1,2,0],5],
 ['systue','Det gamle postrommet','Lauvhamn · September 1962','Liv ved arbeidsbordet. I avisa nevnes også et mulig kveldskurs.',[2],7],
 ['kjokken','Koppene på kjøkkenbordet','Lauvhamn · Udatert','Helga og Marta med to kopper med samme blomsterkant.',[1,0],12],
 ['syskrin','Martas syskrin','Familiealbumet','Saksen, trådsnellene og den lyse knappen ved konvolutten.',[0],7]
];
const records=[
 ['Familiens slektsskisse','Familiearkivet','Skissen knytter de tre generasjonene sammen. Navnene i albumet forteller hvem som står på kaia.',[0,1,2],3],
 ['Sykursus i hjemmet','Lauvhamn Tidende · 6. februar 1926 · s. 3','Notisen oppgir seks ledige plasser. Vi vet ikke om alle som står på Martas lapp, var med på kurset.',[0,1],4],
 ['Brev fra Liv til Helga','Bergen · 17. juni 1954','Liv fortalte at hun var kommet vel fram. Brevet sier ingenting om hvilken dag båten gikk.',[2,1],6],
 ['Ny systue i det gamle postrommet','Lauvhamn Tidende · 7. september 1962 · s. 2','Notisen omtaler Livs hjemkomst og planer om kveldskurs. Det er uvisst om kurset ble holdt.',[2],7]
];
function load(key){try{return JSON.parse(sessionStorage.getItem(key))||{}}catch{return {}}}
const initial=load('arveord.demo').person;
const seed=ids.includes(initial)?initial:'liv';
const saved=load('arveord.family');
const resume=saved.seed===seed;
const viewer=$('viewer');
viewer.value=resume&&ids.includes(saved.viewer)?saved.viewer:seed;
let focus=resume&&ids.includes(saved.focus)?saved.focus:viewer.value;
const choices=Array.from($('guest').options,o=>o.value);
const roles=Array.from($('permission').options,o=>o.value);
const guests=choices.map((_,i)=>roles.includes(saved.guests?.[i])?saved.guests[i]:null);
function save(){try{sessionStorage.setItem('arveord.family',JSON.stringify({viewer:viewer.value,focus,guests,seed}))}catch{}}
const relation=i=>kin[ids.indexOf(viewer.value)][i];
const links=people=>people.map(i=>'<button class="tag" data-person="'+ids[i]+'">'+profiles[i][0]+' · '+relation(i)+'</button>').join('');
const page=(p,text)=>'<a href="bok.html#'+p+'" class="text">'+text+' →</a>';
function render(){
 const n=ids.indexOf(focus),[name,born,bio,title,p]=profiles[n];
 $('branch').innerHTML=profiles.map(([s,y],i)=>'<button data-person="'+ids[i]+'" aria-pressed="'+(i===n)+'"><i class="face '+ids[i]+'"></i><span><small>'+relation(i)+'</small><b>'+s+' Vikedal</b><span>Født i '+y+'</span></span></button>').join('');
 const pic=photos[+(n===2)];
 $('profile').dataset.portrait=focus;
 $('profile').innerHTML='<button class="image" data-photo="'+(n===2?1:0)+'" aria-label="Forstørr bildet"><img src="assets/'+pic[0]+'.jpg" alt="'+pic[1]+'"><span aria-hidden="true">⤢</span></button><div class="bio"><p class="k">'+relation(n)+' · Født i '+born+'</p><h2>'+name+' Vikedal</h2><p>'+bio+'</p>'+page(p,title)+'<div class="mini"><b>Spor i kildene</b>'+records.map(([s,,,people,pageNo],i)=>people.includes(n)?'<a href="bok.html#'+pageNo+'">'+('ABCD'[i])+'　'+s+' ↗</a>':'').join('')+'</div></div>';
 $('album').innerHTML=photos.map(([file,label,date,description,persons,pg],i)=>'<article><button class="image" data-photo="'+i+'" aria-label="Forstørr '+label+'"><img alt="'+label+'" src="assets/'+file+'.jpg"><span>⤢</span></button><p class="k">'+date+'</p><h2>'+label+'</h2><p>'+description+'</p><div>'+links(persons)+'</div>'+(i>1?'<a class="link" href="utgave.html#'+pg+'">Se i boka →</a>':page(pg,'Se i boka'))+'</article>').join('');
 $('places').innerHTML='<div class="route"><p class="k">Livs reise · 1954–1962</p><h2>Fra kaia til <em>Bergen</em><br>og hjem igjen</h2><p>Åtte år etter avreisen åpnet Liv sin egen systue i Lauvhamn.</p></div><div>'+[
  ['1926 · Lauvhamn','På kjøkkenet til Marta','Helga låner plass til sykurset.',[0,1],4],
  ['1954 · Bergen','En ny by','Liv skriver hjem om dagene i Bergen og jobben på en systue.',[2],6],
  ['1962 · Lauvhamn','Egen systue','Liv vender tilbake til hjembygda.',[2],7]
 ].map(([date,s,d,people,pg])=>'<article><p class="k">'+date+'</p><h3>'+s+'</h3><p>'+d+'</p>'+links(people)+page(pg,'Side '+pg)+'</article>').join('')+'</div>';
 $('sources').innerHTML=records.map(([s,date,d,people,pg],i)=>'<article><p class="k">Kilde '+('ABCD'[i])+' · '+date+'</p>'+((i===1||i===3)?'<a class="aviskilde" href="bok.html#'+pg+'"><img alt="Se avisutklippet i boka" src="assets/avis-'+(i===1?1926:1962)+'.jpg"></a>':'')+'<h3>'+s+'</h3><p>'+d+'</p><div>'+links(people)+'</div>'+page(pg,'Åpne side '+pg)+'</article>').join('');
 save();
}
function tab(id){
 for(const b of document.querySelectorAll('[data-tab]')){
  const active=b.dataset.tab===id;
  b.setAttribute('aria-pressed',active);$(b.dataset.tab).hidden=!active;
 }
}
viewer.onchange=render;
document.querySelector('main').onclick=e=>{
 const button=e.target.closest('button');
 if(!button)return;
 const {person,photo,tab:target}=button.dataset;
 if(target)tab(target);
 if(ids.includes(person)){
  const fromTree=!$('tree').hidden;
  focus=person;render();tab('tree');
  $('branch').querySelector('[aria-pressed=true]').focus({preventScroll:true});
  if(!fromTree)$('tree').scrollIntoView({block:'start'});
 }
 if(photo!==undefined){
  const [file,label,date,desc]=photos[+photo];
  const modal=$('photo'),image=modal.querySelector('img');
  image.alt=label;image.src='assets/'+file+'.jpg';
  modal.querySelector('p').textContent=date+' · '+desc;
  modal.showModal();
 }
};
function access(){
 const i=$('guest').selectedIndex;
 $('preview').textContent='«Vil du bli med inn i slektstreet vårt? Her kan du lese om Marta, Helga og Liv'+($('permission').selectedIndex?' og bidra med egne minner':'')+'.»';
 $('invite').textContent=guests[i]?'Oppdater tilgang':'Legg til gjest';
 $('guests').innerHTML=guests.map((r,j)=>r?'<div>'+choices[j]+' · '+r+' <button class="text" data-remove="'+j+'">Fjern tilgang</button></div>':'').join('')||'Ingen gjester ennå.';
}
$('share').onclick=()=>{
 $('status').textContent='';
 $('url').value=/^https?:$/.test(location.protocol)?new URL('familie.html',location.href).href:'';
 $('copy').disabled=!$('url').value;
 if(!$('url').value)$('status').textContent='Åpne siden på nettet for å kopiere lenken.';
 access();$('access').showModal();
};
$('guest').onchange=()=>{$('permission').value=guests[$('guest').selectedIndex]||roles[0];access()};
$('permission').onchange=access;
$('invite').onclick=()=>{
 guests[$('guest').selectedIndex]=$('permission').value;
 $('status').textContent='Gjestelisten er oppdatert.';save();access();
};
$('guests').onclick=e=>{
 const i=e.target.dataset.remove;if(i===undefined)return;
 guests[+i]=null;$('status').textContent='Gjesten er fjernet.';save();access();
};
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('url').value);$('status').textContent='Lenken er kopiert.'}
 catch{$('url').select();$('status').textContent='Kopier den markerte lenken manuelt.'}
};
$('gedcom').onclick=()=>{
 const lines=['0 HEAD','1 SOUR Arveord','1 SUBM @U1@','1 GEDC','2 VERS 5.5.1','2 FORM LINEAGE-LINKED','1 CHAR UTF-8','0 @U1@ SUBM','1 NAME Arveord'];
 profiles.forEach(([name,year],i)=>{
  lines.push('0 @I'+(i+1)+'@ INDI','1 NAME '+name+' /Vikedal/','1 SEX F','1 BIRT','2 DATE '+year);
  if(i)lines.push('1 FAMC @F'+i+'@');
  if(i<2)lines.push('1 FAMS @F'+(i+1)+'@');
 });
 for(const i of [1,2])lines.push('0 @F'+i+'@ FAM','1 WIFE @I'+i+'@','1 CHIL @I'+(i+1)+'@');
 lines.push('0 TRLR','');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'application/octet-stream'}));
 a.download='vikedal.ged';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
render();
