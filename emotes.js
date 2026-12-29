/* Emotes, roda de emotes e botões do celular em círculos com silhueta branca. */
const eSn=Math.sin,eCo=Math.cos,eAb=Math.abs,eRp=(t,d)=>clamp(t/d,0,1),eM=(a,b,k)=>a+(b-a)*k;
const eP=(al,ar,o)=>({al,ar,...o}),ePb=[.05,.14,.25];
/* cada emote devolve a pose no tempo t: P do corpo, y altura, g giro, b bola, s som */
const EMO={
 ace:['Aceno','Oi',4,t=>({P:eP(ePb,[-2.6,.45+.28*eSn(t*9),.55],{hd:[.1,-.05]})})],
 cha:['Chamar','Oi',4,t=>({P:eP(ePb,[-1.45,.1,.5+1.2*eAb(eSn(t*5))])})],
 pal:['Aplauso','Oi',5,t=>{const c=.14*eAb(eSn(t*11));return{P:eP([-1.15,-.2+c,.8],[-1.15,-.2+c,.8]),cl:t*11/Math.PI}}],
 con:['Continência','Oi',4,t=>({P:eP([0,.05,.05],[-1.95,.5,1.9,-.55],{hd:[0,-.08]})})],
 rev:['Reverência','Oi',3.4,t=>{const k=eSn(eRp(t,3.4)*Math.PI)**.6;return{P:eP([-.35*k,.5*k+.1,.7*k+.2],[.5*k,.9*k+.1,.2],{lean:.95*k,ll:[-.25*k,.1],lr:[.3*k,.35*k],hd:[0,.2*k]})}}],
 cor:['Coração','Oi',5,t=>({P:eP([-.85,.1,1.25,-.75],[-.85,.1,1.25,-.75],{hd:[.12*eSn(t*2),0]}),h:1+.12*eSn(t*7)})],
 psi:['Dança solta','Dança',0,t=>{const s=eSn(t*6);return{y:.03*eAb(s),P:eP([-1.1-.5*s,.35,1.3],[-1.1+.5*s,.35,1.3],{lean:.08,ll:[-.25-.3*s,.55+.35*s],lr:[-.25+.3*s,.55-.35*s],y:-.07,hd:[.2*s,0]}),g:.22*s}}],
 pas:['Passinho','Dança',0,t=>{const s=eSn(t*9),c=eCo(t*9);return{y:.05*eAb(c),g:.35*eSn(t*2.2),P:eP([-.6+.5*s,.5,1.1],[-.6-.5*s,.5,1.1],{lean:.16,ll:[-.55*Math.max(0,s)-.1,.9*Math.max(0,s)+.25],lr:[-.55*Math.max(0,-s)-.1,.9*Math.max(0,-s)+.25],y:-.05,hd:[0,.1*c]})}}],
 sam:['Samba','Dança',0,t=>{const s=eSn(t*12);return{y:.025*eAb(s),g:t*.7,P:eP([-.5,.95+.12*s,1.2],[-.5,.95-.12*s,1.2],{ll:[.22*s,.32+.2*s],lr:[-.22*s,.32-.2*s],y:-.05,hd:[.15*eSn(t*3),-.05]})}}],
 rob:['Robô','Dança',0,t=>{const q=Math.floor(t*2.2)%4,A=[[-1.57,.05,0],[-1.57,.05,1.57],[0,1.45,0],[-.1,.1,1.57]],B=[2,0,3,1];return{g:[0,.5,0,-.5][q],P:eP(A[q],A[B[q]],{hd:[[.5,0,-.5,0][q],0],ll:[0,.03],lr:[0,.03]})}}],
 gir:['Giro','Dança',3,t=>{const k=eRp(t,2.2);return{g:Math.PI*6*(1-(1-k)**2),P:eP([-1.2,.3+.9*(k>.98),.9],[-1.2,.3+.9*(k>.98),.9],{ll:[0,.05],lr:k<.98?[-.2,.9]:[0,.1]})}}],
 bra:['Ombrinho','Dança',0,t=>{const s=eSn(t*8);return{g:.12*s,P:eP([-.25,.55+.1*s,1.35],[-.25,.55-.1*s,1.35],{lean:.05,ll:[-.12-.1*s,.25+.18*s],lr:[-.12+.1*s,.25-.18*s],y:-.02,hd:[.25*eSn(t*4),.08*eCo(t*8)]})}}],
 emb:['Embaixadinha','Futebol',0,t=>{const T=.62,n=Math.floor(t/T),u=t/T-n,e=n%2,k=Math.max(0,1-Math.min(u,1-u)*4),L=[-.75*k,.45*k+.05],q=[.02,.12];return{b:[e?.1:-.1,.55+3.1*u*(1-u),.42],k:n,P:eP([-.2,.55,.5],[-.2,.55,.5],{lean:.06,hd:[0,.3],ll:(u<.5?e:1-e)?q:L,lr:(u<.5?e:1-e)?L:q})}}],
 com:['Comemorar','Futebol',5,t=>({y:.26*eAb(eSn(t*5)),P:eP([-2.75+.2*eSn(t*9),.45,.2],[-2.75-.2*eSn(t*9),.45,.2],{ll:[-.15,.3],lr:[-.1,.3],hd:[0,-.2]})})],
 avi:['Avião','Futebol',5,t=>({g:t*1.9,P:eP([0,1.45,.05],[0,1.45,.05],{lean:.3,ll:[-.3*eSn(t*8),.35],lr:[.3*eSn(t*8),.35]}),ti:.24})],
 sil:['Silêncio','Futebol',4,t=>({P:eP(ePb,[-1.3,-.12,2.05],{hd:[.35*eSn(t*1.3),0]})})],
 mor:['Mortal','Futebol',1.7,t=>{const u=eRp(t-.3,.85),a=u>0&&u<1,c=t<.3?eRp(t,.3):t>1.15?1-eRp(t-1.15,.5):0,q=a?eSn(u*Math.PI):0;return{y:1.35*4*u*(1-u)/1.35+.95*(1-eCo(-6.283*u)),rx:-6.283*u,rz0:-.95*eSn(-6.283*u),P:eP([a?-1.1:-.4*c+.1,.3,.6],[a?-1.1:-.4*c+.1,.3,.6],{ll:[-1.5*q-.8*c,1.7*q+1.5*c+.05],lr:[-1.5*q-.8*c,1.7*q+1.5*c+.05],y:-.3*c,lean:.4*c})}}],
 joe:['Joelhos','Futebol',5,t=>{const k=eRp(t,.35);return{P:eP([-2.5*k,.7,.3],[-2.5*k,.7,.3],{ll:[0,1.6*k],lr:[0,1.6*k],y:-.44*k,lean:-.12*k,hd:[0,-.3*k]})}}],
 cru:['Braços cruzados','Pose',0,t=>({P:eP([-.62,.12,1.12,-1.05],[-.5,.12,1.05,-1.05],{lean:-.03,ll:[-.02,.04],lr:[.03,.04],hd:[.25*eSn(t*.7),0]})})],
 sen:['Sentar','Pose',0,t=>{const k=eRp(t,.4);return{P:eP([.45*k,.35,.1],[.45*k,.35,.1],{ll:[-1.52*k,.06*k],lr:[-1.98*k,1.25*k],y:-.79*k,lean:-.2*k,hd:[.2*eSn(t*.6),0]})}}],
 dei:['Deitar','Pose',0,t=>{const k=eRp(t,.6);return{rx:-1.5*k,y:.14*k,P:eP([-2.7*k,.6,1.9*k],[-2.7*k,.6,1.9*k],{ll:[-.05,.1],lr:[-.55*k,1*k]})}}],
 fle:['Flexão','Pose',0,t=>{const k=eRp(t,.45),d=.5-.5*eCo(t*3.4);return{rx:(1.32+.06*d)*k,y:(.26)*k-.17*d*k,P:eP([-1.5*k,.25+.35*d,.1+1.25*d*k],[-1.5*k,.25+.35*d,.1+1.25*d*k],{ll:[0,.02],lr:[0,.02],hd:[0,-.5*k]}),tr:1}}],
 pol:['Polichinelo','Pose',0,t=>{const s=.5-.5*eCo(t*8);return{y:.16*eAb(eSn(t*8)),P:eP([-.1,.2+2.55*s,.15],[-.1,.2+2.55*s,.15],{ll:[-.05,.1],lr:[-.05,.1]}),tr:1}}],
 sel:['Selfie','Pose',5,t=>({P:eP([-1.5,.55,2.35],[-1.75,.35,.35],{hd:[-.35,-.1],lean:-.06}),cel:1})]};
