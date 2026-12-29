
const RVP=[[40,.02],[50,.07],[55,.15],[60,.35],[64,.7],[68,1.5],[72,3.2],[76,7],[80,15],[84,31],[87,55],[89,78],[91,108],[93,165],[97,260]];
const rawV=o=>{for(let i=1;i<RVP.length;i++)if(o<=RVP[i][0]){const[a,x]=RVP[i-1],[b,y]=RVP[i],t=Math.max(0,(o-a)/(b-a));return Math.exp(Math.log(x)*(1-t)+Math.log(y)*t)}return 260};
const AGV=[1.3,1,.3],PSV={G:.5,D:.85,M:1,A:1.12},wtO=o=>Math.exp((o-60)*.11);
/* desconto da liga no preço */
const LFV={en1:1.1,en2:.8,es1:1,es2:.6,it1:.95,it2:.6,de1:1,de2:.7,fr1:.95,pt1:.75,nl1:.8,be1:.7,tr1:.6,sc1:.6,sa1:.5,us1:.5,ar1:.5,br1:.45,br2:.4,mx1:.5};
/* receita anual média da liga, em milhões de euros */
const LRV={br1:55,br2:11,en1:330,en2:42,es1:125,es2:14,it1:130,it2:16,de1:170,de2:42,fr1:75,pt1:28,nl1:42,be1:32,tr1:45,sc1:22,ar1:22,sa1:55,us1:55,mx1:42,uy1:5,co1:8,cl1:8,jp1:30,kr1:14,gr1:22,ch1:28,at1:22,dk1:22,ua1:9,hr1:9,za1:5,au1:8,ec1:6,py1:5,se1:12,no1:13,pl1:14,cz1:13,eg1:8,zz1:4};
/* receita recorrente: Brasil em R$ mi (sem venda de jogador), Europa em milhões de euros */
const REVB={"Costa Rubra":1450,"Vila Imperial":1113,"União Itapoema":864,"Real Aroeira":801,"Grêmio Maré Alta":700,"Porto Celeste":560,"Atlético Jatobá":560,"Operário do Ipê":520,"Barra do Farol":500,"Pampa Verde":430,"Serra Bronze":450,"Estrela do Cais":450,"Clube Mirante":430,"Araraúna":300,"Onça Parda":270,"Santa Aurélia":210,"Cruz do Engenho":170,"Vento Sul":190,"Tupanema":170,"Curupira EC":110,"São Valério":140,"Monte Arara":150,"Sertão Novo":85,"Pedra do Sino":85,"Atlético Caiçara":90,"Lagoa Mansa":75,"Guariroba":80,"Caravela FC":70,"Ribeira do Sol":70,"Nova Palmira":70};
const REVE={"Valdemar CF":1161,"Atlético Montearén":975,"Falkenburg":861,"Olympique Valmont":837,"Thornwick United":836,"Kingsmoor":829,"Harrowmere":822,"Wexcombe Town":793,"Eastmarch":673,"Blackwater Rovers":584,"Rocca Azzurra":538,"SC Steinach":531,"Costa Alba":455,"Ravenshore":450,"Virtus Porto Vecchio":410,"Aurora Laguna":402,"Stonebridge Athletic":398,"TSV Silberberg":296,"União Serra Alta":283,"Penbrook City":276};
/* dívidas em R$ mi */
const DIVB={"União Itapoema":2447,"Operário do Ipê":2290,"Porto Celeste":1571,"Atlético Jatobá":1153,"Vila Imperial":1150,"Grêmio Maré Alta":1010,"Real Aroeira":917,"Costa Rubra":870,"Clube Mirante":168,"Onça Parda":83,"Tupanema":0,"Pampa Verde":900,"Serra Bronze":900,"Estrela do Cais":800,"Barra do Farol":600,"Araraúna":500};
/* valor do elenco em milhões de euros e folha mensal em R$ mi */
const SQB={"Vila Imperial":223,"Costa Rubra":219.2,"Atlético Jatobá":166.6,"União Itapoema":154.3,"Porto Celeste":115.4,"Clube Mirante":114.6,"Grêmio Maré Alta":112.6,"Barra do Farol":103.9,"Serra Bronze":101.2,"Estrela do Cais":99,"Araraúna":89,"Operário do Ipê":88.5,"Real Aroeira":84.6,"Pampa Verde":71.6,"Onça Parda":44.5,"Vento Sul":38.3,"Cruz do Engenho":36,"Atlético Caiçara":31.2,"Tupanema":29,"Lagoa Mansa":17.7,"Santa Aurélia":26,"Curupira EC":13,"Sertão Novo":10,"Pedra do Sino":14};
const FOL={"Costa Rubra":37.5,"União Itapoema":30,"Atlético Jatobá":30,"Vila Imperial":30,"Operário do Ipê":27,"Estrela do Cais":25,"Clube Mirante":22,"Grêmio Maré Alta":20,"Barra do Farol":20,"Real Aroeira":18,"Serra Bronze":16,"Porto Celeste":15,"Onça Parda":14,"Pampa Verde":12.5,"Araraúna":10,"Vento Sul":9,"Cruz do Engenho":8,"Tupanema":6,"Atlético Caiçara":5.5,"Lagoa Mansa":3.8};
/* valores individuais em milhões de euros */
const VIP={"Gonzalo Palacio":250,"Kristian Mikkelsen":220,"Valentin Perrin":200,"Ben Fairfax":200,"Nolan Barbier":200,"Hernán Robles":150,"Ramon Brito":140,"Dario Radić":140,"Rhys Parker":120,"Ignacio Figueroa":120,"Connor Merrick":120,"Hamish Merrick":120,"Víctor Sosa":110,"Fabian Brunner":125,"Alan Coutinho":80,"Ruan Mattos":70,"Igor Barbosa":50,"Robson Bezerra":45,"Ward de Boer":74,"Michele Testa":44,"Jonas Valença":27,"Everson Macedo":22,"Marlon Leal":20,"Iván Vega":15,"Nicolás Yáñez":14,"Emerson Chagas":14,"Uelinton Goulart":12,"Ryan Garner":12,"Leandro Lima":10,"Raí Queiroz":10,"Kauê Dutra":32,"Wesley Moreira":32,"Breno Quintela":20,"Hugo Peralta":15,"Murilo Lacerda":13,"Brayan Guzmán":11,"Júlio Amaral":10,"Igor Xavier":7,"Adriel Paiva":25,"Raí Macedo":23,"Tales Brandão":20,"Leandro Alves":22,"Luan Coutinho":10};
/* salários individuais em R$ mi por mês */
const VIW={"Luan Coutinho":4.1,"Tobias Sandberg":3.5,"Denis Guedes":3.5,"Patrick Baiano":3.5,"Nicolás Yáñez":3,"Diego Prado":3,"Murilo Lacerda":2.6,"Alisson Nunes":2,"Jonas Valença":2,"Marlon Leal":2,"Igor Xavier":2,"Kauê Dutra":2,"Gijs Vandamme":2,"Hugo Peralta":2.5,"Everson Macedo":0.95};
/* capacidade real aproximada dos estádios */
const CAPR={"Costa Rubra":78000,"Grêmio Maré Alta":78000,"Vila Imperial":43700,"União Itapoema":49200,"Real Aroeira":66700,"Estrela do Cais":16000,"Atlético Jatobá":62000,"Operário do Ipê":46000,"Barra do Farol":55600,"Pampa Verde":50100,"Clube Mirante":48000,"Serra Bronze":21900,"Porto Celeste":44600,"Onça Parda":42300,"Cruz do Engenho":40500,"Santa Aurélia":63900,"Monte Arara":63900,"Vento Sul":30800,"Tupanema":15000,"Araraúna":17000,"Curupira EC":19900,"Valdemar CF":83000,"Atlético Montearén":99000,"Costa Alba":70700,"Harrowmere":60700,"Kingsmoor":61000,"Wexcombe Town":74300,"Thornwick United":61300,"Blackwater Rovers":40300,"Eastmarch":62800,"Stonebridge Athletic":52300,"Ravenshore":42600,"Falkenburg":75000,"SC Steinach":81400,"Olympique Valmont":48600,"Rocca Azzurra":75800,"Virtus Porto Vecchio":75800,"Aurora Laguna":41500,"Montefalco":54700,"Castelmarino":70600,"União Serra Alta":68100,"Académico de Alvor":50000,"Vale Formoso SC":52100,"FC Molenveen":55900,"Oranjedam":35000,"SV Waterland":47500,"Glenmorrow":60800,"Boğazkale SK":53000,"Anadolu Yıldızı":47400,"Atlético Quebracho":85000,"Ferro del Sur":57000,"Bay Harbor FC":26700};
let REV0=[],WSC=[],VSC=[];
const vipK=(T,p)=>p.c>=0&&T[rN(p)+'@'+rN(CB[p.c])]||T[rN(p)];
const weekN=()=>rounds(lg(C().lg)),revOf=c=>G&&c===G.me&&G.rv?G.rv:REV0[c]||4;
/* calcula receita, valor e salário iniciais de todos */
function eco0(){const B={};for(const l of LG){const m=l.cl.reduce((a,c)=>a+clubO(c),0)/(l.cl.length||1);B[l.id]=m}
 for(const c of CB){const n=rN(c),br=/^br/.test(c.lg),L=CP[c.i].map(i=>PL[i]);REV0[c.i]=br&&REVB[n]?REVB[n]/6:!br&&REVE[n]||Math.max(.8,LRV[c.lg]*Math.exp((clubO(c.i)-B[c.lg])*.085)*.9);
  const k0=LFV[c.lg]||.55;let vip=0,rest=0;for(const p of L){p.o0=p.o;p.e0=p.e;p._n=rN(p);p._x=0;const f=vipK(VIP,p);p._v=f||rawV(p.o)*AGV[p.e]*PSV[p.p]*(.86+hash(rN(p))%29/100);if(f)vip+=f;else rest+=p._v}
  const t=br&&SQB[n];VSC[c.i]=t?Math.max(.12,(t-Math.min(vip,t*.8))/(rest||1)):k0;for(const p of L)if(!vipK(VIP,p))p._v*=VSC[c.i];
  const pay=br&&FOL[n]?FOL[n]*12/6:REV0[c.i]*(br?.38:.5);let vw=0,rw=0;for(const p of L){const f=br&&vipK(VIW,p);if(f)vw+=p._w=f*2;else rw+=wtO(p.o)*(p.e?1:.6)}WSC[c.i]=Math.max(pay*.35,pay-vw)/(rw||1);for(const p of L)if(!(br&&vipK(VIW,p)))p._w=WSC[c.i]*wtO(p.o)*(p.e?1:.6)}
 for(const p of PL)if(p.c<0)ecoP(p)}
