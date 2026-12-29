/* Botões de ação: a pé (chutar, rolar, agachar, assobiar) e no carro (nitro, farol, olhar para trás). */
const peOK=()=>$('look')&&!W.inCar&&!W.fly&&!(W.tb>0)&&!(W.ko>0)&&!parado();
/* ---------- rolar: desvia rápido e gasta fôlego ---------- */
const ROLT=.62;
A.rola=()=>{if(!peOK()||W.rol>0||W.pu>0)return;if((W.fo??1)<.12)return toast('Sem fôlego. Respire um pouco.');const jx=(W.jx||0)+(W.keys.d?1:0)-(W.keys.a?1:0),jy=(W.jy||0)+(W.keys.w?1:0)-(W.keys.s?1:0);W.roa=Math.hypot(jx,jy)>.2?W.yaw+Math.atan2(-jx,jy):W.ry;W.ry=W.roa;W.rol=ROLT;W.em=null;W.emo=0;W.fo=Math.max(0,(W.fo??1)-.14);SFX.burst(500,.16,.35,0,'lowpass');SFX.burst(320,.12,.3,.34,'lowpass');buzz(15)};
/* ---------- agachar: anda devagar e a polícia enxerga menos ---------- */
const agaU=()=>{const b=$('aga');if(!b)return;b.classList.toggle('ap',!!W.aga);b.firstChild.textContent=W.aga?'Levantar':'Agachar'};
A.agac=()=>{if(!W.aga&&(!peOK()||W.rol>0||W.pu>0))return;W.aga=W.aga?0:1;SFX.burst(W.aga?420:620,.09,.12,0,'lowpass');W.em=null;W.emo=0;if(W.aga){W.cor=0;corU();if(!W.agT){W.agT=1;toast('Agachado: passos sem barulho, e a polícia só vê você de perto.')}}agaU();buzz(12)};
{const p0=A.pula,c0=A.corr,r0=A.ride,e0=A.emo;A.pula=()=>{if(W.rol>0)return;if(W.aga)return A.agac();p0()};A.corr=()=>{if(W.aga)A.agac();c0()};A.ride=()=>{W.aga=0;W.rol=0;W.tras=0;W.nit=0;W.vem=null;agaU();r0.call(A)};A.emo=k=>{W.aga=0;agaU();e0(k)};
 const i0=ctlIn;ctlIn=function(d){const r=i0(d);W.rol=Math.max(0,(W.rol||0)-d);W.kic=Math.max(0,(W.kic||0)-d);W.ass=Math.max(0,(W.ass||0)-d);W.agk=clamp((W.agk||0)+(W.aga&&!W.inCar&&!W.fly&&!(W.pu>0)&&!(W.tb>0)?d:-d)*5.5,0,1);if(W.rol>0&&!W.inCar&&!W.fly&&!parado()){const a=W.roa-W.yaw;return[-Math.sin(a),Math.cos(a)]}return r};
 const v0=ctlVel;ctlVel=function(m,d,jx,jy){if(W.aga){W.run=0;W.cor=0}const v=v0(m,d,jx,jy);return W.rol>0?8.6:W.aga?Math.min(2.3,v*.42):v}}
