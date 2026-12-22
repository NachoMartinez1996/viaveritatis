const assert=require("node:assert/strict");
(async()=>{
 const {snapshot,applyPayload,reconcile,EMPTY,keyFor,validatePayload}=await import("../cloud.mjs");
 const m=new Map(),storage={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
 const theme=t=>JSON.stringify([null,null,null,t]);
 assert.equal(snapshot(storage,null),EMPTY);
 storage.setItem("vv-theme","dark");
 applyPayload(storage,"a",snapshot(storage,null));
 assert.equal(snapshot(storage,"a"),theme("dark"));
 assert.equal(snapshot(storage,"b"),EMPTY);
 applyPayload(storage,"a",theme("light"));
 assert.equal(snapshot(storage,null),theme("dark"));
 assert.equal(storage.getItem(keyFor("a","vv-theme")),"light");
 const l=theme("light"),d=theme("dark"),s=theme("system");
 for(const [local,base,remote,choice,action] of [[l,null,null,null,"upload"],[EMPTY,null,l,null,"download"],[l,l,l,null,"same"],[l,d,d,null,"upload"],[d,d,l,null,"download"],[l,d,s,null,"conflict"],[l,null,s,null,"conflict"],[l,d,s,"remote","download"],[l,d,s,"local","upload"]]){
  assert.equal(reconcile(local,base,remote,choice).action,action);
 }
 assert.throws(()=>applyPayload(storage,"a",JSON.stringify([null,null,null,"invalid"])));
 assert.equal(snapshot(storage,"a"),l);
 assert.throws(()=>validatePayload('["secret"]'));
 console.log("Nube: perfiles independientes, migración sin borrar invitado, restauración, conflictos, validación y reconciliación.");
})().catch(e=>{console.error(e);process.exitCode=1;});
