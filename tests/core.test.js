// Spuštění: node --test tests/core.test.js
const test=require('node:test'),assert=require('node:assert'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../js/core.js'),'utf8');
const g=vm.runInNewContext(src+';({RC,CR,SL,fresh,openCrate,fuse,best,makeRace,step,order,afterRace})');

test('každý závod dojede všech 16 závodníků',()=>{
 g.RC.forEach((_,i)=>{const r=g.makeRace(g.fresh(),i);let n=0;
  while(r.A.some(a=>a.ph<5)&&n++<20000)g.step(r,r.est/1000);
  assert.equal(r.A.length,16);
  for(const a of r.A){assert.equal(a.ph,5,g.RC[i].n+': '+a.n+' nedojel');assert.ok(Number.isFinite(a.t)&&a.t>0)}});
});
test('bedna dá správný počet karet a ubude',()=>{
 g.CR.forEach((c,t)=>{const S=g.fresh();S.cr[t]=1;assert.equal(g.openCrate(S,t).length,c.k);assert.equal(S.cr[t],0)});
});
test('tři stejné kusy se sloučí do vzácnějšího',()=>{
 const S=g.fresh();S.inv.frame[0]=3;assert.equal(g.fuse(S,'frame',0),1);assert.equal(S.inv.frame[0],0);assert.equal(g.best(S,'frame'),1);
});
test('po pátém závodě začne nová sezona',()=>{
 const S=g.fresh();S.ri=4;g.afterRace(S,g.makeRace(S,4),1,1000);assert.equal(S.season,2);assert.equal(S.ri,0);
});
