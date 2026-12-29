/* Visual de desenho 3D: rosto em planos facetados, olhos grandes, sobrancelha em bloco, mãos e cabelo em volumes simples. */
/* anéis com poucos lados, alternando meia volta: vira uma malha de triângulos grandes. j = amassado do tecido */
function smF(L,n=9,e=1,m=1,disp,j=.0028){const h=(a,b)=>{const v=Math.sin(a*127.1+b*311.7+L.length*17.3)*43758.5453;return(v-Math.floor(v))*2-1};return loftA(L.map(([y,a,b,z=0,x=0],r)=>[...Array(n)].map((_,i)=>{const t=(i+.5*(r&1))/n*6.2832-3.1416,q=r>0&&r<L.length-3?j:0,k=q*h(r,i);let p=[x+(Math.max(.002,a)+k)*sp(Math.sin(t),e),y+(q?k*.9:0),z+(Math.max(.002,b)+k)*sp(Math.cos(t),e)];if(disp){const d=disp(p[0],p[1],p[2]-z);p=[p[0]+(d[0]||0),p[1]+(d[1]||0),p[2]+(d[2]||0)]}return p})))}
/* liga os anéis pela diagonal curta; a orientação sai do volume */
function loftA(R){const n=R[0].length,T=[],cen=r=>r.reduce((a,p)=>a.map((v,i)=>v+p[i]/n),[0,0,0]);for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n,a=R[j],b=R[j+1];if(j&1)T.push([a[i],b[k],b[i]],[a[i],a[k],b[k]]);else T.push([a[i],a[k],b[i]],[b[i],a[k],b[k]])}
 const c0=cen(R[0]),c1=cen(R[R.length-1]),l=R[R.length-1];for(let i=0;i<n;i++){const k=(i+1)%n;T.push([c0,R[0][k],R[0][i]],[c1,l[i],l[k]])}
 const nr=([A,B,C])=>{const u=B.map((v,i)=>v-A[i]),w=C.map((v,i)=>v-A[i]);return[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]};let vol=0;for(const t of T){const N=nr(t);vol+=(t[0][0]-c0[0])*N[0]+(t[0][1]-c0[1])*N[1]+(t[0][2]-c0[2])*N[2]}
 const S=new Map(),o=new Float32Array(T.length*30);let w=0;if(vol<0)for(const t of T)t.reverse();for(const t of T){const N=nr(t);for(const p of t){const s=S.get(p)||[0,0,0];S.set(p,s.map((v,i)=>v+N[i]))}}for(const t of T)for(const p of t){const s=S.get(p),q=Math.hypot(...s)||1;o.set([...p,s[0]/q,s[1]/q,s[2]/q,1,1,1,0],w);w+=10}return o}
