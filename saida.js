/* Saída de bola: um jogador aparece no centro, pisa na bola, o juiz apita e ele toca para trás. No começo de cada tempo
   a câmera fica com ele; depois de gol é rápido, sem câmera especial. */
const SAI={A:3.7,B:1.15,/* pisando na bola, braços soltos */
 pisa:{lean:-.03,ll:[.1,.06],lr:[-.98,1.1],al:[.06,.2,.3],ar:[.12,.26,.35]},
 cl:(v,a,b)=>v<a?a:v>b?b:v,sm:u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)},
 /* tira a câmera do jogador: acabou ou tocaram na tela */
 fecha(){for(const i of['sdt','sdn']){const e=$(i);if(e)e.remove()}const F=$('full');if(F)F.classList.remove('sdb')},
 abre(s,o){const F=$('full');if(!F||MV.flat)return;this.fecha();const c=CB[o.k?LV.f.a:LV.f.h];F.classList.add('sdb');
  F.insertAdjacentHTML('beforeend',`<div class="ui" id="sdt"><span>${ehPC()?'Clique':'Toque'} para pular</span></div><div class="ui" id="sdn" aria-hidden="true" style="--c:${c.c1};--t:${txtOn(c.c1)}">${crest(c)}<b>${esc(o.p.n)}</b><small>${s.half?'Segundo tempo':'Vai começar'}</small></div>`);
  $('sdt').onclick=()=>{const q=s.sdb;if(q&&s.wait>.75){q.t=Math.max(q.t,2);s.wait=.75}}},
 /* onde a câmera fica. Começa na bola e sobe até o rosto */
 cam(s,ab,show,pt){const q=s.sdb;if(!q||!q.ab||ab||show||!q.on)return null;const d=q.p.d,u=this.sm((q.t-.75)/1.15),v=this.sm((q.t-2.1)/1.6),m=(a,b)=>a+(b-a)*u;
  return[[-d*(m(1.25,2.6)+v*.45),m(.24,1.05)+v*.12,m(1.05,1.95)+v*.35],[d*m(.55,.3),m(.42,1.04),m(0,pt?0:.1)],pt?.84:.68]}};
{const S=Sim.prototype,k0=S.kick,p0=S.passoM,cl=SAI.cl;
S.kick=function(k){k0.call(this,k);this.sdb=null;const b=this.b,o=b.o;if(!this.jg||!o||this.so||this.over||o.r==='G')return;
 const d=o.d,L=this.live(k).filter(p=>p.r!=='G'&&p!==o);
 for(const p of L)if(Math.hypot(p.x,p.z)<7){p.x=-2.4*d;p.z=(p.z<0?-1:1)*9}
 /* quem recebe: um do meio, logo atrás do círculo */
 const nt=p=>Math.abs(-9-p.x*d)+Math.abs(p.z)*.7+(p.r==='D'?5:0),q=[...L].sort((a,c)=>nt(a)-nt(c))[0];if(!q)return;
 q.x=-8.8*d;q.z=cl(q.z,-3,3);for(const p of L)if(p!==q&&Math.hypot(p.x-q.x,p.z-q.z)<4)p.z=q.z+(p.z<q.z?-6:6);
 const ab=this.t<=0&&!this.HU&&!this.sd1?1:0,x0=ab?2.7*d:.46*d;o.x=x0;o.z=0;o.ry=-d*Math.PI/2;for(const p of this.P)if(p!==o){p.ry=Math.atan2(-p.x,-p.z);p.wv=0}
 this.sdb={k,p:o,q,ab,t:0,X:this.P.map(p=>[p.x,p.z])};this.rep=null;this.wait=ab?SAI.A:SAI.B;this.next=()=>this.saiT()};
/* o toque para trás */
S.saiT=function(){const w=this.sdb,b=this.b;this.sdb=null;if(w&&w.ab&&w.on)SAI.fecha();if(!w||b.o!==w.p||w.q.off)return;const o=w.p,q=w.q;o.po=null;o.pot=0;o.dt=1;this.sdt=1;this.arma(o,.17,()=>{if(b.o===o)this.manda(o,q,0,{x:q.x,z:q.z,fx:1})})};
S.passoM=function(dt){
 if(!this.sd0){this.sd0=1;if(this.t<=0&&!this.half&&this.b.o&&!this.rep&&!(this.score[0]+this.score[1])&&!this.so)this.kick(this.b.o.k)}
 p0.call(this,dt);const w=this.sdb;if(!w)return;if(this.wait<=0||this.over||this.b.o!==w.p){if(w.on)SAI.fecha();this.sdb=null;return}
 if(w.ab&&!w.on&&MV.sim===this&&!MV.flat){w.on=1;SAI.abre(this,w.p)}
 w.t+=dt;const o=w.p,b=this.b;b.x=b.z=0;b.y=.11;b.vx=b.vy=b.vz=0;
 this.P.forEach((p,i)=>{if(p===o||p.off)return;p.x=w.X[i][0];p.z=w.X[i][1];p.vx=p.vz=p.v=0;p.ry=Math.atan2(-p.x,-p.z);p.le=0});
 const d=o.d,u=w.ab?cl(w.t/1.5,0,1):1,x=(.38+2.32*Math.pow(1-u,1.5))*d,v=u<1?Math.abs(x-o.x)/Math.max(dt,.001):0;o.vx=o.vz=0;o.x=x;o.z=0;o.v=Math.min(2.6,v);o.ry=-d*Math.PI/2;o.le=0;if(o.v>.05)o.ph+=dt*o.v*ritmo(o.v);
 if(w.ab&&w.t>1.5&&this.wait>.62){o.po=SAI.pisa;o.pot=.1}else{o.po=null;o.pot=0}
 if(!w.ap&&this.wait<=.5){w.ap=1;if(!w.ab)this.whis=1;else if(w.on)SAI.fecha()}}}
/* na primeira pessoa também se vê o jogador; os olhos entram quando a bola rola */
{const c0=OLH.campo;OLH.campo=function(s,...a){const w=s.sdb;if(w&&w.ab&&w.on)return null;return c0.call(this,s,...a)}}
{const s=document.createElement('style');s.textContent=`#full.sdb :is(#mc,#nar,#jgr,#jgn,#jbt,#joy,#lab,#tick,#hint,#bset){display:none!important}
#sdt{inset:0;z-index:5!important;background:none!important;padding:0!important;cursor:pointer}
#sdt span{position:absolute;right:calc(16px + var(--sar));bottom:calc(12px + var(--sab));font:600 14px Raga Texto,Arial;color:#fff;text-shadow:0 1px 4px #000,0 0 2px #000}
#sdn{left:calc(18px + var(--sal))!important;right:auto!important;top:auto!important;bottom:calc(20px + var(--sab))!important;width:auto!important;display:grid!important;grid-template-columns:44px auto;column-gap:12px;align-items:center;background:var(--c)!important;color:var(--t);padding:8px 20px 9px 12px!important;pointer-events:none;transform:rotate(-1.5deg);animation:sdn .32s .9s cubic-bezier(.2,.9,.3,1.15) both}
#sdn .crest{grid-row:1/3;width:44px;height:44px}#sdn b{font:400 30px/1 Raga Titulo,Arial;letter-spacing:.01em;white-space:nowrap}#sdn small{font:600 13px/1.2 Raga Texto,Arial;opacity:.92}
@keyframes sdn{from{transform:translateX(-120%) rotate(-1.5deg)}}@media(prefers-reduced-motion:reduce){#sdn{animation:none}}`;document.head.append(s)}
