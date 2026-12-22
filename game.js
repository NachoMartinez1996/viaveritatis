const profileKey=key=>typeof vvKey==="function"?vvKey(key):key;
const $=id=>document.getElementById(id), host=$("game"), KEY=profileKey("vv-game-v2");
const ONLINE_KEY=profileKey("vv-game-online-v1"), ROOM_KEY=profileKey("vv-online-room-v1"), PENDING_KEY=profileKey("vv-online-pending-v1"), CONFLICT_KEY=profileKey("vv-online-conflict-v1");
let mpClient=null, mpMayExpireAnswer=()=>false, mp={
 roomCode:null, uid:null, hostUid:null, mode:"realtime", phase:null, revision:0,
 players:[], busy:false, saving:false, savingSerialized:null, lastCloudGame:null,
 applying:false, syncError:false, pendingSerialized:null, queuedRoom:null, statusText:"", conflict:false
};
const colors=["#ffffff","#e74b4b","#55b46a","#9471dc","#f2a0c2","#79bcff"], colorNames=["Blanco","Rojo","Verde","Morado","Rosa","Azul"], special=[5,11,17], die=()=>1+Math.floor(Math.random()*6), shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let Q,C,J,S=null;const findQ=id=>Q.find(q=>q.id===id), card=id=>C.find(c=>c.id===id), joker=id=>J.find(j=>j.id===id), active=()=>S.players[S.order[S.index]], respondent=()=>S.players[S.responder], allowed=()=>J.map(j=>j.id), stock=id=>6-S.players.reduce((n,p)=>n+p.jokers.filter(j=>j===id).length,0);
function node(tag,text,cls){let e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
const validColor=i=>Number.isInteger(i)&&i>=0&&i<colors.length;
function playerColorIndex(p){return validColor(p.colorIndex)?p.colorIndex:p.id}
function playerColor(p){return colors[playerColorIndex(p)]}
function normalizeColors(saved,count){const result=Array(count).fill(null),used=new Set();for(let i=0;i<count;i++){let color=saved[i];if(validColor(color)&&!used.has(color)){result[i]=color;used.add(color)}}for(let i=0;i<count;i++){if(result[i]!==null)continue;let color=!used.has(i)?i:colors.findIndex((_,j)=>!used.has(j));result[i]=color;used.add(color)}return result}
function chooseColor(current,player,color){if(!validColor(color)||player<0||player>=current.length||current.some((c,i)=>i!==player&&c===color))return null;return current.map((c,i)=>i===player?color:c)}
function swapColors(current,a,b){if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=current.length||b>=current.length||a===b)return null;let next=[...current];[next[a],next[b]]=[next[b],next[a]];return next}
function add(parent,tag,text,cls){const e=node(tag,text,cls);parent.append(e);return e}
function currentActorId(){
 if(!S)return -1;
 if(S.phase==="order")return Number.isInteger(S.starter)?S.starter:-1;
 const task=pending();
 if(task&&Number.isInteger(task.player))return task.player;
 if(S.phase==="answer")return Number.isInteger(S.responder)?S.responder:-1;
 if(S.phase==="win"||S.phase==="exhausted")return S.players.findIndex(p=>p.uid===mp.hostUid);
 return active()?.id??-1;
}
function mayAct(){
 if(!mp.roomCode)return true;
 if(!mp.uid||mp.busy||mp.syncError||typeof navigator!=="undefined"&&navigator.onLine===false)return false;
 if(mpMayExpireAnswer({mode:mp.mode,phase:S?.phase,deadline:S?.deadline,now:Date.now(),responderUid:S?.players?.[S.responder]?.uid,uid:mp.uid}))return true;
 const id=currentActorId();
 return id>=0&&S?.players?.[id]?.uid===mp.uid;
}
function btn(parent,label,fn,primary=false,disabled=false){const b=add(parent,"button",label,primary?"primary":"");b.type="button";b.disabled=disabled||!mayAct();b.onclick=()=>{if(!mayAct())return;fn();persist();render()};return b}
function actions(p=host){return add(p,"div",undefined,"actions")}
function note(t){S.log.unshift(t);S.log=S.log.slice(0,20)}
const SETUP_KEY=profileKey("vv-last-players-v1");
function rememberPlayers(players){try{localStorage.setItem(SETUP_KEY,JSON.stringify(players.map(p=>({name:p.name,colorIndex:playerColorIndex(p)}))))}catch{}}
function loadPlayers(){try{const saved=JSON.parse(localStorage.getItem(SETUP_KEY));if(Array.isArray(saved)&&saved.length>=2&&saved.length<=6&&saved.every(p=>p&&typeof p.name==="string"))return saved.map(p=>({name:p.name.slice(0,35),colorIndex:p.colorIndex}))}catch{}return []}
function saveLocalState(){
 try{
  if(S)localStorage.setItem(mp.roomCode?ONLINE_KEY:KEY,JSON.stringify(S));
  else if(!mp.roomCode)localStorage.removeItem(KEY);
  if(S&&!mp.roomCode)rememberPlayers(S.players);
 }catch{setOnlineStatus("No se pudo guardar la copia local. Revisá el espacio disponible del navegador.");}
}
function persist(){
 saveLocalState();
 if(mp.roomCode&&!mp.applying&&mp.phase==="playing"&&S)saveOnlineGame();
}
const pending=()=>S?.pending?.[0];
function queue(task,front=false){S.pending??=[];if(front)S.pending.unshift(task);else S.pending.push(task)}
function ask(kind,title,items,fields={},optional=false){if(!items.length)return false;queue({kind,title,items,optional,...fields},true);return true}
function freezeClock(){if(S.phase!=="answer"||!Number.isFinite(S.deadline))return null;let left=Math.max(0,S.deadline-Date.now());S.deadline=null;return left}
function resumeClock(left){if(left!==null&&left!==undefined&&S.phase==="answer")S.deadline=Date.now()+left}
// The illustration is the visible card; the equivalent rule remains accessible.
function cardArt(parent,c,cls="card-face"){const img=add(parent,"img",undefined,cls);const description=c.title+". "+c.text;img.alt=description;const fallback=add(parent,"p",description,"card-fallback");fallback.hidden=true;function failed(){img.hidden=true;fallback.hidden=false}img.onerror=failed;img.src=c.image;if(img.complete&&!img.naturalWidth)failed();return img}
function renderPending(){const d=$("gameDialog");if(!d)return;const task=pending();if(!task){lastTaskKey="";if(d.open)d.close();return}const taskKey=JSON.stringify(task),newTask=lastTaskKey!==taskKey;lastTaskKey=taskKey;d.replaceChildren();const title=add(d,"h2",task.title||"Tarjeta de la Providencia");title.id="dialogTitle";if(task.cardId){add(d,"p","Tarjeta de la Providencia","turn-kicker");const c=card(task.cardId);cardArt(d,c,"dialog-card-image")}if(task.detail)add(d,"p",task.detail);const options=add(d,"div",undefined,"dialog-options");for(const item of task.items||[{label:"Continuar",value:true}])btn(options,item.label,()=>resolvePending(item.value),true);if(task.optional)btn(options,task.kind==="abandon"?"Seguir jugando":"Cancelar",()=>resolvePending(null));d.oncancel=e=>{e.preventDefault();if(pending()?.optional){resolvePending(null);persist();render()}};if(!d.open)d.showModal();if(newTask){d.scrollTop=0;animateVisual(d.querySelector?.(".dialog-card-image")||d,[{opacity:.3,transform:"translateY(10px) scale(.97)"},{opacity:1,transform:"translateY(0) scale(1)"}],{duration:300,easing:"ease-out"})}}
function resolvePending(value){const task=pending();if(!task)return false;if(value===null&&!task.optional)return false;if(value!==null&&task.items&&!task.items.some(x=>x.value===value))return false;S.pending.shift();const p=S.players[task.player];switch(task.kind){case "card":resolveCard(p,task.cardId,task.depth);break;case "asombroAdvance":applyAsombro(p);break;case "discern":resolveDiscern(p,task.die);break;case "reward":if(value!==null)receive(p,value);else note(p.name+" renuncia a la recompensa.");break;case "giveTarget":{chooseDonation(p,S.players[value]);break}case "giveJoker":{let target=S.players[task.target],id=p.jokers[value];if(id&&countJoker(target,id)<MAX_PER_TYPE){target.jokers.push(p.jokers.splice(value,1)[0]);p.extra++;note(p.name+" cede "+joker(id).title+" a "+target.name+" y gana un turno extra.")}break}case "stealTarget":{let target=S.players[value];ask("stealJoker",p.name+", elegí un comodín de "+target.name,target.jokers.map((j,i)=>({label:joker(j).title,value:i})).filter(x=>countJoker(p,target.jokers[x.value])<MAX_PER_TYPE),{player:p.id,target:target.id});break}case "stealJoker":{let target=S.players[task.target],id=target.jokers[value];if(id&&countJoker(p,id)<MAX_PER_TYPE){p.jokers.push(target.jokers.splice(value,1)[0]);note(p.name+" toma "+joker(id).title+" de "+target.name)}break}case "pass":resumeClock(task.left);if(value!==null&&useJoker(p,"pasa-respuesta")){S.passFrom=p.id;S.responder=value;S.passed=true;S.deadline=Date.now()+Math.max(0,task.left??60000*(1+(S.extraMinutes||0)))}break;case "abandon":if(value===true){if(mp.roomCode){leaveOnlineSession();return true}S=null;return true}resumeClock(task.left);break;}return true}
function askAbandon(){const online=!!mp.roomCode;queue({kind:"abandon",title:online?"¿Salir de la partida online?":"¿Abandonar la partida?",detail:online?"La partida quedará guardada para los demás participantes. Guardá el código para volver a entrar.":"Se perderá el progreso de esta partida.",items:[{label:online?"Salir y conservar la partida":"Abandonar partida",value:true}],optional:true,left:freezeClock()},true)}
const MAX_PER_TYPE=2;const countJoker=(p,id)=>p.jokers.filter(j=>j===id).length;const initialJokers=()=>shuffle(allowed());
function receive(p,id){if(!id||!allowed().includes(id)||stock(id)<1){note(p.name+": comodín no disponible.");return false}if(countJoker(p,id)>=MAX_PER_TYPE){note(p.name+" ya tiene dos copias de "+joker(id).title);return false}p.jokers.push(id);note(p.name+" recibe "+joker(id).title);return true}
function notice(title,detail){queue({kind:"notice",title,detail,items:[{label:"Continuar",value:true}]},true)}
function selectJoker(p,reason="Ganaste un comodín a elección."){let opts=allowed().filter(id=>stock(id)>0&&countJoker(p,id)<MAX_PER_TYPE).map(id=>({label:joker(id).title,value:id}));if(!opts.length){note(p.name+" no tiene comodines disponibles que pueda incorporar.");notice(p.name+" · Recompensa de comodín",reason+" No hay comodines que puedas incorporar: la reserva está agotada o ya tenés dos copias de los tipos disponibles.");return false}return ask("reward",p.name+", elegí un comodín",opts,{player:p.id,detail:reason},false)}
function rewardJoker(p,id){if(countJoker(p,id)<MAX_PER_TYPE&&stock(id)>0){const ok=receive(p,id);if(ok)notice(p.name+" · Comodín recibido","Recibiste "+joker(id).title+".");return ok}note(p.name+" no puede incorporar "+joker(id).title+"; puede elegir otro tipo disponible.");return selectJoker(p,"No podés incorporar "+joker(id).title+" porque no quedan copias en la reserva o ya tenés dos. Podés elegir otro tipo disponible.")}
function isProvidenceEnabled(id){return !!card(id)&&card(id).enabled!==false}
function initialProvidenceDeck(){return shuffle(C.filter(c=>isProvidenceEnabled(c.id)).map(c=>c.id))}
function release(p,id){let i=p.held.indexOf(id);if(i>=0){p.held.splice(i,1);if(isProvidenceEnabled(id))S.deck.push(id)}}
function protect(p){if(!p.held.includes("gracia"))return false;release(p,"gracia");note(p.name+" utiliza Gracia que Sostiene.");return true}
function move(p,n,fromCard=false,depth=0){if(!n||p.pos===22)return;if(n<0&&fromCard&&protect(p))return;let before=p.pos;p.pos=Math.max(0,Math.min(22,p.pos+n));if(p.pos===before)return;note(p.name+": "+before+" → "+p.pos);if(p.pos===22){if(!S.winners.includes(p.id))S.winners.push(p.id);note(p.name+" llegó al Cielo.");return}if(special.includes(p.pos)&&depth<16)draw(p,depth+1)}
// Migrate a saved deck once; never duplicate a reserved or pending card.
function restoreAsombroToDeck(){if(S.asombroReactivated)return;S.asombroReactivated=true;if(isProvidenceEnabled("asombro")&&!S.deck.includes("asombro")&&!S.players.some(p=>p.held.includes("asombro"))&&!S.pending?.some(t=>t.cardId==="asombro"))S.deck.push("asombro")}
function draw(p,depth){restoreAsombroToDeck();S.deck=S.deck.filter(isProvidenceEnabled);if(!S.deck.length){note("No quedan tarjetas disponibles en la pila.");return}let id=S.deck.shift(),c=card(id);S.draws.push({id,player:p.name});note(p.name+" recibe "+c.title);queue({kind:"card",title:p.name+" · "+c.title,cardId:id,player:p.id,depth,items:[{label:"Aplicar tarjeta",value:true}]})}
function chooseDonation(p,target){return ask("giveJoker",p.name+", elegí qué comodín ceder a "+target.name,p.jokers.map((j,i)=>({label:joker(j).title,value:i})).filter(x=>countJoker(target,p.jokers[x.value])<MAX_PER_TYPE),{player:p.id,target:target.id})}
function resolveCard(p,id,depth){let c=card(id);if(!isProvidenceEnabled(id)){note(c.title+" está temporalmente fuera de juego.");return;}switch(c.effect){case "nextCorrect":case "nextSecondRoll":case "protectCardPenalty":case "nextTurnMove":p.held.push(id);return;case "move":move(p,c.value,true,depth);break;case "joker":rewardJoker(p,c.value);break;case "skipNext":if(!protect(p))p.skip++;break;case "extraTurn":p.extra++;break;case "giveForTurn":if(!p.jokers.length){selectJoker(p,"Como no tenés comodines para ceder, ganaste uno a elección.");break}let options=S.players.filter(x=>x.id!==p.id&&p.jokers.some(j=>countJoker(x,j)<MAX_PER_TYPE));if(!options.length){p.extra++;note(p.name+" gana un turno extra sin ceder un comodín: ningún otro participante puede recibirlo sin superar el límite.");queue({kind:"notice",title:"Generosidad Compartida",detail:"Ningún otro participante puede recibir tus comodines sin superar el límite de dos copias por tipo. Conservás tus comodines y recibís un turno extra.",items:[{label:"Continuar",value:true}]});break}if(options.length===1){chooseDonation(p,options[0]);break}ask("giveTarget",p.name+", ¿a quién cedés un comodín?",options.map(x=>({label:x.name,value:x.id})),{player:p.id});break;}S.deck.push(id)}
function discern(p,d){if(!p.held.includes("discernimiento"))return;queue({kind:"discern",title:p.name+" · Discernimiento en la Tirada",cardId:"discernimiento",player:p.id,die:d,detail:"El segundo dado dio "+d+" ("+(d%2?"impar: elegís un comodín de la reserva":"par: elegís un comodín de otro jugador")+").",items:[{label:"Aplicar tarjeta",value:true}]})}
function resolveDiscern(p,d){release(p,"discernimiento");if(d%2){selectJoker(p,"El segundo dado fue impar: elegí un comodín de la reserva.");return}let options=S.players.filter(x=>x.id!==p.id&&x.jokers.some(j=>countJoker(p,j)<MAX_PER_TYPE));if(!options.length){note("Discernimiento: no hay comodines para tomar.");notice(p.name+" · Discernimiento en la Tirada","Ningún otro participante tiene un comodín que puedas incorporar sin superar el límite de dos copias por tipo.");return}ask("stealTarget",p.name+", elegí a quién tomar un comodín",options.map(x=>({label:x.name,value:x.id})),{player:p.id})}
function initialDirections(count){return count===2?[[1,"Comenzar"]]:[[1,"Horario"],[-1,"Antihorario"]]}
function startInDirection(direction){const d=S.players.length===2?1:direction;S.order=S.players.map((_,i)=>(S.starter+d*i+S.players.length)%S.players.length);begin()}
function applyAsombro(p){if(!p?.held.includes("asombro")||p.id!==active().id||S.phase!=="pre"||p.pos===22)return;release(p,"asombro");note(p.name+" avanza una casilla por Asombro por el Creador.");move(p,card("asombro").value,true);if(p.pos===22){S.phase="result";S.result=p.name+" llegó al Cielo gracias a Asombro por el Creador."}}
function begin(){S.pending=[];S.responder=active().id;S.phase="pre";S.rolls=[];S.qid=null;S.optionOrder=null;S.deadline=null;S.usedJokers=[];S.martyr=false;S.martyrOwners=[];S.passFrom=null;S.discardCount=0;S.extraMinutes=0;S.questionSeen=false;S.hidden=[];S.showOptions=false;S.mode=null;S.passed=false;S.draws=[];S.endByCard=false;S.extra=0;S.timeExtended=false;S.discerned=false;S.result="";S.responseReview=null;if(active().pos===22){S.phase="result";S.result=active().name+" ya llegó al Cielo.";return}if(active().skip>0){active().skip--;S.phase="result";S.result=active().name+" dedica este turno al arrepentimiento.";return}if(active().held.includes("asombro"))queue({kind:"asombroAdvance",player:active().id,cardId:"asombro",title:active().name+" · Asombro por el Creador",detail:"Antes de tirar el dado, avanzás una casilla.",items:[{label:"Avanzar una casilla",value:true}]})}
function next(){if(pending())return;let p=active();if(!S.endByCard&&p.extra>0&&p.pos<22){p.extra--;begin();return}S.index++;if(S.index>=S.order.length){if(S.winners.length){S.phase="win";S.deadline=null;return}S.index=0;S.round++}begin()}
function unusedAnnex(){const options=Q.filter(q=>q.id.startsWith("A")&&!S.used.includes(q.id));return options.length?options[Math.floor(Math.random()*options.length)]:null}
function roll(){if(pending()||S.rolls.length>=3)return;S.rolls.push(die());if(S.rolls.length===2&&!S.discerned){S.discerned=true;discern(active(),S.rolls[1])}if(S.rolls.length<3)return;let id=S.rolls.join("");if(S.used.includes(id)){let extra=unusedAnnex();if(extra)id=extra.id;else{let available=Q.filter(q=>!q.id.startsWith("A")&&!S.used.includes(q.id));if(!available.length){S.phase="exhausted";return}let q=available[Math.floor(Math.random()*available.length)];id=q.id;S.rolls=id.split("").map(Number);note("Anexo agotado: se vuelve a tirar hasta obtener una pregunta nueva.")}}S.qid=id;S.used.push(id);startAnswer()}
function useJoker(p,id){if(!p.jokers.includes(id))return false;p.jokers.splice(p.jokers.indexOf(id),1);S.usedJokers.push({player:p.id,id});note(p.name+" utiliza "+joker(id).title);return true}
function applyDiscards(){let q=findQ(S.qid);if(!q)return;let remaining=4-S.hidden.length;let count=Math.min(Math.floor(remaining/2),remaining-1);S.hidden.push(...shuffle([0,1,2,3].filter(i=>i!==q.correct&&!S.hidden.includes(i))).slice(0,count))}
function startAnswer(){S.questionSeen=true;S.optionOrder=shuffle([0,1,2,3]);S.hidden=[];S.discardCount=0;S.showOptions=true;S.phase="answer";S.deadline=Date.now()+60000*(1+(S.extraMinutes||0))}
function answer(correct,timedOut=false,selected=null){if(S.phase!=="answer"||pending())return;let p=respondent(),q=findQ(S.qid);S.responseReview={qid:q.id,selected:Number.isInteger(selected)&&selected>=0&&selected<4?selected:null,correct:!!correct,timedOut:!!timedOut,order:[...(S.optionOrder||[0,1,2,3])],hidden:[...S.hidden],respondent:p.id,movements:[]};S.deadline=null;S.phase="result";let delta=new Map(),inc=(id,n)=>delta.set(id,(delta.get(id)||0)+n);const confianza=p.held.includes("confianza");if(confianza)release(p,"confianza");if(correct){inc(p.id,1+(confianza?1:0));S.result=p.name+" respondió correctamente."}else{S.result=timedOut?"Se terminó el tiempo.":p.name+" no acertó.";if(S.passed)inc(S.passFrom??active().id,1)}for(const owner of (S.martyrOwners||[]))inc(owner,correct?1:-1);if(!delta.has(p.id))delta.set(p.id,0);for(const [id,n] of delta){let before=S.players[id].pos;if(n)move(S.players[id],n);S.responseReview.movements.push({player:id,steps:S.players[id].pos-before});S.result+=" "+S.players[id].name+(n>0?" avanza "+n:n<0?" retrocede "+(-n):" no se desplaza")+(n===0?".":" casillero"+(Math.abs(n)===1?"":"s")+".")}}
function resetQuestion(){S.responseReview=null;S.rolls=[];S.qid=null;S.optionOrder=null;S.hidden=[];S.discardCount=0;S.showOptions=false;S.mode=null;S.phase="rolling";S.deadline=null}
function canUseJoker(p,id){if(pending()||!p.jokers.includes(id))return false;if(id==="martirio")return (S.phase==="pre"||S.phase==="rolling")&&!S.questionSeen&&!S.passed;if(S.phase!=="answer"||(S.deadline!==null&&Date.now()>=S.deadline))return false;if(id==="descarta-dos")return !S.discardCount&&S.hidden.length===0;if(id==="pasa-respuesta")return !S.passed&&!S.martyr&&!(S.martyrOwners||[]).length&&S.players.some(x=>x.id!==p.id&&x.pos<22);return true}
function jokerAction(id){let p=respondent();if(!canUseJoker(p,id))return false;if(id==="pasa-respuesta"){let candidates=S.players.filter(x=>x.id!==p.id&&x.pos<22);return ask("pass","¿Quién responde?",candidates.map(x=>({label:x.name,value:x.id})),{player:p.id,left:freezeClock()},true)}if(!useJoker(p,id))return false;switch(id){case "descarta-dos":S.discardCount=1;applyDiscards();break;case "pasa-pregunta":resetQuestion();break;case "tiempo-extra":S.extraMinutes=(S.extraMinutes||0)+1;if(S.deadline!==null)S.deadline+=60000;S.timeExtended=true;break;case "martirio":S.martyr=true;S.martyrOwners.push(p.id);break}return true}
function renderBoard(){let sec=$("boardSection");sec.hidden=!S;if(!S)return;let board=$("gameBoard");const oldPawns=pawnLocations(board);board.replaceChildren();board.classList.toggle("illustrated",false);let art=add(board,"img",undefined,"board-art");art.alt="Tablero original de Via Veritatis: Jesús Buen Pastor, camino del Valle al Cielo.";art.onload=()=>board.classList.toggle("illustrated",true);art.onerror=()=>{art.hidden=true;board.classList.toggle("illustrated",false)};art.src="assets/tablero.webp";if(art.complete&&art.naturalWidth)board.classList.toggle("illustrated",true);for(let i=0;i<=22;i++){let row,col;if(i<=4){row=6;col=i}else if(i===5){row=5;col=4}else if(i<=10){row=4;col=10-i}else if(i===11){row=3;col=0}else if(i<=16){row=2;col=i-12}else if(i===17){row=1;col=4}else{row=0;col=22-i}let s=add(board,"div",undefined,"spot"+(special.includes(i)?" special":""));s.style.left=(10+20*col)+"%";s.style.top=([6.9,20.6,34.4,48.1,63,79,93.5][row])+"%";s.setAttribute("aria-label",i===0?"Valle":i===22?"Cielo":"Casillero "+i+(special.includes(i)?" · Providencia":""));add(s,"b",i===0?"Valle":i===22?"Cielo":String(i));for(const p of S.players.filter(x=>x.pos===i)){let el=add(s,"span",String(p.id+1),"pawn");el.style.setProperty("--pawn",playerColor(p));el.title=p.name+" · "+colorNames[playerColorIndex(p)];el.setAttribute("aria-label",el.title);el.setAttribute("data-player",String(p.id))}}animatePawns(board,oldPawns);let stand=$("standings");stand.replaceChildren();let list=add(stand,"div",undefined,"player-list");for(const p of S.players){let e=add(list,"div",undefined,"player-chip"+(p.id===active()?.id?" active":""));let el=add(e,"span",String(p.id+1),"pawn");el.style.setProperty("--pawn",playerColor(p));let playerInfo=add(e,"div",undefined,"player-progress");add(playerInfo,"span",p.name+" · "+p.pos+"/22");let track=add(playerInfo,"div",undefined,"player-track");let progress=add(track,"div",undefined,"player-fill");progress.style.width=(100*p.pos/22)+"%";progress.style.background=playerColor(p)}}
function setup(){const intro=add(host,"div",undefined,"setup-intro");add(intro,"span","2–6 participantes · Sin conexión","turn-kicker");add(intro,"p","Recorré el camino del Valle al Cielo, compartiendo lo que sabés y descubriendo más sobre Jesús.");add(host,"h3","Prepará la partida","setup-title");let fields=add(host,"div",undefined,"game-fields setup-count");function field(label,values,selected){let l=add(fields,"label",label);let s=add(l,"select");for(let [v,t] of values){let o=add(s,"option",t);o.value=v;if(v===selected)o.selected=true}return s}const previous=loadPlayers();let count=field("Participantes",[2,3,4,5,6].map(n=>[n,String(n)]),previous.length||2);add(host,"p","Podés elegir un peón distinto para cada participante, o conservar los colores originales.","help");let names=add(host,"div",undefined,"game-fields setup-names"),inputs=[],savedNames=previous.map(p=>p.name),selectedColors=[],colorMemory=previous.map(p=>p.colorIndex),controls=[];
function refreshColors(){for(let i=0;i<controls.length;i++){const {pawn,name,buttons,swap}=controls[i];const color=selectedColors[i];pawn.style.setProperty("--pawn",colors[color]);name.textContent=colorNames[color];for(let j=0;j<buttons.length;j++){const b=buttons[j],taken=selectedColors.some((v,k)=>k!==i&&v===j);b.disabled=taken;b.setAttribute("aria-pressed",String(color===j));b.setAttribute("aria-label",colorNames[j]+(taken?" · ocupado":""));b.title=colorNames[j]+(taken?" · ocupado":"");b.classList.toggle("chosen",color===j);b.classList.toggle("occupied",taken)}if(swap){swap.replaceChildren();let placeholder=add(swap,"option","Intercambiar color con…");placeholder.value="";placeholder.selected=true;selectedColors.forEach((v,k)=>{if(k!==i){const option=add(swap,"option","Jugador "+(k+1)+" · "+colorNames[v]);option.value=String(k)}})}}}
function saveColors(next){selectedColors=next;next.forEach((v,i)=>colorMemory[i]=v);refreshColors()}
function namesRender(){inputs.forEach((x,i)=>savedNames[i]=x.value);names.replaceChildren();inputs=[];controls=[];const n=Number(count.value);selectedColors=normalizeColors(colorMemory,n);selectedColors.forEach((v,i)=>colorMemory[i]=v);
for(let i=0;i<n;i++){const card=add(names,"div",undefined,"setup-player");const l=add(card,"label",undefined,"setup-name-field");const label=add(l,"span",undefined,"setup-player-label");const pawn=add(label,"span",String(i+1),"pawn");add(label,"span","Jugador "+(i+1));const name=add(label,"span",undefined,"setup-color-name");let inp=add(l,"input");inp.placeholder="Nombre del jugador "+(i+1);inp.maxLength=35;inp.value=savedNames[i]||"";inputs.push(inp);const palette=add(card,"div",undefined,"pawn-picker");palette.setAttribute("role","group");palette.setAttribute("aria-label","Color del jugador "+(i+1));const buttons=colors.map((color,j)=>{const b=add(palette,"button",undefined,"pawn-choice");b.type="button";const swatch=add(b,"span",undefined,"pawn-swatch");swatch.style.setProperty("--pawn",color);swatch.setAttribute("aria-hidden","true");b.onclick=()=>{const next=chooseColor(selectedColors,i,j);if(next)saveColors(next)};return b});const swap=add(card,"select",undefined,"pawn-swap");swap.setAttribute("aria-label","Intercambiar el color del jugador "+(i+1));swap.onchange=()=>{if(swap.value==="")return;const next=swapColors(selectedColors,i,Number(swap.value));if(next)saveColors(next)};controls.push({pawn,name,buttons,swap})}refreshColors()}
count.onchange=namesRender;namesRender();let reset=add(host,"button","Restablecer colores originales","reset-colors");reset.type="button";reset.onclick=()=>{colorMemory=[];saveColors(normalizeColors([],Number(count.value)))};let err=add(host,"p","","help setup-error");err.setAttribute("role","status");let start=add(actions(),"button","Comenzar partida","primary");start.classList.add("start-game");start.onclick=()=>{let n=inputs.map(x=>x.value.trim());if(n.some(x=>!x)||new Set(n).size!==n.length){err.textContent="Ingresá nombres distintos para todos los jugadores.";return}S=createGameState(n.map(name=>({name})),selectedColors);persist();render()};const rules=add(host,"details",undefined,"setup-rules");add(rules,"summary","Cómo se juega");add(rules,"p","Tirá el dado tres veces para obtener una pregunta. Tenés 60 segundos para responder. Cada acierto te permite avanzar un casillero; las tarjetas de la Providencia pueden cambiar tu recorrido.");add(rules,"p","Cada participante comienza con los cinco comodines, uno de cada tipo. Podés combinarlos y acumular hasta dos copias de cada tipo.")}

