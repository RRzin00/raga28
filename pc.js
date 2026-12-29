/* Computador em campo: o mouse mira o passe e o chute, a mão esquerda faz o resto, controle de videogame e as teclas escritas nos botões. */
const PCO={nx:.5,ny:.5,tm:-1e9,p:null,des:{},bt:0,dv:'',gp:0,gb:[],gr:0,kr:null,ku:[0,0],kt:0,
/* partida jogada na mão, com a tela livre */
jog(){const s=LV&&LV.s;return!!(s&&s.jg&&!s.sa&&!MV.flat&&$('jbt')&&$('sheet').hidden)},
/* a mira do mouse e as teclas novas valem na câmera de fora; nos olhos do jogador o mouse já olha */
vale(){return this.jog()&&ehPC()&&!(OLH.jO&&OLH.jO.jogo)},
mou(){return!(G&&G.opt.pcm)},
/* o mouse está em uso agora? quem joga só no teclado mira com as setas */
mira(){return this.vale()&&this.mou()&&(this.bt||performance.now()-this.tm<2600)}};
/* ponto do campo e altura no gol embaixo do ponteiro */
PCO.ponto=()=>{const E=V.E,s=LV&&LV.s,u=s&&s.u;if(!E||!E.cam||!u)return null;const r=E.ray(PCO.nx,PCO.ny),e=E.eye;let X,Z;if(r[1]<-.03){const k=-e[1]/r[1];X=e[0]+r[0]*k;Z=e[2]+r[2]*k}else{X=e[0]+r[0]*90;Z=e[2]+r[2]*90}
 /* canto do gol: onde o ponteiro bate no plano da trave; se ele está no gramado, a linha da bola até ele */
 const gx=u.d*52.5,b=s.b;let gz=null;const k=(gx-e[0])/(r[0]||1e-6),y=e[1]+r[1]*k,z=e[2]+r[2]*k;if(k>0&&y>-.4&&Math.abs(z)<16)gz=z;else if((X-b.x)*u.d>2)gz=b.z+(Z-b.z)*(gx-b.x)/(X-b.x);else gz=Z;
 return{x:clamp(X,-51.5,51.5),z:clamp(Z,-33.4,33.4),gz:clamp(gz,-3.25,3.25)}};
/* para quem vai o passe: vale o que se vê na tela. Primeiro quem está perto do ponteiro; se não houver, quem está naquele rumo; por último, o espaço vazio */
PCO.alvo=(s,m)=>{const u=s.u,E=V.E;if(!u||!E||!E.V||!m)return null;const as=LARG()/ALT(),P=(x,z)=>{const q=E.proj([x,.8,z]);return[(q[0]-.5)*as,q[1]-.5,q[2]]},X=(PCO.nx-.5)*as,Y=PCO.ny-.5,o=P(u.x,u.z),dx=X-o[0],dy=Y-o[1],D=Math.hypot(dx,dy),lat=s.rep&&s.rep.tp==='lat';let B=null,bs=9;
 for(const q of s.live(u.k)){if(q===u)continue;const l=Math.hypot(q.x-u.x,q.z-u.z);if(l<1.5||lat&&l>26)continue;const p=P(q.x+(q.vx||0)*.12,q.z+(q.vz||0)*.12);if(p[2]<.3)continue;const e=Math.hypot(p[0]-X,(p[1]-Y)*1.15);if(q.r==='G'&&e>.07)continue;let v=e;
  if(e>.12){/* no mesmo rumo, visto de quem está com a bola */const qx=p[0]-o[0],qy=p[1]-o[1],Q=Math.hypot(qx,qy)||1,a=Math.acos(clamp((qx*dx+qy*dy)/(Q*(D||1)),-1,1)),alem=Math.hypot(m.x-u.x,m.z-u.z)-l;if(D<.05||a>.36||alem>11&&(m.x-q.x)*u.d>6)continue;v=.12+a*.42+Math.abs(Q-D)*.3}
  if(q===s.alq)v-=.035;if(v<bs){bs=v;B=q}}
 return B};