const EPG=['Oi','Dança','Futebol','Pose'],eQd={rev:1.7,mor:.72,gir:1,joe:2,sen:1,dei:1,fle:1,emb:.62,rob:.1,psi:.3,pas:.2,sam:.1,pol:.39,com:.3,avi:.2};
/* silhueta desenhada a partir da própria pose */
function silhE(f,yw=.55){const p=f.P||f,o=[],rx=f.rx||0,ln=p.lean||0,Y=p.y||0,add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],rX=(v,a)=>[v[0],v[1]*eCo(a)-v[2]*eSn(a),v[1]*eSn(a)+v[2]*eCo(a)],H=[0,.95+Y,0],dr=(a,r,l,yy=0)=>{const v=[eSn(r)*l,-eCo(r)*eCo(a)*l,-eCo(r)*eSn(a)*l],c=eCo(yy),s=eSn(yy);return[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c]},tp=v=>add(H,rX(v,ln));
 for(const d of[-1,1]){const l=d<0?p.ll||[0,.05]:p.lr||[0,.05],h=[H[0]+d*.092,H[1]-.02,0],k=add(h,dr(l[0],d*.03,.45)),a=add(k,dr(l[0]+l[1],d*.02,.45)),t=add(a,rX([0,-.02,.14],Math.max(-.9,Math.min(.9,l[0]+l[1]))));o.push([[h,k,a,t],.15]);const m=d<0?p.al:p.ar,s=[d*.2,.46,0],e=add(s,dr(m[0],d*m[1],.295,d*(m[3]||0))),q=add(e,dr(m[0]-m[2],d*m[1]*.6,.33,d*(m[3]||0)));o.push([[s,e,q].map(tp),.115])}
 const cp=[[-.12,.44,0],[.12,.44,0],[.08,.0,0],[-.08,0,0]].map(tp),hd=tp([0,.73,.02]),sy=f.y||0,pj=v=>{let q=rX(v,rx);const c=eCo(yw),s=eSn(yw);return[q[0]*c+q[2]*s,q[1]+sy]};
 const L=o.map(([a,w])=>[a.map(pj),w]),T=cp.map(pj),D=pj(hd),B=f.b?pj(f.b):null;let x0=9,x1=-9,y0=9,y1=-9;for(const q of[...L.flatMap(l=>l[0]),...T,[D[0]-.1,D[1]-.1],[D[0]+.1,D[1]+.12],...(B?[B]:[])]){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}const S=20/Math.max(x1-x0+.16,y1-y0+.16),X=v=>(12+(v[0]-(x0+x1)/2)*S).toFixed(1)+' '+(12-(v[1]-(y0+y1)/2)*S).toFixed(1);
 return`<g stroke="#fff" fill="none" stroke-linecap="round" stroke-linejoin="round">${L.map(([a,w])=>`<path stroke-width="${(w*S).toFixed(1)}" d="M${a.map(X).join('L')}"/>`).join('')}<path fill="#fff" stroke-width="${(.12*S).toFixed(1)}" d="M${T.map(X).join('L')}Z"/></g><circle fill="#fff" cx="${X(D).split(' ')[0]}" cy="${X(D).split(' ')[1]}" r="${(.125*S).toFixed(1)}"/>${B?`<circle fill="#fff" cx="${X(B).split(' ')[0]}" cy="${X(B).split(' ')[1]}" r="${(.1*S).toFixed(1)}"/>`:''}`}
