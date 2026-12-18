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


const space=$('space'),reader=$('reader'),article=reader.querySelector('article');
const positions=new Map(),W=274,H=132,X=344,Y=194;
const width=16.5*X,height=13.5*Y;
const labels={support:'Supports',gap:'Open argument · missing premise',test:'Challenges'};
const topic=key=>chapters.findIndex(c=>c[4].split(' ').includes(key));
const title=key=>propositions.find(n=>n[0]===key)[2];
const paths=$('paths'),mini=$('mini');
const spine=['K1','K3','E9','E5','E1'];
paths.style.width=width+'px';
paths.style.height=height+'px';
mini.setAttribute('viewBox','0 0 '+width+' '+height);
propositions.forEach(([key,status,line,col,row,short])=>{
  const x=(col+8.45)*X,y=(row+5.25)*Y;
  positions.set(key,[x,y]);
  const el=document.createElement('button');
  el.id='idea'+key;
  const item=claims.find(c=>c[0]===key);
  const role=status||item[2];
  const kind=spine.includes(key)?'spine':links.filter(([a,b])=>a===key||b===key).length>2?'hub':'leaf';
  el.className='node '+kind;
  if(['E1','K1'].includes(key))el.classList.add('core');
  else if(/open|missing|candidate|question|doubt/i.test(role)||item[1]==='Open')el.classList.add('gap');
  else if(['U7','S9','S7','I3'].includes(key))el.classList.add('test');
  el.style.left=x+'px';
  el.style.top=y+'px';
  el.innerHTML=`<small><b>${key}</b> <span>${role}</span></small><strong>${line}</strong><em>${short}</em>`;
  el.setAttribute('aria-label',key+' · '+line);
  el.onclick=()=>openIdea(topic(key),null,key);
  el.onfocus=()=>{
    if(el.matches(':focus-visible')){
      const r=el.getBoundingClientRect();
      if(r.left<0||r.right>space.clientWidth||r.top<space.offsetTop||r.bottom>innerHeight) center(key);
    }
  };
  $('field').append(el);
});
for(const [a,b,type,why] of links){
  const [x,y]=positions.get(a),[u,v]=positions.get(b);
  const dx=Math.sign(u-x),dy=Math.sign(v-y);
  const vertical=Math.abs(u-x)<X*.98;
  const ax=vertical?0:dx,ay=vertical?dy:0;
  const off=vertical?dx*52:dy*24;
  const port=(k,other,base)=>{
    const peers=links.filter(([l,r])=>{
      if(l!==k&&r!==k)return false;
      const [cx,cy]=positions.get(k),[ox,oy]=positions.get(l===k?r:l);
      return (Math.abs(ox-cx)<X*.98)===vertical &&
        Math.sign(vertical?oy-cy:ox-cx)===(k===a?1:-1)*(vertical?dy:dx);
    }).map(([l,r])=>l===k?r:l);
    if(peers.length<2)return base;
    const axis=vertical?0:1;
    peers.sort((l,r)=>positions.get(l)[axis]-positions.get(r)[axis]);
    return (peers.indexOf(other)/(peers.length-1)-.5)*(vertical?130:76);
  };
  const out=port(a,b,off),into=port(b,a,-off);
  const sx=x+ax*W/2+(vertical?out:0),sy=y+ay*H/2+(vertical?0:out);
  const ex=u-ax*(W/2+5)+(vertical?into:0),ey=v-ay*(H/2+5)+(vertical?0:into);
  const bend=.52*Math.abs(vertical?ey-sy:ex-sx);
  const d=`M${sx} ${sy} C${sx+ax*bend} ${sy+ay*bend} ${ex-ax*bend} ${ey-ay*bend} ${ex} ${ey}`;
  const angle=ay?ay*90:ax>0?0:180;
  paths.insertAdjacentHTML('beforeend',`<g class="${type}" data-a="${a}" data-b="${b}"><path d="${d}"/><path transform="translate(${ex} ${ey}) rotate(${angle})" d="M-10 -5L0 0L-10 5"/><path class="target" d="${d}"/></g>`);
  const g=paths.lastElementChild;
  const hit=document.createElement('button');
  hit.className='arrow '+type;
  hit.style.left=(sx+ex)/2+'px';
  hit.style.top=(sy+ey)/2+'px';
  const prompt={K3:'Why value certainty?',E9:'Why a whole life?',E5:'Why maximize?'};
  if(spine.includes(b)&&prompt[a])hit.innerHTML='<span>'+prompt[a]+'</span>';
  hit.title=why;
  hit.setAttribute('aria-label',a+' → '+b+' · '+labels[type]+' · '+why);
  hit.onclick=g.onclick=()=>{
    openIdea(topic(b),null,b);
    article.scrollTop=$('edge'+a+b).offsetTop-72;
  };
  hit.onfocus=()=>{
    if(hit.matches(':focus-visible')&&reader.hidden)center(b);
  };
  $('field').append(hit);
  mini.insertAdjacentHTML('beforeend',`<path d="M${x} ${y} L${u} ${v}"/>`);
}
for(const [key,[x,y]] of positions){
  mini.insertAdjacentHTML('beforeend',`<circle cx="${x}" cy="${y}" r="${spine.includes(key)?68:46}"/>`);
}
mini.insertAdjacentHTML('beforeend','<rect id="viewport"/>');
mini.onclick=e=>{
  const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(mini.getScreenCTM().inverse());
  closeIdea();
  const dist=([k,[x,y]])=>Math.hypot(point.x-x,point.y-y);
  center([...positions].sort((a,b)=>dist(a)-dist(b))[0][0]);
};
function focusGraph(key){
  const near=new Set([key]);
  paths.querySelectorAll('g').forEach(g=>{
    const {a,b}=g.dataset;
    const active=[a,b].includes(key);
    if(active){near.add(a);near.add(b)}
    g.classList.toggle('active',active);
    g.classList.toggle('dim',!!key&&!active);
  });
  for(const id of positions.keys())$('idea'+id).classList.toggle('dim',!!key&&!near.has(id));
}
function explain(key){
  const item=claims.find(c=>c[0]===key);
  const adjacent=links.filter(([a,b])=>a===key||b===key);
  return `<h2>${title(key)}</h2>${claim(item)}
    ${adjacent.map(([a,b,type,why,n])=>{
      const other=a===key?b:a;
      return `<section id="edge${a}${b}" class="${type}"><b>${a} → ${b} · ${labels[type]}</b>
        <button data-node="${other}">${other} · ${title(other)} ↗</button><p>${why}</p>${n?'<small>Related proof under its stated assumptions</small>'+proof(n-1):''}</section>`;
    }).join('')}
    <button id="evidence">Jump to the supporting material ↓</button><h3>Full argument</h3>`;
}
let z=1,tx=0,ty=0,selected=null,saved;
const narrow=()=>innerWidth<=720;
function paint(){
  space.classList.toggle('detail',z>=.68);
  space.classList.toggle('overview',z<.51);
  const box=$('viewport');
  box.setAttribute('x',-tx/z);
  box.setAttribute('y',-ty/z);
  box.setAttribute('width',space.clientWidth/z);
  box.setAttribute('height',space.clientHeight/z);
  $('field').style.transform=`translate(${tx}px,${ty}px) scale(${z})`;
  $('scale').textContent=Math.round(z*100)+'%';
  space.style.backgroundPosition=tx+'px '+ty+'px';
}
function fit(w=space.clientWidth){
  const h=space.clientHeight-66;
  z=Math.min((w-32)/width,(h-20)/height,1.55);
  tx=(w-width*z)/2;ty=(h-height*z)/2+6;
  paint();
}
function home(){
  closeIdea();
  const h=space.clientHeight-70;
  const [x,y]=positions.get('E9');
  z=Math.min(1.12,(space.clientWidth-24)/W,Math.max(.69,(h-18)/(Y*4+H)));
  tx=space.clientWidth/2-x*z;
  ty=h/2-y*z+(innerWidth<=820?18:0);
  paint();
}
$('home').onclick=home;
function center(key){
  const [x,y]=positions.get(key);
  const w=space.clientWidth-(narrow()?0:reader.offsetWidth);
  const h=narrow()&&!reader.hidden?reader.offsetTop-space.offsetTop-28:space.clientHeight-60;
  z=Math.min(Math.max(z,.93),(w-24)/W,Math.max(.4,(h-12)/H));
  tx=w/2-x*z;ty=h/2-y*z+(narrow()&&!reader.hidden?28:0);
  paint();
}
function zoom(f,x=(space.clientWidth-(narrow()?0:reader.offsetWidth))/2,y=(space.clientHeight-60)/2){
  const next=Math.max(.042,Math.min(3,z*f));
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
  else if(!e.target.closest('button,g'))closeIdea();
},true);


