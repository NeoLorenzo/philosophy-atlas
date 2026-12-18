const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
const {claims,proofs,chapters}=vm.runInNewContext(read('docs/arguments.js')+read('docs/chapters.js')+';({claims,proofs,chapters})');
for (const [items,idx,key] of [[claims,4,c=>c[0]],[proofs,5,(_,i)=>String(i+1)]]) {
  const keys=new Set(items.map(key));
  assert.equal(keys.size,items.length);
  assert.deepEqual(new Set(chapters.flatMap(c=>c[idx].split(' '))),keys);
}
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
console.log(chapters.length+' chapters, '+claims.length+' claims, '+proofs.length+' paired proofs');
const {propositions,links}=vm.runInNewContext(read('docs/map.js')+';({propositions,links})');
const mapped=new Set(propositions.map(([id])=>id));
assert.equal(mapped.size,propositions.length);
assert.deepEqual(mapped,new Set(claims.map(c=>c[0])));
for(const id of mapped){
  assert(claims.some(c=>c[0]===id));
  assert(links.some(([a,b])=>a===id||b===id));
}
for(const [a,b,type,why,n] of links){
  assert(mapped.has(a)&&mapped.has(b)&&a!==b);
  assert(['support','gap','test'].includes(type)&&why&&(n===undefined||proofs[n-1]));
}
console.log(propositions.length+' mapped claims, '+links.length+' explained links');
const reached=new Set(['K1']);
for(const _ of mapped){
  for(const [a,b] of links)if(reached.has(a)||reached.has(b)){reached.add(a);reached.add(b)}
}
assert.deepEqual(reached,mapped,'All claims must be reachable on one canvas');
assert.equal(new Set(links.map(([a,b])=>a+'-'+b)).size,links.length);
