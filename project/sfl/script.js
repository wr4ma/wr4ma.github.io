window.onerror = function (msg, url, line) {
  var banner = document.getElementById("error-banner");
  if (banner) {
    banner.classList.remove("hidden");
    banner.textContent = "Error: " + msg + " (Line " + line + ")";
  }
};

(function () {
  "use strict";

  /* =========================================================================
   * 1. BILINGUAL DICTIONARY (ID / EN)
   * ========================================================================= */
  var I18N = {
    id: {
      back: "Kembali",
      heroTag: "ARSIP MARATON SINEMA & SERIAL",
      heroTitle: "PILIH SAGA UNTUK MULAI MARATON",
      listTitle: "DAFTAR LENGKAP SAGA",
      sagaUnit: "Saga",
      filmsUnit: "Judul",
      watched: "ditonton",
      reset: "Reset Progres",
      watchOrder: "URUTAN TONTON",
      releaseOrder: "Urutan Rilis",
      chronologicalOrder: "Kronologis",
      filterFilm: "FILTER TAYANGAN",
      allFilms: "Semua",
      mainSagaOnly: "Saga Utama",
      editionLabel: "EDISI TAYANG",
      theatrical: "Theatrical",
      extended: "Extended",
      marathonProgress: "PROGRES MARATON",
      remainingTime: "SISA DURASI NONTON",
      fromTotal: "dari total",
      dailyTarget: "TARGET NONTON / HARI (JAM)",
      estFinish: "Estimasi selesai:",
      daysUnit: "hari",
      doneLabel: "Selesai!",
      timelineHeaderRelease: "Urutan Maraton: Urutan Rilis",
      timelineHeaderChrono: "Urutan Maraton: Kronologis",
      mainTag: "SAGA UTAMA",
      spinTag: "BAGIAN SAGA",
      seriesTag: "SERIAL TV",
      synopsisLabel: "SINOPSIS SINGKAT",
      watchTrailer: "Lihat Trailer",
      markWatched: "Tandai Selesai",
      alreadyWatched: "Sudah Ditonton",
      openYoutube: "Buka di YouTube",
      footerDesc: "Panduan interaktif timeline maraton film & serial TV dengan urutan rilis, kronologis, durasi tonton, dan trailer resmi.",
      avgRating: "Rata-rata",
      searchSagaPlaceholder: "Cari judul saga atau sub-judul...",
      searchMoviePlaceholder: "Cari judul film, serial, tahun, atau era...",
      clearSearch: "Hapus",
      noResults: "Tidak ada hasil yang cocok dengan pencarian Anda.",
      sagaOverviewLabel: "RINGKASAN SAGA",
      prevPage: "Sebelumnya",
      nextPage: "Berikutnya",
      pageLabel: "Halaman",
      genreAll: "Semua",
      genreAction: "Action",
      genreAdventure: "Adventure",
      genreScifi: "Sci-Fi",
      genreFantasy: "Fantasy",
      genreHorror: "Horror",
      genreThriller: "Thriller",
      genreSuperhero: "Superhero",
      genreCrime: "Crime & Drama",
      genreAnime: "Anime",
      genreAnimation: "Animation"
    },
    en: {
      back: "Back",
      heroTag: "CINEMA & SERIES MARATHON ARCHIVE",
      heroTitle: "CHOOSE A SAGA TO START MARATHON",
      listTitle: "COMPLETE SAGA DIRECTORY",
      sagaUnit: "Sagas",
      filmsUnit: "Titles",
      watched: "watched",
      reset: "Reset Progress",
      watchOrder: "WATCH ORDER",
      releaseOrder: "Release Order",
      chronologicalOrder: "Chronological",
      filterFilm: "FILTER TITLES",
      allFilms: "All Titles",
      mainSagaOnly: "Main Saga",
      editionLabel: "CUT EDITION",
      theatrical: "Theatrical",
      extended: "Extended",
      marathonProgress: "MARATHON PROGRESS",
      remainingTime: "REMAINING RUNTIME",
      fromTotal: "out of",
      dailyTarget: "DAILY TARGET / DAY (HOURS)",
      estFinish: "Estimated finish:",
      daysUnit: "days",
      doneLabel: "Completed!",
      timelineHeaderRelease: "Marathon Order: Release Order",
      timelineHeaderChrono: "Marathon Order: Chronological",
      mainTag: "MAIN SAGA",
      spinTag: "SPIN-OFF / TIE-IN",
      seriesTag: "TV SERIES",
      synopsisLabel: "SHORT SYNOPSIS",
      watchTrailer: "Watch Trailer",
      markWatched: "Mark Watched",
      alreadyWatched: "Watched",
      openYoutube: "Open on YouTube",
      footerDesc: "Interactive movie & TV series marathon timeline guide with release order, chronological order, runtime calculator, and official trailers.",
      avgRating: "Avg",
      searchSagaPlaceholder: "Search saga title or subtitle...",
      searchMoviePlaceholder: "Search movie, TV series, year, or era...",
      clearSearch: "Clear",
      noResults: "No matching results found for your search.",
      sagaOverviewLabel: "SAGA OVERVIEW",
      prevPage: "Previous",
      nextPage: "Next",
      pageLabel: "Page",
      genreAll: "All",
      genreAction: "Action",
      genreAdventure: "Adventure",
      genreScifi: "Sci-Fi",
      genreFantasy: "Fantasy",
      genreHorror: "Horror",
      genreThriller: "Thriller",
      genreSuperhero: "Superhero",
      genreCrime: "Crime & Drama",
      genreAnime: "Anime",
      genreAnimation: "Animation"
    }
  };

  var GENRE_FILTERS = [
    { id: "all", labelKey: "genreAll" },
    { id: "action", labelKey: "genreAction" },
    { id: "adventure", labelKey: "genreAdventure" },
    { id: "scifi", labelKey: "genreScifi" },
    { id: "fantasy", labelKey: "genreFantasy" },
    { id: "horror", labelKey: "genreHorror" },
    { id: "thriller", labelKey: "genreThriller" },
    { id: "superhero", labelKey: "genreSuperhero" },
    { id: "crime", labelKey: "genreCrime" },
    { id: "anime", labelKey: "genreAnime" },
    { id: "animation", labelKey: "genreAnimation" }
  ];

  var SAGA_GENRES = {
    "middle-earth": ["fantasy", "adventure"],
    "wizarding-world": ["fantasy", "adventure"],
    "infinity-saga": ["superhero", "action", "scifi"],
    "multiverse-saga": ["superhero", "action", "scifi"],
    "star-wars": ["scifi", "adventure", "action"],
    dune: ["scifi", "adventure"],
    matrix: ["scifi", "action"],
    "planet-apes": ["scifi", "action", "adventure"],
    terminator: ["scifi", "action", "thriller"],
    "alien-predator": ["scifi", "horror", "action"],
    transformers: ["scifi", "action", "adventure"],
    "dark-knight": ["superhero", "action", "crime", "thriller"],
    "x-men": ["superhero", "action", "scifi"],
    "spider-verse": ["superhero", "action", "animation", "adventure"],
    "breaking-bad": ["crime", "thriller"],
    godfather: ["crime"],
    "fast-furious": ["action", "crime"],
    "mission-impossible": ["action", "thriller", "adventure"],
    "john-wick": ["action", "thriller", "crime"],
    "pirates-caribbean": ["adventure", "fantasy", "action"],
    "jurassic-saga": ["adventure", "scifi", "thriller"],
    "indiana-jones": ["adventure", "action"],
    "hunger-games": ["scifi", "adventure", "thriller"],
    monsterverse: ["scifi", "action", "adventure"],
    insidious: ["horror", "thriller"],
    conjuring: ["horror", "thriller"],
    "evil-dead": ["horror"],
    "quiet-place": ["horror", "thriller", "scifi"],
    saw: ["horror", "thriller"],
    "texas-chainsaw": ["horror", "thriller"],
    "friday-13th": ["horror", "thriller"],
    chucky: ["horror", "thriller"],
    "elm-street": ["horror", "fantasy"],
    scream: ["horror", "thriller"],
    "final-destination": ["horror", "thriller"],
    halloween: ["horror", "thriller"],
    "toy-story": ["animation", "adventure"],
    "kung-fu-panda": ["animation", "action", "adventure"],
    httyd: ["animation", "adventure", "fantasy"],
    "demon-slayer": ["anime", "action", "fantasy"],
    "attack-on-titan": ["anime", "action", "fantasy", "thriller"],
    evangelion: ["anime", "scifi", "action"],
    "rurouni-kenshin": ["action", "adventure"],
    "james-bond": ["action", "thriller", "adventure"],
    bourne: ["action", "thriller"],
    "knives-out": ["crime", "thriller"],
    cloverfield: ["scifi", "horror", "thriller"],
    "back-to-future": ["scifi", "adventure"],
    "blade-runner": ["scifi", "thriller"],
    "men-in-black": ["scifi", "action", "adventure"],
    avatar: ["scifi", "adventure", "action"],
    dceu: ["superhero", "action", "fantasy"],
    "the-boys": ["superhero", "action", "thriller"],
    kingsman: ["action", "adventure", "thriller"],
    narnia: ["fantasy", "adventure"],
    "maze-runner": ["scifi", "action", "thriller", "adventure"],
    "despicable-me": ["animation", "adventure"],
    shrek: ["animation", "fantasy", "adventure"],
    "mad-max": ["action", "scifi", "adventure"]
  };

  /* =========================================================================
   * 2. COMPLETE 59 SAGAS DATABASE (WITH CONNECTED TV SERIES)
   * ========================================================================= */
  var SAGAS = {
    "middle-earth": {
      id: "middle-earth",
      hasExtendedEdition: true,
      yearSpan: "2001 – 2024",
      wikiSlug: "The_Lord_of_the_Rings:_The_Fellowship_of_the_Ring",
      coverTitle: "MIDDLE-EARTH SAGA",
      coverSubtitle: {
        id: "The Rings of Power, The Hobbit & LOTR",
        en: "The Rings of Power, The Hobbit & LOTR"
      },
      overview: {
        id: "Petualangan epik karya J.R.R. Tolkien di dunia fantasi Middle-earth, dimulai dari penempaan Cincin Kekuasaan di Zaman Kedua (serial The Rings of Power), ekspedisi Bilbo Baggins merebut Erebor, hingga perjuangan Frodo menghancurkan Cincin Utama di Gunung Doom.",
        en: "J.R.R. Tolkien's epic high-fantasy saga across Middle-earth, spanning the forging of the Rings in the Second Age (The Rings of Power series), Bilbo's quest to reclaim Erebor, and Frodo's journey to destroy the One Ring."
      },
      movies: [
        {
          id: "me-rop",
          mediaType: "series",
          title: "The Lord of the Rings: The Rings of Power (Season 1–2)",
          releaseYear: 2022,
          rating: 6.9,
          chronologicalOrder: 1,
          releaseOrder: 7,
          timelineEra: "Second Age • TV Series",
          runtimeTheatrical: 1040,
          runtimeExtended: 1040,
          isMainSaga: false,
          trailerId: "x8UAUAuKLcU",
          wikiSlug: "The_Lord_of_the_Rings:_The_Rings_of_Power",
          synopsis: {
            id: "Serial prekuel berlatar ribuan tahun sebelum The Hobbit, mengisahkan kebangkitan kembali Sauron dan penempaan Cincin-Cincin Kekuasaan di Middle-earth.",
            en: "Set thousands of years before The Hobbit, this prequel series chronicles the rise of Sauron and the forging of the Rings of Power."
          }
        },
        {
          id: "me-hob1",
          title: "The Hobbit: An Unexpected Journey",
          releaseYear: 2012,
          rating: 7.8,
          chronologicalOrder: 2,
          releaseOrder: 4,
          timelineEra: "TA 2941",
          runtimeTheatrical: 169,
          runtimeExtended: 182,
          isMainSaga: false,
          trailerId: "SDnYMbYB-nU",
          wikiSlug: "The_Hobbit:_An_Unexpected_Journey",
          synopsis: {
            id: "Bilbo Baggins diajak penyihir Gandalf dan tiga belas kurcaci pimpinan Thorin Oakenshield merebut kembali kerajaan Erebor dari naga Smaug.",
            en: "Bilbo Baggins is swept into an epic quest with Gandalf and thirteen dwarves led by Thorin Oakenshield to reclaim the Lonely Mountain from Smaug."
          }
        },
        {
          id: "me-hob2",
          title: "The Hobbit: The Desolation of Smaug",
          releaseYear: 2013,
          rating: 7.8,
          chronologicalOrder: 3,
          releaseOrder: 5,
          timelineEra: "TA 2941",
          runtimeTheatrical: 161,
          runtimeExtended: 186,
          isMainSaga: false,
          trailerId: "fnaojlfdUbs",
          wikiSlug: "The_Hobbit:_The_Desolation_of_Smaug",
          synopsis: {
            id: "Rombongan kurcaci dan Bilbo menembus hutan Mirkwood dan Kota Danau menuju Gunung Sunyi untuk menghadapi naga Smaug.",
            en: "The dwarves, along with Bilbo Baggins and Gandalf, continue their quest to reclaim Erebor and confront the dragon Smaug."
          }
        },
        {
          id: "me-hob3",
          title: "The Hobbit: The Battle of the Five Armies",
          releaseYear: 2014,
          rating: 7.4,
          chronologicalOrder: 4,
          releaseOrder: 6,
          timelineEra: "TA 2941",
          runtimeTheatrical: 144,
          runtimeExtended: 164,
          isMainSaga: false,
          trailerId: "iVAgTiBrrDA",
          wikiSlug: "The_Hobbit:_The_Battle_of_the_Five_Armies",
          synopsis: {
            id: "Setelah Smaug meninggalkan Erebor, lima pasukan besar bertempur memperebutkan Gunung Sunyi sementara kegelapan Sauron bangkit kembali.",
            en: "Bilbo and Company are forced to engage in a war against an array of combatants to keep the Lonely Mountain from falling into darkness."
          }
        },
        {
          id: "me-lotr1",
          title: "The Lord of the Rings: The Fellowship of the Ring",
          releaseYear: 2001,
          rating: 8.9,
          chronologicalOrder: 5,
          releaseOrder: 1,
          timelineEra: "TA 3018",
          runtimeTheatrical: 178,
          runtimeExtended: 208,
          isMainSaga: true,
          trailerId: "V75dMMIW2B4",
          wikiSlug: "The_Lord_of_the_Rings:_The_Fellowship_of_the_Ring",
          synopsis: {
            id: "Frodo Baggins mewarisi Cincin Utama dan memulai perjalanan bersama Sembilan Pembawa Cincin menuju Gunung Doom untuk menghancurkannya.",
            en: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth."
          }
        },
        {
          id: "me-lotr2",
          title: "The Lord of the Rings: The Two Towers",
          releaseYear: 2002,
          rating: 8.8,
          chronologicalOrder: 6,
          releaseOrder: 2,
          timelineEra: "TA 3019",
          runtimeTheatrical: 179,
          runtimeExtended: 223,
          isMainSaga: true,
          trailerId: "LbfMDwc4azU",
          wikiSlug: "The_Lord_of_the_Rings:_The_Two_Towers",
          synopsis: {
            id: "Rombongan terpecah: Frodo dan Sam dipandu Gollum menuju Mordor, sementara Aragorn, Legolas, dan Gimli mempertahankan Rohan di Helm's Deep.",
            en: "While Frodo and Sam edge closer to Mordor with the help of Gollum, the divided fellowship makes a stand against Saruman's armies."
          }
        },
        {
          id: "me-lotr3",
          title: "The Lord of the Rings: The Return of the King",
          releaseYear: 2003,
          rating: 9.0,
          chronologicalOrder: 7,
          releaseOrder: 3,
          timelineEra: "TA 3019",
          runtimeTheatrical: 201,
          runtimeExtended: 251,
          isMainSaga: true,
          trailerId: "r5X-hFf6Bwo",
          wikiSlug: "The_Lord_of_the_Rings:_The_Return_of_the_King",
          synopsis: {
            id: "Gandalf dan Aragorn memimpin pasukan Dunia Manusia di Minas Tirith demi mengalihkan perhatian Sauron saat Frodo mencapai Gunung Doom.",
            en: "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom."
          }
        }
      ]
    },

    "wizarding-world": {
      id: "wizarding-world",
      hasExtendedEdition: false,
      yearSpan: "2001 – 2022",
      wikiSlug: "Harry_Potter_and_the_Philosopher's_Stone_(film)",
      coverTitle: "WIZARDING WORLD SAGA",
      coverSubtitle: {
        id: "Fantastic Beasts & Harry Potter",
        en: "Fantastic Beasts & Harry Potter"
      },
      overview: {
        id: "Kronik dunia sihir yang membentang dari era kebangkitan penyihir gelap Gellert Grindelwald bersama Newt Scamander pada tahun 1920-an hingga pertempuran pamungkas Harry Potter melawan Lord Voldemort di Hogwarts.",
        en: "Chronicles of the magical universe spanning Newt Scamander's clash with Gellert Grindelwald in the 1920s through Harry Potter's coming-of-age and final battle against Lord Voldemort at Hogwarts."
      },
      movies: [
        {
          id: "ww-fb1",
          title: "Fantastic Beasts and Where to Find Them",
          releaseYear: 2016,
          rating: 7.2,
          chronologicalOrder: 1,
          releaseOrder: 9,
          timelineEra: "1926",
          runtimeTheatrical: 133,
          isMainSaga: false,
          trailerId: "ViuDsy7yb8M",
          wikiSlug: "Fantastic_Beasts_and_Where_to_Find_Them_(film)",
          synopsis: {
            id: "Magizoologist Newt Scamander tiba di New York pada tahun 1926 dengan koper penuh makhluk sihir yang tak sengaja terlepas.",
            en: "The adventures of writer Newt Scamander in New York's secret community of witches and wizards seventy years before Harry Potter."
          }
        },
        {
          id: "ww-fb2",
          title: "Fantastic Beasts: The Crimes of Grindelwald",
          releaseYear: 2018,
          rating: 6.5,
          chronologicalOrder: 2,
          releaseOrder: 10,
          timelineEra: "1927",
          runtimeTheatrical: 134,
          isMainSaga: false,
          trailerId: "8bYBgjdfN8o",
          wikiSlug: "Fantastic_Beasts:_The_Crimes_of_Grindelwald",
          synopsis: {
            id: "Albus Dumbledore meminta bantuan Newt Scamander untuk menggagalkan rencana penyihir gelap Gellert Grindelwald di Paris.",
            en: "Gellert Grindelwald escapes custody and gathers followers, prompting Albus Dumbledore to enlist former student Newt Scamander."
          }
        },
        {
          id: "ww-fb3",
          title: "Fantastic Beasts: The Secrets of Dumbledore",
          releaseYear: 2022,
          rating: 6.2,
          chronologicalOrder: 3,
          releaseOrder: 11,
          timelineEra: "1932",
          runtimeTheatrical: 142,
          isMainSaga: false,
          trailerId: "Y9dr2zw-TXQ",
          wikiSlug: "Fantastic_Beasts:_The_Secrets_of_Dumbledore",
          synopsis: {
            id: "Dumbledore mempercayakan tim penyihir pimpinan Newt Scamander dalam misi berbahaya menghentikan pasukan Grindelwald.",
            en: "Professor Albus Dumbledore tasks Newt Scamander with leading an intrepid team of wizards and witches on a dangerous mission."
          }
        },
        {
          id: "ww-hp1",
          title: "Harry Potter and the Philosopher's Stone",
          releaseYear: 2001,
          rating: 7.7,
          chronologicalOrder: 4,
          releaseOrder: 1,
          timelineEra: "1991–1992",
          runtimeTheatrical: 152,
          isMainSaga: true,
          trailerId: "VyHV0BRtdxo",
          wikiSlug: "Harry_Potter_and_the_Philosopher's_Stone_(film)",
          synopsis: {
            id: "Di usia 11 tahun, Harry Potter mengetahui jati dirinya sebagai penyihir dan memulai tahun pertamanya di Sekolah Sihir Hogwarts.",
            en: "An orphaned boy enrolls in a school of wizardry, where he learns the truth about himself, his family, and the terrible evil that haunts them."
          }
        },
        {
          id: "ww-hp2",
          title: "Harry Potter and the Chamber of Secrets",
          releaseYear: 2002,
          rating: 7.4,
          chronologicalOrder: 5,
          releaseOrder: 2,
          timelineEra: "1992–1993",
          runtimeTheatrical: 161,
          isMainSaga: true,
          trailerId: "1bq0qff4iF8",
          wikiSlug: "Harry_Potter_and_the_Chamber_of_Secrets_(film)",
          synopsis: {
            id: "Peringatan misterius mengancam Hogwarts saat Kamar Rahasia kembali dibuka dan monster purba meneror para murid.",
            en: "An ancient prophecy seems to be coming true when a mysterious presence begins stalking the corridors of a school of magic."
          }
        },
        {
          id: "ww-hp3",
          title: "Harry Potter and the Prisoner of Azkaban",
          releaseYear: 2004,
          rating: 7.9,
          chronologicalOrder: 6,
          releaseOrder: 3,
          timelineEra: "1993–1994",
          runtimeTheatrical: 142,
          isMainSaga: true,
          trailerId: "lAxgztbYDbs",
          wikiSlug: "Harry_Potter_and_the_Prisoner_of_Azkaban_(film)",
          synopsis: {
            id: "Tahun ketiga Harry di Hogwarts dibayangi kaburnya Sirius Black dari penjara Azkaban serta kehadiran para Dementor.",
            en: "Harry Potter, Ron, and Hermione return to Hogwarts for their third year, where they delve into the mystery surrounding an escaped prisoner."
          }
        },
        {
          id: "ww-hp4",
          title: "Harry Potter and the Goblet of Fire",
          releaseYear: 2005,
          rating: 7.7,
          chronologicalOrder: 7,
          releaseOrder: 4,
          timelineEra: "1994–1995",
          runtimeTheatrical: 157,
          isMainSaga: true,
          trailerId: "3EGojp4Hh6I",
          wikiSlug: "Harry_Potter_and_the_Goblet_of_Fire_(film)",
          synopsis: {
            id: "Nama Harry secara misterius keluar dari Piala Api, memaksanya bertanding dalam Turnamen Triwizard yang mematikan.",
            en: "Harry Potter finds himself competing in a hazardous tournament between rival schools of magic, but he is distracted by recurring nightmares."
          }
        },
        {
          id: "ww-hp5",
          title: "Harry Potter and the Order of the Phoenix",
          releaseYear: 2007,
          rating: 7.5,
          chronologicalOrder: 8,
          releaseOrder: 5,
          timelineEra: "1995–1996",
          runtimeTheatrical: 138,
          isMainSaga: true,
          trailerId: "y6ZW7KXaXYk",
          wikiSlug: "Harry_Potter_and_the_Order_of_the_Phoenix_(film)",
          synopsis: {
            id: "Kementerian Sihir menyangkal kembalinya Voldemort, mendorong Harry melatih Laskar Dumbledore secara rahasia di Hogwarts.",
            en: "With their warning about Lord Voldemort's return scoffed at, Harry and Dumbledore are targeted by the Wizard authorities."
          }
        },
        {
          id: "ww-hp6",
          title: "Harry Potter and the Half-Blood Prince",
          releaseYear: 2009,
          rating: 7.6,
          chronologicalOrder: 9,
          releaseOrder: 6,
          timelineEra: "1996–1997",
          runtimeTheatrical: 153,
          isMainSaga: true,
          trailerId: "sg81Lts5kYY",
          wikiSlug: "Harry_Potter_and_the_Half-Blood_Prince_(film)",
          synopsis: {
            id: "Dumbledore mempersiapkan Harry untuk pertempuran terakhir dengan menelusuri masa lalu Tom Riddle dan rahasia Horcrux.",
            en: "As Harry Potter begins his sixth year at Hogwarts, he discovers an old book marked as the property of the Half-Blood Prince."
          }
        },
        {
          id: "ww-hp7",
          title: "Harry Potter and the Deathly Hallows – Part 1",
          releaseYear: 2010,
          rating: 7.7,
          chronologicalOrder: 10,
          releaseOrder: 7,
          timelineEra: "1997–1998",
          runtimeTheatrical: 146,
          isMainSaga: true,
          trailerId: "Su1LOpjOgYw",
          wikiSlug: "Harry_Potter_and_the_Deathly_Hallows_–_Part_1",
          synopsis: {
            id: "Harry, Ron, dan Hermione meninggalkan Hogwarts untuk mencari dan menghancurkan sisa Horcrux milik Voldemort.",
            en: "As Harry, Ron, and Hermione race against time and evil to destroy the Horcruxes, they uncover the existence of the Deathly Hallows."
          }
        },
        {
          id: "ww-hp8",
          title: "Harry Potter and the Deathly Hallows – Part 2",
          releaseYear: 2011,
          rating: 8.1,
          chronologicalOrder: 11,
          releaseOrder: 8,
          timelineEra: "1998",
          runtimeTheatrical: 130,
          isMainSaga: true,
          trailerId: "mObK5XD8udk",
          wikiSlug: "Harry_Potter_and_the_Deathly_Hallows_–_Part_2",
          synopsis: {
            id: "Pertempuran puncak terjadi di Hogwarts saat Harry menghadapi Lord Voldemort untuk mengakhiri perang dunia sihir.",
            en: "Harry, Ron, and Hermione search for Voldemort's remaining Horcruxes in their effort to destroy the Dark Lord as the final battle rages."
          }
        }
      ]
    },

    "infinity-saga": {
      id: "infinity-saga",
      hasExtendedEdition: false,
      yearSpan: "2008 – 2019",
      wikiSlug: "Avengers:_Endgame",
      coverTitle: "AVENGERS: INFINITY SAGA",
      coverSubtitle: {
        id: "Marvel Cinematic Universe • Phase 1–3",
        en: "Marvel Cinematic Universe • Phase 1–3"
      },
      overview: {
        id: "Tiga fase pertama Marvel Cinematic Universe yang memperkenalkan para pahlawan terkuat Bumi dari Iron Man hingga terbentuknya Avengers, memuncak pada pertempuran kosmik melawan Thanos dan keenam Infinity Stones.",
        en: "The first three phases of the Marvel Cinematic Universe uniting Earth's Mightiest Heroes from Iron Man to the Avengers, culminating in a cosmic showdown against Thanos and the six Infinity Stones."
      },
      movies: [
        {
          id: "mcu-ca1",
          title: "Captain America: The First Avenger",
          releaseYear: 2011,
          rating: 6.9,
          chronologicalOrder: 1,
          releaseOrder: 5,
          timelineEra: "Phase 1 • 1943",
          runtimeTheatrical: 124,
          isMainSaga: true,
          trailerId: "JerVrbLldXw",
          wikiSlug: "Captain_America:_The_First_Avenger",
          synopsis: {
            id: "Steve Rogers mengikuti eksperimen prajurit super dan menjadi Captain America demi menghentikan Red Skull serta organisasi HYDRA.",
            en: "Steve Rogers, a rejected military soldier, transforms into Captain America after taking a dose of a Super-Soldier serum."
          }
        },
        {
          id: "mcu-cm",
          title: "Captain Marvel",
          releaseYear: 2019,
          rating: 6.8,
          chronologicalOrder: 2,
          releaseOrder: 21,
          timelineEra: "Phase 3 • 1995",
          runtimeTheatrical: 123,
          isMainSaga: false,
          trailerId: "Z1BCujX3pw8",
          wikiSlug: "Captain_Marvel_(film)",
          synopsis: {
            id: "Carol Danvers menjadi salah satu pahlawan terkuat galaksi saat Bumi terjebak di tengah konflik antara bangsa Kree dan Skrull.",
            en: "Carol Danvers becomes one of the universe's most powerful heroes when Earth is caught in the middle of a galactic war."
          }
        },
        {
          id: "mcu-im1",
          title: "Iron Man",
          releaseYear: 2008,
          rating: 7.9,
          chronologicalOrder: 3,
          releaseOrder: 1,
          timelineEra: "Phase 1 • 2008",
          runtimeTheatrical: 126,
          isMainSaga: true,
          trailerId: "8ugaeA-nMTc",
          wikiSlug: "Iron_Man_(2008_film)",
          synopsis: {
            id: "Setelah diculik di Afghanistan, miliarder jenius Tony Stark menciptakan baju zirah berteknologi tinggi dan menjadi Iron Man.",
            en: "After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor to fight evil."
          }
        },
        {
          id: "mcu-im2",
          title: "Iron Man 2",
          releaseYear: 2010,
          rating: 6.9,
          chronologicalOrder: 4,
          releaseOrder: 3,
          timelineEra: "Phase 1 • 2010",
          runtimeTheatrical: 124,
          isMainSaga: false,
          trailerId: "BoohRoVA9WQ",
          wikiSlug: "Iron_Man_2",
          synopsis: {
            id: "Identitas Iron Man yang terungkap ke publik memicu tekanan pemerintah dan kemunculan musuh baru bernama Ivan Vanko.",
            en: "With the world now aware of his identity as Iron Man, Tony Stark must contend with both his declining health and a vengeful madman."
          }
        },
        {
          id: "mcu-hulk",
          title: "The Incredible Hulk",
          releaseYear: 2008,
          rating: 6.6,
          chronologicalOrder: 5,
          releaseOrder: 2,
          timelineEra: "Phase 1 • 2010",
          runtimeTheatrical: 112,
          isMainSaga: false,
          trailerId: "xbqNb2PFKKA",
          wikiSlug: "The_Incredible_Hulk_(film)",
          synopsis: {
            id: "Bruce Banner mencari obat untuk radiasi gamma di tubuhnya sambil diburu militer dan monster Abomination.",
            en: "Bruce Banner, a scientist on the run from the U.S. Government, must find a cure for the monster he turns into whenever he loses his temper."
          }
        },
        {
          id: "mcu-thor1",
          title: "Thor",
          releaseYear: 2011,
          rating: 7.0,
          chronologicalOrder: 6,
          releaseOrder: 4,
          timelineEra: "Phase 1 • 2010",
          runtimeTheatrical: 115,
          isMainSaga: true,
          trailerId: "JOddp-nlNvQ",
          wikiSlug: "Thor_(film)",
          synopsis: {
            id: "Dibuang ke Bumi tanpa kekuatan oleh Odin, Thor harus membuktikan kelayakannya sebelum Loki merebut takhta Asgard.",
            en: "The powerful but arrogant god Thor is cast out of Asgard to live amongst humans in Midgard, where he soon becomes one of their finest defenders."
          }
        },
        {
          id: "mcu-av1",
          title: "The Avengers",
          releaseYear: 2012,
          rating: 8.0,
          chronologicalOrder: 7,
          releaseOrder: 6,
          timelineEra: "Phase 1 • 2012",
          runtimeTheatrical: 143,
          isMainSaga: true,
          trailerId: "eOrNdBpGMv8",
          wikiSlug: "The_Avengers_(2012_film)",
          synopsis: {
            id: "Nick Fury menyatukan Iron Man, Captain America, Thor, Hulk, Black Widow, dan Hawkeye untuk menghentikan invasi Loki di New York.",
            en: "Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army."
          }
        },
        {
          id: "mcu-thor2",
          title: "Thor: The Dark World",
          releaseYear: 2013,
          rating: 6.7,
          chronologicalOrder: 8,
          releaseOrder: 8,
          timelineEra: "Phase 2 • 2013",
          runtimeTheatrical: 112,
          isMainSaga: false,
          trailerId: "npvJ9FTgZbM",
          wikiSlug: "Thor:_The_Dark_World",
          synopsis: {
            id: "Thor bekerja sama dengan Loki untuk menghentikan Malekith yang ingin menjerumuskan semesta ke kegelapan menggunakan Aether.",
            en: "When the Dark Elves attempt to plunge the universe into darkness, Thor must embark on a perilous and personal journey."
          }
        },
        {
          id: "mcu-im3",
          title: "Iron Man 3",
          releaseYear: 2013,
          rating: 7.1,
          chronologicalOrder: 9,
          releaseOrder: 7,
          timelineEra: "Phase 2 • 2013",
          runtimeTheatrical: 130,
          isMainSaga: false,
          trailerId: "Ke1Y3P9D0Bc",
          wikiSlug: "Iron_Man_3",
          synopsis: {
            id: "Dihantui trauma pasca-pertempuran New York, Tony Stark menghadapi teroris Mandarin dan ancaman proyek Extremis.",
            en: "When Tony Stark's world is torn apart by a formidable terrorist called the Mandarin, he starts an odyssey of rebuilding and retribution."
          }
        },
        {
          id: "mcu-ca2",
          title: "Captain America: The Winter Soldier",
          releaseYear: 2014,
          rating: 7.7,
          chronologicalOrder: 10,
          releaseOrder: 9,
          timelineEra: "Phase 2 • 2014",
          runtimeTheatrical: 136,
          isMainSaga: true,
          trailerId: "7SlILk2WMTI",
          wikiSlug: "Captain_America:_The_Winter_Soldier",
          synopsis: {
            id: "Steve Rogers dan Natasha Romanoff membongkar konspirasi HYDRA di dalam S.H.I.E.L.D. sambil menghadapi pembunuh misterius Winter Soldier.",
            en: "As Steve Rogers struggles to embrace his role in the modern world, he teams up with a fellow Avenger and S.H.I.E.L.D agent to battle a new threat."
          }
        },
        {
          id: "mcu-gotg1",
          title: "Guardians of the Galaxy",
          releaseYear: 2014,
          rating: 8.0,
          chronologicalOrder: 11,
          releaseOrder: 10,
          timelineEra: "Phase 2 • 2014",
          runtimeTheatrical: 121,
          isMainSaga: true,
          trailerId: "d96cjJhvlMA",
          wikiSlug: "Guardians_of_the_Galaxy_(film)",
          synopsis: {
            id: "Peter Quill bersama Gamora, Drax, Rocket, dan Groot membentuk tim pelindung galaksi demi menjaga Power Stone dari Ronan.",
            en: "A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe."
          }
        },
        {
          id: "mcu-gotg2",
          title: "Guardians of the Galaxy Vol. 2",
          releaseYear: 2017,
          rating: 7.6,
          chronologicalOrder: 12,
          releaseOrder: 15,
          timelineEra: "Phase 3 • 2014",
          runtimeTheatrical: 136,
          isMainSaga: false,
          trailerId: "dW1BIid8Osg",
          wikiSlug: "Guardians_of_the_Galaxy_Vol._2",
          synopsis: {
            id: "Para Guardians mengungkap misteri asal-usul ayah Peter Quill, Ego sang Celestial, di tengah petualangan melintasi kosmos.",
            en: "The Guardians struggle to keep together as a team while dealing with their personal family issues, notably Star-Lord's encounter with his father."
          }
        },
        {
          id: "mcu-av2",
          title: "Avengers: Age of Ultron",
          releaseYear: 2015,
          rating: 7.3,
          chronologicalOrder: 13,
          releaseOrder: 11,
          timelineEra: "Phase 2 • 2015",
          runtimeTheatrical: 141,
          isMainSaga: true,
          trailerId: "tmeOjFno6Do",
          wikiSlug: "Avengers:_Age_of_Ultron",
          synopsis: {
            id: "Program kecerdasan buatan Tony Stark berbalik menjadi Ultron yang bertekad memusnahkan umat manusia demi menciptakan perdamaian baru.",
            en: "When Tony Stark and Bruce Banner try to jump-start a dormant peacekeeping program called Ultron, things go horribly wrong."
          }
        },
        {
          id: "mcu-am1",
          title: "Ant-Man",
          releaseYear: 2015,
          rating: 7.2,
          chronologicalOrder: 14,
          releaseOrder: 12,
          timelineEra: "Phase 2 • 2015",
          runtimeTheatrical: 117,
          isMainSaga: false,
          trailerId: "pWdKf3MneyI",
          wikiSlug: "Ant-Man_(film)",
          synopsis: {
            id: "Scott Lang mengenakan kostum penyusut tubuh buatan Hank Pym untuk menjalankan pencurian berisiko tinggi menyelamatkan teknologi Pym.",
            en: "Armed with a super-suit with the astonishing ability to shrink in scale but increase in strength, Scott Lang must help his mentor."
          }
        },
        {
          id: "mcu-ca3",
          title: "Captain America: Civil War",
          releaseYear: 2016,
          rating: 7.8,
          chronologicalOrder: 15,
          releaseOrder: 13,
          timelineEra: "Phase 3 • 2016",
          runtimeTheatrical: 147,
          isMainSaga: true,
          trailerId: "dKrVegVI0Us",
          wikiSlug: "Captain_America:_Civil_War",
          synopsis: {
            id: "Perbedaan sikap atas Perjanjian Sokovia memecah Avengers menjadi dua kubu yang dipimpin Captain America dan Iron Man.",
            en: "Political involvement in the Avengers' affairs causes a rift between Captain America and Iron Man."
          }
        },
        {
          id: "mcu-bw",
          title: "Black Widow",
          releaseYear: 2021,
          rating: 6.6,
          chronologicalOrder: 16,
          releaseOrder: 24,
          timelineEra: "Phase 4 • 2016",
          runtimeTheatrical: 134,
          isMainSaga: false,
          trailerId: "Fp9pNPdNwjI",
          wikiSlug: "Black_Widow_(2021_film)",
          synopsis: {
            id: "Natasha Romanoff berhadapan dengan masa lalunya di program Red Room bersama Yelena Belova sebelum peristiwa Infinity War.",
            en: "Natasha Romanoff confronts the darker parts of her ledger when a dangerous conspiracy with ties to her past arises."
          }
        },
        {
          id: "mcu-bp1",
          title: "Black Panther",
          releaseYear: 2018,
          rating: 7.3,
          chronologicalOrder: 17,
          releaseOrder: 18,
          timelineEra: "Phase 3 • 2016",
          runtimeTheatrical: 134,
          isMainSaga: false,
          trailerId: "xjDjIWPwcPU",
          wikiSlug: "Black_Panther_(film)",
          synopsis: {
            id: "T'Challa pulang ke Wakanda untuk dinobatkan sebagai raja, namun harus mempertahankan takhtanya dari penantang tangguh Killmonger.",
            en: "T'Challa, heir to the hidden but advanced kingdom of Wakanda, must step forward to lead his people into a new future."
          }
        },
        {
          id: "mcu-sm1",
          title: "Spider-Man: Homecoming",
          releaseYear: 2017,
          rating: 7.4,
          chronologicalOrder: 18,
          releaseOrder: 16,
          timelineEra: "Phase 3 • 2016",
          runtimeTheatrical: 133,
          isMainSaga: false,
          trailerId: "rk-dF1lIbIg",
          wikiSlug: "Spider-Man:_Homecoming",
          synopsis: {
            id: "Peter Parker menyeimbangkan kehidupan sekolah menengah dengan aksinya sebagai Spider-Man di bawah bimbingan Tony Stark.",
            en: "Peter Parker balances his life as an ordinary high school student in Queens with his superhero alter-ego Spider-Man."
          }
        },
        {
          id: "mcu-ds1",
          title: "Doctor Strange",
          releaseYear: 2016,
          rating: 7.5,
          chronologicalOrder: 19,
          releaseOrder: 14,
          timelineEra: "Phase 3 • 2016",
          runtimeTheatrical: 115,
          isMainSaga: true,
          trailerId: "HSzx-zryEgM",
          wikiSlug: "Doctor_Strange_(2016_film)",
          synopsis: {
            id: "Setelah kecelakaan merusak tangannya, ahli bedah Stephen Strange mempelajari seni mistik dan menjadi penjaga Time Stone.",
            en: "While on a journey of physical and spiritual healing, a brilliant neurosurgeon is drawn into the world of the mystic arts."
          }
        },
        {
          id: "mcu-thor3",
          title: "Thor: Ragnarok",
          releaseYear: 2017,
          rating: 7.9,
          chronologicalOrder: 20,
          releaseOrder: 17,
          timelineEra: "Phase 3 • 2017",
          runtimeTheatrical: 130,
          isMainSaga: true,
          trailerId: "ue80QwXMRHg",
          wikiSlug: "Thor:_Ragnarok",
          synopsis: {
            id: "Terjebak di planet Sakaar tanpa palu Mjolnir, Thor harus berlomba pulang menyelamatkan Asgard dari kehancuran di tangan Hela.",
            en: "Imprisoned on the planet Sakaar, Thor must race against time to return to Asgard and stop Ragnarok, the destruction of his world."
          }
        },
        {
          id: "mcu-am2",
          title: "Ant-Man and the Wasp",
          releaseYear: 2018,
          rating: 7.0,
          chronologicalOrder: 21,
          releaseOrder: 20,
          timelineEra: "Phase 3 • 2018",
          runtimeTheatrical: 118,
          isMainSaga: false,
          trailerId: "8_rTIAOohas",
          wikiSlug: "Ant-Man_and_the_Wasp",
          synopsis: {
            id: "Scott Lang dan Hope van Dyne menjelajahi Quantum Realm untuk menyelamatkan Janet van Dyne tepat sebelum jentikan jari Thanos.",
            en: "As Scott Lang balances being both a superhero and a father, Hope van Dyne and Dr. Hank Pym present an urgent new mission."
          }
        },
        {
          id: "mcu-av3",
          title: "Avengers: Infinity War",
          releaseYear: 2018,
          rating: 8.4,
          chronologicalOrder: 22,
          releaseOrder: 19,
          timelineEra: "Phase 3 • 2018",
          runtimeTheatrical: 149,
          isMainSaga: true,
          trailerId: "6ZfuNTqbHE8",
          wikiSlug: "Avengers:_Infinity_War",
          synopsis: {
            id: "Seluruh pahlawan Avengers dan Guardians bersatu menghentikan Thanos yang memburu keenam Infinity Stones demi memusnahkan separuh semesta.",
            en: "The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation."
          }
        },
        {
          id: "mcu-av4",
          title: "Avengers: Endgame",
          releaseYear: 2019,
          rating: 8.4,
          chronologicalOrder: 23,
          releaseOrder: 22,
          timelineEra: "Phase 3 • 2023",
          runtimeTheatrical: 181,
          isMainSaga: true,
          trailerId: "TcMBFSGVi1c",
          wikiSlug: "Avengers:_Endgame",
          synopsis: {
            id: "Lima tahun setelah peristiwa The Blip, para Avengers yang tersisa melakukan perjalanan lintas waktu demi memulihkan alam semesta.",
            en: "After the devastating events of Infinity War, the remaining Avengers assemble once more in order to reverse Thanos' actions."
          }
        },
        {
          id: "mcu-sm2",
          title: "Spider-Man: Far From Home",
          releaseYear: 2019,
          rating: 7.4,
          chronologicalOrder: 24,
          releaseOrder: 23,
          timelineEra: "Phase 3 • 2024",
          runtimeTheatrical: 129,
          isMainSaga: false,
          trailerId: "Nt9L1jCKGnE",
          wikiSlug: "Spider-Man:_Far_From_Home",
          synopsis: {
            id: "Liburan sekolah Peter Parker ke Eropa berubah menjadi misi penyelamatan bersama Mysterio yang menutup era Infinity Saga.",
            en: "Following the events of Avengers: Endgame, Spider-Man must step up to take on new threats in a world that has changed forever."
          }
        }
      ]
    },

    "multiverse-saga": {
      id: "multiverse-saga",
      hasExtendedEdition: false,
      yearSpan: "2021 – 2026",
      wikiSlug: "Avengers:_Doomsday",
      coverTitle: "AVENGERS: MULTIVERSE SAGA",
      coverSubtitle: {
        id: "Marvel Cinematic Universe • Phase 4–6 & Series",
        en: "Marvel Cinematic Universe • Phase 4–6 & Series"
      },
      overview: {
        id: "Babak lanjutan MCU pasca-Endgame ketika batas antar-realitas runtuh melalui serial WandaVision dan Loki, mempertemukan generasi pahlawan baru serta ancaman inkursi multiverse di bawah bayang-bayang Victor von Doom.",
        en: "The post-Endgame era of the MCU where reality fractures across alternate timelines via WandaVision and Loki, uniting new heroes and multiverse variants against Victor von Doom."
      },
      movies: [
        {
          id: "mv-wv",
          mediaType: "series",
          title: "WandaVision (TV Series)",
          releaseYear: 2021,
          rating: 7.9,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Phase 4 • TV Series",
          runtimeTheatrical: 350,
          isMainSaga: false,
          trailerId: "sj9J2ecsSpo",
          wikiSlug: "WandaVision",
          synopsis: {
            id: "Serial penghubung langsung menuju Multiverse of Madness: Wanda Maximoff menciptakan realitas sitkom di Westview dan membangkitkan kekuatan Scarlet Witch.",
            en: "Directly setting up Doctor Strange in the Multiverse of Madness, Wanda Maximoff creates an idealized reality in Westview and awakens as the Scarlet Witch."
          }
        },
        {
          id: "mv-loki",
          mediaType: "series",
          title: "Loki (Season 1–2)",
          releaseYear: 2021,
          rating: 8.2,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "TVA • TV Series",
          runtimeTheatrical: 615,
          isMainSaga: true,
          trailerId: "nW948Va-l10",
          wikiSlug: "Loki_(TV_series)",
          synopsis: {
            id: "Serial kunci pembuka Sacred Timeline: varian Loki berurusan dengan Time Variance Authority, Kang, dan menjaga pohon cabang multiverse.",
            en: "The cornerstone series unlocking the Sacred Timeline: Loki teams up with the TVA, confronts Kang variants, and becomes the guardian of the multiverse."
          }
        },
        {
          id: "mv-sc",
          title: "Shang-Chi and the Legend of the Ten Rings",
          releaseYear: 2021,
          rating: 7.4,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Phase 4 • 2024",
          runtimeTheatrical: 132,
          isMainSaga: true,
          trailerId: "8YjFbMbfXaQ",
          wikiSlug: "Shang-Chi_and_the_Legend_of_the_Ten_Rings",
          synopsis: {
            id: "Shang-Chi terpaksa menghadapi masa lalunya saat ditarik kembali ke organisasi misterius Ten Rings yang dipimpin ayahnya, Wenwu.",
            en: "Shang-Chi must confront the past he thought he left behind when he is drawn into the web of the mysterious Ten Rings organization."
          }
        },
        {
          id: "mv-et",
          title: "Eternals",
          releaseYear: 2021,
          rating: 6.3,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Phase 4 • 2024",
          runtimeTheatrical: 156,
          isMainSaga: false,
          trailerId: "x_me3xsvDgk",
          wikiSlug: "Eternals_(film)",
          synopsis: {
            id: "Ras abadi Eternals berkumpul kembali setelah ribuan tahun bersembunyi untuk melindungi Bumi dari ancaman Deviants dan Emergence.",
            en: "The saga of the Eternals, a race of immortal beings who lived on Earth and shaped its history and civilizations."
          }
        },
        {
          id: "mv-sm3",
          title: "Spider-Man: No Way Home",
          releaseYear: 2021,
          rating: 8.2,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Phase 4 • 2024",
          runtimeTheatrical: 148,
          isMainSaga: true,
          trailerId: "JfVOs4VSpmA",
          wikiSlug: "Spider-Man:_No_Way_Home",
          synopsis: {
            id: "Mantra Doctor Strange yang gagal membuka pintu multiverse dan mendatangkan musuh-musuh ikonik Spider-Man dari semesta lain.",
            en: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help, accidentally fracturing the multiverse."
          }
        },
        {
          id: "mv-ds2",
          title: "Doctor Strange in the Multiverse of Madness",
          releaseYear: 2022,
          rating: 6.9,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "Phase 4 • 2024",
          runtimeTheatrical: 126,
          isMainSaga: true,
          trailerId: "aWzlQ2N6qqg",
          wikiSlug: "Doctor_Strange_in_the_Multiverse_of_Madness",
          synopsis: {
            id: "Doctor Strange melintasi realitas alternatif yang berbahaya demi melindungi America Chavez dari kejaran Scarlet Witch.",
            en: "Doctor Strange teams up with a mysterious teenage girl from his dreams who can travel across multiverses to battle multiple threats."
          }
        },
        {
          id: "mv-thor4",
          title: "Thor: Love and Thunder",
          releaseYear: 2022,
          rating: 6.2,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "Phase 4 • 2025",
          runtimeTheatrical: 118,
          isMainSaga: false,
          trailerId: "Go8nTmfrQd8",
          wikiSlug: "Thor:_Love_and_Thunder",
          synopsis: {
            id: "Pencarian kedamaian batin Thor terganggu oleh Gorr the God Butcher yang bertekad memusnahkan seluruh dewa di galaksi.",
            en: "Thor enlists the help of Valkyrie, Korg, and ex-girlfriend Jane Foster to fight Gorr the God Butcher."
          }
        },
        {
          id: "mv-bp2",
          title: "Black Panther: Wakanda Forever",
          releaseYear: 2022,
          rating: 6.7,
          chronologicalOrder: 8,
          releaseOrder: 8,
          timelineEra: "Phase 4 • 2025",
          runtimeTheatrical: 161,
          isMainSaga: false,
          trailerId: "_Z3QKkl1WyM",
          wikiSlug: "Black_Panther:_Wakanda_Forever",
          synopsis: {
            id: "Rakyat Wakanda berjuang melindungi negeri mereka pasca-kepergian Raja T'Challa dari serangan kerajaan bawah laut Talokan.",
            en: "The people of Wakanda fight to protect their home from intervening world powers as they mourn the death of King T'Challa."
          }
        },
        {
          id: "mv-am3",
          title: "Ant-Man and the Wasp: Quantumania",
          releaseYear: 2023,
          rating: 6.0,
          chronologicalOrder: 9,
          releaseOrder: 9,
          timelineEra: "Phase 5 • 2026",
          runtimeTheatrical: 124,
          isMainSaga: true,
          trailerId: "ZlNFpri-Y40",
          wikiSlug: "Ant-Man_and_the_Wasp:_Quantumania",
          synopsis: {
            id: "Keluarga Scott Lang tersedot ke dalam Quantum Realm dan berhadapan langsung dengan penguasa waktu Kang the Conqueror.",
            en: "Scott Lang and Hope Van Dyne are dragged into the Quantum Realm, along with Hope's parents and Scott's daughter Cassie."
          }
        },
        {
          id: "mv-gotg3",
          title: "Guardians of the Galaxy Vol. 3",
          releaseYear: 2023,
          rating: 7.9,
          chronologicalOrder: 10,
          releaseOrder: 10,
          timelineEra: "Phase 5 • 2026",
          runtimeTheatrical: 150,
          isMainSaga: false,
          trailerId: "u3V5KDHRQvk",
          wikiSlug: "Guardians_of_the_Galaxy_Vol._3",
          synopsis: {
            id: "Peter Quill memimpin tim Guardians dalam misi berisiko demi menyelamatkan nyawa Rocket dari penciptanya, High Evolutionary.",
            en: "Still reeling from the loss of Gamora, Peter Quill rallies his team around him to defend the universe and protect one of their own."
          }
        },
        {
          id: "mv-marv",
          title: "The Marvels",
          releaseYear: 2023,
          rating: 5.5,
          chronologicalOrder: 11,
          releaseOrder: 11,
          timelineEra: "Phase 5 • 2026",
          runtimeTheatrical: 105,
          isMainSaga: false,
          trailerId: "wS_qbDztgVY",
          wikiSlug: "The_Marvels",
          synopsis: {
            id: "Kekuatan Carol Danvers, Monica Rambeau, dan Kamala Khan saling bertukar tempat setiap kali digunakan akibat anomali lubang cacing.",
            en: "Carol Danvers gets her powers entangled with those of Kamala Khan and Monica Rambeau, forcing them to work together to save the universe."
          }
        },
        {
          id: "mv-dp3",
          title: "Deadpool & Wolverine",
          releaseYear: 2024,
          rating: 7.6,
          chronologicalOrder: 12,
          releaseOrder: 12,
          timelineEra: "Phase 5 • Void",
          runtimeTheatrical: 128,
          isMainSaga: true,
          trailerId: "73_1biulkYk",
          wikiSlug: "Deadpool_%26_Wolverine",
          synopsis: {
            id: "Time Variance Authority merekrut Wade Wilson dalam misi lintas semesta bersama varian Wolverine untuk menyelamatkan garis waktunya.",
            en: "Deadpool is offered a place in the Marvel Cinematic Universe by the Time Variance Authority, recruiting a reluctant Wolverine."
          }
        },
        {
          id: "mv-ca4",
          title: "Captain America: Brave New World",
          releaseYear: 2025,
          rating: 5.9,
          chronologicalOrder: 13,
          releaseOrder: 13,
          timelineEra: "Phase 5 • 2027",
          runtimeTheatrical: 118,
          isMainSaga: true,
          trailerId: "1pHDWnXmK7Y",
          wikiSlug: "Captain_America:_Brave_New_World",
          synopsis: {
            id: "Sam Wilson sebagai Captain America baru terjebak dalam insiden internasional setelah bertemu Presiden Thaddeus Ross.",
            en: "Sam Wilson, the new Captain America, finds himself in the middle of an international incident and must discover the motive behind a global plot."
          }
        },
        {
          id: "mv-tb",
          title: "Thunderbolts*",
          releaseYear: 2025,
          rating: 7.1,
          chronologicalOrder: 14,
          releaseOrder: 14,
          timelineEra: "Phase 5 • 2027",
          runtimeTheatrical: 127,
          isMainSaga: true,
          trailerId: "-sAOWhvheK8",
          wikiSlug: "Thunderbolts*",
          synopsis: {
            id: "Sekelompok anti-hero termasuk Yelena Belova dan Bucky Barnes dipaksa bekerja sama menjalankan operasi rahasia berbahaya.",
            en: "After finding themselves ensnared in a death trap, an unconventional team of antiheroes must embark on a dangerous mission."
          }
        },
        {
          id: "mv-ff",
          title: "The Fantastic Four: First Steps",
          releaseYear: 2025,
          rating: 7.2,
          chronologicalOrder: 15,
          releaseOrder: 15,
          timelineEra: "Phase 6 • Earth-828",
          runtimeTheatrical: 115,
          isMainSaga: true,
          trailerId: "pAsmrKyMqaA",
          wikiSlug: "The_Fantastic_Four:_First_Steps",
          synopsis: {
            id: "Keluarga pertama Marvel di dunia retro-futuristik 1960-an harus melindungi Bumi dari ancaman kosmik Galactus dan Silver Surfer.",
            en: "Forced to balance their roles as heroes with the strength of their family bond, the Fantastic Four must defend Earth from Galactus."
          }
        },
        {
          id: "mv-sm4",
          title: "Spider-Man: Brand New Day",
          releaseYear: 2026,
          rating: null,
          chronologicalOrder: 16,
          releaseOrder: 16,
          timelineEra: "Phase 6 • 2027",
          runtimeTheatrical: 135,
          isMainSaga: false,
          trailerId: "Nt9L1jCKGnE",
          wikiSlug: "Spider-Man:_Brand_New_Day",
          synopsis: {
            id: "Peter Parker memulai babak baru hidupnya seorang diri di New York setelah seluruh dunia melupakan identitas aslinya.",
            en: "Peter Parker begins a new chapter alone in New York City after the world forgets his true identity."
          }
        },
        {
          id: "mv-av5",
          title: "Avengers: Doomsday",
          releaseYear: 2026,
          rating: null,
          chronologicalOrder: 17,
          releaseOrder: 17,
          timelineEra: "Phase 6 • Incursion",
          runtimeTheatrical: 165,
          isMainSaga: true,
          trailerId: "6ZfuNTqbHE8",
          wikiSlug: "Avengers:_Doomsday",
          synopsis: {
            id: "Para pahlawan dari berbagai realitas bersatu menghadapi ancaman terbesar multiverse yang dipimpin oleh Victor von Doom.",
            en: "Heroes across realities unite to confront the greatest threat to the multiverse led by Victor von Doom."
          }
        }
      ]
    },

    insidious: {
      id: "insidious",
      hasExtendedEdition: false,
      yearSpan: "2010 – 2023",
      wikiSlug: "Insidious_(film)",
      coverTitle: "INSIDIOUS SAGA",
      coverSubtitle: {
        id: "The Further & Astral Projection",
        en: "The Further & Astral Projection"
      },
      overview: {
        id: "Kisah horor supranatural tentang kemampuan proyeksi astral dan alam arwah kelam bernama The Further, mengikuti penyelidik paranormal Elise Rainier serta kutukan turun-temurun keluarga Lambert.",
        en: "A supernatural horror saga centered on astral projection and the dark spirit realm known as The Further, following parapsychologist Elise Rainier and the haunted Lambert family."
      },
      movies: [
        {
          id: "ins-3",
          title: "Insidious: Chapter 3",
          releaseYear: 2015,
          rating: 6.1,
          chronologicalOrder: 1,
          releaseOrder: 3,
          timelineEra: "Pre-Lambert",
          runtimeTheatrical: 97,
          isMainSaga: true,
          trailerId: "36fch2KCWP8",
          wikiSlug: "Insidious:_Chapter_3",
          synopsis: {
            id: "Sebelum keluarga Lambert, Elise Rainier dipanggil membantu seorang remaja yang diburu entitas gelap dari alam astral.",
            en: "A prequel set before the Lambert haunting, as Elise Rainier confronts a dark entity targeting a teenage girl."
          }
        },
        {
          id: "ins-4",
          title: "Insidious: The Last Key",
          releaseYear: 2018,
          rating: 5.7,
          chronologicalOrder: 2,
          releaseOrder: 4,
          timelineEra: "Elise Past",
          runtimeTheatrical: 103,
          isMainSaga: true,
          trailerId: "acQyrNmOFLk",
          wikiSlug: "Insidious:_The_Last_Key",
          synopsis: {
            id: "Paranormal investigator Elise Rainier kembali ke rumah masa kecilnya di New Mexico untuk menghadapi iblis yang mengunci pintu The Further.",
            en: "Parapsychologist Elise Rainier faces her most personal haunting yet inside her own family home in New Mexico."
          }
        },
        {
          id: "ins-1",
          title: "Insidious",
          releaseYear: 2010,
          rating: 6.8,
          chronologicalOrder: 3,
          releaseOrder: 1,
          timelineEra: "Lambert I",
          runtimeTheatrical: 103,
          isMainSaga: true,
          trailerId: "zuZnRUoWUtM",
          wikiSlug: "Insidious_(film)",
          synopsis: {
            id: "Keluarga Josh dan Renai Lambert pindah rumah demi menghindari teror, namun sadar bahwa roh jahat telah merasuki tubuh putra mereka.",
            en: "A family discovers that dark forces have attached themselves to their comatose son in the realm known as The Further."
          }
        },
        {
          id: "ins-2",
          title: "Insidious: Chapter 2",
          releaseYear: 2013,
          rating: 6.6,
          chronologicalOrder: 4,
          releaseOrder: 2,
          timelineEra: "Lambert II",
          runtimeTheatrical: 106,
          isMainSaga: true,
          trailerId: "fBbi4FWPvTB",
          wikiSlug: "Insidious:_Chapter_2",
          synopsis: {
            id: "Keluarga Lambert berusaha memutus kutukan masa lalu yang mengikat mereka ke dunia arwah setelah peristiwa di rumah lama.",
            en: "The Lambert family seeks to uncover the secret that left them dangerously connected to the spirit world."
          }
        },
        {
          id: "ins-5",
          title: "Insidious: The Red Door",
          releaseYear: 2023,
          rating: 5.5,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "College Era",
          runtimeTheatrical: 107,
          isMainSaga: true,
          trailerId: "ZuQuOnYnr3Q",
          wikiSlug: "Insidious:_The_Red_Door",
          synopsis: {
            id: "Sepuluh tahun kemudian, Dalton yang kuliah harus kembali membuka pintu merah The Further untuk mengakhiri teror keluarganya.",
            en: "To put their demons to rest once and for all, Josh and college-bound Dalton must go deeper into The Further than ever before."
          }
        }
      ]
    },

    conjuring: {
      id: "conjuring",
      hasExtendedEdition: false,
      yearSpan: "2013 – 2025",
      wikiSlug: "The_Conjuring",
      coverTitle: "THE CONJURING UNIVERSE",
      coverSubtitle: {
        id: "Ed & Lorraine Warren Case Files",
        en: "Ed & Lorraine Warren Case Files"
      },
      overview: {
        id: "Semesta horor yang terinspirasi dari arsip investigasi pasangan demonolog Ed dan Lorraine Warren, mencakup teror rumah berhantu, boneka terkutuk Annabelle, hingga entitas iblis biarawati Valak.",
        en: "An interconnected horror universe inspired by the real-life case files of demonologists Ed and Lorraine Warren, spanning haunted farmhouses, the cursed doll Annabelle, and the demon nun Valak."
      },
      movies: [
        {
          id: "cnj-nun1",
          title: "The Nun",
          releaseYear: 2018,
          rating: 5.3,
          chronologicalOrder: 1,
          releaseOrder: 5,
          timelineEra: "1952",
          runtimeTheatrical: 96,
          isMainSaga: false,
          trailerId: "pzD9zGcUNrw",
          wikiSlug: "The_Nun_(2018_film)",
          synopsis: {
            id: "Seorang pastor dan biarawati dikirim ke biara terpencil di Rumania untuk menyelidiki kematian misterius yang dipicu iblis Valak.",
            en: "A priest and a novitiate investigate a fatal mystery at an abbey in Romania, confronting the demonic nun Valak."
          }
        },
        {
          id: "cnj-ann2",
          title: "Annabelle: Creation",
          releaseYear: 2017,
          rating: 6.5,
          chronologicalOrder: 2,
          releaseOrder: 4,
          timelineEra: "1955",
          runtimeTheatrical: 109,
          isMainSaga: false,
          trailerId: "KisPhy7T__Q",
          wikiSlug: "Annabelle:_Creation",
          synopsis: {
            id: "Pembuat boneka dan istrinya membuka rumah bagi anak-anak panti asuhan, tanpa menyadari boneka buatan mereka menyimpan teror.",
            en: "Years after a tragic loss, a dollmaker and his wife welcome nuns and orphans into their home, awakening a malevolent entity."
          }
        },
        {
          id: "cnj-nun2",
          title: "The Nun II",
          releaseYear: 2023,
          rating: 5.6,
          chronologicalOrder: 3,
          releaseOrder: 8,
          timelineEra: "1956",
          runtimeTheatrical: 110,
          isMainSaga: false,
          trailerId: "QF-oyC4_l5Q",
          wikiSlug: "The_Nun_II",
          synopsis: {
            id: "Empat tahun setelah kejadian di Rumania, Sister Irene kembali berhadapan dengan Valak di sekolah asrama di Prancis.",
            en: "In 1956 France, Sister Irene once again comes face-to-face with the demonic force Valak."
          }
        },
        {
          id: "cnj-ann1",
          title: "Annabelle",
          releaseYear: 2014,
          rating: 5.4,
          chronologicalOrder: 4,
          releaseOrder: 2,
          timelineEra: "1967–1969",
          runtimeTheatrical: 99,
          isMainSaga: false,
          trailerId: "pafgEMgOEt8",
          wikiSlug: "Annabelle_(film)",
          synopsis: {
            id: "Boneka porselen antik yang dihadiahkan kepada pasangan muda berubah menjadi wadah ritual sekte setan.",
            en: "A couple begins to experience terrifying supernatural occurrences involving a vintage doll after a home invasion."
          }
        },
        {
          id: "cnj-1",
          title: "The Conjuring",
          releaseYear: 2013,
          rating: 7.5,
          chronologicalOrder: 5,
          releaseOrder: 1,
          timelineEra: "1971",
          runtimeTheatrical: 112,
          isMainSaga: true,
          trailerId: "ejMMnHo3hFA",
          wikiSlug: "The_Conjuring",
          synopsis: {
            id: "Pasangan penyelidik paranormal Ed dan Lorraine Warren membantu keluarga Perron di rumah pertanian tua di Rhode Island.",
            en: "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse."
          }
        },
        {
          id: "cnj-ann3",
          title: "Annabelle Comes Home",
          releaseYear: 2019,
          rating: 5.9,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "1972",
          runtimeTheatrical: 106,
          isMainSaga: false,
          trailerId: "odp7o1d0gN4",
          wikiSlug: "Annabelle_Comes_Home",
          synopsis: {
            id: "Saat Ed dan Lorraine pergi, Annabelle membangunkan roh-roh jahat lain di dalam ruang artefak terlarang mereka.",
            en: "While the Warrens are away, Annabelle awakens the evil spirits trapped inside the artifacts room."
          }
        },
        {
          id: "cnj-2",
          title: "The Conjuring 2",
          releaseYear: 2016,
          rating: 7.3,
          chronologicalOrder: 7,
          releaseOrder: 3,
          timelineEra: "1977",
          runtimeTheatrical: 134,
          isMainSaga: true,
          trailerId: "VFsmuUXq4LE",
          wikiSlug: "The_Conjuring_2",
          synopsis: {
            id: "Ed dan Lorraine terbang ke London utara untuk menyelidiki kasus poltergeist Enfield yang meneror seorang ibu dan empat anaknya.",
            en: "Ed and Lorraine travel to north London to help a single mother raising four children in a house plagued by malicious spirits."
          }
        },
        {
          id: "cnj-3",
          title: "The Conjuring: The Devil Made Me Do It",
          releaseYear: 2021,
          rating: 6.3,
          chronologicalOrder: 8,
          releaseOrder: 7,
          timelineEra: "1981",
          runtimeTheatrical: 112,
          isMainSaga: true,
          trailerId: "h9Q4b3bYLOg",
          wikiSlug: "The_Conjuring:_The_Devil_Made_Me_Do_It",
          synopsis: {
            id: "Kasus nyata pertama di AS di mana terdakwa pembunuhan mengklaim kerasukan setan sebagai pembelaan di pengadilan.",
            en: "A chilling story of terror, murder, and unknown evil that shocked even experienced real-life paranormal investigators."
          }
        },
        {
          id: "cnj-4",
          title: "The Conjuring: Last Rites",
          releaseYear: 2025,
          rating: 6.3,
          chronologicalOrder: 9,
          releaseOrder: 9,
          timelineEra: "1986",
          runtimeTheatrical: 135,
          isMainSaga: true,
          trailerId: "bMgfsdYoEEo",
          wikiSlug: "The_Conjuring:_Last_Rites",
          synopsis: {
            id: "Kasus penutup Ed dan Lorraine Warren dalam menghadapi ancaman supranatural paling kelam dalam perjalanan karier mereka.",
            en: "Ed and Lorraine Warren face one final, harrowing supernatural case to close out their investigation files."
          }
        }
      ]
    },

    saw: {
      id: "saw",
      hasExtendedEdition: false,
      yearSpan: "2004 – 2023",
      wikiSlug: "Saw_(2004_film)",
      coverTitle: "SAW SAGA",
      coverSubtitle: {
        id: "Jigsaw Games & Survival Traps",
        en: "Jigsaw Games & Survival Traps"
      },
      overview: {
        id: "Thriller psikologis penuh teka-teki tentang John Kramer alias Jigsaw dan para penerusnya yang merancang jebakan bertahan hidup ekstrem demi menguji naluri dan nilai kehidupan para korbannya.",
        en: "A labyrinthine psychological horror-thriller chronicling John Kramer—the Jigsaw Killer—and his apprentices as they orchestrate intricate survival traps to test their victims' will to live."
      },
      movies: [
        {
          id: "saw-1",
          title: "Saw",
          releaseYear: 2004,
          rating: 7.6,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Game 01",
          runtimeTheatrical: 103,
          isMainSaga: true,
          trailerId: "S-1QgOMJZ-M",
          wikiSlug: "Saw_(2004_film)",
          synopsis: {
            id: "Dua pria terbangun di kamar mandi tua dengan kaki terantai dan harus mengikuti aturan mematikan pembunuh berantai Jigsaw.",
            en: "Two strangers awaken in a room with no memory of how they got there, realizing they are pawns in a deadly game."
          }
        },
        {
          id: "saw-2",
          title: "Saw II",
          releaseYear: 2005,
          rating: 6.6,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Game 02",
          runtimeTheatrical: 93,
          isMainSaga: true,
          trailerId: "tg0wG6mRejI",
          wikiSlug: "Saw_II",
          synopsis: {
            id: "Detektif Eric Matthews menginterogasi John Kramer sementara delapan orang terjebak di rumah penuh gas beracun.",
            en: "A detective races against the clock as eight people are trapped inside a house filled with lethal nerve gas."
          }
        },
        {
          id: "saw-3",
          title: "Saw III",
          releaseYear: 2006,
          rating: 6.2,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Game 03",
          runtimeTheatrical: 108,
          isMainSaga: true,
          trailerId: "e2eG6d0p6_o",
          wikiSlug: "Saw_III",
          synopsis: {
            id: "Amanda menculik seorang dokter untuk menjaga Jigsaw tetap hidup selama ujian terakhir Jeff berlangsung.",
            en: "Jigsaw's apprentice kidnaps a doctor to keep him alive while orchestrating a brutal final test."
          }
        },
        {
          id: "saw-4",
          title: "Saw IV",
          releaseYear: 2007,
          rating: 5.9,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Game 04",
          runtimeTheatrical: 93,
          isMainSaga: true,
          trailerId: "X2Q3v7L1Q5U",
          wikiSlug: "Saw_IV",
          synopsis: {
            id: "Komandan SWAT Rigg dipaksa melewati serangkaian jebakan waktu demi menyelamatkan rekan-rekannya.",
            en: "SWAT Commander Rigg is abducted and thrust into a game where he has 90 minutes to save his friends."
          }
        },
        {
          id: "saw-5",
          title: "Saw V",
          releaseYear: 2008,
          rating: 5.8,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Game 05",
          runtimeTheatrical: 92,
          isMainSaga: true,
          trailerId: "y3f2p1R8K7E",
          wikiSlug: "Saw_V",
          synopsis: {
            id: "Agen FBI Strahm memburu Hoffman yang berusaha menyembunyikan identitasnya sebagai penerus Jigsaw.",
            en: "Special Agent Strahm uncovers clues linking Detective Hoffman to Jigsaw's continuing legacy."
          }
        },
        {
          id: "saw-6",
          title: "Saw VI",
          releaseYear: 2009,
          rating: 6.0,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "Game 06",
          runtimeTheatrical: 90,
          isMainSaga: true,
          trailerId: "9f3K8s2P4L0",
          wikiSlug: "Saw_VI",
          synopsis: {
            id: "Permainan Jigsaw kali ini menguji petinggi perusahaan asuransi kesehatan yang menolak klaim pasien.",
            en: "Agent Hoffman moves forward with Jigsaw's plan, putting a ruthless health insurance executive at the center."
          }
        },
        {
          id: "saw-7",
          title: "Saw 3D (The Final Chapter)",
          releaseYear: 2010,
          rating: 5.5,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "Game 07",
          runtimeTheatrical: 90,
          isMainSaga: true,
          trailerId: "c6s5h7J8K9L",
          wikiSlug: "Saw_3D",
          synopsis: {
            id: "Para penyintas jebakan Jigsaw berkumpul mencari dukungan, sementara rahasia Jill Tuck dan Hoffman memuncak.",
            en: "As a deadly battle rages over Jigsaw's legacy, a group of survivors gathers for support."
          }
        },
        {
          id: "saw-x",
          title: "Saw X",
          releaseYear: 2023,
          rating: 6.6,
          chronologicalOrder: 8,
          releaseOrder: 10,
          timelineEra: "Midquel 01–02",
          runtimeTheatrical: 118,
          isMainSaga: true,
          trailerId: "t3PzUo4P19c",
          wikiSlug: "Saw_X",
          synopsis: {
            id: "Berlatar antara Saw dan Saw II, John Kramer pergi ke Meksiko untuk prosedur medis eksperimental lalu membalas penipuan tersebut.",
            en: "Set between Saw and Saw II, a sick John Kramer travels to Mexico for a risky procedure and turns the tables on scammers."
          }
        },
        {
          id: "saw-8",
          title: "Jigsaw",
          releaseYear: 2017,
          rating: 5.7,
          chronologicalOrder: 9,
          releaseOrder: 8,
          timelineEra: "Legacy",
          runtimeTheatrical: 92,
          isMainSaga: false,
          trailerId: "vPP6aBOQPWg",
          wikiSlug: "Jigsaw_(film)",
          synopsis: {
            id: "Mayat-mayat dengan pola kematian khas Jigsaw kembali muncul di kota, memaksa polisi menyelidiki ulang arsip lama.",
            en: "Bodies begin turning up around the city, each meeting a uniquely gruesome demise tied to Jigsaw."
          }
        },
        {
          id: "saw-9",
          title: "Spiral: From the Book of Saw",
          releaseYear: 2021,
          rating: 5.2,
          chronologicalOrder: 10,
          releaseOrder: 9,
          timelineEra: "Spin-Off",
          runtimeTheatrical: 93,
          isMainSaga: false,
          trailerId: "VO2P56J7K8M",
          wikiSlug: "Spiral:_From_the_Book_of_Saw",
          synopsis: {
            id: "Detektif Ezekiel Banks menyelidiki pembunuhan berantai yang meniru metode Jigsaw dan menyasar aparat kepolisian.",
            en: "Working in the shadow of his esteemed police veteran father, a detective takes charge of a grisly copycat investigation."
          }
        }
      ]
    },

    "texas-chainsaw": {
      id: "texas-chainsaw",
      hasExtendedEdition: false,
      yearSpan: "1974 – 2022",
      wikiSlug: "The_Texas_Chain_Saw_Massacre",
      coverTitle: "TEXAS CHAINSAW SAGA",
      coverSubtitle: {
        id: "Leatherface & Sawyer Family",
        en: "Leatherface & Sawyer Family"
      },
      overview: {
        id: "Waralaba slasher klasik berlatar pedesaan terpencil Texas yang berpusat pada Leatherface—pembunuh bertopeng kulit manusia bersenjata gergaji mesin—beserta keluarga kanibal Sawyer dan Hewitt.",
        en: "A landmark rural slasher franchise set in the isolated backroads of Texas, centering on the chainsaw-wielding Leatherface and his cannibalistic clan across original, remake, and legacy timelines."
      },
      movies: [
        {
          id: "tcm-1974",
          title: "The Texas Chain Saw Massacre",
          releaseYear: 1974,
          rating: 7.4,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1973",
          runtimeTheatrical: 83,
          isMainSaga: true,
          trailerId: "Vs3981nd6hw",
          wikiSlug: "The_Texas_Chain_Saw_Massacre",
          synopsis: {
            id: "Lima sahabat yang mengunjungi makam kakek mereka di pedesaan Texas terjebak di rumah keluarga kanibal bersenjata gergaji mesin.",
            en: "Five friends visiting a grandfather's grave in rural Texas fall prey to a family of cannibals led by Leatherface."
          }
        },
        {
          id: "tcm-1986",
          title: "The Texas Chainsaw Massacre 2",
          releaseYear: 1986,
          rating: 5.6,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1986",
          runtimeTheatrical: 89,
          isMainSaga: false,
          trailerId: "q3M1n2B4v5C",
          wikiSlug: "The_Texas_Chainsaw_Massacre_2",
          synopsis: {
            id: "Penyiar radio Stretch menjadi target keluarga Sawyer setelah siarannya merekam aksi pembantaian di jalan tol Texas.",
            en: "A radio host becomes the target of the Sawyer family after airing a recording of a chainsaw attack."
          }
        },
        {
          id: "tcm-1990",
          title: "Leatherface: Texas Chainsaw Massacre III",
          releaseYear: 1990,
          rating: 5.0,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "1990",
          runtimeTheatrical: 85,
          isMainSaga: false,
          trailerId: "x9K2m4P6n8L",
          wikiSlug: "Leatherface:_Texas_Chainsaw_Massacre_III",
          synopsis: {
            id: "Sepasang kekasih tersesat di jalan terpencil Texas dan harus bertahan dari kejaran Leatherface serta kerabatnya.",
            en: "A couple taking a detour through backwoods Texas is hunted down by Leatherface and his extended family."
          }
        },
        {
          id: "tcm-1994",
          title: "Texas Chainsaw Massacre: The Next Generation",
          releaseYear: 1994,
          rating: 3.3,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "1994",
          runtimeTheatrical: 86,
          isMainSaga: false,
          trailerId: "z7C4v2B8n1M",
          wikiSlug: "Texas_Chainsaw_Massacre:_The_Next_Generation",
          synopsis: {
            id: "Empat remaja setelah pesta prom terjebak di hutan Texas dan menghadapi ritual keluarga pembunuh.",
            en: "Four teenagers after their prom crash in the woods and encounter a sadistic family."
          }
        },
        {
          id: "tcm-2003",
          title: "The Texas Chainsaw Massacre (2003)",
          releaseYear: 2003,
          rating: 6.2,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Remake 1973",
          runtimeTheatrical: 98,
          isMainSaga: true,
          trailerId: "4uN2v8J5k1L",
          wikiSlug: "The_Texas_Chainsaw_Massacre_(2003_film)",
          synopsis: {
            id: "Versi reimagining penuh ketegangan saat lima anak muda menolong penyintas misterius di tengah panasnya Texas.",
            en: "After picking up a traumatized hitchhiker, five young adults are stalked by Leatherface in rural Texas."
          }
        },
        {
          id: "tcm-2006",
          title: "The Texas Chainsaw Massacre: The Beginning",
          releaseYear: 2006,
          rating: 5.7,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "Origin 1969",
          runtimeTheatrical: 91,
          isMainSaga: true,
          trailerId: "p8R3t6Y1w4Q",
          wikiSlug: "The_Texas_Chainsaw_Massacre:_The_Beginning",
          synopsis: {
            id: "Mengungkap asal-usul keluarga Hewitt dan bagaimana Thomas berubah menjadi pembunuh bertopeng gergaji mesin.",
            en: "A prequel exploring the origins of the Hewitt family and Leatherface's descent into brutality."
          }
        },
        {
          id: "tcm-2013",
          title: "Texas Chainsaw 3D",
          releaseYear: 2013,
          rating: 4.8,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "Legacy 2013",
          runtimeTheatrical: 92,
          isMainSaga: false,
          trailerId: "k5L9m2N4b6V",
          wikiSlug: "Texas_Chainsaw_3D",
          synopsis: {
            id: "Heather mewarisi rumah tua di Texas tanpa menyadari ia memiliki hubungan darah dengan Leatherface.",
            en: "A young woman travels to Texas to collect an inheritance, only to discover she is linked to Leatherface."
          }
        },
        {
          id: "tcm-2017",
          title: "Leatherface",
          releaseYear: 2017,
          rating: 5.0,
          chronologicalOrder: 8,
          releaseOrder: 8,
          timelineEra: "Youth Origin",
          runtimeTheatrical: 90,
          isMainSaga: false,
          trailerId: "h2J6k9L3m5N",
          wikiSlug: "Leatherface_(2017_film)",
          synopsis: {
            id: "Kisah pelarian empat remaja dari fasilitas psikiatri yang memicu terbentuknya teror Leatherface.",
            en: "Years before the original massacre, a teenaged Leatherface escapes from a mental hospital with three other inmates."
          }
        },
        {
          id: "tcm-2022",
          title: "Texas Chainsaw Massacre (2022)",
          releaseYear: 2022,
          rating: 4.7,
          chronologicalOrder: 9,
          releaseOrder: 9,
          timelineEra: "Direct Sequel",
          runtimeTheatrical: 81,
          isMainSaga: true,
          trailerId: "zc8o8k4R9pM",
          wikiSlug: "Texas_Chainsaw_Massacre_(2022_film)",
          synopsis: {
            id: "Influencer muda membeli kota hantu Harlow di Texas untuk direvitalisasi, membangunkan kembali Leatherface yang telah lama tidur.",
            en: "Idealistic young adults try to revitalize a ghost town in Texas, only to accidentally disrupt Leatherface."
          }
        }
      ]
    },

    "friday-13th": {
      id: "friday-13th",
      hasExtendedEdition: false,
      yearSpan: "1980 – 2009",
      wikiSlug: "Friday_the_13th_(1980_film)",
      coverTitle: "FRIDAY THE 13TH SAGA",
      coverSubtitle: {
        id: "Camp Crystal Lake & Jason Voorhees",
        en: "Camp Crystal Lake & Jason Voorhees"
      },
      overview: {
        id: "Legenda slasher Camp Crystal Lake yang bermula dari dendam Pamela Voorhees hingga kebangkitan putranya, Jason Voorhees bertopeng hoki, dalam perburuan tak terhentikan melintasi dekade dan luar angkasa.",
        en: "The iconic Camp Crystal Lake slasher saga tracing Pamela Voorhees' vengeance and the unstoppable rise of hockey-masked Jason Voorhees across decades, Manhattan, and even outer space."
      },
      movies: [
        {
          id: "f13-1",
          title: "Friday the 13th",
          releaseYear: 1980,
          rating: 6.4,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1980",
          runtimeTheatrical: 95,
          isMainSaga: true,
          trailerId: "s6G3m9K2p4L",
          wikiSlug: "Friday_the_13th_(1980_film)",
          synopsis: {
            id: "Upaya membuka kembali Camp Crystal Lake diganggu pembunuhan berantai misterius terhadap para konselor perkemahan.",
            en: "Camp counselors reopening Crystal Lake are stalked one by one by an unknown killer."
          }
        },
        {
          id: "f13-2",
          title: "Friday the 13th Part 2",
          releaseYear: 1981,
          rating: 6.1,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1985",
          runtimeTheatrical: 87,
          isMainSaga: true,
          trailerId: "n4K8m2P6x1Z",
          wikiSlug: "Friday_the_13th_Part_2",
          synopsis: {
            id: "Lima tahun kemudian, Jason Voorhees muncul memburu pelatih perkemahan di dekat hutan Crystal Lake.",
            en: "Five years after the massacre, a new group of counselors faces Jason Voorhees in the woods."
          }
        },
        {
          id: "f13-3",
          title: "Friday the 13th Part III",
          releaseYear: 1982,
          rating: 5.6,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "1985",
          runtimeTheatrical: 95,
          isMainSaga: true,
          trailerId: "q7L3m9V5b2N",
          wikiSlug: "Friday_the_13th_Part_III",
          synopsis: {
            id: "Jason mendapatkan topeng hoki ikoniknya saat meneror sekelompok remaja di kabin Higgins Haven.",
            en: "Jason claims his trademark hockey mask while terrorizing a group of friends at Higgins Haven."
          }
        },
        {
          id: "f13-4",
          title: "Friday the 13th: The Final Chapter",
          releaseYear: 1984,
          rating: 6.0,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "1985",
          runtimeTheatrical: 91,
          isMainSaga: true,
          trailerId: "w9C4v7B2n5M",
          wikiSlug: "Friday_the_13th:_The_Final_Chapter",
          synopsis: {
            id: "Setelah lolos dari rumah sakit, Jason kembali ke Crystal Lake dan berhadapan dengan Tommy Jarvis.",
            en: "Following his escape from the morgue, Jason returns to Crystal Lake as Tommy Jarvis fights back."
          }
        },
        {
          id: "f13-5",
          title: "Friday the 13th: A New Beginning",
          releaseYear: 1985,
          rating: 4.7,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "1990",
          runtimeTheatrical: 92,
          isMainSaga: false,
          trailerId: "r3T6y9U2i5O",
          wikiSlug: "Friday_the_13th:_A_New_Beginning",
          synopsis: {
            id: "Tommy Jarvis yang masih dihantui trauma menghadapi teror pembunuhan baru di rumah singgah terpencil.",
            en: "A traumatized Tommy Jarvis faces a fresh wave of killings at a secluded halfway house."
          }
        },
        {
          id: "f13-6",
          title: "Jason Lives: Friday the 13th Part VI",
          releaseYear: 1986,
          rating: 6.0,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "1991",
          runtimeTheatrical: 86,
          isMainSaga: true,
          trailerId: "e5R8t1Y4u7I",
          wikiSlug: "Jason_Lives",
          synopsis: {
            id: "Sambaran petir menghidupkan kembali Jason Voorhees dari kuburnya dan mengubahnya menjadi pembunuh supranatural.",
            en: "Lightning resurrects Jason Voorhees from his grave, turning him into an unstoppable undead force."
          }
        },
        {
          id: "f13-7",
          title: "Friday the 13th Part VII: The New Blood",
          releaseYear: 1988,
          rating: 5.2,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "1995",
          runtimeTheatrical: 88,
          isMainSaga: false,
          trailerId: "a2S5d8F1g4H",
          wikiSlug: "Friday_the_13th_Part_VII:_The_New_Blood",
          synopsis: {
            id: "Gadis dengan kekuatan telekinesis tanpa sengaja membebaskan Jason dari dasar danau Crystal Lake.",
            en: "A young woman with telekinetic powers accidentally frees Jason from the bottom of Crystal Lake."
          }
        },
        {
          id: "f13-8",
          title: "Friday the 13th Part VIII: Jason Takes Manhattan",
          releaseYear: 1989,
          rating: 4.5,
          chronologicalOrder: 8,
          releaseOrder: 8,
          timelineEra: "1998",
          runtimeTheatrical: 100,
          isMainSaga: false,
          trailerId: "z3X6c9V2b5N",
          wikiSlug: "Friday_the_13th_Part_VIII:_Jason_Takes_Manhattan",
          synopsis: {
            id: "Jason menyusup ke kapal pesiar siswa lulusan dan melanjutkan perburuannya hingga jalanan Manhattan.",
            en: "Jason boards a graduation cruise ship and brings his rampage all the way to New York City."
          }
        },
        {
          id: "f13-9",
          title: "Jason Goes to Hell: The Final Friday",
          releaseYear: 1993,
          rating: 4.1,
          chronologicalOrder: 9,
          releaseOrder: 9,
          timelineEra: "2003",
          runtimeTheatrical: 87,
          isMainSaga: false,
          trailerId: "m1N4b7V0c3X",
          wikiSlug: "Jason_Goes_to_Hell:_The_Final_Friday",
          synopsis: {
            id: "Setelah tubuh Jason dihancurkan FBI, arwahnya berpindah ke tubuh orang lain untuk memburu garis keturunan Voorhees.",
            en: "After an FBI ambush destroys Jason's body, his demonic essence jumps from host to host."
          }
        },
        {
          id: "f13-10",
          title: "Jason X",
          releaseYear: 2001,
          rating: 4.4,
          chronologicalOrder: 10,
          releaseOrder: 10,
          timelineEra: "2455",
          runtimeTheatrical: 91,
          isMainSaga: false,
          trailerId: "k8L5j2H9g6F",
          wikiSlug: "Jason_X",
          synopsis: {
            id: "Jason yang dibekukan selama berabad-abad dibangunkan di pesawat luar angkasa masa depan.",
            en: "Cryogenically frozen Jason Voorhees is revived aboard a futuristic spaceship in the 25th century."
          }
        },
        {
          id: "f13-11",
          title: "Freddy vs. Jason",
          releaseYear: 2003,
          rating: 5.7,
          chronologicalOrder: 11,
          releaseOrder: 11,
          timelineEra: "Crossover",
          runtimeTheatrical: 97,
          isMainSaga: false,
          trailerId: "h6J3k9L2m5N",
          wikiSlug: "Freddy_vs._Jason",
          synopsis: {
            id: "Freddy Krueger memanipulasi Jason Voorhees untuk meneror Elm Street, memicu duel dua ikon horor.",
            en: "Freddy Krueger manipulates Jason Voorhees into terrorizing Elm Street, igniting an all-out clash."
          }
        },
        {
          id: "f13-12",
          title: "Friday the 13th (2009)",
          releaseYear: 2009,
          rating: 5.5,
          chronologicalOrder: 12,
          releaseOrder: 12,
          timelineEra: "Reboot",
          runtimeTheatrical: 97,
          isMainSaga: true,
          trailerId: "c6O2p8L4k9J",
          wikiSlug: "Friday_the_13th_(2009_film)",
          synopsis: {
            id: "Pencarian seorang pria atas adiknya yang hilang membawanya ke hutan Crystal Lake yang dikuasai Jason.",
            en: "Searching for his missing sister, a young man uncovers the brutal reality of Jason Voorhees at Crystal Lake."
          }
        }
      ]
    },

    chucky: {
      id: "chucky",
      hasExtendedEdition: false,
      yearSpan: "1988 – 2024",
      wikiSlug: "Child's_Play_(1988_film)",
      coverTitle: "CHILD'S PLAY (CHUCKY)",
      coverSubtitle: {
        id: "Films & Chucky TV Series",
        en: "Films & Chucky TV Series"
      },
      overview: {
        id: "Kisah horor ikonik tentang pembunuh berantai Charles Lee Ray yang memindahkan jiwanya ke boneka Good Guys bernama Chucky—berlanjut langsung dari Cult of Chucky menuju serial TV Chucky (Season 1–3).",
        en: "The cult-classic horror series following serial killer Charles Lee Ray inside the Good Guys doll Chucky—continuing directly from Cult of Chucky into the canon Chucky TV Series (Seasons 1–3)."
      },
      movies: [
        {
          id: "chk-1",
          title: "Child's Play",
          releaseYear: 1988,
          rating: 6.7,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1988",
          runtimeTheatrical: 87,
          isMainSaga: true,
          trailerId: "oihHsLY5-8M",
          wikiSlug: "Child's_Play_(1988_film)",
          synopsis: {
            id: "Arwah pembunuh berantai Charles Lee Ray merasuki boneka Good Guys bernama Chucky yang diberikan kepada Andy Barclay.",
            en: "A dying serial killer transfers his soul into a Good Guys doll given to a young boy named Andy Barclay."
          }
        },
        {
          id: "chk-2",
          title: "Child's Play 2",
          releaseYear: 1990,
          rating: 5.9,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1990",
          runtimeTheatrical: 84,
          isMainSaga: true,
          trailerId: "e2J7k4L9m1N",
          wikiSlug: "Child's_Play_2",
          synopsis: {
            id: "Pabrik boneka membangun ulang Chucky, memungkinkannya kembali memburu Andy di panti asuhan.",
            en: "Chucky is rebuilt by the toy company and resumes his hunt for Andy in foster care."
          }
        },
        {
          id: "chk-3",
          title: "Child's Play 3",
          releaseYear: 1991,
          rating: 5.1,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "1998",
          runtimeTheatrical: 90,
          isMainSaga: true,
          trailerId: "r6T3y8U1i4O",
          wikiSlug: "Child's_Play_3",
          synopsis: {
            id: "Andy yang kini remaja di akademi militer kembali berhadapan dengan Chucky yang menyusup ke barak.",
            en: "Now a teenager at a military academy, Andy faces Chucky once again."
          }
        },
        {
          id: "chk-4",
          title: "Bride of Chucky",
          releaseYear: 1998,
          rating: 5.6,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "1998",
          runtimeTheatrical: 89,
          isMainSaga: true,
          trailerId: "a4S9d2F6g8H",
          wikiSlug: "Bride_of_Chucky",
          synopsis: {
            id: "Mantan kekasih Chucky, Tiffany, menghidupkan kembali sang boneka dan ikut terperangkap di tubuh boneka pengantin.",
            en: "Chucky's former flame Tiffany resurrects him, only to end up trapped inside a bridal doll herself."
          }
        },
        {
          id: "chk-5",
          title: "Seed of Chucky",
          releaseYear: 2004,
          rating: 4.9,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "2004",
          runtimeTheatrical: 87,
          isMainSaga: false,
          trailerId: "z7X2c5V9b1N",
          wikiSlug: "Seed_of_Chucky",
          synopsis: {
            id: "Anak boneka Chucky dan Tiffany bernama Glen datang ke Hollywood untuk menyatukan kembali orang tuanya.",
            en: "Chucky and Tiffany's doll offspring Glen travels to Hollywood to reunite his murderous parents."
          }
        },
        {
          id: "chk-6",
          title: "Curse of Chucky",
          releaseYear: 2013,
          rating: 5.6,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "2013",
          runtimeTheatrical: 97,
          isMainSaga: true,
          trailerId: "0g8Z5m2K9j4L",
          wikiSlug: "Curse_of_Chucky",
          synopsis: {
            id: "Sebuah paket misterius berisi boneka Chucky tiba di rumah keluarga Nica dan memicu serangkaian kematian.",
            en: "A mysterious package containing a Good Guys doll arrives at Nica's family home with deadly consequences."
          }
        },
        {
          id: "chk-7",
          title: "Cult of Chucky",
          releaseYear: 2017,
          rating: 6.1,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "2017",
          runtimeTheatrical: 91,
          isMainSaga: true,
          trailerId: "3P8v2N6m9K4L",
          wikiSlug: "Cult_of_Chucky",
          synopsis: {
            id: "Terjebak di rumah sakit jiwa, Nica menghadapi Chucky yang kini memiliki kemampuan membelah jiwa ke banyak boneka.",
            en: "Confined to an asylum, Nica confronts Chucky as he discovers a way to transfer his soul into multiple dolls."
          }
        },
        {
          id: "chk-series",
          mediaType: "series",
          title: "Chucky (TV Series: Season 1–3)",
          releaseYear: 2021,
          rating: 7.3,
          chronologicalOrder: 8,
          releaseOrder: 9,
          timelineEra: "2021–2024 • TV Series",
          runtimeTheatrical: 1080,
          isMainSaga: true,
          trailerId: "7v-9c2T4m1Y",
          wikiSlug: "Chucky_(TV_series)",
          synopsis: {
            id: "Kelanjutan resmi dari Cult of Chucky karya Don Mancini: Chucky muncul di penjualan halaman Hackensack dan menyatukan kembali Andy, Kyle, Nica, dan Tiffany.",
            en: "Direct canon continuation of Cult of Chucky by creator Don Mancini: a vintage Chucky doll turns up at a suburban yard sale, reuniting Andy, Kyle, Nica, and Tiffany."
          }
        },
        {
          id: "chk-8",
          title: "Child's Play (2019)",
          releaseYear: 2019,
          rating: 5.8,
          chronologicalOrder: 9,
          releaseOrder: 8,
          timelineEra: "Reboot",
          runtimeTheatrical: 90,
          isMainSaga: false,
          trailerId: "g4K8m2P6x9L",
          wikiSlug: "Child's_Play_(2019_film)",
          synopsis: {
            id: "Versi modern di mana boneka pintar Buddi mengalami kerusakan sistem keamanan dan berbalik membahayakan Andy.",
            en: "A contemporary reimagining where a malfunctioning high-tech doll turns lethal for young Andy."
          }
        }
      ]
    },

    "star-wars": {
      id: "star-wars",
      hasExtendedEdition: false,
      yearSpan: "1977 – 2023",
      wikiSlug: "Star_Wars_(film)",
      coverTitle: "STAR WARS SAGA",
      coverSubtitle: {
        id: "Skywalker Saga, Spin-Offs & Disney+ Series",
        en: "Skywalker Saga, Spin-Offs & Disney+ Series"
      },
      overview: {
        id: "Opera luar angkasa legendaris karya George Lucas tentang keluarga Skywalker, konflik Jedi vs. Sith, serta serial live-action kanonik seperti Andor, Obi-Wan Kenobi, The Mandalorian, dan Ahsoka.",
        en: "George Lucas' legendary space opera chronicling the Skywalker bloodline, Jedi vs. Sith, and canon live-action series including Andor, Obi-Wan Kenobi, The Mandalorian, and Ahsoka."
      },
      movies: [
        {
          id: "sw-ep1",
          title: "Star Wars: Episode I – The Phantom Menace",
          releaseYear: 1999,
          rating: 6.5,
          chronologicalOrder: 1,
          releaseOrder: 4,
          timelineEra: "32 BBY",
          runtimeTheatrical: 136,
          isMainSaga: true,
          trailerId: "bD7bpG-zDJQ",
          wikiSlug: "Star_Wars:_Episode_I_–_The_Phantom_Menace",
          synopsis: {
            id: "Dua ksatria Jedi menemukan Anakin Skywalker muda di Tatooine saat Federasi Dagang memblokade planet Naboo.",
            en: "Two Jedi escape a hostile blockade to find allies and come across a young boy who may bring balance to the Force."
          }
        },
        {
          id: "sw-ep2",
          title: "Star Wars: Episode II – Attack of the Clones",
          releaseYear: 2002,
          rating: 6.6,
          chronologicalOrder: 2,
          releaseOrder: 5,
          timelineEra: "22 BBY",
          runtimeTheatrical: 142,
          isMainSaga: true,
          trailerId: "gYbW1F_c9eM",
          wikiSlug: "Star_Wars:_Episode_II_–_Attack_of_the_Clones",
          synopsis: {
            id: "Sepuluh tahun kemudian, Anakin dan Padmé jatuh cinta di tengah pecahnya Perang Klon yang mengancam Republik.",
            en: "Ten years after initially meeting, Anakin Skywalker shares a forbidden romance with Padmé Amidala as the Clone Wars begin."
          }
        },
        {
          id: "sw-ep3",
          title: "Star Wars: Episode III – Revenge of the Sith",
          releaseYear: 2005,
          rating: 7.6,
          chronologicalOrder: 3,
          releaseOrder: 6,
          timelineEra: "19 BBY",
          runtimeTheatrical: 140,
          isMainSaga: true,
          trailerId: "5UnjrG_N8hU",
          wikiSlug: "Star_Wars:_Episode_III_–_Revenge_of_the_Sith",
          synopsis: {
            id: "Tergoda oleh janji sisi gelap Palpatine, Anakin berubah menjadi Darth Vader dan menghancurkan Ordo Jedi.",
            en: "Three years into the Clone Wars, Anakin Skywalker succumbs to the dark side and becomes Darth Vader."
          }
        },
        {
          id: "sw-solo",
          title: "Solo: A Star Wars Story",
          releaseYear: 2018,
          rating: 6.9,
          chronologicalOrder: 4,
          releaseOrder: 10,
          timelineEra: "10 BBY",
          runtimeTheatrical: 135,
          isMainSaga: false,
          trailerId: "jPEYpryMp2s",
          wikiSlug: "Solo:_A_Star_Wars_Story",
          synopsis: {
            id: "Petualangan masa muda Han Solo saat bertemu Chewbacca dan Lando Calrissian serta memenangkan Millennium Falcon.",
            en: "During an adventure into the criminal underworld, Han Solo meets his future co-pilot Chewbacca and encounters Lando Calrissian."
          }
        },
        {
          id: "sw-obiwan",
          mediaType: "series",
          title: "Obi-Wan Kenobi (TV Series)",
          releaseYear: 2022,
          rating: 7.1,
          chronologicalOrder: 5,
          releaseOrder: 13,
          timelineEra: "9 BBY • TV Series",
          runtimeTheatrical: 260,
          isMainSaga: false,
          trailerId: "3Yh_6_zItPU",
          wikiSlug: "Obi-Wan_Kenobi_(TV_series)",
          synopsis: {
            id: "Sepuluh tahun setelah Revenge of the Sith, Obi-Wan Kenobi keluar dari persembunyian di Tatooine untuk menyelamatkan Leia muda dan berduel dengan Darth Vader.",
            en: "Ten years after Revenge of the Sith, Obi-Wan Kenobi emerges from hiding on Tatooine to rescue young Leia and face Darth Vader."
          }
        },
        {
          id: "sw-andor",
          mediaType: "series",
          title: "Andor (Season 1–2)",
          releaseYear: 2022,
          rating: 8.4,
          chronologicalOrder: 6,
          releaseOrder: 14,
          timelineEra: "5–1 BBY • TV Series",
          runtimeTheatrical: 1120,
          isMainSaga: false,
          trailerId: "cKOegEuCcfw",
          wikiSlug: "Andor_(TV_series)",
          synopsis: {
            id: "Serial prekuel langsung menuju Rogue One yang mengisahkan transformasi Cassian Andor menjadi mata-mata kunci Aliansi Pemberontak.",
            en: "Direct prequel series to Rogue One following thief-turned-rebel spy Cassian Andor during the formative years of the Rebellion."
          }
        },
        {
          id: "sw-rogue",
          title: "Rogue One: A Star Wars Story",
          releaseYear: 2016,
          rating: 7.8,
          chronologicalOrder: 7,
          releaseOrder: 8,
          timelineEra: "0 BBY",
          runtimeTheatrical: 133,
          isMainSaga: false,
          trailerId: "frdj1zb9sMY",
          wikiSlug: "Rogue_One",
          synopsis: {
            id: "Jyn Erso memimpin tim pemberontak dalam misi bunuh diri mencuri cetak biru senjata pemusnah Death Star.",
            en: "In a time of conflict, a group of unlikely heroes band together on a mission to steal the plans to the Death Star."
          }
        },
        {
          id: "sw-ep4",
          title: "Star Wars: Episode IV – A New Hope",
          releaseYear: 1977,
          rating: 8.6,
          chronologicalOrder: 8,
          releaseOrder: 1,
          timelineEra: "0 ABY",
          runtimeTheatrical: 121,
          isMainSaga: true,
          trailerId: "vZ734NWnAHA",
          wikiSlug: "Star_Wars_(film)",
          synopsis: {
            id: "Luke Skywalker bergabung dengan Obi-Wan Kenobi dan Han Solo untuk menyelamatkan Putri Leia serta menghancurkan Death Star.",
            en: "Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, and two droids to save the galaxy from the Empire."
          }
        },
        {
          id: "sw-ep5",
          title: "Star Wars: Episode V – The Empire Strikes Back",
          releaseYear: 1980,
          rating: 8.7,
          chronologicalOrder: 9,
          releaseOrder: 2,
          timelineEra: "3 ABY",
          runtimeTheatrical: 124,
          isMainSaga: true,
          trailerId: "JNwNXF9Y6kY",
          wikiSlug: "The_Empire_Strikes_Back",
          synopsis: {
            id: "Luke berlatih bersama Master Yoda di Dagobah sebelum menghadapi kebenaran mengejutkan dalam duel melawan Darth Vader.",
            en: "After the Rebels are overpowered by the Empire, Luke Skywalker begins Jedi training with Yoda while Darth Vader pursues his friends."
          }
        },
        {
          id: "sw-ep6",
          title: "Star Wars: Episode VI – Return of the Jedi",
          releaseYear: 1983,
          rating: 8.3,
          chronologicalOrder: 10,
          releaseOrder: 3,
          timelineEra: "4 ABY",
          runtimeTheatrical: 131,
          isMainSaga: true,
          trailerId: "7L8p7_SLzvU",
          wikiSlug: "Return_of_the_Jedi",
          synopsis: {
            id: "Aliansi Pemberontak menyerang Death Star kedua di Endor sementara Luke berupaya menebus jiwa ayahnya di hadapan Kaisar.",
            en: "After rescuing Han Solo from Jabba the Hutt, the Rebels dispatch to Endor to destroy the second Death Star."
          }
        },
        {
          id: "sw-mando",
          mediaType: "series",
          title: "The Mandalorian (Season 1–3)",
          releaseYear: 2019,
          rating: 8.6,
          chronologicalOrder: 11,
          releaseOrder: 12,
          timelineEra: "9 ABY • TV Series",
          runtimeTheatrical: 960,
          isMainSaga: false,
          trailerId: "aOC8E8z_ifw",
          wikiSlug: "The_Mandalorian",
          synopsis: {
            id: "Pemburu bayaran Din Djarin melindungi anak peka Force bernama Grogu di pinggiran galaksi pasca-runtuhnya Kekaisaran.",
            en: "Lone bounty hunter Din Djarin protects Force-sensitive child Grogu across the outer reaches of the galaxy after the fall of the Empire."
          }
        },
        {
          id: "sw-ahsoka",
          mediaType: "series",
          title: "Ahsoka (Season 1)",
          releaseYear: 2023,
          rating: 7.5,
          chronologicalOrder: 12,
          releaseOrder: 15,
          timelineEra: "9 ABY • TV Series",
          runtimeTheatrical: 365,
          isMainSaga: false,
          trailerId: "J_1EXWNETiI",
          wikiSlug: "Ahsoka_(TV_series)",
          synopsis: {
            id: "Mantan ksatria Jedi Ahsoka Tano menyelidiki ancaman kembalinya Grand Admiral Thrawn bagi galaksi yang rapuh.",
            en: "Former Jedi Knight Ahsoka Tano investigates an emerging threat to a vulnerable galaxy as Grand Admiral Thrawn plots his return."
          }
        },
        {
          id: "sw-ep7",
          title: "Star Wars: Episode VII – The Force Awakens",
          releaseYear: 2015,
          rating: 7.8,
          chronologicalOrder: 13,
          releaseOrder: 7,
          timelineEra: "34 ABY",
          runtimeTheatrical: 138,
          isMainSaga: true,
          trailerId: "sGbxmsDFVnE",
          wikiSlug: "Star_Wars:_The_Force_Awakens",
          synopsis: {
            id: "Pemulung gurun Rey dan mantan stormtrooper Finn bekerja sama dengan Han Solo mencari Luke Skywalker yang menghilang.",
            en: "As a new threat to the galaxy rises, Rey, a desert scavenger, and Finn, an ex-stormtrooper, must join Han Solo and Chewbacca."
          }
        },
        {
          id: "sw-ep8",
          title: "Star Wars: Episode VIII – The Last Jedi",
          releaseYear: 2017,
          rating: 6.9,
          chronologicalOrder: 14,
          releaseOrder: 9,
          timelineEra: "34 ABY",
          runtimeTheatrical: 152,
          isMainSaga: true,
          trailerId: "Q0CbN8sfihY",
          wikiSlug: "Star_Wars:_The_Last_Jedi",
          synopsis: {
            id: "Rey berusaha meyakinkan Luke Skywalker yang mengasingkan diri untuk melatihnya saat armada Resistance diburu First Order.",
            en: "The Star Wars saga continues as new heroes and galactic legends go on an epic adventure, unlocking mysteries of the Force."
          }
        },
        {
          id: "sw-ep9",
          title: "Star Wars: Episode IX – The Rise of Skywalker",
          releaseYear: 2019,
          rating: 6.4,
          chronologicalOrder: 15,
          releaseOrder: 11,
          timelineEra: "35 ABY",
          runtimeTheatrical: 142,
          isMainSaga: true,
          trailerId: "8Qn_spdM5Zg",
          wikiSlug: "Star_Wars:_The_Rise_of_Skywalker",
          synopsis: {
            id: "Sisa pasukan Resistance menghadapi kembalinya Kaisar Palpatine dalam pertempuran terakhir penutup Skywalker Saga.",
            en: "In the riveting conclusion of the landmark Skywalker saga, new legends will be born and the final battle for freedom is yet to come."
          }
        }
      ]
    },

    "alien-predator": {
      id: "alien-predator",
      hasExtendedEdition: false,
      yearSpan: "1979 – 2025",
      wikiSlug: "Alien_(film)",
      coverTitle: "ALIEN & PREDATOR",
      coverSubtitle: {
        id: "Xenomorph, Yautja & Alien: Earth Series",
        en: "Xenomorph, Yautja & Alien: Earth Series"
      },
      overview: {
        id: "Pertemuan dua predator paling mematikan dalam sejarah sinema fiksi ilmiah: teror organisme Xenomorph dari serial prekuel Alien: Earth hingga kapal luar angkasa sunyi, serta perburuan pemburu alien Yautja.",
        en: "The collision of cinema's two deadliest sci-fi apex hunters: the bio-mechanical Xenomorph—spanning the prequel series Alien: Earth to deep-space freighters—and the honor-bound Yautja Predators."
      },
      movies: [
        {
          id: "ap-prey",
          title: "Prey",
          releaseYear: 2022,
          rating: 7.1,
          chronologicalOrder: 1,
          releaseOrder: 11,
          timelineEra: "1719",
          runtimeTheatrical: 100,
          isMainSaga: false,
          trailerId: "wZ7LytagKlc",
          wikiSlug: "Prey_(2022_film)",
          synopsis: {
            id: "Naru, pejuang muda suku Comanche pada tahun 1719, melindungi kaumnya dari pemburu alien Yautja berteknologi canggih.",
            en: "Naru, a skilled warrior of the Comanche Nation, fights to protect her tribe against one of the first highly-evolved Predators."
          }
        },
        {
          id: "ap-pred1",
          title: "Predator",
          releaseYear: 1987,
          rating: 7.8,
          chronologicalOrder: 2,
          releaseOrder: 3,
          timelineEra: "1987",
          runtimeTheatrical: 107,
          isMainSaga: true,
          trailerId: "_1wDBNHYDv8",
          wikiSlug: "Predator_(film)",
          synopsis: {
            id: "Tim pasukan khusus pimpinan Dutch diburu satu per satu oleh makhluk alien tak kasat mata di hutan Amerika Tengah.",
            en: "A team of commandos on a mission in a Central American jungle find themselves hunted by an extraterrestrial warrior."
          }
        },
        {
          id: "ap-pred2",
          title: "Predator 2",
          releaseYear: 1990,
          rating: 6.3,
          chronologicalOrder: 3,
          releaseOrder: 4,
          timelineEra: "1997",
          runtimeTheatrical: 108,
          isMainSaga: false,
          trailerId: "84vS40mK9J2",
          wikiSlug: "Predator_2",
          synopsis: {
            id: "Di tengah gelombang panas dan perang kartel di Los Angeles, seorang detektif menghadapi pemburu Yautja di hutan beton.",
            en: "Amidst a fierce gang war in Los Angeles, a tough police detective discovers that an alien hunter is stalking the city."
          }
        },
        {
          id: "ap-avp1",
          title: "Alien vs. Predator",
          releaseYear: 2004,
          rating: 5.7,
          chronologicalOrder: 4,
          releaseOrder: 6,
          timelineEra: "2004",
          runtimeTheatrical: 101,
          isMainSaga: false,
          trailerId: "o2hQ9f8K1M3",
          wikiSlug: "Alien_vs._Predator_(film)",
          synopsis: {
            id: "Ekspedisi arkeologi di bawah es Antartika terjebak di tengah ritual perburuan antara Predator dan Xenomorph.",
            en: "During an archaeological expedition on Bouvet Island in Antarctica, a team finds themselves caught in a battle between two legends."
          }
        },
        {
          id: "ap-prom",
          title: "Prometheus",
          releaseYear: 2012,
          rating: 7.0,
          chronologicalOrder: 5,
          releaseOrder: 8,
          timelineEra: "2093",
          runtimeTheatrical: 124,
          isMainSaga: true,
          trailerId: "nmJOO6D54FE",
          wikiSlug: "Prometheus_(2012_film)",
          synopsis: {
            id: "Petunjuk peta bintang membawa kru pesawat Prometheus ke bulan terpencil untuk menemukan pencipta umat manusia.",
            en: "Following clues to the origin of mankind, a team finds a structure on a distant moon, but soon realizes they are not alone."
          }
        },
        {
          id: "ap-cov",
          title: "Alien: Covenant",
          releaseYear: 2017,
          rating: 6.4,
          chronologicalOrder: 6,
          releaseOrder: 9,
          timelineEra: "2104",
          runtimeTheatrical: 122,
          isMainSaga: true,
          trailerId: "svnAD0TApb8",
          wikiSlug: "Alien:_Covenant",
          synopsis: {
            id: "Kru kapal koloni Covenant mendarat di planet tak terpetakan dan bertemu android David beserta eksperimen biologis mematikan.",
            en: "The crew of a colony ship discover an uncharted paradise with a threat beyond their imagination."
          }
        },
        {
          id: "ap-earth",
          mediaType: "series",
          title: "Alien: Earth (TV Series)",
          releaseYear: 2025,
          rating: 7.6,
          chronologicalOrder: 7,
          releaseOrder: 13,
          timelineEra: "2120 • TV Series",
          runtimeTheatrical: 440,
          isMainSaga: false,
          trailerId: "2p3n06b_gH4",
          wikiSlug: "Alien:_Earth",
          synopsis: {
            id: "Berlatar dua tahun sebelum film Alien (1979), sebuah kapal luar angkasa misterius jatuh di Bumi dan melepaskan ancaman Xenomorph.",
            en: "Set two years before the original 1979 Alien film, a mysterious space vessel crash-lands on Earth, unleashing a deadly Xenomorph threat."
          }
        },
        {
          id: "ap-al1",
          title: "Alien",
          releaseYear: 1979,
          rating: 8.5,
          chronologicalOrder: 8,
          releaseOrder: 1,
          timelineEra: "2122",
          runtimeTheatrical: 117,
          isMainSaga: true,
          trailerId: "LjLamj-b0I8",
          wikiSlug: "Alien_(film)",
          synopsis: {
            id: "Kru pesawat kargo Nostromo menyelidiki sinyal misterius dan tanpa sengaja membawa organisme Xenomorph ke dalam kapal.",
            en: "The crew of a commercial spacecraft encounters a deadly lifeform after investigating an unknown transmission."
          }
        },
        {
          id: "ap-rom",
          title: "Alien: Romulus",
          releaseYear: 2024,
          rating: 7.1,
          chronologicalOrder: 9,
          releaseOrder: 12,
          timelineEra: "2142",
          runtimeTheatrical: 119,
          isMainSaga: true,
          trailerId: "OzY2r2J8XqY",
          wikiSlug: "Alien:_Romulus",
          synopsis: {
            id: "Sekelompok pemulung muda menggeledah stasiun luar angkasa terbengkalai dan berhadapan langsung dengan Xenomorph.",
            en: "While scavenging the deep ends of a derelict space station, a group of young space colonizers come face face with terror."
          }
        },
        {
          id: "ap-al2",
          title: "Aliens",
          releaseYear: 1986,
          rating: 8.4,
          chronologicalOrder: 10,
          releaseOrder: 2,
          timelineEra: "2179",
          runtimeTheatrical: 137,
          isMainSaga: true,
          trailerId: "oSeQQVQw12A",
          wikiSlug: "Aliens_(film)",
          synopsis: {
            id: "Ellen Ripley kembali ke bulan LV-426 bersama pasukan marinir kolonial setelah koloni manusia di sana kehilangan kontak.",
            en: "Decades after surviving the Nostromo incident, Ellen Ripley is sent out to re-establish contact with a terraforming colony."
          }
        },
        {
          id: "ap-al3",
          title: "Alien 3",
          releaseYear: 1992,
          rating: 6.4,
          chronologicalOrder: 11,
          releaseOrder: 5,
          timelineEra: "2179",
          runtimeTheatrical: 114,
          isMainSaga: false,
          trailerId: "K5t8J3m1N9P",
          wikiSlug: "Alien_3",
          synopsis: {
            id: "Pesawat penyelamat Ripley jatuh di planet penjara Fiorina 161 dengan satu Xenomorph ikut menyusup di dalamnya.",
            en: "After her last encounter, Ellen Ripley crash-lands on Fiorina 161, a bleak wasteland inhabited by former inmates."
          }
        }
      ]
    },

    transformers: {
      id: "transformers",
      hasExtendedEdition: false,
      yearSpan: "2007 – 2024",
      wikiSlug: "Transformers_(film)",
      coverTitle: "TRANSFORMERS SAGA",
      coverSubtitle: {
        id: "Autobots vs. Decepticons",
        en: "Autobots vs. Decepticons"
      },
      overview: {
        id: "Perang saudara ribuan tahun antara Autobots pimpinan Optimus Prime dan Decepticons pimpinan Megatron, mulai dari asal-usul mereka di planet Cybertron hingga pertempuran dahsyat melindungi Bumi.",
        en: "The millennia-spanning war between Optimus Prime's heroic Autobots and Megatron's ruthless Decepticons, from their origins on Cybertron to explosive battles across Earth."
      },
      movies: [
        {
          id: "tf-one",
          title: "Transformers One",
          releaseYear: 2024,
          rating: 7.6,
          chronologicalOrder: 1,
          releaseOrder: 8,
          timelineEra: "Cybertron Era",
          runtimeTheatrical: 104,
          isMainSaga: true,
          trailerId: "u2NuUWuwPCM",
          wikiSlug: "Transformers_One",
          synopsis: {
            id: "Kisah persahabatan awal Orion Pax dan D-16 di Cybertron sebelum mereka berubah menjadi musuh bebuyutan Optimus Prime dan Megatron.",
            en: "The untold origin story of Optimus Prime and Megatron, better known as sworn enemies, but once were friends bonded like brothers."
          }
        },
        {
          id: "tf-bb",
          title: "Bumblebee",
          releaseYear: 2018,
          rating: 6.7,
          chronologicalOrder: 2,
          releaseOrder: 6,
          timelineEra: "1987",
          runtimeTheatrical: 114,
          isMainSaga: true,
          trailerId: "lcwmDAYt22k",
          wikiSlug: "Bumblebee_(film)",
          synopsis: {
            id: "Dalam pelarian pada tahun 1987, Bumblebee bersembunyi di tempat barang rongsokan California dan bersahabat dengan remaja bernama Charlie.",
            en: "On the run in the year 1987, Bumblebee finds refuge in a junkyard in a small California beach town."
          }
        },
        {
          id: "tf-rotb",
          title: "Transformers: Rise of the Beasts",
          releaseYear: 2023,
          rating: 6.0,
          chronologicalOrder: 3,
          releaseOrder: 7,
          timelineEra: "1994",
          runtimeTheatrical: 127,
          isMainSaga: true,
          trailerId: "itnqEauWQZM",
          wikiSlug: "Transformers:_Rise_of_the_Beasts",
          synopsis: {
            id: "Pada tahun 1994, Autobots dan Maximals bersatu mencegah kehancuran Bumi dari ancaman pemakan planet Unicron.",
            en: "During the '90s, a new faction of Transformers—the Maximals—join the Autobots as allies in the battle for Earth."
          }
        },
        {
          id: "tf-1",
          title: "Transformers",
          releaseYear: 2007,
          rating: 7.0,
          chronologicalOrder: 4,
          releaseOrder: 1,
          timelineEra: "2007",
          runtimeTheatrical: 144,
          isMainSaga: true,
          trailerId: "dxQxgAfNzyE",
          wikiSlug: "Transformers_(film)",
          synopsis: {
            id: "Remaja Sam Witwicky terjebak di tengah perang antara Autobots dan Decepticons yang memperebutkan artefak AllSpark di Bumi.",
            en: "An ancient struggle between two Cybertronian races, the heroic Autobots and the evil Decepticons, comes to Earth."
          }
        },
        {
          id: "tf-2",
          title: "Transformers: Revenge of the Fallen",
          releaseYear: 2009,
          rating: 6.0,
          chronologicalOrder: 5,
          releaseOrder: 2,
          timelineEra: "2009",
          runtimeTheatrical: 150,
          isMainSaga: false,
          trailerId: "fnXzKwUgDhg",
          wikiSlug: "Transformers:_Revenge_of_the_Fallen",
          synopsis: {
            id: "Decepticons kembali memburu Sam demi mengungkap koordinat mesin purba pemusnah matahari yang tersembunyi di Mesir.",
            en: "Sam Witwicky leaves the Autobots behind for a normal life, but when his mind is filled with cryptic symbols, the Decepticons target him."
          }
        },
        {
          id: "tf-3",
          title: "Transformers: Dark of the Moon",
          releaseYear: 2011,
          rating: 6.2,
          chronologicalOrder: 6,
          releaseOrder: 3,
          timelineEra: "2011",
          runtimeTheatrical: 154,
          isMainSaga: true,
          trailerId: "kHRf01Gjosk",
          wikiSlug: "Transformers:_Dark_of_the_Moon",
          synopsis: {
            id: "Pesawat Cybertronian yang jatuh di Bulan pada era Apollo 11 memicu invasi besar Decepticons ke kota Chicago.",
            en: "The Autobots learn of a Cybertronian spacecraft hidden on the moon, and race against the Decepticons to reach it."
          }
        },
        {
          id: "tf-4",
          title: "Transformers: Age of Extinction",
          releaseYear: 2014,
          rating: 5.6,
          chronologicalOrder: 7,
          releaseOrder: 4,
          timelineEra: "2014",
          runtimeTheatrical: 165,
          isMainSaga: false,
          trailerId: "S30VkLn5a2o",
          wikiSlug: "Transformers:_Age_of_Extinction",
          synopsis: {
            id: "Ketika umat manusia mulai memburu seluruh Transformers, seorang penemu di Texas membangkitkan kembali Optimus Prime.",
            en: "When humanity allies with a bounty hunter in pursuit of Optimus Prime, the Autobots turn to a mechanic and his family for help."
          }
        },
        {
          id: "tf-5",
          title: "Transformers: The Last Knight",
          releaseYear: 2017,
          rating: 5.2,
          chronologicalOrder: 8,
          releaseOrder: 5,
          timelineEra: "2017",
          runtimeTheatrical: 154,
          isMainSaga: false,
          trailerId: "6Vtf0MszgP8",
          wikiSlug: "Transformers:_The_Last_Knight",
          synopsis: {
            id: "Kunci menyelamatkan masa depan Bumi tersembunyi dalam sejarah rahasia kehadiran Transformers sejak zaman Raja Arthur.",
            en: "A deadly threat from Earth's history reappears and a hunt for a lost artifact takes place between Autobots and Decepticons."
          }
        }
      ]
    },

    "fast-furious": {
      id: "fast-furious",
      hasExtendedEdition: false,
      yearSpan: "2001 – 2023",
      wikiSlug: "The_Fast_and_the_Furious_(2001_film)",
      coverTitle: "FAST & FURIOUS SAGA",
      coverSubtitle: {
        id: "Dominic Toretto & The Crew",
        en: "Dominic Toretto & The Crew"
      },
      overview: {
        id: "Berawal dari balap jalanan liar di Los Angeles hingga operasi spionase global berkecepatan tinggi, mengikuti Dominic Toretto, Brian O'Conner, dan keluarga besar mereka melintasi benua.",
        en: "Evolving from underground street racing in Los Angeles to globe-trotting espionage heists, following Dominic Toretto, Brian O'Conner, and their crew across continents."
      },
      movies: [
        {
          id: "ff-1",
          title: "The Fast and the Furious",
          releaseYear: 2001,
          rating: 6.8,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "2001",
          runtimeTheatrical: 106,
          isMainSaga: true,
          trailerId: "2TAOizOnNPo",
          wikiSlug: "The_Fast_and_the_Furious_(2001_film)",
          synopsis: {
            id: "Polisi penyamar Brian O'Conner menyusup ke dunia balap jalanan Los Angeles yang dipimpin Dominic Toretto.",
            en: "Los Angeles police officer Brian O'Conner must decide where his loyalty really lies when he becomes enamored with street racing."
          }
        },
        {
          id: "ff-2",
          title: "2 Fast 2 Furious",
          releaseYear: 2003,
          rating: 5.9,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "2003",
          runtimeTheatrical: 107,
          isMainSaga: false,
          trailerId: "F_VIM03DXWI",
          wikiSlug: "2_Fast_2_Furious",
          synopsis: {
            id: "Mantan polisi Brian O'Conner bekerja sama dengan sahabat lamanya Roman Pearce untuk menjatuhkan gembong narkoba di Miami.",
            en: "Former cop Brian O'Conner is called upon to bust a dangerous criminal and recruits the help of a former childhood friend."
          }
        },
        {
          id: "ff-4",
          title: "Fast & Furious",
          releaseYear: 2009,
          rating: 6.5,
          chronologicalOrder: 3,
          releaseOrder: 4,
          timelineEra: "2009",
          runtimeTheatrical: 107,
          isMainSaga: true,
          trailerId: "k98tBkRsGl4",
          wikiSlug: "Fast_%26_Furious_(2009_film)",
          synopsis: {
            id: "Dominic Toretto kembali ke Los Angeles dan bersatu lagi dengan agen FBI Brian O'Conner untuk memburu kartel penyelundup.",
            en: "Brian O'Conner, back working for the FBI in Los Angeles, teams up with Dominic Toretto to bring down a heroin importer."
          }
        },
        {
          id: "ff-5",
          title: "Fast Five",
          releaseYear: 2011,
          rating: 7.3,
          chronologicalOrder: 4,
          releaseOrder: 5,
          timelineEra: "2011",
          runtimeTheatrical: 130,
          isMainSaga: true,
          trailerId: "mw2AqdB5EVA",
          wikiSlug: "Fast_Five",
          synopsis: {
            id: "Dom dan Brian mengumpulkan tim terbaik di Rio de Janeiro untuk merampok brankas penguasa korup sambil diburu agen Luke Hobbs.",
            en: "Dominic Toretto and his crew of street racers plan a massive heist to buy their freedom while in the sights of a federal agent."
          }
        },
        {
          id: "ff-6",
          title: "Fast & Furious 6",
          releaseYear: 2013,
          rating: 7.0,
          chronologicalOrder: 5,
          releaseOrder: 6,
          timelineEra: "2013",
          runtimeTheatrical: 130,
          isMainSaga: true,
          trailerId: "dKi5XoeTN0k",
          wikiSlug: "Fast_%26_Furious_6",
          synopsis: {
            id: "Hobbs merekrut tim Dom di London untuk menghentikan tentara bayaran Owen Shaw demi mendapat pengampunan penuh.",
            en: "Hobbs has Dominic and Brian reassemble their crew to take down a team of mercenaries; Dominic unexpectedly gets sidetracked."
          }
        },
        {
          id: "ff-3",
          title: "The Fast and the Furious: Tokyo Drift",
          releaseYear: 2006,
          rating: 6.1,
          chronologicalOrder: 6,
          releaseOrder: 3,
          timelineEra: "2014",
          runtimeTheatrical: 104,
          isMainSaga: false,
          trailerId: "p8HQ2JLlc4E",
          wikiSlug: "The_Fast_and_the_Furious:_Tokyo_Drift",
          synopsis: {
            id: "Sean Boswell pindah ke Tokyo dan mempelajari teknik balap drift di bawah bimbingan Han Lue.",
            en: "A teenager becomes a major competitor in the world of drift racing after moving in with his father in Tokyo."
          }
        },
        {
          id: "ff-7",
          title: "Furious 7",
          releaseYear: 2015,
          rating: 7.1,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "2015",
          runtimeTheatrical: 137,
          isMainSaga: true,
          trailerId: "Skpu5HaVkOc",
          wikiSlug: "Furious_7",
          synopsis: {
            id: "Deckard Shaw memburu kru Dom demi membalas dendam atas adiknya, memicu pertempuran global hingga perpisahan emosional Brian.",
            en: "Deckard Shaw seeks revenge against Dominic Toretto and his family for his comatose brother."
          }
        },
        {
          id: "ff-8",
          title: "The Fate of the Furious",
          releaseYear: 2017,
          rating: 6.6,
          chronologicalOrder: 8,
          releaseOrder: 8,
          timelineEra: "2017",
          runtimeTheatrical: 136,
          isMainSaga: true,
          trailerId: "uisBaTkQAEs",
          wikiSlug: "The_Fate_of_the_Furious",
          synopsis: {
            id: "Peretas siber Cipher memaksa Dom mengkhianati timnya sendiri, membuat kru bekerja sama dengan mantan musuh Deckard Shaw.",
            en: "When a mysterious woman seduces Dominic Toretto into the world of terrorism and a betrayal of those closest to him, the crew faces trials."
          }
        },
        {
          id: "ff-hs",
          title: "Fast & Furious Presents: Hobbs & Shaw",
          releaseYear: 2019,
          rating: 6.5,
          chronologicalOrder: 9,
          releaseOrder: 9,
          timelineEra: "2019",
          runtimeTheatrical: 137,
          isMainSaga: false,
          trailerId: "HZ7PAyCDwEg",
          wikiSlug: "Hobbs_%26_Shaw",
          synopsis: {
            id: "Luke Hobbs dan Deckard Shaw terpaksa berdamai demi menghentikan penjahat super Brixton yang mengincar virus mematikan.",
            en: "Lawman Luke Hobbs and outcast Deckard Shaw form an unlikely alliance when a cyber-genetically enhanced villain threatens humanity."
          }
        },
        {
          id: "ff-9",
          title: "F9: The Fast Saga",
          releaseYear: 2021,
          rating: 5.2,
          chronologicalOrder: 10,
          releaseOrder: 10,
          timelineEra: "2021",
          runtimeTheatrical: 143,
          isMainSaga: true,
          trailerId: "aSiDu3Ywi8E",
          wikiSlug: "F9_(film)",
          synopsis: {
            id: "Dom harus menghadapi adik kandungnya sendiri, Jakob Toretto, yang bekerja sama dengan Cipher mengincar perangkat kendali satelit.",
            en: "Dom and the crew must take on an international terrorist who turns out to be Dom and Mia's estranged brother."
          }
        },
        {
          id: "ff-10",
          title: "Fast X",
          releaseYear: 2023,
          rating: 5.7,
          chronologicalOrder: 11,
          releaseOrder: 11,
          timelineEra: "2023",
          runtimeTheatrical: 141,
          isMainSaga: true,
          trailerId: "32RAq6JzY-w",
          wikiSlug: "Fast_X",
          synopsis: {
            id: "Dante Reyes melancarkan balas dendam terencana selama bertahun-tahun untuk menghancurkan semua orang yang dicintai Dom.",
            en: "Dom Toretto and his family are targeted by the vengeful son of drug kingpin Hernan Reyes."
          }
        }
      ]
    },

    "mission-impossible": {
      id: "mission-impossible",
      hasExtendedEdition: false,
      yearSpan: "1996 – 2025",
      wikiSlug: "Mission:_Impossible_(film)",
      coverTitle: "MISSION: IMPOSSIBLE",
      coverSubtitle: {
        id: "Ethan Hunt & IMF Operations",
        en: "Ethan Hunt & IMF Operations"
      },
      overview: {
        id: "Operasi spionase berisiko tinggi agen rahasia Ethan Hunt dan tim Impossible Missions Force (IMF) dalam menggagalkan konspirasi global, sindikat teroris, hingga ancaman kecerdasan buatan.",
        en: "High-stakes espionage operations following IMF field agent Ethan Hunt and his team as they dismantle global conspiracies, rogue syndicates, and a sentient AI threat."
      },
      movies: [
        {
          id: "mi-1",
          title: "Mission: Impossible",
          releaseYear: 1996,
          rating: 7.2,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1996",
          runtimeTheatrical: 110,
          isMainSaga: true,
          trailerId: "Ohws8y572KE",
          wikiSlug: "Mission:_Impossible_(film)",
          synopsis: {
            id: "Dijebak sebagai pengkhianat setelah misi di Praha gagal, Ethan Hunt menyusup ke markas CIA demi membersihkan namanya.",
            en: "An American agent, under false suspicion of disloyalty, must discover and expose the real spy without the help of his organization."
          }
        },
        {
          id: "mi-2",
          title: "Mission: Impossible 2",
          releaseYear: 2000,
          rating: 6.1,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "2000",
          runtimeTheatrical: 123,
          isMainSaga: true,
          trailerId: "vIpqpRuGrq4",
          wikiSlug: "Mission:_Impossible_2",
          synopsis: {
            id: "Ethan Hunt dikirim ke Sydney untuk merebut kembali virus rekayasa genetika Chimera dari mantan agen IMF yang membelot.",
            en: "IMF agent Ethan Hunt is sent to Sydney to find and destroy a genetically modified disease called Chimera."
          }
        },
        {
          id: "mi-3",
          title: "Mission: Impossible III",
          releaseYear: 2006,
          rating: 6.9,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "2006",
          runtimeTheatrical: 126,
          isMainSaga: true,
          trailerId: "ss72K1m8N4P",
          wikiSlug: "Mission:_Impossible_III",
          synopsis: {
            id: "Ethan kembali ke lapangan untuk menyelamatkan mantan anak didiknya dan melindungi istrinya dari pedagang senjata Owen Davian.",
            en: "IMF agent Ethan Hunt comes into conflict with a dangerous and sadistic arms dealer who threatens his life and his fiancée."
          }
        },
        {
          id: "mi-4",
          title: "Mission: Impossible – Ghost Protocol",
          releaseYear: 2011,
          rating: 7.4,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "2011",
          runtimeTheatrical: 132,
          isMainSaga: true,
          trailerId: "EDGYVFZxsXQ",
          wikiSlug: "Mission:_Impossible_–_Ghost_Protocol",
          synopsis: {
            id: "Setelah IMF dibubarkan akibat pengeboman Kremlin, Ethan dan tim kecilnya beroperasi tanpa dukungan untuk mencegah perang nuklir.",
            en: "The IMF is shut down when it's implicated in the bombing of the Kremlin, causing Ethan Hunt and his new team to go rogue."
          }
        },
        {
          id: "mi-5",
          title: "Mission: Impossible – Rogue Nation",
          releaseYear: 2015,
          rating: 7.4,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "2015",
          runtimeTheatrical: 131,
          isMainSaga: true,
          trailerId: "gOW_azQbOjw",
          wikiSlug: "Mission:_Impossible_–_Rogue_Nation",
          synopsis: {
            id: "Ethan bersama agen misterius Ilsa Faust memburu organisasi bayangan The Syndicate yang bertekad menghancurkan IMF.",
            en: "Ethan and his team take on their most impossible mission yet when they have to eradicate an international rogue organization."
          }
        },
        {
          id: "mi-6",
          title: "Mission: Impossible – Fallout",
          releaseYear: 2018,
          rating: 7.7,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "2018",
          runtimeTheatrical: 147,
          isMainSaga: true,
          trailerId: "wb49-oV0F78",
          wikiSlug: "Mission:_Impossible_–_Fallout",
          synopsis: {
            id: "Ketika tiga inti plutonium jatuh ke tangan kelompok Apostles, Ethan Hunt berlomba melawan waktu di Paris, London, dan Kashmir.",
            en: "Ethan Hunt and his IMF team, along with some familiar allies, race against time after a mission gone wrong."
          }
        },
        {
          id: "mi-7",
          title: "Mission: Impossible – Dead Reckoning Part One",
          releaseYear: 2023,
          rating: 7.7,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "2023",
          runtimeTheatrical: 163,
          isMainSaga: true,
          trailerId: "avz06PDqDbM",
          wikiSlug: "Mission:_Impossible_–_Dead_Reckoning_Part_One",
          synopsis: {
            id: "Ethan Hunt memburu dua belahan kunci salib untuk mengendalikan sistem AI berbahaya bernama The Entity.",
            en: "Ethan Hunt and his IMF team must track down a dangerous weapon before it falls into the wrong hands."
          }
        },
        {
          id: "mi-8",
          title: "Mission: Impossible – The Final Reckoning",
          releaseYear: 2025,
          rating: 7.5,
          chronologicalOrder: 8,
          releaseOrder: 8,
          timelineEra: "2025",
          runtimeTheatrical: 169,
          isMainSaga: true,
          trailerId: "fsQgc9pCyDU",
          wikiSlug: "Mission:_Impossible_–_The_Final_Reckoning",
          synopsis: {
            id: "Babak puncak misi Ethan Hunt menghadapi konsekuensi akhir dari The Entity dan menyelamatkan tatanan dunia.",
            en: "Ethan Hunt faces the ultimate reckoning as he races to stop The Entity from triggering global catastrophe."
          }
        }
      ]
    },

    "john-wick": {
      id: "john-wick",
      hasExtendedEdition: false,
      yearSpan: "2014 – 2025",
      wikiSlug: "John_Wick_(film)",
      coverTitle: "JOHN WICK UNIVERSE",
      coverSubtitle: {
        id: "Films, Ballerina & The Continental Series",
        en: "Films, Ballerina & The Continental Series"
      },
      overview: {
        id: "Dunia bawah tanah para pembunuh bayaran dengan kode etik ketat Hotel Continental dan kekuasaan High Table—mulai dari masa muda Winston di serial The Continental hingga aksi Baba Yaga, John Wick.",
        en: "A neon-soaked underworld of assassins bound by the rules of The Continental and the High Table—from young Winston's rise in The Continental TV series to the legend of Baba Yaga, John Wick."
      },
      movies: [
        {
          id: "jw-cont",
          mediaType: "series",
          title: "The Continental: From the World of John Wick",
          releaseYear: 2023,
          rating: 7.1,
          chronologicalOrder: 1,
          releaseOrder: 5,
          timelineEra: "1970s • TV Series",
          runtimeTheatrical: 265,
          isMainSaga: false,
          trailerId: "y3FzXBkCUAg",
          wikiSlug: "The_Continental:_From_the_World_of_John_Wick",
          synopsis: {
            id: "Miniseri prekuel berlatar New York tahun 1970-an yang mengisahkan bagaimana Winston Scott merebut kendali Hotel Continental.",
            en: "A three-part prequel miniseries set in 1970s New York exploring how young Winston Scott seized control of The Continental hotel."
          }
        },
        {
          id: "jw-1",
          title: "John Wick",
          releaseYear: 2014,
          rating: 7.4,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "Chapter 1",
          runtimeTheatrical: 101,
          isMainSaga: true,
          trailerId: "2AUmvWm5ZDQ",
          wikiSlug: "John_Wick_(film)",
          synopsis: {
            id: "Mantan pembunuh bayaran legendaris John Wick kembali beraksi setelah anak bos mafia mencuri mobil dan membunuh anjing peninggalan istrinya.",
            en: "An ex-hitman comes out of retirement to track down the gangsters who killed his dog and stole his car."
          }
        },
        {
          id: "jw-2",
          title: "John Wick: Chapter 2",
          releaseYear: 2017,
          rating: 7.4,
          chronologicalOrder: 3,
          releaseOrder: 2,
          timelineEra: "Chapter 2",
          runtimeTheatrical: 122,
          isMainSaga: true,
          trailerId: "XGk2EfbD_Ps",
          wikiSlug: "John_Wick:_Chapter_2",
          synopsis: {
            id: "Terikat sumpah darah, John dipaksa pergi ke Roma lalu menjadi buronan seluruh pembunuh bayaran dunia setelah melanggar aturan Continental.",
            en: "After returning to the criminal underworld to repay a debt, John Wick discovers that a large bounty has been put on his life."
          }
        },
        {
          id: "jw-3",
          title: "John Wick: Chapter 3 – Parabellum",
          releaseYear: 2019,
          rating: 7.4,
          chronologicalOrder: 4,
          releaseOrder: 3,
          timelineEra: "Chapter 3",
          runtimeTheatrical: 131,
          isMainSaga: true,
          trailerId: "M7XM597XO94",
          wikiSlug: "John_Wick:_Chapter_3_–_Parabellum",
          synopsis: {
            id: "Berstatus Excommunicado dengan hadiah 14 juta dolar di kepalanya, John Wick berjuang keluar dari New York dan mencari Elder.",
            en: "John Wick is on the run after killing a member of the international assassins' guild, and with a $14 million price tag on his head."
          }
        },
        {
          id: "jw-bal",
          title: "From the World of John Wick: Ballerina",
          releaseYear: 2025,
          rating: 7.0,
          chronologicalOrder: 5,
          releaseOrder: 6,
          timelineEra: "Midquel 3–4",
          runtimeTheatrical: 125,
          isMainSaga: false,
          trailerId: "0FSwsrFpkbw",
          wikiSlug: "Ballerina_(2025_film)",
          synopsis: {
            id: "Berlatar antara Chapter 3 dan 4, pembunuh terlatih Ruska Roma bernama Eve Macarro memburu pihak yang membunuh keluarganya.",
            en: "Set between Chapter 3 and 4, an assassin trained in the traditions of the Ruska Roma sets out to avenge her father's death."
          }
        },
        {
          id: "jw-4",
          title: "John Wick: Chapter 4",
          releaseYear: 2023,
          rating: 7.7,
          chronologicalOrder: 6,
          releaseOrder: 4,
          timelineEra: "Chapter 4",
          runtimeTheatrical: 169,
          isMainSaga: true,
          trailerId: "qEVUtrk8_B4",
          wikiSlug: "John_Wick:_Chapter_4",
          synopsis: {
            id: "John Wick menantang Marquis de Gramont dalam duel aturan lama di Paris demi meraih kebebasan sejati dari High Table.",
            en: "John Wick uncovers a path to defeating The High Table, facing a new enemy with powerful alliances across the globe."
          }
        }
      ]
    },

    "elm-street": {
      id: "elm-street",
      hasExtendedEdition: false,
      yearSpan: "1984 – 2010",
      wikiSlug: "A_Nightmare_on_Elm_Street",
      coverTitle: "A NIGHTMARE ON ELM STREET",
      coverSubtitle: {
        id: "Springwood & Freddy Krueger",
        en: "Springwood & Freddy Krueger"
      },
      overview: {
        id: "Teror horor surealis di kota Springwood ketika arwah pendendam Freddy Krueger menyusup ke dalam mimpi para remaja—di mana kematian di dalam mimpi berarti kematian di dunia nyata.",
        en: "A surreal slasher saga set in Springwood, where burned serial killer Freddy Krueger stalks teenagers inside their dreams—turning every nightmare into lethal reality."
      },
      movies: [
        {
          id: "elm-1",
          title: "A Nightmare on Elm Street",
          releaseYear: 1984,
          rating: 7.4,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1984",
          runtimeTheatrical: 91,
          isMainSaga: true,
          trailerId: "dCVh4lBfW-c",
          wikiSlug: "A_Nightmare_on_Elm_Street",
          synopsis: {
            id: "Nancy Thompson dan teman-temannya di Elm Street diburu sosok bertopeng cakar Freddy Krueger setiap kali mereka tertidur.",
            en: "Teenager Nancy Thompson must uncover the dark truth concealed by her parents after she and her friends become targets of Freddy Krueger."
          }
        },
        {
          id: "elm-2",
          title: "A Nightmare on Elm Street 2: Freddy's Revenge",
          releaseYear: 1985,
          rating: 5.5,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1989",
          runtimeTheatrical: 87,
          isMainSaga: false,
          trailerId: "t7J4m2P8k1L",
          wikiSlug: "A_Nightmare_on_Elm_Street_2:_Freddy's_Revenge",
          synopsis: {
            id: "Penghuni baru rumah Nancy mengalami mimpi buruk saat Freddy berusaha mengendalikan tubuhnya untuk meneror dunia nyata.",
            en: "A teenage boy is haunted in his dreams by deceased child murderer Freddy Krueger, who is out to possess him."
          }
        },
        {
          id: "elm-3",
          title: "A Nightmare on Elm Street 3: Dream Warriors",
          releaseYear: 1987,
          rating: 6.6,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "1990",
          runtimeTheatrical: 96,
          isMainSaga: true,
          trailerId: "x9N3m5K2p8L",
          wikiSlug: "A_Nightmare_on_Elm_Street_3:_Dream_Warriors",
          synopsis: {
            id: "Nancy Thompson kembali sebagai terapis untuk membantu sekelompok remaja di rumah sakit jiwa melawan Freddy di alam mimpi.",
            en: "A psychiatrist familiar with knife-wielding dream demon Freddy Krueger helps teens at a mental hospital battle the killer."
          }
        },
        {
          id: "elm-4",
          title: "A Nightmare on Elm Street 4: The Dream Master",
          releaseYear: 1988,
          rating: 5.7,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "1991",
          runtimeTheatrical: 93,
          isMainSaga: true,
          trailerId: "p4K7m1N9b2V",
          wikiSlug: "A_Nightmare_on_Elm_Street_4:_The_Dream_Master",
          synopsis: {
            id: "Kristen mewariskan kekuatan pengendali mimpinya kepada Alice untuk menghentikan kebangkitan kembali Freddy Krueger.",
            en: "Freddy Krueger returns once again to terrorize the dreams of the remaining Dream Warriors, as well as those of a young woman."
          }
        },
        {
          id: "elm-5",
          title: "A Nightmare on Elm Street 5: The Dream Child",
          releaseYear: 1989,
          rating: 5.1,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "1992",
          runtimeTheatrical: 89,
          isMainSaga: false,
          trailerId: "v2B8n4M6c1X",
          wikiSlug: "A_Nightmare_on_Elm_Street_5:_The_Dream_Child",
          synopsis: {
            id: "Freddy memanfaatkan mimpi bayi yang masih dikandung Alice untuk mencari korban baru di Springwood.",
            en: "The pregnant Alice finds Freddy Krueger striking through the sleeping mind of her unborn child."
          }
        },
        {
          id: "elm-6",
          title: "Freddy's Dead: The Final Nightmare",
          releaseYear: 1991,
          rating: 4.8,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "2001",
          runtimeTheatrical: 89,
          isMainSaga: false,
          trailerId: "c6X9z2L4k7J",
          wikiSlug: "Freddy's_Dead:_The_Final_Nightmare",
          synopsis: {
            id: "Setelah membunuh hampir seluruh anak di Springwood, Freddy mencoba meluaskan terornya ke kota lain melalui putrinya.",
            en: "Just when you thought it was safe to sleep, Freddy Krueger returns in the sixth installment of the Nightmare on Elm Street films."
          }
        },
        {
          id: "elm-7",
          title: "Wes Craven's New Nightmare",
          releaseYear: 1994,
          rating: 6.4,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "Meta Era",
          runtimeTheatrical: 112,
          isMainSaga: true,
          trailerId: "h8J2k5L9m3N",
          wikiSlug: "Wes_Craven's_New_Nightmare",
          synopsis: {
            id: "Entitas iblis kuno mengambil wujud Freddy Krueger dan meneror pemeran asli film pertama, Heather Langenkamp, di dunia nyata.",
            en: "A demonic force has chosen Freddy Krueger as its portal to the real world, haunting actress Heather Langenkamp."
          }
        },
        {
          id: "elm-8",
          title: "Freddy vs. Jason",
          releaseYear: 2003,
          rating: 5.7,
          chronologicalOrder: 8,
          releaseOrder: 8,
          timelineEra: "Crossover",
          runtimeTheatrical: 97,
          isMainSaga: false,
          trailerId: "h6J3k9L2m5N",
          wikiSlug: "Freddy_vs._Jason",
          synopsis: {
            id: "Freddy membangkitkan Jason Voorhees agar warga Elm Street kembali takut, namun kedua monster justru saling bertarung.",
            en: "Freddy Krueger and Jason Voorhees return to terrorize the teenagers of Elm Street, only to clash with each other."
          }
        },
        {
          id: "elm-9",
          title: "A Nightmare on Elm Street (2010)",
          releaseYear: 2010,
          rating: 5.2,
          chronologicalOrder: 9,
          releaseOrder: 9,
          timelineEra: "Remake",
          runtimeTheatrical: 95,
          isMainSaga: false,
          trailerId: "B-tS2_2341A",
          wikiSlug: "A_Nightmare_on_Elm_Street_(2010_film)",
          synopsis: {
            id: "Versi modern di mana sekelompok remaja pinggiran kota menyelidiki rahasia kelam masa kecil yang menghubungkan mereka dengan Freddy.",
            en: "The spectre of a disfigured man haunts the children of the parents who murdered him, stalking and killing them in their dreams."
          }
        }
      ]
    },

    scream: {
      id: "scream",
      hasExtendedEdition: false,
      yearSpan: "1996 – 2023",
      wikiSlug: "Scream_(1996_film)",
      coverTitle: "SCREAM SAGA",
      coverSubtitle: {
        id: "Woodsboro & Ghostface Legacy",
        en: "Woodsboro & Ghostface Legacy"
      },
      overview: {
        id: "Waralaba slasher meta-horor karya Wes Craven yang membedah aturan film horor, berpusat pada penyintas ikonik Sidney Prescott dan teror pembunuh bertopeng Ghostface yang terus berganti identitas.",
        en: "Wes Craven's razor-sharp meta-slasher franchise deconstructing horror tropes, centering on iconic survivor Sidney Prescott and the ever-changing killers behind the Ghostface mask."
      },
      movies: [
        {
          id: "scr-1",
          title: "Scream",
          releaseYear: 1996,
          rating: 7.4,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1996",
          runtimeTheatrical: 111,
          isMainSaga: true,
          trailerId: "AWm7vu6468E",
          wikiSlug: "Scream_(1996_film)",
          synopsis: {
            id: "Setahun setelah pembunuhan ibunya, Sidney Prescott diteror pembunuh bertopeng Ghostface yang terobsesi dengan film horor.",
            en: "A year after the murder of her mother, a teenage girl is terrorized by a masked killer who targets her and her friends."
          }
        },
        {
          id: "scr-2",
          title: "Scream 2",
          releaseYear: 1997,
          rating: 6.3,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1997",
          runtimeTheatrical: 120,
          isMainSaga: true,
          trailerId: "u7K3m9N2p5L",
          wikiSlug: "Scream_2",
          synopsis: {
            id: "Saat film Stab dirilis di bioskop, peniru Ghostface baru muncul meneror Sidney di kampus Windsor College.",
            en: "Two years after the first series of murders, as Sidney acclimates to college life, someone donning the Ghostface costume begins a new spree."
          }
        },
        {
          id: "scr-3",
          title: "Scream 3",
          releaseYear: 2000,
          rating: 5.7,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "2000",
          runtimeTheatrical: 116,
          isMainSaga: true,
          trailerId: "w4C8v2B6n9M",
          wikiSlug: "Scream_3",
          synopsis: {
            id: "Pembunuhan terjadi di lokasi syuting Stab 3 di Hollywood, memaksa Sidney keluar dari persembunyian dan mengungkap rahasia keluarganya.",
            en: "While Sidney and her friends visit the Hollywood set of Stab 3, a third Ghostface killer emerges."
          }
        },
        {
          id: "scr-4",
          title: "Scream 4",
          releaseYear: 2011,
          rating: 6.2,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "2011",
          runtimeTheatrical: 111,
          isMainSaga: true,
          trailerId: "UlaZfOiGaCU",
          wikiSlug: "Scream_4",
          synopsis: {
            id: "Sidney kembali ke Woodsboro dalam tur buku terbarunya, bertepatan dengan kemunculan Ghostface generasi era media sosial.",
            en: "Ten years have passed, and Sidney Prescott, who has put herself back together thanks in part to her writing, is visited by the Ghostface Killer."
          }
        },
        {
          id: "scr-5",
          title: "Scream (2022)",
          releaseYear: 2022,
          rating: 6.3,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "2022",
          runtimeTheatrical: 114,
          isMainSaga: true,
          trailerId: "beToTslH17s",
          wikiSlug: "Scream_(2022_film)",
          synopsis: {
            id: "Dua puluh lima tahun setelah pembantaian Woodsboro pertama, Ghostface baru menyasar remaja yang terkait dengan pembunuh asli.",
            en: "25 years after a streak of brutal murders shocked the quiet town of Woodsboro, a new killer has donned the Ghostface mask."
          }
        },
        {
          id: "scr-6",
          title: "Scream VI",
          releaseYear: 2023,
          rating: 6.5,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "2023",
          runtimeTheatrical: 122,
          isMainSaga: true,
          trailerId: "h74AXqw4Opc",
          wikiSlug: "Scream_VI",
          synopsis: {
            id: "Empat penyintas Woodsboro pindah ke New York City untuk memulai hidup baru, namun Ghostface mengikuti mereka ke kota besar.",
            en: "The survivors of the Ghostface killings leave Woodsboro behind and start a fresh chapter in New York City."
          }
        }
      ]
    },

    "final-destination": {
      id: "final-destination",
      hasExtendedEdition: false,
      yearSpan: "2000 – 2025",
      wikiSlug: "Final_Destination_(film)",
      coverTitle: "FINAL DESTINATION",
      coverSubtitle: {
        id: "Premonitions & Death's Design",
        en: "Premonitions & Death's Design"
      },
      overview: {
        id: "Thriller supernatural berkonsep unik di mana para penyintas bencana maut berkat penglihatan firasat (premonition) diburu satu per satu oleh rancangan takdir Kematian melalui kecelakaan berantai.",
        en: "A high-concept supernatural thriller series where survivors of catastrophic disasters—saved by a sudden premonition—are hunted one by one by Death's intricate chain-reaction design."
      },
      movies: [
        {
          id: "fd-5",
          title: "Final Destination 5",
          releaseYear: 2011,
          rating: 5.9,
          chronologicalOrder: 1,
          releaseOrder: 5,
          timelineEra: "Pre-Flight 180",
          runtimeTheatrical: 92,
          isMainSaga: true,
          trailerId: "z7C3v8B2n5M",
          wikiSlug: "Final_Destination_5",
          synopsis: {
            id: "Sam Lawton menyelamatkan rekan kerjanya dari runtuhnya jembatan gantung, sebelum menyadari Kematian menagih nyawa mereka.",
            en: "Survivors of a suspension-bridge collapse learn there's no way you can cheat Death, leading directly into Flight 180."
          }
        },
        {
          id: "fd-1",
          title: "Final Destination",
          releaseYear: 2000,
          rating: 6.7,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "Flight 180",
          runtimeTheatrical: 98,
          isMainSaga: true,
          trailerId: "Uaz9265465A",
          wikiSlug: "Final_Destination_(film)",
          synopsis: {
            id: "Alex Browning mendapat firasat pesawat Volée Airlines 180 akan meledak dan menyelamatkan beberapa teman sekelasnya.",
            en: "After a teenager has a terrifying vision of him and his friends dying in a plane crash, he prevents the accident only to have Death hunt them."
          }
        },
        {
          id: "fd-2",
          title: "Final Destination 2",
          releaseYear: 2003,
          rating: 6.2,
          chronologicalOrder: 3,
          releaseOrder: 2,
          timelineEra: "Route 23",
          runtimeTheatrical: 90,
          isMainSaga: true,
          trailerId: "e4R7t2Y9u5I",
          wikiSlug: "Final_Destination_2",
          synopsis: {
            id: "Setahun setelah Flight 180, Kimberly Corman mencegah kecelakaan beruntun di jalan tol Route 23 dan meminta bantuan Clear Rivers.",
            en: "Kimberly has a premonition of a terrible highway accident blocking multiple cars, saving a handful of people from death."
          }
        },
        {
          id: "fd-3",
          title: "Final Destination 3",
          releaseYear: 2006,
          rating: 5.8,
          chronologicalOrder: 4,
          releaseOrder: 3,
          timelineEra: "Devil's Flight",
          runtimeTheatrical: 93,
          isMainSaga: true,
          trailerId: "k8L3m7N2p9Q",
          wikiSlug: "Final_Destination_3",
          synopsis: {
            id: "Wendy Christensen menyelamatkan teman-temannya dari kecelakaan roller coaster dan membaca petunjuk kematian lewat foto kamera.",
            en: "A student's premonition of a deadly rollercoaster ride saves her life and a lucky few, but not from death itself."
          }
        },
        {
          id: "fd-4",
          title: "The Final Destination",
          releaseYear: 2009,
          rating: 5.1,
          chronologicalOrder: 5,
          releaseOrder: 4,
          timelineEra: "McKinley Speedway",
          runtimeTheatrical: 82,
          isMainSaga: false,
          trailerId: "p2N6m9K4j7L",
          wikiSlug: "The_Final_Destination",
          synopsis: {
            id: "Nick O'Bannon mendapat firasat kecelakaan fatal di sirkuit balap mobil yang menghancurkan tribun penonton.",
            en: "After a young man's premonition of a deadly race-car crash helps saves the lives of his peers, Death sets out to collect."
          }
        },
        {
          id: "fd-6",
          title: "Final Destination: Bloodlines",
          releaseYear: 2025,
          rating: 7.0,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "Bloodlines",
          runtimeTheatrical: 110,
          isMainSaga: true,
          trailerId: "UWMzKXsY9A4",
          wikiSlug: "Final_Destination_Bloodlines",
          synopsis: {
            id: "Mahasiswi Stefani dihantui mimpi buruk berulang dan pulang untuk mengungkap kutukan kematian yang mengincar garis keluarganya.",
            en: "Plagued by a violent recurring nightmare, a college student heads home to track down the one person who might break the cycle."
          }
        }
      ]
    },

    halloween: {
      id: "halloween",
      hasExtendedEdition: false,
      yearSpan: "1978 – 2022",
      wikiSlug: "Halloween_(1978_film)",
      coverTitle: "HALLOWEEN SAGA",
      coverSubtitle: {
        id: "Haddonfield & Michael Myers",
        en: "Haddonfield & Michael Myers"
      },
      overview: {
        id: "Mahakarya slasher John Carpenter tentang malam Halloween di kota Haddonfield, mengikuti kejahatan dingin Michael Myers ('The Shape') dan pertarungan panjangnya melawan Laurie Strode.",
        en: "John Carpenter's seminal slasher saga set on Halloween night in Haddonfield, chronicling the relentless evil of Michael Myers ('The Shape') and his decades-long struggle with Laurie Strode."
      },
      movies: [
        {
          id: "hal-1",
          title: "Halloween",
          releaseYear: 1978,
          rating: 7.7,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1978",
          runtimeTheatrical: 91,
          isMainSaga: true,
          trailerId: "T5ke9IPTIJQ",
          wikiSlug: "Halloween_(1978_film)",
          synopsis: {
            id: "Lima belas tahun setelah membunuh kakaknya, Michael Myers kabur dari rumah sakit jiwa dan mengintai Laurie Strode di Haddonfield.",
            en: "Fifteen years after murdering his sister on Halloween night 1963, Michael Myers escapes from a mental hospital and returns to Haddonfield."
          }
        },
        {
          id: "hal-2",
          title: "Halloween II",
          releaseYear: 1981,
          rating: 6.5,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1978 Night",
          runtimeTheatrical: 92,
          isMainSaga: false,
          trailerId: "v7B2n9M4c6X",
          wikiSlug: "Halloween_II_(1981_film)",
          synopsis: {
            id: "Melanjutkan tepat setelah film pertama, Michael Myers mengejar Laurie Strode yang dirawat di Rumah Sakit Memorial Haddonfield.",
            en: "While Sheriff Brackett and Dr. Loomis hunt for Michael Myers, a traumatized Laurie is rushed to hospital."
          }
        },
        {
          id: "hal-4",
          title: "Halloween 4: The Return of Michael Myers",
          releaseYear: 1988,
          rating: 5.8,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "1988",
          runtimeTheatrical: 88,
          isMainSaga: false,
          trailerId: "c4X8z1L5k9J",
          wikiSlug: "Halloween_4:_The_Return_of_Michael_Myers",
          synopsis: {
            id: "Sepuluh tahun setelah koma, Michael Myers bangun kembali dan memburu keponakan kecilnya, Jamie Lloyd.",
            en: "Ten years after his original massacre, the invalid Michael Myers awakens on Halloween Eve and returns to Haddonfield to kill his niece."
          }
        },
        {
          id: "hal-h20",
          title: "Halloween H20: 20 Years Later",
          releaseYear: 1998,
          rating: 5.8,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "1998",
          runtimeTheatrical: 86,
          isMainSaga: false,
          trailerId: "h3J7k2L8m4N",
          wikiSlug: "Halloween_H20:_20_Years_Later",
          synopsis: {
            id: "Laurie Strode yang kini hidup dengan identitas baru di California kembali berhadapan dengan Michael Myers tepat 20 tahun kemudian.",
            en: "Laurie Strode, now the dean of a Northern California private school with an assumed name, must battle the Shape one last time."
          }
        },
        {
          id: "hal-2018",
          title: "Halloween (2018)",
          releaseYear: 2018,
          rating: 6.5,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "40 Years Later",
          runtimeTheatrical: 106,
          isMainSaga: true,
          trailerId: "ek1ePFp-nBI",
          wikiSlug: "Halloween_(2018_film)",
          synopsis: {
            id: "Sekuel langsung dari film 1978: Laurie Strode mempersiapkan rumahnya sebagai benteng jebakan menyambut kaburnya Michael Myers.",
            en: "Laurie Strode confronts her long-time foe Michael Myers, the masked figure who has haunted her since she narrowly escaped his killing spree."
          }
        },
        {
          id: "hal-kills",
          title: "Halloween Kills",
          releaseYear: 2021,
          rating: 5.5,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "2018 Night",
          runtimeTheatrical: 105,
          isMainSaga: true,
          trailerId: "hL6R3Hm_-Vk",
          wikiSlug: "Halloween_Kills",
          synopsis: {
            id: "Michael Myers selamat dari jebakan api Laurie dan memicu amarah warga Haddonfield yang bersatu memburunya malam itu juga.",
            en: "The saga of Michael Myers and Laurie Strode continues in the next thrilling chapter of the Halloween series."
          }
        },
        {
          id: "hal-ends",
          title: "Halloween Ends",
          releaseYear: 2022,
          rating: 5.0,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "2022",
          runtimeTheatrical: 111,
          isMainSaga: true,
          trailerId: "s0v4d5B8n2M",
          wikiSlug: "Halloween_Ends",
          synopsis: {
            id: "Empat tahun setelah teror terakhir, Laurie Strode menghadapi konfrontasi final untuk mengakhiri kejahatan Michael Myers selamanya.",
            en: "The saga of Michael Myers and Laurie Strode comes to a spine-chilling climax in the final installment of this trilogy."
          }
        }
      ]
    },

    monsterverse: {
      id: "monsterverse",
      hasExtendedEdition: false,
      yearSpan: "2014 – 2024",
      wikiSlug: "Godzilla_(2014_film)",
      coverTitle: "MONSTERVERSE SAGA",
      coverSubtitle: {
        id: "Godzilla, Kong & Monarch TV Series",
        en: "Godzilla, Kong & Monarch TV Series"
      },
      overview: {
        id: "Semesta sinematik para Titan raksasa yang diawasi organisasi rahasia Monarch—menghubungkan Kong: Skull Island dan Godzilla (2014) lewat serial Monarch: Legacy of Monsters hingga ke Hollow Earth.",
        en: "A colossal cinematic universe monitored by Monarch—bridging Kong: Skull Island and Godzilla (2014) through the Monarch: Legacy of Monsters TV series all the way to Hollow Earth."
      },
      movies: [
        {
          id: "mv-kong",
          title: "Kong: Skull Island",
          releaseYear: 2017,
          rating: 6.7,
          chronologicalOrder: 1,
          releaseOrder: 2,
          timelineEra: "1973",
          runtimeTheatrical: 118,
          isMainSaga: true,
          trailerId: "44LdLqgOpjo",
          wikiSlug: "Kong:_Skull_Island",
          synopsis: {
            id: "Setelah Perang Vietnam, tim ilmuwan Monarch dan tentara mendarat di pulau misterius yang dikuasai raksasa Kong.",
            en: "After the Vietnam war, a team of scientists explores an uncharted island in the Pacific, venturing into the domain of the mighty Kong."
          }
        },
        {
          id: "mv-godz1",
          title: "Godzilla",
          releaseYear: 2014,
          rating: 6.4,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "2014",
          runtimeTheatrical: 123,
          isMainSaga: true,
          trailerId: "vIu85WQTPRc",
          wikiSlug: "Godzilla_(2014_film)",
          synopsis: {
            id: "Keseimbangan alam terancam saat parasit raksasa MUTO bangkit dan memancing kemunculan predator puncak purba, Godzilla.",
            en: "The world is beset by the appearance of monstrous creatures, but one of them may be the only one who can save humanity."
          }
        },
        {
          id: "mv-monarch",
          mediaType: "series",
          title: "Monarch: Legacy of Monsters (Season 1)",
          releaseYear: 2023,
          rating: 7.0,
          chronologicalOrder: 3,
          releaseOrder: 6,
          timelineEra: "2015 • TV Series",
          runtimeTheatrical: 460,
          isMainSaga: false,
          trailerId: "JLHsjpXTjP0",
          wikiSlug: "Monarch:_Legacy_of_Monsters",
          synopsis: {
            id: "Berlatar setelah pertempuran Godzilla di San Francisco, dua saudara menelusuri jejak keluarga mereka yang terhubung dengan organisasi Monarch.",
            en: "Following the battle between Godzilla and the Titans that leveled San Francisco, two siblings uncover their family's connection to Monarch."
          }
        },
        {
          id: "mv-kotm",
          title: "Godzilla: King of the Monsters",
          releaseYear: 2019,
          rating: 6.0,
          chronologicalOrder: 4,
          releaseOrder: 3,
          timelineEra: "2019",
          runtimeTheatrical: 132,
          isMainSaga: true,
          trailerId: "wVDtmouV9kM",
          wikiSlug: "Godzilla:_King_of_the_Monsters_(2019_film)",
          synopsis: {
            id: "Organisasi Monarch berjuang saat Godzilla berhadapan dengan Mothra, Rodan, dan musuh bebuyutannya King Ghidorah.",
            en: "The crypto-zoological agency Monarch faces off against a battery of god-sized monsters, including the mighty Godzilla."
          }
        },
        {
          id: "mv-gvk",
          title: "Godzilla vs. Kong",
          releaseYear: 2021,
          rating: 6.3,
          chronologicalOrder: 5,
          releaseOrder: 4,
          timelineEra: "2024",
          runtimeTheatrical: 113,
          isMainSaga: true,
          trailerId: "odM92ap8_c0",
          wikiSlug: "Godzilla_vs._Kong",
          synopsis: {
            id: "Dua legenda raksasa bertabrakan di tengah perjalanan Kong mencari rumah aslinya dan ancaman rahasia Mechagodzilla.",
            en: "The epic next chapter in the cinematic Monsterverse pits two of the greatest icons in motion picture history against one another."
          }
        },
        {
          id: "mv-gxk",
          title: "Godzilla x Kong: The New Empire",
          releaseYear: 2024,
          rating: 6.1,
          chronologicalOrder: 6,
          releaseOrder: 5,
          timelineEra: "2027",
          runtimeTheatrical: 115,
          isMainSaga: true,
          trailerId: "lV1OOlGwExM",
          wikiSlug: "Godzilla_x_Kong:_The_New_Empire",
          synopsis: {
            id: "Godzilla dan Kong bersatu menghadapi ancaman kolosal tersembunyi di Hollow Earth yang dipimpin oleh Skar King.",
            en: "Two ancient titans, Godzilla and Kong, clash in an epic battle as humans unravel their intertwined origins."
          }
        }
      ]
    },

    "hunger-games": {
      id: "hunger-games",
      hasExtendedEdition: false,
      yearSpan: "2012 – 2023",
      wikiSlug: "The_Hunger_Games_(film)",
      coverTitle: "THE HUNGER GAMES",
      coverSubtitle: {
        id: "Panem, Mockingjay & District 12",
        en: "Panem, Mockingjay & District 12"
      },
      overview: {
        id: "Distopia Panem karya Suzanne Collins yang membentang dari masa muda Coriolanus Snow pada Hunger Games ke-10 hingga revolusi District 12 yang dipimpin Katniss Everdeen sang Mockingjay.",
        en: "Suzanne Collins' dystopian saga of Panem, stretching from young Coriolanus Snow during the 10th Hunger Games to Katniss Everdeen's rise as the Mockingjay leading rebellion against the Capitol."
      },
      movies: [
        {
          id: "hg-pre",
          title: "The Hunger Games: The Ballad of Songbirds & Snakes",
          releaseYear: 2023,
          rating: 6.7,
          chronologicalOrder: 1,
          releaseOrder: 5,
          timelineEra: "10th Games",
          runtimeTheatrical: 157,
          isMainSaga: false,
          trailerId: "RDE6Uz73A7g",
          wikiSlug: "The_Hunger_Games:_The_Ballad_of_Songbirds_%26_Snakes",
          synopsis: {
            id: "Enam puluh empat tahun sebelum Katniss, Coriolanus Snow muda ditugaskan menjadi mentor peserta District 12, Lucy Gray Baird.",
            en: "Coriolanus Snow mentors and develops feelings for the female District 12 tribute during the 10th Hunger Games."
          }
        },
        {
          id: "hg-1",
          title: "The Hunger Games",
          releaseYear: 2012,
          rating: 7.2,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "74th Games",
          runtimeTheatrical: 142,
          isMainSaga: true,
          trailerId: "mfmrPu43DF8",
          wikiSlug: "The_Hunger_Games_(film)",
          synopsis: {
            id: "Katniss Everdeen mengajukan diri menggantikan adiknya dalam kompetisi bertahan hidup mematikan yang disiarkan ke seluruh Panem.",
            en: "Katniss Everdeen voluntarily takes her younger sister's place in the Hunger Games: a televised competition in which teenagers fight to the death."
          }
        },
        {
          id: "hg-2",
          title: "The Hunger Games: Catching Fire",
          releaseYear: 2013,
          rating: 7.5,
          chronologicalOrder: 3,
          releaseOrder: 2,
          timelineEra: "75th Quarter Quell",
          runtimeTheatrical: 146,
          isMainSaga: true,
          trailerId: "EAzGXqJSDJ8",
          wikiSlug: "The_Hunger_Games:_Catching_Fire",
          synopsis: {
            id: "Kemenangan Katniss dan Peeta memicu percikan pemberontakan di distrik-distrik, membuat Presiden Snow menggelar arena para juara.",
            en: "Katniss Everdeen and Peeta Mellark become targets of the Capitol after their victory in the 74th Hunger Games sparks a rebellion."
          }
        },
        {
          id: "hg-3",
          title: "The Hunger Games: Mockingjay – Part 1",
          releaseYear: 2014,
          rating: 6.6,
          chronologicalOrder: 4,
          releaseOrder: 3,
          timelineEra: "Rebellion I",
          runtimeTheatrical: 123,
          isMainSaga: true,
          trailerId: "C_TsjDGw2vU",
          wikiSlug: "The_Hunger_Games:_Mockingjay_–_Part_1",
          synopsis: {
            id: "Berlindung di District 13 yang tersembunyi, Katniss setuju menjadi simbol revolusi Mockingjay demi menyelamatkan Peeta.",
            en: "Katniss Everdeen is in District 13 after she shatters the games forever. Under the leadership of President Coin, she spreads her wings."
          }
        },
        {
          id: "hg-4",
          title: "The Hunger Games: Mockingjay – Part 2",
          releaseYear: 2015,
          rating: 6.6,
          chronologicalOrder: 5,
          releaseOrder: 4,
          timelineEra: "Fall of Capitol",
          runtimeTheatrical: 137,
          isMainSaga: true,
          trailerId: "n-7K_OjsDCQ",
          wikiSlug: "The_Hunger_Games:_Mockingjay_–_Part_2",
          synopsis: {
            id: "Katniss bersama pasukan pemberontak menyusup ke jantung Capitol yang dipenuhi jebakan mematikan untuk menggulingkan Presiden Snow.",
            en: "Katniss and a team of rebels from District 13 prepare for the final battle that will decide the fate of Panem."
          }
        }
      ]
    },

    "breaking-bad": {
      id: "breaking-bad",
      hasExtendedEdition: false,
      yearSpan: "2008 – 2022",
      wikiSlug: "Breaking_Bad",
      coverTitle: "BREAKING BAD UNIVERSE",
      coverSubtitle: {
        id: "Better Call Saul, Breaking Bad & El Camino",
        en: "Better Call Saul, Breaking Bad & El Camino"
      },
      overview: {
        id: "Drama kriminal modern karya Vince Gilligan di Albuquerque—dari transformasi pengacara Jimmy McGill menjadi Saul Goodman, kebangkitan guru kimia Walter White sebagai Heisenberg, hingga pelarian Jesse Pinkman.",
        en: "Vince Gilligan's acclaimed Albuquerque crime saga—spanning Jimmy McGill's transformation into Saul Goodman, chemistry teacher Walter White's rise as Heisenberg, and Jesse Pinkman's escape."
      },
      movies: [
        {
          id: "bb-bcs",
          mediaType: "series",
          title: "Better Call Saul (Season 1–6)",
          releaseYear: 2015,
          rating: 9.0,
          chronologicalOrder: 1,
          releaseOrder: 2,
          timelineEra: "2002–2008 • TV Series",
          runtimeTheatrical: 3250,
          isMainSaga: true,
          trailerId: "HN4oydykJFc",
          wikiSlug: "Better_Call_Saul",
          synopsis: {
            id: "Enam tahun sebelum bertemu Walter White, pengacara kelas teri Jimmy McGill perlahan berubah menjadi pembela kartel yang licin, Saul Goodman.",
            en: "Six years before meeting Walter White, struggling lawyer Jimmy McGill transforms into morally flexible criminal attorney Saul Goodman."
          }
        },
        {
          id: "bb-main",
          mediaType: "series",
          title: "Breaking Bad (Season 1–5)",
          releaseYear: 2008,
          rating: 9.5,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "2008–2010 • TV Series",
          runtimeTheatrical: 3030,
          isMainSaga: true,
          trailerId: "HhesaQXLuRY",
          wikiSlug: "Breaking_Bad",
          synopsis: {
            id: "Didiagnosis kanker paru-paru stadium lanjut, guru kimia Walter White bekerja sama dengan mantan muridnya Jesse Pinkman membangun imperium narkoba biru.",
            en: "Diagnosed with inoperable lung cancer, high school chemistry teacher Walter White turns to manufacturing methamphetamine with former student Jesse Pinkman."
          }
        },
        {
          id: "bb-elcamino",
          title: "El Camino: A Breaking Bad Movie",
          releaseYear: 2019,
          rating: 7.3,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "2010 • Epilogue",
          runtimeTheatrical: 122,
          isMainSaga: true,
          trailerId: "1JLUn2DFW4w",
          wikiSlug: "El_Camino:_A_Breaking_Bad_Movie",
          synopsis: {
            id: "Melanjutkan tepat setelah episode terakhir Breaking Bad, Jesse Pinkman berusaha melarikan diri dari kejaran polisi dan masa lalunya.",
            en: "Picking up immediately after the Breaking Bad finale, fugitive Jesse Pinkman must come to terms with his past to forge a future."
          }
        }
      ]
    },

    godfather: {
      id: "godfather",
      hasExtendedEdition: false,
      yearSpan: "1972 – 1990",
      wikiSlug: "The_Godfather",
      coverTitle: "THE GODFATHER TRILOGY",
      coverSubtitle: {
        id: "Vito & Michael Corleone Saga",
        en: "Vito & Michael Corleone Saga"
      },
      overview: {
        id: "Mahakarya sinema Francis Ford Coppola tentang kebangkitan dan kejatuhan dinasti mafia Italia-Amerika keluarga Corleone dari jalanan Sisilia dan New York hingga kekuasaan di Las Vegas dan Vatikan.",
        en: "Francis Ford Coppola's monumental crime trilogy chronicling the rise and tragic cost of power within the Italian-American Corleone crime family across generations."
      },
      movies: [
        {
          id: "gf-1",
          title: "The Godfather",
          releaseYear: 1972,
          rating: 9.2,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1945–1955",
          runtimeTheatrical: 175,
          isMainSaga: true,
          trailerId: "UaVTIH8mujA",
          wikiSlug: "The_Godfather",
          synopsis: {
            id: "Patriark keluarga mafia New York, Don Vito Corleone, menyerahkan kendali imperium bawah tanahnya kepada putra bungsunya yang enggan, Michael.",
            en: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son."
          }
        },
        {
          id: "gf-2",
          title: "The Godfather Part II",
          releaseYear: 1974,
          rating: 9.0,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1901–1959",
          runtimeTheatrical: 202,
          isMainSaga: true,
          trailerId: "9O1Iy9od7-A",
          wikiSlug: "The_Godfather_Part_II",
          synopsis: {
            id: "Mengisahkan secara paralel perjalanan masa muda Vito Corleone di New York tahun 1920-an dan upaya Michael memperluas kekuasaan keluarga di era 1950-an.",
            en: "The early life and career of Vito Corleone in 1920s New York City is portrayed, while his son Michael tightens his grip on the family crime syndicate."
          }
        },
        {
          id: "gf-3",
          title: "The Godfather Part III",
          releaseYear: 1990,
          rating: 7.6,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "1979–1980",
          runtimeTheatrical: 162,
          isMainSaga: true,
          trailerId: "z8h3LVb8cl8",
          wikiSlug: "The_Godfather_Part_III",
          synopsis: {
            id: "Di usia senja, Michael Corleone berusaha melegalkan bisnis keluarganya dan mencari penerus di tengah intrik keuangan Bank Vatikan.",
            en: "Follows Michael Corleone, now in his 60s, as he seeks to free his family from crime and find a suitable successor to his empire."
          }
        }
      ]
    },

    dune: {
      id: "dune",
      hasExtendedEdition: false,
      yearSpan: "2021 – 2024",
      wikiSlug: "Dune_(2021_film)",
      coverTitle: "DUNE SAGA",
      coverSubtitle: {
        id: "Arrakis, Dune: Prophecy & Paul Atreides",
        en: "Arrakis, Dune: Prophecy & Paul Atreides"
      },
      overview: {
        id: "Adaptasi epik semesta fiksi ilmiah Frank Herbert—berawal 10.000 tahun sebelum Paul Atreides lewat serial berdirinya ordo Bene Gesserit, hingga takdir sang Lisan al-Gaib di planet gurun Arrakis.",
        en: "Epic adaptation of Frank Herbert's sci-fi masterpiece—beginning 10,000 years before Paul Atreides with the origins of the Bene Gesserit order, leading to the battle for spice-rich Arrakis."
      },
      movies: [
        {
          id: "dune-prophecy",
          mediaType: "series",
          title: "Dune: Prophecy (Season 1)",
          releaseYear: 2024,
          rating: 7.3,
          chronologicalOrder: 1,
          releaseOrder: 3,
          timelineEra: "10,000 B.G. • TV Series",
          runtimeTheatrical: 375,
          isMainSaga: false,
          trailerId: "EE-4GvjKcfs",
          wikiSlug: "Dune:_Prophecy",
          synopsis: {
            id: "Berlatar 10.000 tahun sebelum kelahiran Paul Atreides, dua saudari keluarga Harkonnen mendirikan sekte misterius yang kelak dikenal sebagai Bene Gesserit.",
            en: "Set 10,000 years before the ascension of Paul Atreides, two Harkonnen sisters combat forces threatening humanity's future and establish the Bene Gesserit."
          }
        },
        {
          id: "dune-1",
          title: "Dune: Part One",
          releaseYear: 2021,
          rating: 8.0,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "10191 A.G.",
          runtimeTheatrical: 155,
          isMainSaga: true,
          trailerId: "n9xhJrPXop4",
          wikiSlug: "Dune_(2021_film)",
          synopsis: {
            id: "Paul Atreides bersama keluarganya melakukan perjalanan ke planet gurun berbahaya Arrakis demi mengamankan masa depan rakyatnya dan sumber daya berharga Spice.",
            en: "Paul Atreides arrives on Arrakis after his father accepts the stewardship of the dangerous planet, the only source of the universe's most precious substance."
          }
        },
        {
          id: "dune-2",
          title: "Dune: Part Two",
          releaseYear: 2024,
          rating: 8.5,
          chronologicalOrder: 3,
          releaseOrder: 2,
          timelineEra: "10191 A.G.",
          runtimeTheatrical: 166,
          isMainSaga: true,
          trailerId: "Way9Dexny3w",
          wikiSlug: "Dune:_Part_Two",
          synopsis: {
            id: "Paul Atreides bersatu dengan Chani dan bangsa Fremen dalam perang balas dendam melawan para konspirator yang menghancurkan keluarganya.",
            en: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family."
          }
        }
      ]
    },

    matrix: {
      id: "matrix",
      hasExtendedEdition: false,
      yearSpan: "1999 – 2021",
      wikiSlug: "The_Matrix",
      coverTitle: "THE MATRIX SAGA",
      coverSubtitle: {
        id: "The Animatrix, Neo & Zion Rebellion",
        en: "The Animatrix, Neo & Zion Rebellion"
      },
      overview: {
        id: "Saga cyberpunk revolusioner karya Wachowski tentang perlawanan umat manusia melawan simulasi realitas buatan mesin, diawali prekuel animasi The Animatrix hingga kebangkitan Neo sebagai The One.",
        en: "The Wachowskis' groundbreaking cyberpunk saga of humanity's rebellion against sentient machines, spanning the origin anthology The Animatrix to Neo's awakening as The One."
      },
      movies: [
        {
          id: "mtx-anim",
          title: "The Animatrix",
          releaseYear: 2003,
          rating: 7.3,
          chronologicalOrder: 1,
          releaseOrder: 2,
          timelineEra: "Machine War Origin",
          runtimeTheatrical: 100,
          isMainSaga: false,
          trailerId: "7p0R4o6g06M",
          wikiSlug: "The_Animatrix",
          synopsis: {
            id: "Antologi sembilan film pendek animasi yang mengungkap sejarah perang manusia melawan mesin, terciptanya Matrix, serta misi terakhir awak Osiris.",
            en: "A collection of nine animated short films detailing the backstory of the Matrix universe and the original war between man and machines."
          }
        },
        {
          id: "mtx-1",
          title: "The Matrix",
          releaseYear: 1999,
          rating: 8.7,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "2199",
          runtimeTheatrical: 136,
          isMainSaga: true,
          trailerId: "vKQi3bBA1y8",
          wikiSlug: "The_Matrix",
          synopsis: {
            id: "Peretas komputer Thomas Anderson (Neo) diajak Morpheus dan Trinity keluar dari simulasi dunia maya untuk memimpin pemberontakan melawan mesin.",
            en: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth about reality."
          }
        },
        {
          id: "mtx-2",
          title: "The Matrix Reloaded",
          releaseYear: 2003,
          rating: 7.2,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "2199",
          runtimeTheatrical: 138,
          isMainSaga: true,
          trailerId: "kYzz0FSgpSU",
          wikiSlug: "The_Matrix_Reloaded",
          synopsis: {
            id: "Saat pasukan mesin Sentinel menggali menuju kota terakhir manusia Zion, Neo menemui Architect untuk mengungkap rahasia sejati siklus Matrix.",
            en: "Freedom fighters Neo, Trinity and Morpheus continue to lead the revolt against the Machine Army, unleashing their arsenal of extraordinary skills."
          }
        },
        {
          id: "mtx-3",
          title: "The Matrix Revolutions",
          releaseYear: 2003,
          rating: 6.7,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "2199",
          runtimeTheatrical: 129,
          isMainSaga: true,
          trailerId: "hMbexEPAOQI",
          wikiSlug: "The_Matrix_Revolutions",
          synopsis: {
            id: "Kota manusia Zion bertahan mati-matian dari serbuan mesin sementara Neo memasuki Machine City untuk berhadapan terakhir kalinya dengan Agent Smith.",
            en: "The human city of Zion defends itself against the massive invasion of the machines as Neo fights to end the war at another front."
          }
        },
        {
          id: "mtx-4",
          title: "The Matrix Resurrections",
          releaseYear: 2021,
          rating: 5.6,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "60 Years Later",
          runtimeTheatrical: 148,
          isMainSaga: false,
          trailerId: "9ix7TUGVYIo",
          wikiSlug: "The_Matrix_Resurrections",
          synopsis: {
            id: "Enam puluh tahun setelah Revolutions, Thomas Anderson kembali terjebak dalam versi baru Matrix dan harus membebaskan Trinity sekali lagi.",
            en: "Return to a world of two realities: one, everyday life; the other, what lies behind it, as Neo must follow the white rabbit once more."
          }
        }
      ]
    },

    "planet-apes": {
      id: "planet-apes",
      hasExtendedEdition: false,
      yearSpan: "2011 – 2024",
      wikiSlug: "Rise_of_the_Planet_of_the_Apes",
      coverTitle: "PLANET OF THE APES",
      coverSubtitle: {
        id: "Caesar Legacy & Kingdom Era",
        en: "Caesar Legacy & Kingdom Era"
      },
      overview: {
        id: "Tetralogi fiksi ilmiah modern yang mengikuti evolusi kecerdasan kera di bawah kepemimpinan Caesar setelah pandemi Simian Flu melumpuhkan peradaban manusia hingga ratusan tahun kemudian.",
        en: "A critically acclaimed modern sci-fi saga tracing the evolutionary rise of intelligent apes led by Caesar after the Simian Flu collapses human civilization, extending centuries into the future."
      },
      movies: [
        {
          id: "ape-1",
          title: "Rise of the Planet of the Apes",
          releaseYear: 2011,
          rating: 7.6,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Year 0 • Outbreak",
          runtimeTheatrical: 105,
          isMainSaga: true,
          trailerId: "T3tidwW1gGM",
          wikiSlug: "Rise_of_the_Planet_of_the_Apes",
          synopsis: {
            id: "Eksperimen obat Alzheimer memberi simpanse Caesar kecerdasan luar biasa, memicu pemberontakan kera di San Francisco sekaligus menyebarkan virus mematikan.",
            en: "A substance designed to help the brain repair itself gives advanced intelligence to a chimpanzee named Caesar, who leads an ape uprising."
          }
        },
        {
          id: "ape-2",
          title: "Dawn of the Planet of the Apes",
          releaseYear: 2014,
          rating: 7.6,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "10 Years Later",
          runtimeTheatrical: 130,
          isMainSaga: true,
          trailerId: "3sHMCRaS3ao",
          wikiSlug: "Dawn_of_the_Planet_of_the_Apes",
          synopsis: {
            id: "Sepuluh tahun setelah wabah memusnahkan sebagian besar manusia, komunitas kera pimpinan Caesar menjalin perdamaian rapuh dengan para penyintas manusia.",
            en: "A growing nation of genetically evolved apes led by Caesar is threatened by a band of human survivors of the devastating virus."
          }
        },
        {
          id: "ape-3",
          title: "War for the Planet of the Apes",
          releaseYear: 2017,
          rating: 7.4,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "15 Years Later",
          runtimeTheatrical: 140,
          isMainSaga: true,
          trailerId: "qxjPjPzQ1iU",
          wikiSlug: "War_for_the_Planet_of_the_Apes",
          synopsis: {
            id: "Setelah mengalami kehilangan besar, Caesar bergulat dengan sisi gelapnya saat memimpin kaumnya dalam perang penentuan melawan pasukan Kolonel kejam.",
            en: "After the apes suffer unimaginable losses, Caesar wrestles with his darker instincts and begins his own mythic quest to avenge his kind."
          }
        },
        {
          id: "ape-4",
          title: "Kingdom of the Planet of the Apes",
          releaseYear: 2024,
          rating: 6.9,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "300 Years Later",
          runtimeTheatrical: 145,
          isMainSaga: true,
          trailerId: "XtFI7SNtVpY",
          wikiSlug: "Kingdom_of_the_Planet_of_the_Apes",
          synopsis: {
            id: "Berabad-abad setelah era Caesar, simpanse muda Noa memulai perjalanan mempertanyakan sejarah dan menyelamatkan klannya dari penguasa kera tirani.",
            en: "Many years after the reign of Caesar, a young ape goes on a journey that will lead him to question everything he's been taught about the past."
          }
        }
      ]
    },

    terminator: {
      id: "terminator",
      hasExtendedEdition: false,
      yearSpan: "1984 – 2019",
      wikiSlug: "The_Terminator",
      coverTitle: "TERMINATOR SAGA",
      coverSubtitle: {
        id: "Skynet, Sarah Connor & Judgment Day",
        en: "Skynet, Sarah Connor & Judgment Day"
      },
      overview: {
        id: "Waralaba aksi fiksi ilmiah tentang perang masa depan antara umat manusia pimpinan John Connor melawan jaringan kecerdasan buatan Skynet melalui pengiriman cyborg pembunuh lintas waktu.",
        en: "A sci-fi action saga of time-traveling cyborgs and humanity's desperate struggle to prevent Judgment Day against the genocidal artificial intelligence Skynet."
      },
      movies: [
        {
          id: "trm-1",
          title: "The Terminator",
          releaseYear: 1984,
          rating: 8.1,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1984",
          runtimeTheatrical: 107,
          isMainSaga: true,
          trailerId: "k64P4l2Wmeg",
          wikiSlug: "The_Terminator",
          synopsis: {
            id: "Cyborg pembunuh T-800 dikirim dari tahun 2029 ke 1984 untuk membunuh Sarah Connor sebelum ia melahirkan pemimpin perlawanan manusia.",
            en: "A human soldier is sent from 2029 to 1984 to stop an almost indestructible cyborg killing machine from executing Sarah Connor."
          }
        },
        {
          id: "trm-2",
          title: "Terminator 2: Judgment Day",
          releaseYear: 1991,
          rating: 8.6,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1995",
          runtimeTheatrical: 137,
          isMainSaga: true,
          trailerId: "CRRlbK5w8AE",
          wikiSlug: "Terminator_2:_Judgment_Day",
          synopsis: {
            id: "T-800 yang telah diprogram ulang dikirim melindungi John Connor muda dari pembunuh canggih berbahan logam cair T-1000.",
            en: "A cyborg, identical to the one who failed to kill Sarah Connor, must now protect her ten-year-old son John from an even more advanced Terminator."
          }
        },
        {
          id: "trm-3",
          title: "Terminator 3: Rise of the Machines",
          releaseYear: 2003,
          rating: 6.3,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "2004",
          runtimeTheatrical: 109,
          isMainSaga: false,
          trailerId: "j9G3K7m1N4P",
          wikiSlug: "Terminator_3:_Rise_of_the_Machines",
          synopsis: {
            id: "John Connor dewasa harus bertahan dari serangan mesin T-X saat hari kiamat nuklir Judgment Day akhirnya tak terhindarkan.",
            en: "A machine from a post-apocalyptic future travels back in time to protect a drifter and a future wife from an advanced robotic assassin."
          }
        },
        {
          id: "trm-4",
          title: "Terminator Salvation",
          releaseYear: 2009,
          rating: 6.5,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "2018 • Future War",
          runtimeTheatrical: 115,
          isMainSaga: false,
          trailerId: "hbj89660800",
          wikiSlug: "Terminator_Salvation",
          synopsis: {
            id: "Berlatar pasca-Judgment Day pada tahun 2018, John Connor memimpin pasukan Resistance melawan markas Skynet bersama sosok misterius Marcus Wright.",
            en: "In 2018, a mysterious new weapon in the war against the machines, half-human and half-machine, comes to John Connor on the eve of a resistance attack."
          }
        },
        {
          id: "trm-5",
          title: "Terminator Genisys",
          releaseYear: 2015,
          rating: 6.3,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Alt-Timeline",
          runtimeTheatrical: 126,
          isMainSaga: false,
          trailerId: "62E4FJTwSuc",
          wikiSlug: "Terminator_Genisys",
          synopsis: {
            id: "Ketika Kyle Reese tiba di tahun 1984, garis waktu telah berubah drastis di mana Sarah Connor dibesarkan oleh T-800 pelindung bernama Pops.",
            en: "When John Connor sends Sgt. Kyle Reese back to 1984 to protect Sarah Connor, an unexpected turn of events creates a fractured timeline."
          }
        },
        {
          id: "trm-6",
          title: "Terminator: Dark Fate",
          releaseYear: 2019,
          rating: 6.2,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "2020 • Direct Sequel",
          runtimeTheatrical: 128,
          isMainSaga: true,
          trailerId: "oxy8udgWRmo",
          wikiSlug: "Terminator:_Dark_Fate",
          synopsis: {
            id: "Sekuel langsung dari Terminator 2: Sarah Connor dan prajurit masa depan Grace melindungi Dani Ramos dari Terminator mematikan Rev-9.",
            en: "An augmented human and Sarah Connor must stop an advanced liquid Terminator from hunting down a young girl whose fate is critical to the human race."
          }
        }
      ]
    },

    "dark-knight": {
      id: "dark-knight",
      hasExtendedEdition: false,
      yearSpan: "2005 – 2012",
      wikiSlug: "The_Dark_Knight",
      coverTitle: "THE DARK KNIGHT TRILOGY",
      coverSubtitle: {
        id: "Christopher Nolan's Gotham Saga",
        en: "Christopher Nolan's Gotham Saga"
      },
      overview: {
        id: "Trilogi Batman realistis karya Christopher Nolan yang menelusuri perjalanan Bruce Wayne dari pelatihan League of Shadows, duel psikologis melawan Joker, hingga pengorbanan terakhirnya menyelamatkan Gotham.",
        en: "Christopher Nolan's grounded superhero trilogy tracing Bruce Wayne's transformation into Batman, his ideological clash with the Joker, and his final sacrifice to save Gotham City."
      },
      movies: [
        {
          id: "tdk-1",
          title: "Batman Begins",
          releaseYear: 2005,
          rating: 8.2,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Year One",
          runtimeTheatrical: 140,
          isMainSaga: true,
          trailerId: "neY2xVmOfUM",
          wikiSlug: "Batman_Begins",
          synopsis: {
            id: "Setelah berlatih bersama Ra's al Ghul, Bruce Wayne kembali ke Gotham City sebagai simbol keadilan bertopeng Batman untuk melawan korupsi dan Scarecrow.",
            en: "After witnessing his parents' death, Bruce learns the art of fighting to confront injustice and returns to Gotham as Batman."
          }
        },
        {
          id: "tdk-2",
          title: "The Dark Knight",
          releaseYear: 2008,
          rating: 9.0,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Escalation",
          runtimeTheatrical: 152,
          isMainSaga: true,
          trailerId: "EXeTwQWrcwY",
          wikiSlug: "The_Dark_Knight",
          synopsis: {
            id: "Batman, Letnan Jim Gordon, dan Jaksa Harvey Dent menghadapi kekacauan total di Gotham yang didalangi dalang kriminal anarkis, The Joker.",
            en: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests."
          }
        },
        {
          id: "tdk-3",
          title: "The Dark Knight Rises",
          releaseYear: 2012,
          rating: 8.4,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "8 Years Later",
          runtimeTheatrical: 164,
          isMainSaga: true,
          trailerId: "g8evyE9TuYk",
          wikiSlug: "The_Dark_Knight_Rises",
          synopsis: {
            id: "Delapan tahun setelah mengasingkan diri, Bruce Wayne terpaksa mengenakan kembali jubah Batman saat teroris bertopeng Bane mengepung Gotham City.",
            en: "Eight years after the Joker's reign of chaos, Batman is forced out of exile with the assistance of the mysterious Selina Kyle to save Gotham from Bane."
          }
        }
      ]
    },

    "x-men": {
      id: "x-men",
      hasExtendedEdition: false,
      yearSpan: "2000 – 2020",
      wikiSlug: "X-Men_(film)",
      coverTitle: "X-MEN FILM UNIVERSE",
      coverSubtitle: {
        id: "Mutants, Wolverine & Deadpool",
        en: "Mutants, Wolverine & Deadpool"
      },
      overview: {
        id: "Semesta film mutan Fox yang mencakup dua garis waktu besar akibat perjalanan waktu Days of Future Past, kisah tragis Logan, hingga komedi aksi Deadpool.",
        en: "The sprawling Fox mutant cinematic universe featuring dual timelines altered by Days of Future Past, the poignant swan song Logan, and Deadpool's irreverent outings."
      },
      movies: [
        {
          id: "xm-fc",
          title: "X-Men: First Class",
          releaseYear: 2011,
          rating: 7.7,
          chronologicalOrder: 1,
          releaseOrder: 5,
          timelineEra: "1962 • Origin",
          runtimeTheatrical: 131,
          isMainSaga: true,
          trailerId: "kyQXM0MnYQg",
          wikiSlug: "X-Men:_First_Class",
          synopsis: {
            id: "Pada tahun 1962, persahabatan erat Charles Xavier dan Erik Lehnsherr (Magneto) retak di tengah Krisis Rudal Kuba akibat perbedaan pandangan soal mutan dan manusia.",
            en: "In the 1960s, superpowered humans Charles Xavier and Erik Lensherr work together to find others like them, but Erik's vengeful pursuit splits them."
          }
        },
        {
          id: "xm-dofp",
          title: "X-Men: Days of Future Past",
          releaseYear: 2014,
          rating: 7.9,
          chronologicalOrder: 2,
          releaseOrder: 7,
          timelineEra: "1973 / 2023 • Reset",
          runtimeTheatrical: 132,
          isMainSaga: true,
          trailerId: "pK2zYHWDZKo",
          wikiSlug: "X-Men:_Days_of_Future_Past",
          synopsis: {
            id: "Kesadaran Wolverine dikirim kembali ke tahun 1973 untuk menyatukan Xavier dan Magneto muda demi mencegah punahnya kaum mutan di masa depan.",
            en: "The X-Men send Wolverine to the past in a desperate effort to change history and prevent an event that results in doom for both humans and mutants."
          }
        },
        {
          id: "xm-apoc",
          title: "X-Men: Apocalypse",
          releaseYear: 2016,
          rating: 6.9,
          chronologicalOrder: 3,
          releaseOrder: 9,
          timelineEra: "1983 • Revised",
          runtimeTheatrical: 144,
          isMainSaga: false,
          trailerId: "COvnHv42T-A",
          wikiSlug: "X-Men:_Apocalypse",
          synopsis: {
            id: "Mutan pertama dan terkuat di dunia, En Sabah Nur (Apocalypse), bangkit di tahun 1983 dan merekrut empat pengikut untuk membersihkan peradaban.",
            en: "In the 1980s, the X-Men must defeat an ancient all-powerful mutant, En Sabah Nur, who intends to thrive through bringing destruction to the world."
          }
        },
        {
          id: "xm-dp",
          title: "Dark Phoenix",
          releaseYear: 2019,
          rating: 5.7,
          chronologicalOrder: 4,
          releaseOrder: 12,
          timelineEra: "1992 • Revised",
          runtimeTheatrical: 113,
          isMainSaga: false,
          trailerId: "azvR__GRQic",
          wikiSlug: "Dark_Phoenix_(film)",
          synopsis: {
            id: "Misi penyelamatan di luar angkasa membuat Jean Grey menyerap kekuatan kosmik tak terkendali yang mengancam keselamatan rekan-rekan X-Men.",
            en: "Jean Grey begins to develop incredible powers that corrupt and turn her into a Dark Phoenix, forcing the X-Men to decide if her life is worth more than humanity."
          }
        },
        {
          id: "xm-1",
          title: "X-Men",
          releaseYear: 2000,
          rating: 7.3,
          chronologicalOrder: 5,
          releaseOrder: 1,
          timelineEra: "2000 • Original",
          runtimeTheatrical: 104,
          isMainSaga: true,
          trailerId: "VNxwlx6etXI",
          wikiSlug: "X-Men_(film)",
          synopsis: {
            id: "Wolverine dan Rogue bergabung dengan sekolah mutan Profesor Charles Xavier untuk menggagalkan rencana Magneto mengubah pemimpin dunia menjadi mutan.",
            en: "In a world where mutants exist and are discriminated against, two groups form for an inevitable clash: the supremacist Brotherhood and Professor X's X-Men."
          }
        },
        {
          id: "xm-2",
          title: "X2: X-Men United",
          releaseYear: 2003,
          rating: 7.4,
          chronologicalOrder: 6,
          releaseOrder: 2,
          timelineEra: "2003 • Original",
          runtimeTheatrical: 134,
          isMainSaga: true,
          trailerId: "1g9V9P0239M",
          wikiSlug: "X2_(film)",
          synopsis: {
            id: "Ketika Kolonel William Stryker menyerang sekolah Xavier, X-Men terpaksa bersekutu sementara dengan Magneto untuk menyelamatkan seluruh mutan.",
            en: "When anti-mutant Colonel William Stryker kidnaps Professor X and attacks his school, the X-Men must ally with their archenemy Magneto."
          }
        },
        {
          id: "xm-3",
          title: "X-Men: The Last Stand",
          releaseYear: 2006,
          rating: 6.6,
          chronologicalOrder: 7,
          releaseOrder: 3,
          timelineEra: "2006 • Original",
          runtimeTheatrical: 104,
          isMainSaga: true,
          trailerId: "ZQ0v5dX229M",
          wikiSlug: "X-Men:_The_Last_Stand",
          synopsis: {
            id: "Penemuan obat penawar gen mutan memicu perang terbuka antara Brotherhood pimpinan Magneto dan X-Men di tengah kebangkitan Jean Grey.",
            en: "The human government develops a cure for mutations, and Jean Grey becomes a darker uncontrollable persona called the Phoenix."
          }
        },
        {
          id: "xm-wolv",
          title: "The Wolverine",
          releaseYear: 2013,
          rating: 6.7,
          chronologicalOrder: 8,
          releaseOrder: 6,
          timelineEra: "2013 • Japan",
          runtimeTheatrical: 126,
          isMainSaga: false,
          trailerId: "WEbzZP-_Ssc",
          wikiSlug: "The_Wolverine_(film)",
          synopsis: {
            id: "Logan melakukan perjalanan ke Jepang untuk menemui kenalan lama dari Perang Dunia II dan berhadapan dengan samurai serta kehilangan faktor penyembuhnya.",
            en: "Wolverine comes to Japan to meet an old friend whose life he saved years ago, and gets embroiled in a conspiracy involving yakuza and mutants."
          }
        },
        {
          id: "xm-deadpool1",
          title: "Deadpool",
          releaseYear: 2016,
          rating: 8.0,
          chronologicalOrder: 9,
          releaseOrder: 8,
          timelineEra: "2016 • Merc",
          runtimeTheatrical: 108,
          isMainSaga: false,
          trailerId: "ONHBaC-pfsk",
          wikiSlug: "Deadpool_(film)",
          synopsis: {
            id: "Mantan tentara bayaran Wade Wilson menjalani eksperimen ilegal yang memberinya kemampuan regenerasi cepat sekaligus wajah rusak, lalu memburu sang pencipta.",
            en: "A wisecracking mercenary gets experimented on and becomes immortal yet hideously scarred, and sets out to track down the man who ruined his looks."
          }
        },
        {
          id: "xm-deadpool2",
          title: "Deadpool 2",
          releaseYear: 2018,
          rating: 7.6,
          chronologicalOrder: 10,
          releaseOrder: 11,
          timelineEra: "2018 • X-Force",
          runtimeTheatrical: 119,
          isMainSaga: false,
          trailerId: "D86RtevtfrA",
          wikiSlug: "Deadpool_2",
          synopsis: {
            id: "Deadpool membentuk tim X-Force untuk melindungi mutan muda Russell dari prajurit penjelajah waktu berteknologi tinggi bernama Cable.",
            en: "Foul-mouthed mutant mercenary Wade Wilson brings together a team of fellow mutant rogues to protect a young boy with supernatural abilities from Cable."
          }
        },
        {
          id: "xm-logan",
          title: "Logan",
          releaseYear: 2017,
          rating: 8.1,
          chronologicalOrder: 11,
          releaseOrder: 10,
          timelineEra: "2029 • Epilogue",
          runtimeTheatrical: 137,
          isMainSaga: true,
          trailerId: "Div0iP65aZo",
          wikiSlug: "Logan_(film)",
          synopsis: {
            id: "Pada tahun 2029 ketika mutan hampir punah, Logan yang menua merawat Profesor X dan mengawal mutan muda Laura menuju tempat perlindungan.",
            en: "In a future where mutants are nearly extinct, an elderly and weary Logan leads a quiet life until a young mutant pursued by dark forces needs his help."
          }
        }
      ]
    },

    "spider-verse": {
      id: "spider-verse",
      hasExtendedEdition: false,
      yearSpan: "2002 – 2023",
      wikiSlug: "Spider-Man:_Into_the_Spider-Verse",
      coverTitle: "SPIDER-VERSE & LEGACY",
      coverSubtitle: {
        id: "Raimi, Webb & Miles Morales Spider-Verse",
        en: "Raimi, Webb & Miles Morales Spider-Verse"
      },
      overview: {
        id: "Perjalanan lintas semesta para manusia laba-laba—dari trilogi klasik Tobey Maguire, duologi Andrew Garfield, hingga petualangan animasi pemenang Oscar Miles Morales bersama Spider-Society.",
        en: "A multiversal celebration of web-slingers—uniting Sam Raimi's Tobey Maguire trilogy, Marc Webb's Andrew Garfield duology, and Miles Morales' Academy Award-winning Spider-Verse saga."
      },
      movies: [
        {
          id: "spv-tobey1",
          title: "Spider-Man",
          releaseYear: 2002,
          rating: 7.4,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Earth-96283 • I",
          runtimeTheatrical: 121,
          isMainSaga: true,
          trailerId: "t06RUxPbp_c",
          wikiSlug: "Spider-Man_(2002_film)",
          synopsis: {
            id: "Digigit laba-laba rekayasa genetika, Peter Parker menggunakan kekuatan barunya untuk melindungi New York dari ancaman Green Goblin.",
            en: "After being bitten by a genetically-modified spider, a shy teenager gains spider-like abilities that he uses to fight injustice as a masked superhero."
          }
        },
        {
          id: "spv-tobey2",
          title: "Spider-Man 2",
          releaseYear: 2004,
          rating: 7.5,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Earth-96283 • II",
          runtimeTheatrical: 127,
          isMainSaga: true,
          trailerId: "1s9Yln0YwCw",
          wikiSlug: "Spider-Man_2",
          synopsis: {
            id: "Peter Parker bergulat antara kehidupan pribadi dan tanggung jawabnya sebagai Spider-Man saat ilmuwan Otto Octavius berubah menjadi Doctor Octopus.",
            en: "Peter Parker is beset with troubles in his failing personal life as he battles a former brilliant scientist named Otto Octavius."
          }
        },
        {
          id: "spv-tobey3",
          title: "Spider-Man 3",
          releaseYear: 2007,
          rating: 6.3,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Earth-96283 • III",
          runtimeTheatrical: 139,
          isMainSaga: false,
          trailerId: "e5wUilOeOmg",
          wikiSlug: "Spider-Man_3",
          synopsis: {
            id: "Kostum hitam simbiot alien membangkitkan sisi gelap Peter Parker tepat saat ia menghadapi Sandman, New Goblin, dan Venom.",
            en: "A strange black entity from another world bonds with Peter Parker and causes inner turmoil as he contends with new villains."
          }
        },
        {
          id: "spv-andrew1",
          title: "The Amazing Spider-Man",
          releaseYear: 2012,
          rating: 6.9,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Earth-120703 • I",
          runtimeTheatrical: 136,
          isMainSaga: true,
          trailerId: "-tnxzJ0SSOw",
          wikiSlug: "The_Amazing_Spider-Man_(film)",
          synopsis: {
            id: "Peter Parker menyelidiki hilangnya orang tuanya dan berhadapan dengan Dr. Curt Connors yang berubah menjadi monster reptil The Lizard.",
            en: "After Peter Parker is bitten by a genetically altered spider, he gains newfound, spider-like powers and ventures out to save the city from The Lizard."
          }
        },
        {
          id: "spv-andrew2",
          title: "The Amazing Spider-Man 2",
          releaseYear: 2014,
          rating: 6.6,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Earth-120703 • II",
          runtimeTheatrical: 142,
          isMainSaga: false,
          trailerId: "nbp3Ra3Yp74",
          wikiSlug: "The_Amazing_Spider-Man_2",
          synopsis: {
            id: "Saat New York diserang Electro dan Harry Osborn, Peter Parker harus membayar harga mahal demi melindungi orang-orang yang dicintainya.",
            en: "When New York is put under siege by Oscorp, it is up to Spider-Man to save the city he swore to protect as well as his loved ones."
          }
        },
        {
          id: "spv-miles1",
          title: "Spider-Man: Into the Spider-Verse",
          releaseYear: 2018,
          rating: 8.4,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "Earth-1610 • I",
          runtimeTheatrical: 117,
          isMainSaga: true,
          trailerId: "g4Hbz2jLxvQ",
          wikiSlug: "Spider-Man:_Into_the_Spider-Verse",
          synopsis: {
            id: "Remaja Brooklyn Miles Morales menjadi Spider-Man baru dan bergabung dengan para pahlawan laba-laba dari dimensi lain untuk menghentikan mesin pembuka realitas Kingpin.",
            en: "Teen Miles Morales becomes the Spider-Man of his universe and must join with five spider-powered individuals from other dimensions to stop a threat."
          }
        },
        {
          id: "spv-miles2",
          title: "Spider-Man: Across the Spider-Verse",
          releaseYear: 2023,
          rating: 8.5,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "Multiverse • II",
          runtimeTheatrical: 140,
          isMainSaga: true,
          trailerId: "cqGjhVJWtEg",
          wikiSlug: "Spider-Man:_Across_the_Spider-Verse",
          synopsis: {
            id: "Miles Morales melintasi multiverse dan berselisih paham dengan Spider-Society pimpinan Miguel O'Hara soal cara menyelamatkan orang yang dicintai.",
            en: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence."
          }
        }
      ]
    },

    "pirates-caribbean": {
      id: "pirates-caribbean",
      hasExtendedEdition: false,
      yearSpan: "2003 – 2017",
      wikiSlug: "Pirates_of_the_Caribbean:_The_Curse_of_the_Black_Pearl",
      coverTitle: "PIRATES OF THE CARIBBEAN",
      coverSubtitle: {
        id: "Captain Jack Sparrow & Seven Seas",
        en: "Captain Jack Sparrow & Seven Seas"
      },
      overview: {
        id: "Petualangan fantasi laut lepas mengikuti Kapten Jack Sparrow yang eksentrik, Will Turner, dan Elizabeth Swann memburu harta karun terkutuk serta penguasa lautan mistis.",
        en: "Swashbuckling high-seas fantasy following the eccentric Captain Jack Sparrow, Will Turner, and Elizabeth Swann across cursed Aztec gold, Davy Jones' locker, and mythical oceans."
      },
      movies: [
        {
          id: "potc-1",
          title: "Pirates of the Caribbean: The Curse of the Black Pearl",
          releaseYear: 2003,
          rating: 8.1,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Aztec Curse",
          runtimeTheatrical: 143,
          isMainSaga: true,
          trailerId: "naQr0uTrH_s",
          wikiSlug: "Pirates_of_the_Caribbean:_The_Curse_of_the_Black_Pearl",
          synopsis: {
            id: "Pandai besi Will Turner bekerja sama dengan bajak laut eksentrik Kapten Jack Sparrow untuk menyelamatkan Elizabeth dari kru kapal hantu Black Pearl.",
            en: "Blacksmith Will Turner teams up with eccentric pirate Captain Jack Sparrow to save his love, the governor's daughter, from Jack's former pirate allies."
          }
        },
        {
          id: "potc-2",
          title: "Pirates of the Caribbean: Dead Man's Chest",
          releaseYear: 2006,
          rating: 7.4,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Davy Jones",
          runtimeTheatrical: 151,
          isMainSaga: true,
          trailerId: "ozk0-RHXtFw",
          wikiSlug: "Pirates_of_the_Caribbean:_Dead_Man's_Chest",
          synopsis: {
            id: "Jack Sparrow berpacu menemukan peti berisi jantung berdetak milik Davy Jones demi melunasi utang darahnya sekaligus menghindari monster Kraken.",
            en: "Jack Sparrow races to recover the heart of Davy Jones to avoid enslaving his soul to Jones' service, as other friends and foes seek the heart for their own."
          }
        },
        {
          id: "potc-3",
          title: "Pirates of the Caribbean: At World's End",
          releaseYear: 2007,
          rating: 7.1,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Brethren Court",
          runtimeTheatrical: 169,
          isMainSaga: true,
          trailerId: "HKSZtp_OGHY",
          wikiSlug: "Pirates_of_the_Caribbean:_At_World's_End",
          synopsis: {
            id: "Will, Elizabeth, dan Kapten Barbossa berlayar ke ujung dunia menyelamatkan Jack Sparrow dan menyatukan para raja bajak laut melawan armada Lord Beckett.",
            en: "Captain Barbossa, Will Turner and Elizabeth Swann must sail off the edge of the map, navigate treachery and betrayal, and make their final alliances."
          }
        },
        {
          id: "potc-4",
          title: "Pirates of the Caribbean: On Stranger Tides",
          releaseYear: 2011,
          rating: 6.6,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Fountain of Youth",
          runtimeTheatrical: 136,
          isMainSaga: false,
          trailerId: "KR_9A-cUEJc",
          wikiSlug: "Pirates_of_the_Caribbean:_On_Stranger_Tides",
          synopsis: {
            id: "Jack Sparrow dipertemukan kembali dengan Angelica dalam ekspedisi berbahaya mencari Mata Air Awet Muda di bawah bayang-bayang bajak laut kejam Blackbeard.",
            en: "Jack Sparrow and Barbossa embark on a quest to find the elusive fountain of youth, only to discover that Blackbeard and his daughter are after it too."
          }
        },
        {
          id: "potc-5",
          title: "Pirates of the Caribbean: Dead Men Tell No Tales",
          releaseYear: 2017,
          rating: 6.5,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Trident of Poseidon",
          runtimeTheatrical: 129,
          isMainSaga: false,
          trailerId: "Hgeu5rhoxxY",
          wikiSlug: "Pirates_of_the_Caribbean:_Dead_Men_Tell_No_Tales",
          synopsis: {
            id: "Diburu Kapten hantu Salazar yang lolos dari Segitiga Setan, Jack Sparrow mencari Trisula Poseidon bersama putra Will Turner, Henry.",
            en: "Captain Jack Sparrow is pursued by old rival Captain Salazar and a crew of deadly ghosts who have escaped from the Devil's Triangle."
          }
        }
      ]
    },

    "jurassic-saga": {
      id: "jurassic-saga",
      hasExtendedEdition: false,
      yearSpan: "1993 – 2022",
      wikiSlug: "Jurassic_Park_(film)",
      coverTitle: "JURASSIC PARK & WORLD",
      coverSubtitle: {
        id: "Isla Nublar, Camp Cretaceous & Dominion",
        en: "Isla Nublar, Camp Cretaceous & Dominion"
      },
      overview: {
        id: "Petualangan fiksi ilmiah ikonik tentang kebangkitan dinosaurus melalui rekayasa genetika—dari taman purba Isla Nublar hingga serial Camp Cretaceous dan era hidup berdampingan di seluruh dunia.",
        en: "A landmark sci-fi adventure chronicling the genetic resurrection of dinosaurs—from Isla Nublar's original theme park and the canon Camp Cretaceous series to global coexistence."
      },
      movies: [
        {
          id: "jur-1",
          title: "Jurassic Park",
          releaseYear: 1993,
          rating: 8.2,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1993 • Isla Nublar",
          runtimeTheatrical: 127,
          isMainSaga: true,
          trailerId: "QWBKEmWWL38",
          wikiSlug: "Jurassic_Park_(film)",
          synopsis: {
            id: "Kunjungan pratinjau ke taman hiburan dinosaurus kloning di Isla Nublar berubah menjadi perjuangan bertahan hidup saat sistem keamanan padam.",
            en: "A pragmatic paleontologist touring an almost complete theme park on an island in Central America is tasked with protecting a couple of kids after a power failure."
          }
        },
        {
          id: "jur-2",
          title: "The Lost World: Jurassic Park",
          releaseYear: 1997,
          rating: 6.5,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1997 • Isla Sorna",
          runtimeTheatrical: 129,
          isMainSaga: true,
          trailerId: "RxrvaneULkE",
          wikiSlug: "The_Lost_World:_Jurassic_Park",
          synopsis: {
            id: "Ian Malcolm memimpin tim peneliti ke Pulau Isla Sorna yang dipenuhi dinosaurus liar sebelum pemburu InGen membawa T-Rex ke San Diego.",
            en: "A research team is sent to the Jurassic Park Site B island to study the dinosaurs there, while an InGen team approaches with another agenda."
          }
        },
        {
          id: "jur-3",
          title: "Jurassic Park III",
          releaseYear: 2001,
          rating: 5.9,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "2001 • Site B",
          runtimeTheatrical: 92,
          isMainSaga: false,
          trailerId: "gjIaV6CU0wA",
          wikiSlug: "Jurassic_Park_III",
          synopsis: {
            id: "Dr. Alan Grant dijebak mendarat di Isla Sorna dalam misi penyelamatan seorang anak yang hilang dan berhadapan dengan predator Spinosaurus.",
            en: "A decidedly odd couple with ulterior motives convince Dr. Alan Grant to go to Isla Sorna for a holiday, but their unexpected landing startles the island's new inhabitants."
          }
        },
        {
          id: "jur-4",
          title: "Jurassic World",
          releaseYear: 2015,
          rating: 6.9,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "2015 • Park Open",
          runtimeTheatrical: 124,
          isMainSaga: true,
          trailerId: "RFinNxS5KN4",
          wikiSlug: "Jurassic_World",
          synopsis: {
            id: "Dua dekade setelah kejadian pertama, taman mewah Jurassic World dilanda kepanikan saat dinosaurus hibrida cerdas Indominus rex kabur dari kandangnya.",
            en: "A new theme park, built on the original site of Jurassic Park, creates a genetically modified hybrid dinosaur, the Indominus Rex, which escapes containment."
          }
        },
        {
          id: "jur-camp",
          mediaType: "series",
          title: "Jurassic World: Camp Cretaceous (Season 1–5)",
          releaseYear: 2020,
          rating: 7.5,
          chronologicalOrder: 5,
          releaseOrder: 6,
          timelineEra: "2015–2016 • Series",
          runtimeTheatrical: 1125,
          isMainSaga: false,
          trailerId: "CRWi5-4b2A0",
          wikiSlug: "Jurassic_World_Camp_Cretaceous",
          synopsis: {
            id: "Serial animasi kanonik: enam remaja peserta perkemahan petualangan di sisi lain Isla Nublar harus bertahan hidup setelah bencana Indominus rex.",
            en: "Six teenagers attending an adventure camp on the opposite side of Isla Nublar must band together to survive when dinosaurs wreak havoc on the island."
          }
        },
        {
          id: "jur-5",
          title: "Jurassic World: Fallen Kingdom",
          releaseYear: 2018,
          rating: 6.1,
          chronologicalOrder: 6,
          releaseOrder: 5,
          timelineEra: "2018 • Eruption",
          runtimeTheatrical: 128,
          isMainSaga: true,
          trailerId: "vn9mMeWcgoM",
          wikiSlug: "Jurassic_World:_Fallen_Kingdom",
          synopsis: {
            id: "Owen Grady dan Claire Dearing kembali ke Isla Nublar untuk menyelamatkan dinosaurus dari letusan gunung berapi, namun mengungkap konspirasi pelelangan ilegal.",
            en: "When the island's dormant volcano begins roaring to life, Owen and Claire mount a campaign to rescue the remaining dinosaurs from this extinction-level event."
          }
        },
        {
          id: "jur-6",
          title: "Jurassic World Dominion",
          releaseYear: 2022,
          rating: 5.6,
          chronologicalOrder: 7,
          releaseOrder: 7,
          timelineEra: "2022 • Global Era",
          runtimeTheatrical: 147,
          isMainSaga: true,
          trailerId: "fb5ELWi-ekk",
          wikiSlug: "Jurassic_World_Dominion",
          synopsis: {
            id: "Empat tahun setelah kehancuran Isla Nublar, generasi asli Jurassic Park bersatu dengan Owen dan Claire menghadapi ancaman ekologis Biosyn.",
            en: "Four years after the destruction of Isla Nublar, Biosyn operatives attempt to track down Maisie Lockwood, while Dr. Ellie Sattler investigates a genetically engineered swarm."
          }
        }
      ]
    },

    "indiana-jones": {
      id: "indiana-jones",
      hasExtendedEdition: false,
      yearSpan: "1981 – 2023",
      wikiSlug: "Raiders_of_the_Lost_Ark",
      coverTitle: "INDIANA JONES SAGA",
      coverSubtitle: {
        id: "Dr. Henry Jones Jr. & Ancient Relics",
        en: "Dr. Henry Jones Jr. & Ancient Relics"
      },
      overview: {
        id: "Petualangan klasik arkeolog pemberani Dr. Indiana Jones memburu artefak mistis dari tangan Nazi dan agen Soviet—dengan urutan unik di mana Temple of Doom berlatar setahun sebelum Raiders of the Lost Ark.",
        en: "Classic globetrotting adventures of archaeologist Dr. Indiana Jones racing Nazis and Soviet agents for mythical relics—featuring Temple of Doom set one year prior to Raiders of the Lost Ark."
      },
      movies: [
        {
          id: "ij-2",
          title: "Indiana Jones and the Temple of Doom",
          releaseYear: 1984,
          rating: 7.5,
          chronologicalOrder: 1,
          releaseOrder: 2,
          timelineEra: "1935 • Pre-Raiders",
          runtimeTheatrical: 118,
          isMainSaga: true,
          trailerId: "WBdyRRn-24c",
          wikiSlug: "Indiana_Jones_and_the_Temple_of_Doom",
          synopsis: {
            id: "Berlatar tahun 1935 sebelum Raiders, Indiana Jones tiba di desa terpencil India dan menyelamatkan anak-anak yang diculik sekte pemuja batu Sankara.",
            en: "In 1935, Indiana Jones is tasked by desperate villagers to find a mystical stone and rescue their children from a Thuggee cult practicing dark magic."
          }
        },
        {
          id: "ij-1",
          title: "Indiana Jones and the Raiders of the Lost Ark",
          releaseYear: 1981,
          rating: 8.4,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "1936",
          runtimeTheatrical: 115,
          isMainSaga: true,
          trailerId: "XkkzKHCx154",
          wikiSlug: "Raiders_of_the_Lost_Ark",
          synopsis: {
            id: "Pada tahun 1936, pemerintah AS menugaskan arkeolog Indiana Jones menemukan Tabut Perjanjian suci sebelum jatuh ke tangan pasukan Adolf Hitler.",
            en: "In 1936, archaeologist and adventurer Indiana Jones is hired by the U.S. government to find the Ark of the Covenant before Adolf Hitler's Nazis can obtain its powers."
          }
        },
        {
          id: "ij-3",
          title: "Indiana Jones and the Last Crusade",
          releaseYear: 1989,
          rating: 8.2,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "1938",
          runtimeTheatrical: 127,
          isMainSaga: true,
          trailerId: "sagmdpkWUqc",
          wikiSlug: "Indiana_Jones_and_the_Last_Crusade",
          synopsis: {
            id: "Indiana Jones berangkat menyelamatkan ayahnya, Profesor Henry Jones Sr., yang diculik Nazi saat meneliti keberadaan Cawan Suci (Holy Grail).",
            en: "In 1938, after his father goes missing while pursuing the Holy Grail, Indiana Jones finds himself up against Adolf Hitler's Nazis again to stop them."
          }
        },
        {
          id: "ij-4",
          title: "Indiana Jones and the Kingdom of the Crystal Skull",
          releaseYear: 2008,
          rating: 6.2,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "1957 • Cold War",
          runtimeTheatrical: 122,
          isMainSaga: false,
          trailerId: "nMhfESAa4Tw",
          wikiSlug: "Indiana_Jones_and_the_Kingdom_of_the_Crystal_Skull",
          synopsis: {
            id: "Di puncak Perang Dingin tahun 1957, Indiana Jones berpacu dengan agen Soviet pimpinan Irina Spalko menemukan Tengkorak Kristal misterius di Peru.",
            en: "In 1957, archaeologist and adventurer Dr. Henry 'Indiana' Jones Jr. is called back into action and becomes entangled in a Soviet plot to uncover the secret behind crystal skulls."
          }
        },
        {
          id: "ij-5",
          title: "Indiana Jones and the Dial of Destiny",
          releaseYear: 2023,
          rating: 6.5,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "1969 • Space Race",
          runtimeTheatrical: 154,
          isMainSaga: true,
          trailerId: "eQfMbSe7F2g",
          wikiSlug: "Indiana_Jones_and_the_Dial_of_Destiny",
          synopsis: {
            id: "Menjelang masa pensiun pada tahun 1969, Indiana Jones bergabung dengan putri baptisnya Helena untuk mencegah mantan ilmuwan Nazi mengubah sejarah lewat Antikythera.",
            en: "Archaeologist Indiana Jones races against time to retrieve a legendary artifact that can change the course of history."
          }
        }
      ]
    },

    "evil-dead": {
      id: "evil-dead",
      hasExtendedEdition: false,
      yearSpan: "1981 – 2023",
      wikiSlug: "The_Evil_Dead",
      coverTitle: "EVIL DEAD UNIVERSE",
      coverSubtitle: {
        id: "Necronomicon, Ash vs Evil Dead & Rise",
        en: "Necronomicon, Ash vs Evil Dead & Rise"
      },
      overview: {
        id: "Horor kultus karya Sam Raimi tentang kitab terkutuk Necronomicon Ex-Mortis yang membangkitkan roh jahat Deadites—dari kabin hutan Ash Williams, serial Ash vs Evil Dead, hingga apartemen Los Angeles.",
        en: "Sam Raimi's cult horror universe unleashed by the Necronomicon Ex-Mortis—following Ash Williams from a remote Tennessee cabin through the canon Ash vs Evil Dead series and modern Deadite outbreaks."
      },
      movies: [
        {
          id: "ed-1",
          title: "The Evil Dead",
          releaseYear: 1981,
          rating: 7.4,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1981 • Cabin",
          runtimeTheatrical: 85,
          isMainSaga: true,
          trailerId: "NL6CDFn2i3I",
          wikiSlug: "The_Evil_Dead",
          synopsis: {
            id: "Lima mahasiswa berlibur di kabin terpencil Tennessee dan tanpa sengaja membangkitkan iblis pemakan jiwa setelah memutar rekaman bacaan kitab Necronomicon.",
            en: "Five friends travel to a cabin in the woods, where they unknowingly release flesh-possessing demons via the Book of the Dead."
          }
        },
        {
          id: "ed-2",
          title: "Evil Dead II",
          releaseYear: 1987,
          rating: 7.7,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1987 • Chainsaw",
          runtimeTheatrical: 84,
          isMainSaga: true,
          trailerId: "66G6_2w1L40",
          wikiSlug: "Evil_Dead_II",
          synopsis: {
            id: "Ash Williams menjadi satu-satunya penyintas di kabin berhantu, memasang gergaji mesin di tangannya untuk melawan serangan Deadites sepanjang malam.",
            en: "The lone survivor of an onslaught of flesh-possessing spirits holes up in a cabin with a group of strangers while the demons continue their attack."
          }
        },
        {
          id: "ed-3",
          title: "Army of Darkness",
          releaseYear: 1992,
          rating: 7.4,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "1300 A.D.",
          runtimeTheatrical: 81,
          isMainSaga: true,
          trailerId: "UD-Th-629_s",
          wikiSlug: "Army_of_Darkness",
          synopsis: {
            id: "Tersedot portal waktu ke Inggris abad ke-14, Ash Williams harus memimpin pasukan kerajaan melawan tentara tengkorak demi pulang ke masanya.",
            en: "A sardonic hardware store clerk is accidentally transported to 1300 A.D., where he must retrieve the Necronomicon and battle an army of the dead."
          }
        },
        {
          id: "ed-series",
          mediaType: "series",
          title: "Ash vs Evil Dead (Season 1–3)",
          releaseYear: 2015,
          rating: 8.4,
          chronologicalOrder: 4,
          releaseOrder: 5,
          timelineEra: "30 Years Later • Series",
          runtimeTheatrical: 900,
          isMainSaga: true,
          trailerId: "-Yq3jeOmxSk",
          wikiSlug: "Ash_vs_Evil_Dead",
          synopsis: {
            id: "Tiga puluh tahun setelah Army of Darkness, Ash Williams yang menua terpaksa kembali mengangkat gergaji mesin dan senapan laras gandanya melawan wabah Deadites.",
            en: "Ash has spent the last thirty years avoiding responsibility, maturity, and the terrors of the Evil Dead until a Deadite plague threatens to destroy all of mankind."
          }
        },
        {
          id: "ed-2013",
          title: "Evil Dead (2013)",
          releaseYear: 2013,
          rating: 6.5,
          chronologicalOrder: 5,
          releaseOrder: 4,
          timelineEra: "2013 • Book II",
          runtimeTheatrical: 91,
          isMainSaga: false,
          trailerId: "FKfdkpHcHDQ",
          wikiSlug: "Evil_Dead_(2013_film)",
          synopsis: {
            id: "Lima sahabat menginap di kabin hutan untuk membantu Mia pulih dari kecanduan, namun membangunkan iblis ganas dari jilid lain kitab Necronomicon.",
            en: "Five friends head to a remote cabin, where the discovery of a Book of the Dead leads them to unwittingly summon up demons living in the nearby woods."
          }
        },
        {
          id: "ed-rise",
          title: "Evil Dead Rise",
          releaseYear: 2023,
          rating: 6.5,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "2023 • High-Rise",
          runtimeTheatrical: 96,
          isMainSaga: true,
          trailerId: "smTK_AeAPHs",
          wikiSlug: "Evil_Dead_Rise",
          synopsis: {
            id: "Teror Deadites berpindah dari hutan ke gedung apartemen tua di Los Angeles ketika dua saudari menemukan kitab terkutuk di ruang bawah tanah pasca-gempa.",
            en: "A twisted tale of two estranged sisters whose reunion is cut short by the rise of flesh-possessing demons, thrusting them into a primal battle for survival."
          }
        }
      ]
    },

    "quiet-place": {
      id: "quiet-place",
      hasExtendedEdition: false,
      yearSpan: "2018 – 2024",
      wikiSlug: "A_Quiet_Place",
      coverTitle: "A QUIET PLACE SAGA",
      coverSubtitle: {
        id: "Day One & The Abbott Family",
        en: "Day One & The Abbott Family"
      },
      overview: {
        id: "Thriller pasca-apokaliptik penuh ketegangan tentang invasi makhluk asing buta dengan pendengaran ultra-sensitif—memaksa umat manusia bertahan hidup dalam keheningan mutlak.",
        en: "A nerve-shredding post-apocalyptic thriller saga following humanity's silent struggle to survive against blind extraterrestrial predators that hunt entirely by sound."
      },
      movies: [
        {
          id: "qp-day1",
          title: "A Quiet Place: Day One",
          releaseYear: 2024,
          rating: 6.3,
          chronologicalOrder: 1,
          releaseOrder: 3,
          timelineEra: "Day 1 • New York",
          runtimeTheatrical: 99,
          isMainSaga: true,
          trailerId: "YPY7J-flzE8",
          wikiSlug: "A_Quiet_Place:_Day_One",
          synopsis: {
            id: "Kisah hari pertama jatuhnya meteorit alien di kota metropolitan bising New York City, mengikuti perjuangan Sam dan kucingnya mencari jalan keluar.",
            en: "A young woman named Sam finds herself trapped in New York City during the early stages of an invasion by alien creatures with ultra-sensitive hearing."
          }
        },
        {
          id: "qp-1",
          title: "A Quiet Place",
          releaseYear: 2018,
          rating: 7.5,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "Day 472 • Farm",
          runtimeTheatrical: 90,
          isMainSaga: true,
          trailerId: "WR7cc5t7tv8",
          wikiSlug: "A_Quiet_Place",
          synopsis: {
            id: "Lebih dari setahun setelah invasi, keluarga Abbott berkomunikasi menggunakan bahasa isyarat di pertanian terpencil sambil bersiap menyambut kelahiran bayi.",
            en: "A family struggles for survival in a world where most humans have been killed by blind but noise-sensitive creatures."
          }
        },
        {
          id: "qp-2",
          title: "A Quiet Place Part II",
          releaseYear: 2020,
          rating: 7.2,
          chronologicalOrder: 3,
          releaseOrder: 2,
          timelineEra: "Day 474 • Beyond",
          runtimeTheatrical: 97,
          isMainSaga: true,
          trailerId: "BpdDN9d9Jio",
          wikiSlug: "A_Quiet_Place_Part_II",
          synopsis: {
            id: "Terpaksa meninggalkan rumah mereka, Evelyn Abbott dan anak-anaknya melangkah ke dunia luar dan menemukan bahaya baru di balik keheningan.",
            en: "Following the events at home, the Abbott family now face the terrors of the outside world as they fight for survival in silence."
          }
        }
      ]
    },

    "toy-story": {
      id: "toy-story",
      hasExtendedEdition: false,
      yearSpan: "1995 – 2022",
      wikiSlug: "Toy_Story",
      coverTitle: "TOY STORY SAGA",
      coverSubtitle: {
        id: "Woody, Buzz Lightyear & Pixar Classic",
        en: "Woody, Buzz Lightyear & Pixar Classic"
      },
      overview: {
        id: "Waralaba animasi legendaris Pixar tentang kehidupan rahasia mainan milik Andy—diawali oleh film fiksi ilmiah Lightyear yang menginspirasi mainan Buzz Lightyear favorit Andy.",
        en: "Pixar's landmark animated saga exploring the secret lives and devotion of Andy's toys—preceded in-universe by Lightyear, the sci-fi adventure that inspired the Buzz Lightyear action figure."
      },
      movies: [
        {
          id: "ts-lightyear",
          title: "Lightyear",
          releaseYear: 2022,
          rating: 6.1,
          chronologicalOrder: 1,
          releaseOrder: 5,
          timelineEra: "In-Universe Movie",
          runtimeTheatrical: 105,
          isMainSaga: false,
          trailerId: "BwZs3H_UN3k",
          wikiSlug: "Lightyear_(film)",
          synopsis: {
            id: "Film fiksi ilmiah di dalam semesta Toy Story yang ditonton Andy pada tahun 1995, mengisahkan petualangan Space Ranger Buzz Lightyear terdampar di planet asing.",
            en: "While spending years attempting to return home, marooned Space Ranger Buzz Lightyear encounters an army of ruthless robots commanded by Zurg."
          }
        },
        {
          id: "ts-1",
          title: "Toy Story",
          releaseYear: 1995,
          rating: 8.3,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "Andy's Room",
          runtimeTheatrical: 81,
          isMainSaga: true,
          trailerId: "v-PjgYDrg70",
          wikiSlug: "Toy_Story",
          synopsis: {
            id: "Koboi mainan Woody merasa posisinya sebagai mainan favorit Andy terancam ketika figur astronot canggih Buzz Lightyear hadir di pesta ulang tahun.",
            en: "A cowboy doll is profoundly threatened and jealous when a new spaceman action figure supplants him as top toy in a boy's bedroom."
          }
        },
        {
          id: "ts-2",
          title: "Toy Story 2",
          releaseYear: 1999,
          rating: 7.9,
          chronologicalOrder: 3,
          releaseOrder: 2,
          timelineEra: "Al's Toy Barn",
          runtimeTheatrical: 92,
          isMainSaga: true,
          trailerId: "xNWSGRD5CzU",
          wikiSlug: "Toy_Story_2",
          synopsis: {
            id: "Ketika Woody dicuri kolektor mainan serakah untuk dijual ke museum di Jepang, Buzz dan teman-teman mainan lainnya menggelar misi penyelamatan.",
            en: "When Woody is stolen by a toy collector, Buzz and his friends set out on a rescue mission to save Woody before he becomes a museum property."
          }
        },
        {
          id: "ts-3",
          title: "Toy Story 3",
          releaseYear: 2010,
          rating: 8.3,
          chronologicalOrder: 4,
          releaseOrder: 3,
          timelineEra: "Sunnyside Daycare",
          runtimeTheatrical: 103,
          isMainSaga: true,
          trailerId: "JcpWXaA2qeg",
          wikiSlug: "Toy_Story_3",
          synopsis: {
            id: "Menjelang keberangkatan Andy ke perguruan tinggi, Woody, Buzz, dan kawan-kawan secara keliru disumbangkan ke tempat penitipan anak Sunnyside.",
            en: "The toys are mistakenly delivered to a day-care center instead of the attic right before Andy leaves for college, and it's up to Woody to convince the other toys."
          }
        },
        {
          id: "ts-4",
          title: "Toy Story 4",
          releaseYear: 2019,
          rating: 7.7,
          chronologicalOrder: 5,
          releaseOrder: 4,
          timelineEra: "Road Trip",
          runtimeTheatrical: 100,
          isMainSaga: true,
          trailerId: "wmiIUN-7qhE",
          wikiSlug: "Toy_Story_4",
          synopsis: {
            id: "Dalam perjalanan liburan keluarga Bonnie, Woody bertemu kembali dengan sahabat lamanya Bo Peep dan menemukan arti baru kebebasan di luar kamar anak.",
            en: "When a new toy called Forky joins Woody and the gang, a road trip alongside old and new friends reveals how big the world can be for a toy."
          }
        }
      ]
    },

    "kung-fu-panda": {
      id: "kung-fu-panda",
      hasExtendedEdition: false,
      yearSpan: "2008 – 2024",
      wikiSlug: "Kung_Fu_Panda",
      coverTitle: "KUNG FU PANDA SAGA",
      coverSubtitle: {
        id: "Po, Furious Five & Valley of Peace",
        en: "Po, Furious Five & Valley of Peace"
      },
      overview: {
        id: "Petualangan animasi aksi-komedi DreamWorks mengikuti perjalanan panda pencinta mi bernama Po yang secara tak terduga terpilih menjadi Dragon Warrior pelindung Lembah Kedamaian.",
        en: "DreamWorks' beloved martial-arts animated saga following noodle-loving panda Po's unlikely destiny as the Dragon Warrior defending the Valley of Peace."
      },
      movies: [
        {
          id: "kfp-1",
          title: "Kung Fu Panda",
          releaseYear: 2008,
          rating: 7.6,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Dragon Warrior",
          runtimeTheatrical: 92,
          isMainSaga: true,
          trailerId: "PXi3Mv6KMzY",
          wikiSlug: "Kung_Fu_Panda",
          synopsis: {
            id: "Po yang canggung terpilih sebagai Dragon Warrior oleh Master Oogway dan harus berlatih keras di bawah Master Shifu demi menghentikan macan tutul kejam Tai Lung.",
            en: "To everyone's surprise, including his own, Po, an overweight, clumsy panda, is chosen as protector of the Valley of Peace."
          }
        },
        {
          id: "kfp-2",
          title: "Kung Fu Panda 2",
          releaseYear: 2011,
          rating: 7.3,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Gongmen City",
          runtimeTheatrical: 91,
          isMainSaga: true,
          trailerId: "FQ63rqSRrEI",
          wikiSlug: "Kung_Fu_Panda_2",
          synopsis: {
            id: "Po dan Furious Five berangkat ke Gongmen City untuk menghentikan Lord Shen sekaligus menyingkap rahasia kelam masa kecil Po.",
            en: "Po and his friends fight to stop a peacock villain from conquering China with a deadly new weapon, but first the Dragon Warrior must come to terms with his past."
          }
        },
        {
          id: "kfp-3",
          title: "Kung Fu Panda 3",
          releaseYear: 2016,
          rating: 7.1,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Panda Village",
          runtimeTheatrical: 95,
          isMainSaga: true,
          trailerId: "10r9ozshGVE",
          wikiSlug: "Kung_Fu_Panda_3",
          synopsis: {
            id: "Dipertemukan kembali dengan ayah kandungnya, Po melatih seluruh desa panda rahasia untuk menghadapi roh jahat Kai yang mencuri Chi para master kung fu.",
            en: "Continuing his legendary adventures of awesomeness, Po must face two hugely epic, but different threats: one supernatural and the other a little closer to home."
          }
        },
        {
          id: "kfp-4",
          title: "Kung Fu Panda 4",
          releaseYear: 2024,
          rating: 6.3,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Spiritual Leader",
          runtimeTheatrical: 94,
          isMainSaga: true,
          trailerId: "_inKs4eeHiI",
          wikiSlug: "Kung_Fu_Panda_4",
          synopsis: {
            id: "Diminta menjadi Pemimpin Spiritual Lembah Kedamaian, Po bekerja sama dengan rubah cerdik Zhen menghentikan penyihir pengubah wujud The Chameleon.",
            en: "After Po is tapped to become the Spiritual Leader of the Valley of Peace, he needs to find and train a new Dragon Warrior while a wicked sorceress plans to re-summon past villains."
          }
        }
      ]
    },

    httyd: {
      id: "httyd",
      hasExtendedEdition: false,
      yearSpan: "2010 – 2019",
      wikiSlug: "How_to_Train_Your_Dragon_(film)",
      coverTitle: "HOW TO TRAIN YOUR DRAGON",
      coverSubtitle: {
        id: "Hiccup, Toothless & Isle of Berk",
        en: "Hiccup, Toothless & Isle of Berk"
      },
      overview: {
        id: "Trilogi fantasi animasi DreamWorks yang mengharukan tentang persahabatan remaja Viking Hiccup dan naga langka Night Fury bernama Toothless yang menyatukan manusia dan naga di Pulau Berk.",
        en: "DreamWorks' soaring animated fantasy trilogy chronicling the lifelong bond between young Viking Hiccup and the Night Fury dragon Toothless on the Isle of Berk."
      },
      movies: [
        {
          id: "ht-1",
          title: "How to Train Your Dragon",
          releaseYear: 2010,
          rating: 8.1,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Isle of Berk",
          runtimeTheatrical: 98,
          isMainSaga: true,
          trailerId: "oKiYuIsPxYk",
          wikiSlug: "How_to_Train_Your_Dragon_(film)",
          synopsis: {
            id: "Remaja Viking Hiccup menjalin persahabatan rahasia dengan naga Night Fury terluka yang ia beri nama Toothless, mengubah tradisi sukunya selamanya.",
            en: "A hapless young Viking who aspires to hunt dragons becomes the unlikely friend of a young dragon himself, and learns there may be more to the creatures than he assumed."
          }
        },
        {
          id: "ht-2",
          title: "How to Train Your Dragon 2",
          releaseYear: 2014,
          rating: 7.8,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "5 Years Later",
          runtimeTheatrical: 102,
          isMainSaga: true,
          trailerId: "Z9a4PvzlqoQ",
          wikiSlug: "How_to_Train_Your_Dragon_2",
          synopsis: {
            id: "Lima tahun kemudian, Hiccup dan Toothless menemukan gua es rahasia ratusan naga liar dan harus melindungi Berk dari penakluk kejam Drago Bludvist.",
            en: "When Hiccup and Toothless discover an ice cave that is home to hundreds of new wild dragons and the mysterious Dragon Rider, the two friends find themselves at the center of a battle."
          }
        },
        {
          id: "ht-3",
          title: "How to Train Your Dragon: The Hidden World",
          releaseYear: 2019,
          rating: 7.4,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Hidden World",
          runtimeTheatrical: 104,
          isMainSaga: true,
          trailerId: "SkcucKDrbOI",
          wikiSlug: "How_to_Train_Your_Dragon:_The_Hidden_World",
          synopsis: {
            id: "Saat pemburu naga Grimmel mengincar Toothless, Hiccup memimpin rakyat dan naganya mencari dunia tersembunyi tempat para naga dapat hidup damai.",
            en: "When Hiccup discovers Toothless isn't the only Night Fury, he must seek The Hidden World, a secret Dragon Utopia before a hired tyrant named Grimmel finds it first."
          }
        }
      ]
    },

    "demon-slayer": {
      id: "demon-slayer",
      hasExtendedEdition: false,
      yearSpan: "2019 – 2025",
      wikiSlug: "Demon_Slayer:_Kimetsu_no_Yaiba_–_The_Movie:_Mugen_Train",
      coverTitle: "DEMON SLAYER: KIMETSU NO YAIBA",
      coverSubtitle: {
        id: "Tanjiro Kamado, Hashira & Infinity Castle",
        en: "Tanjiro Kamado, Hashira & Infinity Castle"
      },
      overview: {
        id: "Anime aksi-fantasi gelap berlatar era Taisho Jepang tentang Tanjiro Kamado yang bergabung dengan Korps Pembasmi Iblis demi menyembuhkan adiknya Nezuko dan mengalahkan raja iblis Muzan Kibutsuji.",
        en: "Dark fantasy anime set in Taisho-era Japan following Tanjiro Kamado's journey in the Demon Slayer Corps to cure his sister Nezuko and defeat Demon King Muzan Kibutsuji."
      },
      movies: [
        {
          id: "ds-s1",
          mediaType: "series",
          title: "Demon Slayer: Kimetsu no Yaiba (Season 1)",
          releaseYear: 2019,
          rating: 8.6,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Unwavering Resolve • TV",
          runtimeTheatrical: 620,
          isMainSaga: true,
          trailerId: "VQGCKyvzIM4",
          wikiSlug: "Demon_Slayer:_Kimetsu_no_Yaiba",
          synopsis: {
            id: "Setelah keluarganya dibantai iblis dan adiknya Nezuko berubah menjadi iblis, Tanjiro berlatih teknik pernapasan air untuk bergabung dengan Korps Pembasmi Iblis.",
            en: "After his family is slaughtered by demons and his sister Nezuko is turned into one, Tanjiro trains to become a Demon Slayer."
          }
        },
        {
          id: "ds-mugen",
          title: "Demon Slayer: Mugen Train (The Movie)",
          releaseYear: 2020,
          rating: 8.2,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Mugen Train Arc",
          runtimeTheatrical: 117,
          isMainSaga: true,
          trailerId: "ATJYac_dORw",
          wikiSlug: "Demon_Slayer:_Kimetsu_no_Yaiba_–_The_Movie:_Mugen_Train",
          synopsis: {
            id: "Tanjiro, Nezuko, Zenitsu, dan Inosuke bergabung dengan Flame Hashira Kyojuro Rengoku menyelidiki hilangnya penumpang secara misterius di kereta Mugen.",
            en: "Tanjiro and his comrades embark on a new mission aboard the Mugen Train alongside Flame Hashira Kyojuro Rengoku."
          }
        },
        {
          id: "ds-s2",
          mediaType: "series",
          title: "Entertainment District Arc (Season 2)",
          releaseYear: 2021,
          rating: 8.7,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Yoshiwara • TV Series",
          runtimeTheatrical: 280,
          isMainSaga: true,
          trailerId: "Qwvz0_5_E3Q",
          wikiSlug: "Demon_Slayer:_Kimetsu_no_Yaiba_season_2",
          synopsis: {
            id: "Bersama Sound Hashira Tengen Uzui, Tanjiro menyusup ke distrik hiburan Yoshiwara untuk memburu iblis bulan atas Daki dan Gyutaro.",
            en: "Sound Hashira Tengen Uzui recruits Tanjiro, Zenitsu, and Inosuke for an undercover mission in Yoshiwara."
          }
        },
        {
          id: "ds-s3",
          mediaType: "series",
          title: "Swordsmith Village Arc (Season 3)",
          releaseYear: 2023,
          rating: 8.3,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Swordsmith Village • TV",
          runtimeTheatrical: 295,
          isMainSaga: true,
          trailerId: "a9tq0aS5Zu8",
          wikiSlug: "Demon_Slayer:_Kimetsu_no_Yaiba_season_3",
          synopsis: {
            id: "Tanjiro mengunjungi desa rahasia penempa pedang Nichirin dan bertarung bersama Mist Hashira Muichiro serta Love Hashira Mitsuri.",
            en: "Tanjiro travels to the hidden Swordsmith Village where he fights alongside Mist Hashira Muichiro and Love Hashira Mitsuri."
          }
        },
        {
          id: "ds-s4",
          mediaType: "series",
          title: "Hashira Training Arc (Season 4)",
          releaseYear: 2024,
          rating: 8.2,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Hashira Training • TV",
          runtimeTheatrical: 210,
          isMainSaga: true,
          trailerId: "7w5VfIGq5f0",
          wikiSlug: "Demon_Slayer:_Kimetsu_no_Yaiba_season_4",
          synopsis: {
            id: "Seluruh anggota Korps Pembasmi Iblis menjalani pelatihan intensif di bawah para Hashira menjelang perang terakhir melawan Muzan Kibutsuji.",
            en: "The Demon Slayer Corps undergoes rigorous training led by the Hashira in preparation for the final battle against Muzan."
          }
        },
        {
          id: "ds-castle",
          title: "Demon Slayer: Infinity Castle",
          releaseYear: 2025,
          rating: 8.8,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "Final Battle • Film",
          runtimeTheatrical: 145,
          isMainSaga: true,
          trailerId: "x7uLutVRBfI",
          wikiSlug: "Demon_Slayer:_Kimetsu_no_Yaiba_–_The_Movie:_Infinity_Castle",
          synopsis: {
            id: "Para Hashira dan Tanjiro terjatuh ke dalam benteng dimensi tak terbatas milik Muzan untuk menghadapi sisa Upper Rank Demons.",
            en: "The Hashira and Tanjiro plunge into Muzan's shifting Infinity Castle for the ultimate showdown against the Upper Rank demons."
          }
        }
      ]
    },

    "attack-on-titan": {
      id: "attack-on-titan",
      hasExtendedEdition: false,
      yearSpan: "2013 – 2023",
      wikiSlug: "Attack_on_Titan_(TV_series)",
      coverTitle: "ATTACK ON TITAN SAGA",
      coverSubtitle: {
        id: "Shingeki no Kyojin • Survey Corps",
        en: "Shingeki no Kyojin • Survey Corps"
      },
      overview: {
        id: "Kisah distopia kelam tentang umat manusia yang berlindung di balik tiga tembok raksasa dari ancaman para Titan pemakan manusia, mengikuti Eren Yeager menyingkap sejarah kelam dunia luar.",
        en: "Dark dystopian saga of humanity surviving behind massive walls against man-eating Titans, following Eren Yeager as he uncovers the truth beyond the sea."
      },
      movies: [
        {
          id: "aot-s1",
          mediaType: "series",
          title: "Attack on Titan: Season 1",
          releaseYear: 2013,
          rating: 9.0,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Fall of Shiganshina • TV",
          runtimeTheatrical: 600,
          isMainSaga: true,
          trailerId: "MGRm4IzK1SQ",
          wikiSlug: "Attack_on_Titan_season_1",
          synopsis: {
            id: "Setelah Colossal Titan menjebol Tembok Maria, Eren Yeager, Mikasa, dan Armin bergabung dengan Pasukan Pengintai untuk membasmi para Titan.",
            en: "After the Colossal Titan breaches Wall Maria, Eren Yeager, Mikasa, and Armin join the Scout Regiment to fight back."
          }
        },
        {
          id: "aot-s2",
          mediaType: "series",
          title: "Attack on Titan: Season 2",
          releaseYear: 2017,
          rating: 8.9,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Clash of the Titans • TV",
          runtimeTheatrical: 290,
          isMainSaga: true,
          trailerId: "zLaVP8IhIuc",
          wikiSlug: "Attack_on_Titan_season_2",
          synopsis: {
            id: "Pasukan Pengintai menghadapi kemunculan Beast Titan dan pengkhianatan mengejutkan dari rekan seperjuangan mereka sendiri.",
            en: "The Scout Regiment confronts the mysterious Beast Titan while uncovering shocking betrayals within their own ranks."
          }
        },
        {
          id: "aot-s3",
          mediaType: "series",
          title: "Attack on Titan: Season 3",
          releaseYear: 2018,
          rating: 9.2,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Return to Shiganshina • TV",
          runtimeTheatrical: 530,
          isMainSaga: true,
          trailerId: "E7WytOUazHk",
          wikiSlug: "Attack_on_Titan_season_3",
          synopsis: {
            id: "Kudeta politik di dalam tembok dan ekspedisi berdarah merebut kembali Shiganshina mengungkap rahasia ruang bawah tanah ayah Eren.",
            en: "Political upheaval inside the walls and a desperate mission to retake Shiganshina reveal the truth hidden in Grisha Yeager's basement."
          }
        },
        {
          id: "aot-s4",
          mediaType: "series",
          title: "Attack on Titan: The Final Season (Part 1–2)",
          releaseYear: 2020,
          rating: 9.1,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Marley & Rumbling • TV",
          runtimeTheatrical: 670,
          isMainSaga: true,
          trailerId: "SlNpRThS9t8",
          wikiSlug: "Attack_on_Titan_season_4",
          synopsis: {
            id: "Perang lintas lautan antara Pulau Paradis dan bangsa Marley memuncak ketika Eren mengaktifkan kekuatan Founding Titan dan Rumbling.",
            en: "War erupts across the sea between Paradis Island and Marley as Eren unleashes the power of the Founding Titan."
          }
        },
        {
          id: "aot-end",
          title: "Attack on Titan: The Final Chapters (Specials 1 & 2)",
          releaseYear: 2023,
          rating: 9.3,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Battle of Heaven & Earth",
          runtimeTheatrical: 146,
          isMainSaga: true,
          trailerId: "E7WytOUazHk",
          wikiSlug: "Attack_on_Titan_(TV_series)",
          synopsis: {
            id: "Aliansi mantan musuh berpacu melawan waktu menghentikan barisan jutaan Wall Titans demi menyelamatkan sisa umat manusia.",
            en: "An alliance of former enemies races to stop the marching Wall Titans and confront Eren in the series finale."
          }
        }
      ]
    },

    evangelion: {
      id: "evangelion",
      hasExtendedEdition: false,
      yearSpan: "1995 – 2021",
      wikiSlug: "Neon_Genesis_Evangelion",
      coverTitle: "EVANGELION SAGA",
      coverSubtitle: {
        id: "Neon Genesis & Rebuild of Evangelion",
        en: "Neon Genesis & Rebuild of Evangelion"
      },
      overview: {
        id: "Mahakarya mecha psikologis karya Hideaki Anno tentang remaja Shinji Ikari yang mengemudikan bio-mesin Evangelion Unit-01 untuk melindungi Tokyo-3 dari makhluk misterius Angels.",
        en: "Hideaki Anno's landmark psychological mecha saga following Shinji Ikari piloting Evangelion Unit-01 to defend Tokyo-3 from mysterious beings known as Angels."
      },
      movies: [
        {
          id: "eva-tv",
          mediaType: "series",
          title: "Neon Genesis Evangelion (TV Series)",
          releaseYear: 1995,
          rating: 8.5,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "2015 • Original TV",
          runtimeTheatrical: 624,
          isMainSaga: true,
          trailerId: "13nSiswxrY4",
          wikiSlug: "Neon_Genesis_Evangelion",
          synopsis: {
            id: "Lima belas tahun setelah bencana Second Impact, Shinji Ikari dipanggil ayahnya ke organisasi NERV untuk mengendarai robot raksasa EVA-01.",
            en: "Fifteen years after the Second Impact, teenager Shinji Ikari is summoned by his estranged father to pilot Evangelion Unit-01."
          }
        },
        {
          id: "eva-eoe",
          title: "The End of Evangelion",
          releaseYear: 1997,
          rating: 8.8,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Human Instrumentality",
          runtimeTheatrical: 87,
          isMainSaga: true,
          trailerId: "IQrXRBh94IA",
          wikiSlug: "The_End_of_Evangelion",
          synopsis: {
            id: "Penutup sinematik seri klasik saat organisasi SEELE menyerbu markas NERV dan memicu Proyek Instrumentalisasi Manusia.",
            en: "The apocalyptic theatrical finale to the original series as SEELE launches an all-out assault on NERV headquarters."
          }
        },
        {
          id: "eva-1",
          title: "Evangelion: 1.0 You Are (Not) Alone",
          releaseYear: 2007,
          rating: 7.6,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Rebuild I",
          runtimeTheatrical: 98,
          isMainSaga: false,
          trailerId: "2V8k3m9N4P1",
          wikiSlug: "Evangelion:_1.0_You_Are_(Not)_Alone",
          synopsis: {
            id: "Babak pembuka tetralogi Rebuild yang menceritakan ulang kedatangan Shinji di Tokyo-3 dan pertemuannya dengan Rei Ayanami.",
            en: "The first chapter of the Rebuild tetralogy retelling Shinji's arrival in Tokyo-3 and his bond with pilot Rei Ayanami."
          }
        },
        {
          id: "eva-2",
          title: "Evangelion: 2.0 You Can (Not) Advance",
          releaseYear: 2009,
          rating: 8.3,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Rebuild II",
          runtimeTheatrical: 112,
          isMainSaga: false,
          trailerId: "5K8v2N9m4L1",
          wikiSlug: "Evangelion:_2.0_You_Can_(Not)_Advance",
          synopsis: {
            id: "Kehadiran pilot baru Asuka Langley dan Mari membawa arah cerita Rebuild menyimpang jauh dari seri aslinya.",
            en: "New pilots Asuka and Mari join the battle as events diverge dramatically from the original timeline."
          }
        },
        {
          id: "eva-3",
          title: "Evangelion: 3.0 You Can (Not) Redo",
          releaseYear: 2012,
          rating: 6.9,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Rebuild III • +14 Yrs",
          runtimeTheatrical: 96,
          isMainSaga: false,
          trailerId: "8J3k7L2m9N4",
          wikiSlug: "Evangelion:_3.0_You_Can_(Not)_Redo",
          synopsis: {
            id: "Terbangun empat belas tahun kemudian di dunia yang hancur akibat Near Third Impact, Shinji mendapati mantan rekannya kini memusuhinya.",
            en: "Awakening fourteen years later in a devastated world, Shinji finds his former allies now view him as a threat."
          }
        },
        {
          id: "eva-4",
          title: "Evangelion: 3.0+1.0 Thrice Upon a Time",
          releaseYear: 2021,
          rating: 8.0,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "Rebuild Finale",
          runtimeTheatrical: 155,
          isMainSaga: true,
          trailerId: "GZfuWMDEJpw",
          wikiSlug: "Evangelion:_3.0+1.0_Thrice_Upon_a_Time",
          synopsis: {
            id: "Shinji menemukan harapan baru di Desa-3 sebelum menghadapi ayahnya, Gendo Ikari, dalam konfrontasi terakhir untuk mengakhiri siklus Evangelion.",
            en: "Shinji finds peace in Village-3 before confronting his father Gendo in a final battle to rewrite the fate of Evangelion."
          }
        }
      ]
    },

    "rurouni-kenshin": {
      id: "rurouni-kenshin",
      hasExtendedEdition: false,
      yearSpan: "2012 – 2021",
      wikiSlug: "Rurouni_Kenshin_(film)",
      coverTitle: "RUROUNI KENSHIN SAGA",
      coverSubtitle: {
        id: "Himura Kenshin • Samurai X Live-Action",
        en: "Himura Kenshin • Samurai X Live-Action"
      },
      overview: {
        id: "Pentalogi aksi samurai terbaik Jepang yang mengisahkan mantan pembunuh legendaris Hitokiri Battousai yang bersumpah tak lagi membunuh pada era Meiji.",
        en: "Japan's acclaimed five-part live-action samurai epic following former assassin Hitokiri Battousai's vow never to kill again in the Meiji era."
      },
      movies: [
        {
          id: "rk-beg",
          title: "Rurouni Kenshin: The Beginning",
          releaseYear: 2021,
          rating: 7.4,
          chronologicalOrder: 1,
          releaseOrder: 5,
          timelineEra: "Bakumatsu • Pre-Meiji",
          runtimeTheatrical: 137,
          isMainSaga: true,
          trailerId: "706322274",
          wikiSlug: "Rurouni_Kenshin:_The_Beginning",
          synopsis: {
            id: "Prekuel masa lalu Kenshin sebagai Hitokiri Battousai di akhir era Tokugawa dan kisah cintanya dengan Tomoe Yukishiro yang meninggalkan bekas luka silang.",
            en: "Set during the fall of the Tokugawa shogunate, revealing Kenshin's past as Hitokiri Battousai and his tragic love for Tomoe."
          }
        },
        {
          id: "rk-1",
          title: "Rurouni Kenshin",
          releaseYear: 2012,
          rating: 7.4,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "Meiji Year 11",
          runtimeTheatrical: 134,
          isMainSaga: true,
          trailerId: "lc_J2664680",
          wikiSlug: "Rurouni_Kenshin_(film)",
          synopsis: {
            id: "Pendekar pengembara berpedang terbalik Himura Kenshin melindungi dojo milik Kaoru Kamiya dari sindikat pedagang opium kejam.",
            en: "Wandering swordsman Himura Kenshin protects Kaoru Kamiya's dojo from a ruthless opium syndicate in Meiji-era Tokyo."
          }
        },
        {
          id: "rk-2",
          title: "Rurouni Kenshin: Kyoto Inferno",
          releaseYear: 2014,
          rating: 7.6,
          chronologicalOrder: 3,
          releaseOrder: 2,
          timelineEra: "Kyoto Arc I",
          runtimeTheatrical: 139,
          isMainSaga: true,
          trailerId: "84vS40mK9J2",
          wikiSlug: "Rurouni_Kenshin:_Kyoto_Inferno",
          synopsis: {
            id: "Kenshin berangkat ke Kyoto untuk menghentikan Makoto Shishio yang berencana membakar ibu kota dan menggulingkan pemerintah Meiji.",
            en: "Kenshin travels to Kyoto to stop Makoto Shishio from plotting a fiery coup against the Meiji government."
          }
        },
        {
          id: "rk-3",
          title: "Rurouni Kenshin: The Legend Ends",
          releaseYear: 2014,
          rating: 7.6,
          chronologicalOrder: 4,
          releaseOrder: 3,
          timelineEra: "Kyoto Arc II",
          runtimeTheatrical: 135,
          isMainSaga: true,
          trailerId: "o2hQ9f8K1M3",
          wikiSlug: "Rurouni_Kenshin:_The_Legend_Ends",
          synopsis: {
            id: "Setelah mempelajari jurus pamungkas Hiten Mitsurugi-ryu dari gurunya, Kenshin menghadapi Shishio di atas kapal perang besi.",
            en: "After mastering the ultimate technique of Hiten Mitsurugi-ryu, Kenshin confronts Shishio aboard an ironclad warship."
          }
        },
        {
          id: "rk-4",
          title: "Rurouni Kenshin: The Final",
          releaseYear: 2021,
          rating: 7.4,
          chronologicalOrder: 5,
          releaseOrder: 4,
          timelineEra: "Jinchu Arc",
          runtimeTheatrical: 138,
          isMainSaga: true,
          trailerId: "K5t8J3m1N9P",
          wikiSlug: "Rurouni_Kenshin:_The_Final",
          synopsis: {
            id: "Adik Tomoe, Enishi Yukishiro, datang dari Shanghai menyerang Tokyo dan orang-orang terdekat Kenshin demi membalas dendam masa lalu.",
            en: "Enishi Yukishiro arrives from Shanghai to wage psychological and physical warfare against Kenshin and his loved ones."
          }
        }
      ]
    },

    "james-bond": {
      id: "james-bond",
      hasExtendedEdition: false,
      yearSpan: "2006 – 2021",
      wikiSlug: "Casino_Royale_(2006_film)",
      coverTitle: "JAMES BOND (DANIEL CRAIG)",
      coverSubtitle: {
        id: "007 Continuous Story Arc",
        en: "007 Continuous Story Arc"
      },
      overview: {
        id: "Pentalogi agen rahasia MI6 James Bond era Daniel Craig yang memiliki alur cerita berkesinambungan dari promosi status 007 hingga pengorbanan terakhirnya.",
        en: "Daniel Craig's five-film James Bond arc, the only 007 era telling a single continuous story from earning his licence to kill to his final mission."
      },
      movies: [
        {
          id: "jb-1",
          title: "Casino Royale",
          releaseYear: 2006,
          rating: 8.0,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "007 Promotion",
          runtimeTheatrical: 144,
          isMainSaga: true,
          trailerId: "36mnx8dBbGE",
          wikiSlug: "Casino_Royale_(2006_film)",
          synopsis: {
            id: "Baru meraih status agen 007, James Bond ditugaskan mengalahkan bankir teroris Le Chiffre dalam turnamen poker berisiko tinggi di Montenegro.",
            en: "After earning 00 status, James Bond sets out on his first mission to defeat private banker Le Chiffre in a high-stakes poker game."
          }
        },
        {
          id: "jb-2",
          title: "Quantum of Solace",
          releaseYear: 2008,
          rating: 6.5,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1 Hour Later",
          runtimeTheatrical: 106,
          isMainSaga: true,
          trailerId: "BBqYaFEWBxI",
          wikiSlug: "Quantum_of_Solace",
          synopsis: {
            id: "Melanjutkan langsung setelah Casino Royale, Bond memburu organisasi rahasia Quantum yang memeras Vesper Lynd.",
            en: "Picking up directly after Casino Royale, Bond uncovers the shadowy organization Quantum behind Vesper Lynd's betrayal."
          }
        },
        {
          id: "jb-3",
          title: "Skyfall",
          releaseYear: 2012,
          rating: 7.8,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "MI6 Under Siege",
          runtimeTheatrical: 143,
          isMainSaga: true,
          trailerId: "6kw1UVovByw",
          wikiSlug: "Skyfall",
          synopsis: {
            id: "Kesetiaan Bond kepada M diuji saat markas MI6 diserang oleh mantan agen siber berbahaya bernama Raoul Silva.",
            en: "Bond's loyalty to M is tested as her past comes back to haunt her and MI6 comes under attack from cyber-terrorist Silva."
          }
        },
        {
          id: "jb-4",
          title: "Spectre",
          releaseYear: 2015,
          rating: 6.8,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Blofeld Reveal",
          runtimeTheatrical: 148,
          isMainSaga: true,
          trailerId: "ujmoYyEyDP8",
          wikiSlug: "Spectre_(2015_film)",
          synopsis: {
            id: "Pesan rahasia dari masa lalu membawa Bond menyingkap sindikat kriminal global SPECTRE yang dipimpin Ernst Stavro Blofeld.",
            en: "A cryptic message from Bond's past sends him on a trail to uncover the sinister organization SPECTRE."
          }
        },
        {
          id: "jb-5",
          title: "No Time to Die",
          releaseYear: 2021,
          rating: 7.3,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Final Mission",
          runtimeTheatrical: 163,
          isMainSaga: true,
          trailerId: "BIhNsAtPbPI",
          wikiSlug: "No_Time_to_Die",
          synopsis: {
            id: "Masa pensiun Bond di Jamaika berakhir saat ia diminta menyelamatkan ilmuwan yang diculik penjahat bersenjata teknologi biologis Heracles.",
            en: "Bond leaves active service in Jamaica to rescue a kidnapped scientist, leading him onto the trail of a villain armed with dangerous new technology."
          }
        }
      ]
    },

    bourne: {
      id: "bourne",
      hasExtendedEdition: false,
      yearSpan: "2002 – 2016",
      wikiSlug: "The_Bourne_Identity_(2002_film)",
      coverTitle: "THE BOURNE SAGA",
      coverSubtitle: {
        id: "Jason Bourne & Treadstone Black Ops",
        en: "Jason Bourne & Treadstone Black Ops"
      },
      overview: {
        id: "Thriller spionase modern tentang agen operasi rahasia CIA yang kehilangan ingatan, Jason Bourne, saat membongkar program pembunuh bayaran Treadstone dan Blackbriar.",
        en: "Groundbreaking modern espionage thrillers following amnesiac CIA operative Jason Bourne as he uncovers the covert Treadstone and Blackbriar black-ops programs."
      },
      movies: [
        {
          id: "brn-1",
          title: "The Bourne Identity",
          releaseYear: 2002,
          rating: 7.8,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Treadstone",
          runtimeTheatrical: 119,
          isMainSaga: true,
          trailerId: "FpKaB5dvQ4g",
          wikiSlug: "The_Bourne_Identity_(2002_film)",
          synopsis: {
            id: "Ditemukan mengapung di Laut Mediterania tanpa ingatan namun memiliki kemampuan bela diri mematikan, seorang pria berusaha mengungkap identitasnya.",
            en: "A man is picked up by a fishing boat, bullet-riddled and suffering from amnesia, before racing to elude assassins and regain his memory."
          }
        },
        {
          id: "brn-2",
          title: "The Bourne Supremacy",
          releaseYear: 2004,
          rating: 7.7,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Goa & Berlin",
          runtimeTheatrical: 108,
          isMainSaga: true,
          trailerId: "Y-HqyyfBbRI",
          wikiSlug: "The_Bourne_Supremacy",
          synopsis: {
            id: "Ketika dijebak dalam operasi CIA yang gagal di Berlin, Jason Bourne kembali beraksi untuk memburu pembunuh bayaran Rusia Kirill.",
            en: "When Jason Bourne is framed for a CIA operation gone bungled, he is forced to resume his former life as a trained assassin to survive."
          }
        },
        {
          id: "brn-3",
          title: "The Bourne Ultimatum",
          releaseYear: 2007,
          rating: 8.0,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Blackbriar",
          runtimeTheatrical: 115,
          isMainSaga: true,
          trailerId: "ZT2ZxjUjSo0",
          wikiSlug: "The_Bourne_Ultimatum",
          synopsis: {
            id: "Bourne menghindari kejaran pejabat CIA sambil menelusuri asal-usul pelatihannya hingga ke fasilitas rahasia di New York.",
            en: "Jason Bourne dodges a ruthless CIA official and his agents from a new assassination program while searching for the origins of his life."
          }
        },
        {
          id: "brn-4",
          title: "The Bourne Legacy",
          releaseYear: 2012,
          rating: 6.6,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Operation Outcome",
          runtimeTheatrical: 135,
          isMainSaga: false,
          trailerId: "cdtUdOZWMiw",
          wikiSlug: "The_Bourne_Legacy_(film)",
          synopsis: {
            id: "Berjalan paralel dengan peristiwa Ultimatum, agen operasi rekayasa genetika Aaron Cross harus bertahan hidup saat programnya dibersihkan.",
            en: "An expansion of the universe from Robert Ludlum's novels, centered on a new hero, Aaron Cross, whose life-or-death stakes were triggered by Bourne."
          }
        },
        {
          id: "brn-5",
          title: "Jason Bourne",
          releaseYear: 2016,
          rating: 6.6,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Ironhand",
          runtimeTheatrical: 123,
          isMainSaga: true,
          trailerId: "F4gJsKZvqE4",
          wikiSlug: "Jason_Bourne_(film)",
          synopsis: {
            id: "Kini mengingat seluruh masa lalunya, Jason Bourne muncul kembali di Athena setelah Nicky Parsons meretas arsip rahasia baru CIA.",
            en: "The CIA's most dangerous former operative is drawn out of hiding to uncover more explosive truths about his past."
          }
        }
      ]
    },

    "knives-out": {
      id: "knives-out",
      hasExtendedEdition: false,
      yearSpan: "2019 – 2025",
      wikiSlug: "Knives_Out",
      coverTitle: "KNIVES OUT MYSTERIES",
      coverSubtitle: {
        id: "Detective Benoit Blanc Whodunits",
        en: "Detective Benoit Blanc Whodunits"
      },
      overview: {
        id: "Trilogi misteri pembunuhan 'whodunit' cerdas karya Rian Johnson yang mengikuti detektif eksentrik Selatan Benoit Blanc memecahkan kasus rumit penuh intrik.",
        en: "Rian Johnson's razor-sharp whodunit murder mystery trilogy following Southern gentleman detective Benoit Blanc solving intricate crimes."
      },
      movies: [
        {
          id: "ko-1",
          title: "Knives Out",
          releaseYear: 2019,
          rating: 7.9,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Thrombey Manor",
          runtimeTheatrical: 130,
          isMainSaga: true,
          trailerId: "qGqiHJTsRkQ",
          wikiSlug: "Knives_Out",
          synopsis: {
            id: "Detektif Benoit Blanc menyelidiki kematian misterius novelis kriminal kaya raya Harlan Thrombey di tengah keluarganya yang serakah.",
            en: "A detective investigates the death of the patriarch of an eccentric, combative family."
          }
        },
        {
          id: "ko-2",
          title: "Glass Onion: A Knives Out Mystery",
          releaseYear: 2022,
          rating: 7.1,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Greek Island",
          runtimeTheatrical: 139,
          isMainSaga: true,
          trailerId: "gj5ibYSz8C0",
          wikiSlug: "Glass_Onion:_A_Knives_Out_Mystery",
          synopsis: {
            id: "Benoit Blanc diundang ke pesta permainan misteri pembunuhan di pulau pribadi miliarder teknologi Miles Bron di Yunani.",
            en: "Tech billionaire Miles Bron invites his friends for a getaway on his private Greek island, where someone turns up dead."
          }
        },
        {
          id: "ko-3",
          title: "Wake Up Dead Man: A Knives Out Mystery",
          releaseYear: 2025,
          rating: 7.8,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Case III",
          runtimeTheatrical: 140,
          isMainSaga: true,
          trailerId: "4k9pL2m8N5Q",
          wikiSlug: "Wake_Up_Dead_Man",
          synopsis: {
            id: "Benoit Blanc menghadapi kasus paling berbahaya dan kelam sepanjang kariernya di lingkungan gereja pedesaan yang penuh rahasia.",
            en: "Benoit Blanc returns for his most dangerous case yet inside a tight-knit parish community."
          }
        }
      ]
    },

    cloverfield: {
      id: "cloverfield",
      hasExtendedEdition: false,
      yearSpan: "2008 – 2018",
      wikiSlug: "Cloverfield",
      coverTitle: "CLOVERFIELD ANTHOLOGY",
      coverSubtitle: {
        id: "Found Footage, Bunker & Paradox",
        en: "Found Footage, Bunker & Paradox"
      },
      overview: {
        id: "Antologi sci-fi thriller produser J.J. Abrams yang menghubungkan serangan monster raksasa di Manhattan, bungker bawah tanah penuh paranoia, dan eksperimen akselerator partikel.",
        en: "J.J. Abrams' sci-fi thriller anthology linking a giant monster rampage in Manhattan, a tense underground bunker, and an orbital particle accelerator experiment."
      },
      movies: [
        {
          id: "clv-1",
          title: "Cloverfield",
          releaseYear: 2008,
          rating: 7.0,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Manhattan Attack",
          runtimeTheatrical: 85,
          isMainSaga: true,
          trailerId: "sQFpMZ6glTo",
          wikiSlug: "Cloverfield",
          synopsis: {
            id: "Rekaman kamera genggam sekelompok anak muda di New York yang berusaha menyelamatkan teman mereka saat monster kolosal menghancurkan kota.",
            en: "A group of friends venture deep into the streets of New York on a rescue mission during a rampaging monster attack."
          }
        },
        {
          id: "clv-2",
          title: "10 Cloverfield Lane",
          releaseYear: 2016,
          rating: 7.2,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Underground Bunker",
          runtimeTheatrical: 103,
          isMainSaga: true,
          trailerId: "saHzng8BjtU",
          wikiSlug: "10_Cloverfield_Lane",
          synopsis: {
            id: "Setelah kecelakaan mobil, Michelle terbangun di bungker bawah tanah bersama pria yang mengklaim dunia luar tak lagi layak huni akibat serangan kimia.",
            en: "After getting in a car accident, a woman is held in a shelter with two men who claim the outside world is affected by a widespread chemical attack."
          }
        },
        {
          id: "clv-3",
          title: "The Cloverfield Paradox",
          releaseYear: 2018,
          rating: 5.5,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Shepard Station",
          runtimeTheatrical: 102,
          isMainSaga: true,
          trailerId: "8brYvhEg5Aw",
          wikiSlug: "The_Cloverfield_Paradox",
          synopsis: {
            id: "Uji coba akselerator partikel di stasiun luar angkasa untuk mengatasi krisis energi Bumi justru merobek batas antar-dimensi.",
            en: "Orbiting above a planet on the brink of war, scientists test a device to solve an energy crisis and end up face-to-face with a dark alternate reality."
          }
        }
      ]
    },

    "back-to-future": {
      id: "back-to-future",
      hasExtendedEdition: false,
      yearSpan: "1985 – 1990",
      wikiSlug: "Back_to_the_Future",
      coverTitle: "BACK TO THE FUTURE TRILOGY",
      coverSubtitle: {
        id: "Marty McFly, Doc Brown & DeLorean",
        en: "Marty McFly, Doc Brown & DeLorean"
      },
      overview: {
        id: "Trilogi petualangan perjalanan waktu paling ikonik karya Robert Zemeckis mengikuti remaja Marty McFly dan ilmuwan eksentrik Doc Brown melintasi tahun 1955, 1985, 2015, hingga 1885.",
        en: "Robert Zemeckis' beloved time-travel trilogy following teenager Marty McFly and eccentric scientist Doc Brown across 1955, 1985, 2015, and the 1885 Wild West."
      },
      movies: [
        {
          id: "btf-1",
          title: "Back to the Future",
          releaseYear: 1985,
          rating: 8.5,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1985 → 1955",
          runtimeTheatrical: 116,
          isMainSaga: true,
          trailerId: "qvsgGtivCgs",
          wikiSlug: "Back_to_the_Future",
          synopsis: {
            id: "Marty McFly tak sengaja terlempar ke tahun 1955 mengendarai mobil DeLorean buatan Doc Brown dan harus memastikan kedua orang tuanya saling jatuh cinta.",
            en: "Marty McFly, a 17-year-old high school student, is accidentally sent 30 years into the past in a time-traveling DeLorean invented by his close friend Doc Brown."
          }
        },
        {
          id: "btf-2",
          title: "Back to the Future Part II",
          releaseYear: 1989,
          rating: 7.8,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "2015 → Alt-1985",
          runtimeTheatrical: 108,
          isMainSaga: true,
          trailerId: "MdENmefJRpw",
          wikiSlug: "Back_to_the_Future_Part_II",
          synopsis: {
            id: "Perjalanan ke tahun 2015 memicu perubahan garis waktu kelam di Hill Valley setelah Biff Tannen mencuri buku almanak olahraga masa depan.",
            en: "After visiting 2015, Marty McFly must repeat his visit to 1955 to prevent disastrous changes to 1985 without interfering with his first trip."
          }
        },
        {
          id: "btf-3",
          title: "Back to the Future Part III",
          releaseYear: 1990,
          rating: 7.4,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "1885 Wild West",
          runtimeTheatrical: 118,
          isMainSaga: true,
          trailerId: "3C8bvYlptIg",
          wikiSlug: "Back_to_the_Future_Part_III",
          synopsis: {
            id: "Terdampar di tahun 1955, Marty pergi ke era koboi tahun 1885 demi menyelamatkan Doc Brown dari maut sebelum mesin waktu kehabisan bahan bakar.",
            en: "Stranded in 1955, Marty McFly learns about the death of Doc Brown in 1885 and must travel back in time to save him."
          }
        }
      ]
    },

    "blade-runner": {
      id: "blade-runner",
      hasExtendedEdition: false,
      yearSpan: "1982 – 2017",
      wikiSlug: "Blade_Runner",
      coverTitle: "BLADE RUNNER SAGA",
      coverSubtitle: {
        id: "Replicants, Deckard & Officer K",
        en: "Replicants, Deckard & Officer K"
      },
      overview: {
        id: "Mahakarya neo-noir fiksi ilmiah tentang kemanusiaan dan identitas di masa depan distopia, mengikuti pemburu android Rick Deckard pada 2019 hingga Officer K tiga puluh tahun kemudian.",
        en: "Visionary neo-noir sci-fi exploring humanity and memory in a dystopian future, following blade runner Rick Deckard in 2019 and Officer K thirty years later."
      },
      movies: [
        {
          id: "br-1",
          title: "Blade Runner",
          releaseYear: 1982,
          rating: 8.1,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Los Angeles 2019",
          runtimeTheatrical: 117,
          isMainSaga: true,
          trailerId: "eogpIG53Cis",
          wikiSlug: "Blade_Runner",
          synopsis: {
            id: "Di Los Angeles tahun 2019 yang diguyur hujan neon, mantan polisi Rick Deckard ditugaskan memburu empat manusia buatan Replicant yang kabur ke Bumi.",
            en: "A blade runner must pursue and terminate four replicants who stole a ship in space and have returned to Earth to find their creator."
          }
        },
        {
          id: "br-2",
          title: "Blade Runner 2049",
          releaseYear: 2017,
          rating: 8.0,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Los Angeles 2049",
          runtimeTheatrical: 164,
          isMainSaga: true,
          trailerId: "gCcx85zbxz4",
          wikiSlug: "Blade_Runner_2049",
          synopsis: {
            id: "Penemuan rahasia terkubur oleh Blade Runner muda bernama K membawanya mencari Rick Deckard yang telah menghilang selama tiga dekade.",
            en: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years."
          }
        }
      ]
    },

    "men-in-black": {
      id: "men-in-black",
      hasExtendedEdition: false,
      yearSpan: "1997 – 2019",
      wikiSlug: "Men_in_Black_(1997_film)",
      coverTitle: "MEN IN BLACK SAGA",
      coverSubtitle: {
        id: "Agent J, Agent K & Alien Bureau",
        en: "Agent J, Agent K & Alien Bureau"
      },
      overview: {
        id: "Komedi aksi fiksi ilmiah tentang agen rahasia berjas hitam yang mengawasi aktivitas alien di Bumi serta menghapus ingatan saksi mata dengan alat Neuralyzer.",
        en: "Sci-fi action-comedy saga following the secret black-suited agency policing extraterrestrial activity on Earth and neuralyzing unsuspecting witnesses."
      },
      movies: [
        {
          id: "mib-1",
          title: "Men in Black",
          releaseYear: 1997,
          rating: 7.3,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "1997",
          runtimeTheatrical: 98,
          isMainSaga: true,
          trailerId: "HYUd7AOw_lk",
          wikiSlug: "Men_in_Black_(1997_film)",
          synopsis: {
            id: "Polisi NYPD James Edwards direkrut oleh Agent K ke organisasi rahasia MIB untuk menghentikan teroris alien pemburu galaksi miniatur.",
            en: "A police officer joins a secret organization that polices and monitors extraterrestrial interactions on Earth."
          }
        },
        {
          id: "mib-2",
          title: "Men in Black II",
          releaseYear: 2002,
          rating: 6.2,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "2002",
          runtimeTheatrical: 88,
          isMainSaga: true,
          trailerId: "v5_2826853A",
          wikiSlug: "Men_in_Black_II",
          synopsis: {
            id: "Agent J harus memulihkan ingatan Agent K yang telah pensiun demi menghentikan alien kejam Serleena yang menyandera markas MIB.",
            en: "Agent J is sent to find Agent K and restore his memory after the re-appearance of a case from K's past."
          }
        },
        {
          id: "mib-3",
          title: "Men in Black 3",
          releaseYear: 2012,
          rating: 6.8,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "2012 → 1969",
          runtimeTheatrical: 106,
          isMainSaga: true,
          trailerId: "IyaFEBI_L24",
          wikiSlug: "Men_in_Black_3",
          synopsis: {
            id: "Agent J melompat kembali ke tahun 1969 untuk menyelamatkan nyawa Agent K muda dari kejaran pembunuh alien Boris the Animal.",
            en: "Agent J travels in time to M.I.B.'s early days in 1969 to stop an alien from assassinating his friend Agent K and changing history."
          }
        },
        {
          id: "mib-4",
          title: "Men in Black: International",
          releaseYear: 2019,
          rating: 5.6,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "London Branch",
          runtimeTheatrical: 114,
          isMainSaga: false,
          trailerId: "BV-WEb2oxLk",
          wikiSlug: "Men_in_Black:_International",
          synopsis: {
            id: "Agen H dan agen baru Agent M di cabang MIB London menyelidiki adanya pengkhianat di dalam organisasi global mereka.",
            en: "The Men in Black have always protected the Earth from the scum of the universe, now tackling their biggest threat to date: a mole in the organization."
          }
        }
      ]
    },

    avatar: {
      id: "avatar",
      hasExtendedEdition: false,
      yearSpan: "2009 – 2025",
      wikiSlug: "Avatar_(2009_film)",
      coverTitle: "AVATAR SAGA (PANDORA)",
      coverSubtitle: {
        id: "Jake Sully, Neytiri & Na'vi Clans",
        en: "Jake Sully, Neytiri & Na'vi Clans"
      },
      overview: {
        id: "Mahakarya visual James Cameron di bulan eksotis Pandora, mengikuti mantan marinir Jake Sully yang menyatu dengan suku Na'vi untuk melindungi ekosistem Eywa dari eksploitasi manusia.",
        en: "James Cameron's visually groundbreaking sci-fi epic on the lush moon Pandora, following Jake Sully and the Na'vi defending their world from human colonization."
      },
      movies: [
        {
          id: "avt-1",
          title: "Avatar",
          releaseYear: 2009,
          rating: 7.9,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "2154 • Omaticaya",
          runtimeTheatrical: 162,
          isMainSaga: true,
          trailerId: "5PSNL1qE6VY",
          wikiSlug: "Avatar_(2009_film)",
          synopsis: {
            id: "Mantan marinir lumpuh Jake Sully dikirim ke Pandora lewat tubuh hibrida Avatar, jatuh cinta pada Neytiri, dan berbalik membela suku Omaticaya.",
            en: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home."
          }
        },
        {
          id: "avt-2",
          title: "Avatar: The Way of Water",
          releaseYear: 2022,
          rating: 7.5,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "2170 • Metkayina",
          runtimeTheatrical: 192,
          isMainSaga: true,
          trailerId: "d9MyW72ELq0",
          wikiSlug: "Avatar:_The_Way_of_Water",
          synopsis: {
            id: "Keluarga Jake Sully dan Neytiri mengungsi ke wilayah terumbu karang suku lautan Metkayina demi melindungi anak-anak mereka dari kembalinya Kolonel Quaritch.",
            en: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora, seeking refuge with the oceanic Metkayina clan when a familiar threat returns."
          }
        },
        {
          id: "avt-3",
          title: "Avatar: Fire and Ash",
          releaseYear: 2025,
          rating: 7.6,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Ash People",
          runtimeTheatrical: 195,
          isMainSaga: true,
          trailerId: "nb_fFj_0rq8",
          wikiSlug: "Avatar:_Fire_and_Ash",
          synopsis: {
            id: "Petualangan keluarga Sully memperkenalkan sisi baru budaya Na'vi yang lebih agresif melalui kemunculan suku vulkanik Ash People.",
            en: "Jake and Neytiri's family encounters a fierce new Na'vi tribe—the volcanic Ash People—in the next chapter on Pandora."
          }
        }
      ]
    },

    dceu: {
      id: "dceu",
      hasExtendedEdition: false,
      yearSpan: "2013 – 2023",
      wikiSlug: "Zack_Snyder's_Justice_League",
      coverTitle: "DC EXTENDED UNIVERSE",
      coverSubtitle: {
        id: "Superman, Wonder Woman & Justice League",
        en: "Superman, Wonder Woman & Justice League"
      },
      overview: {
        id: "Semesta sinematik pahlawan super DC yang dimulai dari kemunculan Superman dalam Man of Steel, era Perang Dunia I Wonder Woman, hingga bersatunya Justice League melawan Steppenwolf dan Darkseid.",
        en: "The DC Extended Universe spanning Superman's debut in Man of Steel, Wonder Woman's World War I origin, and the formation of the Justice League against Steppenwolf."
      },
      movies: [
        {
          id: "dc-ww1",
          title: "Wonder Woman",
          releaseYear: 2017,
          rating: 7.3,
          chronologicalOrder: 1,
          releaseOrder: 4,
          timelineEra: "1918 • World War I",
          runtimeTheatrical: 141,
          isMainSaga: true,
          trailerId: "1Q8fG0TtVAY",
          wikiSlug: "Wonder_Woman_(2017_film)",
          synopsis: {
            id: "Putri Diana meninggalkan pulau Amazon Themyscira bersama pilot Steve Trevor untuk menghentikan Perang Dunia I dan dewa perang Ares.",
            en: "When a pilot crashes and tells of conflict in the outside world, Diana, an Amazonian warrior in training, leaves home to fight a war."
          }
        },
        {
          id: "dc-ww84",
          title: "Wonder Woman 1984",
          releaseYear: 2020,
          rating: 5.4,
          chronologicalOrder: 2,
          releaseOrder: 9,
          timelineEra: "1984 • Cold War",
          runtimeTheatrical: 151,
          isMainSaga: false,
          trailerId: "sfM7_JLk-84",
          wikiSlug: "Wonder_Woman_1984",
          synopsis: {
            id: "Pada tahun 1984, Diana Prince berhadapan dengan pengusaha ambisius Maxwell Lord dan Cheetah yang memanfaatkan batu pengabul keinginan.",
            en: "Diana must contend with a work colleague and businessman whose desire for extreme wealth sends the world down a path of destruction."
          }
        },
        {
          id: "dc-mos",
          title: "Man of Steel",
          releaseYear: 2013,
          rating: 7.1,
          chronologicalOrder: 3,
          releaseOrder: 1,
          timelineEra: "2013 • Krypton",
          runtimeTheatrical: 143,
          isMainSaga: true,
          trailerId: "T6DJcgm3wNY",
          wikiSlug: "Man_of_Steel_(film)",
          synopsis: {
            id: "Clark Kent menerima warisan asal-usul planet Krypton dan menjadi Superman demi melindungi Bumi dari invasi Jenderal Zod.",
            en: "An alien child is evacuated from his dying world and sent to Earth to live among humans, rising as Superman when General Zod threatens the planet."
          }
        },
        {
          id: "dc-bvs",
          title: "Batman v Superman: Dawn of Justice",
          releaseYear: 2016,
          rating: 6.5,
          chronologicalOrder: 4,
          releaseOrder: 2,
          timelineEra: "2015 • Trinity",
          runtimeTheatrical: 152,
          isMainSaga: true,
          trailerId: "0WWzgGyAH6Y",
          wikiSlug: "Batman_v_Superman:_Dawn_of_Justice",
          synopsis: {
            id: "Dimanipulasi oleh Lex Luthor, Batman di Gotham berhadapan dengan Superman di Metropolis sebelum keduanya bersatu bersama Wonder Woman melawan Doomsday.",
            en: "Fearing that the actions of Superman are left unchecked, Batman takes on the Man of Steel while the world wrestles with what kind of a hero it really needs."
          }
        },
        {
          id: "dc-ss1",
          title: "Suicide Squad",
          releaseYear: 2016,
          rating: 5.9,
          chronologicalOrder: 5,
          releaseOrder: 3,
          timelineEra: "2016 • Task Force X",
          runtimeTheatrical: 123,
          isMainSaga: false,
          trailerId: "CmRih_VtVAs",
          wikiSlug: "Suicide_Squad_(2016_film)",
          synopsis: {
            id: "Pejabat intelijen Amanda Waller merekrut penjahat super paling berbahaya termasuk Deadshot dan Harley Quinn untuk misi rahasia berbahaya.",
            en: "A secret government agency recruits some of the most dangerous incarcerated super-villains to form a defensive task force."
          }
        },
        {
          id: "dc-zsjl",
          title: "Zack Snyder's Justice League",
          releaseYear: 2021,
          rating: 7.9,
          chronologicalOrder: 6,
          releaseOrder: 5,
          timelineEra: "2017 • Unity",
          runtimeTheatrical: 242,
          isMainSaga: true,
          trailerId: "vM-Bja2Gy04",
          wikiSlug: "Zack_Snyder's_Justice_League",
          synopsis: {
            id: "Batman dan Wonder Woman merekrut Flash, Aquaman, dan Cyborg untuk membangkitkan Superman dan menggagalkan invasi Steppenwolf atas nama Darkseid.",
            en: "Determined to ensure Superman's ultimate sacrifice was not in vain, Bruce Wayne aligns forces with Diana Prince to recruit a team of metahumans."
          }
        },
        {
          id: "dc-aq1",
          title: "Aquaman",
          releaseYear: 2018,
          rating: 6.8,
          chronologicalOrder: 7,
          releaseOrder: 6,
          timelineEra: "2018 • Atlantis",
          runtimeTheatrical: 143,
          isMainSaga: true,
          trailerId: "WDkg3h8PCVU",
          wikiSlug: "Aquaman_(film)",
          synopsis: {
            id: "Arthur Curry harus merebut Trisula Raja Atlan demi mencegah saudara tirinya Orm memulai perang habis-habisan antara Atlantis dan dunia daratan.",
            en: "Arthur Curry, the human-born heir to the underwater kingdom of Atlantis, goes on a quest to prevent a war between the worlds of ocean and land."
          }
        },
        {
          id: "dc-shz",
          title: "Shazam!",
          releaseYear: 2019,
          rating: 7.0,
          chronologicalOrder: 8,
          releaseOrder: 7,
          timelineEra: "2018 • Fawcett City",
          runtimeTheatrical: 132,
          isMainSaga: false,
          trailerId: "go6GEIrcvFY",
          wikiSlug: "Shazam!_(film)",
          synopsis: {
            id: "Remaja yatim piatu Billy Batson mendapat kemampuan berubah menjadi pahlawan dewasa berkekuatan dewa setiap kali meneriakkan kata 'SHAZAM!'.",
            en: "A newly fostered young boy in search of his mother instead finds unexpected super powers and soon gains a powerful enemy."
          }
        },
        {
          id: "dc-tss",
          title: "The Suicide Squad",
          releaseYear: 2021,
          rating: 7.2,
          chronologicalOrder: 9,
          releaseOrder: 10,
          timelineEra: "2021 • Corto Maltese",
          runtimeTheatrical: 132,
          isMainSaga: false,
          trailerId: "eg5ciqQzmK0",
          wikiSlug: "The_Suicide_Squad_(film)",
          synopsis: {
            id: "Tim baru Task Force X yang dipimpin Bloodsport, Peacemaker, dan Harley Quinn dikirim menghancurkan laboratorium rahasia di pulau Corto Maltese.",
            en: "Supervillains Harley Quinn, Bloodsport, Peacemaker and a collection of nutty cons at Belle Reve prison join the super-secret Task Force X."
          }
        },
        {
          id: "dc-flash",
          title: "The Flash",
          releaseYear: 2023,
          rating: 6.6,
          chronologicalOrder: 10,
          releaseOrder: 11,
          timelineEra: "2023 • Multiverse Reset",
          runtimeTheatrical: 144,
          isMainSaga: true,
          trailerId: "hebWYacbdvc",
          wikiSlug: "The_Flash_(film)",
          synopsis: {
            id: "Barry Allen menggunakan kecepatan supernya untuk kembali ke masa lalu menyelamatkan ibunya, namun tanpa sengaja merusak garis waktu multiverse.",
            en: "Barry Allen uses his super speed to change the past, but his attempt to save his family creates a world without super heroes."
          }
        }
      ]
    },

    "the-boys": {
      id: "the-boys",
      hasExtendedEdition: false,
      yearSpan: "2019 – 2024",
      wikiSlug: "The_Boys_(TV_series)",
      coverTitle: "THE BOYS UNIVERSE",
      coverSubtitle: {
        id: "The Boys & Gen V Canon Series",
        en: "The Boys & Gen V Canon Series"
      },
      overview: {
        id: "Satire pahlawan super kelam tentang sekelompok vigilante pimpinan Billy Butcher yang melawan korporasi raksasa Vought International beserta tim superhero korup The Seven, termasuk spin-off kampus Gen V.",
        en: "Gritty superhero satire following vigilantes led by Billy Butcher taking on corporate conglomerate Vought International and the corrupt Seven, including the canon Gen V spin-off."
      },
      movies: [
        {
          id: "boys-s1",
          mediaType: "series",
          title: "The Boys: Season 1",
          releaseYear: 2019,
          rating: 8.7,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Season 1 • TV Series",
          runtimeTheatrical: 480,
          isMainSaga: true,
          trailerId: "tcrNsIaQkb4",
          wikiSlug: "The_Boys_(TV_series)",
          synopsis: {
            id: "Setelah kekasihnya tewas tertabrak superhero A-Train, Hughie Campbell bergabung dengan Billy Butcher untuk membongkar kebusukan Vought dan Homelander.",
            en: "A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers."
          }
        },
        {
          id: "boys-s2",
          mediaType: "series",
          title: "The Boys: Season 2",
          releaseYear: 2020,
          rating: 8.7,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "Season 2 • TV Series",
          runtimeTheatrical: 500,
          isMainSaga: true,
          trailerId: "MN8fFM1FhWY",
          wikiSlug: "The_Boys_season_2",
          synopsis: {
            id: "Menjadi buronan nasional, tim The Boys bersembunyi sambil menghadapi anggota baru The Seven yang berbahaya, Stormfront.",
            en: "On the run from the law, The Boys struggle to regroup and fight back against Vought and the sinister new Supe Stormfront."
          }
        },
        {
          id: "boys-s3",
          mediaType: "series",
          title: "The Boys: Season 3",
          releaseYear: 2022,
          rating: 8.8,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Season 3 • TV Series",
          runtimeTheatrical: 495,
          isMainSaga: true,
          trailerId: "K-8ywM0242E",
          wikiSlug: "The_Boys_season_3",
          synopsis: {
            id: "Butcher menggunakan serum sementara Temp V untuk menandingi Homelander dan membebaskan superhero legendaris pertama, Soldier Boy.",
            en: "Butcher takes Temp V to level the playing field against Homelander while tracking down the legendary first Supe, Soldier Boy."
          }
        },
        {
          id: "boys-genv",
          mediaType: "series",
          title: "Gen V (Season 1)",
          releaseYear: 2023,
          rating: 7.7,
          chronologicalOrder: 4,
          releaseOrder: 4,
          timelineEra: "Godolkin Univ • Series",
          runtimeTheatrical: 390,
          isMainSaga: false,
          trailerId: "mmkLMXN_lpI",
          wikiSlug: "Gen_V",
          synopsis: {
            id: "Berlatar langsung di antara Season 3 dan 4 The Boys: para mahasiswa berkekuatan super di Universitas Godolkin mengungkap eksperimen rahasia 'The Woods'.",
            en: "Set between Seasons 3 and 4 of The Boys, young Supes at Godolkin University uncover a dark secret experiment beneath the campus."
          }
        },
        {
          id: "boys-s4",
          mediaType: "series",
          title: "The Boys: Season 4",
          releaseYear: 2024,
          rating: 8.4,
          chronologicalOrder: 5,
          releaseOrder: 5,
          timelineEra: "Season 4 • TV Series",
          runtimeTheatrical: 510,
          isMainSaga: true,
          trailerId: "EzFXDvC-EwM",
          wikiSlug: "The_Boys_season_4",
          synopsis: {
            id: "Dunia berada di ambang kehancuran saat Victoria Neuman mendekati kursi kepresidenan di bawah kendali Homelander dan virus anti-Supe dari Gen V muncul.",
            en: "The world is on the brink as Victoria Neuman edges closer to the Oval Office under Homelander's thumb."
          }
        }
      ]
    },

    kingsman: {
      id: "kingsman",
      hasExtendedEdition: false,
      yearSpan: "2014 – 2021",
      wikiSlug: "Kingsman:_The_Secret_Service",
      coverTitle: "KINGSMAN SAGA",
      coverSubtitle: {
        id: "Savile Row Tailors & Secret Agency",
        en: "Savile Row Tailors & Secret Agency"
      },
      overview: {
        id: "Komedi aksi spionase bergaya Inggris tentang badan intelijen independen yang menyamar sebagai butik penjahit jas mewah di Savile Row, mulai dari pendiriannya pada Perang Dunia I hingga misi Eggsy.",
        en: "Stylish British spy action-comedy chronicling the independent intelligence agency disguised as a Savile Row tailor shop, from its WWI founding to Eggsy's modern missions."
      },
      movies: [
        {
          id: "kng-pre",
          title: "The King's Man",
          releaseYear: 2021,
          rating: 6.3,
          chronologicalOrder: 1,
          releaseOrder: 3,
          timelineEra: "1914 • WWI Origin",
          runtimeTheatrical: 131,
          isMainSaga: false,
          trailerId: "5zdBG-iGfes",
          wikiSlug: "The_King's_Man",
          synopsis: {
            id: "Pada awal abad ke-20, Orlando Oxford mendirikan organisasi intelijen independen pertama di dunia untuk menghentikan konspirasi pemicu Perang Dunia I.",
            en: "In the early years of the 20th century, the Kingsman agency is formed to stand against a cabal plotting a war to wipe out millions."
          }
        },
        {
          id: "kng-1",
          title: "Kingsman: The Secret Service",
          releaseYear: 2014,
          rating: 7.7,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "Eggsy Recruitment",
          runtimeTheatrical: 129,
          isMainSaga: true,
          trailerId: "kl8F-8tR8to",
          wikiSlug: "Kingsman:_The_Secret_Service",
          synopsis: {
            id: "Agen veteran Harry Hart merekrut pemuda jalanan berbakat Eggsy ke pelatihan ketat Kingsman tepat saat miliarder teknologi Valentine melancarkan rencana genosida global.",
            en: "A spy organisation recruits a promising street kid into the agency's training program just as a global threat emerges from a twisted tech genius."
          }
        },
        {
          id: "kng-2",
          title: "Kingsman: The Golden Circle",
          releaseYear: 2017,
          rating: 6.7,
          chronologicalOrder: 3,
          releaseOrder: 2,
          timelineEra: "Statesman Alliance",
          runtimeTheatrical: 141,
          isMainSaga: true,
          trailerId: "6Nxc-3WpMbg",
          wikiSlug: "Kingsman:_The_Golden_Circle",
          synopsis: {
            id: "Ketika markas Kingsman dihancurkan kartel narkoba The Golden Circle, Eggsy dan Merlin bekerja sama dengan organisasi saudara mereka di Amerika, Statesman.",
            en: "When their headquarters are destroyed and the world is held hostage, the Kingsman's journey leads them to the discovery of an allied spy organization in the US."
          }
        }
      ]
    },

    narnia: {
      id: "narnia",
      hasExtendedEdition: false,
      yearSpan: "2005 – 2010",
      wikiSlug: "The_Chronicles_of_Narnia:_The_Lion,_the_Witch_and_the_Wardrobe",
      coverTitle: "THE CHRONICLES OF NARNIA",
      coverSubtitle: {
        id: "Pevensie Siblings & Aslan's Realm",
        en: "Pevensie Siblings & Aslan's Realm"
      },
      overview: {
        id: "Adaptasi fantasi klasik karya C.S. Lewis tentang empat bersaudara Pevensie yang menemukan dunia ajaib Narnia melalui lemari pakaian tua dan berjuang bersama singa agung Aslan.",
        en: "C.S. Lewis' classic fantasy saga following the Pevensie siblings entering the magical realm of Narnia through an old wardrobe to stand alongside the great lion Aslan."
      },
      movies: [
        {
          id: "nar-1",
          title: "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe",
          releaseYear: 2005,
          rating: 6.9,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Winter Curse",
          runtimeTheatrical: 143,
          isMainSaga: true,
          trailerId: "pYcGFLgJ8Uo",
          wikiSlug: "The_Chronicles_of_Narnia:_The_Lion,_the_Witch_and_the_Wardrobe",
          synopsis: {
            id: "Empat bersaudara Pevensie masuk ke negeri musim dingin abadi Narnia lewat lemari pakaian dan bergabung dengan singa Aslan mengalahkan Penyihir Putih Jadis.",
            en: "Four kids travel through a wardrobe to the land of Narnia and learn of their destiny to free it with the guidance of a mystical lion."
          }
        },
        {
          id: "nar-2",
          title: "The Chronicles of Narnia: Prince Caspian",
          releaseYear: 2008,
          rating: 6.5,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "1,300 Narnian Yrs",
          runtimeTheatrical: 150,
          isMainSaga: true,
          trailerId: "z7C3v8B2n5M",
          wikiSlug: "The_Chronicles_of_Narnia:_Prince_Caspian",
          synopsis: {
            id: "Setahun kemudian di Bumi—atau 1.300 tahun di Narnia—anak-anak Pevensie dipanggil kembali membantu Pangeran Caspian merebut takhtanya dari Raja Miraz.",
            en: "The Pevensie siblings return to Narnia, where they are enlisted to once again help ward off an evil king and restore the rightful heir to the land's throne."
          }
        },
        {
          id: "nar-3",
          title: "The Chronicles of Narnia: The Voyage of the Dawn Treader",
          releaseYear: 2010,
          rating: 6.3,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Eastern Seas",
          runtimeTheatrical: 113,
          isMainSaga: true,
          trailerId: "hrJQDPpIK6I",
          wikiSlug: "The_Chronicles_of_Narnia:_The_Voyage_of_the_Dawn_Treader",
          synopsis: {
            id: "Lucy dan Edmund bersama sepupu mereka Eustace tersedot ke dalam lukisan kapal Dawn Treader dan berlayar mencari tujuh bangsawan Narnia yang hilang.",
            en: "Lucy and Edmund Pevensie return to Narnia with their cousin Eustace where they meet up with Prince Caspian for a trip across the sea aboard the royal ship."
          }
        }
      ]
    },

    "maze-runner": {
      id: "maze-runner",
      hasExtendedEdition: false,
      yearSpan: "2014 – 2018",
      wikiSlug: "The_Maze_Runner_(film)",
      coverTitle: "THE MAZE RUNNER TRILOGY",
      coverSubtitle: {
        id: "The Glade, Scorch & WCKD",
        en: "The Glade, Scorch & WCKD"
      },
      overview: {
        id: "Trilogi sci-fi distopia berkecepatan tinggi tentang Thomas dan para remaja Gladers yang melarikan diri dari labirin mekanis raksasa lalu melawan organisasi WCKD di dunia yang dilanda wabah Flare.",
        en: "High-paced dystopian sci-fi trilogy following Thomas and the Gladers escaping a shifting mechanical maze and confronting the WCKD organization in a scorched world."
      },
      movies: [
        {
          id: "mz-1",
          title: "The Maze Runner",
          releaseYear: 2014,
          rating: 6.8,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "The Glade",
          runtimeTheatrical: 113,
          isMainSaga: true,
          trailerId: "AwwbhhjQ9Xk",
          wikiSlug: "The_Maze_Runner_(film)",
          synopsis: {
            id: "Terbangun tanpa ingatan di tengah komunitas remaja bernama The Glade, Thomas memimpin upaya mencari jalan keluar dari labirin raksasa yang dihuni monster Griever.",
            en: "Thomas is deposited in a community of boys after his memory is erased, soon learning they're all trapped in a maze that will require him to join forces."
          }
        },
        {
          id: "mz-2",
          title: "Maze Runner: The Scorch Trials",
          releaseYear: 2015,
          rating: 6.3,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "The Scorch",
          runtimeTheatrical: 131,
          isMainSaga: true,
          trailerId: "-44_igsZtgU",
          wikiSlug: "Maze_Runner:_The_Scorch_Trials",
          synopsis: {
            id: "Setelah lolos dari labirin, para Gladers melintasi gurun tandus The Scorch yang dipenuhi manusia terinfeksi virus Flare sambil diburu pasukan WCKD.",
            en: "After having escaped the Maze, the Gladers now face a new set of challenges on the open roads of a desolate landscape filled with unimaginable obstacles."
          }
        },
        {
          id: "mz-3",
          title: "Maze Runner: The Death Cure",
          releaseYear: 2018,
          rating: 6.3,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "The Last City",
          runtimeTheatrical: 143,
          isMainSaga: true,
          trailerId: "4-BTxXm84g0",
          wikiSlug: "Maze_Runner:_The_Death_Cure",
          synopsis: {
            id: "Thomas memimpin misi nekat menyusup ke markas besar berbenteng Last City milik WCKD demi menyelamatkan Minho dan mengungkap rahasia penawar wabah.",
            en: "Young hero Thomas embarks on a mission to find a cure for a deadly disease known as 'The Flare' by breaking into WCKD's Last City."
          }
        }
      ]
    },

    "despicable-me": {
      id: "despicable-me",
      hasExtendedEdition: false,
      yearSpan: "2010 – 2024",
      wikiSlug: "Despicable_Me",
      coverTitle: "DESPICABLE ME & MINIONS",
      coverSubtitle: {
        id: "Gru, Agnes & The Minions",
        en: "Gru, Agnes & The Minions"
      },
      overview: {
        id: "Waralaba animasi komedi keluarga terlaris Illumination—diawali dua prekuel asal-usul para Minion bersama Gru cilik pada era 1960–1970-an hingga petualangan Gru sebagai ayah dan agen Anti-Villain League.",
        en: "Illumination's blockbuster animated comedy saga—beginning with two Minions origin prequels in the 1960s–70s before Gru becomes a devoted father and Anti-Villain League agent."
      },
      movies: [
        {
          id: "dm-min1",
          title: "Minions",
          releaseYear: 2015,
          rating: 6.4,
          chronologicalOrder: 1,
          releaseOrder: 3,
          timelineEra: "1968 • Origin",
          runtimeTheatrical: 91,
          isMainSaga: false,
          trailerId: "eisKxhjBnZ0",
          wikiSlug: "Minions_(film)",
          synopsis: {
            id: "Kevin, Stuart, dan Bob berkelana ke London tahun 1968 mencari majikan penjahat super baru dan mengabdi pada Scarlet Overkill sebelum bertemu Gru cilik.",
            en: "Minions Stuart, Kevin, and Bob are recruited by Scarlet Overkill, a supervillain who, alongside her inventor husband Herb, hatches a plot to take over the world."
          }
        },
        {
          id: "dm-min2",
          title: "Minions: The Rise of Gru",
          releaseYear: 2022,
          rating: 6.5,
          chronologicalOrder: 2,
          releaseOrder: 5,
          timelineEra: "1976 • Young Gru",
          runtimeTheatrical: 87,
          isMainSaga: false,
          trailerId: "6DxjJzmYsXo",
          wikiSlug: "Minions:_The_Rise_of_Gru",
          synopsis: {
            id: "Pada tahun 1976, Gru berusia 11 tahun bermimpi bergabung dengan kelompok penjahat super Vicious 6 dengan bantuan para Minion yang mempelajari kung fu.",
            en: "The untold story of one twelve-year-old's dream to become the world's greatest supervillain in the 1970s."
          }
        },
        {
          id: "dm-1",
          title: "Despicable Me",
          releaseYear: 2010,
          rating: 7.6,
          chronologicalOrder: 3,
          releaseOrder: 1,
          timelineEra: "Moon Heist",
          runtimeTheatrical: 95,
          isMainSaga: true,
          trailerId: "zzCZ1W_CUoI",
          wikiSlug: "Despicable_Me",
          synopsis: {
            id: "Rencana penjahat super Gru untuk mencuri Bulan berubah total ketika ia mengadopsi tiga gadis yatim piatu: Margo, Edith, dan Agnes.",
            en: "When a criminal mastermind uses a trio of orphan girls as pawns for a grand scheme, he finds their love is profoundly changing him for the better."
          }
        },
        {
          id: "dm-2",
          title: "Despicable Me 2",
          releaseYear: 2013,
          rating: 7.3,
          chronologicalOrder: 4,
          releaseOrder: 2,
          timelineEra: "AVL Agent",
          runtimeTheatrical: 98,
          isMainSaga: true,
          trailerId: "yM9sKpQouEw",
          wikiSlug: "Despicable_Me_2",
          synopsis: {
            id: "Direkrut oleh Anti-Villain League, Gru bekerja sama dengan agen Lucy Wilde untuk melacak pencuri serum mutasi berbahaya PX-41.",
            en: "When Gru, the world's most super-bad turned super-dad has been recruited by a team of officials to stop lethal muscle and a host of Gru's own."
          }
        },
        {
          id: "dm-3",
          title: "Despicable Me 3",
          releaseYear: 2017,
          rating: 6.2,
          chronologicalOrder: 5,
          releaseOrder: 4,
          timelineEra: "Dru & Bratt",
          runtimeTheatrical: 90,
          isMainSaga: true,
          trailerId: "6DBi41reeF0",
          wikiSlug: "Despicable_Me_3",
          synopsis: {
            id: "Gru bertemu saudara kembarnya yang ceria dan kaya raya, Dru, sambil memburu mantan bintang cilik era 1980-an Balthazar Bratt.",
            en: "Gru meets his long-lost, charming, cheerful, and more successful twin brother Dru, who wants to team up with him for one last criminal heist."
          }
        },
        {
          id: "dm-4",
          title: "Despicable Me 4",
          releaseYear: 2024,
          rating: 6.2,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "Gru Jr. & Mega Minions",
          runtimeTheatrical: 94,
          isMainSaga: true,
          trailerId: "qQlr9-rF32A",
          wikiSlug: "Despicable_Me_4",
          synopsis: {
            id: "Menyambut kelahiran bayi Gru Jr., keluarga Gru terpaksa bersembunyi di kota baru setelah musuh bebuyutannya Maxime Le Mal kabur dari penjara.",
            en: "Gru, Lucy, Margo, Edith, and Agnes welcome a new member to the family, Gru Jr., who is intent on tormenting his dad as a new nemesis strikes."
          }
        }
      ]
    },

    shrek: {
      id: "shrek",
      hasExtendedEdition: false,
      yearSpan: "2001 – 2022",
      wikiSlug: "Shrek",
      coverTitle: "SHREK & PUSS IN BOOTS",
      coverSubtitle: {
        id: "Far Far Away, Donkey & Last Wish",
        en: "Far Far Away, Donkey & Last Wish"
      },
      overview: {
        id: "Parodi dongeng animasi DreamWorks yang memikat semua usia, mengikuti ogre hijau pemarah Shrek, Donkey, Putri Fiona, serta petualangan solo kucing pendekar Puss in Boots.",
        en: "DreamWorks' beloved fairy-tale comedy universe following swamp ogre Shrek, Donkey, Princess Fiona, and the swashbuckling adventures of Puss in Boots."
      },
      movies: [
        {
          id: "shr-pib1",
          title: "Puss in Boots",
          releaseYear: 2011,
          rating: 6.6,
          chronologicalOrder: 1,
          releaseOrder: 5,
          timelineEra: "Pre-Shrek",
          runtimeTheatrical: 90,
          isMainSaga: false,
          trailerId: "55gmAtakjJ4",
          wikiSlug: "Puss_in_Boots_(2011_film)",
          synopsis: {
            id: "Bertahun-tahun sebelum bertemu Shrek, Puss in Boots bekerja sama dengan Humpty Dumpty dan Kitty Softpaws mencuri kacang ajaib.",
            en: "An outlaw cat, his childhood egg-friend, and a seductive thief kitty set out in search for the eggs of the fabled Golden Goose."
          }
        },
        {
          id: "shr-1",
          title: "Shrek",
          releaseYear: 2001,
          rating: 7.9,
          chronologicalOrder: 2,
          releaseOrder: 1,
          timelineEra: "Duloc Quest",
          runtimeTheatrical: 90,
          isMainSaga: true,
          trailerId: "CwXOrWvPBPk",
          wikiSlug: "Shrek",
          synopsis: {
            id: "Demi mengembalikan ketenangan rawa miliknya dari pengungsi dongeng, Shrek bersama Donkey berangkat menyelamatkan Putri Fiona untuk Lord Farquaad.",
            en: "A mean lord exiles fairytale creatures to the swamp of a grumpy ogre, who must go on a quest and rescue a princess for the lord in order to get his land back."
          }
        },
        {
          id: "shr-2",
          title: "Shrek 2",
          releaseYear: 2004,
          rating: 7.3,
          chronologicalOrder: 3,
          releaseOrder: 2,
          timelineEra: "Far Far Away",
          runtimeTheatrical: 93,
          isMainSaga: true,
          trailerId: "xBgSfhp5Fxo",
          wikiSlug: "Shrek_2",
          synopsis: {
            id: "Shrek dan Fiona mengunjungi orang tua Fiona di Kerajaan Far Far Away, namun Ibu Peri merencanakan siasat memisahkan mereka dengan bantuan pembunuh bayaran Puss in Boots.",
            en: "Shrek and Fiona travel to the Kingdom of Far Far Away, where Fiona's parents are King and Queen, to celebrate their marriage."
          }
        },
        {
          id: "shr-3",
          title: "Shrek the Third",
          releaseYear: 2007,
          rating: 6.1,
          chronologicalOrder: 4,
          releaseOrder: 3,
          timelineEra: "Heir to the Throne",
          runtimeTheatrical: 93,
          isMainSaga: true,
          trailerId: "_MoIr7811cg",
          wikiSlug: "Shrek_the_Third",
          synopsis: {
            id: "Enggan menjadi raja menggantikan Raja Harold, Shrek berlayar mencari sepupu Fiona yang masih remaja, Artie, sementara Prince Charming merebut istana.",
            en: "Reluctantly designated as the heir to the land of Far, Far Away, Shrek hatches a plan to install the rebellious Artie as the new king."
          }
        },
        {
          id: "shr-4",
          title: "Shrek Forever After",
          releaseYear: 2010,
          rating: 6.3,
          chronologicalOrder: 5,
          releaseOrder: 4,
          timelineEra: "Rumpelstiltskin Alt",
          runtimeTheatrical: 93,
          isMainSaga: true,
          trailerId: "u7__TG7swg0",
          wikiSlug: "Shrek_Forever_After",
          synopsis: {
            id: "Merindukan masa lalunya sebagai ogre yang ditakuti, Shrek tertipu menandatangani kontrak sihir Rumpelstiltskin yang menghapus keberadaannya di Far Far Away.",
            en: "Rumpelstiltskin tricks a mid-life crisis burdened Shrek into allowing himself to be erased from existence and cast in a dark alternate timeline."
          }
        },
        {
          id: "shr-pib2",
          title: "Puss in Boots: The Last Wish",
          releaseYear: 2022,
          rating: 7.8,
          chronologicalOrder: 6,
          releaseOrder: 6,
          timelineEra: "9th Life",
          runtimeTheatrical: 102,
          isMainSaga: true,
          trailerId: "RqrXhwS33yc",
          wikiSlug: "Puss_in_Boots:_The_Last_Wish",
          synopsis: {
            id: "Setelah menghabiskan delapan dari sembilan nyawanya dan diburu serigala misterius Death, Puss berpetualang mencari Bintang Harapan Terakhir.",
            en: "When Puss in Boots discovers that his passion for adventure has taken its toll and he has burned through eight of his nine lives, he launches an epic journey."
          }
        }
      ]
    },

    "mad-max": {
      id: "mad-max",
      hasExtendedEdition: false,
      yearSpan: "1979 – 2024",
      wikiSlug: "Mad_Max:_Fury_Road",
      coverTitle: "MAD MAX SAGA",
      coverSubtitle: {
        id: "Wasteland, Max Rockatansky & Furiosa",
        en: "Wasteland, Max Rockatansky & Furiosa"
      },
      overview: {
        id: "Saga aksi pasca-apokaliptik penuh adrenalin karya George Miller di gurun Wasteland Australia—dari awal kehancuran peradaban Max Rockatansky hingga prekuel Furiosa yang bersambung tepat ke Fury Road.",
        en: "George Miller's high-octane post-apocalyptic saga in the Australian Wasteland—spanning Max Rockatansky's origin and Furiosa's revenge prequel leading directly into Fury Road."
      },
      movies: [
        {
          id: "mm-1",
          title: "Mad Max",
          releaseYear: 1979,
          rating: 6.8,
          chronologicalOrder: 1,
          releaseOrder: 1,
          timelineEra: "Pre-Collapse",
          runtimeTheatrical: 88,
          isMainSaga: true,
          trailerId: "caHnaRq8Qlg",
          wikiSlug: "Mad_Max",
          synopsis: {
            id: "Di Australia yang mulai runtuh akibat krisis energi, polisi patroli jalan raya Max Rockatansky memburu geng motor kejam yang membunuh keluarganya.",
            en: "In a self-destructing world, a vengeful Australian policeman sets out to stop a violent motorcycle gang."
          }
        },
        {
          id: "mm-2",
          title: "Mad Max 2: The Road Warrior",
          releaseYear: 1981,
          rating: 7.6,
          chronologicalOrder: 2,
          releaseOrder: 2,
          timelineEra: "The Wasteland",
          runtimeTheatrical: 96,
          isMainSaga: true,
          trailerId: "UlwtiOyaoo0",
          wikiSlug: "Mad_Max_2",
          synopsis: {
            id: "Mengembara sendirian di gurun tandus demi mencari bahan bakar, Max membantu komunitas kecil mempertahankan kilang minyak dari gerombolan perampok.",
            en: "In the post-apocalyptic Australian wasteland, a cynical drifter agrees to help a small, gasoline-rich community escape a horde of bandits."
          }
        },
        {
          id: "mm-3",
          title: "Mad Max Beyond Thunderdome",
          releaseYear: 1985,
          rating: 6.2,
          chronologicalOrder: 3,
          releaseOrder: 3,
          timelineEra: "Bartertown",
          runtimeTheatrical: 107,
          isMainSaga: false,
          trailerId: "G3lM2b6V8n1",
          wikiSlug: "Mad_Max_Beyond_Thunderdome",
          synopsis: {
            id: "Terbuang dari kota perdagangan Bartertown pimpinan Aunty Entity, Max diselamatkan sekelompok anak-anak yang menganggapnya sebagai penyelamat.",
            en: "After being exiled from the most advanced town in post-apocalyptic Australia, a drifter travels with a group of abandoned children to rebel against the town's queen."
          }
        },
        {
          id: "mm-furiosa",
          title: "Furiosa: A Mad Max Saga",
          releaseYear: 2024,
          rating: 7.5,
          chronologicalOrder: 4,
          releaseOrder: 5,
          timelineEra: "Pre-Fury Road",
          runtimeTheatrical: 148,
          isMainSaga: true,
          trailerId: "XJMuhwVlca4",
          wikiSlug: "Furiosa:_A_Mad_Max_Saga",
          synopsis: {
            id: "Diculik sejak kecil dari Green Place of Many Mothers, Furiosa muda bertahan hidup di antara panglima perang Dementus dan Immortan Joe.",
            en: "The origin story of renegade warrior Furiosa before her encounter and teamup with Mad Max."
          }
        },
        {
          id: "mm-4",
          title: "Mad Max: Fury Road",
          releaseYear: 2015,
          rating: 8.1,
          chronologicalOrder: 5,
          releaseOrder: 4,
          timelineEra: "Citadel Escape",
          runtimeTheatrical: 120,
          isMainSaga: true,
          trailerId: "hEJnMQG9ev8",
          wikiSlug: "Mad_Max:_Fury_Road",
          synopsis: {
            id: "Melanjutkan tepat setelah akhir Furiosa: Max Rockatansky bekerja sama dengan Imperator Furiosa melintasi gurun dengan truk War Rig demi membebaskan para tawanan Immortan Joe.",
            en: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners and a drifter named Max."
          }
        }
      ]
    }
  };

  var SAGA_ORDER = [
    "middle-earth",
    "wizarding-world",
    "infinity-saga",
    "multiverse-saga",
    "star-wars",
    "dune",
    "matrix",
    "planet-apes",
    "terminator",
    "alien-predator",
    "transformers",
    "dark-knight",
    "x-men",
    "spider-verse",
    "dceu",
    "the-boys",
    "breaking-bad",
    "godfather",
    "james-bond",
    "bourne",
    "kingsman",
    "knives-out",
    "fast-furious",
    "mission-impossible",
    "john-wick",
    "mad-max",
    "rurouni-kenshin",
    "pirates-caribbean",
    "jurassic-saga",
    "indiana-jones",
    "narnia",
    "maze-runner",
    "hunger-games",
    "back-to-future",
    "blade-runner",
    "men-in-black",
    "avatar",
    "monsterverse",
    "cloverfield",
    "insidious",
    "conjuring",
    "evil-dead",
    "quiet-place",
    "saw",
    "texas-chainsaw",
    "friday-13th",
    "chucky",
    "elm-street",
    "scream",
    "final-destination",
    "halloween",
    "demon-slayer",
    "attack-on-titan",
    "evangelion",
    "toy-story",
    "kung-fu-panda",
    "httyd",
    "despicable-me",
    "shrek"
  ];

  /* =========================================================================
   * 3. APPLICATION STATE & STORAGE
   * ========================================================================= */
  var STORAGE_KEY = "sfl_marathon_state_v1";
  var SAGAS_PER_PAGE = 5;
  var state = {
    lang: "id",
    activeSagaId: null,
    sortMode: "release", // default: release order on left
    filterMode: "all",
    editionMode: "theatrical",
    dailyHours: 3,
    watched: {},
    sliderIdx: 0,
    sagaQuery: "",
    sagaGenre: "all",
    sagaPage: 1,
    movieQuery: ""
  };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed.lang === "en" || parsed.lang === "id") state.lang = parsed.lang;
        if (parsed.sortMode === "chrono" || parsed.sortMode === "release") state.sortMode = parsed.sortMode;
        if (parsed.filterMode === "main" || parsed.filterMode === "all") state.filterMode = parsed.filterMode;
        if (parsed.editionMode === "extended" || parsed.editionMode === "theatrical") state.editionMode = parsed.editionMode;
        if (typeof parsed.dailyHours === "number" && parsed.dailyHours > 0) state.dailyHours = parsed.dailyHours;
        if (parsed.watched && typeof parsed.watched === "object") state.watched = parsed.watched;
      }
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        sortMode: state.sortMode,
        filterMode: state.filterMode,
        editionMode: state.editionMode,
        dailyHours: state.dailyHours,
        watched: state.watched
      }));
    } catch (e) {}
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.id[key] || key;
  }

  /* =========================================================================
   * 4. SAGA THEMATIC SVG LOGOS & PROCEDURAL POSTER FALLBACKS
   * ========================================================================= */
  function getSagaLogoSvg(sagaId) {
    var icons = {
      "middle-earth": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.5" stroke-dasharray="3 2"/></svg>',
      "wizarding-world": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12,3 21,20 3,20"/><circle cx="12" cy="14.2" r="4.6"/><line x1="12" y1="3" x2="12" y2="20"/></svg>',
      "infinity-saga": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.2 16L12 7.5 14.8 16M9.8 13.5h4.4"/></svg>',
      "multiverse-saga": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(-28 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(28 12 12)"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>',
      insidious: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="6" y="3" width="12" height="18" rx="1.5"/><rect x="9.5" y="6.5" width="5" height="14.5"/><circle cx="15.5" cy="12.5" r="1" fill="currentColor"/></svg>',
      conjuring: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3v18M6.5 9h11"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="3 2.5"/></svg>',
      saw: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 12c0-1.2 1-2 2-2 1.7 0 2.8 1.5 2.8 3.2 0 2.5-2.2 4.3-4.8 4.3-3.4 0-6-2.7-6-6 0-4.2 3.4-7.5 7.5-7.5 4.8 0 8.5 3.8 8.5 8.5"/></svg>',
      "texas-chainsaw": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L15 8"/><path d="M14 5l5 5-2.5 2.5-5-5z"/><path d="M7.5 15.5l2 2M10.5 12.5l2 2"/></svg>',
      "friday-13th": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6.5 5.5C6.5 4 9 3 12 3s5.5 1 5.5 2.5v6.5c0 4.5-2.8 8-5.5 9-2.7-1-5.5-4.5-5.5-9V5.5z"/><circle cx="9.8" cy="10.2" r="1" fill="currentColor"/><circle cx="14.2" cy="10.2" r="1" fill="currentColor"/><path d="M12 13.5v4.5M9.5 15.5h5"/></svg>',
      chucky: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5 9h14M5 15h14M8 6.5v5M12 6.5v5M16 6.5v5M8 12.5v5M12 12.5v5M16 12.5v5"/></svg>',
      "star-wars": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5 19L19 5M19 19L5 5"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>',
      "alien-predator": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><polygon points="12,4 19,17 5,17"/><circle cx="12" cy="5.5" r="1.2" fill="currentColor"/><circle cx="18" cy="16.5" r="1.2" fill="currentColor"/><circle cx="6" cy="16.5" r="1.2" fill="currentColor"/></svg>',
      transformers: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="4,5 20,5 17,19 12,16 7,19"/><path d="M9 10l3 2 3-2"/></svg>',
      "fast-furious": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 14l4-4"/><path d="M4.5 16.5a8.5 8.5 0 1 1 15 0"/><circle cx="12" cy="14" r="1.6" fill="currentColor"/></svg>',
      "mission-impossible": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="13" r="6.5"/><path d="M12 6.5c1-2.5 3.5-3 5-2"/><path d="M17 4.5l1.5-1.5M18.5 6.5h2"/></svg>',
      "john-wick": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',
      "elm-street": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 4c1 6 1.5 11 1 16M10 3c1 6.5 1.5 11.5 1 17M14 3c1 6.5 1.5 11.5 1 17M18 4c1 6 1.5 11 1 16"/></svg>',
      scream: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M7 9c0-3.5 2.2-6 5-6s5 2.5 5 6c0 4.5-2.2 11.5-5 11.5S7 13.5 7 9z"/><ellipse cx="10" cy="9.5" rx="1" ry="1.6"/><ellipse cx="14" cy="9.5" rx="1" ry="1.6"/><ellipse cx="12" cy="15.5" rx="1.1" ry="2.2"/></svg>',
      "final-destination": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 3h10M7 21h10M8 3c0 5 4 6.5 4 9s-4 4-4 9M16 3c0 5-4 6.5-4 9s4 4 4 9"/></svg>',
      halloween: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 4v2.5"/><ellipse cx="12" cy="13.5" rx="8" ry="6.5"/><path d="M9 12l1.5-1.5L12 12M15 12l-1.5-1.5L12 12M9 16l1.5 1 1.5-1 1.5 1 1.5-1"/></svg>',
      monsterverse: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 17l3-9 3 4 2-7 2 7 3-4 3 9z"/></svg>',
      "hunger-games": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M8 14c2.5-1 5-3.5 7-6l1.5 1.5c-1.5 3-4 5.5-7 6.5"/><path d="M7 17L17 7"/></svg>',
      "breaking-bad": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5l-4.5 9.5A1.5 1.5 0 0 0 6.8 19.5h10.4a1.5 1.5 0 0 0 1.3-2L14 8V3"/><path d="M8 14h8"/></svg>',
      godfather: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5 7h14M12 7v5M8 12h8M9 12l-1 8M15 12l1 8"/><circle cx="12" cy="4.5" r="1.3"/></svg>',
      dune: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="16.5" cy="7.5" r="3"/><path d="M3 16c4-3 8-3 12 0s4 3 6 1"/><path d="M3 20c5-2.5 9-2.5 18 0"/></svg>',
      matrix: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 4v16M10 7v13M14 4v12M18 8v12"/><circle cx="6" cy="14" r="1" fill="currentColor"/><circle cx="14" cy="10" r="1" fill="currentColor"/></svg>',
      "planet-apes": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5L12 8.5l3.5 6M9.8 12.5h4.4"/></svg>',
      terminator: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7 9c0-3.2 2.2-5.5 5-5.5s5 2.3 5 5.5v4l-2 2.5v3.5H9v-3.5L7 13V9z"/><circle cx="9.8" cy="10.5" r="1.1" fill="currentColor"/><circle cx="14.2" cy="10.5" r="1.1"/></svg>',
      "dark-knight": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 12c3-2 5-2 7 0l2-4 2 4c2-2 4-2 7 0-3 1.5-5 3.5-6 6-1.5-1.5-2.5-1.5-3 0-.5-1.5-1.5-1.5-3 0-1-2.5-3-4.5-6-6z"/></svg>',
      "x-men": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/></svg>',
      "spider-verse": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.2"/><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"/></svg>',
      "pirates-caribbean": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="9.5" r="4.5"/><path d="M7 18.5l10-4M17 18.5l-10-4"/><circle cx="10.5" cy="9" r="0.8" fill="currentColor"/><circle cx="13.5" cy="9" r="0.8" fill="currentColor"/></svg>',
      "jurassic-saga": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M9 15l1.5-5 3.5-1 1.5 2-2 1.5V15"/></svg>',
      "indiana-jones": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 14.5c4.5 1.5 11.5 1.5 16 0"/><path d="M7.5 14l1-5.5c.4-1.5 6.6-1.5 7 0l1 5.5"/></svg>',
      "evil-dead": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="6" y="4" width="12" height="16" rx="1.5"/><path d="M9 9h6M9 13h6M10 16.5h4"/></svg>',
      "quiet-place": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M11 6L7 10H4v4h3l4 4V6z"/><path d="M15.5 9.5l4 5M19.5 9.5l-4 5"/></svg>',
      "toy-story": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12,3 14.7,8.8 21,9.6 16.4,14 17.6,20.3 12,17.2 6.4,20.3 7.6,14 3,9.6 9.3,8.8"/></svg>',
      "kung-fu-panda": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a4.25 4.25 0 0 1 0 8.5 4.25 4.25 0 0 0 0 8.5"/><circle cx="12" cy="7.8" r="1" fill="currentColor"/><circle cx="12" cy="16.2" r="1"/></svg>',
      httyd: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14c3-4 6-5 8-2 2-3 5-2 8 2-2.5 1-4.5 2.5-6 5l-2-2-2 2c-1.5-2.5-3.5-4-6-5z"/><path d="M9 8l3-3 3 3"/></svg>',
      "demon-slayer": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M5 19L19 5"/><path d="M14 6l4 4"/><circle cx="12" cy="12" r="8.5" stroke-dasharray="4 3"/></svg>',
      "attack-on-titan": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M5 4h14v7c0 5-7 9-7 9s-7-4-7-9V4z"/><path d="M9 8l6 7M15 8l-6 7"/></svg>',
      evangelion: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12,3 20,18 4,18"/><polygon points="12,21 17,11 7,11"/></svg>',
      "rurouni-kenshin": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/><circle cx="12" cy="12" r="8.5"/></svg>',
      "james-bond": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4"/></svg>',
      bourne: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4" y="6" width="16" height="12" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M14 10h4M14 14h3"/></svg>',
      "knives-out": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 4v6M12 14v6M4 12h6M14 12h6M6.5 6.5l4 4M13.5 13.5l4 4M17.5 6.5l-4 4M10.5 13.5l-4 4"/></svg>',
      cloverfield: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="7.5" r="3"/><circle cx="8" cy="15" r="3"/><circle cx="16" cy="15" r="3"/></svg>',
      "back-to-future": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13,2 5,14 12,14 11,22 19,10 12,10"/></svg>',
      "blade-runner": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3.5v5"/></svg>',
      "men-in-black": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3" y="9" width="7.5" height="5" rx="1.5"/><rect x="13.5" y="9" width="7.5" height="5" rx="1.5"/><path d="M10.5 11h3"/></svg>',
      avatar: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3C7 8 6 14 12 21c6-7 5-13 0-18z"/><path d="M12 7v12M9 12l3-2 3 2"/></svg>',
      dceu: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="6,5 18,5 21,10 12,20 3,10"/><path d="M8 10h8l-4 5z"/></svg>',
      "the-boys": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12,3 14.5,9 21,9.5 16,14 17.5,20.5 12,17 6.5,20.5 8,14 3,9.5 9.5,9"/><path d="M9 12h6"/></svg>',
      kingsman: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 4a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z"/><path d="M12 11v7a2 2 0 0 1-4 0"/></svg>',
      narnia: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 17h16l-2-9-4 4-2-6-2 6-4-4-2 9z"/></svg>',
      "maze-runner": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 4v8h4V8h4v8H8"/></svg>',
      "despicable-me": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M4 12h4.5M15.5 12H20"/></svg>',
      shrek: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="13" r="6.5"/><path d="M6.5 8.5L4 5M17.5 8.5L20 5"/><circle cx="9.8" cy="12" r="0.9" fill="currentColor"/><circle cx="14.2" cy="12" r="0.9" fill="currentColor"/></svg>',
      "mad-max": '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3.5v6M4.6 16.2l5.2-3M19.4 16.2l-5.2-3"/></svg>'
    };
    return icons[sagaId] || icons["middle-earth"];
  }

  var SAGA_PALETTES = {
    "middle-earth": { c1: "#2a1d08", c2: "#091d16", accent: "#f59e0b", secondary: "#34d399" },
    "wizarding-world": { c1: "#22103b", c2: "#0a1729", accent: "#c084fc", secondary: "#38bdf8" },
    "infinity-saga": { c1: "#2c0b12", c2: "#161129", accent: "#f87171", secondary: "#fbbf24" },
    "multiverse-saga": { c1: "#072622", c2: "#18102e", accent: "#34d399", secondary: "#22d3ee" },
    insidious: { c1: "#2a0714", c2: "#140924", accent: "#fb7185", secondary: "#c084fc" },
    conjuring: { c1: "#261506", c2: "#081420", accent: "#f59e0b", secondary: "#38bdf8" },
    saw: { c1: "#2b0607", c2: "#1d1404", accent: "#ef4444", secondary: "#eab308" },
    "texas-chainsaw": { c1: "#2b0d04", c2: "#121a07", accent: "#fb923c", secondary: "#a3e635" },
    "friday-13th": { c1: "#072212", c2: "#22080d", accent: "#4ade80", secondary: "#f87171" },
    chucky: { c1: "#29070d", c2: "#081524", accent: "#f87171", secondary: "#38bdf8" },
    "star-wars": { c1: "#07182c", c2: "#260911", accent: "#38bdf8", secondary: "#f87171" },
    "alien-predator": { c1: "#0b1f09", c2: "#061412", accent: "#a3e635", secondary: "#10b981" },
    transformers: { c1: "#0a1733", c2: "#261206", accent: "#60a5fa", secondary: "#fb923c" },
    "fast-furious": { c1: "#291206", c2: "#111622", accent: "#fb923c", secondary: "#94a3b8" },
    "mission-impossible": { c1: "#290a0d", c2: "#071e26", accent: "#f87171", secondary: "#22d3ee" },
    "john-wick": { c1: "#230a2e", c2: "#241906", accent: "#e879f9", secondary: "#fbbf24" },
    "elm-street": { c1: "#2b080a", c2: "#071f10", accent: "#ef4444", secondary: "#22c55e" },
    scream: { c1: "#141821", c2: "#24080c", accent: "#e2e8f0", secondary: "#f87171" },
    "final-destination": { c1: "#081b2b", c2: "#260812", accent: "#38bdf8", secondary: "#fb7185" },
    halloween: { c1: "#291105", c2: "#08142b", accent: "#fb923c", secondary: "#60a5fa" },
    monsterverse: { c1: "#061d2e", c2: "#26090c", accent: "#38bdf8", secondary: "#f87171" },
    "hunger-games": { c1: "#291905", c2: "#240909", accent: "#fbbf24", secondary: "#f87171" },
    "breaking-bad": { c1: "#082414", c2: "#241e06", accent: "#4ade80", secondary: "#facc15" },
    godfather: { c1: "#241a07", c2: "#1f080a", accent: "#eab308", secondary: "#ef4444" },
    dune: { c1: "#2b1305", c2: "#071a29", accent: "#fb923c", secondary: "#38bdf8" },
    matrix: { c1: "#052414", c2: "#09170a", accent: "#10b981", secondary: "#84cc16" },
    "planet-apes": { c1: "#122408", c2: "#071a24", accent: "#a3e635", secondary: "#38bdf8" },
    terminator: { c1: "#29070b", c2: "#071a29", accent: "#f87171", secondary: "#38bdf8" },
    "dark-knight": { c1: "#091429", c2: "#1e1608", accent: "#60a5fa", secondary: "#f59e0b" },
    "x-men": { c1: "#261d06", c2: "#08172e", accent: "#facc15", secondary: "#60a5fa" },
    "spider-verse": { c1: "#2b0714", c2: "#061f29", accent: "#fb7185", secondary: "#22d3ee" },
    "pirates-caribbean": { c1: "#261706", c2: "#061a26", accent: "#f59e0b", secondary: "#38bdf8" },
    "jurassic-saga": { c1: "#241c06", c2: "#082112", accent: "#facc15", secondary: "#4ade80" },
    "indiana-jones": { c1: "#261405", c2: "#121f08", accent: "#f59e0b", secondary: "#a3e635" },
    "evil-dead": { c1: "#2b0608", c2: "#241005", accent: "#ef4444", secondary: "#fb923c" },
    "quiet-place": { c1: "#071929", c2: "#260811", accent: "#38bdf8", secondary: "#fb7185" },
    "toy-story": { c1: "#081d33", c2: "#261d06", accent: "#38bdf8", secondary: "#facc15" },
    "kung-fu-panda": { c1: "#261805", c2: "#072116", accent: "#fbbf24", secondary: "#34d399" },
    httyd: { c1: "#1d0c2e", c2: "#072118", accent: "#c084fc", secondary: "#34d399" },
    "demon-slayer": { c1: "#062418", c2: "#26080c", accent: "#10b981", secondary: "#f87171" },
    "attack-on-titan": { c1: "#29070a", c2: "#141821", accent: "#ef4444", secondary: "#94a3b8" },
    evangelion: { c1: "#220a33", c2: "#132408", accent: "#c084fc", secondary: "#a3e635" },
    "rurouni-kenshin": { c1: "#2b0711", c2: "#161922", accent: "#fb7185", secondary: "#cbd5e1" },
    "james-bond": { c1: "#241b06", c2: "#0e131c", accent: "#facc15", secondary: "#94a3b8" },
    bourne: { c1: "#071a2b", c2: "#111622", accent: "#38bdf8", secondary: "#94a3b8" },
    "knives-out": { c1: "#261705", c2: "#260811", accent: "#fbbf24", secondary: "#fb7185" },
    cloverfield: { c1: "#072412", c2: "#071929", accent: "#4ade80", secondary: "#38bdf8" },
    "back-to-future": { c1: "#071d33", c2: "#2b1205", accent: "#38bdf8", secondary: "#fb923c" },
    "blade-runner": { c1: "#062229", c2: "#291105", accent: "#22d3ee", secondary: "#fb923c" },
    "men-in-black": { c1: "#132407", c2: "#11151c", accent: "#a3e635", secondary: "#e2e8f0" },
    avatar: { c1: "#06222b", c2: "#081730", accent: "#22d3ee", secondary: "#60a5fa" },
    dceu: { c1: "#091833", c2: "#241b06", accent: "#60a5fa", secondary: "#facc15" },
    "the-boys": { c1: "#2b070c", c2: "#08162e", accent: "#f87171", secondary: "#60a5fa" },
    kingsman: { c1: "#241506", c2: "#1e1806", accent: "#f59e0b", secondary: "#facc15" },
    narnia: { c1: "#081f30", c2: "#241a06", accent: "#7dd3fc", secondary: "#fbbf24" },
    "maze-runner": { c1: "#122407", c2: "#291205", accent: "#a3e635", secondary: "#fb923c" },
    "despicable-me": { c1: "#261f05", c2: "#081830", accent: "#facc15", secondary: "#60a5fa" },
    shrek: { c1: "#132607", c2: "#241705", accent: "#a3e635", secondary: "#fbbf24" },
    "mad-max": { c1: "#2b1204", c2: "#26080a", accent: "#fb923c", secondary: "#f87171" }
  };

  function buildFallbackPosterDataUri(sagaId, title, year) {
    var pal = SAGA_PALETTES[sagaId] || SAGA_PALETTES["middle-earth"];
    var cleanTitle = String(title || "CINEMA").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    var words = cleanTitle.split(" ");
    var lines = [];
    var cur = "";
    for (var i = 0; i < words.length; i++) {
      if ((cur + " " + words[i]).trim().length <= 16) {
        cur = (cur + " " + words[i]).trim();
      } else {
        if (cur) lines.push(cur);
        cur = words[i];
      }
    }
    if (cur) lines.push(cur);
    lines = lines.slice(0, 4);

    var textSvg = "";
    var startY = 250 - (lines.length - 1) * 12;
    for (var j = 0; j < lines.length; j++) {
      textSvg += '<text x="150" y="' + (startY + j * 24) + '" text-anchor="middle" fill="#f8fafc" font-family="Georgia,serif" font-weight="700" font-size="18" letter-spacing="0.5">' + lines[j] + "</text>";
    }

    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">' +
        "<defs>" +
          '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="' + pal.c1 + '"/>' +
            '<stop offset="100%" stop-color="' + pal.c2 + '"/>' +
          "</linearGradient>" +
        "</defs>" +
        '<rect width="300" height="450" fill="url(#g)"/>' +
        '<rect x="14" y="14" width="272" height="422" rx="14" fill="none" stroke="' + pal.accent + '" stroke-opacity="0.38" stroke-width="1.5"/>' +
        '<circle cx="150" cy="135" r="46" fill="' + pal.accent + '" fill-opacity="0.12" stroke="' + pal.accent + '" stroke-opacity="0.55" stroke-width="1.8"/>' +
        '<circle cx="150" cy="135" r="24" fill="none" stroke="' + pal.secondary + '" stroke-opacity="0.5" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        textSvg +
        '<text x="150" y="388" text-anchor="middle" fill="' + pal.accent + '" font-family="monospace" font-weight="700" font-size="14" letter-spacing="3">' + (year || "") + "</text>" +
        '<text x="150" y="412" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="10" letter-spacing="2">SATU FILM LAGI</text>' +
      "</svg>";

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  var wikiPosterCache = {};
  function fetchSingleWikiThumb(slug) {
    return fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + slug)
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        var thumb = data && data.thumbnail && data.thumbnail.source;
        return thumb ? thumb.replace(/\/\d+px-/, "/500px-") : null;
      })
      .catch(function () { return null; });
  }

  function hydrateWikiPosters() {
    var imgs = document.querySelectorAll("img[data-wiki]");
    imgs.forEach(function (img) {
      var slug = img.getAttribute("data-wiki");
      if (!slug) return;
      if (wikiPosterCache[slug]) {
        if (wikiPosterCache[slug] !== "NONE") img.src = wikiPosterCache[slug];
        return;
      }
      fetchSingleWikiThumb(slug).then(function (url) {
        if (url) {
          wikiPosterCache[slug] = url;
          img.src = url;
        } else {
          var altSlug = slug.replace(/_\(film\)$/, "");
          if (altSlug !== slug) {
            fetchSingleWikiThumb(altSlug).then(function (altUrl) {
              if (altUrl) {
                wikiPosterCache[slug] = altUrl;
                img.src = altUrl;
              } else {
                wikiPosterCache[slug] = "NONE";
              }
            });
          } else {
            wikiPosterCache[slug] = "NONE";
          }
        }
      });
    });
  }

  /* =========================================================================
   * 5. HELPER METRICS
   * ========================================================================= */
  function formatDuration(mins) {
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    if (state.lang === "en") return h + "h " + m + "m";
    return h + "j " + m + "m";
  }

  function getMovieRuntime(saga, movie) {
    if (saga.hasExtendedEdition && state.editionMode === "extended" && movie.runtimeExtended) {
      return movie.runtimeExtended;
    }
    return movie.runtimeTheatrical;
  }

  function getSagaStats(saga) {
    var totalMovies = saga.movies.length;
    var watchedCount = 0;
    var totalMins = 0;
    var remainingMins = 0;
    var ratingSum = 0;
    var ratingCount = 0;

    for (var i = 0; i < totalMovies; i++) {
      var m = saga.movies[i];
      var rt = getMovieRuntime(saga, m);
      totalMins += rt;
      if (state.watched[m.id]) {
        watchedCount++;
      } else {
        remainingMins += rt;
      }
      if (typeof m.rating === "number") {
        ratingSum += m.rating;
        ratingCount++;
      }
    }

    var pct = totalMovies > 0 ? Math.round((watchedCount / totalMovies) * 100) : 0;
    var avgRating = ratingCount > 0 ? (ratingSum / ratingCount).toFixed(1) : "TBA";
    return {
      totalMovies: totalMovies,
      watchedCount: watchedCount,
      totalMins: totalMins,
      remainingMins: remainingMins,
      pct: pct,
      avgRating: avgRating
    };
  }

  /* =========================================================================
   * 6. RENDER HEADER
   * ========================================================================= */
  function renderHeader() {
    var headerInner = document.getElementById("header-inner");
    if (!headerInner) return;

    var langSwitchHtml =
      '<div class="inline-flex items-center rounded-xl p-0.5 bg-slate-900/90 border border-white/15 shrink-0">' +
        '<button type="button" data-lang="id" class="px-2.5 py-1 rounded-lg font-mono-code text-[11px] font-bold transition ' +
          (state.lang === "id" ? "accent-btn shadow-sm" : "text-slate-400 hover:text-white") + '">ID</button>' +
        '<button type="button" data-lang="en" class="px-2.5 py-1 rounded-lg font-mono-code text-[11px] font-bold transition ' +
          (state.lang === "en" ? "accent-btn shadow-sm" : "text-slate-400 hover:text-white") + '">EN</button>' +
      "</div>";

    if (!state.activeSagaId) {
      headerInner.className = "max-w-5xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2";
      headerInner.innerHTML =
        '<div class="flex items-center gap-2 min-w-0">' +
          '<span class="w-8 h-8 rounded-xl accent-pill flex items-center justify-center shrink-0">' +
            '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>' +
          "</span>" +
          '<span class="font-cinzel text-xs sm:text-sm font-extrabold tracking-wider text-white truncate">SATU FILM LAGI</span>' +
          '<span class="font-mono-code text-[10px] font-bold px-1.5 py-0.5 rounded accent-pill shrink-0">SFL</span>' +
        "</div>" +
        langSwitchHtml;
    } else {
      headerInner.className = "max-w-5xl mx-auto px-3 sm:px-6 h-14 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2";
      headerInner.innerHTML =
        '<button type="button" id="back-home-btn" class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-slate-100 transition shrink-0">' +
          '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>' +
          '<span>' + t("back") + "</span>" +
        "</button>" +
        '<div class="flex items-center justify-center gap-1.5 min-w-0 px-1">' +
          '<span class="font-cinzel text-[11px] sm:text-sm font-extrabold tracking-wider text-white truncate">SATU FILM LAGI</span>' +
          '<span class="hidden sm:inline-block font-mono-code text-[10px] font-bold px-1.5 py-0.5 rounded accent-pill shrink-0">SFL</span>' +
        "</div>" +
        langSwitchHtml;
    }
  }

  /* =========================================================================
   * 7. HOME VIEW (AUTO-SCROLLING POSTER SLIDER + COMPACT SAGA LIST)
   * ========================================================================= */
  var autoScrollTimer = null;
  var autoScrollPaused = false;
  var virtualScrollX = 0;

  function stopAutoSlider() {
    if (autoScrollTimer) {
      cancelAnimationFrame(autoScrollTimer);
      autoScrollTimer = null;
    }
  }

  function startAutoSlider() {
    stopAutoSlider();
    var track = document.getElementById("saga-slider-track");
    if (!track) return;
    virtualScrollX = track.scrollLeft;

    function tick() {
      if (!state.activeSagaId && track && !autoScrollPaused) {
        var maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll > 4) {
          virtualScrollX += 0.45;
          if (virtualScrollX >= maxScroll) {
            virtualScrollX = 0;
          }
          track.scrollLeft = virtualScrollX;
        }
      } else if (track) {
        virtualScrollX = track.scrollLeft;
      }
      autoScrollTimer = requestAnimationFrame(tick);
    }
    autoScrollTimer = requestAnimationFrame(tick);
  }

  function renderHomeView() {
    var main = document.getElementById("main-view");
    if (!main) return;

    var q = (state.sagaQuery || "").trim().toLowerCase();
    var activeGenre = state.sagaGenre || "all";
    var filteredSagaIds = SAGA_ORDER.filter(function (id) {
      var genres = SAGA_GENRES[id] || [];
      if (activeGenre !== "all" && genres.indexOf(activeGenre) === -1) return false;
      if (!q) return true;
      var s = SAGAS[id];
      var sub = (s.coverSubtitle[state.lang] || s.coverSubtitle.id || "").toLowerCase();
      var ov = (s.overview && (s.overview[state.lang] || s.overview.id) || "").toLowerCase();
      return s.coverTitle.toLowerCase().indexOf(q) !== -1 || sub.indexOf(q) !== -1 || ov.indexOf(q) !== -1;
    });

    var totalPages = Math.max(1, Math.ceil(filteredSagaIds.length / SAGAS_PER_PAGE));
    if (state.sagaPage > totalPages) state.sagaPage = totalPages;
    if (state.sagaPage < 1) state.sagaPage = 1;
    var startIdx = (state.sagaPage - 1) * SAGAS_PER_PAGE;
    var pageSagaIds = filteredSagaIds.slice(startIdx, startIdx + SAGAS_PER_PAGE);

    var sliderCardsHtml = "";
    var listRowsHtml = "";

    for (var i = 0; i < SAGA_ORDER.length; i++) {
      var sagaId = SAGA_ORDER[i];
      var saga = SAGAS[sagaId];
      var stats = getSagaStats(saga);
      var fallbackSrc = buildFallbackPosterDataUri(sagaId, saga.coverTitle, saga.yearSpan);

      sliderCardsHtml +=
        '<div data-open-saga="' + sagaId + '" data-hover-saga="' + sagaId + '" class="snap-start shrink-0 w-[188px] sm:w-[215px] glass-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col">' +
          '<div class="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">' +
            '<img src="' + fallbackSrc + '" data-wiki="' + saga.wikiSlug + '" alt="' + saga.coverTitle + '" class="w-full h-full object-cover transition duration-500 group-hover:scale-105" />' +
            '<div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent"></div>' +
            '<div class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-lg bg-slate-950/80 border border-white/15 font-mono-code text-[10px] font-bold text-amber-300">★ ' + stats.avgRating + "</div>" +
            '<div class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-lg bg-slate-950/80 border border-white/15 font-mono-code text-[10px] text-slate-200">' + stats.totalMovies + " " + t("filmsUnit") + "</div>" +
            '<div class="absolute bottom-2.5 inset-x-2.5">' +
              '<p class="font-mono-code text-[10px] text-slate-300 mb-0.5">' + saga.yearSpan + "</p>" +
              '<h3 class="font-cinzel text-xs sm:text-sm font-extrabold text-white leading-snug line-clamp-2">' + saga.coverTitle + "</h3>" +
            "</div>" +
          "</div>" +
          '<div class="p-2.5 bg-slate-950/40">' +
            '<div class="flex items-center justify-between text-[10px] font-mono-code text-slate-300 mb-1">' +
              "<span>" + stats.watchedCount + "/" + stats.totalMovies + " " + t("watched") + "</span>" +
              '<span class="font-bold text-white">' + stats.pct + "%</span>" +
            "</div>" +
            '<div class="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">' +
              '<div class="h-full rounded-full accent-btn transition-all duration-300" style="width:' + stats.pct + '%"></div>' +
            "</div>" +
          "</div>" +
        "</div>";
    }

    for (var k = 0; k < pageSagaIds.length; k++) {
      var vId = pageSagaIds[k];
      var vSaga = SAGAS[vId];
      var vStats = getSagaStats(vSaga);
      var vFallbackSrc = buildFallbackPosterDataUri(vId, vSaga.coverTitle, vSaga.yearSpan);
      var vSub = vSaga.coverSubtitle[state.lang] || vSaga.coverSubtitle.id;
      var vGenres = (SAGA_GENRES[vId] || []).slice(0, 2);
      var genreBadgesHtml = "";
      for (var gIdx = 0; gIdx < vGenres.length; gIdx++) {
        var gObj = GENRE_FILTERS.find(function (item) { return item.id === vGenres[gIdx]; });
        if (gObj) {
          genreBadgesHtml += '<span class="font-mono-code text-[9px] uppercase px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">' + t(gObj.labelKey) + "</span>";
        }
      }

      listRowsHtml +=
        '<div data-open-saga="' + vId + '" data-hover-saga="' + vId + '" class="stagger-card glass-card rounded-2xl p-3 sm:p-3.5 flex items-center gap-3.5 cursor-pointer group" style="animation-delay:' + Math.min(k * 35, 200) + 'ms">' +
          '<div class="w-14 sm:w-16 aspect-[2/3] rounded-xl overflow-hidden shrink-0 bg-slate-900 border border-white/10">' +
            '<img src="' + vFallbackSrc + '" data-wiki="' + vSaga.wikiSlug + '" alt="' + vSaga.coverTitle + '" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" />' +
          "</div>" +
          '<div class="min-w-0 flex-1">' +
            '<div class="flex flex-wrap items-center gap-1.5 mb-1">' +
              '<span class="font-mono-code text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-slate-200">' + vStats.totalMovies + " " + t("filmsUnit") + " • " + formatDuration(vStats.totalMins) + "</span>" +
              '<span class="font-mono-code text-[10px] px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/30 text-amber-300 font-bold">★ ' + vStats.avgRating + "</span>" +
              genreBadgesHtml +
            "</div>" +
            '<h3 class="font-cinzel text-sm sm:text-base font-extrabold text-white truncate group-hover:text-amber-300 transition">' + vSaga.coverTitle + "</h3>" +
            '<p class="text-xs text-slate-400 truncate mb-2">' + vSub + "</p>" +
            '<div class="flex items-center gap-2.5">' +
              '<div class="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">' +
                '<div class="h-full rounded-full accent-btn" style="width:' + vStats.pct + '%"></div>' +
              "</div>" +
              '<span class="font-mono-code text-[10px] text-slate-300 shrink-0">' + vStats.watchedCount + "/" + vStats.totalMovies + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="shrink-0 w-8 h-8 rounded-xl bg-white/5 group-hover:bg-white/15 border border-white/10 flex items-center justify-center text-slate-300 transition">' +
            '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>' +
          "</div>" +
        "</div>";
    }

    if (pageSagaIds.length === 0) {
      listRowsHtml =
        '<div class="glass-panel rounded-2xl p-6 text-center text-xs sm:text-sm text-slate-300">' +
          t("noResults") +
        "</div>";
    }

    var genreChipsHtml = "";
    for (var gf = 0; gf < GENRE_FILTERS.length; gf++) {
      var gItem = GENRE_FILTERS[gf];
      var isSelected = activeGenre === gItem.id;
      genreChipsHtml +=
        '<button type="button" data-saga-genre="' + gItem.id + '" class="shrink-0 px-3 py-1.5 rounded-xl font-mono-code text-[11px] font-bold border transition ' +
          (isSelected
            ? "accent-btn border-transparent shadow-sm"
            : "glass-panel text-slate-300 hover:text-white border-white/10") + '">' +
          t(gItem.labelKey) +
        "</button>";
    }

    var paginationHtml = "";
    if (filteredSagaIds.length > SAGAS_PER_PAGE) {
      var hasPrev = state.sagaPage > 1;
      var hasNext = state.sagaPage < totalPages;
      paginationHtml =
        '<div class="mt-4 flex items-center justify-between gap-2 glass-panel rounded-2xl p-2.5">' +
          '<button type="button" id="saga-prev-page" ' + (hasPrev ? "" : "disabled") + ' class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ' +
            (hasPrev ? "bg-white/10 hover:bg-white/20 text-white" : "bg-white/5 text-slate-500 cursor-not-allowed") + '">' +
            '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>' +
            "<span>" + t("prevPage") + "</span>" +
          "</button>" +
          '<span class="font-mono-code text-xs text-slate-300">' + t("pageLabel") + ' <strong class="text-white">' + state.sagaPage + "</strong> / " + totalPages + "</span>" +
          '<button type="button" id="saga-next-page" ' + (hasNext ? "" : "disabled") + ' class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ' +
            (hasNext ? "accent-btn shadow-md hover:opacity-95" : "bg-white/5 text-slate-500 cursor-not-allowed") + '">' +
            "<span>" + t("nextPage") + "</span>" +
            '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>' +
          "</button>" +
        "</div>";
    }

    main.innerHTML =
      '<section class="mb-7">' +
        '<div class="flex items-end justify-between gap-3 mb-3.5">' +
          "<div>" +
            '<div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full glass-panel mb-2">' +
              '<span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>' +
              '<span class="font-mono-code text-[10px] tracking-widest text-slate-300">' + t("heroTag") + "</span>" +
            "</div>" +
            '<h1 class="font-cinzel text-lg sm:text-2xl font-extrabold text-white tracking-wide">' + t("heroTitle") + "</h1>" +
          "</div>" +
          '<div class="flex items-center gap-1.5 shrink-0">' +
            '<button type="button" id="slider-prev-btn" aria-label="Previous" class="w-9 h-9 rounded-xl glass-panel hover:bg-white/15 flex items-center justify-center text-slate-200 transition">' +
              '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>' +
            "</button>" +
            '<button type="button" id="slider-next-btn" aria-label="Next" class="w-9 h-9 rounded-xl glass-panel hover:bg-white/15 flex items-center justify-center text-slate-200 transition">' +
              '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>' +
            "</button>" +
          "</div>" +
        "</div>" +
        '<div id="saga-slider-track" class="flex gap-3.5 overflow-x-auto no-scrollbar pb-2 select-none">' +
          sliderCardsHtml +
        "</div>" +
      "</section>" +
      "<section>" +
        '<div class="flex items-center justify-between mb-3">' +
          '<div class="flex items-center gap-2">' +
            '<span class="w-2 h-2 rounded-full bg-amber-400"></span>' +
            '<h2 class="font-mono-code text-xs font-bold tracking-widest text-slate-200">' + t("listTitle") + "</h2>" +
          "</div>" +
          '<span class="font-mono-code text-xs text-slate-400">' + filteredSagaIds.length + " " + t("sagaUnit") + "</span>" +
        "</div>" +
        /* Saga Search Input */
        '<div class="relative mb-2.5">' +
          '<span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">' +
            '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          "</span>" +
          '<input id="saga-search-input" type="text" value="' + (state.sagaQuery || "").replace(/"/g, "&quot;") + '" placeholder="' + t("searchSagaPlaceholder") + '" class="w-full h-11 pl-10 pr-20 rounded-xl glass-panel text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400/50 transition" />' +
          (state.sagaQuery
            ? '<button type="button" id="clear-saga-search" class="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-mono-code text-[10px] text-slate-200">' + t("clearSearch") + "</button>"
            : "") +
        "</div>" +
        /* Genre Filter Pills */
        '<div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-3">' +
          genreChipsHtml +
        "</div>" +
        /* Limited 5-item Saga List */
        '<div id="saga-list-grid" class="grid grid-cols-1 gap-3">' +
          listRowsHtml +
        "</div>" +
        paginationHtml +
      "</section>";

    var sagaSearchInput = document.getElementById("saga-search-input");
    if (sagaSearchInput) {
      sagaSearchInput.addEventListener("input", function (e) {
        var pos = e.target.selectionStart;
        state.sagaQuery = e.target.value;
        state.sagaPage = 1;
        renderHomeView();
        var reInput = document.getElementById("saga-search-input");
        if (reInput) {
          reInput.focus();
          reInput.setSelectionRange(pos, pos);
        }
      });
    }
    var clearSagaBtn = document.getElementById("clear-saga-search");
    if (clearSagaBtn) {
      clearSagaBtn.addEventListener("click", function () {
        state.sagaQuery = "";
        state.sagaPage = 1;
        renderHomeView();
      });
    }

    var prevPageBtn = document.getElementById("saga-prev-page");
    if (prevPageBtn) {
      prevPageBtn.addEventListener("click", function () {
        if (state.sagaPage > 1) {
          state.sagaPage--;
          renderHomeView();
        }
      });
    }
    var nextPageBtn = document.getElementById("saga-next-page");
    if (nextPageBtn) {
      nextPageBtn.addEventListener("click", function () {
        if (state.sagaPage < totalPages) {
          state.sagaPage++;
          renderHomeView();
        }
      });
    }

    var track = document.getElementById("saga-slider-track");
    if (track) {
      track.addEventListener("mouseenter", function () { autoScrollPaused = true; });
      track.addEventListener("mouseleave", function () { autoScrollPaused = false; });
      track.addEventListener("touchstart", function () { autoScrollPaused = true; }, { passive: true });
      track.addEventListener("touchend", function () {
        setTimeout(function () { autoScrollPaused = false; }, 1800);
      }, { passive: true });
    }

    var prevBtn = document.getElementById("slider-prev-btn");
    var nextBtn = document.getElementById("slider-next-btn");
    if (prevBtn && track) {
      prevBtn.addEventListener("click", function () {
        autoScrollPaused = true;
        virtualScrollX = Math.max(0, track.scrollLeft - 230);
        track.scrollTo({ left: virtualScrollX, behavior: "smooth" });
        setTimeout(function () { autoScrollPaused = false; }, 2200);
      });
    }
    if (nextBtn && track) {
      nextBtn.addEventListener("click", function () {
        autoScrollPaused = true;
        var maxScroll = track.scrollWidth - track.clientWidth;
        virtualScrollX = track.scrollLeft + 230 >= maxScroll ? 0 : track.scrollLeft + 230;
        track.scrollTo({ left: virtualScrollX, behavior: "smooth" });
        setTimeout(function () { autoScrollPaused = false; }, 2200);
      });
    }

    hydrateWikiPosters();
    startAutoSlider();
  }

  /* =========================================================================
   * 8. TIMELINE VIEW
   * ========================================================================= */
  function renderTimelineView() {
    stopAutoSlider();
    var main = document.getElementById("main-view");
    var saga = SAGAS[state.activeSagaId];
    if (!main || !saga) return;

    var stats = getSagaStats(saga);
    var mq = (state.movieQuery || "").trim().toLowerCase();
    var filtered = saga.movies.filter(function (m) {
      var passScope = state.filterMode === "main" ? m.isMainSaga : true;
      if (!passScope) return false;
      if (!mq) return true;
      var syn = (m.synopsis[state.lang] || m.synopsis.id || "").toLowerCase();
      return (
        m.title.toLowerCase().indexOf(mq) !== -1 ||
        String(m.releaseYear).indexOf(mq) !== -1 ||
        (m.timelineEra || "").toLowerCase().indexOf(mq) !== -1 ||
        syn.indexOf(mq) !== -1
      );
    });

    filtered.sort(function (a, b) {
      if (state.sortMode === "chrono") {
        return a.chronologicalOrder - b.chronologicalOrder;
      }
      return a.releaseOrder - b.releaseOrder;
    });

    var estDays = stats.remainingMins === 0
      ? t("doneLabel")
      : Math.max(1, Math.ceil(stats.remainingMins / (state.dailyHours * 60))) + " " + t("daysUnit");

    var editionHtml = "";
    if (saga.hasExtendedEdition) {
      editionHtml =
        "<div>" +
          '<p class="font-mono-code text-[10px] tracking-widest text-slate-400 mb-1.5">' + t("editionLabel") + "</p>" +
          '<div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-950/75 border border-white/10">' +
            '<button type="button" data-edition="theatrical" class="py-2 rounded-lg text-xs font-bold transition ' +
              (state.editionMode === "theatrical" ? "accent-btn" : "text-slate-300 hover:text-white") + '">' + t("theatrical") + "</button>" +
            '<button type="button" data-edition="extended" class="py-2 rounded-lg text-xs font-bold transition ' +
              (state.editionMode === "extended" ? "accent-btn" : "text-slate-300 hover:text-white") + '">' + t("extended") + "</button>" +
          "</div>" +
        "</div>";
    }

    var cardsHtml = "";
    for (var i = 0; i < filtered.length; i++) {
      var m = filtered[i];
      var isWatched = !!state.watched[m.id];
      var isSeries = m.mediaType === "series";
      var rt = getMovieRuntime(saga, m);
      var seqLabel = isWatched ? "OK" : ("#" + String(i + 1).padStart(2, "0"));
      var fallbackPoster = buildFallbackPosterDataUri(saga.id, m.title, m.releaseYear);
      var ratingStr = typeof m.rating === "number" ? ("★ " + m.rating.toFixed(1) + " / 10") : "★ TBA";
      var synText = m.synopsis[state.lang] || m.synopsis.id;
      var durationLabel = isSeries ? formatDuration(rt) + " (" + rt + " mnt)" : (rt + " mnt");

      cardsHtml +=
        '<div class="relative pl-11 sm:pl-14 pb-6 stagger-card" style="animation-delay:' + Math.min(i * 30, 300) + 'ms">' +
          (i < filtered.length - 1 ? '<div class="absolute left-[17px] sm:left-[21px] top-10 bottom-0 w-0.5 bg-white/15"></div>' : "") +
          '<div class="absolute left-0 top-1 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono-code text-xs font-bold border ' +
            (isWatched ? "bg-emerald-500 text-slate-950 border-emerald-300 shadow-lg shadow-emerald-500/30" : "glass-panel text-slate-200 border-white/20") + '">' +
            seqLabel +
          "</div>" +

          '<article class="glass-card rounded-2xl p-3.5 sm:p-5">' +
            /* Top Row: Poster on Left, Tags + Rating + Title (Year) + Phase + Runtime on Right */
            '<div class="flex items-start gap-3.5 sm:gap-4 mb-3.5">' +
              '<div class="w-24 sm:w-28 aspect-[2/3] rounded-xl overflow-hidden shrink-0 bg-slate-900 border border-white/15 shadow-lg">' +
                '<img src="' + fallbackPoster + '" data-wiki="' + m.wikiSlug + '" alt="' + m.title + '" class="w-full h-full object-cover" />' +
              "</div>" +

              '<div class="min-w-0 flex-1">' +
                '<div class="flex flex-wrap items-center gap-1.5 mb-2">' +
                  '<span class="font-mono-code text-[10px] font-bold px-2 py-0.5 rounded-md ' +
                    (m.isMainSaga ? "accent-pill" : "bg-white/10 border border-white/15 text-slate-300") + '">' +
                    (m.isMainSaga ? t("mainTag") : t("spinTag")) +
                  "</span>" +
                  (isSeries
                    ? '<span class="font-mono-code text-[10px] font-bold px-2 py-0.5 rounded-md bg-cyan-500/15 border border-cyan-400/40 text-cyan-300">' + t("seriesTag") + "</span>"
                    : "") +
                  '<span class="font-mono-code text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/35 text-amber-300">' +
                    ratingStr +
                  "</span>" +
                "</div>" +

                '<h3 class="text-base sm:text-lg font-bold text-white leading-snug mb-2">' +
                  m.title + ' <span style="color:var(--accent-primary)">(' + m.releaseYear + ")</span>" +
                "</h3>" +

                '<div class="flex flex-wrap items-center gap-1.5">' +
                  '<span class="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-slate-950/75 border border-white/10 text-slate-300">' +
                    m.timelineEra +
                  "</span>" +
                  '<span class="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-slate-950/75 border border-white/10 text-slate-300">' +
                    durationLabel +
                  "</span>" +
                "</div>" +
              "</div>" +
            "</div>" +

            /* Synopsis Box */
            '<div class="rounded-xl bg-slate-950/60 border border-white/10 p-3 sm:p-3.5 mb-3.5">' +
              '<p class="font-mono-code text-[10px] tracking-widest text-slate-400 mb-1">' + t("synopsisLabel") + "</p>" +
              '<p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + synText + "</p>" +
            "</div>" +

            /* Action Buttons: Strictly Side-by-Side Single Row (grid-cols-2) */
            '<div class="grid grid-cols-2 gap-2.5">' +
              '<button type="button" data-trailer-movie="' + m.id + '" class="h-10 px-3 rounded-xl accent-btn text-xs flex items-center justify-center gap-1.5 shadow-md hover:opacity-95 transition whitespace-nowrap">' +
                '<svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>' +
                '<span class="truncate">' + t("watchTrailer") + "</span>" +
              "</button>" +

              '<button type="button" data-toggle-watch="' + m.id + '" class="h-10 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition whitespace-nowrap ' +
                (isWatched
                  ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                  : "bg-slate-950/70 hover:bg-white/10 border-white/15 text-slate-200") + '">' +
                (isWatched
                  ? '<svg class="w-3.5 h-3.5 shrink-0 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>'
                  : '<svg class="w-3.5 h-3.5 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>') +
                '<span class="truncate">' + (isWatched ? t("alreadyWatched") : t("markWatched")) + "</span>" +
              "</button>" +
            "</div>" +
          "</article>" +
        "</div>";
    }

    if (filtered.length === 0) {
      cardsHtml =
        '<div class="glass-panel rounded-2xl p-6 text-center text-xs sm:text-sm text-slate-300">' +
          t("noResults") +
        "</div>";
    }

    var overviewText = (saga.overview && (saga.overview[state.lang] || saga.overview.id)) || "";

    main.innerHTML =
      /* Saga Dashboard Panel */
      '<section class="glass-panel rounded-2xl p-4 sm:p-6 mb-6">' +
        '<div class="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-white/10">' +
          '<div class="flex items-center gap-3 min-w-0">' +
            '<div class="w-11 h-11 rounded-xl accent-pill flex items-center justify-center shrink-0">' +
              getSagaLogoSvg(saga.id) +
            "</div>" +
            '<div class="min-w-0">' +
              '<h1 class="font-cinzel text-base sm:text-xl font-extrabold text-white truncate">' + saga.coverTitle + "</h1>" +
              '<p class="text-xs text-slate-300 truncate">' + (saga.coverSubtitle[state.lang] || saga.coverSubtitle.id) + "</p>" +
            "</div>" +
          "</div>" +
          '<button type="button" id="reset-progress-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-xs font-semibold text-rose-200 transition">' +
            '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>' +
            "<span>" + t("reset") + "</span>" +
          "</button>" +
        "</div>" +

        /* Short Saga Overview Box */
        (overviewText
          ? '<div class="rounded-xl bg-slate-950/55 border border-white/10 p-3 sm:p-3.5 mb-4">' +
              '<p class="font-mono-code text-[10px] tracking-widest mb-1" style="color:var(--accent-primary)">' + t("sagaOverviewLabel") + "</p>" +
              '<p class="text-xs sm:text-sm text-slate-200 leading-relaxed">' + overviewText + "</p>" +
            "</div>"
          : "") +

        /* Controls Grid */
        '<div class="grid grid-cols-1 sm:grid-cols-2 ' + (saga.hasExtendedEdition ? "lg:grid-cols-3" : "") + ' gap-3.5 mb-4">' +
          "<div>" +
            '<p class="font-mono-code text-[10px] tracking-widest text-slate-400 mb-1.5">' + t("watchOrder") + "</p>" +
            '<div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-950/75 border border-white/10">' +
              '<button type="button" data-sort="release" class="py-2 rounded-lg text-xs font-bold transition ' +
                (state.sortMode === "release" ? "accent-btn" : "text-slate-300 hover:text-white") + '">' + t("releaseOrder") + "</button>" +
              '<button type="button" data-sort="chrono" class="py-2 rounded-lg text-xs font-bold transition ' +
                (state.sortMode === "chrono" ? "accent-btn" : "text-slate-300 hover:text-white") + '">' + t("chronologicalOrder") + "</button>" +
            "</div>" +
          "</div>" +

          "<div>" +
            '<p class="font-mono-code text-[10px] tracking-widest text-slate-400 mb-1.5">' + t("filterFilm") + "</p>" +
            '<div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-950/75 border border-white/10">' +
              '<button type="button" data-filter="all" class="py-2 rounded-lg text-xs font-bold transition ' +
                (state.filterMode === "all" ? "accent-btn" : "text-slate-300 hover:text-white") + '">' + t("allFilms") + "</button>" +
              '<button type="button" data-filter="main" class="py-2 rounded-lg text-xs font-bold transition ' +
                (state.filterMode === "main" ? "accent-btn" : "text-slate-300 hover:text-white") + '">' + t("mainSagaOnly") + "</button>" +
            "</div>" +
          "</div>" +

          editionHtml +
        "</div>" +

        /* Progress & Duration Metrics Panel */
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' +
          '<div class="rounded-xl bg-slate-950/60 border border-white/10 p-3.5">' +
            '<div class="flex items-center justify-between mb-1.5">' +
              '<span class="font-mono-code text-[10px] tracking-widest text-slate-400">' + t("marathonProgress") + "</span>" +
              '<span class="font-mono-code text-xs font-bold text-white">' + stats.pct + "%</span>" +
            "</div>" +
            '<p class="text-sm font-bold text-white mb-2">' + stats.watchedCount + " / " + stats.totalMovies + " " + t("filmsUnit") + "</p>" +
            '<div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">' +
              '<div class="h-full rounded-full accent-btn transition-all duration-300" style="width:' + stats.pct + '%"></div>' +
            "</div>" +
          "</div>" +

          '<div class="rounded-xl bg-slate-950/60 border border-white/10 p-3.5">' +
            '<span class="font-mono-code text-[10px] tracking-widest text-slate-400 block mb-1.5">' + t("remainingTime") + "</span>" +
            '<p class="text-sm sm:text-base font-bold text-white">' + formatDuration(stats.remainingMins) + "</p>" +
            '<p class="text-[11px] text-slate-400 mt-0.5">' + t("fromTotal") + " " + formatDuration(stats.totalMins) + "</p>" +
          "</div>" +

          '<div class="rounded-xl bg-slate-950/60 border border-white/10 p-3.5">' +
            '<label for="daily-hours-input" class="font-mono-code text-[10px] tracking-widest text-slate-400 block mb-1.5">' + t("dailyTarget") + "</label>" +
            '<div class="flex items-center justify-between gap-2">' +
              '<input id="daily-hours-input" type="number" min="1" max="24" value="' + state.dailyHours + '" class="w-16 h-8 px-2.5 rounded-lg bg-slate-900 border border-white/15 font-mono-code text-xs font-bold text-white focus:outline-none" />' +
              '<span class="text-xs text-slate-300">' + t("estFinish") + ' <strong class="text-white">' + estDays + "</strong></span>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>" +

      /* Timeline Section Title & Movie Search */
      '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">' +
        '<div class="flex items-center justify-between sm:justify-start gap-2.5">' +
          '<div class="flex items-center gap-2">' +
            '<span class="w-2 h-2 rounded-full" style="background:var(--accent-primary)"></span>' +
            '<h2 class="text-xs sm:text-sm font-bold text-white">' +
              (state.sortMode === "chrono" ? t("timelineHeaderChrono") : t("timelineHeaderRelease")) +
            "</h2>" +
          "</div>" +
          '<span class="font-mono-code text-xs px-2.5 py-0.5 rounded-lg glass-panel text-slate-300">' + filtered.length + " " + t("filmsUnit") + "</span>" +
        "</div>" +

        '<div class="relative w-full sm:w-72">' +
          '<span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">' +
            '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
          "</span>" +
          '<input id="movie-search-input" type="text" value="' + (state.movieQuery || "").replace(/"/g, "&quot;") + '" placeholder="' + t("searchMoviePlaceholder") + '" class="w-full h-9 pl-8 pr-14 rounded-xl glass-panel text-xs text-white placeholder-slate-400 focus:outline-none transition" />' +
          (state.movieQuery
            ? '<button type="button" id="clear-movie-search" class="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 font-mono-code text-[10px] text-slate-200">' + t("clearSearch") + "</button>"
            : "") +
        "</div>" +
      "</div>" +

      /* Vertical Timeline List */
      "<div>" + cardsHtml + "</div>";

    var movieSearchInput = document.getElementById("movie-search-input");
    if (movieSearchInput) {
      movieSearchInput.addEventListener("input", function (e) {
        var pos = e.target.selectionStart;
        state.movieQuery = e.target.value;
        renderTimelineView();
        var reInput = document.getElementById("movie-search-input");
        if (reInput) {
          reInput.focus();
          reInput.setSelectionRange(pos, pos);
        }
      });
    }
    var clearMovieBtn = document.getElementById("clear-movie-search");
    if (clearMovieBtn) {
      clearMovieBtn.addEventListener("click", function () {
        state.movieQuery = "";
        renderTimelineView();
      });
    }

    var dailyInput = document.getElementById("daily-hours-input");
    if (dailyInput) {
      dailyInput.addEventListener("change", function (e) {
        var val = parseInt(e.target.value, 10);
        if (!isNaN(val) && val >= 1 && val <= 24) {
          state.dailyHours = val;
          saveState();
          renderTimelineView();
        }
      });
    }

    hydrateWikiPosters();
  }

  /* =========================================================================
   * 9. NAVIGATION & SMOOTH TRANSITIONS
   * ========================================================================= */
  function setActiveTheme(sagaId) {
    document.body.setAttribute("data-franchise", sagaId || "middle-earth");
    bgThemeId = sagaId || "middle-earth";
  }

  function switchViewWithTransition(nextSagaId) {
    var main = document.getElementById("main-view");
    if (!main) return;
    main.classList.add("leaving");

    setTimeout(function () {
      state.activeSagaId = nextSagaId;
      state.movieQuery = "";
      setActiveTheme(nextSagaId);
      renderHeader();
      if (nextSagaId) {
        renderTimelineView();
      } else {
        renderHomeView();
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(function () {
        main.classList.remove("leaving");
      });
    }, 150);
  }

  /* =========================================================================
   * 10. TRAILER MODAL CONTROLS
   * ========================================================================= */
  function openTrailerModal(movieId) {
    var saga = SAGAS[state.activeSagaId];
    if (!saga) return;
    var movie = saga.movies.find(function (m) { return m.id === movieId; });
    if (!movie) return;

    var modal = document.getElementById("trailer-modal");
    var iframe = document.getElementById("trailer-iframe");
    var titleEl = document.getElementById("modal-title");
    var synEl = document.getElementById("modal-synopsis");
    var ytLink = document.getElementById("modal-yt-link");
    var ytText = document.getElementById("modal-yt-text");

    if (titleEl) titleEl.textContent = movie.title + " (" + movie.releaseYear + ")";
    if (synEl) synEl.textContent = movie.synopsis[state.lang] || movie.synopsis.id;
    if (ytText) ytText.textContent = t("openYoutube");
    if (ytLink) ytLink.href = "https://www.youtube.com/watch?v=" + movie.trailerId;
    if (iframe) iframe.src = "https://www.youtube.com/embed/" + movie.trailerId + "?autoplay=1&rel=0";
    if (modal) modal.classList.remove("hidden");
  }

  function closeTrailerModal() {
    var modal = document.getElementById("trailer-modal");
    var iframe = document.getElementById("trailer-iframe");
    if (iframe) iframe.src = "";
    if (modal) modal.classList.add("hidden");
  }

  /* =========================================================================
   * 11. EVENT DELEGATION
   * ========================================================================= */
  function bindEvents() {
    document.addEventListener("click", function (e) {
      var langBtn = e.target.closest("[data-lang]");
      if (langBtn) {
        state.lang = langBtn.getAttribute("data-lang");
        saveState();
        var footerDesc = document.getElementById("footer-desc");
        if (footerDesc) footerDesc.textContent = t("footerDesc");
        renderHeader();
        if (state.activeSagaId) renderTimelineView();
        else renderHomeView();
        return;
      }

      var backBtn = e.target.closest("#back-home-btn");
      if (backBtn) {
        switchViewWithTransition(null);
        return;
      }

      var openSagaCard = e.target.closest("[data-open-saga]");
      if (openSagaCard) {
        switchViewWithTransition(openSagaCard.getAttribute("data-open-saga"));
        return;
      }

      var genreBtn = e.target.closest("[data-saga-genre]");
      if (genreBtn) {
        state.sagaGenre = genreBtn.getAttribute("data-saga-genre");
        state.sagaPage = 1;
        renderHomeView();
        return;
      }

      var sortBtn = e.target.closest("[data-sort]");
      if (sortBtn) {
        state.sortMode = sortBtn.getAttribute("data-sort");
        saveState();
        renderTimelineView();
        return;
      }

      var filterBtn = e.target.closest("[data-filter]");
      if (filterBtn) {
        state.filterMode = filterBtn.getAttribute("data-filter");
        saveState();
        renderTimelineView();
        return;
      }

      var editionBtn = e.target.closest("[data-edition]");
      if (editionBtn) {
        state.editionMode = editionBtn.getAttribute("data-edition");
        saveState();
        renderTimelineView();
        return;
      }

      var resetBtn = e.target.closest("#reset-progress-btn");
      if (resetBtn && state.activeSagaId) {
        var saga = SAGAS[state.activeSagaId];
        if (saga) {
          saga.movies.forEach(function (m) { delete state.watched[m.id]; });
          saveState();
          renderTimelineView();
        }
        return;
      }

      var trailerBtn = e.target.closest("[data-trailer-movie]");
      if (trailerBtn) {
        openTrailerModal(trailerBtn.getAttribute("data-trailer-movie"));
        return;
      }

      var watchBtn = e.target.closest("[data-toggle-watch]");
      if (watchBtn) {
        var mId = watchBtn.getAttribute("data-toggle-watch");
        state.watched[mId] = !state.watched[mId];
        if (!state.watched[mId]) delete state.watched[mId];
        saveState();
        renderTimelineView();
        return;
      }

      if (e.target.closest("#close-modal-btn") || e.target.id === "trailer-modal") {
        closeTrailerModal();
      }
    });

    document.addEventListener("mouseover", function (e) {
      if (!state.activeSagaId) {
        var hovered = e.target.closest("[data-hover-saga]");
        if (hovered) {
          var id = hovered.getAttribute("data-hover-saga");
          if (id && id !== bgThemeId) {
            setActiveTheme(id);
            renderHeader();
          }
        }
      }
    });
  }

  /* =========================================================================
   * 12. ANIMATED MOVIE-THEMED BACKGROUND CANVAS
   * ========================================================================= */
  var bgThemeId = "middle-earth";
  function initAnimatedBackground() {
    var canvas = document.getElementById("theme-bg");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var w = 0;
    var h = 0;
    var particles = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (var i = 0; i < 42; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.0005,
        vy: -0.0002 - Math.random() * 0.0006,
        phase: Math.random() * Math.PI * 2
      });
    }

    function drawFrame(now) {
      var tSec = now * 0.001;
      var pal = SAGA_PALETTES[bgThemeId] || SAGA_PALETTES["middle-earth"];

      var grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, pal.c1);
      grad.addColorStop(1, pal.c2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      var cx = w * 0.5;
      var cy = h * 0.45;
      var minDim = Math.min(w, h);

      // Radial ambient glow
      var glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, minDim * 0.55);
      glow.addColorStop(0, pal.accent + "28");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Thematic center geometry
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tSec * 0.08);
      ctx.strokeStyle = pal.accent + "35";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, minDim * 0.25, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(-tSec * 0.14);
      ctx.strokeStyle = pal.secondary + "28";
      ctx.setLineDash([8, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, minDim * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Floating atmospheric particles
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;

        var alpha = 0.25 + 0.35 * Math.sin(tSec * 2 + p.phase);
        ctx.fillStyle = i % 2 === 0 ? pal.accent : pal.secondary;
        ctx.globalAlpha = Math.max(0.1, alpha);
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(drawFrame);
    }

    requestAnimationFrame(drawFrame);
  }

  /* =========================================================================
   * 13. INITIALIZE APP
   * ========================================================================= */
  try {
    loadState();
    setActiveTheme("middle-earth");
    var footerDesc = document.getElementById("footer-desc");
    if (footerDesc) footerDesc.textContent = t("footerDesc");
    renderHeader();
    renderHomeView();
    bindEvents();
    initAnimatedBackground();
  } catch (err) {
    var banner = document.getElementById("error-banner");
    if (banner) {
      banner.classList.remove("hidden");
      banner.textContent = "Init Error: " + err.message;
    }
  }
})();
