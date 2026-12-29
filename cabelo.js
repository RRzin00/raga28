/* Catálogo de cabelos: cada estilo é uma receita (volume, linha da testa, textura, degradê e peças extras). Índices são o formato do save: só acrescentar no fim. */
const g2=(x,s)=>Math.exp(-x*x/s/s),sst=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const HGR=['c','c','k','l','r','c','r','p','m','k','t','t','d'],HGN={c:'Curtos',d:'Degradê',l:'Médios e longos',k:'Cachos e crespos',t:'Tranças e dreads',p:'Presos',m:'Moicanos',r:'Raspados'};
const spk=(x,z,f=95)=>Math.abs(Math.sin(x*f)*Math.sin(z*f*.85+1)),mes=(x,y,z)=>Math.sin(x*75+z*40)*Math.sin(z*70-y*30);
/* t topo, s lados, y textura (1 liso, .5 cacheado, .4 crespo, .2 trança), c pintura na pele, o só no topo, dl abaixa a linha da testa, e volume extra, w faixa do moicano, X peças */
const HX=[
['Social','c',{t:.016,s:.007,c:4,e:(x,y,z,T)=>T*(.008*sst(.035,.0,x)-.02*g2(x-.036,.0045)*sst(-.06,0,z))}],
['Risca de lado','c',{t:.03,s:.007,c:4,e:(x,y,z,T)=>T*(.016*sst(.03,-.04,x)*sst(-.05,.05,z)-.034*g2(x-.036,.0045)*sst(-.06,0,z))}],
['Franja curta','c',{t:.013,s:.008,c:4,dl:.02}],
['Franja comprida','c',{t:.02,s:.012,c:4,dl:.046}],
['Militar','c',{flat:.387,s:.005,c:4}],
['Arrepiado','c',{t:.018,s:.006,c:4,e:(x,y,z,T)=>T*.03*spk(x,z)}],
['Penteado para trás','c',{t:.019,s:.009,c:4,e:(x,y,z,T)=>T*.004*Math.sin(x*230)}],
['Topete alto','c',{t:.018,s:.005,c:4,lf:.6,e:(x,y,z,T)=>T*.052*sst(-.01,.075,z)}],
['Pompadour','c',{t:.026,s:.004,c:2,lf:.3,e:(x,y,z,T)=>T*.045*g2(z-.055,.05)*(1-.25*g2(x,.014))}],
['Bagunçado','c',{t:.026,s:.012,c:4,dl:.012,e:(x,y,z,T)=>T*.014*mes(x,y,z)+.003*mes(z,x,y)}],
['Tigela','c',{t:.024,s:.022,c:4,dl:.045}],
['Franja de lado','c',{t:.024,s:.009,c:4,dl:x=>.052*sst(-.05,.045,x)}],
['Anos 90','c',{t:.027,s:.014,c:4,dl:x=>.048*sst(.01,.05,Math.abs(x)),e:(x,y,z,T)=>-T*.018*g2(x,.004)*sst(-.05,.02,z)}],
['Degradê baixo','d',{t:.013,s:.006,c:6,o:.2}],
['Degradê alto','d',{t:.015,s:0,c:5,o:.285}],
['Degradê com topete','d',{t:.018,s:0,c:5,o:.28,lf:.5,e:(x,y,z,T)=>T*.042*sst(-.01,.07,z)}],
['Degradê com franja','d',{t:.016,s:0,c:5,o:.275,dl:.022,e:(x,y,z,T)=>T*.007*mes(x,y,z)}],
['Degradê cacheado','d',{t:.032,s:0,y:.5,c:5,o:.27,n:3}],
['Degradê crespo','d',{t:.024,s:0,y:.4,c:5,o:.27,n:3}],
['Degradê com risco','d',{t:.015,s:0,c:7,o:.29}],
['Degradê dois riscos','d',{t:.015,s:0,c:8,o:.295}],
['Degradê para trás','d',{t:.028,s:0,c:5,o:.28,e:(x,y,z,T)=>T*.004*Math.sin(x*230)}],
['Degradê arrepiado','d',{t:.016,s:0,c:5,o:.28,e:(x,y,z,T)=>T*.03*spk(x,z)}],
['Degradê com raio','d',{t:.014,s:0,c:11,o:.295}],
['Undercut de lado','d',{t:.028,s:0,c:1,o:.275,e:(x,y,z,T)=>T*.022*sst(.02,-.06,x),X:[['cur',{a0:3.9,a1:5.3,yb:.17,y0:.3}]]}],
['Médio liso','l',{t:.02,s:.016,c:4,X:[['cur',{a0:1.3,yb:.1}]]}],
['Médio ondulado','l',{t:.024,s:.018,c:4,X:[['cur',{a0:1.3,yb:.08,wv:.011}]]}],
['Surfista','l',{t:.026,s:.018,c:4,dl:x=>.03*sst(.0,.05,x),e:(x,y,z,T)=>T*.01*mes(x,y,z),X:[['cur',{a0:1.2,yb:.05,wv:.016}]]}],
['Chanel','l',{t:.022,s:.018,c:4,dl:x=>.035*sst(-.02,.05,x),X:[['cur',{a0:.98,yb:.1,w:.104}]]}],
['Chanel com franja','l',{t:.022,s:.018,c:4,dl:.047,X:[['cur',{a0:.95,yb:.1,w:.104}]]}],
['Longo liso','l',{t:.02,s:.016,c:4,X:[['cur',{a0:1.12,yb:-.16}]]}],
['Longo ondulado','l',{t:.024,s:.018,c:4,X:[['cur',{a0:1.12,yb:-.15,wv:.015}]]}],
['Longo cacheado','l',{t:.032,s:.026,y:.5,c:4,n:2,X:[['cur',{a0:1.1,yb:-.12,wv:.02,y:.5,w:.112}]]}],
['Longo repartido','l',{t:.022,s:.017,c:4,dl:x=>.03*sst(.012,.05,Math.abs(x)),e:(x,y,z,T)=>-T*.018*g2(x,.004),X:[['cur',{a0:1.0,yb:-.14}]]}],
['Longo com franja','l',{t:.022,s:.017,c:4,dl:.047,X:[['cur',{a0:1.05,yb:-.15}]]}],
['Mullet','l',{t:.022,s:.006,c:4,e:(x,y,z,T)=>T*.008*mes(x,y,z),X:[['cur',{a0:2.25,yb:.015,wv:.006,y0:.24}]]}],
['Mullet cacheado','l',{t:.03,s:.005,y:.5,c:2,n:3,X:[['cur',{a0:2.25,yb:.02,wv:.014,y:.5,y0:.24}]]}],
['Roqueiro','l',{t:.036,s:.03,c:4,dl:x=>.035*sst(0,.05,Math.abs(x)),e:(x,y,z,T)=>.009*mes(x,y,z),X:[['cur',{a0:1.02,yb:-.1,wv:.018,w:.113}]]}],
['Cachos curtos','k',{t:.019,s:.013,y:.5,c:4,n:3}],
['Cachos volumosos','k',{t:.046,s:.038,y:.5,c:4,n:3}],
['Cachos com franja','k',{t:.034,s:.02,y:.5,c:4,n:3,dl:.032}],
['Cachos caídos','k',{t:.034,s:.028,y:.5,c:4,n:2,X:[['cur',{a0:1.15,yb:.05,wv:.018,y:.5,w:.112}]]}],
['Cachos de lado','k',{t:.03,s:.012,y:.5,c:4,n:3,e:(x,y,z,T)=>T*.024*sst(.03,-.05,x)}],
['Black curto','k',{t:.022,s:.018,y:.4,c:4,n:3}],
['Black médio','k',{t:.048,s:.042,y:.4,c:4,n:3}],
['Black gigante','k',{t:.115,s:.108,y:.4,c:4,n:3}],
['Black quadrado','k',{flat:.425,s:.007,y:.4,c:4,n:2}],
['Black com risca','k',{t:.044,s:.03,y:.4,c:4,n:3,e:(x,y,z,T)=>-T*.05*g2(x-.034,.006)}],
['Black alto','k',{t:.07,s:.006,y:.4,c:2,n:3}],
['Esponjinha','k',{t:.012,s:0,y:.4,c:5,o:.27,X:[['twi',{n:90,L:.02}]]}],
['Nagô','t',{c:13,t:.008,s:.007,y:.2,n:1,corn:150}],
['Nagô fina','t',{c:13,t:.007,s:.006,y:.2,n:1,corn:230}],
['Nagô em zigue-zague','t',{c:13,t:.009,s:.008,y:.2,n:1,corn:140,zz:1}],
['Nagô com coque','t',{c:13,t:.008,s:.007,y:.2,n:1,corn:150,X:[['bun',{y:.315,z:-.118,r:.036,k:.2}]]}],
['Nagô comprida','t',{c:13,t:.008,s:.007,y:.2,n:1,corn:150,X:[['cau',{n:9,yb:-.08}]]}],
['Tranças soltas curtas','t',{t:.011,s:.01,y:.4,c:4,n:1,X:[['loc',{n:70,L:.12,r:.0062}]]}],
['Tranças soltas longas','t',{t:.011,s:.01,y:.4,c:4,n:1,X:[['loc',{n:78,L:.3,r:.006}]]}],
['Dreads curtos','t',{t:.014,s:.012,y:.4,c:4,n:1,X:[['loc',{n:60,L:.06,r:.009,up:1}]]}],
['Dreads médios','t',{t:.014,s:.012,y:.4,c:4,n:1,X:[['loc',{n:60,L:.17,r:.009}]]}],
['Dreads longos','t',{t:.014,s:.012,y:.4,c:4,n:1,X:[['loc',{n:62,L:.31,r:.009}]]}],
['Dreads no topo','t',{t:.014,s:0,y:.4,c:5,o:.28,n:1,X:[['loc',{n:60,L:.05,r:.0085,tp:1}]]}],
['Dreads presos','t',{c:13,t:.01,s:.009,y:.2,n:1,corn:120,X:[['bun',{y:.31,z:-.115,r:.03,k:.2}],['rab',{y:.31,z:-.135,yb:.03,n:9}]]}],
['Trança única','t',{t:.015,s:.011,c:4,X:[['tra',{x:0,y:.2,z:-.115,yb:-.17,r:.021}]]}],
['Duas tranças','t',{t:.015,s:.011,c:4,e:(x,y,z,T)=>-T*.014*g2(x,.004),X:[['tra',{x:.06,y:.17,z:-.085,yb:-.12,r:.0165}],['tra',{x:-.06,y:.17,z:-.085,yb:-.12,r:.0165}]]}],
['Rabo de cavalo','p',{t:.013,s:.009,c:4,X:[['cav',{y:.27,z:-.115,yb:.0,r:.026}]]}],
['Rabo alto','p',{t:.013,s:.009,c:4,X:[['cav',{y:.345,z:-.085,yb:.05,r:.028,up:1}]]}],
['Rabo baixo','p',{t:.014,s:.01,c:4,X:[['cav',{y:.175,z:-.1,yb:-.1,r:.022}]]}],
['Rabo cacheado','p',{t:.013,s:.009,c:4,X:[['cav',{y:.31,z:-.105,yb:.06,r:.05,k:.5}]]}],
['Coque samurai','p',{t:.014,s:0,c:1,o:.27,X:[['bun',{y:.372,z:-.05,r:.027,k:1}]]}],
['Coque baixo','p',{t:.014,s:.01,c:4,X:[['bun',{y:.2,z:-.12,r:.036,k:1}]]}],
['Coque alto','p',{t:.013,s:.009,c:4,X:[['bun',{y:.385,z:-.03,r:.04,k:1}]]}],
['Dois coques','p',{t:.013,s:.009,c:4,e:(x,y,z,T)=>-T*.012*g2(x,.004),X:[['bun',{x:.062,y:.362,z:-.02,r:.029,k:1}],['bun',{x:-.062,y:.362,z:-.02,r:.029,k:1}]]}],
['Meio preso','p',{t:.018,s:.014,c:4,X:[['cur',{a0:1.3,yb:-.02}],['bun',{y:.335,z:-.105,r:.026,k:1}]]}],
['Puff crespo','p',{t:.01,s:.008,c:4,X:[['bun',{y:.395,z:-.05,r:.066,k:.4}]]}],
['Dois puffs','p',{t:.01,s:.008,c:4,X:[['bun',{x:.076,y:.36,z:-.03,r:.046,k:.4}],['bun',{x:-.076,y:.36,z:-.03,r:.046,k:.4}]]}],
['Maria-chiquinha','p',{t:.014,s:.01,c:4,e:(x,y,z,T)=>-T*.013*g2(x,.004),X:[['cav',{x:.088,y:.26,z:-.03,yb:.05,r:.021,sd:1}],['cav',{x:-.088,y:.26,z:-.03,yb:.05,r:.021,sd:-1}]]}],
['Moicano baixo','m',{t:.017,s:0,c:3,w:.026}],
['Moicano alto','m',{t:.09,s:0,c:3,w:.017}],
['Moicano largo','m',{t:.026,s:0,c:3,w:.042,lf:.3,e:(x,y,z,T)=>T*.02*sst(0,.07,z)}],
['Moicano crespo','m',{t:.036,s:0,y:.4,c:2,w:.034,n:3}],
['Moicano cacheado','m',{t:.036,s:0,y:.5,c:2,w:.036,n:3}],
['Moicano espetado','m',{t:.012,s:0,c:3,w:.015,X:[['esp',{}]]}],
['Moicano com trança','m',{t:.02,s:0,c:3,w:.026,X:[['tra',{x:0,y:.24,z:-.118,yb:-.05,r:.016}]]}],
['Moicano com riscos','m',{t:.022,s:0,c:8,w:.03}],
['Máquina com risco','r',{c:12}],
['Máquina com raio','r',{c:11}],
['Só na frente','r',{c:10}],
['Entradas','r',{t:.009,s:.006,c:4,dl:x=>-.034*g2(Math.abs(x)-.043,.017)}],
['Testa alta','r',{t:.007,s:.007,c:4,dl:-.034}],
['Calvo no topo','r',{c:9,t:0,s:.009,un:.272}],
['Calvo raspado','r',{c:9}]];
/* segunda leva de cortes: sempre no fim, para não mudar os saves */
HX.push(
['Corte do Jaca','d',{t:.013,s:0,c:5,o:.262,dl:.01}],
['Texturizado','d',{t:.02,s:0,c:5,o:.272,dl:.018,e:(x,y,z,T)=>T*.006*mes(x,y,z)}],
['Topete bagunçado','d',{t:.022,s:0,c:5,o:.278,lf:.4,e:(x,y,z,T)=>T*.03*sst(-.01,.07,z)}],
['Permanente com franja','d',{t:.02,s:0,y:.5,c:5,o:.268,n:2,dl:.012,X:[['mol',{n:74,L:.03,fr:.046,o:.268,ab:.016}]]}],
['Cachos definidos com degradê','d',{t:.018,s:0,y:.5,c:5,o:.272,n:2,X:[['mol',{n:80,L:.024,fr:.02,o:.272,ab:.02}]]}],
['Twists com degradê','d',{t:.01,s:0,y:.4,c:5,o:.272,n:1,X:[['twi',{n:84,L:.036}]]}],
['Dois blocos','c',{t:.026,s:.004,c:4,o:.262,dl:x=>.03*sst(.0,.05,Math.abs(x)),e:(x,y,z,T)=>-T*.012*g2(x,.005)*sst(-.04,.03,z)}],
['Lambido molhado','c',{t:.012,s:.007,c:4}],
['Cortina','c',{t:.026,s:.012,c:4,dl:x=>.05*sst(.008,.05,Math.abs(x)),e:(x,y,z,T)=>-T*.016*g2(x,.005)*sst(-.05,.02,z)}],
['Wolf cut','l',{t:.032,s:.02,c:4,dl:x=>.03*sst(.0,.05,Math.abs(x)),e:(x,y,z,T)=>T*.01*mes(x,y,z),X:[['cur',{a0:1.5,yb:.045,wv:.008,y0:.25}]]}],
['Mullet moderno','l',{t:.022,s:0,c:5,o:.268,dl:.012,X:[['cur',{a0:2.3,yb:.05,wv:.005,y0:.23}]]}],
['Cachos longos definidos','l',{t:.026,s:.022,y:.5,c:4,n:2,X:[['mol',{n:120,L:.2,fr:.05,ab:.02,vt:4.4,r:.0075,t:.0052}]]}],
['Cachos definidos','k',{t:.022,s:.016,y:.5,c:4,n:2,X:[['mol',{n:120,L:.04,fr:.03,ab:.018}]]}],
['Cachos médios definidos','k',{t:.026,s:.022,y:.5,c:4,n:2,X:[['mol',{n:120,L:.1,fr:.045,ab:.02,vt:3.2}]]}],
['Twists médios','t',{t:.012,s:.01,y:.4,c:4,n:1,X:[['loc',{n:78,L:.085,r:.0068,up:1}]]}],
['Dreads com degradê','t',{t:.014,s:0,y:.4,c:5,o:.272,n:1,X:[['loc',{n:58,L:.12,r:.0085,tp:1}]]}],
['Rabo com fios soltos','p',{t:.014,s:.01,c:4,e:(x,y,z,T)=>-T*.01*g2(x,.004)*sst(0,.05,z),X:[['cav',{y:.3,z:-.108,yb:.02,r:.028,up:1}],['fio',{L:.15}]]}],
['Coque com fios soltos','p',{t:.015,s:.011,c:4,X:[['bun',{y:.352,z:-.095,r:.037,k:1}],['fio',{L:.13}]]}],
['Moicano cacheado alto','m',{t:.03,s:0,y:.5,c:2,w:.036,n:2,X:[['mol',{n:150,L:.02,fr:.02,ab:.012,mw:.034}]]}]);
/* ponto do crânio numa direção que sai de (0,.215,0): lê a grade da cabeça */
const skP=(dx,dy,dz)=>{const P=HEADB().md,m=P.length-1,n=P[0].length,l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;const f=Math.max(-1.49,Math.min(1.53,Math.asin(Math.max(-1,Math.min(1,dy))))),t=Math.atan2(dx,dz);let s=t;for(let k=0;k<6;k++)s-=(s-.46*Math.sin(s)-t)/(1-.46*Math.cos(s));let j=(f+1.5)/3.04*m,i=(s+3.14159)/6.28318*n;const j0=Math.min(m-1,Math.floor(j)),i0=Math.floor(i),u=j-j0,w=i-i0,q=(a,b)=>{const p=P[a][((b%n)+n)%n];return Math.hypot(p[0],p[1]-.215,p[2])},R=(q(j0,i0)*(1-w)+q(j0,i0+1)*w)*(1-u)+(q(j0+1,i0)*(1-w)+q(j0+1,i0+1)*w)*u;return[dx*R,.215+dy*R,dz*R]};
/* uma mecha: gomo afinado na ponta. A quarta cor guarda a posição do fio, para o brilho seguir a mecha */
function mecha(b,C,N,w,h,sd,sh,pf=[.55,1,.96,.68,.05],ty=1){const m=C.length-1,V=C.map((c,k)=>{const a=C[Math.max(0,k-1)],e=C[Math.min(m,k+1)],T=[e[0]-a[0],e[1]-a[1],e[2]-a[2]],n=N[k],X=[n[1]*T[2]-n[2]*T[1],n[2]*T[0]-n[0]*T[2],n[0]*T[1]-n[1]*T[0]],l=Math.hypot(...X)||1,v=k/m,q=v*(pf.length-1),q0=Math.min(pf.length-2,Math.floor(q)),W=w*(pf[q0]+(pf[q0+1]-pf[q0])*(q-q0)),x=X.map(z=>z/l),g=sh*(.8+.24*v),f=h*W/w;const P=(s,u)=>[c[0]+x[0]*s*W+n[0]*u,c[1]+x[1]*s*W+n[1]*u,c[2]+x[2]*s*W+n[2]*u],U=(s,u)=>{const z=[x[0]*s+n[0]*u,x[1]*s+n[1]*u,x[2]*s+n[2]*u],L=Math.hypot(...z)||1;return z.map(y=>y/L)};return[[P(-1,0),U(-.85,.6),g*.7,sd],[P(-.15,f),U(-.12,1),g,sd+.42],[P(1,0),U(.85,.6),g*.7,sd+1],[P(0,-f*.7),U(0,-1),g*.45,sd+.5]]}),A=[];
 for(let k=0;k<m;k++)for(let i=0;i<4;i++){const i2=(i+1)%4,a=V[k][i],c=V[k][i2],d=V[k+1][i2],e=V[k+1][i];for(const t of[[a,c,d],[a,d,e]]){const[p,q,o]=t.map(v=>v[0]),u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],z=[o[0]-p[0],o[1]-p[1],o[2]-p[2]],g=[u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]],y=t.reduce((s,v)=>s+v[1][0]*g[0]+v[1][1]*g[1]+v[1][2]*g[2],0);for(const v of y<0?[t[0],t[2],t[1]]:t)A.push(...v[0],...v[1],v[2],1,ty,v[3])}}
 b.add(new Float32Array(A),[0,0,0],[1,1,1],null)}
