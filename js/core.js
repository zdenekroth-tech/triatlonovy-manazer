/* Pravidla a simulace. Bez DOM, jde spustit i v Node. */
const RC=[
{n:'Rybniční sprint',l:'Sprint',d:[750,20000,5000],D:112,f:1,p:12000,lp:[1,2,2],H:95},
{n:'Přehradní triatlon',l:'Olympijský',d:[1500,40000,10000],D:130,f:.98,p:20000,lp:[1,4,3],H:135},
{n:'Městský okruh',l:'Olympijský',d:[1500,40000,10000],D:133,f:.98,p:28000,lp:[1,4,3],H:135},
{n:'Kopcovitá polovina',l:'Poloviční',d:[1900,90000,21100],D:160,f:.93,p:45000,lp:[1,4,3],H:185},
{n:'Král dálky',l:'Dlouhý',d:[3800,180000,42200],D:188,f:.86,p:80000,lp:[2,6,4],H:280},
{n:'Czechman',l:'Poloviční',d:[1900,90000,21000],D:160,f:.96,p:0,lp:[1,2,3],H:240,st:[[], [0.2887, 0.5456], [0.0118, 0.2611, 0.5276]],pb:0.0755}];
const RAR=['Běžná','Vzácná','Epická','Legendární'],BP=[3,6,10,15],SELL=[500,1500,5000,14000];
const SL={suit:{n:'Neopren',b:{swim:1},i:['Půjčený neopren','Pružný neopren','Závodní neopren','Žraločí kůže']},
frame:{n:'Kolo',b:{bike:.7},i:['Stará silnička','Hliníková časovka','Karbonová časovka','Stříbrný šíp']},
wheels:{n:'Kola',b:{bike:.5},i:['Sériová kola','Lehká kola','Vysoká karbonová kola','Plný disk']},
helmet:{n:'Helma',b:{bike:.35},i:['Městská helma','Silniční helma','Aero helma','Kapka']},
shoes:{n:'Boty',b:{run:1},i:['Rozběhané boty','Rychlé tréninkovky','Karbonové boty','Sedmimílové boty']},
food:{n:'Výživa',b:{end:.8},i:['Banán a voda','Domácí ionťák','Gely na míru','Tajná receptura']},
watch:{n:'Hodinky',b:{end:.6},i:['Stopky z trhu','Sportovní hodinky','Wattmetr a pás','Datová laboratoř']},
coach:{n:'Trenér',b:{swim:.4,bike:.4,run:.4},i:['Kamarád z oddílu','Trenér s licencí','Bývalý profík','Trenérská legenda']}};
const SKN2={swim:'Plavání',bike:'Kolo',run:'Běh',end:'Vytrvalost'},FORM=[.8,1.6,3,5];
const CR=[{n:'Bronzová bedna',c:4000,k:3,o:[70,24,5.5,.5],col:'#b8743a'},{n:'Stříbrná bedna',c:11000,k:4,o:[40,42,15,3],col:'#8fa0bd'},{n:'Zlatá bedna',c:26000,k:5,o:[10,45,35,10],col:'#f0a400'}];
const RN=['Radek Vlnka','Ota Šlapka','Matěj Kraul','Honza Tretra','Vojta Převod','Kuba Galuska','Filip Laktát','Standa Gelový','Petr Ploutev','Igor Vaťák','Míra Přívoz','Tonda Kadence','Luděk Depo','Karel Dálka','Olda Hákař'];
const RCOL=['#0f8a5f','#7a3fc0','#f07b18','#d6217f','#1b9fb0','#5b6b1c','#9b2c2c','#3451c9','#c79a00','#2f7d32','#a0522d','#00799b','#6d4c9f','#c2185b','#4a5a70'];
function fresh(){return{v:2,name:'Můj závodník',season:1,ri:0,money:6000,rep:0,sk:{swim:28,bike:28,run:28,end:30},inv:Object.fromEntries(Object.keys(SL).map(k=>[k,[0,0,0,0]])),cr:[2,1,0],race:null,hist:[]}}
function migrate(o){const S=fresh();S.name=o.name;S.season=o.season;S.ri=Math.max(0,Math.min(4,Math.ceil(o.week/4)-1));S.money=o.money+6000;S.rep=o.rep;for(const k in S.sk)S.sk[k]=o.sk[k];S.hist=o.hist||[];const u=Object.values(o.up).reduce((a,b)=>a+b,0);S.cr[1]+=Math.min(8,u);return S}
const best=(S,k)=>S.inv[k].reduce((b,n,i)=>n?i:b,-1);
function bonus(S){const g={swim:0,bike:0,run:0,end:0};for(const k in SL){const r=best(S,k);if(r>=0)for(const a in SL[k].b)g[a]+=SL[k].b[a]*BP[r]}return g}
function eff(S){const b=bonus(S),o={};for(const k in b)o[k]=Math.min(99,S.sk[k]+b[k]);return o}
const pick=(o,x)=>{x*=100;for(let i=0;i<o.length;i++)if((x-=o[i])<0)return i;return 0};
function openCrate(S,t,rnd=Math.random){S.cr[t]--;const out=[],ks=Object.keys(SL),fs=Object.keys(SKN2);
 for(let i=0;i<CR[t].k;i++){let r=pick(CR[t].o,rnd());if(t&&i===0)r=Math.max(r,t);const q=rnd();
  if(q<.58){const k=ks[Math.floor(rnd()*ks.length)],old=best(S,k);S.inv[k][r]++;out.push({r,ic:k,n:SL[k].i[r],d:Object.entries(SL[k].b).map(([a,v])=>SKN2[a].toLowerCase()+' +'+cz(v*BP[r])).join(', '),nw:r>old?'Lepší než dosud':'Do zásoby na sloučení'})}
  else if(q<.9){const k=fs[Math.floor(rnd()*4)];const fv=Math.max(.2,Math.round(FORM[r]*(1.3-S.sk[k]/90)*10)/10);S.sk[k]=Math.min(90,S.sk[k]+fv);out.push({r,ic:'f_'+k,n:['Dobrý den','Skvělá forma','Životní forma','Zázračný skok'][r],d:SKN2[k].toLowerCase()+' +'+cz(fv)+' natrvalo',nw:'Platí hned'})}
  else{const m=[1000,3000,8000,20000][r];S.money+=m;out.push({r,ic:'cash',n:'Sponzorský šek',d:m.toLocaleString('cs')+' Kč',nw:'Připsáno'})}}
 return out.sort((a,b)=>a.r-b.r)}
