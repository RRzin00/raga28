/* Visão: só vai para a tela o que a câmera enxerga.
   1. fora do campo de visão não desenha  2. atrás de prédio não desenha  3. longe, menos detalhe  4. árvore longe vira um plano com a foto dela */
const VSO={on:1,oc:1,N:720,oq:[],T:null,hw:3.2,a0:0,LM:null,
 /* distância até onde cada camada aparece: miudezas, peças pequenas, florzinhas, árvore de verdade */
 lim(E){const k=E.lv>1?1:E.lv?.82:.62;return{d1:46*k,d2:92*k,fd:92*k,ar:80*k}}};
VSO.H=new Float32Array(VSO.N*6);VSO.D=new Float32Array(VSO.N*6);VSO.C=new Uint8Array(VSO.N);
{const n=VSO.N;VSO.S9=new Float32Array(n+1);VSO.C9=new Float32Array(n+1);for(let i=0;i<=n;i++){VSO.S9[i]=Math.sin(i/n*6.283185307);VSO.C9[i]=Math.cos(i/n*6.283185307)}}
/* ---------- separa a cidade em camadas e quadras de 32 m, cada camada numa malha só ---------- */
VSO.CAM=['b','h','at','d2','d1','G','f','af','fd'];
VSO.monta=(E,P,A,tr)=>{const Q={},R={},oq=[];for(const k of VSO.CAM)R[k]=new Map();
 for(let i=0;i<P.length;i++){const o=P[i],[x,z,q,gr,oc]=A[i],b=EST.cx(o),m=Math.round(o[9]),M=Math.max(b[3]-b[0],b[4]-b[1],b[5]-b[2]);if(oc)oq.push(oc);
  const k=q>64?'G':gr?m===10?'af':'at':m===10?M<1.6?'fd':'f':M<.7?'d1':M<1.7?'d2':b[4]<=7.6?'b':'h',c=k==='G'?i:(Math.floor(z/32)+64)*256+Math.floor(x/32)+64;let e=R[k].get(c);if(!e)R[k].set(c,e={k:c,p:[],n:0,bb:b.slice(),x,z});else{const B=e.bb;for(let j=0;j<3;j++){if(b[j]<B[j])B[j]=b[j];if(b[j+3]>B[j+3])B[j+3]=b[j+3]}}e.p.push(o);e.n+=o.length}
 const list=[];let tot=0;for(const k of VSO.CAM){const L=[...R[k].values()].sort((a,b)=>a.k-b.k);let n=0;for(const c of L)n+=c.n;if(!n){Q[k]={v:null,L:[]};continue}const a=new Float32Array(n);let i=0;for(const c of L){c.i0=i/10;for(const o of c.p){a.set(o,i);i+=o.length}c.n/=10;c.p=null}const v=E.vboC(a);tot+=v.n;for(const c of L){c.v={pai:v,i0:c.i0,n:c.n};c.big=k==='G'?1:0;c.pq=k==='d1'||k==='fd'?1:0;list.push(c)}Q[k]={v,L}}
 /* prédio que tampa a vista: sai do chão, é reto e grande; o que está empilhado em cima dele continua o mesmo prédio */
 oq.sort((a,b)=>a[4]-b[4]);const OC=[];for(const o of oq){if(o[4]<=.6){OC.push([o[0],o[1],o[2],o[3],o[5]]);continue}for(const c of OC.slice())if(o[4]<=c[4]+.12&&o[5]>c[4]){const x0=Math.max(o[0],c[0]),x1=Math.min(o[1],c[1]),z0=Math.max(o[2],c[2]),z1=Math.min(o[3],c[3]);if(x1-x0>5&&z1-z0>5){if(x1-x0>(c[1]-c[0])*.9&&z1-z0>(c[3]-c[2])*.9){c[0]=x0;c[1]=x1;c[2]=z0;c[3]=z1;c[4]=o[5]}else OC.push([x0,x1,z0,z1,o[5]])}}}
 const V9=OC.filter(o=>o[4]>2.6).map(o=>[o[0]+.12,o[1]-.12,o[2]+.12,o[3]-.12,o[4]-.05]);
 const a=VSO.ult;if(a&&a.E===E){for(const k in a.Q)if(a.Q[k].v)E.free(a.Q[k].v);if(a.pl)E.free(a.pl.v)}
 const C={cam:Q,list,n:tot,oc:V9,arv:tr,pl:null};VSO.ult={E,Q,get pl(){return C.pl}};return C};
