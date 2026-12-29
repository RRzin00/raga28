/* Editor de nomes e lista em arquivo. */

const nmBt=()=>'';
const nmOp=()=>`<h3 style="margin:18px 0 8px">Nomes</h3><button data-a="nmed" style="width:100%;margin-top:10px">Editar nomes</button>`;
const nmLgs=()=>{const e=$('lgs');if(!e)return;const v=e.value;e.innerHTML=LG.filter(l=>l.d<9).map(l=>`<option value="${l.id}">${esc(l.p)}: ${esc(l.n)}</option>`).join('');if(v)e.value=v};
const nmPerg=()=>{};
/* ---------- editor ---------- */
let NMQ='';
function nmLista(){const q=nz(NMQ.trim()),o=[];const li=(k,i,n,s)=>`<button class="li nml" data-a="nme" data-v="${k}:${i}"><span class="g">${esc(n)}<small>${esc(s)}</small></span><span class="mut" style="flex:none">Mudar</span></button>`;
 for(const l of LG)if(l.id!=='zz1'&&(!q||nz(l.n+' '+l.p).includes(q)))o.push([0,li('l',l.id,l.n,'Campeonato, '+l.p)]);
 for(const c of CB)if(!c.tmp&&(q?nz(c.n).includes(q):G&&lg(c.lg)===lg(C().lg)||!G&&c.lg==='br1'))o.push([q?1:-1,li('c',c.i,c.n,'Clube, '+(lg(c.lg)?.p||''))]);
 if(q.length>2)for(let i=0;i<BASE;i++)if(PL[i].c>=0&&nz(PL[i].n).includes(q)){o.push([2,li('j',i,PL[i].n,'Jogador, '+CB[PL[i].c].n)]);if(o.length>140)break}
 return o.sort((a,b)=>a[0]-b[0]).slice(0,60).map(x=>x[1]).join('')||'<p>Nada com esse nome.</p>'}
const nmQt=()=>['c','l','j'].reduce((a,k)=>a+Object.keys(NMS[k][NMS.m]).length,0);
A.nmed=()=>{sheet(`<h1>Editar nomes</h1><p class="mut" style="margin:4px 0 10px">Mude o nome de qualquer clube, campeonato ou jogador. ${nmQt()?`Você já mudou ${nmQt()}.`:''}</p><label for="nmq">Procure um clube, um campeonato ou um jogador</label><input id="nmq" autocomplete="off" value="${esc(NMQ)}"><div id="nmr" style="margin:10px 0 14px">${nmLista()}</div><div class="wrap"><label class="btn">Carregar lista<input type="file" id="nmf" accept=".txt,text/plain" style="position:absolute;width:1px;height:1px;opacity:0"></label>${nmQt()?'<button data-a="nmbx">Baixar as minhas</button><button data-a="nmz">Voltar aos do jogo</button>':''}</div><p class="mut" style="margin:8px 0 0">A lista é um arquivo de texto com um nome por linha, assim: ${esc(CB[0].n)} = Meu Time</p>`)};
document.addEventListener('input',e=>{if(e.target.id==='nmq'){NMQ=e.target.value;$('nmr').innerHTML=nmLista()}});
const nmAt=(k,i)=>k==='c'?CB[i].n:k==='l'?lg(i).n:PL[i].n,nmPoe=(k,i,n)=>{n=(n||'').replace(/[<>\n\r=]/g,'').trim().slice(0,30);const o=NMS[k][NMS.m];if(n)o[i]=n;else delete o[i];if(k==='j'&&G&&G.nc&&G.nc[i]){delete G.nc[i];delete NAMES[i]}};
A.nme=v=>{const[k,i]=v.split(':'),n=nmAt(k,i);sheet(`<h1>Mudar nome</h1><label for="nmn">Novo nome para ${esc(n)}</label><input id="nmn" maxlength="30" autocomplete="off" value="${esc(n)}"><div class="row" style="margin-top:12px"><button data-a="nmed">Voltar</button><button class="pri" data-a="nms" data-v="${esc(v)}">Salvar</button></div>${NMS[k][NMS.m][i]?`<button data-a="nmv" data-v="${esc(v)}" style="width:100%;margin-top:10px">Voltar ao nome do jogo</button>`:''}`)};
const nmFim=t=>{if(G)draw();clubs();nmLgs();A.nmed();toast(t)};
A.nms=v=>{const[k,i]=v.split(':'),n=$('nmn').value.trim();if(!n)return toast('Escreva um nome.');if(n===nmAt(k,i))return A.nmed();nmMuda(()=>nmPoe(k,i,n));nmFim('Nome trocado.')};
A.nmv=v=>{const[k,i]=v.split(':');nmMuda(()=>nmPoe(k,i,''));nmFim('Voltou ao nome do jogo.')};
A.nmz=()=>{nmMuda(()=>{for(const k of['c','l','j'])NMS[k][NMS.m]={}});nmFim('Todos voltaram aos nomes do jogo.')};
const nmOrig=(k,i)=>k==='c'?(NOMR()?rN(CB[i]):NMC[i]||rN(CB[i])):k==='l'?(NOMR()?rN(lg(i)):NLG[i]||rN(lg(i))):NOMR()?rN(PL[i]):NMJ[i]||rN(PL[i]);
A.nmbx=()=>{const L=[];for(const k of['l','c','j'])for(const i in NMS[k][NMS.m])L.push(`${nmOrig(k,i)} = ${NMS[k][NMS.m][i]}`);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\n')],{type:'text/plain'}));a.download='raga28-nomes.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('Lista enviada para os seus downloads.')};
/* lista: "nome de agora = nome novo" */
function nmCarrega(t){const M=new Map(),bota=(n,k,i)=>{const q=nmN(n||'');if(q&&!M.has(q))M.set(q,[k,i])};for(const l of LG){bota(l.n,'l',l.id);bota(nmOrig('l',l.id),'l',l.id)}for(const c of CB)if(!c.tmp){bota(c.n,'c',c.i);bota(nmOrig('c',c.i),'c',c.i)}for(let i=0;i<BASE;i++){bota(PL[i].n,'j',i);bota(nmOrig('j',i),'j',i)}const F=[];let er=0;for(const l of t.split(/\r?\n/).slice(0,2e4)){const m=l.match(/^\s*(.+?)\s*=\s*(.+?)\s*$/);if(!m)continue;const a=M.get(nmN(m[1]));a?F.push([...a,m[2]]):er++}return{F,er}}
document.addEventListener('change',e=>{if(e.target.id!=='nmf')return;const f=e.target.files[0];if(!f)return;if(f.size>2e6)return toast('Arquivo grande demais.');const r=new FileReader();r.onload=()=>{const{F,er}=nmCarrega(String(r.result));if(!F.length)return toast('Não achei nenhum nome do jogo nessa lista.');nmMuda(()=>{for(const q of F)nmPoe(...q)});nmFim(`${F.length} ${F.length===1?'nome trocado':'nomes trocados'}${er?`. ${er} ${er===1?'linha ficou':'linhas ficaram'} de fora`:''}.`)};r.readAsText(f)});
