'use strict';
const $=id=>document.getElementById(id);
const github='https://github.com/NeoLorenzo/philosophy-atlas';
const tone=['#f1c389','#94c6ef','#79d5c4'];
const group=['Values','Foundations','Society'];
const pad=i=>String(i).padStart(2,'0');
const edges=[[0,1],[0,2],[0,3],[0,4],[0,6],[0,7],[0,8],[1,2],[1,3],[2,4],[2,3],[3,9],[3,8],[4,5],[4,6],[5,6],[5,14],[6,14],[6,7],[6,10],[7,10],[7,8],[7,12],[8,9],[8,11],[8,12],[9,11],[10,14],[10,13],[11,12],[12,13],[7,13]];
const related=i=>edges.filter(e=>e.includes(i)).map(e=>e.find(n=>n!==i));
const mobile=[[460,525],[155,100],[460,105],[160,322],[765,100],[765,322],[460,311],[765,539],[460,746],[155,540],[760,744],[152,746],[170,949],[730,949],[450,949]];
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function orb(i,uid){
 const c=tone[chapters[i][3]],key=uid+i,shape=i%6;
 let texture=series(18,k=>{
  const angle=k*10;
  if(shape===0)return '<ellipse rx="39" ry="'+(11+Math.sin(k*.7)*3)+'" transform="rotate('+angle+')"/>';
  if(shape===1)return '<ellipse rx="38" ry="'+((k+1)*2.1)+'" transform="rotate(-32)"/>';
  if(shape===2)return '<circle r="'+(38-k*1.95)+'" cy="'+(k*.64)+'"/>';
  if(shape===3)return '<ellipse rx="37" ry="17" transform="rotate('+(angle*2)+') translate(3 0)"/>';
  if(shape===4)return '<circle r="23" transform="rotate('+(angle*2)+') translate(15 0)"/>';
  return '<ellipse rx="'+(38-k*.55)+'" ry="'+(7+k*1.3)+'" transform="rotate('+(angle*.65)+')"/>';
 });
 return '<svg viewBox="-50 -50 100 100" aria-hidden="true" style="color:'+c+'"><defs><radialGradient id="'+key+'"><stop stop-color="'+c+'" stop-opacity=".29"/><stop offset=".54" stop-color="'+c+'" stop-opacity=".12"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs><circle r="78" fill="url(#'+key+')"/><circle r="38" fill="#091522"/><g stroke="currentColor" fill="none" stroke-width=".92" opacity=".91">'+texture+'<circle r="39"/></g><g class="selection" stroke="currentColor" fill="none"><circle r="46" opacity=".8" stroke-width=".7"/><circle r="51" stroke-dasharray=".8 3.5" opacity=".75"/><circle cx="46" r="2.4" fill="currentColor"/><circle cx="-46" r="2.4" fill="currentColor"/></g>'+(i===0?'<circle r="20" fill="#17202a"/><path d="M-19 0 Q0 -21 19 0 Q0 21 -19 0Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle r="6" fill="currentColor"/>':'')+'</svg>';
}
let selected=0,zoom=1,tx=0,ty=0;
function stars(){
 const el=$('stars'),w=el.clientWidth,h=el.clientHeight;
 if(!w||!h)return;
 const ctx=el.getContext('2d'),d=Math.min(devicePixelRatio,2);
 el.width=w*d;el.height=h*d;ctx.scale(d,d);
 let seed=414;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<w*h/450;i++){
  const x=rand()*w,y=rand()*h;
  ctx.fillStyle='rgba(195,218,237,'+(.15+rand()*.53)+')';
  ctx.beginPath();ctx.arc(x,y,.23+rand()**3*.9,0,Math.PI*2);ctx.fill();
  if(i%71===0){ctx.fillRect(x-3,y-.3,6,.6);ctx.fillRect(x-.3,y-3,.6,6)}
 }
}
function drawMap(){
 if($('atlas').hidden)return;
 stars();
 const small=innerWidth<=720,H=small?1076:744,coords=chapters.map((c,i)=>small?mobile[i]:[c[1],c[2]]);
 const field=$('field'),space=$('space'),s=Math.min(space.clientWidth/920,space.clientHeight/H);
 field.style.width=920*s+'px';field.style.height=H*s+'px';
 const lines=$('links');lines.setAttribute('viewBox','0 0 920 '+H);
 let decoration=series(4,i=>'<ellipse cx="'+coords[0][0]+'" cy="'+coords[0][1]+'" rx="'+[171,273,367,470][i]+'" ry="'+[171,273,367,470][i]+'" fill="none" stroke="#81a8cb" stroke-width=".8" opacity=".17" stroke-dasharray="'+(i%2?'2 6':'none')+'"/>');
 lines.innerHTML=decoration+edges.map(([a,b],k)=>{
  const [x,y]=coords[a],[u,v]=coords[b],active=a===selected||b===selected;
  const dx=(y-v)*.105*(k%2?1:-1),dy=(u-x)*.105*(k%2?1:-1);
  return '<path d="M'+x+' '+y+' Q'+((x+u)/2+dx)+' '+((y+v)/2+dy)+' '+u+' '+v+'" stroke="'+(active?tone[chapters[selected][3]]:'#88a9be')+'" opacity="'+(active?.68:.32)+'"/>';
 }).join('');
 const points=$('points');
 if(!points.children.length)points.innerHTML=chapters.map((c,i)=>'<a class="point" href="#map/'+i+'" aria-label="'+c[6]+'">'+orb(i,'node')+'<span>'+c[0]+'</span></a>').join('');
 chapters.forEach((c,i)=>{
  const el=points.children[i],size=small?(i===0?130:96):(i===0?126:i===selected?91:65+(i%3)*7);
  el.style.cssText='left:'+coords[i][0]/9.2+'%;top:'+coords[i][1]*100/H+'%;--size:'+size*s+'px;--tone:'+tone[c[3]];
  if(i===selected)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current');
 });transform();
}
function transform(){
 const s=$('space');
 tx=Math.max(-s.clientWidth*(zoom-1)/2,Math.min(s.clientWidth*(zoom-1)/2,tx));
 ty=Math.max(-s.clientHeight*(zoom-1)/2,Math.min(s.clientHeight*(zoom-1)/2,ty));
 $('field').style.transform='translate('+tx+'px,'+ty+'px) scale('+zoom+')';
 $('minus').disabled=zoom<=1;$('plus').disabled=zoom>=2.5;
 s.style.touchAction=zoom>1?'none':'pan-y';s.style.cursor=zoom>1?'grab':'';
}
function reset(){zoom=1;tx=ty=0;transform()}
$('plus').onclick=()=>{zoom+=.5;transform()};$('minus').onclick=()=>{zoom-=.5;transform()};$('home').onclick=reset;
let pan=null,moved=false;
$('space').onpointerdown=e=>{moved=false;if(zoom>1)pan=[e.clientX,e.clientY,tx,ty]};
window.addEventListener('pointermove',e=>{
 if(!pan)return;
 const x=e.clientX-pan[0],y=e.clientY-pan[1];
 if(Math.hypot(x,y)>4)moved=true;
 if(moved){tx=pan[2]+x;ty=pan[3]+y;transform()}
});
for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,()=>pan=null);
$('space').addEventListener('dragstart',e=>e.preventDefault());
$('space').addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();moved=false;return}
 if(e.target.closest('.point')&&innerWidth<=1050)setTimeout(()=>$('intro').scrollIntoView(),40)
});
new ResizeObserver(drawMap).observe($('space'));
function more(i,route){
 return '<div class="related"><div class="kicker">Connected ideas</div>'+related(i).slice(0,route==='map'?3:Infinity).map(j=>'<a href="#'+route+'/'+j+'"><i class="pip" style="background:'+tone[chapters[j][3]]+'"></i>'+chapters[j][6]+'</a>').join('')+'</div>';
}
function preview(i){
 const c=chapters[i];
 $('intro').innerHTML='<div class="counter"><span>Chapter '+pad(i+1)+' / 15</span><div class="pair"><a aria-label="Previous idea" href="#map/'+((i+14)%15)+'">←</a><a aria-label="Next idea" href="#map/'+((i+1)%15)+'">→</a></div></div><div><div class="kicker" style="color:'+tone[c[3]]+'">'+(i===0?'Starting point':group[c[3]])+'</div><h1>'+c[6]+'</h1></div><div class="question">'+c[7]+'</div><p>'+c[8]+'</p><a class="action" href="#chapters/'+i+'">Read chapter <b>→</b></a>'+more(i,'map');
}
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
function chapter(i){
 const c=chapters[i],nums=c[5].split(' ').map(Number),ids=c[4].split(' ');
 return '<article><div class="section-head"><a href="#map/'+i+'" class="source">← Locate on map</a><span class="kicker">'+pad(i+1)+' / 15</span></div><h1>'+c[6]+'</h1><p class="question">'+c[7]+'</p>'+c.slice(8,-1).map(t=>'<p>'+t+'</p>').join('')+'<div class="prompt"><div class="kicker">Open question</div><p>'+c.at(-1)+'</p></div><h3>Claims in this chapter</h3>'+ids.map(id=>claim(claims.find(x=>x[0]===id))).join('')+'<h3>Arguments in plain English</h3>'+nums.map(n=>proof(n-1)).join('')+more(i,'chapters')+'<a class="action" href="'+(i<14?'#chapters/'+(i+1):'#map')+'">'+(i<14?'Next · '+chapters[i+1][6]:'Return to the map')+' <b>→</b></a></article>';
}
function library(isProof){
 const title=isProof?'Proofs':'Claims',items=isProof?proofs:claims;
 const copy=isProof?'Each example checks a specific inference. Lean verifies the logic under the stated assumptions. A successful check leaves the assumptions themselves open to challenge. In the examples, a best choice ranks at least as high as every alternative, including ties.':'Conviction describes how strongly Lorenzo holds a view. “Estimated” signals an interpretation. “Unrated” means no strength was assigned. Reconstructions await confirmation. The first person refers to Lorenzo throughout.';
 $('page').innerHTML='<div class="kicker">'+items.length+' entries</div><h1>'+title+'</h1><p class="lead">'+copy+'</p><div class="choices"><input type="search" id="search" aria-label="Search '+title+'" placeholder="Search '+title.toLowerCase()+'…"><select id="topic" aria-label="Filter by chapter"><option value="">All chapters</option>'+chapters.map((c,i)=>'<option value="'+i+'">'+c[6]+'</option>').join('')+'</select></div><div id="count" class="muted" aria-live="polite"></div><div id="results"></div>';
 function filter(){
  const q=$('search').value.toLowerCase().trim(),key=$('topic').value,list=key===''?null:chapters[key][isProof?5:4].split(' ');
  let n=0;
  $('results').innerHTML=items.map((c,i)=>{
    if((list&&!list.includes(isProof?String(i+1):c[0]))||!c.join(' ').toLowerCase().includes(q))return '';
    n++;return isProof?proof(i):claim(c)
  }).join('');
  $('count').textContent=n?n+' of '+items.length:'No matches. Try another search or chapter.';
 }
 $('search').oninput=filter;$('topic').onchange=filter;filter();
}
function route(){
 let [view,key]=location.hash.slice(1).split('/');
 if(!['map','chapters','claims','proofs'].includes(view))view='map';
 const i=key!==undefined&&/^\d+$/.test(key)&&Number(key)<chapters.length?Number(key):null;
 const wasMap=!$('atlas').hidden;
 $('atlas').hidden=view!=='map';$('page').hidden=view==='map';
 document.querySelectorAll('nav a').forEach(el=>{if(el.hash==='#'+view)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 document.title=(i!==null?chapters[i][6]:view[0].toUpperCase()+view.slice(1))+' · Philosophy Atlas';
 if(view==='map'){
   selected=i??0;if(!wasMap||i===null)reset();preview(selected);drawMap();
   if(!wasMap||i===null)window.scrollTo(0,0);else if(innerWidth<=1050)requestAnimationFrame(()=> intro.scrollIntoView());
   return;
 }
 if(view==='chapters')$('page').innerHTML=i!==null?chapter(i):'<div class="kicker">A personal philosophy in 15 chapters</div><h1>Chapters</h1><p class="lead">Start with the experience of being conscious. Follow the argument into questions about other minds, a good life and the society we build together. This is a working account of Lorenzo’s views. Each chapter pairs a position with a question that could change it.</p>'+chapters.map((c,j)=>'<a class="row" href="#chapters/'+j+'"><span class="seq">'+pad(j+1)+'</span>'+orb(j,'index')+'<div><h2>'+c[6]+'</h2><small>'+c[7]+'</small></div></a>').join('');
 else library(view==='proofs');
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);route();
