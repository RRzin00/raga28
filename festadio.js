/* Formiga do estádio: visual da partida, torcida e bonecos. */
/* ---------- estado da torcida: grupos 0 mandante, 1 visitante, 2 organizada, 3 banco da casa, 4 banco de fora ---------- */
const EST={G:[[.3,0,.05],[.45,.02,.2],[.95,.1,.3],[0,0,0],[0,0,0]],ola:-99,olaT:30,t:0,cf:0,fu:0,gol:0,k:0,dn:[0,0],bola:null,rede:[1,1,0,0],rv:0,noite:0,chuva:0,P:null};
/* ---------- programas próprios: não mexem nos do motor, que a cidade usa ---------- */
EST.prog=function(E){if(EST.P&&EST.P.g===E.g)return EST.P;const g=E.g,sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},pr=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));['p','n','c'].forEach((a,i)=>g.bindAttribLocation(p,i,a));g.linkProgram(p);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name.replace('[0]','');u[n]=g.getUniformLocation(p,n)}return{p,u}},
 COR='vec3 cor(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.12),0.);vec3 d=min(c,vec3(1.));return mix(c,d*d*(3.-2.*d),.2)+max(c-1.,0.)*.5;}',AT='attribute vec3 p,n;attribute vec4 c;uniform mat4 V;uniform float T;',FG='uniform vec3 F;uniform vec2 G;varying float f;',NV='float nv(){return clamp((f-G.x)/(G.y-G.x),0.,1.);}';
 return EST.P={g,
 /* torcedor: senta, levanta, pula e ergue os braços. c.a = 1 + grupo*2 + braço + fase */
 t:pr(AT+`uniform vec3 L,A,D,Gr[5];uniform float O;varying vec3 k;varying float f;
void main(){vec3 w=p;float t=floor(c.a+.0005)-1.,q=c.a-1.-t,g=floor(t*.5+.01),m=t-g*2.;vec3 e=Gr[int(g+.5)];
float o=O<-9.||g>2.5?0.:1.-smoothstep(.1,.42,abs(mod(atan(p.z*1.3,p.x)-O+3.1416,6.2832)-3.1416));e=max(e,vec3(o,0.,o));
float u=smoothstep(q*.8,q*.8+.2,e.x*1.02),r=fract(q*7.31+.13),a=smoothstep(r*.8,r*.8+.2,e.z*1.02);
if(m>.5){float l=mod(p.y-1.67,.95)-.19;w.y+=l*(mix(-.72,1.,a)-1.);w.xz+=l*a*.36*vec2(sin(T*6.+q*5.),cos(T*6.+q*5.)*.4);}
w.y+=u*(e.y*abs(sin(T*5.2+q*1.7))+.02*sin(T*3.+q*30.))+(g>2.5?.2:-.3)*(1.-u);if(g>2.5)w.z+=u*.75;
w.xz+=.05*u*vec2(sin(T*2.1+q*20.),cos(T*1.7+q*25.));
k=c.rgb*(A*(.76+.24*n.y)+D*max(dot(n,L),0.));gl_Position=V*vec4(w,1.);f=gl_Position.w;}`,
 'precision mediump float;varying vec3 k;'+FG+COR+NV+'void main(){gl_FragColor=vec4(mix(cor(k),F,nv()),1.);}'),
 /* bandeira: p = mão, n = (ao longo do pano, altura, plano), c.a = grupo (3 = mastro fixo) */
 b:pr(AT+`uniform vec3 A,D;uniform vec2 M;varying vec3 k;varying float f;
void main(){float h=p.x*.7+p.z*1.3,fx=step(2.5,c.a),m=mix(c.a>1.5?M.y:M.x,.2,fx),al=mix(.2+.42*m,.02,fx)*sin(T*(1.2+m*1.9)+h),s=abs(n.x),wv=T*(4.4+m*2.)-s*2.5+h;
vec2 q=vec2(n.x,n.y+sin(wv)*.13*s);float z=cos(wv)*.2*s,x=q.x*cos(al)+q.y*sin(al),y=q.y*cos(al)-q.x*sin(al);
vec3 w=p+(n.z>.5?vec3(z,y,x):vec3(x,y,z));k=c.rgb*(A+D*.7)*(.84+.24*sin(wv+1.)*min(s,1.));gl_Position=V*vec4(w,1.);f=gl_Position.w;}`,
 'precision mediump float;varying vec3 k;'+FG+COR+NV+'void main(){gl_FragColor=vec4(mix(cor(k),F,nv()),1.);}'),
 /* malha com textura: n.xy = uv, c.a > 1.5 = rede que cede */
 x:pr(AT+`uniform vec4 B;uniform vec2 R,U;varying vec2 t;varying vec4 k;varying float f;
void main(){vec3 w=p;if(c.a>1.5&&p.x*B.x>0.){vec2 d=vec2(p.z-B.z,(p.y-B.y)*1.15);float r=length(d);w.x+=B.x*n.z*(B.w*exp(-r*r*.55)+R.x*sin(r*5.5-R.y)*exp(-r*.7));w.y+=n.z*B.w*.12*exp(-r*r*.3);}
else if(c.a>1.5)w.x+=.03*n.z*sin(T*1.6+p.z*1.3+p.y);t=n.xy+U*step(.5,n.z)*step(c.a,1.5);k=vec4(c.rgb,1.);gl_Position=V*vec4(w,1.);f=gl_Position.w;}`,
 'precision mediump float;varying vec2 t;varying vec4 k;uniform sampler2D X;uniform vec4 C;'+FG+NV+'void main(){vec4 q=texture2D(X,t);gl_FragColor=vec4(mix(q.rgb*k.rgb*C.rgb,F,nv()),q.a*C.a);}'),
 /* partículas: 1 papel picado, 2 chuva, 3 pingo no chão, 4 luz do refletor, 5 fumaça. c.a = tipo + fase */
 p:pr(AT+`uniform vec3 Y,Rx,Up,E0;uniform float Al;varying vec4 k;varying vec3 u;varying float f;
void main(){float t=floor(c.a+.0005),q=c.a-t;vec3 w=p;vec2 o=n.xy;u=vec3(n.xy,t);k=vec4(c.rgb,Al);
if(t<1.5){float a=T*(3.+q*5.)+q*40.;w.y=mod(p.y-T*(1.5+q*1.3),17.)+.05;w.x+=sin(T*1.3+q*30.)*.9;w.z+=cos(T*1.1+q*50.)*.7;w+=(Rx*(o.x*cos(a*.6)-o.y*sin(a*.6)*.7)+Up*(o.x*sin(a*.6)+o.y*cos(a*.6)*.7))*.12*smoothstep(1.,7.,distance(w,Y))*vec3(1.,abs(cos(a))+.15,1.);k.rgb*=.72+.4*abs(cos(a));}
else if(t<2.5){w.xz=Y.xz+E0.xz+mod(p.xz-Y.xz-E0.xz,44.)-22.;w.y=mod(p.y-T*(21.+q*6.),17.);w+=Rx*o.x*(.012+.011*q)+vec3(.1,1.,.03)*o.y*(.34+.3*q);float d=distance(w,Y);k.a*=smoothstep(1.5,6.,d)*(.45+.55*q);}
else if(t<3.5){float l=fract(T*2.4+q*17.);w.xz=Y.xz+E0.xz+mod(p.xz+floor(T*2.4+q*17.)*vec2(7.3,11.7)-Y.xz-E0.xz,44.)-22.;w.y=.05;w.xz+=o*(.05+.16*l);k.a*=(1.-l);}
else if(t<4.5){w+=(Rx*o.x+Up*o.y)*p.y*.4;}
else{float l=fract(T*.16+q);w.y+=l*7.;w.x+=sin(q*40.+T*.3)*2.*l;w+=(Rx*o.x+Up*o.y)*(1.6+l*4.4);k.a*=smoothstep(0.,.15,l)*(1.-l);}
gl_Position=V*vec4(w,1.);f=gl_Position.w;}`,
 'precision mediump float;varying vec4 k;varying vec3 u;'+FG+NV+`void main(){float a=1.;vec3 c=k.rgb;float r=length(u.xy);if(u.z>1.5&&u.z<2.5)a=(1.-abs(u.x))*(1.-u.y*u.y);else if(u.z>2.5&&u.z<3.5)a=smoothstep(1.,.8,r)*smoothstep(.45,.75,r);else if(u.z>3.5&&u.z<4.5){a=.62*pow(max(0.,1.-r),2.1)+.6*pow(max(0.,1.-r),9.)+.16*max(0.,1.-abs(u.y)*26.)*max(0.,1.-abs(u.x)*1.1);}else if(u.z>4.5)a=pow(max(0.,1.-r),1.4);
gl_FragColor=vec4(mix(c,F,nv()*.6),a*k.a);}`)}};
/* liga um programa próprio e depois devolve o estado ao motor */
EST.usa=function(E,P){const g=E.g,u=P.u;g.useProgram(P.p);g.uniformMatrix4fv(u.V,false,E.V);g.uniform1f(u.T,EST.t%900);if(u.F)g.uniform3fv(u.F,E.sky);if(u.G)g.uniform2fv(u.G,E.fog);if(u.L)g.uniform3fv(u.L,E.sun);if(u.A)g.uniform3fv(u.A,EST.amb||[.7,.7,.72]);if(u.D)g.uniform3fv(u.D,EST.sun||[.6,.56,.5]);return u};
EST.fim=E=>{E.mode=1;E.cur=null;E.solid()};
EST.des=(E,o)=>{E.bind(o);E.g.drawArrays(E.g.TRIANGLES,0,o.n)};
/* só desenha o bloco que aparece na tela: caixa contra os lados da câmera */
EST.cx=a=>{const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<a.length;i+=10)for(let k=0;k<3;k++){const v=a[i+k];if(v<b[k])b[k]=v;if(v>b[k+3])b[k+3]=v}return b};
EST.ve=(E,b,m=.6)=>{const v=E.V;let a=0,c=0,d=0,e=0,f=0;for(let i=0;i<8;i++){const x=i&1?b[3]+m:b[0]-m,y=i&2?b[4]+m:b[1]-m,z=i&4?b[5]+m:b[2]-m,w=v[3]*x+v[7]*y+v[11]*z+v[15],X=v[0]*x+v[4]*y+v[8]*z+v[12],Y=v[1]*x+v[5]*y+v[9]*z+v[13];if(X>w)a++;if(X<-w)c++;if(Y>w)d++;if(Y<-w)e++;if(w<.1)f++}return a<8&&c<8&&d<8&&e<8&&f<8};
EST.corpo=(E,o)=>{const e=E.eye;for(const c of o.list)c.dq=c.big?1e9:(c.x-e[0])**2+(c.z-e[2])**2;o.list.sort((a,b)=>a.dq-b.dq);for(const c of o.list)if(!c.bx||EST.ve(E,c.bx))E.static(c.v)};
/* anel tracejado no chão, numa malha só */
EST.anel=(E,x,z,r,c,a)=>{if(!E.geo.anel){const b=E.batch();for(let i=0;i<20;i++){const q=i/20*6.283;b.add('box',[Math.sin(q),0,Math.cos(q)],[.235,.03,.095],[1,1,1],q)}E.geo.anel=b.build()}E.draw('anel',[x,.05,z],[r,1,r],c,a,0,0,0,1)};
/* ---------- malhas ---------- */
/* torcedor visto de frente: as faces de trás nunca aparecem e ficam de fora */
EST.gente=(()=>{let M=null;return()=>{if(M)return M;const ring=(y,a,b,n,z=0)=>[...Array(n)].map((_,i)=>{const t=(i+.5)/n*6.2832;return[Math.sin(t)*a,y,Math.cos(t)*b+z]}),faz=fn=>{const o=[],F=(p,q,s,k,c,arm)=>{const u=q.map((x,i)=>x-p[i]),w=s.map((x,i)=>x-p[i]);let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1;const m=[0,1,2].map(i=>(p[i]+q[i]+s[i])/3-c[i]);if(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<0){[q,s]=[s,q];l=-l}n=n.map(v=>v/l);if(n[2]<-.45&&!arm)return;for(const e of[p,q,s])o.push(...e,...n,k,arm?1:0)},
  tubo=(R,k,top,arm)=>{for(let j=0;j<R.length-1;j++){const n=R[j].length,c=[0,1,2].map(q=>(R[j].reduce((a,p)=>a+p[q],0)+R[j+1].reduce((a,p)=>a+p[q],0))/2/n);for(let i=0;i<n;i++){const e=(i+1)%n,K=typeof k==='function'?k(j,i):k;F(R[j][i],R[j][e],R[j+1][i],K,c,arm);F(R[j+1][i],R[j][e],R[j+1][e],K,c,arm)}}if(top!==undefined){const L=R[R.length-1],b=R[0],c=[0,1,2].map(q=>b.reduce((a,p)=>a+p[q],0)/b.length);for(let i=1;i<L.length-1;i++)F(L[0],L[i],L[i+1],top,c,arm)}};fn(tubo);return o};
 const bra=(tubo,s,n)=>{const S=[s*.24,.43,0],E=[s*.335,.66,.06],H=[s*(n?.33:.3),.93,.09],q=(p,r)=>[[p[0]-r,p[1],p[2]-r*.6],[p[0]+r,p[1],p[2]-r*.6],[p[0],p[1]+.01,p[2]+r]];if(n)tubo([q(S,.07),q(H,.045)],0,1,1);else{tubo([q(S,.075),q(E,.06)],0,undefined,1);tubo([q(E,.05),q(H,.045)],1,1,1)}};
 const perto=c=>faz(tubo=>{tubo([ring(-.42,.19,.15,5),ring(.04,.2,.15,5)],3);tubo([ring(0,.2,.15,6),ring(.34,.25,.16,6),ring(.5,.17,.12,6)],0,0);tubo([ring(.52,.075,.085,6,.01),ring(.62,.125,.135,6,.012),ring(.72,.12,.13,6),ring(.79,.06,.065,6,-.005)],(j,i)=>j>1||j===1&&(i===2||i===3)?2:1,2);bra(tubo,-1);bra(tubo,1);if(c)tubo([[[-.42,.84,.07],[-.42,.84,.1],[-.42,1,.1],[-.42,1,.07]],[[.42,.84,.07],[.42,.84,.1],[.42,1,.1],[.42,1,.07]]],4,undefined,1)});
 const longe=c=>faz(tubo=>{tubo([ring(-.4,.19,.15,4),ring(.02,.21,.15,4)],3);tubo([ring(.02,.21,.15,4),ring(.42,.28,.17,4),ring(.49,.16,.11,4)],0,0);tubo([ring(.47,.125,.13,4,.02),ring(.68,.16,.16,4,.02),ring(.79,.09,.09,4)],(j,i)=>j||i===1||i===2?2:1,2);bra(tubo,-1,1);bra(tubo,1,1);if(c)tubo([[[-.4,.84,.08],[-.4,.84,.1],[-.4,1,.1]],[[.4,.84,.08],[.4,.84,.1],[.4,1,.1]]],4,undefined,1)});
 return M=[perto(0),perto(1),longe(0),longe(1)].map(a=>new Float32Array(a))}})();
