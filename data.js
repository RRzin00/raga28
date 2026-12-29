/* Banco de dados. Uma linha por clube:
   Nome;cores;força;goleiros|defensores|meias|atacantes
   Cores: r vermelho b azul w branco k preto g verde y amarelo o laranja s celeste m grená n marinho v roxo p rosa
   Sufixos do jogador: +3 / -2 ajuste sobre a força do clube, * jovem, ^ veterano.
   Vagas sem nome conhecido viram "Goleiro 2", "Meia 5" etc. e podem ser renomeadas no jogo.
   Linha de liga: @id;Nome;País;divisão;id da liga de baixo */
window.DATA=`
@br1;Brasileirão Série A;Brasil;1;br2
Flamengo;rk;83;Rossi,Dyogo Alves*-9|Varela,Emerson Royal,Léo Ortiz+1,Léo Pereira+1,Danilo^,Vitão,Alex Sandro^,Ayrton Lucas|Erick Pulgar,Jorginho+1,De la Cruz+1,Evertton Araújo*-4,Saúl,Arrascaeta+4,Jorge Carrascal,Lucas Paquetá+3|Pedro+3,Bruno Henrique^,Samuel Lino+1,Gonzalo Plata,Luiz Araújo,Everton Cebolinha
Palmeiras;gw;82;Carlos Miguel,Marcelo Lomba^-6|Giay*,Khellven,Gustavo Gómez+2,Murilo,Bruno Fuchs,Piquerez+1,Jefté*-3|Marlon Freitas+1,Andreas Pereira+2,Lucas Evangelista,Emiliano Martínez,Maurício,Felipe Anderson,Allan*-2|Vitor Roque*+4,Flaco López+3,Paulinho+1,Ramón Sosa,Jhon Arias+3
Cruzeiro;bw;80;Cássio^,Matheus Cunha-2|Fagner^-2,William,Fabrício Bruno+2,Lucas Villalba,Jonathan Jesus*-1,Kaiki*+1|Lucas Romero,Lucas Silva,Gerson+3,Matheus Pereira+4,Christian,Matheus Henrique|Kaio Jorge+3,Keny Arroyo*,Wanderson-1,Luis Sinisterra
Botafogo;kw;78;Raul-2,Léo Linck-1|Vitinho+1,Alexander Barboza+1,Bastos,Alex Telles+1,Mateo Ponte*-1|Danilo+3,Newton-1,Allan^-1,Álvaro Montoro*+2,Santi Rodríguez+1,Cristian Medina+1|Arthur Cabral+1,Matheus Martins,Artur+1,Joaquín Correa
Fluminense;mg;79;Fábio^+1,Vitor Eudes-8|Samuel Xavier^,Guga-1,Ignácio,Juan Freytes,Jemmes,Renê^-1|Martinelli+2,Hércules+1,Nonato,Lucho Acosta+3,Ganso^,Savarino+2,Facundo Bernal|Germán Cano^+1,John Kennedy+1,Agustín Canobbio+1,Kevin Serna,Yeferson Soteldo-1
Vasco;kw;77;Léo Jardim+3,Daniel Fuzato-5|Paulo Henrique+1,Puma Rodríguez,Robert Renan,Carlos Cuesta+1,Lucas Freitas,Lucas Piton|Hugo Moura-1,Cauan Barros*+1,Tchê Tchê,Thiago Mendes^,Johan Rojas|Andrés Gómez+2,Nuno Moreira+1,Adson-1,Brenner,David-1,Claudio Spinelli
Corinthians;wk;78;Hugo Souza+3,Felipe Longo*-9|Matheuzinho+1,Gustavo Henrique+1,André Ramalho^,Gabriel Paulista^,João Pedro Tchoca*-3,Matheus Bidu,Fabrizio Angileri-1|Raniele,Breno Bidon*+2,André Carrillo^,Rodrigo Garro+3|Yuri Alberto+4,Memphis Depay+4,Vitinho-1,Gui Negão*,Kaio César*-1
São Paulo;wr;77;Rafael+2,Carlos Coronel-2|Cédric Soares^,Arboleda^+1,Alan Franco+1,Sabino,Nahuel Ferraresi-1,Enzo Díaz,Wendell|Marcos Antônio+2,Pablo Maia+1,Damián Bobadilla+1,Danielzinho+1,Luan-2|Lucas Moura^+2,Jonathan Calleri+2,Luciano+1,Gonzalo Tapia,Ferreirinha,André Silva
Santos;wk;76;Gabriel Brazão+3,Diógenes-6|Igor Vinícius,Zé Ivaldo,Adonis Frías,Luan Peres,Gonzalo Escobar,Vinicius Lira*|João Schmidt,Willian Arão^,Zé Rafael+1,Neymar^+7,Benjamín Rollheiser+1,Gabriel Menino,Gabriel Bontempo*+1|Gabigol+3,Álvaro Barreal+2,Rony,Thaciano,Lautaro Díaz-1
Atlético-MG;kw;78;Everson+1,Gabriel Delfim-7|Natanael,Lyanco,Ruan Tressoldi+1,Vitor Hugo-1,Junior Alonso^+1,Renan Lodi+2|Alan Franco+1,Maycon,Igor Gomes,Gustavo Scarpa+1,Bernard^,Victor Hugo+1,Alexsander+1|Hulk^+2,Dudu^,Tomás Cuello+1,Reinier-1
Bahia;bw;79;Ronaldo-1,João Paulo-2|Gilberto^,Santiago Arias^-1,David Duarte,Kanu-1,Ramos Mingo+1,Luciano Juba+3|Caio Alexandre+1,Jean Lucas+2,Everton Ribeiro^+2,Nicolás Acevedo,Erick,Rodrigo Nestor-1,Michel Araújo-1|Willian José^+1,Erick Pulga+2,Ademir+1,Everaldo-1,Kike Olivera
Internacional;rw;77;Sergio Rochet+2,Anthoni-3|Bruno Gomes+1,Gabriel Mercado^,Victor Gabriel*+2,Juninho-2,Alexandro Bernabei+3|Thiago Maia,Alan Rodríguez,Alan Patrick^+4,Bruno Henrique^,Bruno Tabata,Ronaldo-1|Rafael Borré+2,Johan Carbonero+2,Vitinho
Grêmio;bk;77;Weverton^+2,Gabriel Grando-3|Marcos Rocha^-1,João Pedro-1,Wagner Leonardo+1,Gustavo Martins*,Fabián Balbuena^,Marlon+1|Arthur+3,Mathías Villasanti+2,Miguel Monsalve*+1,Franco Cristaldo+1,Edenilson^-1,Dodi-1|Carlos Vinícius+3,Cristian Pavón,Francis Amuzu+1,Martin Braithwaite^+2,Tetê+1,José Enamorado
RB Bragantino;wr;75;Cleiton+3,Tiago Volpi^|José Hurtado,Agustín Sant'Anna,Pedro Henrique,Alix Vinicius,Gustavo Marques,Juninho Capixaba+2|Gabriel,Eric Ramires,Lucas Barbosa+1,Gustavo Neves*,Fabinho,Matheus Fernandes|Eduardo Sasha^+1,Isidro Pitta+1,Henry Mosquera*,Vinicinho*-1
Mirassol;yg;75;Walter^+2,Alex Muralha^-1|Lucas Ramon,Daniel Borges^-1,João Victor+1,Willian Machado,Reinaldo^+3|Neto Moura+1,José Aldo,Gabriel Pires-1,Chico Kim|Negueba+1,Alesson+1,Carlos Eduardo
Athletico-PR;rk;74;Santos^+1,Mycael*|Benavídez,Arthur Dias*,Aguirre,Léo Pelé,Lucas Esquivel+1|Felipinho*-1,Bruno Zapelli+2,Jádson,Luiz Gustavo|Kevin Viveros+3,Stiven Mendoza+1,Julimar*,Leozinho
Coritiba;gw;72;Pedro Morisco*+1,Pedro Rangel-2|Tinga^,Maicon^,Jacy+1,Bruno Melo,João Almeida|Sebastián Gómez+1,Wallisson,Josué^+2,Vini Paulista-1|Pedro Rocha+2,Lucas Ronier*+1,Lavega,Breno Lopes+1,Keno^
Vitória;rk;74;Lucas Arcanjo+2,Gabriel Vasconcelos-2|Nathan Mendes,Camutanga,Lucas Halter,Edu,Ramon,Jamerson|Willian Oliveira,Baralhas+1,Ronald Lopes,Matheuzinho+2,Aitor Cantalapiedra|Renato Kayzer+2,Erick+1,Renzo López-1,Osvaldo^
Remo;nw;71;Marcelo Rangel^+2,Ygor Vinhas-1|Marcelinho,João Lucas,Klaus^,Kayky Almeida*,Marllon^,Sávio|Zé Ricardo,Patrick de Paula+1,Leonel Picco,Vitor Bueno+1,Jáderson+1|Yago Pikachu^+1,Alef Manga+1,João Pedro,Nico Ferreira
Chapecoense;gw;70;Rafael Santos,Léo Vieira+1|Everton,João Paulo,Victor Caetano,Bruno Leonardo+1,Eduardo Doma,Walter Clar+1|Camilo,Higor Meritão,Jean Carlos^+1,Rafael Carvalheira,Giovanni Augusto^|Bolasie^+1,Ítalo Vargas,Marcinho+1,Neto Pessoa
@br2;Brasileirão Série B;Brasil;2;
Fortaleza;br;73;Brenno|Mancuso,Brítez,Kuscevic,Bruno Pacheco^|Lucas Sasha,Pochettino+1,Pierre|Moisés,Deyverson^,Lucero
Ceará;kw;71;Bruno Ferreira,Richard^|Fabiano Souza,Marllon,Willian Machado,Matheus Bahia|Dieguinho,Lourenço,Vina^+1,Lucas Mugni^|Pedro Raul,Galeano,Pedro Henrique
Juventude;gw;69;Jandrei|Rodrigo Sam,Marcos Paulo,Alan Ruschel^|Caíque,Mandaca,Nenê^|Gilberto^,Taliari
Sport;rk;70;Caíque França|Matheus Alexandre,Ramon Menezes|Zé Lucas*+2,Lucas Lima^,Christian Rivera|Chrystian Barletta+1,Pablo
Goiás;gw;69;Tadeu^+3|Lucas Ribeiro,Luiz Felipe|Lucas Rodrigues,Rodrigo Andrade|Anselmo Ramon^,Wellington Rato
Criciúma;yk;68;Alisson|Rodrigo Fagundes^,Marcinho|Trindade,Jean Carlos|Jhonata Robert,Nicolas^
Novorizontino;yk;69;Jordi|Dantas,Patrick|Luís Oyama,Rômulo+1|Robson^,Waguininho^
Cuiabá;yg;68;||Denilson|
Atlético-GO;rk;68;|Alix|Shaylon|Lelê
América-MG;gk;68;Gustavo|Ricardo Silva,Marlon|Miquéias,Elizari|Willian Bigode^,Fabinho
Vila Nova;rw;67;Helton Leite^|Tiago Pagnussat^,Willian Formiga|João Vieira|Gabriel Poveda
Avaí;bw;67;|Eduardo Brock^|Marquinhos Gabriel^|
CRB;rw;67;Matheus Albino|Fábio Alemão,Matheus Ribeiro|Danielzinho,Gegê|Mikael,Douglas Baggio
Operário-PR;kw;66;Elias|Allan Godói|Boschilia|
Athletic Club;kw;65;|Sidimar|David Braga|Ronaldo Tavares
Botafogo-SP;rk;65;|||
Ponte Preta;kw;65;|||Elvis^
Londrina;sw;64;|||
Náutico;rw;65;|||Paulo Sérgio^
São Bernardo;yk;64;|||
@en1;Premier League;Inglaterra;1;en2
Arsenal;rw;88;David Raya+1,Kepa Arrizabalaga-6|Ben White-2,Jurriën Timber,William Saliba+2,Gabriel Magalhães+2,Riccardo Calafiori-2,Piero Hincapié-3,Cristhian Mosquera*-5,Myles Lewis-Skelly*-5|Declan Rice+3,Martín Zubimendi,Martin Ødegaard+1,Mikel Merino-3,Eberechi Eze-1,Ethan Nwaneri*-8|Bukayo Saka+3,Viktor Gyökeres,Kai Havertz-1,Gabriel Martinelli-2,Leandro Trossard-3,Noni Madueke-4,Gabriel Jesus-6
Manchester City;sw;87;Gianluigi Donnarumma+4,James Trafford-6|Rico Lewis*-6,Matheus Nunes-3,Rúben Dias+2,Joško Gvardiol+1,Abdukodir Khusanov*-3,John Stones-3,Nathan Aké-4,Nico O'Reilly*-3,Marc Guéhi|Rodri+4,Bernardo Silva,Phil Foden+1,Tijjani Reijnders-1,Nico González-3,Mateo Kovačić^-4,Rayan Cherki*|Erling Haaland+5,Jérémy Doku,Savinho*-4,Omar Marmoush-2,Antoine Semenyo
Liverpool;rw;87;Alisson+3,Giorgi Mamardashvili-3|Conor Bradley*-5,Jeremie Frimpong-3,Virgil van Dijk^+2,Ibrahima Konaté-1,Joe Gomez-5,Milos Kerkez*-4,Andrew Robertson^-4|Ryan Gravenberch+1,Alexis Mac Allister+1,Dominik Szoboszlai+1,Florian Wirtz*+2,Curtis Jones-5,Wataru Endo^-8|Mohamed Salah^+2,Alexander Isak+1,Hugo Ekitiké+1,Cody Gakpo-2,Federico Chiesa-7
Chelsea;bw;85;Robert Sánchez-2,Filip Jørgensen-7|Reece James+1,Malo Gusto-3,Wesley Fofana-3,Levi Colwill,Trevoh Chalobah-1,Marc Cucurella+1,Jorrel Hato*-5|Moisés Caicedo+4,Enzo Fernández+2,Cole Palmer+4,Roméo Lavia-4,Andrey Santos*-3|João Pedro+1,Pedro Neto,Estêvão*+1,Liam Delap*-4,Alejandro Garnacho*-3,Jamie Gittens*-5
Tottenham;wn;82;Guglielmo Vicario+1,Antonín Kinský*-6|Pedro Porro+2,Cristian Romero+4,Micky van de Ven+3,Kevin Danso-1,Destiny Udogie,Djed Spence-1|João Palhinha+1,Rodrigo Bentancur-1,Lucas Bergvall*-2,Pape Matar Sarr-1,Xavi Simons*+1,James Maddison+1,Conor Gallagher|Dominic Solanke,Richarlison-1,Mohammed Kudus+2,Dejan Kulusevski+1,Randal Kolo Muani-1,Mathys Tel*-4
Manchester United;rk;83;Senne Lammens*,Altay Bayındır-6|Diogo Dalot-1,Noussair Mazraoui-1,Matthijs de Ligt,Lisandro Martínez,Leny Yoro*-3,Harry Maguire^-1,Luke Shaw-2,Patrick Dorgu*-3|Bruno Fernandes+4,Casemiro^,Kobbie Mainoo*-1,Manuel Ugarte-3,Mason Mount-3|Bryan Mbeumo+2,Matheus Cunha+2,Benjamin Šeško*-1,Amad Diallo,Joshua Zirkzee-5
Newcastle;kw;83;Nick Pope,Aaron Ramsdale-4|Tino Livramento,Kieran Trippier^-2,Sven Botman-1,Fabian Schär^,Malick Thiaw,Dan Burn^-1,Lewis Hall*-1|Bruno Guimarães+4,Sandro Tonali+3,Joelinton,Joe Willock-4,Lewis Miley*-5,Jacob Ramsey-2|Anthony Gordon+1,Nick Woltemade,Yoane Wissa-1,Harvey Barnes-1,Anthony Elanga-1,Jacob Murphy-2
Aston Villa;ms;82;Emiliano Martínez+4,Marco Bizot^-5|Matty Cash,Ezri Konsa+2,Pau Torres,Tyrone Mings^-3,Lucas Digne^-1,Ian Maatsen-2|Boubacar Kamara+1,Youri Tielemans+2,John McGinn,Morgan Rogers+3,Amadou Onana,Emiliano Buendía-2|Ollie Watkins+2,Leon Bailey-3,Tammy Abraham-1
Brighton;bw;80;Bart Verbruggen+1,Jason Steele^-8|Mats Wieffer-1,Joël Veltman^-2,Jan Paul van Hecke+2,Lewis Dunk^-1,Ferdi Kadıoğlu+1,Maxim De Cuyper-1|Carlos Baleba*+2,Yasin Ayari*,Diego Gómez-1,Jack Hinshelwood*-1,James Milner^-6|Kaoru Mitoma+2,Danny Welbeck^+1,Georginio Rutter,Yankuba Minteh*+1,Brajan Gruda*-3,Charalampos Kostoulas*-6
Nottingham Forest;rw;80;Matz Sels^+1,John Victor-4|Ola Aina,Nikola Milenković+2,Murillo+3,Morato-3,Neco Williams|Elliot Anderson+3,Ibrahim Sangaré,Morgan Gibbs-White+3,Nicolás Domínguez-1,Douglas Luiz|Chris Wood^+1,Callum Hudson-Odoi,Igor Jesus,Dan Ndoye,Omari Hutchinson-2,Taiwo Awoniyi-4
Crystal Palace;br;80;Dean Henderson+1,Walter Benítez-3|Daniel Muñoz+3,Maxence Lacroix+1,Chris Richards,Tyrick Mitchell,Jaydee Canvot*-8|Adam Wharton*+3,Daichi Kamada-1,Will Hughes-3,Jefferson Lerma-2|Jean-Philippe Mateta+2,Ismaïla Sarr+2,Yéremy Pino,Eddie Nketiah-3,Brennan Johnson,Jørgen Strand Larsen
Bournemouth;rk;79;Đorđe Petrović,Will Dennis-12|Adam Smith^-3,James Hill-3,Marcos Senesi+1,Bafodé Diakité,Adrien Truffert|Tyler Adams+1,Alex Scott*+1,Lewis Cook-1,Ryan Christie-2|Justin Kluivert+1,Evanilson,Marcus Tavernier+1,Eli Junior Kroupi*,David Brooks-3,Amine Adli-2
Brentford;rw;78;Caoimhín Kelleher+2,Hákon Valdimarsson-7|Michael Kayode*+1,Kristoffer Ajer,Nathan Collins+1,Sepp van den Berg,Rico Henry,Keane Lewis-Potter|Jordan Henderson^,Yehor Yarmoliuk*,Mikkel Damsgaard+1,Mathias Jensen,Vitaly Janelt|Igor Thiago+4,Kevin Schade+2,Dango Ouattara+2,Reiss Nelson-3
Fulham;wk;79;Bernd Leno^+1,Benjamin Lecomte^-7|Kenny Tete,Timothy Castagne-1,Joachim Andersen+1,Calvin Bassey,Antonee Robinson+2,Ryan Sessegnon|Saša Lukić,Sander Berge,Alex Iwobi+2,Emile Smith Rowe,Tom Cairney^-4,Josh King*-3|Raúl Jiménez^+1,Rodrigo Muniz,Harry Wilson+2,Samuel Chukwueze,Kevin*
Everton;bw;79;Jordan Pickford+4,Mark Travers-7|Jake O'Brien,James Tarkowski^+1,Jarrad Branthwaite+2,Michael Keane^-1,Vitaliy Mykolenko-1,Séamus Coleman^-6|Idrissa Gueye^+1,James Garner+1,Kiernan Dewsbury-Hall+2,Tim Iroegbunam*-3,Carlos Alcaraz-2|Iliman Ndiaye+3,Jack Grealish+3,Beto,Thierno Barry*-2,Dwight McNeil-1
West Ham;ms;77;Mads Hermansen,Alphonse Areola^|Aaron Wan-Bissaka+2,Kyle Walker-Peters-1,Jean-Clair Todibo+1,Max Kilman,Konstantinos Mavropanos,El Hadji Malick Diouf*|Mateus Fernandes*+2,Tomáš Souček,Soungoutou Magassa*-1,Freddie Potts*-3|Jarrod Bowen+5,Crysencio Summerville+1,Callum Wilson^-1,Valentín Castellanos+1,Pablo
Wolves;ok;75;José Sá^+1,Sam Johnstone^-2|Matt Doherty^-3,Santiago Bueno,Toti Gomes+1,Ladislav Krejčí+1,Hugo Bueno,David Møller Wolfe-1|André+2,João Gomes+3,Jean-Ricner Bellegarde,Mateus Mané*-2|Hwang Hee-chan+1,Tolu Arokodare,Rodrigo Gomes*-1
Leeds;wy;76;Lucas Perri+1,Karl Darlow^-3|Jayden Bogle,Joe Rodon+1,Pascal Struijk+1,Jaka Bijol,Gabriel Gudmundsson,James Justin|Ethan Ampadu+1,Anton Stach+2,Ao Tanaka+1,Sean Longstaff,Ilia Gruev-2,Brenden Aaronson|Dominic Calvert-Lewin+2,Noah Okafor+1,Wilfried Gnonto,Daniel James,Lukas Nmecha,Joël Piroe-2
Burnley;ms;73;Martin Dúbravka^+1,Max Weiß*-5|Kyle Walker^+1,Maxime Estève+3,Hjalmar Ekdal,Axel Tuanzebe,Quilindschy Hartman+1,Lucas Pires|Josh Cullen+1,Lesley Ugochukwu+1,Florentino Luís+3,Hannibal Mejbri+1,Josh Laurent^-1|Jaidon Anthony+3,Zian Flemming+1,Lyle Foster,Jacob Bruun Larsen,Loum Tchaouna*,Armando Broja
Sunderland;rw;77;Robin Roefs*+3,Anthony Patterson-4|Nordi Mukiele+1,Trai Hume,Omar Alderete+2,Dan Ballard,Reinildo+1,Luke O'Nien-4|Granit Xhaka^+5,Noah Sadiki*+2,Enzo Le Fée+2,Habib Diarra+1,Chris Rigg*-3|Brian Brobbey+1,Wilson Isidor,Chemsdine Talbi*,Simon Adingra,Bertrand Traoré-1,Eliezer Mayenda*-2
@en2;Championship;Inglaterra;2;
Coventry City;sw;72;Carl Rushworth|Milan van Ewijk+1,Bobby Thomas+1,Liam Kitching,Jay Dasilva|Matt Grimes+1,Jack Rudoni,Victor Torp|Haji Wright+2,Brandon Thomas-Asante+1,Ellis Simms,Tatsuhiro Sakamoto
Middlesbrough;rw;71;Sol Brynn|Luke Ayling^,Dael Fry,Callum Brittain|Hayden Hackney+4,Aidan Morris+1|Tommy Conway+1,Morgan Whittaker,David Strelec
Ipswich Town;bw;73;Alex Palmer,Christian Walton|Dara O'Shea+1,Jacob Greaves+1,Leif Davis+2,Darnell Furlong|Azor Matusiwa,Jack Taylor,Marcelino Núñez+1|Jaden Philogene+2,George Hirst,Jack Clarke+1,Sindre Walle Egeli*
Southampton;rw;72;Gavin Bazunu,Alex McCarthy^|Ryan Manning,Taylor Harwood-Bellis+2,Jack Stephens^,Welington|Flynn Downes+1,Shea Charles*+1,Caspar Jander|Adam Armstrong,Léo Scienza+2,Ross Stewart,Cameron Archer
Leicester City;bw;71;Jakub Stolarczyk,Asmir Begović^|Ricardo Pereira^,Wout Faes,Jannik Vestergaard^,Luke Thomas|Harry Winks,Oliver Skipp,Jeremy Monga*|Abdul Fatawu+4,Patson Daka,Jordan Ayew^,Stephy Mavididi
Millwall;nw;69;Lukas Jensen|Jake Cooper^+1,Tristan Crama+1|Casper De Norre,Billy Mitchell|Mihailo Ivanović+1,Femi Azeez
Hull City;ok;69;Ivor Pandur|Lewie Coyle,Charlie Hughes+1|Regan Slater,Matt Crooks|Oli McBurnie+2,Joe Gelhardt+1
Birmingham City;bw;70;James Beadle|Christoph Klarer+1,Alex Cochrane|Tomoki Iwata,Paik Seung-ho+1,Demarai Gray|Jay Stansfield+2,Kyogo Furuhashi,Patrick Roberts
Wrexham;rw;69;Arthur Okonkwo,Danny Ward|Max Cleworth,Conor Coady|Ben Sheaf,Lewis O'Brien,Matty James^|Kieffer Moore^+1,Nathan Broadhead+1,Josh Windass+1,Ollie Palmer^
Derby County;wk;68;|Matt Clarke||Carlton Morris+2,Patrick Agyemang+1
Watford;yr;69;Egil Selvik||Imran Louza+3,Giorgi Chakvetadze+1|Luca Kjerrumgaard+1
Bristol City;rw;69;Radek Vítek|Rob Dickie,Zak Vyner|Jason Knight,Max Bird|Anis Mehmeti+2,Scott Twine,Emil Riis
Stoke City;rw;69;Viktor Johansson+2|Ben Wilmot||Sorba Thomas+2,Divin Mubama
QPR;bw;68;Paul Nardi|Jimmy Dunne+1|Sam Field|Rumarn Burrell+1,Ilias Chair+1
Swansea City;wk;68;Lawrence Vigouroux|Ben Cabango,Josh Tymon|Gonçalo Franco|Žan Vipotnik+3,Ronald
Preston;wn;68;Daniel Iversen|Jordan Storey,Andrew Hughes|Alfie Devine|Michael Smith,Daniel Jebbison
Sheffield United;rw;70;Michael Cooper+1|Harrison Burrows+1,Japhet Tanganga|Sydie Peck*+1,Gustavo Hamer+3|Tyrese Campbell,Callum O'Hare+1,Tom Cannon
West Brom;nw;69;||Isaac Price+2,Alex Mowatt|Josh Maja,Aune Heggebø,Mikey Johnston
Norwich City;yg;69;Vladan Kovačević|Kellen Fisher*,José Córdoba|Kenny McLean^|
Charlton;rw;66;Thomas Kaminski^|Lloyd Jones|Greg Docherty|Tyreece Campbell
Blackburn;bw;67;Aynsley Pears|||Yuki Ohashi,Todd Cantwell+1
Portsmouth;bw;66;Nicolas Schmid|||Colby Bishop
Oxford United;yn;66;Jamie Cumming||Cameron Brannagan+1|
Sheffield Wednesday;bw;62;||Barry Bannan^+3|
@es1;La Liga;Espanha;1;es2
Real Madrid;wv;88;Thibaut Courtois^+3,Andriy Lunin-4|Trent Alexander-Arnold-1,Dani Carvajal^-4,Éder Militão+1,Antonio Rüdiger^-1,Dean Huijsen*-2,Raúl Asencio*-6,Álvaro Carreras-2,Ferland Mendy-4|Aurélien Tchouaméni,Federico Valverde+3,Jude Bellingham+3,Eduardo Camavinga-2,Arda Güler*-1,Dani Ceballos-6|Kylian Mbappé+5,Vinícius Júnior+3,Rodrygo,Franco Mastantuono*-5,Brahim Díaz-4,Gonzalo García*-8
Barcelona;bm;88;Joan García+1,Wojciech Szczęsny^-4|Jules Koundé,Ronald Araújo-3,Pau Cubarsí*,Eric García-2,Andreas Christensen-5,Alejandro Balde-2,João Cancelo-3|Frenkie de Jong+1,Pedri+4,Gavi*-3,Fermín López,Dani Olmo,Marc Casadó*-6|Lamine Yamal*+5,Raphinha+3,Robert Lewandowski^,Ferran Torres-2,Marcus Rashford-2
Atlético de Madrid;rw;85;Jan Oblak^+2,Juan Musso-6|Marcos Llorente,Nahuel Molina-3,José María Giménez-1,Robin Le Normand-1,Dávid Hancko,Marc Pubill*-4,Matteo Ruggeri-3|Pablo Barrios*+1,Koke^-2,Johnny Cardoso-3,Álex Baena|Julián Alvarez+4,Antoine Griezmann^+1,Alexander Sørloth-1,Giuliano Simeone,Thiago Almada-2,Nico González-2,Ademola Lookman
Athletic Club;rw;81;Unai Simón+3,Álex Padilla*-7|Jesús Areso-1,Andoni Gorosabel-3,Dani Vivian+1,Aitor Paredes,Aymeric Laporte+1,Yuri Berchiche^-1,Yeray^-3|Mikel Jauregizar*+1,Íñigo Ruiz de Galarreta^,Oihan Sancet+2,Mikel Vesga-3,Unai Gómez*-3|Nico Williams*+5,Iñaki Williams,Gorka Guruzeta-2,Álex Berenguer-1,Robert Navarro
Villarreal;yb;81;Luiz Júnior,Arnau Tenas-4|Santiago Mouriño+1,Juan Foyth,Renato Veiga,Rafa Marín-1,Sergi Cardona,Alfonso Pedraza-1|Santi Comesaña+1,Dani Parejo^-1,Pape Gueye+1,Thomas Partey+1,Alberto Moleiro*+2|Gerard Moreno^+1,Georges Mikautadze+1,Nicolas Pépé+1,Tajon Buchanan,Ayoze Pérez,Tani Oluwaseyi-1
Real Betis;gw;80;Álvaro Valles,Pau López-1|Héctor Bellerín-1,Aitor Ruibal-2,Marc Bartra^,Diego Llorente,Natan+1,Valentín Gómez*,Ricardo Rodríguez^-2,Junior Firpo-1|Sofyan Amrabat,Marc Roca-1,Pablo Fornals+2,Isco^+3,Giovani Lo Celso+1,Nelson Deossa,Sergi Altimira-2|Antony+4,Cucho Hernández+1,Abde Ezzalzouli+1,Cédric Bakambu^-3,Chimy Ávila-3
Real Sociedad;bw;79;Álex Remiro+3,Unai Marrero-7|Jon Aramburu*+1,Igor Zubeldia,Jon Martín*-1,Duje Ćaleta-Car,Sergio Gómez,Aihen Muñoz-1|Beñat Turrientes*-1,Jon Gorrotxategi*,Luka Sučić,Brais Méndez+1,Carlos Soler,Pablo Marín*-2|Mikel Oyarzabal+4,Takefusa Kubo+3,Ander Barrenetxea+1,Gonçalo Guedes+1,Orri Óskarsson*-1
Valencia;wk;77;Julen Agirrezabala+1,Stole Dimitrievski-1|Thierry Correia,Dimitri Foulquier^-2,César Tárrega*+1,José Copete,Mouctar Diakhaby,José Gayà+2,Jesús Vázquez-1|Pepelu+1,Javi Guerra*+2,André Almeida,Baptiste Santamaria,Filip Ugrinic|Hugo Duro+1,Diego López*+1,Luis Rioja+1,Arnaut Danjuma,Dani Raba-2,Largie Ramazani
Sevilla;wr;77;Odysseas Vlachodimos+1,Ørjan Nyland^-1|Juanlu Sánchez*+1,José Ángel Carmona+1,Tanguy Nianzou-1,Marcão,César Azpilicueta^-1,Kike Salas*,Gabriel Suazo|Lucien Agoumé+2,Djibril Sow,Nemanja Gudelj^-1,Batista Mendy,Joan Jordán-3|Isaac Romero,Akor Adams+1,Rubén Vargas+2,Alexis Sánchez^,Chidera Ejuke
Girona;rw;77;Paulo Gazzaniga^,Marc-André ter Stegen^+4|Arnau Martínez+1,Hugo Rincón*,Vitor Reis*+2,Daley Blind^,David López^-3,Alejandro Francés-1,Álex Moreno^|Iván Martín,Axel Witsel^-1,Azzedine Ounahi+2,Donny van de Beek-1|Viktor Tsygankov+2,Cristhian Stuani^-1,Vladyslav Vanat+1,Bryan Gil,Joel Roca*
Celta;sw;78;Ionuț Radu,Iván Villar-3|Javi Rueda*,Javi Rodríguez*,Carl Starfelt+1,Marcos Alonso^+1,Óscar Mingueza+2,Sergio Carreira|Ilaix Moriba+1,Fran Beltrán-1,Hugo Sotelo*,Miguel Román*-1,Hugo Álvarez*|Borja Iglesias+2,Iago Aspas^+3,Ferran Jutglà+1,Williot Swedberg*+1,Bryan Zaragoza+1,Pablo Durán
Rayo Vallecano;wr;77;Augusto Batalla+1,Dani Cárdenas-3|Andrei Rațiu+3,Iván Balliu^-1,Florian Lejeune^+1,Luiz Felipe,Pep Chavarría,Nobel Mendy-1|Unai López,Pathé Ciss,Óscar Valentín,Isi Palazón+2,Pedro Díaz,Gerard Gumbau-1|Jorge de Frutos+2,Álvaro García^+1,Sergio Camello,Alemão,Fran Pérez-1
Osasuna;rn;77;Sergio Herrera^+2,Aitor Fernández^-3|Valentin Rosier,Alejandro Catena+1,Flavien Boyomo+1,Jorge Herrando-1,Juan Cruz-1,Abel Bretones|Lucas Torró^,Jon Moncayola+1,Aimar Oroz+2,Moi Gómez^-1,Iker Muñoz*-1|Ante Budimir^+4,Víctor Muñoz*+2,Rubén García^,Raúl García,Kike Barja-3
Mallorca;rk;76;Leo Román*+1,Lucas Bergström-7|Pablo Maffeo+1,Mateu Morey-1,Martin Valjent+1,Antonio Raíllo^+1,Marash Kumbulla,Johan Mojica^+1|Samú Costa+2,Omar Mascarell^,Sergi Darder+1,Manu Morlanes,Pablo Torre+1,Antonio Sánchez-1|Vedat Muriqi+4,Takuma Asano,Mateo Joseph*,Jan Virgili*
Espanyol;bw;76;Marko Dmitrović^+2,Ángel Fortuño*-6|Omar El Hilali*+2,Leandro Cabrera^+1,Fernando Calero,Clemens Riedel*,Carlos Romero*+3|Urko González de Zárate+1,Pol Lozano+1,Edu Expósito+2,Charles Pickel,Ramon Terrats|Roberto Fernández+1,Kike García^+1,Pere Milla^+1,Tyrhys Dolan+1,Javi Puado+3,Jofre Carreras-1
Getafe;bw;75;David Soria^+3,Jiří Letáček-6|Juan Iglesias+1,Djené^+1,Domingos Duarte,Abdel Abqar,Diego Rico^,Kiko Femenía^-1|Luis Milla+2,Mauro Arambarri+2,Mario Martín*,Neyou-1|Borja Mayoral+1,Adrián Liso*+1,Juanmi^-1,Luis Vázquez
Alavés;bw;75;Antonio Sivera+2,Raúl Fernández^-4|Jonny Otto^,Nahuel Tenaglia+1,Jon Pacheco,Facundo Garcés,Víctor Parada*|Antonio Blanco+2,Pablo Ibáñez,Jon Guridi,Carles Aleñá,Ander Guevara,Denis Suárez^|Lucas Boyé+2,Toni Martínez,Carlos Vicente+2,Mariano Díaz-2
Levante;bm;74;Mat Ryan^,Pablo Campos*-1|Jeremy Toljan+1,Adrián de la Fuente,Unai Elgezabal,Matías Moreno,Manu Sánchez+1|Kervin Arriaga,Jon Olasagasti+1,Pablo Martínez,Oriol Rey,Unai Vencedor|Iván Romero+1,Etta Eyong*+3,José Luis Morales^+1,Carlos Álvarez*+2,Roger Brugué
Elche;gw;75;Iñaki Peña+1,Matías Dituro^|Álvaro Núñez+1,David Affengruber+3,Pedro Bigas^,Víctor Chust,Germán Valera+1,Adrià Pedrosa,Héctor Fort*|Aleix Febas+2,Marc Aguado+1,Martim Neto,Rodrigo Mendoza*+1|Rafa Mir,André Silva+2,Álvaro Rodríguez*+1,Grady Diangana
Real Oviedo;bw;72;Aarón Escandell+4,Horațiu Moldovan|Nacho Vidal,David Carmo+3,Dani Calvo^,Rahim Alhassane+1,Eric Bailly+1,Javi López|Leander Dendoncker+1,Santi Cazorla^+1,Alberto Reina,Kwasi Sibo,Santiago Colombatto|Salomón Rondón^,Federico Viñas+2,Haissem Hassan+1,Ilyas Chaira+1
@es2;La Liga 2;Espanha;2;
Deportivo La Coruña;bw;70;|||Yeremay Hernández*+6,Zakaria Eddahchouri,Mario Soriano+2
Racing Santander;gw;70;||Íñigo Vicente+3|Andrés Martín+3,Asier Villalibre
Las Palmas;yb;70;Dinko Horkaš||Kirian Rodríguez+2,Jonathan Viera^|Sandro Ramírez,Jesé^
Leganés;bw;69;|||Juan Cruz
Valladolid;vw;69;||Stanko Jurić|Marcos André,Juanmi Latasa
Almería;rw;70;|||Sergio Arribas+4
Sporting Gijón;rw;68;|||Juan Otero,Jonathan Dubasin+1
Zaragoza;bw;66;||Francho Serrano+1|
Málaga;bw;67;Alfonso Herrero|||Chupe*+1
Granada;rw;67;Luca Zidane|||
Cádiz;yb;67;|||
Eibar;bm;67;|||Jon Bautista
Burgos;wk;67;|Aitor Córdoba||Fer Niño
Huesca;bm;66;|||
Albacete;wk;66;|||
Córdoba;gw;66;|||
Castellón;kw;68;|||
Mirandés;rk;64;|||
Cultural Leonesa;wr;63;|||
FC Andorra;yb;65;|||
Ceuta;wk;64;|||
Real Sociedad B;bw;64;|||
@it1;Serie A;Itália;1;it2
Inter;bk;86;Yann Sommer^-1,Josep Martínez-4|Denzel Dumfries+1,Manuel Akanji,Alessandro Bastoni+3,Stefan de Vrij^-3,Francesco Acerbi^-3,Yann Bisseck-1,Federico Dimarco+2,Carlos Augusto-3|Nicolò Barella+2,Hakan Çalhanoğlu+1,Henrikh Mkhitaryan^-3,Piotr Zieliński-3,Petar Sučić*-3,Davide Frattesi-4|Lautaro Martínez+4,Marcus Thuram+1,Pio Esposito*-3,Ange-Yoan Bonny*-5
Napoli;sw;84;Alex Meret-1,Vanja Milinković-Savić|Giovanni Di Lorenzo+1,Amir Rrahmani+1,Alessandro Buongiorno+1,Sam Beukema-1,Juan Jesus^-4,Mathías Olivera-2,Leonardo Spinazzola^-3,Miguel Gutiérrez-3|Stanislav Lobotka+1,Scott McTominay+4,Kevin De Bruyne^+3,Frank Anguissa+1,Eljif Elmas-4,Billy Gilmour-3|Romelu Lukaku^,Rasmus Højlund,David Neres,Matteo Politano^-1,Noa Lang-3
Milan;rk;84;Mike Maignan+4,Pietro Terracciano^-9|Fikayo Tomori-1,Strahinja Pavlović,Matteo Gabbia-1,Koni De Winter-4,Davide Bartesaghi*-4,Pervis Estupiñán-3|Luka Modrić^+3,Adrien Rabiot+2,Youssouf Fofana-2,Samuele Ricci-2,Ruben Loftus-Cheek-3,Alexis Saelemaekers-1|Rafael Leão+3,Christian Pulisic+2,Christopher Nkunku-1,Niclas Füllkrug-4,Santiago Giménez-4
Juventus;kw;83;Michele Di Gregorio,Mattia Perin^-4|Pierre Kalulu,Gleison Bremer+3,Federico Gatti-2,Lloyd Kelly-2,Andrea Cambiaso,Juan Cabal-4|Manuel Locatelli,Khéphren Thuram+1,Weston McKennie,Teun Koopmeiners-2,Fabio Miretti*-6|Kenan Yıldız*+4,Dušan Vlahović,Jonathan David,Loïs Openda-2,Francisco Conceição,Edon Zhegrova-3
Roma;mo;82;Mile Svilar+4,Pierluigi Gollini-8|Wesley,Zeki Çelik-1,Gianluca Mancini+1,Evan Ndicka+1,Mario Hermoso-1,Daniele Ghilardi*-5,Angeliño|Manu Koné+2,Bryan Cristante-1,Lorenzo Pellegrini-1,Neil El Aynaoui-2,Niccolò Pisilli*-3|Paulo Dybala+2,Matías Soulé*+1,Artem Dovbyk-1,Donyell Malen+1,Stephan El Shaarawy^-3,Evan Ferguson*-4
Atalanta;bk;82;Marco Carnesecchi+3,Marco Sportiello^-8|Raoul Bellanova-1,Isak Hien,Berat Djimsiti^-1,Giorgio Scalvini*,Odilon Kossounou-2,Sead Kolašinac^-1,Davide Zappacosta^-1,Honest Ahanor*-5|Éderson+3,Marten de Roon^,Mario Pašalić-1,Yunus Musah-3,Lazar Samardžić-2|Charles De Ketelaere+2,Gianluca Scamacca,Nikola Krstović-1,Giacomo Raspadori-1,Kamaldeen Sulemana-2
Como;bw;80;Jean Butez,Mauro Vigorito^-15|Mërgim Vojvoda-2,Ignace Van der Brempt-1,Marc-Oliver Kempf-1,Jacobo Ramón*,Diego Carlos-1,Álex Valle*,Alberto Moreno^-3|Nico Paz*+6,Máximo Perrone*+2,Lucas Da Cunha+1,Martin Baturina*+1,Maxence Caqueret,Sergi Roberto^-4|Assane Diao*+1,Anastasios Douvikas+1,Álvaro Morata^,Jesús Rodríguez*+1,Jayden Addai*-3
Bologna;rb;80;Łukasz Skorupski^+1,Federico Ravaglia-5|Emil Holm,Lorenzo De Silvestri^-5,Jhon Lucumí+2,Torbjørn Heggem,Martin Vitík*,Juan Miranda+1,Nadir Zortea-1|Lewis Ferguson+1,Remo Freuler^,Tommaso Pobega-1,Nikola Moro-1,Giovanni Fabbian-2|Riccardo Orsolini+3,Santiago Castro*+1,Federico Bernardeschi^,Jonathan Rowe+1,Nicolò Cambiaghi,Thijs Dallinga-2
Lazio;sw;79;Ivan Provedel^+1,Christos Mandas*-3|Adam Marušić^-1,Manuel Lazzari-2,Mario Gila+2,Alessio Romagnoli+1,Nuno Tavares,Luca Pellegrini-2|Nicolò Rovella+2,Danilo Cataldi-1,Fisayo Dele-Bashiru-1,Toma Bašić-1,Kenneth Taylor+1|Mattia Zaccagni+2,Pedro^-1,Boulaye Dia-1,Gustav Isaksen+1,Matteo Cancellieri-1,Tijjani Noslin-2
Fiorentina;vw;79;David de Gea^+4,Tommaso Martinelli*-9|Dodô+2,Pietro Comuzzo*-1,Marin Pongračić,Luca Ranieri,Pablo Marí^-3,Robin Gosens^+1,Fabiano Parisi-1|Nicolò Fagioli+1,Rolando Mandragora,Cher Ndour*-1,Hans Nicolussi Caviglia-1,Albert Guðmundsson+2|Moise Kean+5,Roberto Piccoli,Manor Solomon
Torino;mw;76;Franco Israel,Alberto Paleari^-1|Marcus Pedersen-1,Guillermo Maripán,Saúl Coco+1,Ardian Ismajli,Cristiano Biraghi^-1,Adam Masina^-1|Kristjan Asllani,Cesare Casadei+1,Nikola Vlašić+2,Ivan Ilić,Gvidas Gineitis|Giovanni Simeone+2,Duván Zapata^+1,Ché Adams+1,Cyril Ngonge
Udinese;kw;77;Maduka Okoye+1,Răzvan Sava*-3|Kingsley Ehizibue-1,Oumar Solet+3,Thomas Kristensen+1,Christian Kabasele^,Nicolò Bertola*,Hassane Kamara,Jordan Zemura-1|Jesper Karlström+1,Arthur Atta*+2,Jurgen Ekkelenkamp+1,Jakub Piotrowski|Nicolò Zaniolo+1,Keinan Davis+2,Adam Buksa-1,Iker Bravo*-1
Genoa;rn;75;Nicola Leali^,Justin Bijlow+1|Brooke Norton-Cuffy*+1,Stefano Sabelli^-1,Johan Vásquez+2,Leo Østigård+1,Aarón Martín+1|Morten Frendrup+3,Morten Thorsby,Patrizio Masini,Ruslan Malinovskyi^+1,Mikael Egill Ellertsson|Lorenzo Colombo+1,Vitinha+1,Caleb Ekuban^-1,Junior Messias^
Cagliari;rb;75;Elia Caprile+3,Giuseppe Ciocci-6|Gabriele Zappa,Yerry Mina^+2,Sebastiano Luperto+1,Zé Pedro,Adam Obert,Marco Palestra*+4|Michel Adopo+1,Matteo Prati*,Alessandro Deiola,Gianluca Gaetano+1,Michael Folorunsho+1|Semih Kılıçsoy*+1,Sebastiano Esposito*+1,Gennaro Borrelli,Andrea Belotti^,Mattia Felici
Parma;yb;75;Zion Suzuki+3,Edoardo Corvi*-3|Enrico Delprato+1,Alessandro Circati*+1,Lautaro Valenti,Abdoulaye Ndiaye,Emanuele Valeri+1,Sascha Britschgi*-2|Mandela Keita+1,Adrián Bernabé+2,Nahuel Estévez-1,Oliver Sørensen*|Mateo Pellegrino+3,Patrick Cutrone,Pontus Almqvist-1,Jacob Ondrejka+1
Lecce;yr;74;Wladimiro Falcone+3,Christian Früchtl-4|Danilo Veiga+1,Kialonda Gaspar,Tiago Gabriel*+2,Jamil Siebert*,Antonino Gallo|Ylber Ramadani+1,Lassana Coulibaly+1,Medon Berisha*+1,Mohamed Kaba-1,Þórir Helgason-1|Nikola Štulić,Francesco Camarda*,Santiago Pierotti,Riccardo Sottil,Lameck Banda+1
Sassuolo;gk;76;Arijanet Murić,Stefano Turati|Sebastian Walukiewicz,Jay Idzes+2,Tarik Muharemović*+2,Josh Doig,Woyo Coulibaly|Nemanja Matić^+2,Ismaël Koné+2,Kristian Thorstvedt+1,Daniel Boloca,Aster Vranckx|Domenico Berardi+4,Andrea Pinamonti+2,Armand Laurienté+2,Cristian Volpato*,Walid Cheddira-1
Hellas Verona;yb;73;Lorenzo Montipò+2,Simone Perilli^-3|Rafik Belghali+1,Victor Nelsson+2,Unai Núñez+1,Nicolás Valentini,Martin Frese,Domagoj Bradarić|Suat Serdar+1,Antoine Bernède+1,Roberto Gagliardini^+1,Jean-Daniel Akpa Akpro^-1|Giovane*+3,Gift Orban+2,Amin Sarr,Daniel Mosquera
Cremonese;rw;74;Emil Audero+2,Marco Silvestri^-2|Filippo Terracciano+1,Federico Baschirotto+1,Matteo Bianchetti^-1,Federico Ceccherini^,Giuseppe Pezzella,Tommaso Barbieri*|Jari Vandeputte+1,Michele Collocolo,Warren Bondo*+1,Alberto Grassi^-1,Martín Payero|Jamie Vardy^+3,Federico Bonazzoli+2,Antonio Sanabria+1,Dennis Johnsen
Pisa;bk;72;Adrian Šemper+2,Simone Scuffet|Idrissa Touré+1,Antonio Caracciolo^+1,Simone Canestrelli+1,Arturo Calabresi-1,Samuele Angori*+1,Daniel Denoon*|Michel Aebischer+2,Marius Marin,Ebenezer Akinsanmiro*+1,Gabriele Piccinini,Juan Cuadrado^|M'Bala Nzola+2,Matteo Tramoni+2,Henrik Meister,Stefano Moreo^
@it2;Serie B;Itália;2;
Palermo;pk;71;|||Joel Pohjanpalo+3
Venezia;ok;71;||Gianluca Busio+1|Andrea Adorante+1
Monza;rw;71;||Matteo Pessina+1|Patrick Ciurria,Dany Mota
Frosinone;yb;69;|||
Cesena;wk;68;|||Cristian Shpendi+1
Modena;yb;68;|||
Empoli;bw;68;|||
Bari;wr;67;|||
Catanzaro;yr;67;|||Pietro Iemmello^+2
Sampdoria;bw;67;|||Massimo Coda^
Spezia;wk;66;|||
Avellino;gw;66;|||
Juve Stabia;yb;66;|||
Carrarese;yb;65;|||
Padova;wr;65;|||
Pescara;sw;64;|||
Mantova;wr;64;|||
Reggiana;mw;65;|||
Südtirol;wr;66;|||
Virtus Entella;sw;64;|||
@de1;Bundesliga;Alemanha;1;de2
Bayern München;rw;89;Manuel Neuer^-1,Jonas Urbig*-7|Konrad Laimer-3,Josip Stanišić-4,Dayot Upamecano,Jonathan Tah,Kim Min-jae-3,Hiroki Ito-7,Alphonso Davies-3,Raphaël Guerreiro-6|Joshua Kimmich+2,Aleksandar Pavlović*-2,Leon Goretzka-4,Jamal Musiala*+2,Tom Bischof*-7,Lennart Karl*-6|Harry Kane^+4,Michael Olise+3,Luis Díaz,Serge Gnabry-3,Nicolas Jackson-6
Borussia Dortmund;yk;84;Gregor Kobel+3,Alexander Meyer^-10|Julian Ryerson-1,Yan Couto-3,Waldemar Anton,Nico Schlotterbeck+3,Niklas Süle-5,Ramy Bensebaini-2,Daniel Svensson-2|Felix Nmecha,Marcel Sabitzer^-1,Jobe Bellingham*-3,Julian Brandt-1,Carney Chukwuemeka*-3,Emre Can-3|Serhou Guirassy+3,Karim Adeyemi,Maximilian Beier-1,Fábio Silva-4
Bayer Leverkusen;rk;83;Mark Flekken-1,Janis Blaswich^-7|Lucas Vázquez^-3,Jarell Quansah-1,Edmond Tapsoba,Robert Andrich-2,Loïc Badé-1,Álex Grimaldo+3,Arthur-4|Aleix García,Exequiel Palacios,Malik Tillman-1,Ibrahim Maza*-1,Ezequiel Fernández-2,Jonas Hofmann^-4|Patrik Schick+1,Nathan Tella-2,Martin Terrier-3,Eliesse Ben Seghir*-3,Christian Kofane*-4
RB Leipzig;wr;82;Péter Gulácsi^-1,Maarten Vandevoordt*-3|Ridle Baku-1,Willi Orbán^,Castello Lukeba*,El Chadaille Bitshiabu*-5,David Raum+2,Lukas Klostermann-5|Xaver Schlager-1,Nicolas Seiwald-1,Christoph Baumgartner,Assan Ouédraogo*-1|Yan Diomande*+3,Rômulo,Antonio Nusa*,Johan Bakayoko-3,Conrad Harder*-4
Eintracht Frankfurt;rk;80;Kauã Santos*-2,Michael Zetterer^-2|Rasmus Kristensen,Nnamdi Collins*-1,Robin Koch+1,Arthur Theate,Nathaniel Brown*+2|Ellyes Skhiri-1,Hugo Larsson*+1,Farès Chaïbi,Mario Götze^-1,Can Uzun*+2,Mahmoud Dahoud-3|Jonathan Burkardt+2,Ansgar Knauff-1,Ritsu Doan+1,Jean-Mattéo Bahoya*
VfB Stuttgart;wr;81;Alexander Nübel,Fabian Bredlow^-9|Josha Vagnoman-1,Jeff Chabot,Ramon Hendriks-1,Luca Jaquez*-2,Maximilian Mittelstädt+1|Angelo Stiller+3,Atakan Karazor-1,Chema Andrés*-1,Bilal El Khannouss*,Nikolas Nartey-3|Deniz Undav+2,Ermedin Demirović,Jamie Leweling+1,Chris Führich-1,Tiago Tomás-2,Badredine Bouanani*-3
SC Freiburg;rk;78;Noah Atubolu*+2,Florian Müller-5|Lukas Kübler^-1,Matthias Ginter+1,Philipp Lienhart,Max Rosenfelder*-1,Christian Günter^-1,Jordy Makengo-1,Philipp Treu|Maximilian Eggestein,Patrick Osterhage,Johan Manzambi*+3,Yuito Suzuki+1,Nicolas Höfler^-4|Vincenzo Grifo^+3,Igor Matanović,Lucas Höler^-2,Junior Adamu-1,Jan-Niklas Beste
Hoffenheim;bw;78;Oliver Baumann^+3,Luca Philipp*-7|Vladimír Coufal^+1,Ozan Kabak,Albian Hajdari*+1,Robin Hranáč,Bernardo|Wouter Burger+1,Leon Avdullahu*+1,Grischa Prömel,Andrej Kramarić^+2|Fisnik Asllani+2,Tim Lemperle+1,Bazoumana Touré*+2,Max Moerstedt*-3
Mainz 05;rw;77;Robin Zentner^+1,Daniel Batz^|Danny da Costa^,Stefan Bell^-2,Andreas Hanche-Olsen,Dominik Kohr^,Silvan Widmer^-1,Phillipp Mwene^,Stefan Posch|Kaishu Sano+2,Nadiem Amiri+4,Lee Jae-sung^+1,Paul Nebel*+1,Lennard Maloney-3|Phillip Tietz,Benedict Hollerbach,Armindo Sieb*-1,Nelson Weiper*-1
Werder Bremen;gw;76;Mio Backhaus*+1,Karl Hein-1|Yukinari Sugawara+1,Marco Friedl+1,Niklas Stark^-1,Amos Pieper,Felix Agu,Karim Coulibaly*+1|Senne Lynen+1,Jens Stage+2,Romano Schmid+2,Cameron Puertas,Leonardo Bittencourt^-1|Samuel Mbangula*,Justin Njinmah,Marco Grüll-1,Victor Boniface,Jovan Milošević*
Union Berlin;rw;76;Frederik Rønnow^+2,Carl Klaus^-6|Christopher Trimmel^,Danilho Doekhi+2,Leopold Querfeld*+1,Diogo Leite+1,Derrick Köhn,Tom Rothe*|Rani Khedira^+1,András Schäfer,Aljoscha Kemlein*,János-1,Alex Král|Ilyas Ansah*+1,Andrej Ilić,Oliver Burke+1,Jeong Woo-yeong,Tim Skarke-1
Wolfsburg;gw;76;Kamil Grabara+2,Marius Müller^-3|Kilian Fischer,Konstantinos Koulierakis*+2,Denis Vavro,Jenson Seelt*,Joakim Mæhle,Moritz Jenz-1|Maximilian Arnold^+1,Mattias Svanberg+1,Vinícius Souza+1,Christian Eriksen^+1,Lovro Majer+1,Yannick Gerhardt-1|Mohamed Amoura+3,Patrick Wimmer+1,Dženan Pejčinović*+1,Adam Daghim*,Jonas Wind+1
Borussia Mönchengladbach;wk;76;Moritz Nicolas+1,Tobias Sippel^-12|Joe Scally,Nico Elvedi+1,Philipp Sander,Kevin Diks+1,Lukas Ullrich*,Marvin Friedrich-2|Rocco Reitz*+2,Yannik Engelhardt,Florian Neuhaus-1,Kevin Stöger^,Jens Castrop*|Haris Tabaković^+2,Tim Kleindienst+3,Franck Honorat+1,Shuto Machino,Robin Hack
FC Augsburg;wr;75;Finn Dahmen+2,Nediljko Labrović-1|Robin Fellhauer,Keven Schlotterbeck+1,Chrislain Matsima*+1,Cédric Zesiger,Dimitrios Giannoulis+1,Jeffrey Gouweleeuw^|Kristijan Jakić+1,Elvis Rexhbeçaj,Han-Noah Massengo+1,Anton Kade*|Alexis Claude-Maurice+2,Fabian Rieder+1,Mert Kömür*,Michael Gregoritsch^,Elias Saad
Hamburger SV;wb;75;Daniel Heuer Fernandes^+1,Daniel Peretz|William Mikelbrencis*,Luka Vušković*+6,Jordan Torunarigha+1,Warmed Omari,Miro Muheim+1,Daniel Elfadli|Nicolai Remberg+1,Nicolás Capaldo+1,Albert Sambi Lokonga+2,Fábio Vieira+3,Jonas Meffert^-1|Robert Glatzel^,Ransford Königsdörffer,Jean-Luc Dompé+1,Rayan Philippe+1,Yussuf Poulsen^,Bakery Jatta-2
FC Köln;wr;75;Marvin Schwäbe^+2,Ron-Robert Zieler^-4|Sebastian Sebulonsen,Timo Hübers,Joël Schmied,Cenk Özkaçar,Rav van den Berg*,Kristoffer Lund,Dominique Heintz^-2|Eric Martel+3,Tom Krauß,Ísak Jóhannesson+1,Denis Huseinbašić,Florian Kainz^|Said El Mala*+5,Ragnar Ache+1,Jakub Kamiński+2,Marius Bülter^,Linton Maina,Luca Waldschmidt
FC St. Pauli;ow;74;Nikola Vasilj+3,Ben Voll-7|Manolis Saliakas,Hauke Wahl^+1,Eric Smith+1,Karol Mets^,Adam Dźwigała,Arkadiusz Pyrka|Jackson Irvine^+1,James Sands,Joel Chima Fujita+1,Connor Metcalfe,Mathias Pereira Lage|Danel Sinani+1,Andréas Hountondji+1,Martijn Kaars,Oladapo Afolayan+1
Heidenheim;rb;72;Diant Ramaj+1,Kevin Müller^+1|Omar Traoré,Patrick Mainka^+1,Benedikt Gimber,Tim Siersleben,Jonas Föhrenbach^,Marnon Busch^|Jan Schöppner+1,Niklas Dorsch,Julian Niehues,Arijon Ibrahimović*+1,Luca Kerber*|Marvin Pieringer+1,Budu Zivzivadze^+1,Stefan Schimmer^-1,Mathias Honsak,Sirlord Conteh
@de2;2. Bundesliga;Alemanha;2;
Schalke 04;bw;71;Loris Karius^+1|Nikola Katić+1|Ron Schallenberg+1,Soufiane El-Faouzi+1|Kenan Karaman^+2
Hannover 96;gk;70;Nahuel Noll|||Benjamin Källman
SV Elversberg;kw;69;|||Younes Ebnoutalib+2
SC Paderborn;bk;69;||Filip Bilbija+1|
Darmstadt 98;bw;70;Marcel Schuhen^|||Isac Lidberg+1,Fraser Hornby
Hertha BSC;bw;70;Tjark Ernst*+2|Toni Leistner^,Linus Gechter|Kennet Eichhorn*+2,Paul Seguin|Fabian Reese+3,Dawid Kownacki
Kaiserslautern;rw;69;Julian Krahl||Marlon Ritter^+1|Ivan Prtajin
Karlsruher SC;bw;68;||Marvin Wanitzek^+2|Fabian Schleusener^
Nürnberg;mk;68;Jan Reichert|||
Holstein Kiel;bw;68;|||Phil Harres
VfL Bochum;bw;68;Timo Horn^||Mats Pannewig|Philipp Hofmann^
Arminia Bielefeld;bk;67;Jonas Kersken|||Joel Grodowski
Fortuna Düsseldorf;rw;67;Florian Kastenmeier|||Cedric Itten
Greuther Fürth;gw;66;||Branimir Hrgota^+2|
Magdeburg;bw;67;|||
Eintracht Braunschweig;yb;66;|||
Preußen Münster;gk;66;|||
Dynamo Dresden;yk;66;||Christoph Daferner|
@fr1;Ligue 1;França;1;
Paris Saint-Germain;nr;89;Lucas Chevalier-2,Matvey Safonov-4|Achraf Hakimi+3,Marquinhos^-1,Willian Pacho+1,Lucas Beraldo*-7,Illia Zabarnyi-3,Nuno Mendes+2,Lucas Hernández-5|Vitinha+4,João Neves*+3,Fabián Ruiz-1,Warren Zaïre-Emery*-2,Senny Mayulu*-6,Lee Kang-in-6|Ousmane Dembélé+4,Désiré Doué*+2,Khvicha Kvaratskhelia+3,Bradley Barcola,Gonçalo Ramos-5
Marseille;ws;82;Gerónimo Rulli^+1,Jeffrey de Lange-8|Amir Murillo-1,Benjamin Pavard,Nayef Aguerd,Leonardo Balerdi+1,Facundo Medina-1,Emerson Palmieri-1,Timothy Weah-1|Pierre-Emile Højbjerg+2,Geoffrey Kondogbia^-2,Arthur Vermeeren*-2,Quinten Timber+1|Mason Greenwood+4,Pierre-Emerick Aubameyang^+1,Amine Gouiri+1,Igor Paixão+1,Hamed Traorè-2
Monaco;rw;81;Philipp Köhn-2,Lukáš Hrádecký^-1|Vanderson+1,Thilo Kehrer,Eric Dier^-1,Mohammed Salisu,Christian Mawissa*-2,Caio Henrique|Denis Zakaria+2,Lamine Camara*+1,Aleksandr Golovin+1,Maghnes Akliouche*+3,Paul Pogba^-2,Aladji Bamba*-5|Folarin Balogun+1,Takumi Minamino^,Ansu Fati,Mika Biereth-1
Lille;rn;79;Berke Özer+1,Arnaud Bodart-5|Thomas Meunier^-1,Tiago Santos*-1,Nathan Ngoy*+1,Alexsandro+2,Chancel Mbemba^-1,Aïssa Mandi^-2,Romain Perraud|Benjamin André^+1,Ayyoub Bouaddi*+2,Nabil Bentaleb,Hákon Haraldsson+2,Ngal'ayel Mukau*|Olivier Giroud^,Matias Fernandez-Pardo*+1,Hamza Igamane+1,Félix Correia+1,Osame Sahraoui-1
Lyon;wb;80;Dominik Greif,Rémy Descamps-7|Ainsley Maitland-Niles,Clinton Mata^+1,Moussa Niakhaté+2,Nicolás Tagliafico^+1,Abner|Corentin Tolisso^+3,Tyler Morton+1,Tanner Tessmann,Khalis Merah*-1,Pavel Šulc+3|Endrick*+4,Malick Fofana*+3,Ernest Nuamah-1,Afonso Moreira*,Roman Yaremchuk-1
Nice;rk;78;Yehvann Diouf,Maxime Dupé^-6|Jonathan Clauss^+2,Antoine Mendy*,Kojo Oppong*,Dante^-3,Mohamed Abdelmonem,Melvin Bard,Moïse Bombito+1|Hicham Boudaoui+1,Charles Vanhoutte,Tanguy Ndombele-2,Salis Abdul Samed-1,Morgan Sanson^-1|Sofiane Diop+2,Terem Moffi,Jérémie Boga,Mohamed-Ali Cho+1,Elye Wahi
Rennes;rk;78;Brice Samba^+2,Mathys Silistrie*-9|Przemysław Frankowski,Jérémy Jacquet*+3,Lilian Brassier,Anthony Rouault,Quentin Merlin,Mousa Tamari+1|Mahdi Camara,Valentin Rongier^+1,Djaoui Cissé*,Ludovic Blas+1,Seko Fofana|Esteban Lepaul+2,Breel Embolo+1,Arnaud Nordin-2,Mohamed Kader Meïté*
Strasbourg;bw;79;Mike Penders*+2,Karl-Johan Johnsson^-6|Guela Doué*+2,Ismaël Doukouré*+1,Mamadou Sarr*,Andrew Omobamidele,Ben Chilwell,Diego Moreira*+2,Lucas Høgsberg*-1|Valentín Barco*+3,Samir El Mourabet*-1,Mathis Amougou*-2,Julio Enciso+2,Kendry Páez*-1|Emanuel Emegha+2,Joaquín Panichelli+3,Sebastian Nanasi,Martial Godo+1,Abdoul Ouattara*-2
Lens;yr;80;Robin Risser*+1,Régis Gurtner^-7|Ruben Aguilar^,Jonathan Gradit^,Malang Sarr+1,Samson Baidoo*+1,Matthieu Udol+1,Saud Abdulhamid|Adrien Thomasson^+2,Mamadou Sangaré+3,Andrija Bulatović*-1,Florian Thauvin^+3|Odsonne Édouard+2,Wesley Saïd^+1,Rayan Fofana*-1
Toulouse;vw;77;Guillaume Restes*+3,Kjetil Haug-8|Djibril Sidibé^,Charlie Cresswell+3,Mark McKenzie+1,Rasmus Nicolaisen,Dayann Methalie*+1,Warren Kamanzi|Cristian Cásseres+1,Pape Demba Diop*,Alexis Vossah*-2,Aron Dønnum+2|Yann Gboho+2,Santiago Hidalgo*,Frank Magri,Emersonn*+1
Brest;rw;76;Grégoire Coudert^-1,Radosław Majecki|Kenny Lala^+1,Brendan Chardonnet+1,Soumaïla Coulibaly*,Bradley Locko,Julien Le Cardinal,Luck Zogbé*|Hugo Magnetti+1,Joris Chotard,Kamory Doumbia+1,Eric Ebimbe|Ludovic Ajorque^+1,Romain Del Castillo+2,Mama Baldé,Pathé Mboup
Nantes;yg;74;Anthony Lopes^+2,Patrik Carlgren^-3|Kelvin Amian,Chidozie Awaziem+1,Tylel Tati*+1,Nicolas Cozza,Fabien Centonze|Francis Coquelin^-1,Johann Lepenant+1,Kwon Hyeok-kyu,Louis Leroux*|Matthis Abline*+3,Mostafa Mohamed+1,Youssef El-Arabi^,Bahereba Guirassy*
Auxerre;wb;74;Donovan Léon^+1,Theo De Percin*-6|Lamine Sy,Sinaly Diomandé,Clément Akpa+1,Gideon Mensah,Marvin Senaya|Kévin Danois*+1,Elisha Owusu,Naouirou Ahamada|Lassine Sinayoko+3,Sékou Mara,Danny Namaso,Lasso Coulibaly
Angers;kw;73;Hervé Koffi+3,Melvin Zinga*-7|Carlens Arcus,Ousmane Camara*,Jordan Lefort^+1,Jacques Ekomié,Florent Hanin^-1|Himad Abdelli+3,Haris Belkebla^+1,Branco van den Boomen,Yassin Belkhdim*|Sidiki Cherif*+2,Prosper Peter*,Amine Sbaï
Le Havre;sn;73;Mory Diaw^+1,Lionel Mpasi^|Loïc Négo^,Arouna Sangante+2,Gautier Lloris+1,Yanis Zouaoui+1,Étienne Youté|Rassoul Ndiaye+1,Abdoulaye Touré^+1,Yassine Kechta,Ayumu Seko|Issa Soumaré+1,Mbwana Samatta^,Fodé Doucouré*
Lorient;ok;75;Yvon Mvogo^+2,Benjamin Leroy^-6|Montassar Talbi+1,Abdoulaye Faye*,Igor Silva,Darline Yongwa,Theo Le Bris,Bamo Meïté|Laurent Abergel^+1,Noah Cadiou,Arthur Avom*+1,Jean-Victor Makengo|Mohamed Bamba+1,Bamba Dieng+1,Pablo Pagis+1,Dermane Karim*
Metz;mw;71;Jonathan Fischer+1,Pape Sy*-3|Kouao Koffi,Sadibou Sané*+1,Terry Yegbe,Maxime Colin^|Jean-Philippe Gbamin^,Jessy Deminguet,Alpha Touré*,Boubacar Traoré|Gauthier Hein+2,Habib Diallo+2,Cheikh Sabaly
Paris FC;nw;76;Kevin Trapp^+1,Obed Nkambadio*|Hamari Traoré^,Moustapha Mbow+1,Otávio,Thibault De Smet,Timothée Kolodziejczak^-1|Maxime Lopez+2,Pierre Lees-Melou^+1,Marshall Munetsi,Vincent Marchetti,Ilan Kebbal+4|Jean-Philippe Krasso,Willem Geubbels+1,Moses Simon+2,Ciro Immobile^+1,Alimami Gory
@pt1;Liga Portugal;Portugal;1;
Sporting CP;gw;82;Rui Silva,João Virgínia-5|Iván Fresneda*,Geny Catamo,Ousmane Diomande*+1,Gonçalo Inácio+2,Eduardo Quaresma-1,Zeno Debast*,Maximiliano Araújo+1,Matheus Reis-2|Morten Hjulmand+4,Hidemasa Morita,Daniel Bragança-1,João Simões*-3,Pedro Gonçalves+3|Luis Suárez+3,Francisco Trincão+3,Geovany Quenda*+1,Fotis Ioannidis+1
Benfica;rw;82;Anatoliy Trubin+2,Samuel Soares-7|Amar Dedić,Alexander Bah,António Silva*+1,Nicolás Otamendi^+1,Tomás Araújo+1,Samuel Dahl*|Richard Ríos+1,Enzo Barrenechea,Fredrik Aursnes+1,Leandro Barreiro-1,Georgiy Sudakov+1,Manu Silva-1|Vangelis Pavlidis+4,Andreas Schjelderup*,Dodi Lukébakio+1,Gianluca Prestianni*-1,Franjo Ivanović-1,Rafa Silva^+1
FC Porto;bw;82;Diogo Costa+4,Cláudio Ramos^-6|Alberto Costa*,Martim Fernandes*-1,Jan Bednarek+2,Jakub Kiwior+2,Nehuén Pérez,Thiago Silva^,Francisco Moura,Zaidu-3|Alan Varela+1,Victor Froholdt*+3,Gabri Veiga+1,Rodrigo Mora*+2,Pablo Rosario|Samu Aghehowa*+3,Borja Sainz,Pepê,William Gomes*,Deniz Gül*-3,Luuk de Jong^-1
Braga;rw;78;Lukáš Horníček*+1,Tiago Sá-6|Víctor Gómez,Gustaf Lagerbielke,Paulo Oliveira^,Bright Arrey-Mbi*,Sikou Niakaté,Leonardo Lelo|João Moutinho^,Florian Grillitsch,Rodrigo Zalazar+4,Diego Rodrigues*,Gabri Martínez|Ricardo Horta^+4,Pau Víctor+1,Fran Navarro,Amine El Ouazzani
Vitória SC;wk;73;Charles,Juan Castillo|Miguel Maga,Óscar Rivas,Rodrigo Abascal^,João Mendes|Tomás Händel,Beni Mukendi,Samu|Nélson Oliveira^,Gustavo Silva,Telmo Arcanjo
Famalicão;wb;73;Lazar Carević|Rodrigo Pinheiro*,Justin de Haas,Léo Realpe|Gustavo Sá*+4,Mathias de Amorim*,Tom van de Looi|Sorriso,Gil Dias
Gil Vicente;rb;72;Andrew|Zé Carlos,Marvin Elimbi,Ghislain Konan|Luís Esteves,Santi García|Pablo+2,Murilo,Tidjany Touré
Santa Clara;rw;71;Gabriel Batista+1|Sidney Lima,Luís Rocha,Lucas Soares|Adriano,Serginho,Pedro Ferreira|Gabriel Silva,Vinícius Lopes,Wendel
Estoril;yb;71;Joel Robles^|Ricard Sánchez,Pedro Carvalho|Jordan Holsgrove+1,Xeka|Yanis Begraoui+3,João Carvalho+1,Rafik Guitane+1
Moreirense;gw;70;|Dinis Pinto,Marcelo^|Alanzinho|Guilherme Schettine,Yan Maranhão
Rio Ave;gw;70;Cezary Miszta|Francisco Petrasso|Brandon Aguilera|Clayton+2,André Luiz+2
Casa Pia;wk;69;Patrick Sequeira|José Fonte^,Gaizka Larrazabal|Rafael Brito|Cassiano^,Jérémy Livolant
Nacional;kw;69;Kaique|Zé Vitor|Matheus Dias|Jesús Ramírez+2,Paulinho Bóia
Arouca;yb;69;|José Fontán|Taichi Fukui,Hyun-ju Lee|Alfonso Trezza+1
Estrela da Amadora;rg;69;|||Kikas,Abraham Marcus
Alverca;br;68;André Gomes|||Marezi
Tondela;yg;67;Bernardo Fontes|||
AVS;rw;65;|Cristian Devenish||Nenê^
@nl1;Eredivisie;Países Baixos;1;
PSV;rw;81;Matěj Kovář,Nick Olij|Sergiño Dest+1,Ryan Flamingo,Jerdy Schouten+1,Yarek Gąsiorowski*,Mauro Júnior+1,Anass Salah-Eddine|Joey Veerman+2,Ismael Saibari+4,Guus Til+1,Paul Wanner*|Ricardo Pepi+1,Ivan Perišić^+1,Ruben van Bommel*+1,Dennis Man+1,Couhaib Driouech,Myron Boadu
Feyenoord;rw;79;Timon Wellenreuther|Givairo Read*+3,Anel Ahmedhodžić,Tsuyoshi Watanabe,Gernot Trauner^,Jordan Bos,Gijs Smal|Hwang In-beom+1,Sem Steijn+2,Luciano Valente*+1,Oussama Targhalline|Ayase Ueda+3,Anis Hadj Moussa+3,Leo Sauer*,Raheem Sterling^,Cyle Larin
Ajax;wr;78;Vítězslav Jaroš,Remko Pasveer^-2|Anton Gaaei,Josip Šutalo+1,Ko Itakura+1,Youri Baas+2,Owen Wijndal,Aaron Bouwman*|Davy Klaassen^,Youri Regeer,Jorthy Mokio*,Oscar Gloukh*+1,Sean Steur*|Wout Weghorst^+1,Mika Godts*+4,Steven Berghuis^,Kasper Dolberg,Oliver Edvardsen,Rayane Bounida*
AZ;rk;76;Rome-Jayden Owusu-Oduro*+1|Denso Kasius,Wouter Goes*+1,Alexandre Penetra,Mees de Wit,Seiya Maikuma|Peer Koopmeiners,Kees Smit*+5,Sven Mijnans+2,Jordy Clasie^|Troy Parrott+3,Ibrahim Sadiq,Ro-Zangelo Daal*,Isak Jensen*
Twente;rw;75;Lars Unnerstall^+1|Bart van Rooij+1,Robin Pröpper^,Ruud Nijstad*+1,Mats Rots*|Ramiz Zerrouki,Kristian Hlynsson*|Ricky van Wolfswinkel^+1,Daan Rots,Sondre Ørjasæter,Sam Lammers
Utrecht;rw;75;Vasilis Barkas|Siebe Horemans,Mike van der Hoorn^,Nick Viergever^,Souffian El Karouani+2|Gjivai Zechiël*+1,Alonzo Engwanda*|Yoann Cathline,Miguel Rodríguez,David Min,Sébastien Haller^+1
NEC;rg;75;Gonzalo Crettaz|Philippe Sandler+1,Ahmetcan Kaplan|Tjaronn Chery^+1,Kodai Sano+3|Bryan Linssen^,Koki Ogawa+1,Başar Önal*
Groningen;gw;72;Etienne Vaessen|Marco Rente|Stije Resink+1|Thom van Bergen*+1,Younes Taha
Heerenveen;bw;72;|||Dylan Vente,Vasilios Zagaritis,Jacob Trenskow
Go Ahead Eagles;ry;71;||Melle Meulensteen|Milan Smit*+1,Mathis Suray
Sparta Rotterdam;rw;71;||Joshua Kitolano|Tobias Lauritsen^+1
Fortuna Sittard;yg;69;|||Kaj Sierhuis
NAC Breda;yk;68;|Boy Kemper||
PEC Zwolle;bw;68;|||
Excelsior;rk;67;|||
Heracles;kw;67;|||
Volendam;ok;67;|||
Telstar;wb;67;|||
@be1;Pro League;Bélgica;1;
Club Brugge;bk;79;Simon Mignolet^+1,Nordin Jackers|Kyriani Sabbe*,Brandon Mechele^+1,Joel Ordóñez*+2,Joaquin Seys*+1|Hans Vanaken^+3,Raphael Onyedika,Aleksandar Stanković*+3|Christos Tzolis+4,Nicolò Tresoldi*,Carlos Forbs+1,Romeo Vermant*
Union Saint-Gilloise;yb;78;Kjell Scherpen+1|Kevin Mac Allister+1,Christian Burgess^+1,Ross Sykes,Fedde Leysen|Adem Zorgane+1,Kamiel Van de Perre*,Anouar Ait El Hadj+2|Promise David+2,Kevin Rodríguez,Raul Florucz
Genk;bw;75;Hendrik Van Crombrugge^|Zakaria El Ouahdi+2,Mujaid Sadick,Matte Smets*+1|Bryan Heynen+1,Konstantinos Karetsas*+3,Daan Heymans|Oh Hyeon-gyu+1,Yira Sor,Jarne Steuckers
Anderlecht;vw;75;Colin Coosemans^|Ludwig Augustinsson,Lucas Hey|Nathan De Cat*+2,Nilson Angulo*+1|Thorgan Hazard^+1,Adriano Bertaccini,César Huerta+1,Luis Vázquez
Gent;bw;73;Davy Roef||Omri Gandelman+1|
Antwerp;rw;72;||Vincent Janssen^+1,Dennis Praet^|
Standard Liège;rw;70;Matthieu Epolo+1|||
Mechelen;yr;70;|||
Charleroi;kw;70;|||
Sint-Truiden;yb;71;|||
Westerlo;yb;70;|||
OH Leuven;wk;69;|||
Zulte Waregem;rg;68;|||
Cercle Brugge;gk;69;|||
La Louvière;gw;67;|||
Dender;bw;66;|||
@tr1;Süper Lig;Turquia;1;
Galatasaray;yr;83;Uğurcan Çakır+1,Günay Güvenç^-8|Wilfried Singo+1,Roland Sallai,Davinson Sánchez+1,Abdülkerim Bardakcı,Eren Elmalı-1,Ismail Jakobs-2|Lucas Torreira+1,Gabriel Sara+1,Mario Lemina^,İlkay Gündoğan^+1|Victor Osimhen+6,Leroy Sané+1,Barış Alper Yılmaz+1,Yunus Akgün,Mauro Icardi^+1
Fenerbahçe;yn;82;Ederson+3,Tarık Çetin-10|Nélson Semedo+1,Milan Škriniar+2,Jayden Oosterwolde,Çağlar Söyüncü,Archie Brown,Mert Müldür-1|N'Golo Kanté^+2,Edson Álvarez+1,İsmail Yüksek+1,Fred^,Marco Asensio+3,Sebastian Szymański|Kerem Aktürkoğlu+2,Talisca+2,Dorgeles Nene+1,Oğuz Aydın
Beşiktaş;kw;78;Ersin Destanoğlu|Tiago Djaló,Emirhan Topçu,Felix Uduokhai,Rıdvan Yılmaz|Wilfred Ndidi+2,Orkun Kökçü+4,Milot Rashica|El Bilal Touré+1,Cengiz Ünder,Václav Černý+1,Jota Silva
Trabzonspor;mb;77;André Onana+3|Stefan Savić^+1,Arseniy Batagov,Wagner Pina,Mustafa Eskihellaç|Okay Yokuşlu^,Benjamin Bouchouari,Ernest Muçi|Paul Onuachu+3,Felipe Augusto*+1,Oleksandr Zubkov
Samsunspor;rw;75;Okan Kocuk+1|Rick van Drongelen,Ľubomír Šatka|Carlo Holse+1,Olivier Ntcham|Cherif Ndiaye,Marius Mouandilmadji+1
Başakşehir;ob;75;Muhammed Şengezer|Léo Duarte,Jerome Opoku|Berat Özdemir|Eldor Shomurodov+2,Davie Selke^,Abbosbek Fayzullaev+1
Göztepe;yr;74;Mateusz Lis+2|Héliton,Allan Godoi|Anthony Dennis|Juan,Janderson
Gaziantep;rk;71;||Kacper Kozłowski,Alexandru Maxim^+1|
Konyaspor;gw;71;||Enis Bardhi^|Umut Nayir^
Alanyaspor;og;71;|||
Rizespor;gb;71;|||Ali Sowe
Kocaelispor;gk;70;|||Bruno Petković
Kasımpaşa;bw;70;||Haris Hajradinović^|
Gençlerbirliği;rk;69;||M'Baye Niang^|
Antalyaspor;rw;69;|||
Eyüpspor;vy;69;|||
Kayserispor;yr;68;|||
Fatih Karagümrük;rk;67;|||
@sc1;Scottish Premiership;Escócia;1;
Celtic;gw;76;Kasper Schmeichel^,Viljami Sinisalo|Alistair Johnston+1,Cameron Carter-Vickers+2,Liam Scales,Auston Trusty,Kieran Tierney+1|Callum McGregor^+2,Reo Hatate+1,Arne Engels*+1,Benjamin Nygren+2,Luke McCowan|Daizen Maeda+3,Hyun-jun Yang,Johnny Kenny,Kelechi Iheanacho
Rangers;bw;75;Jack Butland+2|James Tavernier^+1,John Souttar,Emmanuel Fernandez+1,Derek Cornelius,Jayden Meghoma*|Nicolas Raskin+3,Mohamed Diomande+1,Connor Barron,Thelo Aasgaard|Youssef Chermiti*,Bojan Miovski,Mikey Moore*+1,Djeidi Gassama+1
Hearts;mw;73;Alexander Schwolow^|Craig Halkett,Stuart Findlay,Stephen Kingsley|Cammy Devlin+1,Beni Baningime,Alexandros Kyziridis+2|Lawrence Shankland^+3,Cláudio Braga+3
Hibernian;gw;70;Raphael Sallinger|Jack Iredale,Warren O'Hora|Josh Mulligan,Jamie McGrath|Kieron Bowie+2,Martin Boyle^+1
Motherwell;ym;70;Calum Ward||Elliot Watt,Lukas Fadinger|Tawanda Maswanhise+2
Aberdeen;rw;69;Dimitar Mitov+1||Graeme Shinnie^|Kevin Nisbet+1,Topi Keskinen
Falkirk;nw;66;|||
Dundee United;ok;67;||Vicko Ševelj|Zac Sapsford
St Mirren;kw;66;|||
Dundee;nw;65;|||Simon Murray^
Kilmarnock;bw;65;|||
Livingston;yk;63;|||
@ar1;Liga Profesional;Argentina;1;
River Plate;wr;78;Franco Armani^,Santiago Beltrán*|Gonzalo Montiel+2,Paulo Díaz,Lucas Martínez Quarta+1,Marcos Acuña^+1,Lautaro Rivero*,Fabricio Bustos|Aníbal Moreno+1,Fausto Vera+1,Juan Fernando Quintero^+2,Kevin Castaño,Giuliano Galoppo,Santiago Lencina*|Sebastián Driussi+2,Maximiliano Salas,Facundo Colidio+1,Ian Subiabre*
Boca Juniors;by;78;Agustín Marchesín^+1,Leandro Brey*|Luis Advíncula^,Lautaro Di Lollo*+1,Ayrton Costa,Lautaro Blanco,Marco Pellegrino,Juan Barinaga|Leandro Paredes+5,Milton Delgado*+1,Ander Herrera^,Carlos Palacios,Alan Velasco,Williams Alarcón|Miguel Merentiel+3,Milton Giménez+1,Edinson Cavani^,Exequiel Zeballos*+1,Adam Bareiro
Racing;sw;76;Facundo Cambeses+3|Gastón Martirena+1,Marcos Rojo^,Marco Di Cesare,Gabriel Rojas+1,Nazareno Colombo|Bruno Zuculini^-1,Santiago Sosa+1,Matías Zaracho+1|Adrián Martínez^+3,Santiago Solari,Duván Vergara,Tomás Conechny
Estudiantes;rw;75;Fernando Muslera^+1|Román Gómez*,Santiago Núñez+1,Leandro González Pirez^,Gastón Benedetti|Santiago Ascacibar+1,Ezequiel Piovi^,Edwin Cetré+1,Tiago Palacios+1|Guido Carrillo^+1,Lucas Alario^
Rosario Central;yb;75;Jeremías Ledesma+1|Emanuel Coronel,Carlos Quintana^,Facundo Mallo,Agustín Sández+1|Ángel Di María^+6,Franco Ibarra+1,Ignacio Malcorra^+1,Jaminton Campaz+1|Alejo Véliz+1,Enzo Copetti
Vélez Sarsfield;wb;74;Tomás Marchiori+1|Emanuel Mammana,Lisandro Magallán^,Elías Gómez|Rodrigo Aliendro^,Manuel Lanzini^+1,Tomás Galván+1|Braian Romero^+1,Matías Pellegrini
Lanús;mw;74;Nahuel Losada+1|Gonzalo Pérez*,Carlos Izquierdoz^+1,José Canale,Sasha Marcich|Agustín Medina+1,Marcelino Moreno+2,Agustín Cardozo|Rodrigo Castillo+2,Eduardo Salvio^+1,Walter Bou^
Independiente;rw;74;Rodrigo Rey^+1|Federico Vera,Kevin Lomónaco+2,Sebastián Valdez|Iván Marcone^,Lautaro Millán*,Santiago Montiel|Gabriel Ávalos^+2,Matías Abaldo*+1,Luciano Cabral
San Lorenzo;nr;72;Orlando Gill+2|Ezequiel Herrera,Jhohan Romaña+1,Gastón Hernández+1,Mathías De Ritis|Nicolás Tripichio,Ignacio Perruzzi*|Alexis Cuello+2,Matías Reali
Argentinos Juniors;rw;74;Diego Rodríguez^,Brayan Cortés+1|Leandro Lozano,Francisco Álvarez+1,Sebastián Prieto|Nicolás Oroz+1,Alan Lescano+2,Federico Fattori|Tomás Molina+1,Hernán López Muñoz
Talleres;nw;73;Guido Herrera^+1|Matías Catalán+1,Augusto Schott,José Luis Palomino^|Matías Galarza,Ulises Ortegoza|Valentín Depietri,Ronaldo Martínez
Huracán;wr;72;Hernán Galíndez^+1|Fabio Pereyra,César Ibáñez|Leonardo Gil^|Matko Miljevic+1
Belgrano;sw;71;Thiago Cardozo|Leonardo Morales|Lucas Zelarayán^+3,Santiago Longo|Lucas Passerini,Franco Jara^
Defensa y Justicia;yg;71;|||Aaron Molinas+1
Platense;kw;71;Juan Pablo Cozzani|Ignacio Vázquez+1,Tomás Silva||
Tigre;br;71;Felipe Zenobio||Sebastián Medina|David Romero,Ignacio Russo+1
Newell's Old Boys;rk;70;||Ever Banega^+2|
Independiente Rivadavia;bw;71;||Matías Fernández|Sebastián Villa+3,Alex Arce+1
Barracas Central;wr;70;|Nicolás Capraro|Iván Tapia,Rodrigo Insúa^+1|
Deportivo Riestra;wk;69;Ignacio Arce+1||Milton Céliz|
Unión Santa Fe;rw;70;||Mauro Pittón|Cristian Tarragona,Lucas Gamba^
Banfield;gw;69;||Lautaro Ríos|
Instituto;rw;69;Manuel Roffo|Fernando Alarcón||
Gimnasia La Plata;wb;69;Nelson Insfrán|||Marcelo Torres
Central Córdoba;kw;69;Alan Aguerre||José Florentín|
Atlético Tucumán;sw;69;|||Leandro Díaz,Mateo Bajamich
Sarmiento;gw;67;|||
Aldosivi;yg;67;|||
Gimnasia Mendoza;wk;66;|||
Estudiantes Río Cuarto;sw;65;|||
@sa1;Saudi Pro League;Arábia Saudita;1;
Al Hilal;bw;83;Yassine Bounou^+2,Mohammed Al-Owais^-7|Kalidou Koulibaly^+1,Hassan Tambakti-3,Ali Lajami-6,Theo Hernández+1,Mohamed Kanno-5|Rúben Neves+2,Sergej Milinković-Savić+2,Nasser Al-Dawsari-7|Salem Al-Dawsari^,Malcom+1,Darwin Núñez+1,Karim Benzema^+3
Al Nassr;yb;82;Bento,Nawaf Al-Aqidi-6|Mohamed Simakan+1,Iñigo Martínez^+1,Abdulelah Al-Amri-6,Nawaf Boushal-7,Sultan Al-Ghannam-7|Marcelo Brozović^+1,Abdullah Al-Khaibari-6,Angelo*-3,Ayman Yahya-6|Cristiano Ronaldo^+4,Sadio Mané^+1,João Félix+2,Kingsley Coman+2
Al Ittihad;yk;80;Predrag Rajković+1|Danilo Pereira^,Hassan Kadesh-4,Mario Mitaj,Jan-Carlo Šimić*-2,Muhannad Al-Shanqeeti-5|Fabinho^+2,Houssem Aouar+2,Mahamadou Doumbia*-3|Moussa Diaby+3,Steven Bergwijn+2,Youssef En-Nesyri+1
Al Ahli;gw;82;Édouard Mendy^+2|Merih Demiral,Roger Ibañez+2,Ali Majrashi-5,Zakaria Hawsawi-5|Franck Kessié+1,Enzo Millot,Valentin Atangana*-4|Ivan Toney+3,Riyad Mahrez^+2,Galeno+1,Firas Al-Buraikan-5
Al Qadsiah;ry;78;Koen Casteels^+3|Nacho^+1,Gastón Álvarez,Jehad Thikri-4|Nahitan Nández+2,Julián Weigl+1,Christopher Bonsu Baah|Mateo Retegui+4,Julián Quiñones+3
Neom SC;bw;74;Luís Maximiano|Ahmed Hegazi^|Amadou Koné*,Abdoulaye Doucouré^|Alexandre Lacazette^+2,Saïd Benrahma+2
Al Shabab;wk;72;Marcelo Grohe^|Wesley Hoedt+1|Josh Brownhill+2,Vincent Sierro|Yannick Carrasco+4,Abderrazak Hamdallah^+1
Al Ettifaq;gr;72;Marek Rodák|Jack Hendry|Georginio Wijnaldum^+3|Moussa Dembélé+2
Al Taawoun;yb;72;Mailson|Andrei Girotto^|Angelo Fulgini,Ashraf El Mahdioui|Roger Martínez+1
Al Fateh;gb;69;||Sofiane Bendebka|Mourad Batna^+1,Matías Vargas
Al Khaleej;yg;70;Anthony Moris^||Konstantinos Fortounis^+2|Joshua King^+1
Al Fayha;ob;69;Orlando Mosquera|Chris Smalling^+1||Fashion Sakala+1
Al Kholood;rk;68;|William Troost-Ekong^+1|John Buckley|Ramiro Enrique
Damac;yr;67;|||
Al Riyadh;rk;67;Milan Borjan^|Yoann Barbet^||
Al Hazem;yr;66;||Fábio Martins^|
Al Okhdood;bk;65;|||
Al Najma;gw;64;|||
@us1;Major League Soccer;Estados Unidos e Canadá;1;
Inter Miami;pk;79;Dayne St. Clair+1|Gonzalo Luján,Maximiliano Falcón,Noah Allen*,Sergio Reguilón,Ian Fray|Rodrigo De Paul+5,Telasco Segovia*+1,Yannick Bright|Lionel Messi^+9,Luis Suárez^+2,Tadeo Allende+1,Mateo Silvetti*,Germán Berterame+1
LAFC;kw;77;Hugo Lloris^+1|Ryan Hollingshead^-1,Eddie Segura,Nkosi Tafari,Ryan Porteous,Sergi Palencia|Mark Delgado,Timothy Tillman,Stephen Eustáquio+1|Son Heung-min^+7,Denis Bouanga+5,Nathan Ordaz*
Vancouver Whitecaps;wn;76;Yohei Takaoka|Tristan Blackmon+1,Mathías Laborda|Thomas Müller^+3,Andrés Cubas+1,Sebastian Berhalter+2|Brian White+2,Emmanuel Sabbi
FC Cincinnati;ob;76;Roman Celentano+1|Matt Miazga,Miles Robinson+1|Evander+5,Pavel Bucha+1|Kévin Denkey+2
Philadelphia Union;nb;74;Andre Blake^+2|Nathan Harriel,Jakob Glesnes^|Danley Jean Jacques+1|Bruno Damiani
San Diego FC;bk;75;CJ dos Santos|Christopher McVey|Jeppe Tverskov^+1,Aníbal Godoy^|Anders Dreyer+5,Hirving Lozano+3
Seattle Sounders;gb;75;Stefan Frei^,Andrew Thomas|Yeimar Gómez Andrade^+1,Jackson Ragen,Alex Roldan|Cristian Roldan+2,Obed Vargas*+1,Albert Rusnák^+1|Jordan Morris+1,Pedro de la Vega
Columbus Crew;yk;74;Patrick Schulte|Steven Moreira+1,Malte Amundsen|Dylan Chambost,Max Arfsten+1|Diego Rossi+2,Wessam Abou Ali+1
Minnesota United;kb;73;|Michael Boxall^|Joaquín Pereyra+2,James Rodríguez^+3|Kelvin Yeboah+1
Charlotte FC;sk;74;Kristijan Kahlina+2|Tim Ream^,Adilson Malanda+1|Ashley Westwood^,Pep Biel+2|Wilfried Zaha^+2,Idan Toklomati*
New York City FC;sn;74;Matt Freese+2|Thiago Martins+1|Maxi Moralez^|Alonso Martínez+3,Hannes Wolf+1
Nashville SC;yn;74;Joe Willis^|Walker Zimmerman,Daniel Lovitz^|Hany Mukhtar^+3|Sam Surridge+4
Orlando City;vw;73;|Robin Jansson^|Eduard Atuesta|Martín Ojeda+3,Marco Pašalić+1
Atlanta United;rk;72;||Miguel Almirón+3,Alexey Miranchuk+2|Emmanuel Latte Lath+1
LA Galaxy;wn;73;|Maya Yoshida^|Riqui Puig+5,Marco Reus^+2|Gabriel Pec+3,Joseph Paintsil+2,João Klauss
Portland Timbers;gy;72;|Finn Surman|David Da Costa+2,Diego Chará^|Antony,Kristoffer Velde+2
New York Red Bulls;wr;73;Ethan Horvath|Omar Valencia*|Emil Forsberg^+3|Eric Maxim Choupo-Moting^+2
Austin FC;gk;72;Brad Stuver^+1||Owen Wolff*+1|Brandon Vazquez+1,Myrto Uzuni+1
Chicago Fire;rb;73;Chris Brady*|Jack Elliott|Philip Zinckernagel+3|Hugo Cuypers+4,Jonathan Bamba+1
FC Dallas;rb;71;||Lalas Abubakar|Petar Musa+4
Houston Dynamo;ok;72;||Héctor Herrera^+1|Ezequiel Ponce+1,Guilherme+1
Colorado Rapids;mb;71;Zack Steffen+1|||Rafael Navarro+1,Darren Yapi*
Real Salt Lake;rb;71;Rafael Cabral|Justen Glad|Diego Luna*+4|
San Jose Earthquakes;bk;71;|||Preston Judd,Timo Werner+3
Sporting Kansas City;bn;69;|||Dejan Joveljić+3
St. Louis City;rn;71;Roman Bürki^+2|||Eduard Löwen,Marcel Hartel+2
New England Revolution;nr;70;Matt Turner+1||Carles Gil^+4|Dor Turgeman+1
Toronto FC;rw;71;||Jonathan Osorio^,Djordje Mihailovic+2|Josh Sargent+2
CF Montréal;bk;69;||Samuel Piette^|Prince Owusu+2
DC United;kr;69;||Peglow|Christian Benteke^+3
@mx1;Liga MX;México;1;
Toluca;rw;77;Luis García|Bruno Méndez+1,Everardo López,Jesús Gallardo^+1|Marcel Ruiz+3,Franco Romero,Jesús Angulo+1,Nicolás Castro+1|Paulinho^+4,Helinho+1,Alexis Vega+3
América;yb;77;Luis Ángel Malagón+3|Kevin Álvarez,Sebastián Cáceres+1,Igor Lichnovsky,Cristian Borja,Ramón Juárez|Erick Sánchez+1,Álvaro Fidalgo+2,Raphael Veiga+2|Brian Rodríguez+1,Henry Martín^+1,Alejandro Zendejas+2
Cruz Azul;bw;77;Andrés Gudiño,Kevin Mier+2|Jorge Sánchez,Willer Ditta+2,Gonzalo Piovi+1,Omar Campos*,Rodolfo Rotondi+1|Erik Lira+2,Carlos Rodríguez+2,Jeremy Márquez,José Paradela+3|Gabriel Fernández+1,Ángel Sepúlveda^
Tigres;yb;77;Nahuel Guzmán^+1|Joaquim+1,Javier Aquino^,Jesús Angulo+1,Rómulo|Juan Brunetta+4,Fernando Gorriarán+2,Diego Lainez+1|Ángel Correa+5,André-Pierre Gignac^,Nicolás Ibáñez
Monterrey;nw;77;Santiago Mele+1|Sergio Ramos^,Víctor Guzmán,Gerardo Arteaga+1,Stefan Medina^|Sergio Canales^+3,Óliver Torres+1,Jorge Rodríguez+1|Lucas Ocampos+2,Anthony Martial+1,Jesús Corona^+1
Chivas;rb;75;Raúl Rangel+2|Gilberto Sepúlveda,Bryan González+1,Diego Campillo*|Luis Romo+1,Roberto Alvarado+2,Omar Govea|Armando González*+4,Javier Hernández^,Alan Pulido^
Pumas;bn;74;Keylor Navas^+4|Nathan Silva,Álvaro Angulo+1|Aaron Ramsey^,José Caicedo,Adalberto Carrasquilla+3|Guillermo Martínez,Robert Morales
Pachuca;bw;73;Carlos Moreno+1|||Enner Valencia^+2,Oussama Idrissi+3
Tijuana;rk;72;||Gilberto Mora*+5|Kevin Castañeda+1
León;gw;72;||Andrés Guardado^,Iván Moreno|Ismael Díaz+1
Atlas;rk;71;Camilo Vargas^+3|||Uroš Đurđević^+1
Santos Laguna;gw;70;Carlos Acevedo+2|||
FC Juárez;gr;71;Sebastián Jurado|||Óscar Estupiñán+1
Necaxa;rw;70;|||
Querétaro;bk;69;|||
Atlético San Luis;rb;70;|||João Pedro+3
Mazatlán;vk;69;|||
Puebla;wb;68;|||
@uy1;Primera División;Uruguai;1;
Nacional;wb;73;Luis Mejía^+1|Sebastián Coates^+2,Julián Millán+1|Luciano Boggio,Lucas Rodríguez|Nicolás López^+1,Maximiliano Gómez+1
Peñarol;yk;73;Washington Aguerre|Javier Méndez,Nahuel Herrera*+1,Maximiliano Olivera^|Leonardo Fernández+4,Eric Remedi|Maximiliano Silvera+1,Matías Arezo+1
Liverpool Montevideo;kb;69;|||
Defensor Sporting;vw;69;|||
Boston River;rg;67;|||
Racing Montevideo;gw;67;|||
Danubio;wk;66;|||
Montevideo City Torque;sw;68;|||
Montevideo Wanderers;kw;67;|||
Cerro Largo;bw;66;|||
Juventud;bw;66;|||
Progreso;yr;64;|||
Cerro;sw;64;|||
Albion;rb;63;|||
Central Español;rb;63;|||
Deportivo Maldonado;gr;63;|||
@co1;Liga BetPlay;Colômbia;1;
Atlético Nacional;gw;74;David Ospina^+2|William Tesillo^+1,Camilo Cándido,Andrés Román|Edwin Cardona^+2,Jorman Campuzano,Matheus Uribe^+1|Alfredo Morelos+2,Marlos Moreno
Junior;rw;73;Mauro Silveira|||Teófilo Gutiérrez^,Luis Fernando Muriel^+2
Millonarios;bw;72;Diego Novoa|Andrés Llinás+1||Radamel Falcao^+1,Leonardo Castro^+1
América de Cali;rw;72;Joel Graterol||Josen Escobar*|Adrián Ramos^
Independiente Santa Fe;rw;71;Andrés Marmolejo||Daniel Torres^|Hugo Rodallega^+2
Independiente Medellín;rb;72;||Baldomero Perlaza|Francisco Fydriszewski+1
Deportes Tolima;my;71;|||
Deportivo Cali;gw;69;|||
Once Caldas;wk;70;|||Dayro Moreno^+3
Atlético Bucaramanga;yg;70;|||
Deportivo Pasto;br;67;|||
Deportivo Pereira;yr;66;|||
Águilas Doradas;yk;67;|||
Fortaleza CEIF;bw;68;|||
La Equidad;gw;65;|||
Alianza FC;yg;65;|||
Boyacá Chicó;bw;64;|||
Llaneros;yb;65;|||
Unión Magdalena;br;64;|||
Envigado;og;64;|||
@cl1;Liga de Primera;Chile;1;
Coquimbo Unido;yk;71;Diego Sánchez^+1|Bruno Cabrera,Manuel Fernández|Sebastián Galani,Matías Palavecino+1|Cecilio Waterman^+1
Colo-Colo;wk;73;Fernando de Paul|||Javier Correa,Lucas Cepeda+2
Universidad de Chile;br;73;Gabriel Castellón|Matías Zaldivia^,Franco Calderón|Marcelo Díaz^,Charles Aránguiz^+1|Lucas Assadi*+3,Eduardo Vargas^
Universidad Católica;wb;72;Vicente Bernedo*|Daniel González,Eugenio Mena^|Jhojan Valencia|Fernando Zampedri^+3,Clemente Montes
Palestino;rg;69;|||
Audax Italiano;gw;69;|||
O'Higgins;sw;69;|||
Huachipato;bk;68;|||
Cobresal;ow;67;|||
Everton de Viña;yb;67;|||
Ñublense;rw;67;|||
Unión La Calera;rw;66;|||
Deportes La Serena;mw;65;|||
Deportes Limache;rw;65;|||
Universidad de Concepción;yb;64;|||
Deportes Concepción;vw;64;|||
@jp1;J1 League;Japão;1;
Kashima Antlers;mn;74;Tomoki Hayakawa+2|Naomichi Ueda^+1,Koki Anzai|Gaku Shibasaki^+1|Léo Ceará+3,Yuma Suzuki+2
Kashiwa Reysol;yk;73;||Yoshio Koizumi+1|Mao Hosoya+2
Kyoto Sanga;vw;72;|||Rafael Elias+2
Sanfrecce Hiroshima;vw;73;Keisuke Osako+2|Hayato Araki+1,Sho Sasaki^||Ryo Germain+1
Vissel Kobe;mw;73;Daiya Maekawa+1|Gotoku Sakai^||Yuya Osako^+2,Yoshinori Muto^+1
Machida Zelvia;bw;72;Kosei Tani+1|Gen Shoji^||Yuki Soma+2
Urawa Red Diamonds;rk;72;Shusaku Nishikawa^|Marius Høibråten||Matheus Sávio+2
Kawasaki Frontale;sk;72;||Yasuto Wakizaka+1|Erison+2,Akihiro Ienaga^
Gamba Osaka;bk;71;Masaaki Higashiguchi^||Takashi Usami^+1|Issam Jebali
Cerezo Osaka;pn;70;||Shinji Kagawa^|Rafael Ratão+1
FC Tokyo;br;70;||Kento Hashimoto|Marcelo Ryan+1,Yuto Nagatomo^
Avispa Fukuoka;nw;69;|||
Shimizu S-Pulse;ob;69;||Takashi Inui^+1|
Fagiano Okayama;mn;68;|||
Nagoya Grampus;ro;70;||Sho Inagaki^+2|Mateus Castro+1
Tokyo Verdy;gw;69;Matheus Vidotto|||
Yokohama F. Marinos;br;70;||Takuya Kida|
Mito HollyHock;bw;67;|||
V-Varen Nagasaki;ob;68;|||Matheus Jesus+2
JEF United Chiba;yg;67;|||
@kr1;K League 1;Coreia do Sul;1;
Jeonbuk Hyundai Motors;gy;73;Song Bum-keun+1|Kim Tae-hwan^|Park Jin-seob+2,Kang Sang-yoon*|Andrea Compagno+1,Tiago Orobó
Ulsan HD;by;72;Jo Hyeon-woo^+3|Kim Young-gwon^+1||Erick Farias+1
Daejeon Hana Citizen;gm;71;||Lee Soon-min|Joo Min-kyu^+2
Pohang Steelers;kr;70;||Ki Sung-yueng^,Oberdan|Lee Ho-jae+1
FC Seoul;rk;71;|||Jesse Lingard^+3
Gimcheon Sangmu;rw;70;|||Lee Dong-gyeong+2
Gangwon FC;ob;69;|||
Gwangju FC;yk;69;|||
FC Anyang;vw;68;|||
Jeju SK;ow;69;|||
Incheon United;bk;69;|||Stefan Mugoša^+3
Bucheon FC;rk;66;|||
@gr1;Super League;Grécia;1;
Olympiacos;rw;78;Konstantinos Tzolakis*+2|Rodinei^+1,Lorenzo Pirola+1,Panagiotis Retsos+1,Francisco Ortega|Santiago Hezze+1,Dani García^,Chiquinho+1,Christos Mouzakitis*+3|Ayoub El Kaabi^+4,Mehdi Taremi^+2,Gelson Martins+1,Daniel Podence+1
PAOK;kw;76;Antonis Tsiftsis|Tomasz Kędziora,Dejan Lovren^,Abdul Rahman Baba^+1|Giannis Konstantelias*+4,Magomed Ozdoev^|Taison^,Andrija Živković+1,Georgios Giakoumakis+1
AEK Atenas;yk;76;Thomas Strakosha+1|Lazaros Rota+1,Harold Moukoudi|Orbelín Pineda+1,Răzvan Marin+1|Luka Jović+3,Aboubakary Koïta+1
Panathinaikos;gw;75;Bartłomiej Drągowski|Ahmed Touba,Giorgos Vagiannidis|Anastasios Bakasetas^+2,Tasos|Karol Świderski+1,Cyriel Dessers,Anass Zaroury
Aris;yk;70;|||Loren Morón+1
Levadiakos;gb;68;|||
OFI;kw;67;|||
Volos;rb;66;|||
Atromitos;bw;66;|||
Asteras Tripolis;yb;66;|||
Kifisia;rw;65;|||
Panetolikos;yb;65;|||
AEL Larissa;mw;64;|||
Panserraikos;rw;64;|||
@ch1;Super League Suíça;Suíça;1;
Basel;rb;74;Marwin Hitz^+1|||Xherdan Shaqiri^+4,Philip Otele+1,Albian Ajeti
Young Boys;yk;73;Marvin Keller|Loris Benito^||Chris Bedia+1,Christian Fassnacht^+1
Servette;mw;71;|Steve Rouiller^|Timothé Cognat+1,Miroslav Stevanović^+2|
Lugano;kw;71;|||Renato Steffen^+1
St. Gallen;gw;72;Lawrence Ati Zigi+1|||
FC Thun;rw;71;|||
Lausanne-Sport;bw;70;|||
FC Zürich;bw;70;|||
Luzern;bw;69;|||
Sion;rw;69;|||
Grasshopper;bw;66;|||
Winterthur;rw;64;|||
@at1;Bundesliga Áustria;Áustria;1;
Red Bull Salzburg;wr;75;Alexander Schlager+1|||Karim Onisiwo^,Yorbe Vertessen
Sturm Graz;kw;74;|Jon Gorenc Stanković,Dimitri Lavalée|Otar Kiteishvili+3|
Rapid Wien;gw;72;Niklas Hedl+1||Matthias Seidl+1|
LASK;kw;71;||Sascha Horvath+1|
Austria Wien;vw;71;|Aleksandar Dragović^+1|Dominik Fitz+1|
Wolfsberger AC;wk;71;|||
Hartberg;bw;68;|||
WSG Tirol;gw;67;|||
SCR Altach;kw;67;|||
Ried;gk;66;|||
Grazer AK;rw;65;|||
Blau-Weiß Linz;bw;66;|||
@dk1;Superliga;Dinamarca;1;
FC Copenhagen;wb;76;Dominik Kotarski+1|Rodrigo Huescas*+1,Pantelis Hatzidiakos,Gabriel Pereira+2|Thomas Delaney^,William Clem|Mohamed Elyounoussi^+2,Andreas Cornelius^,Youssoufa Moukoko,Viktor Dadason*+1
Midtjylland;kr;76;Elías Rafn Ólafsson+1|Mads Bech Sørensen,Ousmane Diao+1|Aral Şimşir+3,Denil Castillo+1|Franculino Djú*+4,Cho Gue-sung+1
Brøndby;yb;72;Patrick Pentz+1|||Nicolai Vallys+1
AGF;wn;72;|||Patrick Mortensen^+2
Nordsjælland;yr;71;|||
Silkeborg;rw;69;|||
Viborg;gw;68;|||
Randers;bw;68;|||
OB;bw;68;|||
Sønderjyske;sw;66;|||
Fredericia;rw;65;|||
Vejle;rw;64;|||
@ua1;Premier-liha;Ucrânia;1;
Shakhtar Donetsk;ok;76;Dmytro Riznyk+1|Yukhym Konoplya+1,Mykola Matviyenko+2|Artem Bondarenko+1,Pedrinho+1,Marlon Gomes*+1,Alisson Santana*|Kauã Elias*+2,Lassina Traoré,Kevin*
Dynamo Kyiv;bw;74;Ruslan Neshcheret|Taras Mykhavko*,Kostiantyn Vivcharenko|Mykola Shaparenko+2,Vitaliy Buyalskyi^+1,Oleksandr Yarmolenko|Andriy Yarmolenko^+1,Matviy Ponomarenko*
Polissya Zhytomyr;gy;70;|||
LNZ Cherkasy;vw;69;|||
Metalist 1925;yb;69;|||
Kryvbas;rw;69;|||
Kolos Kovalivka;yk;68;|||
Karpaty Lviv;gw;68;|||
Zorya Luhansk;kw;68;|||
Veres Rivne;rk;66;|||
Obolon Kyiv;gw;65;|||
Rukh Lviv;yk;65;|||
Kudrivka;bw;65;|||
Epitsentr;yb;65;|||
Oleksandriya;yk;66;|||
SC Poltava;gw;62;|||
@hr1;HNL;Croácia;1;
Dinamo Zagreb;bw;75;Dominik Livaković+3|Scott McKenna+1,Bruno Goda,Moris Valinčić*|Josip Mišić^+1,Miha Zajc+1|Dion Drena Beljo+2,Arbër Hoxha
Hajduk Split;wb;73;Ivica Ivušić|||Marko Livaja^+3,Michele Šego
Rijeka;wb;72;Martin Zlomislić+1||Toni Fruk+4|
Osijek;bw;68;|||
Istra 1961;yg;67;|||
Varaždin;bw;67;|||
Slaven Belupo;bw;67;|||
Lokomotiva Zagreb;bw;67;|||
Gorica;rw;66;|||
Vukovar 1991;bw;64;|||
@za1;Premiership;África do Sul;1;
Mamelodi Sundowns;yb;74;Ronwen Williams^+3|Aubrey Modiba+1,Khuliso Mudau+1,Grant Kekana^|Teboho Mokoena+3,Marcelo Allende+2|Iqraam Rayners+1,Themba Zwane^,Arthur Sales
Orlando Pirates;kw;72;Sipho Chaine|Nkosinathi Sibisi,Olisa Ndah|Thalente Mbatha|Relebohile Mofokeng*+3,Evidence Makgopa
Kaizer Chiefs;yk;69;Brandon Petersen|||
Stellenbosch;mw;67;|||
AmaZulu;gw;66;|||
Sekhukhune United;wk;66;|||
Golden Arrows;yg;65;|||
Polokwane City;bw;65;|||
Durban City;bw;65;|||
TS Galaxy;rw;64;|||
Richards Bay;bw;64;|||
Siwelele;gw;63;|||
Chippa United;bw;63;|||
Magesi;rw;62;|||
Marumo Gallants;mw;62;|||
Orbit College;bw;61;|||
@au1;A-League;Austrália e Nova Zelândia;1;
Auckland FC;bk;69;||Felipe Gallegos|Sam Cosgrove,Guillermo May+1
Melbourne City;sw;69;Patrick Beach|Aziz Behich^+1||Andreas Kuen,Max Caputo*
Melbourne Victory;nw;68;||Juan Mata^+1|Nikos Vergos
Sydney FC;sn;68;Harrison Devenish-Meares||Joe Lolley^+1|
Adelaide United;ry;67;||Craig Goodwin^+2|
Western Sydney Wanderers;rk;67;Lawrence Thomas||Kosta Barbarouses^|Brandon Borrello+1
Central Coast Mariners;yn;65;||Trent Sainsbury^|
Macarthur FC;kw;66;||Luke Brattan^|
Brisbane Roar;ob;64;|||
Newcastle Jets;bo;66;||Lachlan Rose|
Perth Glory;vo;64;|||
Wellington Phoenix;yk;64;|||
@ec1;LigaPro;Equador;1;
Independiente del Valle;kb;73;Guido Villar|Richard Schunke^,Mateo Carabajal|Jordy Alcívar+1,Junior Sornoza^+1|
LDU Quito;wr;73;Gonzalo Valle+1|Ricardo Adé^+1,Leonel Quiñónez|Fernando Cornejo,Lucas Villarruel|Michael Estrada+1,Jeison Medina
Barcelona SC;yk;72;José Contreras+1||Joaquín Valiente|Octavio Rivero^+1
Emelec;bw;69;|||
Universidad Católica (EQU);sw;69;|||
Aucas;yr;67;|||
Orense;gw;67;|||
Deportivo Cuenca;rk;67;|||
Delfín;yb;65;|||
Libertad FC;ow;66;|||
Macará;sw;65;|||
Mushuc Runa;gr;65;|||
Técnico Universitario;rw;65;|||
Manta FC;sw;63;|||
Guayaquil City;sw;62;|||
Leones del Norte;yk;62;|||
@py1;Primera División (PAR);Paraguai;1;
Cerro Porteño;br;72;Alexis Martín Arias|Gustavo Velázquez,Matías Pérez|Robert Piris da Motta,Jorge Morel|Jonatan Torres,Cecilio Domínguez+1
Olimpia;wk;71;Gastón Olveira|||
Libertad;kw;72;||Hernesto Caballero|Lorenzo Melgarejo+1,Roque Santa Cruz^
Guaraní;yk;70;||Alcides Benítez|
Nacional Asunción;wb;67;|||
Sportivo Trinidense;by;66;|||
Sportivo Luqueño;by;66;|||
Recoleta;yk;66;|||
Sportivo Ameliano;bk;66;|||
2 de Mayo;wr;65;|||
Rubio Ñu;gw;62;|||
San Lorenzo (PAR);br;62;|||
@se1;Allsvenskan;Suécia;1;
Mjällby;yk;71;||Elliot Stroud+1|
Hammarby;gw;71;||Nahir Besara^+3|
Malmö FF;sw;73;||Anders Christiansen^+1,Hugo Bolin+2|
Djurgården;bs;69;|||
AIK;ky;69;|||
GAIS;gk;69;|||
IFK Göteborg;bw;69;|||
Elfsborg;yk;69;|||
Sirius;bk;68;|||
Häcken;yk;69;|||
Brommapojkarna;rk;66;|||
Halmstad;bw;64;|||
Degerfors;rw;64;|||
Kalmar FF;rw;65;|||
Örgryte;rb;63;|||
Västerås;gw;64;|||
@no1;Eliteserien;Noruega;1;
Bodø/Glimt;yk;78;Nikita Haikin^+1|Fredrik Sjøvold,Odin Bjørtuft+1,Jostein Gundersen,Fredrik André Bjørkan+1|Patrick Berg+3,Sander Berg,Håkon Evjen+2,Ulrik Saltnes^,Sondre Brunstad Fet|Jens Petter Hauge+3,Kasper Høgh+3,Ole Didrik Blomberg+1
Viking;nw;72;||Zlatko Tripić^+2|
Brann;rw;72;||Felix Horn Myhre+1|Bård Finne^
Rosenborg;wk;70;||Ole Selnæs^|
Tromsø;rw;69;|||
Molde;bw;71;|||
Lillestrøm;yk;69;|||
Fredrikstad;wr;68;|||
Sandefjord;br;67;|||
Vålerenga;br;68;|||
Sarpsborg 08;bw;67;|||
KFUM Oslo;rk;66;|||
HamKam;gw;66;|||
Kristiansund;bw;65;|||
Aalesund;ob;65;|||
Start;yk;65;|||
@pl1;Ekstraklasa;Polônia;1;
Lech Poznań;bw;74;Bartosz Mrozek+1|Joel Pereira+1,Antonio Milić^||Mikael Ishak^+3,Luis Palma+1,Ali Gholizadeh+1
Legia Warszawa;wg;73;Kacper Tobiasz|Kamil Piątkowski,Radovan Pankov|Bartosz Kapustka+1|Mileta Rajović
Raków Częstochowa;rb;73;Kacper Trelowski|||Jonatan Brunes+2
Jagiellonia;yr;73;Sławomir Abramowicz*||Taras Romanczuk^|Afimico Pululu+3,Jesús Imaz^+3
Pogoń Szczecin;bm;70;||Kamil Grosicki^+2|
Górnik Zabrze;wb;70;||Lukas Podolski^|
Cracovia;rw;70;|||
Widzew Łódź;rw;69;|||
Zagłębie Lubin;ow;69;|||
Korona Kielce;yr;68;|||
Motor Lublin;yw;68;|||
Radomiak;gw;67;|||
Lechia Gdańsk;gw;67;|||Tomáš Bobček+2
Piast Gliwice;br;67;|||
GKS Katowice;yk;67;|||
Wisła Płock;bw;67;|||
Arka Gdynia;yb;65;|||
Termalica;ow;65;|||
@cz1;Chance Liga;República Tcheca;1;
Slavia Praga;rw;77;Jindřich Staněk+1|Tomáš Holeš^,David Zima,Ogbu,David Douděra|Lukáš Provod+2,Oscar Dorley,Michal Sadílek,Christos Zafeiris+1|Tomáš Chorý^+1,Mojmír Chytil,Vasil Kušej
Sparta Praga;mb;76;Peter Vindahl|Asger Sørensen,Jaroslav Zelený^|Kaan Kairinen+2,Lukáš Sadílek|Jan Kuchta+1,Veljko Birmančević+2,Lukáš Haraslín+2
Viktoria Plzeň;rb;75;Martin Jedlička|Václav Jemelka,Sampson Dweh|Amar Memić+1,Lukáš Červ|Matěj Vydra^,Rafiu Durosinmi+1
Jablonec;gw;70;|||
Slovan Liberec;bw;69;|||
Sigma Olomouc;bw;69;|||
Baník Ostrava;bw;69;|||
Hradec Králové;kw;68;|||
Bohemians 1905;gw;67;|||
Karviná;gw;67;|||
Pardubice;rw;66;|||
Mladá Boleslav;bw;67;|||
Zlín;yb;66;|||
Teplice;yb;66;|||
Slovácko;bw;66;|||
Dukla Praga;mw;65;|||
@eg1;Premier League do Egito;Egito;1;
Al Ahly;rw;75;Mohamed El Shenawy^+2|Yasser Ibrahim+1,Mohamed Hany,Yassine Marei|Marwan Attia+1,Emam Ashour+3,Aliou Dieng+1|Trézéguet+2,Zizo+3,Achraf Bencharki+2
Zamalek;wr;72;Mohamed Awad|Hossam Abdelmaguid+1,Mahmoud Bentayg|Abdallah El Said^+1|Nasser Mansi,Seif El Jaziri
Pyramids FC;yb;74;Ahmed El Shenawy^+1|Mohamed Chibi+2,Ahmed Samy|Mohanad Lasheen+1,Blati Touré+1|Fiston Mayele+3,Mostafa Fathi
Al Masry;gw;69;|||
Ceramica Cleopatra;rw;69;|||
ENPPI;bw;67;|||
Smouha;bw;66;|||
Al Ittihad Alexandria;gw;66;|||
National Bank of Egypt;gr;67;|||
Modern Sport;kw;65;|||
ZED FC;gk;67;|||
Petrojet;bw;65;|||
`;
