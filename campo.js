/* Campo: câmeras da partida jogada, primeira pessoa do seu jogador (só na carreira de jogador) e controles mais precisos. */
const CPO={R0:20.4,fy:0,h:0,w:0,mn:0,po:0,sx:0,sy:0,NM:['Ao vivo','Atrás do ataque','De lado']};
/* primeira pessoa só existe para o jogador da carreira, no jogo dele */
CPO.pode=s=>!!(G&&G.pc&&s&&s.pc&&s.pc.p!=='G'&&s.jg&&!s.HU&&!(LV&&LV.f&&LV.f.qj));
CPO.eu=s=>s.pc?s.P.find(p=>p.p===s.pc&&!p.off)||null:null;
CPO.liga=s=>!!(G&&G.opt.fpj&&CPO.pode(s)&&CPO.eu(s));
/* o time inteiro só quando a câmera é de fora: nos olhos, você é o seu jogador */
{const S=Sim.prototype,m0=S.meu,a0=S.mira,z0=S.zGol,t0=S.uTro,st0=S.step;
S.meu=function(p){return m0.call(this,p)&&!(this.fpT&&this.pc&&p.p!==this.pc)};
S.step=function(dt){if(this.jg&&!this.HU){const v=!this.semU&&CPO.liga(this)?1:0;if(v!==this.fpT){this.fpT=v;if(v){const u=CPO.eu(this);if(u&&u.r==='G')this.fpT=0}}}return st0.call(this,dt)};
/* passe em primeira pessoa: vai em quem está no meio da vista; o direcional puxa para o lado */
S.mira=function(p,longe){if(!this.fpT||p!==this.u||!OLH.jO||!OLH.jO.jogo)return a0.call(this,p,longe);const u0=this.ui,m=Math.hypot(CPO.sx,CPO.sy),a=m>.2?Math.atan2(CPO.sx,-CPO.sy):0,y=CPO.vy-(Math.abs(a)>2.2?a:a*.62);this.ui={x:Math.sin(y),z:Math.cos(y)};try{return a0.call(this,p,longe)}finally{this.ui=u0}};
/* canto do chute em primeira pessoa: o direcional anda com a mira de trave a trave */
S.zGol=function(p){if(!this.fpT||p!==this.u||!OLH.jO||!OLH.jO.jogo)return z0.call(this,p);const x=CPO.sx,d=p.d;if(Math.abs(x)<.12){const g=this.gk(1-p.k);return((g?g.z:0)>p.z*.08?-1:1)*2.45}return d*Math.sign(x)*Math.min(3.3,.5+(Math.abs(x)-.12)*3.3)};
S.uTro=function(){if(this.fpT)return;return t0.call(this)};}
/* ---------- para onde o direcional leva ---------- */
CPO.le=()=>{let[x,y]=MV.st||[0,0];const K=W.keys;if(K){x+=(K.d?1:0)-(K.a?1:0);y+=(K.s?1:0)-(K.w?1:0)}const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}CPO.sx=x;CPO.sy=y;return[x,y]};
{const p0=padDir;padDir=function(s,fx,fz){CPO.le();if(OLH.jO&&OLH.jO.jogo){const F=CPO.fy;p0(s,Math.sin(F),Math.cos(F));const m=Math.min(1,Math.hypot(CPO.sx,CPO.sy)),v=CPO.vt;if(m<.12){s.ui={x:0,z:0};return}const a=Math.atan2(CPO.sx,-CPO.sy),y=v?v.y-oW(a-v.a):F-(s.carga!=null&&s.b.o===s.u?a*.25:Math.abs(a)<.1?0:a);s.ui={x:Math.sin(y)*m,z:Math.cos(y)*m};return}
 p0(s,fx,fz);/* de fora: perto da linha reta, a corrida sai reta */const u=s.ui;if(!u||!s.jg)return;const m=Math.hypot(u.x,u.z);if(m<.3)return;const a=Math.atan2(u.x,u.z),q=Math.round(a/1.5708)*1.5708,e=oW(a-q),L=.17;if(Math.abs(e)<L){const n=q+e*Math.abs(e)/L;u.x=Math.sin(n)*m;u.z=Math.cos(n)*m}}}
