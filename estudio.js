/* Estúdio: brincos, piercings, tatuagens, anéis e detalhes do rosto. Vale para o dirigente, para os jogadores e para o povo da rua. */
Object.assign(MARC,{agulha:['Agulha Preta','de tatuagem',x=>{x.beginPath();x.moveTo(58,14);x.lineTo(70,14);x.lineTo(68,84);x.lineTo(64,114);x.lineTo(60,84);x.closePath();x.fill();x.fillRect(44,36,40,12)}],brilho:['Brilho Real','de joias',x=>{x.beginPath();x.moveTo(34,26);x.lineTo(94,26);x.lineTo(114,52);x.lineTo(64,112);x.lineTo(14,52);x.closePath();x.fill()}]});
Object.assign(CRP,{diam:'dff1fb',tinta:'17202b',tverm:'8e1f2a',tazul:'1f4f86',tverde:'1f5f47',troxo:'4b2f74'});
const TTN=['','Fechado','Tribal','Rosas','Geométrica','Escamas','Símbolos','Chamas','Frases'],TTP=[0,2400,900,1800,1500,2100,700,1600,500],TTC='tinta/tinta tinta/tverm tinta/tazul tinta/tverde tinta/troxo',
 tts=(p,n,f)=>[[p+'0','agulha','Sem tatuagem',0,{},'preto'],...TTN.slice(1).map((t,i)=>[p+(i+1),'agulha',t,Math.round(TTP[i+1]*f),{i:i+1},p==='n'?'tinta':TTC])],JO='ouro prata preto diam verm verde';
const BRN=['','Argolinha','Argola grande','Brilhante','Cruz','Pérola','Alargador','Duas argolas','Pino longo','Argola com pingente'],PIN=['','Argola no nariz','Ponto no nariz','Septo','Sobrancelha','Lábio','Argolas na orelha','Completo'],FAN=['','Estrela','Raio','Coração','Frase na testa','Riscos no rosto'],DTN=['','Risco na sobrancelha','Dois riscos','Sardas','Cicatriz','Pinta','Maquiagem leve','Maquiagem forte'];
const lst=(p,m,N,pr,cor,z)=>N.map((t,i)=>i?[p+i,m,t,pr[i-1],{i},typeof cor==='string'?cor:cor[i-1]]:[p+'0',m,z,0,{},'preto']);
Object.assign(CAT,{bri:lst('b',"brilho",BRN,[390,690,1900,850,620,180,980,450,1100],JO,'Sem brinco'),pie:lst('p','brilho',PIN,[190,160,240,220,200,380,890],'prata ouro preto diam','Sem piercing'),
 tbe:tts('e','esquerdo',1),tbd:tts('d','direito',1),tpe:tts('l','perna',1.2),tpc:tts('n','pescoço',.7),ros:lst('r','agulha',FAN,[250,250,250,400,350],'preto','Rosto sem tatuagem'),
 det:lst('t','agulha',DTN,[40,60,90,150,40,120,190],'preto','Sem detalhe'),
 ane:lst('g','brilho',['','Um anel','Três anéis','Anel em todos os dedos'],[590,1500,2600],JO,'Sem anel'),gri:lst('q','brilho',['','Dentes de joia'],[4900],'ouro prata','Dentes naturais')});
