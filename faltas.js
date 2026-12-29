/* Faltas: barreira de verdade, com corpo e pulo, batida com a mesma física da bola do jogo, escolha do batedor e bola levantada na área. Também a mira do computador nos lances parados. */
const FLT={T:15,gz:.55,G:[5.5,1.5],E:[4.6,2.1,1.35],U:.55,/* corrida até a bola */
 perto:(xd,z)=>{const D=Math.hypot(52.5-xd,z);return D>16&&D<32&&Math.abs(z)<25&&xd>18}};
{const S=Sim.prototype,H=Math.hypot,R=Math.random,cl=(v,a,b)=>v<a?a:v>b?b:v,gs=()=>(R()+R()+R()-1.5)*1.1,GA=.11;
S.falPerto=function(xd,z){return FLT.perto(xd,z)};
if(!S.humJ)S.humJ=()=>1;
/* ---------- barreira ---------- */
S.limpaMuro=function(){const M=this.muro;if(!M)return;for(const p of M.P){p.wall=0;p.jy=0;p.jw=null;if(p.po===PO.mur||p.po===PO.muj)p.po=null;p.cd=Math.min(p.cd||0,.12);p.tk=0}this.muro=null;this.fkj=0};
/* k: time que faz a barreira; tz: ponto do gol que ela cobre; n: quantos homens */
S.poeMuro=function(k,tz,n){this.limpaMuro();const b=this.b,d=k?1:-1,gx=52.5*d,l=H(gx-b.x,tz-b.z)||1,ux=(gx-b.x)/l,uz=(tz-b.z)/l,X=b.x+ux*9.15,Z=b.z+uz*9.15,g=this.gk(k),w=this.live(k).filter(p=>p!==g&&p.r!=='G').sort((p,q)=>H(p.x-X,p.z-Z)+(p.r==='A'?3:0)-H(q.x-X,q.z-Z)-(q.r==='A'?3:0)).slice(0,n);
 w.forEach((p,i)=>{const q=(i-(w.length-1)/2)*.58;p.wx=X-uz*q;p.wz=Z+ux*q;p.x=p.wx;p.z=p.wz;p.vx=p.vz=p.v=0;p.ry=Math.atan2(-ux,-uz);p.pl=null;p.fi=p.sl=p.lun=p.est=0;p.jt=p.jy=0;p.jw=null;p.ds=null;p.wall=1;p.po=PO.mur;p.pot=9;p.cd=9});
 return this.muro={k,P:w,t:-1,ux,uz,off:0,x:X,z:Z,w:w.length*.29+.25}};
const pula=(M,t0)=>{for(const p of M.P)if(!p.jw)p.jw=[t0+R()*.055,.55+R()*.07,.38+R()*.13]};
/* cada passo de quem está na barreira */
S.salta=function(p,dt){const M=this.muro,o=M.off;p.x=p.wx-M.uz*o;p.z=p.wz+M.ux*o;p.vx=p.vz=0;p.v=M.dv||0;if(p.v>.2)p.ph+=dt*p.v*3;let y=0;if(p.jw&&(M.t>=0||M.pr!==undefined)){const u=((M.t<0?M.pr:M.t)-p.jw[0])/p.jw[1];if(u>0&&u<1)y=p.jw[2]*4*u*(1-u)}p.jy=y;p.po=y>.05?PO.muj:PO.mur;p.pot=9};
/* a bola bate em quem está na barreira */
const bo0=S.bola;S.bola=function(dt){const M=this.muro,b=this.b,x0=b.x,y0=b.y,z0=b.z;bo0.call(this,dt);if(!M||M.t<0||M.bt||b.net||b.o||this.goal)return;const dx=b.x-x0,dz=b.z-z0,L=dx*dx+dz*dz;if(L<1e-6)return;let B=null,bu=2,by=0,bt=0;
 for(const p of M.P){if(p.off)continue;const u=cl(((p.x-x0)*dx+(p.z-z0)*dz)/L,0,1),l=H(x0+dx*u-p.x,z0+dz*u-p.z);if(l>.36)continue;const y=y0+(b.y-y0)*u,tp=(p.jy||0)+1.87;if(y>(p.jy||0)-.06&&y<tp&&u<bu){B=p;bu=u;by=y;bt=tp}}
 if(!B){if(!M.ps&&(b.x-M.x)*M.ux+(b.z-M.z)*M.uz>.4){M.ps=1;if(b.y<.75&&M.P.some(p=>p.jy>.2)&&H(b.x-M.x,b.z-M.z)<M.w+.5)this.diz('Por baixo da barreira!')}return}
 M.bt=1;M.tb=M.t;this.kickS=1;b.x=x0+dx*Math.max(0,bu-.04);b.z=z0+dz*Math.max(0,bu-.04);b.y=Math.max(GA,by);const V=H(b.vx,b.vz);
 if(by>bt-.2&&R()<.62){/* raspa na cabeça: sobe, perde força e muda de rumo */b.vx*=.8;b.vz=b.vz*.8+gs()*3.4;b.vy=Math.max(b.vy,0)+1.6+R()*2.4;b.sp=b.tp=0;this.diz('Desviou na barreira!');this.alerta();return}
 const ux=b.vx/(V||1),uz=b.vz/(V||1),q=V*(.14+R()*.16),s=(R()<.5?-1:1)*(1.5+R()*V*.22);b.vx=-ux*q-uz*s;b.vz=-uz*q+ux*s;b.vy=.6+R()*3.6;b.sp=b.tp=0;b.lt=B;b.sht=null;b.pas=b.to=null;this.rate(B,.1);this.say('fora',pick1(['A bola explode na barreira!',`${B.p.n} segura na barreira!`,'Parou na barreira!']),M.k);this.diz(M.k===this.me&&!this.HU?'Barreira salvou!':'Na barreira!');this.alerta()};
/* quem está na barreira não domina a bola enquanto ela dura */
const di0=S.disputa;S.disputa=function(){const M=this.muro;if(M)for(const p of M.P)p.cd=Math.max(p.cd||0,.05);return di0.call(this)};
const so0=S.solta;S.solta=function(p,...a){const r=so0.call(this,p,...a),M=this.muro;if(M&&M.t<0&&p.k!==M.k){M.t=0;const t=a[4]&&a[4].sht;if(!t)M.fim=.25;else{M.eu=!this.HU&&this.fkj;if(!M.eu){if(R()<.8)pula(M,.05)}else if(M.pj!==undefined&&this.now2-M.pj<.5){for(const q of M.P)q.jw=null;pula(M,M.pj-this.now2)}}}return r};
/* o goleiro não vê a bola sair de trás da barreira */
const al0=S.alerta;S.alerta=function(){al0.call(this);const M=this.muro;if(M&&M.t>=0&&this.b.sht)for(const k of[0,1]){const g=this.gk(k);if(g&&g.def&&g.def.t0===this.now2)g.def.t+=M.bt?.07:.045+R()*.05}};
/* giro para a frente: na falta alta a bola sobe e cai */
const dp0=S.dip;S.dip=function(a,y){return this.jg&&a.fk?y>1?FLT.G[0]:FLT.G[1]:dp0.call(this,a,y)};
/* ---------- quem bate ---------- */
S.baten=function(k){const h=this.fkB&&this.fkB[k],v=p=>{const a=this.at4(p),e=this.es(p);return p.p.o+a.te*.9+a.fi*.7+(e[0]-3)*1.2-(p.r==='D'?6:0)+(this.pc&&p.p===this.pc?7:0)+(p.p===h?99:0)};return this.live(k).filter(p=>p.r!=='G').sort((a,b)=>v(b)-v(a)).slice(0,4)};
/* todo mundo em volta: atacantes na linha da área, um marcador para cada, rebote e o resto em casa */
S.arrumaF=function(k,s,sg,lev){const b=this.b,d=k?-1:1,xd=b.x*d,M=this.muro,lv=lev?1:0,L=lv?cl(xd+12,36,Math.max(41,Math.min(46,xd+2))):Math.min(xd+10.4,44),q=(L-xd)/(52.5-xd||1),zc=lv?0:b.z*(1-q),bz=v=>cl(v,-30,30),mu=M?M.P:[],A=this.live(k).filter(p=>p!==s&&p.r!=='G').sort((a,c)=>c.bx-a.bx+(c.p.o-a.p.o)*.05),D=this.live(1-k).filter(p=>p.r!=='G'&&!mu.includes(p)).sort((a,c)=>a.bx-c.bx);
 const V=lv?[[L-.5,-sg*3.5],[L-.6,-sg*8],[L-.4,sg*1.5],[L-.9,-sg*12],[L-.7,sg*5.5],[L-10,-sg*5]]:[[L-.5,zc-sg*5.2],[L-.7,zc-sg*9],[L-.6,zc+sg*(M?M.w+4.4:7)],[xd-3.5,b.z-sg*6],[xd-9,b.z*.4+sg*9]],n=lv?6:4;
 A.forEach((p,i)=>{p.cza=0;const v=V[i];let x,z;if(v){x=v[0]-R()*.3;z=v[1]+(R()-.5);p.cza=lv&&i<6?1:0}else{x=Math.min(p.bx+6,xd-14-(i%3)*2);z=p.bz*.8*p.d}p.x=d*x;p.z=bz(z);p.vx=p.vz=p.v=0;p.run=0;p.po=null;p.ry=Math.atan2(b.x-p.x,b.z-p.z);if(H(p.x-b.x,p.z-b.z)<3)p.x-=d*4});
 D.forEach((p,i)=>{p.cza=0;const v=i<n?V[i]:null;let x,z;if(v&&(lv||i<3)){x=v[0]+.95;z=v[1]*(1)+(v[1]>zc?-.5:.5);p.cza=lv?1:0}else if(lv){x=L+[1.2,.8,-9][(i-n)%3];z=[0,sg*8,-sg*9][(i-n)%3];p.cza=1}else{x=i===3?L-.3:xd-2-(i-4)*7;z=i===3?zc+sg*(M?M.w+7.5:10):(i%2?1:-1)*(9+i)}p.x=d*cl(x,-40,48);p.z=bz(z);p.vx=p.vz=p.v=0;p.po=null;p.ry=Math.atan2(b.x-p.x,b.z-p.z);const l=H(p.x-b.x,p.z-b.z);if(l<9.4){p.x=b.x+(p.x-b.x)/(l||1)*9.5;p.z=bz(b.z+(p.z-b.z)/(l||1)*9.5)}})};
const zera=(s,x,z)=>{const b=s.b;b.net=0;b.o=null;b.fl=null;b.x=x;b.z=z;b.y=GA;b.vx=b.vy=b.vz=b.sp=b.tp=0;b.sht=b.pas=b.to=null;s.rep=null;s.last=null;s.sdb=null;s.fkc=s.fkb=null;s.fkj=0;s.duv=s.dvF=s.psL=null;for(const p of s.P){p.ds=p.gp=p.def=p.pl=null;p.dive=0;p.jy=p.jt=0;if(!(p.r==='G'&&p.mao))p.po=null;p.mao=0}};
const homens=(D,z)=>Math.abs(z)>18?3:D<20?5:D<26?4:3;
/* cobrança direta: arruma tudo e entrega para quem bate */
S.falDir=function(k,x,z){const d=k?-1:1,gx=52.5*d,D=H(gx-x,z),sg=Math.abs(z)<2.5?(R()<.5?-1:1):Math.sign(z);zera(this,x,z);const b=this.b,p=this.baten(k)[0],g=this.gk(1-k);if(!p)return this.rep0('falta',k,x,z,.6);b.lt=p;this.poeMuro(1-k,sg*1.95,homens(D,z));this.arrumaF(k,p,sg);
 const a={t:'aim',p,g,pen:false,fk:true,d:D,b0:[x,z],T:FLT.T,sg,gz:-sg*FLT.gz,k,x,z,wall:{...this.muro,p:this.muro.P}};{const M=this.muro,q=(M.w+2.4)*d*sg;a.rf={x:M.x-M.uz*q,z:M.z+M.ux*q,j:1}}g.x=d*51.5;g.z=a.gz;g.ds=g.gp=null;g.dive=0;g.vx=g.vz=0;this.iT=R()*6;this.falPe(a);
 if(this.manual&&k===this.me&&!this.HU&&(this.meu(p)||!this.pc||p.p===this.pc)){if(this.meu(p))this.u=p;this.ask=a;this.wait=1e9;return}this.fkAuto(a,1)};
/* o batedor toma distância pelo lado do pé que chuta */
S.falPe=function(a){const p=a.p,b=this.b,l=a.d||1,ux=(p.d*52.5-a.x)/l,uz=-a.z/l,f=this.es(p)[2];p.po=null;p.vx=p.vz=p.v=0;p.pv=f;a.ux=ux;a.uz=uz;a.f=f;a.s0=[a.x-ux*2.35-uz*f*1.25,a.z-uz*2.35+ux*f*1.25];a.s1=[a.x-ux*.4-uz*f*.17,a.z-uz*.4+ux*f*.17];p.x=a.s0[0];p.z=a.s0[1];p.ry=Math.atan2(a.x-p.x,a.z-p.z)};
/* outro batedor */
S.falTroca=function(){const a=this.ask;if(!a||!a.fk)return;const L=this.baten(a.k),q=L[(L.indexOf(a.p)+1)%L.length];if(!q||q===a.p)return;const o=a.p,x=q.x,z=q.z;(this.fkB=this.fkB||[])[a.k]=null;a.p=q;if(this.meu(q))this.u=q;this.falPe(a);o.x=x;o.z=z;o.v=0;o.ry=Math.atan2(a.x-x,a.z-z);this.b.lt=q;(this.fkB=this.fkB||[])[a.k]=q.p};
/* desiste do chute: levanta na área ou toca curto, com os botões de sempre */
S.falOutra=function(){const a=this.ask;if(!a||!a.fk)return;this.ask=null;this.fkc=null;(this.fkB=this.fkB||[])[a.k]=a.p.p;this.falCruz(a.k,a.x,a.z,.05,1)};
/* bola parada para levantar na área */
S.falCruz=function(k,x,z,w=1.1,q){const d=k?-1:1,sg=Math.abs(z)<2.5?(R()<.5?-1:1):Math.sign(z),D=H(52.5*d-x,z);if(!q)this.say('falta',`Falta para o ${this.T[k].n}.`,k);this.rep0('falta',k,x,z,w);const n=this.next;this.next=()=>{this.limpaMuro();zera(this,x,z);n();const r=this.rep;if(!r)return;let p=r.p;const c=this.HU?null:this.baten(k)[0];if(c&&c!==p&&!(this.meu(p)&&!this.meu(c))){this.b.o=this.b.lt=c;r.p=c;if(this.u===p)this.u=c;p=c}
  if(D<36)this.poeMuro(1-k,sg*2.2,D<30&&Math.abs(z)<20?3:2);this.arrumaF(k,p,sg,1);p.x=x-d*.62;p.z=z+sg*.3;p.ry=Math.atan2(d*46-p.x,-p.z*.6);p.vx=p.vz=p.v=0;p.dt=1.3+R()*.9;r.cz=1;const g=this.gk(1-k);g.x=d*51;g.z=sg*.5;g.vx=g.vz=0;this.whis=1;this.ut=this.meu(p)?'Falta: levante na área':this.ut}};
/* levanta para quem está na área: a bola vai no caminho dele para o gol */
S.falLev=function(p){const i=this.ui||{x:0,z:0},eu=p===this.u&&this.meu(p),m=eu?H(i.x,i.z):0,A=this.live(p.k).filter(q=>q!==p&&q.cza&&q.x*p.d>this.b.x*p.d+4),L=A.length?A:this.live(p.k).filter(q=>q!==p&&q.r!=='G');if(!L.length)return;const v=q=>{const[,o]=this.near(1-p.k,q.x,q.z);if(this.mp&&eu)return H(q.x-this.mp.x,q.z-this.mp.z);if(m>.3)return Math.abs(Math.atan2(Math.sin(Math.atan2(q.x-p.x,q.z-p.z)-Math.atan2(i.x,i.z)),Math.cos(Math.atan2(q.x-p.x,q.z-p.z)-Math.atan2(i.x,i.z))))*10;return-q.p.o*.12-Math.min(o,2)-R()*3},q=L.sort((a,b)=>v(a)-v(b))[0];
 this.arma(p,.14,()=>{for(const w of A)if(w!==q)w.run=1.4;this.manda(p,q,1,{pe:1,x:p.d*cl(q.x*p.d+4.6+R(),41,47),z:q.z*.74+(R()-.5)*1.2,fx:1})})};
/* ---------- a batida ---------- */
/* espera, corre e bate; T: tempo até o pé tocar na bola */
S.falVai=function(a,T,fn){this.ask=null;this.fkc=a;a.vo=0;this.b.lt=a.p;this.b.x=a.x;this.b.z=a.z;this.wait=T;this.fkb={a,t:0,T,ap:T>1.2?0:1,X:this.P.map(p=>[p.x,p.z,p.ry])};this.next=()=>{this.fkb=null;fn()}};
S.falTiro=function(a,z,y,pw,be,er=1,cal){const b=this.b,p=a.p,gx=p.d*52.5;b.x=a.x;b.z=a.z;b.y=.17;b.o=null;b.fl=null;const e=this.err(a,pw)*er;z+=gs()*e;y=Math.max(.14,y+gs()*e*(cal?FLT.E[2]:.55));const tp=this.dip(a,y),P=[b.x,.17,b.z],v0=this.v0(pw),D=H(gx-P[0],z-P[2]),Tv=D/v0*1.13,sp=-Math.sign(be)*p.d*Math.min(13,8*Math.abs(be)/(Tv*Tv)),t=this.traj(P,gx,y,z,v0,be,0,gx,tp),q=t.o[1]||[gx,y,z];
 this.st[p.k].sh++;this.mom+=p.k?-.35:.35;this.kickS=2;this.hot=pw;p.kt=.5;this.last=null;p.ast=null;p.ry=Math.atan2(gx-p.x,z-p.z);this.fkc=a;a.vo=1;a.ft=0;this.solta(p,(q[0]-P[0])*90,(q[1]-P[1])*90,(q[2]-P[2])*90,sp,{sht:p,tp});b.kd=a.d;b.eu=0};
/* a máquina escolhe: por cima da barreira, por fora dela, no canto do goleiro ou por baixo */
S.fkAuto=function(a,cal){const ia=this.ia(a.p.k),r=R(),s=a.sg,q=r<.62?[s*(.7+R()*2.3),1.5+R()*1.35,.32+R()*.34,(R()<.5?-s:s)*(.3+R()*1.1)]:r<.9?[-s*(1.4+R()*1.9),.5+R()*1.6,.5+R()*.3,-s*(.5+R()*1.5)]:r<.95?[s*(1+R()*1.6),.3,.62+R()*.25,0]:[(R()-.5)*4,2.1+R()*.5,.85,0],er=FLT.E[0]*(ia?.5+.5*MD.err[this.dif()]:1);this.falVai(a,cal?2.1+R()*.7:.75,()=>this.falTiro(a,q[0],q[1],q[2],q[3],er,1));
 /* a barreira é do time de quem joga: ele empurra para os lados e manda pular */if(cal&&this.muro&&this.manual&&!this.HU&&!this.semU&&!this.sa&&!this.fpT&&this.muro.k===this.me){this.fkj=1;this.u=this.muro.P[this.muro.P.length>>1]||this.u;if(MV.sim===this&&(G.opt.fkd=(G.opt.fkd||0)+1)<4)this.diz(FLT.dj())}};
FLT.dj=()=>ehPC()?'A e D movem a barreira, Espaço pula':'Mova a barreira e toque em Pular';
/* ---------- passo a passo ---------- */
const id0=S.idle;S.idle=function(dt){const a=this.ask;if(!a||!a.fk||!this.jg)return id0.call(this,dt);this.iT+=dt;const g=a.g,z=g.z;g.z=a.gz+Math.sin(this.iT*1.9)*.42;g.v=Math.abs(g.z-z)/Math.max(dt,.001);g.ph+=g.v*dt*2.4;g.ry=Math.atan2(this.b.x-g.x,this.b.z-g.z);for(const p of this.P)if(p.wall&&this.muro)this.salta(p,dt)};
const am0=S.aimed;S.aimed=function(z,y,pw,be=0){const a=this.ask;if(!a||!a.fk||!this.jg||!a.s0)return am0.call(this,z,y,pw,be);this.falVai(a,.62,()=>this.falTiro(a,z,y,pw,be,FLT.E[1]))};
const pm0=S.passoM;S.passoM=function(dt){const M=this.muro;if(M&&M.t>=0)M.t+=dt;if(M&&this.fkj){/* anda com o direcional */const i=this.ui||{x:0,z:0},v=M.t<0?(i.x*-M.uz+i.z*M.ux)*2.1:0,o=cl(M.off+v*dt,-1.6,1.6);M.dv=Math.abs(o-M.off)/Math.max(dt,.001);M.off=o}else if(M)M.dv=0;
 if(M&&M.pj!==undefined&&M.t<0){M.pr=this.now2-M.pj}
 pm0.call(this,dt);const F=this.fkb,b=this.b,a=F?F.a:this.fkc;
 if(F){F.t+=dt;const p=a.p,r=F.T-F.t;b.x=a.x;b.z=a.z;b.y=GA;b.vx=b.vy=b.vz=0;b.o=null;if(!F.ap&&r<1.25){F.ap=1;this.whis=1}
  this.P.forEach((q,i)=>{if(q===p||q.wall||q.off)return;const x=F.X[i];q.vx=q.vz=0;if(q===a.g){this.iT=(this.iT||0)+dt;const z=q.z;q.x=q.d*-51.5;q.z=a.gz+Math.sin(this.iT*1.9)*.42*Math.min(1,r*1.6);q.v=Math.abs(q.z-z)/Math.max(dt,.001);q.ph+=q.v*dt*2.4}else{q.x=x[0];q.z=x[1];q.v=0}q.ry=Math.atan2(b.x-q.x,b.z-q.z);q.le=0});
  const u=cl(1-r/FLT.U,0,1),e=u*u*(1.6-.6*u);p.vx=p.vz=0;p.x=a.s0[0]+(a.s1[0]-a.s0[0])*e;p.z=a.s0[1]+(a.s1[1]-a.s0[1])*e;p.v=u>0?2+4*u:0;p.ph+=dt*p.v*1.9;p.ry=u>.55?Math.atan2(a.ux,a.uz):Math.atan2(a.x-p.x,a.z-p.z);p.le=0;p.kv=u>.6?(u-.6)*2.1:0;p.po=null}
 else if(a&&a.vo){a.ft+=dt;const N=this.muro;if(b.o||this.goal||b.x*a.p.d>51.8||a.ft>1.9||N&&N.bt&&N.t-N.tb>.4&&!b.sht||this.rep||this.ask){this.fkc=null;this.fkj=0}}
 else if(a&&!this.ask)this.fkc=null;
 const N=this.muro;if(N){if(this.fkj&&N.eu&&N.t>.13&&!N.dec){N.dec=1;if(N.pj===undefined&&R()<.5)pula(N,N.t)}if(N.t>(N.fim||(N.bt?N.tb+.28:.98))||this.goal||this.so)this.limpaMuro();else if(N.t<0){if(!this.rep&&!F&&!this.ask&&this.wait<=0){if((N.x0=(N.x0||0)+dt)>.5)this.limpaMuro()}else N.x0=0}}};
const ua0=S.uAct;S.uAct=function(a,v){if(a==='pul'){const M=this.muro;if(!M||!this.fkj||M.bt)return;if(M.t<0){M.pj=this.now2;M.pr=0;for(const p of M.P)p.jw=null;pula(M,0)}else if(!M.dec){M.dec=1;M.pj=this.now2;pula(M,M.t)}return}
 /* no levantamento, Chutar volta para a mira se der para bater direto */if(a==='chu'&&this.rep&&this.rep.cz&&!this.HU&&this.u&&this.rep.p===this.u&&this.wait<=0){const b=this.b,p=this.u;if(FLT.perto(b.x*p.d,b.z)){(this.fkB=this.fkB||[])[p.k]=p.p;return this.falDir(p.k,b.x,b.z)}}return ua0.call(this,a,v)};
/* barreira some quando o jogo muda de lance */
for(const n of['rep0','kick','run'])S[n]=(f=>function(...a){this.limpaMuro&&this.limpaMuro();this.fkc=this.fkb=null;return f.apply(this,a)})(S[n]);
/* a máquina levanta na área */
const pe0=S.pensa;S.pensa=function(p,q){const r=this.rep;if(r&&r.cz&&r.p===p)return this.falLev(p);return pe0.call(this,p,q)};
/* com gente dos dois lados: a cobrança é no controle, com barreira na frente */
const bp0=S.boP;S.boP=function(k,d,pt){bp0.call(this,k,d,pt);if(!pt)return;const n=this.next;this.next=()=>{n();if(!this.rep)return;const c=this.rep.p,z=pt[1],sg=Math.sign(z)||1;this.poeMuro(1-k,sg*1.95,homens(H(52.5*d-pt[0],z),z));this.arrumaF(k,c,sg);c.dt=2;const g=this.gk(1-k);g.x=d*51.5;g.z=-sg*1.05}};
/* pênalti do seu time é sempre você quem bate */
const sh0=S.shot;S.shot=function(p,pen,fk){if(pen&&this.jg&&this.pc&&this.manual&&!this.HU&&!this.so&&(this.meu(p)||p.k!==this.me&&!this.sa&&!this.fpT&&!this.semU)){const c=this.pc;this.pc=null;try{return sh0.call(this,p,pen,fk)}finally{this.pc=c}}return sh0.call(this,p,pen,fk)};
}
/* ---------- texto e botões na tela ---------- */
FLT.wd=(s,q)=>s.env.wind?`<br><b style="font-size:16px">Vento para a ${s.env.wind*q.p.d>0?'direita':'esquerda'}</b>`:'';
FLT.txt=(s,q)=>{if(!s.jg&&(!ehPC()||MV.flat))return'';const pc=ehPC(),como=pc?PCO.dv==='g'?`Direcional mira, o da direita dá curva. Segure ${PCO.simb()[1]} e solte.`:'Aponte o canto com o mouse, segure para encher a força e solte. <b>A</b> e <b>D</b> dão curva.':q.fk?'Arraste a bola até o canto. No alto ela passa por cima da barreira; com o traço curvo, por fora.':'Arraste a bola até o gol. Rápido sai forte, curvo sai com efeito.';
 if(!q.fk||!s.jg)return pc?`<b>${q.pen?'Pênalti: ':q.fk?'Falta: ':''}${esc(q.p.p.n)}</b><br>${como}${FLT.wd(s,q)}`:'';
 return`<b>Falta a ${Math.round(q.d)} metros</b><br>${como}${FLT.wd(s,q)}<div class="fkh"><button data-a="fkbt"><small>${pc?'Batedor, E troca':'Batedor, toque para trocar'}</small><span id="fkn">${FLT.nm(s,q)}</span></button><button data-a="fkcr">Levantar na área${pc?'<i>Q</i>':''}</button></div>`};
