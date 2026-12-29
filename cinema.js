/* Cinema: a cena é desenhada numa tela escondida e depois recebe sombra suave, sombra nos cantinhos,
   luz no ar, brilho, borrão de velocidade e cor. Níveis (E.ci): 3 completo, 2 médio, 1 só sombra e cor, 0 caminho antigo. */
const CIN={at:3,bor:1,V3:`#version 300 es
out highp vec2 u;void main(){vec2 q=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));u=q;gl_Position=vec4(q*2.-1.,0.,1.);}`,
H:`#version 300 es
precision highp float;precision highp int;in vec2 u;out vec4 o;
`,
Z:`uniform highp sampler2D Z;uniform vec3 Rf,Rr,Ru,Y;
uniform float Nq;float zl(float d){return 2.*Nq*900./(900.+Nq-(d*2.-1.)*(900.-Nq));}
vec3 ray(vec2 q){q=q*2.-1.;return Rf+Rr*q.x+Ru*q.y;}
`};
CIN.F={
/* meia tela: x sombra nos cantinhos, y sombra do sol, z luz no ar, w luz dos refletores */
luz:q=>CIN.H+CIN.Z+`uniform highp sampler2D SN,SF;uniform mat4 MN,MF;uniform vec4 Bi;uniform vec2 Px;uniform vec3 L,A,D;uniform float Fr,Nz,Vd;uniform vec4 Pn;uniform vec4 Lp[6];uniform float Ln;
float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 pos(vec2 q){return ray(q)*zl(textureLod(Z,q,0.).r);}
const vec2 PD[12]=vec2[12](vec2(-.326,-.406),vec2(-.840,-.074),vec2(-.696,.457),vec2(-.203,.621),vec2(.962,-.195),vec2(.473,-.480),vec2(.519,.767),vec2(.185,-.893),vec2(.507,.064),vec2(.896,.412),vec2(-.322,-.933),vec2(-.792,-.598));
float som(highp sampler2D m,vec3 c,float bi,float pn,float r1,mat2 R){float r0=1.5/2048.;r1=max(r1,r0*1.3);if(any(greaterThan(abs(c.xy-.5),vec2(.495)))||c.z>1.)return 1.;
 float bs=0.,n=0.;for(int i=0;i<${q>2?7:5};i++){float z=textureLod(m,c.xy+R*PD[i]*r1*(float(i)*.16+.04),0.).r;if(z<c.z-bi){bs+=c.z-z;n+=1.;}}if(n<.5)return 1.;
 float r=clamp(bs/n*pn,r0,r1),s=0.;for(int i=0;i<${q>2?12:q>1?9:7};i++)s+=step(c.z-bi,textureLod(m,c.xy+R*PD[i]*r,0.).r);
 float e=smoothstep(.495,.45,max(abs(c.x-.5),abs(c.y-.5)));return mix(1.,s/${q>2?'12.':q>1?'9.':'7.'},e);}
void main(){float d=textureLod(Z,u,0.).r;vec3 rd=ray(u);float z=zl(d),g=ig(gl_FragCoord.xy+Fr*5.588);bool ceu=d>.99999;vec3 p=rd*z;o=vec4(1.,1.,0.,0.);
 if(!ceu){vec3 a=pos(u+vec2(Px.x,0.))-p,b=p-pos(u-vec2(Px.x,0.)),e=pos(u+vec2(0.,Px.y))-p,h=p-pos(u-vec2(0.,Px.y));vec3 dx=dot(a,a)<dot(b,b)?a:b,dy=dot(e,e)<dot(h,h)?e:h;vec3 n=normalize(cross(dx,dy));if(dot(n,p)>0.)n=-n;
 ${q>1?`float R=mix(.42,2.6,smoothstep(5.,60.,z)),rs=min(R/z*Nz,.11),ac=0.;const float NS=${q>2?'11.':'7.'};
 for(float i=0.;i<NS;i++){float k=(i+.35+.5*g)/NS,t=i*2.39996+g*6.2832;vec2 w=u+vec2(cos(t)*Px.x/Px.y,sin(t))*rs*k;vec3 v=pos(w)-p;float q2=dot(v,v),c=dot(v,n)-.006-.0022*z;float f=max(0.,1.-q2/(R*R));ac+=max(0.,c)/(sqrt(q2)+.02)*f;}
 o.x=clamp(1.-ac/NS*2.5*smoothstep(170.,70.,z),.0,1.);`:''}
 float nl=dot(n,L);if(nl>0.){vec3 w=Y+p;float an=g*6.2832;mat2 Q=mat2(cos(an),sin(an),-sin(an),cos(an));float s=1.;
  if(Bi.x>0.){vec4 c=MN*vec4(w+n*Bi.x*(1.6-nl)+L*.01,1.);s=min(s,som(SN,c.xyz*.5+.5,Bi.y,Pn.x,Pn.z,Q));}
  if(Bi.z>0.){vec4 c=MF*vec4(w+n*Bi.z*(1.7-nl),1.);s=min(s,som(SF,c.xyz*.5+.5,Bi.w,Pn.y,Pn.w,Q));}
  float dl=dot(D,vec3(.3,.59,.11))*smoothstep(0.,.12,nl)*max(nl,.25),al=dot(A,vec3(.3,.59,.11))*(.66+.34*n.y);o.y=1.-(1.-s)*dl/(al+dl)*smoothstep(260.,150.,z);}}
 ${q>2?`if(Vd>0.&&Bi.z>0.){float m=min(z,70.),st=0.;const float NV=11.;for(float i=0.;i<NV;i++){vec3 w=Y+rd*m*((i+g)/NV);vec3 c=(MF*vec4(w,1.)).xyz*.5+.5;st+=any(greaterThan(abs(c.xy-.5),vec2(.499)))?1.:step(c.z-.002,textureLod(SF,c.xy,0.).r);}
  float md=st/NV,ab=smoothstep(.0,.35,1.-md);o.z=md*(1.-exp(-m*Vd))*(.22+.78*ab);}`:''}
 if(Ln>0.){float l=length(rd),m=min(z*l,260.);vec3 r=rd/l;for(int i=0;i<6;i++){if(float(i)>=Ln)break;vec3 q=Y-Lp[i].xyz;float b=dot(r,q),c=dot(q,q),h=inversesqrt(max(c-b*b,.6));o.w+=Lp[i].w*(atan((m+b)*h)-atan(b*h))*h;}o.w=min(o.w,1.);}
}`,
/* tira o chiado sem passar por cima das bordas */
lim:()=>CIN.H+CIN.Z+`uniform sampler2D X;uniform vec2 S;void main(){float z=zl(textureLod(Z,u,0.).r);vec4 c=textureLod(X,u,0.)*1.2;float w=1.2;for(int i=-3;i<4;i++){if(i==0)continue;vec2 q=u+S*float(i);float a=zl(textureLod(Z,q,0.).r),k=exp(-abs(a-z)/(.03*z+.02))*exp(-float(i*i)*.09);c+=textureLod(X,q,0.)*k;w+=k;}o=c/w;}`,
/* junta a luz com a imagem */
jun:q=>CIN.H+CIN.Z+(q>2?'#define BANCO\n':'')+`uniform sampler2D C,X,Nn;uniform vec2 Px;uniform vec3 D,Cl,So,Ls,Nc,Ns;uniform float At,Tn;uniform vec4 Ne;
void main(){vec4 c=textureLod(C,u,0.);float d=textureLod(Z,u,0.).r,z=zl(d);vec2 t=u/Px-.5,f=fract(t),b=(floor(t)+.5)*Px;vec4 l=vec4(0.);float w=1e-4;for(int i=0;i<4;i++){vec2 k=vec2(float(i&1),float(i>>1)),q=b+k*Px;float a=zl(textureLod(Z,q,0.).r),v=mix(1.-f.x,f.x,k.x)*mix(1.-f.y,f.y,k.y)*exp(-abs(a-z)/(.025*z+.02))+1e-5;l+=textureLod(X,q,0.)*v;w+=v;}l/=w;
 vec3 r=c.rgb;if(d<.99999){float ao=mix(1.,l.x,At);r*=mix(vec3(ao),vec3(1.),r*.35*(1.-ao))*mix(vec3(.97,.98,1.04),vec3(1.),ao);r*=mix(So,vec3(1.),l.y)*l.y;}
 if(Ne.x>0.){vec3 rd=ray(u);float L1=length(rd),m=min(z,d<.99999?600.:Ne.w)*L1;vec3 v=rd/L1;float k=v.y*Ne.y,e=abs(k*m)<.001?m:(1.-exp(-clamp(k*m,-30.,30.)))/k;float n=.5;
#ifdef BANCO
vec2 q=Y.xz+v.xz*min(m*.45,38.),q2=Y.xz+v.xz*min(m*.9,90.);n=texture(Nn,q*.0065+vec2(Tn*.0022,Tn*.0011)).g*.6+texture(Nn,q2*.0031-vec2(Tn*.0013,0.)).g*.4;
#endif
 float   t=1.-exp(-Ne.x*exp(-max(Y.y,0.)*Ne.y)*e*(1.+Ne.z*(n-.5)*2.6));float s=max(dot(v,Ls),0.);s*=s;r=mix(r,Nc+Ns*(s*s*s*.55+s*.16),clamp(t,0.,.86));}
 r+=Cl*l.w+D*l.z*(1.-min(r,1.)*.6);o=vec4(r,c.a);}`,
/* brilho: guarda só o que estoura */
bri:()=>CIN.H+`uniform sampler2D X;uniform vec2 Px;uniform float Lm;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec3 q=textureLod(X,u+(vec2(float(i&1),float(i>>1))*2.-1.)*Px,0.).rgb;float m=max(q.r,max(q.g,q.b));c+=q*smoothstep(Lm,1.05,m)*min(1.,3.5/m);}o=vec4(c*.25,1.);}`,
bor:()=>CIN.H+`uniform sampler2D X;uniform vec2 S;void main(){vec3 c=textureLod(X,u,0.).rgb*.227;c+=(textureLod(X,u+S*1.385,0.).rgb+textureLod(X,u-S*1.385,0.).rgb)*.3162+(textureLod(X,u+S*3.231,0.).rgb+textureLod(X,u-S*3.231,0.).rgb)*.0703;o=vec4(c,1.);}`,
/* raios: do sol para fora, só onde o céu aparece */
rai:()=>CIN.H+CIN.Z+`uniform sampler2D X;uniform vec2 Sp;uniform float As;void main(){vec2 d=(Sp-u);float g=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))),s=0.;float l=length(d*vec2(As,1.));d*=min(1.,.9/max(l,.001));for(int i=0;i<16;i++){vec2 q=u+d*((float(i)+g)/16.);if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)continue;float a=1.-float(i)/24.;vec2 e=(q-Sp)*vec2(As,1.);s+=step(.99999,textureLod(Z,q,0.).r)*a*exp(-dot(e,e)*5.);}o=vec4(vec3(s/16.*exp(-l*1.1)),1.);}`,
/* por último: velocidade, brilho, cor de cinema */
fin:()=>CIN.H+CIN.Z+`uniform sampler2D X,B1,B2,Ra;uniform mat4 Pv;uniform vec2 Px;uniform float Mb,Bl,Vg,Gr,Ct,St,Ex;uniform vec3 Rc,Sb,Al;uniform float Sh,Fx;
float lz(vec3 c){float l=dot(c,vec3(.3,.59,.11));return l/(1.+l*.6);}
vec3 borda(vec3 m){vec3 a=textureLod(X,u+vec2(-.75,-.75)*Px,0.).rgb,b=textureLod(X,u+vec2(.75,-.75)*Px,0.).rgb,c=textureLod(X,u+vec2(-.75,.75)*Px,0.).rgb,d=textureLod(X,u+vec2(.75,.75)*Px,0.).rgb;float A=lz(a),B=lz(b),C=lz(c),D=lz(d),M=lz(m),mi=min(M,min(min(A,B),min(C,D))),ma=max(M,max(max(A,B),max(C,D)));if(ma-mi<max(.022,ma*.085))return clamp(m+(m*4.-a-b-c-d)*.07,m*.8,m*1.2);
 vec2 g=vec2(-((A+B)-(C+D)),(A+C)-(B+D));float r=max((A+B+C+D)*.03125,.0078),k=1./(min(abs(g.x),abs(g.y))+r);g=clamp(g*k,-6.,6.)*Px;vec3 p=.5*(textureLod(X,u-g*.1667,0.).rgb+textureLod(X,u+g*.1667,0.).rgb),q=p*.5+.25*(textureLod(X,u-g*.5,0.).rgb+textureLod(X,u+g*.5,0.).rgb);float Q=lz(q);return Q<mi||Q>ma?p:q;}
/* curva de filme: o meio fica igual, a sombra ganha peso e a luz forte dobra devagar até o branco */
vec3 filme(vec3 x){const float P=1.,a=1.,m=.20,l=.38,c=1.10;x=mat3(.90,.05,.05,.05,.90,.05,.05,.05,.90)*x;vec3 w0=1.-smoothstep(vec3(0.),vec3(m),x),w2=step(vec3(m+(P-m)*l/a),x),w1=1.-w0-w2;const float l0=(P-m)*l/a,S0=m+l0,S1=m+a*l0,C2=a*P/(P-S1);vec3 T=m*pow(x/m,vec3(c)),S=P-(P-S1)*exp(-C2*(x-S0)/P),L=m+a*(x-m);return T*w0+L*w1+S*w2;}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.547);}
void main(){vec4 c=textureLod(X,u,0.);
 if(Mb>0.){float d=textureLod(Z,u,0.).r;if(c.a>.75){vec4 q=Pv*vec4(Y+ray(u)*min(zl(d),400.),1.);vec2 v=(u-(q.xy/q.w*.5+.5))*Mb;float l=length(v);if(q.w>0.&&l>.0009){v*=min(1.,.028/l);float g=h(gl_FragCoord.xy)-.5,w=1.;vec3 s=c.rgb;for(int i=1;i<7;i++){vec4 e=textureLod(X,clamp(u+v*((float(i)+g)/6.-.5),0.,1.),0.);float k=step(.75,e.a);s+=e.rgb*k;w+=k;}c.rgb=s/w;}}}
 if(Fx>.5)c.rgb=borda(c.rgb);else if(Sh>0.){vec3 s1=textureLod(X,u+vec2(Px.x,0.),0.).rgb,s2=textureLod(X,u-vec2(Px.x,0.),0.).rgb,s3=textureLod(X,u+vec2(0.,Px.y),0.).rgb,s4=textureLod(X,u-vec2(0.,Px.y),0.).rgb,mi=min(c.rgb,min(min(s1,s2),min(s3,s4))),ma=max(c.rgb,max(max(s1,s2),max(s3,s4)));c.rgb=clamp(c.rgb+(c.rgb*4.-s1-s2-s3-s4)*Sh,mi*.94,ma*1.05);}
 vec3 r=c.rgb;vec3 b=textureLod(B1,u,0.).rgb*.55+textureLod(B2,u,0.).rgb*.75;r+=b*Bl*(1.-min(r,1.)*.5);r+=Rc*textureLod(Ra,u,0.).r;
 float y=dot(r,vec3(.3,.59,.11));r=mix(vec3(y),r,St);r+=Sb*(1.-smoothstep(0.,.5,y));r=mix(r,r*Al,smoothstep(.25,.9,y));
 vec3 k=clamp(r,0.,1.);r=mix(r,k*k*(3.-2.*k),Ct);r=pow(filme(pow(max(r*Ex,0.),vec3(2.2))),vec3(1./2.2));
 vec2 e=(u-.5)*vec2(1.,.86);r*=1.-Vg*smoothstep(.16,.62,dot(e,e)*1.7);r+=(h(gl_FragCoord.xy+Gr)-.5)*.014;o=vec4(r,1.);}`};
