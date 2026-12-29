/* Prêmios justos: todo jogador é avaliado pelo ano que fez, não só por gols ou fama.
   Bola de Ouro: 100 jornalistas ordenam 10 nomes (15, 12, 10, 8, 7, 5, 4, 3, 2, 1). The Best: técnicos, capitães, imprensa e torcida valem 25% cada, até 52 pontos.
   Chuteira de Ouro: gols na liga vezes o peso dela (2; 1,5; 1). */
const ruidJ=(i,s)=>{const f=k=>{const h=Math.imul((i+1)*2654435761^k*40503^s*97,2246822519)>>>0;return(((h^h>>>13)>>>0)%99991+.5)/99992};return Math.sqrt(-2*Math.log(f(11)))*Math.cos(6.2832*f(29))};
/* fase do jogador no ano: igual para todos, muda a cada temporada */
const faseJ=p=>clamp(ruidJ(p.i,G.ano),-2.3,2.3);
/* gol sai para quem joga de verdade: titular, em boa fase */
credit=function(c,n){if(n<1)return;const x=CP[c].map(i=>PL[i]).filter(p=>p.p!=='G'&&!p.inj),mx={};for(const p of x)mx[p.p]=Math.max(mx[p.p]||0,p.o);let t=0;const w=x.map(p=>t+=({A:5.4,M:2,D:.55}[p.p])*Math.max(.28,Math.exp((p.o-mx[p.p])/5.2))*Math.exp(.26*faseJ(p)));if(!t)return;for(;n>0;n--){const u=R()*t;x[w.findIndex(v=>v>=u)].gl++}};
/* peso da liga: quanto mais forte, mais vale o que se faz nela */
const pesoL=l=>clamp(.5+.135*Math.log((LRV[l]||6)/8),.4,1),fatCh=l=>['en1','es1','it1','de1','fr1'].includes(l)?2:(LRV[l]||0)>=22&&lg(l).d===1?1.5:1;
/* campeão de cada continente. O seu sai do campo; os outros são sorteados pela força, uma vez por ano */
function campCont(){const L=lg(C().lg),fim=G.wk>=rounds(L)-1,o={};if(!fim)return o;const k0=cfOf(G.me);G.cc=G.cc&&G.cc.a===G.ano?G.cc:{a:G.ano};for(const k in CONF){if(k===k0&&G.cups&&G.cups[1]){if(G.cups[1].al.length===1)o[G.cups[1].al[0]]=k;continue}if(G.cc[k]===undefined){const A=CB.filter(c=>c.lg!=='zz1'&&lg(c.lg).d===1&&cfOf(c.i)===k).map(c=>[c.i,cs(c.i)]).sort((a,b)=>b[1]-a[1]).slice(0,12);let t=0;const W=A.map(a=>t+=Math.exp((a[1]-A[0][1])*.42)),u=rnd(G.ano*31+k.charCodeAt(0))()*t;G.cc[k]=A[W.findIndex(v=>v>=u)][0]}o[G.cc[k]]=k}return o}
const VCT={E:5.5,S:3.4,N:1.4,A:1.6,F:1.2};
let NTC={};
function tabP(){const k=G.ano*1000+G.wk*10+G.st;if(NTC.k===k)return NTC;const o={k,l:{},t:campCont()};for(const l of LG){if(l.id==='zz1'||!G.tb[l.id])continue;const r=rank(l.id),T=G.tb[l.id];let g=0,j=0;for(const c of l.cl){g+=T[c][5];j+=T[c][0]}const m=j?g/j:1.4;r.forEach((c,i)=>{const q=T[c],J=q[0]||1;o.l[c]={p:i,n:r.length,j:q[0],df:clamp((m-q[5]/J)/m,-1,1)*Math.min(1,q[0]/12),sg:clamp((q[4]-q[5])/J/1.6,-1,1)*Math.min(1,q[0]/12)}})}return NTC=o}
/* nota do ano: nível, fase, gols pela posição, defesa que não toma gol e títulos */
function notaAno(p,liga){const q=tabP(),c=q.l[p.c],l=CB[p.c].lg,LF=liga?1:pesoL(l);if(!c)return{s:-99,b:0};const fim=c.j&&c.j>=rounds(lg(l))-1,med=p.c===G.me&&p.gp>7,f=med?clamp((p.rs/p.gp-6.75)*4.6,-6,7):faseJ(p)*2.3;
 const gol=p.gl*({A:.4,M:.55,D:.85,G:1}[p.p]),so=p.p==='G'?c.df*11:p.p==='D'?c.df*9+1.5*c.sg:p.p==='M'?4.5*c.sg+3*c.df:1.8*c.sg,tl=(c.p===0?3.2:c.p===1?1.3:c.p<4?.7:0)*(fim?1:.7),ct=liga?0:VCT[q.t[p.c]]||0;
 return{s:(p.o-80)*(liga?.8:1.05)+f+LF*(gol+so+tl)+ct-({G:2.6,D:1.5,M:.6,A:0}[p.p]),f,ct:q.t[p.c],lid:c.p===0,fim}}