/* sentido do penteado: f frente, b trás, s de lado, c dividido no meio, r a partir da coroa, u para cima, q topete */
const FLU={f:(x,y,z)=>[x*2.2,0,1],b:(x,y,z)=>[x*1.5,0,-1],s:(x,y,z,o)=>x>(o.pt??.034)?[1,-.3,.15]:[-1,0,.45],c:(x,y,z)=>[x<0?-1:1,0,.5],r:(x,y,z)=>[x,0,z+.03],u:(x,y,z)=>[x,0,z+.02],q:(x,y,z)=>[x*1.6,0,-1]};
/* espalha mechas sobre o crânio. th devolve [espessura, altura acima da linha do cabelo] */
function mecS(b,th,o){const n=o.n||84,r=rnd(o.sd||7),fl=FLU[o.f]||FLU.r,L0=o.L||.06,w0=o.w||.0125,lf=o.lf??.004,jt=o.j||0,m=5;for(let i=0;i<n;i++){const a=i*2.39996+.3*r(),ph=Math.acos(1-(i+.5)/n*(o.o?.62:1.12)),D=[Math.sin(a)*Math.sin(ph),Math.cos(ph),Math.cos(a)*Math.sin(ph)],q=skP(...D),k1=r(),k2=r(),k3=r(),[t0,d0]=th(...q);if(d0<.003||o.o&&q[1]<o.o+.014||o.mw&&Math.abs(q[0])>o.mw||t0<.004)continue;const sid=o.o?0:sst(.318,.285,q[1])*(q[2]>.045?0:1);if(sid>.5&&o.ns)continue;
  let g=fl(...q,o);{const l=Math.hypot(...g)||1;g=g.map(v=>v/l)}g=[g[0]*(1-sid)+0*sid,g[1]*(1-sid)-1*sid,g[2]*(1-sid)-.4*sid];if(jt){const c=(k1-.5)*jt*(1-.5*sid);g=[g[0]*Math.cos(c)+g[2]*Math.sin(c),g[1],g[2]*Math.cos(c)-g[0]*Math.sin(c)]}
  const L=(q[2]>.05&&o.fr?o.fr:L0)*(.78+.44*k2)*(sid?.8:1),C=[],N=[],up=(o.up||0)*(.7+.6*k3)*(1-sid),li=lf*(.5+k3)*(1-.6*sid);let p=q;if(up){const e=Math.hypot(q[0],q[1]-.215,q[2]),d=[q[0]/e,(q[1]-.215)/e,q[2]/e];for(let k=0;k<=m;k++){const v=k/m,c=q.map((x,j)=>x+d[j]*(t0-.006+up*v)+g[j]*L*v*v);C.push(c);const z=[d[0]*.35-g[0],d[1]*.35-g[1],d[2]*.35-g[2]],y=Math.hypot(...z)||1;N.push(z.map(x=>x/y))}mecha(b,C,N,w0*(.75+.5*k1),.006,i*1.37+1,.86+.24*k2,[1,.92,.7,.4,.04]);continue}for(let k=0;k<=m;k++){const v=k/m,e=Math.hypot(p[0],p[1]-.215,p[2]),dr=[p[0]/e,(p[1]-.215)/e,p[2]/e],S=skP(...dr),[tk,dk]=th(...S),of=(dk>-.004?Math.max(tk,.0025):.0035)-.0035+(k?.004+li*v*v:0),c=S.map((x,j)=>x+dr[j]*of);C.push(c);N.push(dr);const s=dr[0]*g[0]+dr[1]*g[1]+dr[2]*g[2];let T=g.map((x,j)=>x-dr[j]*s);const l=Math.hypot(...T)||1,st=L/m;p=S.map((x,j)=>x+T[j]/l*st);if(o.cv){const cc=o.cv*(k3-.5);g=[g[0]*Math.cos(cc)+g[2]*Math.sin(cc),g[1],g[2]*Math.cos(cc)-g[0]*Math.sin(cc)]}}
  mecha(b,C,N,w0*(.75+.5*k1),(o.h||.0042)*(sid?.7:1),i*1.37+1,.86+.24*k2)}}