/* onde ele vai estar quando a bola chegar */
PCO.la=(u,q)=>{const l=Math.hypot(q.x-u.x,q.z-u.z),t=.2+l*.03;return{x:q.x+(q.vx||0)*t,z:q.z+(q.vz||0)*t}};
{const S=Sim.prototype,H=Math.hypot,cl=(v,a,b)=>v<a?a:v>b?b:v,mi0=S.mira,zg0=S.zGol,ua0=S.uAct,ps0=S.uPas,uM0=S.uM;
/* quem está mais perto do ponto apontado, olhando para onde ele vai estar */
S.miraP=function(p,X,Z){if(p===this.u&&this.mq&&!this.mq.off&&this.mq.k===p.k&&(!this.HU||this.hc===this.HU[0]))return[this.mq,0];let B=null,bs=1e9;const D=H(X-p.x,Z-p.z)||1;for(const q of this.live(p.k)){if(q===p)continue;const l=H(q.x-p.x,q.z-p.z);if(l<1.5)continue;const t=.2+l*.03,x=q.x+(q.vx||0)*t,z=q.z+(q.vz||0)*t,d=H(x-X,z-Z),c=((q.x-p.x)*(X-p.x)+(q.z-p.z)*(Z-p.z))/(l*D);if(q.r==='G'&&d>5)continue;const s=d+(c<.5&&D>5?6*(.5-c):0)-(q===this.alq?.8:0);if(s<bs){bs=s;B=q}}return[B,bs]};
S.mira=function(p,longe){if(this.alF&&p===this.u)return this.alF;return mi0.call(this,p,longe)};
S.zGol=function(p){return this.mz!=null&&p===this.u?this.mz:zg0.call(this,p)};
/* passe apontado: vem como [dx,dz,1], a distância do jogador até o ponteiro dividida por 60 */
S.uPon=function(p,a,v){const X=cl(p.x+v[0]*60,-51,51),Z=cl(p.z+v[1]*60,-33,33),[q,d]=this.miraP(p,X,Z),i=this.ui||{x:0,z:0},rp=this.rep;if(!q)return 0;const l=H(X-p.x,Z-p.z)||1,dir=[(X-p.x)/l,(Z-p.z)/l],solto=d>7.5&&l>4&&!rp&&p.r!=='G';
 if(a==='lan'){if(rp&&rp.cz){this.falLev(p);return 1}const cr=p.x*p.d>28&&Math.abs(p.z)>12||rp&&rp.tp==='esc';this.arma(p,rp&&rp.tp==='lat'?.2:.1,()=>this.manda(p,q,1,solto?{x:X,z:Z,fx:1}:cr?{pe:1}:{}));return 1}
 if(solto||a==='enf'&&!rp){/* no espaço: a bola vai no ponto e quem está mais perto corre nela */const x=a==='enf'&&!solto?cl(q.x+dir[0]*cl(d+4,5,9),-50.5,50.5):X,z=a==='enf'&&!solto?cl(q.z+dir[1]*cl(d+4,5,9),-32.6,32.6):Z,L=H(x-p.x,z-p.z);if(a==='enf'&&!solto){const V=this.vao(p,q);if(V&&V.s>-.2)return this.arma(p,.05,()=>{p.run=Math.max(p.run||0,1.8);return this.manda(p,q,2,{v:V})}),1}const alto=this.corta(p,x,z,5)<-.05&&L>12;this.arma(p,.05,()=>{p.run=Math.max(p.run||0,1.6);return this.manda(p,q,alto?1:2,{x,z,fx:1})});return 1}
 this.alF=q;try{ps0.call(this,p,a==='paf'?1:0,dir,{x:dir[0],z:dir[1]},rp)}finally{this.alF=null}return 1};
/* Trocar com o mouse: vai para quem está mais perto do ponteiro */
const ut0=S.uTro;S.uTro=function(){const m=this.mp,u=this.u;if(m&&this.jg&&!(this.HU&&(this.hc!==this.HU[0]||this.hc.tr))&&!this.fpT&&!(this.sa&&this.pc)&&!(this.b.o&&this.b.o.k===this.me)&&V.E&&V.E.V){const as=LARG()/ALT();let B=null,bs=9;for(const q of this.live(this.me)){if(q===u||q.r==='G')continue;const p=V.E.proj([q.x,.8,q.z]);if(p[2]<.3)continue;const e=H((p[0]-PCO.nx)*as,p[1]-PCO.ny);if(e<bs){bs=e;B=q}}if(B&&bs<.3){this.u=B;this.trk=1.8;return}}return ut0.call(this)};
S.uAct=function(a,v){const p=this.u,b=this.b;if(Array.isArray(v)&&v.length>2&&(a==='pas'||a==='paf'||a==='enf'||a==='lan')&&p&&b.o===p&&!p.pl&&this.jg&&this.wait<=0&&!this.goal&&!this.ask&&!this.over){if(this.uPon(p,a,v))return}
 if(a==='chu'&&v&&typeof v==='object'&&v.z!=null){const m=this.mz;this.mz=v.z;try{const g=this.zGol;this.zGol=()=>v.z;try{return ua0.call(this,a,v)}finally{if(Object.prototype.hasOwnProperty.call(this,'zGol'))delete this.zGol}}finally{this.mz=m}}
 if(Array.isArray(v)&&v.length>2)v=b.o&&b.o!==p&&b.o.k===this.me?null:b.o===p?(l=>[v[0]/l,v[1]/l])(H(v[0],v[1])||1):v;return ua0.call(this,a,v)};
/* o aro amarelo mostra quem vai receber: com o mouse, quem está embaixo do ponteiro */
S.uM=function(dt,O){uM0.call(this,dt,O);const m=this.mp;if(!m||this.HU&&this.hc!==this.HU[0])return;const u=this.u;if(u&&(this.b.o===u||!this.b.o&&this.b.to===u)){const[q,d]=this.miraP(u,m.x,m.z);this.alq=q;this.alvo=q&&d<=7.5?q:{x:m.x,z:m.z,livre:1}}}}
/* ---------- direção: teclado sem tranco e controle de videogame ---------- */
{const p0=padDir;padDir=function(s,fx,fz){const pc=PCO.jog()&&ehPC(),K=W.keys;let kk=null;
 if(pc&&K){/* soltar a diagonal nunca sai certinho: por um instante ela ainda vale */const x=(K.d?1:0)-(K.a?1:0),y=(K.s?1:0)-(K.w?1:0),n=performance.now(),o=PCO.ku;if(x!==o[0]||y!==o[1]){if(o[0]&&o[1]&&(x===o[0]&&!y||y===o[1]&&!x)){if(!PCO.kt)PCO.kt=n}else PCO.kt=0;if(!PCO.kt||n-PCO.kt>75){PCO.ku=[x,y];PCO.kt=0}}else PCO.kt=0;if(PCO.kt){kk={...K};W.keys={...K,d:o[0]>0,a:o[0]<0,s:o[1]>0,w:o[1]<0}}}
 try{p0(s,fx,fz)}finally{if(kk)W.keys=kk}
 if(PCO.mira()&&!s.goal&&!s.ask){const m=PCO.ponto();s.mp=m;s.mq=s.b.o===s.u||!s.b.o&&s.b.to===s.u?PCO.alvo(s,m):null;s.mz=PCO.tv!=null&&s.jt0?PCO.tv:m?m.gz:null}else{s.mp=null;s.mq=null;s.mz=null;s.alq=null}}}