/* ---------- bola: conduzir andando, toque curto ou segurar para chutar forte ---------- */
const nochao=(z,x)=>(x===undefined?(z<190?.2:.1):chaoY(x,z))+.11;
A.bolap=()=>{const s=Math.sin(W.ry),c=Math.cos(W.ry);let x=W.x+s*.7,z=W.z+c*.7;if(!W.free(x,z,.15)){x=W.x;z=W.z}W.bl={x,y:nochao(z,x)+.35,z,vx:0,vy:0,vz:0,rx:0,cd:0};SFX.kick(.3)};
const chuP=()=>{if(!peOK()||W.rol>0)return;const b=W.bl;if(!b||Math.hypot(b.x-W.x,b.z-W.z)>1.9){A.bolap();if(!W.blT){W.blT=1;toast('Bola no pé! Toque para passar, segure para chutar forte.')}return}W.chg=.001};
const chuS=()=>{const k=W.chg;W.chg=0;chaU(0);if(!k||!peOK()||!W.bl)return;const b=W.bl;if(Math.hypot(b.x-W.x,b.z-W.z)>2.4)return;const p=clamp((k-.12)/.75,0,1),v=8+20*p,s=Math.sin(W.ry),c=Math.cos(W.ry);b.vx=s*v;b.vz=c*v;b.vy=1.2+6.2*p;b.cd=.55;W.kic=.42;W.em=null;W.aga=0;agaU();SFX.kick(p>.35?2:.8);buzz(p>.5?30:12)};
const chaU=p=>{const e=$('chu');if(e){e.style.setProperty('--p',p);e.classList.toggle('ap',!!W.chg)}};
function bolaV(E,C,d,t){const b=W.bl;if(W.chg){W.chg+=d;if(!peOK())W.chg=0;chaU(W.chg?clamp((W.chg-.12)/.75,0,1):0)}if(!b)return;const D=Math.hypot(b.x-W.x,b.z-W.z);if(D>150){W.bl=null;return}
 if(!parado()){b.cd=Math.max(0,b.cd-d);const g=nochao(b.z,b.x);let dom=0;
  if(!W.inCar&&!W.fly&&!b.cd&&D<1.25&&b.y<g+.5&&!(W.tb>0)&&!(W.rol>0)){/* conduzindo */const l=W.v>.5?.72+.2*Math.sin(W.ph*2):.55,x=W.x+Math.sin(W.ry)*l+Math.cos(W.ry)*-.08,z=W.z+Math.cos(W.ry)*l+Math.sin(W.ry)*.08,k=Math.min(1,d*9);if(W.free(x,z,.13)){if(W.v>.5||Math.hypot(b.vx,b.vz)>.6||D<.4){const px=b.x,pz=b.z;b.x+=(x-b.x)*k;b.z+=(z-b.z)*k;b.rx+=Math.hypot(b.x-px,b.z-pz)/.11}b.vx=Math.sin(W.ry)*W.v;b.vz=Math.cos(W.ry)*W.v;dom=1;const n=Math.floor(W.ph/3.14);if(W.v>.5&&n!==b.n){b.n=n;SFX.kick(.25)}}}
  if(!dom){const n=Math.ceil(Math.hypot(b.vx,b.vz)*d/.25)||1,e=d/n;for(let i=0;i<n;i++){if(!W.free(b.x+b.vx*e,b.z,.12,b.y)){if(Math.abs(b.vx)>2)SFX.kick(.5);b.vx*=-.6}else b.x+=b.vx*e;if(!W.free(b.x,b.z+b.vz*e,.12,b.y)){if(Math.abs(b.vz)>2)SFX.kick(.5);b.vz*=-.6}else b.z+=b.vz*e}
   b.vy-=11*d;b.y+=b.vy*d;const v=Math.hypot(b.vx,b.vz);if(b.y<g){b.y=g;if(b.vy<-1.2){SFX.kick(Math.min(.6,-b.vy*.07));b.vy*=-.58}else b.vy=0;b.vx*=1-Math.min(1,d*1.1);b.vz*=1-Math.min(1,d*1.1);if(v<.25)b.vx=b.vz=0}b.rx+=v*d/.11;if(v>.05)b.ry=Math.atan2(b.vx,b.vz);
   const bate=(B,r,q,h)=>{if(b.y>h)return;const a=toca([[b.x,b.z]],.13,B,r);if(!a)return;b.x+=a.x*a.p;b.z+=a.z*a.p;const w=b.vx*a.x+b.vz*a.z;if(w<0){b.vx-=1.55*w*a.x;b.vz-=1.55*w*a.z}if(q&&-w>13&&!(q.cai>0)){derruba(q,-a.x,-a.z,6);toast('Bolada! Peça desculpa.');add(1,0)}else if(-w>3)SFX.kick(.7)};
   for(const q of C.cars)if(q.X!==undefined&&Math.hypot(q.X-b.x,q.Z-b.z)<8){bate(cirV(q.X,q.Z,q.R,q.t==='bus'?10.4:4.4,.92),.92,0,q.t==='bus'?3:1.5);const k=q.w||0;if(k>1&&toca([[b.x,b.z]],.4,cirV(q.X,q.Z,q.R,4.4,.92),.92)){b.vx+=Math.sin(q.R)*k*.5;b.vz+=Math.cos(q.R)*k*.5;b.vy=2.5}}
   if(Math.hypot(W.cx-b.x,W.cz-b.z)<4){bate(cirV(W.cx,W.cz,W.cry,4.5,.95),.95,0,1.5);if(W.inCar&&Math.abs(W.v)>2&&toca([[b.x,b.z]],.4,cirV(W.x,W.z,W.ry,4.5,.95),.95)){b.vx=Math.sin(W.ry)*W.v*1.3;b.vz=Math.cos(W.ry)*W.v*1.3;b.vy=3}}
   for(const q of C.ped)if(q.px!==undefined&&!(q.cai>0)&&Math.abs(q.px-b.x)<1&&Math.abs(q.pz-b.z)<1)bate([[q.px,q.pz]],.26,q,1.9)}}
 if(D<95){E.quad(E.blob,[b.x,nochao(b.z,b.x)-.08,b.z],[.42,.42]);const k=b.k||.22;E.mesh(E.hi().ball,M4.trs([b.x,b.y,b.z],[k,k,k],b.ry||W.ry,b.rx%6.283),[1,1,1],.12,.12);E.gloss0()}}
