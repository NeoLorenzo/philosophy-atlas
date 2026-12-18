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
const labels={given:'Premise',case:'Suppose',gap:'Unestablished',recon:'Reconstruction',step:'Intermediate result',end:'Conclusion'};
const narrow=()=>innerWidth<=720;
const W=244,H=104,X=332,Y=128;
const layout=[
  'appearance','subject','copy','merger','standing','symmetry',
  'prediction','truth','future','dependence','transfer','tomorrow',
  'freedom','desire','obligation','biology','machine','permission',
  'justice','rules','risk','cooperation','exception','selfrule',
  'override','delegate','incentive','empathy','purpose','authority'
].map(id=>argumentsMap.find(a=>a.id===id));
const disabled=new Set();
let tx=0,ty=0,z=1,current=argumentsMap[0],selected,saved,whole=false;
const key=(a,n)=>a.id+'-'+n.key;
const find=(a,k)=>a.nodes.find(n=>n.key===k);
const inputs=(a,n)=>n.rule?n.rule.inputs.map(k=>find(a,k)):[];
const dependencies=(a,n)=>n.rule?inputs(a,n).flatMap(p=>dependencies(a,p)):[n];
let CW,CH,mobile;
function build(){
  field.replaceChildren();
  mobile=narrow();
  CW=mobile?1180:1490;CH=mobile?920:820;
  layout.forEach(arrange);
}
function arrange(a,i){
  const cols=mobile?3:6;
  a.x=(i%cols-(cols-1)/2)*CW;a.y=(Math.floor(i/cols)-(mobile?4.5:2))*CH;
  a.root=a.nodes.at(-1);
  a.rules.forEach(r=>find(a,r.out).rule=r);
  let row=0,depth=0;
  function place(n,d){
    const pre=inputs(a,n);
    depth=Math.max(depth,d);
    n.x=-d*X;
    pre.forEach(p=>place(p,d+1));
    n.y=pre.length?(pre[0].y+pre.at(-1).y)/2:row++*Y;
  }
  place(a.root,0);
  a.w=depth*X+W;a.h=(row-1)*Y+H;
  const group=document.createElement('div');
  group.className='tree';
  group.style.left=a.x+'px'; group.style.top=a.y+'px';
  a.el=group;
  field.append(group);
  const title=document.createElement('button');
  title.className='summary';
  title.textContent=a.summary;
  title.onclick=()=>frame(a);
  group.append(title);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','lines');
  group.append(svg);
  const icon=svg.cloneNode(false);
  icon.setAttribute('class','icon');
  group.append(icon);
  for(const n of a.nodes){
    const x=(n.x+depth*X/2)*.79,y=(n.y-(row-1)*Y/2)*.46;
    for(const p of inputs(a,n)){
      const u=(p.x+depth*X/2)*.79,v=(p.y-(row-1)*Y/2)*.46;
      icon.insertAdjacentHTML('beforeend',`<path d="M${u} ${v}L${x} ${y}"/>`);
    }
    icon.insertAdjacentHTML('beforeend',`<circle class="${n.kind}" cx="${x}" cy="${y}" r="22"/>`);
  }
  if(mobile){a.w=382;a.h=a.nodes.length*86}
  let idx=0;
  a.nodes.forEach(n=>{
    n.x+=depth*X/2;n.y-=(row-1)*Y/2;
    if(mobile){n.x=34;n.y=(idx++-(a.nodes.length-1)/2)*86}
    const b=document.createElement('button');
    b.className='node '+n.kind;
    b.style.left=n.x+'px';b.style.top=n.y+'px';
    b.innerHTML='<small>'+labels[n.kind]+'</small><span>'+n.label+'</span>';
    b.onclick=()=>inspect(a,n);
    b.onfocus=()=>{if(b.matches(':focus-visible')&&reader.hidden&&!whole&&current!==a)frame(a)};
    n.el=b;
    group.append(b);
  });
  for(const n of a.nodes.filter(n=>n.rule)){
    const pre=inputs(a,n),end=mobile?-115:n.x-W/2,x=mobile?end-23-20*a.rules.indexOf(n.rule):end-43;
    for(const p of pre){
      const start=mobile?-115:p.x+W/2,turn=Math.sign(n.y-p.y);
      const bend=mobile?'H'+x+'V'+n.y:turn?'H'+(x-12)+' Q'+x+' '+p.y+' '+x+' '+(p.y+12*turn)+' V'+n.y:'H'+x;
      svg.insertAdjacentHTML('beforeend',`<path class="${p.kind}" d="M${start} ${p.y}${bend}"/>`);
      p.path=svg.lastElementChild;
    }
    svg.insertAdjacentHTML('beforeend',`<path d="M${x} ${n.y}H${end-5}m-7 -5 7 5 -7 5"/>`);
    const join=document.createElement('button');
    join.className='join';
    join.textContent=pre.length>1?'∧':'→';
    join.title=pre.length>1?'All inputs are required for this step':'Apply this step';
    join.setAttribute('aria-label','Inspect inference to '+n.label);
    join.style.left=x+'px';join.style.top=n.y+'px';
    join.onclick=()=>inspect(a,n);
    group.append(join);
  }
  update(a);
}
function update(a){
  for(const n of a.nodes){
    const off=disabled.has(key(a,n));
    const blocked=dependencies(a,n).some(p=>disabled.has(key(a,p)));
    n.el.classList.toggle('off',off);
    n.el.classList.toggle('blocked',!off&&blocked);
    n.el.firstChild.textContent=off?'Removed':blocked?'Step unavailable':labels[n.kind];
    n.path?.classList.toggle('mutedLine',blocked);
  }
}
function paint(){
  whole=z<(mobile?.43:.32);
  space.classList.toggle('whole',whole);
  for(const a of layout)a.el.classList.toggle('origin',whole&&a===current);
  field.style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')';
  $('scale').textContent=Math.round(z*100)+'%';
  $('count').textContent=whole?'All 30':pad(layout.indexOf(current)+1)+' / 30';
  $('reset').hidden=!disabled.size;
  if(reader.hidden&&!whole){
    const cx=(space.clientWidth/2-tx)/z,cy=(space.clientHeight/2-ty)/z;
    const near=layout.find(a=>Math.abs(a.x-cx)<CW/2&&Math.abs(a.y-cy)<CH/2);
    if(near&&near!==current){current=near;$('count').textContent=pad(layout.indexOf(current)+1)+' / 30'}
  }
}
function frame(a){
  closeIdea();

  current=a;
  const w=space.clientWidth,h=space.clientHeight;
  z=Math.min(1.17,(w-88)/a.w,(h-72)/a.h,w/CW*1.35,h/CH*1.35);
  if(mobile)z=Math.max(.46,Math.min((w-10)/a.w,(h-10)/a.h,1.12));
  z=Math.max(.33,Math.min(z,1.15));
  tx=w/2-a.x*z;ty=h/2-a.y*z;
  paint();
}
function fit(){
  closeIdea();
  const w=space.clientWidth,h=space.clientHeight;
  z=mobile?Math.min(.4,(w-8)/(CW*3),(h-10)/(CH*10)):Math.min(.3,(w-18)/(CW*6),(h-10)/(CH*5));
  tx=w/2;ty=h/2;
  paint();
}
function zoom(f,x=space.clientWidth/2,y=space.clientHeight/2){
  const next=Math.max(.04,Math.min(2.2,z*f));
  tx=x-(x-tx)*next/z;ty=y-(y-ty)*next/z;z=next;
  paint();
}
$('minus').onclick=()=>zoom(.8);
$('plus').onclick=()=>zoom(1.25);
$('fit').onclick=fit;
$('home').onclick=()=>frame(argumentsMap[0]);
$('prev').onclick=()=>frame(layout[(layout.indexOf(current)+29)%30]);
$('next').onclick=()=>frame(layout[(layout.indexOf(current)+1)%30]);
$('reset').onclick=()=>{disabled.clear();layout.forEach(update);paint();if(selected)inspect(...selected)};
build();
space.onwheel=e=>{
  e.preventDefault();
  zoom(Math.exp(-e.deltaY*(e.deltaMode?.04:.002)),e.clientX,e.clientY-space.offsetTop);
};
const pointers=new Map();
let moved=false,start;
space.onpointerdown=e=>{
  if(e.button!==0)return;

  e.target.setPointerCapture(e.pointerId);
  if(!pointers.size){start=e;moved=false}
  pointers.set(e.pointerId,e);
};
space.onpointermove=e=>{
  const last=pointers.get(e.pointerId);
  if(!last)return;
  const distance=(a,b)=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  if(!moved&&distance(e,start)<5&&pointers.size===1)return;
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


function show(a,n,heading,html){
  results.hidden=true;
  if(reader.hidden)saved=[tx,ty,z,current];
  document.querySelectorAll('.selected').forEach(b=>b.classList.remove('selected'));
  reader.hidden=false;
  selected=n?[a,n]:null;
  if(n){
    current=a;
    n.el.classList.add('selected');
    const w=space.clientWidth-(narrow()?0:reader.offsetWidth);
    const h=narrow()?reader.offsetTop-space.offsetTop:space.clientHeight;
    z=Math.max(.65,Math.min(1.12,(w-32)/(mobile?300:W),(h-18)/H));
    const full=Math.min((w-32)/a.w,(h-20)/a.h,1.12);
    if(!mobile&&full>=.58){
      z=full;tx=w/2-a.x*z;ty=h/2-a.y*z;
    }else{
      tx=w/2-(a.x+n.x)*z;ty=h/2-(a.y+n.y)*z;
    }
  }
  $('current').textContent=heading;
  article.innerHTML=html;
  article.querySelectorAll('a').forEach(b=>b.target='_blank');
  article.scrollTop=0;
  $('close').focus({preventScroll:true});
  paint();
}
function closeIdea(){
  if(reader.hidden)return;
  reader.hidden=true;
  selected?.[1].el.classList.remove('selected');
  selected=null;
  [tx,ty,z,current]=saved;
  paint();
}
$('close').onclick=closeIdea;
function stepButton(a,n){
  return `<button class="row ${n.kind}" data-step="${key(a,n)}"><small>${disabled.has(key(a,n))?'Removed':labels[n.kind]}</small>${n.label}</button>`;
}
const record=id=>claims.find(c=>c[0]===id);
function inspect(a,n){
  const r=n.rule,leaves=dependencies(a,n),removed=leaves.filter(p=>disabled.has(key(a,p)));
  const next=a.nodes.find(p=>p.rule?.inputs.includes(n.key));
  let html='<h2>'+n.label+'</h2><p>'+n.reason+'</p>';
  if(r){
    html+=`<h3>Required together</h3>${inputs(a,n).map(p=>stepButton(a,p)).join('')}
      <p>${r.english}</p>
      ${removed.length?'<p class="warning">This derivation is unavailable. Restore the removed premise to use it again.</p>':''}
      <details><summary>Lean proof · ${r.name}</summary><pre>${esc(r.decl)}</pre>
      <a href="${github}/blob/main/${proofs[r.number-1][2]}">Source ↗</a></details>`;
  } else {
    html+='<button id="toggle">'+(removed.length?'Restore premise':'Remove from this derivation')+'</button>';
    if(n.test){
      html+='<h3>Counterexample without this premise</h3><p>'+n.test.body+'</p><details'+(removed.length?' open':'')+'><summary>Checked case · '+n.test.name+'</summary><pre>'+esc(n.test.code)+'</pre><a href="'+github+'/blob/main/'+proofs[n.test.number-1][2]+'">Source ↗</a></details>';
    }else if(removed.length)html+='<p class="warning">This route is blocked. Other arguments may still establish the conclusion.</p>';
  }
  if(next)html+='<h3>Used to derive</h3>'+stepButton(a,next);
  html+='<h3>What remains open</h3><p>'+a.limit+'</p>';
  if(n.kind==='end'){
    const shared=layout.filter(t=>t!==a&&a.refs.some(k=>t.refs.includes(k)));
    if(shared.length)html+='<h3>Other arguments using the same records</h3>'+shared.map(t=>'<button class="row" data-frame="'+t.id+'"><small>'+a.refs.filter(k=>t.refs.includes(k)).join(' · ')+'</small>'+t.summary+' →</button>').join('');
  }
  html+='<details><summary>Original claims and context</summary>'+a.refs.map(id=>claim(record(id))).join('')+'</details>';
  html+=a.related.map(k=>proof(k-1)).join('');
  show(a,n,labels[n.kind],html);
}
function essay(c){
  show(null,null,c[0],'<h2>'+c[6]+'</h2>'+c.slice(8,-1).map(t=>'<p>'+t+'</p>').join('')+
    '<h3>Original claims</h3>'+c[4].split(' ').map(id=>claim(record(id))).join('')+
    '<h3>Related proofs</h3>'+c[5].split(' ').map(k=>proof(k-1)).join(''));
}
article.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.id==='toggle'){
    const [a,n]=selected,k=key(a,n);
    if(disabled.has(k))disabled.delete(k);else disabled.add(k);
    update(a);inspect(a,n);
  }else if(b.dataset.step){
    const [id,k]=b.dataset.step.split('-');
    const a=layout.find(a=>a.id===id);
    inspect(a,find(a,k));
  }else if(b.dataset.frame)frame(layout.find(a=>a.id===b.dataset.frame));
};
const index=[];
layout.forEach((a,i)=>{
  index.push(['Argument '+pad(i+1),a.summary,a.refs.join(' '),()=>frame(a)]);
  a.nodes.filter(n=>!n.rule||n.kind==='step').forEach(n=>index.push([labels[n.kind],n.label,n.reason,()=>inspect(a,n)]));
});
claims.forEach(c=>index.push(['Claim '+c[0],c[3],c.join(' '),()=>{
  const aa=layout.filter(a=>a.refs.includes(c[0]));
  show(null,null,'Original record',claim(c)+'<h3>Argument context</h3>'+aa.map(a=>'<button class="row" data-frame="'+a.id+'">'+a.summary+' →</button>').join(''));
}]));
chapters.forEach(c=>index.push(['Essay',c[6],c.slice(6).join(' '),()=>essay(c)]));
proofs.forEach((p,i)=>index.push(['Proof '+(i+1),p[0],p.join(' '),()=>{
  const counter=argumentsMap[0].nodes.find(n=>n.test?.number===i+1);
  if(counter)return inspect(argumentsMap[0],counter);
  const a=layout.find(a=>a.rules.some(r=>r.number===i+1));
  if(a)return inspect(a,a.nodes.find(n=>n.rule?.number===i+1));
  show(null,null,'Proof '+(i+1),proof(i).replace('<details>','<details open>'));
}]));
function filter(){
  const q=search.value.toLowerCase().trim().replace(/^(claim|proof|essay|argument)s$/,'$1');
  const matches=index.filter(([type,t,body])=>!q?type.startsWith('Argument'):
    ['claim','proof','essay','argument'].includes(q)?type.toLowerCase().startsWith(q):
    [type,t,body].join(' ').toLowerCase().includes(q));
  const exact=([type])=>[q,'claim '+q].includes(type.toLowerCase());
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
window.onresize=()=>{
  search.placeholder=narrow()?'Search':'Find an argument or claim';
  if(document.activeElement===search&&mobile===narrow())return;
  if(!reader.hidden)closeIdea();
  if(mobile!==narrow())build();
  whole?fit():frame(current);
};
window.onresize();
const old=location.hash.match(/^#(?:map|chapters)\/(\d+)$/);
if(old&&chapters[+old[1]])essay(chapters[+old[1]]);

document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#finder'))results.hidden=true;
});
document.addEventListener("focusin",e=>{
  if(!e.target.closest("#finder"))results.hidden=true;
});
document.onkeydown=e=>{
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