/* cachos de verdade: molas que descem do crânio */
function molas(b,th,o,lo){const n=lo?o.n*.4|0:o.n,r=rnd(11),R=o.r||.0062,tr=(o.t||.0046)*(lo?1.35:1),S=lo?3:4,m=lo?6:10;for(let i=0;i<n;i++){const a=i*2.39996,ph=Math.acos(1-(i+.5)/n*(o.o?.6:1.1)),q=skP(Math.sin(a)*Math.sin(ph),Math.cos(ph),Math.cos(a)*Math.sin(ph)),k1=r(),k2=r(),[t0,d0]=th(...q);if(d0<.004||o.o&&q[1]<o.o+.01||t0<.004)continue;const e=Math.hypot(q[0],q[1]-.215,q[2]),D=[q[0]/e,(q[1]-.215)/e,q[2]/e],fr=q[2]>.045,L=(fr?o.fr||o.L*.6:o.L)*(.75+.5*k1),h=Math.hypot(q[0],q[2]+.02)||1,X=[q[0]/h,0,(q[2]+.02)/h],tn=o.vt||2.4,ring=[];
  for(let k=0;k<=m;k++){const v=k/m,ou=Math.min(1,v*2.2),c=[q[0]+D[0]*(t0-.004)+X[0]*(.014+(o.ab||.012)*k2)*Math.sin(ou*1.57),q[1]+D[1]*(t0-.004)+.008*Math.sin(ou*3.14)-L*Math.max(0,v-.12),q[2]+D[2]*(t0-.004)+X[2]*(.014+(o.ab||.012)*k2)*Math.sin(ou*1.57)],an=v*tn*6.283+k2*6.283,rr=R*(.4+.6*Math.min(1,v*3)),cc=[c[0]+Math.cos(an)*rr,c[1],c[2]+Math.sin(an)*rr],z=tr*(v>.93?.5:1);ring.push([...Array(S)].map((_,j)=>{const g=j/S*6.283;return[cc[0]+Math.cos(g)*z*Math.cos(an),cc[1]+Math.sin(g)*z*1.15,cc[2]+Math.cos(g)*z*Math.sin(an)]}))}
  b.add(loft(ring),[0,0,0],[1,1,1],[.8+.25*k1,1,.5])}}
