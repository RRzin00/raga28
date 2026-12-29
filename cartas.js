/* Figurinhas: a carta inteira é desenhada aqui, com moldura por raridade, cores do clube e o próprio boneco do jogo recortado. */
const CTM={/* raridade: tons da moldura, tinta do texto, plaquinhas da força e da posição */
 co:{p:['#e4dccb','#efe8d9','#f8f3e8','#eee6d5'],t:'#15191b',s:'#5b5a52',a:'#15191b',b:'#ffffff',c:'#ffffff',d:'#15191b'},
 pr:{p:['#7f8c95','#aebac1','#dfe7eb','#f6fafb'],t:'#10161a',s:'#3e4a51',a:'#2b363d',b:'#ffffff',c:'#f3f7f9',d:'#10161a'},
 ou:{p:['#8f5d0b','#c78c1a','#edbd3e','#ffe99a'],t:'#231502',s:'#5a3b05',a:'#2a1a04',b:'#ffd95a',c:'#ffe99a',d:'#2a1a04'},
 br:{p:null,t:'#0f1230',s:'#343a66',a:'#ffffff',b:'#151a3d',c:'#151a3d',d:'#ffffff'},
 sr:{p:['#0b0b0e','#17171c','#24242b','#0f0f13'],t:'#ffffff',s:'#c9c4bb',a:'#d2202a',b:'#ffffff',c:'#f7cf1d',d:'#15191b'},
 me:{p:['#8b121a','#b5161f','#d2202a','#e8433a'],t:'#ffffff',s:'#ffd9a8',a:'#f7cf1d',b:'#15191b',c:'#ffffff',d:'#d2202a'}};
const CTP={G:'GOL',D:'DEF',M:'MEI',A:'ATA'};
/* números da ficha: os mesmos que valem em campo */
function figAt(f){const p={n:f.n,p:f.p,o:f.o},a=f.at?{ve:f.at.ve-f.o,te:f.at.te-f.o,fi:f.at.fi-f.o,fs:f.at.fs-f.o}:atD(p),q=(k,d)=>clamp(Math.round(f.o+a[k]+(f.at?0:d)),12,99);if(f.p==='G')return[['REF',q('fs',1)],['MÃO',q('te',0)],['SAÍ',q('ve',-4)],['PÉS',q('fi',-22)]];const D={A:[3,0,2,-36],M:[-1,3,-9,-9],D:[-1,-7,-31,3]}[f.p];return[['VEL',q('ve',D[0])],['TÉC',q('te',D[1])],['FIN',q('fi',D[2])],['MAR',q('fs',D[3])]]}
/* escudo como imagem, carregado uma vez */
const CRM=new Map();
function ctEscI(c){const k=c.i+'|'+c.c1+c.c2+JSON.stringify(crOf(c)).slice(0,400);let m=CRM.get(k);if(!m){m=new Image();m.src=crOf(c).img||'data:image/svg+xml,'+encodeURIComponent(crSVG(c));CRM.set(k,m);if(CRM.size>260)CRM.delete(CRM.keys().next().value)}return m.complete&&m.width?m:null}
/* ---------- facetas: a mesma cara angulosa dos bonecos, usada nas molduras ---------- */
const CTFAC=new Map();
function facetas(r,W,H){const k=r+W;if(CTFAC.has(k))return CTFAC.get(k);const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d'),z=rnd({co:3,pr:11,ou:23,br:37,sr:41,me:53}[r]||7),n=r==='co'?1:7,m=r==='co'?1:10,P=[],T=CTM[r].p;
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)P.push([(i+(i&&i<n?(z()-.5)*.8:0)+(j&1&&i&&i<n?.3:0))/n*W,(j+(j&&j<m?(z()-.5)*.8:0))/m*H]);
 const cor=(cx,cy,v)=>{if(r==='br'){const h=(cx/W*200+cy/H*260+v*70)%360;return`hsl(${h},${78+v*14}%,${70+v*20}%)`}if(r==='sr'){if(v>.93)return'#d2202a';if(v>.87)return'#f7cf1d'}const g=Math.max(0,Math.min(.999,.5+.38*Math.sin(cx/W*3.4-cy/H*5.2)+(v-.5)*.85));return T[g*T.length|0]};
 const tri=(a,b,c)=>{const v=z(),cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3;x.fillStyle=x.strokeStyle=cor(cx,cy,v);x.lineWidth=1;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...c);x.closePath();x.fill();x.stroke()};
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=P[j*(n+1)+i],b=P[j*(n+1)+i+1],c=P[(j+1)*(n+1)+i],d=P[(j+1)*(n+1)+i+1];if((i+j)&1){tri(a,b,c);tri(b,d,c)}else{tri(a,b,d);tri(a,d,c)}}
 if(r==='co'){/* papel com grão */for(let i=0;i<W*H/260;i++){x.fillStyle=z()<.5?'rgba(90,75,45,.07)':'rgba(255,255,255,.3)';x.fillRect(z()*W,z()*H,1.4,1.4)}}
 CTFAC.set(k,o);return o}