const svgS=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`,eIc=k=>svgS(silhE(EMO[k][3](eQd[k]??.4),k==='avi'||k==='pol'||k==='con'?.15:k==='fle'||k==='dei'||k==='sen'||k==='rev'?1.35:.55));
/* ---------- fazer o emote ---------- */
A.emo=k=>{const e=EMO[k];if(!e)return;A.emx();closeS();if(!$('look'))return;if(W.inCar||W.fly)return toast('Desça primeiro para fazer o emote.');if(W.tb>0||W.ko>0||W.pu>0)return;W.v=0;W.emo=0;W.emT=0;W.em={k,t:0,n:-1};/* vira de frente para a câmera */W.ry=W.yaw+Math.PI*.93;W.lk=2;G.life.emu=[k,...(G.life.emu||[]).filter(x=>x!==k)].slice(0,8);
 if(k==='mor')SFX.tone(260,.2,.1,'sine',520);const pq=cS().pq;const nr=(CT?CT.ped:[]).filter(q=>q.px!==undefined&&Math.hypot(q.px-W.x,q.pz-W.z)<10).length;if(nr){pq.emo=(pq.emo||0)+1;if(pq.emo<7){add(2,0,.1);toast(nr>1?'O pessoal da rua curtiu!':'Uma pessoa curtiu!')}}ctlTela()};
A.emopara=()=>{W.em=null};
/* devolve o que desenhar no lugar do boneco parado */
function emoV(E,x,y,z,k,d,t){const e=W.em;if(!e)return false;if(W.v>.6||W.inCar||W.fly||W.tb>0||W.pu>0||W.ko>0){W.em=null;return false}if(!parado())e.t+=d;const D=EMO[e.k],T=D[2];if(T&&e.t>T){W.em=null;return false}const f=D[3](e.t),yy=y+(f.y||0),g=f.g||0,ry=W.ry+g;let zx=0,zz=0;if(f.rz0){zx=eSn(ry)*f.rz0;zz=eCo(ry)*f.rz0}
 if(f.cl&&Math.floor(f.cl)!==e.n){e.n=Math.floor(f.cl);SFX.burst(1400,.05,.35,0,'bandpass')}if(f.k!==undefined&&f.k!==e.n){e.n=f.k;SFX.kick(.45)}if(f.tr){e.g=(e.g||0)+d;if(e.g>10){e.g=0;fiMuda(-.25,.12)}}
 const P={...f.P};if(f.rx)P.rx=f.rx;E.man(x+zx,yy,z+zz,ry,0,0,k,{P,tilt:f.ti?f.ti:0});
 if(f.b){const c=eCo(ry),s=eSn(ry);E.mesh(E.hi().ball,M4.trs([x+f.b[0]*c+f.b[2]*s,y+f.b[1],z-f.b[0]*s+f.b[2]*c],[.22,.22,.22],t*4,t*3),[1,1,1],.12,.12);E.gloss0()}
 if(f.h){const s=eSn(ry),c=eCo(ry),u=e.t%1.6/1.6,q=.16*f.h,hx=x+s*.55,hz=z+c*.55,hy=y+1.38+u*.75;for(const j of[-1,1])E.draw('sph',[hx+c*j*q*.42,hy,hz-s*j*q*.42],[q*1.05,q*1.05,q*.8],[1,.16,.3],ry,0,0,0,1);E.draw('cone',[hx,hy-q*.62,hz],[q*1.72,q*1.2,q*.8],[1,.16,.3],ry,Math.PI,0,0,1)}
 if(f.cel){const c=eCo(ry),s=eSn(ry);E.draw('box',[x+.32*c*-1*-1+.62*s,y+1.62,z-.32*s+.62*c],[.09,.17,.02],[.08,.09,.1],ry)}return true}
/* ---------- roda de emotes ---------- */
let EMP=0;
A.emw=()=>{if($('emw'))return A.emx();if(!$('look')||W.inCar||W.fly||parado())return;if(document.pointerLockElement)document.exitPointerLock();const o=document.createElement('div');o.id='emw';o.className='ui';o.addEventListener('pointerdown',e=>{if(e.target===o)A.emx()});$('full').append(o);emwD()};
A.emx=()=>{$('emw')?.remove()};A.emp=v=>{EMP=(EMP+ +v+EPG.length+1)%(EPG.length+1);emwD()};
const emwD=()=>{const L=Lf().emu||[],pg=EMP===EPG.length?L:Object.keys(EMO).filter(k=>EMO[k][1]===EPG[EMP]),n=Math.max(6,pg.length),nm=EMP===EPG.length?'Recentes':EPG[EMP];$('emw').innerHTML=`<div class="emr">${pg.map((k,i)=>{const a=i/n*6.2832-1.5708;return`<button data-a="emo" data-v="${k}" style="left:${(50+37*eCo(a)).toFixed(1)}%;top:${(50+37*eSn(a)).toFixed(1)}%">${eIc(k)}<span>${EMO[k][0]}</span></button>`}).join('')}<div class="emc"><button data-a="emp" data-v="-1" aria-label="Grupo anterior">‹</button><b>${nm}</b><button data-a="emp" data-v="1" aria-label="Próximo grupo">›</button>${!pg.length?'<small>Nenhum ainda</small>':''}</div></div>`};
A.gest=()=>{closeS();A.emw()};
/* ---------- botões do celular ---------- */
const eBic={
 cel:'<path fill="#fff" fill-rule="evenodd" d="M9 1.500h8a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500h-3.500L11 22.500H5.500L3 17.500l3-4.500 1.500 1V3A1.500 1.500 0 0 1 9 1.500zM9.300 4v11h7.400V4z"/>',
 pausa:'<path fill="#fff" d="M5 3h5v18H5zM14 3h5v18h-5z"/>',
 cam:'<path fill="#fff" fill-rule="evenodd" d="M7 2.500a3.500 3.500 0 1 0 .01 0zM14 3.500a3 3 0 1 0 .01 0zM7 5a1 1 0 1 1-.01 0zM14 5.500a1 1 0 1 1-.01 0zM2 10.500h15v3l5-2.500v9l-5-2.500v3H2z"/>',
 foto:'<path fill="#fff" fill-rule="evenodd" d="M8 4h8l1.500 3H22v13H2V7h4.500zM12 8.500a5 5 0 1 0 .01 0zM12 10.500a3 3 0 1 1-.01 0z"/>',
 roupa:'<path fill="#fff" d="M8 3l4 2 4-2 6 4-2.500 4.500L17 10v11H7V10l-2.500 1.500L2 7z"/>',
 vol:'<path fill="#fff" fill-rule="evenodd" d="M12 1.500a10.500 10.500 0 1 0 .01 0zM12 4.300a7.700 7.700 0 0 1 7.500 5.900c-2-.8-4.500-1.300-7.500-1.300s-5.500.5-7.500 1.300A7.700 7.700 0 0 1 12 4.300zM4.400 13.300c3 0 5 1.500 5.700 6.100a7.700 7.700 0 0 1-5.700-6.100zM19.600 13.300a7.700 7.700 0 0 1-5.700 6.100c.7-4.600 2.700-6.100 5.700-6.100z"/>',
 sair:'<path fill="#fff" d="M3 2h11v7h-3V5H6v14h5v-4h3v7H3zM16 7l6 5-6 5v-3.500H9v-3h7z"/>',
 porta:'<path fill="#fff" fill-rule="evenodd" d="M5 2h14v20H5zM8 5v14h8V5zM13.500 11.500a1.200 1.200 0 1 0 .01 0zM2 20.500h20V23H2z"/>',
 fala:'<path fill="#fff" fill-rule="evenodd" d="M3 3h18a1.500 1.500 0 0 1 1.500 1.500v11A1.500 1.500 0 0 1 21 17h-9l-6 5v-5H3a1.500 1.500 0 0 1-1.500-1.500v-11A1.500 1.500 0 0 1 3 3zM6 7v2h12V7zM6 11v2h8v-2z"/>',
 chave:'<path fill="#fff" fill-rule="evenodd" d="M7.500 6a6 6 0 1 0 5.600 8H15v3h3v-3h4.500v-4h-9.400A6 6 0 0 0 7.500 6zM7.500 10a2 2 0 1 1-.01 0z"/>',
 mao:'<path fill="#fff" d="M8 22c-3-3-4.500-6-6-9 1-1.500 2.500-1 4 1V4.500c0-1.800 2.300-1.800 2.300 0V11h.7V2.800c0-1.800 2.400-1.800 2.400 0V11h.7V3.800c0-1.800 2.400-1.800 2.400 0V12h.7V6.500c0-1.700 2.300-1.700 2.300 0V16c0 3-1.500 5-3 6z"/>',
 gas:'<path fill="#fff" fill-rule="evenodd" d="M9 1.500h7a2.500 2.500 0 0 1 2.500 2.500l-1.200 13.500a2.500 2.500 0 0 1-2.500 2.200H8.700a2.500 2.500 0 0 1-2.500-2.500L6.500 4A2.500 2.500 0 0 1 9 1.500zM9.500 5v2h6V5zM9.300 9v2h6V9zM9.200 13v2h5.700v-2zM10 21h4v2h-4z"/>',
 freio:'<path fill="#fff" fill-rule="evenodd" d="M12 1.500a10.500 10.500 0 1 0 .01 0zM12 8.300a3.700 3.700 0 1 1-.01 0zM12 3.500a1.200 1.200 0 1 1-.01 0zM18 6a1.200 1.200 0 1 1-.01 0zM20.500 12a1.200 1.200 0 1 1-.01 0zM18 17.200a1.200 1.200 0 1 1-.01 0zM12 19.300a1.200 1.200 0 1 1-.01 0zM6 17.200a1.200 1.200 0 1 1-.01 0zM3.500 12a1.200 1.200 0 1 1-.01 0zM6 6a1.200 1.200 0 1 1-.01 0z"/>',
 fmao:'<path fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" d="M4.500 5a10 10 0 0 0 0 14M19.500 5a10 10 0 0 1 0 14"/><path fill="#fff" fill-rule="evenodd" d="M12 4.500a7.500 7.500 0 1 0 .01 0zM10.800 8h2.400l-.4 5h-1.600zM12 14a1.300 1.300 0 1 1-.01 0z"/>',
 buz:'<path fill="#fff" d="M2 9h4l7-5.500v17L6 15H2z"/><path fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" d="M16 8.500a5 5 0 0 1 0 7M18.700 5.500a9 9 0 0 1 0 13"/>',
 sobe:'<path fill="#fff" d="M12 2l9 10h-5v9H8v-9H3z"/>',desce:'<path fill="#fff" d="M12 22l9-10h-5V3H8v9H3z"/>',esq:'<path fill="#fff" d="M3 12L15 2v20z"/>',dir:'<path fill="#fff" d="M21 12L9 2v20z"/>',
 rend:silhE({P:eP([-3,.55,.35],[-3,.55,.35],{})},.1),corre:silhE({P:eP([-.95,.15,1.5],[.8,.2,1.3],{lean:.3,ll:[.75,.95],lr:[-.95,.95]})},1.25),pula:silhE({P:eP([-1.5,.5,.9],[.6,.6,.7],{lean:.35,ll:[-1.25,1.55],lr:[-.45,1.5]})},1.1),emote:silhE(EMO.cru[3](0),.3),
 seta:'<path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 9l7 7 7-7"/>'};
{const st=document.createElement('style'),u=k=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>${eBic[k]}</svg>`)}")`;st.textContent=[['#cel','cel'],['#exit','pausa'],['#cmb','cam'],['#fotb','foto'],['#rpb','roupa'],['#carb','vol'],['.mcar #carb','sair'],['#ent','porta'],['#cvb','fala'],['#rnb','chave'],['#ptb','mao'],['#fanb','foto'],['#rdb','rend'],['#pac','gas'],['#pfr','freio'],['#fmb','fmao'],['#cbt [data-a=buzi]','buz'],['#airb [data-v="1"]','sobe'],['#airb [data-v="-1"]','desce'],['#jset [data-s="-1"]','esq'],['#jset [data-s="1"]','dir'],['#cor','corre'],['#pul','pula'],['#emb','emote'],['#hid','seta']].map(([s,k])=>`body.bt #full.cid#full ${s},body.bt #full.cid#full${s[0]==='.'?s:' '+s}{--bi:${u(k)}}`).join('');document.head.append(st)}
{const g0=goCity;goCity=function(){W.em=null;g0();if(!$('act'))return;const F=$('full');F.insertAdjacentHTML('beforeend','<button class="ui" id="emb" data-a="emw" aria-label="Emotes"><span>Emotes</span></button><button class="ui" id="fotb" data-a="mfoto">modo<br>FOTO</button><button class="ui" id="rpb" data-a="loja" data-v="m" aria-label="Roupas"></button><button class="ui" id="hid" data-a="limpa" aria-label="Esconder botões"></button>');W.lim=0;F.classList.remove('lim');btU()}}
A.limpa=()=>{W.lim=W.lim?0:1;$('full').classList.toggle('lim',!!W.lim);$('hid').setAttribute('aria-label',W.lim?'Mostrar botões':'Esconder botões')};
addEventListener('keydown',e=>{if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!$('look')||$('full').hidden)return;const k=e.key.toLowerCase();if($('emw')){const b=[...$('emw').querySelectorAll('[data-a=emo]')];if(/^[1-9]$/.test(k)&&b[k-1])b[k-1].click();else if(k==='q'||k==='arrowleft')A.emp(-1);else if(k==='tab'||k==='arrowright'){e.preventDefault();A.emp(1)}else if('wasdg'.includes(k)||k==='escape'){A.emx();if(k==='escape')e.stopImmediatePropagation()}return}if(k==='g'&&!parado())A.emw()},true);
