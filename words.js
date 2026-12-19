const wordBank = [
  {
    theme: "Ushqime",
    pairs: [
      ["Bukë", "Miell"], ["Djathë", "Qumësht"], ["Mish", "Skare"], ["Peshk", "Limoni"], ["Oriz", "Pilaf"],
      ["Makarona", "Salcë"], ["Pizza", "Mozzarella"], ["Byrek", "Petë"], ["Sallatë", "Domate"], ["Supë", "Lugë"],
      ["Qofte", "Mish i grirë"], ["Hamburger", "Patate"], ["Sanduiç", "Proshutë"], ["Akullore", "Vanilje"], ["Tortë", "Qiri"],
      ["Çokollatë", "Kakao"], ["Kafe", "Sheqer"], ["Çaj", "Mjaltë"], ["Kos", "Fruta"], ["Veze", "Omëletë"],
      ["Patate", "Furrë"], ["Karrotë", "Supë"], ["Spinaq", "Hekur"], ["Spec", "Djegës"], ["Kastravec", "Turshi"],
      ["Mollë", "Lëng"], ["Banane", "Smoothie"], ["Portokall", "Vitaminë"], ["Rrush", "Verë"], ["Dardhë", "Reçel"],
      ["Qershi", "Komposto"], ["Luleshtrydhe", "Krem"], ["Shalqi", "Verë"], ["Pjeper", "Frigorifer"], ["Arrë", "Bakllava"],
      ["Bajame", "Ëmbëlsirë"], ["Fasule", "Tenxhere"], ["Thjerrëza", "Gjellë"], ["Misër", "Kokoshka"], ["Avokado", "Tost"],
      ["Kroasant", "Gjalpë"], ["Bakllava", "Sherbet"], ["Petulla", "Mjaltë"], ["Suxhuk", "Skare"], ["Trileçe", "Karamel"],
      ["Pite", "Spinaq"], ["Lazanja", "Beshamel"], ["Sushi", "Wasabi"], ["Doner", "Mish pule"], ["Gullash", "Paprika"]
    ]
  },
  {
    theme: "Sporte",
    pairs: [
      ["Futboll", "Top"], ["Basketboll", "Kosh"], ["Volejboll", "Rrjetë"], ["Tenis", "Raketë"], ["Not", "Pishinë"],
      ["Boks", "Doreza"], ["Atletikë", "Stadium"], ["Çiklizëm", "Biçikletë"], ["Ski", "Borë"], ["Pingpong", "Tavolinë"],
      ["Hendboll", "Portë"], ["Golf", "Shkop"], ["Ragbi", "Tackle"], ["Kriket", "Shkop"], ["Karate", "Kimono"],
      ["Xhudo", "Tatami"], ["Mundje", "Tapet"], ["Formula 1", "Pistë"], ["Motoçiklizëm", "Helmetë"], ["Hokej", "Akull"],
      ["Patinazh", "Akull"], ["Parkour", "Mur"], ["Shah", "Mbret"], ["Bilardo", "Stekë"], ["Bowling", "Kunj"],
      ["Surf", "Valë"], ["Kajak", "Lopatë"], ["Kanotazh", "Varkë"], ["Alpinizëm", "Litar"], ["Fitnes", "Palestër"],
      ["Yoga", "Tapet"], ["Maratonë", "Vrapim"], ["Sprint", "Start"], ["Hedhje shtize", "Shtizë"], ["Hedhje disku", "Disk"],
      ["Kërcim së gjati", "Rërë"], ["Kërcim së larti", "Shtyllë"], ["Baseball", "Dorezë"], ["Skateboard", "Rampë"], ["Taekwondo", "Rrip"],
      ["Peshëngritje", "Shtangë"], ["Triatlon", "Biçikletë"], ["Badminton", "Puplë"], ["Skermë", "Shpatë"], ["Polo uji", "Pishinë"],
      ["Aerobi", "Muzikë"], ["Dart", "Shigjetë"], ["Crossfit", "Kettlebell"], ["Kickbox", "Goditje"], ["Snooker", "Tavolinë"]
    ]
  },
  {
    theme: "Teknologji",
    pairs: [
      ["Telefon", "Karikues"], ["Kompjuter", "Tastierë"], ["Laptop", "Bateri"], ["Tablet", "Ekran"], ["Internet", "Router"],
      ["Wi-Fi", "Fjalëkalim"], ["Aplikacion", "Ikonë"], ["Kamera", "Lente"], ["Printer", "Letër"], ["Server", "Datacenter"],
      ["Robot", "Sensor"], ["Dron", "Helikë"], ["Konsolë", "Kontroller"], ["Televizor", "Telekomandë"], ["Radio", "Antenë"],
      ["Bluetooth", "Kufje"], ["USB", "Kabllo"], ["Hard disk", "Memorie"], ["Procesor", "Çip"], ["Monitor", "Piksel"],
      ["Mouse", "Klik"], ["Tastierë", "Buton"], ["Email", "Inbox"], ["Cloud", "Backup"], ["Kod", "Programues"],
      ["Algoritëm", "Të dhëna"], ["Inteligjencë artificiale", "Model"], ["Kriptomonedhë", "Blockchain"], ["Uebsajt", "Domain"], ["Browser", "Tab"],
      ["Antivirus", "Siguri"], ["Fjalëkalim", "Hyrje"], ["Bateri", "Karikim"], ["Smartwatch", "Pulsi"], ["Mikrofon", "Zë"],
      ["Projektor", "Prezantim"], ["GPS", "Hartë"], ["Satellit", "Orbitë"], ["Modem", "Sinjal"], ["Database", "Tabela"],
      ["Firewall", "Rrjet"], ["Skener", "Dokument"], ["Kufje", "Muzikë"], ["PlayStation", "Lojë"], ["Xbox", "Kontroller"],
      ["Nintendo", "Mario"], ["VR", "Syze"], ["AR", "Kamerë"], ["Termostat smart", "Sensor"], ["Ekran me prekje", "Gisht"]
    ]
  },
  {
    theme: "Shkollë",
    pairs: [
      ["Shkollë", "Mësues"], ["Klasë", "Bankë"], ["Libër", "Faqe"], ["Fletore", "Stilolaps"], ["Laps", "Gomë"],
      ["Tabela", "Shkumës"], ["Provim", "Notë"], ["Detyrë", "Shtëpi"], ["Drejtori", "Zyrë"], ["Bibliotekë", "Lexim"],
      ["Matematikë", "Numra"], ["Gjuhë shqipe", "Gramatikë"], ["Histori", "Datë"], ["Gjeografi", "Hartë"], ["Biologji", "Qelizë"],
      ["Kimi", "Laborator"], ["Fizikë", "Eksperiment"], ["Art", "Ngjyra"], ["Muzikë", "Notë muzikore"], ["Edukatë fizike", "Palestër"],
      ["Uniformë", "Nxënës"], ["Çantë", "Libra"], ["Orar", "Zile"], ["Pushim", "Oborr"], ["Diplomë", "Ceremoni"],
      ["Universitet", "Student"], ["Leksion", "Profesor"], ["Seminar", "Diskutim"], ["Laborator", "Mikroskop"], ["Kompasi", "Rreth"],
      ["Vizore", "Centimetër"], ["Hartim", "Ese"], ["Abetare", "Shkronjë"], ["Regjistër", "Mungesë"], ["Notë", "Vlerësim"],
      ["Korridor", "Dollap"], ["Kopsht", "Fëmijë"], ["Kryetar klase", "Përgjegjësi"], ["Projekt", "Prezantim"], ["Konkurs", "Çmim"],
      ["Ekskursion", "Autobus"], ["Kamp shkollor", "Tendë"], ["Maturë", "Provim"], ["Bursë", "Studime"], ["Katedër", "Lëndë"],
      ["Ditar", "Shënim"], ["Përkthim", "Fjalor"], ["Gjeometri", "Trekëndësh"], ["Algjebër", "Ekuacion"], ["Kimikat", "Reaksion"]
    ]
  },
  {
    theme: "Profesione",
    pairs: [
      ["Mjek", "Spital"], ["Infermier", "Pacient"], ["Mësues", "Klasë"], ["Polic", "Uniformë"], ["Zjarrfikës", "Kamion"],
      ["Pilot", "Aeroplan"], ["Kuzhinier", "Recetë"], ["Avokat", "Gjykatë"], ["Gjyqtar", "Çekiç"], ["Inxhinier", "Projekt"],
      ["Arkitekt", "Plan"], ["Programues", "Kod"], ["Gazetar", "Lajm"], ["Fotograf", "Kamera"], ["Artist", "Pikturë"],
      ["Muzikant", "Instrument"], ["Aktore", "Skenë"], ["Dentist", "Dhëmb"], ["Veteriner", "Kafshë"], ["Farmacist", "Ilaç"],
      ["Shofer", "Makine"], ["Taksist", "Klient"], ["Elektricist", "Kabllo"], ["Hidraulik", "Tub"], ["Mekanik", "Motor"],
      ["Berber", "Gërshërë"], ["Parukier", "Flokë"], ["Rrobaqepës", "Gjilpërë"], ["Bujk", "Arë"], ["Peshkatar", "Rrjetë"],
      ["Ushtar", "Kazermë"], ["Diplomat", "Ambasadë"], ["Psikolog", "Seancë"], ["Ekonomist", "Buxhet"], ["Kontabilist", "Faturë"],
      ["Bankier", "Kredi"], ["Menaxher", "Ekip"], ["Dizajner", "Logo"], ["Përkthyes", "Gjuhë"], ["Recepsionist", "Hotel"],
      ["Kamarier", "Menu"], ["Postier", "Letër"], ["Roje", "Siguri"], ["Bibliotekar", "Libër"], ["Trajner", "Stërvitje"],
      ["Noter", "Dokument"], ["Arkeolog", "Gërmim"], ["Meteorolog", "Moti"], ["Astronom", "Yll"], ["Koreograf", "Valle"]
    ]
  },
  {
    theme: "Kafshë",
    pairs: [
      ["Qen", "Kockë"], ["Mace", "Qumësht"], ["Kalë", "Shalë"], ["Lopë", "Qumësht"], ["Dele", "Leshi"],
      ["Dhi", "Brirë"], ["Pulë", "Vezë"], ["Rosë", "Liqen"], ["Patë", "Pendë"], ["Derr", "Fermë"],
      ["Luani", "Savane"], ["Tigër", "Vija"], ["Elefant", "Feçkë"], ["Gjirafë", "Qafë"], ["Zebër", "Vija"],
      ["Majmun", "Banane"], ["Ari", "Mjaltë"], ["Ujk", "Tufë"], ["Dhelpër", "Bishti"], ["Lepur", "Karrotë"],
      ["Ketër", "Arrë"], ["Iriq", "Gjemba"], ["Dreri", "Brirë"], ["Kangur", "Xhep"], ["Koala", "Eukalipt"],
      ["Panda", "Bambu"], ["Pinguin", "Akull"], ["Delfin", "Det"], ["Balenë", "Oqean"], ["Peshkaqen", "Dhëmbë"],
      ["Oktapod", "Tentakula"], ["Breshkë", "Guaskë"], ["Gjarpër", "Helm"], ["Krokodil", "Lumë"], ["Bretkosë", "Kërcim"],
      ["Shqiponjë", "Krahë"], ["Buf", "Natë"], ["Papagall", "Fjalë"], ["Flamingo", "Rozë"], ["Mjellmë", "Liqen"],
      ["Bletë", "Mjaltë"], ["Milingonë", "Koloni"], ["Flutur", "Krahë"], ["Merimangë", "Rrjetë"], ["Akrepi", "Thumb"],
      ["Karkalec", "Det"], ["Gaforre", "Kthetra"], ["Kali i detit", "Det"], ["Lakuriq nate", "Shpellë"], ["Qyqe", "Zog"]
    ]
  },
  {
    theme: "Qytete",
    pairs: [
      ["Tiranë", "Sheshi Skënderbej"], ["Durrës", "Port"], ["Shkodër", "Rozafa"], ["Vlorë", "Det"], ["Korçë", "Serenatë"],
      ["Elbasan", "Kala"], ["Berat", "Dritare"], ["Gjirokastër", "Gur"], ["Sarandë", "Butrint"], ["Kukës", "Liqen"],
      ["Prishtinë", "Newborn"], ["Prizren", "Lumbardh"], ["Pejë", "Rugovë"], ["Gjakovë", "Çarshi"], ["Ferizaj", "Stacion"],
      ["Mitrovicë", "Ura"], ["Shkup", "Vardar"], ["Tetovë", "Mali Sharr"], ["Strugë", "Drini"], ["Ohër", "Liqen"],
      ["Ulqin", "Plazh"], ["Podgoricë", "Moraça"], ["Romë", "Koloseu"], ["Paris", "Eiffel"], ["Londër", "Big Ben"],
      ["Berlin", "Muri"], ["Madrid", "Prado"], ["Barcelona", "Sagrada Familia"], ["Lisbonë", "Tramvaj"], ["Athinë", "Akropol"],
      ["Stamboll", "Bosfor"], ["Ankara", "Kryeqytet"], ["Vjenë", "Opera"], ["Pragë", "Ura Karl"], ["Budapest", "Danub"],
      ["Amsterdam", "Kanale"], ["Bruksel", "BE"], ["Zyrih", "Bankë"], ["Gjenevë", "OKB"], ["Oslo", "Fjord"],
      ["Stokholm", "Ishuj"], ["Kopenhagë", "Sirena"], ["Helsinki", "Saunë"], ["Dublin", "Pub"], ["Reykjavik", "Vullkan"],
      ["New York", "Manhattan"], ["Los Angeles", "Hollywood"], ["Tokio", "Shibuya"], ["Pekin", "Muri i Madh"], ["Dubai", "Burj Khalifa"]
    ]
  },
  {
    theme: "Filma",
    pairs: [
      ["Titanic", "Anije"], ["Avatar", "Pandora"], ["Matrix", "Kod"], ["Gladiator", "Arenë"], ["Inception", "Ëndërr"],
      ["Interstellar", "Hapësirë"], ["Joker", "Klloun"], ["Batman", "Gotham"], ["Superman", "Krypton"], ["Spider-Man", "Merimangë"],
      ["Iron Man", "Armaturë"], ["Avengers", "Hero"], ["Star Wars", "Jedi"], ["Jurassic Park", "Dinosaur"], ["Harry Potter", "Shkop magjik"],
      ["Lord of the Rings", "Unazë"], ["Hobbit", "Shire"], ["The Godfather", "Mafia"], ["Rocky", "Boks"], ["Rambo", "Ushtar"],
      ["Terminator", "Robot"], ["Alien", "Anije kozmike"], ["Predator", "Gjuetar"], ["Frozen", "Akull"], ["Moana", "Oqean"],
      ["Shrek", "Kënetë"], ["Toy Story", "Lodër"], ["Finding Nemo", "Peshk"], ["Cars", "Makina"], ["Coco", "Kitarë"],
      ["Up", "Balona"], ["Inside Out", "Emocion"], ["Lion King", "Savane"], ["Aladdin", "Llambë"], ["Mulan", "Shpatë"],
      ["Pirates of the Caribbean", "Pirat"], ["Mission Impossible", "Agjent"], ["James Bond", "Spiun"], ["Fast and Furious", "Garë"], ["Home Alone", "Shtëpi"],
      ["The Mask", "Maskë"], ["Dune", "Shkretëtirë"], ["Oppenheimer", "Bombë"], ["Barbie", "Kukull"], ["Top Gun", "Avion"],
      ["King Kong", "Gorillë"], ["Godzilla", "Përbindësh"], ["Minions", "Banane"], ["Mad Max", "Shkretëtirë"], ["Black Panther", "Wakanda"]
    ]
  },
  {
    theme: "Lojëra",
    pairs: [
      ["Minecraft", "Bllok"], ["Fortnite", "Battle royale"], ["FIFA", "Futboll"], ["PES", "Top"], ["GTA", "Qytet"],
      ["Need for Speed", "Garë"], ["Call of Duty", "Ushtar"], ["Counter-Strike", "Bombë"], ["Valorant", "Agjent"], ["League of Legends", "Kampion"],
      ["Dota", "Hero"], ["Among Us", "Imposter"], ["Roblox", "Avatar"], ["Clash Royale", "Kartë"], ["Clash of Clans", "Fshat"],
      ["Candy Crush", "Karamele"], ["Tetris", "Bllok"], ["Pac-Man", "Labirint"], ["Mario", "Kërpudhë"], ["Zelda", "Shpatë"],
      ["Pokemon", "Pikachu"], ["Sonic", "Unazë"], ["Mortal Kombat", "Fatality"], ["Tekken", "Luftëtar"], ["Street Fighter", "Hadouken"],
      ["Chess", "Mbret"], ["Monopoly", "Para"], ["Uno", "Kartë"], ["Domino", "Gur"], ["Poker", "As"],
      ["Blackjack", "21"], ["Jenga", "Kullë"], ["Scrabble", "Fjalë"], ["Risk", "Hartë"], ["Catan", "Burime"],
      ["Sudoku", "Numra"], ["Fjalëkryq", "Gjëegjëzë"], ["PUBG", "Helmetë"], ["Apex Legends", "Skuadër"], ["Overwatch", "Hero"],
      ["Rocket League", "Makina"], ["Fall Guys", "Pengesa"], ["The Sims", "Shtëpi"], ["SimCity", "Qytet"], ["Civilization", "Perandori"],
      ["Skyrim", "Dragua"], ["Elden Ring", "Unazë"], ["Hades", "Mitologji"], ["Hearthstone", "Kartë"], ["World of Warcraft", "Azeroth"]
    ]
  },
  {
    theme: "Natyrë",
    pairs: [
      ["Mal", "Majë"], ["Det", "Valë"], ["Liqen", "Ujë"], ["Lumë", "Urë"], ["Pyll", "Pemë"],
      ["Fushë", "Bar"], ["Shkretëtirë", "Rërë"], ["Plazh", "Çadër"], ["Ishull", "Breg"], ["Vullkan", "Lavë"],
      ["Tërmet", "Dridhje"], ["Stuhi", "Erë"], ["Shi", "Çadër"], ["Borë", "Dimër"], ["Breshër", "Akull"],
      ["Diell", "Dritë"], ["Hënë", "Natë"], ["Yll", "Qiell"], ["Re", "Hije"], ["Mjegull", "Pamje"],
      ["Era", "Flamur"], ["Rrufe", "Bubullimë"], ["Oqean", "Thellësi"], ["Grykë", "Kanion"], ["Shpellë", "Errësirë"],
      ["Ujëvarë", "Shkëmb"], ["Burim", "Ujë"], ["Kopsht", "Lule"], ["Livadh", "Bletë"], ["Pemë", "Gjethe"],
      ["Lule", "Aromë"], ["Trëndafil", "Gjemba"], ["Tulipan", "Pranverë"], ["Kaktus", "Gjemba"], ["Bambu", "Panda"],
      ["Dushk", "Lis"], ["Pishë", "Gjelbërim"], ["Gjethe", "Vjeshtë"], ["Rrënjë", "Tokë"], ["Farë", "Bimë"],
      ["Kërpudhë", "Pyll"], ["Myshk", "Lagështi"], ["Akullnajë", "Borë"], ["Korale", "Det"], ["Laguna", "Ujë"],
      ["Delta", "Lumë"], ["Gjiri", "Det"], ["Kodër", "Shpat"], ["Luginë", "Mal"], ["Horizont", "Perëndim"]
    ]
  },
  {
    theme: "Automjete",
    pairs: [
      ["Makinë", "Benzinë"], ["Autobus", "Stacion"], ["Kamion", "Ngarkesë"], ["Motor", "Helmetë"], ["Biçikletë", "Pedal"],
      ["Skuter", "Bateri"], ["Tren", "Shina"], ["Tramvaj", "Qytet"], ["Metro", "Tunel"], ["Aeroplan", "Aeroport"],
      ["Helikopter", "Helikë"], ["Anije", "Port"], ["Varkë", "Lopatë"], ["Jaht", "Marinë"], ["Taksi", "Klient"],
      ["Ambulancë", "Sirena"], ["Zjarrfikëse", "Shkallë"], ["Polici", "Patrullë"], ["Traktor", "Arë"], ["Eskavator", "Kovë"],
      ["Buldozer", "Kantier"], ["Vinç", "Lartësi"], ["Karrocë", "Rrota"], ["Karrocë fëmijësh", "Bebe"], ["Furgon", "Dërgesë"],
      ["Limuzinë", "Shofer"], ["Kabriolet", "Çati"], ["Fuoristradë", "Baltë"], ["Karting", "Pistë"], ["Formula", "Garë"],
      ["Raketë", "Hapësirë"], ["Satellit", "Orbitë"], ["Nëndetëse", "Thellësi"], ["Kanoe", "Lumë"], ["Jet ski", "Valë"],
      ["Skateboard", "Rrota"], ["Patina", "Akull"], ["Teleferik", "Mal"], ["Ashensor", "Kat"], ["Monopatinë", "Trotoar"],
      ["Autokaravan", "Kamping"], ["Karrotrec", "Makina"], ["Tanker", "Naftë"], ["Kontenier", "Mall"], ["Lokomotivë", "Vagon"],
      ["Minibus", "Pasagjerë"], ["Motokros", "Baltë"], ["Quad", "Terren"], ["Segway", "Balancë"], ["Deltaplan", "Erë"]
    ]
  }
];

