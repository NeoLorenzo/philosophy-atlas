'use strict';
const $=id=>document.getElementById(id);
const github='https://github.com/NeoLorenzo/philosophy-atlas';
const pad=i=>String(i).padStart(2,'0');
function claim(c){
 const [id,r,status,body]=c;
 const level=r==='N/A'?'':(' · '+r.replace('~','Estimated '));
 return '<div class="claim"><div class="muted"><span class="seq">'+id+'</span>'+status+level+'</div><p>'+body+'</p></div>';
}
function proof(i){
 const [name,body,src]=proofs[i];
 let intro=i>=5&&i<10?'Assume only one person can enter a machine that guarantees a fulfilling life. Entry harms nobody and declining cannot extend access. Requiring entry means it is the only permitted choice.':i===29?'Suppose mutual cooperation gives me 3, mutual refusal gives me 1, cooperating alone gives me 0 and refusing alone gives me 4.':'';
 return '<details><summary><span class="seq">'+pad(i+1)+'</span>'+name+'</summary>'+(intro?'<p>'+intro+'</p>':'')+body.split(/\n+/).map(t=>'<p>'+t+'</p>').join('')+'<a class="source" href="'+github+'/blob/main/'+src+'">Inspect the Lean proof ↗</a></details>';
}


const space=$('space'),reader=$('reader'),article=reader.querySelector('article');
const search=$('search'),results=$('results'),field=$('field');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const node=id=>byId.get(id);
const small=()=>innerWidth<=730;
const height=142,width=282,dx=326,dy=246;
const currentRows=Math.max(...propositions.map(n=>n.row))+1;
const steps=sequence;
const historyStack=[];
let z=1,tx=0,ty=0,mode='map',active='C1',saved=null;
const disabled=new Set();
const record=id=>claims.find(c=>c[0]===id);
const point=(n)=>[n.col*dx,n.row*dy];

const tag=n=>n.status==='certain'||n.status==='position'||n.status==='result'||n.status==='premise'?
  (n.kind==='propose'?'Held · basis open':n.status==='certain'?'Certain':''):statusNames[n.status];