/* ---------- assobio: seu carro vem até você ---------- */
A.asso=()=>{if(!peOK()||W.ass>0)return;W.ass=.9;W.em=null;SFX.tone(1500,.16,.12,'sine',2500);SFX.tone(2500,.3,.12,'sine',1700,.18);const L=Lf(),r=naRua(W.x,W.z);if(!L.car&&!W.rent)return toast('Você ainda não tem carro. Compre um na concessionária.');if(W.vem)return;if(Math.hypot(W.cx-W.x,W.cz-W.z)<9)return toast('Seu carro já está aqui perto.');if(!W.rent&&L.fuel<=0)return toast('Seu carro está sem gasolina.');
 if(Math.hypot(r.x-W.x,r.z-W.z)>45)return toast('Chegue mais perto de uma rua para o carro alcançar você.');const s=(r.v?W.cz>W.z:W.cx>W.x)?1:-1,o=2.6*(r.v?(W.x>r.x?1:-1):(W.z>r.z?1:-1)),X=r.x+(r.v?o:0),Z=r.z+(r.v?0:o),a=s*34;let bx=X+(r.v?0:a),bz=Z+(r.v?a:0);const q=clamp(bx,-188,188),w=clamp(bz,-188,188);W.vem={x0:q,z0:w,x:X,z:Z,t:0};W.cry=r.v?(s>0?Math.PI:0):s>0?-Math.PI/2:Math.PI/2;W.cx=q;W.cz=w;toast('Seu carro está vindo!')};
