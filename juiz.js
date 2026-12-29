/* Juiz: discutir depois do cartão amarelo e VAR que confere impedimento e falta de verdade antes de valer o gol. */
const JUZ={F:[1.3,3.2,1.7],on:()=>!(G&&G.opt.varo===0),vivo:s=>MV.sim===s&&!!LV&&LV.s===s&&!MV.flat&&!!V.E&&!s.HU&&!s.conv&&!s.so,
/* corpo do juiz */
P:{par:{lean:.02,al:[.05,.14,.35],ar:[.05,.14,.35]},car:{lean:-.02,al:[.02,.16,.3],ar:[-2.86,.16,.12]},ouv:{lean:.03,al:[-.35,.16,1.35],ar:[-1.25,1.02,2.3]},ouvE:{lean:.02,al:[-.5,-.1,1.5],ar:[-.42,-.12,1.45]},nao:{lean:.02,al:[-.62,.62,.3],ar:[-.62,.62,.3]},vai:{lean:.06,al:[.05,.2,.4],ar:[-1.42,.55,.12]},cen:{lean:.02,al:[.02,.16,.3],ar:[-1.5,.06,.05]},liv:{lean:0,al:[.02,.16,.3],ar:[-3.02,.08,.05]}}};
{const S=Sim.prototype,H=Math.hypot,R=Math.random,cl=(v,a,b)=>v<a?a:v>b?b:v;
/* humor do juiz com cada time: de -1 (de olho em você) a 1 (mais tolerante) */
S.humJ=function(k){return 1-.5*(this.hum?this.hum[k]:0)};
S.muHum=function(k,v){const h=this.hum||(this.hum=[0,0]);h[k]=cl(h[k]+v,-1,1)};
S.fotoP=function(){return this.P.map(p=>[p.x,p.z,p.ry,p.ph,p.v,0,p.off,p.kv||0,null,p.po||0,p.jy||0,p.le||0,undefined])};
const olho=s=>s.jg&&!s.HU&&!s.so&&JUZ.on();
/* ---------- o que pode ser revisto ---------- */
/* foto de cada passe: onde estava todo mundo quando a bola saiu */
const ma0=S.manda;S.manda=function(p,q,m,o){const b=this.b,ve=olho(this)&&!(this.rep&&this.rep.tp!=='falta'),L=ve?{de:p,k:p.k,t:this.now2,ln:Math.max(this.linha(p.k),b.x*p.d,0),X:this.fotoP(),b:[b.x,b.y,b.z]}:null,r=ma0.call(this,p,q,m,o);this.psL=L&&b.pas&&b.pas.de===p&&b.pas.imp?L:null;return r};
/* lance no limite: o bandeira nem sempre vê. Guarda para o VAR */
S.vejaImp=function(p){const P=this.b.pas,L=this.psL;if(!P||!L||P.de!==L.de||P.k!==p.k||p===P.de||!P.imp)return;const i=this.P.indexOf(p),m=L.X[i][0]*p.d-L.ln;if(m>.8||m<-1.4)return;const bad=m>.02,fl=P.imp.includes(p);if(fl){if(R()>.8)return;P.imp=P.imp.filter(q=>q!==p)}if(this.duv&&this.duv.bad)return;this.duv={tp:'imp',k:p.k,p,i,m,bad,t:this.now2,L}};
const pg0=S.pega;S.pega=function(p){if(olho(this)){if(p.r!=='G')this.vejaImp(p);for(const n of['duv','dvF'])if(this[n]&&this[n].k!==p.k)this[n]=null}return pg0.call(this,p)};
const tg0=S.tiroG;S.tiroG=function(p,pw,z,o={}){if(o.cab&&olho(this)&&this.b.pas)this.vejaImp(p);return tg0.call(this,p,pw,z,o)};
/* bola ganha por trás ou no carrinho: pode ter sido falta */
const de0=S.desarma;S.desarma=function(w,o,q,fal){/* perto da área quem marca se joga mais; dentro dela, segura */if(this.jg&&fal>0){const x=o.x*o.d;fal=Math.min(.75,fal*(x>36&&Math.abs(o.z)<20.2?JUZ.F[0]:x>17?JUZ.F[1]:JUZ.F[2]))}if(this.hum)fal*=1-.3*this.hum[w.k];const X=olho(this)&&fal>=.2?this.fotoP():null,b=this.b,B=[b.x,b.y,b.z],r=de0.call(this,w,o,q,fal);if(X&&r===1){const bad=R()<fal*.6;if(bad||R()<.35)this.dvF={tp:'fal',k:w.k,w,o,bad,t:this.now2,x:o.x,z:o.z,L:{X,b:B}}}return r};
for(const n of['rep0','kick'])S[n]=(f=>function(...a){if(!this.vrA)this.duv=this.dvF=this.psL=null;return f.apply(this,a)})(S[n]);
/* ---------- gol com dúvida ---------- */
const go1=S.goalBy;S.goalBy=function(p,pen){const D=olho(this)&&!pen&&this.b.lt&&this.b.lt.k===p.k?[this.duv,this.dvF].filter(q=>q&&q.k===p.k&&this.now2-q.t<(q.tp==='imp'?13:11)).sort((a,b)=>b.bad-a.bad)[0]:null,s0=D&&{sc:this.score.slice(),n:this.scorers.length,P:this.P.map(q=>[q,q.rt,q.g,q.as]),mine:this.mine,tg:this.tiro?this.tiro.g:0};go1.call(this,p,pen);if(olho(this)&&!pen&&this.goal===p&&!D)this.vok=1;if(!D||this.goal!==p)return;const n=this.next;this.next=()=>this.varIni({...D,g:p,s0},n)};
S.varIni=function(D,n){this.vr={D,n,t:0,f:0,ft:0};this.duv=this.dvF=null;if(!JUZ.vivo(this)){this.varDec();return this.varSai()}this.goal=null;this.wait=1;const d=D.g.d;this.whis=1;for(const p of this.P){p.ds=p.gp=null;p.dive=0;p.vx=p.vz=p.v=0;p.pl=p.po=null;p.jy=0}this.juiz={x:d*27,z:10,ry:d>0?-.18:.18,P:JUZ.P.ouv};JUZ.abre('vr',this)};
/* vale ou não vale */
S.varDec=function(){const V=this.vr,D=V.D,p=D.g;if(V.dec)return;V.dec=1;if(D.bad){const s=D.s0;this.score.splice(0,2,...s.sc);this.scorers.length=s.n;for(const[q,rt,g,as]of s.P){q.rt=rt;q.g=g;q.as=as}if(s.mine!==undefined)this.mine=s.mine;else if(this.mine)this.mine=0;if(this.tiro)this.tiro.g=s.tg;this.mom=0;this.say('var',D.tp==='imp'?`O VAR anula o gol de ${p.p.n}: ${D.p===p?'ele':D.p.p.n} estava impedido.`:`O VAR anula o gol de ${p.p.n}: falta de ${D.w.p.n} no começo do lance.`,1-p.k)}else this.say('vok',`O VAR confirma o gol de ${p.p.n}.`,p.k)};
S.varSai=function(){const V=this.vr,D=V.D;this.vr=null;this.juiz=null;JUZ.fecha();this.goal=null;this.wait=0;this.vrA=0;for(const p of this.P)p.po=null;if(!D.bad){V.n&&V.n();return}const b=this.b;b.net=0;b.sht=null;for(const p of this.P){p.ds=p.gp=null;p.dive=0}const x=D.tp==='imp'?D.L.X[D.i][0]:D.x,z=D.tp==='imp'?D.L.X[D.i][1]:D.z;this.whis=1;this.rep0('falta',1-D.k,cl(x,-50,50),cl(z,-33,33),1.1)};
const F1=1.9,F3=2.5;S.varF2=V=>V.D.tp==='imp'?4.1:3.6;
S.varAnda=function(dt){const V=this.vr,D=V.D,j=this.juiz;V.t+=dt;V.ft+=dt;for(const p of this.P){p.v=0;this.dv(p,dt)}if(V.f===0){if(V.ft>F1){V.f=1;V.ft=0}}else if(V.f===1){if(V.ft>this.varF2(V)){V.f=2;V.ft=0}}else{const u=V.ft;if(u<.95){/* desenha a tela no ar */const a=u/.95*6.283,x=Math.sin(a),y=Math.cos(a);j.P={lean:.02,al:[-1.42-y*.24,.12-x*.22,.42],ar:[-1.42-y*.24,.12-x*.22,.42]}}else{if(!V.dec){this.varDec();this.whis=1;JUZ.dec(this)}if(D.bad){j.P=JUZ.P.liv}else{j.P=JUZ.P.cen;j.ry+=((D.g.d>0?-1.05:1.05)-j.ry)*Math.min(1,dt*7)}}if(u>F3)this.varSai()}};
/* ---------- cartão amarelo: ir falar com o juiz ---------- */
const fo1=S.foul;S.foul=function(o,w){const y0=w.yc,x=o.x,z=o.z;fo1.call(this,o,w);if(w.yc<=y0||!JUZ.vivo(this)||typeof AL!=='undefined'&&AL.on)return;this.refT={x:x+(x>0?-1.7:1.7),z:z+(z>0?-1.2:1.2),w,t:0,v:w.off};if(w.off||w.k!==this.me||this.semU&&MV.sp>2||this.over)return;
 const J=this.env.j,n=this.next,e=this.wait;this.cj={w,o,n,e,t:0,ft:0,e0:0,x:cl(x,-47,47),z:cl(z,-29,25),pac:cl(.6+(J==='solto'?.16:J==='rigido'?-.18:0)+R()*.14+(this.hum?this.hum[w.k]*.15:0),.2,.95),f:0,r:0};this.next=null;this.wait=1};
S.cjIni=function(){const C=this.cj,w=C.w,o=C.o;C.on=1;this.refT=null;this.juiz={x:C.x+.78,z:C.z,ry:-Math.PI/2,P:JUZ.P.car,car:1};for(const p of this.P){p.vx=p.vz=p.v=0;p.pl=null;p.po=null;p.est=0;p.sl=0;p.jy=0;p.le=0;p.fi=0}w.x=C.x-1.15;w.z=C.z;w.ry=Math.PI/2;C.X=[w.x,w.z];o.po=null;o.x=C.x-(R()<.5?4:-4.6);o.z=C.z-3.2;o.ry=0;this.whis=1;JUZ.abre('cj',this)};
/* o que dá para fazer: [chave, texto, risco] */
S.cjOp=function(){const C=this.cj;return C.f===0?[['ir','Falar com o juiz',''],['sai','Deixar para lá','']]:C.r===0?[['calma','Perguntar o motivo','Risco baixo'],['bola','Dizer que foi na bola','Risco médio'],['forte','Reclamar forte','Risco alto']]:C.r===1?[[C.u==='forte'?'insis':'crit',C.u==='forte'?'Continuar reclamando':'Pedir o mesmo critério',C.u==='forte'?'Risco alto':'Risco médio'],['encara','Encarar o juiz','Risco muito alto'],['sai','Voltar para o jogo','']]:[['insis','Insistir','Risco alto'],['sai','Voltar para o jogo','']]};
S.cjEsc=function(a){const C=this.cj;if(!C||!C.on||C.f>1)return;const w=C.w,k=w.k,n=shortN(w.p.n);if(a==='sai'){if(!C.f)C.mudo=1;C.f=3;C.ft=0;return JUZ.cjTela(this)}if(a==='ir'){C.f=1;C.ft=0;return JUZ.cjTela(this)}
 const c={calma:.1,bola:.22,crit:.2,forte:.36,insis:.34,encara:.58}[a]*(.8+R()*.45);C.pac-=c;C.u=a;C.r++;C.f=2;C.ft=0;let t='';
 if(C.pac<=0){C.fim='ver';w.yc=2;w.off=true;w.p.red=1;this.rate(w,-1.5);this.say('ver',`Segundo amarelo por reclamação: ${w.p.n} está expulso!`,k);if(this.u===w)this.u=null;this.muHum(k,-.3);this.whis=1;C.tx=`Passou do limite. Segundo amarelo e vermelho para ${n}!`;return JUZ.cjTela(this)}
 if(a==='calma'){const q=R()<.75;if(q)this.muHum(k,.3);t=q?'O juiz explicou e gostou do respeito. Vai pegar mais leve com o seu time.':'Ele explicou a falta e mandou seguir.'}
 else if(a==='bola'){const q=R()<.5;this.muHum(k,q?.45:-.1);t=q?'Ele ouviu. Na próxima dividida, vai pensar duas vezes antes de marcar.':'Ele viu o pé no jogador. O cartão fica.'}
 else if(a==='crit'){const q=R()<.6;if(q){this.muHum(1-k,-.6);this.muHum(k,.15)}t=q?'Concordou: o rival também vai levar cartão se chegar forte.':'Ele disse que está usando a mesma régua para os dois.'}
 else if(a==='forte'){this.muHum(k,-.2);this.garra(k,1.6);t='A torcida veio junto e o time cresceu. O juiz não gostou.'}
 else if(a==='insis'){const q=R()<.38;this.muHum(k,q?.6:-.3);t=q?'De tanto falar, o juiz ficou com dúvida. Vai aliviar.':'O juiz cansou de ouvir.'}
 else{this.muHum(k,-.45);this.garra(k,2.6);t='Peito com peito! O time todo entrou no clima.'}
 if(C.pac<.2)t+=' Mais uma palavra e é vermelho.';C.tx=t;JUZ.cjTela(this)};
/* time empolgado por um tempo */
S.garra=function(k,v){const T=this.T[k];this.gar=this.gar||[0,0];if(this.gar[k]>0)return void(this.gar[k]=30);T.bonus=(T.bonus||0)+v;T.gv=v;this.gar[k]=30;this.mom=cl(this.mom+(k?-.4:.4),-1,1);if(JUZ.vivo(this)&&SFX.toca)SFX.toca('palmas',.7,{b:'tor',ate:2.6,cai:.8})};
S.cjAnda=function(dt){const C=this.cj,w=C.w,j=this.juiz,t=C.t;C.t+=dt;C.ft+=dt;for(const p of this.P){if(p!==w)p.v=0;this.dv(p,dt)}const s=Math.sin(t*5.2),q=Math.sin(t*3.1+1),fo=C.u==='forte'||C.u==='insis',en=C.u==='encara';
 const alvo=C.x+(C.f===0||C.f===3?-1.15:en&&C.f===2?.1:fo&&C.f===2?-.38:-.52),dx=alvo-w.x,v=cl(dx*4,-1.9,1.9);w.x+=v*dt;w.v=Math.abs(v)>.1?Math.abs(v):0;w.ph+=dt*w.v*2.4;w.ry=Math.PI/2;w.z=C.z;
 if(C.f===0)w.po={lean:.03,al:[-.55+s*.12,.5,.9],ar:[-.55-q*.12,.5,.9]};
 else if(C.f===3)w.po=null;else if(C.f===2&&C.fim)w.po={lean:-.05,al:[-2.7,.35,1.6],ar:[-2.7,.35,1.6]};
 else if(C.f===2)w.po=en?{lean:.2,al:[.25,.3,.35],ar:[.25,.3,.35]}:fo?{lean:.15,al:[-1.25+s*.42,.42,.7+q*.4],ar:[-1.3-q*.45,.42,.7-s*.4]}:{lean:.06,al:[-.75+s*.2,.22,1.05],ar:[-.72+q*.22,.22,1.1]};
 else w.po={lean:.04,al:[-.3+s*.06,.2,.9],ar:[-.32+q*.06,.2,.9]};
 j.car=C.f===0||C.fim==='ver'&&C.ft>.35?C.fim==='ver'?2:1:0;j.P=j.car?JUZ.P.car:C.f===3?JUZ.P.vai:C.f===2?(C.ft<.9?JUZ.P.ouvE:C.pac<.25||fo||en?JUZ.P.vai:JUZ.P.nao):JUZ.P.ouvE;
 if(C.f===0&&C.ft>5.5)this.cjEsc('sai');else if(C.f===1&&C.ft>9)this.cjEsc('sai');else if(C.f===2&&C.ft>(C.fim?2.9:2.7)){if(C.fim||C.r>=3||C.u==='encara'){C.f=3;C.ft=0}else{C.f=1;C.ft=0}JUZ.cjTela(this)}else if(C.f===3&&C.ft>(C.mudo?.05:.55))this.cjSai()};
S.cjSai=function(){const C=this.cj;this.cj=null;this.juiz=null;JUZ.fecha();C.w.po=null;for(const p of this.P){p.vx=p.vz=p.v=0}this.wait=Math.max(.7,Math.min(C.e,1.3));this.next=C.n;const h=this.hum?this.hum[C.w.k]:0;if(C.fim)this.diz('Expulso!');else if(C.r)this.diz(h>.25?'O juiz vai pegar leve':h<-.25?'O juiz está de olho':this.gar&&this.gar[C.w.k]>0?'O time cresceu!':'Segue o jogo')};
/* ---------- passo ---------- */
const st1=S.step;S.step=function(dt){if(this.cj){if(!this.cj.on){/* mostra o cartão e corta para a conversa */const r=this.refT;this.cj.t+=dt;if(this.cj.t>.5||!r){this.cjIni()}else{for(const p of this.P)this.dv(p,dt)}return}if(this.over)return;return this.cjAnda(dt)}
 if(this.vr&&!this.vr.fora){return this.varAnda(dt)}
 const r=this.refT;if(r&&(r.t+=dt)>2.4)this.refT=null;const g=this.gar;if(g)for(const k of[0,1])if(g[k]>0&&(g[k]-=dt)<=0){g[k]=0;this.T[k].bonus-=this.T[k].gv||0;this.T[k].gv=0}return st1.call(this,dt)};
/* pular para o fim da partida no meio da conversa ou da revisão */
const ru1=S.run;S.run=function(...a){if(this.vr){this.vrA=0;this.varDec();this.varSai()}if(this.cj){const C=this.cj;this.cj=null;this.juiz=null;JUZ.fecha();this.wait=C.e;this.next=C.n}return ru1.apply(this,a)};
}
/* ---------- câmera e desenho ---------- */
JUZ.cam=(s,t,pt)=>{const C=s.cj;if(C&&C.on){const u=clamp(C.t/1.2,0,1),k=C.f===0?0:1;C.k=(C.k||0)+(k-(C.k||0))*.06;const m=C.k,e=C.x-.12-m*.05+Math.sin(C.t*.35)*.12;return[[e,1.72-m*.08,C.z+(pt?6.2:4.75)-m*.75-u*.2],[C.x-.12,(pt?.95:1.2)-m*.06,C.z],pt?.74:.62]}
 const V=s.vr,j=s.juiz;if(V&&j){const k=V.f===0?V.ft:V.ft*.8;return[[j.x+(D=>D>0?-.75:.75)(V.D.g.d),1.55,j.z+(pt?5:4.1)-k*.16],[j.x,pt?1.05:1.15,j.z],pt?.7:.6]}return null};
