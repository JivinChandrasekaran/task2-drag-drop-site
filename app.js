const canvas=document.getElementById('canvas'), edit=document.getElementById('edit'), statusEl=document.getElementById('status');
const defaults={heading:'Make room for ideas.',text:'Add your own text here.',card:'Featured collection',button:'Explore more'};
let selected=null;
const initial=[{type:'heading',text:defaults.heading,x:7,y:45},{type:'card',text:defaults.card,x:12,y:170}];
function select(el){canvas.querySelectorAll('.block').forEach(b=>b.classList.toggle('selected',b===el));selected=el;edit.disabled=!el;document.getElementById('remove').disabled=!el;edit.value=el?el.textContent:'';document.getElementById('selection').textContent=el?'Editing '+el.dataset.type:'Select an element to edit it.'}
function count(){document.getElementById('count').textContent=canvas.children.length}
function add(type,text=defaults[type],x=12,y=70){if(!defaults[type])return;const el=document.createElement('div');el.className='block '+type;el.dataset.type=type;el.textContent=text;el.style.left=x+'%';el.style.top=y+'px';canvas.append(el);count();
el.addEventListener('pointerdown',e=>{e.preventDefault();select(el);const r=el.getBoundingClientRect(),c=canvas.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;el.setPointerCapture(e.pointerId);
function move(e){el.style.left=Math.max(0,Math.min(canvas.clientWidth-el.offsetWidth,e.clientX-c.left-dx))+'px';el.style.top=Math.max(0,Math.min(canvas.clientHeight-el.offsetHeight,e.clientY-c.top-dy))+'px';statusEl.textContent='Unsaved changes'}
function end(){el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',end);el.removeEventListener('pointercancel',end)}el.addEventListener('pointermove',move);el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)});return el}
function load(items){canvas.replaceChildren();select(null);items.forEach(i=>add(i.type,i.text,i.x,i.y));count()}
try{load(JSON.parse(localStorage.getItem('studio-layout')||'null')||initial)}catch{load(initial)}
document.querySelectorAll('.palette').forEach(b=>{b.addEventListener('click',()=>{select(add(b.dataset.type,defaults[b.dataset.type],8,25+canvas.children.length*35));statusEl.textContent='Unsaved changes'});b.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',b.dataset.type))});
canvas.addEventListener('dragover',e=>e.preventDefault());canvas.addEventListener('drop',e=>{e.preventDefault();const t=e.dataTransfer.getData('text/plain'),r=canvas.getBoundingClientRect();if(defaults[t])select(add(t,defaults[t],Math.max(0,Math.min(65,(e.clientX-r.left)/r.width*100)),Math.max(0,Math.min(canvas.clientHeight-70,e.clientY-r.top))));statusEl.textContent='Unsaved changes'});
edit.addEventListener('input',()=>{if(selected){selected.textContent=edit.value;statusEl.textContent='Unsaved changes'}});
document.getElementById('remove').onclick=()=>{if(selected)selected.remove();select(null);count();statusEl.textContent='Unsaved changes'};
document.getElementById('save').onclick=()=>{const items=[...canvas.children].map(el=>({type:el.dataset.type,text:el.textContent,x:el.offsetLeft/canvas.clientWidth*100,y:el.offsetTop}));localStorage.setItem('studio-layout',JSON.stringify(items));statusEl.textContent='Saved in this browser'};
document.getElementById('reset').onclick=()=>{load(initial);statusEl.textContent='Canvas reset. Save to keep it.'};
const root=document.documentElement;root.dataset.theme=localStorage.getItem('studio-theme')||'dark';const theme=document.getElementById('theme');function themeIcon(){theme.textContent=root.dataset.theme==='dark'?'☼':'☾'}themeIcon();theme.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('studio-theme',root.dataset.theme);themeIcon()};
