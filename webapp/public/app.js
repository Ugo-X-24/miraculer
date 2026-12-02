const IMG={bee:"/symbols/bee.webp",butterfly:"/symbols/butterfly.webp",cat:"/symbols/cat.webp",dragon:"/symbols/dragon.webp",fox:"/symbols/fox.webp",goat:"/symbols/goat.webp",horse:"/symbols/horse.webp",ladybug:"/symbols/ladybug.webp",monkey:"/symbols/monkey.webp",mouse:"/symbols/mouse.webp",ox:"/symbols/ox.webp",peacock:"/symbols/peacock.webp",pig:"/symbols/pig.webp",rabbit:"/symbols/rabbit.webp",rooster:"/symbols/rooster.webp",snake:"/symbols/snake.webp",squirrel:"/symbols/squirrel.webp",tiger:"/symbols/tiger.webp",turtle:"/symbols/turtle.webp"};

const M=[["bee", "Bee", "🐝", "#ffd23f", "Pollen — the Kwami of Subjection.", "Venom: paralyses a target.", "A spinning top used to attack and travel.", "Chloé Bourgeois (Queen Bee), among others.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["butterfly", "Butterfly", "🦋", "#b06bff", "Nooroo — the Kwami of Transmission.", "Akumatization: turns emotions into powers.", "A cane that conceals a butterfly-shaped tool.", "Gabriel Agreste (Hawk Moth).", "Origins, Stormy Weather and more.", "Details can be added with Edit page."], ["mouse", "Mouse", "🐭", "#c9c9d6", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["ox", "Ox", "🐂", "#4fc3ff", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["cat", "Black Cat", "🐱", "#5dff6a", "Plagg — the Kwami of Destruction.", "Cataclysm: destroys whatever the holder touches.", "An extendable baton that doubles as a phone and a staff.", "Adrien Agreste (Cat Noir).", "The Bubbler, Stormy Weather, Origins.", "Paired with the Ladybug Miraculous, it unlocks the Wish."], ["fox", "Fox", "🦊", "#ff8a2b", "Trixx — the Kwami of Illusion.", "Mirage: casts illusions that feel real.", "A flute used to create illusions.", "Alya Césaire (Rena Rouge).", "Details can be added with Edit page.", "Details can be added with Edit page."], ["peacock", "Peacock", "🦚", "#3d7bff", "Duusu — the Kwami of Emotion.", "Amokization: creates emotion-fuelled minions.", "A fan that gathers emotion energy.", "Nathalie Sancoeur (Mayura).", "Details can be added with Edit page.", "Details can be added with Edit page."], ["pig", "Pig", "🐷", "#ff7ab8", "Daizzi — the Kwami of Indulgence.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["dragon", "Dragon", "🐉", "#ff3b3b", "Longg — the Kwami of Wind.", "Dragon Wind: commands the wind.", "Bracelets that shape air and fly.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["rooster", "Rooster", "🐓", "#ff9f1c", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["rabbit", "Rabbit", "🐰", "#7ad8ff", "Fluff — the Kwami of Time.", "Burrow: opens portals through time and space.", "A pocket watch used to jump short distances.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["squirrel", "Squirrel", "🐿️", "#e0662a", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["goat", "Goat", "🐐", "#f2f2f2", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["horse", "Horse", "🐴", "#4d6bff", "Details can be added with Edit page.", "Jump: leaps across any distance.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["snake", "Snake", "🐍", "#3cff9a", "Sass — the Kwami of Second Chance.", "Second Chance: rewinds a short moment in time.", "A lyre played to turn back time.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["tiger", "Tiger", "🐯", "#ff7a00", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["ladybug", "Ladybug", "🐞", "#ff2d55", "Tikki — the Kwami of Creation.", "Lucky Charm: summons an object that helps defeat the enemy. Miraculous Ladybug: repairs all damage after a battle.", "A magic yo-yo, used to swing, shield, communicate and purify akumas.", "Marinette Dupain-Cheng (Ladybug), and earlier holders across history.", "Origins, Stormy Weather, Lady Wifi, Mayura, Miracle Queen and many more.", "Combined with the Black Cat Miraculous, its holder can make any wish — at a price."], ["monkey", "Monkey", "🐒", "#c08a3e", "Xuppu — the Kwami of Illusion’s opposite: Uproar.", "Uproar: creates chaos around a target.", "A staff for fighting and flying.", "Details can be added with Edit page.", "Details can be added with Edit page.", "Details can be added with Edit page."], ["turtle", "Turtle", "🐢", "#39d98a", "Wayzz — the Kwami of Protection.", "Shelter: a protective shield.", "A shield.", "Master Fu; later Nino Lahiffe (Carapace).", "Details can be added with Edit page.", "The Miracle Box was guarded by its holder."]];
const LABELS=["Kwami","Powers","Weapon","Holders","Episodes","Secrets"],N=M.length,SK=M.map(m=>m[0]);
const $=id=>document.getElementById(id);
const IC={sym:'<rect x="4" y="4" width="16" height="16" rx="2"/>',msg:'<path d="M4 20l1.5-4.5A8 8 0 1 1 8.5 18.5z"/>',plan:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>'};
[["bSym","sym"],["bMsg","msg"],["bPlan","plan"],["bBell","bell"],["bSet","gear"],["bFull","full"],["bBack","back"]].forEach(([id,k])=>$(id).innerHTML='<svg viewBox="0 0 24 24">'+IC[k]+'</svg>');
const orbit=$("orbit"),stage=$("stage");
const syms=M.map((m,i)=>{const a=360/N*i,b=document.createElement("button");b.className="yoyo-sym";b.type="button";b.title=m[1];b.setAttribute("aria-label","Open "+m[1]);
 b.style.cssText=`--c:${m[3]};--d:${i*.12}s;transform:rotateY(${a}deg) translateZ(var(--orbit-r)) rotateY(calc(${-a}deg - var(--spin,0deg))) rotateX(14deg)`;
 const im=new Image();im.alt="";im.src=IMG[m[0]];b.appendChild(im);b.onclick=()=>{if(moved<6)onTap(i);};orbit.appendChild(b);return b;});
let spin=0,vel=0,drag=false,lastX=0,moved=99;
stage.addEventListener("pointerdown",e=>{drag=true;lastX=e.clientX;moved=0;vel=0;});
addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-lastX;lastX=e.clientX;moved+=Math.abs(dx);spin+=dx*.5;vel=dx*.5;});
addEventListener("pointerup",()=>{drag=false;});
(function tick(){if(!drag){spin+=vel;vel*=.95;if(Math.abs(vel)<.04)spin+=.12;}orbit.style.setProperty("--spin",spin+"deg");syms.forEach((b,i)=>b.style.opacity=.4+.6*(Math.cos((360/N*i+spin)*Math.PI/180)+1)/2);requestAnimationFrame(tick);})();
/* state */
let db,room,user,myId=null,isOwner=false,slots={},online=new Set(),names={},call=null,toastT,pc,stream,actx,ringI,pend=[],lastSym;
const iOf=k=>SK.indexOf(k),myKey=()=>SK.find(k=>slots[k]&&slots[k].uid===myId)||null;
const holder=k=>(slots[k]&&names[slots[k].uid])||M[iOf(k)][1];
const send=m=>fetch("/api/signal",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(m)}).then(r=>r.json()).then(j=>{if(m.t==="ring"&&j&&j.delivered===false&&call&&call.peer===m.to){toast(holder(m.to)+" is offline");endCall(false);}}).catch(()=>toast("Connection problem"));
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("on"),3000);}
function paint(){const me=myKey();syms.forEach((el,i)=>{const k=SK[i];el.classList.toggle("free",!slots[k]);el.classList.toggle("on",online.has(k));el.classList.toggle("me",k===me);});
 $("who").textContent=!db?"Preview only — sign-in features unavailable":me?"You are "+M[iOf(me)][1]+(me==="turtle"?" · Admin":""):"Tap here and enter your invite code to join";
 $("bMe").innerHTML=me?'<img alt="" src="'+IMG[me]+'">':'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';}