const crc=(S,t)=>Math.round(CR[t].c*(1+.7*(S.season-1))/500)*500;
const cz=v=>String(Math.round(v*10)/10).replace('.',',');
function fuse(S,k,r){if(r<3&&S.inv[k][r]>=3){S.inv[k][r]-=3;S.inv[k][r+1]++;return 1}return 0}
function fuseAll(S){let n=0;for(const k in SL)for(let r=0;r<3;r++)while(fuse(S,k,r))n++;return n}
const canFuse=S=>Object.keys(SL).some(k=>S.inv[k].some((n,r)=>r<3&&n>=3));
const spare=(S,k)=>S.inv[k].reduce((s,n,r)=>s+(n-(r===best(S,k)?1:0))*SELL[r],0);
function speeds(s,f){return[100/(60*(2.35-1.15*s[0]/100))*f,(26+18*s[1]/100)/3.6*f,1000/(60*(6.3-3.25*s[2]/100))*f]}
function makeRace(S,i,rnd=Math.random){const R=RC[i],A=[],q=eff(S),sp=speeds([q.swim,q.bike,q.run],R.f),fr=best(S,'food'),wr=best(S,'wheels');
 A.push({n:S.name,c:'#e23b26',you:1,v:sp,tr:[82,60],E:100,D:R.D/(.8+q.end/125),gel:2+(fr>0)+(fr>2),tempo:1,H:100,ag:1,ord:0,aid:0,wheel:0,flat:rnd()<.07*(1-.2*(wr+1))?.2+rnd()*.7:0});
 const m=R.st?(q.swim+q.bike+q.run)/3-2:Math.min(84,34+i*3+(S.season-1)*11);
 RN.forEach((n,j)=>{const b=m+13-j*1.9+(rnd()-.5)*7,bias=[(j*7%5-2)*2.6,(j*3%5-2)*2.6];
  A.push({n,c:RCOL[j],v:speeds([b+bias[0],b+bias[1],b-bias[0]-bias[1]].map(x=>Math.min(99,Math.max(12,x+(rnd()-.5)*5))),R.f),tr:[70+rnd()*35,50+rnd()*30],E:100,tempo:1,w:rnd()*6})});
 A.forEach(a=>{a.ph=0;a.d=0;a.sp=[];a.t=0;a.aid=0});
 const w1=['sun','sun','hot','rain'][Math.floor(rnd()*4)],ch=[.15,.35,.6,.8][Math.floor(rnd()*4)],turn=rnd()<ch;
 return{i,R,A,t:0,msgs:[],w1,ch,w2:turn?(w1==='rain'?'sun':'rain'):w1,wf:.2+rnd()*.5,est:R.d.reduce((s,d,k)=>s+d/sp[k],0)}}
