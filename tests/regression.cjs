const assert=require("node:assert/strict");const fs=require("node:fs");const path=require("node:path");const root=path.resolve(__dirname,"..");const read=p=>fs.readFileSync(path.join(root,p),"utf8");const Q=JSON.parse(read("data/questions.json")),cards=JSON.parse(read("data/cards.json"));
assert.equal(Q.length,258);assert.equal(new Set(Q.map(q=>q.id)).size,258);assert.ok(Q.every(q=>q.options.length===4&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<4&&q.explanation&&q.reference));
const engine=new Function("document","localStorage","prompt","confirm","questions","cards",read("game.js").split("(async()=>{try{const [q,c]")[0]+ "Q=questions;C=cards.providencia;J=cards.comodines;return {set:s=>S=s,begin,startAnswer,jokerAction,canUseJoker,answer,resolvePending,pending,draw,discern,next,reviewRows,unusedAnnex,movementMessages,playerColorIndex,playerColor,normalizeColors,chooseColor,swapColors,initialDirections,startInDirection};")({getElementById:()=>({})},{},()=>"1",()=>true,Q,cards);
function ready(){let s={players:[0,1].map(id=>({id,name:"P"+id,pos:1,jokers:["descarta-dos","descarta-dos","pasa-pregunta","pasa-respuesta","tiempo-extra","tiempo-extra","martirio"],held:[],skip:0,extra:0})),order:[0,1],index:0,round:1,winners:[],used:[],deck:cards.providencia.map(x=>x.id),log:[],seconds:60};engine.set(s);engine.begin();s.qid="111";engine.startAnswer();return s}
let s=ready();assert.ok(engine.jokerAction("descarta-dos"));assert.equal(s.hidden.length,2);assert.ok(!s.hidden.includes(Q.find(q=>q.id==="111").correct));assert.ok(!engine.jokerAction("descarta-dos"));assert.equal(s.players[0].jokers.filter(x=>x==="descarta-dos").length,1);
engine.jokerAction("tiempo-extra");engine.jokerAction("tiempo-extra");engine.jokerAction("pasa-pregunta");s.qid="112";engine.startAnswer();assert.equal(s.hidden.length,0);assert.ok(s.deadline-Date.now()>179000);assert.ok(engine.jokerAction("descarta-dos"));assert.equal(s.hidden.length,2);assert.ok(!s.hidden.includes(Q.find(q=>q.id==="112").correct));const hidden=s.hidden.join();assert.ok(engine.jokerAction("pasa-respuesta"));assert.ok(engine.resolvePending(1));assert.equal(s.hidden.join(),hidden);assert.ok(!engine.jokerAction("descarta-dos"));assert.ok(!engine.jokerAction("pasa-respuesta"));
s=ready();assert.ok(engine.jokerAction("pasa-respuesta"));assert.ok(engine.resolvePending(1));assert.ok(engine.jokerAction("descarta-dos"));assert.equal(s.hidden.length,2);
s=ready();engine.begin();assert.ok(engine.jokerAction("martirio"));s.qid="111";engine.startAnswer();assert.ok(!engine.jokerAction("pasa-respuesta"));engine.answer(true);assert.equal(s.players[0].pos,3);
console.log("Banco completo y reglas de comodines: pruebas satisfactorias.");
s=ready();s.players[0].pos=4;s.deck=["generosidad"];engine.answer(true);assert.equal(engine.pending().kind,"card");assert.equal(s.players[0].extra,0);engine.next();assert.equal(s.index,0);engine.resolvePending(true);assert.equal(engine.pending().kind,"giveTarget");engine.resolvePending(1);assert.equal(engine.pending().kind,"giveJoker");engine.resolvePending(2);assert.equal(s.players[0].extra,1);assert.equal(s.players[0].jokers.length,6);
s=ready();assert.ok(engine.jokerAction("pasa-respuesta"));assert.equal(s.deadline,null);engine.resolvePending(null);assert.ok(s.deadline>Date.now());assert.ok(s.players[0].jokers.includes("pasa-respuesta"));
console.log("Diálogos y Providencia: pruebas satisfactorias.");

s=ready();let q=Q.find(q=>q.id==="111");let wrong=(q.correct+1)%4;engine.answer(false,false,wrong);let rows=engine.reviewRows(q,s.responseReview,s.optionOrder);assert.equal(rows.length,4);assert.equal(rows.find(x=>x.index===wrong).state,"wrong");assert.equal(rows.find(x=>x.index===q.correct).state,"correct");assert.equal(JSON.parse(JSON.stringify(s)).responseReview.selected,wrong);engine.next();assert.equal(s.responseReview,null);
s=ready();engine.answer(false,true,null);assert.ok(engine.reviewRows(q,s.responseReview,s.optionOrder).every(x=>x.state!=="wrong"));
s=ready();engine.jokerAction("descarta-dos");engine.answer(true,false,q.correct);assert.equal(engine.reviewRows(q,s.responseReview,s.optionOrder).filter(x=>x.state==="discarded").length,2);
console.log("Revisión visual de respuestas: pruebas satisfactorias.");