/* ---------- mouse ---------- */
PCO.solta=()=>{const s=LV&&LV.s;for(const k in PCO.des){const c=PCO.des[k];delete PCO.des[k];if(c)CPO.tc(c,0)}if(PCO.bt){const b=PCO.bt;PCO.bt=0;if(b.k)CPO.tc(b.k,0)}if(s&&s.jg){s.arr=0;s.jr=false;s.pro=0;if(s.mar)s.jgA?.('mar',0);s.jt0=0;s.tpc=0}W.keys={};PCO.ku=[0,0];PCO.kt=0;document.querySelectorAll('#jbt .ap').forEach(b=>b.classList.remove('ap'))};
PCO.vet=()=>{const s=LV.s,u=s.u;let m=PCO.ponto();if(m&&u&&(s.b.o===u||!s.b.o&&s.b.to===u)){const q=PCO.alvo(s,m);if(s.b.o===u)s.mq=q;if(q)m=PCO.la(u,q)}return m&&u?[clamp((m.x-u.x)/60,-1,1),clamp((m.z-u.z)/60,-1,1),1]:null};
const pcPos=e=>{const c=V.cv,r=c&&c.getBoundingClientRect();if(!r||!r.width)return;PCO.nx=clamp((PX(e)-r.left)/r.width,0,1);PCO.ny=clamp((PY(e)-r.top)/r.height,0,1)};
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!LV)return;/* com o chute carregando o canto fica preso no gol, mesmo com a câmera andando, e só muda com o mouse */const tv=PCO.tv!=null&&LV.s.jt0&&PCO.vale(),z0=tv?PCO.ponto():null;pcPos(e);if(z0){const z1=PCO.ponto();if(z1)PCO.tv=clamp(PCO.tv+z1.gz-z0.gz,-3.25,3.25)}if(Math.abs(e.movementX)+Math.abs(e.movementY)>1){PCO.tm=performance.now();PCO.disp('m')}},true);
addEventListener('mousedown',e=>{if(!PCO.vale()||!PCO.mou()||MV.pause||e.target.closest&&e.target.closest('button,a,input,select'))return;e.preventDefault();pcPos(e);PCO.tm=performance.now();const s=LV.s,u=s.u,b=s.b,meu=b.o?b.o===u:b.to===u,x=$('jbt').children[1].dataset.x;if(PCO.bt)return;
 if(e.button===0){if(x==='pas'&&(meu||s.rep)){PCO.bt={b:0};PCO.pisca('pas');s.jgA(PCO.sh?'paf':'pas',1,PCO.vet())}else{PCO.bt={b:0,k:'j'};CPO.tc('j',1)}}
 else if(e.button===2){const k=x==='bot'?'h':x==='ped'?'':'k';PCO.bt={b:2,k};{const m=k==='k'&&x==='pas'?PCO.ponto():null;PCO.tv=m?m.gz:null}if(k)CPO.tc(k,1);if(k==='k'&&PCO.sh&&s.jt0)s.tpc=1}
 else if(e.button===1){PCO.bt={b:1};if(x==='pas'){PCO.pisca('lan');s.jgA('lan',1,PCO.vet())}else CPO.tc('l',1),PCO.bt.k='l'}},true);