/* metade do rosto: pontos e faces; o outro lado é espelhado */
const RP3={a0:[0,.086,.08],a1:[0,.1035,.1015],a2:[0,.121,.0965],a3:[0,.127,.1035],a4:[0,.1335,.1095],a5:[0,.14,.1035],a6:[0,.1465,.1105],a7:[0,.1525,.107],a8:[0,.167,.1055],a9:[0,.1695,.127],aA:[0,.182,.1375],aB:[0,.208,.1235],aC:[0,.2345,.1075],aD:[0,.2515,.111],aE:[0,.281,.108],aF:[0,.315,.0925],
b0:[.018,.0865,.077],b1:[.021,.1035,.0985],b2:[.0185,.1205,.095],b3:[.0155,.1275,.1015],b4:[.018,.1345,.1065],b5:[.018,.1402,.101],b6:[.0175,.147,.107],b7:[.0095,.1548,.1075],e:[.0355,.1462,.0885],
c0:[.0345,.0885,.066],c1:[.0395,.107,.0805],c2:[.039,.1265,.0855],d0:[.0495,.103,.04],d1:[.0565,.12,.052],j0:[.062,.122,.006],j1:[.0695,.139,.0135],k1:[.0745,.166,-.014],T:[0,.112,.018],T2:[.042,.125,-.004],
f:[.047,.1505,.083],g:[.0585,.153,.065],h:[.0715,.168,.028],w0:[.0155,.1675,.1015],w1:[.0225,.1735,.1065],w2:[.0185,.1895,.1085],t:[.0085,.1825,.1335],t0:[.0095,.1695,.123],r1:[.0095,.2085,.1165],r2:[.0105,.234,.102],v:[.0262,.1775,.0955],
i1:[.0135,.2245,.0965],i2:[.0235,.2378,.1005],i3:[.0375,.2408,.0985],i4:[.0515,.2365,.0895],i5:[.0598,.2265,.0775],i6:[.0515,.2158,.0845],i7:[.037,.2125,.092],i8:[.0225,.2158,.0955],
o1:[.0125,.2495,.109],o2:[.0265,.2555,.1105],o3:[.044,.256,.1035],o4:[.0595,.249,.088],o5:[.0705,.236,.066],o6:[.0655,.2045,.074],o7:[.0465,.1965,.0895],o8:[.0275,.1995,.0975],
p1:[.0765,.25,.042],p2:[.0775,.215,.042],p3:[.0755,.19,.036],q1:[.0245,.282,.1065],q2:[.0475,.282,.0935],q3:[.0655,.277,.067],q4:[.0785,.272,.02],s1:[.0225,.3145,.0905],s2:[.0435,.313,.079],s3:[.061,.307,.052],s4:[.0745,.299,.018],m1:[.078,.176,-.006],m2:[.081,.21,.002],m3:[.0815,.25,.002]};
const RF3='a0 b0 T|b0 c0 T|c0 d0 T2|c0 T2 T|d0 j0 T2|a0 a1 b1 b0|b0 b1 c1 c0|c0 c1 d1 d0|d0 d1 j1 j0|a1 a2 b2 b1|b1 b2 c2 c1|c2 e f|c1 c2 f g|c1 g d1|d1 g h j1|j1 h k1|j0 j1 k1|a2 a3 b3 b2|b2 b3 e|b2 e c2|a7 a8 w0 b7|b7 w0 e|e w0 v|e v f|f v o8 o7|f o7 g|g o7 o6|a9 aA t t0|t0 t w2 w1|w1 w2 v|w0 w1 v|aA aB r1 t|t r1 w2|aB aC r2 r1|w2 r1 o8|v w2 o8|r1 r2 i1|r1 i1 i8|r1 i8 o8|r2 aC aD o1|i1 r2 i2|r2 o1 i2|i2 o1 o2|i2 o2 i3|i3 o2 o3|i3 o3 i4|i4 o3 o4|i4 o4 i5|i5 o4 o5|i5 o5 o6|i5 o6 i6|i6 o6 o7|i6 o7 i7|i7 o7 o8|i7 o8 i8|aD aE q1|aD q1 o1|o1 q1 o2|o2 q1 q2 o3|o3 q2 q3 o4|o4 q3 p1 o5|q3 q4 p1|aE aF s1 q1|q1 s1 s2 q2|q2 s2 s3 q3|q3 s3 s4 q4|o5 p1 p2 o6|o6 p2 p3|g o6 p3|g p3 h|p1 q4 m3|p1 m3 m2 p2|p2 m2 p3|p3 m2 m1|p3 m1 h|h m1 k1'.split('|').map(s=>s.split(' ')),
RL3='a3 a4 b4 b3|b3 b4 e|a6 a7 b7 b6|b6 b7 e'.split('|').map(s=>s.split(' ')),RI3='a4 a5 b5 b4|b4 b5 e|a5 a6 b6 b5|b5 b6 e'.split('|').map(s=>s.split(' ')),RN3='a8 a9 t0 w0|w0 t0 w1'.split('|').map(s=>s.split(' '));
/* cor do vértice: até 1.4 multiplica a pele, 2 é sobrancelha, 3 é olho */
function rosto3(E,[n=0,o=0,m=0,q=0,er=0,r=0,F=0,sm=0]){const b=E.batch(),W=[1,1,1],O=[0,0,0],ec=.0368,ey=.2262,ez=.0725,P={},op=(1+o*.1)*(F?1.14:1.02),
 G=(x,y,z)=>{let k=1;if(y<.175&&z>-.03){const u=Math.min(1,(.175-y)/.055);k*=1+(q*.085-(F?.13:0))*u;if(y<.125){z+=q*.004-(F?.003:0);y-=q*.003-(F?.002:0)}}
  if(z>.092&&y>.162&&y<.216&&x<.03){const u=Math.min(1,Math.max(0,(z-.092)/.02));k*=1+(n*.2-(F?.2:0))*(y<.2?1:.4);z+=(n*.0035-(F?.006:0))*u}
  if(y>.125&&y<.157&&z>.085&&x<.036){const u=1-x/.05;k*=1+m*.07;z+=(m*.0018+(F?.0022:0))*u;y+=(y>.1402?1:-1)*(m*.0011+(F?.0014:0))*u}
  if(F&&y>.244&&y<.3)z-=.003;if(y>.2445&&y<.262&&z>.05)y+=.0045;if(y<.2&&y>.09&&x>.045){x*=1.03}return[x*k,y,z]};
 const SM=sm?{a1:[0,.0985,.1005],b1:[.021,.0985,.0975],a2:[0,.1115,.0965],b2:[.021,.112,.094],c2:[.043,.124,.082],a3:[0,.1175,.102],b3:[.0195,.119,.0995],a4:[0,.1235,.107],b4:[.0215,.1255,.1035],a5:[0,.1455,.1045],b5:[.0215,.1475,.101],a6:[0,.1505,.1105],b6:[.0195,.1525,.1065],a7:[0,.1565,.107],b7:[.0105,.1585,.107],e:[.043,.1535,.0845],f:[.0535,.1565,.079],g:[.062,.158,.063]}:{};
 for(const k in RP3){let[x,y,z]=SM[k]||RP3[k];if(k[0]==='i'){y=ey+(y-ey)*op;x=ec+(x-ec)*(F?1.12:1.07);if(F&&k==='i5'){x+=.0025;y+=.0025}}P[k]=G(x,y,z)}
 const tri=[],pol=(V,c)=>{const cc=V.reduce((a,p)=>a.map((v,i)=>v+p[i]/V.length),[0,0,0]);for(let i=1;i<V.length-1;i++){let A=V[0],B=V[i],C=V[i+1];const u=B.map((v,j)=>v-A[j]),w=C.map((v,j)=>v-A[j]),N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];if(N[0]*cc[0]+N[1]*(cc[1]-.2)+N[2]*cc[2]<0){[B,C]=[C,B];N[0]*=-1;N[1]*=-1;N[2]*=-1}tri.push([A,B,C,N,c])}},duo=(V,c)=>{pol(V,c);pol(V.map(([x,y,z])=>[-x,y,z]),c)},de=(L,c)=>L.forEach(f=>duo(f.map(k=>P[k]),c));
 de(RF3,W);const lc=F?[1.02,.63,.6]:[1,.74,.68];de(RL3,lc);if(sm){const L5=G(0,.13,.1015),M5=G(.021,.132,.098),dk=lc.map(v=>v*.7);duo([P.a4,L5,M5,P.b4],dk);duo([P.b4,M5,P.e],dk);duo([P.a5,P.a6,P.b6,P.b5],dk);duo([P.b5,P.b6,P.e],dk);
  duo([L5,M5,[M5[0],.15,.08],[0,.15,.08]],[.32,.1,.1]);duo([M5,P.e,[P.e[0]*.9,.152,.075],[M5[0],.15,.08]],[.32,.1,.1]);
  [[0,.0118,.0985,.0975,.1345],[.0124,.0232,.0972,.0935,.1355],[.0238,.0325,.093,.0875,.139]].forEach(([x0,x1,z0,z1,yb])=>duo([[x0,.1515,z0],[x1,.1525,z1],[x1,yb+.0006,z1],[x0,yb,z0]],[3,1,1]))}
 else de(RI3,lc.map(v=>v*.78));de(RN3,[.72,.6,.56]);
 /* pálpebra: faixa escura em cima, pele por dentro */
 const I=['i1','i2','i3','i4','i5','i6','i7','i8'].map(k=>P[k]),inn=(p,f,d)=>[ec+(p[0]-ec)*f,ey+(p[1]-ey)*f,p[2]-d];
 for(let i=0;i<8;i++){const a=I[i],c=I[(i+1)%8],up=i<4,f=up?.86:.95,ko=up?[.09,.06,.05]:[.7,.56,.52];duo([a,c,inn(c,f,-.0008),inn(a,f,-.0008)],ko);duo([inn(a,f,-.0008),inn(c,f,-.0008),inn(c,f*.98,.02),inn(a,f*.98,.02)],up?[.09,.06,.05]:[.6,.46,.42])}
 if(F)for(const[u,v]of[[.0655,.2375],[.0615,.2435]])duo([I[3],[I[4][0],I[4][1],I[4][2]+.001],[u,v*op+ey*(1-op),.083]],[.09,.06,.05]);
 const o3=new Float32Array(tri.length*30),mp=new Map(),ky=p=>p.map(v=>Math.round(v*4e3)).join();for(const[A,B,C,N]of tri)for(const p of[A,B,C]){const k=ky(p),s=mp.get(k)||[0,0,0];mp.set(k,s.map((v,i)=>v+N[i]))}
 let w=0;for(const[A,B,C,,c]of tri)for(const p of[A,B,C]){const s=mp.get(ky(p)),l=Math.hypot(...s)||1;o3.set([...p,s[0]/l,s[1]/l,s[2]/l,...c,0],w);w+=10}b.add(o3,O,W,null);
 /* olho */
 for(const s of[-1,1])b.add('sph',[s*ec,ey,ez],[.056,.056*Math.max(1,op*.93),.0525],[3,1,1]);b.add('box',[0,ey,.058],[.13,.055,.012],[.3,.18,.15]);
 /* sobrancelha em bloco */
 const bt=(F?.8:1.16)*(1+r*.22),by=F?.0065:.0055;for(const s of[-1,1])b.add(loft([[.0125,.2535,.1105,.0044],[.029,.2605,.1115,.0055],[.047,.2615,.1035,.0046],[.0655,.2535,.083,.0034]].map(([x,y,z,h],i)=>{const t=h*bt,Y=y+by+r*.0012*(i?1:-1)-(F&&i<1?.0015:0);return[[s*x,Y-t,z-.006],[s*x,Y-t,z+.0035],[s*x,Y+t,z+.0025],[s*x,Y+t,z-.008]]})),O,W,[2,1,1]);
 /* crânio, orelha e pescoço */
 b.add(gridM(HEADB().lo,p=>[p[0]*.992,.235+(p[1]-.235)*.992,p[2]*.992-(p[2]>.03?.004:0)],p=>p[1]>.301||p[2]<.018&&p[1]>.15),O,W,W);
 const e=1.12+er*.14;for(const s of[-1,1]){b.add(loft([[0,.5,.5],[.0125,1,1],[.0185,.96,.95],[.0155,.68,.62],[.0085,.4,.36]].map(([d,a,c])=>[...Array(7)].map((_,i)=>{const t=i/7*6.2832,u=Math.cos(t),v=Math.sin(t),h=.031*e*(u>0?1:1.02),wd=.0185*e*(u<-.4?.72:1.05);return[s*(.074+d*e+.007*(v<0?-v:0)),.2065+u*h*a,-.006-v*wd*c-.004*u]}))),O,W,[1.02,.93,.9])}
 b.add(smF([[-.09,.07,.062,-.006],[-.03,F?.043:.052,F?.042:.05,-.006],[.04,F?.041:.0515,F?.042:.051,-.009],[.13,F?.046:.058,.055,-.02],[.2,F?.05:.054,.05,-.036]],8,1,1,0,0),O,W,[.95,.92,.91]);
 return b.build()}