CIN.pr=(g,f,v)=>{const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v||CIN.V3));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'p');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name.replace('[0]','');u[n]=g.getUniformLocation(p,n)}return{p,u}};
/* guarda tudo que é da placa de vídeo */
CIN.R=E=>{if(E.CR)return E.CR;const g=E.g,R=E.CR={P:{},t:null};const dz=(s)=>{const t=g.createTexture(),f=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,s,s);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,t,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('sombra');return{t,f,s}};
 R.s=typeof CELU!=='undefined'&&CELU?1024:2048;R.n=dz(R.s);R.f=dz(2048);R.g=dz(2048);R.D=CIN.pr(g,`#version 300 es
precision mediump float;out vec4 o;void main(){o=vec4(1.);}`,`#version 300 es
in vec3 p;uniform mat4 V;void main(){gl_Position=V*vec4(p,1.);}`);return R};
CIN.prog=(E,n,q)=>{const P=E.CR.P,k=n+(q||'');return P[k]||(P[k]=CIN.pr(E.g,CIN.F[n](q)))};
/* faixa larga: o brilho pode passar do branco sem estourar */
CIN.hdr=E=>{if(E.hd16===undefined){const g=E.g;E.hd16=g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float')?1:0}return E.hd16&&!CIN.semH};
/* bordas: no celular a suavização é feita no fim, sem guardar quatro amostras por ponto. No computador a placa cuida */
CIN.ms=E=>typeof CELU!=='undefined'&&CELU?1:E.ci<3?2:4;
CIN.alvo=(E,w,h,ms)=>{const g=E.g,R=CIN.R(E),T=R.t,FX=(E.ci??3)>2&&CIN.hdr(E)?1:0,FM=FX?g.RGBA16F:g.RGBA8;if(T&&T.w===w&&T.h===h&&T.ms===ms&&T.hx===FX)return T;if(T){for(const t of T.tx)g.deleteTexture(t);for(const f of T.fb)g.deleteFramebuffer(f);for(const r of T.rb)g.deleteRenderbuffer(r)}
 const N=R.t={w,h,ms,hx:FX,tx:[],fb:[],rb:[]},tex=(W,H,z,lin,fm)=>{const t=g.createTexture();N.tx.push(t);g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,z?g.DEPTH_COMPONENT24:fm||g.RGBA8,W,H);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,lin?g.LINEAR:g.NEAREST],[g.TEXTURE_MAG_FILTER,lin?g.LINEAR:g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);return t},
 fb=(c,z)=>{const f=g.createFramebuffer();N.fb.push(f);g.bindFramebuffer(g.FRAMEBUFFER,f);if(c)g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,c,0);if(z)g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,z,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('tela');return f};
 N.c=tex(w,h,0,1,FM);N.z=tex(w,h,1);N.r=fb(N.c,N.z);
 if(ms>1){const rb=(k)=>{const r=g.createRenderbuffer();N.rb.push(r);g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorageMultisample(g.RENDERBUFFER,ms,k,w,h);return r},a=rb(FM),b=rb(g.DEPTH_COMPONENT24),f=N.m=g.createFramebuffer();N.fb.push(f);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,a);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,b);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('suave')}else N.m=N.r;
 const W=w+1>>1,H=h+1>>1,q=(a,b,l,fm)=>{const t=tex(a,b,0,l,fm);return{t,f:fb(t),w:a,h:b}};N.l1=q(W,H);N.l2=q(W,H);N.j=q(w,h,1,FM);const a=Math.max(1,w>>2),b=Math.max(1,h>>2);N.b1=q(a,b,1,FM);N.b2=q(a,b,1,FM);N.e1=q(Math.max(1,a>>1),Math.max(1,b>>1),1,FM);N.e2=q(N.e1.w,N.e1.h,1,FM);N.ra=q(a,b,1);return N};