/* some quem ficaria na frente da câmera */
JUZ.tapa=(s,p,i)=>{const C=s.cj,q=s.P[i],j=s.juiz;if(!j||C&&(q===C.w||q===C.o))return false;const dx=p.x-j.x,dz=p.z-j.z;return dz>(C?-1.6:-7)&&dz<6.5&&Math.abs(dx)<(C?3.4:3+Math.max(0,-dz)*.35)||C&&Math.hypot(dx,dz)<2.4};
/* foto congelada do lance revisto */
JUZ.foto=s=>{const V=s.vr;if(!V||V.f!==1||!V.D.L)return null;const L=V.D.L;return V.fo||(V.fo={b:L.b,p:L.X})};
JUZ.fotoCam=(s,pt)=>{const V=s.vr,D=V.D,u=V.ft,L=D.L;if(D.tp==='imp'){const d=D.p.d,x=d*L.ln,za=L.X[D.i][1],zd=JUZ.ult(s),sp=Math.min(22,Math.abs(za-zd)),k=clamp(u/1.3,0,1),e=k*k*(3-2*k);const zx=Math.max(za,zd);return[[x-d*(5.5*(1-e)+.5),3.2+sp*.2+(1-e)*2.4,Math.min(45,zx+7.4+sp*.22)],[x+d*.3,.42,zx-Math.min(2.6,sp*.18)],pt?.78:.56]}
 const a=.75+u*.22+Math.atan2(D.w.x-D.o.x||.1,1)*.1;return[[D.x+Math.sin(a)*4.6,1.75,D.z+Math.cos(a)*4.6],[D.x,.75,D.z],pt?.78:.6]};