/* cachos antigos: molinhas por cima da casca */
const MCA={2:{n:120,L:.022,fr:.016,ab:.014},'Degradê cacheado':{n:84,L:.022,fr:.02,o:.27,ab:.016},'Mullet cacheado':{n:100,L:.03,fr:.02,ab:.014},'Cachos curtos':{n:110,L:.018,fr:.012,ab:.012},'Cachos volumosos':{n:130,L:.03,fr:.024,ab:.016},'Cachos com franja':{n:120,L:.03,fr:.034,ab:.014},'Cachos caídos':{n:120,L:.075,fr:.03,ab:.016,vt:3},'Cachos de lado':{n:110,L:.026,fr:.022,ab:.014},'Longo cacheado':{n:130,L:.17,fr:.04,ab:.018,vt:4.2,r:.007},'Moicano cacheado':{n:150,L:.02,fr:.018,mw:.034,ab:.01}};
/* penteado de cada estilo: chave é o índice salvo */
const MEC={0:{f:'f',L:.05,j:.5,w:.011,lf:.003,fr:.03},1:{f:'q',L:.055,j:.3,w:.0125,lf:.013,o:.262},3:{f:'r',ns:1,L:.085,j:.3,w:.012,lf:.003,fr:.055},12:{f:'f',L:.045,j:.6,w:.0105,o:.268,lf:.004,fr:.03}};
{const M=(n,o)=>{const i=HX.findIndex(h=>h[0]===n);if(i<0)throw Error('cabelo '+n);MEC[13+i]=o};
M('Social',{f:'s',L:.075,j:.25,w:.012,lf:.002});M('Risca de lado',{f:'s',L:.08,j:.3,w:.013,lf:.004});M('Franja curta',{f:'f',L:.055,j:.35,w:.012,lf:.003,fr:.035});M('Franja comprida',{f:'f',L:.07,j:.3,w:.0125,lf:.004,fr:.058});
M('Arrepiado',{f:'u',L:.012,j:1.2,w:.0125,up:.042,n:110});M('Penteado para trás',{f:'b',L:.08,j:.16,w:.011,lf:.002});M('Topete alto',{f:'q',L:.055,j:.25,w:.0125,lf:.013});M('Pompadour',{f:'b',L:.09,j:.12,w:.013,lf:.003});M('Bagunçado',{f:'r',L:.055,j:2.4,w:.013,lf:.016,cv:.7,n:96,fr:.045});M('Tigela',{f:'r',L:.075,j:.15,w:.013,lf:.003,fr:.05});M('Franja de lado',{f:'s',pt:.045,L:.09,j:.25,w:.013,lf:.004,fr:.085});M('Anos 90',{f:'c',L:.085,j:.25,w:.013,lf:.004,fr:.08});
M('Degradê baixo',{f:'f',L:.045,j:.5,w:.0115,lf:.003,fr:.03});M('Degradê alto',{f:'f',L:.045,j:.6,w:.011,o:.29,lf:.004,fr:.03});M('Degradê com topete',{f:'q',L:.055,j:.25,w:.0125,lf:.013,o:.282});M('Degradê com franja',{f:'f',L:.055,j:.7,w:.012,o:.275,lf:.006,fr:.042});M('Degradê com risco',{f:'f',L:.045,j:.5,w:.011,o:.292,fr:.03});M('Degradê dois riscos',{f:'f',L:.045,j:.5,w:.011,o:.297,fr:.03});M('Degradê para trás',{f:'b',L:.085,j:.18,w:.0115,o:.282,lf:.003});M('Degradê arrepiado',{f:'u',L:.012,j:1.2,w:.0125,up:.042,n:110,o:.282});M('Degradê com raio',{f:'f',L:.04,j:.5,w:.011,o:.297,fr:.028});M('Undercut de lado',{f:'s',pt:.06,L:.095,j:.25,w:.013,o:.277,lf:.004});
for(const n of['Médio liso','Médio ondulado','Longo liso','Longo ondulado'])M(n,{f:'c',ns:1,L:.095,j:.2,w:.013,lf:.003,fr:.06});M('Surfista',{f:'c',ns:1,L:.09,j:.8,w:.013,lf:.007,cv:.5,fr:.07});for(const n of['Chanel com franja','Longo com franja'])M(n,{f:'r',ns:1,L:.085,j:.15,w:.013,lf:.003,fr:.056});M('Chanel',{f:'s',ns:1,pt:.03,L:.095,j:.18,w:.013,lf:.003,fr:.08});M('Longo repartido',{f:'c',ns:1,L:.1,j:.15,w:.013,lf:.003,fr:.08});M('Mullet',{f:'r',ns:1,L:.06,j:1.2,w:.013,lf:.009,cv:.4,fr:.04});M('Roqueiro',{f:'c',ns:1,L:.095,j:.9,w:.014,lf:.01,cv:.6,fr:.075});
for(const n of['Rabo de cavalo','Rabo alto','Rabo baixo','Coque baixo','Coque alto','Trança única'])M(n,{f:'b',L:.09,j:.1,w:.011,lf:.001,h:.003});M('Coque samurai',{f:'b',L:.085,j:.12,w:.011,o:.272,lf:.001,h:.003});M('Meio preso',{f:'b',ns:1,L:.09,j:.15,w:.012,lf:.002});M('Duas tranças',{f:'c',L:.08,j:.1,w:.011,lf:.001,h:.003});M('Maria-chiquinha',{f:'c',L:.08,j:.1,w:.011,lf:.001,h:.003});M('Dois coques',{f:'c',L:.08,j:.1,w:.011,lf:.001,h:.003});
M('Moicano baixo',{f:'q',L:.036,j:.5,w:.0115,lf:.012,mw:.024,n:280});M('Moicano largo',{f:'q',L:.036,j:.5,w:.0115,lf:.012,mw:.038,n:280});M('Moicano com riscos',{f:'q',L:.036,j:.5,w:.0115,lf:.012,mw:.028,n:280});M('Moicano com trança',{f:'b',L:.06,j:.3,w:.01,mw:.024,n:180});
M('Corte do Jaca',{f:'f',L:.04,j:.35,w:.0105,o:.264,lf:.002,fr:.03,n:96});M('Texturizado',{f:'f',L:.045,j:1.1,w:.0125,o:.274,lf:.01,fr:.042,cv:.5});M('Topete bagunçado',{f:'q',L:.05,j:1,w:.0135,lf:.022,o:.28,cv:.5});M('Dois blocos',{f:'c',L:.09,j:.4,w:.013,o:.264,lf:.007,cv:.3,fr:.08});M('Lambido molhado',{f:'b',L:.1,j:.06,w:.0085,lf:0,h:.0045,n:120});M('Cortina',{f:'c',L:.1,j:.3,w:.0135,lf:.006,cv:.3,fr:.1});M('Wolf cut',{f:'r',ns:1,L:.075,j:1.1,w:.0145,lf:.013,cv:.6,fr:.06,n:100});M('Mullet moderno',{f:'f',L:.05,j:.9,w:.0125,o:.27,lf:.007,fr:.042});M('Rabo com fios soltos',{f:'b',L:.09,j:.12,w:.011,lf:.001,h:.003});M('Coque com fios soltos',{f:'b',L:.09,j:.15,w:.011,lf:.002,h:.003})}

