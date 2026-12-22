/* Obecná mapa trati shora a vykreslení závodníků na mapě. */
/* mapa trati shora, souřadnice 1000 x 560 */
const BASE=[[[440,300],[350,235],[215,165],[105,225],[115,350],[235,405],[350,365]],[[440,300],[462,185],[545,95],[715,55],[880,105],[945,225],[865,300],[935,420],[815,505],[645,468],[545,522],[425,505],[405,410]],[[440,300],[535,235],[635,175],[755,200],[785,300],[690,365],[565,385]]];
const maps=[],seedR=q=>()=>(q=(q*16807)%2147483647)/2147483647;
function curve(P){const o=[],n=P.length;for(let i=0;i<n;i++){const[a,b,d,e]=[P[(i+n-1)%n],P[i],P[(i+1)%n],P[(i+2)%n]];for(let t=0;t<1;t+=.04)o.push([0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t*t*t)))}
 o.push(P[0]);let s=0;const l=[0];for(let i=1;i<o.length;i++)l.push(s+=Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));return{o,l,s}}
function at(C,f){const q=Math.max(0,Math.min(1,f))*C.s;let a=0,b=C.l.length-1;while(b-a>1){const m=a+b>>1;C.l[m]<=q?a=m:b=m}const t=(q-C.l[a])/(C.l[b]-C.l[a]||1);return[0,1].map(k=>C.o[a][k]+(C.o[b][k]-C.o[a][k])*t)}
function getMap(i){if(maps[i])return maps[i];const q=seedR(77+i*913),fx=i%2,fy=(i>>1)%2,T=p=>[fx?1000-p[0]:p[0],fy?560-p[1]:p[1]];
 const C=BASE.map((P,k)=>curve(P.map((p,j)=>T(j?[p[0]+(q()-.5)*(k===1?50:36),p[1]+(q()-.5)*(k===1?44:34)]:p))));
 const m=[235,288],lake=curve(C[0].o.filter((_,j)=>j%12===0).map(p=>{const z=T(m);return[z[0]+(p[0]-z[0])*1.3+(q()-.5)*10,z[1]+(p[1]-z[1])*1.42+(q()-.5)*10]}));
 const all=[...C[1].o,...C[2].o],tr=[],h=[];for(let j=0;j<900&&tr.length<150;j++){const p=[q()*1000,q()*560];if(all.every(z=>Math.hypot(z[0]-p[0],z[1]-p[1])>24)&&lake.o.every(z=>Math.hypot(z[0]-p[0],z[1]-p[1])>20)&&Math.hypot((p[0]-T(m)[0])/190,(p[1]-T(m)[1])/170)>1)(j%6||h.length>16?tr:h).push([...p,q()])}
 return maps[i]={C,lake,tr,h,T:T([440,300])}}
let bg=null,bgK='';
function baseMap(M,act){const k=[r.i,W,H,act].join();if(k===bgK)return;bgK=k;bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;const main=c;const z=bg.getContext('2d'),sx=W/1000,sy=H/560,u=Math.max(.6,Math.min(1.3,W/900)),K=cv.width/W;z.setTransform(K,0,0,K,0,0);
 const pa=(o,w,col,d)=>{z.beginPath();o.forEach((p,i)=>z[i?'lineTo':'moveTo'](p[0]*sx,p[1]*sy));z.strokeStyle=col;z.lineWidth=w*u;z.lineJoin=z.lineCap='round';z.setLineDash(d||[]);z.stroke();z.setLineDash([])};
 z.fillStyle='#9fce7d';z.fillRect(0,0,W,H);const q=seedR(5+r.i);
 for(let i=0;i<14;i++){z.save();z.translate(q()*W,q()*H);z.rotate(q()*.9-.45);z.fillStyle=['#b4da8c','#8fc26f','#dcd98a','#a9d481'][i%4];z.fillRect(-90*sx,-60*sy,(130+q()*90)*sx,(90+q()*60)*sy);z.restore()}
 pa(M.lake.o,16,'#ecdfae');z.fillStyle='#2f8fe6';z.fill();pa(M.lake.o,3,'#8cc9ff');z.save();z.clip();for(let i=0;i<40;i++){const x=q()*W,y=q()*H;z.strokeStyle='#ffffff38';z.lineWidth=2;z.beginPath();z.moveTo(x,y);z.lineTo(x+16*u,y);z.stroke()}z.restore();
 for(const t of M.h){z.fillStyle='#0002';z.fillRect(t[0]*sx-5*u,t[1]*sy-4*u,20*u,15*u);z.fillStyle='#f6eee0';z.fillRect(t[0]*sx-9*u,t[1]*sy-8*u,20*u,15*u);z.fillStyle='#cf5a3c';z.fillRect(t[0]*sx-9*u,t[1]*sy-8*u,20*u,7*u)}
 for(const t of M.tr){const g=(7+t[2]*6)*u,X=t[0]*sx,Y=t[1]*sy;z.fillStyle='#0002';z.beginPath();z.arc(X+3,Y+4,g,0,7);z.fill();z.fillStyle=t[2]>.5?'#2b8467':'#3b9a63';z.beginPath();z.arc(X,Y,g,0,7);z.fill();z.fillStyle='#ffffff22';z.beginPath();z.arc(X-g*.3,Y-g*.3,g*.5,0,7);z.fill()}
 const al=k=>act===k;pa(M.C[1].o,19,'#fff');pa(M.C[1].o,14,al(1)?'#2b3654':'#7d879c');pa(M.C[1].o,1.6,'#ffc91f',[9*u,9*u]);pa(M.C[2].o,14,'#fff');pa(M.C[2].o,9.5,al(2)?'#e23b26':'#d99a8d');pa(M.C[0].o,3,al(0)?'#fff':'#ffffff80',[2,8*u]);
 for(const f of[.2,.45,.7]){const p=at(M.C[0],f);z.fillStyle='#ff7a1a';z.beginPath();z.arc(p[0]*sx,p[1]*sy,6*u,0,7);z.fill();z.strokeStyle='#fff';z.lineWidth=2;z.stroke()}
 const lab=(x,y,t,b,f)=>{z.font='700 '+Math.max(12,13*u)+'px "Sofia Sans",sans-serif';const w=z.measureText(t).width+14;x=Math.max(4,Math.min(W-w-4,x-w/2));z.fillStyle=b;z.beginPath();z.roundRect(x,y-11,w,22,6);z.fill();z.fillStyle=f;z.textBaseline='middle';z.fillText(t,x+7,y+1)};
 for(const k of[1,2]){const p=at(M.C[k],.5),X=p[0]*sx,Y=p[1]*sy;z.fillStyle='#ffc91f';z.strokeStyle='#0c1a33';z.lineWidth=2;z.beginPath();z.arc(X,Y,8*u,0,7);z.fill();z.stroke();if(act===k)lab(X,Y+(Y>H-50?-26:26),'Občerstvení','#ffc91f','#0c1a33')}
 const X=M.T[0]*sx,Y=M.T[1]*sy;z.fillStyle='#fff';z.fillRect(X-15*u,Y-22*u,30*u,44*u);for(let i=0;i<24;i++){z.fillStyle=(i+(i>>2))%2?'#0c1a33':'#fff';z.fillRect(X-15*u+(i%4)*7.5*u,Y-22*u+(i>>2)*7.33*u,7.5*u,7.33*u)}lab(X,Y-36*u,'Depo a cíl','#0c1a33','#fff')}
