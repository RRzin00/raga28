/* Água e fogo: a cidade desenhada de cabeça para baixo vira o espelho do mar, da piscina e da poça;
   o escape solta chama que brilha, o farol ilumina a rua e o poste acende o ar em volta. */
const AGU={ps:[],h:.06,k:0,on:0,n:0,Vr:new Float32Array(16),G:[],D:[],Q:[],
 /* tela do espelho: pequena, com níveis para embaçar o reflexo no chão áspero */
 alvo(E,w,h){const g=E.g,T=E.AT,fx=E.ci>2&&CIN.hdr(E)?1:0;if(T&&T.w===w&&T.h===h&&T.fx===fx)return T;if(T){g.deleteTexture(T.t);g.deleteFramebuffer(T.f);g.deleteRenderbuffer(T.z)}const t=g.createTexture(),f=g.createFramebuffer(),z=g.createRenderbuffer(),L=1+Math.floor(Math.log2(Math.max(w,h)));
  g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,L,fx?g.RGBA16F:g.RGBA8,w,h);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
  g.bindRenderbuffer(g.RENDERBUFFER,z);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT24,w,h);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,z);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('espelho');return E.AT={t,f,z,w,h,fx}},
 /* precisa de espelho agora? chuva no chão, mar na frente ou piscina perto */
 pede(e,to){if((W.ch||0)>.08)return .02;const x=to[0]-e[0],z=to[2]-e[2],l=Math.hypot(x,z)||1,fx=x/l,fz=z/l;for(const[a,b,r]of AGU.ps){if(r>40)continue;const X=a-e[0],Z=b-e[2],D=Math.hypot(X,Z);if(D<r+26&&(X*fx+Z*fz>-r))return .46}if(e[2]>158&&(fz>-.45||e[2]>228))return .11;return 0},
 /* liga os dados da água no programa da cidade */
 liga(E,u,night){const g=E.g,ok=!AGU.on&&E.AT&&AGU.k>0&&!AGU.mudo;g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,ok?E.AT.t:CIN.ruido(E));g.activeTexture(g.TEXTURE0);g.uniform1i(u.Rx,2);g.uniform1f(u.Rk,ok?AGU.k:0);g.uniformMatrix4fv(u.Vr,false,AGU.Vr);
  const f=!AGU.on&&typeof W!=='undefined'&&W.far&&W.inCar&&!W.fly&&E.nu9,s=Math.sin(W.ry||0),c=Math.cos(W.ry||0),d=W.moto?1.1:2.3;g.uniform4f(u.Fp,W.x+s*d,.78+(W.gy||0),W.z+c*d,f?.10+.62*Math.min(1,Math.max(0,night)*1.15):0);g.uniform3f(u.Fd,s*.995,-.085,c*.995)},
 /* desenha o mundo virado, cortado na linha da água */
 vira(E,eye,to,fov,sky,o,h){const g=E.g,cv=E.cv,q=E.ci>2?.42:.3,d=E.dens(),TA=E.tam(),w=Math.max(8,Math.round(TA.w*d*q)),H=Math.max(8,Math.round(TA.h*d*q)),T=AGU.alvo(E,w,H),C=AGU.c,e2=[eye[0],2*h-eye[1],eye[2]],fr=E.fr,cO=E.cOn;
  E.cOn=0;AGU.on=1;g.bindFramebuffer(g.FRAMEBUFFER,T.f);
  try{const f0=o.fog||[120,420];E.begin0(eye,to,fov,sky,{...o,vp:[w,H],ky:-1});
   const Vm=M4.mul(E.Vw,new Float32Array([1,0,0,0,0,-1,0,0,0,0,1,0,0,2*h,0,1])),P=E.Pj.slice();
   /* plano da água vira o corte da frente: nada que está embaixo aparece */
   const n=[Vm[4],Vm[5],Vm[6]],p=[Vm[4]*h+Vm[12],Vm[5]*h+Vm[13],Vm[6]*h+Vm[14]],D=-(n[0]*p[0]+n[1]*p[1]+n[2]*p[2])+.02;if(D<0){const Q=[(Math.sign(n[0])+P[8])/P[0],(Math.sign(n[1])+P[9])/P[5],-1,(1+P[10])/P[14]],k=2/(n[0]*Q[0]+n[1]*Q[1]+n[2]*Q[2]+D*Q[3]);P[2]=n[0]*k;P[6]=n[1]*k;P[10]=n[2]*k+1;P[14]=D*k}
   E.V=M4.mul(P,Vm);AGU.Vr.set(E.V);E.eye=e2;for(const B of[E.T,E.P,E.S]){g.useProgram(B.p);g.uniformMatrix4fv(B.u.V,false,E.V);if(B.u.Y)g.uniform3fv(B.u.Y,e2)}
   g.frontFace(g.CW);E.city0(...C);E.ceu();
   if(AGU.G.length){E.pix();const u=E.P.u;g.uniform1f(u.X,0);g.uniform1f(u.Sj,0);if(u.Fl)g.uniform1f(u.Fl,0);for(const[o,m,q,c,em]of AGU.G){if(q){g.uniformMatrix4fv(u.M2,false,q[1]);g.uniformMatrix4fv(u.M3,false,q[0]);g.uniform4f(u.Q,q[2],q[3],0,1)}E.set(o);g.uniformMatrix4fv(u.M,false,m);g.uniform4f(u.K,0,0,.0,0);g.uniform4f(u.C,c[0],c[1],c[2],em||0);g.drawArrays(g.TRIANGLES,0,o.n);if(q)g.uniform4f(u.Q,0,1,0,0)}}
   for(const a of AGU.D)E.draw(...a);for(const a of AGU.Q)E.quad(...a)}
  finally{AGU.on=0;E.cOn=cO;E.fr=fr;g.frontFace(g.CCW);g.disable(g.BLEND);g.depthMask(true);g.bindFramebuffer(g.FRAMEBUFFER,null)}
  g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,T.t);g.generateMipmap(g.TEXTURE_2D);g.activeTexture(g.TEXTURE0)}};
{const P=Eng.prototype,b0=P.begin,c0=P.city,v0=P.vis,s0=P.shadows,d0=P.draw,q0=P.quad,m0=P.mesh;
 P.begin=function(eye,to,fov,sky,o){AGU.mudo=1;
  if(o&&o.nu&&!o.vp&&this.g2&&this.qd&&!AGU.er&&!this.cErr&&(this.ci??3)>1&&AGU.c&&AGU.c[0]===CT&&AGU.vi&&typeof W!=='undefined'){let h=0;try{h=AGU.pede(eye,to);AGU.rec=h?1:0;if(h){if(this.ci>2&&!CELU||!(AGU.n++&1)||AGU.k===0)AGU.vira(this,eye,to,fov,sky,o,h);AGU.k=Math.min(1,AGU.k+.09)}else AGU.k=0}catch(e){console.warn('espelho',e);AGU.er=1;AGU.k=0}
   AGU.mudo=0}
  AGU.vi=0;AGU.G=[];AGU.D=[];AGU.Q=[];return b0.apply(this,arguments)};
 P.city=function(C,n,t,L){if(!AGU.on&&!AGU.mudo||this.cOn){AGU.c=[C,n,t,L];AGU.vi=1}if(this.cOn&&n>.35)AGU.postes(this,n);const r=c0.apply(this,arguments);this.ceu();return r};
 P.vis=function(o,far,fn){return v0.call(this,o,AGU.on?Math.min(far,this.eye[2]>150?230:120):far,fn)};
 P.shadows=function(){if(AGU.on)return;return s0.apply(this,arguments)};
 /* guarda o que se mexe perto da câmera, para o espelho do quadro seguinte */
 const perto=(E,x,z,r)=>{const e=E.eye;return(x-e[0])**2+(z-e[2])**2<r*r};
 P.mesh=function(o,m,c,em,gl,mt,pt,c2,kw){if(AGU.rec&&this.cOn&&!this.sh&&!AGU.on&&this.nu9&&AGU.vi&&AGU.G.length<420&&perto(this,m[12],m[14],38))AGU.G.push([o,m,this.m29,c,em]);return m0.call(this,o,m,c,em,gl,mt,pt,c2,kw)};
 P.draw=function(sh,p,s,c,ry,rx,rz,py,em){if(AGU.rec&&this.cOn&&!this.sh&&!AGU.on&&this.nu9&&AGU.vi&&AGU.D.length<260&&perto(this,p[0],p[2],70))AGU.D.push([sh,p,s,c,ry,rx,rz,py,em]);return d0.call(this,sh,p,s,c,ry,rx,rz,py,em)};
 P.quad=function(t,p,s,o){if(AGU.rec&&this.cOn&&!this.sh&&!AGU.on&&this.nu9&&AGU.vi&&o&&o.write&&AGU.Q.length<60&&perto(this,p[0],p[2],90))AGU.Q.push([t,p,s,o]);return q0.call(this,t,p,s,o)}}