EST.povo=function(E,vg,cs,vis){const M=EST.gente(),r=rnd(4711),cel=new Map(),mix=(a,b,k)=>a.map((v,i)=>v*(1-k)+b[i]*k);
 const Q=vg.map(([x,y,z,ry,L,bn])=>{const g=bn||(vis&&vis(x,z)?1:x<-63.9&&Math.abs(z)<21.5?2:0),m=M[(L?2:0)+(r()<(g===2?.22:.09)?1:0)],k=bn?'b':Math.floor((x+96)/24)+','+Math.floor((z+96)/32);let c=cel.get(k);if(!c)cel.set(k,c={n:0,i:0,o:null,bn,q:[]});c.n+=m.length/8*10;return[g,m,c]});for(const c of cel.values())c.o=new Float32Array(c.n);
 vg.forEach(([x,y,z,ry,L,bn],w)=>{const[g,m,c]=Q[w],o=c.o,C=cs[g===1||g===4?1:0],n=m.length,s=(L?1.16:1.1)*(.95+r()*.1),u=r(),a=ry+(r()-.5)*.5,cy=Math.cos(a),sy=Math.sin(a),q=.01+r()*.97,sh=bn?mix(C[0],[.95,.95,.95],bn===3?0:.1):u<.6?C[0]:u<.76?C[1]:u<.84?[.92,.92,.9]:[r()*.55+.18,r()*.5+.18,r()*.5+.18],K=[sh,SKT[r()*5|0],r()<.14?C[0]:HCT[r()*6|0],r()<.6?[.14,.17,.27]:[.28,.26,.24],r()<.5?C[1]:C[0]],lu=.84+r()*.26,cd=1+g*2+q;let e=c.i;
  if(!bn){const T=VSO.TOR,f=([X,Y,k,b,h])=>{const v=K[k],l=h*lu*(b?1.02:.5+.5*Math.min(1,Math.max(0,(Y+.12)*2)));c.q.push(x,y,z,X*s,Y*s,0,v[0]*l,v[1]*l,v[2]*l,cd+b)};T.P.forEach(f);if(m===M[1]||m===M[3])T.C.forEach(f)}
  for(let j=0;j<n;j+=8){const X=m[j]*s,Y=m[j+1],Z=m[j+2]*s,N=m[j+3],P=m[j+5],k=K[m[j+6]],b=m[j+7],ao=lu*(b?1.02:.5+.5*Math.min(1,Math.max(0,(Y+.12)*2)));o[e]=x+cy*X+sy*Z;o[e+1]=y+Y*s;o[e+2]=z-sy*X+cy*Z;o[e+3]=cy*N+sy*P;o[e+4]=m[j+4];o[e+5]=cy*P-sy*N;o[e+6]=k[0]*ao;o[e+7]=k[1]*ao;o[e+8]=k[2]*ao;o[e+9]=cd+b;e+=10}c.i=e});
 return[...cel.values()].map(c=>({v:E.vboC(c.o),pl:c.bn?null:E.vbo(new Float32Array(c.q)),bx:EST.cx(c.o)}))};