/* z do defensor que dá condição (ou da bola, se ela estiver mais à frente) */
JUZ.ult=s=>{const D=s.vr.D,L=D.L;if(D.zu!==undefined)return D.zu;let B=L.b[2],m=9;D.ju=-1;s.P.forEach((q,i)=>{if(q.k===D.k||L.X[i][6])return;const e=Math.abs(L.X[i][0]*D.p.d-L.ln);const dz=Math.abs(L.X[i][1]-L.X[D.i][1]);if(e<.08&&(D.ju<0||dz<m)){m=dz;B=L.X[i][1];D.ju=i}});return D.zu=B};
JUZ.des=(E,s,t)=>{const j=s.juiz,V=s.vr;if(V&&V.f===1&&V.D.L){const D=V.D,L=D.L,u=V.ft;if(D.tp==='imp'){const d=D.p.d,q=L.X[D.i],zu=JUZ.ult(s),li=(x,z,c,k)=>{if(k<=0)return;const w=68*Math.min(1,k*1.6);E.draw('box',[x,.03,z>0?34-w/2:-34+w/2],[.085,.02,w],c,0,0,0,0,1);E.draw('box',[x,.9*Math.min(1,k*2),z],[.035,1.8*Math.min(1,k*2),.035],c,0,0,0,0,1)};
  li(d*(L.ln+.2),zu,[.15,.55,1],(u-1.2)/.7);li(d*(L.ln+D.m+.2),q[1],D.bad?[1,.16,.12]:[.25,1,.4],(u-2)/.6);if(u>2)EST.anel(E,q[0],q[1],.62,D.bad?[1,.2,.15]:[.25,1,.4],0)}else if(u>.7)EST.anel(E,D.x,D.z,1.05,D.bad?[1,.2,.15]:[.25,1,.4],t)}
 const c=j&&j.car;if(c||s.refT&&s.refR&&!j){const q=j||s.refR,a=q.ry,lx=.31,y=1.985,x=q.x+Math.cos(a)*lx+Math.sin(a)*.06,z=q.z-Math.sin(a)*lx+Math.cos(a)*.06,v=j?c>1:s.refT.v;E.draw('box',[x,y+.07,z],[.1,.145,.012],v?[.95,.06,.08]:[1,.85,.06],a+.95,0,0,0,.9)}};
