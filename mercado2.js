
/* gasto da liga inteira por ano */
const MKG={en1:4600,it1:1300,de1:880,es1:860,fr1:690,en2:480,tr1:420,sa1:450,pt1:315,be1:190,nl1:180,br1:360,us1:300,mx1:180,ar1:110,sc1:105,gr1:100,it2:60,de2:60,es2:32,dk1:60,at1:50,ch1:45,ua1:40,jp1:50,kr1:22,br2:26,co1:18,cl1:12,ec1:9,uy1:7,py1:7,se1:28,no1:26,pl1:38,cz1:32,hr1:14,za1:8,au1:7,eg1:16};
/* de que liga cada uma compra */
const MKF=Object.fromEntries(Object.entries({
en1:'en1 34 fr1 16 en2 8 de1 8 es1 7 pt1 6 it1 5 br1 3 nl1 4 be1 3 tr1 1 ar1 1 at1 1 sc1 1 dk1 1',
es1:'es1 33 en1 22 fr1 9 it1 7 pt1 6 de1 6 br1 4 ar1 4 es2 4 nl1 2 mx1 1 uy1 1',
it1:'it1 37 en1 17 fr1 9 es1 7 de1 5 nl1 5 be1 6 it2 4 br1 3 ar1 3 pt1 3 dk1 1 tr1 1 hr1 1 ch1 1',
de1:'de1 34 en1 9 fr1 10 de2 8 nl1 7 be1 6 at1 6 ch1 4 dk1 4 es1 3 it1 4 br1 2 us1 1 jp1 2 hr1 1',
fr1:'fr1 32 be1 8 en1 11 pt1 6 it1 7 de1 6 es1 6 br1 4 ch1 3 nl1 3 ar1 2 at1 2 uy1 1 dk1 2 tr1 1',
pt1:'pt1 30 br1 20 br2 4 ar1 6 es1 7 co1 4 uy1 3 fr1 5 nl1 4 en1 5 dk1 3 be1 3 es2 3 gr1 1 mx1 1',
nl1:'nl1 38 be1 8 dk1 7 en1 6 de1 7 br1 3 no1 5 se1 5 ar1 2 fr1 4 us1 2 jp1 2 co1 2 ec1 1',
be1:'be1 36 fr1 9 nl1 8 dk1 5 en1 5 br1 4 de2 3 pt1 5 it1 3 se1 3 no1 3 co1 3 ec1 3 jp1 3 za1 1 cz1 1',
tr1:'tr1 24 en1 14 it1 11 fr1 11 pt1 8 es1 8 de1 8 br1 5 be1 3 nl1 4 sa1 2 gr1 1',
sa1:'sa1 18 en1 16 it1 11 es1 11 fr1 11 br1 11 pt1 8 tr1 5 de1 6 ar1 2 mx1 1',
br1:'br1 34 br2 8 ar1 10 uy1 6 co1 6 pt1 6 en1 4 it1 4 es1 4 ec1 3 py1 3 cl1 3 sa1 2 ua1 2 us1 2 mx1 2 tr1 2 fr1 2',
us1:'us1 30 ar1 10 br1 8 co1 5 uy1 4 mx1 5 en1 5 es1 4 de1 4 it1 4 fr1 4 be1 3 dk1 3 nl1 3',
mx1:'mx1 40 ar1 14 uy1 7 co1 9 br1 8 cl1 3 es1 4 us1 4 ec1 4 pt1 2',
ar1:'ar1 48 uy1 9 co1 6 py1 7 cl1 5 br1 5 mx1 5 es1 3 us1 3 ec1 2 it1 2',
en2:'en2 38 en1 30 sc1 5 fr1 4 be1 3 nl1 4 de2 3 dk1 3 se1 2 us1 2',
br2:'br2 55 br1 32 pt1 3 ar1 3 uy1 2 py1 2',sc1:'sc1 38 en1 14 en2 14 dk1 6 nl1 5 no1 5 se1 5 be1 4 jp1 4'}).map(([k,v])=>{const a=v.split(' '),L=[];let t=0;for(let i=0;i<a.length;i+=2)L.push([a[i],t+=+a[i+1]]);return[k,[L,t]]}));
/* quem vende mais do que segura: França, Portugal, Bélgica e Holanda formam para vender */
const MKV={fr1:1.5,pt1:1.5,be1:1.45,nl1:1.35,br1:1.25,ar1:1.3,dk1:1.35,at1:1.35,uy1:1.4,co1:1.3,ec1:1.35,py1:1.3,hr1:1.4,ua1:1.2,es2:1.4,it2:1.3,de2:1.35,en2:1.2,br2:1.3,es1:.85,it1:.95,sa1:.6,tr1:.8},LIGR=['en1','es1','it1','de1','fr1'];
/* rivais quase nunca negociam entre si */
const RIVN=[["Costa Rubra","Serra Bronze","Grêmio Maré Alta","Porto Celeste"],["Vila Imperial","União Itapoema","Real Aroeira"],["Barra do Farol","Pampa Verde"],["Atlético Jatobá","Operário do Ipê"],["Clube Mirante","Vento Sul"],["Onça Parda","Cruz do Engenho"],["Monte Arara","Santa Aurélia"],["Valdemar CF","Atlético Montearén","Costa Alba"],["Harrowmere","Eastmarch"],["Wexcombe Town","Thornwick United","Kingsmoor"],["Thornwick United","Silverdale"],["Virtus Porto Vecchio","Rocca Azzurra"],["Aurora Laguna","Rocca Azzurra"],["Castelmarino","Atletica Sirena"],["União Serra Alta","Académico de Alvor","Vale Formoso SC"],["Ferro del Sur","Atlético Quebracho"],["Glenmorrow","Kirkwater Thistle"],["Boğazkale SK","Anadolu Yıldızı","Kartaltepe"],["Olympique Valmont","AS Roquebrune Nord"],["FC Molenveen","SV Waterland"],["Atlético Guadalén","Altamira CF"]];
const rivN=(a,b)=>{const x=rN(CB[a]),y=rN(CB[b]);return RIVN.some(r=>r.includes(x)&&r.includes(y))};
/* peso do clube para o jogador: força, liga e tamanho */
const prest=c=>cs(c)+2*Math.log((LRV[CB[c].lg]||8)/8)+2.2*Math.log(Math.max(1,REV0[c])/8);
const anoM=m=>G.ano+(m?1:0),jaFoi=(p,m)=>{const t=(G.tj||{})[p.i];return t!==undefined&&(t>=anoM(m)||t===anoM(m)-1&&hash(rN(p)+t)%100<90)};
const livreM=(p,m)=>livreN(p)&&!(G.emp&&G.emp[p.i])&&!jaFoi(p,m);
/* dinheiro de cada clube no ano, com quem investe mais e quem segura */
let MKS=null;const orcC=c=>{if(!MKS){MKS={};for(const b of CB)MKS[b.lg]=(MKS[b.lg]||0)+(REV0[b.i]||0)}const l=CB[c].lg;return(MKG[l]??(LRV[l]||6)*1.6)*(REV0[c]||1)/(MKS[l]||1)*(.55+(hash(rN(CB[c])+'$'+(G.mk&&G.mk.a))%1000)/1000*.95)};
const mkA=m=>{const a=anoM(m);if(!G.mk||G.mk.a!==a)G.mk={a,g:{},r:{},e:{},s:{},t:{}};return G.mk};
const sobraC=(c,f)=>{const k=G.mk;return orcC(c)*f+(k.r[c]||0)*.6-(k.g[c]||0)};
/* posição do jogador na hierarquia do elenco */
const ordem=p=>{let n=0;for(const i of CP[p.c])if(PL[i].o>p.o)n++;return n};
/* preço: valor de mercado ajustado por contrato, importância, idade e quem compra */
const precoM=(p,c,r)=>{const ct=[.45,.55,.82,1,1.06,1.1][Math.min(5,Math.max(0,p.ct))],j=p.e===0&&potO(p)-p.o>4;return val(p)*(.9+R()*.24)*ct*(CB[c].lg==='en1'?1.12:1)*(r<3?1.22:r<11?1.07:.9)*(j?1.15:1)*(p.e===2?.9:1)};
/* o jogador quer ir? */
const querIr=(p,c,d,r)=>{const L=CB[c].lg,dp=prest(c)-prest(d)+(L==='sa1'?p.e?5.5:1:(L==='us1'||L==='tr1')&&p.e===2?6:0)+(p.e===2&&c===p.c0?6:0);return dp>(p.e===2?-9+R()*5:p.e===0?r<11?R()*2.5:-5+R()*4:r<11?-1.5+R()*3.5:-7+R()*4)};
/* o clube aceita vender? */
const aceitaV=(p,c,d,r,m,lx)=>{if(CP[d].length<20||posC(d,p.p).length<=TIT[p.p]||(G.mk.s[d]||0)>(m?5:6))return false;let q=(lx?r<2?.26:r<5?.42:.6:r<2?.12:r<5?.28:r<11?.5:.92)*(MKV[CB[d].lg]||1);const x=prest(d),y=prest(c),K=G.mk.t||(G.mk.t={});if(r<11&&(K[d]||0)>1)q*=.12;if(r<11&&CB[c].lg===CB[d].lg&&Math.abs(x-y)<4)q*=.4;if(p.ct<=1)q+=.25;if(y-x>6)q+=.2;if(x>102&&r<11)q*=lx?.5:.3;if(rivN(c,d))q*=.07;return R()<q};
/* fecha um negócio entre dois clubes. t: '' venda, 'e' empréstimo, 'l' sem custo */
function fechaM(p,c,v,t,m){const d=p.c,k=G.mk;if(t!=='e'&&ordem(p)<11)(k.t=k.t||{})[d]=(k.t[d]||0)+1;moveP(p,c);(G.tj=G.tj||{})[p.i]=anoM(m);if(t!=='e'){p.ct=p.e===2?1+ri(2):3+ri(3);k.g[c]=(k.g[c]||0)+v;k.r[d]=(k.r[d]||0)+v}k.e[c]=(k.e[c]||0)+1;k.s[d]=(k.s[d]||0)+1;return[p,d,c,v,t]}
negoc=function(n0,mudo){mkA(mudo);const B=CB.filter(c=>c.lg!=='zz1'&&(c.i!==G.me||G.pc)),fase=mudo?.62:G.wk<weekN()*.35?.86:1,n=Math.round(n0*(mudo?7.5:4.5)),IX={},done=[],fila=[];for(const p of PL)if(livreM(p,mudo)){const l=CB[p.c].lg;((IX[l]??={G:[],D:[],M:[],A:[]})[p.p]).push(p)}
  const LX=PL.filter(p=>p.o>79&&livreM(p,mudo)).map(p=>[p,val(p)]).sort((a,b)=>b[1]-a[1]).slice(0,240).map(x=>x[0]);let W=[],tt=0;const pesos=()=>{W=[];tt=0;for(const c of B)W.push(tt+=(G.mk.e[c.i]||0)>8?0:Math.pow(Math.max(0,sobraC(c.i,fase)),.6))};
 for(let k=0;k<n;k++){if(k%25===0)pesos();let c,q;if(fila.length)[c,q]=fila.shift();else{const u=R()*tt,b=B[W.findIndex(v=>v>=u)];if(!b)break;c=b.i;q='GDMA'.split('').map(q=>[q,(caren(c,q)+1.2)*{A:1.45,M:1.25,D:1,G:.3}[q]*(.4+R())]).sort((a,b)=>b[1]-a[1])[0][0]}
  const l=CB[c].lg,f=cs(c),cx=sobraC(c,fase),teto=Math.min(cx,Math.max(.15,REV0[c]*(R()<.12?.36:.21))),F=MKF[l];if(teto<.05)continue;const rico=/^(sa1|tr1|us1|br1|mx1)$/.test(l);
  /* clube muito rico tenta um craque de cada vez em quando */
  if(cx>70&&R()<.2){let b=null,bs=-1e9;for(let i=0;i<34;i++){const p=pk(LX),d=p.c;if(d===c||p.o<f-2.5||!livreM(p,mudo)||p.e===2)continue;const r=ordem(p);if(!querIr(p,c,d,r))continue;const v=precoM(p,c,r)*(1.06+R()*.16);if(v>Math.min(cx,REV0[c]*(l==='en1'?.34:.2))||!aceitaV(p,c,d,r,mudo,1))continue;const T=posC(c,p.p)[TIT[p.p]-1],s=(p.o-(T?T.o:f-6))*1.2+v*.03+R()*4;if(s>bs){bs=s;b=[p,v]}}if(b){const d=b[0].c,q=b[0].p;done.push(fechaM(b[0],c,eR(b[1]),'',mudo));SC={};if(posC(d,q).length<NEC[q]+1&&(d!==G.me||G.pc))fila.push([d,q]);continue}}
  const u=R(),vt=/^(sa1|us1|tr1)$/.test(l)?.42:/^br/.test(l)?.26:.07,tp=u<vt?2:u<vt+(/^(fr1|pt1|be1|nl1|de1|dk1|at1)$/.test(l)?.42:.27)?0:1;let best=null,bs=-1e9,ok=0;
  for(let i=0;i<70&&ok<7;i++){let L;if(F&&R()<.97){const x=R()*F[1];L=F[0].find(v=>v[1]>=x)[0]}else L=R()<.55?l:pk(B).lg;const A=IX[L]&&IX[L][q];if(!A||!A.length)continue;const p=pk(A),d=p.c;if(d===c||d<0||p.o<f-13||p.o>f+(rico?10:6)||p.e===2&&LIGR.includes(l)&&!LIGR.includes(CB[d].lg)&&R()<.93||!livreM(p,mudo))continue;
   if(tp===0?p.e||potO(p)<f||p.o>f+2:tp===2?p.e!==2||p.o<f-3:!p.e||p.o<f-3||p.e===2&&R()<.7)continue;const r=ordem(p);if(!querIr(p,c,d,r))continue;const v=precoM(p,c,r);if(v>teto||!aceitaV(p,c,d,r,mudo))continue;ok++;
   const T=posC(c,q)[TIT[q]-1],s=(p.o-(T?T.o:f-6))*1.1+(p.e===0?(potO(p)-f)*.7:0)+v/teto*(Math.min(2.5,cx/teto/3)*2.6-1)+(L===l?.8:0)+R()*3;if(s>bs){bs=s;best=[p,v]}}
  if(!best)continue;const[p,v0]=best,d=p.c,v=eR(v0);done.push(fechaM(p,c,v,'',mudo));SC={};
  /* quem sobra no elenco sai barato, emprestado ou sem custo */
  if(CP[c].length>29){const x=CP[c].map(i=>PL[i]).filter(y=>y!==p&&livreM(y,mudo)&&posC(c,y.p).length>NEC[y.p]).sort((a,b)=>a.o-b.o)[0];if(x){let y=-1;for(let i=0;i<40&&y<0;i++){const o=pk(B).i;if(o!==c&&cs(o)<f-1&&cs(o)-x.o<7&&cs(o)-x.o>-5&&CP[o].length<29&&(CB[o].lg===l||R()<.35))y=o}if(y>=0)done.push(emprM(x,y,c,mudo)||fechaM(x,y,eR(Math.min(val(x)*.7,Math.max(0,sobraC(y,1)))),'',mudo))}}
  if(posC(d,q).length<NEC[q]&&(d!==G.me||G.pc)&&fila.length<14)fila.push([d,q])}
 SC={};for(const[p,a,b,v,t]of done.slice().sort((x,y)=>x[3]-y[3]))regN(p,a,b,v,t);return done.filter(x=>x[4]!=='e').sort((a,b)=>b[3]-a[3])};
