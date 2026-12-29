/* Números de camisa. NUA: conferidos em listas de 2026. NUB: numeração conhecida, sem conferência recente. */
const NUA=`
Alavés:1 Antonio Sivera,2 Nicolás Valentini,3 Youssef Enriquez,4 Denis Suárez,5 Facundo Garcés,6 Ander Guevara,7 Ángel Pérez,8 Antonio Blanco,9 Mariano Díaz,10 Carles Aleñá,11 Toni Martínez,12 Hugo Novoa,13 Adrián Rodríguez,14 Nahuel Tenaglia,15 Lucas Boyé,16 Ville Koski,17 Jonny Otto,19 Pablo Ibáñez,21 Abde Rebbach,23 Carlos Protesoni
Athletic Club:1 Unai Simón,3 Dani Vivian,4 Aitor Paredes,5 Yeray Álvarez,6 Beñat Prados,7 Álex Berenguer,8 Oihan Sancet,9 Iñaki Williams,10 Nico Williams,11 Gorka Guruzeta,12 Jesús Areso,13 Álex Padilla,14 Aymeric Laporte,16 Íñigo Ruiz de Galarreta,17 Yuri Berchiche,18 Mikel Jauregizar,19 Adama Boiro,20 Alejandro Rego,21 Maroan Sannadi,22 Nico Serrano,23 Robert Navarro,24 Beñat Gerenabarrena,25 Álvaro Djaló
Atlético de Madrid:1 Juan Musso,2 José María Giménez,3 Obed Vargas,4 Rodrigo Mendoza,5 Johnny Cardoso,6 Koke,7 Lee Kang-in,8 Pablo Barrios,9 Alexander Sørloth,10 Álex Baena,11 Ademola Lookman,12 Carlos Martín,13 Jan Oblak,14 Marcos Llorente,17 Dávid Hancko,18 Marc Pubill,19 Julián Álvarez,20 Giuliano Simeone,21 Cristian Romero,22 Álex Grimaldo,23 Morten Hjulmand,24 Robin Le Normand
Barcelona:1 Joan García,2 João Cancelo,3 Alejandro Balde,5 Pau Cubarsí,6 Gavi,7 Fermín López,8 Pedri,9 Gabriel Jesus,10 Lamine Yamal,11 Raphinha,13 Wojciech Szczęsny,14 Karim Adeyemi,15 Andreas Christensen,16 Rodri,17 Anthony Gordon,18 Gerard Martín,19 Roony Bardghji,20 Dani Olmo,21 Frenkie de Jong,22 Marc Bernal,23 Jules Koundé,24 Eric García
Celta:1 Altay Bayındır,2 Carl Starfelt,3 Marcos Alonso,5 Sergio Carreira,6 Ilaix Moriba,7 Borja Iglesias,8 Miguel Román,9 Ferran Jutglà,10 Iago Aspas,11 Pablo Durán,13 Ionuț Radu,14 Aleix Febas,15 Álvaro Núñez,17 Javi Rueda,19 Williot Swedberg,20 Javi Rodríguez,22 Javi Galán,23 Hugo Álvarez
Deportivo La Coruña:1 Germán Parreño,3 Arnau Comas,4 Lucas Noubi,5 Dani Barcia,7 Pierre-Emerick Aubameyang,8 Diego Villares,9 Zakaria Eddahchouri,10 Yeremay Hernández,11 David Mella,12 Giacomo Quagliata,13 Leo Román,14 Riki Rodríguez,15 Miguel Loureiro,19 Luismi Cruz,21 Mario Soriano,23 Ximo Navarro,24 Angeliño
Elche:1 Matías Dituro,2 Buba Sangaré,4 Bambo Diaby,5 Federico Redondo,6 Pedro Bigas,8 Marc Aguado,10 Facundo Buonanotte,11 Germán Valera,12 Gonzalo Villar,14 Fer Niño,16 Martim Neto,17 Josan,19 Grady Diangana,20 Tete Morente,23 Víctor Chust,9 Ezequiel Ponce
Espanyol:3 Quilindschy Hartman,4 Urko González,5 Clemens Riedel,6 Leandro Cabrera,7 Javi Puado,8 Edu Expósito,9 Roberto Fernández,10 Pol Lozano,11 Pere Milla,13 Marko Dmitrović,14 Unai Núñez,17 Jofre Carreras,19 Kike García,20 Gabriel Moscardo,23 Omar El Hilali,24 Tyrhys Dolan
Getafe:1 Jiří Letáček,2 Djené Dakonam,3 Davinchi,4 Saba Sazonov,5 Abdel Abqar,6 Mario Martín,7 Juanmi,8 Christantus Uche,9 Borja Mayoral,10 Martín Satriano,11 Ramón Terrats,13 David Soria,14 Javi Muñoz,15 Sebastián Boselli,17 Kiko Femenía,19 Enes Ünal,21 Andrés García,22 Johan Mojica,23 Orel Mangala,24 Zaid Romero
Levante:1 Pablo Campos,2 Aïssa Mandi,4 Adrián de la Fuente,7 Roger Brugué,8 Jon Ander Olasagasti,9 Iván Romero,10 Carlos Álvarez,13 Mathew Ryan,20 Oriol Rey,21 Karl Etta Eyong,22 Jeremy Toljan,23 Manu Sánchez
Málaga:1 Alfonso Herrero,3 Carlos Puga,4 Einar Galilea,8 Carlos Dotor,9 Chupe,10 David Larrubia,11 Joaquín Muñoz,21 Adrián Niño,22 Dani Lorenzo,23 Izan Merino,24 Julen Lobete
Osasuna:1 Sergio Herrera,5 Jorge Herrando,6 Lucas Torró,7 Jon Moncayola,8 Iker Muñoz,9 Raúl García,10 Aimar Oroz,11 Kike Barja,13 Aitor Fernández,14 Rubén García,16 Moi Gómez,17 Ante Budimir,18 Raúl Moro,19 Valentin Rosier,22 Enzo Boyomo,23 Abel Bretones,24 Alejandro Catena,27 Iñigo Arguibide
Racing Santander:1 Simon Eriksson,2 Álvaro Mantilla,4 Manu Hernando,5 Pablo Ramón,6 Íñigo Sainz-Maza,7 Giorgi Guliashvili,8 Gustavo Puerta,9 Juan Carlos Arana,10 Íñigo Vicente,11 Andrés Martín,12 Asier Villalibre,13 Julen Agirrezabala,14 Maguette Gueye,17 Jorge Salinas,18 Matteo Prati,20 Sergio Canales,21 Yassir Zabiri,23 Iván Martín
Rayo Vallecano:1 Dani Cárdenas,2 Andrei Rațiu,4 Pedro Díaz,5 Luiz Felipe,6 Pathé Ciss,7 Isi Palazón,8 Unai López,9 Alemão,10 Sergio Camello,11 Randy Nteka,13 Augusto Batalla,18 Álvaro García,19 Jorge de Frutos,20 Iván Balliu,21 Fran Pérez,23 Óscar Valentín,24 Florian Lejeune,17 Adrià Pedrosa
Real Betis:1 Álvaro Valles,2 Héctor Bellerín,3 Diego Llorente,4 Natan,5 Marc Bartra,7 Antony,8 Pablo Fornals,9 Cucho Hernández,10 Abde Ezzalzouli,11 Fran García,12 Ángel Ortiz,13 Diego Conde,15 Álvaro Fidalgo,16 Valentín Gómez,17 Rodrigo Riquelme,18 Nelson Deossa,19 Troy Parrott,20 Giovani Lo Celso,21 Marc Roca,22 Isco,23 Junior Firpo,24 Aitor Ruibal
Real Madrid:1 Thibaut Courtois,2 Raúl Asencio,3 Éder Militão,4 Dean Huijsen,5 Jude Bellingham,6 Eduardo Camavinga,7 Vinícius Júnior,8 Federico Valverde,9 Endrick,10 Kylian Mbappé,11 Rodrygo,12 Trent Alexander-Arnold,13 Andriy Lunin,14 Aurélien Tchouaméni,15 Arda Güler,16 Ibrahima Konaté,17 Marc Cucurella,18 Álvaro Carreras,20 Bernardo Silva,21 Brahim Díaz,22 Antonio Rüdiger,23 Ferland Mendy,24 Denzel Dumfries,25 Yan Diomande
Real Sociedad:1 Álex Remiro,2 Jon Aramburu,3 Aihen Muñoz,4 Jon Gorrotxategi,5 Igor Zubeldia,7 Ander Barrenetxea,8 Beñat Turrientes,9 Orri Óskarsson,10 Mikel Oyarzabal,11 Gonçalo Guedes,13 Unai Marrero,14 Takefusa Kubo,15 Pablo Marín,16 Jon Pacheco,17 Sergio Gómez,18 Carlos Soler,19 Mamadou Sarr,20 Álvaro Odriozola,21 Yangel Herrera,23 Arsen Zakharyan,24 Luka Sučić,31 Jon Martín
Sevilla:1 Odysseas Vlachodimos,2 Juan Iglesias,4 Kike Salas,5 Andrés Castrín,6 Lucien Agoumé,8 Giorgi Kochorashvili,10 Peque Fernández,11 Rubén Vargas,12 Arouna Sangante,15 Fábio Cardoso,16 Isaac Romero,17 Gabriel Suazo,18 Jon Guridi,22 José Ángel Carmona,23 Marcão
Valencia:1 Stole Dimitrievski,2 Guido Rodríguez,3 Copete,4 Mouctar Diakhaby,5 César Tárrega,6 Umar Sadiq,7 Arnaut Danjuma,8 Javi Guerra,9 Hugo Duro,11 Luis Rioja,14 José Gayà,16 Diego López,18 Pepelu,19 Dani Raba,20 Dimitri Foulquier,21 Jesús Vázquez,23 Filip Ugrinic,24 Pablo Maffeo
Villarreal:1 Luiz Júnior,2 Logan Costa,3 Alex Freeman,6 Pau Navarro,7 Gerard Moreno,8 Juan Foyth,9 Georges Mikautadze,10 Alberto Moleiro,11 Ilias Akhomach,12 Renato Veiga,14 Santi Comesaña,15 Santiago Mouriño,17 Tajon Buchanan,18 Pape Gueye,19 Nicolas Pépé,20 Carlos Romero,21 Tani Oluwaseyi,22 Ayoze Pérez,23 Sergi Cardona,25 Péter Gulácsi
Flamengo:1 Agustín Rossi,2 Guillermo Varela,3 Léo Ortiz,4 Léo Pereira,5 Erick Pulgar,6 Ayrton Lucas,7 Luiz Araújo,8 Saúl Ñíguez,9 Pedro,10 Giorgian de Arrascaeta,11 Lucas Paquetá,13 Danilo,14 Anthony Valencia,15 Jorge Carrascal,16 Samuel Lino,18 Nicolás de la Cruz,19 Gonzalo Plata,21 Jorginho,22 Emerson Royal,26 Alex Sandro,27 Bruno Henrique,30 Joaquín Freitas,42 Andrew,44 Vitão,49 Dyogo Alves,52 Evertton Araújo
Cruzeiro:1 Cássio,2 Kauã Moraes,5 Zé Lucas,6 Matías Viña,7 Matheus Henrique,8 Gerson,10 Matheus Pereira,11 Marquinhos,12 William,15 Fabrício Bruno,16 Lucas Silva,17 Luis Sinisterra,19 Kaio Jorge,20 Wesley,22 Néiser Villarreal,23 Fagner,25 Lucas Villalba,27 Gabriel Rojas,29 Lucas Romero,34 Jonathan Jesus,43 João Marcelo,67 João Costa,70 Kaique Kenji,77 Gabriel Pec,81 Otávio,94 Wanderson,97 Lucho Rodríguez,99 Keny Arroyo
Grêmio:1 Weverton,2 Fabián Balbuena,3 Wagner Leonardo,4 Walter Kannemann,5 Juan Nardoni,6 Gustavo Martins,7 Cristian Pavón,8 Erick Noriega,9 Francis Amuzu,10 Filip Krovinović,11 Tetê,12 Gabriel Grando,14 Marcos Rocha,15 Danilo Barbosa,17 Dodi,18 João Pedro,20 Mathías Villasanti,22 Martin Braithwaite,23 Marlon,27 Diego Caito,30 Matheus Nascimento,38 Caio Paulista,77 Jovane Cabral,82 Wallace,99 José Enamorado
Arsenal:1 David Raya,2 William Saliba,5 Piero Hincapié,6 Gabriel Magalhães,7 Bukayo Saka,8 Martin Ødegaard,14 Viktor Gyökeres,36 Martín Zubimendi,39 Bruno Guimarães
Aston Villa:1 Zion Suzuki,7 John McGinn,8 Boubacar Kamara,11 Nicolas Jackson,17 Alejandro Garnacho
Bournemouth:1 Đorđe Petrović,8 Alex Scott,9 Evanilson,10 Ryan Christie,19 Justin Kluivert
Brentford:1 Caoimhín Kelleher,2 Aaron Hickey,3 Rico Henry,4 Sepp van den Berg,7 Kevin Schade,9 Igor Thiago,11 Dango Ouattara,14 Fábio Carvalho,18 Mamadou Sangaré
Brighton:1 Bart Verbruggen,7 Kaoru Mitoma,10 Georginio Rutter,28 Evan Ferguson
Chelsea:1 Emiliano Martínez,7 Pedro Neto,9 João Pedro,10 Cole Palmer,11 Jamie Gittens
Coventry City:2 Ethan Pinnock,11 Haji Wright,14 Taiwo Awoniyi,16 Frank Onyeka
Crystal Palace:1 Dean Henderson,7 Ismaïla Sarr,9 Eddie Nketiah,14 Jean-Philippe Mateta,23 Quinten Timber
Everton:1 Jordan Pickford,10 Jack Grealish,22 Brennan Johnson
Fulham:1 Bernd Leno,17 Alex Iwobi,32 Emile Smith Rowe
Hull City:1 Jack Butland,6 Semi Ajayi,10 Mohamed Belloumi
Ipswich Town:1 Alex Palmer,7 Abdul Fatawu,10 Julio Enciso,29 Chuba Akpom
Leeds:1 James Trafford,2 Jayden Bogle,3 Gabriel Gudmundsson,7 Daniel James,8 Sean Longstaff,9 Dominic Calvert-Lewin,30 Nico Elvedi
Liverpool:7 Florian Wirtz,9 Alexander Isak,14 Federico Chiesa,22 Hugo Ekitiké
Manchester City:1 Gianluigi Donnarumma,9 Erling Haaland,10 Rayan Cherki,47 Phil Foden
Manchester United:1 Senne Lammens,8 Bruno Fernandes,10 Matheus Cunha,30 Benjamin Šeško
Newcastle:1 Nick Pope,9 Yoane Wissa,19 Anthony Elanga,41 Jacob Ramsey
Nottingham Forest:2 Ousmane Diomande,9 Chris Wood,10 Morgan Gibbs-White,19 Liam Delap
Sunderland:9 Brian Brobbey,11 Chris Rigg,34 Granit Xhaka
Tottenham:3 Andrew Robertson,4 Tosin Adarabioyo,5 Marcos Senesi,6 Jan Paul van Hecke,7 Xavi Simons,10 James Maddison,20 Mohammed Kudus,22 Omar Marmoush
`;
const NUB=`
Arsenal:3 Cristhian Mosquera,4 Ben White,10 Eberechi Eze,11 Gabriel Martinelli,12 Jurriën Timber,13 Kepa Arrizabalaga,19 Leandro Trossard,20 Noni Madueke,22 Ethan Nwaneri,23 Mikel Merino,29 Kai Havertz,33 Riccardo Calafiori,41 Declan Rice,49 Myles Lewis-Skelly
Manchester City:3 Rúben Dias,4 Tijjani Reijnders,5 John Stones,6 Nathan Aké,8 Mateo Kovačić,11 Jérémy Doku,14 Nico González,15 Marc Guéhi,24 Joško Gvardiol,26 Savinho,27 Matheus Nunes,33 Nico O'Reilly,42 Antoine Semenyo,45 Abdukodir Khusanov,82 Rico Lewis
Liverpool:1 Alisson,2 Joe Gomez,3 Wataru Endo,4 Virgil van Dijk,6 Milos Kerkez,8 Dominik Szoboszlai,10 Alexis Mac Allister,11 Mohamed Salah,12 Conor Bradley,18 Cody Gakpo,25 Giorgi Mamardashvili,30 Jeremie Frimpong,38 Ryan Gravenberch
Chelsea:6 Levi Colwill,17 Andrey Santos,21 Jorrel Hato,23 Trevoh Chalobah,24 Reece James,25 Moisés Caicedo,27 Malo Gusto,29 Wesley Fofana,41 Estêvão,45 Roméo Lavia
Tottenham:1 Guglielmo Vicario,9 Richarlison,11 Mathys Tel,13 Destiny Udogie,15 Lucas Bergvall,19 Dominic Solanke,21 Dejan Kulusevski,23 Pedro Porro,30 Rodrigo Bentancur,37 Micky van de Ven
Manchester United:2 Diogo Dalot,3 Noussair Mazraoui,4 Matthijs de Ligt,5 Harry Maguire,6 Lisandro Martínez,7 Mason Mount,11 Joshua Zirkzee,13 Patrick Dorgu,15 Leny Yoro,16 Amad Diallo,18 Casemiro,19 Bryan Mbeumo,23 Luke Shaw,25 Manuel Ugarte,37 Kobbie Mainoo
Newcastle:2 Kieran Trippier,3 Lewis Hall,4 Sven Botman,5 Fabian Schär,7 Joelinton,11 Harvey Barnes,12 Malick Thiaw,21 Tino Livramento,23 Jacob Murphy,28 Joe Willock,33 Dan Burn,67 Lewis Miley
Aston Villa:2 Matty Cash,4 Ezri Konsa,5 Tyrone Mings,10 Emiliano Buendía,12 Lucas Digne,14 Pau Torres,22 Ian Maatsen,24 Amadou Onana,31 Leon Bailey
Bayern München:1 Manuel Neuer,2 Dayot Upamecano,3 Kim Min-jae,4 Jonathan Tah,6 Joshua Kimmich,7 Serge Gnabry,8 Tom Bischof,9 Harry Kane,10 Jamal Musiala,14 Luis Díaz,17 Michael Olise,19 Alphonso Davies,21 Hiroki Ito,22 Raphaël Guerreiro,27 Konrad Laimer,40 Jonas Urbig,42 Lennart Karl,44 Josip Stanišić,45 Aleksandar Pavlović
Borussia Dortmund:1 Gregor Kobel,2 Yan Couto,3 Waldemar Anton,4 Nico Schlotterbeck,5 Ramy Bensebaini,7 Jobe Bellingham,8 Felix Nmecha,9 Serhou Guirassy,10 Julian Brandt,14 Maximilian Beier,17 Carney Chukwuemeka,20 Marcel Sabitzer,21 Fábio Silva,23 Emre Can,24 Daniel Svensson,25 Niklas Süle,26 Julian Ryerson
Bayer Leverkusen:1 Mark Flekken,4 Jarell Quansah,5 Loïc Badé,8 Robert Andrich,10 Malik Tillman,11 Martin Terrier,12 Edmond Tapsoba,13 Arthur,14 Patrik Schick,21 Lucas Vázquez,23 Nathan Tella,24 Aleix García,25 Exequiel Palacios,30 Ibrahim Maza
Inter:1 Yann Sommer,6 Stefan de Vrij,7 Piotr Zieliński,8 Petar Sučić,9 Marcus Thuram,10 Lautaro Martínez,13 Josep Martínez,14 Ange-Yoan Bonny,15 Francesco Acerbi,16 Davide Frattesi,20 Hakan Çalhanoğlu,22 Henrikh Mkhitaryan,23 Nicolò Barella,25 Manuel Akanji,30 Carlos Augusto,31 Yann Bisseck,32 Federico Dimarco,94 Pio Esposito,95 Alessandro Bastoni
Napoli:1 Alex Meret,3 Miguel Gutiérrez,4 Alessandro Buongiorno,5 Juan Jesus,6 Billy Gilmour,7 David Neres,8 Scott McTominay,9 Romelu Lukaku,11 Kevin De Bruyne,13 Amir Rrahmani,17 Mathías Olivera,19 Rasmus Højlund,20 Eljif Elmas,21 Matteo Politano,22 Giovanni Di Lorenzo,31 Sam Beukema,32 Vanja Milinković-Savić,37 Leonardo Spinazzola,68 Stanislav Lobotka,70 Noa Lang,99 Frank Anguissa
Milan:2 Pervis Estupiñán,4 Samuele Ricci,5 Koni De Winter,7 Santiago Giménez,8 Ruben Loftus-Cheek,10 Rafael Leão,11 Christian Pulisic,12 Adrien Rabiot,14 Luka Modrić,16 Mike Maignan,18 Christopher Nkunku,19 Youssouf Fofana,23 Fikayo Tomori,31 Strahinja Pavlović,33 Davide Bartesaghi,46 Matteo Gabbia,56 Alexis Saelemaekers
Juventus:1 Mattia Perin,3 Gleison Bremer,4 Federico Gatti,5 Manuel Locatelli,6 Lloyd Kelly,7 Francisco Conceição,8 Teun Koopmeiners,9 Dušan Vlahović,10 Kenan Yıldız,11 Edon Zhegrova,15 Pierre Kalulu,16 Michele Di Gregorio,19 Khéphren Thuram,20 Loïs Openda,21 Fabio Miretti,22 Weston McKennie,27 Andrea Cambiaso,30 Jonathan David,32 Juan Cabal
Roma:4 Bryan Cristante,5 Evan Ndicka,7 Lorenzo Pellegrini,9 Artem Dovbyk,14 Donyell Malen,17 Manu Koné,18 Matías Soulé,21 Paulo Dybala,22 Mario Hermoso,23 Gianluca Mancini,43 Wesley,61 Niccolò Pisilli,92 Stephan El Shaarawy,99 Mile Svilar
Paris Saint-Germain:2 Achraf Hakimi,4 Lucas Beraldo,5 Marquinhos,6 Illia Zabarnyi,7 Khvicha Kvaratskhelia,8 Fabián Ruiz,10 Ousmane Dembélé,14 Désiré Doué,17 Vitinha,21 Lucas Hernández,24 Senny Mayulu,25 Nuno Mendes,30 Lucas Chevalier,33 Warren Zaïre-Emery,39 Matvey Safonov,51 Willian Pacho,87 João Neves
Benfica:1 Anatoliy Trubin,4 António Silva,8 Fredrik Aursnes,14 Vangelis Pavlidis,30 Nicolás Otamendi
Sporting CP:1 Rui Silva,8 Pedro Gonçalves,17 Francisco Trincão,25 Gonçalo Inácio,97 Luis Suárez
FC Porto:99 Diogo Costa
Inter Miami:7 Rodrigo De Paul,9 Luis Suárez,10 Lionel Messi
LAFC:1 Hugo Lloris,7 Son Heung-min,99 Denis Bouanga
Al Nassr:7 Cristiano Ronaldo,10 Sadio Mané,11 Marcelo Brozović,79 João Félix
Al Hilal:3 Kalidou Koulibaly,8 Rúben Neves,22 Sergej Milinković-Savić,29 Salem Al-Dawsari,37 Yassine Bounou
Palmeiras:1 Carlos Miguel,2 Alexander Barboza,8 Andreas Pereira,9 Vitor Roque,10 Paulinho,15 Gustavo Gómez,18 Maurício,22 Joaquín Piquerez,26 Murilo,40 Allan,42 Flaco López
Corinthians:1 Hugo Souza,2 Matheuzinho,5 André Ramalho,8 Rodrigo Garro,10 Memphis Depay,13 Gustavo Henrique,14 Raniele,19 André Carrillo,21 Matheus Bidu
São Paulo:5 Robert Arboleda,7 Lucas Moura,9 Jonathan Calleri,10 Luciano,13 Enzo Díaz,21 Damián Bobadilla,23 Rafael,28 Alan Franco,29 Pablo Maia
Santos:1 Diógenes,3 Vinicius Lira,9 Gabigol,10 Neymar,77 Gabriel Brazão
Vasco:1 Léo Jardim,2 Puma Rodríguez
Fluminense:1 Fábio,2 Samuel Xavier,8 Martinelli,14 Germán Cano,22 Juan Freytes
Atlético-MG:2 Natanael
`;
/* elencos ajustados pelas listas de números de 2026 */
const TR27B=`
Alavés:D Nicolás Valentini,G Adrián Rodríguez
Athletic Club:D Yeray Álvarez,M Beñat Prados,D Adama Boiro,M Alejandro Rego,A Maroan Sannadi,A Nico Serrano,A Álvaro Djaló
Atlético de Madrid:M Obed Vargas,M Rodrigo Mendoza,M Lee Kang-in,D Cristian Romero,D Álex Grimaldo,M Morten Hjulmand
Barcelona:A Karim Adeyemi,M Rodri,M Marc Bernal
Deportivo La Coruña:A Pierre-Emerick Aubameyang,G Leo Román,D Angeliño,D Arnau Comas
Elche:A Fer Niño,A Ezequiel Ponce,M Gonzalo Villar,M Federico Redondo,M Facundo Buonanotte
Espanyol:D Quilindschy Hartman,D Unai Núñez,M Gabriel Moscardo
Getafe:D Johan Mojica,M Javi Muñoz,M Orel Mangala,A Enes Ünal
Levante:D Aïssa Mandi
Osasuna:D Enzo Boyomo
Racing Santander:G Julen Agirrezabala,M Matteo Prati,M Sergio Canales,A Giorgi Guliashvili
Rayo Vallecano:D Adrià Pedrosa
Real Betis:M Álvaro Fidalgo,A Troy Parrott
Real Madrid:A Endrick,D Ibrahima Konaté,M Bernardo Silva,D Denzel Dumfries
Real Sociedad:D Mamadou Sarr
Sevilla:D Juan Iglesias,D Arouna Sangante,M Jon Guridi
Valencia:D Pablo Maffeo,M Guido Rodríguez
Villarreal:D Alex Freeman,D Carlos Romero,G Péter Gulácsi
Aston Villa:G Zion Suzuki,A Nicolas Jackson,A Alejandro Garnacho
Brentford:M Mamadou Sangaré,D Aaron Hickey,M Fábio Carvalho
Brighton:A Evan Ferguson
Chelsea:G Emiliano Martínez
Coventry City:A Taiwo Awoniyi,M Frank Onyeka
Crystal Palace:M Quinten Timber
Everton:A Brennan Johnson
Hull City:G Jack Butland
Ipswich Town:A Abdul Fatawu,M Julio Enciso
Leeds:G James Trafford,D Nico Elvedi
Nottingham Forest:D Ousmane Diomande,A Liam Delap
Tottenham:D Andrew Robertson,D Marcos Senesi,A Omar Marmoush,D Tosin Adarabioyo
`;
const nz=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/gi,'o').replace(/đ/gi,'d').replace(/ı/g,'i').toLowerCase();
const pz=p=>{const n=rN(p);return p._k===n?p._z:(p._k=n,p._z=nz(n))};
const sameN=(a,b)=>a===b||a.endsWith(' '+b)||b.endsWith(' '+a)||a.startsWith(b+' ')||b.startsWith(a+' ');
let NUT=null;const nuTab=()=>{if(NUT)return NUT;NUT={};for(const[c,L]of brsL())NUT[c]=L.map(x=>[x.n,nz(x.nm),x.p]);for(const T of[NUA,NUB])for(const l of T.trim().split('\n')){const[c,r]=l.split(/:(.*)/);(NUT[c]||(NUT[c]=[])).push(...r.split(',').map(q=>{const i=q.indexOf(' ');return[+q.slice(0,i),nz(q.slice(i+1))]}))}return NUT};
const NUD={G:[1,12,22,31,40],D:[2,3,4,6,13,14,15,16],M:[5,8,10,7,17,18,20],A:[9,11,7,19,21,10]};
/* devolve {índice do jogador: número} do elenco inteiro, sem repetir */
function shirts(ci){const c=CB[ci],L=(CP[ci]||[]).map(i=>PL[i]),o={},u=new Set(),put=(p,n)=>{o[p.i]=n;u.add(n)},my=G&&ci===G.me?G.num||{}:{};
 for(const p of L){const n=my[p.i];if(n&&!u.has(n))put(p,n)}
 const T=/^br2/.test(c.lg)&&rN(c)==='Athletic Club'?null:nuTab()[rN(c)];if(T)for(const f of[(p,m)=>pz(p)===m,(p,m)=>sameN(pz(p),m)])for(const[n,nm,ps]of T){if(u.has(n))continue;const p=L.find(p=>!o[p.i]&&f(p,nm)&&(!ps||ps===p.p||pz(p)===nm));if(p)put(p,n)}
 for(const p of L.filter(p=>!o[p.i]).sort((a,b)=>b.o-a.o)){let n=NUD[p.p].find(n=>!u.has(n));if(!n)for(n=23;u.has(n);)n++;put(p,n)}return o}