wordBank.push(
  {
    theme: "Vende dhe Shtete",
    pairs: [
      ["Shqipëri", "Tiranë"], ["Kosovë", "Prishtinë"], ["Itali", "Romë"], ["Francë", "Paris"], ["Gjermani", "Berlin"],
      ["Spanjë", "Madrid"], ["Greqi", "Athinë"], ["Turqi", "Stamboll"], ["Angli", "Londër"], ["SHBA", "New York"],
      ["Japoni", "Tokio"], ["Kinë", "Pekin"], ["Brazil", "Amazonë"], ["Egjipt", "Piramida"], ["Zvicër", "Alpe"]
    ]
  },
  {
    theme: "Klube Futbolli",
    pairs: [
      ["Real Madrid", "Bernabeu"], ["Barcelona", "Camp Nou"], ["Manchester United", "Old Trafford"], ["Liverpool", "Anfield"], ["Arsenal", "Topçinj"],
      ["Chelsea", "Stamford Bridge"], ["Juventus", "Torino"], ["Milan", "San Siro"], ["Inter", "Nerazzurri"], ["Bayern Munich", "Allianz Arena"],
      ["PSG", "Paris"], ["Borussia Dortmund", "Muri i Verdhë"], ["Ajax", "Amsterdam"], ["Benfica", "Lisbonë"], ["Partizani", "Tiranë"]
    ]
  },
  {
    theme: "Seriale",
    pairs: [
      ["Friends", "Kafe"], ["Breaking Bad", "Laborator"], ["Game of Thrones", "Fron"], ["Stranger Things", "Upside Down"], ["The Office", "Zyrë"],
      ["La Casa de Papel", "Maskë"], ["The Crown", "Mbretëri"], ["Sherlock", "Detektiv"], ["Dark", "Kohë"], ["Peaky Blinders", "Kapelë"],
      ["Wednesday", "Akademi"], ["Squid Game", "Lojë"], ["Narcos", "Kartel"], ["The Last of Us", "Infeksion"], ["Prison Break", "Burg"]
    ]
  },
  {
    theme: "Personazhe të njohur",
    pairs: [
      ["Skënderbeu", "Përkrenare"], ["Nënë Tereza", "Bamirësi"], ["Albert Einstein", "Relativitet"], ["Elon Musk", "Raketë"], ["Cristiano Ronaldo", "Gol"],
      ["Lionel Messi", "Top i artë"], ["Dua Lipa", "Këngë"], ["Rita Ora", "Skenë"], ["Mr Bean", "Kostum"], ["Harry Potter", "Shkop"],
      ["Batman", "Gotham"], ["Sherlock Holmes", "Detektiv"], ["Mario", "Kërpudhë"], ["Pikachu", "Pokemon"], ["Homer Simpson", "Donut"]
    ]
  },
  {
    theme: "Marka",
    pairs: [
      ["Apple", "iPhone"], ["Samsung", "Galaxy"], ["Nike", "Atlete"], ["Adidas", "Tre vija"], ["Coca-Cola", "Pije"],
      ["Pepsi", "Kanaçe"], ["Google", "Kërkim"], ["Microsoft", "Windows"], ["Tesla", "Makina elektrike"], ["Netflix", "Serial"],
      ["Spotify", "Muzikë"], ["Amazon", "Pako"], ["McDonald's", "Burger"], ["Lego", "Blloqe"], ["Toyota", "Makina"]
    ]
  },
  {
    theme: "Muzikë",
    pairs: [
      ["Kitarë", "Tela"], ["Piano", "Tastiera"], ["Daulle", "Ritëm"], ["Violinë", "Hark"], ["Këngë", "Melodi"],
      ["Album", "Kopertinë"], ["Koncert", "Skenë"], ["DJ", "Mikser"], ["Mikrofon", "Zë"], ["Radio", "Stacion"],
      ["Hip hop", "Rimë"], ["Rock", "Kitarë elektrike"], ["Pop", "Refren"], ["Jazz", "Saksofon"], ["Opera", "Tenor"]
    ]
  },
  {
    theme: "Të tjera",
    pairs: [
      ["Ora", "Akrep"], ["Çelës", "Derë"], ["Valixhe", "Udhëtim"], ["Qiri", "Flakë"], ["Pasqyrë", "Reflektim"],
      ["Karrige", "Tavolinë"], ["Dritare", "Perde"], ["Telefonatë", "Zile"], ["Festë", "Tortë"], ["Dhuratë", "Letër"],
      ["Fotografi", "Kujtim"], ["Hartë", "Rrugë"], ["Portofol", "Para"], ["Ombrellë", "Shi"], ["Kalendar", "Datë"]
    ]
  }
);