/* câmera do sol: caixa em volta do ponto c, presa na grade para a sombra não tremer */
CIN.sol=(L,c,r,zr)=>{const zx=L[0],zy=L[1],zz=L[2];let xx=zz,xz=-zx,l=Math.hypot(xx,xz)||1;if(l<1e-3){xx=1;xz=0;l=1}xx/=l;xz/=l;const yx=zy*xz,yy=zz*xx-zx*xz,yz=-zy*xx,g=2*r/2048,sn=v=>Math.round(v/g)*g,a=sn(xx*c[0]+xz*c[2]),b=sn(yx*c[0]+yy*c[1]+yz*c[2]),d=zx*c[0]+zy*c[1]+zz*c[2];
 return new Float32Array([xx/r,yx/r,-zx/zr,0,0,yy/r,-zy/zr,0,xz/r,yz/r,-zz/zr,0,-a/r,-b/r,d/zr,1])};
{const P=Eng.prototype,b0=P.begin,s0=P.shadows,q0=P.quad,c0=P.city,I4=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
 P.ciOk=function(){if(!this.g2||this.cErr||(this.ci??CIN.at)<1)return false;if(this.CR)return true;try{CIN.R(this);return true}catch(e){console.warn('cinema',e);this.cErr=1;return false}finally{this.g.bindFramebuffer(this.g.FRAMEBUFFER,null)}};
 P.begin0=b0;P.begin=function(eye,to,fov,sky,o){const g=this.g;this.cOn=0;if(this.g2)g.bindFramebuffer(g.FRAMEBUFFER,null);if(this.qd&&this.ciOk()){this.ci=this.ci??CIN.at;const c=this.cv,d=this.dens(),TA=this.tam(),w=Math.max(1,TA.w*d|0),h=Math.max(1,TA.h*d|0);if(c.width!==w||c.height!==h){c.width=w;c.height=h}
   try{let t;try{t=CIN.alvo(this,w,h,CIN.ms(this))}catch(e){if(!CIN.hdr(this))throw e;CIN.semH=1;this.CR.t=null;t=CIN.alvo(this,w,h,CIN.ms(this))}g.bindFramebuffer(g.FRAMEBUFFER,t.m);this.cOn=1}catch(e){console.warn('cinema',e);this.cErr=1;g.bindFramebuffer(g.FRAMEBUFFER,null)}}
  this.lOn=0;if(!this.cOn&&this.qd&&this.g2&&!this.sAA&&!(o&&o.vp)&&!this.laE)try{CIN.prende(this)}catch(e){console.warn('suave',e);this.laE=1;this.lOn=0;g.bindFramebuffer(g.FRAMEBUFFER,null)}
  const O=o||{};this.fs=null;this.lamp=null;this.lcor=null;this.rg=this.cOn?[]:null;this.nu9=O.nu?1:0;this.sN=0;this.sM=0;this.shF=[];b0.apply(this,arguments);this.A9=O.amb||[.62,.66,.74];this.D9=O.sun||[.62,.58,.5]};
 /* sombra de quem se mexe: em vez de achatar no chão, vira um mapa visto do sol */
 P.shadows=function(fn,h){if(!this.cOn)return s0.apply(this,arguments);if(this.semS)return;this.shF.push(fn);this.sN=1};
 P.sombraJ=function(fn){const g=this.g,R=this.CR,e=this.eye,t=this.cam.to,D=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]);
  if(!this.sM){const r=Math.min(46,Math.max(4,D*1.05+5)),f=[t[0]-e[0],t[2]-e[2]],l=Math.hypot(...f)||1,k=Math.min(D,r*.85),pq=Math.min(1,k/D);this.sNr=r;this.MN=CIN.sol(this.sun,[e[0]+(t[0]-e[0])*pq,Math.max(0,Math.min(3,t[1])),e[2]+(t[2]-e[2])*pq],r,r*2+30)}
  g.bindFramebuffer(g.FRAMEBUFFER,R.n.f);g.viewport(0,0,R.s,R.s);this.pix();g.disable(g.BLEND);g.depthMask(true);if(!this.sM)g.clear(g.DEPTH_BUFFER_BIT);this.sM=1;
  for(const p of[this.T,this.S,this.P]){g.useProgram(p.p);g.uniformMatrix4fv(p.u.V,false,this.MN)}g.disable(g.CULL_FACE);g.uniform1f(this.P.u.X,.34);this.sh=I4;this.mode=2;this.cur=null;
  try{fn()}finally{this.sh=null;for(const p of[this.T,this.S,this.P]){g.useProgram(p.p);g.uniformMatrix4fv(p.u.V,false,this.V)}g.uniform1f(this.P.u.X,0);g.enable(g.CULL_FACE);g.disable(g.BLEND);g.depthMask(true);this.mode=2;this.cur=null;g.bindFramebuffer(g.FRAMEBUFFER,R.t.m);g.viewport(0,0,R.t.w,R.t.h)}};
 P.quad=function(t,p,s,o){if(t===this.blob&&this.cOn&&this.sN!==undefined){const c=o&&o.col||[1,1,1,1];o={...(o||{}),col:[c[0],c[1],c[2],c[3]*.32]}}return q0.call(this,t,p,s,o)};
 P.city=function(C){if(!this.cOn)return c0.apply(this,arguments);this.fs={o:C.b,x:W.x,z:W.z,r:88,cid:1};this.semS=1;try{return c0.apply(this,arguments)}finally{this.semS=0}};
 {const p0=EST.corpo;EST.corpo=(E,o)=>{if(E.cOn){E.fs={o,x:0,z:0,r:112};const n=EST.noite>.3?EST.noite:0,X=66+ST.O*.7,Zz=48+ST.O*.7;E.lamp=n?[[X,37,Zz,n*.5],[-X,37,Zz,n*.5],[X,37,-Zz,n*.5],[-X,37,-Zz,n*.5]]:null}return p0(E,o)}}
 /* mapa do cenário parado: só é refeito quando o sol anda ou você se afasta */
 P.mapaF=function(){const F=this.fs,g=this.g,R=this.CR,L=this.sun,m=R.mf;if(!F)return 0;const ld=m&&m.o===F.o?Math.hypot(m.x-F.x,m.z-F.z):1e9,sl=m?m.L[0]*L[0]+m.L[1]*L[1]+m.L[2]*L[2]:0;
  /* o mapa atual ainda serve: o próximo é montado aos poucos numa segunda tela, para não pesar num quadro só */
  if(ld<58&&sl>.996){let b=R.mb;if(b&&b.o!==F.o)b=R.mb=null;if(!b){if(ld<14&&sl>.9999)return 1;b=R.mb={o:F.o,x:F.x,z:F.z,L:L.slice(),M:CIN.sol(L,[F.x,0,F.z],F.r,F.r*2+60),r:F.r,i:0,l:(F.o.list||[{v:F.o,big:1}]).filter(c=>!c.pq&&(c.big||Math.abs(c.x-F.x)<F.r+(F.o.cam?42:70)&&Math.abs(c.z-F.z)<F.r+(F.o.cam?42:70)))}}
   g.bindFramebuffer(g.FRAMEBUFFER,R.g.f);g.viewport(0,0,2048,2048);g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.depthMask(true);if(!b.i)g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.CULL_FACE);g.useProgram(R.D.p);g.uniformMatrix4fv(R.D.u.V,false,b.M);let q=0;while(b.i<b.l.length&&q<150000){const c=b.l[b.i++].v;this.bind(c);g.drawArrays(g.TRIANGLES,c.i0|0,c.n);q+=c.n}
   g.enable(g.CULL_FACE);this.cur=null;if(b.i>=b.l.length){const t=R.f;R.f=R.g;R.g=t;R.mf=b;R.mb=null}return 1}
  R.mb=null;
  const M=CIN.sol(L,[F.x,0,F.z],F.r,F.r*2+60);R.mf={o:F.o,x:F.x,z:F.z,L:L.slice(),M,r:F.r};g.bindFramebuffer(g.FRAMEBUFFER,R.f.f);g.viewport(0,0,2048,2048);g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.CULL_FACE);g.useProgram(R.D.p);g.uniformMatrix4fv(R.D.u.V,false,M);
  for(const c of F.o.list||[{v:F.o,big:1}])if(!c.pq&&(c.big||Math.abs(c.x-F.x)<F.r+(F.o.cam?42:70)&&Math.abs(c.z-F.z)<F.r+(F.o.cam?42:70))){this.bind(c.v);g.drawArrays(g.TRIANGLES,c.v.i0|0,c.v.n)}
  g.enable(g.CULL_FACE);this.cur=null;return 1};
 P.fim=function(dt=.016){this.ceu();if(this.lOn)CIN.solta(this);if(!this.cOn)return;this.sombraT();this.cOn=0;const g=this.g,R=this.CR,T=R.t,n=this.ci,e=this.eye,{to,tf,as}=this.cam,L=this.sun;
  const f=(()=>{const v=[to[0]-e[0],to[1]-e[1],to[2]-e[2]],l=Math.hypot(...v)||1;return v.map(x=>x/l)})(),rl=Math.hypot(f[0],f[2])||1e-4,r=[-f[2]/rl,0,f[0]/rl],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];if(this.rls){const a=r.slice(),b=u.slice(),C=this.rlc,S=this.rls;for(let i=0;i<3;i++){r[i]=a[i]*C+b[i]*S;u[i]=b[i]*C-a[i]*S}}
  if(T.m!==T.r){g.bindFramebuffer(g.READ_FRAMEBUFFER,T.m);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,T.r);g.blitFramebuffer(0,0,T.w,T.h,0,0,T.w,T.h,g.COLOR_BUFFER_BIT,g.NEAREST);g.blitFramebuffer(0,0,T.w,T.h,0,0,T.w,T.h,g.DEPTH_BUFFER_BIT,g.NEAREST);g.invalidateFramebuffer(g.READ_FRAMEBUFFER,[g.COLOR_ATTACHMENT0,g.DEPTH_ATTACHMENT])}
  const temF=this.mapaF();g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.disable(g.BLEND);g.depthMask(false);
  const tx=(i,t)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);return i},
  vai=(P,q)=>{g.bindFramebuffer(g.FRAMEBUFFER,q?q.f:null);g.viewport(0,0,q?q.w:T.w,q?q.h:T.h);g.useProgram(P.p);const U=P.u;if(U.Z!==undefined)g.uniform1i(U.Z,tx(0,T.z));if(U.Nq)g.uniform1f(U.Nq,this.nr||.3);if(U.Rf){g.uniform3fv(U.Rf,f);g.uniform3fv(U.Rr,r.map(v=>v*tf*as));g.uniform3fv(U.Ru,u.map(v=>v*tf));if(U.Y)g.uniform3fv(U.Y,e)}return U},pinta=()=>g.drawArrays(g.TRIANGLES,0,3);
  const lu=v=>v[0]*.3+v[1]*.59+v[2]*.11,sky=this.sky,noi=1-Math.min(1,Math.max(0,(lu(sky)-.12)/.35)),que=this.nu9?Math.min(1,Math.max(0,(sky[0]-sky[2])*2.2+.12)):0,dia=1-noi;
  let U=vai(CIN.prog(this,'luz',n),T.l1);const M=R.mf;g.uniform1i(U.SN,tx(1,R.n.t));if(U.SF)g.uniform1i(U.SF,tx(2,R.f.t));if(this.sN)g.uniformMatrix4fv(U.MN,false,this.MN);if(temF)g.uniformMatrix4fv(U.MF,false,M.M);
  const rn=this.sNr||10;g.uniform4f(U.Bi,this.sN?.012+rn*.0016:0,(.02+rn*.0011)/(2*(rn*2+30)),temF?.1:0,temF?.16/(2*(M.r*2+60)):0);g.uniform2f(U.Px,1/T.l1.w,1/T.l1.h);g.uniform3fv(U.L,L);g.uniform3fv(U.A,this.A9);g.uniform3fv(U.D,this.D9);g.uniform1f(U.Fr,0);if(U.Nz)g.uniform1f(U.Nz,.5/tf);{const zf=M?M.r*2+60:1,rf=M?M.r:1,zn=rn*2+30;g.uniform4f(U.Pn,zn*.045/rn,zf*.03/rf,.13/(2*rn),.42/(2*rf))}if(U.Vd)g.uniform1f(U.Vd,this.nu9?.0035+.006*que+(this.nev||0):0);
  const lp=this.lamp||[];g.uniform1f(U.Ln,this.nu9?Math.min(6,lp.length):0);if(U.Lp&&lp.length){const a=new Float32Array(24);lp.slice(0,6).forEach((q,i)=>a.set(q.slice(0,4),i*4));g.uniform4fv(U.Lp,a)}pinta();
  const lim=CIN.prog(this,'lim');U=vai(lim,T.l2);g.uniform1i(U.X,tx(1,T.l1.t));g.uniform2f(U.S,1/T.l1.w,0);pinta();U=vai(lim,T.l1);g.uniform1i(U.X,tx(1,T.l2.t));g.uniform2f(U.S,0,1/T.l1.h);pinta();
  U=vai(CIN.prog(this,'jun',n),T.j);g.uniform1i(U.C,tx(1,T.c));g.uniform1i(U.X,tx(2,T.l1.t));g.uniform2f(U.Px,1/T.l1.w,1/T.l1.h);g.uniform3fv(U.D,this.D9.map((v,i)=>v*[1.25,1.02,.72][i]*(.35+.65*dia)));g.uniform3fv(U.Cl,this.lcor||[1,.97,.88]);g.uniform3fv(U.So,this.nu9?[.88-.1*que,.95-.03*que,1.12+.08*que]:[.96,.97,1.03]);g.uniform1f(U.At,.92);CIN.neb(this,U,tx,{sky,noi,que,dia});pinta();
  if(n>1){U=vai(CIN.prog(this,'bri'),T.b1);g.uniform1i(U.X,tx(1,T.j.t));g.uniform2f(U.Px,1/T.w,1/T.h);g.uniform1f(U.Lm,!this.nu9?.93:noi>.5?.56:.86);pinta();const bo=CIN.prog(this,'bor'),B=(a,b,x,y)=>{U=vai(bo,b);g.uniform1i(U.X,tx(1,a.t));g.uniform2f(U.S,x/a.w,y/a.h);pinta()};B(T.b1,T.b2,1,0);B(T.b2,T.b1,0,1);B(T.b1,T.e1,1,0);B(T.e1,T.e2,1.3,0);B(T.e2,T.e1,0,1.3);B(T.e1,T.e2,2.4,0);B(T.e2,T.e1,0,2.4)}
  /* sol na tela */let sp=null;if(n>1&&this.nu9&&dia>.15){const w=f[0]*L[0]+f[1]*L[1]+f[2]*L[2];if(w>.08){const x=(r[0]*L[0]+r[1]*L[1]+r[2]*L[2])/w/(tf*as),y=(u[0]*L[0]+u[1]*L[1]+u[2]*L[2])/w/tf;if(Math.abs(x)<2.2&&Math.abs(y)<2.2)sp=[x*.5+.5,y*.5+.5,Math.min(1,(w-.08)*4)]}}
  if(sp){U=vai(CIN.prog(this,'rai'),T.ra);g.uniform2f(U.Sp,sp[0],sp[1]);g.uniform1f(U.As,as);pinta()}
  U=vai(CIN.prog(this,'fin'),null);g.uniform1i(U.X,tx(1,T.j.t));g.uniform1i(U.B1,tx(2,T.b1.t));g.uniform1i(U.B2,tx(3,T.e1.t));g.uniform1i(U.Ra,tx(4,T.ra.t));
  const pv=this.Pv,pe=this.Pe,pf=this.Pf,sal=!pv||Math.hypot(e[0]-pe[0],e[1]-pe[1],e[2]-pe[2])>Math.max(1.2,dt*75)||f[0]*pf[0]+f[1]*pf[1]+f[2]*pf[2]<.94,mb=!sal&&n>1&&CIN.bor?Math.min(1.1,.62*(1/60)/Math.max(dt,1/120))*(this.mbk??1):0;g.uniform1f(U.Mb,mb);g.uniformMatrix4fv(U.Pv,false,pv||this.V);this.Pv=this.V;this.Pe=e.slice?e.slice():[...e];this.Pf=f;
  g.uniform2f(U.Px,1/T.w,1/T.h);g.uniform1f(U.Fx,T.ms<2?1:0);g.uniform1f(U.Sh,Math.min(.22,Math.max(0,1-this.dens()/Math.min(devicePixelRatio||1,1.75))*.62));g.uniform1f(U.Bl,n>1?noi>.5?.8:.2+.1*que:0);g.uniform1f(U.Vg,.22+.12*noi);g.uniform1f(U.Gr,(this.fr||0)%61);g.uniform1f(U.Ct,.12);g.uniform1f(U.Ex,this.fs&&this.fs.cid?1.12+.22*noi:1.1-.04*noi+.16*(EST.chuva||0));g.uniform1f(U.St,1.07);g.uniform3fv(U.Rc,sp?this.D9.map((v,i)=>v*[1.5,1.15,.72][i]*sp[2]*(1+que)*.42):[0,0,0]);g.uniform3fv(U.Sb,this.nu9?[-.012-.006*que,.002,.02+.012*noi]:[0,0,.008]);g.uniform3fv(U.Al,this.nu9?[1.04+.05*que,1.,.95-.05*que]:[1.03,1,.96]);pinta();
  g.activeTexture(g.TEXTURE0);g.enable(g.DEPTH_TEST);g.enable(g.CULL_FACE);g.depthMask(true);this.cur=null;this.mode=9}}