/* ---------- horizonte: em cada direção, até que altura os prédios da frente tampam ---------- */
VSO.prep=(E,oc)=>{const N=VSO.N,H=VSO.H,D=VSO.D,C=VSO.C,S9=VSO.S9,C9=VSO.C9,bw=6.283185307/N,e=E.eye,t=E.cam.to,ex=e[0],ey=e[1],ez=e[2],fx=t[0]-ex,fz=t[2]-ez,fh=Math.hypot(fx,fz)||1e-4,p=Math.atan2(t[1]-ey,fh),q=Math.cos(p)-E.cam.tf*Math.sin(Math.abs(p)),hw=q>.08?Math.atan2(E.cam.tf*E.cam.as,q)+.07:3.2;C.fill(0);VSO.a0=Math.atan2(fx,fz);VSO.hw=hw>3.1||E.rls?Math.min(3.2,hw+(E.rls?.4:0)):hw;VSO.ex=ex;VSO.ey=ey;VSO.ez=ez;VSO.fr=E.fr;VSO.E=E;
 const L=VSO.tmp||(VSO.tmp=[]);let nl=0;if(oc&&VSO.oc)for(const o of oc){const h=o[4]-ey;if(h<.4)continue;const x0=o[0]-ex,x1=o[1]-ex,z0=o[2]-ez,z1=o[3]-ez;if(x0<.6&&x1>-.6&&z0<.6&&z1>-.6)continue;const dn=Math.hypot(Math.max(x0,0,-x1),Math.max(z0,0,-z1));if(dn>210)continue;
  const ac=Math.atan2((x0+x1)/2,(z0+z1)/2);if(Math.abs(oW(ac-VSO.a0))>VSO.hw+1.5)continue;let lo=9,hi=-9;for(let i=0;i<4;i++){const r=oW(Math.atan2(i&1?x1:x0,i&2?z1:z0)-ac);if(r<lo)lo=r;if(r>hi)hi=r}
  const i0=Math.ceil((ac+lo)/bw),i1=Math.floor((ac+hi)/bw);if(i1<=i0)continue;const r=L[nl]||(L[nl]={e:new Float32Array(N+2)});let mf=0,ta=0;
  for(let i=i0;i<=i1;i++){const j=((i%N)+N)%N,s=S9[j],c=C9[j];let a=0,b=1e9;if(Math.abs(s)>1e-6){const u=x0/s,v=x1/s;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}if(Math.abs(c)>1e-6){const u=z0/c,v=z1/c;a=Math.max(a,Math.min(u,v));b=Math.min(b,Math.max(u,v))}const T=a<=b+.01&&a>0?a:1e9;if(i>i0){const tm=T>ta?T:ta;r.e[i-i0-1]=tm>1e8?-9:h/tm;if(tm<1e8&&tm>mf)mf=tm}ta=T}
  r.mf=mf;r.i0=i0;r.n=i1-i0;nl++}
 const I=VSO.idx||(VSO.idx=[]);I.length=nl;for(let i=0;i<nl;i++)I[i]=i;I.sort((a,b)=>L[a].mf-L[b].mf);
 for(const k of I){const r=L[k];for(let i=0;i<r.n;i++){const el=r.e[i];if(el<0)continue;const b=(((r.i0+i)%N)+N)%N,c=C[b],w=b*6;if(c&&el<=H[w+c-1])continue;if(c<6){H[w+c]=el;D[w+c]=r.mf;C[b]=c+1}else{H[w+5]=el;D[w+5]=r.mf}}}};