const vemV=d=>{const v=W.vem;if(!v||parado())return;if(W.inCar){W.vem=null;return}/* para antes de encostar em você */const p=v.t;v.t=Math.min(1,v.t+d/2.8);const u=1-(1-v.t)**2,x=v.x0+(v.x-v.x0)*u,z=v.z0+(v.z-v.z0)*u;if(Math.hypot(x-W.x,z-W.z)<3.4){W.vem=null;SFX.tone(440,.12,.12,'square');return}W.sp=(W.sp||0)+Math.hypot(x-W.cx,z-W.cz)*2.8;W.cx=x;W.cz=z;if(v.t>=1){W.vem=null;SFX.tone(440,.1,.12,'square');SFX.tone(440,.14,.12,'square',0,.16)}};
/* ---------- carro ---------- */
A.nitr=()=>{if(!W.inCar||parado()||W.nit>0)return;if((W.nic??1)<1)return toast('Nitro carregando.');if(Lf().fuel<=0&&!W.rent)return toast('Sem gasolina.');W.nit=W.nid=carroA(Lf())?.nd||2.3;W.nic=0;SFX.burst(900,1.6,.5,0,'bandpass');SFX.tone(120,1.2,.12,'sawtooth',320);buzz([20,30,60])};
A.faro=()=>{if(!W.inCar)return;W.far=W.far?0:1;$('fab')?.classList.toggle('ap',!!W.far);SFX.tone(900,.04,.06,'square')};
const trasS=v=>{W.tras=v&&W.inCar?1:0;$('trb')?.classList.toggle('ap',!!W.tras)};
function carroV(E,life,d,t){const p=W.nic??1;if(!parado()){if(W.nit>0){W.nit-=d;const car=carroA(life);if(car&&W.inCar&&!W.hb&&!(W.ped<0)&&!W.keys.s&&!(W.pneu>0))W.v=Math.min(car.v*1.4,Math.max(W.v,0)+17*d);W.abl=Math.max(W.abl||0,.07)}else if(p<1)W.nic=Math.min(1,p+d/(carroA(life)?.nc||11))}
 const e=$('nib');if(e){const q=W.nit>0?W.nit/(W.nid||2.3):W.nic??1;if(Math.abs((e._p??-1)-q)>.02||q===1&&e._p!==1){e._p=q;e.style.setProperty('--p',q);e.classList.toggle('car',q<1&&!(W.nit>0))}}
 if(!W.inCar||W.fly)return;const s=Math.sin(W.ry),c=Math.cos(W.ry),P=(a,y,b)=>[W.x+c*a+s*b,y,W.z-s*a+c*b],P0c=P;
 if(W.far){for(const k of W.moto?[0]:[-1,1]){E.quad(E.glw,P(k*.8,.08,7.6),[5,13],{ry:W.ry,col:[1,.93,.72,.34]});if(!W.moto)E.draw('sph',P(k*.66,.66,2.16),[.26,.17,.12],[1,.97,.82],W.ry,0,0,0,1)}}
 if(W.nit>0)for(const k of W.moto?[0]:[-1,1]){const l=(W.moto?.5:.8)+.5*Math.abs(Math.sin(t*37+k)),P=W.moto?(a,y,b)=>[W.x+c*-.17+s*(b+1.4),.48,W.z-s*-.17+c*(b+1.4)]:P0c;E.draw('cone',P(k*.45,.36,-2.3-l*.4),[.24,l,.24],[.25,.6,1],W.ry,-1.5708,0,0,1);E.draw('cone',P(k*.45,.36,-2.3-l*.2),[.13,l*.5,.13],[1,.95,.8],W.ry,-1.5708,0,0,1)}}
/* ---------- desenho do boneco nas ações ---------- */
const poRol=u=>{const a=6.283*u*u*(3-2*u),q=Math.sin(Math.min(1,u*1.15)*Math.PI)**.5||0;return{rx:a,y:.46*(1-Math.cos(a))-.05*q,rz0:-.46*Math.sin(a),P:eP([-1.35*q,.12,.9*q+.2],[-1.35*q,.12,.9*q+.2],{ll:[-1.75*q,2.05*q+.05],lr:[-1.75*q,2.05*q+.05],y:-.42*q,lean:.75*q,hd:[0,.5*q]})}};
/* perna que alcança o ponto do chão: fx à frente, hh altura do quadril ao tornozelo */
const pernaI=(fx,hh)=>{const r=Math.min(.888,Math.hypot(fx,hh)),t=Math.atan2(fx,hh),q=Math.acos(r/.9);return[-(t+q),2*q]},agMx=(a,b,k)=>a.map((v,i)=>v+((b[i]||0)-v)*k);
/* agachado: parado fica com um joelho no chão; andando dá passos curtos com os pés firmes. k é o quanto já abaixou */
const poAga=(ph,v,k=1,t=0)=>{const w=Math.min(1,v/1.1),s=Math.sin(ph),c=Math.cos(ph),res=Math.sin(t*1.7)*.012,
 H0=.5,H1=.575+.02*Math.abs(c),pe=d=>pernaI(.05+.27*d*s,H1-.1-.13*Math.max(0,d*c)),
 L0=[-1.5,1.5],R0=[.12,1.62],ll=agMx(L0,pe(-1),w),lr=agMx(R0,pe(1),w),y=(H0-.88)*(1-w)+(H1-.9)*w+res,
 al=agMx([-1.02,-.02,.62],[-.72+.38*s,.16,1.05],w),ar=agMx([-.35,.2,1.05],[-.72-.38*s,.16,1.05],w),ln=.3*(1-w)+.5*w,
 S={al:[.02,.115,.27],ar:[.02,.115,.27],ll:[-.02,.05],lr:[-.02,.05]};if(k<1&&w>.1){const q=Math.sin(ph)*.5;S.ll=[q,.35];S.lr=[-q,.35]}
 return{P:eP(agMx(S.al,al,k),agMx(S.ar,ar,k),{ll:agMx(S.ll,ll,k),lr:agMx(S.lr,lr,k),y:y*k,lean:ln*k,hd:[.22*Math.sin(t*.9)*(1-w)*k,-.12*k]})}};