function ecoP(p){const c=p.c>=0?p.c:p.c0>=0?p.c0:0;p.o0=p.o;p.e0=p.e;p._n=rN(p);p._x=1;p._v=p.i<BASE&&vipK(VIP,p)||rawV(p.o)*AGV[p.e]*PSV[p.p]*(VSC[c]||.5)*(.86+hash(rN(p))%29/100);p._w=p.i<BASE&&/^br/.test(CB[c].lg)&&vipK(VIW,p)*2||(WSC[c]||.01)*wtO(p.o)*(p.e?1:.45)}
const val=p=>{if(p._v===undefined)ecoP(p);const v=p._v*Math.exp((p.o-p.o0)*.15)*AGV[p.e]/AGV[p.e0];return v>=20?Math.round(v*2)/2:v>=1?Math.round(v*10)/10:Math.max(.01,Math.round(v*100)/100)};
const wY=p=>{if(p._w===undefined)ecoP(p);return p._w*Math.exp((p.o-p.o0)*.04)},wage=p=>wY(p)*1000/weekN(),wM=p=>wY(p)/12;
const payY=()=>{const l=G.ln||{};let t=SQ().reduce((a,p)=>a+wY(p)*(l[p.i]?.in?l[p.i].s:1),0);for(const i in l)if(!l[i].in)t+=wY(PL[i])*(1-l[i].s);return t};
/* o que o jogador pede para vir */
const askW0=p=>Math.max(wY(p)*1.05,(WSC[G.me]||.01)*(G.rv/(REV0[G.me]||G.rv))*wtO(p.o)*(p.e?.85:.5));
const signOn=p=>Math.max(val(p)*.12,wY(p)*.2),renC=p=>Math.max(.004,wY(p)*.2);
const renW=p=>Math.max(wY(p)*1.1,(WSC[G.me]||.01)*(G.rv/(REV0[G.me]||G.rv))*wtO(p.o)*(p.e?.8:.55));

