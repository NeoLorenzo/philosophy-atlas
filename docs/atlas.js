'use strict';
const $=id=>document.getElementById(id);
const github='https://github.com/NeoLorenzo/philosophy-atlas';
const pad=i=>String(i).padStart(2,'0');
const edges=[[0,1],[0,2],[0,3],[0,4],[0,6],[0,7],[0,8],[1,2],[1,3],[2,4],[2,3],[3,9],[3,8],[4,5],[4,6],[5,6],[5,14],[6,14],[6,7],[6,10],[7,10],[7,8],[7,12],[8,9],[8,11],[8,12],[9,11],[10,14],[10,13],[11,12],[12,13],[7,13]];
const related=i=>edges.filter(e=>e.includes(i)).map(e=>e.find(n=>n!==i));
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


// Arrows are reading suggestions. Keep all other connections in the reader.
const branches = [
  ['Foundations','#396896','#e5eff9',[1,2,4,5,14]],
  ['Values','#a35a23','#faebd9',[6,7,10,13]],
  ['Society','#397359','#e1f1e7',[3,9,8,11,12]]
];
const questions = [
  'What can I know for certain?', 'Is the universe determined?', 'How can I trust science?',
  'How do I know you feel?', 'What makes me who I am?', 'Can my choices matter?',
  'What makes something good?', 'What makes a good life?', 'Why care about others?',
  'Who counts?', 'What do I owe my future self?', 'When should society intervene?',
  'What does the system reward?', 'What is intelligence for?', 'Would I choose a simulated life?'
];
const icons = [
  'M1 12Q12 -3 23 12Q12 27 1 12ZM16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0ZM12 1v2m0 18v2M3 3l2 2m14 0 2-2M3 21l2-2m14 0 2 2',
  'M3 21 18 6M6 18C1 7 11 5 21 3Q20 23 6 18ZM10 14v-4m3 1h4',
  'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  'M2 19v-5Q-1 4 7 4q4 0 5 8H9v4H6v4M22 19v-5Q25 4 17 4q-4 0-5 8h3v4h3v4',
  'M3 11a9 9 0 0 1 18 0v3M4 17q2-2 2-6a6 6 0 0 1 12 0q0 6 2 7M7 20q2-3 2-9a3 3 0 0 1 6 0q0 6 2 10M12 11q0 8-2 11M13 19l1 3',
  'M12 22v-6Q12 11 5 8V3m-4 4 4-4 4 4M12 16q0-5 7-8V3m-4 4 4-4 4 4',
  'M12 2v19M7 21h10M3 6l9-2 9 2M5 6l-4 9q4 5 8 0L5 6m14 0-4 9q4 5 8 0l-4-9M1 15h8m6 0h8',
  'M2 17h20M6 17a6 6 0 0 1 12 0M12 3v4M4 6l3 3m10 0 3-3M1 12l2 1m18 0 2-1M6 21h12',
  'M3 8h18l-5-5m5 13H3l5 5',
  'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0Z',
  'M5 2h14M5 22h14M7 2v5l10 10v5M17 2v5L7 17v5M8 6h8m-7 13h6',
  'M3 17Q6 10 2 3q7 1 10 7l7-4 4 2-4 2Q17 19 9 18l-6 3 2-5M9 18q3-1 5-5',
  'M2 8l10-6 10 6ZM5 11v7m5-7v7m4-7v7m5-7v7M2 21h20',
  'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  'M2 4h20v14H2ZM8 22h8m-4-4v4M5 14l4-5 3 3 3-2 4 4'
];
const positions = [];
function node(i,x,y,ink,tint) {
  positions[i]=[x+168,y+46];
  const el=document.createElement('button');
  el.id='idea'+i;
  el.className=i?'node':'node root';
  el.style.cssText=`left:${x}px;top:${y}px;--ink:${ink};--tint:${tint}`;
  el.innerHTML=`<span class="content"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[i]}"/></svg>
    <span><strong>${chapters[i][0]}</strong><small>${questions[i]}</small></span></span>`;
  el.onclick=()=>openIdea(i);
  el.onfocus=()=>{
    if(el.matches(':focus-visible')) {
      const r=el.getBoundingClientRect();
      if(r.left<0||r.right>space.clientWidth||r.top<space.offsetTop||r.bottom>innerHeight) center(i);
    }
  };
  $('field').append(el);
}
const space=$('space'),reader=$('reader'),article=reader.querySelector('article');
node(0,392,0,'#213e35','#bbcfc4');
function arrow(d,x,y) {
  $('paths').insertAdjacentHTML('beforeend',`<path d="${d}"/><path d="M${x-5} ${y-8}l5 6 5-6"/>`);
}
branches.forEach(([title,ink,tint,ids],col)=>{
  const x=168+392*col;
  $('field').insertAdjacentHTML('beforeend',`<div class="branch" style="left:${x-168}px;--ink:${ink}"><span>${title}</span></div>`);
  const bend=col===1?'':`Q560 121 ${560+18*(col-1)} 121 H${x-18*(col-1)} Q${x} 121 ${x} 139`;
  arrow(`M560 92V103 ${bend} V192`,x,194);
  let prev;
  ids.forEach((i,j)=>{
    const y=194+j*132+(col===1 && j>=2?(j-1)*66:0);
    if(j) arrow(`M${x} ${prev+92}V${y-2}`,x,y);
    node(i,x-168,y,ink,tint);
    prev=y;
  });
});
$('paths').insertAdjacentHTML('beforeend','<path d="M784 768H730m6-5-6 5 6 5"/>');

