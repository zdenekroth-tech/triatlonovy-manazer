/* Boční pohled: plátno, postavy a krajina. */
/* scéna */
const cv=$('cv'),c=cv.getContext('2d');let W=0,H=0;
const size=()=>{const k=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*k;cv.height=H*k;c.setTransform(k,0,0,k,0,0);if(still)paint()};
const ro=new ResizeObserver(size);
const ln=(w,col,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
const ci=(x,y,q,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,q,0,7);c.fill()};
const ik=(h,f,l,s)=>{const dx=f[0]-h[0],dy=f[1]-h[1],d=Math.min(l*2-.1,Math.hypot(dx,dy)),m=Math.sqrt(l*l-d*d/4),n=Math.hypot(dx,dy)||1;return[h[0]+dx/2+s*dy/n*m,h[1]+dy/2-s*dx/n*m]};
const SKN='#e8b48c',SKD='#c98f68';
function biker(p,col){const bb=[-3,-17],hip=[-14,-57],leg=(q,k)=>{const f=[bb[0]+10*Math.cos(q),bb[1]+10*Math.sin(q)],n=ik(hip,f,26,1);ln(8,k?SKD:SKN,hip,n,f);ln(9,k?'#111c33':col,hip,[(hip[0]+n[0])/2,(hip[1]+n[1])/2]);ln(6,'#fff',f,[f[0]+6,f[1]+1])};
 c.fillStyle='#0003';c.beginPath();c.ellipse(0,2,48,5,0,0,7);c.fill();leg(p+Math.PI,1);
 for(const x of[-29,30]){ci(x,-19,19,'#10182b');ci(x,-19,11,'#33415f');for(let i=0;i<3;i++){const q=p*1.4+i*2.1;ln(1.5,'#8d9cc0',[x,-19],[x+11*Math.cos(q),-19+11*Math.sin(q)])}}
 ln(6,'#f5f7ff',[-29,-19],bb,[-12,-48],[-29,-19]);ln(7,'#f5f7ff',bb,[21,-44],[-12,-48]);ln(5,'#f5f7ff',[21,-46],[30,-19]);ln(5,'#10182b',[-20,-52],[-8,-52]);ln(4,'#10182b',[21,-46],[25,-53],[40,-55]);
 leg(p,0);ln(17,col,[-12,-60],[14,-70]);ln(5,'#ffffff70',[-12,-66],[13,-76]);ln(7,SKN,[16,-68],[25,-56],[38,-58]);ci(28,-80,8,SKN);c.fillStyle='#fff';c.beginPath();c.moveTo(37,-81);c.quadraticCurveTo(32,-95,19,-90);c.lineTo(6,-80);c.quadraticCurveTo(20,-80,37,-81);c.fill();ln(3,col,[12,-83],[27,-91]);ln(4,'#10182b',[31,-80],[36,-80])}
function runner(p,col){const b=Math.abs(Math.sin(p))*4,hip=[0,-46-b],sh=[6,-73-b];const leg=(q,k)=>{const a=Math.sin(q)*.75+.1,n=[hip[0]+23*Math.sin(a),hip[1]+23*Math.cos(a)],z=a-.2-1.25*Math.max(0,Math.cos(q)),f=[n[0]+22*Math.sin(z),n[1]+22*Math.cos(z)];ln(8,k?SKD:SKN,hip,n,f);ln(10,k?'#111c33':col,hip,[(hip[0]+n[0])/2,(hip[1]+n[1])/2]);ln(6,k?'#d8a800':'#ffc91f',f,[f[0]+8*Math.cos(z),f[1]-8*Math.sin(z)])},arm=(q,k)=>{const a=Math.sin(q)*.8-.15,e=[sh[0]+15*Math.sin(a),sh[1]+15*Math.cos(a)];ln(6,k?SKD:SKN,sh,e,[e[0]+13*Math.sin(a+1.6),e[1]+13*Math.cos(a+1.6)])};
 c.fillStyle='#0003';c.beginPath();c.ellipse(2,2,24,4,0,0,7);c.fill();arm(p,1);leg(p+Math.PI,1);leg(p,0);ln(16,col,[1,-50-b],[5,-68-b]);c.fillStyle='#fff';c.fillRect(-1,-62-b,10,9);arm(p+Math.PI,0);ln(6,SKN,[6,-76-b],[9,-82-b]);ci(11,-89-b,8,SKN);c.fillStyle='#fff';c.beginPath();c.arc(11,-90-b,8.5,Math.PI,0);c.fill();ln(3,'#fff',[17,-90-b],[24,-89-b])}
function swimmer(p,col){const arm=q=>{const x=Math.cos(q),y=Math.sin(q);if(y<-.05)return;ln(8,'#14233f',[10,-6],[10+16*x,-6-20*y],[10+32*x+6,-6-24*y+8]);ci(10+32*x+6,2-24*y,4,SKN)};
 arm(-p+Math.PI);ln(13,'#14233f',[-34,1],[12,-3]);ln(4,col,[-26,-3],[6,-7]);arm(-p);ci(24,-7,9,SKN);c.fillStyle=col;c.beginPath();c.arc(24,-8,9.5,2.8,.2);c.fill();
 c.fillStyle='#1a78dd';c.fillRect(-46,4,100,9);for(let i=0;i<5;i++)ci(-42-i*5,-1-5*Math.abs(Math.sin(p*2+i)),3-i*.35,'#ffffffcc');ln(3,'#ffffffb0',[-46,5],[-8,6],[38,4],[50,6])}