/* a direção entre lo e hi está toda tampada, até a altura el, por algo mais perto que dn? */
VSO.tampa=(lo,hi,el,dn)=>{const N=VSO.N,bw=6.283185307/N,m=(lo+hi)/2,d=oW(m-VSO.a0),l=(hi-lo)/2;let a=d-l,b=d+l;if(VSO.hw<3.1){if(a<-VSO.hw)a=-VSO.hw;if(b>VSO.hw)b=VSO.hw;if(b<=a)return true}const i0=Math.floor((VSO.a0+a)/bw),i1=Math.floor((VSO.a0+b)/bw);for(let i=i0;i<=i1;i++){const j=((i%N)+N)%N,w=j*6;let c=VSO.C[j]-1;while(c>=0&&VSO.D[w+c]>=dn)c--;if(c<0||VSO.H[w+c]<=el)return false}return true};
VSO.caixa=b=>{const x0=b[0]-VSO.ex,x1=b[3]-VSO.ex,z0=b[2]-VSO.ez,z1=b[5]-VSO.ez,dn=Math.hypot(Math.max(x0,0,-x1),Math.max(z0,0,-z1));if(dn<5)return false;const h=b[4]-VSO.ey,el=h>0?h/dn:h/Math.hypot(Math.max(-x0,x1),Math.max(-z0,z1)),ac=Math.atan2((x0+x1)/2,(z0+z1)/2);let lo=9,hi=-9;for(let i=0;i<4;i++){const r=oW(Math.atan2(i&1?x1:x0,i&2?z1:z0)-ac);if(r<lo)lo=r;if(r>hi)hi=r}return VSO.tampa(ac+lo,ac+hi,el+.003,dn)};
/* pessoa, carro, placa: uma bola de raio r em volta do ponto */
VSO.tapo=(E,x,y,z,r)=>{if(!VSO.oc||VSO.fr!==E.fr||VSO.E!==E)return false;const dx=x-VSO.ex,dz=z-VSO.ez,d=Math.hypot(dx,dz);if(d<r+7)return false;const h=y+r-VSO.ey,a=Math.atan2(dx,dz),w=Math.asin(Math.min(1,r/d));return VSO.tampa(a-w,a+w,(h>0?h/(d-r):h/(d+r))+.003,d-r)};
/* a caixa aparece na tela? */
VSO.ve=(v,b)=>{for(let k=0;k<5;k++){let a,c,d,e;if(k<2){const s=k?-1:1;a=v[3]+s*v[0];c=v[7]+s*v[4];d=v[11]+s*v[8];e=v[15]+s*v[12]}else if(k<4){const s=k>2?-1:1;a=v[3]+s*v[1];c=v[7]+s*v[5];d=v[11]+s*v[9];e=v[15]+s*v[13]}else{a=v[3];c=v[7];d=v[11];e=v[15]}if(a*(a>0?b[3]:b[0])+c*(c>0?b[4]:b[1])+d*(d>0?b[5]:b[2])+e<0)return false}return true};
VSO.dist=(e,b)=>Math.hypot(Math.max(b[0]-e[0],0,e[0]-b[3]),Math.max(0,e[1]-b[4]),Math.max(b[2]-e[2],0,e[2]-b[5]));
/* ---------- desenha a cidade ---------- */
VSO.pinta=(E,C,night,t,L)=>{const g=E.g,o=C.b,Q=o.cam,e=E.eye,v=E.V,esp=AGU.on,B=E.cityP(0),lz=VSO.lim(E),far=Math.min(E.fog[1]+20,[150,240,999][E.lv]||999,esp?e[2]>150?230:120:999);
 if(!esp)VSO.prep(E,o.oc);const oc=!esp&&VSO.oc,st=VSO.st={t:0,d:0};
 const liga=B=>{const u=B.u;g.useProgram(B.p);g.disable(g.BLEND);g.depthMask(true);E.mode=9;E.cur=null;g.uniformMatrix4fv(u.V,false,E.V);g.uniform3fv(u.Y,e);g.uniform3fv(u.F,E.sky);g.uniform3fv(u.L,E.sun);g.uniform3fv(u.A,L.amb);g.uniform3fv(u.D,L.sun);g.uniform2fv(u.G,E.fog);g.uniform1f(u.T,t%600);g.uniform1f(u.R,night);g.uniform1f(u.Wt,W.ch||0);g.uniform4fv(u.Uc,E.Uc);if(E.g2)AGU.liga(E,u,night)};
 const F=[[],[],[]],ver=(k,d0,d1)=>{/* o que está perto sai primeiro */F[0].length=F[1].length=F[2].length=0;for(const c of Q[k].L){const d=VSO.dist(e,c.bb);if(!c.big&&(d>d1||d<d0||d>far)||!VSO.ve(v,c.bb)||oc&&!c.big&&d>24&&VSO.caixa(c.bb))continue;F[d<40?0:d<95?1:2].push(c)}return F},
 solta=k=>{E.set(Q[k].v);for(const f of F)for(let i=0;i<f.length;){let a=f[i].i0,n=f[i].n,j=i+1;while(j<f.length&&f[j].i0===a+n)n+=f[j++].n;g.drawArrays(g.TRIANGLES,a,n);st.t+=n/3;st.d++;i=j}};
 liga(B);const la=esp?34:lz.ar;for(const k of['b','h','at','d2','d1','G']){if(!Q[k].v||esp&&k[0]==='d')continue;ver(k,-1,k==='d1'?lz.d1:k==='d2'?lz.d2:k==='at'?la:1e9);solta(k)}
 /* folhas: as de perto são vazadas, as de longe são cheias */
 const B2=E.cityP(1);let lg=0;for(const k of['f','af','fd']){if(!Q[k].v||esp&&k==='fd')continue;ver(k,-1,k==='fd'?lz.fd:k==='af'?la:1e9);if(!F[0].length&&!F[1].length&&!F[2].length)continue;if(!lg){lg=1;liga(B2)}solta(k)}
 VSO.planos(E,o,night,L,la,far,oc);
 if(night<.62&&C.sh&&!esp){E.shadows(()=>{g.uniformMatrix4fv(E.P.u.M,false,E.sh);E.vis(C.sh,E.lv>1?150:80,v=>{E.set(v);g.drawArrays(g.TRIANGLES,v.i0|0,v.n)})},.235)}
 if(night>.4)E.static(C.w)};