function paintMap(){const cz=r.i===5,M=cz?null:getMap(r.i),a=r.A[0],act=segOf(a.ph),sx=W/1000,sy=H/560,z=c;cz?czBase(act):baseMap(M,act);z.drawImage(bg,0,0,W,H);
 const wet=wx(r)==='rain';if(wet){z.fillStyle='#1b2d5540';z.fillRect(0,0,W,H);z.strokeStyle='#ffffff70';z.lineWidth=1.4;z.beginPath();for(let i=0;i<90;i++){const x=(i*137.5+clock*60)%(W+30),y=(i*71.3+clock*620*(1+i%3*.15))%(H+20);z.moveTo(x,y-14);z.lineTo(x-4,y)}z.stroke()}else if(wx(r)==='hot'){z.fillStyle='#ffb02020';z.fillRect(0,0,W,H)}
 const o=order(r),rad=W<600?(cz?6:8):cz?9:11;if(cz)czTower(o,act);[...o].reverse().sort((p,q)=>(p.you?1:0)-(q.you?1:0)).forEach(b=>{if(b.ph===5&&!b.you)return;const i=o.indexOf(b),j=RN.indexOf(b.n)+1;let p,cp;
  if(cz){cp=czPos(b,j,act);if(!cp)return}else if(b.ph%2)p=[M.T[0]+(j%4-1.5)*9,M.T[1]+((j>>2)-1.5)*11];else{const k=b.ph/2,n=r.R.lp[k],f=b.d/r.R.d[k]*n;p=at(M.C[k],b.d===0?0:f%1)}
  if(r.pre&&!cz)p=[p[0]+(j%4-1.5)*13,p[1]+((j>>2)-1.5)*15];
  const X=cp?cp[0]:p[0]*sx,Y=cp?cp[1]:p[1]*sy,q=b.you?rad+3:rad;ci(X+1.5,Y+2.5,q,'#0004');ci(X,Y,q,b.you?'#ffc91f':'#fff');ci(X,Y,q-2,b.c);z.fillStyle='#fff';z.font='800 '+(q+1)+'px "Sofia Sans Condensed",sans-serif';z.textAlign='center';z.textBaseline='middle';z.fillText(i+1,X,Y+1);
  if(b.stop>0){z.strokeStyle='#e23b26';z.lineWidth=2;z.beginPath();z.arc(X,Y,q+3,clock*5,clock*5+4);z.stroke()}
  if((b.you||i===0)&&!r.pre){z.font='700 13px "Sofia Sans",sans-serif';const w=z.measureText(b.n).width+12,lx=Math.max(4,Math.min(W-w-4,X-w/2)),ly=Y<50?Y+q+5:Y-q-24;z.fillStyle=b.you?'#ffc91f':'#0c1a33e0';z.beginPath();z.roundRect(lx,ly,w,19,5);z.fill();z.fillStyle=b.you?'#0c1a33':'#fff';z.fillText(b.n,lx+w/2,ly+10)}
  z.textAlign='start'})}
