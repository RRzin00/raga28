/* Nomes do jogo: rn é o nome que vem no banco, n é o que aparece na tela depois do que você mudou no editor. */
const NMK='dfc-nomes';
let NMS=(()=>{try{return JSON.parse(localStorage.getItem(NMK))}catch{return null}})(),NMP=0;
if(!NMS||!NMS.m)NMS={m:'r'};
for(const k of['c','l','j'])for(const m of['i','r'])((NMS[k]=NMS[k]||{})[m]=NMS[k][m]||{});
const NOMR=()=>NMS.m==='r',nmG=()=>{try{localStorage.setItem(NMK,JSON.stringify(NMS));return 1}catch{return 0}};
if(!NMP)nmG();/* fica gravado já na primeira vez, senão a carreira nova pareceria antiga na próxima abertura */
const rN=x=>x.rn!==undefined?x.rn:x.n;
const nmR=rN;
const NX=k=>k;
let NMC=[],NMJ=[];/* nomes inventados de clubes e de jogadores, pela posição no banco */
const nmN=s=>nz(s).replace(/[^a-z0-9]/g,'');
/* clubes e ligas: chamado sempre que o banco nasce */
function nmClubes(){
 const m=NMS.m;for(const c of CB){if(c.tmp)continue;if(c.rn===undefined)c.rn=c.n;c.n=NMS.c[m][c.i]||(NOMR()?c.rn:NMC[c.i])}for(const l of LG){if(l.rn===undefined)l.rn=l.n;l.n=NMS.l[m][l.id]||(NOMR()?l.rn:NLG[l.id]||l.rn)}}