addEventListener('mouseup',e=>{const q=PCO.bt;if(!q||q.b!==e.button)return;PCO.bt=0;PCO.tm=performance.now();if(q.k)CPO.tc(q.k,0);PCO.tv=null},true);
addEventListener('contextmenu',e=>{if(PCO.vale())e.preventDefault()});addEventListener('auxclick',e=>{if(PCO.vale())e.preventDefault()});
PCO.pisca=a=>{const b=$('jbt')&&$('jbt').querySelector(`[data-x=${a}]`);if(b){b.classList.add('ap');setTimeout(()=>b.classList.remove('ap'),130)}};
/* ---------- teclado: mão esquerda ---------- */
/* cada tecla nova vira a tecla antiga daquela ação; as antigas (J K L I H Y U O) continuam valendo */
PCO.tecla=k=>{const s=LV.s,x=$('jbt').children[1].dataset.x,b=x==='bot';return k==='q'?'l':k==='e'?(x==='pas'?'i':'k'):k==='f'?'h':k==='c'?'o':k==='r'?(b?'':'y'):null};
addEventListener('keydown',e=>{if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||!e.isTrusted&&!e.pcTeste)return;const k=e.key.toLowerCase();if(k==='shift')PCO.sh=1;const s=LV&&LV.s;if(!s||$('full').hidden)return;
 if(PCO.jog()&&(k==='escape'||k==='p')&&!e.repeat){const b=document.querySelector('#mc [data-a=pause]');if(b){e.preventDefault();PCO.solta();A.pause(0,b);b.blur()}return}
 if(!PCO.jog()||!ehPC())return;if([' ','arrowup','arrowdown','arrowleft','arrowright','tab','/',"'"].includes(k))e.preventDefault();if(MV.pause)return;
 /* abertura e replay: espaço ou Enter pulam */if((k===' '||k==='enter')&&!e.repeat){const q=$('sdt')||$('esta')&&$('esta').querySelector('span')&&$('esta')||(MV.replaying&&MV.replaying()?$('aim'):null);if(q){e.stopImmediatePropagation();q.click();return}}
 if(k.length===1||k==='shift'||k.startsWith('arrow'))PCO.disp('m');if(k==='shift'){s.arr=1;return}if(e.repeat)return;
 if(k==='v'&&!CPO.pode(s)){A.cmj();return}if(OLH.jO&&OLH.jO.jogo)return;
 const c=PCO.tecla(k);if(!c||PCO.des[k])return;PCO.des[k]=c;/* com o mouse, lançar e enfiar vão para onde o ponteiro está */if((c==='l'||c==='y')&&$('jbt').children[1].dataset.x==='pas'&&PCO.mira()){PCO.des[k]=' x';PCO.pisca(c==='l'?'lan':'pas');s.jgA(c==='l'?'lan':'enf',1,PCO.vet());return}CPO.tc(c,1)},true);
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='shift'){PCO.sh=0;if(LV&&LV.s)LV.s.arr=0}const c=PCO.des[k];if(c){delete PCO.des[k];if(c!==' x')CPO.tc(c,0)}},true);
addEventListener('blur',()=>{PCO.sh=0;if(LV)PCO.solta()});
document.addEventListener('visibilitychange',()=>{const s=LV&&LV.s;if(!document.hidden||!s||!PCO.jog()||s.HU||s.conv||MV.pause||s.over)return;PCO.solta();const b=document.querySelector('#mc [data-a=pause]');if(b)A.pause(0,b)});
/* botão clicado com o mouse não fica preso no foco: senão o Espaço aperta ele de novo */
addEventListener('click',e=>{if(e.detail&&LV&&e.target.closest&&e.target.closest('#full button'))e.target.closest('button').blur()});
/* ---------- controle de videogame ---------- */
PCO.lePad=()=>{try{const L=navigator.getGamepads?navigator.getGamepads():[];let g=null;for(const p of L)if(p&&p.connected&&p.buttons.length>9&&(!g||p.timestamp>g.timestamp))g=p;return g}catch{return null}};
PCO.simb=()=>/054c|dualshock|dualsense|playstation|wireless controller/i.test(PCO.gid||'')?['✕','○','□','△','L1','R1','L2','R2']:['A','B','X','Y','LB','RB','LT','RT'];
PCO.pad=()=>{const g=PCO.lePad();if(!g){if(PCO.gp){PCO.gp=0;MV.st=[0,0];PCO.gb=[];if(LV)PCO.solta()}return}PCO.gp=1;PCO.gid=g.id;const B=g.buttons.map(b=>b.pressed||b.value>.45?1:0),O=PCO.gb,novo=i=>B[i]&&!O[i],foi=i=>!B[i]&&O[i],ax=g.axes,dz=(x,y)=>{const l=Math.hypot(x,y);if(l<.18)return[0,0];const k=Math.min(1,(l-.18)/.74)/l;return[x*k,y*k]};let[x,y]=dz(ax[0]||0,ax[1]||0);if(B[12]||B[13]||B[14]||B[15]){x=(B[15]?1:0)-(B[14]?1:0);y=(B[13]?1:0)-(B[12]?1:0);const l=Math.hypot(x,y)||1;x/=l;y/=l}
 const usa=x||y||B.some((v,i)=>v&&!O[i]);if(usa)PCO.disp('g');const s=LV&&LV.s,jg=PCO.jog();
 if(jg&&!MV.pause){if(x||y||PCO.gs){MV.st=[x,y];PCO.gs=x||y?1:0}if(!document.body.classList.contains('pc'))modoPC(true);
  const T=(i,k)=>{if(novo(i)){PCO.gk=PCO.gk||{};PCO.gk[i]=k;if(k)CPO.tc(k,1)}else if(foi(i)&&PCO.gk&&PCO.gk[i]){CPO.tc(PCO.gk[i],0);PCO.gk[i]=''}},bola=$('jbt').children[1].dataset.x==='pas',def=$('jbt').children[1].dataset.x==='bot';
  T(0,'j');T(1,'k');T(2,'l');T(3,def?'k':'y');T(4,bola?'i':'k');T(5,'h');T(6,bola?'o':'h');if(B[7]!==O[7])s.arr=B[7]?1:0;
  const[rx,ry]=dz(ax[2]||0,ax[3]||0),r=Math.hypot(rx,ry);if(r>.72&&!PCO.gr&&bola){PCO.gr=1;const fx=s.cfx??0,fz=s.cfz??-1,u=rx/r,v=ry/r;s.jgA('drf',1,[fx*-v-fz*u,fz*-v+fx*u])}else if(r<.35)PCO.gr=0;if(novo(8)&&!CPO.pode(s))A.cmj()}
 if(jg&&novo(9)){const b=document.querySelector('#mc [data-a=pause]');if(b){PCO.solta();A.pause(0,b)}}
 if(!jg&&!$('look')){/* menus: direcional escolhe, A confirma, B volta */const te=k=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})),lado=[y<-.6,y>.6,x<-.6,x>.6],n=performance.now(),i=lado.indexOf(true);if(i>=0&&(PCO.gl!==i||n-(PCO.gt||0)>(PCO.gn?150:380))){PCO.gn=PCO.gl===i?1:0;PCO.gl=i;PCO.gt=n;te(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'][i])}else if(i<0)PCO.gl=-1;
  if(novo(0)){const L=alvosF()||[],a=L.includes(document.activeElement)?document.activeElement:L.find(q=>q.classList.contains('pri'));if(a)a.click()}if(novo(1)&&!$('sheet').hidden&&!$('sheet').dataset.lock)A.close()}
 PCO.gb=B};