function group(n){
  if(['open','bridge','proposed'].includes(n.status))return 'gap';
  if(n.status==='definition')return 'definition';
  if(['hypothesis','tentative','recon','historical','case','forecast'].includes(n.status))return 'maybe';
  return n.inputs.length?'derived':'base';
}
function paint(){
  field.style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')';
  $('scale').textContent=Math.round(z*100)+'%';
  $('count').textContent=mode==='trace'?(steps.findIndex(n=>n.id===active)+1)+' / '+steps.length:'Read';
  $('count').title=mode==='trace'?'Return to this step on the full map':'Read one inference at a time';
  $('back').disabled=!historyStack.length;
  space.classList.toggle('distant',z<.42&&mode!=='overview');
  $('reset').hidden=!disabled.size;
  if($('viewport')){
    for(const [k,v] of Object.entries({x:-tx/z,y:-ty/z,width:space.clientWidth/z,height:space.clientHeight/z}))$('viewport').setAttribute(k,v);
  }
  $('mini').style.visibility=mode==='map'&&reader.hidden?'visible':'hidden';
}
function setView(x,y,scale){
  z=scale;tx=space.clientWidth/2-x*z;ty=space.clientHeight/2-y*z;
  paint();
}
function zoom(f,x=space.clientWidth/2,y=space.clientHeight/2){
  const next=Math.max(.045,Math.min(2.4,z*f));
  tx=x-(x-tx)*next/z;ty=y-(y-ty)*next/z;z=next;
  paint();
}
function remember(){
  historyStack.push([mode,active,tx,ty,z]);
  if(historyStack.length>80)historyStack.shift();
}
function resetField(){
  field.innerHTML='<svg class="lines" aria-hidden="true"></svg>';
}
function line(d,style='deduce'){
  field.firstElementChild.insertAdjacentHTML('beforeend','<path class="'+style+'" d="'+d+'"/>');
}
function button(className,x,y,html,fn,title){
  const b=document.createElement('button');
  b.className=className;
  b.style.left=x+'px';b.style.top=y+'px';
  b.innerHTML=html;b.onclick=fn;
  if(title)b.title=title;
  field.append(b);return b;
}
function drawNode(n,x,y){
  const b=button('node '+group(n),x,y,
    '<small><b>'+n.id+'</b><i>'+tag(n)+'</i></small><span class="'+(n.text.length>103?'compact':'')+'">'+n.text+'</span>',()=>{
      if(z<.42&&mode==='map')go(n.id);else inspect(n);
    });
  b.dataset.id=n.id;b.id='n-'+n.id;
  b.onfocus=()=>{
    if(!b.matches(':focus-visible')||!reader.hidden)return;
    const r=b.getBoundingClientRect();
    if(r.left<0||r.top<space.offsetTop||r.right>innerWidth||r.bottom>space.offsetTop+space.clientHeight)setView(x,y,.95);
  };
  return b;
}
function updateBlocked(){
  const blocked=new Set(disabled);
  for(const n of propositions){
    if(n.inputs.some(p=>blocked.has(p)))blocked.add(n.id);
    const el=$('n-'+n.id);
    if(!el)continue;
    if(mode==='overview'){el.classList.toggle('off',disabled.has(n.id));continue;}
    el.classList.toggle('off',disabled.has(n.id));
    el.classList.toggle('blocked',blocked.has(n.id)&&!disabled.has(n.id));
    el.querySelector('i').textContent=disabled.has(n.id)?'Set aside':blocked.has(n.id)?'Route paused':tag(n);
  }
}
function junction(n,x,y,more=[]){
  const icon=n.inputs.length>1?'∧':'↓';
  const b=button('join '+n.kind,x,y,icon,()=>mode==='trace'?inspect(n):trace(n.id),kinds[n.kind]+' · '+n.inputs.join(' + ')+' → '+n.id);
  b.setAttribute('aria-label',b.title);
  if(more.length){
    const shift=x>5*dx?-1:1;
    const text=more.join(' + ');
    const w=30+text.length*8.3;
    const ref=button('reference',x+shift*(22+w/2),y,'↖ '+text,()=>trace(n.id),more.map(k=>node(k).text).join(' '));
    ref.setAttribute('aria-label','Bring '+text+' into view with '+n.id);
  }
}
function map(){
  mode='map';resetField();
  for(const n of propositions){
    const [x,y]=point(n);
    drawNode(n,x,y);
    if(!n.inputs.length)continue;
    const joint=y-height/2-34;
    const local=[],remote=[];
    for(const k of n.inputs){
      const p=node(k);
      const via={ 'C3-C4':2.8,'P4-C9':4, 'C4-C8':3,'C12-C17':2.5,'C17-C20':2,'D3-C21':4.06,'C31-C36':.575,'P34-C35':-.5,'C30-C34':3.97,'P35-C39':4.1,'P54-C58':5.3,'C52-C61':5.48 }[k+'-'+n.id];
      if(via!=null){
        const [u,v]=point(p),lane=via*dx,mid=v+height/2+57;
        line(`M${u} ${v+height/2} C${u} ${mid-19} ${lane} ${mid-38} ${lane} ${mid+12} V${joint-56} C${lane} ${joint-30} ${x} ${joint-38} ${x} ${joint}`,n.kind);
      }else if(p.row===n.row-1&&Math.abs(p.col-n.col)<=1.7)local.push(p);else remote.push(k);
    }
    for(const p of local){
      const [u,v]=point(p);
      const dest=x+Math.sign(u-x)*6;
      line(`M${u} ${v+height/2} C${u} ${joint-25} ${dest} ${joint-39} ${dest} ${joint}`,n.kind);
    }
    line(`M${x} ${joint}V${y-height/2-3}m-5 -6 5 6 5-6`,n.kind);
    junction(n,x,joint,remote);
  }
  updateBlocked();
}
function go(id,save=true){
  closeIdea();
  if(save)remember();
  if(mode!=='map')map();
  active=id;
  const [x,y]=point(node(id));
  setView(x,y,small()?1:Math.min(1.05,space.clientWidth/1050));
  field.querySelectorAll('.selected').forEach(el=>el.classList.remove('selected'));
  $('n-'+id).classList.add('selected');
}
function trace(id,save=true){
  closeIdea();
  const n=node(id);
  if(!n.inputs.length&&!scope[id])return go(id,save);
  if(save)remember();
  active=id;mode='trace';resetField();
  if(scope[id]){
    const related=node(scope[id]);
    drawNode(related,0,-118);drawNode(n,0,118);
    const note=document.createElement('span');
    note.className='qualifier';note.textContent='Qualification';
    field.append(note);
    setView(0,0,Math.min(1.3,(space.clientWidth-24)/width,(space.clientHeight-32)/380));
    updateBlocked();return;
  }
  const pre=n.inputs.map(node);
  const w=space.clientWidth,h=space.clientHeight;
  const vertical=small()||w/h<1.15;
  if(vertical){
    const total=pre.length*166;
    pre.forEach((p,i)=>{
      drawNode(p,15,i*166);
      line('M-126 '+i*166+'H-160V'+(total-64)+'H0',n.kind);
    });
    const jointY=total+22;
    line('M0 '+(total-64)+'V'+(jointY+36)+'m-5 -6 5 6 5-6',n.kind);
    junction(n,0,jointY);
    drawNode(n,0,jointY+110);
    setView(0,(jointY+110)/2,Math.min(1.15,(w-20)/342,(h-18)/(jointY+258)));
  }else{
    pre.forEach((p,i)=>{
      const x=(i-(pre.length-1)/2)*dx;
      drawNode(p,x,0);
      line('M'+x+' 71C'+x+' 150 0 106 0 178',n.kind);
    });
    line('M0 178V242m-6 -7 6 7 6-7',n.kind);
    junction(n,0,178);
    drawNode(n,0,316);
    setView(0,158,Math.min(1.28,(w-50)/(pre.length*dx),(h-48)/460));
  }
  updateBlocked();
}
function start(save=true){
  closeIdea();
  if(save)remember();
  if(small())return trace('C1',false);
  if(mode!=='map')map();
  field.querySelectorAll('.selected').forEach(el=>el.classList.remove('selected'));
  active='C1';
  const scale=Math.min(1.12,(space.clientWidth-48)/(5.55*dx),(space.clientHeight-42)/(dy*3+height));
  setView(dx*2.25,dy*1.5,Math.max(.43,scale));
}
function overview(){
  mode='overview';resetField();
  // Fold the long diagram into as many bands as the viewport can fit.
  const bands=[1,2,3,4,5].reduce((best,k)=>{
    const fitScale=b=>Math.min((space.clientWidth-16)/(169*6.8*b),(space.clientHeight-20)/(76*Math.ceil(currentRows/b)));
    return fitScale(k)>fitScale(best)?k:best;
  });
  const h=Math.ceil(currentRows/bands);
  const stride=6.8;
  const cw=169,ch=76;
  const size=142;
  const pos=n=>[(n.col+stride*Math.floor(n.row/h))*cw,(n.row%h)*ch];
  for(const n of propositions){
    const [x,y]=pos(n);
    const el=button('chip '+group(n),x,y,esc(captions[n.id]),()=>go(n.id),n.id+' · '+n.text);
    el.setAttribute('aria-label',n.id+' · '+n.text);
    el.id='n-'+n.id;
    el.style.width=size+'px';
    for(const k of n.inputs){
      const p=node(k),[u,v]=pos(p);
      if(v>=y||n.row-p.row!==1||Math.abs(n.col-p.col)>1.7)continue;
      line(`M${u} ${v+23}C${u} ${v+37} ${x} ${y-40} ${x} ${y-22}m-4 -5 4 5 4-5`,n.kind);
    }
    if(disabled.has(n.id))el.classList.add('off');
  }
  const scale=Math.min((space.clientWidth-12)/(cw*stride*bands),(space.clientHeight-12)/(ch*h));
  setView(cw*(stride*(bands-1)+5.4)/2,ch*(h-1)/2,scale);
}
function fit(){
  closeIdea();remember();overview();
}
function advance(amount){
  if(mode!=='trace'&&amount===1)return trace(node(active).inputs.length||scope[active]?active:uses.get(active)[0]||'C1');
  const i=steps.findIndex(n=>n.id===active);
  trace(steps[(Math.max(0,i)+amount+steps.length)%steps.length].id);
}
$('back').onclick=()=>{
  closeIdea();
  const state=historyStack.pop();if(!state)return;
  if(state[0]==='map')map();else if(state[0]==='overview')overview();else trace(state[1],false);
  [mode,active,tx,ty,z]=state;paint();
};
$('count').onclick=()=>mode==='trace'?go(active):advance(1);
$('next').onclick=()=>advance(1);
$('prev').onclick=()=>advance(-1);
$('home').onclick=()=>start();
$('fit').onclick=fit;
$('minus').onclick=()=>zoom(.80);
$('plus').onclick=()=>zoom(1.25);
$('reset').onclick=()=>{disabled.clear();updateBlocked();paint()};
const mini=$('mini');
mini.setAttribute('viewBox',[-266,-120,dx*6.98,dy*currentRows].join(' '));
for(const n of propositions){
  const [x,y]=point(n);
  mini.insertAdjacentHTML('beforeend',`<rect class="${group(n)}" x="${x-123}" y="${y-65}" width="246" height="130" rx="18"/>`);
}
mini.insertAdjacentHTML('beforeend','<rect id="viewport"/>');
mini.onclick=e=>{
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(mini.getScreenCTM().inverse());
  const dist=n=>Math.hypot(n.col*dx-p.x,n.row*dy-p.y);
  go([...propositions].sort((a,b)=>dist(a)-dist(b))[0].id);
};
space.onwheel=e=>{
  e.preventDefault();
  if(e.ctrlKey||e.metaKey||mode==='trace')zoom(Math.exp(-e.deltaY*.002),e.clientX,e.clientY-space.offsetTop);
  else{tx-=e.shiftKey?e.deltaY:e.deltaX;ty-=e.shiftKey?0:e.deltaY;paint()}
};