/* ---------- tela ---------- */
JUZ.fecha=()=>{for(const i of['cjx','vrb'])$(i)&&$(i).remove();const F=$('full');if(F)F.classList.remove('juz')};
JUZ.abre=(k,s)=>{JUZ.fecha();const F=$('full');if(!F)return;F.classList.add('juz');if(k==='cj'){F.insertAdjacentHTML('beforeend','<div class="ui" id="cjx"></div>');JUZ.cjTela(s)}else{F.insertAdjacentHTML('beforeend',`<div class="ui" id="vrb"><b>VAR</b><span><em></em><small></small></span></div>`);JUZ.vx=''}};
JUZ.cjTela=s=>{const e=$('cjx'),C=s.cj;if(!e||!C)return;const w=C.w,eu=s.pc&&w.p===s.pc,n=esc(shortN(w.p.n)),pc=ehPC(),op=C.f<2?s.cjOp():[];e.className='ui'+(C.f===3?' sai':'');
 const h=C.f===0?`Cartão amarelo para ${eu?'você':n}`:C.f===1?(C.r?C.pac<.2?'O juiz está no limite':'E agora?':`${eu?'Você foi':n+' foi'} falar com o juiz`):C.f===2?C.tx:C.fim?C.tx:'Segue o jogo';
 e.innerHTML=`<p class="${C.f===2||C.fim?'r':''}">${esc(h).replace(/&amp;(#?\w+;)/g,'&$1')}</p>${C.f?`<div class="cjp" aria-label="Paciência do juiz"><small>Paciência do juiz</small><i><u style="width:${Math.max(0,C.pac)*100}%;background:${C.pac<.2?'#ff4a34':C.pac<.42?'#ffc21f':'#6fe04a'}"></u></i></div>`:''}${op.length?`<div class="cjo">${op.map(([k,t,r],i)=>`<button data-a="cjo" data-v="${k}"${i?'':' class="pri"'}>${pc?`<kbd>${PCO.dv==='g'?PCO.simb()[i]:i+1}</kbd>`:''}<span>${t}${r?`<small>${r}</small>`:''}</span></button>`).join('')}</div>`:''}`};