/* empréstimo de jovem ou de quem não joga: volta no fim da temporada */
const emprM=(p,y,c,m)=>{if(p.e===2||p.e===1&&R()<.5)return null;const d=p.c,r=fechaM(p,y,0,'e',m);(G.emp=G.emp||{})[p.i]=[d,y];return r};
function empresta(n,m){mkA(m);const J=PL.filter(p=>p.e===0&&livreM(p,m)&&prest(p.c)>80&&cs(p.c)>p.o-1&&potO(p)>=cs(p.c)-6&&!/ \d+$/.test(p.n)),B=CB.filter(c=>c.lg!=='zz1'&&c.i!==G.me);for(let k=0;k<n&&J.length;k++){const p=J.splice(ri(J.length),1)[0],d=p.c;if(CP[d].length<22||ordem(p)<12)continue;for(let i=0;i<70;i++){const b=pk(B);if(b.i===d||cs(b.i)>p.o+6||cs(b.i)<p.o-6||cs(b.i)>cs(d)-1.5||CP[b.i].length>29||b.lg.slice(0,2)!==CB[d].lg.slice(0,2)&&R()<.93)continue;const r=emprM(p,b.i,d,m);if(r)regN(...r);break}}SC={}}
function voltaE(){for(const i in G.emp||{}){const p=PL[i],[d,y]=G.emp[i];if(p&&p.c===y)moveP(p,d)}G.emp={};SC={}}
/* contratos dos outros clubes andam todo ano. Quem não renova assina com outro sem custo */
function semRenovar(){mkA(1);const S=[];for(const p of PL){if(!livreN(p)||p.c===G.me)continue;if(--p.ct>0)continue;const r=ordem(p);if(R()<(p.e===2?.5:r<3?.91:r<14?.88:.7)||CP[p.c].length<20||jaFoi(p,1)){p.ct=p.e===2?1+ri(2):2+ri(4);continue}S.push([p,r])}
 const B=CB.filter(c=>c.lg!=='zz1'&&(c.i!==G.me||G.pc));for(const[p,r]of S){let b=null,bs=-1e9;for(let i=0,k=0;i<160&&k<9;i++){const c=pk(B).i,f=cs(c);if(c===p.c||p.o<f-5||p.o>f+6||CP[c].length>29||!querIr(p,c,p.c,Math.max(r,11))||rivN(c,p.c))continue;k++;const s=prest(c)+R()*6;if(s>bs){bs=s;b=c}}if(b===null){p.ct=1;continue}regN(...fechaM(p,b,0,'l',1))}SC={}}
