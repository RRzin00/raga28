/* Formiga da partida: jogabilidade em campo. */
/* Assistir em 3D com o motor novo. s.sa: partida de assistir; s.semU: a máquina toca os dois times; nos "lances" (ctl 1) o time ou o seu jogador vem para a mão por alguns segundos. */
let ASN=0;
{const m0=mkSim;mkSim=function(f,l){const s=m0(f,l);if(ASN&&l&&!s.jg){s.jg=1;s.sa=1;s.semU=1;s.HALF=140;s.jgG=s.jgH=0}return s};
const p0=play;play=function(md){ASN=md==='3d'&&!JG?1:0;try{p0(md)}finally{ASN=0}}}
{const S=Sim.prototype,H=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lv0=S.live,st0=S.step,ti0=S.tiroG,pe0=S.pensa,de0=S.desarma,ps0=S.pass,di0=S.diz,ui0=S.uIni,uf0=S.uFim,fl0=S.fly,sh0=S.shoot,pv0=S.prevê,pi0=S.pick,ac0=S.uAct,go0=S.goalBy,df0=S.dif,fo0=S.foul,rd0=S.rede;
/* lista dos jogadores em campo guardada: o motor novo pergunta isso centenas de vezes por passo */
S.live=function(k){if(!this.jg)return lv0.call(this,k);const c=this._lv||(this._lv=[null,null]);let n=0;for(const p of this.P)if(p.off)n++;if(this._ln!==n||this._lp!==this.P){this._ln=n;this._lp=this.P;c[0]=c[1]=null}return c[k]||(c[k]=lv0.call(this,k))};
S.dif=function(){return this.sa?this.semU?4:Math.min(2,G.dif??1):df0.call(this)};
S.diz=function(t){if(this.sa&&this.semU)return;di0.call(this,t)};
/* a bola em lance ensaiado (falta, pênalti, enfiada escolhida) também conta para quem corre */
S.fly=function(to,h,t,cb){if(this.jg){const b=this.b;b.vx=b.vy=b.vz=b.sp=0;b.pas=b.sht=null;b.to=to.pl||null;if(b.o)b.lt=b.o}return fl0.call(this,to,h,t,cb)};
S.shoot=function(o,cb){if(this.jg){const b=this.b;b.vx=b.vy=b.vz=b.sp=0;b.to=b.pas=b.sht=null;for(const p of this.P)p.def=null}return sh0.call(this,o,cb)};
S.prevê=function(){const f=this.b.fl;if(f&&!f.sh)return[[f.x1,.11,f.z1]];return pv0.call(this)};
/* a finalização é sua: o jogo para e pede o dedo */
S.pede=function(p){const b=this.b,g=this.gk(1-p.k),d=H(p.d*52.5-b.x,b.z);this.st[p.k].sh++;this.mom+=p.k?-.35:.35;this.last=p.ast&&this.now2-p.ast.t<9?p.ast.de:null;this.rep=null;b.vx=b.vy=b.vz=b.sp=0;b.sht=b.pas=b.to=null;b.lt=p;b.net=0;(this.ult=this.ult||[])[p.k]=p;for(const q of this.P){q.def=q.pl=null;if(q===p){q.po=null;q.jy=q.jt=q.pot=q.est=q.fi=0;q.vx=q.vz=0}}this.ask={t:'aim',p,g,pen:false,d,fk:false};this.prep(this.ask);this.wait=1e9};
S.tiroG=function(p,pw,zz,o={}){if(this.sa&&this.semU&&this.manual&&p.k===this.me&&(!this.pc||p.p===this.pc)&&!this.so){const d=H(p.d*52.5-this.b.x,this.b.z);if(d<27&&(p.d*52.5-this.b.x)*p.d>1)return this.pede(p)}return ti0.call(this,p,pw,zz,o)};
/* carreira de jogador: a bola chegou em você */
S.pensa=function(p,pr){if(this.sa&&this.semU&&this.manual&&this.pc&&p.p===this.pc&&p.k===this.me&&!this.rep&&p.r!=='G'&&this.dec(p))return;return pe0.call(this,p,pr)};
S.desarma=function(w,o,q,fal){if(this.ask)return 0;if(this.sa&&this.semU&&this.manual&&this.pc&&w.p===this.pc&&this.decD(o,w))return 0;return de0.call(this,w,o,q,fal)};
S.foul=function(o,w){if(this.jg)this.last=null;return fo0.call(this,o,w)};
S.pass=function(p){if(!this.jg)return ps0.call(this,p);const b=this.b;b.o=p;b.lt=p;b.y=.11;p.pos0=this.now2;p.nch=this.now2+2.5;p.pl=null;const B=this.opcao(p);if(B)this.manda(p,B[0],B[1]);else p.dt=.3};
/* quem está mais livre e mais à frente */
S.opcao=function(p){let B=null,bs=-9;for(const q of this.live(p.k)){if(q===p||q.r==='G')continue;const l=H(q.x-p.x,q.z-p.z);if(l<4||l>42||q.x*p.d>Math.max(this.linha(p.k),p.x*p.d)+.2)continue;const[,o]=this.near(1-p.k,q.x,q.z),al=l>27,s=Math.min(o,7)*.12+cl(this.livre(p,q,al),-1,3)*.35+(q.x-p.x)*p.d*.015-l*.008+Math.random()*.25+(q.p===this.pc?.15:0);if(s>bs){bs=s;B=[q,al?1:0]}}return B};
S.pick=function(id){if(!this.jg)return pi0.call(this,id);const a=this.ask,p=a&&a.p,o=a&&a.o,t=pi0.call(this,id);if(!p)return t;this.pL=this.now()-(this.pH?9:0);if(/^Passou/.test(t)){p.vx=p.d*7;p.vz=0;p.wd=[p.d,0,1];for(const w of this.live(1-p.k))if(H(w.x-p.x,w.z-p.z)<3.5){w.est=.9;w.vx=w.vz=0}}else if(/^Roubou/.test(t)&&o)o.est=.5;else if(/^Ele escapou/.test(t))p.est=.6;return t};
/* ---------- lances na sua mão ---------- */
S.uIni=function(p,t,T){if(this.sa){this.semU=0;p.wd=null;p.pl=null}return ui0.call(this,p,t,T)};
S.uFim=function(){uf0.call(this);if(this.sa){this.semU=1;this.jr=false;for(const p of this.P)p.uv=null}};
S.lances=function(dt){const b=this.b,o=b.o,me=this.me;if(!this.manual||!this.ctl||this.so){if(!this.semU)this.uFim();return}
 if(this.ctl>1){if(this.pc&&!this.P.some(q=>q.p===this.pc&&!q.off&&q.r!=='G')){this.semU=1;return}this.semU=0;return}
 if(this.wait>0||this.goal||this.ask||this.rep){if(!this.semU&&!this.ask)this.uFim();return}
 const n=this.now();if(this.semU){if(this.pc||!o||o.r==='G'||o.pl)return;const x=o.x*o.d,df=n-(this.uL??-4);if(o.k===me&&x>3&&df>12&&(this.nA||0)<12){this.nA=(this.nA||0)+1;this.uIni(o,'atk',16);this.diz('O lance é seu!')}else if(o.k!==me&&x>22&&df>20&&(this.nD||0)<5){const[q]=this.near(me,o.x,o.z,this.gk(me));if(q){this.nD=(this.nD||0)+1;this.uIni(q,'def',10);this.diz('Defenda!')}}return}
 const p=this.u;if(!p||p.off||this.pc&&p.p!==this.pc){if(!p&&!this.pc)this.u=this.near(me,b.x,b.z,this.gk(me))[0];else return this.uFim()}
 const i=this.ui,mx=i&&H(i.x,i.z)>.15;this.idl=mx||this.carga!=null||this.jt0?0:(this.idl||0)+dt;const meu=o?o.k===me:b.lt?b.lt.k===me:true;this.uT0-=dt;if(this.uk==='atk')this.per=meu?0:(this.per||0)+dt;else if(o&&o===this.u){this.uk='atk';this.uT0=Math.max(this.uT0,9)}
 if(this.uT0<=0&&!(o===this.u&&this.u.x*this.u.d>30&&this.uT0>-4)||this.per>1.3||this.idl>4.5||this.uk==='def'&&meu&&o&&o!==this.u&&this.uT0<8||this.pc&&this.uk==='atk'&&o&&o!==this.u&&this.uT0<10)this.uFim()};
S.step=function(dt){if(!this.jg)return st0.call(this,dt);if(this.sa&&!this.over)this.lances(dt);const r=st0.call(this,dt);if(this.semU)this.u=null;return r};
/* toque curto no Chutar abre a mira; pedir a bola funciona de verdade */
S.uAct=function(a,v){if(!this.jg)return ac0.call(this,a,v);const p=this.u,b=this.b;this.idl=0;if(a==='mira'){if(!p||b.o!==p||this.wait>0||this.goal||this.ask||p.r==='G'||this.rep)return;const d=H(p.d*52.5-p.x,p.z);if(d>30)return ac0.call(this,'chu',.6);if(this.ctl<2)this.uFim();return this.pede(p)}
 if(a==='pas'&&p&&b.o&&b.o!==p&&b.o.k===this.me&&b.o.r!=='G'&&!b.o.pl&&!this.rep&&this.wait<=0&&!this.goal&&!this.ask){const o=b.o,l=H(o.x-p.x,o.z-p.z);if(l<42&&p.x*p.d<this.linha(p.k)+.3)this.arma(o,.12,()=>this.manda(o,p,l>27?1:(p.x-o.x)*p.d>2&&p.v>4?2:0));return}
 return ac0.call(this,a,v)};
/* o VAR continua existindo para quem assiste; gol seu vale como seu */
S.goalBy=function(p,pen){if(this.jg){const b=this.b,eu=b.eu&&!pen;b.eu=0;if(this.sa&&!pen&&!this.so&&typeof JUZ==='undefined'&&Math.random()<(this.manual&&p.k===this.me?.025:.05)){this.say('var',pick1([`O VAR anula o gol de ${p.p.n}: impedimento!`,`Gol anulado! ${p.p.n} estava impedido.`,`O juiz foi ao monitor e anulou o gol de ${p.p.n} por falta no início do lance.`]),1-p.k);this.whis=1;this.wait=2.6;this.goal=null;b.sht=null;b.net=p.d;this.next=()=>{b.net=0;const g=this.gk(1-p.k);g.ds=g.gp=null;g.dive=0;this.rep0('gk',1-p.k,p.d*47,3.5,.2)};return}if(eu){this.mine=(this.mine||0)+1;if(this.tiro)this.tiro.g++}}return go0.call(this,p,pen)};
S.rede=function(d){const n=this.ev.length;rd0.call(this,d);const e=this.ev.at(-1);if(this.ev.length>n&&e.type==='var'&&/contra!/.test(e.txt))e.txt='O VAR anula o gol!'};}
/* ---------- times com vontade própria ---------- */
{const S=Sim.prototype,H=Math.hypot,R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),st0=S.step;
/* jeito de jogar de cada time: di vertical, dr drible, lo chute de longe, cr cruzamento; muda no intervalo */
S.esti=function(k){const E=this._es||(this._es=[]),h=this.half;if(!E[k]||E[k].h!==h)E[k]={h,di:R(),dr:R(),lo:R(),cr:R()};return E[k]};
/* companheiro procura um ponto onde o passe chega limpo */
S.ofer=function(p,o,X,Z,ln){if(p.r==='D'&&(p.x-o.x)*p.d>-2)return null;const l=H(p.x-o.x,p.z-o.z);if(l>26)return null;const t=this.now2,d=p.d;if(!(p.oft>t)||p.ofo!==o.k){p.oft=t+.4+R()*.3;p.ofo=o.k;const s=p.z>o.z?1:-1,C=p.r==='D'?[[-7,7],[-9,1],[-4,12]]:[[6,9],[1,10],[-5,7],[11,5],[13,12],[9,-3],[4,15]];let bs=-9;const v=(x,z,e)=>{x=cl(x*d,-46,Math.min(46.5,Math.max(ln-.7,o.x*d)))*d;z=cl(z,-31.5,31.5);const q={x,z},F=this.livre(o,q),[,n]=this.near(1-p.k,x,z);let g=0;for(const w of this.live(p.k))if(w!==p&&w!==o&&w.r!=='G'&&H(w.tx-x,w.tz-z)<6.5)g++;const f=cl(F,-1,3)*.42+Math.min(n,6)*.13+(x-o.x)*d*.016-H(x-p.x,z-p.z)*.042-g*.4-H(x-X,z-Z)*.014+e;if(f>bs){bs=f;p.ofx=x;p.ofz=z}};v(X,Z,.1);for(const c of C)v(o.x+d*c[0],o.z+s*c[1],0);if(p.ofx!==undefined)v(p.ofx,p.ofz,.12)}return[X*.25+p.ofx*.75,Z*.25+p.ofz*.75]};
/* cavadinha: toque curto com o goleiro adiantado */
S.cavou=function(p,g,pw,d,eu,fz){const b=this.b,gx=p.d*52.5,gl=H(g.x-gx,g.z),gb=H(g.x-b.x,g.z-b.z);if(!fz&&(!(pw<.45&&gl>3.6&&gb>2.6&&gb<15&&d>7&&d<30&&Math.abs(g.z-b.z)<6)||!eu&&R()>.35)||fz&&d>36)return false;const a=this.ab(p),e=(1.3-Math.min(1,a))*(eu?.5:.7),z=cl(b.z*.12,-1.6,1.6)+(R()+R()-1)*(.6+d*.06)*e,X=gx+p.d*.3,D=H(X-b.x,z-b.z),fk=cl(gb/D,.15,.85),T=(fz&&gl>1.6&&gb<D-1?Math.max(.62+D*.037,Math.min(1.5,Math.sqrt(2.65/(4.9*fk*(1-fk))))):.62+D*.037)+(R()-.5)*.07*e,v=D/T*Math.exp(.0052*D),y=.9+(R()-.4)*1.1*e;p.ry=Math.atan2(gx-p.x,z-p.z);this.st[p.k].sh++;this.mom+=p.k?-.3:.3;this.kickS=1;this.hot=.2;if(eu){const Q=this.tiro||(this.tiro={n:0,g:0,v:0}),km=Math.round(v*3.6);Q.n++;Q.v=Math.max(Q.v,km);Q.last=km;this.diz('Cavadinha!')}b.y=Math.max(b.y,.13);this.solta(p,(X-b.x)/D*v,(9.81*T/2+(y-b.y)/T)*1.03,(z-b.z)/D*v,0,{sht:p});b.kd=d;b.eu=eu;return true};
/* o rival muda o jogo conforme o placar e o relógio */
S.adapta=function(){const m=this.min();for(const k of[0,1]){if(k===this.me||this.HU&&!this.ia(k))continue;const T=this.T[k];if(T.m0===undefined){T.m0=T.men||0;T.p0=T.press}const df=this.score[k]-this.score[1-k];let n=T.m0,q=T.p0;if(m>=58&&df<0){n=1;q=1}else if(m>=74&&df>0){n=-1;q=0}if(n!==T.men){const s=n>(T.men||0);T.men=n;T.press=q;if(n!==T.m0)this.say('tat',s?`O ${T.n} vai todo para o ataque!`:`O ${T.n} recua para segurar o resultado.`,k)}}};
S.step=function(dt){if(this.jg&&!this.so&&!this.over&&this._m5!==this.min5){this._m5=this.min5;this.adapta()}return st0.call(this,dt)};
/* falta: na área é pênalti, por trás dá mais cartão, na meia-lua vira cobrança com barreira */
S.foul=(f0=>function(o,w){if(!this.jg)return f0.call(this,o,w);const b=this.b,x=o.x,z=o.z,d=o.d,T=this.st[w.k],J=this.env.j,D=H(52.5*d-x,z),box=52.5-x*d<16.5&&Math.abs(z)<20.1,car=w.sl>0||w.slh&&w.est>.4,cla=D<32&&this.live(w.k).filter(q=>q.r!=='G'&&q!==w&&q.x*d>x*d&&Math.abs(q.z-z)<14).length===0;T.fo++;this.whis=1;b.sht=b.pas=b.to=null;b.o=null;b.vx=b.vy=b.vz=0;this.rep=null;this.last=null;this.buf=null;o.pl=null;o.mao=0;o.po=PO.cai;o.est=.9;
 if(R()<((J==='rigido'?.32:J==='solto'?.08:.17)+(car?.14:0)+(cla?.2:0))*this.humJ(w.k)){w.yc++;w.p.ycN=1;if(w.yc>1||R()<(cla?.3:.04)){w.off=true;w.p.red=1;this.rate(w,-1.5);this.say('ver',`Cartão vermelho para ${w.p.n}!`,w.k);if(w===this.u)this.u=null}else{this.rate(w,-.3);this.say('ama',`Cartão amarelo para ${w.p.n}.`,w.k)}}
 if(R()<(this.env.w==='frio'?.04:.02)&&!o.p.hurt){o.p.hurt=1;this.say('les',`${o.p.n} sente uma lesão.`,o.k)}
 if(this.HU&&(box||this.falPerto(x*d,z))){this.say(box?'pen':'falta',box?`Pênalti para o ${this.T[o.k].n}!`:`Falta perigosa para o ${this.T[o.k].n}!`,o.k);this.boP(o.k,d,box?null:[cl(x,-51,51),cl(z,-33,33)])}
 else if(box){this.say('pen',`Pênalti para o ${this.T[o.k].n}!`,o.k);const s=this.batedor(o.k);this.wait=1.8;this.next=()=>{this.spot(s);this.shot(s,true)}}
 else if(this.falPerto(x*d,z)){this.say('falta',`Falta perigosa para o ${this.T[o.k].n}!`,o.k);this.wait=1.3;this.next=()=>this.falDir(o.k,x,z)}
 else if(x*d>9)this.falCruz(o.k,cl(x,-51,51),cl(z,-33,33))
 else this.rep0('falta',o.k,cl(x,-51,51),cl(z,-33,33),1)})(S.foul);
