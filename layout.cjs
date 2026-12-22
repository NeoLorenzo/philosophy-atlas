// Places every statement by its connections and routes every link around the cards.
// Run `node layout.cjs` after changing docs/system.js. It rewrites docs/layout.js.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const docs=path.join(__dirname,'docs');
const {propositions,byId,links}=vm.runInNewContext(
  fs.readFileSync(path.join(docs,'system.js'),'utf8')+';({propositions,byId,links})');

const W=282,H=142,GAP=34,LANE=20,TRACK=15,BAR=46;
const CAP=Number(process.env.CAP||26),RESTARTS=Number(process.env.RESTARTS||40),HOLD=Number(process.env.HOLD||.03);
let seed=Number(process.env.SEED||33);
const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];

const ids=propositions.map(n=>n.id);
const ins=new Map(ids.map(k=>[k,byId.get(k).inputs]));
const outs=new Map(ids.map(k=>[k,[]]));
for(const k of ids)for(const p of ins.get(k))outs.get(p).push(k);
const rel=links.filter(l=>l.kind==='relation');
const relOf=new Map(ids.map(k=>[k,[]]));
for(const l of rel){relOf.get(l.from).push(l.to);relOf.get(l.to).push(l.from)}

// 1. Ranks. Inputs always sit above what they support.
function reach(id,next,set=new Set()){
  if(!set.has(id)){set.add(id);next.get(id).forEach(k=>reach(k,next,set))}
  return set;
}
const below=new Map(ids.map(k=>[k,[...reach(k,outs)]]));
const above=new Map(ids.map(k=>[k,[...reach(k,ins)]]));
const rank=new Map();
for(const n of propositions)rank.set(n.id,n.inputs.length?1+Math.max(...n.inputs.map(k=>rank.get(k))):0);
const RANKS=Math.max(Math.max(...rank.values())+1,Math.ceil(ids.length/CAP)+1);
const count=Array(RANKS).fill(0);
for(const r of rank.values())count[r]++;
const over=c=>c>CAP?(c-CAP)**2*1.5:0;
function local(id){
  const r=rank.get(id);
  let s=0;
  for(const p of ins.get(id))s+=r-rank.get(p)-1;
  const o=outs.get(id);
  if(o.length)s+=.6*Math.max(...o.map(k=>rank.get(k)-r-1));
  for(const k of o)s+=.6*(rank.get(k)-r-1);
  for(const k of relOf.get(id)){const d=Math.abs(rank.get(k)-r);s+=d?.8*(d-1):2.5}
  return s;
}
function cost(set){
  const near=new Set(set);
  for(const id of set){ins.get(id).forEach(k=>near.add(k));outs.get(id).forEach(k=>near.add(k));relOf.get(id).forEach(k=>near.add(k))}
  let s=0;for(const id of near)s+=local(id);
  return [s,near];
}
const ROUNDS=400000;
for(let i=0;i<ROUNDS;i++){
  const t=6*(1-i/ROUNDS)**2+.01;
  const id=pick(ids),how=rnd();
  let set=[id],d;
  if(how<.7){
    const lo=Math.max(-1,...ins.get(id).map(k=>rank.get(k)))+1;
    const hi=Math.min(RANKS,...outs.get(id).map(k=>rank.get(k)))-1;
    if(lo===hi)continue;
    d=lo+Math.floor(rnd()*(hi-lo+1))-rank.get(id);
  }else if(how<.85){set=below.get(id);d=1}else{set=above.get(id);d=-1}
  if(!d||set.some(k=>rank.get(k)+d<0||rank.get(k)+d>=RANKS))continue;
  if(set.length>60)continue;
  const [before,near]=cost(set);
  const old=count.slice();
  const w0=count.reduce((a,c)=>a+over(c),0);
  for(const k of set){count[rank.get(k)]--;rank.set(k,rank.get(k)+d);count[rank.get(k)]++}
  let after=0;for(const k of near)after+=local(k);
  const delta=after-before+count.reduce((a,c)=>a+over(c),0)-w0;
  if(delta>0&&rnd()>Math.exp(-delta/t)){
    for(const k of set)rank.set(k,rank.get(k)-d);
    old.forEach((c,j)=>count[j]=c);
  }
}

