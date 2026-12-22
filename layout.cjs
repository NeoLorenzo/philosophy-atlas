// Lays out each topic as its own tree, arranges the topics on one page and
// routes every line around the cards. Run `node layout.cjs` after changing
// docs/system.js. It rewrites docs/layout.js.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const docs=path.join(__dirname,'docs');
const {propositions,byId,links,sections}=vm.runInNewContext(
  fs.readFileSync(path.join(docs,'system.js'),'utf8')+';({propositions,byId,links,sections})');

const G=12,W=288,H=144,GAP=60,LANE=36,TRACK=24,BAR=48,PAD=72,TITLE=228,GUTTER=192;
const WIDE=5,CROSS=Number(process.env.X||16);
let seed=Number(process.env.SEED||72);
const clock=Date.now(),lap=t=>process.env.TIME&&console.log(t,Date.now()-clock);
const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];
const snap=x=>Math.round(x/G)*G;

const home=new Map();
sections.forEach(([,ids],i)=>ids.split(' ').forEach(k=>home.set(k,i)));
const reasons=links.filter(l=>l.kind!=='relation'),related=links.filter(l=>l.kind==='relation');
const near=l=>home.get(l.from)===home.get(l.to);

// Anneal: try a change, keep it if it helps or sometimes if it does not.
function anneal(rounds,hot,cost,change){
  let now=cost();
  for(let i=0;i<rounds;i++){
    const undo=change();
    if(!undo)continue;
    const next=cost();
    if(next<=now||rnd()<Math.exp((now-next)/(hot*(1-i/rounds)**2+.001)))now=next;else undo();
  }
  return now;
}