S.batedor=function(k){return this.live(k).filter(p=>p.r!=='G').sort((a,b)=>b.p.o-a.p.o+(this.pc&&this.ptr>58?(b.p===this.pc?7:0)-(a.p===this.pc?7:0):0))[0]};}
/* ---------- tela ---------- */
{const m0=padMonta;padMonta=function(s){if(!s.sa)return m0(s);const v=G.opt.jgx5;G.opt.jgx5=1;m0(s);G.opt.jgx5=v;$('full').classList.remove('jg');for(const i of['jbt','joy','jgz','jgn','jgr'])$(i).hidden=true;const f=s.jgA;s.jgA=(a,on,b)=>{if(a==='chu'&&!on&&s.jt0&&performance.now()-s.jt0<170){s.jt0=0;return s.uAct('mira')}return f(a,on,b)}};
const t0=padTela;padTela=function(s,on){if(!s.sa)return t0(s,on);const F=$('full');if(!$('jbt'))return;if(F.classList.contains('jg')!==on)F.classList.toggle('jg',on);if(on&&!G.opt.ctt2){G.opt.ctt2=1;save();MV.pause=true;sheet(`<h1>O lance é seu</h1>${[['Direcional','Encoste o dedo em qualquer lugar do lado esquerdo.'],['Passar e Lançar','Vão para o companheiro marcado em amarelo.'],['Chutar','Toque rápido para mirar com o dedo. Segure para encher a força e solte para bater direto.'],['Roubar','Sem a bola, chegue perto e toque.']].map(([t,d])=>`<p style="margin:9px 0 0"><b>${t}:</b> ${d}</p>`).join('')}<p class="mut" style="margin-top:10px">No botão do controle, em cima, você escolhe jogar só os lances, a partida toda ou só assistir.</p><button class="pri" data-a="close" style="width:100%;margin-top:12px">Jogar</button>`)}const r=$('jgr');if(r)r._fora=!on;t0(s,on)}}