const poChu=u=>{const a=u<.3?.9*u/.3:.9-2.3*Math.min(1,(u-.3)/.3)*(1-Math.max(0,(u-.6)/.4)*.8);return{P:eP([-.75,.65,.4],[.55,.45,.4],{ll:[-.12,.3],lr:[a,u<.3?1.2*u/.3:Math.max(.08,1.2-4*(u-.3))],lean:.1-.2*Math.min(1,u*1.5),y:-.03,hd:[0,.2]})}};
const poAss=()=>({P:eP(ePb,[-1.25,-.1,2.15],{hd:[0,-.12]})});
function acaoV(E,x,y,z,k,d,t){if(W.tb>0||W.ko>0||W.pu>0)return false;const f=W.rol>0?poRol(1-W.rol/ROLT):W.kic>0?poChu(1-W.kic/.42):W.agk>.02?poAga(W.ph,W.v,W.agk*W.agk*(3-2*W.agk),t):W.ass>0&&W.v<.6?poAss():0;if(!f)return false;const P={...f.P};if(f.rx)P.rx=f.rx;const r=f.rz0||0;E.man(x+Math.sin(W.ry)*r,y+(f.y||0),z+Math.cos(W.ry)*r,W.ry,0,0,k,{P});return true}
{const p0=policia;policia=function(C,l,t,d){p0(C,l,t,d);vemV(d);bolaV(V.E,C,d,t);carroV(V.E,l,d,t)}}
/* ---------- botões ---------- */
Object.assign(eBic,{
 chu:silhE({...poChu(.55),b:[.1,.35,.95]},1.35),rol:'<path fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" d="M20.500 12a8.500 8.500 0 1 1-3-6.500"/><path fill="#fff" d="M20.500 1.500v7h-7z"/><circle cx="14.300" cy="9.800" r="2" fill="#fff"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M11 9.500c-2.500 1-3 4-1 5.500l3.500-1.500.5 3"/>',
 aga:silhE(poAga(.6,1),1.2),ass:'<path fill="#fff" fill-rule="evenodd" d="M1.500 8h13V11a6.500 6.500 0 1 1-12.200 3.200L1.500 12zM8.500 11.500a2.600 2.600 0 1 0 .01 0z"/><path fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" d="M17.500 7l3-3M18.500 11h4M11 5V1.500"/>',
 nit:'<path fill="#fff" fill-rule="evenodd" d="M13 1c1 4 6.500 6.500 6.500 13a7.500 7.500 0 0 1-15 0c0-3 1.500-5 3-6.500.3 1.500 1 2.300 2 2.500C9 6.500 10 3 13 1zM12.300 12c-.3 2-2.800 2.800-2.800 5.200a2.600 2.600 0 0 0 5.200 0c0-2-1.700-3-2.400-5.200z"/>',
 far:'<path fill="#fff" d="M13 4.500c5 0 9.500 3 9.500 7.500s-4.500 7.500-9.500 7.500c-1.500-2-2-4.500-2-7.500s.5-5.500 2-7.500z"/><path stroke="#fff" stroke-width="2.200" stroke-linecap="round" d="M8 6L2 7.500M7.500 10.200L1.500 11M7.500 14l-6 .8M8 18l-6 1.300"/>',
 tra:'<path fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" d="M8 3.500L3 8.500l5 5M3.500 8.500H14a6 6 0 0 1 0 12H9"/>'});
{const st=document.createElement('style');st.textContent=[['#chu','chu'],['#rol','rol'],['#aga','aga'],['#asb','ass'],['#nib','nit'],['#fab','far'],['#trb','tra']].map(([s,k])=>`body #full.cid#full ${s}{--bi:url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>${eBic[k]}</svg>`)}")}`).join('');document.head.append(st)}
{const g0=goCity;goCity=function(){W.rol=W.kic=W.ass=W.aga=W.agk=W.chg=W.tras=W.nit=0;W.vem=null;g0();if(!$('act'))return;const b=(id,a,n,l)=>`<button id="${id}"${a?` data-a="${a}"`:''} aria-label="${l}"><span>${n}</span></button>`;$('full').insertAdjacentHTML('beforeend',`<div class="ui acx" id="ac1">${b('asb','asso','Chamar','Assobiar e chamar o carro')}${b('aga','agac','Agachar','Agachar')}${b('chu','','Bola','Pegar a bola e chutar')}${b('rol','rola','Rolar','Rolar')}</div><div class="ui acx" id="ac2">${b('trb','','Atrás','Olhar para trás')}${b('fab','faro','Farol','Farol')}${b('nib','nitr','Nitro','Nitro')}</div>`);
 const seg=(b,f,g)=>{b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}f()});for(const n of['pointerup','pointercancel'])b.addEventListener(n,g);b.oncontextmenu=e=>e.preventDefault()};seg($('chu'),chuP,chuS);seg($('trb'),()=>trasS(1),()=>trasS(0));$('fab').classList.toggle('ap',!!W.far)}}
