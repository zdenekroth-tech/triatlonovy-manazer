/* Herní smyčka a start. Načítá se poslední. */
function frame(t){let dt=Math.min(.05,(t-last)/1000||0);last=t;if(r&&r.live&&!speed)dt=0;
 if(r&&r.live){const n=4;for(let i=0;i<n;i++)step(r,r.est/130*dt*speed/n);if(r.A[0].ph===5)finish();else if(t-uiT>250){uiT=t;hud()}}
 if(!still||r&&r.live){const m=r&&r.live&&(r.A[0].ph%2||r.A[0].stop>0)?.25:1;if(!still){clock+=dt*m;scroll+=dt*m*(r&&!r.done?[90,330,170][segOf(r.A[0].ph)]*(.8+.2*r.A[0].tempo):110)}paint()}
 requestAnimationFrame(frame)}
function start(d){let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(d&&d.S)o=d.S;if(o&&o.v===1&&o.sk&&o.up)o=migrate(o);if(valid(o))S=o;$('nm').value=S.name;ro.observe(cv);size();draw();requestAnimationFrame(frame)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S}));hot?.ready?hot.ready(start):start({});
document.addEventListener('click',()=>{if(still)paint()});
