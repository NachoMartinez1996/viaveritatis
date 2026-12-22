import {createClient} from "./multiplayer.mjs";
export const PROFILE_KEYS=["vv-game-v2","vv-last-players-v1","vv-booklet-v1","vv-theme"];
export function keyFor(uid,key){return uid?"vv-profile:"+uid+":"+key:key;}
export function snapshot(storage,uid){
 return JSON.stringify(PROFILE_KEYS.map(k=>storage.getItem(keyFor(uid,k))));
}
export const EMPTY=JSON.stringify(PROFILE_KEYS.map(()=>null));
export function validatePayload(payload){
 if(typeof payload!=="string"||payload.length>850000)throw Error("Copia de nube incompatible.");
 const values=JSON.parse(payload);
 if(!Array.isArray(values)||values.length!==4||values.some(v=>v!==null&&typeof v!=="string"))throw Error("Formato de nube inválido.");
 if(values[0]!==null){
  const g=JSON.parse(values[0]);
  if(!g||!["order","pre","rolling","answer","result","win","exhausted","ready","judge"].includes(g.phase)||!Array.isArray(g.players)||g.players.length<2||g.players.length>6||!Array.isArray(g.order)||!Array.isArray(g.used)||!Array.isArray(g.deck)||!Array.isArray(g.log)||!g.players.every((p,i)=>p.id===i&&typeof p.name==="string"&&Array.isArray(p.jokers)&&Array.isArray(p.held)))throw Error("Partida de nube incompatible.");
 }
 if(values[1]!==null){const p=JSON.parse(values[1]);if(!Array.isArray(p)||p.length<2||p.length>6||!p.every(x=>x&&typeof x.name==="string"))throw Error("Jugadores incompatibles.")}
 if(values[2]!==null){const b=JSON.parse(values[2]);if(!b||!Array.isArray(b.used))throw Error("Cuadernillo incompatible.")}
 if(values[3]!==null&&!["system","light","dark"].includes(values[3]))throw Error("Tema incompatible.");
 return values;
}
export function applyPayload(storage,uid,payload){
 const values=validatePayload(payload);
 for(let i=0;i<PROFILE_KEYS.length;i++){const key=keyFor(uid,PROFILE_KEYS[i]);if(values[i]===null)storage.removeItem(key);else storage.setItem(key,values[i]);}
}
export function reconcile(local,base,remote,choice=null){
 validatePayload(local);if(remote!==null)validatePayload(remote);
 if(remote===local)return {action:"same",payload:local};
 if(choice==="local"||remote===null||remote===base)return {action:"upload",payload:local};
 if(choice==="remote"||local===base||(base===null&&local===EMPTY))return {action:"download",payload:remote};
 return {action:"conflict"};
}
export function initCloud(){
 const $=id=>document.getElementById(id), status=$("cloudStatus"), panel=$("cloudPanel");
 if(!status||!panel)return;
 const client=createClient(), uid=globalThis.vvProfileUid;
 const meta=keyFor(uid,"cloud-base"), backup=keyFor(uid,"cloud-conflict"), confirmedKey=keyFor(uid,"cloud-confirmed");
 let busy=false, conflict=false, lastConfirmed=null,lastAttempt=0,lastSeen=null, account=null, conflictRemote=null;
 const say=s=>{status.textContent=s;$("cloudSummary").textContent=(uid?"Cuenta y nube":"Iniciar sesión con Google")+" · "+s;};
 const showConflict=flag=>{conflict=flag;$("cloudUseLocal").hidden=$("cloudUseRemote").hidden=!flag;};
 function lastSyncText(){const at=localStorage.getItem(confirmedKey);return at?" Última confirmación: "+new Date(at).toLocaleString("es-AR")+".":"";}
 function refresh(){
  $("cloudLogin").hidden=!!uid;$("cloudMigrateLabel").hidden=!!uid;$("cloudLogout").hidden=!uid;$("cloudSync").hidden=!uid;
  $("cloudBackup").hidden=!uid||!localStorage.getItem(backup);
 }
 async function sync(choice=null){
  if(!uid||busy)return;
  if(conflict&&!choice)return;
  if(localStorage.getItem("vv-account-uid")!==uid){say("El perfil cambió en otra pestaña. Recargá la aplicación.");return;}
  if(!navigator.onLine){say("Sin conexión. Los cambios quedan en este dispositivo."+lastSyncText());return;}
  busy=true;lastAttempt=Date.now();say("Comprobando la copia en la nube…");
  try{
   account=await client.account();
   if(!account||account.uid!==uid){say("No se recuperó la cuenta de este perfil. Volvé al modo invitado e iniciá sesión con la cuenta original.");return;}
   const local=snapshot(localStorage,uid),base=localStorage.getItem(meta);
   const result=await client.syncProfile(uid,remote=>{
    if(choice&&remote!==conflictRemote)return {action:"conflict"};
    if(choice==="local"&&remote!==null&&remote!==local)localStorage.setItem(backup,remote);
    return reconcile(local,base,remote,choice);
   });
   if(result.action==="conflict"){conflictRemote=result.remote;showConflict(true);say("Hay cambios distintos en este dispositivo y la nube. Elegí cuál conservar como copia activa.");return;}
   if(result.action==="download"){
    if(snapshot(localStorage,uid)!==local){conflictRemote=result.remote;showConflict(true);say("Se modificaron los datos durante la descarga. Elegí la copia que querés conservar.");return;}
    if(local!==EMPTY&&local!==result.payload)localStorage.setItem(backup,local);
    applyPayload(localStorage,uid,result.payload);localStorage.setItem(meta,result.payload);localStorage.setItem(confirmedKey,new Date().toISOString());location.reload();return;
   }
   
   localStorage.setItem(meta,result.payload);lastSeen=result.payload;lastConfirmed=new Date();localStorage.setItem(confirmedKey,lastConfirmed.toISOString());
   showConflict(false);refresh();
   say((account.persistenceLimited?"Sesión limitada. ":"")+"Cuenta: "+account.name+" · "+(snapshot(localStorage,uid)===lastSeen?"Sincronizado "+lastConfirmed.toLocaleTimeString("es-AR"):"Cambios locales pendientes."));
  }catch(e){say("No se confirmó la sincronización. Se conserva la copia local. "+(e.message||"Reintentá."));}
  finally{busy=false;}
 }
 $("cloudLogin").onclick=async()=>{
  if(busy)return;busy=true;say("Abriendo Google…");
  try{
   const a=await client.account(true);if(!a){say("No se completó el ingreso.");return;}
   if($("cloudMigrate").checked&&snapshot(localStorage,a.uid)===EMPTY)applyPayload(localStorage,a.uid,snapshot(localStorage,null));
   localStorage.setItem("vv-account-uid",a.uid);location.reload();
  }catch(e){say("No se pudo iniciar sesión: "+e.message);}
  finally{busy=false;}
 };
 $("cloudLogout").onclick=async()=>{
  if(busy)return;busy=true;
  try{if(!navigator.onLine)throw Error("Conectate para cerrar sesión con seguridad.");await client.logout();localStorage.removeItem("vv-account-uid");location.reload();}
  catch(e){say("No se cerró la sesión: "+e.message);}finally{busy=false;}
 };
 $("cloudSync").onclick=()=>sync();
 $("cloudUseLocal").onclick=()=>sync("local");
 $("cloudUseRemote").onclick=()=>sync("remote");
 $("cloudBackup").onclick=()=>{
  const data=localStorage.getItem(backup);if(!data)return;
  const url=URL.createObjectURL(new Blob([JSON.stringify({format:"via-veritatis-profile-conflict",version:1,data:JSON.parse(data)},null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="ViaVeritatis-copia-conflicto.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
 };
 refresh();
 if(uid){
  sync();
  window.addEventListener("online",()=>sync());
  window.addEventListener("offline",()=>say("Sin conexión. Los cambios quedan en este dispositivo."+lastSyncText()));
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")sync();});
  setInterval(()=>{if(!busy&&!conflict&&navigator.onLine&&((snapshot(localStorage,uid)!==lastSeen&&Date.now()-lastAttempt>15000)||Date.now()-lastAttempt>60000))sync();},5000);
 }else{
  say("Modo invitado · los datos se guardan en este dispositivo.");
  // Recuperar Auth sin ventanas ni cambio de perfil implícito.
  const recover=()=>{if(!busy&&navigator.onLine)client.account().then(a=>{if(a&&!busy)say("Sesión Google recuperada. Elegí entrar para activar tu perfil personal.");}).catch(()=>{});};
  recover();window.addEventListener("online",recover);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")recover();});
 }
}