let boardOnly=false,lastScene="",lastRollKey="",lastTaskKey="";
const allowMotion=()=>typeof matchMedia==="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches;
function animateVisual(el,frames,options){if(allowMotion()&&typeof el?.animate==="function")el.animate(frames,options)}
function rollVisualKey(s){return s?[s.round,s.index,s.qid||"",...(s.rolls||[])].join("|"):""}
function pawnLocations(board){const out=new Map();if(!board?.querySelectorAll)return out;for(const node of board.querySelectorAll("[data-player]")){const rect=node.getBoundingClientRect();if(rect.width&&rect.height)out.set(node.dataset.player,rect)}return out}
function animatePawns(board,old){if(!allowMotion()||!board?.querySelectorAll)return;for(const node of board.querySelectorAll("[data-player]")){const prev=old.get(node.dataset.player);if(!prev)continue;const now=node.getBoundingClientRect(),dx=prev.left-now.left,dy=prev.top-now.top;if(Math.abs(dx)+Math.abs(dy)>2)animateVisual(node,[{transform:"translate("+dx+"px,"+dy+"px)"},{transform:"translate(0,0)"}],{duration:460,easing:"cubic-bezier(.2,.75,.2,1)"})}}
function sceneKey(){return S?[S.round,S.index,S.phase,S.responder,S.qid].join("|"):"setup"}
function showBoard(){if(!S||pending())return;boardOnly=true;syncTurnWindow()}
function showTurn(){boardOnly=false;syncTurnWindow()}
function syncTurnWindow(){const d=$("turnDialog"),slot=$("setupSlot"),stage=$("boardSection"),resume=$("resumeTurn");if(!d||!slot)return;document.body.classList.toggle("in-game",!!S);$("play").hidden=!!S;stage.hidden=!S;if(!S){if(d.open)d.close();if(host.parentNode!==slot)slot.append(host);return}if(host.parentNode!==d)d.append(host);const status=$("stageStatus");if(status)status.textContent=S.phase==="order"?"Preparando partida":S.phase==="win"?"¡Llegaron al Cielo!":S.phase==="exhausted"?"Partida terminada":"Ronda "+S.round+" · "+(active()?.name||"");if(resume){resume.hidden=!boardOnly;resume.textContent=S.phase==="answer"?"Volver a la pregunta":S.phase==="result"?"Volver al resultado":"Volver al turno";resume.onclick=showTurn}d.oncancel=e=>{e.preventDefault();if(!pending())showBoard()};if(boardOnly&&!pending()){if(d.open)d.close()}else if(!d.open)d.showModal()}
function render(){const key=sceneKey(),sceneChanged=key!==lastScene,rollKey=rollVisualKey(S),rollChanged=rollKey!==lastRollKey;if(sceneChanged){lastScene=key;boardOnly=false}lastRollKey=rollKey;if(pending())boardOnly=false;const d=$("turnDialog"),slot=$("setupSlot");if(d&&slot){const dest=S?d:slot;if(host.parentNode!==dest)dest.append(host)}renderContent();if(S){const toolbar=add(host,"div",undefined,"turn-tools");const b=btn(toolbar,"Ver tablero",showBoard,false,!!pending());b.classList.add("view-board");if(S.phase==="answer"&&!(mp.roomCode&&mp.mode==="async"))add(toolbar,"span","El reloj sigue corriendo.","help");if(mp.roomCode){const status=add(toolbar,"span",mp.statusText||"Partida online","online-turn-status");status.id="onlineTurnStatus";status.setAttribute("role","status");status.setAttribute("aria-live","polite");if(mp.syncError){const retry=add(toolbar,"button","Reintentar sincronización");retry.type="button";retry.onclick=retryOnlineSave;}if(mp.conflict){const backup=add(toolbar,"button","Descargar cambio");backup.type="button";backup.onclick=downloadOnlineConflict;}const exit=add(toolbar,"button","Salir de la sala");exit.type="button";exit.onclick=leaveOnlineSession;}host.prepend(toolbar)}syncTurnWindow();renderPending();if(S&&sceneChanged){animateVisual(host,[{opacity:.45,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:200,easing:"ease-out"});if(d?.open)d.scrollTop=0}if(S&&rollChanged&&S.rolls?.length){const rolled=host.querySelectorAll?.(".die.rolled");const last=rolled?.[rolled.length-1];animateVisual(last,[{transform:"rotate(-13deg) scale(.83)"},{transform:"rotate(8deg) scale(1.08)"},{transform:"rotate(0) scale(1)"}],{duration:360,easing:"ease-out"})}}
function remainingSeconds(){if(!S)return 0;return Math.max(0,Math.ceil((S.deadline===null?(pending()?.left??0):S.deadline-Date.now())/1000))}
function paintClock(){const left=remainingSeconds();const clock=$("clock"),fill=$("clockFill");if(clock){clock.textContent=left+" s";clock.classList.toggle("urgent",left<=10)}if(fill){fill.style.width=Math.min(100,100*left/(60*(1+(S.extraMinutes||0))))+"%";fill.classList.toggle("urgent",left<=10)}const resume=$("resumeTurn");if(resume&&boardOnly&&S.phase==="answer")resume.textContent="Volver a la pregunta · "+left+" s"}
function renderClock(parent){const wrap=add(parent,"div",undefined,"clock-wrap");add(wrap,"span","Tiempo restante","turn-kicker");add(wrap,"strong","","timer").id="clock";const track=add(wrap,"div",undefined,"clock-track");add(track,"div",undefined,"clock-fill").id="clockFill";paintClock()}
function reviewRows(q,review,order){const seq=Array.isArray(order)&&order.length===4?order:[0,1,2,3];return seq.map((i,k)=>({index:i,letter:String.fromCharCode(65+k),text:q.options[i],state:i===q.correct?"correct":review?.selected===i?"wrong":review?.hidden?.includes(i)?"discarded":"neutral"}))}
function movementMessages(review){if(!Array.isArray(review?.movements))return [];return review.movements.map(({player,steps})=>{const own=player===review.respondent;const name=S.players[player]?.name||"Otro participante";return steps===0?(own?"Permanecés en tu casillero.":name+" permanece en su casillero."):(own?(steps>0?"Avanzaste ":"Retrocediste "):name+(steps>0?" avanzó ":" retrocedió "))+Math.abs(steps)+" casillero"+(Math.abs(steps)===1?"":"s")+"."})}
function renderReview(q){const review=S.responseReview?.qid===q?.id?S.responseReview:null;if(!q){add(host,"p",S.result,"game-result");return}add(host,"p","Pregunta "+q.id,"turn-kicker");add(host,"p",q.text,"question");const rows=add(host,"div",undefined,"review-options");const anchor=review?.selected??q.correct;const messages=movementMessages(review);for(const row of reviewRows(q,review,review?.order||S.optionOrder)){const el=add(rows,"div",undefined,"review-option "+row.state);add(el,"span",row.letter,"answer-letter");const body=add(el,"div",undefined,"review-text");add(body,"span",row.text);if(row.state==="correct")add(body,"small",review?.selected===row.index?"✓ Correcta · tu respuesta":"✓ Respuesta correcta");else if(row.state==="wrong")add(body,"small","✕ Tu respuesta");else if(row.state==="discarded")add(body,"small","Descartada");if(row.index===anchor){if(review?.timedOut)add(body,"small","Se terminó el tiempo.","review-movement");else if(review&&review.selected===null&&!review.correct)add(body,"small","Sin respuesta.","review-movement");for(const message of messages)add(body,"small",message,"review-movement")}}if(!messages.length&&S.result)add(host,"p",S.result,"help legacy-result")}

function renderContent(){host.replaceChildren();renderBoard();if(!S){if(mp.roomCode){add(host,"h3","Tenés una sala multijugador abierta");add(host,"p","La sala "+mp.roomCode+" permanece guardada. Podés volver al lobby o salir de la sesión para iniciar una partida local.");const open=add(actions(),"button","Volver a la sala", "primary");open.onclick=()=>$("onlineOpen")?.click();const leave=add(actions(),"button","Salir de la sesión online");leave.onclick=leaveOnlineSession;}else setup();return}if(S.phase==="order"){add(host,"h3","Tirada inicial");for(let p of S.players)add(host,"p",p.name+": "+p.initialRoll+(p.tieRoll?" · desempate "+p.tieRoll:""));const directions=initialDirections(S.players.length);add(host,"p",S.players[S.starter].name+(directions.length===1?" comienza. Los turnos se alternan.":" comienza y elige el sentido."));let a=actions();for(const [d,t] of directions)btn(a,t,()=>startInDirection(d),true);return}
if(S.phase==="win"){add(host,"h3",S.winners.length===1?"¡Llegó al Cielo!":"¡Llegaron al Cielo!");add(host,"p",S.winners.map(id=>S.players[id].name).join(", "));if(mp.roomCode){add(host,"p","La partida online terminó. El resultado queda guardado para todos.","help");btn(actions(),"Cerrar partida online",leaveOnlineSession,true)}else btn(actions(),"Nueva partida",()=>{S=null},true);return}
if(S.phase==="exhausted"){add(host,"h3","Se agotaron las 258 preguntas.");if(mp.roomCode)btn(actions(),"Cerrar partida online",leaveOnlineSession,true);else btn(actions(),"Nueva partida",()=>{S=null});return}
let turnHead=add(host,"div",undefined,"turn-heading");let heading=add(turnHead,"div");add(heading,"p","RONDA "+S.round,"turn-kicker");add(heading,"h3","Turno de "+active().name);let p=respondent();if(p.id!==active().id)add(heading,"p","Contesta: "+p.name,"respondent-label");else add(heading,"p","Contesta: "+p.name,"help");let token=add(turnHead,"span",String(p.id+1),"pawn turn-pawn");token.style.setProperty("--pawn",playerColor(p));token.setAttribute("aria-label",p.name+" · "+colorNames[playerColorIndex(p)]);let dice=add(host,"div",undefined,"dice");for(let i=0;i<3;i++){let d=add(dice,"span",S.rolls[i]?["","⚀","⚁","⚂","⚃","⚄","⚅"][S.rolls[i]]:"–","die"+(S.rolls[i]?" rolled":""));d.setAttribute("aria-label",S.rolls[i]?"Dado "+(i+1)+": "+S.rolls[i]:"Dado "+(i+1)+" pendiente")}
if(S.phase==="pre"){if(canUseJoker(p,"martirio"))add(host,"p","Podés declarar Martirio antes de conocer la pregunta.");let a=actions();if(canUseJoker(p,"martirio"))btn(a,"Usar Martirio",()=>jokerAction("martirio"),false,!canUseJoker(p,"martirio"));btn(a,"Tirar dado",()=>{if(!pending()){S.phase="rolling";roll()}},true,!!pending())}
if(S.phase==="rolling"){let a=actions();if(canUseJoker(p,"martirio"))btn(a,"Usar Martirio",()=>jokerAction("martirio"));btn(a,"Tirar dado "+(S.rolls.length+1),roll,true)}
if(S.phase==="answer"){let q=findQ(S.qid);if(mp.roomCode&&mp.mode==="async")add(host,"p","Modo asincrónico · el turno de respuesta tiene 60 segundos; el tiempo restante se conserva al pasarla.","help");renderClock(host);add(host,"p","Pregunta "+S.qid,"help");add(host,"p",q.text,"question");let opts=add(host,"div",undefined,"game-options");S.optionOrder.forEach((i,displayIndex)=>{if(!S.hidden.includes(i)){let b=btn(opts,"",()=>{const expired=Date.now()>=S.deadline;answer(!expired&&i===q.correct,expired,expired?null:i)});b.className="answer-choice";add(b,"span",String.fromCharCode(65+displayIndex),"answer-letter");add(b,"span",q.options[i],"answer-text")}});add(host,"p","Comodines disponibles","turn-kicker");let a=actions();a.classList.add("joker-actions");for(let id of [...new Set(p.jokers)])if(id!=="martirio"){let b=btn(a,joker(id).title+" ×"+p.jokers.filter(j=>j===id).length,()=>jokerAction(id),false,!canUseJoker(p,id));if(id==="descarta-dos"&&S.discardCount)b.title="Ya se utilizó Descarta-dos en esta pregunta";if(id==="pasa-respuesta"&&(S.martyr||S.passed)){b.title=S.martyr?"Incompatible con Martirio":"La pregunta ya fue cedida";}}if(p.jokers.includes("pasa-respuesta")&&(S.martyr||S.passed))add(host,"p",S.martyr?"Pasa-respuesta no está disponible porque se declaró Martirio.":"La pregunta ya fue cedida: no puede volver a pasarse.","help");if(S.discardCount&&p.jokers.includes("descarta-dos"))add(host,"p","Descarta-dos ya se utilizó en esta pregunta. Podés volver a usarlo si cambiás de pregunta.","help");btn(a,"No sé / pasar",()=>answer(false))}
if(S.phase==="result"){const resolved=S.qid&&findQ(S.qid);renderReview(resolved);if(resolved?.explanation){let info=add(host,"aside",undefined,"catechesis");add(info,"h3","Para saber más");add(info,"p",resolved.explanation);if(resolved.reference)add(info,"p",resolved.reference,"help");}for(let item of S.draws){let c=card(item.id),d=add(host,"div",undefined,"game-card illustrated-card");add(d,"p",item.player+" · Tarjeta recibida","card-meta");cardArt(d,c)}btn(actions(),"Continuar · siguiente turno",next,true)}
let inventory=add(host,"details");add(inventory,"summary","Comodines de "+p.name+" ("+p.jokers.length+")");let inventoryCards=add(inventory,"div",undefined,"card-gallery");for(const id of [...new Set(p.jokers)]){let j=joker(id),d=add(inventoryCards,"div",undefined,"game-card illustrated-card");add(d,"p","×"+countJoker(p,id),"card-meta").setAttribute("aria-label",countJoker(p,id)+" copias de "+j.title);cardArt(d,j)}if(p.held.length){let held=add(host,"details");add(held,"summary","Providencia reservada de "+p.name);let heldCards=add(held,"div",undefined,"card-gallery");for(const id of p.held){let c=card(id),d=add(heldCards,"div",undefined,"game-card illustrated-card");cardArt(d,c)}}let log=add(host,"details");add(log,"summary","Registro de partida");add(log,"p",S.log.join("\n"),"game-log");btn(actions(),"Abandonar partida",askAbandon)}

function validPortableGame(x){
 const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 if(!x||!["order","pre"].includes(x.phase)||!Array.isArray(x.players)||!integer(x.players.length,2,6)||!Array.isArray(x.pending??[])||(x.pending??[]).length)return false;
 const n=x.players.length,ids=Array.from({length:n},(_,i)=>i),isId=i=>ids.includes(i),idList=a=>Array.isArray(a)&&a.every(isId);
 if(!isId(x.starter)||!integer(x.round,1,100000)||!integer(x.index,0,n-1)||!idList(x.winners)||!Array.isArray(x.used)||new Set(x.used).size!==x.used.length||!x.used.every(id=>findQ(id))||!Array.isArray(x.deck)||!x.deck.every(id=>card(id))||!Array.isArray(x.log)||!x.log.every(t=>typeof t==="string"))return false;
 if(!x.players.every((p,i)=>p&&p.id===i&&typeof p.name==="string"&&p.name.trim()&&p.name.length<=100&&validColor(p.colorIndex)&&integer(p.pos,0,22)&&integer(p.skip,0,1000)&&integer(p.extra,0,1000)&&integer(p.initialRoll,1,6)&&Array.isArray(p.jokers)&&p.jokers.every(id=>joker(id))&&Array.isArray(p.held)&&p.held.every(id=>card(id))))return false;
 if(new Set(x.players.map(p=>p.colorIndex)).size!==n)return false;
 if(x.phase==="order")return Array.isArray(x.order)&&x.order.length===0;
 return idList(x.order)&&x.order.length===n&&new Set(x.order).size===n&&isId(x.responder)&&Array.isArray(x.rolls)&&x.rolls.length===0&&x.qid===null&&x.deadline===null&&Array.isArray(x.hidden)&&Array.isArray(x.usedJokers)&&Array.isArray(x.draws)&&Array.isArray(x.martyrOwners);
}
function wireGameBackup(){
 const exportBtn=$("vvBackupExport"),importBtn=$("vvBackupImport"),file=$("vvBackupFile"),status=$("vvBackupStatus"),confirmDialog=$("vvBackupConfirm");if(!exportBtn||!importBtn||!file||!status||!confirmDialog)return;
 exportBtn.onclick=()=>{try{if(!validPortableGame(S))throw Error("Guardá al inicio del próximo turno, antes de tirar el dado.");const blob=new Blob([JSON.stringify({format:"via-veritatis-game",version:1,state:S},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="ViaVeritatis-partida-"+new Date().toISOString().slice(0,10)+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);status.textContent="Archivo de partida preparado.";}catch(e){status.textContent=e.message;}};
 importBtn.onclick=()=>{if(S&&!validPortableGame(S)){status.textContent="Terminá el turno actual antes de importar.";return;}file.click()};
 file.onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{if(f.size>2000000)throw Error("El archivo supera los 2 MB.");const b=JSON.parse(await f.text());if(b?.format!=="via-veritatis-game"||b.version!==1||!validPortableGame(b.state))throw Error("Copia inválida o incompatible.");if(S&&!validPortableGame(S))throw Error("Terminá el turno actual antes de importar.");confirmDialog.returnValue="cancel";confirmDialog.showModal();const answer=await new Promise(resolve=>confirmDialog.addEventListener("close",()=>resolve(confirmDialog.returnValue),{once:true}));if(answer!=="restore")return;localStorage.setItem(KEY,JSON.stringify(b.state));S=b.state;rememberPlayers(S.players);render();status.textContent="Partida recuperada.";}catch(e){status.textContent="No se pudo importar: "+e.message;}};
}


function createGameState(entries,palette){
 const players=entries.map((entry,id)=>({
  id,name:entry.name,colorIndex:palette[id],uid:entry.uid||null,
  pos:0,jokers:[],held:[],skip:0,extra:0,initialRoll:die()
 }));
 let state={
  players,seconds:60,order:[],index:0,round:1,winners:[],used:[],
  deck:initialProvidenceDeck(),asombroReactivated:true,log:[],phase:"order"
 };
 const low=Math.min(...players.map(p=>p.initialRoll));
 let ties=players.filter(p=>p.initialRoll===low);
 while(ties.length>1){ties.forEach(p=>p.tieRoll=die());const min=Math.min(...ties.map(p=>p.tieRoll));ties=ties.filter(p=>p.tieRoll===min)}
 state.starter=ties[0].id;
 for(const p of players)p.jokers=initialJokers();
 return state;
}

function setOnlineStatus(message){
 mp.statusText=message||"";
 const status=$("onlineStatus");
 if(status)status.textContent=mp.statusText;
 const turnStatus=$("onlineTurnStatus");
 if(turnStatus)turnStatus.textContent=mp.statusText;
 const retry=$("onlineRetry");
 if(retry)retry.hidden=!mp.syncError;
}
function leaveOnlineSession(){
 const code=mp.roomCode;
 if(!code)return;
 if(mp.saving){setOnlineStatus("Hay una escritura en curso. Esperá la confirmación antes de salir.");return;}
 let unsynced=mp.pendingSerialized;
 if(!unsynced){try{const saved=JSON.parse(localStorage.getItem(PENDING_KEY));if(saved?.code===code)unsynced=saved.game;}catch{}}
 if(unsynced)storeOnlineConflict(unsynced);
 try{
  localStorage.removeItem(ROOM_KEY);localStorage.removeItem(ONLINE_KEY);localStorage.removeItem(PENDING_KEY);
 }catch{}
 mpClient?.stopWatching();
 mp.roomCode=null;mp.uid=null;mp.hostUid=null;mp.phase=null;mp.revision=0;mp.players=[];
 mp.lastCloudGame=null;mp.pendingSerialized=null;mp.syncError=false;mp.queuedRoom=null;mp.saving=false;mp.busy=false;
 try{S=JSON.parse(localStorage.getItem(KEY));}catch{S=null;}
 setOnlineStatus(unsynced?"Saliste de la partida. Un cambio pendiente quedó guardado para descargar. Código: "+code+".":"Saliste de la partida. La sala permanece guardada en la nube; código: "+code+".");
 render();
}
function saveRoomReference(){
 try{localStorage.setItem(ROOM_KEY,JSON.stringify({code:mp.roomCode,mode:mp.mode}));}catch{}
}
function clearRoomReference(){
 try{localStorage.removeItem(ROOM_KEY);localStorage.removeItem(ONLINE_KEY);localStorage.removeItem(PENDING_KEY);}catch{}
}
function storeOnlineConflict(serialized){
 try{localStorage.setItem(CONFLICT_KEY,JSON.stringify({code:mp.roomCode,at:new Date().toISOString(),game:serialized}));}catch{}
 mp.conflict=true;
 const button=$("onlineConflictDownload");if(button)button.hidden=false;
}
function downloadOnlineConflict(){
 try{
  const raw=localStorage.getItem(CONFLICT_KEY);if(!raw)return;
  const blob=new Blob([raw],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="ViaVeritatis-cambio-no-sincronizado.json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 }catch{setOnlineStatus("No se pudo preparar la copia del cambio pendiente.");}
}
function applyRemoteGame(room,keepLocal=false){
 if(!room?.game)return;
 if(keepLocal)return;
 try{
  const remote=JSON.parse(room.game);
  mp.applying=true;S=remote;mp.lastCloudGame=room.game;mp.revision=room.revision;
  saveLocalState();mp.applying=false;render();
 }catch{mp.applying=false;setOnlineStatus("La sala contiene una partida que no se puede leer con esta versión.");}
}
function renderOnlineLobby(room){
 const dialog=$("onlineDialog"), lobby=$("onlineLobby"), code=$("onlineRoomCode"), players=$("onlinePlayers");
 if(!lobby||!players)return;
 if(!room||room.missing||room.forbidden){
  lobby.hidden=true;
  if(room?.missing){setOnlineStatus("La sala fue cancelada o ya no existe.");mp.roomCode=null;clearRoomReference();}
  if(room?.forbidden)setOnlineStatus("Esta sesión no corresponde a un participante de la sala.");
  return;
 }
 mp.roomCode=room.code;mp.mode=room.mode;mp.phase=room.phase;mp.revision=room.revision||0;
 mp.hostUid=room.hostUid;mp.players=room.players||[];
 lobby.hidden=false;
 if(code)code.textContent=room.code;
 players.replaceChildren();
 for(const player of mp.players){
  const item=node("li",player.name+(player.uid===room.hostUid?" · anfitrión":""));
  players.append(item);
 }
 const start=$("onlineStart"),cancel=$("onlineCancel"),ready=room.phase==="waiting";
 if(start){start.hidden=!ready;start.disabled=room.hostUid!==mp.uid||mp.players.length<2;start.textContent=mp.players.length<2?"Esperando al segundo participante":"Iniciar partida";}
 if(cancel){cancel.hidden=!ready||room.hostUid!==mp.uid;}
 if(ready){
  setOnlineStatus("Sala abierta · "+mp.players.length+" de 6 participantes. Compartí el código o el enlace.");
  if(dialog&&!dialog.open)dialog.showModal();
  render();
 }else if(room.game){
  if(dialog?.open)dialog.close();
  if(mp.syncError&&mp.pendingSerialized){mp.queuedRoom=room;setOnlineStatus("Hay un cambio local pendiente. Reintentá la sincronización antes de continuar.");}
  else if(mp.lastCloudGame!==room.game||!S)applyRemoteGame(room);
  else{mp.lastCloudGame=room.game;mp.revision=room.revision;}
  const status=$("onlineGameStatus");
  const message=room.phase==="finished"?"Partida finalizada · resultado guardado":mp.mode==="async"?"Partida asincrónica · sin límite de tiempo":"Partida en tiempo real · preguntas de 60 segundos";
  if(status)status.textContent=message;
  setOnlineStatus(message+" · sala "+room.code+".");
 }
}
function handleOnlineRoom(room){
 if(!room)return;
 if(room.missing||room.forbidden){renderOnlineLobby(room);return;}
 const previousRevision=mp.revision;
 const isOwnWrite=mp.saving&&room.game===mp.savingSerialized;
 mp.room=room;mp.revision=room.revision||0;
 if(mp.saving&&!isOwnWrite&&room.revision>previousRevision)mp.queuedRoom=room;
 renderOnlineLobby(room);
}
async function ensureMultiplayer(){
 if(mpClient)return mpClient;
 const module=await import("./multiplayer.mjs");
 mpMayExpireAnswer=module.mayExpireAnswer;
 mpClient=module.createClient({
  onRoom:handleOnlineRoom,
  onStatus:setOnlineStatus
 });
 return mpClient;
}
async function restoreOnlineRoom(){
 let saved;
 try{saved=JSON.parse(localStorage.getItem(ROOM_KEY));}catch{return;}
 if(!saved?.code)return;
 mp.roomCode=saved.code;mp.mode=saved.mode||"realtime";mp.uid=null;mp.hostUid=null;
 try{
  const client=await ensureMultiplayer();
  const result=await client.resumeRoom(saved.code);
  if(result.resumed){
   mp.uid=result.uid;mp.roomCode=result.code;mp.revision=result.room.revision||0;mp.hostUid=result.room.hostUid;mp.mode=result.room.mode;
   if(result.persistenceLimited)setOnlineStatus("Sesión de esta sala limitada al período de la pestaña del navegador.");
   if(result.room.game&&!S){
    try{S=JSON.parse(result.room.game);mp.lastCloudGame=result.room.game;saveLocalState();render();}
    catch{setOnlineStatus("No se pudo recuperar el estado de la sala.");}
   }
   renderOnlineLobby(result.room);
  }else if(result.reason==="identity-changed"||result.reason==="no-session"){
   setOnlineStatus("No se recuperó la cuenta de Google de esta sala. Iniciá sesión con la cuenta original.");
  }else if(result.reason==="missing"){
   setOnlineStatus("La sala guardada ya no existe.");
  }
 }catch(error){setOnlineStatus(error.message||"No se pudo recuperar la sala. Se conserva la copia local.");}
}
function saveOnlinePayload(serialized,expectedRevision){
 if(!mpClient||!mp.roomCode)return;
 if(mp.saving){mp.queuedSerialized=serialized;return;}
 mp.saving=true;mp.busy=true;mp.savingSerialized=serialized;
 setOnlineStatus("Guardando la jugada en la nube…");
 render();
 mpClient.saveGame(mp.roomCode,serialized,expectedRevision,S?.phase==="win"||S?.phase==="exhausted").then(result=>{
  if(!result.ok){
   storeOnlineConflict(serialized);
   mp.revision=result.revision||mp.revision;
   mp.syncError=false;mp.pendingSerialized=null;
   try{localStorage.removeItem(PENDING_KEY);}catch{}
   setOnlineStatus("La partida cambió en otro dispositivo. Se recuperó la versión confirmada; descargá tu cambio local si querés conservarlo.");
   applyRemoteGame(result.room);
   return;
  }
  mp.revision=result.revision;mp.lastCloudGame=serialized;mp.syncError=false;mp.pendingSerialized=null;
  try{localStorage.removeItem(PENDING_KEY);}catch{}
  setOnlineStatus("Partida sincronizada.");
  if(mp.queuedRoom&&mp.queuedRoom.revision>mp.revision){
   const latest=mp.queuedRoom;mp.queuedRoom=null;
   if(latest.game!==serialized)applyRemoteGame(latest);
  }
 }).catch(error=>{
  mp.syncError=true;mp.pendingSerialized=serialized;
  try{localStorage.setItem(PENDING_KEY,JSON.stringify({code:mp.roomCode,revision:expectedRevision,game:serialized}));}catch{}
  setOnlineStatus("No se confirmó la jugada en la nube. La copia local se conserva; reconectate y tocá Reintentar.");
 }).finally(()=>{
  mp.saving=false;mp.busy=false;mp.savingSerialized=null;render();
  const queued=mp.queuedSerialized;mp.queuedSerialized=null;
  if(queued&&queued!==mp.lastCloudGame&&!mp.syncError)saveOnlinePayload(queued,mp.revision);
 });
}
function saveOnlineGame(){
 if(!mp.roomCode||!mpClient||mp.applying||!S||mp.phase!=="playing")return;
 const serialized=JSON.stringify(S);
 if(serialized===mp.lastCloudGame)return;
 if(mp.syncError){mp.pendingSerialized=serialized;try{localStorage.setItem(PENDING_KEY,JSON.stringify({code:mp.roomCode,revision:mp.revision,game:serialized}));}catch{}return;}
 saveOnlinePayload(serialized,mp.revision);
}
async function retryOnlineSave(){
 if(!mpClient||!mp.roomCode)return;
 let pending=mp.pendingSerialized,expected=mp.revision;
 if(!pending){try{const saved=JSON.parse(localStorage.getItem(PENDING_KEY));if(saved?.code===mp.roomCode){pending=saved.game;expected=saved.revision;}}catch{}}
 if(!pending){setOnlineStatus("No hay cambios pendientes para sincronizar.");return;}
 mp.syncError=false;mp.pendingSerialized=pending;
 saveOnlinePayload(pending,Number.isInteger(expected)?expected:mp.revision);
}
function inviteLink(code){
 const url=new URL(location.href);url.search="";url.hash="";url.searchParams.set("sala",code);return url.href;
}
async function copyOnlineInvitation(){
 const text=inviteLink(mp.roomCode);
 try{await navigator.clipboard.writeText(text);setOnlineStatus("Enlace de invitación copiado.");}
 catch{const input=$("onlineInviteLink");if(input){input.value=text;input.hidden=false;input.focus();input.select();setOnlineStatus("Seleccioná y copiá el enlace de invitación.");}}
}
function wireMultiplayerUI(){
 const dialog=$("onlineDialog");if(!dialog)return;
 $("onlineOpen")?.addEventListener("click",async()=>{
  if(!dialog.open)dialog.showModal();
  const retry=$("onlineRetry");if(retry)retry.hidden=!mp.syncError;
  const savedCode=new URLSearchParams(location.search).get("sala");
  if(savedCode&&$("onlineCode"))$("onlineCode").value=savedCode.toUpperCase();
  if(mp.roomCode)await restoreOnlineRoom();
 });
 $("onlineClose")?.addEventListener("click",()=>dialog.close());
 $("onlineCode")?.addEventListener("input",event=>{event.target.value=event.target.value.toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g,"").slice(0,8);});
 $("onlineCreate")?.addEventListener("click",async()=>{
  const name=$("onlineName")?.value||"",mode=$("onlineMode")?.value||"realtime";
  try{
   if(mp.roomCode)throw Error("Ya tenés una sala activa. Volvé a ella o salí de esa sesión antes de crear otra.");
   setOnlineStatus("Creando la sala…");
   const client=await ensureMultiplayer(),result=await client.createRoom(name,mode);
   mp.uid=result.uid;mp.roomCode=result.code;mp.hostUid=result.uid;mp.mode=mode;mp.phase="waiting";
   saveRoomReference();if(mp.room)renderOnlineLobby(mp.room);setOnlineStatus("Sala creada. Compartí el código con los demás participantes.");
  }catch(error){setOnlineStatus(error.message||"No se pudo crear la sala.");}
 });
 $("onlineJoin")?.addEventListener("click",async()=>{
  const name=$("onlineName")?.value||"",code=$("onlineCode")?.value||"";
  try{
   if(mp.roomCode&&mp.roomCode!==String(code).trim().toUpperCase())throw Error("Ya estás en otra sala. Salí de esa sesión antes de unirte a una distinta.");
   setOnlineStatus("Buscando la sala…");
   const client=await ensureMultiplayer(),result=await client.joinRoom(code,name);
   mp.uid=result.uid;mp.roomCode=result.code;saveRoomReference();if(mp.room)renderOnlineLobby(mp.room);
   if(result.persistenceLimited)setOnlineStatus("Sesión limitada al período de la pestaña del navegador.");
  }catch(error){setOnlineStatus(error.message||"No se pudo ingresar a la sala.");}
 });
 $("onlineStart")?.addEventListener("click",async()=>{
  if(!mp.roomCode||mp.busy)return;
  try{
   const entries=mp.players.map(p=>({uid:p.uid,name:p.name}));
   if(entries.length<2||entries.length>6)throw Error("La sala necesita entre dos y seis participantes.");
   const palette=normalizeColors([],entries.length);
   const game=createGameState(entries,palette);
   mp.busy=true;mpClient&&setOnlineStatus("Iniciando la partida…");
   const result=await mpClient.startGame(mp.roomCode,game);
   S=game;mp.revision=result.revision;mp.phase="playing";mp.lastCloudGame=result.serialized;
   mp.busy=false;saveRoomReference();saveLocalState();if(dialog.open)dialog.close();render();
  }catch(error){mp.busy=false;setOnlineStatus(error.message||"No se pudo iniciar la partida.");}
 });
 $("onlineCancel")?.addEventListener("click",async()=>{
  if(!mpClient||!mp.roomCode)return;
  try{
   await mpClient.cancelWaitingRoom(mp.roomCode);
   mpClient.stopWatching();mp.roomCode=null;mp.uid=null;mp.hostUid=null;mp.phase=null;mp.lastCloudGame=null;
   clearRoomReference();if(dialog.open)dialog.close();setOnlineStatus("Sala cancelada.");
  }catch(error){setOnlineStatus(error.message||"No se pudo cancelar la sala.");}
 });
 $("onlineCopyInvite")?.addEventListener("click",copyOnlineInvitation);
 $("onlineRetry")?.addEventListener("click",retryOnlineSave);
 $("onlineConflictDownload")?.addEventListener("click",downloadOnlineConflict);
 const savedConflict=localStorage.getItem(CONFLICT_KEY);
 if(savedConflict){mp.conflict=true;if($("onlineConflictDownload"))$("onlineConflictDownload").hidden=false;}
 const inviteCode=new URLSearchParams(location.search).get("sala");
 if(inviteCode&&$("onlineCode")){$("onlineCode").value=inviteCode.toUpperCase();dialog.showModal();}
 window.addEventListener("online",()=>{if(mp.syncError)retryOnlineSave();else restoreOnlineRoom();});
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&mp.roomCode){if(mp.syncError)retryOnlineSave();else restoreOnlineRoom();}});
}
(async()=>{try{const [q,c]=await Promise.all([fetch("data/questions.json"),fetch("data/cards.json")]);if(!q.ok||!c.ok)throw Error("No se pudieron cargar los datos");Q=await q.json();let data=await c.json();C=data.providencia;J=data.comodines;wireGameBackup();wireMultiplayerUI();try{
 const savedRoom=JSON.parse(localStorage.getItem(ROOM_KEY));
 if(savedRoom?.code){mp.roomCode=savedRoom.code;mp.mode=savedRoom.mode||"realtime";mp.uid=null;mp.hostUid=null;S=JSON.parse(localStorage.getItem(ONLINE_KEY));}
 else S=JSON.parse(localStorage.getItem(KEY));
 if(S===null||S===undefined)S=null;if(S&&(!S.players||!S.order||!S.phase))S=null;if(S){const restoredColors=normalizeColors(S.players.map(playerColorIndex),S.players.length);S.players.forEach((p,i)=>p.colorIndex=restoredColors[i]);S.responseReview??=null;S.pending??=[];S.seconds=60;delete S.conductor;S.martyrOwners??=(S.martyr?[S.order[S.index]]:[]);S.passFrom??=(S.passed?S.order[S.index]:null);S.discardCount=S.phase==="answer"&&S.hidden?.length?1:0;if(S.phase==="answer"&&S.hidden?.length>2)S.hidden=S.hidden.slice(0,2);S.extraMinutes??=(S.timeExtended?1:0);S.questionSeen??=!!S.qid;if(S.phase==="ready"||S.phase==="judge")startAnswer();if(S.phase==="answer"){S.showOptions=true;if(!Array.isArray(S.optionOrder)||S.optionOrder.length!==4)S.optionOrder=[0,1,2,3]}persist()}}catch{S=null}render();setInterval(()=>{if(S?.phase!=="answer"||pending()||S.deadline===null)return;const left=Math.max(0,Math.ceil((S.deadline-Date.now())/1000));paintClock();if(left===0&&mayAct()){answer(false,true);persist();render()}},250);
 import("./cloud.mjs").then(m=>m.initCloud()).catch(e=>{const el=$("cloudStatus");if(el)el.textContent="Cuenta no disponible: "+e.message;});
 if(mp.roomCode&&navigator.onLine)restoreOnlineRoom();}catch(e){host.textContent="Error al cargar el juego: "+e.message}})();