const cashOf=c=>REV0[c]*(REV0[c]>150?.11:REV0[c]>30?.1:.08),divOf=c=>{const n=rN(CB[c]),b=/^br/.test(CB[c].lg);return b&&DIVB[n]!==undefined?DIVB[n]/6:REV0[c]*(b?.7:.3)};
const capOf=c=>CAPR[rN(CB[c])]||Math.round(clamp((clubO(c)-58)*2e3,6e3,6e4)/1e3)*1e3;

const tickOf=(rv,cap)=>clamp(Math.round(.055*rv*6e6/(cap*.7*23)/5)*5,15,600);
const health=c=>{const d=divOf(c)/REV0[c];return d>2?['Contas críticas','#b3281e']:d>1?['Muita dívida','#8a6100']:['Contas em dia','#147a40']};
const ecoF=c=>{const rv=REV0[c],cap=capOf(c),t=divOf(c),py=CP[c].reduce((a,i)=>a+wY(PL[i]),0),W=rounds(lg(CB[c].lg)),n=15*W;return{rv,py0:py,p0:tickOf(rv,cap),eco:1,cash:Math.round(cashOf(c)*20)/20,cap,price:tickOf(rv,cap)/6,opx:Math.max(rv*.12,rv*.94-py-t/15),vt:cashOf(c)*.8,vs:py*(t/rv>2?1.05:1.15),vr:py*(t/rv>2?1.05:1.15)/rv,vq:0,ln:{},tk:{},debts:t>.05?[{n,p:t/n,k:'c',t:INH,q:n,ref:null,m:0}]:[]}};
const INH='Dívida herdada da gestão anterior';
const opV=()=>G.opx/weekN(),base1=()=>G.rv/400;
/* carreira antiga passa para a economia nova sem perder o caixa */
function ecoMig(old){if(G.eco)return;const f=ecoF(G.me);G.rv=f.rv;G.py0=payY();G.opx=Math.max(f.rv*.12,f.rv*.94-G.py0-divOf(G.me)/15);G.p0=tickOf(f.rv,G.cap);G.price=clamp(Math.round(G.p0*clamp(G.price/(old||30),.5,2)/5)*5,10,900)/6;G.eco=1;G.life.sal=sal(G.me);const d=G.debts.find(d=>d.t.startsWith('Dívida herdada'));if(d)d.p=Math.min(d.p,G.rv*.05/weekN());G.offers=[];G.ecoN=1}
const sal=c=>Math.round((2+.16*revOf(c))*(G?.sm||1)*10)/10;
/* premiações por fase: valores em R$ mi, n = times antes do jogo */
const PRZ={natB:{32:3.6,16:4.7,8:6,4:9.5,2:78},natE:{32:1,16:3,8:6,4:12,2:60},nat:{32:.3,16:.5,8:1,4:2,2:9},S:{32:6,16:8,8:11,4:16,2:145},E:{32:70,16:66,8:75,4:90,2:150},O:{32:2,16:3,8:6,4:12,2:50},W:{32:30,16:42,8:73,4:117,2:220}};
const cupP=(k,n)=>{const g=C().lg.slice(0,2),T=k===0?(g==='br'?PRZ.natB:/^(en|es|it|de|fr)$/.test(g)?PRZ.natE:PRZ.nat):k===1?PRZ[cfOf(G.me)]||PRZ.O:PRZ.W;return(T[n]||T[32])/6};
const LGP={br1:8,en1:64,es1:45,it1:28,de1:38,fr1:14};
const lgPrize=(pos,n)=>Math.round((LGP[C().lg]||G.rv*.04)*(.3+.7*(n-pos)/(n-1))*100)/100;
/* depois da temporada a receita acompanha o desempenho */
function ecoYear(pos,up,dn){const r=clamp(1+clamp((G.obj-pos)*.01,-.06,.08)+(pos===1?.05:0),.9,1.14)*(up?1.7:dn?.6:1);G.rv*=r;G.opx*=r>1?r:Math.pow(r,.7);G.p0=tickOf(G.rv,G.cap);G.py0=payY();return r}
const ecoSave=()=>PL.filter(p=>p._x&&p.c!==-1&&(p.c===G.me||p.c<0||p.i<BASE||p.e===0||lnOf(p))).map(p=>p.i>=BASE&&p.c>=0&&p.c!==G.me&&!lnOf(p)?[p.i,p.o0]:[p.i,+p._v.toFixed(3),+p._w.toFixed(6),p.o0,p.e0]);
function ecoLoad(E,ix){for(const p of PL)if(p.i>=BASE)ecoP(p);for(const[i,v,w,o,e]of E||[]){const p=PL[ix(i)];if(p&&v!==undefined&&w===undefined){const n=p.o;p.o=v;ecoP(p);p.o=n}else if(p){p._v=v;p._w=w;p.o0=o;p.e0=e;p._x=1;p._n=rN(p)}}}