const pointers=new Map();
let moved=false,originEvent;
space.onpointerdown=e=>{
  if(e.button!==0)return;

  e.target.setPointerCapture(e.pointerId);
  if(!pointers.size){originEvent=e;moved=false}
  pointers.set(e.pointerId,e);
};
space.onpointermove=e=>{
  const last=pointers.get(e.pointerId);
  if(!last)return;
  const distance=(a,b)=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  if(!moved&&distance(e,originEvent)<5&&pointers.size===1)return;
  moved=true;
  space.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,e);
  const other=[...pointers.values()].find(p=>p.pointerId!==e.pointerId);
  tx+=(e.clientX-last.clientX)/(other?2:1);
  ty+=(e.clientY-last.clientY)/(other?2:1);
  if(other)zoom(distance(e,other)/Math.max(1,distance(last,other)),(e.clientX+other.clientX)/2,(e.clientY+other.clientY)/2-space.offsetTop);
  else paint();
};
space.onpointerup=space.onpointercancel=e=>pointers.delete(e.pointerId);
space.addEventListener('click',e=>{
  if(moved&&e.detail)e.stopPropagation();
  else if(!e.target.closest('button'))closeIdea();
},true);


let selected=null;
function show(title,html,n){
  results.hidden=true;
  if(reader.hidden)saved=[tx,ty,z];
  reader.hidden=false;
  selected=n;
  $('current').textContent=title;
  article.innerHTML=html;
  article.querySelectorAll('a').forEach(el=>el.target='_blank');
  if(n){
    const b=$('n-'+n.id);
    if(b){
      const w=space.clientWidth-(small()?0:reader.offsetWidth);
      const h=small()?reader.offsetTop-space.offsetTop:space.clientHeight;
      z=Math.min(1.05,(w-32)/width,(h-12)/height);
      tx=w/2-parseFloat(b.style.left)*z;
      ty=h/2-parseFloat(b.style.top)*z;
    }
  }
  $('close').focus({preventScroll:true});article.scrollTop=0;paint();
}
function closeIdea(){
  if(reader.hidden)return;
  reader.hidden=true;selected=null;[tx,ty,z]=saved;paint();
}
$('close').onclick=closeIdea;
const row=id=>'<button class="row '+group(node(id))+'" data-go="'+id+'"><b>'+id+'</b> '+node(id).text+'</button>';
const routes=reconstructions.map(([title,ids],i)=>({label:'Finding '+pad(i+1),title,ids:ids.split(' ').sort((a,b)=>node(a).row-node(b).row)}));
function inspect(n){
  const next=uses.get(n.id);
  const related=Object.entries(scope).filter(([a,b])=>a===n.id||b===n.id).map(([a,b])=>a===n.id?b:a);
  let html='<h2>'+n.text+'</h2>';
  if(n.inputs.length){
    html+='<h3>'+kinds[n.kind]+'</h3>'+n.inputs.map(row).join('')+'<button class="action" data-trace="'+n.id+'">Show this step</button>';
  }
  if(next.length)html+='<h3>Used in</h3>'+next.map(row).join('');
  if(related.length)html+='<h3>Scope and qualifications</h3>'+related.map(row).join('');
  for(const [a,b,note] of distinctions){
    if(n.id===a||n.id===b)html+='<h3>'+note+'</h3>'+row(n.id===a?b:a);
  }
  for(const path of routes.filter(r=>r.ids.includes(n.id))){
    html+='<details><summary>'+path.label+' · '+path.title+'</summary>'+path.ids.filter(k=>k!==n.id).map(row).join('')+'</details>';
  }
  html+='<details><summary>Related records · '+n.refs.join(' · ')+'</summary>'+n.refs.map(id=>claim(record(id))).join('')+'</details>';
  for(const c of chapters.filter(c=>n.refs.some(k=>c[4].split(' ').includes(k)))){
    html+='<details><summary>'+c[6]+'</summary>'+c.slice(8,-1).map(s=>'<p>'+s+'</p>').join('')+'</details>';
  }
  if(examples[n.id])html+='<h3>Related tests</h3>'+examples[n.id].map(i=>proof(i-1)).join('');
  html+='<button id="suspend">'+(disabled.has(n.id)?'Restore statement':'Set aside in the map')+'</button>';
  show(n.id+'  ·  '+statusNames[n.status],html,n);
}
function essay(c){
  show(c[0],'<h2>'+c[6]+'</h2>'+c.slice(8,-1).map(t=>'<p>'+t+'</p>').join('')+
    '<h3>On the map</h3>'+propositions.filter(n=>n.refs.some(k=>c[4].split(' ').includes(k))).map(n=>row(n.id)).join(''));
}
article.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.go)go(b.dataset.go);
  else if(b.dataset.trace)trace(b.dataset.trace);
  else if(b.id==='suspend'){
    const id=selected.id;
    if(disabled.has(id))disabled.delete(id);else disabled.add(id);
    closeIdea();updateBlocked();paint();
  }
};
const index=[];
propositions.forEach(n=>index.push([n.id,n.text,statusNames[n.status]+' '+n.refs.join(' '),()=>go(n.id)]));
routes.forEach(r=>index.push([r.label,r.title,r.ids.join(' '),()=>{
  const body=r.ids.map(id=>{
    const n=node(id);
    return (n.inputs.length?'<h3>'+kinds[n.kind]+' · '+n.inputs.join(' + ')+' → '+id+'</h3>':'')+row(id);
  }).join('');
  show(r.label,'<h2>'+r.title+'</h2>'+body);
}]));
claims.forEach(c=>index.push(['Record '+c[0],c[3],c.join(' '),()=>{
  show('Record '+c[0],claim(c)+'<h3>On the map</h3>'+propositions.filter(n=>n.refs.includes(c[0])).map(n=>row(n.id)).join(''));
}]));
chapters.forEach(c=>index.push(['Essay',c[6],c.slice(6).join(' '),()=>essay(c)]));
proofs.forEach((p,i)=>index.push(['Proof '+(i+1),p[0],p.join(' '),()=>show('Supplement · '+(i+1),proof(i).replace('<details>','<details open>'))]));
function filter(){
  const q=search.value.toLowerCase().trim().replace(/^(record|proof|essay|claim|finding)s$/,'$1').replace(/^claim$/,'record').replace(/^finding (\d)$/,'finding 0$1');
  const matches=index.filter(([type,t,body])=>!q?byId.has(type):
    ['record','proof','essay','finding'].includes(q)?type.toLowerCase().startsWith(q):
    [type,t,body].join(' ').toLowerCase().includes(q));
  const exact=([type])=>type.toLowerCase()===q?2:type.toLowerCase()==='record '+q?1:0;
  matches.sort((a,b)=>exact(b)-exact(a));
  results.replaceChildren();
  if(!matches.length)results.textContent='No matches';
  matches.forEach(([type,t,body,open])=>{
    const b=document.createElement('button');
    b.innerHTML='<small>'+type+'</small>'+esc(t);
    b.onclick=()=>{results.hidden=true;search.blur();open()};
    results.append(b);
  });
  results.hidden=false;
  results.scrollTop=0;
}
search.onfocus=search.oninput=search.onclick=filter;
function resize(){
  search.placeholder=small()?'Search':'Find a statement, ID or finding';
  if(document.activeElement===search)return;
  closeIdea();
  if(mode==='trace')trace(active,false);else if(mode==='overview')overview();else go(active,false);
}
window.onresize=resize;
map();start(false);
search.placeholder=small()?'Search':'Find a statement, ID or finding';
const old=location.hash.match(/^#(?:map|chapters)\/(\d+)$/);
if(old&&chapters[+old[1]])essay(chapters[+old[1]]);
const finding=routes.find(r=>r.label.toLowerCase().replace(' ','-')===location.hash.slice(1));
if(finding)index.find(entry=>entry[0]===finding.label)[3]();
if(byId.has(location.hash.slice(1)))go(location.hash.slice(1),false);

document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#finder'))results.hidden=true;
});
document.addEventListener("focusin",e=>{
  if(!e.target.closest("#finder"))results.hidden=true;
});
document.onkeydown=e=>{
  if(reader.hidden&&results.hidden&&e.target!==search&&['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault();advance(e.key==='ArrowRight'?1:-1);return;
  }
  if(e.key==='Escape'){
    if(!results.hidden){results.hidden=true;search.blur()}
    else closeIdea();
  }else if(e.key==='/'&&e.target!==search){
    e.preventDefault();closeIdea();search.focus();search.select();
  }else if(e.target===search&&e.key==='Enter'){e.preventDefault();results.firstElementChild?.click()}
  else if(!results.hidden&&['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();
    (e.target===search?results.firstElementChild:e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||search)?.focus();
  }
};
