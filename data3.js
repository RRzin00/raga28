/* Atualização 2027: clubes novos, quem subiu e caiu e transferências. Vale para carreiras começadas em 2027. */
window.DATA+=`
@zz1;Outros clubes;Outros;9;
Maringá;rk;66;|||
Ferroviária;mw;66;|||
Santa Cruz;rk;66;|||
Inter de Limeira;rw;65;|||
Troyes;bw;73;Patrick Beach|||
Le Mans;ry;72;|Yasser Larouci||Louis Mafouta
Marítimo;gr;69;|||
Académico de Viseu;kw;68;|||
ADO Den Haag;gy;69;|||Yannick Eduardo
Cambuur;yb;68;|||
Willem II;rb;67;|||
Erzurumspor;bw;71;|||
Amedspor;rg;71;|||Mbaye Diagne^
Çorum FK;rk;70;|||
Deportivo Madryn;yk;66;|||
Godoy Cruz;bw;69;|||
Beveren;yb;69;|||
Kortrijk;rw;69;|||
Lommel;gw;68;|||
`;
const UP27={
 /* liga: [saem, para onde vão, entram] */
 br1:['Botafogo,Internacional,Remo,Chapecoense','br2','Novorizontino,Juventude,Vila Nova,Fortaleza'],br2:['Avaí,Londrina,América-MG,Ponte Preta','zz1','Maringá,Ferroviária,Santa Cruz,Inter de Limeira'],
 en1:['West Ham,Burnley,Wolves','en2','Coventry City,Ipswich Town,Hull City'],es1:['Girona,Mallorca,Real Oviedo','es2','Racing Santander,Deportivo La Coruña,Málaga'],it1:['Cremonese,Hellas Verona,Pisa','it2','Venezia,Frosinone,Monza'],de1:['Wolfsburg,Heidenheim,FC St. Pauli','de2','Schalke 04,SV Elversberg,SC Paderborn'],
 fr1:['Nantes,Metz','zz1','Troyes,Le Mans'],pt1:['AVS,Tondela','zz1','Marítimo,Académico de Viseu'],nl1:['Volendam,NAC Breda,Heracles','zz1','ADO Den Haag,Cambuur,Willem II'],tr1:['Antalyaspor,Kayserispor,Fatih Karagümrük','zz1','Erzurumspor,Amedspor,Çorum FK'],ar1:['Aldosivi,Estudiantes Río Cuarto','zz1','Deportivo Madryn,Godoy Cruz'],be1:['Dender','zz1','Beveren,Kortrijk,Lommel']};
