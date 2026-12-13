const $=id=>document.getElementById(id); const root=document.documentElement;
let theme=localStorage.getItem("vv-theme")||"system"; const themes=["system","light","dark"];function setTheme(){if(theme==="system")delete root.dataset.theme;else root.dataset.theme=theme;$("theme").textContent="Tema: "+({system:"sistema",light:"claro",dark:"oscuro"}[theme]);}setTheme();$("theme").onclick=()=>{theme=themes[(themes.indexOf(theme)+1)%3];localStorage.setItem("vv-theme",theme);setTheme();};
const modes=["standalone","minimal-ui","window-controls-overlay"].map(m=>matchMedia("(display-mode: "+m+")"));let promptEvent=null,installed=false;const standalone=()=>navigator.standalone===true||modes.some(m=>m.matches);function installVisibility(){$("install").hidden=standalone()||installed;}installVisibility();modes.forEach(m=>m.addEventListener?.("change",installVisibility));window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();promptEvent=e;installVisibility();});window.addEventListener("appinstalled",()=>{installed=true;promptEvent=null;installVisibility();});$("installButton").onclick=async()=>{if(!promptEvent){$("installHelp").hidden=!$("installHelp").hidden;return;}try{await promptEvent.prompt();const result=await promptEvent.userChoice;if(result.outcome==="accepted"){installed=true;installVisibility();}}finally{promptEvent=null;}};
function optionalImage(img){const fail=()=>{img.hidden=true;if(img.classList.contains("board")&&$("boardNote"))$("boardNote").hidden=false;};img.addEventListener("error",fail);if(img.complete&&!img.naturalWidth)fail();}document.querySelectorAll("[data-optional]").forEach(optionalImage);


const shareURL="https://nachomartinez1996.github.io/viaveritatis/",shareText="¿Te animás a recorrer el camino del Valle al Cielo? Jugá a Via Veritatis y descubrí más sobre Jesús y nuestra fe.",shareDialog=$("shareDialog"),shareLink=$("shareLink"),shareStatus=$("shareStatus"),shareManual=$("shareManual");
$("shareOpen").onclick=()=>{shareStatus.textContent="";shareManual.hidden=true;if(!shareDialog.open)shareDialog.showModal()};
$("shareClose").onclick=()=>shareDialog.close();
async function copyShare(value){
  shareManual.hidden=true;let copied=false;
  try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(value);copied=true}catch{
    shareManual.value=value;shareManual.hidden=false;shareManual.focus();shareManual.select();
    try{copied=document.execCommand("copy")}catch{}
    if(copied)shareManual.hidden=true;
  }
  shareStatus.textContent=copied?(value===shareURL?"Enlace copiado.":"Mensaje y enlace copiados."):"No se pudo copiar automáticamente. El texto quedó seleccionado para copiarlo.";
}
$("shareCopy").onclick=()=>copyShare(shareURL);
$("shareNative").onclick=async()=>{if(typeof navigator.share!=="function"){await copyShare(shareText+"\n"+shareURL);return}try{await navigator.share({title:"Via Veritatis",text:shareText,url:shareURL});shareStatus.textContent="Enlace compartido."}catch(e){if(e.name!=="AbortError")await copyShare(shareText+"\n"+shareURL)}};
shareLink.onclick=()=>shareLink.select();

const updateButton=$("update"),updateStatus=$("updateStatus");
const updateMessage=message=>{updateStatus.textContent=message};
let reg=null,checking=false,applying=false,reloading=false,hadController=!!navigator.serviceWorker?.controller;
function refreshUpdateButton(){
  updateButton.hidden=false;updateButton.disabled=checking||applying;
  updateButton.textContent=applying?"Actualizando…":checking?"Buscando…":reg?.waiting?"Actualizar":"Buscar actualización";
}
function observeWorker(worker){
  if(!worker)return;
  const changed=()=>{refreshUpdateButton();if(worker.state==="installed"&&reg?.waiting&&!applying)updateMessage("Hay una versión nueva disponible. Tocá Actualizar.");if(worker.state==="redundant"&&!applying)updateMessage("No se pudo preparar la actualización. Podés intentarlo nuevamente.")};
  worker.addEventListener("statechange",changed);changed();
}
function waitForInstall(worker){return new Promise(resolve=>{
  if(!worker||["installed","activated","redundant"].includes(worker.state)){resolve(worker?.state);return}
  let timer;const finish=()=>{clearTimeout(timer);worker.removeEventListener("statechange",changed);resolve(worker.state)};
  const changed=()=>{if(["installed","activated","redundant"].includes(worker.state))finish()};
  worker.addEventListener("statechange",changed);timer=setTimeout(finish,30000);changed();
})}
function activateUpdate(){
  if(!reg?.waiting)return false;
  applying=true;refreshUpdateButton();updateMessage("Preparando la nueva versión. Tu partida y preferencias se conservan.");
  reg.waiting.postMessage("SKIP_WAITING");
  setTimeout(()=>{if(applying&&!reloading){applying=false;refreshUpdateButton();updateMessage("La actualización aún no se activó. Podés volver a intentarlo.")}},30000);
  return true;
}
async function checkUpdate(manual=false){
  if(checking||applying)return;
  if(!reg){if(manual)updateMessage("La actualización todavía no está disponible. Volvé a intentarlo.");return}
  if(reg.waiting){refreshUpdateButton();if(manual)activateUpdate();else updateMessage("Hay una versión nueva disponible. Tocá Actualizar.");return}
  if(navigator.onLine===false){if(manual)updateMessage("Estás sin conexión. Podés seguir jugando y actualizar cuando vuelvas a conectarte.");return}
  checking=true;refreshUpdateButton();if(manual)updateMessage("Buscando una nueva versión…");
  try{
    await reg.update();const installing=reg.installing;const state=installing?await waitForInstall(installing):null;
    if(reg.waiting){if(manual)activateUpdate();else updateMessage("Hay una versión nueva disponible. Tocá Actualizar.")}
    else if(manual)updateMessage(state==="redundant"?"No se pudo descargar la nueva versión. La actual sigue disponible.":state==="installing"?"La descarga continúa. Te avisaremos cuando esté lista.":"No se encontró una versión más nueva por el momento.");
  }catch{if(manual)updateMessage("No se pudo comprobar la actualización. Revisá tu conexión y volvé a intentarlo.")}
  finally{checking=false;refreshUpdateButton()}
}
updateButton.onclick=()=>checkUpdate(true);refreshUpdateButton();
if("serviceWorker" in navigator){
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    const shouldReload=hadController||applying;hadController=!!navigator.serviceWorker.controller;
    if(shouldReload&&!reloading){reloading=true;location.reload()}
  });
  try{
    reg=await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"});
    observeWorker(reg.installing);reg.addEventListener("updatefound",()=>observeWorker(reg.installing));
    refreshUpdateButton();if(reg.waiting)updateMessage("Hay una versión nueva disponible. Tocá Actualizar.");
    const automatic=()=>{if(document.visibilityState!=="hidden")checkUpdate()};
    window.addEventListener("focus",automatic);window.addEventListener("pageshow",automatic);window.addEventListener("online",automatic);
    document.addEventListener("visibilitychange",automatic);setInterval(automatic,60000);automatic();
    navigator.serviceWorker.ready.then(()=>{$("offline").textContent="Juego e ilustraciones disponibles sin conexión."});
  }catch{$("offline").textContent="No se pudo preparar el uso sin conexión.";updateMessage("No se pudo iniciar el sistema de actualización.")}
}else{updateButton.disabled=true;updateMessage("Este navegador no permite actualizar la aplicación instalada.")}