/* teclado */
const acT=e=>{if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||!$('look')||$('full').hidden)return 0;return e.key.toLowerCase()};
addEventListener('keydown',e=>{const k=acT(e);if(!k||e.repeat||parado()||$('emw'))return;if(W.fly)return;if(W.inCar){if(k==='n')A.nitr();else if(k==='l')A.faro();else if(k==='z')trasS(1)}else if(k==='z')A.agac();else if(k==='b')chuP();else if(k==='q')A.rola();else if(k==='t')A.asso()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='b'&&W.chg)chuS();if(k==='z'&&W.tras)trasS(0)});
{const s0=solta;addEventListener('blur',()=>{W.chg=0;trasS(0)})}
/* tela limpa: só o essencial aparece; o botão + abre e fecha o resto */
{const g0=goCity;goCity=function(){g0();if(!$('act'))return;const F=$('full');F.classList.toggle('mais',!!G.opt.mais);F.insertAdjacentHTML('beforeend',`<button class="ui" id="mab" data-a="maisb" aria-label="${G.opt.mais?'Menos botões':'Mais botões'}"></button>`)};
A.maisb=()=>{G.opt.mais=G.opt.mais?0:1;$('full').classList.toggle('mais',!!G.opt.mais);const b=$('mab');if(b)b.setAttribute('aria-label',G.opt.mais?'Menos botões':'Mais botões');buzz(10)};
let n=0;const p0=policia;policia=function(C,l,t,d){p0(C,l,t,d);if(++n%8)return;const F=$('full'),b=W.bl;F.classList.toggle('cbola',!!(b&&!W.inCar&&Math.hypot(b.x-W.x,b.z-W.z)<3))}}
/* partida: três botões à vista, o resto em Mais */
{const p0=play;play=function(...a){p0(...a);const m=$('mc');if(m&&!m.querySelector('.mmb')&&m.children.length>4)m.insertAdjacentHTML('beforeend','<button class="mmb" data-a="mmais">Mais</button>')}}
A.mmais=(v,b)=>{const m=$('mc');if(!m)return;const o=m.classList.toggle('ab');b.textContent=o?'Menos':'Mais'};