/* calling */
function onTap(i){const k=SK[i],me=myKey();
 if(!db){toast("Sign-in features unavailable here");return openDetail(i);}
 if(!me){toast("Enter your invite code first");openP();return;}
 if(k===me){toast("That’s your own symbol");return openDetail(i);}
 if(!slots[k]){toast("Nobody uses this symbol yet");return openDetail(i);}
 if(call)return;if(!online.has(k))toast(holder(k)+" may be offline — trying anyway");
 call={peer:k,state:"out"};showCallUI(k,"Calling "+holder(k)+"…",false);send({t:"ring",to:k,from:me});
 call.rt=setInterval(()=>send({t:"ring",to:k,from:me}),3000);call.timer=setTimeout(()=>{toast("No answer");send({t:"end",to:k,from:me});endCall(false);},30000);}
function showCallUI(k,label,inc){const m=M[iOf(k)],u=$("callUI");u.style.setProperty("--c",m[3]);$("cIcon").innerHTML='<img alt="" src="'+IMG[m[0]]+'">';$("cName").textContent=m[1]+" Miraculous";$("cLabel").textContent=label;$("cIn").style.display=inc?"flex":"none";$("cOut").style.display=inc?"none":"flex";u.classList.add("on");}
function ringtone(on){clearInterval(ringI);if(!on)return;const b=()=>{try{actx=actx||new AudioContext();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=720;g.gain.value=.08;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+.25);navigator.vibrate&&navigator.vibrate(200);}catch(e){}};b();ringI=setInterval(b,1200);}
function onSignal(msg){const d=msg.data||{},me=myKey();if(msg.isMe||!me||!d||d.to!==me)return;
 if(d.t==="ring"){if(call){send({t:call.peer===d.from&&call.state==="in"?"ringing":"busy",to:d.from,from:me});return;}call={peer:d.from,state:"in"};send({t:"ringing",to:d.from,from:me});showCallUI(d.from,"Incoming call · "+holder(d.from),true);ringtone(true);
  try{if(document.hidden&&Notification.permission==="granted")new Notification(holder(d.from)+" is calling");}catch(e){}call.timer=setTimeout(()=>endCall(false),30000);}
 else if(call&&d.from===call.peer){
  if(d.t==="ringing"){clearInterval(call.rt);$("cLabel").textContent="Ringing "+holder(d.from)+"…";}
  else if(d.t==="accept"){live();startRTC(true);}
  else if(d.t==="decline"||d.t==="busy"){toast(d.t==="busy"?"Line busy":"Call declined");endCall(false);}
  else if(d.t==="end"){toast("Call ended");endCall(false);}
  else rtcSignal(d);}}
