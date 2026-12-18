(() => {
  const STORAGE_KEY = "tripOrganizerV2Data_v2";
  const PHOTO_CACHE_KEY = "tripOrganizerV2PhotoCache_v1";

  const PACKING_CATEGORIES = [
    { key: "clothing", label: "Clothing" },
    { key: "toiletries", label: "Toiletries" },
    { key: "documents", label: "Documents" },
    { key: "tech", label: "Tech" },
    { key: "destination gear", label: "Destination Gear" }
  ];

  const EXPENSE_CATEGORIES = [
    { key: "transport", label: "Transport", share: 0.25 },
    { key: "stay", label: "Stay", share: 0.35 },
    { key: "food", label: "Food", share: 0.20 },
    { key: "activities", label: "Activities", share: 0.15 },
    { key: "shopping", label: "Shopping", share: 0.05 }
  ];

  const STYLE_RATES_USD = {
    budget: 40,
    standard: 100,
    comfort: 220
  };

  const CURRENCIES = {
    USD: { symbol: "$", defaultRate: 1 },
    INR: { symbol: "₹", defaultRate: 84 },
    EUR: { symbol: "€", defaultRate: 0.92 },
    GBP: { symbol: "£", defaultRate: 0.79 }
  };

  // Pastel themes only (no navy blue or yellow)
  const THEMES = {
    mint: {
      bg: "#edf9f3",
      border: "#ccebd9",
      accent: "#3b9b8f",
      gradient: "linear-gradient(135deg, #dff5ea 0%, #eef9f4 100%)"
    },
    peach: {
      bg: "#fff1ea",
      border: "#f6d5c5",
      accent: "#d97560",
      gradient: "linear-gradient(135deg, #ffe5d8 0%, #fff4ee 100%)"
    },
    sky: {
      bg: "#eef6ff",
      border: "#cde2fb",
      accent: "#5593cf",
      gradient: "linear-gradient(135deg, #dfeeff 0%, #f1f7ff 100%)"
    },
    lavender: {
      bg: "#f3efff",
      border: "#dfd6fa",
      accent: "#8374c4",
      gradient: "linear-gradient(135deg, #eae3ff 0%, #f6f3ff 100%)"
    },
    rose: {
      bg: "#fdf0f3",
      border: "#f3d2dc",
      accent: "#c96f86",
      gradient: "linear-gradient(135deg, #fbe2e8 0%, #fef3f6 100%)"
    },
    mist: {
      bg: "#f4f5f7",
      border: "#dfe3e8",
      accent: "#6b7684",
      gradient: "linear-gradient(135deg, #eaedf1 0%, #f7f8fa 100%)"
    }
  };

  const COUNTRIES = [
    {
      id: "india",
      name: "India",
      flag: "🇮🇳",
      factor: 0.6,
      climate: "mild",
      theme: "peach",
      wiki: "India",
      photo: "https://loremflickr.com/800/450/india,palace",
      famousFor: "Vibrant heritage forts, diverse regional cuisines, Himalayan passes, and coastal retreats.",
      bestTime: "October to March",
      weatherTip: "Pleasant winters across plains; pack breathable layers and a light jacket for cool evenings.",
      goodToKnow: "Check e-Visa rules and carry small cash notes for local markets and auto-rickshaws.",
      places: [
        {
          id: "taj-mahal",
          name: "Taj Mahal (Agra)",
          climate: "mild",
          emoji: "🕌",
          theme: "peach",
          wiki: "Taj_Mahal",
          photo: "https://loremflickr.com/800/450/tajmahal,agra",
          famousFor: "Iconic white-marble Mughal mausoleum glowing at sunrise beside the Yamuna River.",
          bestTime: "October to March",
          weatherTip: "Cool, misty mornings and mild sunny afternoons—pack a light jacket and walking shoes."
        },
        {
          id: "hawa-mahal",
          name: "Hawa Mahal (Jaipur)",
          climate: "mild",
          emoji: "🏯",
          theme: "rose",
          wiki: "Hawa_Mahal",
          photo: "https://loremflickr.com/800/450/hawamahal,jaipur",
          famousFor: "The pink sandstone Palace of Winds with 953 honeycomb lattice windows.",
          bestTime: "November to February",
          weatherTip: "Warm sunny days and crisp evenings—bring comfortable walking shoes and a light cardigan."
        },
        {
          id: "goa-beaches",
          name: "Goa beaches",
          climate: "mild",
          emoji: "🌴",
          theme: "mint",
          wiki: "Goa",
          photo: "https://loremflickr.com/800/450/goa,beach",
          famousFor: "Golden Arabian Sea beaches, palm-lined shacks, and relaxed Portuguese-era quarters.",
          bestTime: "November to February",
          weatherTip: "Breezy coastal sunshine with mild evenings—bring a light jacket for late beach nights."
        },
        {
          id: "kerala-backwaters",
          name: "Kerala backwaters",
          climate: "tropical",
          emoji: "🛶",
          theme: "mint",
          wiki: "Kerala_backwaters",
          photo: "https://loremflickr.com/800/450/kerala,backwaters",
          famousFor: "Tranquil palm-fringed lagoons, traditional kettuvallam houseboats, and spice gardens.",
          bestTime: "September to March",
          weatherTip: "Warm, humid tropical air with sudden showers—pack quick-dry clothes, raincoat, and bug spray."
        },
        {
          id: "ladakh",
          name: "Ladakh",
          climate: "cold",
          emoji: "🏔️",
          theme: "sky",
          wiki: "Ladakh",
          photo: "https://loremflickr.com/800/450/ladakh,himalayas",
          famousFor: "High-altitude turquoise lakes, dramatic mountain passes, and cliffside Buddhist monasteries.",
          bestTime: "May to September",
          weatherTip: "Thin, freezing mountain air—wear warm sweaters, thermal wear, coat, gloves, hat, and scarf."
        }
      ]
    },
    {
      id: "japan",
      name: "Japan",
      flag: "🇯🇵",
      factor: 1.4,
      climate: "mild",
      theme: "rose",
      wiki: "Japan",
      photo: "https://loremflickr.com/800/450/japan,temple",
      famousFor: "Cherry blossoms, bullet trains, serene shrines, neon cities, and world-class cuisine.",
      bestTime: "March to May & October to November",
      weatherTip: "Mild springs and autumns with cool nights—pack comfortable walking shoes and a light jacket.",
      goodToKnow: "Grab an IC transit card (Suica/Pasmo) at arrival and carry some cash for smaller shrines and eateries.",
      places: [
        {
          id: "mount-fuji",
          name: "Mount Fuji",
          climate: "mild",
          emoji: "🗻",
          theme: "sky",
          wiki: "Mount_Fuji",
          photo: "https://loremflickr.com/800/450/mountfuji,japan",
          famousFor: "Japan's snow-capped sacred peak reflected across the scenic Fuji Five Lakes.",
          bestTime: "July to August (climbing) & October to February (views)",
          weatherTip: "Crisp lakeside breezes and cooler high-elevation air—bring a light jacket and sturdy shoes."
        },
        {
          id: "kyoto-temples",
          name: "Kyoto temples",
          climate: "mild",
          emoji: "⛩️",
          theme: "rose",
          wiki: "Kiyomizu-dera",
          photo: "https://loremflickr.com/800/450/kyoto,temple",
          famousFor: "Vermilion torii gates, wooden pagodas, bamboo groves, and historic geisha lanes.",
          bestTime: "March to May & October to November",
          weatherTip: "Gentle seasonal temperatures with stone steps—pack comfortable walking shoes and a light jacket."
        },
        {
          id: "tokyo",
          name: "Tokyo",
          climate: "mild",
          emoji: "🗼",
          theme: "lavender",
          wiki: "Tokyo",
          photo: "https://loremflickr.com/800/450/tokyo,city",
          famousFor: "Futuristic skylines, Shibuya Crossing, tranquil Meiji Shrine, and bustling food alleys.",
          bestTime: "March to May & September to November",
          weatherTip: "Mild city days with heavy walking—supportive sneakers and a light jacket are ideal."
        },
        {
          id: "osaka-castle",
          name: "Osaka Castle",
          climate: "mild",
          emoji: "🏯",
          theme: "peach",
          wiki: "Osaka_Castle",
          photo: "https://loremflickr.com/800/450/osaka,castle",
          famousFor: "Grand white-and-gold samurai fortress surrounded by moats and cherry-blossom parks.",
          bestTime: "March to May & October to November",
          weatherTip: "Pleasant breezy castle grounds—pack comfortable walking shoes and a light outer layer."
        }
      ]
    },
    {
      id: "france",
      name: "France",
      flag: "🇫🇷",
      factor: 1.5,
      climate: "mild",
      theme: "lavender",
      wiki: "France",
      photo: "https://loremflickr.com/800/450/france,paris",
      famousFor: "Art museums, riverside boulevards, Mediterranean beaches, pastry cafes, and medieval abbeys.",
      bestTime: "April to June & September to October",
      weatherTip: "Mild, breezy weather with occasional light showers—pack a light jacket and walking shoes.",
      goodToKnow: "Verify Schengen entry rules and bring a Type E European plug adapter.",
      places: [
        {
          id: "eiffel-tower",
          name: "Eiffel Tower (Paris)",
          climate: "mild",
          emoji: "🗼",
          theme: "lavender",
          wiki: "Eiffel_Tower",
          photo:"https://www.google.com/imgres?q=eiffel%20tower&imgurl=https%3A%2F%2Fwww.aparisguide.com%2Feiffeltower%2Feiffel-tower003.jpg&imgrefurl=https%3A%2F%2Fwww.aparisguide.com%2Feiffeltower%2F&docid=C_CucGwkVc2daM&tbnid=o8hhv-k9qteAnM&vet=12ahUKEwj2g4jFvNmYAxUkS2wGHTuaDDUQnPAOegQIZRAA..i&w=850&h=567&hcb=2&ved=2ahUKEwj2g4jFvNmYAxUkS2wGHTuaDDUQnPAOegQIZRAA",
          famousFor: "Iconic wrought-iron Parisian landmark sparkling beside the Seine River.",
          bestTime: "April to June & September to October",
          weatherTip: "Breezy along the Seine and upper decks—pack a light jacket and comfortable walking shoes."
        },
        {
          id: "louvre-museum",
          name: "Louvre Museum",
          climate: "mild",
          emoji: "🖼️",
          theme: "peach",
          wiki: "Louvre",
          photo: "https://loremflickr.com/800/450/louvre,paris",
          famousFor: "The glass pyramid entrance and the world's largest art collection including the Mona Lisa.",
          bestTime: "April to June & September to November",
          weatherTip: "Miles of museum galleries indoors and mild courtyard breezes—wear comfortable walking shoes."
        },
        {
          id: "french-riviera",
          name: "French Riviera (Nice)",
          climate: "mild",
          emoji: "🌊",
          theme: "sky",
          wiki: "Nice",
          photo: "https://loremflickr.com/800/450/nice,riviera",
          famousFor: "Azure Mediterranean waters, Promenade des Anglais, and pastel Old Town alleys.",
          bestTime: "May to June & September to October",
          weatherTip: "Sunny coastal days with gentle evening sea breezes—bring walking shoes and a light jacket."
        },
        {
          id: "mont-saint-michel",
          name: "Mont Saint-Michel",
          climate: "mild",
          emoji: "🏰",
          theme: "mint",
          wiki: "Mont-Saint-Michel",
          photo: "https://loremflickr.com/800/450/montsaintmichel,france",
          famousFor: "Dramatic tidal island crowned by a soaring Gothic abbey in Normandy.",
          bestTime: "May to September",
          weatherTip: "Windy coastal causeway and steep stone stairs—pack a light windbreaker and walking shoes."
        }
      ]
    },
    {
      id: "italy",
      name: "Italy",
      flag: "🇮🇹",
      factor: 1.3,
      climate: "mild",
      theme: "peach",
      wiki: "Italy",
      photo: "https://loremflickr.com/800/450/italy,rome",
      famousFor: "Ancient Roman ruins, Renaissance art, winding canals, cliffside coastlines, and pasta.",
      bestTime: "April to June & September to October",
      weatherTip: "Pleasant sunny afternoons and cooler mornings—pack a light jacket and shoes for cobblestones.",
      goodToKnow: "Pack modest shoulder/knee cover for churches and validate regional train tickets before boarding.",
      places: [
        {
          id: "colosseum",
          name: "Colosseum (Rome)",
          climate: "mild",
          emoji: "🏛️",
          theme: "peach",
          wiki: "Colosseum",
          photo: "https://loremflickr.com/800/450/colosseum,rome",
          famousFor: "Monumental ancient Roman amphitheatre standing at the heart of the Eternal City.",
          bestTime: "April to May & September to October",
          weatherTip: "Mild sunshine on open ruins—wear supportive walking shoes and carry a light jacket."
        },
        {
          id: "venice-canals",
          name: "Venice canals",
          climate: "mild",
          emoji: "🚤",
          theme: "sky",
          wiki: "Grand_Canal_(Venice)",
          photo: "https://loremflickr.com/800/450/venice,canals",
          famousFor: "Gondola rides, arched stone bridges, St. Mark's Square, and car-free lagoon islands.",
          bestTime: "April to May & September to November",
          weatherTip: "Cool misty mornings over the lagoon—pack a light jacket and comfortable walking shoes."
        },
        {
          id: "florence",
          name: "Florence",
          climate: "mild",
          emoji: "🎨",
          theme: "rose",
          wiki: "Florence",
          photo: "https://loremflickr.com/800/450/florence,italy",
          famousFor: "Brunelleschi's Duomo dome, Uffizi masterpieces, Ponte Vecchio, and Tuscan hills.",
          bestTime: "April to June & September to October",
          weatherTip: "Crisp mornings and sunny piazzas—bring comfortable walking shoes and a light jacket."
        },
        {
          id: "amalfi-coast",
          name: "Amalfi Coast",
          climate: "mild",
          emoji: "🍋",
          theme: "mint",
          wiki: "Amalfi_Coast",
          photo: "https://loremflickr.com/800/450/amalfi,coast",
          famousFor: "Pastel cliffside villages, lemon groves, and sparkling Tyrrhenian Sea views.",
          bestTime: "May to June & September to October",
          weatherTip: "Steep village staircases and breezy boat rides—pack good walking shoes and a light jacket."
        }
      ]
    },
    {
      id: "switzerland",
      name: "Switzerland",
      flag: "🇨🇭",
      factor: 1.8,
      climate: "cold",
      theme: "sky",
      wiki: "Switzerland",
      photo: "https://loremflickr.com/800/450/switzerland,alps",
      famousFor: "Snow-dusted Alpine peaks, panoramic rail journeys, emerald lakes, and chocolate.",
      bestTime: "December to March (snow) & June to September (lakes)",
      weatherTip: "Chilly Alpine air and snowy summits—wear warm sweaters, coat, gloves, hat, scarf, and thermals.",
      goodToKnow: "Consider a Swiss Travel Pass for seamless trains, lake boats, and mountain cableways.",
      places: [
        {
          id: "matterhorn-zermatt",
          name: "Matterhorn (Zermatt)",
          climate: "cold",
          emoji: "🏔️",
          theme: "sky",
          wiki: "Matterhorn",
          photo: "https://loremflickr.com/800/450/matterhorn,zermatt",
          famousFor: "Iconic pyramid-shaped Alpine peak towering above car-free Zermatt village.",
          bestTime: "December to March & July to September",
          weatherTip: "Freezing alpine wind—wear warm sweaters, thermal wear, warm coat, gloves, hat, and scarf."
        },
        {
          id: "jungfraujoch",
          name: "Jungfraujoch",
          climate: "cold",
          emoji: "❄️",
          theme: "lavender",
          wiki: "Jungfraujoch",
          photo: "https://loremflickr.com/800/450/jungfraujoch,alps",
          famousFor: "Europe's highest railway station at 3,454m with glacier views and an Ice Palace.",
          bestTime: "May to October & December to March",
          weatherTip: "Sub-zero glacier temperatures year-round—pack sweaters, warm coat, gloves, hat, scarf, and thermals."
        },
        {
          id: "lucerne-chapel-bridge",
          name: "Lucerne Chapel Bridge",
          climate: "mild",
          emoji: "🌉",
          theme: "mint",
          wiki: "Kapellbr%C3%BCcke",
          photo: "https://loremflickr.com/800/450/lucerne,switzerland",
          famousFor: "14th-century flower-lined wooden bridge spanning Lake Lucerne and the Reuss River.",
          bestTime: "May to September",
          weatherTip: "Fresh lakeside air and cool evenings—bring a light jacket and comfortable walking shoes."
        },
        {
          id: "interlaken",
          name: "Interlaken",
          climate: "mild",
          emoji: "🚞",
          theme: "sky",
          wiki: "Interlaken",
          photo: "https://loremflickr.com/800/450/interlaken,switzerland",
          famousFor: "Adventure hub nestled between turquoise Lakes Thun and Brienz beneath Alpine peaks.",
          bestTime: "May to September",
          weatherTip: "Crisp valley breezes—pack comfortable walking shoes and a light jacket for lakeside strolls."
        }
      ]
    },
    {
      id: "uae",
      name: "UAE",
      flag: "🇦🇪",
      factor: 1.4,
      climate: "desert",
      theme: "peach",
      wiki: "United_Arab_Emirates",
      photo: "https://loremflickr.com/800/450/dubai,uae",
      famousFor: "Record-breaking skyscrapers, marble grand mosques, golden sand dunes, and luxury waterfronts.",
      bestTime: "November to March",
      weatherTip: "Bright desert sun outdoors with cool AC indoors—pack light cotton clothes, sun hat, and sunscreen.",
      goodToKnow: "Dress modestly in mosques and heritage districts; grab a Nol card for Dubai Metro rides.",
      places: [
        {
          id: "burj-khalifa",
          name: "Burj Khalifa (Dubai)",
          climate: "mild",
          emoji: "🏙️",
          theme: "sky",
          wiki: "Burj_Khalifa",
          photo: "https://loremflickr.com/800/450/burjkhalifa,dubai",
          famousFor: "The world's tallest tower with sky-high observation decks and dancing fountains.",
          bestTime: "November to March",
          weatherTip: "Pleasant evening boardwalks and chilly mall AC—carry a light jacket and walking shoes."
        },
        {
          id: "sheikh-zayed-mosque",
          name: "Sheikh Zayed Mosque (Abu Dhabi)",
          climate: "mild",
          emoji: "🕌",
          theme: "lavender",
          wiki: "Sheikh_Zayed_Grand_Mosque",
          photo: "https://loremflickr.com/800/450/abudhabi,mosque",
          famousFor: "Luminous white marble domes, reflective pools, and intricate floral inlays.",
          bestTime: "November to March",
          weatherTip: "Mild winter breezes and cool marble courtyards—wear comfortable walking shoes and light layers."
        },
        {
          id: "palm-jumeirah",
          name: "Palm Jumeirah",
          climate: "mild",
          emoji: "🌴",
          theme: "mint",
          wiki: "Palm_Jumeirah",
          photo: "https://loremflickr.com/800/450/palmjumeirah,dubai",
          famousFor: "Palm-shaped island boardwalks, beachfront resorts, and panoramic monorail views.",
          bestTime: "November to April",
          weatherTip: "Breezy waterfront promenades—pack comfortable walking shoes and a light jacket for evenings."
        },
        {
          id: "desert-safari",
          name: "Desert Safari",
          climate: "desert",
          emoji: "🐪",
          theme: "peach",
          wiki: "Rub%27_al_Khali",
          photo: "https://loremflickr.com/800/450/desert,dunes,dubai",
          famousFor: "Red-gold sand dunes, sunset dune bashing, camel treks, and stargazing camps.",
          bestTime: "November to March",
          weatherTip: "Dry desert sun by day—pack sunscreen, sunglasses, sun hat, light cotton clothes, and water bottle."
        }
      ]
    },
    {
      id: "thailand",
      name: "Thailand",
      flag: "🇹🇭",
      factor: 0.8,
      climate: "tropical",
      theme: "mint",
      wiki: "Thailand",
      photo: "https://loremflickr.com/800/450/thailand,beach",
      famousFor: "Limestone islands, ornate golden temples, floating markets, and vibrant street food.",
      bestTime: "November to February",
      weatherTip: "Warm tropical humidity with sudden rain bursts—pack quick-dry clothes, raincoat, and insect repellent.",
      goodToKnow: "Carry small Thai baht bills for markets and bring shoulder/knee cover for sacred temples.",
      places: [
        {
          id: "phuket",
          name: "Phuket",
          climate: "tropical",
          emoji: "🏝️",
          theme: "mint",
          wiki: "Phuket_province",
          photo: "https://loremflickr.com/800/450/phuket,beach",
          famousFor: "Andaman Sea beaches, Old Town Sino-Portuguese shophouses, and island-hopping boats.",
          bestTime: "November to April",
          weatherTip: "Humid tropical sunshine and passing showers—pack swimwear, quick-dry clothes, raincoat, and bug spray."
        },
        {
          id: "grand-palace",
          name: "Grand Palace (Bangkok)",
          climate: "mild",
          emoji: "👑",
          theme: "peach",
          wiki: "Grand_Palace",
          photo: "https://loremflickr.com/800/450/bangkok,palace",
          famousFor: "Dazzling gilded spires, royal courtyards, and the revered Emerald Buddha.",
          bestTime: "November to February",
          weatherTip: "Long courtyard walks and cool indoor museums—bring comfortable walking shoes and a light jacket."
        },
        {
          id: "chiang-mai",
          name: "Chiang Mai",
          climate: "mild",
          emoji: "🏮",
          theme: "lavender",
          wiki: "Chiang_Mai",
          photo: "https://loremflickr.com/800/450/chiangmai,temple",
          famousFor: "Misty northern hills, ancient moat-ringed temples, night bazaars, and lantern festivals.",
          bestTime: "November to February",
          weatherTip: "Pleasant cool mornings in the northern hills—pack a light jacket and walking shoes."
        },
        {
          id: "phi-phi-islands",
          name: "Phi Phi Islands",
          climate: "tropical",
          emoji: "🐠",
          theme: "sky",
          wiki: "Phi_Phi_Islands",
          photo: "https://loremflickr.com/800/450/phiphi,island",
          famousFor: "Towering emerald karst cliffs, Maya Bay lagoons, and vibrant coral snorkelling.",
          bestTime: "November to April",
          weatherTip: "Warm sea breezes and tropical splashes—bring swimwear, quick-dry clothes, raincoat, and repellent."
        }
      ]
    },
    {
      id: "singapore",
      name: "Singapore",
      flag: "🇸🇬",
      factor: 1.5,
      climate: "tropical",
      theme: "mint",
      wiki: "Singapore",
      photo: "https://loremflickr.com/800/450/singapore,skyline",
      famousFor: "Futuristic Supertrees, spotless gardens, Marina Bay skyline, and hawker food culture.",
      bestTime: "February to April & July to September",
      weatherTip: "Tropical warmth with sudden rain showers—pack quick-dry clothes, raincoat, and swimwear.",
      goodToKnow: "Complete the SG Arrival Card online before flying; tap contactless cards directly on MRT gates.",
      places: [
        {
          id: "marina-bay-sands",
          name: "Marina Bay Sands",
          climate: "mild",
          emoji: "🌆",
          theme: "sky",
          wiki: "Marina_Bay_Sands",
          photo: "https://loremflickr.com/800/450/marinabaysands,singapore",
          famousFor: "Iconic three-tower SkyPark overlooking the harbour light show and waterfront.",
          bestTime: "Year-round (dry months February to April)",
          weatherTip: "Breezy bayfront evenings and cool indoor AC—bring a light jacket and walking shoes."
        },
        {
          id: "gardens-by-the-bay",
          name: "Gardens by the Bay",
          climate: "mild",
          emoji: "🌿",
          theme: "mint",
          wiki: "Gardens_by_the_Bay",
          photo: "https://loremflickr.com/800/450/gardensbythebay,singapore",
          famousFor: "Illuminated Supertree Grove, misty Cloud Forest waterfall, and Flower Dome.",
          bestTime: "Year-round",
          weatherTip: "Cool air-conditioned conservatories inside—carry a light jacket and comfortable walking shoes."
        },
        {
          id: "sentosa",
          name: "Sentosa",
          climate: "mild",
          emoji: "🏖️",
          theme: "peach",
          wiki: "Sentosa",
          photo: "https://loremflickr.com/800/450/sentosa,singapore",
          famousFor: "Resort island beaches, cable cars, theme parks, and coastal boardwalks.",
          bestTime: "February to September",
          weatherTip: "Sunny island walks and breezy cableway rides—pack comfortable walking shoes and a light layer."
        }
      ]
    },
    {
      id: "usa",
      name: "USA",
      flag: "🇺🇸",
      factor: 1.6,
      climate: "mild",
      theme: "sky",
      wiki: "United_States",
      photo: "https://loremflickr.com/800/450/usa,landscape",
      famousFor: "Iconic city skylines, dramatic national parks, golden bridges, and entertainment capitals.",
      bestTime: "April to June & September to October",
      weatherTip: "Diverse regional climates—pack adaptable layers, a light jacket, and sturdy walking shoes.",
      goodToKnow: "Verify ESTA/visa approval early and note sales tax and tips are added at checkout.",
      places: [
        {
          id: "statue-of-liberty",
          name: "Statue of Liberty (New York)",
          climate: "mild",
          emoji: "🗽",
          theme: "sky",
          wiki: "Statue_of_Liberty",
          photo: "https://loremflickr.com/800/450/statueofliberty,newyork",
          famousFor: "Historic copper harbour monument welcoming ferries across New York Harbor.",
          bestTime: "April to June & September to October",
          weatherTip: "Windy harbour ferry decks—pack a light jacket and comfortable walking shoes."
        },
        {
          id: "grand-canyon",
          name: "Grand Canyon",
          climate: "mild",
          emoji: "🏜️",
          theme: "peach",
          wiki: "Grand_Canyon",
          photo: "https://loremflickr.com/800/450/grandcanyon,arizona",
          famousFor: "Mile-deep layered red-rock gorge carved by the Colorado River.",
          bestTime: "March to May & September to November",
          weatherTip: "Crisp canyon rim mornings and bright afternoons—pack a light jacket and hiking-friendly shoes."
        },
        {
          id: "golden-gate-bridge",
          name: "Golden Gate Bridge (San Francisco)",
          climate: "mild",
          emoji: "🌉",
          theme: "rose",
          wiki: "Golden_Gate_Bridge",
          photo: "https://loremflickr.com/800/450/goldengate,sanfrancisco",
          famousFor: "International-orange suspension bridge rising above dramatic Pacific bay fog.",
          bestTime: "September to November",
          weatherTip: "Cool bay fog and brisk winds year-round—always carry a light jacket and walking shoes."
        },
        {
          id: "las-vegas",
          name: "Las Vegas",
          climate: "mild",
          emoji: "🎡",
          theme: "lavender",
          wiki: "Las_Vegas",
          photo: "https://loremflickr.com/800/450/lasvegas,nevada",
          famousFor: "Dazzling neon Strip resorts, fountain shows, and gateway to desert canyons.",
          bestTime: "March to May & October to November",
          weatherTip: "Mild spring/fall evenings and chilly hotel AC—pack comfortable walking shoes and a light jacket."
        }
      ]
    },
    {
      id: "uk",
      name: "UK",
      flag: "🇬🇧",
      factor: 1.5,
      climate: "mild",
      theme: "mist",
      wiki: "United_Kingdom",
      photo: "https://loremflickr.com/800/450/uk,london",
      famousFor: "Royal landmarks, Highland castles, prehistoric stone circles, and misty green lakes.",
      bestTime: "May to September",
      weatherTip: "Cool, changeable skies with light drizzle—pack a light jacket, walking shoes, and umbrella.",
      goodToKnow: "Check UK ETA requirements and bring a Type G (3-pin) power adapter.",
      places: [
        {
          id: "big-ben-london-eye",
          name: "Big Ben and London Eye",
          climate: "mild",
          emoji: "🎡",
          theme: "sky",
          wiki: "Big_Ben",
          photo: "https://loremflickr.com/800/450/bigben,london",
          famousFor: "Gothic Westminster clock tower chimes and sweeping Thames skyline views.",
          bestTime: "May to September",
          weatherTip: "Breezy Thames embankments with passing showers—pack a light jacket and walking shoes."
        },
        {
          id: "edinburgh-castle",
          name: "Edinburgh Castle",
          climate: "mild",
          emoji: "🏰",
          theme: "lavender",
          wiki: "Edinburgh_Castle",
          photo: "https://loremflickr.com/800/450/edinburgh,castle",
          famousFor: "Volcanic-rock hilltop fortress overlooking the historic Royal Mile.",
          bestTime: "May to September",
          weatherTip: "Brisk Scottish hill winds—wear comfortable walking shoes and a light weatherproof jacket."
        },
        {
          id: "stonehenge",
          name: "Stonehenge",
          climate: "mild",
          emoji: "🪨",
          theme: "mint",
          wiki: "Stonehenge",
          photo: "https://loremflickr.com/800/450/stonehenge,england",
          famousFor: "Mysterious prehistoric ring of standing stones on Salisbury Plain.",
          bestTime: "April to October",
          weatherTip: "Open grassy plain with cool winds—pack a light jacket and sturdy walking shoes."
        },
        {
          id: "lake-district",
          name: "Lake District",
          climate: "mild",
          emoji: "🏞️",
          theme: "mint",
          wiki: "Lake_District",
          photo: "https://loremflickr.com/800/450/lakedistrict,england",
          famousFor: "Glacial ribbon lakes, emerald fells, stone cottages, and literary trails.",
          bestTime: "May to September",
          weatherTip: "Crisp countryside air and occasional drizzle—bring a light jacket and comfortable walking shoes."
        }
      ]
    },
    {
      id: "australia",
      name: "Australia",
      flag: "🇦🇺",
      factor: 1.6,
      climate: "mild",
      theme: "peach",
      wiki: "Australia",
      photo: "https://loremflickr.com/800/450/australia,sydney",
      famousFor: "Harbour sails, coral reefs, sacred red-rock monoliths, and laneway coffee culture.",
      bestTime: "September to November & March to May",
      weatherTip: "Sunny coastal breezes with cooler evenings—pack walking shoes and a light jacket.",
      goodToKnow: "Apply for an ETA/eVisitor visa ahead of travel and remember seasons are reversed.",
      places: [
        {
          id: "sydney-opera-house",
          name: "Sydney Opera House",
          climate: "mild",
          emoji: "🎭",
          theme: "sky",
          wiki: "Sydney_Opera_House",
          photo: "https://loremflickr.com/800/450/sydney,operahouse",
          famousFor: "Sculptural white sail roofs gleaming beside Sydney Harbour Bridge.",
          bestTime: "September to November & March to May",
          weatherTip: "Fresh harbour breezes at dusk—bring comfortable walking shoes and a light jacket."
        },
        {
          id: "great-barrier-reef",
          name: "Great Barrier Reef",
          climate: "mild",
          emoji: "🐠",
          theme: "mint",
          wiki: "Great_Barrier_Reef",
          photo: "https://loremflickr.com/800/450/greatbarrierreef,australia",
          famousFor: "The world's largest coral reef system teeming with turtles and tropical fish.",
          bestTime: "June to October",
          weatherTip: "Breezy ocean boat decks—pack comfortable shoes and a light wind jacket for sailing."
        },
        {
          id: "uluru",
          name: "Uluru",
          climate: "desert",
          emoji: "🪨",
          theme: "peach",
          wiki: "Uluru",
          photo: "https://loremflickr.com/800/450/uluru,outback",
          famousFor: "Sacred crimson sandstone monolith glowing dramatically at sunrise and sunset.",
          bestTime: "May to September",
          weatherTip: "Dry outback sun—pack sunscreen, sunglasses, sun hat, light cotton clothes, and water bottle."
        },
        {
          id: "melbourne",
          name: "Melbourne",
          climate: "mild",
          emoji: "☕",
          theme: "lavender",
          wiki: "Melbourne",
          photo: "https://loremflickr.com/800/450/melbourne,australia",
          famousFor: "Street-art laneways, specialty coffee, Yarra riverwalks, and Great Ocean Road trips.",
          bestTime: "March to May & September to November",
          weatherTip: "Four-seasons-in-a-day coastal shifts—bring a light jacket and comfortable walking shoes."
        }
      ]
    },
    {
      id: "maldives",
      name: "Maldives",
      flag: "🇲🇻",
      factor: 2.0,
      climate: "tropical",
      theme: "sky",
      wiki: "Maldives",
      photo: "https://loremflickr.com/800/450/maldives,island",
      famousFor: "Turquoise coral lagoons, overwater bungalows, white sandbanks, and manta rays.",
      bestTime: "November to April",
      weatherTip: "Warm tropical sun and ocean breezes—pack swimwear, quick-dry clothes, raincoat, and repellent.",
      goodToKnow: "Pack reef-safe sunscreen and keep resort seaplane/speedboat transfer details handy.",
      places: [
        {
          id: "overwater-villas",
          name: "Overwater villas",
          climate: "tropical",
          emoji: "🏝️",
          theme: "sky",
          wiki: "Maldives",
          photo: "https://loremflickr.com/800/450/maldives,villa",
          famousFor: "Stilted wooden suites opening straight into crystal-clear turquoise lagoons.",
          bestTime: "November to April",
          weatherTip: "Sunny island days with brief showers—pack swimwear, quick-dry clothes, raincoat, and repellent."
        },
        {
          id: "male",
          name: "Male",
          climate: "tropical",
          emoji: "🛥️",
          theme: "mint",
          wiki: "Mal%C3%A9",
          photo: "https://loremflickr.com/800/450/male,maldives",
          famousFor: "Colourful island capital with fish markets, coral-stone mosques, and harbour ferries.",
          bestTime: "November to April",
          weatherTip: "Warm tropical humidity—bring quick-dry clothes, raincoat, swimwear, and insect repellent."
        },
        {
          id: "ari-atoll",
          name: "Snorkelling at Ari Atoll",
          climate: "tropical",
          emoji: "🤿",
          theme: "sky",
          wiki: "Ari_Atoll",
          photo: "https://loremflickr.com/800/450/maldives,snorkeling",
          famousFor: "Clear reef drop-offs, whale sharks, sea turtles, and vibrant coral gardens.",
          bestTime: "December to April",
          weatherTip: "Balmy lagoon waters and tropical sun—pack swimwear, quick-dry clothes, raincoat, and repellent."
        }
      ]
    },
    {
      id: "turkey",
      name: "Turkey",
      flag: "🇹🇷",
      factor: 0.9,
      climate: "mild",
      theme: "rose",
      wiki: "Turkey",
      photo: "https://loremflickr.com/800/450/turkey,istanbul",
      famousFor: "Crossroads of East and West, fairy chimneys, travertine pools, and turquoise bays.",
      bestTime: "April to May & September to October",
      weatherTip: "Mild sunny days and cool mornings—pack comfortable walking shoes and a light jacket.",
      goodToKnow: "Check e-Visa requirements and pack a light scarf for visiting historic mosques.",
      places: [
        {
          id: "hagia-sophia",
          name: "Hagia Sophia (Istanbul)",
          climate: "mild",
          emoji: "🕌",
          theme: "rose",
          wiki: "Hagia_Sophia",
          photo: "https://loremflickr.com/800/450/hagiasophia,istanbul",
          famousFor: "Soaring Byzantine dome and golden mosaics overlooking the Bosphorus.",
          bestTime: "April to May & September to October",
          weatherTip: "Breezy Bosphorus air and hilly cobbled streets—bring a light jacket and walking shoes."
        },
        {
          id: "cappadocia",
          name: "Cappadocia",
          climate: "mild",
          emoji: "🎈",
          theme: "peach",
          wiki: "Cappadocia",
          photo: "https://loremflickr.com/800/450/cappadocia,balloons",
          famousFor: "Sunrise hot-air balloons drifting over honeycombed fairy-chimney valleys.",
          bestTime: "April to June & September to October",
          weatherTip: "Chilly dawn balloon launches and mild afternoons—pack a light jacket and walking shoes."
        },
        {
          id: "pamukkale",
          name: "Pamukkale",
          climate: "mild",
          emoji: "♨️",
          theme: "sky",
          wiki: "Pamukkale",
          photo: "https://loremflickr.com/800/450/pamukkale,turkey",
          famousFor: "Snow-white mineral travertine terraces filled with warm sky-blue thermal pools.",
          bestTime: "April to June & September to October",
          weatherTip: "Mild hillside breezes around Hierapolis ruins—bring walking shoes and a light jacket."
        },
        {
          id: "antalya",
          name: "Antalya",
          climate: "mild",
          emoji: "⛵",
          theme: "mint",
          wiki: "Antalya",
          photo: "https://loremflickr.com/800/450/antalya,turkey",
          famousFor: "Cliff-framed Turquoise Coast marina, Roman gates, and Kaleici cobbled lanes.",
          bestTime: "April to June & September to October",
          weatherTip: "Gentle Mediterranean warmth and pleasant evenings—pack walking shoes and a light layer."
        }
      ]
    },
    {
      id: "egypt",
      name: "Egypt",
      flag: "🇪🇬",
      factor: 0.8,
      climate: "desert",
      theme: "peach",
      wiki: "Egypt",
      photo: "https://loremflickr.com/800/450/egypt,pyramids",
      famousFor: "Ancient pharaonic wonders, the Nile River valley, grand temples, and Red Sea coral.",
      bestTime: "October to April",
      weatherTip: "Warm, dry desert sunshine—bring sunscreen, sunglasses, sun hat, light cottons, and water bottle.",
      goodToKnow: "Keep passport and visa-on-arrival fee ready, and stick to sealed bottled water.",
      places: [
        {
          id: "pyramids-of-giza",
          name: "Pyramids of Giza",
          climate: "desert",
          emoji: "🔺",
          theme: "peach",
          wiki: "Giza_pyramid_complex",
          photo: "https://loremflickr.com/800/450/pyramids,giza",
          famousFor: "The Great Sphinx and ancient limestone pyramids on the edge of the Sahara.",
          bestTime: "October to April",
          weatherTip: "Open desert plateau with intense sun—pack sunscreen, sunglasses, sun hat, cottons, and water bottle."
        },
        {
          id: "luxor-temples",
          name: "Luxor temples",
          climate: "mild",
          emoji: "🏛️",
          theme: "peach",
          wiki: "Luxor_Temple",
          photo: "https://loremflickr.com/800/450/luxor,temple",
          famousFor: "Colossal sandstone columns, Karnak avenues, and the Valley of the Kings.",
          bestTime: "November to March",
          weatherTip: "Mild winter mornings and warm afternoons—wear comfortable walking shoes and a light jacket."
        },
        {
          id: "nile-cruise",
          name: "Nile cruise",
          climate: "mild",
          emoji: "⛵",
          theme: "sky",
          wiki: "Nile",
          photo: "https://loremflickr.com/800/450/nile,egypt",
          famousFor: "Scenic river voyages gliding past palm groves and temples between Luxor and Aswan.",
          bestTime: "October to April",
          weatherTip: "Breezy sundecks in the evening—bring a light jacket and comfortable walking shoes for shore stops."
        },
        {
          id: "hurghada-red-sea",
          name: "Hurghada (Red Sea)",
          climate: "mild",
          emoji: "🐠",
          theme: "mint",
          wiki: "Hurghada",
          photo: "https://loremflickr.com/800/450/hurghada,redsea",
          famousFor: "Clear turquoise Red Sea reefs, sandy bays, and colourful marine life.",
          bestTime: "March to May & September to November",
          weatherTip: "Mild sea breezes and pleasant winter sun—pack walking shoes and a light evening jacket."
        }
      ]
    },
    {
      id: "iceland",
      name: "Iceland",
      flag: "🇮🇸",
      factor: 1.9,
      climate: "cold",
      theme: "sky",
      wiki: "Iceland",
      photo: "https://loremflickr.com/800/450/iceland,waterfall",
      famousFor: "Geothermal lagoons, roaring waterfalls, volcanic landscapes, and the Aurora Borealis.",
      bestTime: "September to March (Aurora) & June to August (Midnight Sun)",
      weatherTip: "Cold Nordic winds and sudden rain—wear warm sweaters, coat, gloves, hat, scarf, and thermals.",
      goodToKnow: "Pack swimwear separately for hot springs and bring a waterproof outer layer.",
      places: [
        {
          id: "blue-lagoon",
          name: "Blue Lagoon",
          climate: "cold",
          emoji: "♨️",
          theme: "sky",
          wiki: "Blue_Lagoon_(geothermal_spa)",
          photo: "https://loremflickr.com/800/450/bluelagoon,iceland",
          famousFor: "Milky mineral-rich geothermal waters steaming amidst black lava fields.",
          bestTime: "Year-round",
          weatherTip: "Chilly North Atlantic air outside the pool—wear warm sweaters, coat, gloves, hat, scarf, and thermals."
        },
        {
          id: "golden-circle",
          name: "Golden Circle",
          climate: "cold",
          emoji: "🌊",
          theme: "mint",
          wiki: "Golden_Circle_(Iceland)",
          photo: "https://loremflickr.com/800/450/gullfoss,iceland",
          famousFor: "Geysir hot springs, Gullfoss waterfall, and Thingvellir tectonic rift valley.",
          bestTime: "Year-round",
          weatherTip: "Brisk winds and icy spray—layer warm sweaters, thermal wear, coat, gloves, hat, and scarf."
        },
        {
          id: "reykjavik",
          name: "Reykjavik",
          climate: "cold",
          emoji: "🏘️",
          theme: "lavender",
          wiki: "Reykjav%C3%ADk",
          photo: "https://loremflickr.com/800/450/reykjavik,iceland",
          famousFor: "Colourful Nordic harbour capital, Hallgrimskirkja church, and cozy cafes.",
          bestTime: "May to September & December to March",
          weatherTip: "Cold coastal gusts—wear warm sweaters, warm coat, gloves, hat, scarf, and thermal wear."
        },
        {
          id: "northern-lights",
          name: "Northern Lights",
          climate: "cold",
          emoji: "🌌",
          theme: "lavender",
          wiki: "Aurora",
          photo: "https://loremflickr.com/800/450/northernlights,iceland",
          famousFor: "Dancing ribbons of emerald and violet aurora across dark subarctic skies.",
          bestTime: "September to March",
          weatherTip: "Freezing late-night skywatching—pack sweaters, warm coat, gloves, hat, scarf, and thermals."
        }
      ]
    },
    {
      id: "canada",
      name: "Canada",
      flag: "🇨🇦",
      factor: 1.4,
      climate: "cold",
      theme: "lavender",
      wiki: "Canada",
      photo: "https://loremflickr.com/800/450/canada,mountains",
      famousFor: "Turquoise glacial lakes, thundering waterfalls, Pacific coastal parks, and cosmopolitan cities.",
      bestTime: "June to September & December to March",
      weatherTip: "Crisp to freezing air—wear warm sweaters, coat, gloves, hat, scarf, and thermal wear.",
      goodToKnow: "Apply for a Canadian eTA before departure and pack a Type A/B adapter.",
      places: [
        {
          id: "niagara-falls",
          name: "Niagara Falls",
          climate: "mild",
          emoji: "💦",
          theme: "sky",
          wiki: "Niagara_Falls",
          photo: "https://loremflickr.com/800/450/niagarafalls,canada",
          famousFor: "Mighty Horseshoe Falls misting above riverside walkways and boat tours.",
          bestTime: "May to October",
          weatherTip: "Cool waterfall mist along the gorge—pack comfortable walking shoes and a light jacket."
        },
        {
          id: "banff",
          name: "Banff",
          climate: "cold",
          emoji: "🏔️",
          theme: "sky",
          wiki: "Banff_National_Park",
          photo: "https://loremflickr.com/800/450/banff,lakelouise",
          famousFor: "Turquoise Lake Louise, snow-capped Rockies, pine forests, and mountain gondolas.",
          bestTime: "June to September & December to March",
          weatherTip: "Cold alpine mornings and snowy peaks—wear warm sweaters, coat, gloves, hat, scarf, and thermals."
        },
        {
          id: "vancouver",
          name: "Vancouver",
          climate: "mild",
          emoji: "🌲",
          theme: "mint",
          wiki: "Vancouver",
          photo: "https://loremflickr.com/800/450/vancouver,canada",
          famousFor: "Stanley Park seawall, harbour mountains, Granville Island, and Pacific breezes.",
          bestTime: "May to September",
          weatherTip: "Mild oceanic air with occasional mist—bring comfortable walking shoes and a light jacket."
        },
        {
          id: "cn-tower",
          name: "CN Tower (Toronto)",
          climate: "mild",
          emoji: "🗼",
          theme: "lavender",
          wiki: "CN_Tower",
          photo: "https://loremflickr.com/800/450/cntower,toronto",
          famousFor: "Toronto's soaring waterfront spire with glass-floor views over Lake Ontario.",
          bestTime: "May to October",
          weatherTip: "Lakeside breezes on the waterfront—pack a light jacket and comfortable walking shoes."
        }
      ]
    },
    {
      id: "indonesia",
      name: "Indonesia",
      flag: "🇮🇩",
      factor: 0.8,
      climate: "tropical",
      theme: "mint",
      wiki: "Indonesia",
      photo: "https://loremflickr.com/800/450/bali,indonesia",
      famousFor: "Volcanic islands, emerald rice terraces, clifftop sea temples, and ancient stupas.",
      bestTime: "April to October",
      weatherTip: "Warm tropical humidity with passing showers—pack quick-dry clothes, raincoat, swimwear, and bug spray.",
      goodToKnow: "Carry a light sarong for temple entry and small rupiah notes for local island transport.",
      places: [
        {
          id: "uluwatu-temple",
          name: "Uluwatu Temple (Bali)",
          climate: "tropical",
          emoji: "🛕",
          theme: "mint",
          wiki: "Uluwatu_Temple",
          photo: "https://loremflickr.com/800/450/uluwatu,bali",
          famousFor: "Dramatic cliff-edge Balinese sea temple famous for ocean sunsets and Kecak dance.",
          bestTime: "April to October",
          weatherTip: "Warm humid coastal air—pack quick-dry clothes, raincoat, swimwear, and insect repellent."
        },
        {
          id: "ubud-rice-terraces",
          name: "Ubud rice terraces",
          climate: "tropical",
          emoji: "🌾",
          theme: "mint",
          wiki: "Ubud",
          photo: "https://loremflickr.com/800/450/ubud,riceterrace",
          famousFor: "Lush stepped emerald paddies, jungle swings, artisan markets, and yoga retreats.",
          bestTime: "April to October",
          weatherTip: "Steamy tropical valley with afternoon showers—bring quick-dry clothes, raincoat, swimwear, and repellent."
        },
        {
          id: "borobudur",
          name: "Borobudur",
          climate: "mild",
          emoji: "🗿",
          theme: "peach",
          wiki: "Borobudur",
          photo: "https://loremflickr.com/800/450/borobudur,java",
          famousFor: "Monumental 9th-century stepped Buddhist temple rising out of misty Javanese plains.",
          bestTime: "May to September",
          weatherTip: "Cool misty dawn climbs—wear comfortable walking shoes and bring a light jacket."
        },
        {
          id: "komodo-island",
          name: "Komodo Island",
          climate: "mild",
          emoji: "🦎",
          theme: "sky",
          wiki: "Komodo_(island)",
          photo: "https://loremflickr.com/800/450/komodo,island",
          famousFor: "Wild Komodo dragons, pink-sand coves, and panoramic savanna island ridges.",
          bestTime: "April to November",
          weatherTip: "Breezy boat crossings and ridge trails—pack sturdy walking shoes and a light jacket."
        }
      ]
    },
    {
      id: "greece",
      name: "Greece",
      flag: "🇬🇷",
      factor: 1.1,
      climate: "mild",
      theme: "sky",
      wiki: "Greece",
      photo: "https://loremflickr.com/800/450/greece,santorini",
      famousFor: "Whitewashed Cycladic cliffs, ancient marble temples, island ferries, and olive groves.",
      bestTime: "May to June & September to October",
      weatherTip: "Mild Mediterranean breezes and sunny afternoons—pack walking shoes and a light jacket.",
      goodToKnow: "Bring grippy shoes for polished marble steps and verify Schengen entry rules.",
      places: [
        {
          id: "santorini",
          name: "Santorini",
          climate: "mild",
          emoji: "🏖️",
          theme: "sky",
          wiki: "Santorini",
          photo: "https://loremflickr.com/800/450/santorini,oia",
          famousFor: "Blue-domed white villages perched high above a volcanic Aegean caldera.",
          bestTime: "May to June & September to October",
          weatherTip: "Breezy clifftop sunsets and stepped alleys—pack comfortable walking shoes and a light jacket."
        },
        {
          id: "acropolis-athens",
          name: "Acropolis (Athens)",
          climate: "mild",
          emoji: "🏛️",
          theme: "peach",
          wiki: "Acropolis_of_Athens",
          photo: "https://loremflickr.com/800/450/acropolis,athens",
          famousFor: "The marble Parthenon crowning Athens' ancient limestone citadel.",
          bestTime: "April to June & September to October",
          weatherTip: "Smooth marble paths and breezy hilltop views—wear supportive walking shoes and a light jacket."
        },
        {
          id: "mykonos",
          name: "Mykonos",
          climate: "mild",
          emoji: "⛵",
          theme: "sky",
          wiki: "Mykonos",
          photo: "https://loremflickr.com/800/450/mykonos,greece",
          famousFor: "Iconic hillside windmills, Little Venice balconies, and sunlit Aegean bays.",
          bestTime: "May to June & September",
          weatherTip: "Lively Meltemi island winds at dusk—carry a light wind jacket and comfortable walking shoes."
        },
        {
          id: "crete",
          name: "Crete",
          climate: "mild",
          emoji: "🫒",
          theme: "mint",
          wiki: "Crete",
          photo: "https://loremflickr.com/800/450/crete,greece",
          famousFor: "Minoan Palace of Knossos, Samaria Gorge hikes, and Venetian harbour towns.",
          bestTime: "May to June & September to October",
          weatherTip: "Mild coastal breezes and gorge trails—pack sturdy walking shoes and a light jacket."
        }
      ]
    },
    {
      id: "spain",
      name: "Spain",
      flag: "🇪🇸",
      factor: 1.2,
      climate: "mild",
      theme: "peach",
      wiki: "Spain",
      photo: "https://loremflickr.com/800/450/spain,barcelona",
      famousFor: "Gaudi architecture, Moorish palaces, grand art boulevards, and vibrant tapas plazas.",
      bestTime: "April to June & September to October",
      weatherTip: "Mild sunny afternoons and cool late evenings—pack comfortable walking shoes and a light jacket.",
      goodToKnow: "Dinner commonly starts around 9 PM; book popular landmark entry times in advance.",
      places: [
        {
          id: "sagrada-familia",
          name: "Sagrada Familia (Barcelona)",
          climate: "mild",
          emoji: "⛪",
          theme: "peach",
          wiki: "Sagrada_Fam%C3%ADlia",
          photo: "https://loremflickr.com/800/450/sagradafamilia,barcelona",
          famousFor: "Antoni Gaudi's soaring basilica bathed in rainbow stained-glass light.",
          bestTime: "April to June & September to October",
          weatherTip: "Pleasant Mediterranean walks—bring comfortable walking shoes and a light evening jacket."
        },
        {
          id: "alhambra",
          name: "Alhambra (Granada)",
          climate: "mild",
          emoji: "🏰",
          theme: "rose",
          wiki: "Alhambra",
          photo: "https://loremflickr.com/800/450/alhambra,granada",
          famousFor: "Intricate Moorish hilltop palace, Courtyard of the Lions, and Generalife gardens.",
          bestTime: "April to May & September to October",
          weatherTip: "Crisp Sierra Nevada breezes in hillside gardens—pack a light jacket and walking shoes."
        },
        {
          id: "madrid",
          name: "Madrid",
          climate: "mild",
          emoji: "🖼️",
          theme: "lavender",
          wiki: "Madrid",
          photo: "https://loremflickr.com/800/450/madrid,spain",
          famousFor: "The Prado Museum, Retiro Park boating lake, Royal Palace, and lively tapas bars.",
          bestTime: "April to June & September to October",
          weatherTip: "Mild plateau air with cool nights—wear comfortable walking shoes and carry a light jacket."
        },
        {
          id: "seville",
          name: "Seville",
          climate: "mild",
          emoji: "🍊",
          theme: "peach",
          wiki: "Seville",
          photo: "https://loremflickr.com/800/450/seville,spain",
          famousFor: "Tiled Plaza de Espana, Real Alcazar gardens, orange trees, and flamenco.",
          bestTime: "March to May & October to November",
          weatherTip: "Gentle spring sunshine and pleasant evenings—pack walking shoes and a light jacket."
        }
      ]
    },
    {
      id: "malaysia",
      name: "Malaysia",
      flag: "🇲🇾",
      factor: 0.7,
      climate: "tropical",
      theme: "mint",
      wiki: "Malaysia",
      photo: "https://loremflickr.com/800/450/malaysia,kualalumpur",
      famousFor: "Twin skyscraper skylines, emerald islands, heritage street food, and misty tea hills.",
      bestTime: "December to February (West Coast) & May to September",
      weatherTip: "Warm tropical humidity with afternoon showers—pack quick-dry clothes, raincoat, and repellent.",
      goodToKnow: "Submit the Malaysia Digital Arrival Card online before landing and keep small cash for hawkers.",
      places: [
        {
          id: "petronas-towers",
          name: "Petronas Towers (Kuala Lumpur)",
          climate: "mild",
          emoji: "🏙️",
          theme: "sky",
          wiki: "Petronas_Towers",
          photo: "https://loremflickr.com/800/450/petronastowers,kualalumpur",
          famousFor: "Iconic 88-storey twin steel towers linked by a high skybridge over KLCC Park.",
          bestTime: "May to July & December to February",
          weatherTip: "Chilly indoor malls and evening park walks—bring a light jacket and comfortable walking shoes."
        },
        {
          id: "langkawi",
          name: "Langkawi",
          climate: "tropical",
          emoji: "🏝️",
          theme: "mint",
          wiki: "Langkawi",
          photo: "https://loremflickr.com/800/450/langkawi,malaysia",
          famousFor: "Archipelago of 99 tropical islands, SkyCab cable car, and rainforest waterfalls.",
          bestTime: "December to April",
          weatherTip: "Warm tropical beaches and rainforest showers—pack swimwear, quick-dry clothes, raincoat, and bug spray."
        },
        {
          id: "penang",
          name: "Penang",
          climate: "mild",
          emoji: "🍜",
          theme: "peach",
          wiki: "Penang",
          photo: "https://loremflickr.com/800/450/penang,georgetown",
          famousFor: "George Town street-art heritage alleys, clan jetties, and legendary street food.",
          bestTime: "December to March",
          weatherTip: "Breezy heritage walks and Penang Hill trails—pack comfortable walking shoes and a light layer."
        },
        {
          id: "cameron-highlands",
          name: "Cameron Highlands",
          climate: "mild",
          emoji: "🍵",
          theme: "mint",
          wiki: "Cameron_Highlands",
          photo: "https://loremflickr.com/800/450/cameronhighlands,tea",
          famousFor: "Cool misty tea plantations, mossy cloud forests, and strawberry farms.",
          bestTime: "February to April & July to September",
          weatherTip: "Refreshing cool hill-station air—pack a light jacket and comfortable walking shoes."
        }
      ]
    },
    {
      id: "sri-lanka",
      name: "Sri Lanka",
      flag: "🇱🇰",
      factor: 0.7,
      climate: "tropical",
      theme: "mint",
      wiki: "Sri_Lanka",
      photo: "https://loremflickr.com/800/450/srilanka,tea",
      famousFor: "Ancient rock fortresses, scenic hill-country trains, Dutch sea forts, and sacred cities.",
      bestTime: "December to March (West/South) & May to September (East)",
      weatherTip: "Warm coastal humidity and tropical rain bursts—pack quick-dry clothes, raincoat, and bug spray.",
      goodToKnow: "Apply for an ETA online in advance and carry local rupees for tuk-tuks and train tickets.",
      places: [
        {
          id: "sigiriya",
          name: "Sigiriya",
          climate: "tropical",
          emoji: "🦁",
          theme: "mint",
          wiki: "Sigiriya",
          photo: "https://loremflickr.com/800/450/sigiriya,srilanka",
          famousFor: "Ancient 5th-century Lion Rock citadel rising dramatically above lush jungle canopy.",
          bestTime: "January to April",
          weatherTip: "Warm humid jungle air—pack quick-dry clothes, raincoat, swimwear, and insect repellent."
        },
        {
          id: "ella",
          name: "Ella",
          climate: "mild",
          emoji: "🚂",
          theme: "mint",
          wiki: "Ella,_Sri_Lanka",
          photo: "https://loremflickr.com/800/450/ella,srilanka",
          famousFor: "Nine Arch Bridge, lush tea hills, Little Adam's Peak, and scenic blue trains.",
          bestTime: "January to May",
          weatherTip: "Cool misty mountain mornings—bring comfortable walking shoes and a light jacket."
        },
        {
          id: "galle-fort",
          name: "Galle Fort",
          climate: "mild",
          emoji: "🏰",
          theme: "sky",
          wiki: "Galle_Fort",
          photo: "https://loremflickr.com/800/450/gallefort,srilanka",
          famousFor: "17th-century coastal ramparts, white lighthouse, and boutique cobblestone lanes.",
          bestTime: "December to April",
          weatherTip: "Pleasant Indian Ocean breezes along the walls—pack walking shoes and a light layer."
        },
        {
          id: "kandy",
          name: "Kandy",
          climate: "mild",
          emoji: "🛕",
          theme: "lavender",
          wiki: "Kandy",
          photo: "https://loremflickr.com/800/450/kandy,srilanka",
          famousFor: "Lake-ringed cultural capital home to the Temple of the Sacred Tooth Relic.",
          bestTime: "December to April",
          weatherTip: "Mild hill-valley breezes—pack comfortable walking shoes and a light jacket for evenings."
        }
      ]
    },
    {
      id: "nepal",
      name: "Nepal",
      flag: "🇳🇵",
      factor: 0.6,
      climate: "cold",
      theme: "lavender",
      wiki: "Nepal",
      photo: "https://loremflickr.com/800/450/nepal,himalayas",
      famousFor: "Himalayan peaks, historic valley squares, serene lakes, and high-altitude trekking.",
      bestTime: "October to November & March to May",
      weatherTip: "Cold mountain air at elevation—wear warm sweaters, coat, gloves, hat, scarf, and thermals.",
      goodToKnow: "Carry passport photos for visas/permits and cash for mountain tea houses.",
      places: [
        {
          id: "kathmandu",
          name: "Kathmandu",
          climate: "mild",
          emoji: "🛕",
          theme: "peach",
          wiki: "Kathmandu",
          photo: "https://loremflickr.com/800/450/kathmandu,stupa",
          famousFor: "Ancient Durbar Squares, prayer-flag-draped Boudhanath Stupa, and vibrant Thamel.",
          bestTime: "October to November & March to April",
          weatherTip: "Mild valley days and crisp nights—bring comfortable walking shoes and a light jacket."
        },
        {
          id: "pokhara",
          name: "Pokhara",
          climate: "mild",
          emoji: "🚣",
          theme: "sky",
          wiki: "Pokhara",
          photo: "https://loremflickr.com/800/450/pokhara,nepal",
          famousFor: "Tranquil Phewa Lake reflecting the dramatic snowy Annapurna range.",
          bestTime: "October to November & March to May",
          weatherTip: "Pleasant lakeside sunshine with cool dawns—pack a light jacket and walking shoes."
        },
        {
          id: "everest-base-camp",
          name: "Everest Base Camp",
          climate: "cold",
          emoji: "🏔️",
          theme: "sky",
          wiki: "Everest_Base_Camp",
          photo: "https://loremflickr.com/800/450/everest,himalayas",
          famousFor: "Legendary Khumbu valley trek beneath the world's highest summit at 5,364m.",
          bestTime: "March to May & October to November",
          weatherTip: "Freezing high-altitude conditions—pack sweaters, warm coat, gloves, hat, scarf, and thermals."
        },
        {
          id: "lumbini",
          name: "Lumbini",
          climate: "mild",
          emoji: "🪷",
          theme: "lavender",
          wiki: "Lumbini",
          photo: "https://loremflickr.com/800/450/lumbini,nepal",
          famousFor: "Peaceful UNESCO sacred garden and birthplace of Siddhartha Gautama (Buddha).",
          bestTime: "October to March",
          weatherTip: "Mild, calm garden weather—wear comfortable walking shoes and carry a light jacket."
        }
      ]
    }
  ];

  const TRIP_TYPES = [
    {
      id: "beach",
      name: "Beach",
      climate: "warm",
      factor: 1.0,
      emoji: "🏖️",
      theme: "sky",
      wiki: "Beach",
      photo: "https://loremflickr.com/800/450/beach,ocean",
      famousFor: "Sun-soaked sandy shores, ocean swims, coastal sunsets, and relaxed boardwalks.",
      bestTime: "Dry sunny coastal months",
      weatherTip: "Bright coastal sun and warm breezes—sunscreen, sunglasses, sun hat, and light cottons are key.",
      goodToKnow: "Bring a waterproof phone pouch and quick-dry towel for effortless beach days."
    },
    {
      id: "mountains",
      name: "Mountains",
      climate: "mild",
      factor: 0.9,
      emoji: "⛰️",
      theme: "mint",
      wiki: "Mountain",
      photo: "https://loremflickr.com/800/450/mountains,hiking",
      famousFor: "Scenic ridge trails, alpine valleys, crisp air, and panoramic summit overlooks.",
      bestTime: "Late spring to early autumn",
      weatherTip: "Weather shifts rapidly with elevation—pack a light jacket and comfortable walking or hiking shoes.",
      goodToKnow: "Download offline trail maps before losing signal and carry a compact first-aid kit."
    },
    {
      id: "cold-weather",
      name: "Cold Weather / Snow",
      climate: "cold",
      factor: 1.3,
      emoji: "❄️",
      theme: "sky",
      wiki: "Snow",
      photo: "https://loremflickr.com/800/450/snow,winter",
      famousFor: "Snow-covered slopes, cozy chalets, crisp winter air, and hot drinks by the fire.",
      bestTime: "December to March",
      weatherTip: "Freezing air and snow—wear warm sweaters, thermal wear, warm coat, gloves, hat, and scarf.",
      goodToKnow: "Cold drains phone batteries faster, so keep a power bank in an inner warm pocket."
    },
    {
      id: "desert",
      name: "Desert",
      climate: "desert",
      factor: 1.0,
      emoji: "🐪",
      theme: "peach",
      wiki: "Desert",
      photo: "https://loremflickr.com/800/450/desert,dunes",
      famousFor: "Sweeping sand dunes, dramatic canyon horizons, golden sunsets, and clear starry skies.",
      bestTime: "Cooler autumn to spring months",
      weatherTip: "Intense dry sun by day—pack light cotton clothes, sunscreen, sunglasses, sun hat, and water bottle.",
      goodToKnow: "Carry lip balm, extra drinking water, and zip pouches to keep fine sand out of electronics."
    },
    {
      id: "tropical",
      name: "Tropical / Rainforest",
      climate: "tropical",
      factor: 1.1,
      emoji: "🌿",
      theme: "mint",
      wiki: "Tropical_rainforest",
      photo: "https://loremflickr.com/800/450/rainforest,tropical",
      famousFor: "Lush waterfalls, emerald canopies, warm lagoons, and vibrant wildlife.",
      bestTime: "Dry season transitions",
      weatherTip: "Warm, steamy air with sudden downpours—bring a raincoat, insect repellent, swimwear, and quick-dry clothes.",
      goodToKnow: "Use dry bags or zip pouches to shield documents and tech from heavy humidity."
    },
    {
      id: "countryside",
      name: "Countryside",
      climate: "mild",
      factor: 0.8,
      emoji: "🌾",
      theme: "mint",
      wiki: "Rural_area",
      photo: "https://loremflickr.com/800/450/countryside,meadow",
      famousFor: "Rolling meadows, stone farmhouses, local bakeries, and quiet village lanes.",
      bestTime: "Spring through autumn",
      weatherTip: "Fresh open-air breezes and cool evenings—pack a light jacket and comfortable walking shoes.",
      goodToKnow: "Download offline maps and keep snacks and cash on hand for small village stops."
    },
    {
      id: "camping",
      name: "Camping",
      climate: "mild",
      factor: 0.6,
      emoji: "⛺",
      theme: "mint",
      wiki: "Camping",
      photo: "https://loremflickr.com/800/450/camping,tent",
      famousFor: "Campfires under the stars, forest mornings, and unplugged outdoor living.",
      bestTime: "Mild dry seasons",
      weatherTip: "Nights drop cooler outdoors—pack a light jacket, warm sleep layers, and sturdy walking shoes.",
      goodToKnow: "Test your lantern and power bank before leaving, and bring reusable trash bags."
    },
    {
      id: "road-trip",
      name: "Road Trip",
      climate: "mild",
      factor: 0.9,
      emoji: "🚗",
      theme: "peach",
      wiki: "Road_trip",
      photo: "https://loremflickr.com/800/450/roadtrip,highway",
      famousFor: "Scenic coastal highways, roadside diners, national parks, and spontaneous stops.",
      bestTime: "Spring through autumn",
      weatherTip: "Changing climates along the route—pack a light jacket, comfortable walking shoes, and sunglasses.",
      goodToKnow: "Bring your driver's license, car charger, offline playlists, and toll change."
    },
    {
      id: "business-trip",
      name: "Business Trip",
      climate: "mild",
      factor: 1.4,
      emoji: "💼",
      theme: "mist",
      wiki: "Business_travel",
      photo: "https://loremflickr.com/800/450/office,architecture",
      famousFor: "Client meetings, conferences, city transit, and streamlined carry-on travel.",
      bestTime: "Year-round",
      weatherTip: "Conference rooms often run cool—pack a light jacket or blazer and comfortable walking shoes.",
      goodToKnow: "Keep laptop chargers, presentation backups, and receipts organized for expense reports."
    },
    {
      id: "theme-park",
      name: "Theme Park",
      climate: "warm",
      factor: 1.3,
      emoji: "🎢",
      theme: "lavender",
      wiki: "Amusement_park",
      photo: "https://loremflickr.com/800/450/themepark,ferriswheel",
      famousFor: "Thrilling coasters, themed lands, parades, and full-day outdoor fun.",
      bestTime: "Spring and autumn weekdays",
      weatherTip: "Long sunny hours outdoors—pack sunscreen, sunglasses, sun hat, light cottons, and water bottle.",
      goodToKnow: "Wear broken-in sneakers and bring a phone power bank for park maps and queues."
    },
    {
      id: "island",
      name: "Island",
      climate: "tropical",
      factor: 1.5,
      emoji: "🏝️",
      theme: "sky",
      wiki: "Island",
      photo: "https://loremflickr.com/800/450/island,lagoon",
      famousFor: "Crystal coves, boat transfers, coral snorkelling, and barefoot sunsets.",
      bestTime: "Dry sunny island months",
      weatherTip: "Breezy ocean sun with tropical showers—pack swimwear, quick-dry clothes, raincoat, and bug spray.",
      goodToKnow: "Ferry schedules can shift with weather; keep waterproof bags for boat transfers."
    }
  ];

  // Build unified lookup maps
  const COUNTRY_MAP = Object.fromEntries(COUNTRIES.map((c) => [c.id, c]));
  const DESTINATIONS = [];

  COUNTRIES.forEach((country) => {
    DESTINATIONS.push({
      id: `whole-${country.id}`,
      name: `Whole ${country.name}`,
      group: "country-whole",
      countryId: country.id,
      countryName: country.name,
      isWholeCountry: true,
      climate: country.climate,
      factor: country.factor,
      emoji: country.flag,
      theme: country.theme,
      wiki: country.wiki,
      photo: country.photo,
      famousFor: country.famousFor,
      bestTime: country.bestTime,
      weatherTip: country.weatherTip,
      goodToKnow: country.goodToKnow
    });

    country.places.forEach((place) => {
      DESTINATIONS.push({
        id: place.id,
        name: place.name,
        group: "place",
        countryId: country.id,
        countryName: country.name,
        isWholeCountry: false,
        climate: place.climate,
        factor: country.factor, // Always uses country's cost factor
        emoji: place.emoji,
        theme: place.theme,
        wiki: place.wiki,
        photo: place.photo,
        famousFor: place.famousFor,
        bestTime: place.bestTime,
        weatherTip: place.weatherTip,
        goodToKnow: country.goodToKnow
      });
    });
  });

  TRIP_TYPES.forEach((type) => {
    DESTINATIONS.push({
      id: type.id,
      name: type.name,
      group: "type",
      countryId: null,
      countryName: null,
      isWholeCountry: false,
      climate: type.climate,
      factor: type.factor,
      emoji: type.emoji,
      theme: type.theme,
      wiki: type.wiki,
      photo: type.photo,
      famousFor: type.famousFor,
      bestTime: type.bestTime,
      weatherTip: type.weatherTip,
      goodToKnow: type.goodToKnow
    });
  });

  const DESTINATION_MAP = Object.fromEntries(DESTINATIONS.map((d) => [d.id, d]));

  // DOM Elements
  const placeSearchInput = document.getElementById("place-search");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const destinationPicker = document.getElementById("destination-picker");
  const stepPill1 = document.getElementById("step-pill-1");
  const stepPill2 = document.getElementById("step-pill-2");
  const stepPill3 = document.getElementById("step-pill-3");

  const tripForm = document.getElementById("trip-form");
  const daysInput = document.getElementById("days-input");
  const travellersInput = document.getElementById("travellers-input");
  const travelStyleSelect = document.getElementById("travel-style-select");
  const currencySelect = document.getElementById("currency-select");
  const exchangeRateInput = document.getElementById("exchange-rate-input");
  const tripSummaryPill = document.getElementById("trip-summary-pill");
  const coldTip = document.getElementById("cold-tip");
  const resetAllBtn = document.getElementById("reset-all-btn");

  // Banner Elements
  const placeBanner = document.getElementById("place-banner");
  const bannerFallback = document.getElementById("banner-fallback");
  const bannerEmoji = document.getElementById("banner-emoji");
  const bannerImg = document.getElementById("banner-img");
  const bannerGroupChip = document.getElementById("banner-group-chip");
  const bannerClimateChip = document.getElementById("banner-climate-chip");
  const bannerTitle = document.getElementById("banner-title");
  const bannerFactorBadge = document.getElementById("banner-factor-badge");
  const bannerFamousFor = document.getElementById("banner-famous-for");
  const bannerBestTime = document.getElementById("banner-best-time");
  const bannerWeatherTip = document.getElementById("banner-weather-tip");
  const bannerGoodToKnow = document.getElementById("banner-good-to-know");

  // Suitcase & Checklist Elements
  const suitcaseFillRect = document.getElementById("suitcase-fill-rect");
  const readyStamp = document.getElementById("ready-stamp");
  const progressPercent = document.getElementById("progress-percent");
  const progressTrack = document.getElementById("progress-track");
  const progressBarFill = document.getElementById("progress-bar-fill");
  const progressCounts = document.getElementById("progress-counts");

  const addItemForm = document.getElementById("add-item-form");
  const newItemName = document.getElementById("new-item-name");
  const newItemQty = document.getElementById("new-item-qty");
  const newItemCategory = document.getElementById("new-item-category");
  const checklistContainer = document.getElementById("checklist-container");
  const checkAllBtn = document.getElementById("check-all-btn");
  const uncheckAllBtn = document.getElementById("uncheck-all-btn");

  // Cost Estimate & Expenses Elements
  const useEstimateBtn = document.getElementById("use-estimate-btn");
  const estimateFormulaNote = document.getElementById("estimate-formula-note");
  const estimateTotalEl = document.getElementById("estimate-total");
  const estimateBreakdownEl = document.getElementById("estimate-breakdown");

  const budgetCurrencyLabel = document.getElementById("budget-currency-label");
  const budgetInput = document.getElementById("budget-input");
  const clearBudgetBtn = document.getElementById("clear-budget-btn");
  const compareEstimatedEl = document.getElementById("compare-estimated");
  const totalSpentEl = document.getElementById("total-spent");
  const amountLeftEl = document.getElementById("amount-left");
  const expenseCountBadge = document.getElementById("expense-count-badge");
  const addExpenseForm = document.getElementById("add-expense-form");
  const expenseLabelInput = document.getElementById("expense-label");
  const expenseCategorySelect = document.getElementById("expense-category");
  const expenseAmountInput = document.getElementById("expense-amount");
  const categorySubtotalsEl = document.getElementById("category-subtotals");
  const expenseListEl = document.getElementById("expense-list");

  // Picker UI state
  let browseMode = "countries"; // "countries" | "types"
  let activeCountryId = null; // null = Step 1 (all countries), string = Step 2 (country's places)
  let searchQuery = "";

  // Photo resolver cache & throttled queue (fetches real Wikimedia Commons landmark thumbnails)
  let photoCache = {};
  try {
    photoCache = JSON.parse(localStorage.getItem(PHOTO_CACHE_KEY) || "{}");
  } catch {
    photoCache = {};
  }
  const pendingPhotoRequests = new Map();
  const wikiQueue = [];
  let activeWikiFetches = 0;

  function savePhotoCache() {
    try {
      localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(photoCache));
    } catch {
      // Ignore quota errors
    }
  }

  function processWikiQueue() {
    while (activeWikiFetches < 4 && wikiQueue.length > 0) {
      const { wikiTitle, resolve } = wikiQueue.shift();
      activeWikiFetches += 1;
      fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          const src = data && data.thumbnail && data.thumbnail.source ? data.thumbnail.source : "";
          if (src) {
            photoCache[wikiTitle] = src;
            savePhotoCache();
          }
          resolve(src);
        })
        .catch(() => resolve(""))
        .finally(() => {
          activeWikiFetches -= 1;
          processWikiQueue();
        });
    }
  }

  function resolveWikiPhoto(wikiTitle) {
    if (!wikiTitle) return Promise.resolve("");
    if (photoCache[wikiTitle]) return Promise.resolve(photoCache[wikiTitle]);
    if (pendingPhotoRequests.has(wikiTitle)) return pendingPhotoRequests.get(wikiTitle);

    const promise = new Promise((resolve) => {
      wikiQueue.push({ wikiTitle, resolve });
      processWikiQueue();
    }).finally(() => {
      pendingPhotoRequests.delete(wikiTitle);
    });

    pendingPhotoRequests.set(wikiTitle, promise);
    return promise;
  }

  function attachPhotoWithFallback(imgEl, item, altText) {
    imgEl.classList.add("img-hidden");
    imgEl.alt = altText;
    imgEl.loading = "lazy";
    imgEl.referrerPolicy = "no-referrer";

    const tryFallbackPhoto = () => {
      if (item.photo && imgEl.dataset.usedFallback !== "1") {
        imgEl.dataset.usedFallback = "1";
        imgEl.src = item.photo;
      } else {
        imgEl.classList.add("img-hidden");
      }
    };

    imgEl.onload = () => {
      imgEl.classList.remove("img-hidden");
    };
    imgEl.onerror = () => {
      tryFallbackPhoto();
    };

    imgEl.dataset.usedFallback = "0";
    if (item.wiki) {
      resolveWikiPhoto(item.wiki).then((wikiSrc) => {
        if (!imgEl.isConnected) return;
        if (wikiSrc) {
          imgEl.src = wikiSrc;
        } else {
          tryFallbackPhoto();
        }
      });
    } else if (item.photo) {
      imgEl.dataset.usedFallback = "1";
      imgEl.src = item.photo;
    }
  }

  function createId(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function formatMoney(value) {
    const currencyInfo = CURRENCIES[state.currency] || CURRENCIES.USD;
    const num = Number(value) || 0;
    return `${currencyInfo.symbol}${num.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  }

  function getPlace(placeId) {
    return DESTINATION_MAP[placeId] || DESTINATION_MAP["whole-japan"];
  }

  function calculateEstimate() {
    const place = getPlace(state.destinationId);
    const days = Math.max(1, Number(state.days) || 1);
    const travellers = Math.max(1, Number(state.travellers) || 1);
    const baseRate = STYLE_RATES_USD[state.travelStyle] || STYLE_RATES_USD.standard;
    const rate = Math.max(0.01, Number(state.exchangeRate) || 1);

    const totalUsd = baseRate * place.factor * days * travellers;
    const totalConverted = totalUsd * rate;

    const splits = EXPENSE_CATEGORIES.map((cat) => ({
      key: cat.key,
      label: cat.label,
      share: cat.share,
      amount: totalConverted * cat.share
    }));

    return {
      place,
      days,
      travellers,
      baseRate,
      rate,
      totalConverted,
      splits
    };
  }

  function buildGeneratedItems(destinationId, days) {
    const place = getPlace(destinationId);
    const safeDays = Math.max(1, Math.min(90, Number(days) || 1));
    const bottomsCount = Math.max(2, Math.ceil(safeDays / 2));
    const sleepwearCount = Math.max(1, Math.ceil(safeDays / 4));
    const layerCount = Math.max(2, Math.ceil(safeDays / 2));

    const items = [
      { name: "Tops / T-shirts", qty: safeDays, category: "clothing" },
      { name: "Underwear", qty: safeDays + 1, category: "clothing" },
      { name: "Socks (pairs)", qty: safeDays + 1, category: "clothing" },
      { name: "Pants / Bottoms", qty: bottomsCount, category: "clothing" },
      { name: "Sleepwear", qty: sleepwearCount, category: "clothing" },
      { name: "Comfortable walking shoes", qty: 1, category: "clothing" },

      { name: "Toothbrush & toothpaste", qty: 1, category: "toiletries" },
      { name: "Deodorant", qty: 1, category: "toiletries" },
      { name: "Shampoo & body wash", qty: 1, category: "toiletries" },
      { name: "Hairbrush / comb", qty: 1, category: "toiletries" },

      { name: "ID / Passport", qty: 1, category: "documents" },
      { name: "Tickets & boarding passes", qty: 1, category: "documents" },
      { name: "Stay / hotel confirmation", qty: 1, category: "documents" },
      { name: "Cards & local cash", qty: 1, category: "documents" },

      { name: "Phone & charging cable", qty: 1, category: "tech" },
      { name: "Portable power bank", qty: 1, category: "tech" },
      { name: "Headphones / earbuds", qty: 1, category: "tech" },
      { name: "Travel power adapter", qty: 1, category: "tech" }
    ];

    if (place.countryId) {
      items.push({ name: "Visa / travel insurance copy", qty: 1, category: "documents" });
    }

    // Climate-based rules
    if (place.climate === "cold") {
      items.push(
        { name: "Sweaters", qty: layerCount, category: "clothing" },
        { name: "Warm coat", qty: 1, category: "clothing" },
        { name: "Gloves", qty: 1, category: "clothing" },
        { name: "Warm hat", qty: 1, category: "clothing" },
        { name: "Scarf", qty: 1, category: "clothing" },
        { name: "Thermal wear", qty: layerCount, category: "clothing" },
        { name: "Moisturizer & lip balm", qty: 1, category: "toiletries" },
        { name: "Insulated thermos", qty: 1, category: "destination gear" }
      );
    } else if (place.climate === "desert" || place.climate === "warm") {
      items.push(
        { name: "Light cotton clothes", qty: Math.max(2, Math.ceil(safeDays * 0.75)), category: "clothing" },
        { name: "Sun hat", qty: 1, category: "clothing" },
        { name: "Sunscreen", qty: 1, category: "toiletries" },
        { name: "Sunglasses", qty: 1, category: "destination gear" },
        { name: "Water bottle", qty: 1, category: "destination gear" }
      );
    } else if (place.climate === "tropical") {
      items.push(
        { name: "Quick-dry clothes", qty: Math.max(2, Math.ceil(safeDays * 0.75)), category: "clothing" },
        { name: "Raincoat", qty: 1, category: "clothing" },
        { name: "Swimwear", qty: Math.max(2, Math.ceil(safeDays / 3)), category: "clothing" },
        { name: "Insect repellent", qty: 1, category: "toiletries" },
        { name: "Sunscreen", qty: 1, category: "toiletries" },
        { name: "Waterproof dry pouch", qty: 1, category: "destination gear" }
      );
    } else {
      // mild climate
      items.push(
        { name: "Light jacket", qty: 1, category: "clothing" },
        { name: "Compact umbrella", qty: 1, category: "destination gear" },
        { name: "Daypack", qty: 1, category: "destination gear" }
      );
    }

    // Helpful extra gear for specific trip types or coastal spots
    if (["beach", "goa-beaches", "amalfi-coast", "french-riviera", "santorini", "mykonos"].includes(place.id)) {
      items.push(
        { name: "Swimwear", qty: Math.max(2, Math.ceil(safeDays / 3)), category: "clothing" },
        { name: "Flip-flops / sandals", qty: 1, category: "destination gear" }
      );
    }

    if (["mountains", "ladakh", "everest-base-camp", "banff"].includes(place.id)) {
      items.push(
        { name: "Hiking boots", qty: 1, category: "destination gear" },
        { name: "First-aid kit & blister plasters", qty: 1, category: "destination gear" }
      );
    }

    if (place.id === "camping") {
      items.push(
        { name: "Tent & sleeping bag", qty: 1, category: "destination gear" },
        { name: "Headlamp / flashlight", qty: 1, category: "destination gear" },
        { name: "Insect repellent", qty: 1, category: "toiletries" }
      );
    } else if (place.id === "road-trip") {
      items.push(
        { name: "Driver's license & car papers", qty: 1, category: "documents" },
        { name: "Car phone mount & charger", qty: 1, category: "tech" },
        { name: "Road snacks & neck pillow", qty: 1, category: "destination gear" }
      );
    } else if (place.id === "business-trip") {
      items.push(
        { name: "Formal attire / blazer", qty: Math.max(1, Math.ceil(safeDays / 3)), category: "clothing" },
        { name: "Laptop & charger", qty: 1, category: "tech" },
        { name: "Notebook & pen", qty: 1, category: "destination gear" }
      );
    } else if (place.id === "theme-park") {
      items.push(
        { name: "Crossbody bag / fanny pack", qty: 1, category: "destination gear" },
        { name: "Portable misting fan / poncho", qty: 1, category: "destination gear" }
      );
    }

    const seen = new Set();
    const uniqueItems = [];
    items.forEach((item) => {
      const key = item.name.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        uniqueItems.push({
          id: createId("item"),
          name: item.name,
          qty: item.qty,
          category: item.category,
          checked: false,
          isCustom: false
        });
      }
    });

    return uniqueItems;
  }

  function createDefaultState() {
    const destinationId = "whole-japan";
    const days = 5;
    return {
      destinationId,
      days,
      travellers: 2,
      travelStyle: "standard",
      currency: "USD",
      exchangeRate: 1,
      items: buildGeneratedItems(destinationId, days),
      expenses: [],
      budget: ""
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      let destinationId = parsed.destinationId;
      if (!DESTINATION_MAP[destinationId] && COUNTRY_MAP[destinationId]) {
        destinationId = `whole-${destinationId}`;
      }
      if (!DESTINATION_MAP[destinationId]) {
        destinationId = "whole-japan";
      }
      const currency = CURRENCIES[parsed.currency] ? parsed.currency : "USD";
      const days = Math.max(1, Math.min(90, Number(parsed.days) || 5));
      return {
        destinationId,
        days,
        travellers: Math.max(1, Math.min(30, Number(parsed.travellers) || 2)),
        travelStyle: STYLE_RATES_USD[parsed.travelStyle] ? parsed.travelStyle : "standard",
        currency,
        exchangeRate: Math.max(0.01, Number(parsed.exchangeRate) || CURRENCIES[currency].defaultRate),
        items: Array.isArray(parsed.items) ? parsed.items : buildGeneratedItems(destinationId, days),
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
        budget:
          parsed.budget === "" || parsed.budget === null || parsed.budget === undefined
            ? ""
            : Number(parsed.budget)
      };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function applyThemeVariables(place) {
    const theme = THEMES[place.theme] || THEMES.sky;
    document.documentElement.style.setProperty("--place-bg", theme.bg);
    document.documentElement.style.setProperty("--place-border", theme.border);
    document.documentElement.style.setProperty("--place-accent", theme.accent);
  }

  function renderStepPills() {
    const place = getPlace(state.destinationId);
    const inStep2 = browseMode === "countries" && Boolean(activeCountryId);
    const hasSpecificPlace = Boolean(place && !place.isWholeCountry);

    stepPill1.classList.remove("active", "done");
    stepPill2.classList.remove("active", "done");
    stepPill3.classList.remove("active", "done");

    if (browseMode === "types") {
      stepPill1.classList.add("done");
      stepPill2.classList.add("done");
      stepPill3.classList.add("active");
      return;
    }

    if (!inStep2) {
      stepPill1.classList.add("active");
    } else if (!hasSpecificPlace) {
      stepPill1.classList.add("done");
      stepPill2.classList.add("active");
    } else {
      stepPill1.classList.add("done");
      stepPill2.classList.add("done");
      stepPill3.classList.add("active");
    }
  }

  function createPictureCard({
    item,
    title,
    subtitle,
    tagLeft,
    tagRight,
    badge,
    isSelected,
    isWholeCard,
    onClick
  }) {
    const theme = THEMES[item.theme] || THEMES.sky;
    const card = document.createElement("button");
    card.type = "button";
    card.className = `dest-card${isSelected ? " selected" : ""}${isWholeCard ? " dest-card-whole" : ""}`;
    card.style.background = isSelected ? theme.bg : "#ffffff";

    const media = document.createElement("div");
    media.className = "dest-media";

    const fallback = document.createElement("div");
    fallback.className = "media-fallback";
    fallback.style.background = theme.gradient;

    const emoji = document.createElement("span");
    emoji.className = "fallback-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = item.emoji || item.flag || "🌍";
    fallback.appendChild(emoji);

    const img = document.createElement("img");
    attachPhotoWithFallback(img, item, title);

    media.append(fallback, img);

    if (badge) {
      const badgeEl = document.createElement("span");
      badgeEl.className = "dest-card-badge";
      badgeEl.textContent = badge;
      media.appendChild(badgeEl);
    }

    const body = document.createElement("div");
    body.className = "dest-card-body";

    const nameEl = document.createElement("span");
    nameEl.className = "dest-card-name";
    nameEl.textContent = title;
    body.appendChild(nameEl);

    if (subtitle) {
      const subEl = document.createElement("span");
      subEl.className = "dest-card-sub";
      subEl.textContent = subtitle;
      body.appendChild(subEl);
    }

    const meta = document.createElement("div");
    meta.className = "dest-card-meta";

    const leftTag = document.createElement("span");
    leftTag.className = "climate-tag";
    leftTag.style.background = theme.bg;
    leftTag.textContent = tagLeft;

    const rightTag = document.createElement("span");
    rightTag.textContent = tagRight;

    meta.append(leftTag, rightTag);
    body.appendChild(meta);
    card.append(media, body);
    card.addEventListener("click", onClick);
    return card;
  }

  function renderCountryStep1(query) {
    const selectedPlace = getPlace(state.destinationId);

    const matchingCountries = COUNTRIES.filter((country) => {
      if (!query) return true;
      const inCountry =
        country.name.toLowerCase().includes(query) ||
        country.climate.toLowerCase().includes(query) ||
        country.famousFor.toLowerCase().includes(query);
      const inPlaces = country.places.some(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.climate.toLowerCase().includes(query) ||
          p.famousFor.toLowerCase().includes(query)
      );
      return inCountry || inPlaces;
    });

    if (matchingCountries.length > 0) {
      const group = document.createElement("div");
      group.className = "dest-group";

      const header = document.createElement("div");
      header.className = "dest-group-header";

      const title = document.createElement("h3");
      title.className = "dest-group-title";
      title.textContent = "Step 1: Pick a Country";

      const count = document.createElement("span");
      count.className = "dest-group-count";
      count.textContent = `${matchingCountries.length} ${matchingCountries.length === 1 ? "country" : "countries"}`;

      header.append(title, count);
      group.appendChild(header);

      const grid = document.createElement("div");
      grid.className = "dest-grid";

      matchingCountries.forEach((country) => {
        const preview = country.places.map((p) => p.name.split(" (")[0]).slice(0, 3).join(", ");
        const isCurrentCountry = selectedPlace.countryId === country.id;
        const card = createPictureCard({
          item: { ...country, emoji: country.flag },
          title: `${country.flag} ${country.name}`,
          subtitle: preview,
          tagLeft: `${country.places.length} places`,
          tagRight: `${country.factor.toFixed(1)}x cost`,
          badge: "Step 1",
          isSelected: isCurrentCountry,
          isWholeCard: false,
          onClick: () => openCountryStep2(country.id)
        });
        grid.appendChild(card);
      });

      group.appendChild(grid);
      destinationPicker.appendChild(group);
    }

    // When searching in Step 1, also surface matching famous places & trip types for 1-click access
    if (query) {
      const matchingPlaces = DESTINATIONS.filter(
        (d) =>
          d.group === "place" &&
          (d.name.toLowerCase().includes(query) ||
            d.countryName.toLowerCase().includes(query) ||
            d.climate.toLowerCase().includes(query) ||
            d.famousFor.toLowerCase().includes(query))
      );

      if (matchingPlaces.length > 0) {
        const pGroup = document.createElement("div");
        pGroup.className = "dest-group";

        const pHeader = document.createElement("div");
        pHeader.className = "dest-group-header";

        const pTitle = document.createElement("h3");
        pTitle.className = "dest-group-title";
        pTitle.textContent = "Matching Famous Places";

        const pCount = document.createElement("span");
        pCount.className = "dest-group-count";
        pCount.textContent = `${matchingPlaces.length}`;

        pHeader.append(pTitle, pCount);
        pGroup.appendChild(pHeader);

        const pGrid = document.createElement("div");
        pGrid.className = "dest-grid";

        matchingPlaces.forEach((place) => {
          const card = createPictureCard({
            item: place,
            title: place.name,
            subtitle: place.countryName,
            tagLeft: place.climate,
            tagRight: `${place.factor.toFixed(1)}x`,
            badge: COUNTRY_MAP[place.countryId].flag,
            isSelected: state.destinationId === place.id,
            isWholeCard: false,
            onClick: () => {
              activeCountryId = place.countryId;
              selectDestination(place.id);
            }
          });
          pGrid.appendChild(card);
        });

        pGroup.appendChild(pGrid);
        destinationPicker.appendChild(pGroup);
      }

      const matchingTypes = DESTINATIONS.filter(
        (d) =>
          d.group === "type" &&
          (d.name.toLowerCase().includes(query) || d.climate.toLowerCase().includes(query))
      );

      if (matchingTypes.length > 0) {
        const tGroup = document.createElement("div");
        tGroup.className = "dest-group";

        const tHeader = document.createElement("div");
        tHeader.className = "dest-group-header";

        const tTitle = document.createElement("h3");
        tTitle.className = "dest-group-title";
        tTitle.textContent = "Matching Trip Types";

        const tCount = document.createElement("span");
        tCount.className = "dest-group-count";
        tCount.textContent = `${matchingTypes.length}`;

        tHeader.append(tTitle, tCount);
        tGroup.appendChild(tHeader);

        const tGrid = document.createElement("div");
        tGrid.className = "dest-grid";

        matchingTypes.forEach((type) => {
          const card = createPictureCard({
            item: type,
            title: type.name,
            subtitle: type.famousFor,
            tagLeft: type.climate,
            tagRight: `${type.factor.toFixed(1)}x`,
            badge: "Trip type",
            isSelected: state.destinationId === type.id,
            isWholeCard: false,
            onClick: () => selectDestination(type.id)
          });
          tGrid.appendChild(card);
        });

        tGroup.appendChild(tGrid);
        destinationPicker.appendChild(tGroup);
      }

      if (matchingCountries.length === 0 && matchingPlaces.length === 0 && matchingTypes.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-note";
        empty.textContent = "No matching countries, places, or trip types found.";
        destinationPicker.appendChild(empty);
      }
    }
  }

  function renderCountryStep2(countryId, query) {
    const country = COUNTRY_MAP[countryId];
    if (!country) {
      activeCountryId = null;
      renderCountryStep1(query);
      return;
    }

    const bar = document.createElement("div");
    bar.className = "step2-bar";

    const leftWrap = document.createElement("div");
    leftWrap.className = "step2-title-wrap";

    const backBtn = document.createElement("button");
    backBtn.type = "button";
    backBtn.id = "back-to-countries-btn";
    backBtn.className = "btn btn-small btn-ghost";
    backBtn.textContent = "← All Countries";
    backBtn.addEventListener("click", () => {
      activeCountryId = null;
      searchQuery = "";
      placeSearchInput.value = "";
      renderDestinationPicker();
    });

    const title = document.createElement("h3");
    title.className = "step2-country-title";
    title.textContent = `${country.flag} ${country.name} — Step 2: Pick a Famous Place or Whole Country`;

    leftWrap.append(backBtn, title);

    const factorPill = document.createElement("span");
    factorPill.className = "pill";
    factorPill.textContent = `Country cost factor: ${country.factor.toFixed(1)}x`;

    bar.append(leftWrap, factorPill);
    destinationPicker.appendChild(bar);

    const wholeEntry = DESTINATION_MAP[`whole-${country.id}`];
    const placeEntries = country.places.map((p) => DESTINATION_MAP[p.id]);
    const allOptions = [wholeEntry, ...placeEntries].filter((entry) => {
      if (!query) return true;
      return (
        entry.name.toLowerCase().includes(query) ||
        entry.climate.toLowerCase().includes(query) ||
        entry.famousFor.toLowerCase().includes(query) ||
        (entry.isWholeCountry && "whole country".includes(query))
      );
    });

    if (allOptions.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-note";
      empty.textContent = `No matching places in ${country.name}. Clear search or go back to all countries.`;
      destinationPicker.appendChild(empty);
      return;
    }

    const group = document.createElement("div");
    group.className = "dest-group";

    const grid = document.createElement("div");
    grid.className = "dest-grid";

    allOptions.forEach((entry) => {
      const card = createPictureCard({
        item: entry,
        title: entry.isWholeCountry ? `Whole country (${country.name})` : entry.name,
        subtitle: entry.famousFor,
        tagLeft: entry.climate,
        tagRight: `${entry.factor.toFixed(1)}x`,
        badge: entry.isWholeCountry ? "Whole country" : "Famous place",
        isSelected: state.destinationId === entry.id,
        isWholeCard: entry.isWholeCountry,
        onClick: () => selectDestination(entry.id)
      });
      grid.appendChild(card);
    });

    group.appendChild(grid);
    destinationPicker.appendChild(group);
  }

  function renderTripTypesView(query) {
    const matches = DESTINATIONS.filter((d) => {
      if (d.group !== "type") return false;
      if (!query) return true;
      return (
        d.name.toLowerCase().includes(query) ||
        d.climate.toLowerCase().includes(query) ||
        d.famousFor.toLowerCase().includes(query)
      );
    });

    const group = document.createElement("div");
    group.className = "dest-group";

    const header = document.createElement("div");
    header.className = "dest-group-header";

    const title = document.createElement("h3");
    title.className = "dest-group-title";
    title.textContent = "Trip Types";

    const count = document.createElement("span");
    count.className = "dest-group-count";
    count.textContent = `${matches.length}`;

    header.append(title, count);
    group.appendChild(header);

    if (matches.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-note";
      empty.textContent = "No matching trip types found.";
      group.appendChild(empty);
    } else {
      const grid = document.createElement("div");
      grid.className = "dest-grid";

      matches.forEach((type) => {
        const card = createPictureCard({
          item: type,
          title: type.name,
          subtitle: type.famousFor,
          tagLeft: type.climate,
          tagRight: `${type.factor.toFixed(1)}x`,
          badge: "Trip type",
          isSelected: state.destinationId === type.id,
          isWholeCard: false,
          onClick: () => selectDestination(type.id)
        });
        grid.appendChild(card);
      });

      group.appendChild(grid);
    }

    destinationPicker.appendChild(group);
  }

  function renderDestinationPicker() {
    destinationPicker.innerHTML = "";
    const query = searchQuery.trim().toLowerCase();
    renderStepPills();

    if (browseMode === "types") {
      renderTripTypesView(query);
    } else if (activeCountryId) {
      renderCountryStep2(activeCountryId, query);
    } else {
      renderCountryStep1(query);
    }
  }

  function renderPlaceBannerAndControls() {
    const place = getPlace(state.destinationId);
    const theme = THEMES[place.theme] || THEMES.sky;
    applyThemeVariables(place);

    daysInput.value = state.days;
    travellersInput.value = state.travellers;
    travelStyleSelect.value = state.travelStyle;
    currencySelect.value = state.currency;
    if (document.activeElement !== exchangeRateInput) {
      exchangeRateInput.value = state.exchangeRate;
    }

    const dayLabel = state.days === 1 ? "1 Day" : `${state.days} Days`;
    const travellerLabel = state.travellers === 1 ? "1 Traveller" : `${state.travellers} Travellers`;
    const placeLabel = place.countryName && !place.isWholeCountry
      ? `${place.countryName} • ${place.name}`
      : place.name;
    tripSummaryPill.textContent = `${placeLabel} • ${dayLabel} • ${travellerLabel}`;
    tripSummaryPill.style.background = theme.bg;
    tripSummaryPill.style.borderColor = theme.border;

    if (place.climate === "cold") {
      coldTip.classList.remove("hidden");
    } else {
      coldTip.classList.add("hidden");
    }

    // Chosen Place Picture Banner at Top
    placeBanner.style.background = theme.bg;
    placeBanner.style.borderColor = theme.border;
    bannerFallback.style.background = theme.gradient;
    bannerEmoji.textContent = place.emoji;
    attachPhotoWithFallback(bannerImg, place, `${place.name} picture banner`);

    if (place.group === "type") {
      bannerGroupChip.textContent = "Trip type";
    } else if (place.isWholeCountry) {
      bannerGroupChip.textContent = `Whole country • ${place.countryName}`;
    } else {
      bannerGroupChip.textContent = `${place.countryName} • Famous place`;
    }

    bannerClimateChip.textContent = `${place.climate[0].toUpperCase()}${place.climate.slice(1)} climate`;
    bannerTitle.textContent = `${place.emoji} ${place.name}`;
    bannerFactorBadge.textContent = `Cost factor: ${place.factor.toFixed(1)}x`;
    bannerFamousFor.textContent = place.famousFor;
    bannerBestTime.textContent = place.bestTime;
    bannerWeatherTip.textContent = place.weatherTip;
    bannerGoodToKnow.textContent = place.goodToKnow;
  }

  function renderSuitcaseAndProgress() {
    const total = state.items.length;
    const packed = state.items.filter((item) => item.checked).length;
    const percent = total === 0 ? 0 : Math.round((packed / total) * 100);

    const maxBodyHeight = 114;
    const bottomY = 162;
    const fillHeight = (percent / 100) * maxBodyHeight;
    const fillY = bottomY - fillHeight;

    suitcaseFillRect.setAttribute("y", fillY.toFixed(2));
    suitcaseFillRect.setAttribute("height", fillHeight.toFixed(2));

    progressPercent.textContent = `${percent}%`;
    progressBarFill.style.width = `${percent}%`;
    progressTrack.setAttribute("aria-valuenow", String(percent));
    progressCounts.textContent = `${packed} of ${total} ${total === 1 ? "item" : "items"} packed`;

    if (total > 0 && percent === 100) {
      readyStamp.classList.remove("hidden");
    } else {
      readyStamp.classList.add("hidden");
    }
  }

  function renderChecklist() {
    checklistContainer.innerHTML = "";

    PACKING_CATEGORIES.forEach((cat) => {
      const groupItems = state.items.filter((item) => item.category === cat.key);
      const checkedCount = groupItems.filter((item) => item.checked).length;

      const groupEl = document.createElement("div");
      groupEl.className = "category-group";

      const headerEl = document.createElement("div");
      headerEl.className = "category-header";

      const titleSpan = document.createElement("span");
      titleSpan.textContent = cat.label;

      const countSpan = document.createElement("span");
      countSpan.className = "category-count";
      countSpan.textContent = `${checkedCount}/${groupItems.length}`;

      headerEl.append(titleSpan, countSpan);
      groupEl.appendChild(headerEl);

      if (groupItems.length === 0) {
        const emptyP = document.createElement("p");
        emptyP.className = "empty-note";
        emptyP.textContent = "No items in this category.";
        groupEl.appendChild(emptyP);
      } else {
        const ul = document.createElement("ul");
        ul.className = "item-list";

        groupItems.forEach((item) => {
          const li = document.createElement("li");
          li.className = `item-row${item.checked ? " checked" : ""}`;

          const label = document.createElement("label");
          label.className = "item-label";

          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.className = "item-checkbox";
          checkbox.checked = Boolean(item.checked);
          checkbox.addEventListener("change", () => {
            item.checked = checkbox.checked;
            saveState();
            renderChecklist();
            renderSuitcaseAndProgress();
          });

          const nameSpan = document.createElement("span");
          nameSpan.className = "item-text";
          nameSpan.textContent = item.name;

          label.append(checkbox, nameSpan);

          const qtySpan = document.createElement("span");
          qtySpan.className = "item-qty";
          qtySpan.textContent = `x${item.qty || 1}`;

          const removeBtn = document.createElement("button");
          removeBtn.type = "button";
          removeBtn.className = "remove-btn";
          removeBtn.title = `Remove ${item.name}`;
          removeBtn.setAttribute("aria-label", `Remove ${item.name}`);
          removeBtn.textContent = "×";
          removeBtn.addEventListener("click", () => {
            state.items = state.items.filter((entry) => entry.id !== item.id);
            saveState();
            renderChecklist();
            renderSuitcaseAndProgress();
          });

          li.append(label, qtySpan, removeBtn);
          ul.appendChild(li);
        });

        groupEl.appendChild(ul);
      }

      checklistContainer.appendChild(groupEl);
    });
  }

  function renderEstimateAndExpenses() {
    const estimate = calculateEstimate();
    const styleLabel = state.travelStyle[0].toUpperCase() + state.travelStyle.slice(1);
    const countryTag = estimate.place.countryName ? `${estimate.place.countryName} factor ` : "";

    estimateFormulaNote.textContent =
      `Rough estimate for ${estimate.place.name} (${countryTag}${estimate.place.factor.toFixed(1)}x) • ` +
      `${estimate.days} ${estimate.days === 1 ? "day" : "days"} × ` +
      `${estimate.travellers} ${estimate.travellers === 1 ? "traveller" : "travellers"} • ` +
      `${styleLabel} ($${estimate.baseRate}/person/day)`;

    estimateTotalEl.textContent = formatMoney(estimate.totalConverted);
    compareEstimatedEl.textContent = formatMoney(estimate.totalConverted);

    estimateBreakdownEl.innerHTML = "";
    estimate.splits.forEach((split) => {
      const box = document.createElement("div");
      box.className = "estimate-split-item";

      const labelEl = document.createElement("span");
      labelEl.textContent = `${split.label} (${Math.round(split.share * 100)}%)`;

      const valueEl = document.createElement("strong");
      valueEl.textContent = formatMoney(split.amount);

      box.append(labelEl, valueEl);
      estimateBreakdownEl.appendChild(box);
    });

    budgetCurrencyLabel.textContent = state.currency;
    const totalSpent = state.expenses.reduce((sum, exp) => sum + Number(exp.amount || 0), 0);
    totalSpentEl.textContent = formatMoney(totalSpent);
    totalSpentEl.classList.remove("negative");
    expenseCountBadge.textContent = `${state.expenses.length} ${state.expenses.length === 1 ? "item" : "items"}`;

    if (document.activeElement !== budgetInput) {
      budgetInput.value = state.budget === "" ? "" : state.budget;
    }

    amountLeftEl.classList.remove("positive", "negative", "muted");
    if (state.budget === "" || Number.isNaN(Number(state.budget))) {
      amountLeftEl.textContent = "No budget";
      amountLeftEl.classList.add("muted");
      if (totalSpent > estimate.totalConverted && totalSpent > 0) {
        totalSpentEl.classList.add("negative");
      }
    } else {
      const remaining = Number(state.budget) - totalSpent;
      if (remaining >= 0) {
        amountLeftEl.textContent = formatMoney(remaining);
        amountLeftEl.classList.add("positive");
      } else {
        amountLeftEl.textContent = `-${formatMoney(Math.abs(remaining))}`;
        amountLeftEl.classList.add("negative");
        totalSpentEl.classList.add("negative");
      }
    }

    categorySubtotalsEl.innerHTML = "";
    EXPENSE_CATEGORIES.forEach((cat) => {
      const subtotal = state.expenses
        .filter((exp) => exp.category === cat.key)
        .reduce((sum, exp) => sum + Number(exp.amount || 0), 0);

      const card = document.createElement("div");
      card.className = "subtotal-card";

      const nameEl = document.createElement("span");
      nameEl.textContent = cat.label;

      const amtEl = document.createElement("strong");
      amtEl.textContent = formatMoney(subtotal);

      card.append(nameEl, amtEl);
      categorySubtotalsEl.appendChild(card);
    });

    expenseListEl.innerHTML = "";
    if (state.expenses.length === 0) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "empty-note";
      emptyLi.textContent = "No expenses added yet.";
      expenseListEl.appendChild(emptyLi);
      return;
    }

    state.expenses.forEach((exp) => {
      const li = document.createElement("li");
      li.className = "expense-row";

      const info = document.createElement("div");
      info.className = "expense-info";

      const title = document.createElement("span");
      title.className = "expense-title";
      title.textContent = exp.label;

      const cat = document.createElement("span");
      cat.className = "expense-cat";
      cat.textContent = exp.category;

      info.append(title, cat);

      const right = document.createElement("div");
      right.className = "expense-right";

      const amt = document.createElement("span");
      amt.className = "expense-amt";
      amt.textContent = formatMoney(exp.amount);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.title = `Remove ${exp.label}`;
      removeBtn.setAttribute("aria-label", `Remove ${exp.label}`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", () => {
        state.expenses = state.expenses.filter((entry) => entry.id !== exp.id);
        saveState();
        renderEstimateAndExpenses();
      });

      right.append(amt, removeBtn);
      li.append(info, right);
      expenseListEl.appendChild(li);
    });
  }

  function regenerateChecklistForCurrentTrip(preserveChecked = false) {
    const checkedNames = new Set(
      preserveChecked
        ? state.items.filter((item) => item.checked).map((item) => item.name.toLowerCase())
        : []
    );
    const customItems = state.items.filter((item) => item.isCustom);
    const generatedItems = buildGeneratedItems(state.destinationId, state.days).map((item) => ({
      ...item,
      checked: preserveChecked && checkedNames.has(item.name.toLowerCase())
    }));
    state.items = [...generatedItems, ...customItems];
  }

  function openCountryStep2(countryId) {
    if (!COUNTRY_MAP[countryId]) return;
    activeCountryId = countryId;
    searchQuery = "";
    placeSearchInput.value = "";
    state.destinationId = `whole-${countryId}`;
    regenerateChecklistForCurrentTrip(false);
    saveState();
    renderAll();
  }

  function selectDestination(destinationId) {
    if (!DESTINATION_MAP[destinationId]) return;
    state.destinationId = destinationId;
    regenerateChecklistForCurrentTrip(false);
    saveState();
    renderAll();
  }

  function renderAll() {
    renderDestinationPicker();
    renderPlaceBannerAndControls();
    renderSuitcaseAndProgress();
    renderChecklist();
    renderEstimateAndExpenses();
  }

  // Event Listeners
  placeSearchInput.addEventListener("input", () => {
    searchQuery = placeSearchInput.value;
    renderDestinationPicker();
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      browseMode = btn.dataset.mode === "types" ? "types" : "countries";
      renderDestinationPicker();
    });
  });

  tripForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.days = Math.max(1, Math.min(90, parseInt(daysInput.value, 10) || 1));
    state.travellers = Math.max(1, Math.min(30, parseInt(travellersInput.value, 10) || 1));
    state.travelStyle = STYLE_RATES_USD[travelStyleSelect.value] ? travelStyleSelect.value : "standard";
    state.currency = CURRENCIES[currencySelect.value] ? currencySelect.value : "USD";
    state.exchangeRate = Math.max(0.01, parseFloat(exchangeRateInput.value) || 1);

    regenerateChecklistForCurrentTrip(true);
    saveState();
    renderPlaceBannerAndControls();
    renderChecklist();
    renderSuitcaseAndProgress();
    renderEstimateAndExpenses();
  });

  daysInput.addEventListener("input", () => {
    const parsed = parseInt(daysInput.value, 10);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      state.days = Math.min(90, parsed);
      regenerateChecklistForCurrentTrip(true);
      saveState();
      renderPlaceBannerAndControls();
      renderChecklist();
      renderSuitcaseAndProgress();
      renderEstimateAndExpenses();
    }
  });

  travellersInput.addEventListener("input", () => {
    const parsed = parseInt(travellersInput.value, 10);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      state.travellers = Math.min(30, parsed);
      saveState();
      renderPlaceBannerAndControls();
      renderEstimateAndExpenses();
    }
  });

  travelStyleSelect.addEventListener("change", () => {
    state.travelStyle = STYLE_RATES_USD[travelStyleSelect.value] ? travelStyleSelect.value : "standard";
    saveState();
    renderEstimateAndExpenses();
  });

  currencySelect.addEventListener("change", () => {
    const nextCurrency = CURRENCIES[currencySelect.value] ? currencySelect.value : "USD";
    state.currency = nextCurrency;
    state.exchangeRate = CURRENCIES[nextCurrency].defaultRate;
    exchangeRateInput.value = state.exchangeRate;
    saveState();
    renderEstimateAndExpenses();
  });

  exchangeRateInput.addEventListener("input", () => {
    const parsed = parseFloat(exchangeRateInput.value);
    if (!Number.isNaN(parsed) && parsed > 0) {
      state.exchangeRate = parsed;
      saveState();
      renderEstimateAndExpenses();
    }
  });

  useEstimateBtn.addEventListener("click", () => {
    const estimate = calculateEstimate();
    state.budget = Math.round(estimate.totalConverted * 100) / 100;
    budgetInput.value = state.budget;
    saveState();
    renderEstimateAndExpenses();
  });

  addItemForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = newItemName.value.trim();
    if (!name) return;

    const qty = Math.max(1, Math.min(99, parseInt(newItemQty.value, 10) || 1));
    const category = newItemCategory.value;

    state.items.push({
      id: createId("item"),
      name,
      qty,
      category,
      checked: false,
      isCustom: true
    });

    newItemName.value = "";
    newItemQty.value = "1";
    newItemName.focus();

    saveState();
    renderChecklist();
    renderSuitcaseAndProgress();
  });

  checkAllBtn.addEventListener("click", () => {
    state.items.forEach((item) => {
      item.checked = true;
    });
    saveState();
    renderChecklist();
    renderSuitcaseAndProgress();
  });

  uncheckAllBtn.addEventListener("click", () => {
    state.items.forEach((item) => {
      item.checked = false;
    });
    saveState();
    renderChecklist();
    renderSuitcaseAndProgress();
  });

  addExpenseForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const label = expenseLabelInput.value.trim();
    const category = expenseCategorySelect.value;
    const amount = parseFloat(expenseAmountInput.value);

    if (!label || Number.isNaN(amount) || amount <= 0) return;

    state.expenses.unshift({
      id: createId("exp"),
      label,
      category,
      amount: Math.round(amount * 100) / 100
    });

    expenseLabelInput.value = "";
    expenseAmountInput.value = "";
    expenseLabelInput.focus();

    saveState();
    renderEstimateAndExpenses();
  });

  budgetInput.addEventListener("input", () => {
    const raw = budgetInput.value.trim();
    if (raw === "") {
      state.budget = "";
    } else {
      const parsed = parseFloat(raw);
      state.budget = Number.isNaN(parsed) || parsed < 0 ? 0 : Math.round(parsed * 100) / 100;
    }
    saveState();
    renderEstimateAndExpenses();
  });

  clearBudgetBtn.addEventListener("click", () => {
    state.budget = "";
    budgetInput.value = "";
    saveState();
    renderEstimateAndExpenses();
  });

  resetAllBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = createDefaultState();
    searchQuery = "";
    placeSearchInput.value = "";
    browseMode = "countries";
    activeCountryId = null;
    tabButtons.forEach((b) => b.classList.toggle("active", b.dataset.mode === "countries"));
    saveState();
    renderAll();
  });

  saveState();
  renderAll();
})();
