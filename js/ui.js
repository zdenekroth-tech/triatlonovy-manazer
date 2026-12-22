/* Stav hry, obrazovky, bedny a ovládání závodu. */
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),kc=n=>n.toLocaleString('cs')+' Kč';
const hms=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x};
const KEY='tri-manager-1',DN=['Po','Út','St','Čt','Pá','So','Ne'],SN=['Plavání','Kolo','Běh'],SC=['var(--swim)','var(--bike)','var(--run)'];
let S=fresh(),tab=0,r=null,speed=1,last=0,uiT=0,view='map',said=[],seen={},armed=0,scroll=0,clock=0,prevPlace=0,opn=null;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const valid=o=>o&&o.v===2&&o.sk&&o.inv&&o.cr;

const IC={suit:'<path d="M22 10l6 5h8l6-5 9 8-5 26-5-1V56H23V43l-5 1-5-26z" fill="#14233f"/><path d="M27 15h10v28H27z" fill="#1273de"/>',
frame:'<circle cx="15" cy="42" r="11"/><circle cx="49" cy="42" r="11"/><path d="M15 42l10-19 9 19zM25 23h18l-9 19M49 42l-7-24h8M20 20h9"/>',
wheels:'<circle cx="32" cy="32" r="23" stroke-width="8"/><path d="M32 12v40M12 32h40M18 18l28 28M46 18L18 46" stroke-width="2"/>',
helmet:'<path d="M8 38C10 18 30 10 46 20l12 14-10 6z" fill="#fff"/><path d="M14 38h36M24 20l8 12M38 18l4 14" stroke="#14233f"/><path d="M20 40l6 12 10-11"/>',
shoes:'<path d="M8 24l12-6 8 12 24 8c5 2 5 8 4 10H9z" fill="#ffc91f"/><path d="M8 48h48" stroke-width="6"/><path d="M26 28l6-5M32 32l5-5" stroke="#14233f"/>',
food:'<path d="M23 20h18l3 9v27H20V29z" fill="#fff"/><path d="M26 20v-9h12v9M20 36h24" stroke="#e23b26" stroke-width="5"/>',
watch:'<path d="M24 6h16v52H24z" fill="#14233f"/><circle cx="32" cy="32" r="16" fill="#14233f"/><path d="M32 23v10l7 4"/>',
coach:'<circle cx="25" cy="38" r="15" fill="#ffc91f"/><path d="M25 23h31v11H38"/><circle cx="25" cy="38" r="5" fill="#14233f"/><path d="M16 14l-3-6M26 13V6M36 14l4-6"/>',
f_swim:'<circle cx="42" cy="22" r="7" fill="#fff"/><path d="M12 32l14-12 14 14M6 42q8-7 16 0t16 0 18 0M6 53q8-7 16 0t16 0 18 0"/>',f_run:'<circle cx="38" cy="12" r="6" fill="#fff"/><path d="M34 22l-6 16 11 7-3 13M28 38l-7 10H9M34 23l-12 5-3 8M35 25l7 8h9"/>',f_end:'<path d="M32 54C6 36 8 14 21 13c6 0 9 4 11 9 2-5 5-9 11-9 13 1 15 23-11 41z" fill="#e23b26"/><path d="M12 33h11l5-8 7 15 5-7h12"/>',
cash:'<path d="M5 17h54v32H5z" fill="#0f8a5f"/><circle cx="32" cy="33" r="9"/><path d="M13 25h4M47 41h4"/>'};IC.f_bike=IC.frame;
const ico=k=>`<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const box=(t,o)=>`<svg viewBox="0 0 160 130" aria-hidden="true"><ellipse cx="80" cy="121" rx="66" ry="7" fill="#0003"/><path d="M18 50h124v68H18z" fill="${CR[t].col}"/><path d="M18 100h124v18H18z" fill="#0002"/><path d="M34 50h14v68H34zM112 50h14v68h-14z" fill="#0c1a3355"/><path d="M12 28q0-14 14-14h108q14 0 14 14v26H12z" fill="${CR[t].col}"/><path d="M12 28q0-14 14-14h108q14 0 14 14z" fill="#fff5"/><path d="M34 14h14v40H34zM112 14h14v40h-14z" fill="#0c1a3355"/><path d="M12 51h136v5H12z" fill="#0c1a3380"/><rect x="66" y="42" width="28" height="30" rx="5" fill="#fff"/><path d="M73 62q3.500-5 7 0t7 0" fill="none" stroke="#1273de" stroke-width="3"/><circle cx="80" cy="52" r="4" fill="#e23b26"/></svg>`;
function draw(){
 $('tS').textContent=S.season+'. sezona, '+(S.ri+1)+'/5';$('tM').textContent=kc(S.money);$('tR').textContent=S.rep;
 const R=RC[S.ri],n=S.cr[0]+S.cr[1]+S.cr[2];if(!r){$('oT').textContent=R.n;$('oP').textContent=R.l+' '+dist(R)+', další závod'}
 [0,1,2].forEach(i=>{$('p'+i).hidden=tab!==i;$('n'+i).setAttribute('aria-selected',tab===i)});$('n0').textContent=n?'Bedny ('+n+')':'Bedny';
 $('crs').innerHTML=CR.map((q,t)=>`<article class="${S.cr[t]?'have':''}">${box(t)}<h3>${q.n}</h3><p class="odds">${q.k} karty. ${RAR.map((x,i)=>x+' '+cz(q.o[i])+' %').join(', ')}.${t?' První karta aspoň '+RAR[t].toLowerCase()+'.':''}</p>${S.cr[t]?`<button class="go" data-op="${t}">Otevřít (${S.cr[t]})</button>`:`<button class="go" disabled>Žádná k otevření</button>`}<button data-by="${t}" ${S.money<crc(S,t)?'disabled':''}>Koupit za ${kc(crc(S,t))}</button></article>`).join('').replace(/5 karty/,'5 karet');
 if(document.activeElement!==$('nm'))$('nm').value=S.name;
 const b=bonus(S);$('skills').innerHTML=Object.entries(SKN2).map(([k,n],i)=>{const c=[...SC,'#0f8a5f'][i];return`<div class="sk"><div><span>${n}</span><span>${cz(Math.min(99,S.sk[k]+b[k]))} <span class="mut">výbava +${cz(b[k])}</span></span></div><div class="bar"><i style="width:${S.sk[k]}%;background:${c}"></i><i style="width:${Math.min(99-S.sk[k],b[k])}%;background:${c}"></i></div></div>`}).join('');
 $('fall').disabled=!canFuse(S);
 $('gear').innerHTML=Object.entries(SL).map(([k,q])=>{const l=best(S,k),v=S.inv[k],sp=spare(S,k),f=v.findIndex((n,i)=>i<3&&n>=3),st=v.map((n,i)=>n-(i===l?1:0)).map((n,i)=>n?n+'× '+RAR[i].toLowerCase():'').filter(Boolean).join(', ');return`<article class="${l<0?'rn':'r'+l}"><div class="hd">${l<0?'':ico(k)}<div><b>${l<0?q.n:q.i[l]}</b>${l<0?'zatím nic':RAR[l]+', '+q.n.toLowerCase()}</div></div><div class="bd"><span>${l<0?'Padá z beden.':Object.entries(q.b).map(([a,x])=>SKN2[a]+' +'+cz(x*BP[l])).join(', ')}</span><span class="mut">${st?'V zásobě: '+st:'Zásoba prázdná'}</span><div class="row">${f>=0?`<button class="buy" data-fu="${k}" data-r="${f}">Sloučit 3 kusy</button>`:''}${sp?`<button data-sl="${k}">Prodat zásobu za ${kc(sp)}</button>`:''}</div></div></article>`}).join('');
 $('cal').innerHTML=RC.slice(0,5).map((q,i)=>{const h=S.hist.find(x=>x.s===S.season&&x.i===i);return`<div class="${i===S.ri?'now':''}"><h3>${q.n}</h3><p class="mut">${q.l}<br>${dist(q)}</p><p class="big">${h?h.p+'. místo':i===S.ri?'Na řadě':'Čeká'}</p></div>`}).join('');
 $('hist').innerHTML=S.hist.length?`<table><tr><th>Závod</th><th>Místo</th><th>Čas</th><th>Prémie</th></tr>${S.hist.slice(0,30).map(h=>`<tr><td>${RC[h.i].n}, ${h.s}. sezona</td><td>${h.p}.</td><td>${hms(h.t)}</td><td>${kc(h.pr)}</td></tr>`).join('')}</table>`:'<p class="mut">Po prvním závodě se tu objeví výsledek.</p>';
 $('reset').textContent=armed?'Opravdu smazat postup?':'Začít novou kariéru'}
function crate(t){opn={t,c:openCrate(S,t),u:[]};save();const e=$('open');e.hidden=false;e.innerHTML=`<div class="big">${CR[t].n}</div><div class="shake">${box(t)}</div>`;setTimeout(reveal,still?0:850)}
function reveal(){if(!opn)return;const all=opn.u.length===opn.c.length,m=S.cr[opn.t];$('open').innerHTML=`<div class="big">${all?'Tohle padlo':'Klepněte na kartu'}</div><div class="cards">${opn.c.map((x,i)=>opn.u.includes(i)?`<div class="card up r${x.r}" ${opn.l===i||opn.l===-1?'':'style="animation:none"'}><small>${RAR[x.r]}</small>${ico(x.ic)}<b>${x.n}</b><small>${x.d}</small><small>${x.nw}</small></div>`:`<button class="card" data-fl="${i}" aria-label="Otočit kartu">${ico('f_swim')}</button>`).join('')}</div>${all?`<div class="row" style="justify-content:center">${m?`<button class="go" data-op="${opn.t}">Otevřít další (${m})</button>`:''}<button id="cls" style="background:#fff;color:#0c1a33">Hotovo</button></div>`:'<button id="flall">Otočit vše</button>'}`;$('open').querySelector('button')?.focus()}
const dist=R=>R.d.map(d=>String(d/1000).replace('.',',')).join(' / ')+' km';

document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id!=='reset')armed=0;
 if(d.t){tab=+d.t}else if(d.op){draw();return crate(+d.op),draw()}else if(d.by){const q=crc(S,d.by);if(S.money>=q){S.money-=q;S.cr[d.by]++}}
 else if(d.fl){opn.u.push(+d.fl);opn.l=+d.fl;return reveal()}else if(b.id==='flall'){opn.u=opn.c.map((_,i)=>i);opn.l=-1;return reveal()}else if(b.id==='cls'){opn=null;$('open').hidden=true}
 else if(d.fu)fuse(S,d.fu,+d.r);else if(b.id==='fall')fuseAll(S);else if(d.sl){const k=d.sl,l=best(S,k);S.money+=spare(S,k);S.inv[k]=S.inv[k].map((_,i)=>i===l?1:0)}
 else if(b.id==='czm')return startRace(5);
 else if(b.id==='train'){S.race=S.ri;return startRace()}
 else if(b.id==='reset'){if(armed){S=fresh();armed=0;tab=0}else armed=1}
 else if(d.m){r.A[0].tempo=+d.m;r.pre?brief():hud();return}else if(d.g){r.A[0].ag=+d.g;r.pre?brief():hud();return}else if(d.o){r.A[0].ord=+d.o;r.A[0].au=0;hud();return}else if(d.w){r.A[0].wheel=+d.w;brief();return}
 else if(b.id==='view'){view=view==='map'?'cam':'map';mode();return}else if(b.id==='auto'){r.A[0].au=!r.A[0].au;hud();return}else if(b.id==='gun'){gun();return}else if(d.s){speed=+d.s;hud();return}
 else if(b.id==='gel'){const a=r.A[0];if(a.gel>0){a.gel--;a.E=Math.min(100,a.E+13);say('Gel je dole, energie jde nahoru.')}hud();return}
 else if(b.id==='skip'){let n=0;r.A[0].au=1;while(r&&r.A[0].ph<5&&n++<2e5)step(r,r.est/3000);finish();return}
 else if(b.id==='done'){r=null;mode();$('race').hidden=true;$('home').hidden=false;tab=0;scrollTo(0,0)}
 else return;
 save();const f=b.id||Object.entries(d).map(([k,v])=>`[data-${k}="${v}"]`)[0];draw();if(!b.isConnected&&f&&f[0]==='[')document.querySelector(f)?.focus({preventScroll:true})});
$('nm').addEventListener('input',e=>{S.name=e.target.value.trim()||'Můj závodník';save()});

function mode(){const m=!!r&&!r.done;$('view').hidden=$('chip').hidden=!m;$('over').hidden=m;cv.className=m&&view==='map'?(r.R.st?'map cz':'map'):'';$('view').textContent=view==='map'?'Kamera':'Mapa';size();if(still)paint()}
function chip(){const a=r.A[0];$('chip').textContent=r.R.n+', '+(r.pre?'před startem':['plavání','depo','kolo','depo','běh','cíl'][a.ph]+(a.ph%2?'':' '+lapOf(r,a)+'/'+r.R.lp[a.ph/2]))+', '+WX[wx(r)].toLowerCase()}
const seg=(k,v,l)=>l.map((x,i)=>`<button data-${k}="${i}" aria-pressed="${v===i}">${x[0]}<small>${x[1]}</small></button>`).join('');
const TT=[['Šetřit','málo energie'],['Tempo','vyrovnaně'],['Naplno','hodně energie']],TG=[['Opatrně','drží odstup'],['Normálně','kousek v závětří'],['Dravě','v háku, hrozí trest']];
function startRace(i){r=makeRace(S,i??S.race);r.test=i===5;r.pre=1;speed=1;said=[];seen={};prevPlace=0;$('home').hidden=true;$('race').hidden=false;$('live').hidden=$('res').hidden=true;$('brief').hidden=false;mode();brief();scrollTo(0,0)}
function brief(){const a=r.A[0],o=r.w1==='rain'?'Déšť má šanci '+Math.round(r.ch*100)+' % přestat.':'Šance na déšť během závodu: '+Math.round(r.ch*100)+' %.';
 $('brief').innerHTML=`<div class="brief"><div><h2>Strategie na závod</h2><p style="margin-top:8px"><b>${WX[r.w1]} na startu.</b> ${o}${r.w1==='hot'?' V horku mizí tekutiny o 40 % rychleji.':''}</p><p class="mut" style="margin-top:8px">${dist(r.R)}. Na kole ${r.R.lp[1]} okruhy, na běhu ${r.R.lp[2]}. ${r.R.st?'Stanice jsou dvě na okruh kola a tři na okruh běhu. Trest za hák se stojí v penalty boxu na běhu.':'V každém je jedna občerstvovačka.'} Gelů v kapse: ${a.gel}.</p></div>
 <div><h3>Kola</h3><div class="seg">${seg('w',a.wheel,[['Univerzální','jistota za deště'],['Vysoká','rychlejší na suchu, v dešti kloužou']])}</div><h3>Úvodní tempo</h3><div class="seg t">${seg('m',a.tempo,TT)}</div><h3>Dravost</h3><div class="seg t">${seg('g',a.ag,TG)}</div></div></div><button class="go" id="gun">Odstartovat</button>`;chip()}
function gun(){r.pre=0;r.live=true;$('brief').hidden=true;$('brief').innerHTML='';$('live').hidden=false;say('Výstřel! Šestnáct závodníků běží do vody.');hud();scrollTo(0,0)}
function say(t){said.unshift(t);said.length=Math.min(4,said.length);$('say').innerHTML=said.map(x=>`<li>${esc(x)}</li>`).join('')}
function press(id,k,v,l){const e=$(id);if(!e.children.length)e.innerHTML=seg(k,v,l);[...e.children].forEach((b,i)=>{b.setAttribute('aria-pressed',v===i);const t=b.lastChild;if(t.textContent!==l[i][1])t.textContent=l[i][1]})}
function hud(){const a=r.A[0],o=order(r),pl=o.indexOf(a)+1,L=r.R.d;
 while(r.msgs.length)say(r.msgs.shift());
 if(a.ph!==seen.ph){seen.ph=a.ph;const m={1:'Z vody na '+pl+'. místě. Neopren dolů!',2:'Na kole. Teď se hlídá tempo.',3:'Druhé depo, '+pl+'. místo. Boty a jde se.',4:'Poslední úsek, běh.'}[a.ph];if(m)say(m)}
 else if(prevPlace&&pl<prevPlace&&a.ph%2===0&&!a.stop)say('Předjíždíte! Průběžně '+pl+'. místo.');prevPlace=pl;
 $('hP').textContent=pl+'.';const q=pl>1?o[pl-2]:o[1];$('hG').textContent=pl>1?hms(gap(r,a,q)):hms(gap(r,q,a));$('hL').textContent=pl>1?'ztráta na závodníka před vámi':'náskok na druhého';$('hC').textContent=hms(r.t);
 $('hE').textContent=Math.round(a.E)+' %';$('hB').style.cssText=`width:${a.E}%;background:${a.E<22?'var(--run)':a.E<50?'var(--bike)':'#0f8a5f'}`;
 $('prog').innerHTML=SN.map((n,i)=>{const f=a.ph>i*2?100:a.ph===i*2?a.d/L[i]*100:0;return`<div><i style="width:${f}%;background:${SC[i]}"></i><span ${f>45?`style="color:${i===1?'#0c1a33':'#fff'}"`:''}>${n}</span></div>`}).join('');
 $('hE2').textContent=Math.round(a.H)+' %';$('hB2').style.cssText=`width:${a.H}%;background:${a.H<25?'var(--run)':'var(--swim)'}`;
 press('tempo','m',a.tempo,TT);press('agr','g',a.ag,TG);press('ord','o',a.ord,[['Projet','bez ztráty'],['Láhev','tekutiny, '+Math.round(r.est/2200)+' s'],['Zastavit','vše, '+Math.round(r.est/420)+' s']]);
 const ta=toAid(r,a);$('tip').textContent=(a.pen?'Čeká vás trest '+Math.round(a.pen)+' s. ':'')+(a.stop>0?'Závodník stojí, ještě '+Math.ceil(a.stop)+' s. ':a.near?'V závětří: '+a.near.n+'. ':'')+(ta!=null?'Občerstvení za '+(ta/1000).toFixed(1).replace('.',',')+' km.':a.ph<2?'První občerstvovačka je na kole.':a.ph===3?'Další občerstvovačka je na běhu.':'V tomto úseku už žádné občerstvení není.');
 $('auto').textContent=a.au?'Asistent zapnutý':'Občerstvení nechat asistentovi';$('auto').setAttribute('aria-pressed',!!a.au);chip();
 $('gel').textContent='Vzít gel ('+a.gel+')';$('gel').disabled=!a.gel;
 if(!$('spd').children.length)$('spd').innerHTML=[0,1,2,4].map(x=>`<button data-s="${x}">${x?x+'×':'Pauza'}</button>`).join('')+'<button id="skip">Přeskočit do cíle</button>';
 [...$('spd').children].forEach(b=>b.dataset.s&&b.setAttribute('aria-pressed',speed==b.dataset.s));
 $('lb').innerHTML=o.map((x,i)=>`<tr class="${x.you?'me':''}"><td>${i+1}</td><td><i class="dot" style="background:${x.c}"></i>${esc(x.n)}</td><td>${['Plavání','Depo','Kolo','Depo','Běh','V cíli'][x.ph]}${x.ph%2?'':' '+lapOf(r,x)}</td><td>${i?'+'+hms(gap(r,x,o[0])):x.ph===5?hms(x.t):'vede'}</td></tr>`).join('')}
function finish(){if(!r||!r.live)return;r.live=false;const a=r.A[0];let n=0;while(r.A.some(x=>x.ph<5)&&n++<2e5)step(r,r.est/2000);
 const o=[...r.A].sort((x,y)=>x.t-y.t),p=o.indexOf(a)+1,w=r.test?null:afterRace(S,r,p,a.t);save();draw();$('live').hidden=true;$('res').hidden=false;r.done=1;mode();
 $('oT').textContent=p===1?'Vítězství!':p<=3?'Pódium, '+p+'. místo':p+'. místo v cíli';$('oP').textContent=r.R.n+', čas '+hms(a.t);
 const sp=x=>[x.sp[0],x.sp[1]-x.sp[0]-x.tr[0],x.sp[2]-x.sp[1]-x.tr[1]],best=[0,1,2].map(k=>[...r.A].sort((x,y)=>sp(x)[k]-sp(y)[k]).indexOf(a)+1),wk=best.indexOf(Math.max(...best));
 $('res').innerHTML=`<div class="row" style="justify-content:space-between;margin:18px 0"><div><h2>${w?CR[w.cr].n+(w.cr?' a bronzová navíc':' a ještě jedna'):'Testovací závod dokončen'}</h2><p>${w?`Prémie ${kc(w.pr)}, sponzoři ${kc(w.sn)}, reputace +${w.rep}.${w.end?' Konec sezony: zlatá bedna navíc, soupeři zesílí.':''}`:'Bez odměn a mimo sezonu, soupeři jsou vyrovnaní s vaším závodníkem.'}<br>Pořadí v úsecích: plavání ${best[0]}., kolo ${best[1]}., běh ${best[2]}. ${p===1?'Skvělá práce.':'Nejvíc prostoru ke zlepšení: '+SN[wk].toLowerCase()+'.'}</p></div><button class="go" id="done">${w?'Otevřít bedny':'Zpět'}</button>${w?'':'<button id="czm">Jet Czechmana znovu</button>'}</div><div class="scroll"><table><tr><th>#</th><th>Závodník</th><th>Plavání</th><th>Kolo</th><th>Běh</th><th>Celkem</th></tr>${o.map((x,i)=>`<tr class="${x.you?'me':''}"><td>${i+1}</td><td>${esc(x.n)}</td>${sp(x).map(t=>`<td>${hms(t)}</td>`).join('')}<td>${hms(x.t)}</td></tr>`).join('')}</table></div>`;scrollTo(0,0)}