function live(){clearTimeout(call.timer);clearInterval(call.rt);ringtone(false);call.state="live";showCallUI(call.peer,"Connected · "+holder(call.peer),false);}
$("accept").onclick=()=>{send({t:"accept",to:call.peer,from:myKey()});live();startRTC(false);};
$("decline").onclick=()=>{send({t:"decline",to:call.peer,from:myKey()});endCall(false);};$("hang").onclick=()=>endCall(true);
function endCall(n){if(!call)return;if(n)send({t:"end",to:call.peer,from:myKey()});clearTimeout(call.timer);clearInterval(call.rt);ringtone(false);try{pc&&pc.close();stream&&stream.getTracks().forEach(t=>t.stop());}catch(e){}pc=stream=null;pend=[];call=null;$("callUI").classList.remove("on");}
async function startRTC(caller){try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}catch(e){toast("Connected without audio (mic unavailable)");return;}
 pc=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]});stream.getTracks().forEach(t=>pc.addTrack(t,stream));pc.ontrack=e=>{$("remote").srcObject=e.streams[0];};
 pc.onicecandidate=e=>e.candidate&&call&&send({t:"ice",to:call.peer,from:myKey(),c:e.candidate.toJSON()});
 if(caller){const o=await pc.createOffer();await pc.setLocalDescription(o);send({t:"sdp",to:call.peer,from:myKey(),s:{type:o.type,sdp:o.sdp}});}
 pend.splice(0).forEach(rtcSignal);}
async function rtcSignal(d){if(!pc){pend.push(d);return;}try{if(d.t==="sdp"){await pc.setRemoteDescription(d.s);if(d.s.type==="offer"){const a=await pc.createAnswer();await pc.setLocalDescription(a);send({t:"sdp",to:call.peer,from:myKey(),s:{type:a.type,sdp:a.sdp}});}}else if(d.t==="ice")await pc.addIceCandidate(d.c);}catch(e){}}
/* people / invites (server API) */
let codes={};
async function api(p,b){const r=await fetch("/api/"+p,{method:b?"POST":"GET",headers:b?{"Content-Type":"application/json"}:{},body:b?JSON.stringify(b):undefined});let j={};try{j=await r.json();}catch(e){}if(!r.ok)throw new Error(j.error||"Request failed");return j;}
const fail=e=>toast(e.message||"Something went wrong");
async function loadInvites(){if(myKey()!=="turtle")return;try{codes=(await api("invites",null)).invites;}catch(e){}}
async function invite(k){try{codes[k]=(await api("invite",{sym:k})).code;renderPeople();}catch(e){fail(e);}}
async function cancelInvite(k){try{await api("cancel",{sym:k});delete codes[k];renderPeople();}catch(e){fail(e);}}
async function removeSeat(k){if(!confirm("Remove "+M[iOf(k)][1]+"? They will be logged out and the symbol becomes free."))return;try{await api("remove",{sym:k});delete codes[k];}catch(e){fail(e);}}
function shareText(k){return "Your Symbols login\nUsername: "+k+"\nInvite code: "+codes[k]+"\nOpen: "+location.origin+"\nChoose “First time? Join”, enter the username and code, then pick your own password.";}
function renderPeople(){const me=myKey(),admin=me==="turtle";$("pCount").textContent=Object.keys(slots).length+"/"+N+" seats used";const box=$("pRows");box.innerHTML="";
 M.forEach((m,i)=>{const k=m[0],s=slots[k],r=document.createElement("div");r.className="row";const a=new Image();a.alt="";a.src=IMG[k];const n=document.createElement("span");n.textContent=m[1];const e=document.createElement("em");
  const add=(t,f)=>{const b=document.createElement("button");b.className="btn";b.textContent=t;b.onclick=f;r.appendChild(b);};
  if(s){e.textContent=k===me?"you":online.has(k)?"online ●":"offline";r.append(a,n,e);
   if(k!==me){add("Call",()=>{$("people").classList.remove("on");onTap(i);});if(admin)add("Remove",()=>removeSeat(k));}}
  else if(admin&&codes[k]){const c=document.createElement("code");c.textContent=codes[k];e.appendChild(c);r.append(a,n,e);
   add("Copy",()=>{const t=shareText(k);try{navigator.clipboard.writeText(t).then(()=>toast("Login details copied"),()=>toast("Code: "+codes[k]));}catch(x){toast("Code: "+codes[k]);}});add("Cancel",()=>cancelInvite(k));}
  else{e.textContent="— open —";r.append(a,n,e);if(admin)add("Invite",()=>invite(k));}
  box.appendChild(r);});}