/* ---------- boneco recortado: pinta em fundo preto e em fundo branco, e a diferença dá o recorte ---------- */
const RTC=new Map();let RTB=null;
const RTP={A:{al:[.12,.2,.35],ar:[-.1,.36,1.2],lean:.02},M:{al:[.1,.32,1.0],ar:[.12,.2,.35],lean:0},D:{al:[.05,.34,1.05],ar:[.05,.34,1.05],mf:2,lean:-.02},G:{al:[-.2,.42,1.25],ar:[-.2,.42,1.25],lean:.06},
 /* as cartas raras têm pose de craque */R:[{al:[-.52,-.6,1.38],ar:[-.42,-.66,1.4],lean:-.05},{al:[.1,.22,.4],ar:[-1.15,.02,1.85],mf:2,lean:.03},{al:[-.95,-.32,1.15],ar:[-.95,-.32,1.15],mf:2,lean:.05},{al:[.12,.24,.35],ar:[-.75,-.42,1.35],mf:2,lean:.02}],S:{al:[-2.6,.35,.5],ar:[-2.6,.35,.5],mf:2,lean:-.05}};
const rtPz=f=>{const r=suRa(f);return f.p==='G'?RTP.G:r==='sr'?RTP.S:r==='co'||r==='pr'?RTP[f.p]:RTP.R[r==='me'?0:hash(nmR(f))%4]};
/* desenha duas vezes, em preto e em branco, e devolve só o que não é fundo */
function rtMate(W,H,fn){const E=V.E,cv=V.cv,o=document.createElement('canvas');o.width=W;o.height=H;if(!RTB)RTB=document.createElement('canvas');const faz=()=>{const s=Math.min(1,cv.width/(W*2),cv.height/(H*2))*2,w=Math.min(cv.width,W*s|0),h=Math.min(cv.height,w*H/W|0),h0=E.lv,hd=E.hd,ci=E.ci;RTB.width=W*2;RTB.height=H;const x=RTB.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';
  for(const b of[0,1]){fn([b,b,b],w,h);x.drawImage(cv,0,cv.height-h,w,h,b*W,0,W,H)}E.lv=h0;E.hd=hd;E.ci=ci;
  const A=x.getImageData(0,0,W,H),B=x.getImageData(W,0,W,H),a=A.data,q=B.data;for(let i=0;i<a.length;i+=4){const d=((q[i]-a[i])+(q[i+1]-a[i+1])+(q[i+2]-a[i+2]))/3,al=Math.max(0,Math.min(255,255-d));if(al<4){a[i+3]=0;continue}const k=255/al;a[i]=Math.min(255,a[i]*k);a[i+1]=Math.min(255,a[i+1]*k);a[i+2]=Math.min(255,a[i+2]*k);a[i+3]=al}o.getContext('2d').putImageData(A,0,0)};
 try{AQC.seguro?AQC.seguro(faz):faz()}catch(e){console.warn(e)}return o}
function figRt(f,k=1){const E=V.E,W=Math.round(300*k),H=Math.round(340*k),ky=f.n+'|'+f.lc+'|'+suRa(f)+'|'+k+(f.cc?JSON.stringify(f.fa)+f.c1:'');if(!E)return null;if(RTC.has(ky)){const v=RTC.get(ky);RTC.delete(ky);RTC.set(ky,v);return v}
 const c=f.cc?{n:'',c1:f.c1,c2:f.c2}:CB[f.lc]||CB[0],K=f.cc?{a:c.c1,b:c.c2,s:c.c2,m:c.c1,p:0}:kitHex(c),r=suRa(f),pz=f.pz!==undefined?f.pz===9?RTP.S:RTP.R[f.pz]:rtPz(f),vir=f.p==='G'?0:r!=='co'&&r!=='pr'?.1:hash(nmR(f))&1?.2:-.2,q={...kit3(K,f.cc?null:c),...(f.cc?LKF({...FDEF,bs:0,w:98,...f.fa}):lookOf({n:f.n,p:f.p,o:f.o,e:1,li:9e6+hash(nmR(f))%4e6,lc:f.lc},0)),ht:1,num:0};
 if(f.p==='G')Object.assign(q,{shirt:[.62,.3,.85],pat:0,long:1,glove:[.95,.95,.92]});delete q.fx;if(pz.mf)q.mf=pz.mf;
 const o=rtMate(W,H,(bg,w,h)=>{E.begin([.1,1.66,2.2],[0,1.485,0],.43,bg,{amb:[.66,.68,.74],sun:[1.06,1,.92],dir:[-.55,.75,.8],vp:[w,h],top:bg,fog:[900,999]});const g=E.g;g.bindFramebuffer(g.FRAMEBUFFER,null);g.clearColor(...bg,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);E.man(0,0,0,vir,0,0,q,{P:{...pz,hd:[-vir*.8,.02],ace:1}})});
 if(RTC.size>36)RTC.delete(RTC.keys().next().value);RTC.set(ky,o);return o}