/* ---------- árvores em plano: a foto é tirada da própria árvore uma vez só ---------- */
VSO.foto=(E,A)=>{const g=E.g,W1=2048,H1=256,n=8,T=g.createTexture(),fb=g.createFramebuffer(),rb=g.createRenderbuffer(),o0=[E.V,E.eye,E.cur,E.mode];const vp=g.getParameter(g.VIEWPORT),f0=g.getParameter(g.FRAMEBUFFER_BINDING);
 g.bindTexture(g.TEXTURE_2D,T);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,W1,H1,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindRenderbuffer(g.RENDERBUFFER,rb);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,W1,H1);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,T,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,rb);
 try{if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('foto');g.viewport(0,0,W1,H1);g.disable(g.BLEND);g.depthMask(true);g.enable(g.DEPTH_TEST);g.clearColor(.2,.34,.14,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);const B=E.cityP(1),u=B.u;g.useProgram(B.p);
  g.uniform3fv(u.F,[1,1,1]);g.uniform3fv(u.L,[.12,.78,.61]);g.uniform3fv(u.A,[.74,.74,.74]);g.uniform3fv(u.D,[.56,.56,.56]);g.uniform2fv(u.G,[1e4,2e4]);g.uniform1f(u.T,0);g.uniform1f(u.R,0);g.uniform1f(u.Wt,0);g.uniform4fv(u.Uc,[1,1,1,0]);if(E.g2)AGU.liga(E,u,0);if(u.Fp)g.uniform4f(u.Fp,0,0,0,0);
  A.forEach((a,i)=>{if(i>=n)return;const w=a.w,h=a.h,cx=a.cx;/* cada árvore na sua faixa, vista de frente e reta */const X=(i+.5)/n*2-1,m=new Float32Array([2/n/w,0,0,0,0,2/h,0,0,0,0,-.02,0,X-cx*2/n/w,-1,0,1]),v=E.vbo(a.m);g.uniformMatrix4fv(u.V,false,m);g.uniform3fv(u.Y,[cx,h*.45,60]);E.bind(v);g.drawArrays(g.TRIANGLES,0,v.n);E.free(v)});
 }finally{g.bindFramebuffer(g.FRAMEBUFFER,f0);g.deleteFramebuffer(fb);g.deleteRenderbuffer(rb);g.viewport(vp[0],vp[1],vp[2],vp[3]);if(E.g2)g.bindVertexArray(null);[E.V,E.eye]=o0;E.cur=null;E.mode=9}
 g.bindTexture(g.TEXTURE_2D,T);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return T};