const search=$('search'),results=$('results');

function openIdea(i,target,key){
  key=key||target?.replace('claim','');
  if(!positions.has(key))key=chapters[i][4].split(' ').find(k=>positions.has(k));
  results.hidden=true;
  if(reader.hidden)saved=[tx,ty,z];
  if(selected)$('idea'+selected).removeAttribute('aria-expanded');
  selected=key;
  if(key)$('idea'+key).setAttribute('aria-expanded','true');
  focusGraph(key);
  const c=chapters[i];
  $('current').textContent=c[0];
  const ids=c[4].split(' '),nums=c[5].split(' ');
  article.innerHTML=`${key&&!target?explain(key):''}<h2>${c[6]}</h2><p class="question">${c[7]}</p>
    ${c.slice(8,-1).map(t=>'<p>'+t+'</p>').join('')}
    <div class="prompt"><b>Open question</b><p>${c.at(-1)}</p></div>
    <h3 id="evidenceList">Claims · ${ids.length}</h3>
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
  if(key){
    center(key);
  }
  $('close').focus({preventScroll:true});
  article.scrollTop=0;
  if(target&&target!=="essay"){
    const block=$(target);
    const details=block.querySelector('details');
    if(details)details.open=true;
    article.scrollTop=block.offsetTop-76;
  }
}
article.onclick=e=>{
  const key=e.target.dataset.node;
  if(key)return openIdea(topic(key),null,key);
  if(e.target.id==='evidence')article.scrollTop=$('evidenceList').offsetTop-72;
  const id=e.target.dataset.idea;
  if(id)openIdea(Number(id),"essay");
};
function closeIdea(){
  if(reader.hidden)return;
  reader.hidden=true;
  const el=$('idea'+selected);
  el?.removeAttribute('aria-expanded');
  focusGraph(null);
  selected=null;
  el?.focus({preventScroll:true});
  [tx,ty,z]=saved;
  paint();
}
$('close').onclick=closeIdea;
const index=chapters.map((c,i)=>['Essay',c[0],i,'essay',c.slice(6).join(' ')]);
for(const [items,type,k] of [[claims,'Claim',4],[proofs,'Proof',5]]){
  items.forEach((v,j)=>{
    const key=k===4?v[0]:String(j+1);
    const i=chapters.findIndex(c=>c[k].split(' ').includes(key));
    index.push([type+' '+key,k===4?v[3]:v[0],i,type.toLowerCase()+key,v.join(' ')+(k===4&&positions.has(key)?' '+title(key):'')]);
  });
}
function find(){
  const q=search.value.trim().toLowerCase().replace(/^essays$/,"essay").replace(/^proofs$/, "proof").replace(/^claims$/, "claim");
  const matches=index.filter(([kind,title,i,id,body])=>
    (["claim","proof","essay"].includes(q)?kind.toLowerCase().startsWith(q):[kind,title,chapters[i][0],body].join(' ').toLowerCase().includes(q)));
  matches.sort((a,b)=>Number(b[3]==='claim'+q.toUpperCase())-Number(a[3]==='claim'+q.toUpperCase()));
  results.replaceChildren();
  if(!matches.length)results.textContent='No matches. Try a topic or claim ID.';
  for(const [kind,title,i,target] of matches){
    const b=document.createElement('button');
    const label=document.createElement('small');
    label.textContent=kind+(target?' · '+chapters[i][0]:'');
    b.append(label,title);
    b.onclick=()=>openIdea(i,target?.startsWith('claim')&&positions.has(target.slice(5))?null:target,target?.slice(5));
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
  }else if(e.target===search&&e.key==='Enter'){e.preventDefault();results.firstElementChild?.click()}
  else if(!results.hidden&&['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();
    (e.target===search?results.firstElementChild:e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||search)?.focus();
  }
};
window.onresize=()=>{
  search.placeholder=narrow()?"Search":"Search the atlas";
  if(selected)center(selected);
  else home();
};
window.onresize();
const legacy=location.hash.match(/^#(?:map|chapters)\/(\d+)$/);
if(["#claims","#proofs","#chapters"].includes(location.hash)){
  search.value=location.hash==="#chapters"?"":location.hash.slice(1);
  search.focus();
}
if(legacy&&chapters[+legacy[1]])openIdea(+legacy[1]);