mercAno=function(){for(const i in G.tj||{})if(G.tj[i]<G.ano-1)delete G.tj[i];voltaE();MKS=null;semRenovar();const h=novoN(negoc(150,1));empresta(260,1);semClube(1);
 /* ninguém começa o ano sem elenco */
 for(const c of CB)if(c.lg!=='zz1'&&c.i!==G.me)for(let k=0;CP[c.i].length<20&&k<8;k++)youth(c.i,'GDMA'.split('').sort((a,b)=>posC(c.i,a).length/NEC[a]-posC(c.i,b).length/NEC[b])[0]);SC={};G.mb={};return h};
/* ---------- propostas pelos seus jogadores: quem tem dinheiro, vaga e costuma comprar da sua liga ---------- */
ofertaP=function(p,fora){mkA(0);const l0=C().lg,pa=lg(l0).p,r=ordem(p),L=[];let t=0;for(const c of CB){if(c.i===G.me||c.lg==='zz1'||fora&&lg(c.lg).p===pa)continue;const f=cs(c.i);if(f<p.o-6||f>p.o+8||REV0[c.i]*.3<val(p)||sobraC(c.i,1.25)<val(p)*.6||G.offers.some(o=>o.p===p.i&&o.c===c.i))continue;const F=MKF[c.lg],i=F?F[0].findIndex(v=>v[0]===l0):-1,w=c.lg===l0?.3:i>=0?(F[0][i][1]-(i?F[0][i-1][1]:0))/F[1]:.012;if(!p.list&&!querIr(p,c.i,G.me,r))continue;if(rivN(c.i,G.me)&&R()<.93)continue;t+=w*(caren(c.i,p.p)+1)*Math.sqrt(orcC(c.i)+.5)*Math.exp(-Math.abs(f-p.o)/5);L.push([c.i,t])}
 if(!L.length)return;const u=R()*t,c=L.find(x=>x[1]>=u)[0],k=caren(c,p.p),b=precoM(p,c,r),v=eR(b*(p.list?.74+R()*.2:.84+R()*.2)),j=jan();
 G.offers.push({p:p.i,c,v,w:G.wk+(j.ab?Math.min(3,j.r):3),n:R()<.45?pk([6,10,16]):0,mx:Math.max(v*1.03,b*(1.02+R()*.2)),q:0,mo:k>2.5?`Precisa de ${PQ[p.p]} para o time titular.`:p.e===0?'Quer um jovem para o futuro.':p.e===2?'Quer experiência no elenco.':'Quer mais opções no elenco.'});return 1};