VSO.progP=E=>{const k=E.leve?'PL':'PN';if(E[k])return E[k];const P=E[k]=E.pr(`attribute vec3 p,n;attribute vec4 c;uniform mat4 V;uniform vec3 Y,L;varying vec2 q,s;varying vec3 W,X;varying float f,j;void main(){vec2 d=normalize(Y.xz-p.xz+1e-4);vec3 r=vec3(d.y,0.,-d.x);W=p+r*(n.x*c.x+c.z)+vec3(0.,n.y*c.y,0.);q=vec2((c.w+n.x+.5)/8.,n.y);s=vec2(n.x*2.,n.y);X=r;j=n.z;gl_Position=V*vec4(W,1.);f=gl_Position.w;}`,`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 q,s;varying vec3 W,X;varying float f,j;uniform sampler2D Tx;uniform vec3 Y,F,L,A,D;uniform vec2 G;uniform float R;
`+(E.leve?'':CEUF)+`void main(){vec4 t=texture2D(Tx,q,-.8);if(t.a<.42)discard;vec3 b=t.rgb,v=normalize(Y-W);float y=clamp((s.y-.62)*2.7,-1.,1.),x=s.x*.92,z=sqrt(max(0.,1.-x*x-y*y));vec3 n=normalize(X*x+vec3(0.,y,0.)+vec3(v.x,0.,v.z)*z*.9);if(j>.5)n=normalize(vec3(n.x*.5,.9,n.z*.5));
float d=max(dot(n,L),0.),at=max(dot(-v,L),0.);vec3 c=b*(A*(.86+.1*n.y)+D*(d*.62+.26))+b*D*vec3(1.25,1.45,.3)*step(.3,s.y)*(at*at*.5*(1.-d)+max(-dot(n,L),0.)*.22);c+=b*vec3(1.25,.92,.52)*smoothstep(.25,.7,R)*.16;
`+(E.leve?`c=mix(c,min(c,vec3(1.))*min(c,vec3(1.))*(3.-2.*min(c,vec3(1.))),.2);c-=max(c-.82,0.)*.55;gl_FragColor=vec4(mix(c,F,clamp((f-G.x)/(G.y-G.x),0.,1.)),1.);}`:`float fg=clamp((f-G.x)/(G.y-G.x),0.,1.)*.95;if(fg>.002)c=mix(c,ceuF(-v),fg);gl_FragColor=vec4(c,1.);}`));return P};
VSO.planos=(E,o,night,L,la,far,oc)=>{const A=o.arv;if(!A||!A.L.length||o.pe)return;const g=E.g;if(!o.pl)try{const T=VSO.foto(E,A.mod),L2=A.L.map(a=>{const m=A.mod[a.m],w=m.w*a.s,h=m.h*a.s;return{...a,w,h,bb:[a.x-w*.6,0,a.z-w*.6,a.x+w*.6,h,a.z+w*.6],k:(Math.floor(a.z/32)+64)*256+Math.floor(a.x/32)+64}}).sort((a,b)=>a.k-b.k),R=[];const q=[[-.5,0],[.5,0],[.5,1],[-.5,0],[.5,1],[-.5,1]];let c=null;const B=[];for(const a of L2){if(!c||c.k!==a.k){c={k:a.k,i0:R.length/10,n:0,bb:a.bb.slice()};B.push(c)}for(let j=0;j<3;j++){c.bb[j]=Math.min(c.bb[j],a.bb[j]);c.bb[j+3]=Math.max(c.bb[j+3],a.bb[j+3])}for(const[x,y]of q)R.push(a.x,.05,a.z,x,y,A.mod[a.m].pal?1:0,a.w,a.h,A.mod[a.m].cx*a.s,a.m);c.n+=6}o.pl={v:E.vbo(R),L:B,T}}catch(e){console.warn('planos',e);o.pe=1;return}
 /* a mesma quadra troca de árvore para plano na mesma distância */
 const Q=o.pl,af=new Map();for(const c of o.cam.af.L)af.set(c.k,c);const V8=[];for(const c of Q.L){const m=af.get(c.k),d=VSO.dist(E.eye,(m||c).bb);if(d<=la||d>far||!VSO.ve(E.V,c.bb)||oc&&VSO.caixa(c.bb))continue;V8.push(c)}if(!V8.length)return;
 const P=VSO.progP(E),u=P.u;g.useProgram(P.p);g.disable(g.BLEND);g.depthMask(true);g.disable(g.CULL_FACE);E.mode=9;E.cur=null;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,Q.T);g.uniform1i(u.Tx,0);g.uniformMatrix4fv(u.V,false,E.V);g.uniform3fv(u.Y,E.eye);g.uniform3fv(u.F,E.sky);g.uniform3fv(u.L,E.sun);g.uniform3fv(u.A,L.amb);g.uniform3fv(u.D,L.sun);g.uniform2fv(u.G,E.fog);g.uniform1f(u.R,night);if(u.Uc)g.uniform4fv(u.Uc,E.Uc);E.set(Q.v);
 for(let i=0;i<V8.length;){let a=V8[i].i0,n=V8[i].n,j=i+1;while(j<V8.length&&V8[j].i0===a+n)n+=V8[j++].n;g.drawArrays(g.TRIANGLES,a,n);VSO.st.t+=n/3;VSO.st.d++;i=j}g.enable(g.CULL_FACE)};