/* bola nova: malha lisa, desenho feito no ponto. O chão claro também devolve cor para a roupa */
{const P=Eng.prototype,m0=P.mesh,n0=P.mesh2,b1=P.begin;P.mesh=function(o,m,c,em,gl,mt,pt,c2,kw){if(o===this.bolaV&&o)mt=9;const G=this.rg;if(this.cOn&&!this.sh&&G&&G.length<520&&!(em>.9)){const e=this.eye,x=m[12]-e[0],z=m[14]-e[2];if(x*x+z*z<1764)G.push([o,m,this.m29])}return m0.call(this,o,m,c,em,gl,mt,pt,c2,kw)};
 P.mesh2=function(o,A,H,B,y0,y1,c,mt,pt,c2,kw){this.m29=this.sh?null:[H,B,y0,y1];n0.call(this,o,A,H,B,y0,y1,c,mt,pt,c2,kw);this.m29=null};
 /* no celular o mapa de sombra é refeito um quadro sim, um não */
 P.sombraT=function(){const F=this.shF||[],G=this.rg,par=(typeof CELU!=='undefined'&&CELU||this.ci<3)&&this.MN&&this.sVe===(this.nu9?1:2)&&(this.sFr=(this.sFr||0)+1)&1;if(par&&(F.length||G&&G.length)){this.rg=null;this.sN=1;return}this.sVe=this.nu9?1:2;this.sN=0;if(F.length){this.rg=null;for(const f of F)this.sombraJ(f);this.sN=1}else this.sombraG()};
 P.sombraG=function(){const G=this.rg;this.rg=null;if(!G||!G.length)return;const g=this.g,u=this.P.u;this.sN=1;this.sombraJ(()=>{for(const[o,m,q]of G){if(q){g.uniformMatrix4fv(u.M2,false,q[1]);g.uniformMatrix4fv(u.M3,false,q[0]);g.uniform4f(u.Q,q[2],q[3],0,1)}this.set(o);g.uniformMatrix4fv(u.M,false,m);g.drawArrays(g.TRIANGLES,0,o.n);if(q)g.uniform4f(u.Q,0,1,0,0)}})};
 P.begin=function(...a){b1.apply(this,a);const u=this.P.u;if(u.Gb){this.g.useProgram(this.P.p);this.g.uniform3fv(u.Gb,a[4]&&a[4].nu?this.D9.map((v,i)=>v*[.09,.13,.05][i]):this.D9.map((v,i)=>v*[.08,.065,.05][i]));this.g.useProgram(this.S.p)}};
 const h0=P.hi;P.hi=function(){const H=h0.call(this);if(!this.bolaV&&this.g2){const o=[],N=28,Q=18,V=(i,j)=>{const t=i/N*6.28318,p=j/Q*3.14159,x=Math.sin(p)*Math.sin(t),y=Math.cos(p),z=Math.sin(p)*Math.cos(t),r=CIN.rb||.5;o.push(x*r,y*r,z*r,x,y,z,1,1,1,0)};for(let j=0;j<Q;j++)for(let i=0;i<N;i++){V(i,j);V(i,j+1);V(i+1,j+1);V(i,j);V(i+1,j+1);V(i+1,j)}H.ball0=H.ball;H.ball=this.bolaV=this.vbo(o)}return H}}