const FCTA={E:'da Champions',S:'da Libertadores',N:'da Concacaf',A:'da Ásia',F:'da África'};
const feito=(p,n)=>{const t=[];if(n.ct)t.push('campeão '+FCTA[n.ct]);if(n.lid)t.push(n.fim?'campeão da liga':'líder da liga');if(p.gl>(p.p==='A'?7:3)||!t.length&&p.gl)t.push(`${p.gl} gol${p.gl>1?'s':''}`);if(!t.length)t.push(p.p==='G'||p.p==='D'?'defesa firme':'boa fase');return t.slice(0,2).join(', ')};
let CRC={};
corrida=function(){const key=[G.ano,G.wk,G.st,G.me,PL.length].join();if(CRC.k===key)return CRC.v;const N=[];for(const p of PL){if(p.c<0||!CB[p.c]||CB[p.c].lg==='zz1'||p.o<74&&p.gl<9||p.c===G.me&&!pcIs(p)&&G.wk>12&&p.gp<4)continue;const n=notaAno(p);if(n.s>-6)N.push([p,n])}
 N.sort((a,b)=>b[1].s-a[1].s);const r=rnd(G.ano*7919+G.wk*13+5),g=()=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.2832*r());
 /* Bola de Ouro */const I=N.slice(0,30),V=I.map(()=>0),PT=[15,12,10,8,7,5,4,3,2,1];for(let j=0;j<100;j++)I.map(([,n],i)=>[i,n.s+g()*2.6]).sort((a,b)=>b[1]-a[1]).slice(0,10).forEach(([i],k)=>V[i]+=PT[k]);
 const b=I.map(([p,n],i)=>[p,V[i],`${V[i].toLocaleString('pt-BR')} pontos, ${feito(p,n)}`,feito(p,n)]).sort((x,y)=>y[1]-x[1]).slice(0,5);
 /* The Best */const F=N.slice(0,11),S=F.map(()=>0),Q=[13,11,9,8,7,6,5,4,3,2,1],GR=[(p,n)=>n.s+.35*n.f,(p,n)=>n.s+(p.o-88)*.45,(p,n)=>n.s+(n.ct?1.6:0)+(n.lid?.8:0),(p,n)=>n.s+(p.o-86)*.3+Math.log(REV0[p.c]||8)*.7];for(const h of GR)F.map(([p,n],i)=>[i,h(p,n)+g()*2.2]).sort((x,y)=>y[1]-x[1]).forEach(([i],k)=>S[i]+=Q[k]);
 const t=F.map(([p,n],i)=>[p,S[i],`${S[i]} de 52 pontos, ${feito(p,n)}`,feito(p,n)]).sort((x,y)=>y[1]-x[1]||notaAno(y[0]).s-notaAno(x[0]).s).slice(0,5);
 /* Chuteira de Ouro */const c=PL.filter(p=>p.c>=0&&p.gl>0&&CB[p.c]&&CB[p.c].lg!=='zz1').map(p=>[p,p.gl*fatCh(CB[p.c].lg)+p.gl/1000]).sort((x,y)=>y[1]-x[1]).slice(0,5).map(([p,v])=>[p,v,`${p.gl} gol${p.gl>1?'s':''}, ${Math.floor(v).toLocaleString('pt-BR')} ponto${v>=2?'s':''}`,`${p.gl} gol${p.gl>1?'s':''}`]);
 const v=G.wk<1&&!c.length?{b:[],t:[],c:[]}:{b,t,c};CRC={k:key,v};return v};
/* como cada prêmio é decidido, escrito na aba */
const PRQ={b:'100 jornalistas votam. Vale o ano do jogador e os títulos do time.',t:'Técnicos, capitães, imprensa e torcida têm o mesmo peso.',c:'Gols na liga. Nas cinco maiores ligas valem 2 pontos, nas outras 1,5 ou 1.'};
{const T0=PG.tabelas;PG.tabelas=function(){let h=T0.call(PG);if(sub.tb==='p')for(const k in PRQ)h=h.replace(`<h2>${PRZN[k]}</h2>`,`<h2>${PRZN[k]}</h2><p class="mut" style="margin:0 0 6px">${PRQ[k]}</p>`);return h}}
