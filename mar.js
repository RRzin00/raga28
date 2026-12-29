/* Entrar na água: anda no raso, nada no fundo e para na linha de boias. A piscina também vale. */
const MAR={L:278.5,B:280,a:null,p:0,k:0,nd:0,mg:0,fz:0,av:0,mo:0,R:[],S:{al:[0,.2,.2],ar:[3.14,.2,.2],ll:[0,.1],lr:[0,.1],hd:[0,0],rx:0,y:0},
 /* que água é essa neste ponto: altura da superfície e profundidade */
 em(x,z){if(z>246.2&&z<300){if(chaoY(x,z)>.3)return null;return{t:'mar',a:.11,p:(z-246.2)*.085}}for(const q of AGU.ps)if(q[2]<40&&q[3]&&Math.abs(x-q[0])<q[3]-.3&&Math.abs(z-q[1])<q[4]-.3)return{t:'pis',a:q[5],p:1.18};return null},
 /* bicho e companhia nadam na altura certa em vez de andar sobre a água */
 chao(x,z,h=.32){const m=MAR.em(x,z);return m?m.a-Math.min(m.p,h):chaoY(x,z)},
 fundo:1.02,
 passo(d){const m=!W.inCar&&!W.fly&&!(W.tb>0)?MAR.em(W.x,W.z):null,p0=MAR.p,pul=W.pu>0;MAR.a=m;const p=m?m.p:0;MAR.p=p;MAR.mg=Math.max(0,MAR.mg-d);const nada=m&&p>MAR.fundo;MAR.nd+=((nada?1:0)-MAR.nd)*Math.min(1,d*5);W.nad=MAR.nd;
  if(!m){if(MAR.mo>0){MAR.mo-=d;if(Math.random()<d*7)POEI.poe(2,W.x+(Math.random()-.5)*.35,(W.gy||0)+.3+Math.random()*1.1,W.z+(Math.random()-.5)*.35,{vy:-.4,g:9,s:.011,c:[.85,.93,1],a:.7,T:.5})}return}
  MAR.mo=6;W.aga=0;if(nada){W.pu=0;W.em=null;W.emo=0}
  if(!pul)W.gy+=((nada?m.a-1.2:m.a-p)-W.gy)*Math.min(1,d*9);
  /* entrou agora ou caiu do pulo */if(p0<=0&&p>0||MAR.pu&&!pul)MAR.esp(MAR.pu?14:6,MAR.pu?1:.45);MAR.pu=pul;
  /* passada, braçada e ondinha em volta */MAR.fz+=d*(nada?1.5+W.v*1.25:W.v*1.3);const n=Math.floor(MAR.fz/(nada?3.14159:1.6));if(n!==MAR.n&&W.v>.4){MAR.n=n;MAR.esp(nada?5:3+W.v,nada?.35:.2+W.v*.05,nada?.75:.1)}
  MAR.an=(MAR.an||0)-d;if(MAR.an<0){MAR.an=W.v>.4?.3:.95;MAR.onda(W.x,W.z,m.a,W.v>.4?1:.6)}
  MAR.av-=d;if(m.t==='mar'&&W.z>MAR.L-.9&&W.v>.3&&Math.cos(W.ry)>.2&&MAR.av<0){MAR.av=7;SFX.toca?.('apitoc',.5);toast('Só até as boias. Dali para a frente é fundo demais.')}
  if(nada&&!G.opt.nadT){G.opt.nadT=1;toast('Você está nadando. Pular mergulha.')}},
 esp(n,v,fr=0){const s=Math.sin(W.ry),c=Math.cos(W.ry),a=MAR.a?MAR.a.a:.1;POEI.jato(2,n|0,W.x+s*fr,a+.05,W.z+c*fr,s*.35,c*.35,1.2+v*2.6,r=>({s:.014+r()*.02,g:9.8,k:.5,c:[.86,.95,1],a:.8,T:.35+r()*.4}));if(v>.8)POEI.jato(0,5,W.x,a+.1,W.z,0,0,.9,r=>({s:.2,s1:.7,c:[.9,.97,1],a:.35,T:.5,k:2}));SFX.burst(620+Math.random()*500,.12+v*.2,Math.min(.4,.07+v*.22),0,'bandpass')},
 onda(x,z,y,f){if(MAR.R.length>14)MAR.R.shift();MAR.R.push({x,z,y,f,t:0})},
 anel(E){if(E.AN)return E.AN;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');for(const[r,w,a]of[[56,5,.75],[45,3,.4]]){x.strokeStyle=`rgba(255,255,255,${a})`;x.lineWidth=w;x.beginPath();x.arc(64,64,r,0,7);x.stroke()}return E.AN=E.tex(c)},
 marcas(E,d){for(let i=MAR.R.length-1;i>=0;i--){const o=MAR.R[i];o.t+=d;const k=o.t/1.7;if(k>=1){MAR.R.splice(i,1);continue}const s=.7+2.6*Math.sqrt(k)*o.f;E.quad(MAR.anel(E),[o.x,o.y+.022,o.z],[s,s],{col:[1,1,1,(1-k)*(1-k)*.42*o.f*E.lit*1.15]})}},
 /* parte de dentro da água: o corpo aparece de novo, esverdeado e apagando com a profundidade */
 dentro(E,a,f){const g=E.g,u=E.P.u;if(!u.Ag){return}const rg=E.rg,rc=AGU.rec;E.rg=null;AGU.rec=0;E.pix();g.uniform1f(u.Ag,a);g.depthFunc(g.GREATER);const pix=E.pix;E.pix=function(){pix.call(this);g.enable(g.BLEND);g.depthMask(false)};try{f()}finally{delete E.pix;g.depthFunc(g.LESS);E.pix();g.uniform1f(u.Ag,0);g.disable(g.BLEND);g.depthMask(true);E.rg=rg;AGU.rec=rc;E.mode=9;E.cur=null}},
 gira(a,b,k){let e=b-a;e=Math.atan2(Math.sin(e),Math.cos(e));return a+e*k},
 /* nado: braçada de crawl em movimento, boiando em pé quando para, e mergulho */
 pose(S,fz,v,mg,d,t){const k=Math.min(1,v/1.1),q=fz%6.28318,on=k>.35,m=Math.min(1,d*(on?16:7)),b=(x,y,e)=>on?[x,.16,Math.sin(x)>0?.95*Math.sin(x):.12]:[-.55+.18*Math.sin(t*2.1+y),.95+.22*Math.cos(t*2.1+y),.55],u=mg>0?1-mg/1.5:0,mk=mg>0?Math.sin(u*Math.PI):0;let A=b(q,0),B=b(q+3.14159,1.6);if(mg>0){A=[-3.0,.1,.05];B=[-3.0,-.1,.05]}
  for(let i=0;i<3;i++){S.al[i]=i?S.al[i]+(A[i]-S.al[i])*m:MAR.gira(S.al[0],A[0],m);S.ar[i]=i?S.ar[i]+(B[i]-S.ar[i])*m:MAR.gira(S.ar[0],B[0],m)}
  const L=on?[[.24*Math.sin(fz*3),.14],[-.24*Math.sin(fz*3),.14]]:[[-.45-.35*Math.sin(t*2.6),.8+.3*Math.sin(t*2.6)],[-.45+.35*Math.sin(t*2.6),.8-.3*Math.sin(t*2.6)]];for(let i=0;i<2;i++){S.ll[i]+=(L[0][i]-S.ll[i])*m;S.lr[i]+=(L[1][i]-S.lr[i])*m}
  const e=Math.min(1,d*5);S.rx+=((on||mg>0?1.4+(u<.5?.45:-.35)*mk:.2)-S.rx)*e;S.y+=((on||mg>0?-.13-1.15*mk:-1.36)-S.y)*Math.min(1,d*(mg>0?9:5));S.hd[0]=on&&!mg?.75*Math.max(0,Math.sin(q+.6)):0;S.hd[1]=on||mg>0?-.62:-.1;return S},
 corpo(E,x,z,ry,a,S,k,t){const f=.85*Math.sin(S.rx),X=x-Math.sin(ry)*f,Z=z-Math.cos(ry)*f,y=a+S.y+.045*Math.sin(t*1.5+x*.4),P={rx:S.rx,al:S.al,ar:S.ar,ll:S.ll,lr:S.lr,hd:S.hd},h=()=>E.man(X,y,Z,ry,0,0,k,{P});h();MAR.dentro(E,a,h)},
 eu(E,k,d,t){const m=MAR.a;if(!m||W.pu>0&&MAR.p<MAR.fundo)return false;if(MAR.p>MAR.fundo){MAR.corpo(E,W.x,W.z,W.ry,m.a,MAR.pose(MAR.S,MAR.fz,W.v,MAR.mg,d,t),k,t);return true}
  const r=Math.min(1,MAR.p/.7),P=MAR.p>.35?{al:[-.25*r,.45+.35*r,.9*r],ar:[-.25*r,.45+.35*r,.9*r]}:null,h=()=>E.man(W.x,W.gy||0,W.z,W.ry,W.ph,W.v,k,P?{P}:{});h();MAR.dentro(E,m.a,h);return true},
 /* gente tomando banho de mar */
 banho(E,d,t){if(Math.abs(W.z-258)>75)return;if(!MAR.bn){const r=rnd(88);MAR.bn=[[-52,252.5,0],[-46.5,253.6,0],[34,255,0],[-18,266,1],[88,262,1],[-112,251.5,0],[-108.6,252.3,0]].map(([x,z,n],i)=>{const g=gente(r),k={cas:1,skin:g.skin,hair:g.hair,hs:g.hs,fk:g.fk,ht:g.ht,fem:g.fem,beard:g.beard,shirt:g.fem?[[.9,.25,.4],[.15,.5,.75],[.95,.7,.15]][i%3]:g.skin,short:[[.1,.35,.7],[.85,.2,.15],[.1,.55,.4]][i%3],leg:g.skin,sock:g.skin,boot:g.skin};return{x,z,n,k,a:r()*6.28,f:r()*6,S:{al:[0,.2,.2],ar:[3.14,.2,.2],ll:[0,.1],lr:[0,.1],hd:[0,0],rx:0,y:-1}}})}
  for(const b of MAR.bn){const D=Math.hypot(b.x-W.x,b.z-W.z);if(D>[34,48,64][E.lv]||E.foraT(b.x,.5,b.z,2.2))continue;if(b.n){b.f+=d*2.6;b.u=(b.u||0)+d*.055;const x=b.x+Math.sin(b.u)*15,z=b.z+Math.sin(b.u*2)*2.2,ry=Math.atan2(Math.cos(b.u)*15,Math.cos(b.u*2)*4.4);b.o=(b.o||0)-d;if(b.o<0){b.o=.55;MAR.onda(x,z,.11,.8)}MAR.corpo(E,x,z,ry,.11,MAR.pose(b.S,b.f,1.6,0,d,t),b.k,t)}
   else{const p=(b.z-246.2)*.085,y=.11-p,P=Math.sin(t*.4+b.f)>.35?PZ.viva?.(t+b.f):{al:[-.3,.6+.15*Math.sin(t*1.3+b.f),.8],ar:[-.3,.6+.15*Math.cos(t*1.2+b.f),.8]},h=()=>E.man(b.x,y,b.z,b.a+.3*Math.sin(t*.3+b.f),0,0,b.k,P?{P}:{});h();MAR.dentro(E,.11,h);b.o=(b.o||0)-d;if(b.o<0){b.o=1.3;MAR.onda(b.x,b.z,.11,.55)}}}},
 /* linha de boias e a passarela de pesca avançando no mar */
 boias(B,b){for(let i=0;i<50;i++){const x=-196+i*8;b.add('sps',[x,.2,MAR.B],[.62,.56,.62],i%2?[.98,.42,.08]:[.97,.96,.94],i,0);if(i<49)B(x+4,.16,MAR.B,7.5,.05,.05,[.95,.93,.85])}for(const s of[-1,1])for(let i=0;i<4;i++){b.add('sps',[s*196,.2,250+i*8],[.6,.54,.6],i%2?[.97,.96,.94]:[.98,.42,.08],i,0);B(s*196,.16,254+i*8,.05,.05,7.5,[.95,.93,.85])}}};
{const p0=peAnda;peAnda=function(d){const g=W.gy;p0(d);if(MAR.a&&MAR.em(W.x,W.z))W.gy=g;MAR.passo(d)};
 const v0=ctlVel;ctlVel=function(m,d,jx,jy){const v=v0(m,d,jx,jy);if(!MAR.a)return v;if(MAR.p>MAR.fundo)return Math.min(MAR.mg>0?4.4:W.run||W.cor?3.5:2.5,v+(MAR.mg>0?1.5:0));return v*(1-.55*Math.min(1,MAR.p/MAR.fundo))};
 const a0=acaoV;acaoV=function(E,x,y,z,k,d,t){return MAR.eu(E,k,d,t)||a0(E,x,y,z,k,d,t)};
 const r0=ruaV;ruaV=function(C,club,life,t,d){r0(C,club,life,t,d);MAR.banho(V.E,d,t);MAR.marcas(V.E,d)};
 const mg=()=>{if(MAR.mg>0)return;MAR.mg=1.5;MAR.esp(12,.9,.7)},f=()=>MAR.a&&MAR.p>MAR.fundo&&!W.inCar&&!W.fly;
 const j0=A.pula,g0=A.agac,l0=A.rola,e0=A.emo;A.pula=()=>f()?mg():j0();A.agac=()=>f()?mg():MAR.a&&MAR.p>.3?0:g0();A.rola=(...a)=>MAR.a&&MAR.p>.2?0:l0(...a);if(e0)A.emo=k=>f()?0:e0(k)}