const SLE=[['bri','Brincos'],['pie','Piercing'],['tbe','Braço esquerdo'],['tbd','Braço direito'],['tpe','Pernas'],['tpc','Pescoço'],['ros','Rosto'],['det','Detalhes'],['ane','Anéis'],['gri','Dentes']];
for(const[s]of SLE)for(const r of CAT[s])RP[r[0]]={id:r[0],m:r[1],n:r[2],p:r[3]/6000,s,d:r[4],c:CO(r[5])};
/* aplica no corpo */
function marcar(k,on){for(const[s]of SLE){const o=on[s],P=o&&RP[o[0]];if(!P)continue;const i=P.d.i||0,c=(P.c[o[1]]||P.c[0]).map(H3),a=c[0],b=c[1]||a;
 if(s==='bri')k.br=i?{m:i,c:a}:0;else if(s==='pie')k.pi=i?{m:i,c:a}:0;else if(s==='tbe'){k.te=i?{n:i,c:b}:0;k.tat=0}else if(s==='tbd')k.td=i?{n:i,c:b}:0;else if(s==='tpe')k.tl=i?{n:i,c:b}:0;else if(s==='tpc')k.tp=i;else if(s==='ros')k.tr=i;else if(s==='det'){k.dt=i;k.dc=c}else if(s==='ane')k.an=i?{m:i,c:a}:0;else{k.gr=i?a:0;if(i)k.sm=1}}return k}
{const v0=vestir;vestir=function(k,on,E){return marcar(v0(k,on,E),on)}}
/* ---- peças ---- */
let JOI=null;
function joias(E){if(JOI&&JOI.E===E)return JOI;const G=f=>{const b=E.batch();f(b);return b.build()},W=[1,1,1],O=[0,0,0],
 /* argola: centro, raio, grossura, giro em y */
 arg=(b,x,y,z,R,r,gy=0,rx=0)=>b.add(loft([...Array(17)].map((_,i)=>{const t=i/16*6.2832,C=Math.cos(t),S=Math.sin(t);return[...Array(5)].map((_,j)=>{const u=j/5*6.2832,q=R+r*Math.cos(u),X=C*q,Y0=S*q,Z0=r*Math.sin(u),Y=Y0*Math.cos(rx)-Z0*Math.sin(rx),Z=Y0*Math.sin(rx)+Z0*Math.cos(rx);return[x+X*Math.cos(gy)+Z*Math.sin(gy),y+Y,z-X*Math.sin(gy)+Z*Math.cos(gy)]})}),false),O,W,W),
 par=f=>G(b=>{for(const s of[-1,1])f(b,s)}),ex=.0925,ey=.1755,ez=-.004,gem=(b,x,y,z,r)=>{b.add('cone',[x,y+r*.35,z],[r*2,r*.9,r*2],[1.15,1.15,1.15]);b.add('cone',[x,y-r*.45,z],[r*2,r*.95,r*2],[.85,.85,.85],0,0,Math.PI)};
 const B=[null,par((b,s)=>arg(b,s*ex,ey-.008,ez,.0105,.0026,1.57)),par((b,s)=>arg(b,s*(ex+.002),ey-.024,ez,.0265,.003,1.57)),par((b,s)=>gem(b,s*(ex+.007),ey+.003,ez,.0085)),
  par((b,s)=>{arg(b,s*ex,ey-.004,ez,.007,.002,1.57);b.add('box',[s*(ex+.002),ey-.03,ez],[.0045,.034,.0065],W);b.add('box',[s*(ex+.002),ey-.024,ez],[.0045,.0065,.022],W)}),
  par((b,s)=>b.add('sph',[s*(ex+.006),ey,ez],[.0175,.0175,.0175],W)),par((b,s)=>{arg(b,s*(ex+.003),ey+.002,ez,.0115,.0036,1.57);b.add('cyl',[s*(ex+.002),ey+.002,ez],[.02,.006,.02],[.2,.2,.2],0,0,0,1.5708)}),
  par((b,s)=>{arg(b,s*ex,ey-.008,ez,.0105,.0026,1.57);arg(b,s*(ex+.004),ey+.012,ez-.013,.009,.0023,1.57)}),par((b,s)=>{b.add('sph',[s*(ex+.004),ey,ez],[.008,.008,.008],W);b.add('cyl',[s*(ex+.004),ey-.028,ez],[.0045,.05,.0045],W);gem(b,s*(ex+.004),ey-.056,ez,.006)}),
  par((b,s)=>{arg(b,s*ex,ey-.01,ez,.0125,.0026,1.57);gem(b,s*ex,ey-.034,ez,.008)})];
 const nar=b=>arg(b,.0235,.1725,.1075,.0085,.002,.9),pon=b=>b.add('sph',[-.0225,.178,.1085],[.0072,.0072,.0072],W),sep=b=>arg(b,0,.1655,.1205,.0095,.0023,0,.25),sob=b=>{for(const q of[-1,1])b.add('sph',[.0585,.2585+q*.0085,.0975-q*.0015],[.007,.007,.007],W);b.add('cyl',[.0585,.2585,.0965],[.003,.016,.003],W)},lab=b=>arg(b,-.0165,.1275,.1035,.0085,.002,-.5),ore=b=>{for(const s of[-1,1])for(let i=0;i<3;i++)arg(b,s*(.095+.0015*i),.2+i*.0125,-.021+i*.004,.0068,.002,1.57)};
 const D=(b,i)=>{const z=-.031+i*.0222;b.add(loft([-.3085,-.3175].map(y=>[...Array(8)].map((_,j)=>{const t=j/8*6.2832;return[-.001+Math.cos(t)*.0132,y,z+Math.sin(t)*.0132]}))),O,W,W);if(i&1)gem(b,.0135,-.313,z,.0055)};
 return JOI={E,B,P:[null,G(nar),G(pon),G(sep),G(sob),G(lab),G(ore),G(b=>{pon(b);sep(b);sob(b);ore(b)})],A:[null,G(b=>D(b,2)),G(b=>{D(b,0);D(b,2);D(b,3)}),G(b=>{for(let i=0;i<4;i++)D(b,i)})]}}