FLT.nm=(s,q)=>`${esc(shortN(q.p.p.n))}<i>${s.es(q.p)[2]>0?'destro':'canhoto'}, ${Math.round(q.p.p.o)}</i>`;
A.fkbt=()=>{const s=LV&&LV.s;if(!s||!s.ask||!s.ask.fk)return;s.falTroca();const e=$('fkn');if(e)e.innerHTML=FLT.nm(s,s.ask)};
A.fkcr=()=>{const s=LV&&LV.s;if(!s||!s.ask||!s.ask.fk)return;MV.aim=null;MV.hold2=false;s.falOutra()};
/* ---------- mira do computador: mouse, teclado e controle ---------- */
FLT.m=null;FLT.k={};
FLT.on=()=>{const s=LV&&LV.s;return!!(s&&s.ask&&s.ask.t==='aim'&&!MV.flat&&ehPC()&&$('sheet').hidden&&!MV.pause)};
FLT.tick=s=>{const n=performance.now(),a=FLT.on()?s.ask:null;let e=$('fkp');if(!a){if(FLT.m){FLT.m=null;FLT.k={};MV.aim=null;MV.hold2=false}if(e)e.remove();return}
 let m=FLT.m;if(!m||m.a!==a){m=FLT.m={a,r:0,y:1.2,be:0,h:0,n};FLT.k={}}const dt=Math.min(.05,(n-m.n)/1000),K=FLT.k,st=MV.st||[0,0],d=a.p.d;m.n=n;
 if(PCO.mou()&&(n-PCO.tm<2600||m.h&&m.ms)){const E=V.E,r=E.ray(PCO.nx,PCO.ny),k=(d*52.5-E.eye[0])/r[0];if(k>0&&k<400){m.r=(E.eye[2]+r[2]*k)*d;m.y=E.eye[1]+r[1]*k}}
 let x=(K.arrowright?1:0)-(K.arrowleft?1:0),y=(K.arrowup?1:0)-(K.arrowdown?1:0),c=(K.d?1:0)-(K.a?1:0);if(PCO.gp){x+=st[0];y-=st[1];const g=PCO.lePad();if(g){const q=g.axes[2]||0;if(Math.abs(q)>.2)c+=q}}
 m.r=clamp(m.r+x*dt*4.6,-5.5,5.5);m.y=clamp(m.y+y*dt*2.6,.2,3.3);m.be=clamp(m.be+c*dt*4.2,-3.6,3.6);if(!c&&!m.h)m.be*=1-Math.min(1,dt*.25);
 m.pw=m.h?clamp(.2+(n-m.h)/1000/.95*.8,.2,1):.5;MV.aim={z:m.r*d,y:m.y,pw:m.pw,bend:m.be*d};MV.hold2=!!m.h;
 if(!e){$('full').insertAdjacentHTML('beforeend','<div class="ui" id="fkp"><b></b><i></i></div>');e=$('fkp')}e.lastChild.style.width=(m.h?m.pw*100:0)+'%';e.lastChild.style.background=pwCol(m.pw)};