/* retângulo com textura; giro ry, virado para dentro do campo */
EST.ret=(o,x,y,z,w,h,ry,U,cor=[1,1,1],m=0,a=1,rx=0)=>{const c=Math.cos(ry),s=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx),P=(u,v)=>{const X=(u-.5)*w,Y0=(v-.5)*h,Y=Y0*cx,Z=Y0*sx;o.push(x+c*X+s*Z,y+Y,z-s*X+c*Z,U[0]+(U[2]-U[0])*u,U[3]+(U[1]-U[3])*v,m,...cor,a)};P(0,0);P(1,0);P(1,1);P(0,0);P(1,1);P(0,1)};
EST.band=(o,x,y,z,pl,s,C,g,al=1)=>{/* mastro e pano de 3 faixas */const V=(u,h,c)=>o.push(x,y,z,u,h,pl,...c,g),Q=(a,b,c,d,k)=>{V(...a,k);V(...b,k);V(...c,k);V(...a,k);V(...c,k);V(...d,k)},H=2.9*al,W=2.2*al;Q([-.04*al,-.3],[.04*al,-.3],[.04*al,H],[-.04*al,H],[.86,.86,.84]);const n=7;for(let i=0;i<n;i++){const u0=s*W*i/n,u1=s*W*(i+1)/n;for(let j=0;j<3;j++){const h0=H-(j+1)*.5*al,h1=H-j*.5*al,k=C[2]?(i>1&&i<5&&j===1?C[1]:C[0]):C[j%2];Q([u0,h0],[u1,h0],[u1,h1],[u0,h1],k)}}};
EST.frases=[n=>n+' ATÉ O FIM',()=>'NOSSA VOZ NÃO CANSA',()=>'DO BAIRRO PARA O MUNDO',()=>'JOGA QUE A GENTE EMPURRA',()=>'90 MINUTOS DE FESTA',()=>'A CASA É NOSSA',n=>n+' EM TODO LUGAR',()=>'LONGE DE CASA, PERTO DE VOCÊS'];
EST.txt=(E,t,rep)=>{const g=E.g;g.bindTexture(g.TEXTURE_2D,t);if(rep)g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);const an=g.getExtension('EXT_texture_filter_anisotropic');if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);return t};
EST.faixas=function(E,h,a){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),N=k=>String(k?k.n:'').toUpperCase(),r=rnd(91);EST.frases.forEach((f,i)=>{const q=i>5&&a?a:h,inv=i%2;x.fillStyle=inv?q.c2:q.c1;x.fillRect(0,i*64,1024,64);const cl=inv?q.c1:q.c2,ok=cdist(q.c1,q.c2)>.95;x.fillStyle=ok?cl:lum(inv?q.c2:q.c1)>.34?'#111318':'#ffffff';x.fillRect(0,i*64+3,1024,3);x.fillRect(0,i*64+58,1024,3);let s=50;const t=f(N(q));x.textAlign='center';x.textBaseline='middle';x.font=`800 ${s}px "Raga Titulo",Arial`;s*=Math.min(1,960/x.measureText(t).width);x.font=`800 ${s}px "Raga Titulo",Arial`;const w=x.measureText(t).width,sx=Math.min(1.7,940/w);x.save();x.translate(512,i*64+34);x.scale(sx,1);x.fillText(t,0,0);x.restore();for(let k=0;k<26;k++){x.fillStyle=k%2?'rgba(0,0,0,.05)':'rgba(255,255,255,.05)';x.fillRect(r()*1024,i*64,8+r()*30,64)}});return EST.txt(E,E.tex(c))};
EST.golT=function(E,q){const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle=q.c1;x.fillRect(0,0,512,64);x.fillStyle=cdist(q.c1,q.c2)>.95?q.c2:lum(q.c1)>.34?'#111318':'#ffffff';x.textAlign='center';x.textBaseline='middle';x.font='800 60px "Raga Titulo",Arial';x.fillText('GOOOL!',128,35);x.fillText('GOOOL!',384,35);x.fillStyle='rgba(0,0,0,.16)';for(let i=0;i<512;i+=4)x.fillRect(i,0,1,64);for(let i=0;i<64;i+=4)x.fillRect(0,i,512,1);return EST.txt(E,E.tex(c),1)};
/* ---------- monta tudo o que se mexe, em lotes prontos ---------- */
EST.lote=function(E,n,r,cor,tipo,pos,tam){const o=[];for(let i=0;i<n;i++){const p=pos(i),c=cor(i),q=tipo+r()*.96,[w,h]=tam;for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])o.push(...p,x*w,y*h,0,...c,q)}return o};
EST.limpa=function(E){const m=EST.m;if(!m)return;for(const c of m.tc){E.free(c.v);if(c.pl)E.free(c.pl)}for(const k of['bd','ads','agm','fx','tl','nt','cf','lz','fu'])E.free(m[k]);for(const t of[m.fxt,m.tlt,...m.glt])E.free(t);EST.m=null};
EST.monta=function(E,club,R){const lv=E.lv,rows=Math.round(R.H/.95),Hh=R.H,O=R.O,f=typeof LV!=='undefined'&&LV&&LV.f,aw=f&&CB[f.h]===club?CB[f.a]:null,K=aw?pickKits(club,aw):[kitHex(club)],hx=k=>[hex(k.a),hex(k.b)],cs=[hx(K[0]),K[1]?hx(K[1]):hx(K[0])],r=rnd(313),m={tc:EST.povo(E,R.vg,cs,aw?(x,z)=>x>44.5&&z<-44||x>63&&z<-21:null)};R.vg=null;
 /* bandeiras: torcida organizada, lado oposto à câmera, visitantes e cobertura */
 {const o=[],L=lv?1:.5,Y=i=>2.35+i*.95;for(let i=0;i<12*L;i++){const w=1+(i*5)%Math.min(rows-1,7);EST.band(o,-(64+w*1.35)+.4,Y(w),-19+(i+.5)*38/(12*L)+r()*2,1,i%2?1:-1,[...cs[0],i%3===0],1,.9+r()*.35)}
  for(let i=0;i<9*L;i++){const w=1+(i*3)%Math.min(rows-1,6);EST.band(o,-55+(i+.5)*96/(9*L),Y(w),-(46+w*1.35)+.4,0,i%2?1:-1,[...cs[0],i%3===1],1,.8+r()*.3)}
  for(let i=0;i<5*L;i++){const w=2+(i*3)%Math.min(rows-1,6);EST.band(o,64+w*1.35-.4,Y(w),14+i*6-6,1,i%2?1:-1,[...cs[0],i%3===2],1,.85)}
  if(aw)for(let i=0;i<6*L;i++){const w=1+(i*2)%Math.min(rows-1,5);i%2?EST.band(o,64+w*1.35-.4,Y(w),-25-i*2.6,1,1,[...cs[1],i%3===0],2,.9):EST.band(o,47+i*2.2,Y(w),-(46+w*1.35)+.4,0,-1,[...cs[1],i%3===0],2,.9)}
  const tz=rows>8?-(45.6+O*.125):-(47.2+O),ty=rows>8?Hh+8.5:Hh+1.8;for(const s of[-1,1])for(let i=0;i<3;i++)EST.band(o,s*(20+i*17),ty,tz,0,1,[...cs[0],i===1],3,1.55);m.bd=E.vbo(o)}
 /* placas, faixas, telão */
 {const a=[],g=[],H=Math.PI/2,U=[0,0,1,1];for(const s of[-1,1]){for(const i of[-1,1])EST.ret(a,i*35,.55,s*39.5,34,1.1,s<0?0:Math.PI,U,undefined,1);for(const i of[-1,1])EST.ret(a,s*58.5,.55,i*20,30,1.1,s<0?H:-H,U,undefined,1);EST.ret(g,0,.56,s*39.46,33.9,1.12,s<0?0:Math.PI,U,undefined,1);EST.ret(g,s*58.46,.56,0,29.8,1.12,s<0?H:-H,U,undefined,1)}m.ads=E.vbo(a);m.agm=E.vbo(g);
  const x=[],fx=(i,X,Z,ry)=>EST.ret(x,X,1.22,Z,14,1.12,ry,[0,i/8,1,(i+1)/8]);fx(0,-41,-45.06,0);fx(1,-15,-45.06,0);fx(2,15,-45.06,0);fx(aw?6:4,51,-45.06,0);fx(3,-30,45.06,Math.PI);fx(4,0,45.06,Math.PI);fx(1,30,45.06,Math.PI);fx(5,-63.1,-12,H);fx(3,-63.1,12,H);fx(aw?7:4,63.1,-31,-H);fx(0,63.1,14,-H);m.fx=E.vbo(x);m.fxt=EST.faixas(E,club,aw);
  const T=[],ro=rows>8,tz=ro?-(45.2+O*.125):-(47+O*.9)+.5,ty=ro?Hh+3.7:Hh+5.5;R.b2=1;EST.ret(T,0,ty,tz,ro?18:22.4,ro?6.2:7.2,0,U,undefined,0,1,ro?.14:0);m.tl=E.vbo(T);m.tv=document.createElement('canvas');m.tv.width=512;m.tv.height=176;m.tlt=E.tex(m.tv);m.tk=''}
 m.glt=[EST.golT(E,{c1:K[0].a,c2:K[0].b}),K[1]?EST.golT(E,{c1:K[1].a,c2:K[1].b}):null];
 /* redes flexíveis */
 {const o=[],q=(P,nu,nv,uv,w)=>{for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)for(const[a,b]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const u=(i+a)/nu,v=(j+b)/nv,p=P(u,v),t=uv(u,v);o.push(...p,...t,w(u,v),.96,.97,.98,2)}},bl=u=>Math.min(1,Math.sin(u*Math.PI)*2.2);
  for(const s of[-1,1]){const g=s*52.5;q((u,v)=>[g+s*2,v*1.9,(u-.5)*7.32],18,7,(u,v)=>[u*46,v*12],(u,v)=>bl(u)*(.35+.65*Math.sin(Math.min(1,v*1.25)*Math.PI*.5+.25)));q((u,v)=>[g+s*2*v,2.44-.54*v,(u-.5)*7.32],14,3,(u,v)=>[u*46,v*13],(u,v)=>bl(u)*v*.75);for(const z of[-3.66,3.66])q((u,v)=>[g+s*2*u,v*(2.44-.54*u),z],3,3,(u,v)=>[u*12.5,v*(15-3*u)],()=>0)}m.nt=E.vbo(o);
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=6;for(const k of[-64,0,64])for(const s of[-1,1]){x.beginPath();x.moveTo(32+k-s*64,-32);x.lineTo(32+k+s*64,96);x.stroke()}const g=E.g,t=E.tex(c);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.REPEAT);const an=g.getExtension('EXT_texture_filter_anisotropic');if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);E.free(R.nt);R.nt=t}
 /* papel picado, refletores e fumaça */
 {const C=[cs[0][0],cs[0][1],[.96,.96,.94]],s=rnd(5);m.cf=E.vbo(EST.lote(E,lv?620:260,s,i=>C[i%3],1,()=>[(s()-.5)*124,s()*17,(s()-.5)*96],[1,.62]));
  m.lz=E.vbo(EST.lote(E,4,s,()=>[1,.98,.9],4,i=>{const a=i&1?1:-1,b=i&2?1:-1;return[a*(66+O*.7),37.6,b*(48+O*.7)]},[1,1]));
  m.fu=E.vbo(EST.lote(E,lv?27:12,s,i=>{const c=i%4===3?[.95,.95,.95]:cs[0][0].map(v=>v*.85+.12);return c},5,i=>{const k=i%3;return k===0?[-(62+s()*4),2+s()*3,(s()-.5)*36]:k===1?[(s()-.5)*70,2+s()*3,-(45+s()*4)]:[62+s()*4,2+s()*3,4+s()*26]},[1,1]))}
 EST.m=m;R.nv=1};
{const s0=stadium;stadium=function(club,cap,name){const E=V.E;if(E){EST.limpa(E);E.cxa=EST.cx}let R;try{R=s0(club,cap,name)}finally{if(E)E.cxa=null}if(E&&R&&R.vg)try{EST.monta(E,club,R)}catch(e){console.warn(e)}return R};
 const b0=Eng.prototype.begin;Eng.prototype.begin=function(a,b,c,d,o){if(o){EST.amb=o.amb;EST.sun=o.sun}return b0.apply(this,arguments)}}