/* ---------- a vista ---------- */
/* de perto, tudo é desenhado um pouco mais longe do olho, sem pulo: a bola aparece no pé da tela e ninguém tapa a visão */
CPO.mb=l=>l<2.8?1.72+l*(1.08/2.8):l;CPO.mg=l=>l<3.4?1.85+l*(1.55/3.4):l;
OLH.bola=(s,b)=>{const J=OLH.jO;if(!J||!J.jogo)return[0,0];const e=J.e,dx=b.x-e[0],dz=b.z-e[2],l=Math.hypot(dx,dz);if(l>=2.8)return[0,0];const k=1-clamp((b.y-.5)/.9,0,1),m=CPO.mb(l),y0=l>.12?Math.atan2(dx,dz):CPO.vy,y=CPO.vy+clamp(oW(y0-CPO.vy),-1.6+CPO.bc*1.15,1.6-CPO.bc*1.15);return[(e[0]+Math.sin(y)*m-b.x)*k,(e[2]+Math.cos(y)*m-b.z)*k]};
OLH.longe=p=>{const u=OLH.ju;if(p===u||p.off||!u)return p;const o=OLH.jO.e,dx=p.x-o[0],dz=p.z-o[2],l=Math.hypot(dx,dz);if(l>=3.4)return p;const y=l>.1?Math.atan2(dx,dz):CPO.vy,m=CPO.mg(l);return{...p,x:o[0]+Math.sin(y)*m,z:o[2]+Math.cos(y)*m}};
/* braços: aparecem baixos e só na corrida */
OLH.bracos=(p,o)=>{if(o.pose)return o;const po=p.po;if(po===PO.lat||po===PO.lat2||po===PO.mao)return o;const r=clamp((p.v-3.4)/3.2,0,1),q=Math.sin(p.ph),b=v=>[-.05-.66*r*Math.max(-.4,v)-.06*r,.34+.12*Math.max(0,-v),.45+.5*r];o.P={...(o.P||{}),al:b(q),ar:b(-q)};return o};
OLH.sem=pl=>{const o=OLH.jO;if(!o)return 0;if(pl===OLH.ju&&(o.k==='d'||o.jogo))return o.jogo&&CPO.l&&CPO.l[1]<.78?2:1;return!o.jogo&&Math.hypot(pl.x-o.e[0],pl.z-o.e[2])<.85?1:0};
CPO.guia=(y,k,mx)=>clamp(oW(y-CPO.fy)*k,-mx,mx);
OLH.campo=(s,b,d,t,x)=>{const fora=()=>{OLH.ja=0;OLH.ju=OLH.jv=null;OLH.pj=null;return null};
 if(!CPO.liga(s)||x.ab||x.show||x.g||MV.cl||s.over&&!s.so||!s.jg&&!s.ask&&!MV.slow)return fora();
 if(s.ask&&s.ask.t!=='dec'||MV.slow){const a=s.ask||MV.la,q=a&&(a.t==='dive'?a.g:a.p);return q&&q.p===s.pc&&OLH.mira(s,b,d,t,x)||fora()}if(s.so)return fora();
 const u=CPO.eu(s);if(!u||u.r==='G')return fora();
 const ht=OLH.alt(s,u),B=OLH.bal(),rep=s.rep&&s.rep.p===u?s.rep.tp:0,nova=!OLH.ja,auto=s.semU||s.u!==u,
  has=b.o===u||!b.o&&b.lt===u&&!b.sht&&!(b.pas&&b.pas.de===u)&&Math.hypot(b.x-u.x,b.z-u.z)<7,vem=!b.o&&b.to===u&&!has,
  nosso=b.o?b.o.k===s.me:b.lt?b.lt.k===s.me&&!b.sht:false,dx=b.x+(b.vx||0)*.1-u.x,dz=b.z+(b.vz||0)*.1-u.z,D=Math.hypot(dx,dz),by=Math.atan2(dx,dz),
  gx=u.d*52.5-u.x,gl=Math.hypot(gx,u.z),ag=Math.atan2(gx,-u.z*.8),m=auto?0:Math.min(1,Math.hypot(CPO.sx,CPO.sy)),a=m>.12?Math.atan2(CPO.sx,-CPO.sy):0,A=Math.abs(a),ca=s.carga!=null&&b.o===u;
 if(nova){CPO.fy=has||nosso?ag:by;CPO.h=CPO.w=CPO.po=CPO.mn=0;CPO.pt=-.2;CPO.l=null;CPO.vt=null;CPO.pa=0;CPO.bc=has?1:0;CPO.fv=1.2;MV.yw=MV.pt=0}
 OLH.ja=1;OLH.ju=u;OLH.jv=null;
 /* dedo ou mouse na vista: gira na hora e o automático espera */
 const se=SEN();if(MV.yw||MV.pt){CPO.fy=oW(CPO.fy+MV.yw*1.55*se);CPO.po=clamp(CPO.po-MV.pt*1.2*se,-.6,.55);CPO.mn=ca?.5:1.5;CPO.vt=null;MV.yw=MV.pt=0}CPO.mn=Math.max(0,CPO.mn-d);if(!CPO.mn)CPO.po=oM(CPO.po,0,d,3.5);
 /* direcional para trás: meia-volta. O rumo fica preso até o dedo mudar de lado */
 const giro=()=>{if(m<.3){CPO.vt=null;return 0}if(CPO.vt){if(Math.abs(oW(a-CPO.vt.a))>.75){CPO.vt=null}else{const y=CPO.vt.y-oW(a-CPO.vt.a);return clamp(oW(y-CPO.fy)*7,-6.4,6.4)}}if(A>2.1){CPO.vt={a,y:oW(CPO.fy-a)};return 0}const k=clamp((A-.13)/1.25,0,1);return-Math.sign(a)*k*(1.5+1.35*k)*(.45+.55*m)};
 let w=0,h=0,tp=-.24,ld=9;CPO.pa=m<.2?(CPO.pa||0)+d:0;
 if(rep){const y=rep==='esc'?Math.atan2(u.d*42-u.x,-u.z):rep==='lat'?Math.atan2(-u.x*.15,-u.z):ag;if(s.rep.t<.7&&!CPO.mn){w=CPO.guia(y,7,7);CPO.vt=null}else w=giro()*.7;tp=rep==='lat'?-.1:-.22}
 else if(has){if(auto){w=CPO.guia(u.v>1.5?u.ry:ag,2.6,2.2);CPO.vt=null}else if(ca){CPO.vt=null;w=gl<46?CPO.guia(ag,6,4.6):0;tp=-.225}
  else{w=giro();if(!CPO.mn&&!CPO.vt){const e=oW(ag-CPO.fy);if(CPO.pa>.3)w=clamp(e*2.4,-2.4,2.4);else if(m>=.2&&A<.45&&gl<50&&Math.abs(e)<.8)w+=clamp(e*1.1,-.55,.55)*(1-A/.45)}}}
 else if(nosso||vem){/* sem a bola no ataque: o corpo vai para onde você manda e a cabeça procura a bola */
  w=auto?CPO.guia(u.v>1.5?u.ry:by,2.4,2):giro();if(!auto&&!CPO.vt&&!CPO.mn&&CPO.pa>.45){const q=oW(by-ag);w=CPO.guia(ag+clamp(q,-1.15,1.15),2,2)}
  const e=oW(by-CPO.fy),E=Math.abs(e),li=vem?1.15:m>.5?.62:1;if(E<2.45||vem)h=Math.sign(e)*clamp(E-(vem?.12:.5),0,li);if(CPO.mn>.2)h*=.3;tp=clamp(Math.atan2(b.y-1.7*ht,Math.max(D,1.7))*.7,-.34,.35)-.04;ld=vem?8:4.5}
 else{/* defendendo ou bola solta: a vista prende na bola */CPO.vt=null;const f=clamp((D-.5)/1.3,0,1),e=oW(by-CPO.fy);CPO.lo=Math.abs(e)>1.7?2:0;if(!CPO.mn){const z=clamp(Math.abs(e)-.05,0,9)*Math.sign(e);w=clamp(z*5.2,-4.4-CPO.lo,4.4+CPO.lo)*f}else w=giro();tp=clamp(Math.atan2(b.y-1.7*ht,Math.max(D,1.7))*.7,-.34,.4)-.03}
 CPO.w=oM(CPO.w,w,d,13);CPO.fy=oW(CPO.fy+CPO.w*d);CPO.h=oM(CPO.h,h,d,ld);CPO.pt=oM(CPO.pt,tp,d,4.5);CPO.bc=oM(CPO.bc,has?1:0,d,9);
 const F=CPO.fy,vy=CPO.vy=oW(F+CPO.h),L=OLH.cab(u,ht),l=CPO.l=CPO.l?[oM(CPO.l[0],L[0],d,9),oM(CPO.l[1],L[1],d,u.po?11:7),oM(CPO.l[2],L[2],d,9)]:L;OLH.pj=[Math.sin(F),Math.cos(F)];OLH.jy=vy;OLH.jl=l;
 CPO.am=oM(CPO.am||0,u.v>.8&&!u.po?.25+u.v*.07:0,d,5);const am=CPO.am*B,p=clamp(CPO.pt+CPO.po,-1.1,.9),sn=Math.sin(vy),cs=Math.cos(vy),cp=Math.cos(p),sp=Math.sin(p),bx=Math.sin(u.ph)*.011*am,yb=-Math.pow(Math.abs(Math.sin(u.ph+.4)),1.4)*.026*am,
  y=Math.max(.34,(u.jy||0)+l[1]+.17*ht+yb),e=[u.x+l[0]*.55+sn*.1-cs*bx,y,u.z+l[2]*.55+cs*.1+sn*bx],f=[sn*cp,sp,cs*cp];
 CPO.fv=oM(CPO.fv,1.2+clamp(u.v-5.5,0,3)*.018-(ca?.13:0),d,3.5);OLH.jc=e;OLH.jf=f;
 return{e,to:e.map((v,i)=>v+f[i]*24),fov:CPO.fv,rol:clamp(CPO.w*.009,-.022,.022)*B+(u.po&&u.po.rx?-.05*Math.sign(u.po.rx)*B:0),jogo:1}};