const openP=()=>{renderPeople();$("people").classList.add("on");};
$("bMsg").onclick=$("bHome").onclick=openP;$("pClose").onclick=()=>$("people").classList.remove("on");
$("bSym").onclick=()=>{["people","detail"].forEach(i=>$(i).classList.remove("on"));};$("bBack").onclick=$("bSym").onclick;
$("bMe").onclick=()=>{const m=myKey();m?openDetail(iOf(m)):openP();};
$("bPlan").onclick=()=>toast("Coming soon");$("bSet").onclick=()=>$("settings").classList.add("on");
$("bBell").onclick=async()=>{try{const p=await Notification.requestPermission();toast(p==="granted"?"Call notifications on":"Notifications blocked");}catch(e){toast("Notifications unavailable here");}};
$("bFull").onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();}catch(e){}};
/* detail */
function openDetail(i){const m=M[i],d=$("detail");d.style.setProperty("--c",m[3]);$("dName").innerHTML='<img class="dimg" alt="" src="'+IMG[m[0]]+'"> '+m[1]+"<br>Miraculous";
 $("dBody").innerHTML=LABELS.map((l,k)=>`<h3>${l}</h3><p class="f" data-k="${k}"></p>`).join("");$("dBody").querySelectorAll(".f").forEach(f=>f.textContent=m[4+ +f.dataset.k]);
 $("dEdit").textContent="✎ Edit page";$("dEdit").dataset.i=i;d.classList.add("on");d.scrollTop=0;}
$("dEdit").onclick=()=>{const fs=[...$("dBody").querySelectorAll(".f")],on=fs[0].isContentEditable,i=+$("dEdit").dataset.i;
 if(on){fs.forEach(f=>{M[i][4+ +f.dataset.k]=f.textContent;f.contentEditable=false;});$("dEdit").textContent="✎ Edit page";}else{fs.forEach(f=>f.contentEditable=true);$("dEdit").textContent="✓ Save";}};
$("dBack").onclick=()=>$("detail").classList.remove("on");
/* backend: login + live updates */
function applyState(st){slots={};online=new Set();st.seats.forEach(x=>{if(x.taken)slots[x.sym]={uid:x.sym};if(x.online)online.add(x.sym);});paint();if($("people").classList.contains("on"))renderPeople();}
let es;function connect(){if(es)es.close();es=new EventSource("/api/events");es.addEventListener("state",e=>applyState(JSON.parse(e.data)));es.addEventListener("signal",e=>onSignal({data:JSON.parse(e.data)}));}
async function start(){try{const me=await api("me",null);myId=me.user;isOwner=me.admin;db=true;$("login").classList.remove("on");applyState(await api("state",null));connect();loadInvites();}catch(e){$("login").classList.add("on");}}
let mode="in";
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{mode=t.dataset.t;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===t));$("lCode").style.display=mode==="join"?"block":"none";$("lPass").placeholder=mode==="join"?"Choose a password":"Password";$("lGo").textContent=mode==="join"?"Join":"Log in";$("lMsg").textContent="";});
async function go(){$("lMsg").textContent="";try{await api(mode==="join"?"join":"login",{username:$("lUser").value,code:$("lCode").value,password:$("lPass").value});$("lPass").value="";$("lCode").value="";await start();}catch(e){$("lMsg").textContent=e.message;}}
$("lGo").onclick=go;["lUser","lCode","lPass"].forEach(i=>$(i).onkeydown=e=>{if(e.key==="Enter")go();});
$("sLogout").onclick=async()=>{try{await api("logout",{});}catch(e){}location.reload();};
$("sSave").onclick=async()=>{try{await api("password",{old:$("sOld").value,new:$("sNew").value});$("sOld").value=$("sNew").value="";toast("Password changed");$("settings").classList.remove("on");}catch(e){fail(e);}};
$("sClose").onclick=()=>$("settings").classList.remove("on");
paint();start();