let z=1,tx=0,ty=0,selected=null,saved;
const narrow=()=>innerWidth<=720;
const stretch=()=>narrow()?2.25:1;
function paint(){
  space.classList.toggle("compact",z<.55);
  $('field').style.transform=`translate(${tx}px,${ty}px) scale(${z},${z*stretch()})`;
  $('scale').textContent=Math.round(z*100)+'%';
  space.style.backgroundPosition=tx+'px '+ty+'px';
}
function fit(width=space.clientWidth){
  const w=width,h=space.clientHeight-68;
  z=Math.min((w-24)/1120,(h-18)/(814*stretch()),1.55);
  tx=(w-1120*z)/2;ty=(h-814*z*stretch())/2+4;
  paint();
}
function center(i){
  const [x,y]=positions[i];
  const w=space.clientWidth-(narrow()?0:reader.offsetWidth);
  if(!reader.hidden && w>=680 && saved[2]<=1.55 && !narrow())return fit(w);
  const h=narrow()&&!reader.hidden?reader.offsetTop-space.offsetTop:space.clientHeight-60;
  z=Math.min(Math.max(z,1),(w-24)/336,Math.max(.3,(h-8)/(92*stretch())));
  tx=w/2-x*z;ty=h/2-y*z*stretch();
  paint();
}
function zoom(f,x=(space.clientWidth-(narrow()?0:reader.offsetWidth))/2,y=(space.clientHeight-60)/2){
  const next=Math.max(.12,Math.min(3,z*f));
  tx=x-(x-tx)*next/z;ty=y-(y-ty)*next/z;z=next;
  paint();
}
$('minus').onclick=()=>zoom(.8);
$('plus').onclick=()=>zoom(1.25);
$('fit').onclick=()=>{closeIdea();fit()};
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