// 2. Lanes. A link crossing a rank gets its own lane there. Links leaving one statement share a trunk.
const cells=[...Array(RANKS)].map(()=>[]);
const cell=new Map();
function add(key,r,data){const c={key,r,up:[],down:[],...data};cell.set(key,c);cells[r].push(c);return c}
for(const k of ids)add(k,rank.get(k),{id:k,w:W+GAP});
const nets=[];                     // one net per source and channel
const routes=[];                   // one route per link
const netOf=new Map();
function join(a,b,trunk,r){
  const key=trunk+'@'+r;
  if(!netOf.has(key)){const n={key,r,from:a,to:[],trunk};netOf.set(key,n);nets.push(n)}
  const net=netOf.get(key);
  if(!net.to.includes(b)){net.to.push(b);a.down.push(b);b.up.push(a)}
  return net;
}
const flat=[];
for(const l of links){
  let from=l.from,to=l.to;
  if(l.kind==='relation'&&rank.get(from)>rank.get(to))[from,to]=[to,from];
  if(rank.get(from)===rank.get(to)){flat.push({l,from,to});continue}
  const trunk=(l.kind==='relation'?'~':'')+from;
  const hops=[];
  let a=cell.get(from);
  for(let r=rank.get(from);r<rank.get(to);r++){
    let b;
    if(r+1===rank.get(to))b=cell.get(to);
    else{const key=trunk+'|'+(r+1);b=cell.get(key)||add(key,r+1,{w:LANE,lane:true})}
    hops.push([join(a,b,trunk,r),b]);a=b;
  }
  routes.push({l,from,to,hops});
}

// 3. Order within each rank, minimizing crossings.
function crossings(r){
  const pos=new Map(cells[r+1].map((c,i)=>[c,i]));
  const n=cells[r+1].length,tree=new Int32Array(n+1);
  let total=0,seen=0;
  for(const a of cells[r]){
    const t=a.down.map(b=>pos.get(b));
    for(const p of t){let s=0;for(let i=p+1;i;i-=i&-i)s+=tree[i];total+=seen-s}
    for(const p of t){for(let i=p+1;i<=n;i+=i&-i)tree[i]++;seen++}
  }
  return total;
}
const all=()=>{let s=0;for(let r=0;r<RANKS-1;r++)s+=crossings(r);return s};
function sweep(r,side){
  const other=side==='up'?r-1:r+1;
  if(other<0||other>=RANKS)return;
  const pos=new Map(cells[other].map((c,i)=>[c,(i+.5)/cells[other].length]));
  const here=new Map(cells[r].map((c,i)=>[c,(i+.5)/cells[r].length]));
  const key=new Map(cells[r].map(c=>[c,c[side].length?c[side].reduce((a,b)=>a+pos.get(b),0)/c[side].length:here.get(c)]));
  cells[r].sort((a,b)=>key.get(a)-key.get(b));
}
function pairCross(a,b,side,pos){
  let s=0;
  for(const p of a[side])for(const q of b[side])if(pos.get(p)>pos.get(q))s++;
  return s;
}
function polish(){
  for(let turn=0,better=true;better&&turn<30;turn++){
    better=false;
    for(let r=0;r<RANKS;r++){
      const u=new Map((cells[r-1]||[]).map((c,i)=>[c,i])),d=new Map((cells[r+1]||[]).map((c,i)=>[c,i]));
      for(let i=0;i<cells[r].length-1;i++){
        const [a,b]=[cells[r][i],cells[r][i+1]];
        const now=pairCross(a,b,'up',u)+pairCross(a,b,'down',d);
        const then=pairCross(b,a,'up',u)+pairCross(b,a,'down',d);
        if(then<now){cells[r][i]=b;cells[r][i+1]=a;better=true}
      }
    }
  }
}
let best=null,score=Infinity;
for(let t=0;t<RESTARTS;t++){
  // Start each attempt from a walk along the connections, so related clusters begin together.
  const order=new Map(),stack=[pick(cells[Math.floor(rnd()*RANKS)])];
  const visit=()=>{while(stack.length){const c=stack.pop();if(!c||order.has(c))continue;order.set(c,order.size);
    const next=[...c.up,...c.down].filter(x=>!order.has(x)).sort(()=>rnd()-.5);stack.push(...next)}};
  visit();for(const row of cells)for(const c of row)if(!order.has(c)){stack.push(c);visit()}
  cells.forEach(row=>row.sort((a,b)=>order.get(a)-order.get(b)));
  for(let i=0;i<26;i++){
    if(i%2)for(let r=RANKS-2;r>=0;r--)sweep(r,'down');else for(let r=1;r<RANKS;r++)sweep(r,'up');
    if(i>8&&i%4<2){
      const keep=cells.map(row=>row.slice());polish();
      const s=all();if(s<score){score=s;best=cells.map(row=>row.slice())}
      if(i<24)keep.forEach((row,r)=>cells[r]=row);
    }
  }
}
best.forEach((row,r)=>cells[r]=row);

