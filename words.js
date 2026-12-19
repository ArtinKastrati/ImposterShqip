/* Banka e fjalëve për Imposteri Shqip.
   Çdo çift përmban dy fjalë të SË NJËJTËS kategori që ngjajnë mjaftueshëm
   për t'u ngatërruar, por janë të ndryshme. Loja zgjedh rastësisht se cila
   fjalë u shkon civilëve dhe cila imposterit, prandaj renditja nuk ka rëndësi. */

const wordBank = [
  {
    theme: "Ushqime",
    pairs: [
      ["Mollë", "Dardhë"], ["Portokall", "Mandarinë"], ["Limon", "Grejpfrut"], ["Banane", "Ananas"], ["Shalqi", "Pjepër"],
      ["Qershi", "Vishnje"], ["Luleshtrydhe", "Mjedër"], ["Pjeshkë", "Kajsi"], ["Rrush", "Fik"], ["Kumbull", "Ftua"],
      ["Domate", "Spec"], ["Kastravec", "Kungulleshkë"], ["Patate", "Karrotë"], ["Qepë", "Hudhër"], ["Spinaq", "Lakër"],
      ["Fasule", "Thjerrëza"], ["Bizele", "Misër"], ["Oriz", "Makarona"], ["Bukë", "Kulaç"], ["Pizza", "Lazanja"],
      ["Hamburger", "Sanduiç"], ["Qofte", "Suxhuk"], ["Mish viçi", "Mish qengji"], ["Pulë e pjekur", "Gjeldeti"], ["Ton", "Salmon"],
      ["Supë", "Gjellë"], ["Sallatë", "Turshi"], ["Djathë", "Gjizë"], ["Qumësht", "Kos"], ["Gjalpë", "Margarinë"],
      ["Mjaltë", "Reçel"], ["Sheqer", "Kripë"], ["Kanellë", "Vanilje"], ["Çokollatë", "Karamele"], ["Akullore", "Puding"],
      ["Tortë", "Kek"], ["Bakllava", "Kadaif"], ["Trileçe", "Tiramisu"], ["Petulla", "Krep"], ["Kroasant", "Donut"],
      ["Kafe", "Çaj"], ["Kapuçino", "Makiato"], ["Lëng portokalli", "Limonadë"], ["Verë", "Shampanjë"], ["Birrë", "Raki"],
      ["Pilaf", "Rizoto"], ["Sushi", "Ramen"], ["Kokoshka", "Patatina"], ["Arrë", "Lajthi"], ["Bajame", "Fëstëk"]
    ]
  },
  {
    theme: "Sporte",
    pairs: [
      ["Futboll", "Futsal"], ["Basketboll", "Volejboll"], ["Hendboll", "Polo uji"], ["Tenis", "Badminton"], ["Pingpong", "Skuash"],
      ["Boks", "Kikboks"], ["Xhudo", "Mundje"], ["Karate", "Taekwondo"], ["Not", "Zhytje"], ["Ski", "Snowboard"],
      ["Patinazh", "Hokej"], ["Maratonë", "Sprint"], ["Baseball", "Kriket"], ["Ragbi", "Futboll amerikan"], ["Shah", "Damë"],
      ["Bilardo", "Snooker"], ["Bowling", "Dart"], ["Surf", "Skateboard"], ["Alpinizëm", "Ecje në mal"], ["Fitnes", "Crossfit"],
      ["Joga", "Pilates"], ["Peshëngritje", "Bodybuilding"], ["Skermë", "Gjuajtje me hark"], ["Formula 1", "MotoGP"], ["Rally", "Drift"],
      ["Gjimnastikë", "Trampolinë"], ["Kërcim së gjati", "Kërcim së larti"], ["Hedhje shtize", "Hedhje disku"], ["Parashutizëm", "Bungee jumping"], ["Çiklizëm", "Triatlon"],
      ["Gol", "Penallti"], ["Kartë e verdhë", "Kartë e kuqe"], ["Arbitër", "Kapiten"], ["Stadium", "Palestër"], ["Medalje ari", "Kupë"],
      ["Olimpiada", "Kampionati Botëror"], ["Portier", "Mbrojtës"], ["Kalërim", "Gara me qen"], ["Golf", "Minigolf"], ["Vozitje", "Lundrim me vela"]
    ]
  },
  {
    theme: "Teknologji",
    pairs: [
      ["Telefon", "Tablet"], ["Laptop", "Kompjuter"], ["Tastierë", "Mouse"], ["Monitor", "Televizor"], ["Printer", "Skaner"],
      ["Kufje", "Altoparlant"], ["Kamera", "Webcam"], ["Karikues", "Power bank"], ["USB", "Hard disk"], ["Wi-Fi", "Bluetooth"],
      ["Router", "Modem"], ["Email", "SMS"], ["Instagram", "TikTok"], ["Facebook", "Snapchat"], ["YouTube", "Twitch"],
      ["WhatsApp", "Viber"], ["Android", "iOS"], ["Windows", "macOS"], ["Chrome", "Firefox"], ["Smartwatch", "Byzylyk fitnesi"],
      ["Dron", "Robot"], ["Asistent zanor", "Chatbot"], ["Procesor", "Kartë grafike"], ["RAM", "SSD"], ["Cloud", "Server"],
      ["Fjalëkalim", "PIN"], ["Virus", "Hacker"], ["Antivirus", "Firewall"], ["Aplikacion", "Uebsajt"], ["Selfie", "Video"],
      ["Emoji", "Stiker"], ["Like", "Koment"], ["Podcast", "Audiolibër"], ["GPS", "Google Maps"], ["Telekomandë", "Kontroller"],
      ["Projektor", "Ekran i madh"], ["Kod QR", "Barkod"], ["Shkarkim", "Ngarkim"], ["Hashtag", "Tag"], ["Kartë SIM", "Kartë memorieje"]
    ]
  },
  {
    theme: "Shkollë",
    pairs: [
      ["Laps", "Stilolaps"], ["Gomë", "Mprehëse"], ["Fletore", "Libër"], ["Vizore", "Kompas"], ["Çantë shkolle", "Kuti lapsash"],
      ["Shkumës", "Marker"], ["Mësues", "Drejtor"], ["Nxënës", "Student"], ["Klasë", "Laborator"], ["Bibliotekë", "Sallë leximi"],
      ["Oborr", "Palestër shkolle"], ["Provim", "Kuiz"], ["Detyrë shtëpie", "Projekt"], ["Dëftesë", "Diplomë"], ["Matematikë", "Fizikë"],
      ["Kimi", "Biologji"], ["Histori", "Gjeografi"], ["Gjuhë shqipe", "Letërsi"], ["Anglisht", "Gjermanisht"], ["Vizatim", "Muzikë"],
      ["Gjeometri", "Algjebër"], ["Trekëndësh", "Katror"], ["Mbledhje", "Zbritje"], ["Shumëzim", "Pjesëtim"], ["Pushim", "Ekskursion"],
      ["Zile", "Orar"], ["Abetare", "Fjalor"], ["Hartim", "Poezi"], ["Mungesë", "Vonesë"], ["Kopsht", "Shkollë fillore"],
      ["Gjimnaz", "Universitet"], ["Maturë", "Diplomim"], ["Leksion", "Seminar"], ["Profesor", "Asistent"], ["Mikroskop", "Teleskop"],
      ["Glob", "Hartë"], ["Bankë shkolle", "Katedër"], ["Uniformë", "Përparëse"], ["Tabelë", "Ekran interaktiv"], ["Ditar", "Regjistër"]
    ]
  },
  {
    theme: "Profesione",
    pairs: [
      ["Mjek", "Infermier"], ["Dentist", "Okulist"], ["Farmacist", "Laborant"], ["Edukatore", "Kujdestare fëmijësh"], ["Polic", "Ushtar"],
      ["Zjarrfikës", "Shpëtimtar"], ["Pilot", "Stjuardesë"], ["Kuzhinier", "Pastiçier"], ["Kamarier", "Banakier"], ["Avokat", "Gjyqtar"],
      ["Noter", "Prokuror"], ["Inxhinier", "Arkitekt"], ["Programues", "Dizajner"], ["Gazetar", "Prezantues"], ["Fotograf", "Kameraman"],
      ["Piktor", "Skulptor"], ["Këngëtar", "Muzikant"], ["Aktor", "Regjisor"], ["Bujk", "Blegtor"], ["Peshkatar", "Marinar"],
      ["Shofer", "Taksist"], ["Elektricist", "Hidraulik"], ["Mekanik", "Saldator"], ["Murator", "Marangoz"], ["Berber", "Parukiere"],
      ["Rrobaqepëse", "Stiliste"], ["Kontabilist", "Ekonomist"], ["Bankier", "Arkëtar"], ["Menaxher", "Sipërmarrës"], ["Psikolog", "Psikiatër"],
      ["Përkthyes", "Guidë turistike"], ["Recepsionist", "Sekretare"], ["Postier", "Korrier"], ["Roje sigurie", "Detektiv"], ["Bibliotekar", "Arkivist"],
      ["Trajner", "Sportist"], ["Arkeolog", "Historian"], ["Astronom", "Astronaut"], ["Meteorolog", "Gjeolog"], ["Kirurg", "Kardiolog"],
      ["Pastrues", "Kopshtar"], ["Shitës", "Tregtar"], ["Youtuber", "Influencer"], ["Model", "Stilist"], ["Veteriner", "Kujdestar kafshësh"]
    ]
  },
  {
    theme: "Kafshë",
    pairs: [
      ["Qen", "Mace"], ["Ujk", "Dhelpër"], ["Luan", "Tigër"], ["Leopard", "Gepard"], ["Kalë", "Gomar"],
      ["Lopë", "Ka"], ["Dele", "Dhi"], ["Pulë", "Gjel"], ["Rosë", "Patë"], ["Elefant", "Rinoceront"],
      ["Gjirafë", "Deve"], ["Zebër", "Antilopë"], ["Majmun", "Gorillë"], ["Ari", "Panda"], ["Ari polar", "Pinguin"],
      ["Lepur", "Ketër"], ["Iriq", "Urith"], ["Dre", "Kaproll"], ["Kangur", "Koala"], ["Delfin", "Balenë"],
      ["Peshkaqen", "Barrakudë"], ["Oktapod", "Kallamar"], ["Breshkë", "Kërmill"], ["Gjarpër", "Hardhucë"], ["Krokodil", "Aligator"],
      ["Bretkosë", "Zhabë"], ["Shqiponjë", "Skifter"], ["Buf", "Lakuriq nate"], ["Papagall", "Kanarinë"], ["Flamingo", "Lejlek"],
      ["Mjellmë", "Pelikan"], ["Pëllumb", "Harabel"], ["Bletë", "Grerëz"], ["Milingonë", "Termit"], ["Flutur", "Molë"],
      ["Merimangë", "Akrep"], ["Mushkonjë", "Mizë"], ["Karkalec", "Gjinkallë"], ["Gaforre", "Karavidhe"], ["Kalë deti", "Yll deti"],
      ["Hamster", "Mi"], ["Kameleon", "Iguanë"], ["Derr", "Derr i egër"], ["Korb", "Sorrë"], ["Hipopotam", "Bizon"]
    ]
  },
  {
    theme: "Qytete",
    pairs: [
      ["Tiranë", "Prishtinë"], ["Durrës", "Vlorë"], ["Shkodër", "Korçë"], ["Berat", "Gjirokastër"], ["Sarandë", "Ksamil"],
      ["Elbasan", "Fier"], ["Kukës", "Peshkopi"], ["Pogradec", "Ohër"], ["Prizren", "Pejë"], ["Gjakovë", "Mitrovicë"],
      ["Ferizaj", "Gjilan"], ["Shkup", "Tetovë"], ["Strugë", "Dibër"], ["Ulqin", "Budva"], ["Podgoricë", "Kotorr"],
      ["Romë", "Milano"], ["Paris", "Londër"], ["Berlin", "Mynih"], ["Madrid", "Barcelonë"], ["Lisbonë", "Sevilje"],
      ["Athinë", "Selanik"], ["Stamboll", "Ankara"], ["Vjenë", "Budapest"], ["Pragë", "Varshavë"], ["Amsterdam", "Bruksel"],
      ["Zyrih", "Gjenevë"], ["Oslo", "Stokholm"], ["Kopenhagë", "Helsinki"], ["Dublin", "Edinburg"], ["New York", "Los Angeles"],
      ["Miami", "Las Vegas"], ["Tokio", "Seul"], ["Pekin", "Shangai"], ["Dubai", "Doha"], ["Venecia", "Firence"],
      ["Palermo", "Bari"], ["Kajro", "Marrakesh"], ["Sidnei", "Melburn"], ["Rio de Zhaneiro", "Buenos Aires"], ["Toronto", "Montreal"]
    ]
  },
  {
    theme: "Filma",
    pairs: [
      ["Titanic", "Avatar"], ["Batman", "Superman"], ["Spider-Man", "Iron Man"], ["Avengers", "Justice League"], ["Star Wars", "Star Trek"],
      ["Harry Potter", "Lord of the Rings"], ["Hobbit", "Narnia"], ["The Godfather", "Scarface"], ["Rocky", "Rambo"], ["Terminator", "RoboCop"],
      ["Alien", "Predator"], ["Jurassic Park", "King Kong"], ["Godzilla", "Pacific Rim"], ["Frozen", "Moana"], ["Shrek", "Madagaskar"],
      ["Toy Story", "Cars"], ["Coco", "Encanto"], ["Up", "Inside Out"], ["Lion King", "Jungle Book"], ["Aladdin", "Mulan"],
      ["Pirates of the Caribbean", "Indiana Jones"], ["Mission Impossible", "James Bond"], ["Fast and Furious", "Transporter"], ["Home Alone", "Jumanji"], ["The Mask", "Ace Ventura"],
      ["Dune", "Interstellar"], ["Matrix", "Inception"], ["Gladiator", "Troja"], ["Oppenheimer", "Barbie"], ["Top Gun", "Pearl Harbor"],
      ["Minions", "Smurfat"], ["Joker", "Venom"], ["Black Panther", "Thor"], ["Kung Fu Panda", "Ice Age"], ["Ghostbusters", "Men in Black"],
      ["Bambi", "Dumbo"], ["Saw", "Scream"], ["The Conjuring", "Annabelle"], ["Twilight", "The Hunger Games"], ["Forrest Gump", "Cast Away"]
    ]
  },
  {
    theme: "Lojëra",
    pairs: [
      ["Minecraft", "Roblox"], ["Fortnite", "PUBG"], ["FIFA", "PES"], ["GTA", "Red Dead Redemption"], ["Need for Speed", "Forza"],
      ["Call of Duty", "Battlefield"], ["Counter-Strike", "Valorant"], ["League of Legends", "Dota"], ["Among Us", "Fall Guys"], ["Clash Royale", "Clash of Clans"],
      ["Candy Crush", "Subway Surfers"], ["Tetris", "Pac-Man"], ["Mario", "Sonic"], ["Zelda", "Skyrim"], ["Pokemon", "Digimon"],
      ["Mortal Kombat", "Tekken"], ["Street Fighter", "Smash Bros"], ["Apex Legends", "Overwatch"], ["Rocket League", "Mario Kart"], ["The Sims", "SimCity"],
      ["Civilization", "Age of Empires"], ["Elden Ring", "Dark Souls"], ["World of Warcraft", "Diablo"], ["Angry Birds", "Flappy Bird"], ["Assassin's Creed", "Prince of Persia"],
      ["Cyberpunk", "God of War"], ["Resident Evil", "Silent Hill"], ["Halo", "Doom"], ["Brawl Stars", "Free Fire"], ["Stardew Valley", "Animal Crossing"],
      ["Monopoly", "Catan"], ["Domino", "Tavëll"], ["Poker", "Blackjack"], ["Uno", "Xhol"], ["Scrabble", "Fjalëkryq"],
      ["Sudoku", "Kubi i Rubikut"], ["Jenga", "Puzzle"], ["Kukafshehti", "Symbyllazi"], ["Futboll tavoline", "Air hockey"], ["Zare", "Ruletë"]
    ]
  },
  {
    theme: "Natyrë",
    pairs: [
      ["Mal", "Kodër"], ["Det", "Oqean"], ["Liqen", "Pellg"], ["Lumë", "Përrua"], ["Pyll", "Xhungël"],
      ["Fushë", "Livadh"], ["Shkretëtirë", "Savanë"], ["Plazh", "Breg"], ["Ishull", "Gadishull"], ["Vullkan", "Gejzer"],
      ["Tërmet", "Cunami"], ["Stuhi", "Uragan"], ["Shi", "Borë"], ["Breshër", "Ngricë"], ["Diell", "Hënë"],
      ["Yll", "Planet"], ["Re", "Mjegull"], ["Rrufe", "Ylber"], ["Shpellë", "Kanion"], ["Ujëvarë", "Burim"],
      ["Trëndafil", "Tulipan"], ["Margaritë", "Lulekuqe"], ["Kaktus", "Aloe vera"], ["Pishë", "Bredh"], ["Lis", "Ah"],
      ["Plep", "Shelg"], ["Gjethe", "Degë"], ["Rrënjë", "Trung"], ["Farë", "Syth"], ["Kërpudhë", "Myshk"],
      ["Akullnajë", "Ajsberg"], ["Koral", "Alga"], ["Agim", "Perëndim dielli"], ["Pranverë", "Vjeshtë"], ["Vapë", "Acar"],
      ["Rërë", "Baltë"], ["Luginë", "Grykë"], ["Lule dielli", "Lavandë"], ["Ullishte", "Vreshtë"], ["Kënetë", "Lagunë"]
    ]
  },
  {
    theme: "Automjete",
    pairs: [
      ["Makinë", "Xhip"], ["Autobus", "Minibus"], ["Kamion", "Furgon"], ["Motor", "Skuter"], ["Biçikletë", "Monopatinë"],
      ["Tren", "Metro"], ["Tramvaj", "Trolejbus"], ["Aeroplan", "Helikopter"], ["Anije", "Traget"], ["Varkë", "Gomone"],
      ["Jaht", "Barkë me vela"], ["Taksi", "Uber"], ["Ambulancë", "Makinë policie"], ["Kamion zjarrfikës", "Kamion plehrash"], ["Traktor", "Kombajnë"],
      ["Eskavator", "Buldozer"], ["Limuzinë", "Kabriolet"], ["Karting", "Bolid"], ["Raketë", "Anije kozmike"], ["Nëndetëse", "Anije luftarake"],
      ["Kanoe", "Kajak"], ["Jet ski", "Skaf"], ["Patina me rrota", "Hoverboard"], ["Teleferik", "Ashensor"], ["Autokaravan", "Rimorkio"],
      ["Lokomotivë", "Vagon"], ["Quad", "Motokros"], ["Balonë ajri", "Deltaplan"], ["Parashutë", "Paraglajder"], ["Karrocë me kuaj", "Qerre"],
      ["Karrocë fëmijësh", "Karrige me rrota"], ["Makinë elektrike", "Makinë hibride"], ["Kamionçinë", "Pikap"], ["Avion luftarak", "Avion mallrash"], ["Autostradë", "Tunel"]
    ]
  },
  {
    theme: "Vende dhe Shtete",
    pairs: [
      ["Shqipëri", "Kosovë"], ["Maqedonia e Veriut", "Mali i Zi"], ["Itali", "Spanjë"], ["Francë", "Belgjikë"], ["Gjermani", "Austri"],
      ["Greqi", "Qipro"], ["Angli", "Irlandë"], ["SHBA", "Kanada"], ["Brazil", "Argjentinë"], ["Japoni", "Kore e Jugut"],
      ["Kinë", "Indi"], ["Australi", "Zelandë e Re"], ["Zvicër", "Norvegji"], ["Suedi", "Finlandë"], ["Danimarkë", "Holandë"],
      ["Poloni", "Çeki"], ["Kroaci", "Slloveni"], ["Bullgari", "Rumani"], ["Hungari", "Sllovaki"], ["Egjipt", "Marok"],
      ["Arabi Saudite", "Emiratet e Bashkuara Arabe"], ["Tajlandë", "Vietnam"], ["Indonezi", "Filipine"], ["Afrika e Jugut", "Kenia"], ["Kubë", "Xhamajka"],
      ["Kili", "Peru"], ["Meksikë", "Kolumbi"], ["Turqi", "Azerbajxhan"], ["Portugali", "Maltë"], ["Islandë", "Luksemburg"]
    ]
  },
  {
    theme: "Klube Futbolli",
    pairs: [
      ["Real Madrid", "Barcelona"], ["Atletico Madrid", "Sevilla"], ["Manchester United", "Manchester City"], ["Liverpool", "Everton"], ["Arsenal", "Tottenham"],
      ["Chelsea", "Newcastle"], ["Juventus", "Torino"], ["Milan", "Inter"], ["Roma", "Lazio"], ["Napoli", "Fiorentina"],
      ["Bayern Munich", "Borussia Dortmund"], ["PSG", "Marseille"], ["Ajax", "PSV"], ["Benfica", "Porto"], ["Galatasaray", "Fenerbahçe"],
      ["Celtic", "Rangers"], ["Partizani", "Dinamo"], ["Tirana", "Vllaznia"], ["Teuta", "Kukësi"], ["Prishtina", "Drita"],
      ["Ballkani", "Feronikeli"], ["Shkëndija", "Shkupi"], ["Lyon", "Monaco"], ["Boca Juniors", "River Plate"], ["Inter Miami", "LA Galaxy"],
      ["Al Nassr", "Al Hilal"]
    ]
  },
  {
    theme: "Seriale",
    pairs: [
      ["Friends", "How I Met Your Mother"], ["Breaking Bad", "Better Call Saul"], ["Game of Thrones", "House of the Dragon"], ["Stranger Things", "Wednesday"], ["The Office", "Brooklyn Nine-Nine"],
      ["La Casa de Papel", "Prison Break"], ["The Crown", "Bridgerton"], ["Sherlock", "Lupin"], ["Dark", "Black Mirror"], ["Peaky Blinders", "Narcos"],
      ["Squid Game", "Alice in Borderland"], ["The Last of Us", "The Walking Dead"], ["The Simpsons", "Family Guy"], ["SpongeBob", "Tom & Jerry"], ["Vikings", "The Last Kingdom"],
      ["The Boys", "Invincible"], ["Dr. House", "Grey's Anatomy"], ["Big Bang Theory", "Young Sheldon"], ["Lost", "Manifest"], ["You", "Mindhunter"],
      ["Ertugrul", "Osmani"], ["Rick and Morty", "South Park"], ["Suits", "The Good Wife"], ["The Witcher", "Rings of Power"]
    ]
  },
  {
    theme: "Personazhe të njohur",
    pairs: [
      ["Skënderbeu", "Isa Boletini"], ["Ismail Qemali", "Naim Frashëri"], ["Nënë Tereza", "Gandi"], ["Albert Einstein", "Isaac Newton"], ["Elon Musk", "Mark Zuckerberg"],
      ["Bill Gates", "Steve Jobs"], ["Cristiano Ronaldo", "Lionel Messi"], ["Neymar", "Mbappé"], ["Dua Lipa", "Rita Ora"], ["Bebe Rexha", "Ava Max"],
      ["Era Istrefi", "Elvana Gjata"], ["Granit Xhaka", "Xherdan Shaqiri"], ["Michael Jordan", "LeBron James"], ["Taylor Swift", "Beyoncé"], ["Michael Jackson", "Elvis Presley"],
      ["Mr Bean", "Charlie Chaplin"], ["Dumbledore", "Gandalf"], ["Sherlock Holmes", "Hercule Poirot"], ["Pikachu", "Hello Kitty"], ["Mickey Mouse", "Donald Duck"],
      ["Homer Simpson", "Peter Griffin"], ["Napoleoni", "Jul Cezari"], ["Leonardo da Vinci", "Mikelanxhelo"], ["Ismail Kadare", "Gjergj Fishta"], ["Usain Bolt", "Muhammad Ali"],
      ["Kleopatra", "Nefertiti"]
    ]
  },
  {
    theme: "Marka",
    pairs: [
      ["Apple", "Samsung"], ["Nike", "Adidas"], ["Puma", "Reebok"], ["Coca-Cola", "Pepsi"], ["Fanta", "Sprite"],
      ["Google", "Yahoo"], ["Mercedes", "BMW"], ["Audi", "Volkswagen"], ["Toyota", "Honda"], ["Ferrari", "Lamborghini"],
      ["Netflix", "Disney+"], ["Spotify", "Apple Music"], ["Amazon", "eBay"], ["McDonald's", "Burger King"], ["KFC", "Subway"],
      ["Lego", "Playmobil"], ["Zara", "H&M"], ["Gucci", "Prada"], ["Rolex", "Casio"], ["IKEA", "Jysk"],
      ["Nutella", "Milka"], ["Red Bull", "Monster"], ["Lacoste", "Tommy Hilfiger"], ["Visa", "Mastercard"], ["Huawei", "Xiaomi"],
      ["Sony", "LG"], ["Nescafé", "Lavazza"], ["Tesla", "Porsche"], ["Starbucks", "Costa Coffee"], ["Microsoft", "Intel"]
    ]
  },
  {
    theme: "Muzikë",
    pairs: [
      ["Kitarë", "Bas"], ["Piano", "Organo"], ["Daulle", "Def"], ["Violinë", "Violonçel"], ["Klarinetë", "Oboe"],
      ["Trumbetë", "Saksofon"], ["Fyell", "Kavall"], ["Këngë", "Himn"], ["Koncert", "Festival"], ["DJ", "Producent"],
      ["Mikrofon", "Kufje studioje"], ["Hip hop", "Rap"], ["Rock", "Metal"], ["Pop", "R&B"], ["Jazz", "Blues"],
      ["Opera", "Balet"], ["Valle", "Tango"], ["Salsa", "Bachata"], ["Tenor", "Soprano"], ["Orkestër", "Kor"],
      ["Refren", "Strofë"], ["Karaoke", "Talent show"], ["Album", "Këngë single"], ["Videoklip", "Koncert live"], ["Akordeon", "Harmonikë goje"]
    ]
  },
  {
    theme: "Shtëpi",
    pairs: [
      ["Divan", "Kolltuk"], ["Krevat", "Djep"], ["Tavolinë", "Komodinë"], ["Frigorifer", "Ngrirës"], ["Furrë", "Mikrovalë"],
      ["Lavatriçe", "Pjatalarëse"], ["Fshesë", "Fshesë me korrent"], ["Pjatë", "Tas"], ["Lugë", "Pirun"], ["Thikë", "Gërshërë"],
      ["Gotë", "Filxhan"], ["Tenxhere", "Tigan"], ["Jastëk", "Batanije"], ["Perde", "Qilim"], ["Vaskë", "Dush"],
      ["Furçë dhëmbësh", "Krehër"], ["Sapun", "Shampo"], ["Peshqir", "Pecetë"], ["Llambë", "Abazhur"], ["Ballkon", "Tarracë"],
      ["Ashensor pallati", "Shkallë"], ["Dollap", "Raft"], ["Kuzhinë", "Dhomë ndenje"], ["Papuçe", "Çorape"], ["Hekur rrobash", "Tharëse flokësh"],
      ["Çelës", "Dry"], ["Zile dere", "Interfon"], ["Kosh plehrash", "Kovë"], ["Kondicioner", "Ventilator"], ["Kalorifer", "Oxhak"]
    ]
  },
  {
    theme: "Veshje",
    pairs: [
      ["Xhaketë", "Pallto"], ["Fustan", "Fund"], ["Këmishë", "Bluzë"], ["Xhinse", "Pantallona të shkurtra"], ["Atlete", "Çizme"],
      ["Sandale", "Shapka"], ["Kapele", "Kasketë"], ["Shall", "Dorashka"], ["Kravatë", "Papion"], ["Kostum", "Smoking"],
      ["Pizhame", "Tuta"], ["Bluzë me kapuç", "Pulovër"], ["Rrip", "Tiranta"], ["Geta", "Çorape të gjata"], ["Rroba banje", "Bikini"],
      ["Unazë", "Byzylyk"], ["Gjerdan", "Vathë"], ["Fustan nusërie", "Fustan mbrëmjeje"], ["Çantë dore", "Çantë shpine"], ["Syze dielli", "Syze optike"],
      ["Jelek", "Xhaketë lëkure"], ["Këpucë me taka", "Balerina"]
    ]
  },
  {
    theme: "Shqipëri & Kosovë",
    pairs: [
      ["Flija", "Byrek"], ["Tavë kosi", "Fërgesë"], ["Çifteli", "Sharki"], ["Lahutë", "Gërnetë"], ["Xhubletë", "Plis"],
      ["28 Nëntori", "17 Shkurti"], ["Lek", "Euro"], ["Kalaja e Krujës", "Kalaja e Rozafës"], ["Butrint", "Apolonia"], ["Theth", "Valbonë"],
      ["Rugova", "Brezovica"], ["Syri i Kaltër", "Lumi i Shalës"], ["Liqeni i Ohrit", "Liqeni i Prespës"], ["Mali i Dajtit", "Mali i Tomorrit"], ["Drini", "Vjosa"],
      ["Ballokume", "Revani"], ["Japrak", "Speca të mbushur"], ["Pispili", "Trahana"], ["Kafe turke", "Kafe ekspres"], ["Valle e Rugovës", "Valle e Tropojës"],
      ["Iso-polifoni", "Këngë kreshnike"], ["Dita e Verës", "Novruzi"], ["Shqiponja", "Flamuri"], ["Çarshia e Gjakovës", "Pazari i Korçës"], ["Nata e kanës", "Fejesa"]
    ]
  },
  {
    theme: "Të tjera",
    pairs: [
      ["Festë", "Dasmë"], ["Ditëlindje", "Përvjetor"], ["Kinema", "Teatër"], ["Muze", "Galeri arti"], ["Park", "Kopsht zoologjik"],
      ["Spital", "Farmaci"], ["Bankë", "Postë"], ["Aeroport", "Stacion treni"], ["Hotel", "Kamping"], ["Restorant", "Kafene"],
      ["Supermarket", "Pazar"], ["Kështjellë", "Pallat mbretëror"], ["Burg", "Gjykatë"], ["Ëndërr", "Makth"], ["Gënjeshtër", "Sekret"],
      ["Mëngjes", "Darkë"], ["E hënë", "E premte"], ["Letër", "Kartolinë"], ["Gazetë", "Revistë"], ["Para", "Kartë krediti"],
      ["Qiri", "Fener"], ["Pasqyrë", "Fotografi"], ["Busull", "Dylbi"], ["Ombrellë", "Mushama"], ["Karrige", "Stol"],
      ["Orë", "Kalendar"], ["Valixhe", "Çadër kampingu"], ["Dhuratë", "Surprizë"], ["Pikturë", "Poster"], ["Lodër", "Kukull"]
    ]
  }
];