/* ---------- ruído feito por conta: uma textura que se repete, com grão, manchas e relevo ---------- */
CIN.ruido=E=>{if(E.NX)return E.NX;const n=256,g=E.g,r=rnd(91),cam=(c,s)=>{const G=[...Array(c*c)].map(()=>r()),o=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*c,v=y/n*c,i=u|0,j=v|0,a=u-i,b=v-j,p=a*a*(3-2*a),q=b*b*(3-2*b),A=(i,j)=>G[(j%c)*c+i%c];o[y*n+x]=(A(i,j)*(1-p)+A(i+1,j)*p)*(1-q)+(A(i,j+1)*(1-p)+A(i+1,j+1)*p)*q}return o},
 L=[8,16,32,64,128].map(c=>cam(c)),fb=L[0].map((v,i)=>v*.42+L[1][i]*.26+L[2][i]*.17+L[3][i]*.1+L[4][i]*.05),fi=L[4].map((v,i)=>v*.5+L[3][i]*.3+r()*.2),d=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,X=y*n+(x+1)%n,Y=((y+1)%n)*n+x,k=i*4;d[k]=fi[i]*255;d[k+1]=Math.max(0,Math.min(255,(fb[i]-.5)*1.9*255+127));d[k+2]=Math.max(0,Math.min(255,127+(fi[i]-fi[X])*340));d[k+3]=Math.max(0,Math.min(255,127+(fi[i]-fi[Y])*340))}
 const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,n,n,0,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
 const an=g.getExtension('EXT_texture_filter_anisotropic');if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,g.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));return E.NX=t};
