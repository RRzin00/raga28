/* Mini motor WebGL: formas simples, lotes estáticos, texturas de canvas e luz do dia. */
/* matrizes reaproveitadas dentro do quadro: sem isso o navegador para de vez em quando para recolher lixo, e o jogo engasga */
const M4P={L:null,i:0,on:0,f:0,novo(){if(!M4P.on)return new Float32Array(16);if(window.M4DBG){const o=new Float32Array(16);o._q=M4P.f;return o}let L=M4P.L;if(!L){const b=new Float32Array(16384*16);L=M4P.L=[];for(let i=0;i<16384;i++)L.push(b.subarray(i*16,i*16+16))}const o=L[M4P.i];M4P.i=M4P.i+1&16383;return o}};
const M4={
 mul(a,b){const o=M4P.novo();for(let k=0;k<16;k+=4){const x=b[k],y=b[k+1],z=b[k+2],w=b[k+3];o[k]=a[0]*x+a[4]*y+a[8]*z+a[12]*w;o[k+1]=a[1]*x+a[5]*y+a[9]*z+a[13]*w;o[k+2]=a[2]*x+a[6]*y+a[10]*z+a[14]*w;o[k+3]=a[3]*x+a[7]*y+a[11]*z+a[15]*w}return o},
 persp(f,as,n,z){const t=1/Math.tan(f/2),o=new Float32Array(16);o[0]=t/as;o[5]=t;o[10]=(z+n)/(n-z);o[11]=-1;o[14]=2*z*n/(n-z);return o},
 look(e,t){let zx=e[0]-t[0],zy=e[1]-t[1],zz=e[2]-t[2],l=Math.hypot(zx,zy,zz)||1;zx/=l;zy/=l;zz/=l;let xx=zz,xz=-zx;l=Math.hypot(xx,xz)||1;xx/=l;xz/=l;const yx=zy*xz,yy=zz*xx-zx*xz,yz=-zy*xx;
  return new Float32Array([xx,yx,zx,0,0,yy,zy,0,xz,yz,zz,0,-(xx*e[0]+xz*e[2]),-(yx*e[0]+yy*e[1]+yz*e[2]),-(zx*e[0]+zy*e[1]+zz*e[2]),1])},
 /* posição, escala, giro Y, giro X, giro Z e deslocamento do pivô em Y */
 trs(p,s,ry=0,rx=0,rz=0,py=0){const cy=Math.cos(ry),sy=Math.sin(ry),cx=Math.cos(rx),sx=Math.sin(rx),cz=Math.cos(rz),sz=Math.sin(rz);
  const a=cy*cz+sy*sx*sz,b=cx*sz,c=-sy*cz+cy*sx*sz,d=-cy*sz+sy*sx*cz,e=cx*cz,f=sy*sz+cy*sx*cz,g=sy*cx,h=-sx,i=cy*cx;
  const o=M4P.novo(),X=s[0],Y=s[1],Z=s[2];o[0]=a*X;o[1]=b*X;o[2]=c*X;o[3]=0;o[4]=d*Y;o[5]=e*Y;o[6]=f*Y;o[7]=0;o[8]=g*Z;o[9]=h*Z;o[10]=i*Z;o[11]=0;o[12]=p[0]+d*py;o[13]=p[1]+e*py;o[14]=p[2]+f*py;o[15]=1;return o}
};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
/* WebGL 2: os programas foram escritos no formato antigo; aqui eles são traduzidos na hora de compilar */
const gl3=g=>{const s0=g.shaderSource.bind(g);g.shaderSource=(o,t)=>{if(!/^\s*#version/.test(t)){const v=g.getShaderParameter(o,g.SHADER_TYPE)===g.VERTEX_SHADER;t=t.replace(/#extension[^\n]*\n/g,'').replace(/\battribute\b/g,'in').replace(/\bvarying\b/g,v?'out':'in').replace(/\btexture2D\b/g,'texture');if(!v)t='out highp vec4 fragCor;\n'+t.replace(/\bgl_FragColor\b/g,'fragCor');t='#version 300 es\n'+t}s0(o,t)}};
/* cor do ar na direção d: a mesma conta do céu, para o que está longe sumir dentro dele. Uc.w = 1 quando há céu de verdade */
/* ruído por textura: uma leitura no lugar de quatro ou oito contas por ponto. O desenho é o mesmo, a placa de vídeo trabalha bem menos */
const RUI2='uniform mediump sampler2D Nt;float NOME(vec2 p){vec2 i=floor(p),u=p-i;u=u*u*(3.-2.*u);return textureLod(Nt,(i+u+.5)*.00390625,0.).g;}\n',
 RUI3='uniform mediump sampler2D Nt;float n3(vec3 p){vec3 i=floor(p),u=p-i;u=u*u*(3.-2.*u);vec2 g=textureLod(Nt,(mod(i.xy+vec2(37.,239.)*i.z,256.)+u.xy+.5)*.00390625,0.).gr;return mix(g.x,g.y,u.z);}\n';
const CEUF=`uniform vec4 Uc;vec3 ceuF(vec3 d){if(Uc.w<.5)return F;float y=max(d.y,0.),s=max(dot(d,L),0.),s4=s*s*s*s,dia=smoothstep(.12,.5,max(F.b,F.r*.8));vec3 c=mix(F,Uc.rgb,pow(clamp(y*1.7,0.,1.),.55));
 float az=max(dot(d.xz,L.xz)*inversesqrt(max(dot(d.xz,d.xz)*dot(L.xz,L.xz),1e-8)),0.);return c+D*dia*(az*az*az*exp(-y*4.5)*(1.-L.y)*vec3(.42,.2,.05)+s4*.07+s4*s4*s4*s4*.2);}
`;
class Eng{
 constructor(cv){
  this.cv=cv;const at={antialias:!!window.SEMCINE,stencil:true,alpha:false,powerPreference:'high-performance'};let g=window.SEMCINE?null:cv.getContext('webgl2',at);if(g){this.g2=1;gl3(g)}else g=cv.getContext('webgl',at);this.g=g;if(!g)throw Error('sem WebGL');
  /* só fala com a placa de vídeo quando o valor muda: no celular cada recado custa tempo */
  {const u4=g.uniform4f.bind(g),u3=g.uniform3f.bind(g),u2=g.uniform2f.bind(g),u1=g.uniform1f.bind(g),i1=g.uniform1i.bind(g),v4=g.uniform4fv.bind(g),v3=g.uniform3fv.bind(g),v2=g.uniform2fv.bind(g),up=g.useProgram.bind(g),dm=g.depthMask.bind(g),en=g.enable.bind(g),di=g.disable.bind(g),ff=g.frontFace.bind(g),at0=g.activeTexture.bind(g),um=g.uniformMatrix4fv.bind(g);let P=null,D=null,F=null,A=null;const S={};
   g.uniform4f=(l,a,b,c,d)=>{if(!l||l.a===a&&l.b===b&&l.c===c&&l.d===d)return;l.a=a;l.b=b;l.c=c;l.d=d;u4(l,a,b,c,d)};g.uniform3f=(l,a,b,c)=>{if(!l||l.a===a&&l.b===b&&l.c===c)return;l.a=a;l.b=b;l.c=c;u3(l,a,b,c)};g.uniform2f=(l,a,b)=>{if(!l||l.a===a&&l.b===b)return;l.a=a;l.b=b;u2(l,a,b)};g.uniform1f=(l,a)=>{if(!l||l.a===a)return;l.a=a;u1(l,a)};g.uniform1i=(l,a)=>{if(!l||l.a===a)return;l.a=a;i1(l,a)};
   g.uniform4fv=(l,v)=>{if(!l)return;if(v.length!==4){v4(l,v);return}g.uniform4f(l,v[0],v[1],v[2],v[3])};g.uniform3fv=(l,v)=>{if(!l)return;if(v.length!==3){v3(l,v);return}g.uniform3f(l,v[0],v[1],v[2])};g.uniform2fv=(l,v)=>{if(!l)return;if(v.length!==2){v2(l,v);return}g.uniform2f(l,v[0],v[1])};
   g.uniformMatrix4fv=(l,t,m)=>{if(!l)return;if(window.M4DBG&&m._q!==undefined&&M4P.f-m._q>1)console.warn('matriz velha',new Error().stack);um(l,t,m)};
   g.useProgram=p=>{if(P===p)return;P=p;up(p)};g.depthMask=v=>{if(D===v)return;D=v;dm(v)};g.enable=k=>{if(S[k]===1)return;S[k]=1;en(k)};g.disable=k=>{if(S[k]===0)return;S[k]=0;di(k)};g.frontFace=v=>{if(F===v)return;F=v;ff(v)};g.activeTexture=v=>{if(A===v)return;A=v;at0(v)}}
  if(this.g2){/* quadro de sorteio 256x256: o vermelho é o verde deslocado, para virar ruído em três dimensões */const r=rnd(77),n=256,v=new Uint8Array(n*n),d=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++)v[i]=r()*256;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(y*n+x)*4;d[k+1]=v[y*n+x];d[k]=v[((y+239)%n)*n+(x+37)%n];d[k+2]=v[((y+91)%n)*n+(x+17)%n];d[k+3]=255}const t=g.createTexture();g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,n,n,0,g.RGBA,g.UNSIGNED_BYTE,d);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.activeTexture(g.TEXTURE0);this.NT=t}
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o};
  const pr=(v,f)=>{const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,v));g.attachShader(p,sh(g.FRAGMENT_SHADER,f));['p','n','c'].forEach((a,i)=>g.bindAttribLocation(p,i,a));g.linkProgram(p);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}if(u.Nt){g.useProgram(p);g.uniform1i(u.Nt,7)}return{p,u}};
  this.pr=pr;if(this.g2)this.S=pr(`attribute vec3 p,n;attribute vec4 c;uniform mat4 V,M;uniform vec3 S;uniform vec4 C;uniform vec2 Z;varying vec3 Nn,Wp,Ob;varying vec4 kk;varying float f;
   void main(){vec4 w=M*vec4(p,1.);if(c.a<-.5)w.y+=max(sin(Z.x+w.x*2.7+w.z*3.9),0.)*Z.y;Nn=(M*vec4(n/(S*S),0.)).xyz;Wp=w.xyz;Ob=p*S;kk=vec4(c.rgb*C.rgb,clamp(c.a+C.a,0.,max(1.,C.a)));gl_Position=V*w;f=gl_Position.w;}`,
   `precision highp float;varying vec3 Nn,Wp,Ob;varying vec4 kk;varying float f;uniform vec3 F,L,A,D,Y;uniform vec2 G;uniform float Q;
`+CEUF+`float h3(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
`+RUI3+`vec3 cor(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.1),0.);vec3 d=min(c,vec3(1.));return mix(c,d*d*(3.-2.*d),.2)+max(c-1.,0.)*.85;}
void main(){vec3 N=normalize(Nn),v=normalize(Y-Wp),b=kk.rgb,q=Ob;float e=min(kk.a,1.),hd=max(kk.a-1.,0.),pt=smoothstep(38.,9.,f)*(1.-e);
 float g=0.,a=n3(q*.9+3.);if(pt>.01){a=a*.6+.4*n3(q*3.7);g=n3(q*21.)*.6+n3(q*47.)*.4;vec3 sx=dFdx(Wp),sy=dFdy(Wp),r1=cross(sy,N),r2=cross(N,sx);float de=dot(sx,r1),h=(g*.0011+a*.003)*pt*(1.-.5*smoothstep(.6,.9,min(b.r,min(b.g,b.b))));vec3 gr=sign(de)*(dFdx(h)*r1+dFdy(h)*r2);N=normalize(abs(de)*N-gr);}
 float ver=step(.85,N.y)*smoothstep(1.2,1.55,b.g/max(max(b.r,b.b),.01))*(1.-e);if(ver>.01){float l1=n3(vec3(q.xz*7.,1.))*.5+n3(vec3(q.xz*vec2(38.,31.),4.))*.5*smoothstep(26.,6.,f)+.25*smoothstep(6.,26.,f),l2=n3(vec3(q.xz*.31,7.))*.6+n3(vec3(q.xz*1.3,2.))*.4;b=mix(b,b*vec3(.86,.80,.78)*(.58+.62*l1)*mix(vec3(.86,.9,.78),vec3(1.12,1.04,1.02),l2),ver);}
 b*=mix(1.,.93+.09*a+.055*(g-.5)*pt,1.-e);float ro=.55+.35*a,d=max(dot(N,L),0.),nv=max(dot(N,v),0.);vec3 h=normalize(v+L);
 vec3 am=A*(.72+.28*N.y)+vec3(.05,.035,.015)*max(-N.y,0.)*D;float sp=pow(max(dot(N,h),0.),mix(60.,9.,ro))*(.24-.2*ro)*step(0.,dot(N,L));
 vec3 k=mix(b*(am+D*d)+D*sp+A*pow(1.-nv,4.)*.1*(1.-ro)*(.5+.5*N.y),b*1.15,e);
 {float at=max(dot(-v,L),0.);at*=at*at;k+=(1.-e)*D*pow(1.-nv,3.)*smoothstep(-.35,.6,dot(N,L))*(.07+.9*at)*(b*.7+.3);}
 if(Q>0.)k+=Q*(D*pow(max(dot(N,h),0.),38.)*1.6+A*pow(1.-nv,3.)*.55*(.5+.5*N.y));k=cor(k)+b*hd;gl_FragColor=vec4(mix(k,ceuF(-v),clamp((f-G.x)/(G.y-G.x),0.,1.)*(1.-.6*min(hd,1.))),1.);}`);else this.S=pr(`attribute vec3 p,n;attribute vec4 c;uniform mat4 V,M;uniform vec3 S;uniform vec4 C;uniform vec3 L,A,D;uniform vec2 Z;uniform float Q;uniform vec3 Y;varying vec3 k;varying float f;
   void main(){vec4 w=M*vec4(p,1.);if(c.a<-.5)w.y+=max(sin(Z.x+w.x*2.7+w.z*3.9),0.)*Z.y;vec3 N=normalize((M*vec4(n/(S*S),0.)).xyz);float d=max(dot(N,L),0.);vec3 b=c.rgb*C.rgb;float e=clamp(c.a+C.a,0.,1.);k=mix(b*(A*(.72+.28*N.y)+D*d),b*1.15,e);if(Q>0.){vec3 v=normalize(Y-w.xyz),h=normalize(v+L);k+=Q*(D*pow(max(dot(N,h),0.),38.)*1.6+A*pow(1.-max(dot(N,v),0.),3.)*.55*(.5+.5*N.y));}gl_Position=V*w;f=gl_Position.w;}`,
   `precision mediump float;varying vec3 k;varying float f;uniform vec3 F;uniform vec2 G;vec3 cor(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.1),0.);vec3 d=min(c,vec3(1.));return mix(c,d*d*(3.-2.*d),.2)+max(c-1.,0.)*.5;}void main(){gl_FragColor=vec4(mix(cor(k),F,clamp((f-G.x)/(G.y-G.x),0.,1.)),1.);}`);
  this.T=pr(`attribute vec3 p,n;attribute vec4 c;uniform mat4 V,M;varying vec2 t;varying float f;void main(){t=vec2(p.x+.5,.5-p.z);t.y=1.-t.y;gl_Position=V*M*vec4(p,1.);f=gl_Position.w;}`,
   `precision mediump float;varying vec2 t;varying float f;uniform sampler2D X;uniform vec4 C;uniform vec3 F;uniform vec2 G;void main(){vec4 q=texture2D(X,t);gl_FragColor=vec4(mix(q.rgb*C.rgb,F,clamp((f-G.x)/(G.y-G.x),0.,1.)),q.a*C.a);}`);
  /* luz por pixel para pessoas, bola e veículos. K: material, estampa, brilho */
  this.P=pr(this.vP=`attribute vec3 p,n;attribute vec4 c;uniform mat4 V,M,M2,M3;uniform vec4 Q;uniform vec3 Y;varying vec3 N,W,O;varying vec4 c0;varying float f;void main(){vec4 q=vec4(p,1.),h=vec4(n,0.),w=M*q,m=M*h;if(Q.w>.5){float b=(1.-smoothstep(Q.x,Q.y,p.y))*2.;vec4 w3=M3*q,m3=M3*h;if(b<1.){w=mix(w,w3,b);m=mix(m,m3,b);}else{w=mix(w3,M2*q,b-1.);m=mix(m3,M2*h,b-1.);}}N=m.xyz;W=Y-w.xyz;O=p;c0=c;gl_Position=V*w;f=gl_Position.w;}`,
   this.fP=(this.g2?'#define FAC\n':g.getExtension('OES_standard_derivatives')?'#extension GL_OES_standard_derivatives : enable\n#define FAC\n':'')+`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 N,W,O;varying vec4 c0;varying float f;uniform vec4 C,K;uniform vec3 E,L,A,D,F;uniform vec2 G;uniform float X,Fl,Bk;uniform vec4 J;uniform vec3 Gb,Y;uniform float Sj,Ag;
`+CEUF+`float hs3(vec3 p){p=fract(p*.3183099+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
`+(this.g2?RUI3:`float n3(vec3 p){vec3 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),u.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),u.x),u.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),u.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),u.x),u.y),u.z);}
`)+`#ifdef FAC
float dob(vec3 o){vec3 q=o+.05*(vec3(n3(o*7.),n3(o*7.+5.),n3(o*7.+9.))-.5);vec3 r=vec3(q.x*.66+q.y*.75,-q.x*.75+q.y*.66,q.z);float a=n3(r*vec3(4.5,15.,6.)+3.),b=n3(r*vec3(8.,31.,11.)+8.),l=n3(o*6.+1.);a=1.-abs(2.*a-1.);b=1.-abs(2.*b-1.);return .0105*a*a*(.45+l)+.003*b*b*l*1.6;}
vec3 bmp(vec3 n,float h){vec3 sx=dFdx(-W),sy=dFdy(-W),r1=cross(sy,n),r2=cross(n,sx);float de=dot(sx,r1);return normalize(abs(de)*n-sign(de)*(dFdx(h)*r1+dFdy(h)*r2)+n*1e-9);}
#endif
/* bola: 12 pentágonos e 20 hexágonos, com a costura funda. Devolve x cor, y distância da costura */
vec2 gomo(vec3 p){vec3 a=abs(p);const float g=.525731,s=.850651,q=.57735,t=.934172,r=.356822;float m1=-1.,m2=-1.,k=0.;
#define GM(v,c) {float x=v;if(x>m1){m2=m1;m1=x;k=c;}else if(x>m2)m2=x;}
 GM((g*a.y+s*a.z)/.9404,1.) GM((g*a.x+s*a.y)/.9404,1.) GM((g*a.z+s*a.x)/.9404,1.) GM(abs(g*a.y-s*a.z)/.9404,1.) GM(abs(g*a.x-s*a.y)/.9404,1.) GM(abs(g*a.z-s*a.x)/.9404,1.)
 GM(q*(a.x+a.y+a.z)/.915,0.) GM(q*(abs(a.x-a.y)+a.z)/.915,0.) GM(q*(abs(a.y-a.z)+a.x)/.915,0.) GM(q*(abs(a.z-a.x)+a.y)/.915,0.) GM(q*abs(a.x-a.y-a.z)/.915,0.)
 GM((r*a.x+t*a.y)/.915,0.) GM((r*a.y+t*a.z)/.915,0.) GM((r*a.z+t*a.x)/.915,0.) GM(abs(r*a.x-t*a.y)/.915,0.) GM(abs(r*a.y-t*a.z)/.915,0.) GM(abs(r*a.z-t*a.x)/.915,0.)
 return vec2(k,m1-m2);}
vec2 ink(float id,float a,float y){float t=0.,g=0.;
 if(id<1.5){float q=sin(y*95.+sin(a*5.)*2.2+a*3.)*sin(a*6.-y*48.+sin(y*70.)*2.);t=smoothstep(.02,.14,q);g=.6*smoothstep(-.35,-.6,q);}
 else if(id<2.5){float z=abs(fract(a*.9549)-.5)*.034,k=mod(y+z,.105);t=step(k,.026)+step(abs(k-.038),.0035)+step(abs(k-.068),.004);float d=abs(fract(a*.9549+.5)-.5)*.066+abs(mod(y,.105)-.085);g=step(d,.008);}
 else if(id<3.5){vec2 p=vec2(a*.9549,y*17.);p.x+=.5*mod(floor(p.y),2.);vec2 i=floor(p),c=fract(p)-.5;float h=hs3(vec3(mod(i.x,6.),i.y,2.));c+=(vec2(h,fract(h*9.))-.5)*.14;float r=length(c),n=atan(c.x,c.y),e=.43+.035*cos(n*5.+h*6.);float s=fract(r*4.6-n*.159+.12*sin(n*5.));t=step(r,e)*max(step(e-.055,r),step(s,.3));g=step(r,e);float l=abs(c.x*.7-c.y*.7);t=max(t,step(e,r)*step(r,.68)*step(abs(fract(n*1.273)-.5),.17));}
 else if(id<4.5){vec2 p=vec2(a*.9549,y*17.);vec2 q=abs(fract(p)-.5);float d=q.x+q.y;t=max(step(abs(d-.5),.045),max(step(abs(d-.33),.03),step(d,.13)));g=step(d,.33)*step(.5,fract((p.x+p.y)*3.5));}
 else if(id<5.5){vec2 p=vec2(a*1.2732,y*24.);float o=floor(p.y);p.x+=.5*mod(o,2.);vec2 c=vec2(fract(p.x)-.5,fract(p.y));float r=length(c*vec2(1.,.92));t=max(step(abs(r-.52),.05),step(.52,r));t=max(t,step(abs(r-.34),.025));g=step(r,.3);}
 else if(id<6.5){vec2 p=vec2(a*.63662,y*11.);p.x+=.5*mod(floor(p.y),2.);vec2 i=floor(p),c=(fract(p)-.5)*2.3;float h=hs3(vec3(mod(i.x,4.),i.y,5.)),r=length(c),n=atan(c.x,c.y);
  if(h<.2)t=step(r,.3+.22*cos(n*5.));else if(h<.4)t=step(length(vec2(c.x,c.y-.55*abs(c.x)))-.42,0.)*step(.27,length(vec2(c.x,c.y-.55*abs(c.x))));else if(h<.6)t=step(r,.5)*step(.42,length(c-vec2(.2,.1)));else if(h<.8)t=step(abs(c.x+.35*c.y-.12*sign(c.y)),.1*(1.-abs(c.y)*1.2)+.03)*step(abs(c.y),.65);else t=max(step(abs(c.x),.07)*step(abs(c.y),.55),step(abs(c.y-.15),.07)*step(abs(c.x),.32));g=0.;}
 else if(id<7.5){float f=n3(vec3(cos(a)*2.4,y*16.,sin(a)*2.4))+.45*n3(vec3(cos(a)*5.,y*30.,sin(a)*5.));float s=fract(y*3.6+f*.75);t=step(.5,s)*step(s,.62)+step(.86,s);g=step(.62,s)*step(s,.86);}
 else{float k=y*30.,o=floor(k),f=fract(k)-.5,h=hs3(vec3(o,1.,4.));float w=.2*sin(a*13.+h*9.)+.12*sin(a*29.+h*20.);t=step(abs(f-w),.1)*step(.25,fract(a*1.2+h))*step(.18,h);}
 return vec2(clamp(t,0.,1.),g);}
vec3 tinta(vec3 b,vec2 k,vec3 e){b=mix(b,b*.45+e*.55,k.y*.75);return mix(b,vec3(.035,.05,.075)+b*.1,k.x*.9);}
vec3 cor(vec3 c){float l=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(l),c,1.1),0.);vec3 d=min(c,vec3(1.));return mix(c,d*d*(3.-2.*d),.2)+max(c-1.,0.)*.85;}
float g1(float a,float s){return exp(-a*a/(s*s));}
float hl(vec3 p){return p.z>.012?.212+.1*smoothstep(.02,.066,p.z)-.009*smoothstep(.03,.055,abs(p.x))*smoothstep(.05,.07,p.z):.15+.062*smoothstep(-.075,-.005,p.z);}
void main(){if(X>0.){gl_FragColor=vec4(.01,.03,.02,X*(1.-clamp((f-G.x)/(G.y-G.x),0.,1.)));return;}
vec3 b=c0.rgb*C.rgb,n=normalize(N),v=normalize(W);float wr=.12,sh=18.,ks=.05,rim=.12;vec4 refl=vec4(0.,0.,0.,1.);
#ifdef FAC
if(K.x>.5&&K.x<6.5&&c0.r<2.5||K.x>2.5&&K.x<3.5){vec3 g=cross(dFdx(W),dFdy(W));float gl=length(g);if(gl>0.)n=normalize(mix(n,g/gl,K.x>2.5&&K.x<3.5?Fl*.22:Fl));}
#endif

if(K.x>.5&&K.x<1.5){if(K.y>.5&&K.y<1.5)b=mix(b,E,smoothstep(.46,.54,abs(fract(O.x*7.7+.25)-.5)*2.));else if(K.y>1.5&&K.y<2.5)b=mix(b,E,smoothstep(.46,.54,abs(fract(O.y*5.4+.1)-.5)*2.));else if(K.y>2.5&&K.y<3.5)b=mix(b,E,1.-smoothstep(.05,.058,abs(O.y-.27+O.x*.95)));else if(K.y>3.5&&K.y<4.5)b=mix(b,E,smoothstep(-.003,.003,O.x));else if(K.y>4.5&&K.y<5.5)b=mix(b,E,1.-smoothstep(.042,.048,abs(O.y-.33)));else if(K.y>5.5&&K.y<6.5)b=mix(b,E,1.-smoothstep(.0028,.0045,abs(fract(O.x*26.+.5)-.5)/26.));else if(K.y>6.5&&K.y<7.5)b=mix(b,E,smoothstep(.46,-.02,O.y));
else if(K.y>7.5){float ax=abs(O.x),y=O.y,fr=step(0.,O.z);
 if(K.y<8.5){float o=.026+.05*smoothstep(.1,.5,y)+.018*smoothstep(.1,-.1,y);b=mix(b,E,fr*step(ax,o));b*=1.-.55*fr*smoothstep(.006,.002,abs(ax-o-.003));b*=1.-.35*fr*smoothstep(.004,.0015,abs(y-.09-(ax-.1)*.5))*step(.07,ax)*step(ax,.14);b*=1.-.3*step(y,-.065);}
 else if(K.y<9.5){b*=1.-.28*fr*smoothstep(.003,.001,abs(ax-.017));float u=fract(y/.075)-.5;b=mix(b,vec3(.93,.92,.88),fr*smoothstep(.0055,.004,length(vec2(O.x,u*.075))));vec2 q=vec2(O.x-.082,y-.335);b*=1.-.3*fr*smoothstep(.0035,.001,abs(max(abs(q.x)-.036,abs(q.y)-.04)));}
 else if(K.y<10.5){float t=max(ax-.115+.07*smoothstep(.02,.12,y),abs(y-.06)-.062);b*=1.-.36*fr*smoothstep(.0045,.001,abs(t));b=mix(b,vec3(.9,.89,.85),fr*smoothstep(.0045,.003,abs(ax-.028))*step(.36,y)*step(y,.5));b*=1.-.22*step(y,-.06);}
 else if(K.y<11.5){float q=smoothstep(.3,.36,abs(fract(O.x*9.)-.5)),w=smoothstep(.3,.36,abs(fract(y*9.)-.5));b=mix(b,E,(q+w)*.42);b=mix(b,vec3(.9,.85,.7),.4*max(smoothstep(.47,.49,abs(fract(O.x*9.+.5)-.5)),smoothstep(.47,.49,abs(fract(y*9.+.5)-.5))));b*=1.-.3*fr*smoothstep(.003,.001,abs(ax-.017));}
 else if(K.y<12.5){float o=.004+.085*smoothstep(.2,.52,y);float s=fr*step(ax,o);b=mix(b,vec3(.94,.94,.93),s);float g=.013+.012*smoothstep(.5,.25,y);b=mix(b,E*(.85+.25*step(.5,fract((O.x+y)*28.))),s*step(ax,g)*step(y,.515));b*=1.-.5*fr*smoothstep(.005,.0015,abs(ax-o))*step(.19,y);b*=1.-.4*fr*smoothstep(.0035,.001,abs(ax-o-.026+.03*step(.42,y)))*step(.24,y)*step(ax,.13);b*=1.-.45*fr*step(y,.2)*smoothstep(.0035,.001,abs(O.x));b=mix(b,vec3(.05),fr*smoothstep(.0075,.006,length(vec2(O.x-.012,min(abs(y-.17),abs(y-.09))))));vec2 q=vec2(O.x-.085,y-.36);b=mix(b,vec3(.95),fr*step(abs(q.x),.022)*step(abs(q.y),.006));}
 else if(K.y<13.5){float q=y-.27-ax*.55;b=mix(b,E,fr*step(ax,.085)*max(smoothstep(.013,.011,abs(q)),smoothstep(.007,.005,abs(q-.034))));}
 else if(K.y>15.5&&K.y<29.5){float ax=abs(O.x),y=O.y,fr=step(0.,O.z),k=K.y,zp=fr*smoothstep(.0045,.003,ax);
  if(k<16.5){float zx=O.x-.062*smoothstep(.04,.5,y)+.018;b=mix(b,E,fr*smoothstep(.0068,.005,abs(zx)));b*=1.-.32*smoothstep(.0042,.001,abs(y-.335+ax*.42));b=mix(b,E,fr*smoothstep(.0052,.004,abs(ax-.088-(.09-y)*.42))*step(-.015,y)*step(y,.09));b*=1.-.3*step(y,-.07);}
  else if(k<17.5){float u=fract(y*9.5+.3),s=abs(u-.5)*2.;n=normalize(n+vec3(0.,(u-.5)*1.25,0.));b*=1.-.55*smoothstep(.8,1.,s);b=mix(b,E,zp);}
  else if(k<18.5){float q=y-.24+ax*.55;b=mix(b,E,step(0.,q));b=mix(b,vec3(.94,.93,.9),step(0.,q)*step(q,.02));b*=1.-.6*zp;b*=1.-.25*step(y,-.07);}
  else if(k<19.5){float u=fract((y+.09)*62.);b=mix(b,E,step(y,-.035)*step(.5,u));b*=1.-.45*fr*smoothstep(.003,.001,abs(ax-.014));vec2 q=vec2(O.x,fract(y/.085)*.085-.0425);b=mix(b,E,fr*smoothstep(.0085,.0065,length(q))*step(0.,y));}
  else if(k<20.5){float a=n3(O*vec3(13.,11.,13.)+2.)+.35*n3(O*41.),c=n3(O*vec3(15.,12.,15.)+17.)+.3*n3(O*37.);vec3 d=b*.38;b=mix(b,E,smoothstep(.66,.69,a));b=mix(b,d,smoothstep(.78,.81,c));}
  else if(k<21.5){vec2 p=vec2(O.x,y-.2);float r=length(p),s=sin(atan(p.x,p.y)*4.+r*46.+n3(O*24.)*2.6);b=mix(b,E,smoothstep(-.35,.35,s));b=mix(b,vec3(.95,.93,.9),.65*smoothstep(.55,.15,abs(s))*n3(O*30.));}
  else if(k<22.5){vec2 p=vec2(O.x+(fr-.5)*.03,y)*9.5,i=floor(p),c=fract(p)-.5;float h=hs3(vec3(i,3.+fr));c+=vec2(h-.5,fract(h*7.)-.5)*.32;float a=atan(c.x,c.y),l=length(c);float lf=smoothstep(.1,.06,abs(fract((p.x+p.y*.6)*.8+n3(vec3(p,1.)))-.5));b=mix(b,mix(b,vec3(.12,.36,.22),.75),lf);b=mix(b,E,smoothstep(.02,-.02,l-.25-.1*cos(a*5.+h*6.)));b=mix(b,vec3(.95,.78,.25),smoothstep(.09,.07,l));b*=1.-.3*fr*smoothstep(.003,.001,abs(ax-.017));}
  else if(k<23.5){b*=1.-.35*fr*step(.33,y)*smoothstep(.003,.001,abs(ax-.017));b=mix(b,E,fr*step(.33,y)*smoothstep(.006,.0045,length(vec2(O.x,min(abs(y-.365),abs(y-.41))))));b=mix(b,E,smoothstep(.004,.0025,abs(y-.16)-.014));}
  else if(k<24.5){vec2 p=vec2(O.x,y-.255);float r=length(p),g=step(p.y,.0)*step(.5,fract(p.y*70.));b=mix(b,E,fr*smoothstep(.086,.083,r)*(1.-g));b=mix(b,E,fr*step(ax,.085)*smoothstep(.0035,.002,abs(y-.147)));}
  else if(k<25.5)b=mix(b,E,smoothstep(.42,-.04,y+.05*n3(O*30.)));
  else if(k<26.5){vec2 q=abs(fract(vec2(O.x*6.3+.5,y*4.6))-.5);float d=q.x+q.y;b=mix(b,E,smoothstep(.49,.47,d));vec2 w=fract(vec2(O.x*6.3+.5,y*4.6));b=mix(b,vec3(.94,.92,.86),.8*max(smoothstep(.035,.02,abs(w.x-w.y)),smoothstep(.035,.02,abs(w.x+w.y-1.))));b*=.92+.12*sin(y*620.);}
  else if(k<27.5){vec2 q=vec2(O.x-.078,y-.33);b=mix(b,E,fr*step(abs(q.x),.036)*step(abs(q.y),.042));b=mix(b,E,smoothstep(-.068,-.072,y));}
  else if(k<28.5){float s=ax-.118-.03*smoothstep(.2,.0,y);b=mix(b,E,smoothstep(-.002,.002,s));b=mix(b,vec3(.94),smoothstep(.0055,.004,abs(s+.004)));}
  else{float q=y-.2+O.x*.5;b=mix(b,E,step(abs(q),.075));b=mix(b,b*.55,step(abs(q-.05),.01));b=mix(b,vec3(.94,.93,.9),step(abs(q+.05),.008));}}
 else if(K.y>29.5){float k=K.y,ax=abs(O.x),lw=mod(k+.5,2.)-.5,jy=lw<.5?O.y+.05:O.y,sd=step(.035,ax);lw=step(.5,lw);
  if(k<31.5){b=mix(b,E,sd*smoothstep(.0125,.0105,abs(O.z)));b*=1.-.28*smoothstep(.0035,.001,abs(jy+.4-abs(O.z)*.35))*step(0.,O.z);b*=1.-.3*step(jy,-.79);}
  else if(k<33.5){vec2 q=vec2(O.z,jy+.36);float t=max(abs(q.x)-.05,abs(q.y)-.062);b*=1.+.1*sd*step(t,0.);b*=1.-.42*sd*smoothstep(.0045,.0015,abs(t));b*=1.-.4*sd*step(t,0.)*smoothstep(.004,.0015,abs(q.y-.028));b=mix(b,E,sd*smoothstep(.007,.0055,length(vec2(abs(q.x)-.024,q.y-.018))));b*=1.-.25*step(0.,O.z)*smoothstep(.003,.001,abs(jy+.5));}
  else if(k<35.5){vec3 p=vec3(O.x,jy,O.z);float a=n3(p*vec3(13.,11.,13.)+2.)+.35*n3(p*41.),c=n3(p*vec3(15.,12.,15.)+17.)+.3*n3(p*37.);vec3 d=b*.38;b=mix(b,E,smoothstep(.66,.69,a));b=mix(b,d,smoothstep(.78,.81,c));}
  else if(k<37.5){float lx=lw>.5?ax:abs(ax-.09);b*=1.-.28*smoothstep(.0045,.002,abs(O.z))*sd;b*=.9+.16*n3(O*vec3(420.,900.,420.));b=mix(b,b*1.3+.06,.5*step(0.,O.z)*exp(-pow((jy+.3)/.16,2.)));float w=.012*n3(O*vec3(130.))-.004,r=max(step(abs(jy+.45),.019+w)*step(lx,.047+w),step(abs(jy+.3),.011+w)*step(lx,.035+w))*step(0.,O.z);b=mix(b,mix(E,vec3(.9,.9,.88),step(.5,fract(jy*170.+n3(O*60.)*.7))),r);b=mix(b,vec3(.86,.88,.9),.35*step(jy,-.825));}
  else if(k>41.5&&k<43.5){float s=.034+.012*sin(jy*5.);b=mix(b,E,sd*smoothstep(.002,-.002,abs(O.z)-s));b=mix(b,vec3(.94,.93,.9),sd*smoothstep(.004,.0025,abs(abs(O.z)-s-.004)));b=mix(b,vec3(.85),sd*smoothstep(.0035,.002,abs(O.z))*step(jy,-.62));b*=1.-.28*step(0.,O.z)*smoothstep(.0035,.001,abs(jy+.36+ax*.2));}
  else if(k>43.5&&k<45.5){float s=.022+.05*smoothstep(-.05,-.3,y);b=mix(b,E,sd*step(.12,ax)*smoothstep(.002,-.002,abs(O.z)-s));b=mix(b,vec3(.94,.93,.9),sd*step(.12,ax)*smoothstep(.0045,.003,abs(abs(O.z)-s-.004)));b=mix(b,E,step(y,-.292));b*=1.-.3*smoothstep(.004,.002,abs(y+.288));}
  else if(k>45.5&&k<47.5){b*=1.-.3*smoothstep(.0045,.002,abs(O.z))*sd;b*=.92+.12*n3(O*vec3(420.,900.,420.));b=mix(b,b*1.3+.05,.6*step(0.,O.z)*exp(-pow((y+.27)/.14,2.)));if(O.z<0.){vec2 q=vec2(abs(ax-.1)-.045,abs(y+.1)-.05);b*=1.-.32*smoothstep(.0045,.002,abs(max(q.x,q.y)));}b=mix(b,vec3(.88,.89,.9),step(y,-.468+.012*n3(O*vec3(190.,1.,190.)))*.85);}
  else if(k>47.5){vec2 q=floor(vec2(atan(O.z,O.x-sign(O.x)*.1)*1.6,y*8.));float h=hs3(vec3(q,3.));b=mix(b,E,step(.5,h));b*=.9+.14*n3(O*vec3(420.,900.,420.));vec2 e=abs(fract(vec2(atan(O.z,O.x-sign(O.x)*.1)*1.6,y*8.))-.5);b=mix(b,vec3(.9,.86,.74),.7*step(.46,max(e.x,e.y))*step(.4,fract((O.x+y+O.z)*60.)));}
  else if(k<39.5){float q=smoothstep(.3,.36,abs(fract(O.x*11.+.25)-.5)),w=smoothstep(.3,.36,abs(fract(jy*10.)-.5));b=mix(b,E,(q+w)*.4);}
  else{float q=jy+.42+O.z*.6;b=mix(b,E,step(q,0.));b=mix(b,vec3(.94,.93,.9),step(abs(q),.007));}}
 else{float jy=K.y<14.5?y+.05:y,sd=smoothstep(.0045,.002,abs(O.z))*step(.035,ax);b*=1.-.28*sd;b=mix(b,b*1.28+.05,.62*step(0.,O.z)*exp(-pow((jy+.24)/.13,2.))*smoothstep(.075,.02,abs(ax-(K.y<14.5?.09:0.))));b=mix(b,b*1.2+.04,.5*step(0.,O.z)*exp(-pow((jy+.46)/.06,2.)));b*=.93+.12*n3(O*vec3(420.,900.,420.));b*=1.-.25*step(jy,-.825);if(K.y<14.5&&O.z<0.){vec2 q=vec2(ax-.09,y+.07);b*=1.-.3*smoothstep(.004,.0015,abs(max(abs(q.x)-.038,abs(q.y)-.045)));}}
}
 float q=sin(O.y*46.+O.x*21.+sin(O.x*37.+O.z*29.)*1.6)*sin(O.x*31.-O.y*17.+O.z*23.);float q2=n3(O*vec3(9.,5.,9.)+3.)-.5,w2=n3(O*vec3(700.))-.5;n=normalize(n+vec3(q*.02+q2*.1,q*.01,q*.015-q2*.08));
#ifdef FAC
if(f<11.)n=normalize(mix(n,bmp(n,dob(O)),smoothstep(11.,6.,f)));
#endif
wr=.2;ks=.045;sh=8.;rim=.3;b*=.98+.05*w2*smoothstep(7.,2.,f)+.03*q2;}
else if(K.x>1.5&&K.x<2.5){wr=.34;ks=.15+.12*n3(O*38.);sh=26.;rim=.18;if(K.y>0.){float m=smoothstep(.176,.15,O.y)*smoothstep(.05,.075,O.y)*smoothstep(-.03,.02,O.z);if(K.w>.5&&K.w<1.5)m*=smoothstep(.046,.03,abs(O.x))*smoothstep(.05,.07,O.z);if(K.w>1.5&&K.w<2.5)m=smoothstep(.036,.027,abs(O.x))*smoothstep(.149,.153,O.y)*smoothstep(.174,.168,O.y)*step(0.,O.z);m=max(m,smoothstep(.028,.012,abs(O.x))*smoothstep(.152,.158,O.y)*smoothstep(.176,.17,O.y)*step(0.,O.z));b=mix(b,E,m*K.y*(K.w>.5?1.3:1.)*.8);}
 if(K.w>2.5)b=tinta(b,ink(K.w-2.,atan(O.z,O.x),O.y)*smoothstep(-.09,-.115,O.y),E);}

else if(K.x>3.5&&K.x<4.5){ks=.7;sh=90.;}
else if(K.x>4.5&&K.x<5.5){ks=.35;sh=40.;}
if(K.x>8.5){vec3 p=normalize(O);vec2 q=gomo(p);float s=smoothstep(.0,.05,q.y);b=mix(vec3(.93,.93,.92),vec3(.035,.038,.048),q.x)*(.34+.66*smoothstep(.004,.018,q.y));
#ifdef FAC
n=bmp(n,s*.0065*step(f,16.));
#endif
b*=.96+.05*n3(p*46.);ks=.42;sh=34.;wr=.08;rim=.22;}
float occ=1.,GZ=K.x>7.5||K.x>5.5&&K.x<6.5?0.:K.z;
if(K.x>5.5&&K.x<6.5){/* rosto */float ax=abs(O.x),y=O.y,fr=smoothstep(.05,.075,O.z);wr=.38;ks=.11;sh=20.;rim=.14;vec3 sk=b;
 if(c0.r>2.5){b=vec3(.96,.955,.94);vec2 q=vec2(ax-.0362,y-.2268);float id=length(q);vec3 ir=J.yzw*mix(1.9,.75,smoothstep(-.008,.009,q.y));b=mix(b,ir,smoothstep(.0152,.0146,id));b*=1.-.6*g1(id-.0148,.0008);b=mix(b,vec3(.02,.015,.015),smoothstep(.0083,.0077,id));b=mix(b,vec3(1.),smoothstep(.004,.0034,length(vec2(O.x-sign(O.x)*.0362-.005,q.y-.0055))));b*=1.-.38*smoothstep(.006,.014,q.y);ks=.35;sh=90.;wr=.5;rim=0.;if(q.y>-.03){float lt=mix(.0088,-.0155,Bk)-.0035*smoothstep(.009,.021,ax-.0362);float li=smoothstep(lt-.0008,lt+.0008,q.y);b=mix(b,C.rgb*(.8-.16*smoothstep(lt+.002,lt+.008,q.y)),li);b=mix(b,vec3(.05,.035,.03),smoothstep(.0021,.0009,abs(q.y-lt)));ks*=1.-li;}}
 else if(c0.r>1.5){b=mix(E,vec3(.07,.05,.04),.35)*.8;ks=.06;float dt=mod(floor(K.z/100.+.001),10.);if(O.x>0.&&(abs(dt-1.)<.5&&abs(ax-.0535+(y-.258)*.35)<.0022||abs(dt-2.)<.5&&abs(abs(ax-.0515+(y-.258)*.35)-.0034)<.0017))b=C.rgb*.95;}
 else{b=mix(b,sk*vec3(1.1,.8,.74),fr*(.38*g1(ax-.05,.02)*g1(y-.185,.02)+.42*g1(ax,.02)*g1(y-.18,.014))*step(.9,c0.r));occ*=1.-.45*smoothstep(-.03,.09,y)*step(y,.1305)*smoothstep(.075,.06,O.z)*step(.88,c0.r)*step(c0.r,.97);}
 /* tatuagem, dentes e detalhes */
 if(K.z>.5){float nk=mod(K.z+.01,10.),fc=mod(floor(K.z/10.+.001),10.),dt=mod(floor(K.z/100.+.001),10.);bool pl=c0.r<1.5&&c0.r>.74;
  if(K.z>999.&&c0.r>2.5&&y<.17){b=mix(vec3(.95,.66,.16),vec3(1.,.86,.45),smoothstep(.135,.152,y));if(K.z>1999.)b=vec3(dot(b,vec3(.4,.5,.1)))*1.12;ks=.9;sh=40.;}
  if(nk>.9&&pl&&y<.118&&c0.r>.91&&c0.r<.96)b=tinta(b,ink(floor(nk),atan(O.x,O.z+.01),y*1.15+.02),vec3(.45,.1,.12));
  if(pl&&c0.r>.97){vec3 ik=vec3(.035,.05,.075)+b*.12;vec2 q=vec2(ax-.0605,y-.1905)*70.;float r=length(q),n=atan(q.x,q.y),t=0.;
   if(fc>.5&&fc<1.5)t=step(r,.42+.24*cos(n*5.))*step(0.,O.x);else if(fc>1.5&&fc<2.5)t=step(abs(q.x+.4*q.y-.16*sign(q.y)),.14*(1.-abs(q.y))+.05)*step(abs(q.y),.85)*step(0.,O.x);else if(fc>2.5&&fc<3.5)t=step(length(vec2(q.x,q.y-.6*abs(q.x))),.5)*step(0.,O.x);
   else if(fc>3.5&&fc<4.5){float u=O.x*1.;t=step(abs(y-.2815-.0022*sin(u*420.)-.0016*sin(u*910.)),.0011)*step(abs(u-.03),.026)*step(.22,fract(u*75.));}
   else if(fc>4.5&&fc<5.5)t=step(abs(abs(y-.187-(ax-.05)*.45)-.0048),.0021)*step(.043,ax)*step(ax,.066)*step(.03,O.z);
   b=mix(b,ik,t*.92);
   if(dt>2.5&&dt<3.5){vec2 p=vec2(O.x,y)*230.,i=floor(p),c=fract(p)-.5;float h=hs3(vec3(i,8.));t=step(length(c-(vec2(h,fract(h*7.))-.5)*.5),.1+.13*fract(h*13.))*step(.45,h)*smoothstep(.075,.055,ax)*smoothstep(.163,.176,y)*smoothstep(.222,.205,y)*step(.05,O.z);b=mix(b,b*vec3(.66,.5,.42),t*.8);}
   else if(dt>3.5&&dt<4.5){float l=abs((ax-.049)*.9+(y-.185)*.42);t=step(0.,O.x)*step(abs(y-.183),.026)*smoothstep(.0026,.0012,l);b=mix(b,b*vec3(1.25,.86,.82)+.06,t);b*=1.-.3*step(0.,O.x)*step(abs(y-.183),.026)*smoothstep(.0012,.0003,abs(l-.0026));}
   else if(dt>4.5&&dt<5.5)b=mix(b,vec3(.09,.05,.04),step(length(vec2(O.x+.036,y-.1665)),.0026));
   if(dt>5.5){if(c0.g<.76*c0.r&&y<.165)b=mix(b,E*(c0.g>.55?1.:.7),0.);float s=smoothstep(1.,.55,length(vec2((ax-.038)/.031,(y-.2475)/.0125)))*step(.2375,y);vec3 sc=dt>6.5?vec3(.42,.12,.5):vec3(.42,.2,.17);b=mix(b,mix(b,sc,.8),s*(dt>6.5?.85:.5));b=mix(b,b*vec3(1.16,.76,.76),.55*g1(ax-.056,.013)*g1(y-.186,.011));}}
  if(dt>5.5&&c0.g<.8*c0.r&&c0.r<1.5&&y<.166&&y>.11&&O.z>.082)b=mix(b,(dt>6.5?vec3(.6,.03,.12):vec3(.8,.22,.26))*(c0.g>.55?1.:.65),.8);
 }
 /* barba e cabelo raspado */
 float un=max(step(E.r,E.b-.03),max(step(E.r,E.g-.03),step(.42,E.r-E.g)));vec3 EB=mix(E,vec3(.1,.07,.055),un);float bd=0.;if(K.y>0.){float jl=smoothstep(.178,.1725,y+.12*max(0.,.03-O.z))*smoothstep(.055,.085,y)*smoothstep(-.012,.012,O.z);float ck=smoothstep(.172,.15,y-.018*smoothstep(.03,.062,ax));bd=jl*ck;float mu=ax/.036,ms=smoothstep(1.08,.85,mu)*smoothstep(.143-.006*mu*mu,.147-.006*mu*mu,y)*smoothstep(.1675-.0135*mu*mu,.1605-.0125*mu*mu,y)*fr;if(K.w>.5&&K.w<1.5)bd*=smoothstep(.038,.026,ax)*fr;if(K.w>1.5&&K.w<2.5)bd=0.;float mo=length(vec2(ax/.0335,(y-.1405)/.0158));bd*=mix(1.,smoothstep(.55,.78,mo),fr);bd=max(bd,ms*smoothstep(.45,.62,mo));if(K.w<.5)bd=max(bd,.85*fr*g1(ax,.007)*g1(y-.1275,.004));}
 float sc=0.,dh=y-hl(O);if(J.x>.5){float e=smoothstep(.0,.003,dh);float hz=.262+.14*O.z,sd=step(.045,ax),l1=1.-sd*smoothstep(.0034,.0022,abs(y-hz))*step(-.075,O.z)*step(O.z,.05),l2=1.-sd*smoothstep(.0034,.0022,abs(y-hz+.014))*step(-.06,O.z)*step(O.z,.05),fa=smoothstep(.235,.3,y);
 if(J.x>4.5){sc=J.x<5.5?e*.95*fa:J.x<6.5?e*mix(.0,.92,smoothstep(.165,.265,y)):J.x<7.5?e*max(.3,.95*fa)*l1:J.x<8.5?e*max(.3,.95*fa)*l1*l2:J.x<9.5?e*.7*smoothstep(.292,.262,y):J.x<10.5?smoothstep(-.004,.01,dh)*.92*smoothstep(.034,.044,O.z+.012*cos(ax*60.))*smoothstep(.05,.042,ax):J.x<11.5?e*max(.5,.9*fa)*(1.-sd*smoothstep(.0042,.0028,abs(y-.268-.1*O.z-.016*(abs(fract(O.z*21.)-.5)*2.-.5)))*step(-.07,O.z)*step(O.z,.045)):J.x<12.5?e*.86*l1:e*.7;}
 else sc=J.x<1.5?e*.86:J.x<2.5?e*mix(.35,.95,smoothstep(.2,.3,y)):J.x<3.5?e*.62:e*.8;}
 float st=n3(vec3(O.x*1500.,O.y*620.,O.z*1500.));float bk=bd*K.y*mix(.62+.5*st,1.,smoothstep(.45,.8,K.y))*1.12;b=mix(b,EB*(.9+.2*st),clamp(bk,0.,.95)*step(.75,c0.r)*step(c0.r,1.5));b=mix(b,E*(.8+.5*st),sc*(.85+.15*st)*step(c0.r,1.5));ks*=1.-.7*max(bk,sc);
}
else if(K.x>6.5&&K.x<7.5){/* olho */float ax=abs(O.x);vec2 q=vec2(ax-.0333,O.y-.2264);float id=length(q),an=atan(q.y,q.x);b=vec3(.83,.81,.79)-vec3(.02,.1,.1)*smoothstep(.007,.014,id);vec3 ir=C.rgb*(.65+.6*n3(vec3(an*7.,id*500.,1.)))*(1.15-.5*smoothstep(.003,.0058,id));b=mix(b,ir,smoothstep(.0061,.0055,id));b*=1.-.55*g1(id-.0059,.0006);b=mix(b,vec3(.012),smoothstep(.0029,.0024,id));wr=.3;occ=.62+.38*smoothstep(.0065,.001,O.y-.2262);b+=vec3(.95)*smoothstep(.0014,.0008,length(q-vec2(-.0016*sign(O.x),.0021)));ks=.55;sh=110.;}
else if(K.x>7.5&&K.x<8.5){/* lataria */float w=J.x,l=J.y,bt=J.z,rf=J.w,hd=K.z,ax=abs(O.x),y=O.y,z=O.z,VR=floor(K.y*.1+.001),r=K.y-VR*10.,gl=0.;b=C.rgb;if(VR>6.5&&(c0.r<.5||y>bt-.2))b=vec3(.95,.94,.9);float wz=l*.62,wd=min(length(vec2(z-wz,y-r)),length(vec2(z+wz,y-r)));ks=.45;sh=70.;rim=.0;wr=.1;float em=0.;
 if(c0.r<.5){float t=clamp((y-bt+.04)/(rf-bt+.04),0.,1.),zf=mix(E.z,E.y,pow(t,.95)),zb=mix(K.w,E.x,pow(t,.95)),ws=w*mix(.93,VR>3.5&&VR<4.5||VR>5.5?.86:.755,t),sd=smoothstep(ws*.955,ws*.965,ax),zm=(E.x+E.y)*.5-.06;
  float s1=smoothstep(.1,.12,t)*smoothstep(.9,.88,t)*smoothstep(.13,.145,zf-z)*smoothstep(.13,.145,z-zb)*smoothstep(.034,.042,abs(z-zm));float s2=smoothstep(.05,.07,t)*smoothstep(.94,.92,t)*smoothstep(.9,.885,ax/ws)*max(step(zf-.12,z),step(z,zb+.12));gl=max(sd*s1,s2);b*=1.-.5*(1.-gl)*max(sd*smoothstep(.155,.13,min(zf-z,z-zb))*0.,smoothstep(.93,.96,t)*smoothstep(ws*.9,ws,ax)*.6);}
 else{float sd=smoothstep(w*.86,w*.88,ax),a0=mix(K.w,E.x,.5)+.12,zm=(E.x+E.y)*.5-.06,a1=E.z-.06,ln=min(min(abs(z-a0),abs(z-zm)),abs(z-a1));float dr=step(a0-.01,z)*step(z,a1+.01);
  b*=1.-.75*sd*dr*max(smoothstep(.011,.005,ln)*step(.3+r*.5,y+.0),smoothstep(.01,.004,abs(y-(.27+.14))));b*=1.-.35*sd*g1(y-bt+.075,.012);
  float hx=sd*step(bt-.2,y)*step(y,bt-.165)*max(step(abs(z-zm-.17),.075),step(abs(z-a1+.0-.0),-1.)+step(abs(z-a0-.17),.075));b=mix(b,vec3(.75,.76,.8),hx);
  b=mix(b,vec3(.035),smoothstep(r*1.17,r*1.14,wd));b=mix(b,vec3(.05,.05,.055),smoothstep(.4,.385,y)*(1.-step(l*.8,abs(z)))*.92);
  if(VR>.5&&z>l*.8){float ny=(y-.27)/(hd-.27),fx=ax/w,H=hd-.27;vec3 CR=vec3(.8,.82,.86),LW=vec3(1.,.98,.9);
   if(VR<1.5||VR>6.5){float q=length(vec2(ax-w*.64,(ny-.68)*H));if(q<.135){b=q<.112?mix(vec3(.75,.8,.85),LW,smoothstep(.1,.03,q)):CR;em=q<.112?.6:0.;ks=.9;}if(VR<6.5&&fx<.4&&abs(ny-.62)<.09)b=mix(vec3(.05),CR,step(.5,fract(y*30.)));if(ny>.08&&ny<.25){b=CR;ks=.9;}}
   else if(VR<2.5){float q=abs(ny-.74);if(q<.035&&fx<.93){b=vec3(.95,.98,1.);em=.9;}else if(q<.075&&fx>.55&&fx<.93)b=vec3(.05);if(ny>.1&&ny<.3&&fx<.62)b=vec3(.04)+.06*step(.6,fract(O.x*24.));}
   else if(VR<3.5){float q=abs(ny-.66-(fx-.55)*.42);if(q<.1&&fx>.46&&fx<.93){b=vec3(.05,.055,.065);if(q<.03){b=vec3(.96,.98,1.);em=.85;}ks=.9;}if(hd>.86&&fx<.4&&ny>.46&&ny<.82)b=vec3(.03)+.16*step(.7,fract(O.x*16.));if(ny>.06&&ny<.42&&fx>.3+.25*ny&&fx<.86)b=vec3(.03)+.07*step(.75,fract(y*34.));}
   else if(VR<4.5){float q=max(abs(ax-w*.68),abs((ny-.66)*H));q=mix(q,length(vec2(ax-w*.68,(ny-.66)*H)),.45);if(q<.15){b=q<.118?LW:vec3(.05);em=q<.118?.65*smoothstep(.12,.02,q)+.1:0.;}if(fx<.47&&ny>.48&&ny<.85)b=mix(vec3(.03),vec3(.1),step(.45,fract(y*16.)));if(ny<.34)b=vec3(.07);}
   else if(VR<5.5){if(ny>.5&&ny<.84&&fx<.88){b=vec3(.03)+.05*step(.6,fract(O.x*30.))*step(.4,fract(y*30.));float q=min(length(vec2(ax-w*.58,(ny-.67)*H)),length(vec2(ax-w*.77,(ny-.67)*H)));if(q<.085){b=q<.07?LW:CR;em=q<.07?.7:0.;}}if(ny>.1&&ny<.3&&fx<.7)b=vec3(.03);}
   else{if(fx<.5&&ny>.36&&ny<.88){b=fx>.46||ny<.4||ny>.84?CR:mix(vec3(.04),vec3(.2),step(.62,fract(y*14.)));ks=.8;}if(fx>.54&&fx<.93&&ny>.52&&ny<.86){b=vec3(.1);if(abs(ny-.69)>.03&&fx>.58&&fx<.86){b=LW;em=.6;}}if(ny<.24){b=CR*.85;ks=.8;}}}
  else if(VR<.5&&z>l*.72){float ny=(y-.27)/(hd-.27),fx=ax/w;float hl1=smoothstep(.0,.03,.055-abs(ny-.72-(fx-.6)*.12)*.62)*smoothstep(.44,.47,fx)*step(l*.8,z+.25*fx);if(hl1>.1){float c1=smoothstep(.062,.05,length(vec2((fx-.6)*w,(ny-.735)*(hd-.27)))),c2=smoothstep(.055,.045,length(vec2((fx-.77)*w,(ny-.75)*(hd-.27))));b=mix(vec3(.16,.17,.19),vec3(1.,.98,.9),max(c1,c2)*.95+.05);em=max(c1,c2)*.75;ks=.9;b=mix(b,vec3(.95,.97,1.),.8*smoothstep(.012,.004,abs(ny-.655-(fx-.6)*.12)*.6));}
   float gr=smoothstep(.42,.4,fx)*smoothstep(.56,.58,ny)*smoothstep(.83,.81,ny);if(gr>.5){float q=sin(y*260.);b=mix(vec3(.03),vec3(.3,.31,.33),smoothstep(.3,.9,q)*.8);if(length(vec2(ax,(ny-.7)*(hd-.27)))<.05)b=vec3(.85,.86,.9);}
   float lw=smoothstep(.72,.7,fx)*smoothstep(.12,.14,ny)*smoothstep(.36,.34,ny);if(lw>.5)b=vec3(.035)+.05*step(.5,sin(O.x*170.));}
  if(VR>4.5&&VR<5.5&&abs(ax-.17)<.085&&n.y>.3)b=vec3(.95);
  if(VR>.5&&z<-l*.8){float ny=(y-.27)/(bt-.27),fx=ax/w,H=bt-.27,tl=0.;
   if(VR<1.5||VR>6.5)tl=step(length(vec2(ax-w*.72,(ny-.6)*H)),.085);else if(VR<2.5)tl=step(abs(ny-.78),.04)*step(fx,.92);else if(VR<3.5)tl=step(min(abs(ny-.76),abs(ny-.64)),.028)*step(.4,fx)*step(fx,.93);else if(VR<4.5)tl=step(.74,fx)*step(fx,.92)*step(abs(ny-.58),.13);else if(VR<5.5){if(abs(ny-.7)<.13&&fx<.9)b=vec3(.04);tl=step(abs(ny-.7),.095)*step(.4,fx)*step(fx,.87)*step(.12,fract(fx*6.4));}else tl=step(.8,fx)*step(fx,.95)*step(abs(ny-.62),.24);
   if(tl>.5){b=vec3(.95,.09,.06);em=.4;ks=.8;}if(ny<.24&&fx<.8)b=VR<1.5||VR>6.5?vec3(.8,.82,.86):vec3(.045);}
  else if(VR<.5&&z<-l*.74){float ny=(y-.27)/(bt-.27),fx=ax/w;float tl=smoothstep(.0,.03,.075-abs(ny-.76))*smoothstep(.5,.53,fx);if(tl>.1){b=mix(vec3(.55,.03,.03),vec3(.95,.1,.07),step(.25,fract(ny*14.)));if(fx<.62)b=vec3(.9,.88,.86);em=.35;ks=.8;}b*=1.-.7*step(fx,.8)*smoothstep(.012,.004,abs(ny-.56));if(ny<.28&&fx<.75)b=vec3(.045);}}
 /* sujeira embaixo e atrás das rodas, pintura espelhando o céu e a rua, sol forte no verniz */
 float nv0=max(dot(n,v),0.),su=0.,cro=step(.79,ks);
#ifdef FAC
 if(gl<.5&&em<.1&&Sj>.01&&f<70.){float g1=n3(vec3(O.x*4.,y*6.,z*2.6)+2.),g2=n3(O*vec3(15.,19.,13.)),g3=n3(vec3(z*23.,y*3.,O.x*9.));su=smoothstep(.86,.2,y)*(.25+.95*g1)+smoothstep(r*2.2,r*1.05,wd)*.42*g2+.35*smoothstep(-l*.7,-l,z)*g1+.16*smoothstep(.6,.95,g3)*smoothstep(1.,.4,y);su=clamp((su-.34+.42*Sj)*Sj*1.35*(.62+.6*g2),0.,.88);b=mix(b,vec3(.40,.34,.27)*(.72+.45*g2),su*(1.-cro*.5));}
 if(gl<.5&&em<.1&&f<16.)b*=1.+(hs3(floor(O*420.))-.5)*.055*smoothstep(12.,3.,f)*(1.-su)*step(.12,b.r+b.g+b.b);
#endif
 {vec3 q=reflect(-v,n);float dl=dot(D,vec3(.33)),rua=n3(vec3(q.xz*3.2,1.)),azq=atan(q.x,q.z)*4.,pr=.07+.17*hs3(vec3(floor(azq),3.,7.)),sk=smoothstep(-.015,.03,q.y-pr*step(.5,Uc.w));vec3 ce=Uc.w>.5?ceuF(vec3(q.x,max(q.y,.0),q.z)):mix(F*1.1+.2,vec3(.8,.84,.9)*(A+D*.4),smoothstep(0.,.6,q.y)),mu=q.y>0.?mix(ceuF(vec3(q.x,0.,q.z)),vec3(.34,.31,.3)*(A+D*.5),.62):vec3(.2,.2,.21)*(A*.8+D*.5)*(.7+.5*rua);
  vec3 en=mix(mu,ce,sk);float lim=(1.-su)*(1.-su),fz=pow(1.-nv0,3.4);vec3 h0=normalize(v+L);float nh=max(dot(n,h0),0.),lz=step(0.,dot(n,L));
  if(gl>.5){float k1=clamp(.16+.8*fz,0.,.92);b=vec3(.03,.045,.055);refl=vec4(en*k1+D*lz*(pow(nh,1500.)*6.+pow(nh,90.)*.22),1.-k1);ks=0.;}
  else if(em<.1){float pt=step(.12,b.r+b.g+b.b),k1=cro>.5?.62:mix(.03,.10+.75*fz,pt)*lim;refl=vec4(en*k1*(cro>.5?vec3(.95,.97,1.):vec3(1.))+D*lz*(pow(nh,1100.)*5.*max(pt,cro)+pow(nh,60.)*.18)*lim,1.-k1);ks=0.;}}
 b+=b*em*mix(2.6,.25,smoothstep(.22,.6,dot(D,vec3(.33))));}
else if(K.x>2.5&&K.x<3.5){/* cabelo */vec3 hb=C.rgb;if(K.y>.5){float q=K.y<1.5?max(smoothstep(.325,.37,O.y+.012*n3(O*vec3(300.))),smoothstep(.09,-.03,O.y)):K.y<2.5?smoothstep(.56,.64,n3(vec3(atan(O.x,O.z+.03)*11.,O.y*2.,2.))):smoothstep(.045,.06,O.z)*smoothstep(.036,.03,abs(O.x-.012))*smoothstep(.27,.29,O.y);hb=mix(hb,E,q*.92);}b=hb*c0.r;float ty=c0.b,a;wr=.2;rim=.1;if(ty>.8){float fs=c0.a>.01?c0.a*7.:atan(O.x,O.z+.02)*19.;a=n3(vec3(fs,O.y*8.,2.));float a3=n3(vec3(fs*3.1,O.y*12.,7.));b*=.62+.5*a+.22*a3;vec3 tg=normalize(cross(vec3(0.,1.,0.),n)+vec3(.0001));n=normalize(n+tg*((a-.5)*.5+(a3-.5)*.35));vec3 fd=cross(n,tg),hh=normalize(v+L);float q1=dot(fd,hh)+(a-.5)*.12,q2=q1+.16;b+=(hb*.42+vec3(.05,.053,.06))*pow(max(0.,1.-q1*q1),46.)*(.2+.9*a3)*step(0.,dot(n,L)+.2)+hb*.2*pow(max(0.,1.-q2*q2),14.)*a;ks=.06;sh=14.;}
 else if(ty>.3){float f1=ty>.45?1.:1.55;a=n3(O*vec3(80.,70.,80.)*f1);float a2=n3(O*160.*f1);n=normalize(n+(vec3(n3(O*90.*f1+4.),a,n3(O*90.*f1+11.))-.5)*.7);b*=.84+.2*a+.05*a2;ks=.09;sh=14.;a=a*.6+a2*.4;}
 else if(ty<.17){float an=atan(O.x,O.y-.185),nn=ty>.08&&ty<.12?17.:10.5;if(ty>.12)an+=.075*asin(clamp(sin(O.z*95.),-1.,1.));float gv=abs(cos(an*nn)),s2=sin(O.z*330.+O.y*120.+sin(an*nn*2.)*2.2);a=n3(O*vec3(420.));if(gv<.3)discard;b*=(.35+.6*gv)*(.72+.3*s2)*(.8+.35*a);n=normalize(n+vec3(-sin(an*nn*2.)*.3*sign(cos(an)),0.,s2*.3));ks=.12;sh=18.;}
 else{a=n3(vec3(O.x*300.,O.y*300.+O.z*120.,O.z*300.));float tw=sin(O.y*620.+atan(O.x,O.z)*3.);b*=.8+.2*a+.05*tw;ks=.1;sh=16.;}
 float al=c0.g;if(al<.14)discard;}
float nl=dot(n,L),d=max(0.,(nl+wr)/(1.+wr)),nv=max(dot(n,v),0.);vec3 h=normalize(v+L);vec3 am=(A*(.62+.38*n.y)+Gb*max(.35-n.y,0.))*occ;d*=mix(1.,occ,.75);
if(K.x>1.5&&K.x<2.5||K.x>5.5&&K.x<6.5)am+=vec3(.09,.025,.01)*max(0.,.4-abs(nl))*D;
if(K.x>.5&&K.x<6.5&&c0.r<2.5){bool pl=K.x>1.5&&K.x<2.5||K.x>5.5;float lu=dot(b,vec3(.3,.59,.11));b=max(mix(vec3(lu),b,pl?1.12:1.08),0.);vec3 sb=pow(max(b,vec3(.001)),vec3(1.16))*(pl?vec3(1.16,.9,.82):vec3(.93,.92,1.16));b=mix(sb,b,smoothstep(.05,.6,d));am+=(pl?vec3(.1,.075,.09):vec3(.06,.07,.13))*A*pow(1.-nv,2.)*smoothstep(-.1,.7,-dot(n.xz,L.xz));}
vec3 k=b*(am+D*d)+D*pow(max(dot(n,h),0.),sh)*ks*step(0.,nl)+A*b*pow(1.-nv,3.)*rim*2.;
{/* contorno do sol e luz passando pela orelha, pelo cabelo e pelo pano fino */float at=max(dot(-v,L),0.),ps=K.x>1.5&&K.x<2.5||K.x>5.5&&K.x<6.5?1.:0.,r3=pow(1.-nv,3.);at*=at;k+=D*r3*smoothstep(-.45,.5,nl)*(.05+1.05*at)*(b*.75+.25)*step(.5,K.x)*step(K.x,7.4);
 if(ps>.5){float or=K.x>5.5?smoothstep(.071,.08,abs(O.x)):0.;k+=D*vec3(1.05,.26,.12)*(at*(r3*.55+or*.62)+or*.10*max(-nl,0.));}else if(K.x>.5&&K.x<3.6)k+=D*b*at*max(-nl,0.)*(K.x>2.5?.55:.3);}
k=k*refl.a+refl.rgb;
if(GZ>0.){vec3 r=reflect(-v,n);vec3 sk=mix(vec3(.2,.21,.2),mix(F*1.05,F*vec3(.6,.75,.98),clamp(r.y*1.4,0.,1.)),smoothstep(-.06,.05,r.y));float fr=.05+.8*pow(1.-nv,4.);k=mix(k,sk,fr*GZ*1.3)+D*pow(max(dot(n,h),0.),120.)*1.6*GZ;}
float hd=max(C.a-1.,0.);k=cor(mix(k,b*1.15,clamp(C.a+c0.a,0.,1.)))+b*hd;gl_FragColor=vec4(mix(k,ceuF(-v),clamp((f-G.x)/(G.y-G.x),0.,1.)),.5);if(Ag>0.){float pr=Ag-(Y.y-W.y);if(pr<0.)discard;gl_FragColor=vec4(mix(gl_FragColor.rgb,vec3(.05,.36,.38)*(A+D*.6),clamp(.22+pr*.6,0.,.92)),.78*exp(-pr*.85));}}`);
  this.st=(g.getContextAttributes()||{}).stencil;
  /* céu: degradê, sol com brilho, nuvens em duas camadas e estrelas */
  this.K=pr(`attribute vec3 p,n;attribute vec4 c;varying vec2 q;void main(){gl_Position=vec4(p.x*2.,-p.z*2.,.9999,1.);q=vec2(p.x*2.,-p.z*2.);}`,`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 q;uniform vec3 F,U,Df,Dr,Du,L,D;uniform vec2 H;uniform float N,T;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
`+(this.g2?RUI2.replace('NOME','n2'):`float n2(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
`)+`float fb(vec2 p){return n2(p)*.5+n2(p*2.03+5.)*.25+n2(p*4.1+9.)*.14+n2(p*8.3+2.)*.07+n2(p*17.1)*.04;}
void main(){vec3 c=mix(F,U,clamp((q.y-H.x)*H.y,0.,1.));if(N>.5){vec3 d=normalize(Df+Dr*q.x+Du*q.y);float dia=smoothstep(.12,.5,max(F.b,F.r*.8)),s=max(dot(d,L),0.),y=max(d.y,0.);c=mix(F,U,pow(clamp(y*1.7,0.,1.),.55));
 vec2 az=normalize(d.xz+1e-5),al=normalize(L.xz+1e-5);float ps=pow(max(dot(az,al),0.),3.)*exp(-y*4.5);c+=D*dia*ps*vec3(.42,.2,.05)*(1.-L.y);
 c+=D*dia*(pow(s,1400.)*5.+pow(s,180.)*.42+pow(s,18.)*.2+pow(s,4.)*.07);
 if(d.y>.012){vec2 p=d.xz/(d.y+.13)*1.35+vec2(T*.007,3.);float a=fb(p+.35*vec2(n2(p*1.7),n2(p*1.7+4.)));float m=smoothstep(.45,.7,a)*smoothstep(.012,.16,d.y);float b=fb(p+L.xz*.16+.35*vec2(n2(p*1.7),n2(p*1.7+4.)));float lu=clamp((a-b)*5.+.55,0.,1.3),fi=smoothstep(.72,.46,a);
  vec3 so=mix(F*.55+U*.32,F*.8,.5),cl=D*1.12+vec3(.2,.22,.26),w=mix(so,cl,lu*.85+.15);w+=D*fi*pow(s,6.)*.9;c=mix(c,mix(F*1.6+.03,w,dia),m*.92);
  float ci=n2(vec2(p.x*.55+3.,p.y*2.8+p.x*.6))*n2(p*vec2(1.2,6.)+9.);c+=D*dia*smoothstep(.3,.75,ci)*.12*(1.-m)*smoothstep(.1,.4,d.y);
  if(dia<.6&&N<1.4){vec2 g=d.xz/(d.y+.3)*46.,i=floor(g);float st=h(i+7.);c+=vec3(.9,.94,1.)*step(.965,st)*smoothstep(.16,.02,length(fract(g)-.5))*(1.-dia/.6)*(1.-m)*(.5+.5*sin(T*2.+st*90.));}}
 float g8=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));c+=(g8-.5)/160.;}
gl_FragColor=vec4(c,1.);}`);
  this.q=1;this.lv=2;this.jump=[0,0];this.fog=[120,420];this.geo={};this.src={};
  const add=(n,v)=>{this.src[n]=v;this.geo[n]=this.vbo(v)};
  const q=(a,b,c,d,n)=>[a,b,c,a,c,d].flatMap(p=>[...p,...n,1,1,1,0]);const h=.5;
  add('box',[q([-h,-h,h],[h,-h,h],[h,h,h],[-h,h,h],[0,0,1]),q([h,-h,-h],[-h,-h,-h],[-h,h,-h],[h,h,-h],[0,0,-1]),q([h,-h,h],[h,-h,-h],[h,h,-h],[h,h,h],[1,0,0]),q([-h,-h,-h],[-h,-h,h],[-h,h,h],[-h,h,-h],[-1,0,0]),q([-h,h,h],[h,h,h],[h,h,-h],[-h,h,-h],[0,1,0]),q([-h,-h,-h],[h,-h,-h],[h,-h,h],[-h,-h,h],[0,-1,0])].flat());
  add('quad',q([-h,0,h],[h,0,h],[h,0,-h],[-h,0,-h],[0,1,0]));
  const lathe=(pr,seg)=>{const o=[];for(let i=0;i<seg;i++){const a=i/seg*6.2832,b=(i+1)/seg*6.2832;for(let j=0;j<pr.length-1;j++){const[r0,y0,n0,m0]=pr[j],[r1,y1,n1,m1]=pr[j+1];const v=(r,y,nr,ny,t)=>[r*Math.sin(t),y,r*Math.cos(t),nr*Math.sin(t),ny,nr*Math.cos(t),1,1,1,0];
   if(r0)o.push(...v(r0,y0,n0,m0,a),...v(r0,y0,n0,m0,b),...v(r1,y1,n1,m1,b));if(r1)o.push(...v(r0,y0,n0,m0,a),...v(r1,y1,n1,m1,b),...v(r1,y1,n1,m1,a))}}return o};
  const cyl=(t,k=16)=>lathe([[0,-h,0,-1],[h,-h,0,-1],[h,-h,1,h-t],[t,h,1,h-t],[t,h,0,1],[0,h,0,1]],k);/* versões leves, para poste, cano e enfeite pequeno do cenário */this.src.cylP=cyl(.5,7);this.src.cylM=cyl(.5,10);this.src.tapP=cyl(.34,7);this.src.tapM=cyl(.34,10);this.src.spsP=lathe([...Array(4)].map((_,i)=>{const a=-1.5708+i/3*3.14159,r=i%3?Math.cos(a):0;return[r/2,Math.sin(a)/2,r,Math.sin(a)]}),5);
  add('cyl',cyl(.5));add('tap',cyl(.34));add('cone',cyl(.001));
  add('sph',lathe([...Array(9)].map((_,i)=>{const a=-1.5708+i/8*3.14159,r=i%8?Math.cos(a):0;return[r/2,Math.sin(a)/2,r,Math.sin(a)]}),16));
  add('sps',lathe([...Array(6)].map((_,i)=>{const a=-1.5708+i/5*3.14159,r=i%5?Math.cos(a):0;return[r/2,Math.sin(a)/2,r,Math.sin(a)]}),7));
  add('pane',q([-h,-h,0],[h,-h,0],[h,h,0],[-h,h,0],[0,0,1]));
  g.enable(g.DEPTH_TEST);g.enable(g.CULL_FACE);g.blendFuncSeparate(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE);
  const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),gr=x.createRadialGradient(32,32,4,32,32,31);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);this.blob=this.tex(s);{const s=document.createElement('canvas');s.width=s.height=64;const x=s.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.5,'rgba(255,255,255,.42)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);this.glw=this.tex(s)}
 }
 vbo(v){const g=this.g,b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,v instanceof Float32Array?v:new Float32Array(v),g.STATIC_DRAW);return{b,n:v.length/10}}
 /* malha compacta: 24 bytes por ponto em vez de 40, para a memória dar conta da cidade inteira */
 vboC(v){if(!this.g2)return this.vbo(v);const g=this.g,n=v.length/10,B=new ArrayBuffer(n*24),f=new Float32Array(B),i8=new Int8Array(B),u16=new Uint16Array(B),F=new Float32Array(1),I=new Int32Array(F.buffer),hf=x=>{F[0]=x;const q=I[0],s=q>>16&32768,e=(q>>23&255)-112,m=q&8388607;if(e<=0)return s;return s|Math.min(31743,(e<<10)+(m+4096>>13))};
  for(let i=0,j=0;i<n;i++,j+=10){f[i*6]=v[j];f[i*6+1]=v[j+1];f[i*6+2]=v[j+2];for(let k=0;k<3;k++)i8[i*24+12+k]=Math.round(Math.max(-1,Math.min(1,v[j+3+k]))*127);for(let k=0;k<4;k++)u16[i*12+8+k]=hf(v[j+6+k])}
  const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,B,g.STATIC_DRAW);return{b,n,k:1}}
 /* o arranjo de cada malha é montado uma vez só */
 bind(o){if(o.pai)o=o.pai;const g=this.g;if(this.g2){if(o.va){g.bindVertexArray(o.va);return}o.va=g.createVertexArray();g.bindVertexArray(o.va)}g.bindBuffer(g.ARRAY_BUFFER,o.b);if(o.k){for(let i=0;i<3;i++)g.enableVertexAttribArray(i);g.vertexAttribPointer(0,3,g.FLOAT,false,24,0);g.vertexAttribPointer(1,3,g.BYTE,true,24,12);g.vertexAttribPointer(2,4,g.HALF_FLOAT,false,24,16);return}[3,3,4].forEach((n,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,40,[0,12,24][i])})}
 batch(){const E=this,parts=[],at=[],B0={gr:0,add(sh,p,s,c,ry=0,em=0,rx=0,rz=0){const s9=sh==='box'&&!ry&&!rx&&!rz&&s[0]>7&&s[2]>7&&s[1]>2.4?[p[0]-s[0]/2,p[0]+s[0]/2,p[2]-s[2]/2,p[2]+s[2]/2,p[1]-s[1]/2,p[1]+s[1]/2]:0;if(E.rl){const d=Math.max(Math.abs(s[0]),Math.abs(s[2]));if(sh==='cyl'||sh==='tap'){if(d<1.1)sh+=d<.36?'P':'M'}else if(sh==='sps'&&d<.6)sh='spsP'}if(E.bv&&typeof sh==='string'){const q=E.fino(sh,s,c,em);if(q){sh=q.v;c=q.c}}const m=M4.trs(p,s,ry,rx,rz),v=typeof sh==='string'?E.src[sh]:sh,o=new Float32Array(v.length);if(typeof c==='string')c=hex(c);
   for(let i=0;i<v.length;i+=10){const x=v[i],y=v[i+1],z=v[i+2],a=v[i+3]/s[0]**2,b=v[i+4]/s[1]**2,d=v[i+5]/s[2]**2;o[i]=m[0]*x+m[4]*y+m[8]*z+m[12];o[i+1]=m[1]*x+m[5]*y+m[9]*z+m[13];o[i+2]=m[2]*x+m[6]*y+m[10]*z+m[14];
    let nx=m[0]*a+m[4]*b+m[8]*d,ny=m[1]*a+m[5]*b+m[9]*d,nz=m[2]*a+m[6]*b+m[10]*d;const l=Math.hypot(nx,ny,nz)||1;o[i+3]=nx/l;o[i+4]=ny/l;o[i+5]=nz/l;if(c){o[i+6]=c[0];o[i+7]=c[1];o[i+8]=c[2]}else{o[i+6]=v[i+6];o[i+7]=v[i+7];o[i+8]=v[i+8]}o[i+9]=em===-28?v[i+9]:em}parts.push(o);at.push([p[0],p[2],Math.max(s[0],s[2]),B0.gr,s9]);return this},
  camadas(tr){const r=VSO.monta(E,parts,at,tr);parts.length=at.length=0;return r},
  bruto(){const o=new Float32Array(parts.reduce((a,p)=>a+p.length,0));let k=0;for(const p of parts){o.set(p,k);k+=p.length}parts.length=at.length=0;return o},
  /* divide em blocos para desenhar só o que a câmera vê */
  chunks(cp){const m=new Map();parts.forEach((o,i)=>{const[x,z,q]=at[i],k=q>64?'big':Math.floor(x/64)+','+Math.floor(z/64);let c=m.get(k);if(!c)m.set(k,c={p:[],n:0,x:Math.floor(x/64)*64+32,z:Math.floor(z/64)*64+32,big:k==='big'});c.p.push(o);c.n+=o.length});parts.length=at.length=0;const r=[...m.values()].map(c=>{const a=new Float32Array(c.n);let i=0;for(const o of c.p){a.set(o,i);i+=o.length}return{v:cp?E.vboC(a):E.vbo(a),x:c.x,z:c.z,big:c.big,bb:EST.cx(a),bx:E.cxa?E.cxa(a):0}});return{list:r,n:r.reduce((a,c)=>a+c.v.n,0)}},
  build(){const n=parts.reduce((a,p)=>a+p.length,0),o=new Float32Array(n);let k=0;for(const p of parts){o.set(p,k);k+=p.length}parts.length=0;return E.vbo(o)}};return B0}
 tex(c){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);const p=!(c.width&c.width-1)&&!(c.height&c.height-1);if(p)g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,p?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t}
 /* nitidez: segue a tela, o degrau do ajuste automático e o limite de pontos desenhados */
 tam(){const c=this.cv,T=this.TM||(this.TM={n:0,w:1,h:1});if(T.n--<=0||T.p!==c.parentNode){T.n=45;T.p=c.parentNode;T.w=c.clientWidth;T.h=c.clientHeight}return T}
 dens(){const T=this.tam(),d=Math.min(devicePixelRatio||1,this.hd?2.25:1.75)*this.q;return this.mp?Math.min(d,Math.sqrt(this.mp*1e6/Math.max(1,T.w*T.h))):d}
 /* céu por último: só pinta onde nada tampou */
 ceu(){if(!this.ceuP)return;this.ceuP=0;const g=this.g;g.useProgram(this.K.p);g.disable(g.BLEND);g.depthMask(false);g.disable(g.CULL_FACE);this.bind(this.geo.quad);g.drawArrays(g.TRIANGLES,0,6);g.enable(g.CULL_FACE);g.depthMask(true);this.cur=null;this.mode=9}
 free(o){if(!o)return;if(o.va)this.g.deleteVertexArray(o.va);o.b?this.g.deleteBuffer(o.b):this.g.deleteTexture(o)}
 begin(eye,to,fov,sky,{amb=[.62,.66,.74],sun=[.62,.58,.5],dir=[.45,.8,.4],fog=[120,420],top,nu,near=.3,rol=0,vp,mbk=1,ky=1,ceuD=0}={}){
  const g=this.g,c=this.cv,d=this.dens(),TA=this.tam();let w=Math.max(1,TA.w*d|0),h=Math.max(1,TA.h*d|0);if(c.width!==w||c.height!==h){c.width=w;c.height=h}if(vp){w=vp[0];h=vp[1]}
  g.depthMask(true);g.disable(g.BLEND);g.viewport(0,0,w,h);g.clearColor(...sky,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT|g.STENCIL_BUFFER_BIT);const as=w/h;if(as<1)fov=2*Math.atan(Math.tan(fov/2)*Math.min(1.5,1/Math.sqrt(as)));
  this.nr=near;this.mbk=mbk;this.rlc=Math.cos(rol);this.rls=Math.sin(rol);this.V=M4.mul(this.Pj=M4.persp(fov,as,near,900),this.Vw=rol?M4.mul(M4.trs([0,0,0],[1,1,1],0,0,-rol),M4.look(eye,to)):M4.look(eye,to));this.sky=sky;this.fog=fog;const l=Math.hypot(...dir);
  const pit=Math.atan2(eye[1]-to[1],Math.hypot(eye[0]-to[0],eye[2]-to[2])),tf=Math.tan(fov/2);this.eye=eye;this.cam={to,tf,as};
  g.useProgram(this.K.p);g.depthMask(false);this.bind(this.geo.quad);g.uniform3fv(this.K.u.F,sky);g.uniform3fv(this.K.u.U,top||sky.map((v,i)=>v*[.55,.7,.95][i]));g.uniform2f(this.K.u.H,Math.tan(pit)/tf,tf*1.5);{const u=this.K.u;g.uniform1f(u.N,nu?1+(typeof W!=='undefined'&&W.ch||0):0);if(nu){let f=[to[0]-eye[0],to[1]-eye[1],to[2]-eye[2]],q=Math.hypot(...f);f=f.map(v=>v/q);const m=Math.hypot(f[0],f[2])||1e-4,r=[-f[2]/m,0,f[0]/m],U=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];if(rol){const a=r.slice(),b=U.slice();for(let i=0;i<3;i++){r[i]=a[i]*this.rlc+b[i]*this.rls;U[i]=b[i]*this.rlc-a[i]*this.rls}}const vy=(v,k)=>[v[0]*k,v[1]*k*ky,v[2]*k];g.uniform3fv(u.Df,vy(f,1));g.uniform3fv(u.Dr,vy(r,tf*as));g.uniform3fv(u.Du,vy(U,tf));g.uniform3fv(u.L,dir.map(x=>x/l));g.uniform3fv(u.D,sun);g.uniform1f(u.T,(window.VCLK||performance.now()/1000)%4000)}}this.ceuP=ceuD?1:0;if(!ceuD){g.disable(g.CULL_FACE);g.drawArrays(g.TRIANGLES,0,6);g.enable(g.CULL_FACE)}g.depthMask(true);
  this.Uc=[...(top||sky.map((v,i)=>v*[.55,.7,.95][i])).slice(0,3),nu?1:0];for(const P of[this.T,this.P,this.S]){g.useProgram(P.p);g.uniformMatrix4fv(P.u.V,false,this.V);g.uniform3fv(P.u.F,sky);g.uniform2fv(P.u.G,fog);if(P.u.Uc)g.uniform4fv(P.u.Uc,this.Uc)}
  g.uniform2fv(this.S.u.Z,this.jump);g.uniform3fv(this.S.u.Y,eye);g.uniform1f(this.S.u.Q,0);this.gl=0;g.uniform3fv(this.S.u.L,dir.map(x=>x/l));g.uniform3fv(this.S.u.A,amb);g.uniform3fv(this.S.u.D,sun); this.sun=dir.map(x=>x/l);this.lit=Math.min(1,(amb[1]+sun[1])*.85);{const u=this.P.u;g.useProgram(this.P.p);g.uniform3fv(u.Y,eye);g.uniform3fv(u.L,this.sun);g.uniform3fv(u.A,amb);g.uniform3fv(u.D,sun);g.uniform1f(u.X,0);g.useProgram(this.S.p)}this.cur=null;this.mode=0;this.fr=(this.fr||0)+1}
 pix(){if(this.mode!==2){const g=this.g;g.useProgram(this.P.p);if(this.mode===1&&!this.sh){g.disable(g.BLEND);g.depthMask(true)}this.mode=2;this.cur=null}}
 solid(){if(this.mode){this.g.useProgram(this.S.p);this.g.disable(this.g.BLEND);this.g.depthMask(true);this.mode=0;this.cur=null}}
 set(o){if(o.pai)o=o.pai;if(this.cur!==o){this.bind(o);this.cur=o}}
 static(o){if(o.list){const e=this.eye,t=this.cam.to,fx=t[0]-e[0],fz=t[2]-e[2],l=Math.hypot(fx,fz)||1;for(const c of o.list){if(c.bb&&(!VSO.ve(this.V,c.bb)||VSO.dist(e,c.bb)>this.fog[1]+20))continue;const dx=c.x-e[0],dz=c.z-e[2],d=(dx*fx+dz*fz)/l;if(c.big||d>-48&&Math.hypot(dx,dz)<this.fog[1]+46&&(d<90||Math.abs(dx*fz-dz*fx)/l<d*1.25+48))this.static(c.v)}return}this.solid();const g=this.g,u=this.S.u;this.set(o);g.uniformMatrix4fv(u.M,false,M4.trs([0,0,0],[1,1,1]));g.uniform3f(u.S,1,1,1);g.uniform4f(u.C,1,1,1,0);g.drawArrays(g.TRIANGLES,o.i0|0,o.n)}
 draw(sh,p,s,c,ry=0,rx=0,rz=0,py=0,em=0){if(sh==='box')sh=this.finoG(s);this.solid();const g=this.g,u=this.S.u,o=this.geo[sh];this.set(o);g.uniformMatrix4fv(u.M,false,M4.trs(p,s,ry,rx,rz,py));g.uniform3f(u.S,s[0],s[1],s[2]);g.uniform4f(u.C,c[0],c[1],c[2],em);g.drawArrays(g.TRIANGLES,0,o.n)}
 /* textura: plana por padrão; rx=PI/2 fica em pé virada para +Z girada por ry */
 quad(t,p,s,{ry=0,rx=0,col=[1,1,1,1],write=false,two=false}={}){const g=this.g,u=this.T.u;if(this.mode!==1){g.useProgram(this.T.p);g.enable(g.BLEND);this.mode=1;this.cur=null}g.depthMask(write);if(two)g.disable(g.CULL_FACE);this.set(this.geo.quad);g.bindTexture(g.TEXTURE_2D,t);g.uniformMatrix4fv(u.M,false,M4.trs(p,[s[0],1,s[1]],ry,rx));g.uniform4fv(u.C,col);g.drawArrays(g.TRIANGLES,0,6);if(two)g.enable(g.CULL_FACE)}
 proj(p){const v=this.V,w=v[3]*p[0]+v[7]*p[1]+v[11]*p[2]+v[15];return[(v[0]*p[0]+v[4]*p[1]+v[8]*p[2]+v[12])/w*.5+.5,.5-(v[1]*p[0]+v[5]*p[1]+v[9]*p[2]+v[13])/w*.5,w]}
 /* raio da câmera por um ponto da tela (0..1) */
 ray(nx,ny){const e=this.eye,{to,tf,as}=this.cam;let f=[to[0]-e[0],to[1]-e[1],to[2]-e[2]],l=Math.hypot(...f);f=f.map(v=>v/l);const rl=Math.hypot(f[0],f[2]),r=[-f[2]/rl,0,f[0]/rl],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]],a=(nx*2-1)*tf*as,b=(1-ny*2)*tf;return[0,1,2].map(i=>f[i]+r[i]*a+u[i]*b)}
 sign(txt,bg,fg,w=512,h=128){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let f=h*.7;x.font=`800 ${f}px "Raga Titulo",Arial`;f*=Math.min(1,w*.9/x.measureText(txt).width);x.font=`800 ${f}px "Raga Titulo",Arial`;x.fillText(txt,w/2,h*.54);return this.tex(c)}
}