// 4. Horizontal positions. Each rank is solved exactly for its neighbours, then repeated.
for(const row of cells){let x=0;for(const c of row){c.x=x+c.w/2;x+=c.w}for(const c of row)c.x-=x/2}
const flatOf=new Map();
for(const {from,to} of flat){const a=cell.get(from),b=cell.get(to);flatOf.set(a,[...(flatOf.get(a)||[]),b]);flatOf.set(b,[...(flatOf.get(b)||[]),a])}
function place(r,straighten){
  const row=cells[r];let off=0;
  const shift=row.map((c,i)=>{if(i)off+=(row[i-1].w+c.w)/2;return off});
  const blocks=[];
  row.forEach((c,i)=>{
    const pull=[];
    for(const o of [...c.up,...c.down])pull.push([o.x,c.lane&&o.lane?8:c.lane||o.lane?3:1.5]);
    for(const o of flatOf.get(c)||[])pull.push([o.x,.5]);
    let want=c.x,w=.05;
    if(pull.length){
      // Weighting by nearness favours many straight lines over many slightly bent ones.
      if(straighten)for(const p of pull)p[1]*=60/Math.max(30,Math.abs(p[0]-c.x));
      pull.push([0,HOLD]);
      w=pull.reduce((a,p)=>a+p[1],0);
      want=pull.reduce((a,p)=>a+p[0]*p[1],0)/w;
    }
    blocks.push({sum:(want-shift[i])*w,w,items:[i]});
    while(blocks.length>1){
      const [a,b]=blocks.slice(-2);
      if(a.sum/a.w<=b.sum/b.w)break;
      blocks.splice(-2,2,{sum:a.sum+b.sum,w:a.w+b.w,items:[...a.items,...b.items]});
    }
  });
  for(const b of blocks)for(const i of b.items)row[i].x=b.sum/b.w+shift[i];
}
for(let i=0;i<1500;i++){
  const m=i>500;
  if(i%2)for(let r=RANKS-1;r>=0;r--)place(r,m);else for(let r=0;r<RANKS;r++)place(r,m);
}
for(const row of cells)for(const c of row)c.x=Math.round(c.x);

// 5. Ports. Inputs land side by side on the joint above a conclusion.
const port=new Map();
for(const id of ids){
  const c=cell.get(id);
  const arrive=nets.filter(n=>n.to.includes(c));
  const main=arrive.filter(n=>!n.trunk.startsWith('~')).sort((a,b)=>a.from.x-b.from.x);
  const step=main.length>4?30:40;
  main.forEach((n,i)=>port.set(n.key+'>'+id,c.x+(i-(main.length-1)/2)*step));
  arrive.filter(n=>n.trunk.startsWith('~')).sort((a,b)=>b.from.x-a.from.x).forEach((n,i)=>port.set(n.key+'>'+id,c.x+126-i*13));
}
// Slide a port a little when that turns a small kink into a straight line.
for(const n of nets)for(const b of n.to){
  const x=n.from.lane?n.from.x:n.from.x+(n.trunk.startsWith('~')?112:0);
  const key=n.key+'>'+b.id,at=b.lane?b.x:port.get(key);
  if(b.lane||x===at||Math.abs(x-at)>24)continue;
  const others=nets.filter(m=>m!==n&&m.to.includes(b)).map(m=>port.get(m.key+'>'+b.id));
  if(Math.abs(x-b.x)<132&&others.every(o=>Math.abs(o-x)>=13&&(o<at)===(o<x)))port.set(key,x);
}
const entry=(net,b)=>b.lane?b.x:port.get(net.key+'>'+b.id);
const exit=net=>net.from.lane?net.from.x:net.from.x+(net.trunk.startsWith('~')?112:0);
// A relation inside one rank dips into the channel below and comes back up.
flat.forEach((f,i)=>{
  const a=cell.get(f.from),b=cell.get(f.to);
  f.net={key:'='+i,r:a.r,flat:true,xs:[a.x+(a.x<b.x?124:-124),b.x+(a.x<b.x?-124:124)]};nets.push(f.net);
});