/* chuva: um lote só, preso ao mundo e não à câmera */
EST.chuvaM=E=>{if(EST.ch&&EST.ch.E===E)return EST.ch.v;const s=rnd(12),n=E.lv>1?520:E.lv?380:200,P=()=>[s()*44,s()*17,s()*44],o=EST.lote(E,n,s,()=>[.86,.91,.98],2,P,[1,1]).concat(EST.lote(E,n>>1,s,()=>[.88,.94,1],3,P,[1,1]));EST.ch={E,v:E.vbo(o)};return EST.ch.v};
EST.part=function(E,o,al,E0=[0,0,0]){const g=E.g,u=EST.usa(E,EST.prog(E).p),e=E.eye,t=E.cam.to;let f=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=Math.hypot(...f);f=f.map(v=>v/l);const rl=Math.hypot(f[0],f[2])||1e-4,r=[-f[2]/rl,0,f[0]/rl],U=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];g.uniform3fv(u.Y,e);g.uniform3fv(u.Rx,r);g.uniform3fv(u.Up,U);g.uniform3fv(u.E0,E0);g.uniform1f(u.Al,al);g.enable(g.BLEND);g.depthMask(false);g.disable(g.CULL_FACE);EST.des(E,o);g.enable(g.CULL_FACE);EST.fim(E)};
rain=function(t,c){const E=V.E,q=E.cam.to,dx=q[0]-c[0],dz=q[2]-c[2],l=Math.hypot(dx,dz)||1,k=Math.min(17,l*.8);EST.part(E,EST.chuvaM(E),.85,[dx/l*k,0,dz/l*k])};
EST.telao=function(E){const m=EST.m,s=MV.sim&&typeof LV!=='undefined'&&LV&&LV.s===MV.sim?LV.s:null,T=EST.t,bk=EST.gol&&(T*3|0)%2,g=EST.gol,k=s?s.score+'|'+s.min()+'|'+g+bk:'i'+(T/4|0)%2;if(m.tk===k)return;m.tk=k;const c=m.tv,x=c.getContext('2d'),F=(t,X,Y,z,mx,al='center')=>{x.textAlign=al;x.font=`800 ${z}px "Raga Titulo",Arial`;const w=x.measureText(t).width;if(w>mx)x.font=`800 ${z*mx/w}px "Raga Titulo",Arial`;x.fillText(t,X,Y)};x.textBaseline='middle';
 if(s&&g){const q=LV.f[g===1?'h':'a'],K=pickKits(CB[LV.f.h],CB[LV.f.a])[g-1],u=lum(K.a)>.34?'#111318':'#ffffff';x.fillStyle=bk?K.a:u;x.fillRect(0,0,512,176);x.fillStyle=bk?u:K.a;F('GOOOL!',256,66,104,470);const n=s.scorers.at(-1);F(n?n.p.n.toUpperCase():CB[q].n.toUpperCase(),256,140,44,470)}
 else if(s){const h=CB[LV.f.h],a=CB[LV.f.a],K=pickKits(h,a);x.fillStyle='#0a1016';x.fillRect(0,0,512,176);x.fillStyle=K[0].a;x.fillRect(0,0,256,46);x.fillStyle=K[1].a;x.fillRect(256,0,256,46);x.fillStyle=lum(K[0].a)>.34?'#111318':'#fff';F(h.n.toUpperCase(),128,25,34,232);x.fillStyle=lum(K[1].a)>.34?'#111318':'#fff';F(a.n.toUpperCase(),384,25,34,232);x.fillStyle='#ffd84a';F(s.score[0]+'',150,106,112,180);F(s.score[1]+'',362,106,112,180);x.fillStyle='#fff';F(s.min()+"'",256,104,46,110)}
 else{const n=G?(EST.dono||C()).n:'Raga28',c1=G?(EST.dono||C()).c1:'#0a1016';x.fillStyle=c1;x.fillRect(0,0,512,176);x.fillStyle=lum(c1)>.34?'#111318':'#ffffff';F(n.toUpperCase(),256,92,92,470)}
 x.fillStyle='rgba(0,0,0,.13)';for(let i=0;i<512;i+=4)x.fillRect(i,0,1,176);const G0=E.g;G0.bindTexture(G0.TEXTURE_2D,m.tlt);G0.texImage2D(G0.TEXTURE_2D,0,G0.RGBA,G0.RGBA,G0.UNSIGNED_BYTE,c)};