HX.forEach(([n,g])=>{HNOM.push(n);HGR.push(g)});HX.forEach(([,,p],i)=>{SCP[13+i]=p.c||0});
/* estilo parecido para os desenhos 2D */
const HB=h=>h<13||h===undefined?h:({c:0,d:12,l:3,k:9,t:10,p:7,m:8,r:4})[HGR[h]]??0;
Object.assign(HCOR,{n:[.38,.25,.15],d:[.6,.47,.3],t:[.68,.7,.74],a:[.08,.25,.72],p:[.88,.32,.55],v:[.1,.5,.24],m:[.72,.05,.07],x:[.36,.13,.6],o:[.9,.38,.05],y:[.93,.78,.16]});
const HCN={k:'Preto',b:'Castanho escuro',c:'Castanho',n:'Castanho claro',l:'Loiro',d:'Loiro escuro',r:'Ruivo',g:'Grisalho',w:'Platinado',t:'Prata',a:'Azul',p:'Rosa',v:'Verde',m:'Vermelho',x:'Roxo',o:'Laranja',y:'Amarelo'},MXN=['Sem mechas','Pontas loiras','Mechas loiras','Mecha na frente','Pontas azuis','Pontas rosas','Pontas vermelhas'],MXC=[null,[1,'l'],[2,'l'],[3,'w'],[1,'a'],[1,'p'],[1,'m']];
FDEF.mx=0;{const l0=lkF.bind(null);LKF=f=>({...l0(f),mx:f.mx||0})}
function hairX(E,id,lo){const p=HX[id-13]&&HX[id-13][2];if(!p||p.t===undefined&&p.flat===undefined)return null;const b=E.batch(),W=[1,1,1],O=[0,0,0],cl=(v,a,c)=>Math.max(a,Math.min(c,v)),ty=p.y||1,tp=p.t||0,sd=p.s||0,ns=lo?1:p.n||2,DL=typeof p.dl==='function'?p.dl:()=>p.dl||0;
 const bump=(x,y,z)=>Math.sin(x*160+Math.sin(y*130)*1.5)*Math.sin(y*150+Math.sin(z*120)*1.4)*Math.sin(z*155+Math.sin(x*110)*1.6),crv=ty>.35&&ty<.6;
 const th=(x,y,z)=>{const a=Math.abs(x),d=y-HL(x,z)+DL(x)*sst(.02,.05,z),T=sst(.275,.325,y),m=tp>.04&&crv?sst(.005,.04,d):sst(0,crv?.03:.016,d);let t=sd+(tp-sd)*T;if(p.o)t=Math.max(sd,tp*sst(p.o-.012,p.o+.028,y));if(p.w){t=tp*sst(p.w,p.w*.62,a)*(z>-.02||y>.2?1:.75)}if(p.flat){const u=(y-.235)/Math.hypot(x,y-.235,z+.01);t=y>.27?Math.max(sd,Math.max(0,p.flat-y)/Math.max(.45,u)*sst(.27,.31,y)):sd}if(p.un)t=sd*sst(p.un+.012,p.un-.012,y);if(p.e)t+=p.e(x,y,z,p.o?sst(p.o,p.o+.035,y):p.w?sst(p.w,p.w*.6,a):T);return[Math.max(0,t)*m,d,m]};
 const P=HEADB()[lo?'lo':'md'];for(let s=0;s<ns;s++){const k=1-s*(ty===.4?.05:.1),q=s===ns-1?1:[.42,.72][s];b.add(gridM(P,v=>{const[x,y,z]=v,[t,d,m]=th(x,y,z),c=[x,y-.235,z+.01],l=Math.hypot(...c);let r=t*k;if(crv)r+=(ty===.5?.0085:.0042)*bump(x,y,z)*m*Math.min(1,t/.01);r=d<-.02?-.004:Math.max(r,.0012);if(p.flat&&y>.255&&d>-.006){const u=sst(.255,.29,y)*sst(0,.01,d),w=1+(ty===.4?.16:.02)*u*Math.min(1,k);return[x*w,y+(p.flat-.006*s-y)*u*(1-.05*Math.hypot(x,z+.01)/.09),z*w,.95,1,ty]}const lf=p.lf?r*p.lf*sst(.02,.09,z):0,al=Math.min(crv?cl((d+.0045)/.012,-.6,1):cl((d+.003)/.011,-.6,1),p.w?(Math.abs(x)<p.w+.007?1:-.6):sd<.001||p.un?cl((t-.0016)/.004,-.6,1):1);return[x+c[0]/l*r,y+c[1]/l*r+lf,z+c[2]/l*r-lf*.5,.72+.28*sst(0,.02,t),al*(d>.02?q:1),p.corn?p.zz?.14:p.corn>200?.1:.06:ty]},v=>v[4]>-.5),O,W,null)}
 const loft0=(R,k)=>b.add(loft(R),O,W,[.95,1,k]),ring=(c,r,S,rz=r)=>[...Array(S)].map((_,i)=>[c[0]+Math.sin(i/S*6.283)*r,c[1],c[2]+Math.cos(i/S*6.283)*rz]),tube=(pts,r0,k=.2,en=.5)=>{const S=lo?4:6;if(lo)r0*=1.5;loft0(pts.map((q,i)=>ring(q,r0*(1-en*(i/(pts.length-1))**2),S)),k)};
 /* bola de cabelo com relevo */
 const ball=(o,r,k)=>{const m=lo?8:k===1?14:22,n=lo?10:k===1?18:28;b.add(gridM([...Array(m+1)].map((_,j)=>[...Array(n)].map((_,i)=>{const f=-1.5708+j/m*3.1416,t=i/n*6.2832,u=[Math.cos(f)*Math.sin(t),Math.sin(f),Math.cos(f)*Math.cos(t)],R=r*(1+(k===.4?.05*bump(u[0]*.12,u[1]*.12,u[2]*.12):k===.2?.07*Math.sin(f*7+t*2):.05*Math.sin(t*3+f*4)));return[o[0]+u[0]*R,o[1]+u[1]*R*(k===1?.86:1),o[2]+u[2]*R]})),v=>[v[0],v[1],v[2],.95,1,k]),O,W,null)};
 const X={
  cur(o){const n=lo?14:30,y0=o.y0||.275,a1=o.a1||6.2832-o.a0,ys=[0,.14,.3,.46,.62,.8,1],K=o.y||1,wv=o.wv||0,w=o.w||.099;const R=ys.map((v,j)=>[...Array(n)].map((_,i)=>{const u=i/(n-1),t=o.a0+(a1-o.a0)*u,fr=Math.max(0,Math.cos(t)+.35),yb=o.yb<.02?o.yb+(.03-o.yb)*Math.min(1,fr*3.2):o.yb,y=y0+(yb-y0)*v-(j>5?.012*Math.abs(Math.sin(i*1.7)):0),sh=.03*sst(.03,-.05,y),r=w+wv*Math.sin(y*58+i*.55)*Math.min(1,v*3)*.55+.004*Math.sin(i*2.3)*v+sh-(1-Math.min(1,v*5))*.006;return[Math.sin(t)*r*(1-.04*v),y,Math.cos(t)*r*1.06-.013-sh*.4]}));
   for(let j=0;j<R.length-1;j++)for(let i=0;i<n-1;i++){const q=[R[j][i],R[j][i+1],R[j+1][i+1],R[j+1][i]],nr=v=>{const l=Math.hypot(v[0],v[2])||1,e=wv?Math.cos(v[1]*58+i*.55)*.5:0;return[v[0]/l,e,v[2]/l]},A=[];for(const[f,sg]of[[[0,3,2,0,2,1],1],[[0,1,2,0,2,3],-1]])for(const g of f){const v=q[g],m=nr(v),s=sg>0?1:.95,row=j+(g>1?1:0),ed=i===0&&(g===0||g===3)||i===n-2&&(g===1||g===2);A.push(v[0]*s,v[1],v[2]*s,m[0]*sg,m[1]*sg,m[2]*sg,(sg>0?.94:.5)*(.86+.14*Math.min(1,row/2)),row===R.length-1?.3:ed?.55:1,K,K>.8?.6+(i+(g===1||g===2?1:0))*.21:0)}b.add(new Float32Array(A),O,W,null)}
   if(!lo&&K>.8){const rr=rnd(5),nm=Math.round((a1-o.a0)*7.5),at=(t,v,ex)=>{const fr=Math.max(0,Math.cos(t)+.35),yb=o.yb<.02?o.yb+(.03-o.yb)*Math.min(1,fr*3.2):o.yb,y=y0+(yb-y0)*v,ii=(t-o.a0)/(a1-o.a0)*(n-1),sh=.03*sst(.03,-.05,y),r=w+wv*Math.sin(y*58+ii*.55)*Math.min(1,v*3)*.55+.004*Math.sin(ii*2.3)*Math.min(1,v)+sh-(1-Math.min(1,v*5))*.006+ex;return[Math.sin(t)*r*(1-.04*v),y,Math.cos(t)*r*1.06-.013-sh*.4]};for(let i=0;i<nm;i++){const t=o.a0+.05+(a1-o.a0-.1)*(i+.2+.6*rr())/nm,alto=i%3!==1,v0=alto?.06:rr()*.45,v1=1+(.012+.045*rr())/Math.max(.08,y0-o.yb),C=[],N=[],s=(rr()-.5)*.12,fo=rr()*.004;if(alto)for(const y of[.352-.02*rr(),.326,.298]){const c=skP(Math.sin(t)*Math.sqrt(Math.max(.02,1-((y-.215)/.155)**2)),(y-.215)/.155,Math.cos(t)*Math.sqrt(Math.max(.02,1-((y-.215)/.155)**2))),l=Math.hypot(c[0],c[1]-.215,c[2]),d=[c[0]/l,(c[1]-.215)/l,c[2]/l],q=Math.max(.003,th(...c)[0])+(C.length?.0018+fo:-.004);C.push(c.map((x,j)=>x+d[j]*q));N.push(d)}for(let k=0;k<7;k++){const v=v0+(v1-v0)*k/6,tt=t+s*k/6;C.push(at(tt,v,k===0&&!alto?-.003:.0028+fo));N.push([Math.sin(tt),wv?.12*Math.cos(v*9+i):0,Math.cos(tt)])}mecha(b,C,N,.0125+.007*rr(),.0036,i*1.71+2,.84+.26*rr(),[.5,.95,1,1,.85,.5,.04])}}},
  bun(o){ball([o.x||0,o.y,o.z],o.r,o.k);if(!lo&&o.k===1){const c=[(o.x||0)*.93,.24+(o.y-.24)*.86,o.z*.86];b.add('sph',c,[o.r*1.1,o.r*.9,o.r*1.1],[.35,1,1])}},
  cav(o){const x=o.x||0,N=lo?5:10,K=o.k||1,P=[];for(let j=0;j<=N;j++){const v=j/N,ou=.03*Math.sin(Math.min(1,v*1.8)*1.57);P.push([[x+(o.sd||0)*(ou+.006*v),o.y+(o.up?.028*Math.sin(Math.min(1,v*3)*3.14):.006*Math.sin(v*3.14))+(o.yb-o.y)*v,o.sd?o.z-.004*v:o.z-ou*(o.y>.2?1.25:.7)-(o.yb<0?.02*v:0)],o.r*(.45+.75*Math.sin(Math.min(1,v*1.35+.12)*2.6))*(1-.55*v*v)])}
   const S=lo?7:14;if(K===1)loft0(P.map(([c,r])=>ring(c,r,S,r*.85)),1);else P.filter((_,j)=>j%2||lo).forEach(([c,r])=>ball(c,Math.max(.018,r*1.05),.5));b.add('sph',P[0][0],[.03,.026,.03],[.25,1,1])},
  tra(o){const N=lo?6:15,sg=Math.sign(o.x);for(let j=0;j<=N;j++){const v=j/N,y=o.y+(o.yb-o.y)*v,r=o.r*(1-.45*v*v),z=o.z-.03*sst(.0,.35,v)-.02*sst(.05,-.08,y);for(const s of lo?[0]:[-1,1])b.add('sps',[o.x+sg*.012*v+s*r*.42,y+s*(o.y-o.yb)/N*.25,z],[r*1.55,(o.y-o.yb)/N*1.55,r*1.6],[.95,1,1],0,0,s*.55)}b.add('sph',[o.x+sg*.012,o.yb-.012,o.z-.05],[o.r*.8,.045,o.r*.8],[.8,1,1])},
  loc(o){const n=lo?o.n*.45|0:o.n;for(let i=0;i<n;i++){const a=i*2.39996,u=Math.sqrt((i+.5)/n)*(o.tp?.72:1),x=Math.sin(a)*u*.083,z=Math.cos(a)*u*.1-.014,y=.362-.088*u*u,ou=Math.hypot(x,z)||1,fr=z>.035;if(fr&&u>.6&&Math.abs(x)<.058)continue;let L=o.L*(.86+.28*((i*7%10)/10));if(fr)L=Math.min(L,o.tp?L:Math.abs(x)>.04?.17:.045);const m=L>.12?7:5,pts=[];for(let j=0;j<m;j++){const q=j/(m-1),e=Math.min(1,q*(L>.15?3.2:1.7)),yy=y+(o.up?.02:.015)*Math.sin(Math.min(1,q*(L>.15?4:2))*3.14)-L*Math.max(0,q-.08),sh=.03*sst(.03,-.06,yy);pts.push([x+x/ou*(.02+.026*(1-u)+sh)*e+Math.sin(i*3+j)*.0025,yy-(.085-.085*u*u)*Math.min(1,q*2)*(L>.12?.9:.3),z+z/ou*(.02+.024*(1-u)+sh)*e])}tube(pts,o.r,.2,.35)}},
  mol(o){molas(b,(x,y,z)=>{const q=th(x,y,z);return o.mw&&Math.abs(x)>o.mw?[0,-1]:q},o,lo)},
  fio(o){for(const s of[-1,1])for(let i=0;i<(lo?1:2);i++){const C=[],N=[],L=o.L*(1-.3*i);for(let k=0;k<6;k++){const v=k/5,y=.292-L*v;C.push([s*(.058+.022*Math.sin(Math.min(1,v*1.6)*1.57)+.004*i),y,.078-.03*v-.012*i+.006*Math.sin(v*5)]);N.push([s*.75,0,.66])}mecha(b,C,N,.0085,.003,3+i+s,.95)}},
  twi(o){const n=lo?34:o.n;for(let i=0;i<n;i++){const a=i*2.39996,u=Math.sqrt((i+.5)/n)*.8,x=Math.sin(a)*u*.08,z=Math.cos(a)*u*.1-.014,y=.363-.075*u*u,l=Math.hypot(x,y-.24,z+.01);tube([0,.5,1].map(q=>[x+x/l*(.008+o.L*q)+Math.sin(i*5+q*3)*.003,y+(y-.24)/l*(.004+o.L*q),z+z/l*(.008+o.L*q)]),.0062,.2,.3)}},
  cau(o){for(let i=0;i<o.n;i++){const x=(i-(o.n-1)/2)*.0165;tube([0,1,2,3,4,5].map(j=>{const v=j/5,y=.19+(o.yb-.19)*v;return[x*(1+.25*v),y,-.095-.012*v-.028*sst(.05,-.06,y)+Math.abs(x)*.25]}),.0075,.2,.3)}},
  rab(o){for(let i=0;i<o.n;i++){const a=i/o.n*6.283,dx=Math.sin(a)*.018,dz=Math.cos(a)*.014;tube([0,1,2,3,4].map(j=>{const v=j/4;return[dx*(1+v),o.y+(o.yb-o.y)*v,o.z+dz-.022*Math.sin(Math.min(1,v*1.7)*1.57)]}),.0082,.2,.35)}},
  esp(){for(let i=0;i<7;i++){const a=-.62+i*.36,c=[0,.245+Math.cos(a)*.115,-.012-Math.sin(a)*.115],h=.085-.006*Math.abs(i-2),u=[Math.cos(a),-Math.sin(a)],N=5;loft0([...Array(N)].map((_,j)=>{const v=j/(N-1),r=.017*(1-v*.93);return[...Array(8)].map((_,k)=>{const t=k/8*6.283,s=Math.cos(t)*r*1.25;return[Math.sin(t)*r,c[1]+u[0]*(h*v)+u[1]*s*-1*-1,c[2]+u[1]*(h*v)+u[0]*s*-1]})}),1)}}};
 for(const[n,o]of p.X||[])X[n](o);if(!lo&&MEC[id])mecS(b,th,MEC[id]);{const q=!lo&&MCA[HX[id-13][0]];if(q)X.mol(q)}return b.build()}