const search=$('search'),results=$('results');
function openIdea(i,target){
  results.hidden=true;
  if(reader.hidden)saved=[tx,ty,z];
  if(selected!==null)$('idea'+selected).removeAttribute('aria-expanded');
  selected=i;
  $('idea'+i).setAttribute('aria-expanded','true');
  const c=chapters[i];
  $('current').textContent=c[0];
  const ids=c[4].split(' '),nums=c[5].split(' ');
  article.innerHTML=`<h2>${c[6]}</h2><p class="question">${c[7]}</p>
    ${c.slice(8,-1).map(t=>'<p>'+t+'</p>').join('')}
    <div class="prompt"><b>Open question</b><p>${c.at(-1)}</p></div>
    <h3>Claims · ${ids.length}</h3>
    <p class="muted">Conviction describes how strongly Lorenzo holds a view. Estimated ratings are interpretations. Reconstructions await confirmation.</p>
    ${ids.map(id=>'<div id="claim'+id+'">'+claim(claims.find(a=>a[0]===id))+'</div>').join('')}
    <h3>Proofs · ${nums.length}</h3>
    <p class="muted">Lean verifies the reasoning under the stated assumptions. The assumptions remain open to challenge. A best choice ranks at least as high as every alternative, including ties.</p>
    ${nums.map(n=>'<div id="proof'+n+'">'+proof(n-1)+'</div>').join('')}
    <h3>Connected ideas</h3>
    ${related(i).map(j=>'<button data-idea="'+j+'">'+chapters[j][0]+' →</button>').join('')}
    <p><a class="muted" href="${github}" target="_blank" rel="noopener">NeoLorenzo · GitHub ↗</a></p>`;
  article.querySelectorAll('a').forEach(a=>a.target='_blank');
  reader.hidden=false;
  center(i);
  $('close').focus({preventScroll:true});
  article.scrollTop=0;
  if(target){
    const block=$(target);
    const details=block.querySelector('details');
    if(details)details.open=true;
    article.scrollTop=block.offsetTop-76;
  }
}
article.onclick=e=>{
  const id=e.target.dataset.idea;
  if(id)openIdea(Number(id));
};
function closeIdea(){
  if(reader.hidden)return;
  reader.hidden=true;
  const el=$('idea'+selected);
  el.removeAttribute('aria-expanded');
  selected=null;
  el.focus({preventScroll:true});
  [tx,ty,z]=saved;
  paint();
}
$('close').onclick=closeIdea;
const index=chapters.map((c,i)=>['Idea',c[0],i,null,c.slice(6).join(' ')]);
for(const [items,type,k] of [[claims,'Claim',4],[proofs,'Proof',5]]){
  items.forEach((v,j)=>{
    const key=k===4?v[0]:String(j+1);
    const i=chapters.findIndex(c=>c[k].split(' ').includes(key));
    index.push([type+' '+key,k===4?v[3]:v[0],i,type.toLowerCase()+key,v.join(' ')]);
  });
}
function find(){
  const q=search.value.trim().toLowerCase().replace(/^proofs$/, "proof").replace(/^claims$/, "claim");
  const matches=index.filter(([kind,title,i,id,body])=>
    (["claim","proof"].includes(q)?kind.toLowerCase().startsWith(q):[kind,title,chapters[i][0],body].join(' ').toLowerCase().includes(q)));
  results.replaceChildren();
  if(!matches.length)results.textContent='No matches. Try a topic or claim ID.';
  for(const [kind,title,i,target] of matches){
    const b=document.createElement('button');
    const label=document.createElement('small');
    label.textContent=kind+(target?' · '+chapters[i][0]:'');
    b.append(label,title);
    b.onclick=()=>openIdea(i,target);
    results.append(b);
  }
  results.hidden=false;
  results.scrollTop=0;
}
search.onfocus=search.oninput=search.onclick=find;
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
  }else if(e.target===search&&e.key==='Enter')results.firstElementChild?.click();
  else if(!results.hidden&&['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();
    (e.target===search?results.firstElementChild:e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||search)?.focus();
  }
};
window.onresize=()=>{
  search.placeholder=narrow()?"Search":"Search the atlas";
  fit();
  if(selected!==null){saved=[tx,ty,z];center(selected)}
};
window.onresize();
const legacy=location.hash.match(/^#(?:map|chapters)\/(\d+)$/);
if(["#claims","#proofs","#chapters"].includes(location.hash)){
  search.value=location.hash==="#chapters"?"":location.hash.slice(1);
  search.focus();
}
if(legacy&&chapters[+legacy[1]])openIdea(+legacy[1]);