const nmGera=()=>{},NLG={},NXP=[];
/* põe na tela os nomes do modo ligado */
function nmAp(){const m=NMS.m,cu=G&&G.nc||{};for(let i=0;i<BASE;i++){const p=PL[i];if(p.rn===undefined)p.rn=p.n;p.n=cu[i]&&NAMES[i]||NMS.j[m][i]||(NOMR()?p.rn:NMJ[i]||p.rn)}}
/* troca o nome de origem de alguém (listas atualizadas) */
const nmRen=(p,n)=>{if(p.rn!==undefined)p.rn=n;else p.n=n};
/* carreira salva: separa o nome que você digitou do nome que veio das listas */
function nmNomes(s){const G1=s.G,nc=G1.nc;let R0=null;if(!nc){G1.nc={};R0=new Set(PL.slice(0,BASE).map(p=>rN(p)));for(const[,L]of brsL())for(const x of L)R0.add(x.nm)}for(const i in NAMES){if(+i>=BASE){PL[i].n=NAMES[i];continue}if(!nc&&!R0.has(NAMES[i]))G1.nc[i]=1;if(!G1.nc[i])nmRen(PL[i],NAMES[i])}}
/* textos fixos que mudam com o modo */
const NXO=[];const nmFix=()=>{for(const[o,k,r]of NXO)o[k]=NX(r)},nxP=(o,k)=>{NXO.push([o,k,o[k]]);o[k]=NX(o[k])};
/* ---------- troca de modo: passa os nomes já escritos em notícias, títulos e álbum ---------- */
function nmPares(a,b){const P=[],J=[];for(const c of CB)if(!c.tmp&&a.c[c.i]!==b.c[c.i])P.push([a.c[c.i],b.c[c.i]]);for(const l of LG)if(a.l[l.id]!==b.l[l.id])P.push([a.l[l.id],b.l[l.id]]);const o=PL.slice(0,BASE).sort((x,y)=>y.o-x.o);for(const p of o)if(a.j[p.i]!==b.j[p.i]&&!/ \d+$/.test(a.j[p.i]))J.push([a.j[p.i],b.j[p.i]]);return{P,J}}
const nmFoto=()=>({c:Object.fromEntries(CB.filter(c=>!c.tmp).map(c=>[c.i,c.n])),l:Object.fromEntries(LG.map(l=>[l.id,l.n])),j:PL.slice(0,BASE).map(p=>p.n),x:Object.fromEntries(NXP.map(([r])=>[r,NX(r)]))});
/* tradutor de textos: acha o nome mais comprido em cada palavra. Nome de uma palavra só vale quando não faz parte de outro nome */
function nmTrad(a,b,fora=[]){const{P,J}=nmPares(a,b),I=new Map(),X=new Map(),no=new Set(fora.filter(Boolean)),bota=(f,t,j)=>{if(!f||!t||f===t||X.has(f)||no.has(f))return;X.set(f,t);const w=f.match(/[\p{L}\d]+/u)[0];(I.get(w)||I.set(w,[]).get(w)).push([f,t,j])};
 for(const[r]of NXP)bota(a.x[r],b.x[r],0);for(const[f,t]of P)bota(f,t,0);for(const[f,t]of J)bota(f,t,1);for(const L of I.values())L.sort((x,y)=>y[0].length-x[0].length);
 const L1=/[\p{L}\d]/u,Mai=/\p{Lu}/u;return s=>{if(typeof s!=='string'||s.length<2||s.length>4e3||s.startsWith('data:'))return s;if(no.has(s))return s;if(X.has(s))return X.get(s);let o='',i=0;for(const m of s.matchAll(/[\p{L}\d]+/gu)){if(m.index<i)continue;const L=I.get(m[0]);if(!L)continue;for(const[f,t]of L){if(!s.startsWith(f,m.index))continue;const e=m.index+f.length;if(e<s.length&&L1.test(s[e]))continue;if(!f.includes(' ')){const an=s.slice(0,m.index).match(/([\p{L}'’.]+) $/u),de=s.slice(e).match(/^ (\p{Lu}[\p{L}]+)/u);if(an&&Mai.test(an[1][0])&&!/^(O|A|Os|As|No|Na|Do|Da|Ao|Pelo|Pela|Contra|Com|E|Em|De|Vitória|Derrota|Empate|Clássico|Torcida)$/.test(an[1])||de)continue}o+=s.slice(i,m.index)+t;i=e;break}}return i?o+s.slice(i):s}}
function nmAnda(v,f,pula){if(typeof v==='string')return f(v);if(Array.isArray(v)){for(let i=0;i<v.length;i++)if(v[i]&&typeof v[i]!=='number')v[i]=nmAnda(v[i],f);return v}if(v&&typeof v==='object'){for(const k of Object.keys(v)){if(pula&&pula.includes(k))continue;if(v[k]&&typeof v[k]!=='number'&&typeof v[k]!=='boolean')v[k]=nmAnda(v[k],f);const q=f(k);if(q!==k&&v[q]===undefined){v[q]=v[k];delete v[k]}}}return v}
/* o que nunca muda: seu nome, sua família, suas roupas e as opções */
const NMX=['name','rel','life','opt','look','crest','kit','lu','nc','moe'];
/* cópia feita com os outros nomes ligados: passa para os de agora */
function nmVira(){const at=NMS.m,om=G.nmm||'r';if(om===at)return;const b=nmFoto();NMS.m=om;nmClubes();nmAp();const a=nmFoto();NMS.m=at;nmClubes();nmAp();a.x=Object.fromEntries(NXP.map(([r,i])=>[r,om==='r'?r:i]));nmAnda(G,nmTrad(a,b,[G.name,G.pc&&PL[G.pc.i]?.n]),NMX);G.nmm=at}
/* figurinhas e álbum: o clube diz de quem é o nome quando existem dois iguais */
function nmFigs(v,a,b){const M=new Map();for(let i=0;i<BASE;i++)if(a.j[i]!==b.j[i])for(const c of new Set([PL[i].c0,PL[i].c]))if(c>=0)M.set(c+'|'+a.j[i],b.j[i]);const w=q=>{if(!q||typeof q!=='object')return;if(typeof q.n==='string'&&typeof q.lc==='number'){const t=M.get(q.lc+'|'+q.n);if(t)q.n=t}for(const k in q)w(q[k])};w(v);const al=v.st&&v.st.al;if(al)for(const c of CB){const L=al[a.c[c.i]];if(L)al[a.c[c.i]]=L.map(n=>M.get(c.i+'|'+n)||n)}}
function nmGuarda(f,a,b){/* arquivos salvos neste aparelho */const D=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},P=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 for(const k of[K0,K0+'-jog']){if(k===KEY&&G&&!SEMC)continue;const s=D(k);if(s&&s.G){nmAnda(s.G,f,NMX);s.G.nmm=NMS.m;P(k,s)}}for(const k of[META,'dfc-legado','dfc-copa']){const s=D(k);if(s)P(k,nmAnda(s,f))}if(!AR&&D(ARK)){arS()}if(AR){nmFigs(AR,a,b);nmAnda(AR,f,['cl']);arG()}CPGU=null}
/* aplica uma mudança de nomes em tudo: banco, telas e jogos salvos */
function nmMuda(fn){if(G)save();const a=nmFoto(),eu=[G&&G.name,G&&G.pc&&PC()?.n,...Object.entries(NAMES).filter(([i])=>+i>=BASE||G&&G.nc&&G.nc[i]).map(q=>q[1])];fn();nmG();nmClubes();nmAp();nmFix();const b=nmFoto(),f=nmTrad(a,b,eu);if(G)nmAnda(G,f,NMX);nmGuarda(f,a,b);NTQ={};NTP=null;SUP=SUW=null;for(const k in CTX)delete CTX[k];hero.k='';CT=null;W.set=0;if(G&&!SEMC)save()}