A.cjo=v=>{const s=LV&&LV.s;if(s&&s.cj){buzz(12);s.cjEsc(v)}};
addEventListener('keydown',e=>{const s=LV&&LV.s;if(!s||!$('sheet').hidden||e.repeat||MV.pause)return;const k=(e.key||'').toLowerCase();if(s.cj&&s.cj.on){const i={1:0,2:1,3:2,j:0,enter:0,k:1,l:2}[k];if(i===undefined||k==='enter'&&document.activeElement&&document.activeElement.tagName==='BUTTON')return;e.preventDefault();e.stopImmediatePropagation();const o=s.cj.f<2&&s.cjOp()[i];if(o)s.cjEsc(o[0])}else if(s.vr&&(k===' '||k==='enter'||k==='j')){e.preventDefault();e.stopImmediatePropagation();JUZ.pula(s)}},true);
/* toque pula a análise e vai para a decisão */
JUZ.pula=s=>{const V=s.vr;if(V&&V.f<2&&V.t>.5){V.f=2;V.ft=.2;V.pu=1}};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#vrb')&&LV)JUZ.pula(LV.s)});
JUZ.dec=s=>{const V=s.vr,D=V.D,e=$('vrb');if(e){e.className='ui '+(D.bad?'nao':'sim')}if(!D.bad){const g=$('gol');if(g){g.textContent='GOL CONFIRMADO';g.hidden=false;setTimeout(()=>{const g=$('gol');if(g)g.hidden=true},1700)}if(SFX.toca)SFX.toca(D.g.k===0?'gol':'palmas',D.g.k===0?.8:.4,{b:'tor',ate:2.4,cai:.9})}};
JUZ.tick=s=>{const V=s.vr,e=$('vrb');if(V&&e){const D=V.D,q=D.tp==='imp',cm=Math.max(1,Math.round(Math.abs(D.m||0)*100)),n=q?shortN(D.p.p.n):shortN(D.w.p.n);let a,b;if(V.f===0){a='Gol em análise';b=q?'Possível impedimento':'Possível falta no começo do lance'}else if(V.f===1){const v=q?V.ft>2.7:V.ft>2.1;a=v?q?D.bad?`Impedido por ${cm} cm`:`Em condição por ${cm} cm`:D.bad?`Falta de ${n}`:'Foi na bola':q?'Traçando a linha':'Vendo o contato';b=q?`${n}, na hora do passe`:v?`${n} em ${shortN(D.o.p.n)}`:'Revendo a dividida'}else{const v=V.dec;a=v?D.bad?'Gol anulado':'Gol confirmado':'Decisão do juiz';b=v?q?D.bad?`Impedimento de ${n}, ${cm} cm`:'Posição legal':D.bad?`Falta de ${n}`:'Dividida limpa':''}const k=a+b;if(JUZ.vx!==k){JUZ.vx=k;e.querySelector('em').textContent=a;e.querySelector('small').textContent=b}}
 /* gol sem dúvida: o VAR só dá o sinal verde */if(s.vok){if(!s.goal){s.vok=0;return}if(s.vok===1){s.vok=performance.now()}else if(s.vok>1&&performance.now()-s.vok>1650){s.vok=0;if(!$('vrc')&&!(MV.replaying&&MV.replaying())){$('full').insertAdjacentHTML('beforeend','<div class="ui" id="vrc"><b>VAR</b> Gol legal</div>');setTimeout(()=>{const e=$('vrc');if(e)e.remove()},1300)}}}};
{const t0=padTela;padTela=function(s,on){t0(s,on);JUZ.tick(s)}}
{const c0=OLH.campo;OLH.campo=function(s,...a){if(s.cj&&s.cj.on||s.vr)return null;return c0.call(this,s,...a)}}
/* opção */
{const o0=INFO.opt;INFO.opt=()=>o0().replace('<h3 style="margin:18px 0 8px">Controlar os jogadores em campo</h3>',`<h3 style="margin:18px 0 8px">VAR em campo</h3><div class="wrap">${[[1,'Ligado'],[0,'Desligado']].map(([v,t])=>`<button data-a="varo" data-v="${v}" class="${(JUZ.on()?1:0)===v?'on':''}">${t}</button>`).join('')}</div><p class="mut" style="margin:8px 0 0">Confere impedimento e falta antes de valer o gol. No online o jogo não para.</p>$&`)}
A.varo=v=>{G.opt.varo=+v;save();const y=$('sc').scrollTop;sheet(INFO.opt());$('sc').scrollTop=y};
{const s=document.createElement('style');s.textContent=`#full.juz :is(#jgu,#sb,#mc,#nar,#jgr,#jgn,#jbt,#joy,#lab,#tick,#hint,#bset,#dz,#voc,#fg){display:none!important}
#cjx{left:50%!important;right:auto!important;top:auto!important;bottom:calc(14px + var(--sab))!important;transform:translateX(-50%);width:min(94vw,780px)!important;padding:12px 14px 14px!important;background:#0d1114e6!important;color:#fff;z-index:6!important;border-radius:0}
#cjx p{margin:0 0 9px;font:400 24px/1.12 "Raga Titulo",Arial;text-align:left}#cjx p.r{font:600 18px/1.3 "Raga Texto",Arial;min-height:46px}
#cjx .cjo{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}#full #cjx button{min-height:58px;padding:8px 12px;display:flex;align-items:center;gap:10px;text-align:left;border-radius:0;background:#fff;color:#12161a;font:600 17px/1.15 "Raga Texto",Arial}#full #cjx button.pri{background:#ffd21f;color:#12161a}#cjx button small{display:block;font:500 13px/1.2 "Raga Texto",Arial;opacity:.72;margin-top:2px}
#cjx kbd{flex:none;display:grid;place-items:center;min-width:24px;height:24px;background:#12161a;color:#fff;font:700 14px/1 "Raga Texto",Arial}
.cjp{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:center;margin:0 0 10px}.cjp small{font:600 13px/1 "Raga Texto",Arial;opacity:.85}.cjp i{display:block;height:9px;background:#ffffff2b;overflow:hidden}.cjp u{display:block;height:100%;transition:width .5s}
@media(orientation:portrait){#cjx .cjo{grid-auto-flow:row}#full #cjx button{min-height:50px}}
#vrb{left:50%!important;right:auto!important;top:auto!important;bottom:calc(20px + var(--sab))!important;transform:translateX(-50%);padding:0!important;display:flex!important;align-items:stretch;background:#0d1114eb!important;color:#fff;z-index:6!important;cursor:pointer;min-width:310px;border-radius:0}
#vrb b{display:grid;place-items:center;padding:0 16px;background:#fff;color:#12161a;font:400 30px/1 "Raga Titulo",Arial}#vrb span{padding:9px 20px 10px 14px}#vrb em{display:block;font:400 25px/1.1 "Raga Titulo",Arial;font-style:normal;white-space:nowrap}#vrb small{display:block;font:600 14px/1.25 "Raga Texto",Arial;opacity:.85;min-height:17px;white-space:nowrap}
#vrb.nao b{background:#e2382f;color:#fff}#vrb.sim b{background:#2fae5a;color:#fff}
#vrc{left:50%!important;right:auto!important;transform:translateX(-50%);top:calc(70px + var(--sat))!important;padding:5px 12px 5px 5px!important;background:#0d1114d9!important;color:#fff;font:600 15px/1.3 "Raga Texto",Arial;pointer-events:none;border-radius:0}#vrc b{background:#2fae5a;padding:2px 7px;margin-right:5px;font:400 16px/1.2 "Raga Titulo",Arial}`;document.head.append(s)}
