const $=id=>document.getElementById(id);
const host=document.querySelector('main'),panel=document.querySelector('dialog');
const sheets=edition.map(({title,html,style},i)=>{
  const n=i+1;
  const section=document.createElement('section');
  section.className=style;section.id=n;
  section.innerHTML=html+'<footer><span>'+(n%2?'Der båten la til':'Familien Vikedal')+'</span><b>'+String(n).padStart(2,'0')+'</b></footer>';
  host.append(section);
  $('jump').append(new Option(n+' / '+edition.length,n));
  if(toc.some(([page])=>page===n)){
    const a=document.createElement('a');
    a.textContent=n+'　'+title;a.href='#'+n;a.onclick=()=>panel.close();
    $('chapters').append(a);
  }
  return section;
});
function dedication(){
 try {
  const data=JSON.parse(sessionStorage.getItem('arveord.demo')||'{}');
  if(data.recipient)$('to').textContent='Til '+String(data.recipient).trim().slice(0,48);
  if(data.sender)$('from').textContent='Fra '+String(data.sender).trim().slice(0,70);
  if(typeof data.greeting==='string')$('words').textContent=String(data.greeting).replace(/\s+/g,' ').trim().slice(0,240);
  $('2').classList.toggle('dense',$('2').textContent.length>220||$('to').textContent.length>26);
 }catch{}
}
const wide=matchMedia('(min-width:1200px)');
let prev,next;
function render(){
 const page=Math.min(sheets.length,Math.max(1,parseInt(location.hash.slice(1),10)||1));
 const start=wide.matches&&page>1?page-(page%2):page;
 const end=wide.matches&&page>1?Math.min(start+1,sheets.length):start;
 for (const s of sheets)s.classList.toggle('seen',+s.id>=start&&+s.id<=end);
 prev=start-1;next=end+1;
 $('prev').disabled=!prev;
 $('next').textContent=next>sheets.length?'↺':'→';
 $('next').ariaLabel=next>sheets.length?'Til forsiden':'Neste side';
 $('jump').value=page;window.scrollTo(0,0);
}
$('prev').onclick=()=>{if(prev)location.hash=prev};
$('next').onclick=()=>location.hash=next>sheets.length?1:next;
$('jump').onchange=e=>location.hash=e.target.value;
$('actions').onclick=()=>panel.showModal();
$('print').onclick=()=>{panel.close();window.print()};
window.addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT'||panel.open||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='ArrowLeft')$('prev').click();
 if(e.key==='ArrowRight')$('next').click();
});
let touch;
host.addEventListener('touchstart',e=>touch=e.touches.length===1?e.touches[0]:null,{passive:true});
host.addEventListener('touchend',e=>{
 if(!touch||e.touches.length||window.visualViewport?.scale>1)return;
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 touch=null;
 if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy))$(dx<0?'next':'prev').click();
},{passive:true});
window.addEventListener('hashchange',render);
window.addEventListener('pageshow',()=>{dedication();render()});
wide.addEventListener('change',render);
dedication();render();
