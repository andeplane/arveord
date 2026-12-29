const $=id=>document.getElementById(id);
const rel=[['Deg','Datter','Datterdatter'],['Mor','Deg','Datter'],['Mormor','Mor','Deg']];
const stories=[
 ['1879','Marta','I 1926 lånte Marta ut kjøkkenet sitt til bygdas sykurs. På en av regningslappene skrev hun ned hvor mange kaffekopper hun manglet.','Les den første notisen',14],
 ['1903','Helga','Helga holdt sykurs hjemme hos moren. Da datteren Liv dro til byen, rettet hun på kragen hennes en siste gang.','Les om avskjeden',24],
 ['1930','Liv','Liv reiste til Bergen i 1954 med en koffert og en rutete kjole. Åtte år senere åpnet hun systue hjemme ved kaia.','Les avisutklippet',35]];
const people=document.querySelectorAll('.branch button');
function update(){
 people.forEach((button,i)=>button.querySelector('span').textContent=rel[+$('view').value][i]);
}
people.forEach((button,i)=>button.onclick=()=>{
 people.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
 const [year,name,bio,label,page]=stories[i];
 $('life').innerHTML='<p class="k">'+year+' · Lauvhamn</p><h3>'+name+' Vikedal</h3><p>'+bio+'</p><a class="link" href="utgave.html#'+page+'">'+label+' →</a>';
});
$('view').onchange=update; update();
const number=new Intl.NumberFormat('nb-NO',{maximumFractionDigits:2});
function share(){const n=+$('n').value;$('share').textContent=n+(n===1?' giver':' givere')+' · '+number.format(14900/n)+' kr per person'}
$('n').oninput=share; share();
$('ask').onclick=()=>$('planner').showModal();
$('gift').onchange=()=>{
 const v=$('gift').valueAsDate;
 if(!v){$('date').textContent='Beregn åtte uker fra oppstart til levering.';return}
 v.setUTCDate(v.getUTCDate()-56);
 $('date').textContent=(v.getTime()<Date.now()?'Det kan bli knapt med tid. Anbefalt oppstart var ':'Planlegg oppstart senest ')+v.toLocaleDateString('nb-NO',{dateStyle:'long',timeZone:'UTC'})+'. Dato må avtales før kjøp.';
};
$('plan-order').onclick=()=>{
  try{sessionStorage.setItem('arveord.plan',JSON.stringify({givers:+$('n').value,date:$('gift').value}))}catch{}
};
const toggle=document.querySelector('.burger');
function openMenu(visible){
  toggle.setAttribute('aria-expanded',String(visible));
  $('menu').classList.toggle('visible',visible);
}
toggle.onclick=()=>openMenu(toggle.getAttribute('aria-expanded')!=='true');
$('menu').onclick=()=>openMenu(false);
window.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&$('menu').classList.contains('visible')){openMenu(false);toggle.focus()}
});
document.addEventListener('click',event=>{if(!event.target.closest('header'))openMenu(false)});
