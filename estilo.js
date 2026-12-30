/* Estilo de jogo: movimentação no jeito do FIFA 17 e ritmo de partida no jeito do PES 21.
   Só muda como os jogadores e a bola se comportam em campo. Visual, câmera, botões e modos continuam iguais.
   Em Opções dá para voltar para o original. */
const ESJ=()=>G&&G.opt&&G.opt.ejg!=null?G.opt.ejg:1,ESJN=['Original','FIFA 17 + PES 21'];
{const S=Sim.prototype,cl=(v,a,b)=>v<a?a:v>b?b:v,H=(a,b)=>Math.sqrt(a*a+b*b),R=Math.random,GA=.11,wr=a=>Math.atan2(Math.sin(a),Math.cos(a));
/* ---------- FIFA 17: arranque esperto e curva fechada devagar; em disparada o corpo carrega o peso e a curva abre ---------- */
const ac0=S.acel;S.acel=function(p,vx,vz,wx,wz,dt,k=1){if(!ESJ())return ac0.call(this,p,vx,vz,wx,wz,dt,k);const v=H(vx,vz),w=H(wx,wz),c=v>.6&&w>.6?(vx*wx+vz*wz)/(v*w):1;let m=v<3.5?1.28:v<5.5?1.12:1;if(v>6.6&&c<.75)m*=.8;if(w<v-.5&&c>.5)m*=1.08;return ac0.call(this,p,vx,vz,wx,wz,dt,k*m)};
/* quem você controla responde um pouco mais solto */
const ag0=S.agil;S.agil=function(p){const a=ag0.call(this,p);return ESJ()&&(p===this.u||this.HU&&this.hu(p))?a*1.06:a};
/* ---------- FIFA 17: bola colada andando, toque longo só em disparada reta ---------- */
const cz0=S.conduz;
const cz1=function(o,dt){const b=this.b,E=this.es(o)[0],a=this.ab(o);let rx=b.x-o.x,rz=b.z-o.z,l=H(rx,rz);
 const V=H(b.vx,b.vz),q=(1.3+.36*V)*dt;if(V<=q)b.vx=b.vz=0;else{b.vx*=1-q/V;b.vz*=1-q/V}b.x+=b.vx*dt;b.z+=b.vz*dt;b.y=GA;o.tt=(o.tt??9)+dt;rx=b.x-o.x;rz=b.z-o.z;l=H(rx,rz);
 const qx=o.qx||0,qz=o.qz||0,w=H(qx,qz),D=w>.7?[qx/w,qz/w]:[Math.sin(o.ry),Math.cos(o.ry)],vm=Math.max(w,o.v*.5),vira=o.td?Math.acos(cl(D[0]*o.td[0]+D[1]*o.td[1],-1,1)):9;
 /* rct: há quanto tempo ele corre no mesmo rumo. Virando ou cercado, toques curtos e bola colada; reto e solto, toques longos */if(vira>.3)o.rct=0;else o.rct=(o.rct||0)+dt;const lon=cl((o.rct-.18)/.45,0,1)*cl((o.v-5.3)/1.6,0,1)*(o.col?.35:1),per=.13+lon*(.17+(Math.min(vm,8.4)-3.4)*(.108-E*.008)),al=.86+E*.025,frente=rx*D[0]+rz*D[1];
 if(l<al&&(o.tt>=per||vira>.3||frente<.12&&w>1&&o.tt>.08||l<.24&&w>1&&o.tt>.08)){
  /* onde ele vai estar no próximo toque */
  const T=per,n=Math.ceil(T/.05),h=T/n,ag=this.agil(o);let x=o.x,z=o.z,vx=o.vx,vz=o.vz;for(let i=0;i<n;i++){[vx,vz]=this.acel(o,vx,vz,qx,qz,h,ag);x+=vx*h;z+=vz*h}
  const le=(w>.7?.31+Math.min(vm,8)*.019:.35)+(o.pesa||0),sd=(1-lon)*.05*(this.es(o)[2]>0?1:-1)+lon*.07*(o.pt=-(o.pt||1));o.pesa=0;
  let tx=x+D[0]*le+D[1]*sd,tz=z+D[1]*le-D[0]*sd;/* na virada a bola vem junto com o corpo, sem atravessar a perna */if(lon<.5){const a0=Math.atan2(rx,rz),a1=Math.atan2(D[0],D[1]),da=wr(a1-a0);if(Math.abs(da)>.9&&l>.12){const A=a0+Math.sign(Math.abs(da)>2.9?-(this.es(o)[2]):da)*Math.min(Math.abs(da),1.15),q=.44;tx=x+Math.sin(A)*q;tz=z+Math.cos(A)*q}}
  if(Math.abs(o.z)<33.9)tz=cl(tz,-33.75,33.75);if(Math.abs(o.x)<52.2&&Math.abs(tz)>3.4)tx=cl(tx,-52.2,52.2);
  const dx=(tx-b.x)/T,dz=(tz-b.z)/T,m=H(dx,dz),v0=Math.min(m+.5*(1.3+.36*m)*T,11);if(m>.05){b.vx=dx/m*v0;b.vz=dz/m*v0}else b.vx=b.vz=0;if(lon>.3||vira>.6)o.toq=(o.toq||0)+1;o.tt=0;o.td=D}
 else if(l>al){/* escapou um pouco: o pé busca a bola */const k=Math.min(1,dt*(3+(l-al)*14));b.x-=rx*k*(1-al/l);b.z-=rz*k*(1-al/l);b.vx+=(o.vx-b.vx)*k;b.vz+=(o.vz-b.vz)*k}
 if(l>2){b.o=null;b.lt=o;b.to=o;b.pas=null;o.cd=0;o.tt=9}};
S.conduz=function(o,dt){return(ESJ()?cz1:cz0).call(this,o,dt)};
/* ---------- PES 21: partida mais cadenciada, e o cansaço pesa mais no fim ---------- */
const vm0=S.vmx;S.vmx=function(p,ia){const v=vm0.call(this,p,ia);return ESJ()?v*.955*(1-(p.ft||0)*.0008):v};
/* ---------- PES 21: bola mais pesada no chão. Rola menos, e o passe pede a força certa ---------- */
const bo0=S.bola;S.bola=function(dt){bo0.call(this,dt);if(!ESJ())return;const b=this.b;if(b.o||b.net||b.y>.14||b.vy>.05)return;const V=H(b.vx,b.vz);if(V<.05)return;const k=Math.max(0,1-(.05+.011*V)*dt);b.vx*=k;b.vz*=k};
const tb0=S.tBola;S.tBola=function(D,vf){return tb0.call(this,ESJ()?D*1.05:D,vf)};
/* ---------- PES 21: mais disputa de corpo. Tirar a bola no pé fica um pouco mais difícil e o bote errado vira falta mais vezes ---------- */
const de0=S.desarma;S.desarma=function(w,o,q,fal){if(ESJ()&&o&&o.r!=='G'){q*=.93;fal=(fal||0)*1.15}return de0.call(this,w,o,q,fal)};
/* ---------- PES 21: companheiros pensam um pouco mais antes de se mostrar e preferem a linha de passe limpa ---------- */
const st0=S.step;S.step=function(...a){if(window.APT){APT.t=ESJ()?.24:.2;APT.f=ESJ()?3.1:2.8}return st0.apply(this,a)};
}
/* opção em Opções */
{const o0=INFO.opt;INFO.opt=()=>o0().replace('<h3 style="margin:18px 0 8px">Qualidade do 3D</h3>',`<h3 style="margin:18px 0 8px">Estilo de jogo em campo</h3><div class="wrap">${ESJN.map((t,v)=>`<button data-a="ejg" data-v="${v}" class="${ESJ()===v?'on':''}">${t}</button>`).join('')}</div><p class="mut" style="margin:8px 0 0">FIFA 17 + PES 21: movimentação mais solta e bola colada no pé, com partida mais cadenciada, bola mais pesada e mais disputa de corpo.</p>$&`);
 A.ejg=v=>{G.opt.ejg=+v;save();sheet(INFO.opt())}}