PCO.gira=()=>{PCO.rf=0;PCO.pad();if(PCO.gp)PCO.rf=requestAnimationFrame(PCO.gira)};
addEventListener('gamepadconnected',()=>{if(!PCO.rf)PCO.rf=requestAnimationFrame(PCO.gira);if(!CELU)toast('Controle conectado')});
addEventListener('gamepaddisconnected',()=>{PCO.pad();PCO.disp('m')});
/* ---------- teclas escritas nos botões ---------- */
const pcRa=d=>`<svg viewBox="0 0 20 26" aria-hidden="true"><rect x="2" y="1.500" width="16" height="23" rx="8"/><path d="M10 1.500v9M2 10.500h16"/><path class="c" d="${d?'M10 1.500h.5A7.500 7.500 0 0 1 18 9v1.500h-8z':'M10 1.500h-.5A7.500 7.500 0 0 0 2 9v1.500h8z'}"/></svg>`;
PCO.rot=x=>{const d=PCO.dv;if(d==='g'){const B=PCO.simb();return{adi:B[5],mar:B[6],pas:B[0],ped:B[0],bot:B[0],pul:B[0],chu:B[1],tro:B[4],lan:B[2],car:B[2],dri:B[4]}[x]}return PCO.mou()?{adi:'F',mar:pcRa(1),pas:pcRa(0),ped:pcRa(0),bot:pcRa(0),pul:pcRa(0),chu:pcRa(1),tro:'E',lan:'Q',car:'Q',dri:'E'}[x]:{adi:'H',mar:'H',pas:'J',ped:'J',bot:'J',pul:'J',chu:'K',tro:'K',lan:'L',car:'L',dri:'I'}[x]};
PCO.disp=d=>{if(PCO.dv===d)return;PCO.dv=d;const P=$('jbt');if(P)for(const b of P.children)b._pk=''};
{const m0=padMonta;padMonta=function(s){m0(s);if(!s.jg||s.sa)return;PCO.des={};PCO.bt=0;s.arr=0;if(!PCO.dv)PCO.dv='m';const P=$('jbt');if(P)for(const b of P.children)if(!b.querySelector('kbd'))b.insertAdjacentHTML('beforeend','<kbd></kbd>');
 /* arrastar o mouse não gira mais a câmera no meio do passe; a roda continua aproximando */const c=$('cg');if(c)for(const n of['onpointerdown','onpointermove','onpointerup']){const f=c[n];if(f)c[n]=e=>{if(e.pointerType==='mouse'&&PCO.vale()&&PCO.mou())return;f.call(c,e)}}
 if(ehPC()&&!G.opt.jgpc&&!s.HU&&!s.conv){G.opt.jgpc=1;G.opt.jgx5=1;save();MV.pause=true;sheet(`<h1>Como jogar no computador</h1>${PCO.guia()}<button class="pri" data-a="close" style="width:100%;margin-top:14px">Jogar</button>`)}}}
{const t0=padTela;padTela=function(s,on){t0(s,on);if(!s.jg||s.sa)return;const P=$('jbt'),F=$('full');if(!P||!ehPC())return;const v=PCO.vale()&&PCO.mou();if(F._pcm!==v){F._pcm=v;F.classList.toggle('pcm',v)}if(P.hidden)return;const o=!!(OLH.jO&&OLH.jO.jogo);for(const b of P.children){const x=b.dataset.x,k=x+PCO.dv+(PCO.mou()?1:0)+o+(PCO.gid||'');if(b._pk===k)continue;b._pk=k;const e=b.querySelector('kbd');if(e)e.innerHTML=x?(o&&PCO.dv!=='g'?{pas:pcRa(0),ped:pcRa(0),bot:pcRa(0),chu:pcRa(1),tro:'',lan:'Q',car:'Q',dri:'E',adi:'H',mar:'H'}[x]:PCO.rot(x))||'':''}}}
/* ---------- guia e opções ---------- */
PCO.guia=()=>{const t=(k,n)=>`<p><span>${k.map(q=>`<kbd>${q}</kbd>`).join(' ')}</span>${n}</p>`,g=PCO.dv==='g',B=PCO.simb(),m=PCO.mou();const c=g?[[t(['Direcional'],'Correr. Leve no dedo, trote; até o fim, arrancada.'),t([B[7]],'Arrancar na hora'),t([B[0]],'Passar'),t([B[3]],'Enfiada no espaço'),t([B[1]],'Chutar: segure e solte na faixa verde'),t([B[2]],'Lançar e cruzar'),t([B[5]],'Adiantar a bola'),t([B[4]],'Driblar'),t(['Direcional direito'],'Drible especial'),t([B[6]],'Proteger a bola')],[t([B[0]],'Roubar'),t([B[6]],'Marcar: segure para fechar a frente'),t([B[2]],'Carrinho'),t([B[4]],'Trocar de jogador'),t(['Start'],'Pausar')]]
 :m?[[t(['W A S D'],'Correr'),t(['Shift'],'Arrancar na hora'),t([pcRa(0)],'Passar para quem está no ponteiro ou naquele rumo'),t([pcRa(1)],'Chutar no canto apontado. Segure e solte na faixa verde'),t(['Q'],'Lançar e cruzar'),t(['R'],'Enfiada'),t(['E'],'Driblar'),t(['F'],'Adiantar a bola'),t(['C'],'Proteger a bola')],[t([pcRa(0)],'Roubar'),t([pcRa(1)],'Marcar: segure para fechar a frente'),t(['Q'],'Carrinho'),t(['E'],'Trocar para quem está no ponteiro'),t(['V'],'Trocar a câmera'),t(['Esc'],'Pausar'),t(['Shift',pcRa(0)],'Passe forte'),t(['Shift',pcRa(1)],'Chute colocado')]]
 :[[t(['Setas'],'Correr'),t(['Shift'],'Arrancar na hora'),t(['J'],'Passar para o lado das setas'),t(['K'],'Chutar: segure e solte na faixa verde. As setas escolhem o canto.'),t(['L'],'Lançar e cruzar'),t(['Y'],'Enfiada'),t(['I'],'Driblar'),t(['U'],'Drible especial'),t(['H'],'Adiantar a bola'),t(['O'],'Proteger a bola')],[t(['J'],'Roubar'),t(['H'],'Marcar: segure para fechar a frente'),t(['L'],'Carrinho'),t(['K'],'Trocar de jogador'),t(['N'],'Chute colocado'),t(['M'],'Chute rasteiro'),t([','],'Cavadinha'),t(['V'],'Trocar a câmera'),t(['Esc'],'Pausar')]];
 return`<div class="cmd pcg"><div><h3>Com a bola</h3>${c[0].join('')}</div><div><h3>Sem a bola${c[1].length>5?' e outros':''}</h3>${c[1].join('')}</div></div>${CPO.ajuda()}${PCO.esc()}`};