/* ---------- gente, carros, placas e enfeites atrás de prédio também não são desenhados ---------- */
{const P=Eng.prototype,d0=P.draw,q0=P.quad,k0=P.car,m0=P.moto,h0=P.man,f0=P.foraT;
 P.draw=function(sh,p,s,c,ry,rx,rz,py,em){if(this.cdd&&!this.sh&&VSO.tapo(this,p[0],p[1],p[2],.87*Math.max(s[0],s[1],s[2])+(py?Math.abs(py):0)))return;return d0.call(this,sh,p,s,c,ry,rx,rz,py,em)};
 P.quad=function(t,p,s,o){if(this.cdd&&!this.sh&&VSO.tapo(this,p[0],p[1],p[2],.72*Math.max(s[0],s[1])))return;return q0.call(this,t,p,s,o)};
 P.car=function(x,y,z,...a){if(this.cdd&&!this.sh&&VSO.tapo(this,x,y+.8,z,a[2]==='bus'?6:3))return;return k0.call(this,x,y,z,...a)};
 P.moto=function(x,y,z,...a){if(this.cdd&&!this.sh&&VSO.tapo(this,x,y+.8,z,1.7))return;return m0.call(this,x,y,z,...a)};
 P.man=function(x,y,z,...a){if(this.cdd&&!this.sh&&VSO.tapo(this,x,y+.95,z,1.25))return;return h0.call(this,x,y,z,...a)};
 P.foraT=function(x,y,z,r){return f0.call(this,x,y,z,r)||!!this.cdd&&!this.sh&&VSO.tapo(this,x,y,z,r)}}

/* ---------- malhas leves para quem está longe: cabeça, mão, sola e roda ---------- */
{const B0=buildModels;buildModels=function(E){const M=B0(E),G=f=>{const b=E.batch();f(b);return b.build()},W=[1,1,1],O=[0,0,0];
  M.headL=G(b=>{b.add(gridM(HEADB().lx),O,W,W);b.add(col([[-.05,.076,.07,-.008],[.05,.055,.057,-.006],[.16,.048,.052,-.018]],6),O,W,W);for(const s of[-1,1])b.add('box',[s*.08,.207,-.005],[.018,.05,.03],W)});
  M.maoL=G(b=>b.add(col([[-.2,.022,.024],[-.26,.021,.036],[-.34,.015,.032],[-.38,.006,.012]],5),O,W,W));
  M.soleL=G(b=>b.add('box',[0,-.47,.05],[.076,.02,.24],W));
  M.wheelL=G(b=>{const r=(L,c)=>b.add(loft(L.map(([x,r])=>[...Array(12)].map((_,i)=>{const t=i/12*6.2832;return[x,Math.sin(t)*r,Math.cos(t)*r]})),false),O,W,c);r([[-.3,0],[-.3,.96],[-.22,1],[.22,1],[.31,.95],[.29,.72]],[.055,.055,.06]);r([[.29,.72],[.2,.6],[.19,.3]],[.6,.61,.65]);r([[.19,.3],[.26,.12],[.26,0]],[.7,.71,.75])});
  return M}}
/* ---------- torcida longe: cada torcedor vira um plano recortado, virado para a câmera ---------- */
VSO.TOR=(()=>{/* [x, y, cor, braço, sombra] em triângulos: calça, camisa, rosto, cabelo, mangas, braços e cachecol */
 const q=(a,b,c,d,k,m=0,l=[1,1,1,1])=>[[...a,k,m,l[0]],[...b,k,m,l[1]],[...c,k,m,l[2]],[...a,k,m,l[0]],[...c,k,m,l[2]],[...d,k,m,l[3]]],
 B=s=>[...q([s*.165,.43],[s*.275,.47],[s*.335,.68],[s*.245,.7],0,1,[.62,1.02,1.02,.6]),...q([s*.255,.69],[s*.33,.68],[s*.345,.95],[s*.27,.95],1,1,[.8,1.05,1.05,.8])],
 P=[...q([-.17,-.42],[.17,-.42],[.175,.03],[-.175,.03],3),...q([-.165,.02],[.165,.02],[.205,.36],[-.205,.36],0),...q([-.205,.36],[.205,.36],[.12,.52],[-.12,.52],0,0,[1,1,1.1,1.1]),...q([-.075,.5],[.075,.5],[.125,.69],[-.125,.69],1,0,[.95,.95,1.2,1.2]),...q([-.13,.685],[.13,.685],[.075,.8],[-.075,.8],2),...B(-1),...B(1)];
 return{P,C:q([-.42,.84],[.42,.84],[.42,1],[-.42,1],4,1)}})();