/* ---------- tela de negócios ---------- */
const negT=(v,t)=>t==='e'?'<b class="mut">empréstimo</b>':t==='l'?'<b class="ok">sem custo</b>':`<b>${eu(v)}</b>`;
const negH2=()=>{const T=(G.ngc||[]).filter(t=>t[0]===G.ano||t[0]===G.ano-1),k=sub.ng||'t',l=C().lg,ch=`<div class="chips" style="padding:0 0 10px">${[['t','Maiores'],['l','Minha liga'],['g','Gastos']].map(([v,n])=>`<button data-a="ngc" data-v="${v}" class="${k===v?'on':''}">${n}</button>`).join('')}</div>`,ln=([a,w,i,n,x,y,v,t])=>`<button class="li" data-a="pl" data-v="${i}">${crest(CB[y],'s')}<span class="g">${esc(n)}<small>${esc(CB[x].n)} para ${esc(CB[y].n)}${a===G.ano?`, rodada ${w+1}`:', antes da temporada'}</small></span><span style="flex:none">${negT(v,t)}</span></button>`;
 if(k==='g'){const M=G.mk||{g:{},r:{}},S={};for(const o of['g','r'])for(const c in M[o]){const q=S[CB[c].lg]??={g:0,r:0};q[o]+=M[o][c]}const L=Object.entries(S).sort((a,b)=>b[1].g-a[1].g).slice(0,10),Cc=Object.entries(M.g).sort((a,b)=>b[1]-a[1]).slice(0,8);return ch+(L.length?`<div class="ngg"><section class="card"><h2>Ligas</h2>${L.map(([i,q])=>kv(esc(lg(i).n),`${eu(q.g)}<small class="mut" style="display:block;font-weight:400">vendeu ${eu(q.r)}</small>`)).join('')}</section><section class="card"><h2>Clubes</h2>${Cc.map(([c,v])=>kv(esc(CB[c].n),eu(v))).join('')}</section></div>`:'<section class="card"><p style="margin:0">Ainda não houve gastos nesta temporada.</p></section>')}
 const Q=k==='l'?T.filter(t=>CB[t[4]].lg===l||CB[t[5]].lg===l).slice(0,40):T.slice().sort((a,b)=>b[6]-a[6]).slice(0,30);return ch+(Q.length?`<div class="lst">${Q.map(ln).join('')}</div>`:'<section class="card"><p style="margin:0">Nenhum negócio importante ainda. A lista enche quando a janela abre.</p></section>')};
A.ngc=v=>{sub.ng=v;redraw()};
{const s=document.createElement('style');s.textContent='.ngg{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}.ngg b{white-space:nowrap}';document.head.append(s)}