PCO.esc=()=>`<div class="wrap" style="margin-top:10px">${[[0,'Mouse e teclado'],[1,'Só teclado']].map(([v,t])=>`<button data-a="pcm" data-v="${v}" class="${(G.opt.pcm||0)===v?'on':''}">${t}</button>`).join('')}</div><p class="mut" style="margin:8px 0 0">Também funciona com controle de videogame: conecte e aperte um botão.</p>`;
A.pcm=v=>{G.opt.pcm=+v;save();PCO.dv=PCO.dv==='g'?'m':PCO.dv;const P=$('jbt');if(P)for(const b of P.children)b._pk='';const g=$('sc').querySelector('.pcg');if(g){const a=$('sc').querySelector('h1').outerHTML,b=[...$('sc').children].pop().outerHTML;$('sc').innerHTML=a+PCO.guia()+b}else{const y=$('sc').scrollTop;sheet(INFO.opt());$('sc').scrollTop=y}};
{const s=document.createElement('style'),mr=`url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='34' height='34'><g fill='none'><g stroke='#000' stroke-opacity='.75' stroke-width='5'><circle cx='17' cy='17' r='9'/><path d='M17 1v7M17 26v7M1 17h7M26 17h7'/></g><g stroke='#fff' stroke-width='2.500'><circle cx='17' cy='17' r='9'/><path d='M17 2v6M17 26v6M2 17h6M26 17h6'/></g></g><circle cx='17' cy='17' r='2' fill='#fff'/></svg>")}") 17 17,crosshair`;
s.textContent=`#jbt kbd{display:none}body.pc #full.jg.pcm #cg,body.pc #full.jg.pcm #gl{cursor:${mr}}body.pc #full.jg.pcm{cursor:${mr}}body.pc #full.jg button{cursor:pointer}
/* no computador os botões só mostram as teclas: menores, no canto, e o clique passa por eles */body.pc #full.jg.pcm #jbt{transform:scale(.76);transform-origin:right bottom;opacity:.86}body.pc #full.jg.pcm #jbt button{pointer-events:none}
body.pc #full.jg#full :is(#joy,#jgz){display:none!important}
body.pc #jbt kbd:not(:empty){position:absolute;left:50%;top:-9px;transform:translateX(-50%);display:grid;place-items:center;min-width:24px;height:22px;padding:0 6px;background:#fff;color:#14181c;font:700 14px/1 Raga Texto,Arial;box-shadow:0 1px 4px #0008;pointer-events:none}
body.pc #jbt kbd svg,.pcg kbd svg{width:14px;height:18px;display:block}#jbt kbd rect,.pcg kbd rect,#jbt kbd path,.pcg kbd path{fill:none;stroke:#14181c;stroke-width:2}#jbt kbd .c,.pcg kbd .c{fill:#d2202a;stroke:none}
.pcg h3{margin:4px 0 10px!important}.pcg p{display:grid;grid-template-columns:108px 1fr;gap:10px;align-items:center;margin:0 0 6px!important}.pcg p span{display:flex;gap:4px;justify-content:flex-end;flex-wrap:wrap}.pcg kbd{display:inline-grid;place-items:center;min-width:26px;min-height:26px;padding:2px 8px;background:#fff;color:#14181c;font:700 14px/1.1 Raga Texto,Arial;border:1px solid #0003;text-align:center}`;document.head.append(s)}