EST.tex=function(E,o,t,{C=[1,1,1,1],U=[0,0],two=0,bl=0}={}){const g=E.g,u=EST.usa(E,EST.prog(E).x);g.uniform4fv(u.C,C);g.uniform2fv(u.U,U);const B=EST.rede;g.uniform4f(u.B,B[0],B[1],B[2],B[3]);g.uniform2f(u.R,EST.rv,EST.t*13%6.2832);g.bindTexture(g.TEXTURE_2D,t);if(bl){g.enable(g.BLEND);g.depthMask(false)}else{g.disable(g.BLEND);g.depthMask(true)}if(two)g.disable(g.CULL_FACE);EST.des(E,o);if(two)g.enable(g.CULL_FACE);EST.fim(E)};
{const d0=drawStadium;drawStadium=function(eye){d0(eye);const E=V.E,m=EST.m,g=E.g;if(!ST.nv||!m)return;EST.t=performance.now()/1000;const P=EST.prog(E);
  /* torcida */E.solid();VSO.torc(E,m.tc);let u;
  /* bandeiras */u=EST.usa(E,P.b);g.uniform2f(u.M,Math.min(1,EST.G[0][0]*.5+EST.G[0][2]*.8),Math.min(1,EST.G[1][0]*.4+EST.G[1][2]*.8));g.disable(g.CULL_FACE);EST.des(E,m.bd);g.enable(g.CULL_FACE);EST.fim(E);
  /* placas, faixas e telão */const go=EST.gol&&m.glt[EST.gol-1],lz=EST.noite?1.08:1;EST.telao(E);EST.tex(E,m.ads,go||ST.ad,{U:go?[EST.t*.35%1,0]:[0,0],C:[lz,lz,lz,1]});EST.tex(E,m.agm,go||ST.ag,{U:go?[EST.t*.35%1,0]:[0,0],C:[lz,lz,lz,1]});EST.tex(E,m.fx,m.fxt,{C:EST.noite?[.8,.8,.86,1]:[.95,.95,.95,1]});EST.tex(E,m.tl,m.tlt,{C:[1.1,1.1,1.1,1]});
  if(EST.noite>.05)EST.part(E,m.lz,EST.noite*.95)};
 const n0=nets;nets=function(){const E=V.E,m=EST.m;if(!ST.nv||!m)return n0();EST.tex(E,m.nt,ST.nt,{two:1,bl:1,C:[1,1,1,.9]});if(EST.fu>0&&!EST.hid)EST.part(E,m.fu,Math.min(1,EST.fu*.5)*.34);if(EST.cf>0&&!EST.hid)EST.part(E,m.cf,Math.min(1,EST.cf))}}