const hill=(o,y,a,col,f)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+12;x+=12){const u=(x+o)*f;c.lineTo(x,y-a*(Math.sin(u)+.5*Math.sin(u*2.3+1)+.25*Math.sin(u*4.1)))}c.lineTo(W,H);c.fill()};
const rep=(off,gapx,fn)=>{const s=Math.floor(off/gapx);for(let i=s-1;i*gapx-off<W+gapx;i++)fn(i*gapx-off,((i%7)+7)%7)};
function paint(){if(!W)return;if(r&&!r.done&&view==='map')return paintMap();const y0=H*.66,a=r&&r.A[0],md=a&&!r.done?segOf(a.ph):r?2:[1,2,0][Math.floor(clock/9)%3],x=scroll;
 let g=c.createLinearGradient(0,0,0,y0);g.addColorStop(0,'#6fc4ff');g.addColorStop(1,'#fff0bd');c.fillStyle=g;c.fillRect(0,0,W,H);
 ci(W*.8,H*.3,H*.17,'#fff6cf80');ci(W*.8,H*.3,H*.115,'#fffbe6');
 hill(x*.04+200,H*.52,H*.07,'#8fc3dc',.006);hill(x*.1,H*.59,H*.05,'#5aa6a4',.009);
 if(md!==0||1)rep(x*.25,64,(q,i)=>{const h=H*(.1+.012*i);c.fillStyle=i%2?'#1e6f5c':'#2b8467';c.beginPath();c.ellipse(q,y0-h*.6,h*.42,h*.8,0,0,7);c.fill()});
 if(md===0){g=c.createLinearGradient(0,y0-8,0,H);g.addColorStop(0,'#3fa3f2');g.addColorStop(1,'#0d55b0');c.fillStyle=g;c.fillRect(0,y0-10,W,H);
  for(let j=0;j<6;j++)rep(x*(.5+j*.12)+j*47,120,q=>ln(2+j*.4,'#ffffff45',[q,y0+6+j*H*.055],[q+14,y0+3+j*H*.055],[q+34+j*4,y0+6+j*H*.055]));
  rep(x*.6,520,q=>{c.fillStyle='#ff7a1a';c.beginPath();c.moveTo(q-15,y0+12);c.lineTo(q,y0-26);c.lineTo(q+15,y0+12);c.fill();c.fillStyle='#ffa65c';c.beginPath();c.moveTo(q-15,y0+12);c.lineTo(q,y0-26);c.lineTo(q-3,y0+12);c.fill()})}
 else{c.fillStyle=md===1?'#7dbb4c':'#d9c79a';c.fillRect(0,y0-10,W,H);
  if(md===2)rep(x*.7,46,(q,i)=>{const j=Math.abs(Math.sin(clock*4+i*2))*4;c.fillStyle=RCOL[i*2];c.fillRect(q-8,y0-16-j,16,24);ci(q,y0-23-j,7,i%2?SKN:SKD);if(i%3===0)ln(4,SKN,[q+6,y0-14-j],[q+13,y0-32-j])});
  if(md===2){c.fillStyle='#fff';c.fillRect(0,y0,W,16);rep(x*.85,170,(q,i)=>{c.fillStyle=['#1273de','#ffc91f','#e23b26'][i%3];c.fillRect(q,y0,110,16)})}
  else rep(x*.8,190,q=>{c.fillStyle='#fff';c.fillRect(q,y0-14,6,22);c.fillStyle='#e23b26';c.fillRect(q,y0-10,6,6)});
  c.fillStyle=md===1?'#46516a':'#c4412c';c.fillRect(0,y0+16,W,H);c.fillStyle='#ffffff30';c.fillRect(0,y0+16,W,3);
  rep(x,130,q=>{c.fillStyle='#ffffffb0';c.fillRect(q,H*.965,70,4)})}
 const k=Math.max(.72,Math.min(1.25,H/320)),fig=md===0?swimmer:md===1?biker:runner,rate=[4.5,8,9][md],px=W*(W<600?.42:.4),by=md===0?y0+H*.17:H*.93;
 const put=(X,Y,s,ph,col)=>{c.save();c.translate(X,Y);c.scale(s,s);fig(ph,col);c.restore()};
 if(a&&!r.done){const near=r.A.filter(b=>!b.you&&b.ph<5&&segOf(b.ph)===md&&b.ph%2===a.ph%2).map((b,i)=>{const ah=posn(r,b)>posn(r,a);return{b,x:(ah?gap(r,a,b):-gap(r,b,a))*6,l:RN.indexOf(b.n)%3}}).filter(o=>Math.abs(o.x)<W).sort((p,q)=>p.l-q.l);
  near.forEach(o=>put(px+o.x*k,by-H*(.055+.03*(2-o.l)),k*.86,clock*rate+o.b.w,o.b.c))}
 put(px,by,k*1.12,clock*rate,'#e23b26')}