// Final de ronda: Generosidad Compartida puede ceder a quien llegó al Cielo.
function finalRound(full=false){let s={players:[{id:0,name:"P0",pos:21,jokers:full?cards.comodines.flatMap(j=>[j.id,j.id]):["descarta-dos"],held:[],skip:0,extra:0},{id:1,name:"P1",pos:4,jokers:["pasa-pregunta"],held:[],skip:0,extra:0}],order:[0,1],index:0,round:1,winners:[],used:[],deck:["generosidad"],log:[],seconds:60};engine.set(s);engine.begin();s.qid="111";engine.startAnswer();engine.answer(true);engine.next();s.qid="112";engine.startAnswer();engine.answer(true);return s}
s=finalRound();assert.equal(engine.pending().kind,"card");engine.next();assert.equal(s.index,1);engine.resolvePending(true);assert.equal(engine.pending().kind,"giveTarget");assert.ok(engine.pending().items.some(x=>x.value===0));engine.next();assert.equal(s.phase,"result");engine.resolvePending(0);assert.equal(engine.pending().kind,"giveJoker");engine.resolvePending(0);assert.equal(s.players[1].extra,1);assert.ok(s.players[0].jokers.includes("pasa-pregunta"));engine.next();assert.equal(s.phase,"pre");assert.equal(s.index,1);assert.equal(s.round,1);s.players[1].pos=21;s.qid="113";engine.startAnswer();engine.answer(true);engine.next();assert.equal(s.phase,"win");assert.equal(s.winners.join(),"0,1");
s=finalRound(true);engine.resolvePending(true);assert.equal(engine.pending().kind,"notice");assert.equal(s.players[1].extra,1);assert.equal(s.players[1].jokers.length,1);engine.resolvePending(true);engine.next();assert.equal(s.phase,"pre");assert.equal(s.index,1);
s=finalRound();s.players[1].jokers=[];engine.resolvePending(true);assert.equal(engine.pending().kind,"reward");engine.resolvePending("martirio");engine.next();assert.equal(s.phase,"win");assert.ok(s.players[1].jokers.includes("martirio"));
console.log("Final de ronda y Generosidad Compartida: pruebas satisfactorias.");

// Selección aleatoria sin repetición y desplazamiento real de la respuesta.
s=ready();let annexIds=new Set();for(let i=0;i<42;i++){const a=engine.unusedAnnex();assert.ok(a.id.startsWith("A"));annexIds.add(a.id);s.used.push(a.id)}assert.equal(annexIds.size,42);assert.equal(engine.unusedAnnex(),null);
s=ready();engine.answer(true,false,q.correct);assert.equal(engine.movementMessages(s.responseReview).join(),"Avanzaste 1 casillero.");
s=ready();engine.answer(false,false,wrong);assert.equal(engine.movementMessages(s.responseReview).join(),"Permanecés en tu casillero.");
s=ready();engine.begin();engine.jokerAction("martirio");s.qid="111";engine.startAnswer();engine.answer(true);assert.equal(engine.movementMessages(s.responseReview).join(),"Avanzaste 2 casilleros.");
s=ready();s.players[0].pos=21;s.players[0].held=["confianza"];engine.answer(true);assert.equal(engine.movementMessages(s.responseReview).join(),"Avanzaste 1 casillero.");
s=ready();engine.jokerAction("pasa-respuesta");engine.resolvePending(1);engine.answer(false);assert.ok(engine.movementMessages(s.responseReview).includes("P0 avanzó 1 casillero."));
console.log("Anexo sin repetición y desplazamiento real: pruebas satisfactorias.");

// Colores: asignación, exclusividad, intercambio, reducción/ampliación y partidas antiguas.
assert.equal(engine.normalizeColors([],6).join(),"0,1,2,3,4,5");
assert.equal(engine.chooseColor([0,1],0,5).join(),"5,1");assert.equal(engine.chooseColor([0,1],0,1),null);
assert.equal(engine.swapColors([0,1,2,3,4,5],0,5).join(),"5,1,2,3,4,0");
assert.equal(engine.normalizeColors([5,1],4).join(),"5,1,2,3");
assert.equal(new Set(engine.normalizeColors([5,5,7],6)).size,6);
assert.equal(engine.playerColor({id:1}),"#e74b4b");assert.equal(engine.playerColor({id:0,colorIndex:5}),"#79bcff");
assert.equal(engine.playerColorIndex(JSON.parse(JSON.stringify({id:0,colorIndex:5}))),5);
console.log("Selección y persistencia de peones: pruebas satisfactorias.");

// La elección de sentido es redundante con dos jugadores.
assert.equal(engine.initialDirections(2).map(x=>x[1]).join(),"Comenzar");
for(let n=3;n<=6;n++)assert.equal(engine.initialDirections(n).map(x=>x[1]).join(),"Horario,Antihorario");
for(let starter=0;starter<2;starter++){s=ready();s.starter=starter;s.phase="order";s.order=[];engine.startInDirection(1);assert.equal(s.order.join(),[starter,1-starter].join());assert.equal(s.responder,starter);assert.equal(s.phase,"pre");s.phase="result";engine.next();assert.equal(s.responder,1-starter);s.phase="result";engine.next();assert.equal(s.responder,starter);assert.equal(s.round,2)}
for(let n=3;n<=6;n++){s=ready();s.players=Array.from({length:n},(_,id)=>({id,name:"P"+id,pos:0,jokers:[],held:[],skip:0,extra:0}));s.starter=1;for(const direction of [1,-1]){s.phase="order";s.index=0;engine.startInDirection(direction);assert.equal(s.order.join(),Array.from({length:n},(_,i)=>(1+direction*i+n)%n).join());assert.equal(s.responder,1)}}
console.log("Orden inicial de dos a seis jugadores: pruebas satisfactorias.");