/* marcas no campo para quem está lá dentro */
OLH.marcas=(E,s,t)=>{const q=s.u,b=s.b;if(!q||q!==OLH.ju)return;const em=b.o===q;if(em&&s.jg&&s.carga!=null&&b.x*q.d>8)LNC.mira(E,s,q);else if(em&&s.alvo){const A=s.alvo,l=Math.hypot(A.x-q.x,A.z-q.z),k=clamp(l*.03,.32,.8);EST.anel(E,A.x,A.z,.8,[1,.85,.15],t);E.draw('cone',[A.x,2.35+k*.5+Math.sin(t*5)*.05,A.z],[k,k*.9,k],[1,.85,.15],t*3,Math.PI,0,0,1)}
 else if(!em){const D=Math.hypot(b.x-q.x,b.z-q.z);if(D>7){const k=Math.min(1.5,.3+D*.024);E.draw('cone',[b.x,b.y+(b.o?2.3+k*.4:.7+k*.4)+Math.sin(t*5)*.05,b.z],[.42*k,.4*k,.42*k],b.o?b.o.k===s.me?[.2,.9,1]:[1,.35,.2]:[1,1,1],t*3,Math.PI,0,0,1)}}};
/* bola fora da vista: uma seta na borda diz de que lado ela está */
CPO.seta=s=>{let e=$('bset');const J=OLH.jO,ok=J&&J.jogo&&!s.goal&&!s.ask&&s.b.o!==OLH.ju&&!(MV.replaying&&MV.replaying());let q=0;if(ok){const D=Math.hypot(s.b.x-J.e[0],s.b.z-J.e[2]);q=D>2?oW(Math.atan2(s.b.x-J.e[0],s.b.z-J.e[2])-CPO.vy):0;const li=Math.atan(Math.tan(J.fov/2)*LARG()/ALT())-.04;if(Math.abs(q)<li)q=0}if(!q){if(e&&!e.hidden)e.hidden=true;return}if(!e){$('full').insertAdjacentHTML('beforeend','<div class="ui" id="bset" aria-hidden="true"><svg viewBox="0 0 34 24"><path d="M10 3L2 12l8 9"/><circle cx="23" cy="12" r="7.500"/><path class="g" d="M23 8.500l3.300 2.400-1.300 3.900h-4l-1.300-3.900z"/></svg></div>');e=$('bset')}e.hidden=false;const v=q>0?'e':'d';if(e.dataset.l!==v)e.dataset.l=v};
{const p0=padTela;padTela=function(s,on){p0(s,on);const F=$('full'),v=!!OLH.jO;if(F&&F._oj!==v){F._oj=v;F.classList.toggle('olhj',v)}const r=$('jgr');if(v&&r&&r.style.opacity){r._t=0;r.style.opacity=''}if(!s.jg)return;CPO.seta(s);if(s.fpT){const P=$('jbt'),q=P&&P.querySelector('[data-x=tro]');if(q&&q.style.visibility!=='hidden')q.style.visibility='hidden'}CPO.bt(s)}}
/* ---------- câmeras de fora ---------- */
CPO.cam=(s,b,d,t,pt)=>{const q=s.u||{x:b.x,z:b.z},D=q.d||(s.me?-1:1),as=LARG()/ALT(),vx=clamp(b.vx||0,-16,16),mi=s.b.o===q,ca=s.carga!=null&&mi,md=G.opt.cmj||0,af=Math.hypot(b.x-q.x,b.z-q.z),gx=D*52.5,ar=ca&&(gx-b.x)*D<38;
 if(s.rep&&s.rep.tp==='esc'){const u=Math.sign(b.x),w=Math.sign(b.z);return[[u*(pt?20:26),15,w>0?41:30],[u*43.5,0,w>0?11:-8],pt?.95:.72]}
 /* falta para levantar: a bola e a área na mesma tela */if(s.rep&&s.rep.cz){const u=D,X=b.x*.6+u*43*.4,w=Math.abs(43-Math.abs(b.x))+Math.abs(b.z)*.5;return[[X-u*3,13.5+w*.14,Math.max(24,b.z+15.5)+w*.12],[X+u*1.5,.5,b.z*(b.z>0?.54:.4)],pt?.95:.7]}
 if(md===2){const pk=s.b.o?s.b.o.d:0,k=MV.zm*.9*(1+clamp(af-12,0,22)*.014+(ca&&b.x*D>14.5?clamp((52.5-b.x*D-10)*.017,.05,.42):0))*(as<1.8?1.1:1),bx=clamp((Math.abs(b.x)-30)/16,0,1),vo=!s.b.o&&s.b.to===q?.52:.24,X=ar?clamp(gx>0?b.x*.43+gx*.57:b.x*.54+gx*.46,-46,47):clamp(b.x*(1-vo)+q.x*vo+pk*(4.6+bx*1.4)+vx*.2+(pt?0:1.4),-43,45),Z=(ar?clamp(b.z*.6,-20,24)-2.6:clamp(b.z*(.94-vo)+q.z*(.06+vo),-31,34))+.8;return[[X*.975,(13.6-bx*1.6)*k,Z*.86+(20.6-bx*1.6)*k+2],[X,0,Z*.95+.7],pt?.8:.6]}
 const vj=!s.b.o&&!!s.b.to&&s.b.to!==q,vo=!s.b.o&&s.b.to===q?.6:mi?.3:vj?.52:.4,nx=b.x*(1-vo)+q.x*vo,nz=b.z*(1-vo)+q.z*vo,pe=clamp((nx*D-24)/20,0,1);
 if(md===1){/* atrás do ataque: o campo abre para a frente */const k=MV.zm*(1+clamp(af-9,0,24)*.022)*(pt?1.15:1),dist=12.6*k,Y=6.6*k,bs=D*Math.min(nx*D,b.x*D+1.5),X=clamp(bs-D*dist,-61,61),Z=nz*(.95-pe*.05),te=[bs+D*(8.5+pe*4),.6,nz*(.9-pe*.13)];return[[X,Math.max(Y,Y+(Math.abs(bs-D*dist)-61)*.55),Z],te,pt?.92:.74]}
 /* ao vivo: longe o bastante para ver quem está livre, com mais campo na frente do que atrás. Perto da área ela chega junto */
 const pf=s.b.o?s.b.o.d:s.b.to?s.b.to.d:s.b.lt?s.b.lt.d:D,di=CPO.di=oM(CPO.di===undefined||MV.jump?pf:CPO.di,pf,Math.min(d,.05),1.5),ab=clamp((Math.abs(b.x)-27)/17,0,1),k=MV.zm*(1+clamp(af-8,0,26)*.02+(ar?clamp(((gx-b.x)*D-12)*.016,0,.26):0)-ab*.12)*(as<1.8?1.16:1),R=(pt?24.5:CPO.R0)*k,an=(.2-pe*.02)*(pt?.4:1),in0=.5,ld=(pt?1.5:(di>0?4.6:5.8)-ab*1.5)*di*(s.b.o?1:.62)+(ar?2*D:0),AF=af<32,w=R*.3*as,hi=Math.max(b.x,q.x),lo=Math.min(b.x,q.x),X0=nx+ld+vx*.2,/* bola e jogador controlado sempre dentro da tela */X=clamp(!AF||ar?X0:hi-lo<2*w?clamp(X0,hi-w,lo+w):(hi+lo)/2,-47,47),Z=Math.max(clamp(nz*(1-(ar?.3:0)-ab*.12),-31,32)-.4,(AF?Math.max(b.z,q.z):b.z)-R*.27);
 let ez=Z+Math.cos(an)*Math.cos(in0)*R,ey=Math.sin(in0)*R+.4;const mz=47;if(ez>mz){ey+=(ez-mz)*.7;ez=mz}
 return[[X-D*Math.sin(an)*Math.cos(in0)*R,ey,ez],[X,.9,Z],pt?.8:.62]};