/* ---------- humor da torcida, a cada quadro ---------- */
EST.zera=()=>{EST.gol=0;EST.cf=EST.fu=0;EST.ola=-99;EST.olaT=25+Math.random()*30;EST.rede=[1,1,0,0];EST.rv=0;EST.rb=EST.vr=0;EST.hid=false;const g=[[.3,0,.05],[.45,.02,.2],[.95,.1,.3],[0,0,0],[0,0,0]];for(let i=0;i<5;i++)EST.G[i]=g[i]};
EST.tick=function(sim,b,d,gk,rp){EST.hid=rp&&gk<0;/* gk: time que comemora agora (0, 1 ou -1) */const pk=sim.b.o?sim.b.o.k:sim.b.lt?sim.b.lt.k:0,ar=k=>{const x=clamp(((k?-1:1)*b.x-17)/27,0,1);return x*(pk===k?1:.35)},h=gk<0?ar(0):0,a=gk<0?ar(1):0,T=EST.t,on=gk>=0;EST.dn=[h,a];EST.gol=gk+1;
 const A=EST.ab?[[.97,.1,.75],[.95,.1,.7],[1.05,.3,.95],[0,0,0],[0,0,0]]:[on?gk===0?[1.05,.5,1.05]:[.1,0,0]:[.27+h*.78-a*.1,h>.75?.07:0,.04+h*h*.45],on?gk===1?[1.05,.5,1.05]:[.12,0,0]:[.45+a*.6,.03+(a>.75?.08:0),.15+a*.5],on?gk===0?[1.05,.6,1.05]:[.55,0,0]:[1.02,.12+h*.1,.3+.25*Math.sin(T*.35)+h*.4],on&&gk===0?[1.05,.35,1.05]:[h>.85?.6:0,0,h>.85?.3:0],on&&gk===1?[1.05,.35,1.05]:[a>.85?.6:0,0,a>.85?.3:0]];
 for(let g=0;g<5;g++)for(let i=0;i<3;i++){const c=EST.G[g],v=A[g][i]-c[i];c[i]+=v*Math.min(1,d*(v>0?(on?5:2.6):1.5))}
 if(on&&gk===0&&!EST.g0){EST.cf=6.5;EST.fu=8}EST.g0=on&&gk===0;if(!EST.hid){if(EST.cf>0)EST.cf-=d;if(EST.fu>0)EST.fu-=d}
 /* ola quando o jogo está morno */
 if(EST.ola>-9){EST.ola+=d*.62;if(EST.ola>3.6||on||h>.7||a>.7)EST.ola=-99}else if(!on&&h+a<.2&&(EST.olaT-=d)<0){EST.ola=-3.5;EST.olaT=70+Math.random()*60}
 /* a rede cede com a bola e volta balançando */
 const s=Math.sign(b.x)||1,p=Math.abs(b.x),den=p>52.9&&Math.abs(b.z)<3.62&&b.y<2.42,R=EST.rede,al=den?clamp((p-53.35)/.9,0,1)*.62:0;if(den){R[0]=s;R[1]+=(Math.max(.25,b.y)-R[1])*(R[3]<.03?1:Math.min(1,d*9));R[2]+=(b.z-R[2])*(R[3]<.03?1:Math.min(1,d*9))}if(al>R[3]+.12&&EST.rb<=0){EST.rv=.2;EST.rb=1}EST.vr=(EST.vr||0)+((al*.55-R[3])*150-(EST.vr||0)*7)*d;R[3]=clamp(R[3]+EST.vr*d,-.2,.95);EST.rv*=1-Math.min(1,d*1.6);if(!den)EST.rb=0};
/* ---------- replay com cortes de TV ---------- */
EST.rep=function(buf,pg){const f=buf,n=f.length;if(n<14)return null;const tG=pg.t,F=f[0].t,L=f[n-1].t;let i=n-1;while(i>0&&f[i].t>tG)i--;let ig=i;while(i>0&&!f[i].s&&ig-i<4)i--;while(i>0&&f[i-1].s)i--;let tS=f[i].s?f[i].t:tG-.8;tS=clamp(tS,Math.max(F,tG-2.4),tG);const q=f[i].b,d=Math.sign(f[ig].b[0])||1,D=Math.hypot(52.5*d-q[0],q[2]),S=[],a0=Math.max(F,tS-1.75),L2=Math.min(L,tG+.75);if(tS-a0>.6)S.push({m:'tv',a:a0,b:tS+.12});const op=D>19?['ras','ras','alto']:D<9?['lin','rede','lin']:['ras','lin','rede'];S.push({m:op[Math.random()*3|0],a:Math.max(F,tS-.32),b:L2});if(L2-a0<.5)return null;return{f,S,c:0,t:S[0].a,g:tG,ts:tS,k:pg.k,p0:[q[0],q[2]],d,D,i:0,o:null,w:0}};
EST.repAnda=function(r,d){const s=r.S[r.c],u=s.m==='tv'?1:r.t<r.ts-.05?.8:r.t<r.g-.28?.6:r.t<r.g+.3?.36:.8;r.t+=d*u;if(!r.w&&r.c===r.S.length-1&&s.b-r.t<.17){r.w=1;EST.corte(r.k)}if(r.t<s.b)return false;if(++r.c>=r.S.length)return true;r.t=r.S[r.c].a;r.i=0;return false};
EST.quadro=function(r){const f=r.f;let i=r.i;while(i<f.length-2&&f[i+1].t<=r.t)i++;r.i=i;const A=f[i],B=f[i+1]||A,k=B.t>A.t?clamp((r.t-A.t)/(B.t-A.t),0,1):0,O=r.o||(r.o={b:[0,0,0],p:A.p.map(()=>[])}),M=(a,b)=>a+(b-a)*k;for(let j=0;j<3;j++)O.b[j]=M(A.b[j],B.b[j]);if(Math.hypot(A.b[0]-B.b[0],A.b[2]-B.b[2])>6)O.b=A.b.slice();for(let j=0;j<A.p.length;j++){const a=A.p[j],b=B.p[j],o=O.p[j];for(let q=0;q<13;q++)o[q]=a[q];if(!b||Math.hypot(a[0]-b[0],a[1]-b[1])>3)continue;o[0]=M(a[0],b[0]);o[1]=M(a[1],b[1]);let y=b[2]-a[2];y=Math.atan2(Math.sin(y),Math.cos(y));o[2]=a[2]+y*k;for(const q of[3,4,5,7,10,11])o[q]=M(a[q],b[q]);if(a[8]&&b[8])o[8]=a[8].map((v,q)=>M(v,b[8][q]))}return O};
EST.repCam=function(r,b){const m=r.S[r.c].m,d=r.d,[X,Z]=r.p0,sz=Z>0?1:-1,gx=52.5*d,l=r.D||1,ux=(gx-X)/l,uz=-Z/l;
 if(m==='tv')return[[clamp(b.x*.8+d*5,-46,46),5.4,37.4],[b.x+d*1.5,1.2,b.z*.86],.44-clamp((20-b.z)/60,0,.14)];
 if(m==='ras'){const k=clamp((r.t-r.ts)/.9,0,1);const o=1.9*(uz*ux>0?-1:1);return[[X-ux*(5.4-k*1.1)-uz*o,1.8,Z-uz*(5.4-k*1.1)+ux*o],[b.x+ux*3,b.y*.6+.75,b.z+uz*3],.66]}
 if(m==='lin')return[[d*51.2,1.35,-sz*8.4],[b.x*.55+d*21.5,.95,b.z*.72],.8-.36*clamp((Math.abs(gx-b.x)-3)/20,0,1)];
 if(m==='alto')return[[X-ux*9,8.6,Z-uz*9],[b.x*.6+gx*.4,.6,b.z*.7],.62];
 return[[d*56.9,3.05,-sz*3.3],[b.x*.75+d*11,.8,b.z*.8],.8]};