// 1. One topic at a time: ranks, order, positions and local lines.
function tree(ids,effort,side){
  const own=new Set(ids);
  const L=reasons.filter(l=>own.has(l.from)&&own.has(l.to)),R=related.filter(l=>own.has(l.from)&&own.has(l.to));
  const ins=k=>L.filter(l=>l.to===k).map(l=>l.from),outs=k=>L.filter(l=>l.from===k).map(l=>l.to);
  const I=new Map(ids.map(k=>[k,ins(k)])),O=new Map(ids.map(k=>[k,outs(k)]));
  const rank=new Map(),depth=k=>rank.get(k)??(rank.set(k,I.get(k).length?1+Math.max(...I.get(k).map(depth)):0),rank.get(k));
  ids.forEach(depth);
  const ranks=Math.max(Math.max(...rank.values())+1,Math.ceil(ids.length/WIDE));
  const rankCost=()=>{
    const count=Array(ranks).fill(0);let s=0;
    for(const k of ids)count[rank.get(k)]++;
    for(const l of L)s+=(rank.get(l.to)-rank.get(l.from)-1)*4;
    for(const l of R)s+=Math.abs(rank.get(l.to)-rank.get(l.from))*1.5;
    for(const c of count)s+=c>WIDE?(c-WIDE)**2*3:0;
    if(own.has('C2'))s+=(rank.get('C2')-2)*20;   // the chart starts here
    return s;
  };
  anneal(30000*effort,5,rankCost,()=>{
    const k=pick(ids),lo=Math.max(-1,...I.get(k).map(x=>rank.get(x)))+1,hi=Math.min(ranks,...O.get(k).map(x=>rank.get(x)))-1;
    if(lo>=hi)return;
    const old=rank.get(k);rank.set(k,lo+Math.floor(rnd()*(hi-lo+1)));
    return ()=>rank.set(k,old);
  });
  const used=[...new Set(rank.values())].sort((a,b)=>a-b);
  for(const k of ids)rank.set(k,used.indexOf(rank.get(k)));
  const n=used.length,cells=[...Array(n)].map(()=>[]),cell=new Map();
  const add=(key,r,data)=>{const c={key,r,up:[],down:[],...data};cell.set(key,c);cells[r].push(c);return c};
  for(const k of ids)add(k,rank.get(k),{id:k,w:W+GAP});
  const nets=new Map(),hops=new Map();
  for(const l of L){
    let a=cell.get(l.from);const chain=[];
    for(let r=rank.get(l.from);r<rank.get(l.to);r++){
      const b=r+1===rank.get(l.to)?cell.get(l.to):cell.get(l.from+'|'+(r+1))||add(l.from+'|'+(r+1),r+1,{w:LANE,lane:true});
      const key=l.from+'@'+r;
      if(!nets.has(key))nets.set(key,{key,r,from:a,to:[]});
      const net=nets.get(key);
      if(!net.to.includes(b)){net.to.push(b);a.down.push(b);b.up.push(a)}
      chain.push([net,b]);a=b;
    }
    hops.set(l,chain);
  }
  // Order: no crossings if possible, then short lines and related statements side by side.
  const arcs=[...nets.values()].flatMap(t=>t.to.map(b=>[t.from,b]));
  const settle=()=>{for(const row of cells){let x=0;const w=row.reduce((a,c)=>a+c.w,0);for(const c of row){c.x=x+c.w/2-w/2;x+=c.w}}};
  const orderCost=()=>{
    settle();let s=0;
    for(let i=0;i<arcs.length;i++){
      const [a,b]=arcs[i];s+=Math.abs(a.x-b.x)/400;
      for(let j=i+1;j<arcs.length;j++){const [c,d]=arcs[j];if(a.r===c.r&&(a.x-c.x)*(b.x-d.x)<0)s+=8}
    }
    for(const l of R){const a=cell.get(l.from),b=cell.get(l.to);s+=Math.max(0,Math.abs(a.x-b.x)-W-GAP)/300+(a.r===b.r?0:.4)}
    // Statements tied to another topic sit on the side that faces it.
    if(side)for(const k of ids)s-=side.get(k)*cell.get(k).x/500;
    return s;
  };
  let best=Infinity,keep;
  for(let t=0;t<(effort<1?2:4);t++){
    cells.forEach(row=>row.sort(()=>rnd()-.5));
    const s=anneal(16000*effort,9,orderCost,()=>{
      const row=pick(cells);if(row.length<2)return;
      const i=Math.floor(rnd()*row.length),j=Math.floor(rnd()*row.length);if(i===j)return;
      const old=row.slice();
      if(rnd()<.5)[row[i],row[j]]=[row[j],row[i]];else row.splice(j,0,...row.splice(i,1));
      return ()=>old.forEach((c,q)=>row[q]=c);
    });
    if(s<best){best=s;keep=cells.map(r=>r.slice())}
  }
  keep.forEach((row,r)=>cells[r]=row);settle();
  const mates=new Map();
  for(const l of R)for(const [a,b] of [[l.from,l.to],[l.to,l.from]])mates.set(cell.get(a),[...(mates.get(cell.get(a))||[]),cell.get(b)]);
  function place(row,straight){
    let off=0;const shift=row.map((c,i)=>{if(i)off+=(row[i-1].w+c.w)/2;return off}),blocks=[];
    row.forEach((c,i)=>{
      const pull=[[0,.02]];
      for(const o of [...c.up,...c.down])pull.push([o.x,(c.lane&&o.lane?8:c.lane||o.lane?3:1.5)*(straight?60/Math.max(30,Math.abs(o.x-c.x)):1)]);
      for(const o of mates.get(c)||[])pull.push([o.x+Math.sign(c.x-o.x)*(W+GAP)*(o.r===c.r),.15]);
      const w=pull.reduce((a,p)=>a+p[1],0),want=pull.reduce((a,p)=>a+p[0]*p[1],0)/w;
      blocks.push({sum:(want-shift[i])*w,w,items:[i]});
      while(blocks.length>1){
        const [a,b]=blocks.slice(-2);if(a.sum/a.w<=b.sum/b.w)break;
        blocks.splice(-2,2,{sum:a.sum+b.sum,w:a.w+b.w,items:[...a.items,...b.items]});
      }
    });
    for(const b of blocks)for(const i of b.items)row[i].x=b.sum/b.w+shift[i];
  }
  for(let i=0;i<600;i++)(i%2?[...cells].reverse():cells).forEach(row=>place(row,i>200));
  for(const row of cells)for(const c of row)c.x=snap(c.x);
  return {ids,L,R,cells,cell,nets:[...nets.values()],hops,ranks:n,cross:Math.floor(best/8)};
}
const plant=(effort,side)=>sections.map(([,ids])=>tree(ids.split(' '),effort,side));
let trees=plant(.3);lap('trees');

