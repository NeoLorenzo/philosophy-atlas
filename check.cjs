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
