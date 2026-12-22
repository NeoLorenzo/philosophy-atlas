const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','');
const {claims,proofs,chapters,argumentsMap,formal}=vm.runInNewContext(
  ['arguments','chapters','map'].map(f=>read('docs/'+f+'.js')).join('\n')+
  ';({claims,proofs,chapters,argumentsMap,formal})');
const original=proofs.length-formal.pairs.length;
assert.equal(read('Atlas.lean'),formal.source,'Atlas.lean and the diagram differ');
const ids=new Set(claims.map(c=>c[0]));
assert.equal(ids.size,claims.length);
assert.deepEqual(new Set(chapters.flatMap(c=>c[4].split(' '))),ids);
assert.deepEqual(new Set(chapters.flatMap(c=>c[5].split(' ').map(Number))),
  new Set(Array.from({length:original},(_,i)=>i+1)));
assert.deepEqual(new Set(argumentsMap.flatMap(a=>a.refs)),ids);
assert.equal(new Set(argumentsMap.map(a=>a.id)).size,argumentsMap.length);
for(const a of argumentsMap){
  const done=new Set(),used=new Set();
  for(const n of a.nodes){
    assert(n.reason&&n.label&&n.formula&&!n.label.includes('?'));
    assert(!done.has(n.key));
    const r=a.rules.find(r=>r.out===n.key);
    assert.equal(!!r,['step','end'].includes(n.kind));
    if(r){
      assert(r.english&&r.term&&r.inputs.length);
      for(const p of r.inputs){
        assert(done.has(p)&&!used.has(p),a.id+' / '+p);
        used.add(p);
      }
    }
    done.add(n.key);
  }
  assert(a.related.every(i=>i>0&&i<=original));
  assert.equal(used.size,a.nodes.length-1);
  assert.equal(a.nodes.at(-1).kind,'end');
  assert.equal(a.rules.length,a.nodes.filter(n=>['step','end'].includes(n.kind)).length);
}
assert(argumentsMap[0].nodes.filter(n=>!['step','end'].includes(n.kind)).every(n=>n.test));
const declarations=new Map();
for(const f of fs.readdirSync('.').filter(x=>x.endsWith('.lean'))) {
  read(f).split('\n').forEach((line,i)=>{
    const m=line.match(/^theorem (\w+)/);
    if(m) declarations.set(f+'#L'+(i+1),m[1]);
  });
}
assert.equal(declarations.size,proofs.length);
for (const [title,body,src,key] of proofs) {
  assert(title&&body);
  assert.equal(declarations.get(src),key);
  declarations.delete(src);
}
console.log(argumentsMap.length+' arguments, '+argumentsMap.flatMap(a=>a.nodes).length+' nodes, '+argumentsMap.flatMap(a=>a.rules).length+' mapped steps, '+argumentsMap[0].nodes.filter(n=>n.test).length+' countermodels, '+proofs.length+' paired proofs, '+claims.length+' original records');

// The reconstruction is independent of proof generation.
const {propositions,byId,sequence,scope,uses,distinctions,captions,examples,statusNames,kinds} =
  vm.runInNewContext(read('docs/system.js')+';({propositions,byId,sequence,scope,uses,distinctions,captions,examples,statusNames,kinds})');
assert.equal(propositions.length,byId.size);
assert.deepEqual(new Set(propositions.flatMap(n=>n.refs)),ids);
assert.deepEqual(new Set(Object.keys(captions)),new Set(byId.keys()));
const reached=new Set();
for(const n of propositions){
  assert(/^[PDC][1-9]\d*$/.test(n.id));
  assert(n.text&&n.refs.length&&statusNames[n.status]&&captions[n.id]);
  assert(!n.text.includes('?'),n.id);
  assert(n.kind==='-'?!n.inputs.length:!!kinds[n.kind]&&n.inputs.length);
  assert.equal(new Set(n.inputs).size,n.inputs.length);
  if(n.id.startsWith('C'))assert(n.inputs.length);
  for(const id of n.inputs){
    assert(reached.has(id),n.id+' uses a missing or forward input '+id);
    assert(uses.get(id).includes(n.id));
  }
  for(const other of propositions.filter(m=>m.id!==n.id&&m.row===n.row)){
    assert(Math.abs(n.col-other.col)*326>282,n.id+' overlaps '+other.id);
  }
  reached.add(n.id);
}
const coverage=new Set();
for(const n of sequence){
  coverage.add(n.id);
  n.inputs.forEach(k=>coverage.add(k));
  if(scope[n.id])coverage.add(scope[n.id]);
}
assert.deepEqual(coverage,reached,'Guided reading must include every statement');
for(const [a,b,note] of distinctions)assert(byId.has(a)&&byId.has(b)&&note);
for(const [k,tests] of Object.entries(examples))assert(byId.has(k)&&tests.every(i=>i>0&&i<=proofs.length));
console.log('Reconstruction:',byId.size,'statements,',sequence.length,'reading steps,',propositions.reduce((a,n)=>a+n.inputs.length,0),'input references');

const tracks=vm.runInNewContext(read('docs/system.js')+';reconstructions');
assert.equal(tracks.length,45);
const indexed=new Set();
for(const [title,ids] of tracks){
  const chain=ids.split(' ');
  assert(title && chain.length===new Set(chain).size,title);
  for(const id of chain){assert(byId.has(id),title+' / '+id);indexed.add(id)}
  assert(chain.some(k=>byId.get(k).inputs.length),title);
}
for(const {id} of propositions){
  if(Number(id.slice(1))>({P:69,C:67,D:4})[id[0]])assert(indexed.has(id),id);
}
// A route indicates dependence in the diagram, including proposed steps.
function upstream(id,goal){
  return byId.get(id).inputs.some(i=>i===goal||upstream(i,goal));
}
for(const [out,needed] of [['C69','C20'],['C98','P88'],['C98','C20'],['C99','P94'],['C115','P104'],['C137','P121'],['C138','P122']]){
  assert(upstream(out,needed),out+' missing '+needed);
}
for(const [out,independent] of [['C17','C68'],['C94','P30'],['C94','P31'],['C84','C45'],['C63','C20']]){
  assert(!upstream(out,independent),out+' depends on '+independent);
}
console.log(tracks.length+' reconstruction groups checked');