EST.hud=on=>{const h=$('hint');if(!h)return;h.classList.toggle('rpl',on);if(on)h.innerHTML=`<b>Replay</b> ${ehPC()?'Clique':'Toque'} para pular`};
EST.repIni=(sim,pg)=>EST.hud(true);
EST.repFim=sim=>{EST.hud(false);EST.cf=Math.min(EST.cf,.35);EST.fu=Math.min(EST.fu,.35);if(sim.goal&&sim.wait>.12)sim.wait=.12};
/* faixa nas cores do clube que cobre o corte de câmera */
EST.corte=k=>{const f=$('full');if(!f||typeof LV==='undefined'||!LV||!LV.f)return;let e=$('estw');if(e)e.remove();const c=CB[k?LV.f.a:LV.f.h],a=lum(c.c1)>.7?lum(c.c2)>.7?'#14201a':c.c2:c.c1,b=a===c.c1?c.c2:c.c1;f.insertAdjacentHTML('beforeend',`<div class="ui" id="estw" aria-hidden="true"><i style="background:${b}"></i><i style="background:${a}"></i>${crest(c)}</div>`);e=$('estw');setTimeout(()=>e.remove(),700)};
document.head.insertAdjacentHTML('beforeend',`<style>
#estw{inset:0;overflow:hidden;pointer-events:none;z-index:6!important;background:none!important;padding:0!important}#estw i{position:absolute;top:-10%;bottom:-10%;left:-30%;width:160%;transform:translateX(-140%) skewX(-18deg);animation:estw .62s cubic-bezier(.5,.1,.5,.9) both}#estw i+i{animation-delay:.03s;left:-22%;width:144%}#estw svg,#estw img{position:absolute;left:50%;top:50%;width:96px;height:108px;margin:-54px 0 0 -48px;opacity:0;animation:estc .62s ease both}
@keyframes estw{0%{transform:translateX(-140%) skewX(-18deg)}38%,56%{transform:translateX(0) skewX(-18deg)}100%{transform:translateX(140%) skewX(-18deg)}}@keyframes estc{0%,22%{opacity:0;transform:scale(.6)}40%,58%{opacity:1;transform:none}80%,100%{opacity:0;transform:scale(1.25)}}
#hint.rpl{width:auto!important;padding:7px 16px!important;font-size:14px;bottom:calc(12px + var(--sab))!important;border-radius:0;white-space:nowrap;background:#10150fb8}#hint.rpl b{font-size:17px;margin-right:8px;color:#ffd84a}
#gol{width:max-content;max-width:min(86%,560px);margin:0 auto;border-radius:0;padding:10px 28px;box-shadow:0 6px 24px #0007}#full.jg #gol{bottom:calc(18px + var(--sab))}
#esta{inset:0;z-index:5!important;background:none!important;padding:0!important;cursor:pointer}#esta span{position:absolute;right:calc(16px + var(--sar));bottom:calc(12px + var(--sab));font:600 14px Raga Texto,Arial;color:#fff;text-shadow:0 1px 4px #000,0 0 2px #000}
#full.abr :is(#mc,#nar,#jgr,#jgn,#jbt,#joy,#lab,#tick,#hint){display:none!important}
</style>`);
/* ---------- abertura: estádio cheio, times perfilados e bola rolando ---------- */
EST.AB=5.3;
EST.abre=function(sim,h,a){const F=$('full');EST.ab=0;if(F)F.classList.remove('abr');const v=$('esta');if(v)v.remove();if(!F||sim.t>0||sim.so||MV.sp>=4||G.opt.abr===0)return null;const ab={t:0,n:performance.now(),c:0,x:0,L:sim.P.map(()=>0)};for(const k of[0,1]){let q=0;const o=sim.P.map((p,i)=>i).filter(i=>sim.P[i].k===k&&!sim.P[i].off).sort((x,y)=>(sim.P[y].r==='G')-(sim.P[x].r==='G'));for(const i of o)ab.L[i]=q++}EST.ab=ab;ab.me=sim.me?1:-1;F.classList.add('abr');F.insertAdjacentHTML('beforeend','<div class="ui" id="esta"><span>'+(ehPC()?'Clique':'Toque')+' para pular</span></div>');$('esta').onclick=()=>{ab.x=1};return ab};
EST.abAnda=function(ab,sim){const n=performance.now(),dt=Math.min(.4,(n-ab.n)/1000);ab.n=n;if(!MV.pause)ab.t+=dt;EST.cf=1.2;if(!ab.w&&ab.t>EST.AB-.2){ab.w=1;EST.corte(sim.me)}if(ab.t<EST.AB&&!ab.x&&!sim.over&&sim.t<=0&&!sim.ask)return false;EST.ab=0;EST.cf=.6;const F=$('full'),v=$('esta');if(F)F.classList.remove('abr');if(v)v.remove();return true};
EST.abCam=function(ab,sim){const t=ab.t,s=ab.me;if(t<2.1){ab.c=0;const k=t/2.1,e=k*k*(3-2*k);return[[s*(46-e*26),21-e*9.5,56-e*24],[-s*(4+e*8),1.5+e*2.4,-14-e*8],.86]}
 ab.c=1;const k=(t-2.1)/(EST.AB-2.1),X=s*(14.2-k*12.6);return[[X,1.52,2.7],[X-s*2.5,1.22,-2],.78]};