VSO.progT=E=>{const g=E.g;if(VSO.PT&&VSO.PT.g===g)return VSO.PT;const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,`attribute vec3 p,n;attribute vec4 c;uniform mat4 V;uniform float T,O;uniform vec3 L,A,D,Gr[5],Y;varying vec3 k;varying float f;
void main(){vec3 w=p;float t=floor(c.a+.0005)-1.,q=c.a-1.-t,g=floor(t*.5+.01),m=t-g*2.;vec3 e=Gr[int(g+.5)];
float o=O<-9.||g>2.5?0.:1.-smoothstep(.1,.42,abs(mod(atan(p.z*1.3,p.x)-O+3.1416,6.2832)-3.1416));e=max(e,vec3(o,0.,o));
float u=smoothstep(q*.8,q*.8+.2,e.x*1.02),r=fract(q*7.31+.13),a=smoothstep(r*.8,r*.8+.2,e.z*1.02),y=n.y,x=n.x;
if(m>.5){float l=max(0.,y-.47);y+=l*(mix(-.72,1.,a)-1.);x+=l*a*.36*sin(T*6.+q*5.);}
vec2 d=Y.xz-p.xz;d/=max(length(d),.01);vec2 s=vec2(d.y,-d.x);w.xz+=s*x+d*.1;w.y+=y;
w.y+=u*(e.y*abs(sin(T*5.2+q*1.7))+.02*sin(T*3.+q*30.))+(g>2.5?.2:-.3)*(1.-u);if(g>2.5)w.z+=u*.75;
w.xz+=.05*u*vec2(sin(T*2.1+q*20.),cos(T*1.7+q*25.));
float h=clamp(x*4.,-1.,1.)*.95;vec3 N=vec3(s.x*sin(h)+d.x*cos(h),0.,s.y*sin(h)+d.y*cos(h))*.93;
k=c.rgb*(A*.8+D*max(dot(N,L)*.92+max(L.y,0.)*.2+.04,0.));gl_Position=V*vec4(w,1.);f=gl_Position.w;}`));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,`precision mediump float;varying vec3 k;uniform vec3 F;uniform vec2 G;varying float f;vec3 cor(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.12),0.);vec3 d=min(c,vec3(1.));return mix(c,d*d*(3.-2.*d),.2)+max(c-1.,0.)*.5;}void main(){gl_FragColor=vec4(mix(cor(k),F,clamp((f-G.x)/(G.y-G.x),0.,1.)),1.);}`));
 ['p','n','c'].forEach((a,i)=>g.bindAttribLocation(p,i,a));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name.replace('[0]','');u[n]=g.getUniformLocation(p,n)}return VSO.PT={g,p,u}};
/* distância em que o torcedor de verdade vira plano */
VSO.lt=E=>E.lv>1?50:E.lv?38:24;
VSO.torc=(E,L)=>{const g=E.g,lm=VSO.lt(E),A=[],B=[];for(const c of L)if(EST.ve(E,c.bx,1.2)){const d=VSO.dist(E.eye,c.bx);c.pl&&!VSO.sT&&d>(c.pf?lm-4:lm)?(c.pf=1,B.push(c)):(c.pf=0,A.push(c))}
 if(A.length){const u=EST.usa(E,EST.prog(E).t);g.uniform3fv(u.Gr,EST.G.flat());g.uniform1f(u.O,EST.ola);for(const c of A)EST.des(E,c.v)}
 if(B.length){const P=VSO.progT(E),u=EST.usa(E,P);g.uniform3fv(u.Gr,EST.G.flat());g.uniform1f(u.O,EST.ola);g.uniform3fv(u.Y,E.eye);g.disable(g.CULL_FACE);for(const c of B)EST.des(E,c.pl);g.enable(g.CULL_FACE)}};
