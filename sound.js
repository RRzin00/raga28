/* Som gerado na hora, sem arquivos de áudio. Aqui fica a mesa: volumes, limitador, camadas contínuas e peças curtas. Os sons em si estão em fsom.js. */
/* F: receitas; B: sons prontos na memória; n: camadas tocando; viv: peças curtas tocando agora */
const SFX={ac:null,on:true,n:{},F:{},B:{},pd:new Set(),lo:new Set(),viv:0,vol:{mus:.7,tor:.7,efe:.7},
 /* música, torcida e efeitos -> compressor -> corte suave: a saída nunca passa de 0,92 (-0,7 dBFS) */
 mesa(A){const g=v=>{const q=A.createGain();q.gain.value=v;return q},c=A.createDynamicsCompressor(),p=g(.85),w=A.createWaveShaper(),k=new Float32Array(1025);
  for(let i=0;i<1025;i++){const x=i/512-1,a=Math.abs(x);k[i]=a<.68?x:Math.sign(x)*(.68+.3*Math.tanh((a-.68)/.3))}
  c.threshold.value=-8;c.knee.value=6;c.ratio.value=5;c.attack.value=.004;c.release.value=.2;w.curve=k;
  this.bus={mus:g(this.vol.mus),tor:g(this.vol.tor),efe:g(this.vol.efe)};for(const b of Object.values(this.bus))b.connect(c);this.out=g(this.on?1:0);c.connect(p).connect(w).connect(this.out).connect(A.destination)},
 init(){if(this.ac||!this.on)return this.ac;try{const A=this.ac=new(window.AudioContext||webkitAudioContext)();this.mesa(A);const b=this.buf=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.96+(Math.random()*2-1)*.04;d[i]=l*6}clearInterval(this.tm);this.tm=setInterval(()=>this.ronda(),300)}catch{this.ac=null}return this.ac},
 /* iPhone: o som só abre no fim de um toque e pode travar depois de uma ligação ou de bloquear a tela */
 acorda(){if(!this.on||!this.init())return;const A=this.ac;if(A.state==='running'){this.tr=0;return}
  if(!this.mudo){this.mudo=1;try{const s=A.createBufferSource();s.buffer=A.createBuffer(1,1,22050);s.connect(A.destination);s.start()}catch{}}
  const p=A.resume();p&&p.catch&&p.catch(()=>{});const t=performance.now();if(!this.tr)this.tr=t;else if(t-this.tr>5000){/* não voltou mesmo com toques: abre outro */this.tr=0;this.mudo=0;try{A.close()}catch{}this.ac=null;this.n={};this.viv=0;this.init();this.ac&&this.ac.resume()?.catch?.(()=>{})}},
 set(v){this.on=!!v;const o=typeof G!=='undefined'&&G&&G.opt||{},N=[0,.35,.7,1];this.vol={mus:N[o.vmu??2],tor:N[o.vto??2],efe:N[o.vef??2]};if(this.out){const t=this.ac.currentTime;this.out.gain.setTargetAtTime(v?1:0,t,.03);for(const k in this.bus)this.bus[k].gain.setTargetAtTime(this.vol[k],t,.05)}if(v){this.init();const p=this.ac&&this.ac.resume();p&&p.catch&&p.catch(()=>{})}},
 ok(){return this.on&&this.ac&&this.ac.state==='running'},
 /* ---------- sons gravados na memória, fora da linha principal ---------- */
 pede(...L){for(const k of L)if(this.F[k]&&!this.B[k])this.pd.add(k);if(this.pd.size&&!this.oc)this.grava();return this.B[L[0]]},
 async grava(){this.oc=1;while(this.pd.size){const k=this.pd.values().next().value;try{const b=await this.faz(this.F[k]);if(this.pd.has(k))this.B[k]=b}catch(e){console.warn('som',k,e);delete this.F[k]}this.pd.delete(k)}this.oc=0},
 larga(k){delete this.B[k];this.pd.delete(k)},
 async faz(q){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,X=q.l?q.x??1:0;let C;for(const s of[q.sr||24000,44100])try{C=new O(1,Math.ceil((q.d+X)*s),s);break}catch{}
  const o=C.createGain();o.connect(C.destination);await q.f(C,o);const b=await new Promise((r,e)=>{C.oncomplete=v=>r(v.renderedBuffer);const p=C.startRendering();p&&p.catch&&p.catch(e)});
  const x=b.getChannelData(0),s=b.sampleRate,n=Math.round(q.d*s),m=x.length-n;let y=x;
  /* laço sem emenda: a sobra do fim entra no começo (somada, se for música; cruzada, se for textura) */
  if(q.l){y=x.slice(0,n);for(let i=0;i<m;i++){const u=i/m;y[i]=q.l==='m'?x[i]+x[n+i]:x[i]*Math.sin(u*1.5708)+x[n+i]*Math.cos(u*1.5708)}}
  else{const a=Math.min(48,n),e=Math.min(n,Math.round(s*(q.fim||.02)));for(let i=0;i<a;i++)y[i]*=i/a;for(let i=0;i<e;i++)y[n-1-i]*=i/e}
  /* volume igual para todos: mede o trecho de 60 ms mais forte (ou a média, nos laços) */
  const J=Math.round(s*.06);let mx=0,tt=0;for(let i=0;i<n;i+=J){let e=0;const f=Math.min(n,i+J);for(let j=i;j<f;j++)e+=y[j]*y[j];tt+=e;mx=Math.max(mx,e/(q.l?J:Math.min(J,f-i)))}
  const k=(q.v||.2)/(Math.sqrt(q.l?tt/n:mx)||1),h=.62;for(let i=0;i<n;i++){const v=y[i]*k,a=Math.abs(v);y[i]=a<h?v:Math.sign(v)*(h+.3*Math.tanh((a-h)/.3))}
  if(y===x)return b;const r=C.createBuffer(1,n,s);r.getChannelData(0).set(y);return r},
 /* ---------- camadas contínuas: chame a cada quadro; somem sozinhas quando ninguém chama ---------- */
 cam(k,som,v,o={}){if(!this.ok())return;const A=this.ac,t=A.currentTime;let c=this.n[k];if(c&&c.som!==som){this.tira(k,o.tr||.4);c=null}
  if(!c){if(v<.004)return;const b=this.B[som]||this.pede(som);if(!b)return;const s=A.createBufferSource(),g=A.createGain();s.buffer=b;s.loop=true;g.gain.value=0;let u=s,n=2,l,p;if(o.lp){l=A.createBiquadFilter();l.type='lowpass';l.frequency.value=o.lp;l.Q.value=.5;u=u.connect(l);n++}if(o.pan!==undefined&&A.createStereoPanner){p=A.createStereoPanner();u=u.connect(p);n++}u.connect(g).connect(this.bus[o.b||'efe']);const e=o.em?o.em(b)%b.duration:Math.random()*b.duration;s.start(t,e);c=this.n[k]={s,g,l,p,som,no:n,a:0,t0:t-e,d:b.duration,z:t,v:t}}
  c.v=t;if(v>=.004)c.z=t;else v=0;if(Math.abs(v-c.a)>.003+c.a*.03||!v&&c.a){c.a=v;c.g.gain.setTargetAtTime(v,t,o.t||.2)}
  if(c.l&&o.lp&&Math.abs(o.lp/(c.lp||1)-1)>.04){c.lp=o.lp;c.l.frequency.setTargetAtTime(o.lp,t,.12)}if(c.p&&Math.abs(o.pan-(c.pn??9))>.03){c.pn=o.pan;c.p.pan.setTargetAtTime(o.pan,t,.08)}if(o.r&&Math.abs(o.r-(c.r||1))>.004){c.r=o.r;c.s.playbackRate.setTargetAtTime(o.r,t,.06)}return c},
 tira(k,T=.12){const c=this.n[k];if(!c)return;delete this.n[k];if(c.x)return c.x(T);const t=this.ac.currentTime;try{c.g.gain.setTargetAtTime(0,t,T/4);c.s.onended=()=>c.g.disconnect();c.s.stop(t+T*1.7)}catch{}},
 ronda(){if(!this.ok())return;const t=this.ac.currentTime;for(const k in this.n){const c=this.n[k];if(t-c.v>1.4||t-c.z>3)this.tira(k,.4)}this.menu&&this.menu()},
 /* poucos nós: quantos existem agora (9 da mesa) */
 nos(){let n=9+this.viv;for(const k in this.n)n+=this.n[k].no||2;return n},
 quiet(){for(const k in this.n)this.tira(k,.14);if(this.ac){const t=this.ac.currentTime;for(const q of this.lo)try{q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(0,t,.04);q.s.stop(t+.25)}catch{}}this.cala&&this.cala()},
 /* ---------- peças curtas ---------- */
 cabe(n){return this.viv+n<=32},
 toca(som,v,o={}){if(!this.ok())return;const b=this.B[som]||this.pede(som);if(!b||!this.cabe(3)&&!o.imp)return;const A=this.ac,s=A.createBufferSource(),g=A.createGain(),t=A.currentTime+(o.w||0);let n=2,u=s;s.buffer=b;s.playbackRate.value=o.r||1;g.gain.value=v;if(o.pan&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=o.pan;u=u.connect(p);n++}u.connect(g).connect(this.bus[o.b||'efe']);s.start(t);if(o.ate){g.gain.setValueAtTime(v,t+o.ate);g.gain.setTargetAtTime(0,t+o.ate,o.cai||.3);s.stop(t+o.ate+(o.cai||.3)*6)}this.viv+=n;const q={s,g};if(b.duration>1.2||o.w)this.lo.add(q);s.onended=()=>{this.viv-=n;this.lo.delete(q);g.disconnect()};return q},
 tone(f,d,v=.2,type='sine',f2,w=0){if(!this.ok()||!this.cabe(2))return;const A=this.ac,o=A.createOscillator(),g=A.createGain(),t=A.currentTime+w;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.006,d/4));g.gain.exponentialRampToValueAtTime(.001,t+d);g.gain.linearRampToValueAtTime(0,t+d+.015);o.connect(g).connect(this.bus.efe);this.viv+=2;o.onended=()=>{this.viv-=2;g.disconnect()};o.start(t);o.stop(t+d+.02)},
 burst(f,d,v,w=0,type='bandpass'){if(!this.ok()||!this.cabe(3))return;const A=this.ac,s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime+w;s.buffer=this.buf;s.loop=true;l.type=type;l.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.001,t+d);g.gain.linearRampToValueAtTime(0,t+d+.015);s.connect(l).connect(g).connect(this.bus.efe);this.viv+=3;s.onended=()=>{this.viv-=3;g.disconnect()};s.start(t,Math.random()*1.5);s.stop(t+d+.02)},
 /* nomes usados no jogo inteiro; os que faltam aqui estão em fsom.js */
 crowd(){},kick(){},whistle(){},post(){},goal(){},ooh(){},ui(){},cash(){},bad(){},engine(){},city(){},step(){},music(){},rotor(){}};
for(const e of['pointerdown','pointerup','touchend','click','keydown'])addEventListener(e,()=>SFX.acorda(),{capture:true,passive:true});
{const v=()=>{const A=SFX.ac;if(!A)return;if(document.hidden)A.suspend().catch(()=>{});else if(SFX.on&&A.state!=='running'){SFX.tr=0;A.resume().catch(()=>{})}};document.addEventListener('visibilitychange',v);addEventListener('pageshow',v);addEventListener('focus',v)}