/* ---------- gramado: lâmina, relevo, brilho rasteiro e tufos de verdade perto da câmera ---------- */
CIN.gra=E=>E.GP||(E.GP=CIN.pr(E.g,`#version 300 es
precision highp float;in vec2 t;in vec3 w;in float f;out vec4 o;uniform sampler2D X,N;uniform vec3 Y,F,L,A,D;uniform vec4 C;uniform vec2 G;uniform float H,Mo,T;
void main(){vec2 p=w.xz;float per=smoothstep(26.,5.,f),tu=0.;
 if(H>0.){/* tufo: cada camada guarda só a ponta das lâminas */vec2 q=p+vec2(sin(T*1.3+p.x*.9),cos(T*1.1+p.y))*.004*H;float b=texture(N,mat2(.8,.6,-.6,.8)*q*1.15).r*.6+texture(N,mat2(.5,-.866,.866,.5)*q*3.1).r*.4;if(b<.47+H*.15)discard;tu=.55+H*.5;}

 vec4 n1=texture(N,p*.031),n2=texture(N,p*.37+n1.gr*.05),n3=texture(N,mat2(.8,.6,-.6,.8)*p*.61),n4=texture(N,mat2(.5,-.866,.866,.5)*p*2.3);
 float la=n3.r*.55+n4.r*.45;
 if(H>0.)la=tu;
 vec3 b=texture(X,t).rgb;float br=smoothstep(.62,.8,min(b.r,min(b.g,b.b)));
 if(H>0.&&br>.5&&H>.55)discard;
 vec3 v=normalize(Y-w);vec3 n=normalize(vec3((n3.b-.5)*1.5*per+(n4.b-.5)*1.2*per+(n2.b-.5)*.5,1.,(n3.a-.5)*1.5*per+(n4.a-.5)*1.2*per+(n2.a-.5)*.5));
 /* a cor muda em manchas grandes, médias e em cada lâmina */
 float m=n1.g*.6+n2.g*.4;vec3 g=b*mix(vec3(.80,.86,.70),vec3(1.10,1.06,1.06),m);g=mix(g,vec3(dot(g,vec3(.5)))*vec3(1.05,.92,.45),smoothstep(.66,.9,n1.g*.5+n2.r*.55)*.22);
 g*=mix(1.,.5+1.0*la,.25+.75*per);g=mix(g,g*vec3(1.35,1.18,.62)+vec3(.015,.02,0.),smoothstep(.62,.95,n4.r)*.5*per);
 vec3 c=mix(g,b*(.98+.2*la),br);
 float nl=max(dot(n,L),0.),nv=max(v.y,0.);vec3 h=normalize(v+L);
 /* luz atravessa a grama quando o sol está na frente */float tr=pow(max(dot(-v,L),0.),3.)*(1.-br);
 vec3 k=c*(A*(.86+.14*n.y)*1.02+D*(nl*.72+.24)+D*tr*vec3(.5,.62,.12));
 k+=D*pow(max(dot(n,h),0.),22.)*.055*(.4+1.2*la)*(1.-br*.5)+A*vec3(.30,.40,.30)*pow(1.-nv,5.)*.42*(1.-br);
 if(Mo>0.){float r=smoothstep(.45,.75,n1.g*.5+n2.g*.5)*Mo;k=mix(k*(1.-.22*Mo),F,r*(.1+.5*pow(1.-nv,4.)));k+=D*pow(max(dot(normalize(vec3(n.x*.3,1.,n.z*.3)),h),0.),90.)*.5*r;}
 k*=mix(vec3(.88,.79,.80),vec3(1.),br);float l=dot(k,vec3(.3,.59,.11));k=max(mix(vec3(l),k,.93),0.);vec3 d=min(k,vec3(1.));k=mix(k,d*d*(3.-2.*d),.2);
 o=vec4(mix(k*C.rgb,F,clamp((f-G.x)/(G.y-G.x),0.,1.)),1.);}`,`#version 300 es
in vec3 p;uniform mat4 V,M;uniform float H;uniform vec4 Q;out vec2 t;out vec3 w;out float f;
void main(){vec3 q=p;vec4 a=M*vec4(p,1.);if(H>0.){a.xz=Q.xy+p.xz*Q.z*2.;a.y+=H*.05;}w=a.xyz;t=vec2(a.x/120.+.5,a.z/80.+.5);gl_Position=V*a;f=gl_Position.w;}`));
{const P=Eng.prototype,q0=P.quad;P.quad=function(t,p,s,o){if(!this.g2||this.leve||this.gErr||!ST||t!==ST.pt||s[0]!==120||s[1]!==80)return q0.call(this,t,p,s,o);let P1;try{P1=CIN.gra(this);CIN.ruido(this)}catch(e){console.warn('grama',e);this.gErr=1;return q0.call(this,t,p,s,o)}
  const g=this.g,u=P1.u,c=o&&o.col||[1,1,1,1],e=this.eye;g.useProgram(P1.p);g.disable(g.BLEND);g.depthMask(true);this.bind(this.geo.quad);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.NX);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u.X,0);g.uniform1i(u.N,1);g.uniformMatrix4fv(u.V,false,this.V);g.uniformMatrix4fv(u.M,false,M4.trs(p,[s[0],1,s[1]]));
  g.uniform3fv(u.Y,e);g.uniform3fv(u.F,this.sky);g.uniform3fv(u.L,this.sun);g.uniform3fv(u.A,this.A9||[.62,.66,.74]);g.uniform3fv(u.D,this.D9||[.62,.58,.5]);g.uniform4f(u.C,c[0],c[1],c[2],1);g.uniform2fv(u.G,this.fog);g.uniform1f(u.H,0);g.uniform1f(u.Mo,EST.chuva||0);g.uniform1f(u.T,(window.VCLK||performance.now()/1000)%600);g.drawArrays(g.TRIANGLES,0,6);
  /* tufos: só com a câmera baixa */if(this.cOn&&this.ci>2&&e[1]<4.2){const f=this.cam.to,dx=f[0]-e[0],dz=f[2]-e[2],l=Math.hypot(dx,dz)||1,R=7,cx=Math.max(-50,Math.min(50,e[0]+dx/l*R*.82)),cz=Math.max(-31,Math.min(31,e[2]+dz/l*R*.82));g.uniform4f(u.Q,cx,cz,R,0);for(let i=1;i<5;i++){g.uniform1f(u.H,i/4);g.drawArrays(g.TRIANGLES,0,6)}}
  this.mode=9;this.cur=null}}