A.cmj=()=>{G.opt.cmj=((G.opt.cmj||0)+1)%3;save();MV.zm=1;toast('Câmera: '+CPO.NM[G.opt.cmj].toLowerCase());buzz(12)};
/* ---------- botão de cima: olho na carreira de jogador, câmera no resto ---------- */
OLH.tj=v=>{const s=LV&&LV.s;G.opt.fpj=v?1:0;save();OLH.ja=0;MV.jump=1;MV.yw=MV.pt=0;if(v&&s&&s.pc&&!CPO.eu(s))toast('Você está no banco. A primeira pessoa começa quando você entrar.');else toast(v?'Primeira pessoa: você é o seu jogador':'Câmera de fora: você controla o time');buzz(12);CPO.solta();if(v&&s&&CPO.eu(s)&&!G.opt.fj6){G.opt.fj6=1;save();setTimeout(()=>{if(OLH.jO)toast(CELU?'Arraste o lado direito da tela para olhar':'Clique na tela: o mouse olha e chuta')},3200)}};
A.fpj=()=>OLH.tj(!G.opt.fpj);
CPO.bt=s=>{const m=$('mc');if(!m)return;const b=m.querySelector('[data-a=fpj]');if(b){const v=CPO.pode(s);if(b.hidden===v)b.hidden=!v;const o=!!G.opt.fpj;if(b._o!==o){b._o=o;b.classList.toggle('on',o)}}};
{const p0=play;play=function(...a){p0(...a);const m=$('mc'),s=LV&&LV.s;if(!m||!s||MV.flat)return;m.querySelectorAll('[data-a=fpj],[data-a=cmj]').forEach(e=>e.remove());const add=(k,t,l)=>{const b=document.createElement('button');b.dataset.a=k;b.textContent=t;b.setAttribute('aria-label',l);const c=m.querySelector('[data-a=cam]');if(c)c.after(b);else m.append(b)};if(CPO.pode(s)){add('fpj','Olhos','Primeira pessoa');CPO.bt(s)}else if(s.jg&&!s.sa)add('cmj','Câmera','Trocar a câmera');
 if(s.jg&&!s.sa&&!G.opt.cj6){G.opt.cj6=1;save();setTimeout(()=>{if(LV&&$('mc')){if(!CPO.pode(LV.s))toast('Câmera nova. Toque na câmera, em cima, para trocar');else if(!G.opt.fpj)toast('Toque no olho, em cima, para jogar como o seu jogador')}},6500)}}}
