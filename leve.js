/* Modo leve: desenho simples, sem espelho, neblina, brilho, sombra suave nem partículas.
   Vale para o aparelho inteiro, não só para um jogo salvo. No automático ele também entra sozinho quando o celular não aguenta. */
const LEVE={on:(()=>{try{return+localStorage.getItem('dfc-leve')||0}catch{return 0}})(),
 TX:'O normal mira 60 quadros por segundo e ajusta a imagem sozinho. A alta deixa tudo no máximo e pede placa de vídeo boa. O modo leve desliga reflexo na água, neblina, brilho, sombras suaves e poeira. O jogo fica mais simples de ver e bem mais liso em celular fraco.',
 poe(v){LEVE.on=v?1:0;try{localStorage.setItem('dfc-leve',LEVE.on)}catch{}V.ql=null;if(typeof G!=='undefined'&&G)opts();else if(V.E){V.ql=v?'l':'a';RQ.md='';V.E.lv=v?0:2;V.E.ci=v?0:3}},
 folha(){sheet(`<h1>Opções</h1><h3 style="margin:14px 0 8px">Qualidade do 3D</h3><div class="wrap">${[[0,'Normal'],[1,'Modo leve']].map(([v,t])=>`<button data-a="levm" data-v="${v}" class="${LEVE.on===v?'on':''}">${t}</button>`).join('')}</div><p class="mut" style="margin:10px 0 0">${LEVE.TX}</p>${nmOp()}<p class="mut" style="margin:14px 0 0">As outras opções aparecem depois que você começa uma carreira.</p>`)},
 /* troca os programas da placa de vídeo pelos simples, e devolve ao sair */
 troca(E,l){if(l&&!E.Lv){const corta=(t,a,b,n,r)=>{const i=t.indexOf(a),j=t.indexOf(b,i);if(i<0||j<0)throw Error('corte');return t.slice(0,i)+r+t.slice(j+n)};
   /* pessoas e carros: mesmo desenho, sem dobra de pano, sujeira nem contorno do sol */
   let f=corta(E.fP,'uniform vec4 Uc;','*.2);}',6,'uniform vec4 Uc;vec3 ceuF(vec3 d){return F;}');f=corta(f,'float n3(vec3 p){','\n',1,'float n3(vec3 p){vec3 q=sin(p*vec3(1.93,2.17,2.39)+p.yzx*1.31);return .5+.5*q.x*q.y*.7+.15*q.z;}\n');
   f=f.replace('if(f<11.)n=normalize(mix(n,bmp(n,dob(O)),smoothstep(11.,6.,f)));','').replace('n=bmp(n,s*.0065*step(f,16.));','');
   E.Lv={S:E.pr(LEVE.VS,LEVE.FS),P:E.pr(E.vP,f),K:E.pr(LEVE.VK,LEVE.FK)};E.Nv={S:E.S,P:E.P,K:E.K}}
  if(!E.Lv)return;const Q=l?E.Lv:E.Nv;E.S=Q.S;E.P=Q.P;E.K=Q.K;E.leve=l;E.cur=null},
 VS:`attribute vec3 p,n;attribute vec4 c;uniform mat4 V,M;uniform vec3 S;uniform vec4 C;uniform vec3 L,A,D;uniform vec2 Z;uniform float Q;uniform vec3 Y;varying vec3 k;varying float f;
void main(){vec4 w=M*vec4(p,1.);if(c.a<-.5)w.y+=max(sin(Z.x+w.x*2.7+w.z*3.9),0.)*Z.y;vec3 N=normalize((M*vec4(n/(S*S),0.)).xyz);float d=max(dot(N,L),0.);vec3 b=c.rgb*C.rgb;float e=clamp(c.a+C.a,0.,1.);k=mix(b*(A*(.72+.28*N.y)+D*d),b*1.15,e);if(Q>0.){vec3 v=normalize(Y-w.xyz),h=normalize(v+L);k+=Q*(D*pow(max(dot(N,h),0.),38.)*1.6+A*pow(1.-max(dot(N,v),0.),3.)*.55*(.5+.5*N.y));}gl_Position=V*w;f=gl_Position.w;}`,
 FS:`precision mediump float;varying vec3 k;varying float f;uniform vec3 F;uniform vec2 G;void main(){float l=dot(k,vec3(.3,.59,.11));vec3 c=max(mix(vec3(l),k,1.1),0.);vec3 d=min(c,vec3(1.));c=mix(c,d*d*(3.-2.*d),.2);gl_FragColor=vec4(mix(c,F,clamp((f-G.x)/(G.y-G.x),0.,1.)),1.);}`,
 /* céu: degradê, sol e uma camada de nuvem */
 VK:`attribute vec3 p,n;attribute vec4 c;varying vec2 q;void main(){gl_Position=vec4(p.x*2.,-p.z*2.,.9999,1.);q=vec2(p.x*2.,-p.z*2.);}`,
 FK:`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 q;uniform vec3 F,U,Df,Dr,Du,L,D;uniform vec2 H;uniform float N,T;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n2(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
void main(){vec3 c=mix(F,U,clamp((q.y-H.x)*H.y,0.,1.));if(N>.5){vec3 d=normalize(Df+Dr*q.x+Du*q.y);float dia=smoothstep(.12,.5,max(F.b,F.r*.8)),s=max(dot(d,L),0.),y=max(d.y,0.);c=mix(F,U,sqrt(clamp(y*1.7,0.,1.)));c+=D*dia*(smoothstep(.9985,.9992,s)+pow(s,18.)*.2);
 if(d.y>.02){vec2 p=d.xz/(d.y+.13)*1.35+vec2(T*.007,3.);float m=smoothstep(.45,.75,n2(p)*.62+n2(p*2.3+5.)*.38)*smoothstep(.02,.2,d.y);c=mix(c,mix(F*1.5+.03,D*1.05+vec3(.2,.22,.26),dia),m*.75);if(dia<.6&&N<1.4){vec2 g=d.xz/(d.y+.3)*46.,i=floor(g);c+=vec3(.9)*step(.97,h(i+7.))*smoothstep(.2,.05,length(fract(g)-.5))*(1.-dia/.6)*(1.-m);}}}gl_FragColor=vec4(c,1.);}`,
 /* cidade: cor, luz e o desenho das janelas. O resto dos materiais fica chapado */
 cid(E){if(E.BL)return E.BL;return E.BL=E.pr(`attribute vec3 p,n;attribute vec4 c;uniform mat4 V;varying vec3 N,W;varying vec4 k;varying float f;void main(){N=n;W=p;k=c;gl_Position=V*vec4(p,1.);f=gl_Position.w;}`,`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 N,W;varying vec4 k;varying float f;uniform vec3 Y,F,L,A,D;uniform vec2 G;uniform float T,R,Wt;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
void main(){vec3 n=N,b=k.rgb,lit=vec3(0.);float a=k.a,m=floor(a+.5),nt=smoothstep(.25,.7,R),pr=smoothstep(60.,25.,f);bool wl=abs(n.y)<.5;vec2 q=wl?(abs(n.x)>.7?W.zy:W.xy):W.xz;
if(a<1.02){lit=b*a*1.15;b*=1.-a;}
else if(m<2.5){b=mix(b*.95,F,.22*Wt);}
else if(m<3.5){vec2 u=abs(fract(q/1.6)-.5);b*=1.-.2*step(.475,max(u.x,u.y))*pr;b=mix(b,F,.12*Wt);}
else if(m<4.5){float r=floor(q.y/.27);vec2 u=fract(vec2(q.x/.62+mod(r,2.)*.5,q.y/.27));b=mix(b*.96,b*.45+.3,max(step(.93,u.x),step(.84,u.y))*pr);}
else if(m<6.5&&m>5.5)b*=1.-.3*step(.92,fract(q.y/.34))*pr;
else if(m<8.5&&m>7.5)b*=.84-.12*smoothstep(240.,246.,W.z);
else if(m<7.5&&m>6.5)b*=.92+.08*sin(W.x*.9)*sin(W.z*.8);
else if(m<9.5&&m>8.5){float e=sin(W.x*.7+T*.8+sin(W.z*.5))*sin(W.z*1.1-T);b=mix(b,F,.3)*(1.+.10*e);b+=step(.86,e)*.12;if(W.z>240.)b=mix(b,vec3(.95),step(W.z,246.1+sin(T*.7+W.x*.15)*.6));}
else if(m<10.5&&m>9.5)b*=.8+.25*max(n.y,0.)+.1*sin(W.x*5.+W.y*7.)*sin(W.z*6.);
else if(m<11.5&&m>10.5)b*=.82+.2*abs(sin((abs(n.x)>abs(n.z)?W.z:W.x)*6.28));
else if(m<12.5&&m>11.5)b*=.88+.14*sin(q.x*15.)*pr;
else if(m<13.5&&m>12.5){b=mix(b*.45,F,.35);lit+=vec3(1.,.8,.5)*b*nt*.8;}
else if(m<14.5&&m>13.5)b=mix(vec3(.96),b,step(.5,fract(q.x/1.1)));
else if(m<17.5&&m>16.5)b=mix(vec3(.9,.89,.86),vec3(.16,.16,.18),step(.5,fract((W.z+sin(W.x*.9)*.8)/2.6)));
else if(m<24.5&&m>19.5){if(!wl)b=vec3(.5);else{vec2 c=vec2(q.x/3.2,(W.y-4.)/3.4),i=floor(c),u=fract(c);vec4 r=vec4(.25,.75,.24,.82);if(m>21.5&&m<22.5)r=vec4(.03,.97,.04,.95);else if(m>22.5&&m<23.5)r=vec4(0.,1.,.32,.86);else if(m>23.5)r=vec4(.3,.7,.02,.98);if(m>20.5&&m<21.5){float y=floor(q.y/.27);vec2 t=fract(vec2(q.x/.62+mod(y,2.)*.5,q.y/.27));b=mix(b*.96,b*.45+.3,max(step(.93,t.x),step(.84,t.y))*pr);}
 if(u.x>r.x&&u.x<r.y&&u.y>r.z&&u.y<r.w){float h=h1(i+floor(W.x/6.)*step(.7,abs(n.x))+floor(W.z/6.)*step(abs(n.x),.7)),on=step(h,.4)*nt;b=mix(vec3(.10,.13,.17),F,.34);lit+=mix(vec3(1.,.74,.4),vec3(.85,.93,1.),step(.34,h))*on*.62;b*=1.-on*.6;}else if(u.y>r.z-.07&&u.y<r.z&&u.x>r.x-.05&&u.x<r.y+.05&&m<21.5)b=vec3(.86,.84,.8);}}
else if(m<25.5&&m>24.5){float i=floor(q.x/.9),j=floor(q.y/.45),lv=2.+6.*abs(sin(T*3.1+i*1.7));lit=(.5+.5*cos(vec3(0.,2.1,4.2)+i*.33+T))*step(j*.45,lv)*step(.12,fract(q.x/.9))*step(.2,fract(q.y/.45))*(.55+.6*R);b=vec3(.03);}
else if(m<26.5&&m>25.5){float u=fract(q.x/3.2),y=W.y;if(y<3.05&&y>.62&&u>.032&&u<.968){vec3 it=(.5+.35*cos(vec3(0.,2.1,4.2)+h1(vec2(floor(q.x/3.2),floor(q.x/.46)+floor(y/.55)))*20.))*(.45+.2*step(.3,fract(y/.55)));b=mix(it,F,.22)*mix(1.,.4,nt);lit+=it*vec3(1.1,.95,.7)*nt;}else b*=.75;}
vec3 c=b*(A*(.66+.34*n.y)+D*max(dot(n,L),0.));if(nt>0.){vec2 e=abs(abs(mod(W.xz+192.,64.)-32.)-vec2(23.5,12.));c+=b*vec3(1.25,.92,.52)*nt*step(max(abs(W.x),abs(W.z)),200.)*exp(-dot(e,e)/40.)*exp(-max(W.y-4.5,0.)*.7)*(.55+.45*max(n.y,.2));}
c+=lit;c=mix(c,min(c,vec3(1.))*min(c,vec3(1.))*(3.-2.*min(c,vec3(1.))),.2);c-=max(c-.82,0.)*.55;gl_FragColor=vec4(mix(c,F,clamp((f-G.x)/(G.y-G.x),0.,m>15.5&&m<16.5?.8:1.)),1.);}`)}};
A.levm=v=>{LEVE.poe(+v);LEVE.folha()};
{const P=Eng.prototype,b0=P.begin;P.begin=function(){if(LEVE.on){this.ci=0;this.lv=0;this.hd=false;if(V.ql!=='l')V.ql='l'}const l=LEVE.on||(this.ci??3)<1?1:0;if(l!==(this.leve|0)&&!this.lErr)try{LEVE.troca(this,l)}catch(e){console.warn('leve',e);this.lErr=1}return b0.apply(this,arguments)}}
/* aparência de cada jogador guardada por um instante: montar tudo de novo a cada quadro enchia a memória */
{const l0=lookOf,C=new Map();lookOf=function(p,i,gk){if(!M4P.on||!p)return l0(p,i,gk);const n=performance.now(),c=C.get(p);if(c&&c.i===i&&c.gk===gk&&n-c.t<1500)return{...c.o};if(C.size>300)C.clear();const o=l0(p,i,gk);C.set(p,{i,gk,t:n,o});return{...o}}}
addEventListener('resize',()=>{if(V.E&&V.E.TM)V.E.TM.n=0});
{const f0=Eng.prototype.fim;Eng.prototype.fim=function(d){f0.call(this,d);if(this.aq!==99&&!this.cErr)CIN.aquece(this)}}
/* ---------- monta antes, aos poucos, tudo o que a cidade vai mostrar: rosto, cabelo, roupa, carro, moto, placa ---------- */
const AQC={q:[],C:null,v:0,n:0,
 pessoa(k,z){const E=V.E,g=E.g;E.fb=-1;E.eye=[0,1.2,z];const to=[0,1,0];E.cam={to,tf:.4,as:2};E.V=M4.mul(M4.persp(.8,2,.3,900),M4.look(E.eye,to));g.viewport(0,0,1,1);E.man(0,0,0,0,0,0,k)},
 seguro(f){const E=V.E,o=[E.cOn,E.cdd,E.rg,E.sh,AGU.vi,E.eye,E.cam,E.V,E.nu9];E.cOn=0;E.cdd=0;E.rg=null;E.sh=null;AGU.vi=0;try{f()}catch(e){}finally{[E.cOn,E.cdd,E.rg,E.sh,AGU.vi,E.eye,E.cam,E.V,E.nu9]=o;E.cur=null;E.mode=9}},
 gente(L){for(const k of L)if(k&&!AQC.S.has(k)){AQC.S.add(k);AQC.q.push(()=>AQC.pessoa(k,3),()=>AQC.pessoa(k,20))}},S:new WeakSet(),
 monta(){const E=V.E,C=CT,q=AQC.q;AQC.C=C;AQC.v=1;q.push(()=>E.models(),()=>E.hi(),()=>E.corpo(1),()=>E.corpo(0));AQC.gente(C.ped.map(p=>p.k));
  const T=new Set([...C.cars.map(c=>c.t),...C.park.map(p=>p[5]||p[4]),'sedan','suv','hatch','sport'].filter(t=>typeof t==='string'&&t!=='bus'));for(const t of T)if(CART[t]||CAR2[t]||MOTO[t])q.push(()=>{E.eye=[0,1.2,9];E.g.viewport(0,0,1,1);E.car(0,0,0,0,[.5,.5,.5],t,0,0)});
  for(const t of['m_naked','m_cafe','m_scoot','m_trail','m_sport','m_custom'])if(MOTO[t])q.push(()=>{E.eye=[0,1.2,6];E.g.viewport(0,0,1,1);E.moto(0,0,0,0,[.5,.5,.5],t,0,0)});
  for(const F of FAC)q.push(()=>{F.t||(F.t=E.sign(F[0],F[1],'#ffffff',256,64))});PROP.forEach((_,i)=>q.push(()=>cartaz(i)));for(const p of PTS)q.push(()=>{p.t||(p.t=E.sign(p[1],p[4],'#ffffff',256,64))})},
 /* segunda leva: gente das lojas, dos grupos e das motos, que só existe depois do primeiro quadro na rua */
 resto(){AQC.v=2;AQC.gente([...(W.npc||[]).flat(),...(GRP||[]).flatMap(g=>g.k||[]),...(VRD?[...VRD.mo,...VRD.bi].map(m=>m.k):[])])},
 passo(ms){if(!CT||!V.E||V.E.cErr===2)return;if(AQC.C!==CT){AQC.q.length=0;AQC.monta()}else if(AQC.v===1&&W.npc&&GRP)AQC.resto();if(!AQC.q.length)return;const m=MN||!$('look');if(!m&&++AQC.n%2)return;const t=performance.now();AQC.seguro(()=>{do AQC.q.shift()();while(AQC.q.length&&performance.now()-t<(m?14:2))})}};
{const s0=V.start;V.start=function(fn){return s0.call(this,(d,t)=>{AQC.passo();fn(d,t)})}}