/* ---------- partículas: poeira, grama arrancada, gotas, faíscas e o pó que brilha no sol ---------- */
const POEI={L:[],N:300,
 /* t: 0 poeira/fumaça, 1 lasca de grama ou folha, 2 gota, 3 faísca, 4 pó no ar */
 poe(t,x,y,z,o={}){if(POEI.L.length>=POEI.N)POEI.L.shift();const r=Math.random;POEI.L.push({t,x,y,z,vx:0,vy:0,vz:0,l:0,T:1,s:.1,s1:null,c:[1,1,1],a:1,g:0,k:0,q:r()*6.28,w:(r()-.5)*9,...o})},
 /* n lascas espirrando em volta, puxadas para a direção d */
 jato(t,n,x,y,z,dx,dz,f,o={}){for(let i=0;i<n;i++){const r=Math.random,a=r()*6.28,e=f*(.35+r()*.65);POEI.poe(t,x+(r()-.5)*.16,y+r()*.06,z+(r()-.5)*.16,{vx:dx*e+Math.sin(a)*e*.45,vy:e*(.35+r()*.5),vz:dz*e+Math.cos(a)*e*.45,T:.5+r()*.55,...(typeof o==='function'?o(r):o)})}},
 GR:[[.20,.44,.14],[.28,.54,.17],[.36,.60,.24],[.33,.25,.13]],
 grama:(n,x,z,dx,dz,f)=>{const m=EST.chuva>.4;POEI.jato(1,n,x,.05,z,dx,dz,f,r=>({s:.028+r()*.035,g:9.8,k:1.4,c:POEI.GR[r()*4|0],T:.6+r()*.6}));if(m)POEI.jato(2,n,x,.05,z,dx,dz,f*1.15,r=>({s:.012+r()*.014,g:9.8,k:.4,c:[.82,.9,.96],a:.75,T:.35+r()*.35}));else if(n>5)POEI.jato(0,2,x,.1,z,dx,dz,f*.3,r=>({s:.12,s1:.5+r()*.3,k:2.5,c:[.62,.62,.42],a:.2,T:.6+r()*.4}))},
 po:(n,x,y,z,dx,dz,f,c,s,a,T)=>POEI.jato(0,n,x,y,z,dx,dz,f,r=>({s:s*(.5+r()*.4),s1:s*(1.5+r()*1.3),k:1.7,c,a:a*(.6+r()*.5),T:T*(.6+r()*.7),g:-.5})),
 pr:E=>E.PP||(E.PP=CIN.pr(E.g,`#version 300 es
precision highp float;in vec2 q;in vec4 k;in vec2 e;in float f;out vec4 o;uniform sampler2D N;uniform vec3 F;uniform vec2 G;
void main(){float a=1.,r=length(q);vec3 c=k.rgb;if(e.x<.5){float n=texture(N,q*.11+e.y).g*.62+texture(N,q*.29-e.y).r*.38;a=smoothstep(1.,.15,r+(.5-n)*1.1);c*=.72+.45*n+.16*q.y;}else if(e.x<1.5){a=step(abs(q.x),(1.-q.y*q.y)*.55);c*=.8+.35*q.y;}else if(e.x<2.5)a=smoothstep(1.,.3,r);else if(e.x<3.5)a=smoothstep(1.,.0,r);else if(e.x<4.5)a=pow(max(0.,1.-r),1.6);else{float n=texture(N,q*.13+e.y*3.).g*.6+texture(N,q*.31-e.y*5.).r*.4;a=smoothstep(1.,.1,r+(.5-n)*1.3);c*=.55+1.1*a*n;}
 a*=k.a;if(a<.004)discard;o=vec4(e.x>2.5?c:mix(c,F,clamp((f-G.x)/(G.y-G.x),0.,1.)*.8),a);}`,`#version 300 es
in vec3 p,n;in vec4 c;uniform mat4 V;out vec2 q;out vec4 k;out vec2 e;out float f;void main(){q=n.xy;float t=floor(n.z+.001);e=vec2(t,fract(n.z));k=c;gl_Position=V*vec4(p,1.);f=gl_Position.w;}`)),
 anda(d){const L=POEI.L;for(let i=L.length-1;i>=0;i--){const p=L[i];p.l+=d;if(p.l>=p.T){L.splice(i,1);continue}const k=Math.exp(-p.k*d);p.vx*=k;p.vz*=k;p.vy=p.vy*k-p.g*d;p.x+=p.vx*d;p.y+=p.vy*d;p.z+=p.vz*d;p.q+=p.w*d;if(p.g>0&&p.y<.03){p.y=.03;p.vx*=.3;p.vz*=.3;p.vy=0;p.w=0;if(p.t===2)p.l=p.T}}},
 desenha(E,d){POEI.anda(d);const e=E.eye,to=E.cam.to,que=E.nu9?Math.max(0,Math.min(1,(E.sky[0]-E.sky[2])*2.4)):0,dia=Math.min(1,Math.max(0,(E.sky[1]-.12)*3)),mo=E.nu9&&E.ci>2&&dia>.4?26+34*que|0:0,L=POEI.L;if(!L.length&&!mo)return;CIN.ruido(E);
  let f=[to[0]-e[0],to[1]-e[1],to[2]-e[2]],l=Math.hypot(...f);f=f.map(v=>v/l);const rl=Math.hypot(f[0],f[2])||1e-4,R=[-f[2]/rl,0,f[0]/rl],U=[R[1]*f[2]-R[2]*f[1],R[2]*f[0]-R[0]*f[2],R[0]*f[1]-R[1]*f[0]],B=POEI.b||(POEI.b=new Float32Array((POEI.N+70)*60)),A=E.A9,D=E.D9,li=[0,1,2].map(i=>Math.min(1.15,A[i]+D[i]*.55));let n=0;
  const pinta=(x,y,z,ax,ay,az,bx,by,bz,t,c,a)=>{for(let i=0;i<6;i++){const u=i===1||i===2||i===4?1:-1,v=i===2||i>3?1:-1;B[n]=x+ax*u+bx*v;B[n+1]=y+ay*u+by*v;B[n+2]=z+az*u+bz*v;B[n+3]=u;B[n+4]=v;B[n+5]=t;B[n+6]=c[0];B[n+7]=c[1];B[n+8]=c[2];B[n+9]=a;n+=10}};
  if(L.some(p=>p.t===0))L.sort((a,b)=>(b.x-a.x)*f[0]+(b.y-a.y)*f[1]+(b.z-a.z)*f[2]);
  for(const p of L){const h=p.l/p.T,s=p.s1?p.s+(p.s1-p.s)*Math.sqrt(h):p.s,a=p.a*Math.min(1,h*9)*(p.t===1?Math.min(1,(1-h)*4):1-h),c=p.t===5?CHA.cor(p,h):p.t===3?p.c:p.c.map((v,i)=>v*li[i]),C=Math.cos(p.q),S=Math.sin(p.q);if(p.t===2){const v=Math.hypot(p.vx,p.vy,p.vz)||1,k=s*(1+v*.55);pinta(p.x,p.y,p.z,R[0]*s,0,R[2]*s,p.vx/v*k,p.vy/v*k,p.vz/v*k,2.1,c,a)}else if(p.t===1){const z=Math.sin(p.q*1.7);pinta(p.x,p.y,p.z,(R[0]*C+U[0]*S)*s*.55,(U[1]*S)*s*.55,(R[2]*C+U[2]*S)*s*.55,(U[0]*C-R[0]*S)*s+f[0]*z*s,(U[1]*C)*s+z*s*.4,(U[2]*C-R[2]*S)*s+f[2]*z*s,1.1,c,a)}else pinta(p.x,p.y,p.z,(R[0]*C+U[0]*S)*s,U[1]*S*s,(R[2]*C+U[2]*S)*s,(U[0]*C-R[0]*S)*s,U[1]*C*s,(U[2]*C-R[2]*S)*s,p.t+(p.w+4.6)/9.4*.9,c,a)}
  if(mo){const T=(window.VCLK||performance.now()/1000),fr=.35+.65*Math.max(0,f[0]*E.sun[0]+f[1]*E.sun[1]+f[2]*E.sun[2]),X=11,m=(v,o)=>((v-o)%X+X)%X-X/2+o;for(let i=0;i<mo;i++){const a=i*7.31,x=m(a*3.1+T*.16+Math.sin(T*.4+a)*.3,e[0]+f[0]*5),y=m(a*1.7+Math.sin(T*.3+a*2)*.5,e[1]),z=m(a*5.3+Math.cos(T*.35+a)*.35,e[2]+f[2]*5),q=Math.hypot(x-e[0],y-e[1],z-e[2]);if(y<.05||q<.9)continue;const s=.006+.006*(i%5)/5,k=(.25+.5*Math.sin(T*1.4+a*3)**2)*fr*(.35+.65*que);pinta(x,y,z,R[0]*s,0,R[2]*s,U[0]*s,U[1]*s,U[2]*s,4.1,D.map((v,j)=>v*[1.25,1.05,.8][j]),k)}}
  if(!n)return;const g=E.g,P=POEI.pr(E);if(!E.PB)E.PB=g.createBuffer();g.bindVertexArray(null);g.useProgram(P.p);g.uniformMatrix4fv(P.u.V,false,E.V);g.uniform3fv(P.u.F,E.sky);g.uniform2fv(P.u.G,E.fog);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,E.NX);g.activeTexture(g.TEXTURE0);g.uniform1i(P.u.N,1);
  g.bindBuffer(g.ARRAY_BUFFER,E.PB);g.bufferData(g.ARRAY_BUFFER,B.subarray(0,n),g.DYNAMIC_DRAW);[3,3,4].forEach((c,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,c,g.FLOAT,false,40,[0,12,24][i])});g.enable(g.BLEND);g.depthMask(false);g.disable(g.CULL_FACE);g.drawArrays(g.TRIANGLES,0,n/10);g.enable(g.CULL_FACE);g.disable(g.BLEND);g.depthMask(true);E.cur=null;E.mode=9},
 /* partida: olha o que aconteceu e solta grama, terra ou água */
 jogo(s,d){if(MV.pause||MV.replaying&&MV.replaying())return;const b=s.b,o=POEI.u&&POEI.u.s===s?POEI.u:null,vx=b.vx||0,vy=b.vy||0,vz=b.vz||0,e=V.E.eye;let ax=vx,az=vz;if(o){ax=(b.x-o.x)/Math.max(d,.004);az=(b.z-o.z)/Math.max(d,.004);const v=Math.hypot(ax,az),v0=o.v,l=v||1;if(v<60){if(v-v0>8.5&&b.y<.7&&!b.o)POEI.grama(Math.min(16,5+v*.35|0),b.x,b.z,ax/l,az/l,1.6+v*.055);else if(o.dy<-2.4&&(b.y-o.y)/Math.max(d,.004)>-.4&&b.y<.45&&v>3)POEI.grama(5,b.x,b.z,ax/l*.6,az/l*.6,1.5)}}
  for(const p of s.P){if(p.off)continue;const dx=p.x-e[0],dz=p.z-e[2];if(dx*dx+dz*dz>1500)continue;if(p.sl>0||p.dive&&p.gp&&p.gp[0]<.5){p._c=(p._c||0)+d;if(p._c>.045){p._c=0;const q=Math.sin(p.ry),w=Math.cos(p.ry);POEI.grama(4,p.x+q*.5,p.z+w*.5,q*.5,w*.5,2.2)}}else if(p.v>5.2){const h=Math.sin(p.ph),k=p._h||0;if(h*k<0&&Math.random()<.5)POEI.grama(EST.chuva>.4?3:2,p.x,p.z,-Math.sin(p.ry)*.6,-Math.cos(p.ry)*.6,1.1+p.v*.09);p._h=h}}
  POEI.u={s,x:b.x,y:b.y,z:b.z,v:Math.min(60,Math.hypot(ax,az)),dy:o?(b.y-o.y)/Math.max(d,.004):0}},
 /* rua: poeira da areia e da grama, fumaça do pneu, passos na praia e folha caindo */
 rua(d){const v=Math.abs(W.v||0),ar=W.z>186&&W.z<252,q=Math.sin(W.ry),w=Math.cos(W.ry),r=Math.random,m=(W.ch||0)>.4;POEI.c=(POEI.c||0)+d;if(W.fly||W.tb>0)return;
  if(W.inCar){if(POEI.c>.035&&v>4){POEI.c=0;const de=W.hb||Math.abs(W.slp||0)>.16;for(const s of[-1,1]){const x=W.x-q*1.5+w*s*.8,z=W.z-w*1.5-q*s*.8;if(ar)POEI.po(1,x,.25,z,-q*.5,-w*.5,1+v*.05,[.86,.74,.52],.4+v*.012,.5,1.3);else if(de&&v>6)POEI.po(1,x,.3,z,-q*.3,-w*.3,.9,[.86,.86,.88],.5,.5,1.5);else if(m&&v>8)POEI.jato(2,3,x,.12,z,-q*.7,-w*.7,2+v*.06,k=>({s:.012+k()*.016,g:9.8,k:.5,c:[.8,.87,.93],a:.6,T:.3+k()*.3}))}}}
  else if(v>1.2&&!(W.py>0)){const p=Math.sin(POEI.f=(POEI.f||0)+d*v*1.9);if(p*(POEI.p0||1)<0&&(ar||m)){ar?(POEI.po(v>4?3:1,W.x,.28,W.z,-q*.5,-w*.5,.5+v*.12,[.86,.74,.52],.16,.42,.7),POEI.jato(1,v>4?5:2,W.x,.26,W.z,-q*.6,-w*.6,.9+v*.12,k=>({s:.014+k()*.012,g:9.8,k:.5,c:[.86,.74,.5],T:.4+k()*.3}))):POEI.jato(2,5,W.x,.05,W.z,0,0,1.3,k=>({s:.01+k()*.01,g:9.8,c:[.8,.87,.93],a:.6,T:.3+k()*.2}))}POEI.p0=p}
  if(!m&&W.z<186&&r()<d*1.1){const e=V.E.eye,a=W.yaw+(r()-.5)*1.6,k=5+r()*14;POEI.poe(1,e[0]+Math.sin(a)*k,3.5+r()*3,e[2]+Math.cos(a)*k,{vx:.5+r()*.5,vy:-.5,vz:(r()-.5)*.6,g:.35,k:.8,s:.05+r()*.035,c:[[.36,.5,.16],[.6,.5,.15],[.55,.33,.12]][r()*3|0],T:5+r()*3,w:(r()-.5)*5})}}};
{const P=Eng.prototype,f0=P.fim;P.fim=function(dt){if(this.cOn){try{const F=this.fs;if(F&&dt<.2){if(F.cid)POEI.rua(dt);else if(window.LV0?.()||typeof LV!=='undefined'&&LV&&LV.s&&F.o===(ST&&ST.b)&&!MV.flat)POEI.jogo(LV.s,dt)}else if(POEI.L.length)POEI.L.length=0;POEI.desenha(this,dt)}catch(e){if(!POEI.er){POEI.er=1;console.warn('particulas',e)}}}/* se a placa do aparelho recusar qualquer etapa, o jogo volta sozinho para a imagem simples */const on=this.cOn;try{f0.call(this,dt);if(on&&(this.nf9=(this.nf9||0)+1)<4){let e=this.g.getError();if(e&&e!==37442){while(this.g.getError());throw Error('placa '+e)}}}catch(e){console.warn('cinema',e);this.cErr=1;this.cOn=0;const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,null);g.activeTexture(g.TEXTURE0);g.enable(g.DEPTH_TEST);g.enable(g.CULL_FACE);g.depthMask(true);g.disable(g.BLEND);this.cur=null;this.mode=9}};
 /* chuva da cidade: riscos finos e pingos no chão, iguais aos do estádio */
 const c0=chuva;chuva=function(t){const E=V.E,k=W.ch||0;if(!E.cOn)return c0(t);if(k<.06||!W.ce)return;EST.t=t;const q=E.cam.to,e=E.eye,dx=q[0]-e[0],dz=q[2]-e[2],l=Math.hypot(dx,dz)||1;EST.part(E,EST.chuvaM(E),.6*k,[dx/l*9,0,dz/l*9])}}