// Inputs land side by side on the joint above a conclusion. Inputs from other topics take the outer places.
const OFFSETS={1:[0],2:[-24,24],3:[-36,0,36],4:[-60,-24,24,60],5:[-72,-36,0,36,72],6:[-96,-60,-24,24,60,96],7:[-108,-72,-36,0,36,72,108]};
const port=new Map();
function ports(where){
  for(const t of trees)for(const k of t.ids){
    const c=t.cell.get(k),list=byId.get(k).inputs.map(p=>{
      const l=t.L.find(l=>l.from===p&&l.to===k);
      return [p,l?t.hops.get(l).at(-1)[0].from.x-c.x:where?where(p)-where(k)>0?9e5:-9e5:9e5];
    }).sort((a,b)=>a[1]-b[1]);
    const at=OFFSETS[list.length]||[];
    // A line from straight above stays straight when it can.
    const spots=at.slice();
    if(list.length===1)spots[0]=Math.abs(list[0][1])<=96?list[0][1]:0;
    else list.forEach(([,dx],i)=>{if(Math.abs(dx-spots[i])<=24&&Math.abs(dx)<=108&&(i===0||dx-spots[i-1]>=24)&&(i===spots.length-1||spots[i+1]-dx>=24))spots[i]=dx});
    list.forEach(([p],i)=>port.set(p+'>'+k,spots[i]));
  }
}
function heights(t){
  const top=[TITLE];
  for(let r=0;r<t.ranks;r++){
    const list=t.nets.filter(n=>n.r===r);
    for(const n of list){
      n.src=n.from.x;n.dst=n.to.map(b=>b.lane?b.x:b.x+port.get(n.key.split('@')[0]+'>'+b.id));
      n.a=Math.min(n.src,...n.dst);n.b=Math.max(n.src,...n.dst);n.t=null;
    }
    const bent=list.filter(n=>n.a<n.b).sort((a,b)=>a.a-b.a);
    const inside=(x,n)=>x>=n.a&&x<=n.b;
    const cross=(p,q)=>{let s=0;for(const x of p.dst){if(inside(x,q))s++;if(x===q.src)s+=60}if(inside(q.src,p))s++;return s};
    for(let turn=0,better=true;better&&turn<60;turn++){
      better=false;
      for(let i=0;i<bent.length-1;i++)if(cross(bent[i+1],bent[i])<cross(bent[i],bent[i+1])){[bent[i],bent[i+1]]=[bent[i+1],bent[i]];better=true}
    }
    let tracks=0;
    bent.forEach((n,i)=>{n.t=0;for(let k=0;k<i;k++){const m=bent[k];if(n.a<=m.b+G&&m.a<=n.b+G)n.t=Math.max(n.t,m.t+1)}tracks=Math.max(tracks,n.t+1)});
    // Room above and below the local lines lets other lines pass.
    for(const n of bent)n.y=top[r]+H+36+n.t*TRACK;
    top[r+1]=top[r]+H+36+Math.max(0,tracks-1)*TRACK+36+BAR+G;
  }
  t.top=top;t.h=top[t.ranks-1]+H+PAD;
  const xs=t.cells.flat().map(c=>[c.x-(c.lane?0:W/2),c.x+(c.lane?0:W/2)]);
  t.left=Math.min(...xs.map(x=>x[0]))-PAD;t.w=Math.max(...xs.map(x=>x[1]))+PAD-t.left;
}
// Two lines may not run down the same column. Move one card a step aside where they would.
function fit(where){
  for(let i=0;i<30;i++){
    ports(where);trees.forEach(heights);
    const clash=trees.flatMap(t=>t.nets.flatMap(p=>t.nets.filter(q=>p!==q&&p.r===q.r&&p.t>q.t&&q.t!=null&&q.dst.includes(p.src))));
    if(!clash.length)return;
    clash.forEach(q=>q.from.x+=G);
  }
}
fit();