buildFace=function(E,k){return{head:rosto3(E,k)}};
{const B0=buildModels;buildModels=function(E){const M=B0(E);E.free(M.head);M.head=rosto3(E,[0,0,0,0,0,0]);return M}}
/* mão em blocos: palma, quatro dedos dobrados de leve e polegar */
{const B0=buildHi;buildHi=function(E){const H=B0(E),W=[1,1,1],O=[0,0,0],bx=(P,g=1)=>loft(P.map(([x,y,z,a,c])=>[[x-a*g,y,z-c*g],[x-a*g,y,z+c*g],[x+a*g,y,z+c*g],[x+a*g,y,z-c*g]])),mao=g=>{const b=E.batch();
  b.add(smF([[-.205,.0235,.0255],[-.232,.0235,.0325,.002],[-.262,.0225,.0445,.003],[-.295,.0195,.0455,.003],[-.308,.0135,.041,.003]],7,.8,1,0,0),O,W,W);
  for(let i=0;i<4;i++){const z=-.031+i*.0222,l=[.052,.063,.066,.057][i]*(g>1?1.05:1),w=.0098*g;b.add(bx([[0,-.292,z,w,w],[-.002,-.303-l*.38,z,w*1.02,w],[-.0125,-.302-l*.72,z,w*.92,w*.92],[-.024,-.3-l,z,w*.66,w*.7]]),O,W,[1,.97,.96])}
  b.add(bx([[.0,-.243,.036,.012*g,.0115*g],[-.005,-.268,.057,.0115*g,.011*g],[-.012,-.297,.066,.0085*g,.0085*g],[-.015,-.31,.067,.005*g,.005*g]]),O,W,[1,.97,.96]);return b};E.free(H.hand);E.free(H.glove);H.hand=mao(1).build();const l=mao(1.3);l.add(smF([[-.185,.031,.033],[-.21,.034,.036],[-.24,.031,.037]],8,1,1,0,0),O,W,[.25,.25,.28]);H.glove=l.build();return H}}
/* estilo escolhido nas opções */
const ESTB=()=>G&&G.opt&&G.opt.liso?.0:.56;
{const o0=INFO.opt;INFO.opt=()=>o0().replace('<h3 style="margin:18px 0 8px">Qualidade do 3D</h3>',`<h3 style="margin:18px 0 8px">Estilo dos bonecos</h3><div class="wrap">${[[0,'Facetado'],[1,'Liso']].map(([v,t])=>`<button data-a="estb" data-v="${v}" class="${(G.opt.liso||0)===v?'on':''}">${t}</button>`).join('')}</div>$&`)}
A.estb=v=>{G.opt.liso=+v;save();sheet(INFO.opt())};
/* crespos cheios usam a malha fina para não rasgar */
const crH=h=>h===9||h===2||h===10||h===5||h>12&&HX[h-13]&&(p=>p&&(p.y||1)>.35&&(p.y||1)<.6)(HX[h-13][2]);