FLT.ini=ms=>{const m=FLT.m;if(m&&!m.h){m.h=performance.now();m.ms=ms}};
FLT.sol=()=>{const m=FLT.m,s=LV&&LV.s;if(!m||!m.h)return;const t=performance.now()-m.h,q={r:m.r,y:m.y,pw:t<110?.5:m.pw,bend:m.be};m.h=0;if(!FLT.on()||s.ask!==m.a||!s.bate)return;MV.aim=null;MV.hold2=false;FLT.m=null;const e=$('fkp');if(e)e.remove();s.bate(q)};
for(const[n,f]of[['pointerdown',e=>FLT.ini(1)],['pointerup',e=>FLT.sol()]])addEventListener(n,e=>{if(e.pointerType!=='mouse'||!FLT.on()||!PCO.mou()||e.button!==0&&e.button!==2||e.target.closest&&e.target.closest('button,a,input,select'))return;PCO.tm=performance.now();e.stopImmediatePropagation();e.preventDefault();f(e)},true);
addEventListener('contextmenu',e=>{if(FLT.on())e.preventDefault()});
for(const n of['keydown','keyup'])addEventListener(n,e=>{const k=(e.key||'').toLowerCase(),q=LV&&LV.s&&LV.s.ask,on=n==='keydown';if(q&&q.t==='dive'&&on&&ehPC()&&$('sheet').hidden){const v={arrowleft:-1,a:-1,arrowright:1,d:1,arrowup:0,w:0,' ':0}[k];if(v!==undefined){e.preventDefault();e.stopImmediatePropagation();A.dive(v)}return}
 if(!FLT.on())return;if(['arrowleft','arrowright','arrowup','arrowdown','a','d'].includes(k)){e.preventDefault();if(on)e.stopImmediatePropagation();FLT.k[k]=on?1:0;if(k[0]==='a'&&k.length>1)PCO.tm=-1e9;return}
 if([' ','j','k','enter'].includes(k)){e.preventDefault();e.stopImmediatePropagation();if(on){if(!e.repeat)FLT.ini(0)}else FLT.sol();return}
 if(on&&!e.repeat&&q.fk&&(k==='q'||k==='l')){e.stopImmediatePropagation();A.fkcr()}else if(on&&!e.repeat&&q.fk&&(k==='e'||k==='i')){e.stopImmediatePropagation();A.fkbt()}},true);
{const t0=padTela;padTela=function(s,on){t0(s,on);const F=$('full'),v=!!s.fkc;if(F._fkv!==v){F._fkv=v;F.classList.toggle('fkv',v)}FLT.tick(s)}}
{const s=document.createElement('style');s.textContent=`#full.fkv #jgu{display:none!important}.fkh{display:grid;gap:8px;margin-top:10px}#full #hint .fkh button{min-height:46px;padding:6px 12px;text-align:left;font:600 16px/1.15 "Raga Texto",Arial;background:#ffffff1f;color:#fff;border-radius:0}.fkh small{display:block;font:500 12px/1.2 "Raga Texto",Arial;opacity:.8;margin-bottom:2px}.fkh i{font-style:normal;opacity:.8;margin-left:7px;font-size:14px}
#fkp{left:50%;transform:translateX(-50%);bottom:calc(26px + var(--sab));width:min(44vw,360px);height:16px;padding:0;background:#0009;border:2px solid #fff;border-radius:0;box-shadow:none;z-index:4;pointer-events:none;overflow:hidden}#fkp b{position:absolute;left:34%;width:32%;top:0;bottom:0;background:#4be35a59;border:solid #4be35a;border-width:0 2px;box-sizing:border-box}#fkp i{position:absolute;left:0;top:0;bottom:0;width:0}
body.pc #hint kbd{color:#111}`;document.head.append(s)}