const WX={sun:'Jasno',hot:'Horko',rain:'Déšť'},wx=r=>r.t>r.wf*r.est?r.w2:r.w1;
const lapOf=(r,a)=>{const k=a.ph/2,n=r.R.lp[k];return Math.min(n,Math.floor(a.d/r.R.d[k]*n)+1)};
const toAid=(r,a)=>{if(a.ph!==2&&a.ph!==4)return null;const k=a.ph/2,n=r.R.lp[k],f=r.R.st?r.R.st[k]:[.5],l=Math.floor(a.aid/f.length);return l>=n?null:(l+f[a.aid%f.length])/n*r.R.d[k]-a.d};
function autoOrd(a){if(a.E<45&&a.gel>0){a.gel--;a.E=Math.min(100,a.E+13)}a.ord=a.E<32?2:a.H<62?1:0}
function station(r,a){if(!a.you){a.stop=(a.stop||0)+(Math.random()<.25?r.est/450:r.est/2600);return}
 if(a.au)autoOrd(a);const o=a.ord;a.ord=0;
 if(o===1){a.stop=(a.stop||0)+r.est/2200;a.H=Math.min(100,a.H+34);r.msgs.push('Láhev za jízdy. Tekutiny jdou nahoru.')}
 else if(o===2){a.stop=(a.stop||0)+r.est/420;a.H=Math.min(100,a.H+60);a.E=Math.min(100,a.E+24);r.msgs.push('Zastávka na občerstvovačce, ztráta '+Math.round(r.est/420)+' s. Energie a tekutiny doplněny.')}}
const AG=[0,.012,.028];
function draft(r,a){a.dr=0;a.near=null;if(a.ph%2||a.ph>4||a.stop>0)return;const v=a.v[a.ph/2],z=r.est/750;let g=1e9;
 for(const b of r.A)if(b!==a&&b.ph===a.ph){const q=(b.d-a.d)/v;if(q>0&&q<z&&q<g){g=q;a.near=b}}
 if(a.near)a.dr=AG[a.ag]*(a.ph===4?.45:1)}
function hazard(r,a,dt){if(a.ph!==2||a.stop>0)return;const x=dt/r.est;
 if(a.near&&a.ag===2&&Math.random()<x*2.4){const p=r.est/170;if(r.R.pb){a.pen=(a.pen||0)+p;r.msgs.push('Trest za jízdu v háku! '+Math.round(p)+' s si odstojíte v penalty boxu na běhu.')}else{a.stop=p;r.msgs.push('Trest za jízdu v háku! '+Math.round(p)+' s v trestném boxu.')}}
 else if(wx(r)==='rain'&&Math.random()<x*[.08,.35,1.1][a.ag]*(a.wheel?1.9:1)){a.stop=r.est/140;r.msgs.push('Pád na mokré silnici! Ztráta '+Math.round(a.stop)+' s.')}}
const TM=[[.96,.68],[1,1],[1.045,1.55]],WG=[.17,.48,.35];
const segOf=ph=>ph===0?0:ph<=2?1:2;
function vel(r,a,ph){const k=ph/2,wet=wx(r)==='rain';let v=a.v[k];if(k===1&&wet)v*=.97;
 if(a.you){v*=TM[a.tempo][0]*(1+(a.dr||0));if(k===1&&a.wheel)v*=wet?.98:1.016;if(a.E<22)v*=.84+.16*a.E/22;if(a.H<25)v*=.89+.11*a.H/25}
 else v*=1+.022*Math.sin(a.w+(a.ph+a.d/r.R.d[k])*7);return v}