/* quanto de neblina em cada hora: madrugada e fim de tarde têm mais, meio-dia quase nada */
CIN.neb=(E,U,tx,{sky,noi,que,dia})=>{const g=E.g;if(!U.Ne)return;const cid=E.nu9&&E.fs&&E.fs.cid,h=cid&&typeof Lf==='function'&&G&&G.life?Lf().hour:16,ma=Math.max(0,1-Math.abs(h-6.6)/2.6),ch=cid?W.ch||0:EST.chuva||0,D=E.D9,k=!E.nu9||E.ci<2?0:cid?.0010+.0070*ma+.0019*que+.0018*noi+.0046*ch:.0004+.0009*que+.0006*noi+.0022*ch;
 g.uniform4f(U.Ne,k,cid?.085:.06,.9,cid?230:160);if(!k)return;CIN.ruido(E);g.uniform1i(U.Nn,tx(3,E.NX));g.uniform1f(U.Tn,(window.VCLK||performance.now()/1000)%900);g.uniform3fv(U.Ls,E.sun);const u=E.Uc||[...sky,1];g.uniform3fv(U.Nc,sky.map((v,i)=>v*.86+u[i]*.14+(noi>.5?.012:0)));g.uniform3fv(U.Ns,D.map((v,i)=>v*[1.1,.82,.5][i]*dia))};

/* imagem simples (modo leve) com bordas suaves: desenha numa tela de quatro amostras e copia */
CIN.prende=E=>{const g=E.g;if(E.sAA===undefined){E.sAA=(g.getContextAttributes()||{}).antialias?1:0;if(E.sAA)return}const c=E.cv,d=E.dens(),A=E.tam(),w=Math.max(1,A.w*d|0),h=Math.max(1,A.h*d|0);let T=E.LT;
 if(!T||T.w!==w||T.h!==h){if(T){g.deleteTexture(T.t);g.deleteFramebuffer(T.r);g.deleteFramebuffer(T.m);g.deleteRenderbuffer(T.a);g.deleteRenderbuffer(T.b)}T=E.LT={w,h,t:g.createTexture(),r:g.createFramebuffer(),m:g.createFramebuffer(),a:g.createRenderbuffer(),b:g.createRenderbuffer()};
  g.bindTexture(g.TEXTURE_2D,T.t);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,w,h);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);
  g.bindFramebuffer(g.FRAMEBUFFER,T.r);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,T.t,0);g.bindRenderbuffer(g.RENDERBUFFER,T.a);g.renderbufferStorageMultisample(g.RENDERBUFFER,4,g.RGBA8,w,h);g.bindRenderbuffer(g.RENDERBUFFER,T.b);g.renderbufferStorageMultisample(g.RENDERBUFFER,4,g.DEPTH24_STENCIL8,w,h);g.bindFramebuffer(g.FRAMEBUFFER,T.m);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,T.a);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_STENCIL_ATTACHMENT,g.RENDERBUFFER,T.b);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE){E.LT=null;throw Error('suave')}}
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}g.bindFramebuffer(g.FRAMEBUFFER,T.m);E.lOn=1};
CIN.solta=E=>{const g=E.g,T=E.LT;E.lOn=0;g.bindFramebuffer(g.READ_FRAMEBUFFER,T.m);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,T.r);g.blitFramebuffer(0,0,T.w,T.h,0,0,T.w,T.h,g.COLOR_BUFFER_BIT,g.NEAREST);g.invalidateFramebuffer(g.READ_FRAMEBUFFER,[g.COLOR_ATTACHMENT0,g.DEPTH_STENCIL_ATTACHMENT]);
 const P=E.LC||(E.LC=CIN.pr(g,CIN.H+'uniform sampler2D X;void main(){o=vec4(textureLod(X,u,0.).rgb,1.);}'));g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,T.w,T.h);g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.disable(g.BLEND);g.depthMask(false);g.useProgram(P.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,T.t);g.uniform1i(P.u.X,0);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.DEPTH_TEST);g.enable(g.CULL_FACE);g.depthMask(true);E.cur=null;E.mode=9};
/* prepara antes o que só apareceria no meio do jogo: montar programa na hora trava a imagem */
CIN.aquece=E=>{if(!E.cOn&&!E.CR||!E.CR||!E.CR.t||E.aq===99||E.ci<2)return;const q=E.aqL||(E.aqL=[['rai',''],['luz',2],['jun',2],['luz',3],['jun',3],['bri',''],['bor',''],['lim',''],0,1,2]);if((E.aqN=(E.aqN||0)+1)%9)return;const k=q.shift();if(k===undefined){E.aq=99;return}const g=E.g;
 try{if(k===0)CIN.ruido(E);else if(k===1)CIN.gra(E);else if(k===2)POEI.pr(E);else{const P=CIN.prog(E,k[0],k[1]);g.bindFramebuffer(g.FRAMEBUFFER,(k[0]==='jun'?E.CR.t.j:k[0]==='luz'||k[0]==='lim'?E.CR.t.l1:E.CR.t.ra).f);g.viewport(0,0,1,1);g.useProgram(P.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,E.NX||E.NT);let i=9;for(const n in P.u)if(/^(X|Z|C|SN|SF|Nn|B1|B2|Ra)$/.test(n)){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,/Z|SN|SF/.test(n)?E.CR.n.t:E.NT);g.uniform1i(P.u[n],i++)}g.activeTexture(g.TEXTURE0);g.disable(g.DEPTH_TEST);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.DEPTH_TEST);g.bindFramebuffer(g.FRAMEBUFFER,null)}}catch(e){}E.cur=null;E.mode=9};