// 6. Tracks. Each horizontal run gets a height in the channel between two ranks.
const top=Array(RANKS).fill(0);
for(let r=0;r<RANKS;r++){
  const list=nets.filter(n=>n.r===r);
  for(const n of list){
    n.src=n.flat?n.xs:[exit(n)];n.dst=n.flat?[]:n.to.map(b=>entry(n,b));
    const xs=[...n.src,...n.dst];n.a=Math.min(...xs);n.b=Math.max(...xs);
  }
  const bent=list.filter(n=>n.b-n.a>1).sort((a,b)=>a.a-b.a);
  // Crossings when p runs above q.
  const inside=(x,n)=>x>n.a-6&&x<n.b+6;
  const cross=(p,q)=>{
    let s=0;
    for(const x of p.dst)if(inside(x,q))s++;
    for(const x of q.src)if(inside(x,p))s++;
    for(const x of p.dst)for(const y of q.src)if(Math.abs(x-y)<9)s+=60;
    return s;
  };
  for(let turn=0,better=true;better&&turn<60;turn++){
    better=false;
    for(let i=0;i<bent.length;i++)for(let j=0;j<bent.length;j++){
      if(i===j)continue;
      let d=0;const p=bent[i];
      if(j>i)for(let k=i+1;k<=j;k++)d+=cross(bent[k],p)-cross(p,bent[k]);
      else for(let k=j;k<i;k++)d+=cross(p,bent[k])-cross(bent[k],p);
      if(d<0){bent.splice(i,1);bent.splice(j,0,p);better=true}
    }
  }
  let tracks=0;
  bent.forEach((n,i)=>{
    n.t=0;
    for(let k=0;k<i;k++){const m=bent[k];if(n.a<=m.b+16&&m.a<=n.b+16)n.t=Math.max(n.t,m.t+1)}
    tracks=Math.max(tracks,n.t+1);
  });
  for(const n of bent)n.y=top[r]+H+24+n.t*TRACK;
  if(r<RANKS-1)top[r+1]=top[r]+H+24+Math.max(0,tracks-1)*TRACK+22+BAR+14;
}

// 7. Write the result.
const nodes={},out=[],dots=new Set();
for(const id of ids){const c=cell.get(id);nodes[id]=[c.x,top[c.r]+H/2]}
const tidy=p=>p.filter((q,i)=>!i||q[0]!==p[i-1][0]||q[1]!==p[i-1][1])
  .filter((q,i,a)=>!i||i===a.length-1||!((a[i-1][0]===q[0]&&q[0]===a[i+1][0])||(a[i-1][1]===q[1]&&q[1]===a[i+1][1])));
for(const {l,to,hops} of routes){
  const pts=[[exit(hops[0][0]),top[hops[0][0].r]+H]];
  for(const [net,b] of hops){
    const x=entry(net,b),last=pts.at(-1)[0];
    if(net.y!=null)pts.push([last,net.y],[x,net.y]);
    else if(last!==x)pts.push([x,top[net.r]+H+24]);
    pts.push([x,b.lane?top[b.r]+H:top[b.r]-(l.kind==='relation'?0:BAR)]);
  }
  out.push([l.from,l.to,tidy(pts).flat()]);
}
for(const {l,net,from} of flat){
  const y=top[net.r]+H;
  out.push([l.from,l.to,[net.xs[0],y,net.xs[0],net.y,net.xs[1],net.y,net.xs[1],y]]);
}
for(const n of nets)if(n.y!=null&&!n.flat&&!n.trunk.startsWith('~')&&n.to.length>1){
  const xs=[...new Set([...n.src,...n.dst])].sort((a,b)=>a-b);
  for(const x of xs.slice(1,-1))dots.add(x+' '+n.y);
  if(xs[0]===n.src[0]&&n.dst.includes(xs[0]))dots.add(xs[0]+' '+n.y);
  if(xs.at(-1)===n.src[0]&&n.dst.includes(xs.at(-1)))dots.add(xs.at(-1)+' '+n.y);
}
const row=a=>a.map(x=>'  '+JSON.stringify(x)).join(',\n');
fs.writeFileSync(path.join(docs,'layout.js'),
`// Generated by layout.cjs from docs/system.js. Do not edit by hand.
// nodes: centre of each card. routes: from, to, corner points. dots: where a shared line divides.
const layout={
 card:[${W},${H}],joint:${BAR},
 nodes:{
${Object.entries(nodes).map(([k,v])=>'  '+k+':['+v+']').join(',\n')}
 },
 routes:[
${row(out)}
 ],
 dots:[${[...dots].map(d=>'['+d.replace(' ',',')+']').join(',')}]
};
`);
const xs=ids.map(k=>nodes[k][0]);
const long=out.reduce((s,[,,p])=>{for(let i=2;i<p.length;i++)s+=Math.abs(p[i]-p[i-2]);return s},0);
console.log('Layout:',ids.length,'statements,',out.length,'lines,',RANKS,'ranks,',score,'crossings,',Math.round(long/out.length),'average length,',
  (Math.max(...xs)-Math.min(...xs)+W)+' x '+(top[RANKS-1]+H));