EST.abP=function(sim,p,i){const n=EST.ab?EST.ab.L[i]:0,s=p.k?1:-1;return{x:s*(1.9+n*1.06),z:-2-(i%2)*.06,ry:0,ph:0,v:0,dive:0,off:p.off,kv:0,gp:null,po:null,jy:0,le:0,r:p.r,k:p.k,d:p.d,nu:p.nu}};
EST.abPose=function(p,i,t){const q=(i*7)%5;return q===0?{P:{al:[-.02,.12,.15],ar:[-.95,-.35,1.55],hd:[.1,-.06]}}:q===1?{P:{al:[.35,.18,.55],ar:[.35,.18,.55],hd:[-.15+.2*Math.sin(t*.8+i),0]}}:q===2?EMO.pal[3](t+i):{}};
/* ---------- comemorações ---------- */
EST.sorteia=(sim,e)=>{const n=sim.scorers.length,p=e.p&&e.p.i||0;return(p*5+n*3+(Math.random()*3|0))%7};
EST.jo=[-2.55,.1,2.15];
EST.festa=function(p,pl,i,t,tg,g,pg,b){const l=Math.hypot(p.x-g.x,p.z-g.z),fa=Math.atan2(g.x-p.x,g.z-p.z),S=Math.sin,h=S(t*6.5+i*1.9);
 if(pl===g){const s=pg.st,par=p.v<1.4;if(par&&tg>1){const q=EMO[['sam','d_lado','d_caixa','pas','d_treme','d_pula','d_onda','d_rodo'][s%8]][3](t);return{y:q.y||0,ry:(g.z>0?0:Math.PI)+(q.g||0),v:0,P:q.P}}
  if(s===0)return{P:{lean:.16,al:[.12,1.42,.08],ar:[.12,1.42,.08],hd:[.2*S(t*2),0]},tilt:.24*S(t*2.7)};
  if(s===1&&tg>1.15){const k=clamp((tg-1.15)/.25,0,1);return{v:0,ph:0,P:{y:-.425*k,lean:-.2*k,ll:[-.3*k,1.85*k],lr:[-.12*k,1.75*k],al:[-2.3,.75,.3],ar:[-2.3,.75,.3],hd:[0,-.2]}}}
  if(s===2){const k=Math.max(0,S(t*5.2));return{y:k*.42,P:{al:[-.35,.35,1.5],ar:[-2.95,.05,.12+.9*(1-k)],hd:[0,-.12]}}}
  if(s===3)return{P:{lean:-.06,al:[-.35,1.5,.12],ar:[-.35,1.5,.12],hd:[.15*S(t*3),-.22]}};
  if(s===4)return{P:{al:[-2.95,.1,.04],ar:[-2.95,.1,.04],hd:[0,-.38]}};
  if(s===5&&tg>1.2){const k=clamp((tg-1.2)/.38,0,1),e=k*k*(3-2*k);return{v:0,ph:0,P:{rx:1.43*e,y:.1*e+S(k*3.14)*.35,lean:-.16*e,ll:[.12,.3],lr:[.05,.45],al:[-2.8,.4,.1],ar:[-2.8,.4,.1],hd:[0,-.45*e]}}}
  return i%2?{pose:1}:{P:{al:[-2.7+.3*h,.5,.3],ar:[-2.7-.3*h,.5,.3],hd:[0,-.1]}}}
 if(p.k===g.k){if(p.r==='G'&&l>30)return{y:Math.abs(h)*.3,v:0,pose:1};if(l<3)return{y:Math.abs(h)*.2,ry:fa,P:{lean:.1,al:[-1.75,.42,.55],ar:[-1.75,.42,.55]}};const c=i%3;return c===0?{pose:1}:c===1?{P:{al:[-.4,.3,1.5],ar:[-2.8,.12,.3+.5*Math.abs(h)]}}:{P:{al:[-1.2,.9,.4],ar:[-1.2,.9,.4]}}}
 if(p.r==='G')return tg<3?{v:0,P:{ll:[-1.35,1.45],lr:[.12,1.5],y:-.43,lean:.45,al:[-.75,.05,.35],ar:[-.75,.05,.35],hd:[0,.35]}}:{};
 const c=i%4;return c===0?{P:{lean:.04,al:EST.jo,ar:EST.jo,hd:[0,.18]}}:c===1?{P:{lean:.1,al:[.32,.72,1.75],ar:[.32,.72,1.75],hd:[.25*S(t*.9+i),.22]}}:c===2?{P:{lean:.16,hd:[0,.42]}}:{P:{al:[-.55,.45+.1*h,1],ar:[-.55,.45+.1*h,1],hd:[.3*S(t*1.3),0]}}};
EST.festaCam=function(g,tg,t){/* de frente, um pouco de lado, com a arquibancada ao fundo */const x=Math.sin(g.ry),z=Math.cos(g.ry),v=Math.min(1,(g.v||0)/6),k=clamp(tg/2.7,0,1),L=5+3.2*v,S=(g.z>0?1:-1)*g.d*(4.4-k*1.4);return[[clamp(g.x+x*L-z*S,-56.5,56.5),1.45+.2*Math.sin(t*.8),clamp(g.z+z*L+x*S,-38.2,38.2)],[g.x+x*v*1.1,1.08,g.z+z*v*1.1],.7]};
/* ---------- gestos em jogo: domínio e marcação ---------- */
EST.dom=(sim,p)=>{if(!sim.jg||p.r==='G'||p.off)return 0;const o=sim.b.o;if(o===p)return sim.now2-(p.pos0||0)<.3&&!p.pl?1:0;if(o&&o.k!==p.k&&p.v<4.2){const x=o.x-p.x,z=o.z-p.z;return x*x+z*z<14?2:0}return 0};
EST.PD={lean:.04,ll:[.04,.28],lr:[-.62,.8],al:[-.15,.85,.45],ar:[.35,.85,.45],hd:[0,.35]};EST.PC={al:[-.25,.7,.5],ar:[-.25,.7,.5],hd:[0,.25]};EST.PM={lean:.2,al:[-.4,.62,.75],ar:[-.4,.62,.75]};
EST.px=b=>Math.abs(b.x)>53.5&&Math.abs(b.z)<3.62&&b.y<2.4?Math.sign(b.x)*Math.max(0,EST.rede[3])*.6:0;
EST.gesto=function(p,dm,nu){const kv=p.kv||0,pv=typeof nu==='object'&&nu.p?nu.pv||estJ(nu.p)[2]:nu%5?-1:1,o={pe:pv,pose:0,kick:p.po?0:kv,P:p.po||null,tilt:p.le||0};if(dm&&!p.po&&!kv)o.P=dm===1?p.v<2.6?EST.PD:EST.PC:EST.PM;return o};
/* técnicos na beira do campo: vibram, sofrem e orientam conforme o lance */
beira=function(E,sim,t,b,ex,d,ta){const S=beira.s&&beira.k===sim?beira.s:(beira.k=sim,beira.s=[0,1].map(i=>({x:i?20:-20,ph:0,g:0})));const CC=beira.c;if(!CC||EST.ab)return;CC.forEach((c,i)=>{const s=S[i],al=(i?17:-17)+clamp(b.x*.14,-6,6)+Math.sin(t*.23+i*2)*2.5,v=clamp((al-s.x)*1.2,-1.5,1.5);s.x+=v*d;s.ph+=v*d*2;const an=Math.abs(v)>.35&&ta<0,q=(t*.4+i*3.1)%7,k=c.me&&!G.pc?beira.m:c.k,h=Math.sin(t*7+i),D=EST.dn;
 const P=ta===i?{al:[-2.75+.25*h,.42,.25],ar:[-2.75-.25*h,.42,.25],hd:[0,-.15]}:ta>=0?{lean:.05,al:EST.jo,ar:EST.jo,hd:[0,.2]}:an?null:D[i]>.72?{lean:.14,al:[-1.9,.55,.5],ar:[-1.9+.2*h,.55,.5]}:D[1-i]>.72?{lean:.1,al:[-1.25,.75,.35],ar:[-1.25-.15*h,.75,.35]}:q<1.6?{al:[-2.5+.25*h,.5,.35],ar:[-.3,-.1,1.2]}:q<3?{al:[-1.35,.25+.2*Math.sin(t*5),.25],ar:[-1.35,-.25-.2*Math.sin(t*5),.25]}:q<5?{al:[-.55,-.32,1.9],ar:[-.6,.34,1.85]}:{al:[-.25,.42,1.5],ar:[-.25,-.42,1.5]};
 E.quad(E.blob,[s.x,.03,-35.1],[.95,.95],{col:[1,1,1,.7]});E.man(s.x,ta===i?Math.abs(h)*.28:0,-35.1,an?(v>0?1.57:-1.57):clamp((b.x-s.x)*.04,-1,1),s.ph,an?Math.abs(v):0,k,{P})})};