/* só monta o cabelo quando alguém usa */
Eng.prototype.hairM=function(id,hi){const M=this.M;id=id||0;if(id<13)return(hi?M.hair:M.hairF)[id];const K=M.hx||(M.hx={}),k=id+(hi?'h':'l');return k in K?K[k]:K[k]=hairX(this,id,hi?0:1)};
const hMx=k=>{const m=MXC[k.mx||0];return m?[m[0],HCOR[m[1]]]:[0]};
/* escolha com categoria, usada no editor e na barbearia */
const cabUI=(f,g)=>`<div class="chips" style="padding:4px 0">${Object.entries(HGN).map(([k,t])=>`<button data-a="feg" data-v="${k}" class="${g===k?'on':''}">${t}</button>`).join('')}</div><div class="chips" style="padding:5px 0">${HNOM.map((t,i)=>HGR[i]===g?`<button data-a="fes" data-v="h:${i}" class="${f.h===i?'on':''}">${t}</button>`:'').join('')}</div>`;
const corUI=f=>`<div class="chips" style="padding:5px 0">${Object.keys(HCN).map(k=>`<button data-a="fes" data-v="c:${k}" aria-label="${HCN[k]}" style="background:rgb(${HCOR[k].map(x=>Math.round(x*255))});width:44px;min-height:44px;border:3px solid ${f.c===k?'#fff':'#fff5'}"></button>`).join('')}</div><div class="chips" style="padding:5px 0">${MXN.map((t,i)=>`<button data-a="fes" data-v="mx:${i}" class="${(f.mx||0)===i?'on':''}">${t}</button>`).join('')}</div>`;
A.feg=g=>{FE.g=g;feD();document.querySelectorAll('#fe .chips')[FE.cab?0:1].querySelector('.on')?.scrollIntoView({inline:'center',block:'nearest'})};
A.fesort=()=>{let h;do h=ri(HNOM.length);while(h===FE.f.h);FE.f.h=h;FE.g=HGR[h];feD();document.querySelectorAll('#fe .on').forEach(b=>b.scrollIntoView({inline:'center',block:'nearest'}));toast(HNOM[h])};
/* barbearia com espelho */
const lifeF=()=>{const L=Lf();if(G.pc)return{...faceOf(PL[G.pc.i])};return{...FDEF,s:2,h:L.hs||0,c:L.hk||'b',mx:L.mx||0,b:L.bb||0,bs:L.bbs||0,w:98}};
{const m0=ME;ME=(club,life)=>{const k=m0(club,life);if(!G)return k;if(G.pc){const f=lookOf(PL[G.pc.i],0);for(const q of['skin','hs','hair','beard','bs','ey','fw','fk','mx'])k[q]=f[q];return k}k.mx=life.mx||0;k.beard=(life.bb||0)/12;k.bs=life.bbs||0;if(life.hk)k.hair=HCOR[life.hk];return k}}
function cabine(){const f=lifeF();FE={cab:1,v:null,f,g:HGR[f.h],r:.3,z:1,o:JSON.stringify(f),b:0};$('sheet').hidden=true;full(`<div class="ui" id="cg"></div><button class="ui" id="exit" style="top:14px" data-a="back">Sair da barbearia</button><div class="ui pan" id="fe" style="z-index:3"></div>`);gest($('cg'),{move(dx){FE.r+=dx*.01},zoom(k){FE.z=clamp(FE.z*k,.75,2.4)},dbl(){FE.r=.3;FE.z=1}});feD();document.querySelectorAll('#fe .on').forEach(b=>b.scrollIntoView({inline:'center',block:'nearest'}));const c=C(),L=Lf();
 V.start((d,t)=>{if(!FE)return;const E=V.E,z=FE.z,k={...ME(c,L),ht:1};{const q=LKF(FE.f);for(const n of['skin','hs','hair','beard','bs','ey','fw','fk','mx'])if(G.pc||!['skin','fk','fw','ey'].includes(n))k[n]=q[n]}E.begin([0,1.64,1.5*z],[0,1.38+MEIO(.13)-(z-1)*.2,0],.62,[.3,.2,.16],{amb:[.64,.62,.62],sun:[.82,.76,.66],dir:[.45,.7,.75]});E.draw('box',[0,1.2,-1.6],[7,4,.1],[.36,.2,.15]);for(const x of[-1,0,1]){E.draw('box',[x*1.05,1.75,-1.52],[.8,1.15,.05],[.6,.68,.72],0,0,0,0,.25);E.draw('box',[x*1.05,1.1,-1.42],[.86,.06,.26],[.75,.6,.4]);for(let i=0;i<3;i++)E.draw('cyl',[x*1.05-.2+i*.2,1.22,-1.42],[.06,.18,.06],[[.8,.2,.2],[.9,.9,.9],[.2,.4,.7]][i])}E.draw('cyl',[0,-.05,0],[3,.1,3],[.2,.15,.12]);E.man(0,0,0,FE.r+Math.sin(t*.6)*.05,0,0,k)})}
{const d0=feD;feD=function(){if(!FE.cab)return d0();const f=FE.f,t=FE.tb||'h',ch=JSON.stringify(f)!==FE.o;$('fe').innerHTML=`${t==='h'?cabUI(f,FE.g):t==='c'?corUI(f):`<div class="chips" style="padding:4px 0">${[[0,'Sem barba'],[3,'Rala'],[6,'Média'],[9,'Cheia']].map(([v,n])=>`<button data-a="fes" data-v="b:${v}" class="${Math.abs(f.b-v)<1.6?'on':''}">${n}</button>`).join('')}</div><div class="chips" style="padding:5px 0">${[[0,'Completa'],[1,'Cavanhaque'],[2,'Bigode']].map(([v,n])=>`<button data-a="fes" data-v="bs:${v}" class="${f.bs===v?'on':''}">${n}</button>`).join('')}</div>`}<div class="chips" style="padding:5px 0">${[['h','Corte'],['c','Cor e mechas'],['b','Barba']].map(([v,n])=>`<button data-a="cabt" data-v="${v}" class="${t===v?'on':''}">${n}</button>`).join('')}<button data-a="fesort">Sortear</button></div><button class="pri" data-a="cabok" style="width:100%;max-width:460px" ${ch?'':'disabled'}>${ch?`Pagar ${ek(.05)} e sair com o visual`:'Escolha um visual novo'}</button>`}}
A.cabt=t=>{FE.tb=t;feD();document.querySelectorAll('#fe .on').forEach(b=>b.scrollIntoView({inline:'center',block:'nearest'}))};
A.cabok=()=>{if(!FE||!pay(.05))return;const f=FE.f,L=Lf();if(G.pc){G.look=G.look||{};G.look[G.pc.i]={...f}}else{L.hs=f.h;L.hk=f.c;L.hc='#'+HCOR[f.c].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('');L.mx=f.mx;L.bb=f.b;L.bbs=f.bs}add(4,0,.5);SFX.cash();save();A.back();toast('Visual novo: '+HNOM[f.h]+'!')};
{const e0=enter2;enter2=function(id){return id==='barba'?cabine():e0(id)}}
