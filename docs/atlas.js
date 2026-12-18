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
const positions=new Map(),W=286,H=116,X=356,Y=176;
const width=4*X+W,height=4*Y+H;
const labels={support:'Supports',gap:'Missing premise',test:'Challenges'};
const topic=key=>chapters.findIndex(c=>c[4].split(' ').includes(key));
const title=key=>propositions.find(n=>n[0]===key)[2];
const paths=$('paths');
paths.setAttribute('width',width);
paths.setAttribute('height',height);
propositions.forEach(([key,status,line],n)=>{
  const x=n%5*X,y=Math.floor(n/5)*Y;
  positions.set(key,[x+W/2,y+H/2]);
  const el=document.createElement('button');
  el.id='idea'+key;
  el.className='node';
  if(['E1','K1'].includes(key))el.classList.add('core');
  else if(/open|missing|candidate/i.test(status))el.classList.add('gap');
  else if(key==='U7')el.classList.add('test');
  el.style.cssText=`left:${x}px;top:${y}px;width:${W}px;height:${H}px`;
  el.innerHTML=`<small>${key} · ${status}</small><strong>${line}</strong>`;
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
  let d;
  if(dx&&dy){
    const from=x+dx*(W/2-24),to=u-dx*(W/2-24);
    d=`M${from} ${y+dy*H/2} V${(y+v)/2} H${to} V${v-dy*(H/2+4)}`;
  }else{
    d=`M${x+dx*W/2} ${y+dy*H/2} L${u-dx*(W/2+4)} ${v-dy*(H/2+4)}`;
  }
  const endX=dx&&dy?u-dx*(W/2-24):u-dx*(W/2+4);
  const endY=v-dy*(H/2+4);
  const hit=document.createElement('button');
  hit.className='arrow '+type;
  hit.style.left=(x+u)/2+'px';
  hit.style.top=(y+v)/2+'px';
  if(dx)hit.style.width=(dy?X-W+60:X-W)+'px';
  if(dy)hit.style.height=(Y-H)+'px';
  const prompt={K3:'Why value certainty?',E9:'Why a whole life?',E5:'Why maximize?'};
  if(!dx&&prompt[a])hit.innerHTML='<span>'+prompt[a]+'</span>';
  hit.title=why;
  hit.setAttribute('aria-label',a+' → '+b+' · '+labels[type]+' · '+why);
  hit.onclick=()=>{
    openIdea(topic(b),null,b);
    article.scrollTop=$('edge'+a+b).offsetTop-72;
  };
  hit.onfocus=()=>{
    if(hit.matches(':focus-visible')&&reader.hidden)center(b);
  };
  $('field').append(hit);
  const angle=dy?dy*90:dx>0?0:180;
  paths.insertAdjacentHTML('beforeend',`<g class="${type}" data-a="${a}" data-b="${b}"><path d="${d}"/><path transform="translate(${endX} ${endY}) rotate(${angle})" d="M-10 -6L0 0L-10 6"/></g>`);
}
function explain(key){
  const item=claims.find(c=>c[0]===key);
  const adjacent=links.filter(([a,b])=>a===key||b===key);
  return `<h2>${title(key)}</h2>${claim(item)}
    ${adjacent.map(([a,b,type,why,n])=>{
      const other=a===key?b:a;
      return `<section id="edge${a}${b}" class="${type}"><b>${a} → ${b} · ${labels[type]}</b>
        <button data-node="${other}">${other} · ${title(other)} ↗</button><p>${why}</p><small>Related proof under its stated assumptions</small>${proof(n-1)}</section>`;
    }).join('')}
    <button id="evidence">Jump to the supporting material ↓</button><h3>Full argument</h3>`;
}
let z=1,tx=0,ty=0,selected=null,saved;
const narrow=()=>innerWidth<=720;
function paint(){
  space.classList.toggle('detail',z>=.86);
  $('field').style.transform=`translate(${tx}px,${ty}px) scale(${z})`;
  $('scale').textContent=Math.round(z*100)+'%';
  space.style.backgroundPosition=tx+'px '+ty+'px';
}
function fit(w=space.clientWidth){
  const h=space.clientHeight-58;
  z=Math.min((w-32)/width,(h-20)/height,1.55);
  tx=(w-width*z)/2;ty=(h-height*z)/2+4;
  paint();
}
function center(key){
  const [x,y]=positions.get(key);
  const w=space.clientWidth-(narrow()?0:reader.offsetWidth);
  const h=narrow()&&!reader.hidden?reader.offsetTop-space.offsetTop-28:space.clientHeight-60;
  z=Math.min(Math.max(z,.93),(w-24)/W,Math.max(.4,(h-12)/H));
  tx=w/2-x*z;ty=h/2-y*z+(narrow()&&!reader.hidden?28:0);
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
function wideEnough(){return space.clientWidth-reader.offsetWidth>=1050 && !narrow()}
function openIdea(i,target,key){
  key=key||target?.replace('claim','');
  if(!positions.has(key))key=chapters[i][4].split(' ').find(k=>positions.has(k));
  results.hidden=true;
  if(reader.hidden)saved=[tx,ty,z];
  if(selected)$('idea'+selected).removeAttribute('aria-expanded');
  selected=key;
  if(key)$('idea'+key).setAttribute('aria-expanded','true');
  paths.querySelectorAll('g').forEach(g=>g.classList.toggle('active',!!key&&[g.dataset.a,g.dataset.b].includes(key)));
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
    if(wideEnough())fit(space.clientWidth-reader.offsetWidth);
    else center(key);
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
  paths.querySelectorAll('.active').forEach(g=>g.classList.remove('active'));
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
  fit();
  if(narrow()){
    z=Math.min(.99,(space.clientWidth-24)/W,Math.max(.75,(space.clientHeight-110)/(3*Y+H)));
    tx=space.clientWidth/2-width*z/2;
    ty=42;
    paint();
  }
  if(selected){saved=[tx,ty,z];center(selected)}
};
window.onresize();
const legacy=location.hash.match(/^#(?:map|chapters)\/(\d+)$/);
if(["#claims","#proofs","#chapters"].includes(location.hash)){
  search.value=location.hash==="#chapters"?"":location.hash.slice(1);
  search.focus();
}
if(legacy&&chapters[+legacy[1]])openIdea(+legacy[1]);