// 2. Arrange the topics in columns, so that connected topics are neighbours and the page fits a screen.
const across=[...reasons,...related].filter(l=>!near(l));
const COLS=Number(process.env.COLS||5);
const cols=[...Array(COLS)].map(()=>[]);
trees.forEach((t,i)=>cols[i%COLS].push(t));
function arrange(){
  const widths=cols.map(c=>Math.max(0,...c.map(t=>t.w))),tall=cols.map(c=>c.reduce((a,t)=>a+t.h+GUTTER,-GUTTER));
  const height=Math.max(...tall);let x=0;
  cols.forEach((c,i)=>{
    const room=c.length>1?Math.min(GUTTER,(height-tall[i])/(c.length-1)):0;let y=0;
    for(const t of c){t.X=snap(x+(widths[i]-t.w)/2);t.fx=snap(x);t.fw=snap(widths[i]);t.Y=snap(y);y+=t.h+GUTTER+room}
    x+=widths[i]+GUTTER;
  });
  return [x-GUTTER,height];
}
const spot=k=>{const t=trees[home.get(k)],c=t.cell.get(k);return [t.X-t.left+c.x,t.Y+t.top[c.r]+H/2]};
const ASPECT=1.75;
const turn=(ax,ay,bx,by,cx,cy)=>(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
const meet=([a,b,c,d],[e,f,g,h])=>turn(a,b,c,d,e,f)*turn(a,b,c,d,g,h)<0&&turn(e,f,g,h,a,b)*turn(e,f,g,h,c,d)<0;
const settleTopics=(rounds,hot)=>anneal(rounds,hot,()=>{
  const [w,h]=arrange();let s=0;
  const ends=[];
  for(const l of across){const [a,b]=spot(l.from),[c,d]=spot(l.to);ends.push([a,b,c,d]);s+=(Math.abs(a-c)+Math.abs(b-d)+(l.kind!=='relation'&&d<b?900:0))*(l.kind==='relation'?.5:1)}
  for(let i=0;i<ends.length;i++)for(let j=0;j<i;j++)if(meet(ends[i],ends[j]))s+=500;
  s+=Math.max(w,h*ASPECT)*14;
  // Reading starts at the top left.
  s+=(trees[0].X+trees[0].Y)*8;
  return s;
},()=>{
  const a=pick(cols),b=pick(cols);if(!a.length)return;
  const i=Math.floor(rnd()*a.length),olda=a.slice(),oldb=b.slice();
  if(rnd()<.5&&b.length){const j=Math.floor(rnd()*b.length),t=a[i];a[i]=b[j];b[j]=t}
  else{const [t]=a.splice(i,1);b.splice(Math.floor(rnd()*(b.length+1)),0,t)}
  return ()=>{a.length=b.length=0;a.push(...olda);if(a!==b)b.push(...oldb)};
});
settleTopics(60000,9000);arrange();
const side=new Map([...byId.keys()].map(k=>[k,0]));
for(const l of across)for(const [a,b] of [[l.from,l.to],[l.to,l.from]]){
  const from=trees[home.get(a)],to=trees[home.get(b)],d=to.X+to.w/2-from.X-from.w/2;
  side.set(a,side.get(a)+Math.max(-1,Math.min(1,d/600))*(l.kind==='relation'?.5:1));
}
const plan=cols.map(c=>c.map(t=>trees.indexOf(t)));
trees=plant(1,side);fit();
cols.forEach((c,i)=>{c.length=0;c.push(...plan[i].map(n=>trees[n]))});
settleTopics(20000,600);
arrange();fit(k=>spot(k)[0]);
const [pageW,pageH]=arrange();lap('arranged');

// 3. Draw the local lines on a grid that remembers what is where.
const M=20,nx=Math.ceil(pageW/G)+2*M,ny=Math.ceil(pageH/G)+2*M,size=nx*ny;
const across1=Array(size).fill(null),down1=Array(size).fill(null),blocked=new Uint8Array(size);
const at=(x,y)=>(Math.round(y/G)+M)*nx+Math.round(x/G)+M,xy=c=>[(c%nx-M)*G,(Math.floor(c/nx)-M)*G];
const nodes={};
for(const k of byId.keys())nodes[k]=spot(k);
const fill=(x1,y1,x2,y2,v=1)=>{for(let y=y1;y<=y2;y+=G)for(let x=x1;x<=x2;x+=G)blocked[at(x,y)]=v};
for(const n of propositions){
  const [x,y]=nodes[n.id];
  fill(x-W/2-G,y-H/2-G,x+W/2+G,y+H/2+G);
  if(n.inputs.length){
    const o=n.inputs.map(p=>port.get(p+'>'+n.id));
    fill(x+Math.min(-24,...o),y-H/2-BAR,x+Math.max(24,...o),y-H/2);
  }
}
trees.forEach((t,i)=>fill(t.fx,t.Y+24,t.fx+Math.min(t.fw,sections[i][0].length*34+PAD),t.Y+108));
const topicAt=new Int8Array(size).fill(-1);
trees.forEach((t,i)=>{for(let y=snap(t.Y);y<=t.Y+t.h;y+=G)for(let x=t.fx;x<=t.fx+t.fw;x+=G)topicAt[at(x,y)]=i});
const drawn=new Map();              // net -> list of {to,cells}
function mark(net,cells,on=true){
  for(let i=1;i<cells.length;i++){
    const flat=Math.abs(cells[i]-cells[i-1])===1,layer=flat?across1:down1;
    for(const c of [cells[i-1],cells[i]])if(on)layer[c]=net;else if(layer[c]===net)layer[c]=null;
  }
}
function walk(points){
  const cells=[];
  for(let i=0;i<points.length;i++){
    if(!i){cells.push(at(...points[0]));continue}
    const b=at(...points[i]);let c=cells.at(-1);if(b===c)continue;
    const step=Math.abs(b-c)<nx?Math.sign(b-c):Math.sign(b-c)*nx;
    while(c!==b){c+=step;cells.push(c)}
  }
  return cells;
}
for(const t of trees)for(const l of t.L){
  const X=t.X-t.left,pts=[[X+t.cell.get(l.from).x,t.Y+t.top[t.cell.get(l.from).r]+H]];
  for(const [net,b] of t.hops.get(l)){
    const x=X+(b.lane?b.x:b.x+port.get(l.from+'>'+b.id));
    if(net.t!=null)pts.push([pts.at(-1)[0],t.Y+net.y],[x,t.Y+net.y]);
    pts.push([x,t.Y+t.top[b.r]+(b.lane?H:-BAR)]);
  }
  const cells=walk(pts);
  if(!drawn.has(l.from))drawn.set(l.from,[]);
  drawn.get(l.from).push({l,cells});mark(l.from,cells);
}

// 4. Lines between topics, and related pairs, take the cheapest free path.
const DIR=[1,nx,-1,-nx];
const g=new Float32Array(size*4),from=new Int32Array(size*4),heapF=new Float32Array(size*16),heapK=new Int32Array(size*16);
function route(net,starts,goals,topics,reach=50){
  g.fill(Infinity);from.fill(-1);
  let n=0;
  const push=(f,k)=>{let i=n++;while(i){const p=(i-1)>>1;if(heapF[p]<=f)break;heapF[i]=heapF[p];heapK[i]=heapK[p];i=p}heapF[i]=f;heapK[i]=k};
  const pop=()=>{const f=heapF[--n],k=heapK[n];let i=0;for(;;){let m=2*i+1;if(m>=n)break;if(m+1<n&&heapF[m+1]<heapF[m])m++;if(heapF[m]>=f)break;heapF[i]=heapF[m];heapK[i]=heapK[m];i=m}heapF[i]=f;heapK[i]=k};
  const goal=new Map(goals.map(([c,d])=>[c,d]));
  const gx=goals.map(([c])=>c%nx),gy=goals.map(([c])=>Math.floor(c/nx));
  const x1=Math.min(...gx),x2=Math.max(...gx),y1=Math.min(...gy),y2=Math.max(...gy);
  const guess=c=>{const x=c%nx,y=Math.floor(c/nx);return Math.max(0,x1-x,x-x2)+Math.max(0,y1-y,y-y2)};
  const all=[...starts,...goals].map(([c])=>c),bx=all.map(c=>c%nx),by=all.map(c=>Math.floor(c/nx));
  const west=Math.max(1,Math.min(...bx)-reach),east=Math.min(nx-2,Math.max(...bx)+reach),north=Math.max(1,Math.min(...by)-reach),south=Math.min(ny-2,Math.max(...by)+reach);
  for(const [c,d,s=0] of starts)for(const q of d<0?[0,1,2,3]:[d]){const k=c*4+q;if(s<g[k]){g[k]=s;push(s+guess(c),k)}}
  while(n){
    const f=heapF[0],k=heapK[0],c=k>>2,d=k&3;pop();
    if(f>g[k]+guess(c)+.01)continue;
    if(goal.has(c)&&(goal.get(c)<0||goal.get(c)===d)&&from[k]>=0){
      const cells=[c];let q=k;while(from[q]>=0){q=from[q];if(cells.at(-1)!==q>>2)cells.push(q>>2)}
      return cells.reverse();
    }
    for(let e=0;e<4;e++){
      if((e+2)%4===d)continue;
      const turning=e!==d;
      if(turning&&from[k]>=0&&((across1[c]&&across1[c]!==net)||(down1[c]&&down1[c]!==net)))continue;
      const b=c+DIR[e];if(e===0&&b%nx>east||e===2&&b%nx<west||e===1&&b>=(south+1)*nx||e===3&&b<north*nx)continue;
      const end=goal.has(b)&&(goal.get(b)<0||goal.get(b)===e);
      if(blocked[b]&&!end)continue;
      const same=e%2?down1:across1,other=e%2?across1:down1,side=e%2?1:nx;
      if((same[b]&&same[b]!==net)||(same[c]&&same[c]!==net))continue;
      let s=1+(turning?7:0);
      // Keep out of topics that this line has nothing to do with.
      if(topicAt[b]>=0&&!topics.includes(topicAt[b]))s+=3;
      if(other[b]&&other[b]!==net)s+=CROSS;
      if((same[b+side]&&same[b+side]!==net)||(same[b-side]&&same[b-side]!==net))s+=1.2;
      if(same[b]===net)s=.15+(turning?3:0);
      const j=b*4+e;
      if(g[k]+s<g[j]-1e-4){g[j]=g[k]+s;from[j]=k;push(g[j]+guess(b),j)}
    }
  }
  return reach<400?route(net,starts,goals,topics,400):null;
}
// Lines from one statement share a trunk. Each branch keeps its full path from the source.
function connect(l){
  const list=drawn.get(l.from)||drawn.set(l.from,[]).get(l.from);
  const [x,y]=nodes[l.from],[u,v]=nodes[l.to];
  const edge=at(x,y+H/2),base=edge+2*nx,starts=[[base,1]],prefix=new Map();
  for(const {cells} of list)cells.forEach((c,i)=>{
    if(prefix.has(c)||i<3)return;
    const clear=(!across1[c]||across1[c]===l.from)&&(!down1[c]||down1[c]===l.from);
    if(clear&&!blocked[c]){prefix.set(c,cells.slice(0,i));starts.push([c,-1,3])}
  });
  // Inputs from other topics may take any free place on the joint.
  const spots=byId.get(l.to).inputs.filter(p=>home.get(p)!==home.get(l.to)).map(p=>port.get(p+'>'+l.to));
  const open=spots.map(d=>at(u+d,v-H/2-BAR)).filter(c=>!down1[c]);
  const path=route(l.from,starts,open.map(c=>[c,1]),[home.get(l.from),home.get(l.to)]);
  if(!path)throw Error('No room for '+l.from+' to '+l.to+'. Run again with another SEED.');
  const cells=[...(path[0]===base?[edge,edge+nx]:prefix.get(path[0])),...path];
  list.push({l,cells});mark(l.from,cells);
}
function sides(k){
  const [x,y]=nodes[k],out=[];
  for(const dy of [-60,-48,-36,-24,-12,0,12,24,36,48,60])out.push([at(x+W/2,y+dy),0],[at(x-W/2,y+dy),2]);
  for(const dx of [-132,-120,-108,-96,-84,-72,-60,60,72,84,96,108,120,132])out.push([at(x+dx,y+H/2),1]);
  for(const dx of [-132,132])out.push([at(x+dx,y-H/2),3]);
  return out;
}
function relate(l){
  const net='~'+l.from+' '+l.to;
  // Leave and arrive just outside the margin that keeps lines off the cards.
  const free=([c,d])=>[c,c+DIR[d],c+2*DIR[d]].every(q=>!across1[q]&&!down1[q])&&!blocked[c+2*DIR[d]];
  const a=sides(l.from).filter(free),b=sides(l.to).filter(free);
  const mid=route(net,a.map(([c,d])=>[c+2*DIR[d],d]),b.map(([c,d])=>[c+2*DIR[d],(d+2)%4]),[home.get(l.from),home.get(l.to)]);
  const path=mid&&[...a.filter(([c,d])=>c+2*DIR[d]===mid[0]).flatMap(([c,d])=>[c,c+DIR[d]]).slice(0,2),...mid,
    ...b.filter(([c,d])=>c+2*DIR[d]===mid.at(-1)).flatMap(([c,d])=>[c+DIR[d],c]).slice(0,2)];
  if(!path)throw Error('No room for '+net+'. Run again with another SEED.');
  drawn.set(net,[{l,cells:path}]);mark(net,path);
}
const reachOf=l=>{const [a,b]=nodes[l.from],[c,d]=nodes[l.to];return Math.abs(a-c)+Math.abs(b-d)};
const wide=across.filter(l=>l.kind!=='relation').sort((a,b)=>reachOf(a)-reachOf(b));
const pairs=[...related].sort((a,b)=>reachOf(a)-reachOf(b));
wide.forEach(connect);pairs.forEach(relate);lap('routed once');
// Take each up again now that the others are known.
for(let turn=0;turn<2;turn++){
  for(const k of new Set(wide.map(l=>l.from))){
    const list=drawn.get(k),mine=list.filter(r=>!near(r.l));
    list.forEach(r=>mark(k,r.cells,false));
    drawn.set(k,list.filter(r=>near(r.l)));
    drawn.get(k).forEach(r=>mark(k,r.cells));
    mine.map(r=>r.l).sort((a,b)=>reachOf(a)-reachOf(b)).forEach(connect);
  }
  for(const l of pairs){const net='~'+l.from+' '+l.to;mark(net,drawn.get(net)[0].cells,false);relate(l)}
}

// 5. Write the result.
const corners=cells=>{
  const p=cells.map(xy);
  return p.filter((q,i)=>!i||i===p.length-1||!((p[i-1][0]===q[0]&&q[0]===p[i+1][0])||(p[i-1][1]===q[1]&&q[1]===p[i+1][1])));
};
const out=[],dots=[];
for(const l of links){
  const net=l.kind==='relation'?'~'+l.from+' '+l.to:l.from;
  out.push([l.from,l.to,corners(drawn.get(net).find(r=>r.l===l).cells).flat()]);
}
for(const [net,list] of drawn)if(net[0]!=='~'){
  const next=new Map();
  for(const {cells} of list)cells.forEach((c,i)=>{if(!next.has(c))next.set(c,new Set());if(i)next.get(c).add(cells[i-1]);if(i<cells.length-1)next.get(c).add(cells[i+1])});
  for(const [c,s] of next)if(s.size>2)dots.push(xy(c));
}
let crossings=0,length=0;
for(let c=0;c<size;c++)if(across1[c]&&down1[c]&&across1[c]!==down1[c])crossings++;
for(const [,,p] of out)for(let i=2;i<p.length;i++)length+=Math.abs(p[i]-p[i-2]);
const areas=trees.map((t,i)=>[sections[i][0],t.fx,t.Y,t.fw,t.h]);
const rows=a=>a.map(x=>'  '+JSON.stringify(x)).join(',\n');
fs.writeFileSync(path.join(docs,'layout.js'),
`// Generated by layout.cjs from docs/system.js. Do not edit by hand.
// nodes: centre of each card. routes: from, to, corner points. dots: where a shared line divides.
// areas: topic, left, top, width, height.
const layout={
 card:[${W},${H}],joint:${BAR},
 areas:[
${rows(areas)}
 ],
 nodes:{
${Object.entries(nodes).map(([k,v])=>'  '+k+':['+v+']').join(',\n')}
 },
 routes:[
${rows(out)}
 ],
 dots:${JSON.stringify(dots)}
};
`);
console.log('Layout:',out.length,'lines,',crossings,'crossings,',trees.reduce((a,t)=>a+t.cross,0),'within topics,',
  Math.round(length/out.length),'average length,',pageW+' x '+Math.round(pageH));