/* luz dos postes acende o ar: os mais perto da câmera */
AGU.postes=(E,n)=>{const e=E.eye,t=E.cam.to,fx=t[0]-e[0],fz=t[2]-e[2],l=Math.hypot(fx,fz)||1,L=[],k0=Math.floor((e[0]+192)/64),j0=Math.floor((e[2]+192)/64);for(let i=k0-1;i<=k0+1;i++)for(let j=j0-1;j<=j0+1;j++){if(i<0||j<0||i>5||j>5)continue;const X=i*64-160,Z=j*64-160;for(const a of[-1,1])for(const q of[-1,1]){const x=X+a*24.8,z=Z+q*12,dx=x-e[0],dz=z-e[2],D=Math.hypot(dx,dz),f=(dx*fx+dz*fz)/l;if(f>-6&&D<70)L.push([x,5.95,z,(.042+.05*(W.ch||0))*n*Math.min(1,(70-D)/20),D-f*.35])}}L.sort((a,b)=>a[4]-b[4]);E.lamp=L.slice(0,6);E.lcor=[1,.80,.50]};
/* ---------- fogo do escape: a chama nasce azul e branca, fica laranja e some em fumaça ---------- */
const CHA={
 jato(x,y,z,dx,dz,f,n=2,az=0){for(let i=0;i<n;i++){const r=Math.random;POEI.poe(5,x+(r()-.5)*.07,y+(r()-.5)*.06,z+(r()-.5)*.07,{vx:dx*f*(.7+r()*.6)+(r()-.5)*.7,vy:.15+r()*.5,vz:dz*f*(.7+r()*.6)+(r()-.5)*.7,k:2.2,g:-1.6,T:.13+r()*.15,s:.09+r()*.05,s1:.20+r()*.16,az,a:.95})}},
 cor(p,h){const a=p.az||0,m=(A,B,q)=>A.map((v,i)=>v+(B[i]-v)*q),A=a?[1.6,3.4,9]:[8,6,3.2],B=[7,2.7,.42],C=[2.2,.42,.07];return h<.35?m(A,B,h/.35):m(B,C,(h-.35)/.65)},
 /* estouro ao tirar o pé: só em carro mexido ou esportivo, em alta */
 anda(d){if(!W.inCar||W.fly||W.tb>0||W.moto&&!(W.nit>0))return;const s=Math.sin(W.ry),c=Math.cos(W.ry),gy=W.gy||0,v=W.v||0,ac=v-(CHA.v0??v);CHA.v0=v;const sai=(k,f,n,az)=>{const b=-2.32;CHA.jato(W.x+c*k*.45+s*b,.36+gy,W.z-s*k*.45+c*b,-s,-c,f-v*.25,n,az)};
  if(W.nit>0&&!W.moto){for(const k of[-1,1])sai(k,7,2,1);return}
  const L=Lf(),tu=L.car&&L.car.tu||{},ok=!W.rent&&((tu.esc||0)+(tu.tur||0)>0||/sport|super|hiper/.test(CARS[L.car?.m]?.t||''));if(!ok)return;CHA.cd=(CHA.cd||0)-d;
  if(CHA.cd<0&&v>17&&ac<-.02&&!W.keys?.w){CHA.cd=1.4+Math.random()*1.6;CHA.r=2+(Math.random()*2|0);CHA.t=0}
  if(CHA.r>0&&(CHA.t-=d)<0){CHA.t=.07+Math.random()*.09;CHA.r--;for(const k of[-1,1])sai(k,3.6,5,0);SFX.burst&&SFX.burst(420,.09,.16,0,'lowpass')}}};
{const r0=POEI.rua;POEI.rua=function(d){r0.call(POEI,d);CHA.anda(d)}}
/* o carro suja com o uso: areia e chuva sujam mais. No posto dá para lavar */
A.lavar=()=>{const L=Lf(),c=L.car;if(!c||!pay(.01))return;c.sj=0;SFX.burst&&SFX.burst(1500,.9,.3,0,'highpass');if(POEI.L)for(let i=0;i<24;i++)POEI.poe(2,W.cx+(Math.random()-.5)*2.4,1.7,W.cz+(Math.random()-.5)*4,{vx:(Math.random()-.5)*2,vy:1.5,vz:(Math.random()-.5)*2,g:9,s:.02,c:[.85,.93,1],a:.8,T:.7});save();closeS();toast('Carro limpo e brilhando.')};
{const m0=meuCarro;meuCarro=function(E,car,cor,k,life,jx,d,t){const c=life.car;if(c&&W.inCar&&!W.rent&&!W.fly&&d<.2){const v=Math.abs(W.v||0),ar=W.z>186&&W.z<252;c.sj=Math.min(1,(c.sj||0)+v*d/(ar?1100:(W.ch||0)>.4?7000:20000))}E.sj=W.rent?.12:c&&c.sj||0;try{return m0.apply(this,arguments)}finally{E.sj=undefined}}}
