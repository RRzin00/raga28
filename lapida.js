/* Lapidação da partida jogada: botões que perdoam, tempo para dominar a bola e aviso do que já está na fila. */
{const S=Sim.prototype;
/* chute com a bola ainda no ar */const tg=S.tiroG;S.tiroG=function(p,pw,z,o={}){if(!o.cab&&this.b.y>.45&&p===this.u&&this.meu(p)&&!this.rep){tg.call(this,p,pw,z,o);this.diz('De voleio!');this.legal=1;return}return tg.call(this,p,pw,z,o)};
/* quem acabou de dominar tem um instante para levantar a cabeça */
const de=S.desarma;S.desarma=function(w,o,q,fal){if(this.jg&&o&&this.hu(o)&&this.ia(w.k)){const t=this.now2-(o.pos0||0);if(t<LAP.g)q*=LAP.gq[this.dif()]||1}else if(this.jg&&o&&o.mt)q*=.6;return de.call(this,w,o,q,fal)}}
/* quem entra no controle se você apertar Trocar: um triângulo branco pequeno avisa antes */
Sim.prototype.quemT=function(){const b=this.b,o=b.o;if(!this.jg||this.sa||this.fpT||this.conv||this.rep||this.goal||this.wait>0||!this.u||this.HU&&this.hc.tr||!(o?o.k!==this.me:b.lt&&b.lt.k!==this.me))return null;if(this._qt>this.now2&&this._qt<this.now2+1)return this._qn===this.u?null:this._qn;this._qt=this.now2+.12;const u=this.u,k=this.trk,a=this.trA;let n=null;try{this.uTro();n=this.u}finally{this.u=u;this.trk=k;this.trA=a}return this._qn=n===u?null:n};
const LAP={g:.45,gq:[.45,.65,.9,1,.8]};
/* corpo sem tranco: deitar, levantar e inclinar levam um instante. Quem está no replay usa a foto pronta */
{const g0=EST.gesto;EST.gesto=function(p,dm,nu){const o=g0.call(this,p,dm,nu);if(!p||p.bx===undefined)return o;const n=performance.now(),q=p._ps||(p._ps={t:n,rx:0,y:0,l:0}),d=Math.min(.1,(n-q.t)/1000),P=o.P;if(d>0){q.t=n;const k=(c,a,r)=>c+(a-c)*(1-Math.exp(-d*r)),rx=P&&P.rx||0,y=P&&P.y||0;q.rx=k(q.rx,rx,rx?19:9);q.y=k(q.y,y,y?19:9);q.l=k(q.l,P&&P.lean||0,17)}
 const w=Math.min(1,Math.abs(q.rx));if(P)o.P={...P,rx:q.rx,y:q.y,lean:q.l};else if(w>.06)o.P={rx:q.rx,y:q.y,lean:q.l,ll:[-1.15*w,1.75*w+.05],lr:[-.1*w,.9*w+.05],al:[-.5*w,.5*w+.12,.4],ar:[-.5*w,.5*w+.12,.4]};else if(Math.abs(q.l)>.05&&!o.kick)o.P={lean:q.l};return o}}
/* toque rápido no Chutar: a força sai na medida da distância */
const lapF=s=>{const u=s.u,b=s.b;return u?clamp(s.pwI(Math.hypot(u.d*52.5-b.x,b.z))-.05,.36,.84):.5};
/* botão apertado antes da bola chegar fica aceso: a jogada sai de primeira */
{const t0=padTela;padTela=function(s,on){t0(s,on);if(!s.jg)return;const P=$('jbt');if(!P)return;const q=s.buf,a=on&&q&&s.now2-q.t<.75&&s.b.o!==s.u?{pas:'pas',paf:'pas',enf:'pas',chu:'chu',lan:'lan',dri:'dri',drf:'dri',adi:'adi'}[q.a]||'':'';if(P._fl===a)return;P._fl=a;for(const b of P.children)b.classList.toggle('fila',!!a&&b.dataset.x===a)}}
{const s=document.createElement('style');s.textContent=`#jbt button.fila{border-color:#ffe14a!important;box-shadow:0 0 0 4px #ffe14a59!important}`;document.head.append(s)}