function step(r,dt){const w0=wx(r);r.t+=dt;if(wx(r)!==w0)r.msgs.push(wx(r)==='rain'?'Začíná pršet! Na kole je to teď kluzké.':'Přestalo pršet, silnice osychá.');
 for(const a of r.A){let left=dt,guard=0;if(a.you){draft(r,a);hazard(r,a,dt)}while(left>1e-6&&a.ph<5&&guard++<12){
  if(a.ph%2){const need=a.tr[(a.ph-1)/2]-a.d;if(left>=need){left-=need;a.ph++;a.d=0;a.aid=0}else{a.d+=left;left=0}continue}
  if(a.stop>0){const s=Math.min(a.stop,left);a.stop-=s;left-=s;continue}
  const k=a.ph/2,L=r.R.d[k],v=vel(r,a,a.ph),need=(L-a.d)/v,ta=toAid(r,a),na=ta==null?1e9:Math.max(0,ta)/v,go=Math.min(need,left,na);
  if(a.you){const sh=WG[k]*(v*go/L);a.E=Math.max(0,a.E-a.D*sh*TM[a.tempo][1]*[.97,1,1.08][a.ag]);a.H=Math.max(0,a.H-r.R.H*sh*({sun:1,hot:1.4,rain:.75})[wx(r)]);
   if(a.flat&&k===1&&a.d/L>a.flat){a.flat=0;a.stop=r.est/200;r.msgs.push('Defekt! Měníte duši a ztrácíte '+Math.round(a.stop)+' sekund.')}
   if(a.E<22&&!a.low){a.low=1;r.msgs.push('Dochází energie. Zvolněte, vezměte gel nebo zastavte.')}if(a.E>35)a.low=0;
   if(a.H<25&&!a.dry){a.dry=1;r.msgs.push('Závodník je dehydratovaný. Objednejte láhev.')}if(a.H>40)a.dry=0}
  a.d+=v*go;left-=go;
  if(a.pen&&k===2&&a.d/L*r.R.lp[2]>=r.R.pb){a.stop=(a.stop||0)+a.pen;r.msgs.push('Penalty box. Stojíte '+Math.round(a.pen)+' s.');a.pen=0}
  if(go===need){a.sp.push(r.t-left);a.ph++;a.d=0;if(a.ph===5)a.t=r.t-left}else if(go===na){a.aid++;station(r,a)}}}
}
const posn=(r,a)=>a.ph===5?1e9-a.t:a.ph+(a.ph%2?a.d/a.tr[(a.ph-1)/2]:a.d/r.R.d[a.ph/2]);
const order=r=>[...r.A].sort((a,b)=>posn(r,b)-posn(r,a));
function gap(r,b,a){ // za kolik sekund bude b tam, kde je a
 if(b.ph===5)return b.t-a.t;if(a.ph===5)return r.t-a.t+gapTo(r,b,5,0);return gapTo(r,b,a.ph,a.d)}
function gapTo(r,b,ph,d){let s=0,p=b.ph,x=b.d;while(p<ph){s+=p%2?b.tr[(p-1)/2]-x:(r.R.d[p/2]-x)/b.v[p/2];p++;x=0}if(p<5)s+=p%2?Math.max(0,d-x):Math.max(0,d-x)/b.v[p/2];return s}
const PZ=[1,.6,.4,.25,.2,.16,.13,.1,.08,.06];
const sponsor=S=>Math.round((3000+S.rep*90)/100)*100;
function afterRace(S,r,place,time){const pr=Math.round(r.R.p*(1+.5*(S.season-1))*(PZ[place-1]||.03)/100)*100,rep=(place===1?14:place<=3?9:place<=5?6:place<=10?4:1)+r.i,cr=place<=2?2:place<=7?1:0,sn=sponsor(S);
 S.money+=pr+sn;S.rep+=rep;S.cr[cr]++;S.cr[0]++;S.hist.unshift({s:S.season,i:r.i,p:place,t:time,pr});S.race=null;S.ri++;let end=0;if(S.ri>4){S.ri=0;S.season++;S.cr[2]++;end=1}return{pr,rep,cr,sn,end}}