/* código do rosto para o shader: pescoço + 10 rosto + 100 detalhe + 1000 dentes */
const hdC=k=>(k.tp||0)+10*(k.tr||0)+100*(k.dt||0)+(k.gr?k.gr[2]>.5?2000:1000:0);
/* ---- editor dos jogadores ---- */
Object.assign(FDEF,{td:0,tl:0,tp:0,tr:0,dt:0,br:0,bc:0,pi:0});
const BCC=['ouro','prata','preto','diam'],inkC=H3('tinta');
{const l0=LKF;LKF=f=>{const c=H3(BCC[f.bc||0]);return{...l0(f),tat:0,te:f.tt?{n:f.tt,c:inkC}:0,td:f.td?{n:f.td,c:inkC}:0,tl:f.tl?{n:f.tl,c:inkC}:0,tp:f.tp||0,tr:f.tr||0,dt:f.dt||0,dc:[H3('verm'),H3('roxo')],br:f.br?{m:f.br,c}:0,pi:f.pi?{m:f.pi,c}:0}}}
{const o0=lookOf;lookOf=function(p,i,gk){const k=o0(p,i,gk);return G&&G.pc&&p.i===G.pc.i&&G.life&&G.life.rp?marcar(k,G.life.rp.on):k}}
{const m0=ME;ME=(club,life)=>{const k=m0(club,life);if(G&&G.pc){const f=lookOf(PL[G.pc.i],0);for(const q of['te','td','tl','tp','tr','dt','dc','br','pi','gr'])if(!k[q])k[q]=f[q]}return k}}
const edJ=row=>row('br',BRN.map((t,i)=>[i,t||'Sem brinco']))+row('pi',PIN.map((t,i)=>[i,t||'Sem piercing']))+row('bc',[[0,'Ouro'],[1,'Prata'],[2,'Preto'],[3,'Diamante']]),
 edT=row=>[['tt','Braço esquerdo'],['td','Braço direito'],['tl','Pernas'],['tp','Pescoço']].map(([k,n])=>row(k,TTN.map((t,i)=>[i,t||n+(k==='tl'?' limpas':' limpo')]))).join('')+row('tr',FAN.map((t,i)=>[i,t||'Rosto limpo'])),
 edD=row=>row('dt',DTN.map((t,i)=>[i,t||'Sem detalhe']));
/* povo da rua */
{const g0=gente;gente=function(r){const k=g0(r),on={},s=(q,n)=>{const L=CAT[q],i=1+(r()*(n||L.length-1)|0);on[q]=[L[i][0],r()*RP[L[i][0]].c.length|0]};if(r()<(k.fem?.6:.24))s('bri');if(r()<.1)s('pie');if(r()<.22)s('tbe');if(r()<.18)s('tbd');if(r()<.12)s('tpe');if(r()<.08)s('tpc');if(k.fem&&r()<.4)on.det=['t6',r()*4|0];else if(r()<.22)s('det',5);if(r()<.12)s('ane',2);return marcar(k,on)}}