/* ---------- a carta: 500 x 700, desenhada no tamanho que a tela pedir ---------- */
const ctTxt=(x,t,X,Y,z,mx,al='left',it=1,ls=0)=>{x.textAlign=al;x.font=`${it?'italic ':''}400 ${z}px "Raga Titulo",Arial`;const w=x.measureText(t).width;if(w>mx){z*=mx/w;x.font=`${it?'italic ':''}400 ${z}px "Raga Titulo",Arial`}x.fillText(t,X,Y);return Math.min(w,mx)};
const ctForma=x=>{x.beginPath();x.moveTo(26,0);x.lineTo(436,0);x.lineTo(500,64);x.lineTo(500,674);x.lineTo(474,700);x.lineTo(64,700);x.lineTo(0,636);x.lineTo(0,26);x.closePath()};
/* devolve falso quando o escudo ainda está carregando */
function figD(o,f,mini,rk=1){const W=500,H=700,x=o.getContext('2d'),r=suRa(f),T=CTM[r],c=f.cc?{n:f.cn||'Raga',i:'me',c1:f.c1,c2:f.c2,esx:f.ex}:CB[f.lc]||{n:'',c1:'#555555',c2:'#ffffff',i:-1},cr=c.i===-1?null:ctEscI(c),s=o.width/W,yl=mini?560:530,yr=mini?522:492,A=lum(c.c1)<.03&&lum(c.c2)<.1?'#3a3f46':c.c1,rar=r!=='co'&&r!=='pr';
 x.setTransform(s,0,0,s,0,0);x.clearRect(0,0,W,H);x.save();ctForma(x);x.clip();x.drawImage(facetas(r,500,700),0,0,W,H);
 /* janela com as cores do clube */
 const jan=()=>{x.beginPath();x.moveTo(40,18);x.lineTo(428,18);x.lineTo(482,72);x.lineTo(482,yr);x.lineTo(18,yl);x.lineTo(18,40);x.closePath()};x.save();jan();x.clip();
 const g=x.createLinearGradient(0,0,380,560),es=(h,k)=>'rgb('+hex(h).map(v=>Math.round(Math.max(0,Math.min(1,v*k+(k>1?(k-1)*.16:0)))*255)).join()+')';g.addColorStop(0,es(A,1.18));g.addColorStop(.55,es(A,.86));g.addColorStop(1,es(A,.42));x.fillStyle=g;x.fillRect(0,0,W,H);
 const c2=cdist(c.c1,c.c2)>.25?c.c2:lum(c.c1)>.4?'#15191b':'#ffffff';
 if(rar){/* raios saindo de trás do jogador */x.fillStyle=c2;x.globalAlpha=r==='br'?.26:.2;for(let i=0;i<14;i++){const a=i/14*6.2832+.12,b=a+.2;x.beginPath();x.moveTo(250,250);x.lineTo(250+Math.cos(a)*700,250+Math.sin(a)*700);x.lineTo(250+Math.cos(b)*700,250+Math.sin(b)*700);x.fill()}}
 else{x.fillStyle=c2;x.globalAlpha=r==='pr'?.24:.18;for(let i=-3;i<9;i+=2){x.beginPath();x.moveTo(i*78,600);x.lineTo(i*78+300,0);x.lineTo(i*78+378,0);x.lineTo(i*78+78,600);x.fill()}}
 /* retícula de gráfica, mais forte embaixo */x.fillStyle=c2;x.globalAlpha=.3;for(let j=0;j<13;j++){const y=330+j*17,q=j/13*4.6;for(let i=0;i<31;i++){x.beginPath();x.arc(i*17+(j&1)*8.5,y,q,0,7);x.fill()}}
 x.globalAlpha=1;{const q=x.createRadialGradient(250,220,30,250,230,330);q.addColorStop(0,'rgba(255,255,255,.42)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,W,H)}
 x.restore();
 /* jogador: por dentro da janela embaixo, e a cabeça pode passar da moldura */
 const rt=figRt(f,rk);if(rt){x.save();x.beginPath();x.moveTo(18,0);x.lineTo(482,0);x.lineTo(482,yr);x.lineTo(18,yl);x.closePath();x.clip();const w=mini?520:486,h=w*340/300;x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=26*s;x.shadowOffsetX=10*s;x.shadowOffsetY=6*s;x.drawImage(rt,(W-w)/2+(mini?18:10),(mini?572:542)-h+4,w,h);x.restore()}
 x.save();jan();x.clip();{const q=x.createLinearGradient(0,yl-150,0,yl);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=q;x.fillRect(0,yl-150,W,160)}x.restore();
 /* fios da moldura */x.lineJoin='miter';jan();x.lineWidth=5;x.strokeStyle=T.a==='#ffffff'?'#151a3d':r==='co'?c.c1:T.a;x.stroke();x.beginPath();x.moveTo(18,yl+9);x.lineTo(482,yr+9);x.lineWidth=6;x.strokeStyle=r==='sr'?'#f7cf1d':r==='me'?'#f7cf1d':c2==='#ffffff'&&r==='co'?c.c1:c2;x.stroke();
 ctForma(x);x.lineWidth=6;x.strokeStyle='rgba(255,255,255,.55)';x.stroke();x.lineWidth=2.5;x.strokeStyle='rgba(0,0,0,.55)';x.stroke();x.restore();
 x.textBaseline='alphabetic';
 /* plaquinhas tortas, como as do 2 e do 8 do nome do jogo */
 const pl=(X,Y,w,h,a,cf,ct,t,z)=>{x.save();x.translate(X+w/2,Y+h/2);x.rotate(a);x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=9*s;x.shadowOffsetY=5*s;x.fillStyle=cf;x.beginPath();x.moveTo(-w/2+3,-h/2);x.lineTo(w/2,-h/2+4);x.lineTo(w/2-4,h/2);x.lineTo(-w/2,h/2-3);x.fill();x.shadowColor='transparent';x.fillStyle=ct;x.textBaseline='middle';ctTxt(x,t,0,z*.05,z,w*.86,'center');x.restore()};
 if(mini){pl(14,14,172,168,-.09,T.a,T.b,String(f.o),148);pl(28,176,128,66,.06,T.c,T.d,CTP[f.p],56)}else{pl(16,14,136,132,-.09,T.a,T.b,String(f.o),114);pl(32,142,100,50,.06,T.c,T.d,CTP[f.p],41)}
 if(cr){const q=mini?118:84,X=mini?362:392,Y=mini?22:26;x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=8*s;x.shadowOffsetY=4*s;const k=Math.min(q/cr.width,q*1.12/cr.height);x.drawImage(cr,X+(q-cr.width*k)/2-(mini?18:16),Y+18,cr.width*k,cr.height*k);x.restore()}
 /* clareia ou escurece a placa do nome para a leitura ficar fácil */x.save();ctForma(x);x.clip();x.beginPath();x.moveTo(0,yl+13);x.lineTo(500,yr+12);x.lineTo(500,700);x.lineTo(0,700);x.closePath();x.clip();x.fillStyle={co:'rgba(255,255,255,0)',pr:'rgba(235,242,246,.52)',ou:'rgba(250,206,84,.5)',br:'rgba(255,255,255,.44)',sr:'rgba(10,10,13,.62)',me:'rgba(150,14,24,.45)'}[r];x.fillRect(0,480,500,220);x.restore();
 x.fillStyle=T.t;const nm=f.cc?f.n.toUpperCase():shortN(f.n);
 if(mini)ctTxt(x,nm,250,666,102,446,'center');
 else{x.save();ctTxt(x,nm,30,604,72,440);x.restore();const L=figAt(f);L.forEach(([k,v],i)=>{const X=30+i*113;x.fillStyle=T.t;x.font='italic 400 43px "Raga Titulo",Arial';x.textAlign='left';x.fillText(v,X,668);const w=x.measureText(String(v)).width;x.fillStyle=T.s;x.font='700 20px "Raga Texto",Arial';x.fillText(k,X+w+7,667)})}
 return!!cr||c.i===-1}
