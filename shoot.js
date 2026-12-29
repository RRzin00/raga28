/* Chute no dedo: arraste da bola até o gol. O traço vira direção, altura, força (velocidade do dedo) e efeito (curva do traço). */
const buzz=n=>{try{navigator.vibrate?.(n)}catch(e){}};
const pwCol=p=>p<.55?`rgb(${Math.round(120+p*245)},230,70)`:`rgb(255,${Math.round(230-(p-.55)*420)},60)`;
function swipe(el,o){const cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3';el.after(cv);const c=cv.getContext('2d');let W=0,H=0,pts=null,off=[0,0],trail=[],id=null,seen=0,cur=null,t0=performance.now();
 const size=()=>{const r=el.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);if(r.width!==W||r.height!==H){W=r.width;H=r.height;cv.width=W*k;cv.height=H*k}c.setTransform(k,0,0,k,0,0)};
 const calc=()=>{const n=pts.length,a=pts[0],z=pts[n-1],q=o.ball(),s=[q[0]*W,q[1]*H];let e=[z.x+off[0],z.y+off[1]],L=Math.hypot(z.x-a.x,z.y-a.y);if(L<34||z.y-a.y>-16||e[1]>s[1]-14)return null;
  let v=0;for(let i=n-1,j=n-1;i>0;i--){while(j>0&&pts[i].t-pts[j].t<70)j--;const dt=pts[i].t-pts[j].t;if(dt>20)v=Math.max(v,Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y)/dt)}const pw=clamp(.34+v*1000/H*.33,.34,1);
  let h=o.hit(e[0]/W,e[1]/H),low=0;if(!h||h.y<.25){low=1;const dx=e[0]-s[0],dy=e[1]-s[1];for(let k=1;k<9;k+=.04){h=o.hit((s[0]+dx*k)/W,(s[1]+dy*k)/H);if(h&&h.y>=.25)break}if(!h)return null}
  let y=low?.3+Math.max(0,pw-.45)*1.7:h.y;if(y>1.95)y=1.95+(y-1.95)*.45;let m=0;const ux=(z.x-a.x)/L,uy=(z.y-a.y)/L;for(const p of pts){const d=ux*(p.y-a.y)-uy*(p.x-a.x);if(Math.abs(d)>Math.abs(m))m=d}const r=m/L,b=Math.sign(r)*Math.min(4.5,Math.max(0,Math.abs(r)-.045)*o.dist()*.72);
  return{r:clamp(h.r,-12,12),y:clamp(y,.2,5),pw,bend:b}};
 const add=e=>{const r=el.getBoundingClientRect(),L=e.getCoalescedEvents?.()||[];for(const q of L.length?L:[e])pts.push({x:PX(q)-r.left,y:PY(q)-r.top,t:q.timeStamp})};
 el.onpointerdown=e=>{if(!o.ok()||id!==null)return;size();id=e.pointerId;el.setPointerCapture(id);pts=[];add(e);const q=o.ball(),dx=q[0]*W-pts[0].x,dy=q[1]*H-pts[0].y;off=Math.hypot(dx,dy)<H*.13?[0,0]:[dx,dy];o.hold?.(true);buzz(8)};
 el.onpointermove=e=>{if(e.pointerId!==id||!pts)return;add(e);cur=calc();o.prev(cur)};
 const end=(e,ok)=>{if(e.pointerId!==id)return;id=null;if(!pts)return;if(ok)add(e);const s=ok&&o.ok()?calc():null;trail=pts.map(p=>({...p}));trail.end=performance.now();trail.pw=s?.pw||0;pts=null;cur=null;o.prev(null);o.hold?.(false);if(s){seen++;buzz(20+s.pw*25);o.go(s)}else if(ok)o.fail?.()};
 el.onpointerup=e=>end(e,true);el.onpointercancel=e=>end(e,false);
 const line=(P,col,al)=>{if(P.length<2)return;c.lineCap=c.lineJoin='round';for(const[w,s,a]of[[17,'#000',.22],[9,col,1]]){c.strokeStyle=s;for(let i=1;i<P.length;i++){c.globalAlpha=al*a*(.25+.75*i/P.length);c.lineWidth=w*(.3+.7*i/P.length);c.beginPath();c.moveTo(P[i-1].x,P[i-1].y);c.lineTo(P[i].x,P[i].y);c.stroke()}}c.globalAlpha=1};
 const loop=()=>{if(!el.isConnected)return;requestAnimationFrame(loop);size();c.clearRect(0,0,W,H);const n=performance.now();if(!o.ok()&&pts){pts=null;id=null;o.prev(null);o.hold?.(false)}if(pts){line(pts,pwCol(cur?.pw||.4),1);return}
  if(trail.length){const a=1-(n-trail.end)/380;if(a>0)line(trail,pwCol(trail.pw),a);else trail=[]}
  if(!o.ok()){t0=n;return}const q=o.ball(),bx=q[0]*W,by=q[1]*H,k=(n%1100)/1100;c.strokeStyle='#fff';c.globalAlpha=1-k;c.lineWidth=3;c.beginPath();c.arc(bx,by,16+k*26,0,7);c.stroke();c.globalAlpha=1;
  if(o.demo()&&!seen){const g=o.goal(),u=((n-t0)%1700)/1200;if(u<1){const P=[];for(let i=0;i<=u*24;i++){const s=i/24;P.push({x:bx+(g[0]*W-bx)*s+Math.sin(s*3.14)*W*.09,y:by+(g[1]*H-by)*s})}line(P,'#fff',.85);const z=P[P.length-1];c.fillStyle='#fff';c.beginPath();c.arc(z.x,z.y,13,0,7);c.fill()}}};loop()}