/* Destino: posição Nome [nota] ; se já existe no jogo ele se transfere, senão ocupa uma vaga */
const TR27=`
Athletico-PR:D Gilberto,D Dantas,A Jorge Rivaldo,A Kerwin Vargas
Atlético-MG:D Léo Duarte,M Fred 77,M Kevin Castaño,A Thiago Borbas
Bahia:G Guido Herrera,D Marco Moreno,M Lautaro López,A Alejo Véliz
Botafogo:G Warleson,G Gabriel Batista,D Lucas Monzón,D Arthur Chaves,M Domingos Andrade,A Danilo Pereira,A Tiquinho Soares,A Hakim Ziyech 78
Chapecoense:D Bruno Tubarão,D Heitor,D Fernando,M Yago Felipe,M Rosivan,M Max Alves,A Franco Rossi,A Dylan Borrero
Corinthians:M Jesse Lingard,M Zakaria Labyad 76
Coritiba:D Fabricio Bustos,M Richard,M Nicolás Fonseca,A Brian Ocampo
Cruzeiro:D Gabriel Rojas,D Matías Viña 79,M Zé Lucas,A Gabriel Pec 81,A João Costa,A Lucho Rodríguez 79,A Wesley 79
Flamengo:A Joaquín Freitas,A Anthony Valencia
Fluminense:D Thiago Silva 80,A Hulk,D Guilherme Arana 79
Grêmio:D Diego Caito,D Wallace,D Walter Kannemann,M Danilo Barbosa,M Filip Krovinović,A Matheus Nascimento,A Jovane Cabral,A Bruno Rodrigues 77,M Mandaca
Internacional:G Matheus Cunha@Cruzeiro,D Guillermo Maripán,M Calebe,M Niclas Eliasson,A Antonio Sanabria
Mirassol:D Elias,D Gabriel Knesowitsch,M Japa,M Wallisson,M Gustavo Cazonatti,A Bruno Santos,A Fernandinho,A Gustavo Silva@Vitória SC,A Zé Roberto
Palmeiras:G Bruno Bertinato,D Alexander Barboza
RB Bragantino:M Patrick,A Wallace Yan
Remo:D Matheus Felipe,D Zé Ivaldo,M Edson Fernando
Santos:D Rodinei,M Arthur@Grêmio,M Lima,M Philippe Coutinho 79,A Everton Cebolinha
São Paulo:D Aurélio Buta,D Pedro Lima,D Domingos Duarte,D Iago Borduchi,M Newton@Botafogo,A Victor Sá 77
Vasco:D Gabriel Pereira,D Paulinho@América-MG,D Cuiabano 77,M Santiago Sosa,M Alan Lescano,A Facundo Colidio,A Bruno Duarte 77,A Carlos Vinícius
Vitória:D Fabiano Souza,D Emanuel Brítez,D Darlan,D Carlos Terán,M Walace,M Tomás Pochettino,A Nacho Laquintana,A Alex Bruno
Novorizontino:D Marcelo Hermes,A Perotti,M Neto Moura
Vila Nova:D César Martins,M Lourenço,M Marquinhos Gabriel
Londrina:A Willian Bigode
Cuiabá:M Sandry
Manchester City:M Enzo Fernández,M Elliot Anderson,A Iliman Ndiaye
Chelsea:M Morgan Rogers,D Maxence Lacroix,D Marco Palestra
Liverpool:A Bradley Barcola,M Lucca Brughmans 77
Real Madrid:A Yan Diomande,D Marc Cucurella
Barcelona:A Anthony Gordon,A Gabriel Jesus
Milan:A Gonçalo Ramos,A Diego Moreira
Arsenal:M Bruno Guimarães
Tottenham:M Sandro Tonali,M Mateus Fernandes,D Jan Paul van Hecke
Aston Villa:A Ibrahim Mbaye 79
Juventus:A Nick Woltemade,M Pape Matar Sarr
Ipswich Town:A Zian Flemming
Newcastle:A Matias Fernandez-Pardo,A Bazoumana Touré
Crystal Palace:D Ben Chilwell
Valencia:M Harvey Elliott 79
Inter:D Djed Spence,M Curtis Jones
Paris Saint-Germain:A Ferran Torres
Wolfsburg:A Fabian Reese
Braga:M Denis Huseinbašić
Rennes:A Boulaye Dia
Le Havre:A Josh Maja
Venezia:M Toma Bašić
Racing Santander:A Yassir Zabiri
Livres:M Ganso@Fluminense,A Yuri Alberto@Corinthians,G Sergio Rochet@Internacional,M Everton Ribeiro@Bahia,M Bruno Henrique@Internacional,M Thiago Maia@Internacional
`;
/* aplica sempre na mesma ordem, para carreiras salvas reabrirem iguais */
function update27(v=1){const by=n=>n==='Athletic Club'?CB.find(c=>rN(c)===n&&c.lg==='es1'):CB.find(c=>rN(c)===n),miss=[];for(const k in UP27){const[o,to,i]=UP27[k],L=lg(k),T=lg(to);for(const n of o.split(',')){const c=by(n);if(!c){miss.push(n);continue}L.cl=L.cl.filter(x=>x!==c.i);T.cl.push(c.i);c.lg=to}for(const n of i.split(',')){const c=by(n);if(!c){miss.push(n);continue}const F=lg(c.lg);F.cl=F.cl.filter(x=>x!==c.i);L.cl.push(c.i);c.lg=k}}
 for(const T of[TR27,TR27B])for(const l of T.trim().split('\n')){const[cn,r]=l.split(/:(.*)/),c=cn==='Livres'?{i:-2}:by(cn);if(!c){miss.push(cn);continue}for(const t of r.split(',')){const m=t.match(/^([GDMA]) (.*?)(?:@(.*?))?(?: (\d+))?$/),[,P,n,from,o]=m,zn=nz(n),cand=PL.filter(p=>(p.n===n||T===TR27B&&pz(p)===zn)&&p.p===(T===TR27B?P:p.p)&&p.c>=0&&p.c!==c.i&&(!from||rN(CB[p.c])===from)),p=cand.length===1||from?cand[0]:cand.find(p=>p.p===P&&CB[p.c].lg.slice(0,2)===CB[c.i]?.lg.slice(0,2))||(n.includes(' ')?cand[0]:null);
  if(c.i>=0&&CP[c.i].some(i=>PL[i].n===n||T===TR27B&&sameN(pz(PL[i]),zn))){continue}
  if(p){if(c.i===-2){CP[p.c].splice(CP[p.c].indexOf(p.i),1);p.c=-2}else moveP(p,c.i);if(o)p.o=+o;continue}if(c.i===-2)continue;
  const q=CP[c.i].map(i=>PL[i]).filter(p=>p.p===P&&!p.new).sort((a,b)=>(/ \d+$/.test(b.n)-/ \d+$/.test(a.n))||a.o-b.o)[0];if(!q||T===TR27B&&!/ \d+$/.test(q.n)){if(T===TR27)miss.push(n);continue}q.n=n;q.new=1;q.o=+o||Math.max(q.o,Math.round(CB[c.i].base-1));q.e=1}}
 if(v>1)syncBR();
 return miss}