/* ---------- computador: mouse olha, botão esquerdo passa ou rouba, direito chuta ---------- */
CPO.solta=()=>{if(document.pointerLockElement&&!$('look'))document.exitPointerLock()};
CPO.tc=(k,on)=>document.body.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{key:k,bubbles:true}));
CPO.vale=()=>!!(OLH.jO&&LV&&LV.s.jg&&$('sheet').hidden&&!MV.pause);
document.addEventListener('mousemove',e=>{if(!document.pointerLockElement||$('look')||!LV)return;if(!CPO.vale()&&(!$('sheet').hidden||MV.pause||!G.opt.fpj))return document.exitPointerLock();if(!OLH.jO)return;MV.yw-=clamp(e.movementX,-140,140)*.0019;MV.pt+=clamp(e.movementY,-140,140)*.0013});
addEventListener('mousedown',e=>{if(!LV||$('look')||!CPO.vale())return;if(!document.pointerLockElement){if(e.target.id==='cg'&&ehPC()&&e.button===0&&e.target.requestPointerLock)try{const p=e.target.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch{}return}const k=['j','h','k'][e.button];if(k){e.preventDefault();CPO.md=k;CPO.tc(k,1)}});
addEventListener('mouseup',()=>{if(CPO.md){const k=CPO.md;CPO.md=0;CPO.tc(k,0)}});
addEventListener('contextmenu',e=>{if(document.pointerLockElement&&LV)e.preventDefault()});
for(const n of['keydown','keyup'])addEventListener(n,e=>{const k={q:'l',e:'i'}[e.key&&e.key.toLowerCase()];if(k&&!e.repeat&&document.pointerLockElement&&CPO.vale())CPO.tc(k,n==='keydown')});
CPO.ajuda=()=>{const s=LV&&LV.s;if(!s||!CPO.pode(s))return'';return`<div class="cmd"><div><h3>Primeira pessoa</h3><p><b>Correr</b> Para a frente, vai para onde você olha. Para o lado, faz a curva. Para trás, dá meia-volta.</p><p><b>Olhar</b> ${CELU?'Arraste o dedo no lado direito da tela.':'Clique na tela para prender o mouse. Esc solta.'}</p></div><div><h3>&nbsp;</h3><p><b>Mirar o chute</b> Segure Chutar e use o direcional para escolher o canto.</p>${CELU?'':'<p><b>Mouse</b> Esquerdo passa ou rouba, direito chuta, Q lança, E dribla.</p>'}</div></div>`};
/* ---------- opções ---------- */
CPO.op=()=>{const w=(k,L)=>`<div class="wrap">${L.map(([v,t])=>`<button data-a="fpo" data-v="${k}:${v}" class="${(G.opt[k]||0)===v?'on':''}">${t}</button>`).join('')}</div>`,h='<h3 style="margin:18px 0 8px">';return h+'Câmera em campo</h3>'+w('cmj',CPO.NM.map((t,i)=>[i,t]))+(G.pc&&PC()&&PC().p!=='G'?h+'Primeira pessoa em campo</h3>'+w('fpj',[[0,'Desligada'],[1,'Ligada']])+'<p class="mut" style="margin:8px 0 0">Você joga só com o seu jogador, vendo pelos olhos dele. Vale na carreira de jogador.</p>':'')};
{const j0=A.jogp;A.jogp=()=>{j0();if(!G.pc||!PC()||PC().p==='G'||$('sheet').hidden)return;const b=$('sc').querySelector('[data-a=jgv]');if(!b)return;const v=G.opt.fpj?1:0;b.insertAdjacentHTML('beforebegin',`<h3 style="margin:14px 0 8px">Como você joga</h3><div class="wrap">${['O time todo','Seu jogador, 1ª pessoa'].map((t,i)=>`<button data-a="jgfp" data-v="${i}" class="${i===v?'on':''}">${t}</button>`).join('')}</div>`);const p=$('sc').querySelector('h1+p');if(p)p.textContent=p.textContent.replace(/Você controla.*?, e o/,'O')};
A.jgfp=v=>{G.opt.fpj=+v;save();const y=$('sc').scrollTop;A.jogp();$('sc').scrollTop=y}}
{const s=document.createElement('style'),ic=`url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill-rule='evenodd' d='M4 7h4l1.700-2.500h4.600L16 7h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm8 2.200a4.300 4.300 0 1 0 0 8.600 4.300 4.300 0 0 0 0-8.600zm0 2a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600z'/></svg>")}")`;
s.textContent=`#full [data-a=cmj]:before{content:"";width:23px;height:23px;background:currentColor;-webkit-mask:${ic} center/contain no-repeat;mask:${ic} center/contain no-repeat}#mc button[hidden]{display:none!important}
#full #bset{position:absolute;top:40%;width:44px;height:30px;padding:0;background:none;box-shadow:none;border:0;z-index:4;pointer-events:none}#bset[hidden]{display:none}#bset[data-l=e]{left:calc(8px + var(--sal,0px))}#bset[data-l=d]{right:calc(8px + var(--sar,0px));transform:scaleX(-1)}#bset svg{width:44px;height:30px;display:block}#bset path{fill:none;stroke:#fff;stroke-width:3.500;stroke-linecap:round;stroke-linejoin:round}#bset circle{fill:#fff;stroke:#111;stroke-width:1.500}#bset .g{fill:#111;stroke:none}
#full.jg #fg{bottom:auto;top:calc(66px + var(--sat,0px));height:14px}#full.jg #fgp{bottom:auto;top:calc(86px + var(--sat,0px))}
#jbt button:after{content:"";position:absolute;inset:-9px;border-radius:50%}`;document.head.append(s)}
