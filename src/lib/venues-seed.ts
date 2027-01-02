import type { Venue } from "@/lib/types";

/** Fallback venues when Firebase is not configured. */
export const SEED_VENUES: Venue[] = [
  {
    slug: "lax-cabarete",
    name: "LAX Cabarete",
    city: "Cabarete",
    description:
      "Beachfront bar on Cabarete Bay with Ojo Club upstairs. Ninafrika Pal Mambo on Tuesdays and Latin Thursdays from 9 PM, plus Friday reggae, concerts, and sunset sessions.",
    lat: 19.7503643,
    lng: -70.406125,
    emoji: "🎵",
    instagram: "laxcabarete",
    phone: "+18297458811",
  },
  {
    slug: "malecon-puerto-plata",
    name: "Malecón de Puerto Plata",
    city: "Puerto Plata",
    description:
      "Waterfront promenade with free concerts, food festivals, and local gatherings.",
    // Mid-promenade pin — tip-to-tip Malecón spans ~2–3 km; an east-biased pin
    // made Victrola / Plaza / Anfiteatro look like 28–35 min “walks.”
    lat: 19.7968,
    lng: -70.6885,
    emoji: "🌊",
  },
  {
    slug: "kite-beach",
    name: "Kite Beach",
    city: "Cabarete",
    description:
      "World-famous kite surfing beach. Competitions, beach sports, and weekend meetups.",
    lat: 19.7637836,
    lng: -70.4226424,
    emoji: "🏄",
  },
  {
    slug: "liquid-blue-cabarete",
    name: "Liquid Blue Cabarete",
    city: "Cabarete",
    description:
      "Watersports school on Kite Beach since 2014 — kite, wing, eFoil, surf, and sunrise yoga on the sand. Shop at Calle Principal #87.",
    lat: 19.7497315,
    lng: -70.4076978,
    emoji: "🧘",
    instagram: "lbcabarete",
    website: "https://www.lbcabarete.com/fitness-classes/",
    phone: "+18492719573",
  },
  {
    slug: "el-batey-sosua",
    name: "El Batey",
    city: "Sosúa",
    description:
      "Sosúa's walkable downtown district — beach access, the Pedro Clisante restaurant-and-bar strip, shops and cafés by day, then salsa socials and open-mic nights after dark.",
    lat: 19.7676443,
    lng: -70.5085273,
    emoji: "🎤",
  },
  {
    slug: "parque-las-flores-sosua",
    name: "Parque Las Flores",
    city: "Sosúa",
    description:
      "Central park and plaza in El Batey Sosúa — gazebo, vendor tents for community bazaars, and the start point for local races and family days on the downtown strip.",
    lat: 19.762835,
    lng: -70.516708,
    emoji: "🌳",
  },
  {
    slug: "sosua-food-market",
    name: "Sosúa Food Market",
    city: "Sosúa",
    description:
      "Open-air multi-vendor food court at Calle Anacaona & Calle Pablo Neruda in central Sosúa — casual plates, drinks, kids playground, and billed DJ nights under the green arch. Daily 4:00 PM–12:00 AM.",
    lat: 19.7670539,
    lng: -70.5096794,
    emoji: "🍔",
    instagram: "sosuafoodmarket",
    googleRating: 4.8,
    googleReviewCount: 15,
    googleRatingFetchedAt: "2026-09-23T00:00:00.000Z",
  },
  {
    slug: "nonas-grill-kitchen",
    name: "Nona's Grill & Kitchen",
    city: "Sosúa",
    description:
      "Family-run Dominican restaurant on Calle María Montes — comida criolla con historia featuring authentic mofongo, sancocho, fresh seafood, and Caribbean grilled specialties in a welcoming atmosphere. Live music nights and special concerts with Grupo Braho. Behind Super Pola, steps from the Pedro Clisante strip.",
    // Google Places — C. María Montes #16 (was ~465m west toward Pedro Clisante).
    lat: 19.768785,
    lng: -70.506239,
    emoji: "🍽️",
    phone: "+18095711529",
    instagram: "nonasgrillkitchen",
  },
  {
    slug: "hard-rock-sosua",
    name: "Hard Rock Cafe Puerto Plata",
    city: "Sosúa",
    description:
      "Two-story downtown stage in El Batey · Plaza Downtown (Calle Duarte), Sosúa — touring acts, Wednesday karaoke from 7 PM (no cover), family shows, and tribute nights on the North Coast's biggest live-music floor. Hours: closed Monday; Tue–Thu 4:00 PM–12:00 AM; Fri–Sat 12:00 PM–12:00 AM; Sun 12:00 PM–11:00 PM. Rock Shop tickets / WhatsApp +1 849-505-7778.",
    lat: 19.7634107,
    lng: -70.5162309,
    emoji: "🎸",
    instagram: "hardrockcafepuertoplata",
    website: "https://cafe.hardrock.com/puerto-plata/",
    phone: "+18495057778",
  },
  {
    slug: "international-school-sosua",
    name: "International School of Sosúa",
    city: "Sosúa",
    description:
      "Private international school in El Batey (La Mulata #1) — campus performances, sports, and community winter musicals. Est. 1989 · issosua.com · Instagram @issosuahurricanes.",
    lat: 19.765324,
    lng: -70.499295,
    emoji: "🎭",
    instagram: "issosuahurricanes",
    website: "https://www.issosua.com/",
    phone: "+18095713271",
  },
  {
    slug: "castaways-sosua",
    name: "Chill & Grill Bar & Eatery",
    city: "Sosúa",
    description:
      "Casa Linda's community bar and eatery (formerly Castaway's) — food, drink specials, live events, and expat social nights at the Phase 7–9 entrance on Carretera El Choco.",
    lat: 19.7643646,
    lng: -70.4890209,
    emoji: "🎱",
    phone: "+18296798389",
    website: "https://www.facebook.com/chillandgrilldr/",
  },
  {
    slug: "hotel-voramar-sosua",
    name: "Hotel Voramar",
    city: "Sosúa",
    description:
      "Poolside boutique hotel with Friday BBQ nights and live rock and pop cover bands — German-run, steps from Playa Chiquita.",
    lat: 19.7767518,
    lng: -70.509873,
    emoji: "🎵",
    website: "https://www.hotelvoramar-sosua.com/en",
    phone: "+18095713910",
  },
  {
    slug: "casa-coco-sosua",
    name: "CASA COCO 24/7 Eatery & Bar",
    city: "Sosúa",
    description:
      "Open-air 24/7 eatery and bar at Pedro Clisante 3 in El Batey — family plates, live acoustic nights, upstairs games, and a steady Sosúa strip crowd.",
    lat: 19.767004,
    lng: -70.515405,
    emoji: "🥥",
    phone: "+18494435678",
    website: "https://casacocotropicalvillas.com/en/overview",
  },
  {
    slug: "smileys-bar-sosua",
    name: "Smiley's Bar & Restaurant",
    city: "Sosúa",
    description:
      "Open-air courtyard bar on Calle Pedro Clisante — live music, karaoke, and a steady expat crowd on weekend nights.",
    lat: 19.7679864,
    lng: -70.5100086,
    emoji: "🎤",
  },
  {
    slug: "finish-line-sosua",
    name: "Mike's Finish Line Bar",
    city: "Sosúa",
    description:
      "Expat pub at Calle Ayuntamiento 1 (El Batey / Sosúa Abajo) — live music Wednesdays and Saturdays in high season (often Denver), Monday trivia 5–7 PM, and a familiar sports-bar vibe. Open daily ~10 AM–10 PM.",
    lat: 19.7661412,
    lng: -70.5130522,
    emoji: "🍺",
    phone: "+18296782975",
  },
  {
    slug: "playa-sosua",
    name: "Playa Sosúa",
    city: "Sosúa",
    description:
      "Main public beach in Sosúa Bay — calm water, reef snorkeling, beach bars, and weekly pickup sports on the sand.",
    lat: 19.7572211,
    lng: -70.5171504,
    emoji: "🏖️",
  },
  {
    slug: "bar-39-sosua",
    name: "Bar 39",
    city: "Sosúa",
    description:
      "Beachfront bar on Playa Sosúa — ocean views, cold Presidentes, and live music on weekend evenings.",
    // Distinct from Playa Sosúa beach pin (mid-bay); Bar 39 sits on the lounge strip nearer Casa Marina.
    lat: 19.75942,
    lng: -70.51672,
    emoji: "🌴",
    phone: "+18298172884",
  },
  {
    slug: "cheers-bar-sosua",
    name: "Cheers Bar & Grill",
    city: "Sosúa",
    description:
      "Expat-owned sports pub and grill on Calle Pedro Clisante in Sosúa — live acoustic, neo-soul, rock, and blues sets, big-screen sports, pub food, and a laid-back neighborhood bar crowd. Instagram @cheers_bar__and_grill.",
    lat: 19.7678473,
    lng: -70.5103493,
    emoji: "🍻",
    instagram: "cheers_bar__and_grill",
    website: "https://cheersbarngrill.com/",
    phone: "+1809404822463",
  },
  {
    slug: "sosua-jewish-museum",
    name: "Museo Judío de Sosúa",
    city: "Sosúa",
    description:
      "Museum and synagogue honoring the 1940 Jewish refugee settlement — photographs, artifacts, and documentary films on Sosúa's unique heritage next to Casa Marina.",
    // OSM way 204089290 (Jewish Museum building on Calle Dr. Alejo Martínez) —
    // prior pin sat ~30m east in the plaza toward Hotel Sosúa, off the footprint.
    lat: 19.76569,
    lng: -70.516614,
    emoji: "🏛️",
    website: "https://www.sosuajewishmuseum.com/",
  },
  {
    slug: "templo-de-las-americas",
    name: "Templo de las Américas",
    city: "Luperón",
    description:
      "Colonial brick-and-stone church in a garden at La Isabela — built over the site of the 16th-century first Catholic church in the New World, with Atlantic breeze through the nave and Marian imagery inside. Near Parque Nacional Histórico La Isabela / El Castillo.",
    lat: 19.8882,
    lng: -71.07656,
    emoji: "⛪",
    website: "https://es.godominicanrepublic.com/que-hacer/templo-de-las-americas",
  },
  {
    slug: "sosua-diving-center",
    name: "Sosua Diving Center",
    city: "Sosúa",
    description:
      "PADI dive center on La Puntilla — reef dives, snorkeling, and boat trips across 12+ Sosúa Bay sites with experienced local guides.",
    lat: 19.7619578,
    lng: -70.5165768,
    emoji: "🤿",
    website: "https://sosuadivingcenter.com/",
    phone: "+18094749220",
  },
  {
    slug: "natura-cabana",
    name: "Natura Cabana",
    city: "Sosúa",
    description:
      "Boutique eco-resort in Perla Marina — oceanfront yoga temple plus Saturday live music at the beachfront restaurant (acoustic, jazz, and Caribbean fusion).",
    lat: 19.7833499,
    lng: -70.4621124,
    emoji: "🧘",
    instagram: "naturacabana",
    website: "https://naturacabana.com/",
    phone: "+18492147010",
  },
  {
    slug: "el-parq-cabarete",
    name: "El Parq Foodpark",
    city: "Cabarete",
    description:
      "Open-air food park near Encuentro (also billed Encuentro Food Park) — street-food vendors, communal tables, Big Day Karaoke Kids with Francesca on the 2nd & 4th Thursday 5:00–7:00 PM, Shaka Bar Thursday karaoke 7:30–9:30 PM, Ninafrika Dance School Cabarete Friday Latino 8:00–11:00 PM from December, and live bands on Saturdays.",
    lat: 19.7739371,
    lng: -70.4446512,
    emoji: "🍔",
  },
  {
    slug: "ninafrika-dance-school-cabarete",
    name: "Ninafrika Dance School",
    city: "Cabarete",
    description:
      "Cabarete Latin dance school led by Ninafrika — bachata, salsa, merengue, and kizomba. Pal Mambo Tuesdays and Latin Thursdays from 9 PM at Ojo Club (LAX Cabarete); Friday Latino / Viernes Latino 8:00–11:00 PM from December at El Parq / Encuentro Food Park. Call or WhatsApp first to confirm: +1 849-854-9692. Website: ninafrikadance.com. Instagram: @ninafrikadance (school) and @ninafrika_kameroruskova.",
    lat: 19.7503643,
    lng: -70.406125,
    emoji: "💃",
    instagram: "ninafrikadance",
    website: "https://ninafrikadance.com",
    phone: "+18498549692",
  },
  {
    slug: "parada-tipica-el-choco",
    name: "Parada Típica El Choco",
    city: "Sosúa",
    description:
      "Roadside Swiss-Italian restaurant on the Sosúa–Cabarete corridor — Tuesday aperitivo with rotating live bands from 5:00 PM, free finger food, and a local/expat crowd opposite Ocean Village.",
    // OSM amenity "El Choco" on Carretera Sosúa–Cabarete (opposite Ocean Village).
    lat: 19.77269,
    lng: -70.4967789,
    emoji: "🎵",
    phone: "+18098042510",
    instagram: "paradaelchoco",
  },
  {
    slug: "blue-jacktar-playa-dorada",
    name: "Blue JackTar Playa Dorada",
    city: "Puerto Plata",
    description:
      "Resort convention center inside Playa Dorada — ticketed merengue and tribute concerts with local boletería sales across Puerto Plata.",
    // Google Places — Blue JackTar Hotel & Golf, Playa Dorada.
    lat: 19.771843,
    lng: -70.650585,
    emoji: "🎤",
    phone: "+18093203800",
  },
  {
    slug: "hotel-emotions-playa-dorada",
    name: "Hotel Emotions Playa Dorada",
    city: "Puerto Plata",
    description:
      "Emotions by Hodelpa on Calle Principal in Playa Dorada — resort event salon for ticketed concerts and private shows inside the compound.",
    // Google Places — Emotions by Hodelpa Puerto Plata / Calle Principal Playa Dorada.
    lat: 19.770216,
    lng: -70.645005,
    emoji: "🏨",
    phone: "+18093206226",
    website: "https://www.hodelpa.com/",
  },
  {
    slug: "d-classico-sosua",
    name: "D-Classico Merengue Bar",
    city: "Sosúa",
    description:
      "Merengue and bachata bar in the heart of El Batey — local rhythms, dancing crowds, and a classic Sosúa nightlife spot on Pedro Clisante.",
    lat: 19.7640775,
    lng: -70.515048,
    emoji: "💃",
  },
  {
    slug: "ground-zero-disco",
    name: "Ground Zero Discoteca",
    city: "Sosúa",
    description:
      "North Coast discoteca on the Puerto Plata–Sosúa highway opposite Gregorio Luperón Airport — reggaeton, dembow, típico, and late-night parties (closed Mon–Wed).",
    lat: 19.7497279,
    lng: -70.5630864,
    emoji: "🪩",
    instagram: "groundzero_disco",
    phone: "+18494651313",
  },
  {
    slug: "blue-ice-pianobar-sosua",
    name: "Blue Ice Piano Bar & Restaurant",
    city: "Sosúa",
    description:
      "Piano bar and restaurant on Calle Dr. Rosen in El Batey — late nights, gogo dance Saturdays, and WhatsApp reservations for tables.",
    lat: 19.7649879,
    lng: -70.5150442,
    emoji: "🍸",
    instagram: "blueice_pianobar",
    phone: "+18297977856",
  },
  {
    slug: "la-chabola-cabarete",
    name: "La Chabola",
    city: "Cabarete",
    description:
      "Neighborhood pizza bar in Callejón de la Loma — stone-oven pies and local musicians. Closed Mondays. Tuesday Jam (live guitar), Wednesday open mic, and Friday karaoke with Host Cris from 7:30 PM.",
    lat: 19.7488174,
    lng: -70.4146652,
    emoji: "🎤",
    website: "https://www.facebook.com/chabolacabaretee",
    phone: "+18095435860",
  },
  {
    slug: "voyvoy-cabarete",
    name: "VOYVOY Cabarete",
    city: "Cabarete",
    description:
      "Beachfront restaurant and nightlife spot on Cabarete Bay — Monday live music, named Session nights when billed, and bay views. Hours: Sun/Tue/Thu/Fri 7:30 AM–11:00 PM; Mon 7:30 AM–1:00 AM; Sat 7:30 AM–3:00 AM; closed Wednesday.",
    lat: 19.7502161,
    lng: -70.4066784,
    emoji: "🪩",
    instagram: "voyvoybar",
    // Facebook Page with location — IG spotlight location_id.
    facebookPlaceId: "40851072838",
    phone: "+18095710805",
  },
  {
    slug: "gypsy-bowls-cabarete",
    name: "Gypsy Bowls Cabarete",
    city: "Cabarete",
    description:
      "Healthy bowls, smoothies, coffee, and daytime patio on Carretera Principal, across from Supermercado La Rosa — usually listed Mon–Sat 8:00 AM–5:00 PM. Sunday 3 January 2027 is a billed hangout with Allison Sade, 10:00 AM–1:00 PM. Instagram @gypsybowls.",
    lat: 19.752326,
    lng: -70.416217,
    emoji: "🥣",
    instagram: "gypsybowls",
    phone: "+18299454543",
  },
  {
    slug: "aura-beach-club-cabarete",
    name: "Aura Beach Club Cabarete",
    city: "Cabarete",
    description:
      "Beachfront club on Calle Principal — open Sun–Thu 11:00 AM–12:00 AM, Fri–Sat 11:00 AM–2:00 AM. Daytime lounging, Monday 2x1 margarita/gin hours, Saturday Aura Disco from 11:30 PM, and nighttime shows facing Cabarete Bay. WhatsApp +1 829-787-0140 · Instagram @auracabarete.",
    lat: 19.7500769,
    lng: -70.4070417,
    emoji: "🌴",
    website: "https://auracabarete.com/",
    instagram: "auracabarete",
    phone: "+18297870140",
  },
  {
    slug: "la-casita-de-papi",
    name: "La Casita de Papi",
    city: "Cabarete",
    description:
      "Iconic beachfront seafood restaurant on Cabarete Central Beach — paella, grilled catch, and sunset dinners under palm trees since the 1990s.",
    lat: 19.7502745,
    lng: -70.4073077,
    emoji: "🦐",
    website: "https://www.facebook.com/lacasitadepapi/",
    phone: "+18099863750",
  },
  {
    slug: "el-cocotazo-cafe",
    name: "El Cocotazo Cafe",
    city: "Cabarete",
    description:
      "Family-run beach cafe on Kite Beach at Agualina Kitebeach Hotel — Dominican breakfast, tacos, and salads facing the kite line. Kitchen 9:00 AM–4:45 PM; happy hour 4:00–5:00 PM.",
    lat: 19.7649114,
    lng: -70.4249331,
    emoji: "🥥",
    website: "https://cabaretekitepoint.com/eat/",
    phone: "+18096576116",
  },
  {
    slug: "anfiteatro-la-puntilla",
    name: "Anfiteatro La Puntilla",
    city: "Puerto Plata",
    description:
      "Oceanfront amphitheater at La Puntilla — outdoor concerts, carnival parades, and cultural performances overlooking the Atlantic.",
    lat: 19.803611,
    lng: -70.694722,
    emoji: "🎭",
    website:
      "https://es.godominicanrepublic.com/que-hacer/anfiteatro-la-puntilla",
  },
  {
    slug: "long-beach-puerto-plata",
    name: "Long Beach",
    city: "Puerto Plata",
    description:
      "Busy urban beach on the eastern Malecón (Av. Gregorio Luperón) — local meeting point for walks, morning runs, swimming, and beach chairs with bars and restaurants nearby.",
    lat: 19.7898289,
    lng: -70.6696224,
    emoji: "🏖️",
    website: "https://puertoplatadr.com/beaches/longbeach-malecon/",
  },
  {
    slug: "over-beach-club",
    name: "Over Beach Club",
    city: "Puerto Plata",
    description:
      "Atlantic-view restaurant and beach club in Puerto Plata (billed as Over Club on flyers) — fitness nights and oceanfront dining. Confirm the pin and hours on Instagram @over_beach_club before you go.",
    lat: 19.7875,
    lng: -70.6685,
    emoji: "🌊",
    instagram: "over_beach_club",
    phone: "+18296961910",
  },
  {
    slug: "ocean-world",
    name: "Ocean World Adventure Park",
    city: "Puerto Plata",
    description:
      "Marine adventure park in Cofresí — dolphin swims, sea lion and shark encounters, snorkeling, and a water slide lagoon. Puerto Plata's Ocean World (sometimes searched as Sea World).",
    lat: 19.8263178,
    lng: -70.7314779,
    emoji: "🐬",
    instagram: "oceanworldadventurepark",
    website: "https://www.oceanworld.net",
    phone: "+18092911000",
  },
  {
    slug: "sea-horse-ranch",
    name: "Sea Horse Ranch",
    city: "Sosúa",
    description:
      "Residential resort and tennis club on Route 5 between Cabarete and Sosúa, hosting local markets and community gatherings. Tennis Club tel. (809) 571-2902 · WhatsApp (809) 943-2940. Saturday & Holiday Market WhatsApp (809) 467-8766.",
    lat: 19.7799532,
    lng: -70.4893065,
    emoji: "🧺",
    website: "https://www.sea-horse-ranch.com",
    // Tennis Club landline (sea-horse-ranch.com/amenities/tennis-club/); WhatsApp in description.
    phone: "+18095712902",
  },
  {
    slug: "the-beach-club-sea-horse",
    name: "The Beach Club at Sea Horse Ranch",
    city: "Sosúa",
    description:
      "Oceanfront gourmet restaurant inside Sea Horse Ranch on Carretera Principal Sosúa–Cabarete (Route 5) — cliffside terrace dining with Atlantic views, seasonal Mediterranean–Caribbean plates, salads, pasta, grilled seafood, pizza, and cocktails. Open to the public for lunch and dinner; kids welcome. Typical hours Mon–Tue & Thu–Sun 12:00–10:00 PM (often closed Wednesdays in low/summer season — confirm). Reservations recommended +1 849-472-8330 · restaurant +1 809-571-4995 · Instagram @thebeachclubshr · sea-horse-ranch.com.",
    // Google / Places pin for The Beach Club restaurant (ocean terrace), not the Tennis Club lawn.
    lat: 19.783353,
    lng: -70.493088,
    emoji: "🍽️",
    instagram: "thebeachclubshr",
    website:
      "https://sea-horse-ranch.com/amenities/the-beach-club-at-sea-horse-ranch/",
    phone: "+18494728330",
    facebookPlaceId: "193332067374691",
    googleRating: 4.5,
    googleReviewCount: 332,
    googleRatingFetchedAt: "2026-12-01T12:00:00.000Z",
  },
  {
    slug: "senor-rock-playa-dorada",
    name: "Señor Rock Bar & Grill",
    city: "Playa Dorada",
    description:
      "Bar & grill in Playa Dorada Plaza with nightly live bands — rock, pop covers, and Caribbean classics with dinner and drinks.",
    lat: 19.7692888,
    lng: -70.6427188,
    emoji: "🎸",
  },
  {
    slug: "cremo-cigar-bar",
    name: "Cremo Cigar Bar & Lounge",
    city: "Puerto Plata",
    description:
      "Downtown cigar lounge with weekly salsa, bohemian live music, and karaoke — cocktails, tapas, and Dominican rums.",
    lat: 19.7984235,
    lng: -70.6931832,
    emoji: "🎺",
    website: "https://cremocigars.com/cremo-cigar-bar-lounge-en/",
    phone: "+13059429440",
  },
  {
    slug: "big-lees-beach-bar",
    name: "Big Lee's Beach Bar & Grill",
    city: "Puerto Plata",
    description:
      "Beachfront bar at Cosita Rica since 2011 — classic rock, karaoke nights, and Atlantic views steps from the sand.",
    lat: 19.7911508,
    lng: -70.6728342,
    emoji: "🎤",
  },
  {
    slug: "pingui-bar",
    name: "Pingüi Bar Restaurant",
    city: "Puerto Plata",
    description:
      "Beach bar at Playa El Pueblito — piña coladas, Dominican comfort food, and weekend oceanfront vibes.",
    lat: 19.773903,
    lng: -70.652704,
    emoji: "🍹",
    phone: "+18096682051",
  },
  {
    slug: "el-carey-puerto-plata",
    name: "El Carey Día y Noche",
    city: "Costambar",
    description:
      "Day-and-night beachfront on Costambar (Calle Reina Isabel) — seafood, giant-screen sports, and a weekly night lineup: Mon karaoke Mujeres Empoderadas; Tue taco special; Wed Bohemian/cigar night; Thu DJ; Fri karaoke; Sat Sábado de Son; Sun DJ. Instagram @diaynocherestaurantelcarey.",
    lat: 19.8145247,
    lng: -70.7150884,
    emoji: "⚽",
    website: "https://www.facebook.com/profile.php?id=100089059716413",
    instagram: "diaynocherestaurantelcarey",
    // facebookPlaceId removed — profile id 100089059716413 is not a valid IG location Page.
    phone: "+18494404199",
  },
  {
    slug: "hotel-ocean-winds",
    name: "Hotel Ocean Winds",
    city: "Costambar",
    description:
      "Boutique hotel on Calle Guayacanes in Costambar — Amado’s restaurant, pool, and Saturday karaoke nights. WhatsApp +1 849-591-5588.",
    // Calle Guarocuya inland Costambar (south of Rey Fernando — not the beach spit).
    lat: 19.81205,
    lng: -70.71285,
    emoji: "🎤",
    website: "https://hoteloceanwinds.com/",
    phone: "+18495915588",
  },
  {
    slug: "playa-costambar",
    name: "Playa Costambar",
    city: "Costambar",
    description:
      "Residential beach in Costambar west of Puerto Plata — morning fitness on the sand to the left of El Carey Restaurant, plus swimming and local beach days.",
    lat: 19.81515,
    lng: -70.71555,
    emoji: "🏖️",
  },
  {
    slug: "el-colibri-hotel",
    name: "El Colibri Hotel",
    city: "Sosúa",
    description:
      "Boutique tropical hotel in downtown Sosúa — poolside bar, Thursday karaoke, Saturday Atrévete Ladies Night, and local nightlife.",
    lat: 19.7709496,
    lng: -70.5081792,
    emoji: "🎤",
    website: "https://www.elcolibriresort.com/",
    phone: "+18099709433",
  },
  {
    slug: "playa-riviera",
    name: "Playa Riviera",
    city: "Playa Dorada",
    description:
      "Beachfront restaurant & bar at Riviera Azul / Playa Dorada — seafood and Caribbean plates under the palapa, sunset tables facing the Atlantic, and billed nights with music and shows. Instagram @playarivierabeach · +1 829-748-8999.",
    lat: 19.765644,
    lng: -70.637766,
    emoji: "🏖️",
    instagram: "playarivierabeach",
    website: "https://www.rivieraazul.com/restaurante-playa-riviera/",
    phone: "+18297488999",
  },
  {
    slug: "bollywood-bliss-sosua",
    name: "Bollywood Bliss",
    city: "Sosúa",
    description:
      "Indian / Sri Lankan restaurant and late lounge on Calle Dr. Rosen in El Batey — neon dining room, VIP lounge, hookah, and billed party nights. Not Blue Ice Piano Bar further along the same street. Instagram @bollywoodbliss.rd · +1 809-484-9257.",
    lat: 19.764932,
    lng: -70.515845,
    emoji: "🍛",
    instagram: "bollywoodbliss.rd",
    phone: "+18094849257",
  },
  {
    slug: "steven-cafe-sosua",
    name: "Steven Café",
    city: "Sosúa",
    description:
      "Steven Café (Steven by Rituales / Steven Restaurant & Bar) at Dr. Rosen 1 in El Batey — oceanfront patio overlooking Playa Alicia with Indian, Italian, Asian, and Dominican plates; typically Tue–Sun ~8:00 AM–11:00 PM (Mon often closed). Live entertainment nights billed under Rituales / Savvy One. Not Blue Ice or Bollywood Bliss further along Dr. Rosen. Phone +1 849-526-1849 · Facebook Steven Restaurant & Bar.",
    // Exa/Places — Steven Café, Dr. Rosen 1, El Batey / Playa Alicia overlook.
    lat: 19.764775,
    lng: -70.518313,
    emoji: "🍽️",
    phone: "+18495261849",
    facebookPlaceId: "108401080721280",
    website: "https://www.facebook.com/108401080721280",
  },
  {
    slug: "aruma-lounge-sosua",
    name: "Aruma Lounge",
    city: "Sosúa",
    description:
      "Aruma Auto Spa Lounge on Av. Pedro Clisante in El Batey — former NY Drink / NYC Drink spot. Dance & nightclub energy with Thursday karaoke, billed party nights, and WhatsApp +1 829-405-3888. Instagram @arumalounge. Pin Aruma, not El Colibri’s pool karaoke further along Pedro Clisante.",
    // Former NYC Drink / Pedro Clisante (Antiguo NY Drink).
    lat: 19.771387,
    lng: -70.506877,
    emoji: "🌙",
    instagram: "arumalounge",
    website: "https://www.instagram.com/arumalounge/",
    phone: "+18294053888",
  },
  {
    slug: "novus-beach-restaurant-cabarete",
    name: "Novus Beach Restaurant",
    city: "Cabarete",
    description:
      "Beachfront restaurant and late disco-bar on Cabarete Beach (Calle Principal) — Caribbean/international plates by day, bar energy after 11 PM. Restaurant ~8 AM–11 PM; disco bar ~11 PM–3 AM. Call +1 809-571-0646 · novusbeachrestaurant.com. Pin Novus on the sand strip, not VOYVOY or Drifter a few doors along the bay.",
    // Exa / place pin — Cabarete Beach near the walkable strip.
    lat: 19.750231,
    lng: -70.406899,
    emoji: "🌊",
    website: "https://novusbeachrestaurant.com/",
    phone: "+18095710646",
  },
  {
    slug: "cafe-langos-puerto-plata",
    name: "Café Lángos",
    city: "Puerto Plata",
    description:
      "Hungarian restaurant and jazz bar on Av. Gregorio Luperón near the Malecón — Central European plates, lángos, and live jazz nights under the blue Restaurant / Jazz Bar awning with the Hungarian flag out front. Pin Café Lángos on Luperón by the waterfront strip, not a downtown café on Beller or Separación.",
    // Maps / place pin — Av. Luperón near Malecón.
    lat: 19.798296,
    lng: -70.688756,
    emoji: "🇭🇺",
    website: "https://www.google.com/maps/search/?api=1&query=19.798296,-70.688756",
  },
  {
    slug: "el-rincon-del-cafe-sombrillas",
    name: "El Rincón del Café — Umbrella Street",
    city: "Puerto Plata",
    description:
      "Specialty Dominican coffee and artisanal chocolate shop on Calle de las Sombrillas (Calle San Felipe 26) — cappuccinos, cortados, drip, chocolate tastings, packaged beans, and gifts under the umbrellas. Open daily ~8:00 AM–6:00 PM. Also known as Rinkón Café / El Rincón del Café & Chocolate RD. Call +1 829-317-3768. Sister shop on Calle Separación (open daily ~8:00 AM–7:00 PM). Pin this café on San Felipe 26 under the umbrellas, not the Separación storefront and not Café Lángos on the Malecón.",
    // Near Calle de las Sombrillas / Calle San Felipe (umbrella walk).
    lat: 19.79852,
    lng: -70.69425,
    emoji: "☕",
    phone: "+18293173768",
    website: "https://www.google.com/maps/search/?api=1&query=19.79852,-70.69425",
  },
  {
    slug: "el-rincon-del-cafe-separacion",
    name: "El Rincón del Café — Separación",
    city: "Puerto Plata",
    description:
      "Specialty Dominican coffee and artisanal chocolate shop on Calle Separación in the historic center — same brand as the Umbrella Street shop (Rinkón Café / El Rincón del Café & Chocolate RD): organic beans from Jarabacoa and Pedernales, hot chocolate, pastries, packaged coffee, and handmade gifts. Open daily ~8:00 AM–7:00 PM. Call +1 829-317-3768. Pin Separación downtown, not Calle San Felipe 26 under the umbrellas, and not Café Lángos on the Malecón.",
    // Calle Separación mid-centro (historic core).
    lat: 19.7975,
    lng: -70.6934,
    emoji: "☕",
    phone: "+18293173768",
    website: "https://www.google.com/maps/search/?api=1&query=19.7975,-70.6934",
  },
  {
    slug: "leos-banana-bar-sosua",
    name: "Leo's Banana Bar & Restaurant",
    city: "Sosúa",
    description:
      "Oceanfront bar and restaurant on Calle Coral at the former Hotel Sosúa Bay (behind Casino Reef), El Batey — cocktails, dining, and bay views over Sosúa Beach. WhatsApp +1 829-993-4071 · Instagram @leosbananabarandrestaurant. Pin Leo's on Calle Coral / Sosúa Bay, not Hard Rock on Duarte or the Casino Reef floor itself.",
    // Maps / place pin — Calle Coral / Sosúa Bay (Antiguo Hotel Sosúa Bay).
    lat: 19.762218,
    lng: -70.517299,
    emoji: "🍌",
    instagram: "leosbananabarandrestaurant",
    website: "https://www.instagram.com/leosbananabarandrestaurant/",
    phone: "+18299934071",
  },
  {
    slug: "ed-salon-de-eventos",
    name: "ED Salón de Eventos",
    city: "Puerto Plata",
    description:
      "Performance and event hall at Calle Andrés Brugal #19, Ensanche Luperón — private bookings and billed community nights (Geek Fest cosplay and similar). Call +1 809-708-0960 · Instagram @edsalondeeventos. Indoor salon in Ensanche Luperón — not the Polideportivo / Estadio Leonel Plácido complex a few blocks over.",
    // Nominatim — Calle Andrés Brugal, Ensanche Luperón.
    lat: 19.7919604,
    lng: -70.68009,
    emoji: "🎭",
    instagram: "edsalondeeventos",
    website: "https://www.instagram.com/edsalondeeventos/",
    phone: "+18097080960",
  },
  {
    slug: "taino-bay",
    name: "Taino Bay",
    city: "Puerto Plata",
    description:
      "Cruise-passenger village at the Puerto Plata pier — free lazy river and pools, shopping, bars, and on-site shows when a ship is in. Not open to the public. Fortaleza and the Malecón are a short walk outside the gates.",
    // Google Places — Taino Bay cruise village (was ~734m NE of the terminal).
    lat: 19.800367,
    lng: -70.701039,
    emoji: "🏊",
    instagram: "tainobay_puertoplata",
    website: "https://www.porttainobay.com",
  },
  {
    slug: "amber-cove",
    name: "Amber Cove",
    city: "Puerto Plata",
    description:
      "Carnival cruise village on Bahía de Maimón — free Aqua Zone pool and waterslides, shopping, bars, and Sky Bar views when a ship is in. Zip line and cabanas are extra. Not open to the public. Centro needs a taxi.",
    // Google Places — Amber Cove cruise village, Maimón (was ~3.4 km inland/east).
    lat: 19.832804,
    lng: -70.773667,
    emoji: "🏊",
    instagram: "ambercoveport",
    website: "https://www.ambercoveport.com",
    phone: "+18297350272",
  },
  {
    slug: "fortaleza-san-felipe",
    name: "Fortaleza San Felipe",
    city: "Puerto Plata",
    description:
      "16th-century Spanish fortress and museum overlooking the Atlantic — cannons, colonial history, and sunset views from La Puntilla.",
    lat: 19.8041466,
    lng: -70.6958831,
    emoji: "🏰",
    website: "https://museosrd.gob.do/museos/museo-fortaleza-san-felipe/",
    phone: "+18092611911",
    instagram: "museosanfelipe",
  },
  {
    slug: "museo-ambar",
    name: "Museo del Ámbar",
    city: "Puerto Plata",
    description:
      "Victorian mansion in the historic center — Puerto Plata's amber museum of Dominican fossilized resin, with lizards, insects, and Jurassic-era specimens.",
    lat: 19.7963741,
    lng: -70.6921771,
    emoji: "🟠",
    website: "https://museosrd.gob.do/museos/amber-museum-experience/",
    phone: "+18095862848",
  },
  {
    slug: "charcos-damajagua",
    name: "27 Charcos de Damajagua",
    city: "Puerto Plata",
    description:
      "Waterfall adventure park in the Northern Corridor hills — guided hikes, natural slides, and turquoise pools about an hour from Puerto Plata.",
    lat: 19.7342692,
    lng: -70.8191197,
    emoji: "💧",
    website: "https://www.27charcos.com",
    phone: "+18092721438",
  },
  {
    slug: "teleferico-puerto-plata",
    name: "Teleférico Puerto Plata",
    city: "Puerto Plata",
    description:
      "Caribbean cable car to the summit of Pico Isabel de Torres — Christ statue, botanical gardens, and panoramic views. Gondola closed since June 2024 for a full rebuild (Consorcio Doma; expected around 2028).",
    lat: 19.7881298,
    lng: -70.7099725,
    emoji: "🚡",
    website: "https://telefericopuertoplata.com",
    phone: "+18099700501",
    temporarilyClosed: true,
  },
  {
    slug: "cayo-arena",
    name: "Cayo Arena",
    city: "Puerto Plata",
    description:
      "Sandbar island (Cayo Paraíso) reached by boat from Punta Rucia — shallow turquoise water, white sand, and snorkeling.",
    lat: 19.870215,
    lng: -71.3056676,
    emoji: "🏝️",
    website:
      "https://es.godominicanrepublic.com/que-hacer/cayo-arena",
    phone: "+18295997444",
  },
  {
    slug: "plaza-independencia",
    name: "Independence Park",
    city: "Puerto Plata",
    description:
      "Puerto Plata's central park (Plaza Independencia) in the historic downtown — shaded plaza, cathedral views, and a gathering point for festivals and community events.",
    lat: 19.7976623,
    lng: -70.6932862,
    emoji: "🌳",
    website:
      "https://www.google.com/maps/place/Independence+Park/@19.7976623,-70.6932862,17z",
    phone: "+18095862526",
  },
  {
    slug: "plaza-juan-brugal",
    name: "Plaza Juan Brugal",
    city: "Puerto Plata",
    description:
      "Commercial plaza on Carretera Luperón (Circunvalación Sur / frente a Depósitos Ferreteros) — Licor Lab and other locals; hosts billed car shows and weekend gatherings on the south ring, not Playa Dorada.",
    lat: 19.78805,
    lng: -70.69455,
    emoji: "🚗",
    instagram: "licor_lab",
  },
  {
    slug: "plaza-sanchez-imbert",
    name: "Plaza Sánchez",
    city: "Puerto Plata",
    description:
      "Imbert's town plaza on Calle Sánchez — parish of Nuestra Señora de las Mercedes, municipal gatherings, and the closing nights of the September patronales. Inland Puerto Plata, on the highway toward Damajagua.",
    lat: 19.75371,
    lng: -70.82906,
    emoji: "⛪",
    website: "https://ayuntamientoimbert.gob.do/cultura/",
  },
  {
    slug: "rincon-caliente-guananico",
    name: "Rincón Caliente, Guananico",
    city: "Puerto Plata",
    description:
      "Community gathering spot in Rincón Caliente, Guananico — inland Puerto Plata and a cradle of merengue típico. Hosts traditional patron-saint fiestas, including San Miguel Arcángel in September.",
    lat: 19.7166,
    lng: -70.9236,
    emoji: "🪗",
    website:
      "https://www.google.com/maps/place/Guananico/@19.7166,-70.9236,15z",
  },
  {
    slug: "paseo-dona-blanca",
    name: "Paseo de Doña Blanca",
    city: "Puerto Plata",
    description:
      "Pink-paved pedestrian alley honoring tourism pioneer Bianca Franceschini — Victorian touches, photo spots, and cafés between Calle Beller and John F. Kennedy.",
    lat: 19.79859,
    lng: -70.6936521,
    emoji: "🌸",
    website: "https://puertoplatadr.com/boulevard/paseo-dona-blanca/",
    googlePlaceId: "ChIJJSAjF67vsY4RVxVDPdQbhZQ",
  },
  {
    slug: "calle-sombrillas",
    name: "Calle de las Sombrillas",
    city: "Puerto Plata",
    description:
      "178 multicolored umbrellas over Calle San Felipe in the historic center — free photo walk between artisan shops, cafés, and local vendors. Not Kite Street (Calle Sánchez / Chichiguas).",
    lat: 19.7985582,
    lng: -70.6942833,
    emoji: "☂️",
    website:
      "https://gobernacionpuertoplata.gob.do/turismo/whatsapp-image-2024-09-06-at-10-15-43-am/",
  },
  {
    slug: "puente-la-guinea",
    name: "Puente La Guinea",
    city: "Puerto Plata",
    description:
      "Historic single-arch bridge (also Puente de Los Mameyes) over arroyo Los Mameyes — built 1879 under Gregorio Luperón, restored 1979; free open walk-in landmark linking Separación / José del Carmen Ariza with the old Camino Real near Aserradero and Regalado.",
    // Google Places — Cam. Real / La Rigola bridge (was ~118m N of the arch).
    lat: 19.794411,
    lng: -70.695314,
    emoji: "🌉",
  },
  {
    slug: "letrero-puerto-plata",
    name: "Letrero de Puerto Plata",
    city: "Puerto Plata",
    description:
      "Iconic vertical PUERTO PLATA letters on Av. Gregorio Luperón (Malecón) at the road bend below Anfiteatro La Puntilla — free parador fotográfico with Atlantic views, steps from Fortaleza San Felipe.",
    // Roadside curve on Av. Luperón — prior pin sat in the amphitheater park.
    lat: 19.80155,
    lng: -70.69365,
    emoji: "📸",
    website:
      "https://ayuntamientopuertoplata.gob.do/ayuntamiento-de-puerto-plata-concluye-instalacion-del-parador-turistico-en-el-malecon/",
  },
  {
    slug: "faro-puerto-plata",
    name: "Faro de Puerto Plata",
    city: "Puerto Plata",
    description:
      "Historic 24-meter cast-iron lighthouse in La Puntilla Park (1879) — yellow lattice tower with a spiral stair to panoramic Atlantic and city views, steps from Fortaleza San Felipe and the cruise pier.",
    // Google Places — Harbor Lighthouse / La Puntilla (was ~131m NW of the tower).
    lat: 19.803026,
    lng: -70.69466,
    emoji: "🗼",
    website: "https://puertoplatadr.com/tours/la-puntilla/",
  },
  {
    slug: "cuartel-bomberos-puerto-plata",
    name: "Cuartel de Bomberos de Puerto Plata",
    city: "Puerto Plata",
    description:
      "Historic 1930 municipal firehouse on the Malecón — twin towers, red-and-white façade, and an active station visitors can stop by to see the trucks and meet local firefighters; a staple of guided city walking tours.",
    lat: 19.7990725,
    lng: -70.6903452,
    emoji: "🚒",
    website: "https://puertoplatadr.com/tours/fire-department/",
    phone: "+18095862312",
  },
  {
    slug: "fun-city",
    name: "Fun City Action Park",
    city: "Puerto Plata",
    description:
      "Dominican Republic's largest go-kart park on Highway 5 — Fun City Puerto Plata with Cyclone, Sprint 500, Grand Prix, and bumper cars, plus a kids' playground near Playa Dorada.",
    lat: 19.7450324,
    lng: -70.6353642,
    emoji: "🏎️",
    instagram: "funcitypuertoplata",
    website: "https://puertoplatadr.com/tours/fun-city-gokarts/",
    phone: "+18096970794",
  },
  {
    slug: "grecialandia",
    name: "Grecialandia",
    city: "Puerto Plata",
    description:
      "Greek-Caribbean themed village at Residencia Grecia in Sabana del Corozo, El Cupey — white-and-blue Cycladic streets, panoramic terraces, pools, and day packages with music, welcome drink, and optional lunch ~10 minutes from Puerto Plata centro.",
    lat: 19.7779525,
    lng: -70.7457056,
    emoji: "🏛️",
    instagram: "grecialandia",
    website: "https://www.grecialandia.com/",
    phone: "+18494606644",
  },
  {
    slug: "waterworks-sosua",
    name: "Waterworks Sosúa",
    city: "Sosúa",
    description:
      "Family water park inside Casa Linda Villas (Phase 7–9) on Carretera El Choco — shallow aqua playground, pools, swim-up bar, and kids’ play areas. Open Tuesday–Sunday (closed Mondays); reserve WhatsApp +1 849-865-7494 · @waterworks.sosua.",
    lat: 19.764029,
    lng: -70.490101,
    emoji: "💦",
    instagram: "waterworks.sosua",
    website: "https://linktr.ee/waterworks.sosua",
    phone: "+18498657494",
  },
  {
    slug: "drifter-cabarete",
    name: "Drifter Cabarete",
    city: "Cabarete",
    description:
      "Beachfront Mediterranean dining with Caribbean touches on Cabarete Bay — sunset cocktails, barefoot deck tables, and Saturday dinner-to-dance nights. Open daily; reserve for peak evenings.",
    lat: 19.7504244,
    lng: -70.4056606,
    emoji: "🌅",
    instagram: "driftercabarete",
    website: "https://driftercabarete.com/",
    phone: "+18297022312",
  },
  {
    slug: "monkeyland-puerto-plata",
    name: "Monkeyland Puerto Plata",
    city: "Imbert",
    description:
      "Jungle sanctuary in the Imbert hills — feed squirrel monkeys, stroll botanical trails, and visit a traditional countryside home on safari-truck tours with hotel pickup.",
    lat: 19.7541,
    lng: -70.8438,
    emoji: "🐒",
    website: "https://www.runnersadventures.com/monkeyland/monkeyland-puerto-plata/",
    phone: "+18295997444",
  },
  {
    slug: "coconut-cove",
    name: "Chukka Ocean Outpost — Coconut Cove",
    city: "Bajo Hondo",
    description:
      "Chukka Ocean Outpost near Puerto Plata — cliffside seaside adventure park with a 1,200-ft ocean zipline, ATV and dune buggy trails, private beach, and watersports in Bajo Hondo.",
    lat: 19.9028125,
    lng: -70.8399375,
    emoji: "🪂",
    website: "https://chukka.com/dominican-republic/ocean-outpost-coconut-cove",
    phone: "+18097967176",
  },
  {
    slug: "brugal-rum-center",
    name: "Brugal Rum Center",
    city: "Puerto Plata",
    description:
      "Working rum distillery and visitor center on the Maimón highway — guided tours, aging warehouses, and tastings of award-winning Dominican rums.",
    lat: 19.7788429,
    lng: -70.6690158,
    emoji: "🥃",
    website: "https://www.brugal.do/",
  },
  {
    slug: "del-oro-chocolate-factory",
    name: "Del Oro Chocolate Factory",
    city: "Puerto Plata",
    description:
      "Working organic chocolate factory in Barrio Las Yaguitas — free guided tour with tastings, short film on cacao production, and a gift shop on Calle Principal.",
    lat: 19.7767245,
    lng: -70.6662354,
    emoji: "🍫",
    website: "https://www.chocolate.do/delorochocolate",
    phone: "+18093207715",
  },
  {
    slug: "hacienda-cufa",
    name: "Hacienda Cufa",
    city: "Guananico",
    description:
      "Organic cacao farm in La Mariposa, Guananico — seven-stop sensory trail, traditional hot chocolate, choco therapy, Dominican lunch, and a river swim on the cacao tour.",
    lat: 19.7364625,
    lng: -70.9244844,
    emoji: "🌿",
    website: "https://puertoplatadr.com/tours/cacao-tour-hacienda-cufa/",
    phone: "+18097564806",
  },
  {
    slug: "tabacalera-cremo",
    name: "Tabacalera Cremo",
    city: "Puerto Plata",
    description:
      "Downtown cigar factory on Calle San Felipe — walk the production floor, meet Cuban master rollers, welcome drink, and take-home cigar on the free factory tour.",
    lat: 19.799812,
    lng: -70.6933279,
    emoji: "🚬",
    website: "https://cremocigars.com/dr/tabacalera-cremo/",
    phone: "+13059429440",
  },
  {
    slug: "vivonte-cigar-factory",
    name: "Vivonté Cigar Factory",
    city: "Puerto Plata",
    description:
      "Educational cigar factory one block from Central Park — seed-to-cigar walkthrough, fermentation and aging rooms, and rolling demo on Calle Separación.",
    // Google Places — C. Separación 12 (was ~130m south of the factory).
    lat: 19.798151,
    lng: -70.692568,
    emoji: "🍂",
    website: "https://vivontecigars.com/",
    phone: "+18095865257",
  },
  {
    slug: "outback-adventures",
    name: "Outback Adventures",
    city: "Puerto Plata",
    description:
      "Open-air safari trucks through countryside villages, coffee plantations, local schools, and a hidden beach — a Puerto Plata classic since 2004. Hotel pickup from the North Coast.",
    lat: 19.7974584,
    lng: -70.7010331,
    emoji: "🛻",
    website:
      "https://www.sightseeing.com/packages/outback-safari-adventure-tour-from-puerto-plata/",
    phone: "+18093202525",
  },
  {
    slug: "hms-valeria",
    name: "HMS Valeria Seafood Restaurant",
    city: "Sosúa",
    description:
      "Ship-themed seafood restaurant at Casa Valeria Hotel — Spanish Saturday paella nights and Sunday Dominican specials steps from Sosúa Beach.",
    // OSM / Nominatim Casa Valeria hotel node (Dr. Rosen 28) — tip on the hotel POI.
    lat: 19.7651828,
    lng: -70.5152692,
    emoji: "🥘",
    website: "https://www.casavaleria.com/restaurant",
    phone: "+18095711693",
  },
  {
    slug: "rum-legacy-museum",
    name: "Rum Legacy Museum & Shop Experience",
    city: "Puerto Plata",
    description:
      "Immersive rum heritage museum in the historic center — audio-guided tour from sugarcane to guided tastings on Calle Beller.",
    // Google Places — Calle Beller #11A (was ~170m SE of the museum).
    lat: 19.798942,
    lng: -70.694973,
    emoji: "🥃",
    phone: "+18092618661",
  },
  {
    slug: "la-confluencia-museum",
    name: "La Confluencia Galería Etnográfica",
    city: "Puerto Plata",
    description:
      "Ethnographic gallery tracing Taíno, African, and colonial heritage — bilingual exhibits and QR-guided tours in the historic center.",
    // Google Places — Calle 12 de Julio #39 (was ~235m south of the gallery).
    lat: 19.798727,
    lng: -70.69242,
    emoji: "🏛️",
    website: "https://www.laconfluencia.com.do/",
    phone: "+18093815745",
  },
  {
    slug: "gregorio-luperon-museum",
    name: "Casa Museo General Gregorio Luperón",
    city: "Puerto Plata",
    description:
      "Victorian house-museum honoring the Restoration hero — period rooms, photographs, and courtyard mural on Calle 12 de Julio.",
    // Google Places / OSM — Calle 12 de Julio #54 (was ~196m south near Calle Beller).
    lat: 19.798252,
    lng: -70.691372,
    emoji: "🏛️",
    phone: "+18092618661",
  },
  {
    slug: "macorix-house-of-rum",
    name: "Macorix House of Rum",
    city: "Puerto Plata",
    description:
      "Rum cellar tours and tastings — history video, aging barrels, and Macorix rum samples on Av. Francisco Alberto Caamaño.",
    lat: 19.7946694,
    lng: -70.6991738,
    emoji: "🥃",
    website: "https://macorixhouseofrum.com/en/",
  },
  {
    slug: "casa-de-la-cultura",
    name: "Casa de la Cultura Eduardo Brito",
    city: "Puerto Plata",
    description:
      "Orange Victorian cultural house at Separación & Duarte facing Plaza Independencia (Parque Central) — state culture space with rotating exhibitions, poetry, theater, and folkloric dance when programmed.",
    // Google Places — C. Separación 22 at Plaza Independencia.
    lat: 19.797313,
    lng: -70.693062,
    emoji: "🎨",
    website: "https://depuertoplata.com/historia-de-puerto-plata/casa-de-la-cultura-puerto-plata/",
  },
  {
    slug: "handmade-the-brand",
    name: "Handmade the Brand",
    city: "Puerto Plata",
    description:
      "Colorful workshop on Calle Duarte 37 (corner of Umbrella Street) — stitch-your-own espadrilles and the adults-only Piña Colada Experience (pineapple cocktail + rum tasting). Book workshops ahead.",
    lat: 19.7979791,
    lng: -70.694567,
    emoji: "🍍",
    phone: "+19394089392",
    website:
      "https://www.eventbrite.es/e/make-authentic-espadrilles-in-puerto-plata-tickets-1981840949630",
  },
  {
    slug: "parque-jose-briceno",
    name: "Parque José Briceño",
    city: "Puerto Plata",
    description:
      "Renovated 6,000-seat baseball stadium on Av. Hermanas Mirabal — home of the Atléticos de Puerto Plata in the Liga Nacional de Béisbol de Verano.",
    lat: 19.7827778,
    lng: -70.6713889,
    emoji: "⚾",
    website: "https://todotickets.do",
  },
  {
    slug: "gregorio-luperon-airport",
    name: "Gregorio Luperón International Airport",
    city: "Puerto Plata",
    description:
      "Puerto Plata’s international airport (POP / MDPP) on the highway between Puerto Plata and Sosúa — North Coast gateway for scheduled and charter flights, including seasonal Wingo Bogotá service.",
    lat: 19.75778,
    lng: -70.57,
    emoji: "✈️",
    website: "https://aerodom.com",
  },
  {
    slug: "club-deportivo-fantastico",
    name: "Club Deportivo Fantastico",
    city: "Puerto Plata",
    description:
      "Covered community sports club on Calle 1ra in barrio Haití (Urbanización Gregorio Luperón) — home court for Al Sena Athletics basketball and the ASA Survival Series.",
    lat: 19.7934114,
    lng: -70.7072068,
    emoji: "🏀",
    instagram: "alsenaathletics",
    website:
      "https://www.eventbrite.co/o/al-sena-athletics-121192087480",
  },
  {
    slug: "disco-club-brugal",
    name: "Latin Disco Club",
    city: "Puerto Plata",
    description:
      "Latin Disco Club nightlife at Av. Manolo Tavarez Justo (frente a los depósitos de Brugal) — club nights, gogo shows, and ticketed concerts for Dominican artists.",
    lat: 19.7792778,
    lng: -70.6690061,
    emoji: "🎤",
    website: "https://todotickets.do",
    instagram: "latindiscoclubpp",
    // Facebook Page with location — IG spotlight location_id.
    facebookPlaceId: "101974164621935",
  },
  {
    slug: "twenty-disco-lounge",
    name: "Twenty Disco Lounge",
    city: "Playa Dorada",
    description:
      "Disco and lounge inside Playa Dorada Mall — Friday nights, free-cover DJ sets, neon lounge energy, and a lit bottle bar for mall nightlife.",
    lat: 19.769476,
    lng: -70.643033,
    emoji: "🪩",
    instagram: "twenty_disco_lounge",
  },
  {
    slug: "paella-pop-el-pueblito",
    name: "Paella POP Playa El Pueblito",
    city: "Puerto Plata",
    description:
      "Beachfront Spanish paella by Laia & Nico on Playa El Pueblito — pans cooked to order under the sandy patio pergola, with the Paellas POP sign on the white house.",
    // Google Places — PAELLAS.POP on Playa El Pueblito (was ~282m NE).
    lat: 19.772701,
    lng: -70.655075,
    emoji: "🥘",
    instagram: "paellas.pop",
    website:
      "https://sosuadigitaltv.com/paella-pop-celebra-su-soft-opening-en-playa-el-pueblito-y-consolida-una-historia-de-emprendimiento-nacida-con-apenas-50-euros/",
  },
  {
    slug: "playa-dorada-golf",
    name: "Playa Dorada Golf Course",
    city: "Playa Dorada",
    description:
      "Robert Trent Jones Sr. 18-hole championship course inside the Playa Dorada resort complex — home of the Puerto Plata Golf Classic and Ashonorte sports tourism events.",
    lat: 19.7685063,
    lng: -70.6427756,
    emoji: "⛳",
    website: "https://playadoradagolf.com/",
    instagram: "ashonorte",
    phone: "+18093204262",
  },
  {
    slug: "playa-encuentro",
    name: "Playa Encuentro",
    city: "Cabarete",
    description:
      "North Coast's premier surf beach between Cabarete and Sosúa — reef breaks for all levels and the official CAC Games 2026 surf venue.",
    lat: 19.7834465,
    lng: -70.4516521,
    emoji: "🏄",
    phone: "+18298934214",
  },
  {
    slug: "coconuts-playa-encuentro",
    name: "Coconuts",
    city: "Cabarete",
    description:
      "Oceanfront restaurant and event patio at Playa Encuentro (Hideaway Beach corridor) — Italian-Caribbean dining by day, MSR heats and sunset parties when the beach calendar bills Coconuts.",
    lat: 19.7825094,
    lng: -70.4512699,
    emoji: "🥥",
    phone: "+18095710223",
    website: "https://coconutsrestaurant.ola.click/products",
  },
  {
    slug: "playa-los-charamicos",
    name: "Playa Los Charamicos",
    city: "Sosúa",
    description:
      "Local Sosúa beach west of El Batey — host of Puerto Plata Beach Soccer and family-friendly waterfront sports days.",
    lat: 19.7530055,
    lng: -70.5228086,
    emoji: "⚽",
    phone: "+18095866125",
    instagram: "puertoplatabeachsoccer",
  },
  {
    slug: "playa-dorada",
    name: "Playa Dorada",
    city: "Puerto Plata",
    description:
      "Resort beach corridor east of downtown Puerto Plata — sand sports, hotel strip, and host beach for the Puerto Plata Beach Soccer Cup.",
    // Google Maps — Playa Dorada beach / Blue JackTar shoreline corridor.
    lat: 19.7732,
    lng: -70.6538,
    emoji: "🏖️",
    instagram: "puertoplatabeachsoccer",
  },
  {
    slug: "parque-nacional-el-choco",
    name: "Parque Nacional El Choco",
    city: "Cabarete",
    description:
      "Protected karst park just inland from Cabarete — Cuevas del Choco underground pools, freshwater lagoons, and subtropical forest trails. Open daily ~8:00 AM–5:00 PM; hire a guide at the Callejón de la Loma entrance for the caves.",
    lat: 19.7227201,
    lng: -70.4319982,
    emoji: "🏞️",
    website:
      "https://dominicanrepublic365.com/attractions/el-choco-national-park",
    phone: "+18099849823",
  },
  {
    slug: "jamao-al-norte",
    name: "Jamao al Norte",
    city: "Cabarete",
    description:
      "Eco-tourism town on the Yásica / Jamao River corridor inland from Cabarete — clear-water kayaking, community lunch stops, and nature escapes popular with North Coast day tours.",
    lat: 19.602236,
    lng: -70.4669931,
    emoji: "🛶",
    instagram: "jamaoecotours",
    website: "https://jamaoecotours.com/excursiones/kayaking/",
    phone: "+18097435523",
  },
  {
    slug: "victrola-037",
    name: "Victrola 037 Arte Café",
    city: "Puerto Plata",
    description:
      "Art café and restaurant on the Puerto Plata Malecón — murals, criollo kitchen, cocktails, and a meetup hub for waterfront experiences at Av. Gregorio Luperón & Padre Castellanos.",
    lat: 19.7995463,
    lng: -70.6909467,
    emoji: "☕",
    instagram: "victrolart",
  },
  {
    slug: "ocean-one-cabarete",
    name: "Ocean One Cabarete",
    city: "Cabarete",
    description:
      "Beachfront condo complex in the heart of Cabarete Bay — gated pools, plaza access, and a direct beach entrance used for community meetups and sunset sessions.",
    lat: 19.7495899,
    lng: -70.4120254,
    emoji: "🏖️",
  },
  {
    slug: "vip-beach-lifestyles-resort",
    name: "VIP Beach Lifestyles Resort and Spa",
    city: "Puerto Plata",
    description:
      "Beach resort complex on Cofresí Beach (Lifestyle Holidays area) — pools, entertainment venues, and large multi-day party takeovers for visitors and club members.",
    lat: 19.8184013,
    lng: -70.7283993,
    emoji: "🌴",
    instagram: "lifestyleholidayshotels",
  },
  {
    slug: "gym-sov-sosua-ocean-village",
    name: "GYM SOV — Sosúa Ocean Village",
    city: "Sosúa",
    description:
      "Two-story ocean-view fitness center inside Sosúa Ocean Village — cardio, machines, boxing room, and drop-in group classes (Zumba, strength) open without a full gym membership.",
    lat: 19.78102,
    lng: -70.50059,
    emoji: "💪",
    instagram: "gymsov",
    website: "https://www.sosuaoceanvillage.com/gym",
    phone: "+18299612269",
  },
  {
    slug: "laguna-sov",
    name: "Laguna SOV",
    city: "Sosúa",
    description:
      "Family water park inside Sosúa Ocean Village — kids’ play structures, slides, inflatables, and pools on the Sosúa–Cabarete highway. Day pass; not El Choco lagoon and not Santa Fe.",
    lat: 19.7773238,
    lng: -70.4988058,
    emoji: "🎢",
    instagram: "lagunasov",
    website: "https://www.lagunasov.do/",
    phone: "+18299612269",
  },
  {
    slug: "santa-fe-sov",
    name: "Santa Fe",
    city: "Sosúa",
    description:
      "Oceanfront recreation club in Sosúa Ocean Village — colonial fortress, pools, waterfalls, and the Santa Maria ship restaurant. From 12 Oct 2026 the day pass is non-consumable (outside food and drinks allowed); not Restaurant Maria.",
    lat: 19.7803548,
    lng: -70.505895,
    emoji: "🏰",
    instagram: "santafesov",
    website: "https://www.santafe.do/",
    phone: "+18299612269",
  },
  {
    slug: "restaurant-maria-sov",
    name: "Restaurant Maria",
    city: "Sosúa",
    description:
      "Oceanfront gourmet restaurant at Club House Maria in Ocean Village Deluxe — infinity pool and jacuzzis overlooking the Atlantic. Day pass for the pools; not Santa Maria inside Santa Fe.",
    lat: 19.7813838,
    lng: -70.5040742,
    emoji: "🍽️",
    website: "https://oceanvillagedeluxe.com/restaurants/restaurant-maria",
    phone: "+18299614455",
  },
  {
    slug: "zen-fitness-cabarete",
    name: "Zen Fitness Camps",
    city: "Cabarete",
    description:
      "Beachfront fitness and wellness camp at Zen Cabarete on Kite Beach (formerly eXtreme) — barefoot tiki gym, ocean-view yoga loft, farm-to-table meals, and year-round weightloss and fitness holidays.",
    lat: 19.7638004,
    lng: -70.4240155,
    emoji: "🏋️",
    instagram: "extremefitnesscamps",
    website: "https://cabaretefitnesscamp.com/",
  },
  {
    slug: "cigar-town-pop",
    name: "Cigar Town Pop",
    city: "Puerto Plata",
    description:
      "Cigar lounge on Av. Luis Ginebra No. 56 — premium puros, whisky, open Mon–Sun; Ron & Humos Mon/Wed, Thursday La Peña with Brugal, Cigar Town Sessions live nights, and Karaoke Saturday / Ladies Night in downtown Puerto Plata.",
    // Google Places — Av. Luis Ginebra #56 (was ~424m NW of the lounge).
    lat: 19.788819,
    lng: -70.677613,
    emoji: "🚬",
    instagram: "cigartownpop",
  },
  {
    slug: "gran-ventana-beach-resort",
    name: "Gran Ventana Beach Resort",
    city: "Playa Dorada",
    description:
      "All-inclusive beachfront resort inside Playa Dorada — pools, restaurants, meeting space, and a bookable day pass. VH Hotels.",
    lat: 19.7723664,
    lng: -70.6402715,
    emoji: "🏨",
    website: "https://www.granventanahotel.com/",
    phone: "+18093202111",
    instagram: "granventanadr",
  },
  {
    slug: "meclao-rooftop",
    name: "Mecla'o Rooftop Lounge",
    city: "Puerto Plata",
    description:
      "Rooftop lounge on Av. Luis Ginebra — live music, cocktails, and city views. Closing after New Year’s: open only through end of 2026 (venue farewell). Closed Mondays; weekends run later. Reserve 829-374-7028 / Instagram @meclaorooftop.",
    lat: 19.788312,
    lng: -70.677453,
    emoji: "🎶",
    instagram: "meclaorooftop",
    // Facebook Page with location — IG spotlight location_id.
    facebookPlaceId: "1392027960913263",
    phone: "+18293747028",
  },
  {
    slug: "kviar-costa-dorada",
    name: "Kviar Show Disco & Casino",
    city: "Puerto Plata",
    description:
      "Casino and late disco at Hotel Be Live Marien in Costa Dorada — tables, DJ sets, and dancing from afternoon until 4:00 AM.",
    lat: 19.776438,
    lng: -70.659688,
    emoji: "🎰",
    website: "https://kviar.do/nuestros-casinos/",
    phone: "+18093201632",
    instagram: "kviarcasinos",
  },
  {
    slug: "vinoteca-wine-house",
    name: "Vinoteca Wine House",
    city: "Puerto Plata",
    description:
      "Wine bar and lounge at Hotel Marien / Be Live Collection Marien on Costa Dorada — bottles by the glass, live bands, and a quieter room than the hotel casino next door. Open evenings ~6:00 PM–2:00 AM; closed Mondays.",
    lat: 19.7768222,
    lng: -70.6597699,
    emoji: "🍷",
    instagram: "vinotecamarienpp",
    phone: "+18093201515",
  },
  {
    slug: "iberostar-waves-costa-dorada",
    name: "Iberostar Waves Costa Dorada",
    city: "Puerto Plata",
    description:
      "All-inclusive beach resort in Costa Dorada, next to Kviar / Be Live Marien — three pools, award-winning beach, and a bookable day pass. Hotel closed 30 Aug–26 Oct 2026 for refurbishment.",
    lat: 19.775977,
    lng: -70.657986,
    emoji: "🏨",
    website:
      "https://www.iberostar.com/en/hotels/puerto-plata/iberostar-waves-costa-dorada/",
    phone: "+18093201000",
  },
  {
    slug: "cofresi-palm-beach-spa",
    name: "Cofresí Palm Beach & Spa Resort",
    city: "Puerto Plata",
    description:
      "Lifestyle Holidays all-inclusive on Cofresí Beach — pools, beach, and a bookable daytime day pass. ICE and Colosseum shows stay behind the guest wristband.",
    lat: 19.8187231,
    lng: -70.7303509,
    emoji: "🏨",
    website: "https://www.cofresipalmbeachresort.com/",
    phone: "+18099707777",
  },
  {
    slug: "playa-cofresi",
    name: "Playa Cofresí",
    city: "Puerto Plata",
    description:
      "Public beach west of Puerto Plata city — sunset walks, snack shacks, and the shoreline beside Ocean World Marina.",
    // On the sand beside Don Limón — not the bay north of the beach road.
    lat: 19.8217,
    lng: -70.7296,
    emoji: "🌅",
  },
  {
    slug: "don-limon-cofresi",
    name: "Don Limón",
    city: "Puerto Plata",
    description:
      "Family-run Cuban restaurant on Playa Cofresí — sandwiches, grilled fish, paella, and cocktails with a beach view. Open daily 11:00 AM–1:00 AM; guests praise the service as much as the plates.",
    lat: 19.8220126,
    lng: -70.7301193,
    emoji: "🍋",
    instagram: "donlimon02",
    website:
      "https://www.google.com/maps/place/Don+Limon/@19.8220126,-70.7301193,17z",
    phone: "+18092157676",
    googleRating: 4.8,
    googleReviewCount: 165,
    googleRatingFetchedAt: "2026-08-20T18:50:00.000Z",
  },
  {
    slug: "los-tres-cocos-cofresi",
    name: "Los Tres Cocos",
    city: "Puerto Plata",
    description:
      "Intimate Caribbean–European dinner in La Roka, Cofresí — chef Micky’s garden tables, seafood and steaks, reservations recommended. Open Wed–Mon 5:00–11:00 PM; closed Tuesdays.",
    lat: 19.8070375,
    lng: -70.7270156,
    emoji: "🌴",
    instagram: "lostrescocosrd",
    website:
      "https://www.google.com/maps/place/Los+Tres+Cocos/@19.8070375,-70.7270156,17z",
    phone: "+18099707627",
    googleRating: 4.8,
    googleReviewCount: 326,
    googleRatingFetchedAt: "2026-08-25T16:49:00.000Z",
  },
  {
    slug: "crazy-lobster-maimon",
    name: "Crazy Lobster Bar & Grill",
    city: "Puerto Plata",
    description:
      "Beach-hut seafood grill on Playa Los Cocos in Maimón — grilled lobster, Dominican plates, and patio or sand tables a short walk from Senator Puerto Plata, Playabachata, and Amber Cove.",
    // Google Places — Playa Los Cocos / Caseta 21 (was ~820m west of the hut).
    lat: 19.834812,
    lng: -70.762845,
    emoji: "🦞",
    website:
      "https://www.tripadvisor.com/Restaurant_Review-g1189048-d23790781-Reviews-Crazy_Lobster_Bar_And_Grill-Maimon_Puerto_Plata_Province_Dominican_Republic.html",
    phone: "+18097496917",
  },
  {
    slug: "estadio-leonel-placido",
    name: "Estadio Leonel Plácido",
    city: "Puerto Plata",
    description:
      "Home ground of Atlántico FC at the Puerto Plata polideportivo — 2,000-seat Liga Dominicana de Fútbol stadium on Calle Hugo Kunhardt, a few blocks south of Playa Acapulco.",
    lat: 19.792117,
    lng: -70.681193,
    emoji: "⚽",
    phone: "+18496323133",
    website:
      "https://www.google.com/maps/place/Polideportivo/@19.792117,-70.6811928,17z",
    googleRating: 4.2,
    googleReviewCount: 394,
    googleRatingFetchedAt: "2026-08-21T16:00:00.000Z",
  },
  {
    slug: "zona-acapella-club",
    name: "Zona Acapella Club",
    city: "Puerto Plata",
    description:
      "Malecón nightclub at Cuarto de Milla / Playa Acapulco — típico, merengue, and late dance nights on Av. Gregorio Luperón. Closed until further notice; check @acapella.pop before visiting.",
    lat: 19.791341,
    lng: -70.674021,
    emoji: "🪗",
    phone: "+18094845636",
    instagram: "acapella.pop",
    googlePlaceId: "ChIJMRMD8EvusY4RcIGbv5r8m6U",
  },
  {
    slug: "pop-cinemas-playa-dorada",
    name: "POP Cinemas",
    city: "Playa Dorada",
    description:
      "Movie theater in Playa Dorada Mall — weekly Spanish-language billboard, snacks, and the North Coast's only cinema. Tickets RD$300; info 809-320-1400.",
    lat: 19.769859,
    lng: -70.642341,
    emoji: "🎬",
    phone: "+18093201400",
    website: "https://www.cinemaspop.com.do",
    instagram: "cinemaspop",
  },
  {
    slug: "le-petit-francois",
    name: "Le Petit François",
    city: "Playa Dorada",
    description:
      "Beach bar and restaurant at El Pueblito / Playa Chaparral — French-Canadian-Dominican plates, Friday karaoke with DJ Binbi, and tables on the sand. Open daily from 8:30 AM.",
    lat: 19.7734212,
    lng: -70.6517978,
    emoji: "🎤",
    phone: "+18294922910",
    instagram: "lepetitfrancois.rd",
    website: "https://lepetitfrancois.com/",
    googleRating: 4.4,
    googleReviewCount: 869,
    googleRatingFetchedAt: "2026-08-21T16:00:00.000Z",
  },
  {
    slug: "love-does-sosua",
    name: "Love Does Centro Para Mujeres",
    city: "Sosúa",
    description:
      "Women's resource center on Pedro Clisante (across from Playero) — free English classes, INFOTEP vocational courses, psychology consults, medical days, and a training café. Also known as Loco Amor. Tue–Sat 10 AM–6 PM.",
    lat: 19.7630314,
    lng: -70.515632,
    emoji: "💜",
    instagram: "lovedoesrd",
    website: "https://locoamorsosua.com/",
    phone: "+18095713826",
    googleRating: 5,
    googleReviewCount: 2,
    googleRatingFetchedAt: "2026-08-24T20:00:00.000Z",
  },
  {
    slug: "waterfront-playa-alicia",
    name: "Waterfront Playa Alicia",
    city: "Sosúa",
    description:
      "Oceanfront restaurant on Playa Alicia in El Batey — 30+ years of sunset dinners over the bay, a Caribbean-international kitchen, and live jazz on Fridays. Daily 8:00 AM–10:00 PM.",
    lat: 19.7656127,
    lng: -70.5182562,
    emoji: "🌅",
    instagram: "waterfrontplayaalicia",
    website: "https://playaalicia.com/the-restaurant/",
    phone: "+18095713024",
  },
  {
    slug: "finca-papirucho",
    name: "Finca Papirucho",
    city: "Sosúa",
    description:
      "Most accessible swimming stretch of Río Soñador inland from Sosúa — river pools (El Palo, La Cortina) plus bathrooms, restaurant, and lockers at the finca. Weekdays are quieter. GPS to Finca Papirucho; last stretch is dirt with cement patches.",
    lat: 19.59534,
    lng: -70.53636,
    emoji: "🏞️",
    website: "https://puertoplatadr.com/tours/sonador-river-yasica/",
    phone: "+18492077092",
  },
  {
    slug: "sunset-grill-velero",
    name: "Sunset Grill at Velero",
    city: "Cabarete",
    description:
      "Beachfront restaurant at Velero Beach Resort on Calle La Punta — open to the public, international/island kitchen, Cabarete Bay sunset dining, and Sushi Nights Wed & Thu from 3:00 PM. Daily ~8:00 AM–10:00 PM.",
    lat: 19.7522458,
    lng: -70.4020882,
    emoji: "🌅",
    instagram: "velerobeachresort",
    website: "https://velerobeach.com/sunset-grill/",
    phone: "+18095719727",
  },
  {
    slug: "charco-los-militares",
    name: "Charco de los Militares",
    city: "Puerto Plata",
    description:
      "Hidden cascading pools in the Tubagua hills — guided hike (~45–60 min) or 4×4 approach through farmland to turquoise charcos. Book via Tubagua Eco Lodge; not a casual walk-up.",
    lat: 19.6743656,
    lng: -70.5974301,
    emoji: "💧",
    website: "https://puertoplatadr.com/eco-tours/charco-de-los-militares/",
    phone: "+18094139058",
  },
  {
    slug: "la-rejoya",
    name: "La Rejoya",
    city: "Puerto Plata",
    description:
      "Wild Camú River canyon trek near Juan de Nina — muddy river crossings, forest pools, and a deep waterfall basin (~1–1.5 hr each way). Guide strongly recommended; book small groups via Tubagua Eco Lodge.",
    lat: 19.6803875,
    lng: -70.6453281,
    emoji: "🏞️",
    website: "https://puertoplatadr.com/tours/la-rejoya/",
    phone: "+18094139058",
  },
  {
    slug: "rio-martinico",
    name: "Río Martinico",
    city: "Sosúa",
    description:
      "Lesser-known Sosúa river day in Madre Vieja (locals also say Río Azul) — near-road access toward the Yásica corridor, serene swimming spots, and a local-crowd vibe. Ask residents for the current swimming stretch; pack out trash.",
    lat: 19.65,
    lng: -70.5087,
    emoji: "🌊",
    website: "https://remolacha.net/2022/09/rio-martinico/",
  },
  {
    slug: "flip-flop-sports-bar-sosua",
    name: "Flip Flop Sports Bar",
    city: "Sosúa",
    description:
      "Sports bar at the Sosúa Beach entrance (The Yellow Steps) — five TVs for live sports, famous wings, happy hour all day Monday / 2–5 PM Tue–Fri / 1–3:30 PM Sat–Sun, Wing Wednesday, and NFL Thursday/Sunday. Open daily 8:00 AM–10:00 PM.",
    // Google Places — 2 Duarte / Yellow Steps (tightened from coarse beach-entrance guess).
    lat: 19.762737,
    lng: -70.516376,
    emoji: "📺",
    instagram: "flipflopsportsbar",
    website: "https://flipflop360.com/",
    phone: "+18298178147",
  },
  // Restaurant Week Puerto Plata 2026 participants.
  {
    slug: "aguaji-sosua",
    name: "Aguají",
    city: "Sosúa",
    description:
      "Chef Tita’s Dominican alta cocina at The Ocean Club (Luxury Collection), Calle Bruno Philip No. 5 — tasting menus rooted in Taíno-criollo flavors with bay views. Dinner Fri–Sun 6–10 PM; reservations essential.",
    lat: 19.7691248,
    lng: -70.5168106,
    emoji: "🍽️",
    instagram: "aguaji.altacocina",
    phone: "+18098778726",
    googleRating: 4.2,
    googleReviewCount: 37,
    googleRatingFetchedAt: "2026-09-07T00:00:00.000Z",
  },
  {
    slug: "baia-lounge-sosua",
    name: "Baia Lounge",
    city: "Sosúa",
    description:
      "All-day international lounge-restaurant at The Ocean Club Costa Norte — Mediterranean seafood, sushi, wood-fired pizza, and sunset cocktails on Calle Bruno Philip. Open breakfast through dinner.",
    // Ocean Club Costa Norte — Calle Bruno Philip No. 5.
    lat: 19.768669,
    lng: -70.515983,
    emoji: "🍸",
    instagram: "baialoungedr",
    phone: "+18098956000",
  },
  {
    slug: "bliss-cabarete",
    name: "Bliss Cabarete",
    city: "Cabarete",
    description:
      "Italian-Mediterranean dinner house on Callejón Máximo in La Ciénaga — homemade pasta, local fish, US Angus steaks, and a wide Italian wine list. Dinner Mon–Sat 6:00–10:30 PM; closed Sunday.",
    lat: 19.7645862,
    lng: -70.4291017,
    emoji: "🍝",
    instagram: "blisscabarete",
    website: "https://restaurantebliss.com/",
    phone: "+18297017215",
    googleRating: 4.7,
    googleRatingFetchedAt: "2026-09-07T00:00:00.000Z",
  },
  {
    slug: "casa-balcon-puerto-plata",
    name: "Casa Balcón",
    city: "Puerto Plata",
    description:
      "International kitchen on a balcony overlooking Plaza Independencia — cocktail nights and set menus with gazebo views in Puerto Plata centro.",
    lat: 19.79725,
    lng: -70.69295,
    emoji: "🍽️",
    instagram: "casabalconrd",
    phone: "+18093816676",
  },
  {
    slug: "casa-caribe-puerto-plata",
    name: "Casa Caribe",
    city: "Puerto Plata",
    description:
      "Caribbean kitchen on Avenida Luis Ginebra #52 (next to Iglesia Bíblica Sinaí) — night entrance with the yellow Casa Caribe sign; sit-down plates, cocktails, and live music nights in Puerto Plata centro. ReservaYa / Instagram @casacaribepop.",
    // Google Places — Av. Luis Ginebra #52 (was ~1.8 km west in the historic grid).
    lat: 19.789253,
    lng: -70.678059,
    emoji: "🍽️",
    instagram: "casacaribepop",
    phone: "+18099594087",
  },
  {
    slug: "project-paradise-cabarete",
    name: "Project Paradise",
    city: "Cabarete",
    description:
      "Private villa compound in Costa Azul (between Sosúa and Cabarete) — tropical gardens, pool, and Paradise Studio recording space; hosts retreats and curated wellness days. Gate access required — confirm before you go. projectparadisedr.com · +1 849-880-2080.",
    lat: 19.7665008,
    lng: -70.4335924,
    emoji: "🌴",
    website: "https://projectparadisedr.com/",
    phone: "+18498802080",
  },
  {
    slug: "casita-azul-puerto-plata",
    name: "Casita Azul",
    city: "Puerto Plata",
    description:
      "Caribbean-fusion dining in an 1879 Victorian house at Calle Beller #40 facing Plaza Independencia — seafood, meats, and plaza views in the historic center.",
    lat: 19.79735,
    lng: -70.69305,
    emoji: "🍽️",
    instagram: "lacaditaazulpop",
    phone: "+18095863718",
    website: "https://puertoplatadr.com/restaurants/la-casita-azul/",
  },
  {
    slug: "la-isabela-colonial-puerto-plata",
    name: "La Isabela Colonial",
    city: "Puerto Plata",
    description:
      "Caribbean-fusion kitchen in a restored Victorian house in Puerto Plata’s historic district — live piano evenings, seafood, and creative island plates.",
    // Google Places — Calle Prof. Juan Bosch 77 (was ~446m west of the house).
    lat: 19.796789,
    lng: -70.689884,
    emoji: "🍽️",
    instagram: "laisabelapop",
    phone: "+18096977989",
    website: "https://puertoplatadr.com/restaurants/la-isabela-restaurant/",
  },
  {
    slug: "la-lola-malecon",
    name: "La Lola Beach Club",
    city: "Puerto Plata",
    description:
      "Open-air beach-club dining on Avenida Gregorio Luperón (Malecón) — casual Caribbean-Mediterranean plates with Atlantic views from breakfast through late evening.",
    // Google Places — Malecón beach club (was ~2 km west toward centro).
    lat: 19.789103,
    lng: -70.669808,
    emoji: "🌊",
    instagram: "Lalolabeachclub",
    phone: "+18495175705",
  },
  {
    slug: "latinwok-puerto-plata",
    name: "Latin Wok",
    city: "Cabarete",
    description:
      "Beachfront Latin-Asian kitchen on Cabarete Bay — wok classics, sushi, ceviche, and sand tables under lanterns.",
    lat: 19.75035,
    lng: -70.40705,
    emoji: "🍜",
    instagram: "latinwokrd",
    phone: "+18095748621",
  },
  {
    slug: "latinwok-plaza-uno",
    name: "Latin Wok Plaza Uno",
    city: "Puerto Plata",
    description:
      "Latin-Asian kitchen at Plaza 1 on Av. Luis Ginebra — wok, sushi, ramen, and teppanyaki in Puerto Plata centro. Mon 5:00–11:00 PM; Tue/Thu–Sun 12:00–11:00 PM; closed Wednesday.",
    lat: 19.7879774,
    lng: -70.6764488,
    emoji: "🍜",
    instagram: "latinwokrd",
    phone: "+18092612020",
    website: "https://www.instagram.com/latinwokrd/",
    googleRating: 4.3,
    googleReviewCount: 84,
    googleRatingFetchedAt: "2026-09-10T00:00:00.000Z",
  },
  {
    slug: "mauros-puerto-plata",
    name: "Mauro’s",
    city: "Puerto Plata",
    description:
      "Italian-leaning kitchen at Plaza Juan Brugal / Av. Circunvalación Sur (Carretera Luperón Km 1, local 7) — pizza, pasta, and plated dinners on the city’s south ring, not out toward Playa Dorada.",
    lat: 19.78805,
    lng: -70.69455,
    emoji: "🍽️",
    instagram: "maurospop",
    phone: "+18297553968",
  },
  {
    slug: "mi-bodegon-cabarete",
    name: "Mi Bodegón Cabarete",
    city: "Cabarete",
    description:
      "Argentine bodegón at Plaza Ocean Dream on Cabarete’s Carretera Principal — grilled cuts, empanadas, milanesas, and Argentine wines. Mon–Sat 11:30 AM–11:00 PM; closed Sunday.",
    lat: 19.7509018,
    lng: -70.4147976,
    emoji: "🥩",
    instagram: "mibodegoncabarete",
    website: "https://mibodegoncabarete.com/",
    phone: "+18099649916",
    googleRating: 4.6,
    googleRatingFetchedAt: "2026-09-07T00:00:00.000Z",
  },
  {
    slug: "desarrollo-fitness-cabarete",
    name: "Desarrollo Fitness Cabarete",
    city: "Cabarete",
    description:
      "Cabarete fitness community and race organizer behind the Cabarete Run Festival — training updates and race registration via Instagram and WhatsApp. Confirm start-line meeting point with organizers before race morning.",
    lat: 19.7503643,
    lng: -70.406125,
    emoji: "🏃",
    instagram: "desarrollo_fitness_cabarete",
    website: "https://www.instagram.com/desarrollo_fitness_cabarete/",
    phone: "+18097696199",
  },
  {
    slug: "cabarete-boxing-club",
    name: "Cabarete Boxing Club",
    city: "Cabarete",
    description:
      "Boxing gym and hangout in Cabarete — kids classes, Friday open sparring with a live DJ, and Thai food from the Khong Kwan menu on movie nights. Confirm schedule and cover via Instagram @cabareteboxingclub.",
    // Google Maps pin for Cabarete Boxing Club (near Calle Principal / inland Cabarete).
    lat: 19.7494875,
    lng: -70.413956,
    emoji: "🥊",
    instagram: "cabareteboxingclub",
    website: "https://www.instagram.com/cabareteboxingclub/",
  },
  {
    slug: "tasty-food-park-puerto-plata",
    name: "Tasty Food Park",
    city: "Puerto Plata",
    description:
      "Outdoor food court on Av. 27 de Febrero — multi-vendor plates, drinks, and Wednesday karaoke with DJ Koky from 6:00 PM. Open daily 4:00 PM–12:00 AM.",
    lat: 19.7922089,
    lng: -70.6867634,
    emoji: "🍔",
    instagram: "tastyfoodpark",
    phone: "+18092042939",
    googleRating: 4.4,
    googleReviewCount: 183,
    googleRatingFetchedAt: "2026-09-10T00:00:00.000Z",
  },
  {
    slug: "rancho-catalina-puerto-plata",
    name: "Rancho La Catalina",
    city: "Puerto Plata",
    description:
      "Countryside ranch dining in El Cupey — parrilla, local produce, mountain views, and a family-friendly open-air estate. Reservations recommended on Sundays.",
    // Google Maps place La Catalina — 19.7235751, -70.7050601 (Plus Code P7FV+CX Cupey). Phone (809) 781-3737. Not the El Cupey hamlet centroid.
    lat: 19.7235751,
    lng: -70.7050601,
    emoji: "🥩",
    instagram: "rancholacatalina",
    phone: "+18097813737",
    googleRating: 4.7,
    googleReviewCount: 1541,
    googleRatingFetchedAt: "2026-09-07T00:00:00.000Z",
  },
  {
    slug: "ristorante-passatore-playa-dorada",
    name: "Ristorante Passatore",
    city: "Playa Dorada",
    description:
      "Italian patio restaurant at Playa Dorada Plaza — handmade pasta, wood-fired pizza, seafood, and an outdoor pergola dining room in the resort complex.",
    lat: 19.7704077,
    lng: -70.6426997,
    emoji: "🍕",
    instagram: "ristorantepassatore",
    website: "https://www.ristorantepassatore.com/",
    phone: "+18093201722",
    googleRating: 4.6,
    googleRatingFetchedAt: "2026-09-07T00:00:00.000Z",
  },
  {
    slug: "sambalu-puerto-plata",
    name: "Sambalú Restaurant",
    city: "Puerto Plata",
    description:
      "Caribbean restaurant at José del Carmen Ariza #35 (corner Duarte) — two levels with a cathedral-view terrace in the historic center.",
    lat: 19.79795,
    lng: -70.69345,
    emoji: "🍽️",
    instagram: "Sambalu.rd",
    phone: "+18099594771",
    website: "https://puertoplatadr.com/restaurants/sambalu-restaurant/",
  },
  {
    slug: "skina-puerto-plata",
    name: "Skina",
    city: "Puerto Plata",
    description:
      "Dominican and Caribbean kitchen at Calle Separación & 12 de Julio — rustic patio feel in the historic center, known for sancocho and family tables.",
    lat: 19.79755,
    lng: -70.69385,
    emoji: "🍽️",
    instagram: "skinarestaurant",
    phone: "+18099701950",
  },
  {
    slug: "sun-club-costa-norte-sosua",
    name: "Sun Club Costa Norte",
    city: "Sosúa",
    description:
      "Veuve Clicquot beach club at The Ocean Club Costa Norte — yellow-stripe loungers, cabanas, and charcoal seafood on the resort pool deck. Calle Bruno Philip.",
    // Google Places — Sun Club at Ocean Club Costa Norte.
    lat: 19.769408,
    lng: -70.516343,
    emoji: "☀️",
    instagram: "leclub_costanorte",
    phone: "+18098956000",
  },
  {
    slug: "lokuras-pop",
    name: "Lokura's Pop Bar Café",
    city: "Puerto Plata",
    description:
      "Centro café-bar on Calle Profesor Juan Bosch #11, near the Junta Central Electoral and Calle 30 de Marzo — Friday karaoke, live salsa, picadera, cocktails, and downtown hangouts. Instagram @lokuraspop.",
    lat: 19.7993952,
    lng: -70.6946618,
    emoji: "🥁",
    instagram: "lokuraspop",
    website: "https://lokuras-bar-caffe.negocio.site/",
  },
  {
    slug: "kite-street-pop",
    name: "Kite Street POP",
    city: "Puerto Plata",
    description:
      "Calle de las Chichiguas / Kite Street on Calle Sánchez in centro Puerto Plata — kite-hung pedestrian corridor with stalls, free dance classes, and night hangouts near Victrola 037. Not Calle de las Sombrillas (Umbrella Street). Instagram @kitestreetpop.",
    lat: 19.799415,
    lng: -70.69127,
    emoji: "🪁",
    instagram: "kitestreetpop",
    phone: "+18097698732",
  },
  {
    slug: "nova-salud-bienestar",
    name: "Centro Nova Salud y Bienestar",
    city: "Puerto Plata",
    description:
      "Health and wellness center on Calle Margarita Mears #6 in Puerto Plata centro — psychology talks, workshops, and wellbeing programs. Door hours Mon–Fri 8:00 AM–5:00 PM. Instagram @novapuertoplata.",
    // Google Maps — Calle Margarita Mears 6 (was ~520m SW of the clinic).
    lat: 19.7981708,
    lng: -70.6902925,
    emoji: "💚",
    instagram: "novapuertoplata",
    phone: "+18092800077",
  },
  {
    slug: "camara-comercio-puerto-plata",
    name: "Cámara de Comercio Puerto Plata",
    city: "Puerto Plata",
    description:
      "Chamber of Commerce and Production of Puerto Plata on Calle Beller No. 17 — Salón de Eventos Fernando Cueto hosts business panels, workshops, and member forums. Instagram @camarapuertoplata.",
    // Google Places — Calle Beller No. 17 (was ~187m SE of the chamber).
    lat: 19.798672,
    lng: -70.694481,
    emoji: "🏛️",
    instagram: "camarapuertoplata",
    website: "https://camarapuertoplata.org/",
    phone: "+18095862390",
  },
  {
    slug: "ambar-lounge-pop",
    name: "Ambar Lounge POP",
    city: "Puerto Plata",
    description:
      "Second-level lounge bar on Av. Luis Ginebra #45 (Pregame Roof is the third-level deck above) — cocktails, invitation-only party nights, and late downtown energy. Open Mon/Wed–Sun from 5:00 PM (closed Tue). Reservations (809) 781-8677 · Instagram @ambarloungepop.",
    // Google Places — Av. Luis Ginebra 45-a (was ~350m NW of the building).
    lat: 19.7894021,
    lng: -70.678834,
    emoji: "🍸",
    instagram: "ambarloungepop",
    website: "https://www.facebook.com/p/Ambar-Lounge-POP-100087903711781/",
    // Facebook Page with location — IG spotlight location_id.
    facebookPlaceId: "100087903711781",
    phone: "+18097818677",
  },
  {
    slug: "pregame-roof-puerto-plata",
    name: "Pregame Roof",
    city: "Puerto Plata",
    description:
      "Rooftop bar and lounge on the third level above Ámbar Lounge, Av. Luis Ginebra #45 — cocktails, food, music, and late downtown nights. Call or WhatsApp (809) 781-8677 to confirm doors and RSVP. Instagram @pregameroof.",
    // Same building as Ambar Lounge POP (Luis Ginebra #45).
    lat: 19.7894021,
    lng: -70.678834,
    emoji: "⚾",
    instagram: "pregameroof",
    website: "https://www.instagram.com/pregameroof/",
    phone: "+18097818677",
  },
  {
    slug: "nueve-puerto-plata",
    name: "Nueve Restaurante & Bar",
    city: "Puerto Plata",
    description:
      "Restaurant-bar on Av. Luis Ginebra #45, Puerto Plata — Wednesday Game Night from 6:00 PM, Thursday Despecho karaoke, Friday musical bingo, Saturday dance nights (Sábados Bailables), and billed theme parties. Confirm doors on Instagram @nueve_rd.",
    // Editor-confirmed — Av. Luis Ginebra 45 (same strip as Ámbar / Pregame Roof).
    lat: 19.7894175,
    lng: -70.6788284,
    emoji: "🪩",
    instagram: "nueve_rd",
  },
  {
    slug: "grand-prix-puerto-plata",
    name: "Grand Prix Smart Shop",
    city: "Puerto Plata",
    description:
      "Bar-restaurant and live-music spot in La Javilla (Edificio Grand Prix, next to Bomba) — free live sets, Saturday dance nights, and casual patio seating on Av. Manolo Tavares Justo. Instagram @grandprixrd.",
    // Google Places — La Javilla / Manolo Tavares Justo (was ~763m east in centro).
    lat: 19.79096,
    lng: -70.70149,
    emoji: "🎸",
    instagram: "grandprixrd",
  },
  {
    slug: "el-mirador-de-finely",
    name: "El Mirador de Finely",
    city: "Puerto Plata",
    description:
      "Hillside restaurant and outdoor balcony in Urbanización Cerro Mar (Calle Esmeralda 53) — new professional kitchen, sunset views over town and water, and billed live-music nights. Instagram @finelysaludable.",
    // Google Places — C. Esmeralda 53, Cerro Mar (was ~2 km east of the hillside).
    lat: 19.777847,
    lng: -70.694128,
    emoji: "🍽️",
    instagram: "finelysaludable",
  },
  {
    slug: "luna-lounge-lcb",
    name: "Luna Lounge LCB",
    city: "Puerto Plata",
    description:
      "Nightlife lounge and disco bar on Av. Luis Ginebra #42 near Restaurante Odisea — late live bills and party nights in Puerto Plata centro. Instagram @lunaloungelcb.",
    // Google Places — Luis Ginebra near Odisea (was ~1.1 km NW toward centro).
    lat: 19.785062,
    lng: -70.673639,
    emoji: "🌙",
    instagram: "lunaloungelcb",
  },
  {
    slug: "ivan-garcia-teatro-escuela",
    name: "Iván García Teatro-Escuela",
    city: "Puerto Plata",
    description:
      "Victorian teatro-escuela on Calle Profesor Juan Bosch #72 in the historic center — kids and youth acting classes, stage works, and cultural programming. Puerto Plata host sala for FENATE 2026 (22 Oct–1 Nov). Billed nights include Tierra de Paso (15 Oct), Eulogio Badia (24 Oct, adults), and Café Ópera Código Clown (31 Oct, 16+). Instagram @teatroivangarcia · teatroivangarcia.blogspot.com.",
    // Google Maps place pin — Calle Prof. Juan Bosch #72.
    lat: 19.797438,
    lng: -70.6908212,
    emoji: "🎭",
    instagram: "teatroivangarcia",
    website: "https://teatroivangarcia.blogspot.com/",
    phone: "+18092617393",
  },
  {
    slug: "casa-tuva-cabarete",
    name: "Casa Tuvá Cabarete",
    city: "Cabarete",
    description:
      "Italian-influenced beach restaurant on Calle Principal in Punta Goleta, Cabarete (also Restaurant Tuvá / Casa Tuva) — dinner, outdoor seating, and live-music nights facing the water. Reserve +1 849-925-8818 · Instagram @casatuvaplayadorada · tuvacabarete.com. Pin this Cabarete Calle Principal location, not Playa Dorada Mall or Aura Beach Club.",
    // Places / OpenTable — Calle Principal, Punta Goleta.
    lat: 19.759052,
    lng: -70.418831,
    emoji: "🍝",
    phone: "+18499258818",
    instagram: "casatuvaplayadorada",
    website: "http://www.tuvacabarete.com/",
  },
  {
    slug: "cedaky-mall",
    name: "Cedāky Mall",
    city: "Puerto Plata",
    description:
      "Modern shopping mall on Av. Manolo Tavárez Justo (Barrio Las Yaguitas) — retail, family programming, and community stands at the main entrance and first level. Instagram @cedakymall.",
    lat: 19.782269,
    lng: -70.673706,
    emoji: "🛍️",
    instagram: "cedakymall",
    website: "https://www.instagram.com/cedakymall/",
  },
  {
    slug: "malecon-empanadas",
    name: "Malecón Empanadas",
    city: "Puerto Plata",
    description:
      "Empanada patio on the Puerto Plata Malecón strip — crispy fried pastries including the Empanada de los Tres Golpes (mangú, salami, egg, cheese), outdoor tables under the Empanadas awning, and Komida App delivery. Instagram @maleconempanadas. Pin the Malecón boardwalk stop, not Empanadas Monumental on Separación.",
    // Google Maps — Malecon Empanadas, Av. Gral. Gregorio Luperón (Q8X6+7F).
    lat: 19.7981864,
    lng: -70.688776,
    emoji: "🥟",
    phone: "+18299775448",
    instagram: "maleconempanadas",
    website: "https://www.instagram.com/maleconempanadas/",
  },
  {
    slug: "aqualia-kids",
    name: "Aqualia Kids",
    city: "Puerto Plata",
    description:
      "Indoor kids playground and party venue in Urbanización La Estancia (C. Paseo de las Palomas) — birthday packages, play sessions, and billed family raves with The Host. Confirm hours and booking on Instagram @aqualiakids.",
    // Neighborhood pin — Urbanización La Estancia / Paseo de las Palomas (refine when Places pin confirmed).
    lat: 19.77104,
    lng: -70.67249,
    emoji: "🎈",
    instagram: "aqualiakids",
    website: "https://www.instagram.com/aqualiakids/",
  },
  {
    slug: "spotland-puerto-plata",
    name: "Spot Land",
    city: "Puerto Plata",
    description:
      "Fun, food, and photo playground on Av. Luis Ginebra — giant inflatables, family games, street food, artisan pizza, photo spots, and new Laser Tag. Open Wed–Sun 2:00 PM–10:00 PM; closed Mon–Tue. Kids access typically RD$200; adults free. Instagram @spotlandrd.",
    // Google Places — Av. Luis Ginebra Spot Land.
    lat: 19.791224,
    lng: -70.680629,
    emoji: "🎠",
    instagram: "spotlandrd",
    website: "https://www.instagram.com/spotlandrd/",
  },
  {
    slug: "classic-cars-dominicana",
    name: "Classic Cars Dominicana",
    city: "Puerto Plata",
    description:
      "Private vintage-car sightseeing tours around Puerto Plata — restored convertibles, photo stops, and hotel/cruise pickup by reservation. Meetup / waterfront hub at Victrola 037 Arte Café (Malecón). Instagram @classiccarsrd · (809) 769-8732.",
    // Same pin as Victrola 037 — previous coords sat offshore in the bay.
    lat: 19.7995463,
    lng: -70.6909467,
    emoji: "🚗",
    instagram: "classiccarsrd",
    website:
      "https://www.tripadvisor.com/AttractionProductReview-g147288-d25984973-Private_Tour_of_Puerto_Plata_by_Classic_Car-Dominican_Republic.html",
    phone: "+18097698732",
  },
  {
    slug: "trolley-city-tours",
    name: "TrolleyCity Tours POP",
    city: "Puerto Plata",
    description:
      "Mural party trolley for Puerto Plata and Sosúa — public evening outings are themed weekend trolley parties (Saturday nights prioritized); private charters book separately. Instagram @trolleycitytours · (809) 769-8732.",
    lat: 19.7995463,
    lng: -70.6909467,
    emoji: "🚎",
    instagram: "trolleycitytours",
    website: "https://www.instagram.com/trolleycitytours/",
    phone: "+18097698732",
  },
  {
    slug: "hotel-villa-taina",
    name: "Hotel Villa Taina",
    city: "Cabarete",
    description:
      "Boutique beachfront hotel in the center of Cabarete Bay — ocean-view rooms, Serenade dining on the sand, Water Club, and billed comedy nights. Calle Principal 1. Instagram @hotelvillataina · +1 809-571-0722.",
    // Google Places / OSM — Calle Principal 1 beachfront.
    lat: 19.74975,
    lng: -70.409551,
    emoji: "🏨",
    website: "https://villataina.com/",
    instagram: "hotelvillataina",
    // Facebook Page with location — IG spotlight location_id.
    facebookPlaceId: "252702564739768",
    phone: "+18095710722",
  },
  {
    slug: "terramar-pickleball-club",
    name: "Terramar Pickleball Club",
    city: "Sosúa",
    description:
      "Community pickleball club serving Cabarete and Sosúa — open play, leagues, and cash-prize tournaments. Register via svterramar.pickleplanner.com · WhatsApp +1 809-223-3974.",
    lat: 19.7755,
    lng: -70.478,
    emoji: "🏓",
    phone: "+18092233974",
    website: "https://svterramar.pickleplanner.com/",
  },
  {
    slug: "the-hideout-puerto-plata",
    name: "The Hideout",
    city: "Puerto Plata",
    description:
      "Second-level lounge on Av. Luis Ginebra #56 (same building as Cigar Town Pop, upstairs) — neon patio sofa vibes, Miércoles de Rock en Español, and guest pop-ups like El Cuervo Street Food. Not the cigar lounge downstairs.",
    // Place listing for The Hideout, Av. Luis Ginebra #56 segundo nivel (same building as Cigar Town Pop). Previous 19.79168,-70.68032 sat ~430m NW, near a different Luis Ginebra event space.
    lat: 19.78886,
    lng: -70.677546,
    emoji: "🎸",
  },
  {
    slug: "villa-cocomar",
    name: "Villa Cocomar",
    city: "Cabarete",
    description:
      "Private beachfront villa estate east of Cabarete on Route 5 — manicured gardens, resort-style pool with cabanas, outdoor lounges, and full staff for weddings, retreats, and community gatherings. Book via villacocomardr.com · +1 849-846-6026.",
    // Google Maps pin (Plus Code PJP6+JH Cabarete).
    lat: 19.7365142,
    lng: -70.3885257,
    emoji: "🌴",
    website: "https://villacocomardr.com/",
    phone: "+18498466026",
    googleRating: 4.8,
    googleReviewCount: 101,
    googleRatingFetchedAt: "2026-10-13T00:00:00.000Z",
  },
  {
    slug: "galerias-padel-club",
    name: "Galerías Pádel Club",
    city: "Puerto Plata",
    description:
      "Modern outdoor pádel club on Av. Luis Ginebra — glass-walled courts, turf lounge seating, coaching and programs via Play by Point. Open daily ~7:30 AM–10 PM. Book courts at galeriaspadelclub.playbypoint.com · +1 849-803-4929 · Instagram @galeriaspadelclub.",
    // Google Maps pin (Plus Code Q8QF+55 Puerto Plata).
    lat: 19.7879471,
    lng: -70.6770493,
    emoji: "🎾",
    website: "https://galeriaspadelclub.playbypoint.com/",
    instagram: "galeriaspadelclub",
    phone: "+18498034929",
  },
  {
    slug: "chameleon-sport-bar",
    name: "Chameleon Sport Bar",
    city: "Sosúa",
    description:
      "Late-night sport bar and party venue at Sosúa Bay Center (Calle Dr. Alejo Martínez No. 1, El Batey, near Coral Reef Casino) — themed nights, guest DJs, karaoke, and high-energy music until sunrise. Open daily 7:00 PM–5:00 AM. Table/VIP via Instagram DM @chameleonsportbar or +1 849-657-1500 / +1 829-994-2304.",
    // Google Places — Sosúa Bay Center / El Batey (was ~762m SW toward Charamicos).
    lat: 19.762438,
    lng: -70.516813,
    emoji: "🦎",
    instagram: "chameleonsportbar",
    website: "https://www.instagram.com/chameleonsportbar/",
    phone: "+18496571500",
  },
  {
    slug: "terraza-isla-puerto-plata",
    name: "Terraza Isla",
    city: "Puerto Plata",
    description:
      "Upstairs terrace lounge over the Shell / Bomba Isla pumps at Calle 12 de Julio No. 88, esquina 27 de Febrero — live bands, rum nights, and adult nightlife above the forecourt. Pin the Shell station stairs, not La Quinta Rosa’s pink Victorian (same #88 street address). Instagram @terrazaisla.",
    // Google Places — Shell / Estación Shell Clinio Javier, C. 12 de Julio #88.
    lat: 19.79482,
    lng: -70.684878,
    emoji: "🏝️",
    instagram: "terrazaisla",
    website: "https://www.instagram.com/terrazaisla/",
  },
  {
    slug: "la-quinta-rosa",
    name: "La Quinta Rosa",
    city: "Puerto Plata",
    description:
      "Historic pink colonial house (est. 1912) on Calle 12 de Julio #88 in downtown Puerto Plata — ticketed event space for live talks, workshops, and styled gatherings in the Victorian-era rooms and porch (food sometimes on the bill). Instagram @laquintarosapop. Not Terraza Isla upstairs at the Shell pumps on the same #88 address.",
    // Calle 12 de Julio #88 pin (same street as Casa Museo Luperón / La Confluencia; east of #54).
    lat: 19.7948,
    lng: -70.6849,
    emoji: "🌸",
    instagram: "laquintarosapop",
    website: "https://www.instagram.com/laquintarosapop/",
  },
  {
    slug: "luxury-club-puerto-plata",
    name: "Luxury Club Puerto Plata",
    city: "Puerto Plata",
    description:
      "Nightclub at Carretera Luperón Km 4.5 in Complejo Turístico Costa Dorada — weekly themed nights with DJ La Nota, bottle specials, and late club energy next to the Costa Dorada hotel strip (near Kviar / Be Live Marien). RSVP +1 849-885-7986 · Instagram @luxury.club.puerto_plata.",
    // Google Places — Costa Dorada / Km 4.5 (tightened from coarse pin).
    lat: 19.77643,
    lng: -70.659702,
    emoji: "🥂",
    phone: "+18498857986",
    instagram: "luxury.club.puerto_plata",
    website: "https://www.instagram.com/luxury.club.puerto_plata/",
  },
  {
    slug: "xanadu-resort-hodelpa",
    name: "Xanadú Resort & Residences",
    city: "Puerto Plata",
    description:
      "Hodelpa resort and residences inside Playa Dorada — beachfront apartments, pools, tennis, and an on-site Bowling Center open to walk-ins (call ahead for lanes). Complejo Playa Dorada, Puerto Plata.",
    lat: 19.772422,
    lng: -70.642041,
    emoji: "🎳",
    phone: "+18295480666",
    website: "https://www.xanadubyhodelpa.com/en/",
  },
  {
    slug: "jl-coaching-center-puerto-plata",
    name: "JL Coaching Center",
    city: "Puerto Plata",
    description:
      "Gym and coaching studio on Av. Manolo Tavárez Justo, Ensanche Miramar — fitness classes, community Zumba nights, and Octubre Rosa solidarity events. Instagram @jl_coachingcenter_pop · +1 829-847-8510.",
    lat: 19.787873,
    lng: -70.690629,
    emoji: "💪",
    phone: "+18298478510",
    instagram: "jl_coachingcenter_pop",
  },
  {
    slug: "los-mangos-costambar",
    name: "Los Mangos Golf & Country Club",
    city: "Costambar",
    description:
      "Private golf and country club in Costambar — nine-hole course, pool, restaurant, gym, tennis, spa, and pro shop. Non-members welcome for golf, restaurant, spa, and pro shop. costambar-losmangos.com.",
    lat: 19.814318,
    lng: -70.719178,
    emoji: "⛳",
    website: "https://www.costambar-losmangos.com/",
  },
  {
    slug: "tiki-bar-cabarete",
    name: "Cabarete Tiki Bar",
    city: "Cabarete",
    description:
      "Thatched tiki bar in central Cabarete near Casino #1 (est. 2024) — stone walls, neon parrot sign, cocktails, and happy hour 5:00–8:00 PM. Typically open Tue–Sun from 5:00 PM (closed Mon). Confirm doors on Instagram @tikibarcabarete.",
    lat: 19.750057,
    lng: -70.407041,
    emoji: "🍹",
    instagram: "tikibarcabarete",
    website: "https://www.instagram.com/tikibarcabarete/",
  },
  {
    slug: "sociedad-cultural-renovacion",
    name: "Sociedad Cultural Renovación",
    city: "Puerto Plata",
    description:
      "Historic cultural society and public library (est. 1928) at Calle Duarte No. 41, esquina Calle Imbert, in Puerto Plata’s historic center (near Plaza Independencia / Calle de las Sombrillas) — Biblioteca Renovación reading rooms and shelves (4th floor with Atlantic views), Salón Dr. Osvaldo Brugal for book launches and talks, and arts programs for the city. Not the inland town of Imbert. Info +1 809-586-6240 · screnovacion.org · Instagram @screnovacion.",
    // Google Maps place for Calle Duarte 41, esq. Imbert (verified 2026-11-17).
    lat: 19.797728,
    lng: -70.694135,
    emoji: "📚",
    phone: "+18095866240",
    instagram: "screnovacion",
    website: "https://www.screnovacion.org/",
  },
  {
    slug: "toscana-nightclub",
    name: "Toscana Nightclub",
    city: "Puerto Plata",
    description:
      "Mixology nightclub on the segundo nivel of Plaza Siblings Food Park, Av. Luis Ginebra, Puerto Plata (next to Palacio de Justicia) — cocktails, lounge energy, and billed nights. Soft launch / gran apertura Friday 4 December 2026 from 6:00 PM. Current posts: Instagram @toscana_bar_and_lounge.",
    lat: 19.784313,
    lng: -70.673503,
    emoji: "🍸",
    instagram: "toscana_bar_and_lounge",
    website: "https://www.instagram.com/toscana_bar_and_lounge/",
  },
  {
    slug: "goddess-la-diosa-cabarete",
    name: "Goddess La Diosa",
    city: "Cabarete",
    description:
      "Oceanfront beach club (Goddess Beach Club / La Diosa) on Carretera Principal, Cabarete beachfront, opposite Dreem Hotel — open dining pavilion, pool, restaurant-bar, and billed live afternoons and evenings. Confirm hours and covers via Instagram @goddess.cabarete or +1 829-521-2365.",
    lat: 19.7470726,
    lng: -70.3961885,
    emoji: "🏖️",
    phone: "+18295212365",
    instagram: "goddess.cabarete",
    website: "https://www.instagram.com/goddess.cabarete/",
  },
  {
    slug: "casa-de-arte-sosua",
    name: "Casa de Arte de Sosúa",
    city: "Sosúa",
    description:
      "Community art gallery and cultural center on Calle Pedro Clisante #1 at the entrance to El Batey / Sosúa Bay — rotating exhibitions, talks, and arts education. Typical gallery hours Mon–Fri mornings and afternoons, Saturdays mornings (Sunday closed); confirm via Instagram @casadeartedesosua or +1 809-571-2442.",
    lat: 19.762481,
    lng: -70.516697,
    emoji: "🎨",
    phone: "+18095712442",
    instagram: "casadeartedesosua",
    website: "https://www.facebook.com/CasaDeArteDeSosuaRepDom",
  },
  {
    slug: "castillo-mundo-king",
    name: "Castillo Mundo King",
    city: "Sosúa",
    description:
      "Surreal five-story art castle and museum on Camino del Llibre in the Sosúa hills — visionary architecture by German artist Rolf Schulz (1990–2018), Haitian and Dominican sculptures, murals, and panoramic terraces over the bay. Open daily ~8 AM–6 PM; confirm +1 809-309-1888 · castillomundoking.com.",
    // Google Places — Mundo King Art Museum, Cam. Del Llibre (QF4R+3JP).
    lat: 19.75521,
    lng: -70.50842,
    emoji: "🏰",
    phone: "+18093091888",
    website: "https://castillomundoking.com/",
  },
  {
    slug: "parque-municipal-villa-isabela",
    name: "Parque Municipal Villa Isabela",
    city: "Puerto Plata",
    description:
      "Municipal park and plaza in Villa Isabela (west of Puerto Plata city) — peach octagonal glorieta, paved square, and the town stage for festivals like Isabela Food Fest. Confirm billed nights via @isabelafoodfest.",
    lat: 19.813027,
    lng: -71.055725,
    emoji: "🌳",
    instagram: "isabelafoodfest",
    website: "https://www.instagram.com/isabelafoodfest/",
  },
  {
    slug: "docean-bar-villa-isabela",
    name: "D'Ocean Bar",
    city: "Puerto Plata",
    description:
      "Local disco and bar in Villa Isabela — packed dance-floor nights, billed urban artists, and Halloween / Food Fest weekend parties. Info & reservations +1 829-336-6802 · Instagram @d_oceanbar.",
    lat: 19.823158,
    lng: -71.056938,
    emoji: "🪩",
    phone: "+18293366802",
    instagram: "d_oceanbar",
    website: "https://www.instagram.com/d_oceanbar/",
  },
  {
    slug: "el-patio-de-frida",
    name: "El Patio de Frida",
    city: "Puerto Plata",
    description:
      "Mexican bar & urban food on Calle Profesor Juan Bosch #30, frente al Paseo de Doña Blanca — Frida patio, tacos, margaritas, and Friday karaoke from 7:00 PM. Closed Monday; Tue–Sun 12:00 PM–11:30 PM (Sat until 12:00 AM). Phone +1 849-459-5052 · Instagram @elpatiodefridard.",
    lat: 19.798957,
    lng: -70.693601,
    emoji: "🌮",
    phone: "+18494595052",
    instagram: "elpatiodefridard",
    website: "http://perfildigitalrs.linkbio.co/ElPatioDeFrida",
    googleRating: 4.5,
    googleReviewCount: 413,
    googleRatingFetchedAt: "2026-10-25T12:00:00.000Z",
  },
  {
    slug: "the-last-drink",
    name: "The Last Drink",
    city: "Puerto Plata",
    description:
      "Casual independent street bar / colmadón-style lounge next to Repuesto Amin Cid (antiguo Maggy Bar), próximo al Puente de la Guinea on Calle José del Carmen Ariza, Barrio La Rigola — neighborhood party spot with dembow energy, cubetazos, and Sunday Domingo de Pasarela. No fixed hours published; weekdays typically late afternoon to around midnight, weekends heat up after 9:00 PM and often run to 2:00–3:00 AM.",
    lat: 19.795615,
    lng: -70.695012,
    emoji: "🍺",
  },
  {
    slug: "los-primos-disco-bar-maimon",
    name: "Los Primos Disco Bar",
    city: "Puerto Plata",
    description:
      "Nightlife disco bar and lounge on Calle Principal in Don Gregorio, Maimón — right next to Pescadería Los Primos (Los Primos Fish Shop & Restaurant) off Carretera Navarrete–Puerto Plata. DJ nights, drinks, and a local dance crowd. Confirm doors and cover on Instagram @losprimosdiscobar_.",
    // Dec 31, 2026 @losprimosdiscobar_ flyer prints: "DON GREGORIO MAIMON · CALLE PRINCIPAL AL LADO DE LA PESCADERIA LOS PRIMOS".
    // Google Maps pin for Pescadería Los Primos (Don Gregorio, Maimón): 19.822993, -70.775803.
    lat: 19.822993,
    lng: -70.775803,
    emoji: "🪩",
    instagram: "losprimosdiscobar_",
    website: "https://www.instagram.com/losprimosdiscobar_/",
  },
  {
    slug: "evolution-disco-club-san-marcos",
    name: "Evolution Disco Club",
    city: "Puerto Plata",
    description:
      "Local disco club in San Marcos (Antigua Villana / former La Villana on Calle Principal) — perreo, dembow, reggaetón, and bachata nights. Door posts no menores. Open Friday–Monday late; confirm on Instagram @evolution_disco_club146 · +1 849-253-5178.",
    // Google Places pin still listed as Villanas disco bar (Q7VH+2W9) — Evolution flyers call the same spot Antigua Villana.
    lat: 19.792511,
    lng: -70.72019,
    emoji: "🪩",
    instagram: "evolution_disco_club146",
    phone: "+18492535178",
    website: "https://www.instagram.com/evolution_disco_club146/",
  },
  {
    slug: "los-guaos-veragua",
    name: "Los Guaos",
    city: "Veragua",
    description:
      "Countryside paraje in Veragua (Distrito Municipal Veragua / Gaspar Hernández, inland from Cabarete) — open pasture, ranch gatherings, and cabalgata days among local horse crews. Approx pin for Los Guaos / Alto Grande; refine when a named ranch gate is published.",
    // Fallingrain / municipal Los Guaos (Alto Grande) near Veragua — not the Sosúa Madre Vieja namesake.
    lat: 19.6203,
    lng: -70.3428,
    emoji: "🐎",
  },
  {
    slug: "037-bar-restaurant",
    name: "037 Bar Restaurante",
    city: "Puerto Plata",
    description:
      "Neon seafood bar & grill on the Puerto Plata Malecón at Av. Gral. Gregorio Luperón #34 A — cocktails, pescados y mariscos, karaoke, and billed live nights. Not Victrola 037 Arte Café (same avenue, different concept / @victrolart). Typical doors ~4:00 PM–12:00 AM; confirm on Instagram @037barrestaurant · WhatsApp +1 849-785-1822.",
    // Approx Malecón pin near #34 A — slightly offset from Victrola 037 (Luperón & Padre Castellanos).
    lat: 19.7992,
    lng: -70.6904,
    emoji: "🦞",
    instagram: "037barrestaurant",
    phone: "+18497851822",
    website: "https://www.instagram.com/037barrestaurant/",
  },
  {
    slug: "klok-smoke-bar",
    name: "K-Lo-K Smoke Bar",
    city: "Sosúa",
    description:
      "Neon smoke bar / lounge in Plaza Sosúa (El Batey) — across from Banco Popular and diagonally across from Baileys; cocktails, cigars, and late El Batey nights. Not Chameleon Sport Bar at Coral Reef Casino / Sosúa Bay Center. Confirm hours on Instagram @kloksmokebar · +1 809-895-6889.",
    // Plaza Sosúa / El Batey — across Banco Popular (Alejo Martínez), near Baileys.
    lat: 19.763707,
    lng: -70.516645,
    emoji: "💨",
    instagram: "kloksmokebar",
    phone: "+18098956889",
    website: "https://www.instagram.com/kloksmokebar/",
  },
  {
    slug: "federacion-ganaderos-norte-montellano",
    name: "Explanada Federación de Ganaderos Región Norte",
    city: "Villa Montellano",
    description:
      "Livestock cooperative grounds (explanada) in Villa Montellano, Puerto Plata — home field for Asociación de Ganaderos de Montellano / Federación de Ganaderos de la Región Norte días de campo, cabalgatas, and farm-supply fairs. Approx municipal pin; refine when a named gate is published. Confirm on Instagram @agmontellano · WhatsApp +1 829-729-2835.",
    // GeoNames / Fedomu Villa Montellano municipal centroid — not a verified gate pin.
    lat: 19.70826,
    lng: -70.59261,
    emoji: "🐄",
    instagram: "agmontellano",
    phone: "+18297292835",
    website: "https://www.instagram.com/agmontellano/",
  },
  {
    slug: "estudio-crea-cabarete",
    name: "Estudio CREA",
    city: "Cabarete",
    description:
      "Hybrid coworking and creative studio on the second floor of Plaza Popular (above Banco Popular) in Cabarete — community art events, podcast recordings, music/DJ nights, and tattoo sessions via CREA Ink Studio. Coworking hours typically Mon–Fri 9:00 AM–6:00 PM. Pin the Banco Popular plaza corridor, not Playa Encuentro Coconuts or VOYVOY bayfront.",
    // Google Places — Banco Popular Autobanco / Plaza Popular, Ctra. Principal Cabarete.
    lat: 19.74897,
    lng: -70.41143,
    emoji: "🎨",
    instagram: "estudiocrea.online",
    website: "https://www.instagram.com/estudiocrea.online/",
  },
  {
    slug: "ya-habibi-cabarete",
    name: "Ya Habibi",
    city: "Cabarete",
    description:
      "Mediterranean restaurant at Connection Residency, Cabarete Encuentro — Moroccan home cooking, breakfast until noon, then hummus, starters, and grill dishes. Reservations on yahabibi-dr.com, confirmed by WhatsApp. Instagram @ya.habibirestaurant. Not Coconuts on Playa Encuentro beach.",
    // CONNECTIONS at Encuentro pin (Connection Residency), Cabo Macorís / Cabarete Encuentro.
    lat: 19.77674,
    lng: -70.452993,
    emoji: "🍽️",
    instagram: "ya.habibirestaurant",
    website: "https://yahabibi-dr.com/",
  },
  {
    slug: "ibiza-lounge-cabarete",
    name: "Ibiza Lounge Cabarete",
    city: "Cabarete",
    description:
      "Oceanfront lounge / bar-restaurant on Kite Beach, Cabarete (Ibiza Lounge Bar & Restaurant, Punta Goleta 5 / Old Kite Club) — patio dining facing the kite line, electronic nights with promoters like Ataby / Afrodita Collective, and vinyl bills such as Noche de Vinilos with GROOVARA. Instagram @ibizacabarete. Not Aura or LAX on Calle Principal bayfront.",
    // Google Maps — Ibiza Lounge Bar & Restaurant, Kite beach, Punta Goleta 5, Cabarete (QH7H+46).
    lat: 19.7627503,
    lng: -70.4219289,
    emoji: "🍸",
    instagram: "ibizacabarete",
    website: "https://www.instagram.com/ibizacabarete/",
  },
  {
    slug: "punto-frio-life-bar",
    name: "Punto Frío Life Bar",
    city: "Veragua",
    description:
      "Nightlife bar and entertainment spot on C/ Duarte #51, Villa Progreso, Veragua (Distrito Municipal Veragua / Gaspar Hernández, Espaillat) — DJ nights, table service, beer and liquor, karaoke, and hookah specials. Cash-only walk-in energy; free street parking; not wheelchair accessible. Confirm doors on Instagram @puntofrio_lifebar · WhatsApp +1 809-982-5850 (also listed +1 849-201-4422).",
    // Villa Progreso / Cruce de Veragua pin near MJ9J+W6J (La Kalle Punto Frio Drink area) — not the Puerto Plata Q8M5+6P5 listing.
    lat: 19.66984,
    lng: -70.36949,
    emoji: "🍸",
    instagram: "puntofrio_lifebar",
    // La Kalle / Punto Frío Facebook Page with location — IG spotlight location_id.
    facebookPlaceId: "642225869158253",
    phone: "+18099825850",
    website: "https://www.instagram.com/puntofrio_lifebar/",
  },
  {
    slug: "the-grounds-cafe",
    name: "The Grounds Coffee & Community",
    city: "Villa Montellano",
    description:
      "Faith-based coffee shop and community space on Carretera Montellano in Villa Montellano — specialty coffee, workshops, small groups, and local maker shelf space. Typical hours ~7:30 AM–9:30 PM Mon–Sat, Sundays from ~2:00 PM. Instagram @the.grounds.dr · Mahjong / class RSVP +1 829-678-2574.",
    // Exa/Places — The Grounds Coffee & Community, Monte Llano / Montellano.
    lat: 19.738635,
    lng: -70.602516,
    emoji: "☕",
    phone: "+18296782574",
    instagram: "the.grounds.dr",
    website: "https://thegroundsdr.squarespace.com/",
  },
  {
    slug: "parque-de-la-libertad",
    name: "Parque de la Libertad",
    city: "Puerto Plata",
    description:
      "Public park at Av. 27 de Febrero / Calle Beller (near 12 de Julio) in downtown Puerto Plata — community gatherings, bazaars, and evening hangouts a short walk from La Quinta Rosa and the historic grid.",
    // Places — Libertad Park / Parque de la Libertad near Av. 27 de Febrero.
    lat: 19.79432,
    lng: -70.68483,
    emoji: "🌳",
  },
  {
    slug: "serie-121-villa-isabela",
    name: "Serie 121 Liquor Store",
    city: "Villa Isabela",
    description:
      "Local liquor store and billed party spot in Villa Isabela (west of Puerto Plata city) — Serie 121 Live nights, bottle promos, and DJ floors. Confirm doors on event flyers; pin Villa Isabela town, not D’Ocean Bar or the municipal park glorieta.",
    // Approx Villa Isabela town pin near municipal park / D’Ocean corridor.
    lat: 19.818,
    lng: -71.056,
    emoji: "🍾",
    instagram: "serie121liquorstore",
  },
  {
    slug: "escuela-bellas-artes-puerto-plata",
    name: "Escuela de Bellas Artes Puerto Plata",
    city: "Puerto Plata",
    description:
      "Provincial fine-arts school on Calle Separación esquina Beller in the historic center — music, piano/flute, and visual-arts classes with public didactic showcases. Dirección General de Bellas Artes / DEFAE. Phone (809) 801-7825 · Instagram @defaebellasartesrd.",
    // Places — C. Beller 30 / Separación esq. Beller.
    lat: 19.797868,
    lng: -70.692618,
    emoji: "🎨",
    phone: "+18098017825",
    instagram: "defaebellasartesrd",
    website: "https://bellasartesrd.gob.do/",
  },
  {
    slug: "green-one-sports-bar",
    name: "Green One Sports Bar",
    city: "Playa Dorada",
    description:
      "Poolside sports bar and casa-club hangout inside Green One Playa Dorada (Carretera Luperón Km 5 / Complejo Playa Dorada) — brunch parties, pool deck, and residential-community nights. Confirm guest access and RSVP on billed flyers · +1 829-521-8298 · greenoneplayadorada.com.",
    // Places — Green One Playa Dorada community.
    lat: 19.766701,
    lng: -70.647332,
    emoji: "🏊",
    phone: "+18295218298",
    website: "https://www.greenoneplayadorada.com/",
  },
  {
    slug: "esd-european-school-bombita",
    name: "ESD European School",
    city: "Cabarete",
    description:
      "International non-profit school campus in Bombita between Sosúa and Cabarete (just off Carretera Principal) — family markets, school community days, and kids activities. Phone / WhatsApp +1 849-451-5893 · europeanschooldr.com · Instagram @europeanschooldr.",
    // Places — ESD European School, Bombita.
    lat: 19.770695,
    lng: -70.463396,
    emoji: "🏫",
    phone: "+18494515893",
    instagram: "europeanschooldr",
    website: "https://europeanschooldr.com/",
  },
  {
    slug: "mi-campito-bar-piscina",
    name: "Mi Campito Bar & Piscina",
    city: "Puerto Plata",
    description:
      "Open-air bar and pool hangout in Vista Alegre, Navas (inland west of Puerto Plata city toward Los Hidalgos / Guananico) — covered pavilion nights, string lights, and Sabores del Alma cafeteria by Mi Campito. Phone / WhatsApp +1 849-485-4027 · Instagram @micampitobar.",
    // Places — Vista Alegre, mi campito bar (phone match).
    lat: 19.722862,
    lng: -70.962864,
    emoji: "🏊",
    phone: "+18494854027",
    instagram: "micampitobar",
  },
  {
    slug: "altos-afterwork-puerto-plata",
    name: "Alto's Afterwork",
    city: "Puerto Plata",
    description:
      "Casual after-work hangout behind Siblings Food Park on Av. Luis Ginebra, Puerto Plata — drinks, music, and evening tables Wednesday–Sunday 5:00 PM–12:00 AM. Friday specials include 2x1 Brugal Doble Reserva. RSVP via Instagram DM @altosafterwork. Walk behind the food park, not into Toscana upstairs and not Lust Afterwork on Manolo Tavárez Justo.",
    // Rear yard behind Siblings Food Park (east of the Luis Ginebra stalls).
    // Not the Siblings entrance pin 19.784331,-70.673463, not Toscana upstairs,
    // and not permanently closed Lust Afterwork at 19.78423,-70.679976.
    lat: 19.784398,
    lng: -70.673168,
    emoji: "🍸",
    instagram: "altosafterwork",
    website: "https://www.instagram.com/altosafterwork/",
  },
  {
    slug: "vaca-sagrada-puerto-plata",
    name: "Vaca Sagrada",
    city: "Puerto Plata",
    description:
      "Restaurant at Calle El Morro 44, Ensanche Miramar, Puerto Plata — casual plates and evening tables, with billed live-music nights. Reserve 809-757-2116 · Instagram @vacasagradard. This is the Puerto Plata dining room, not the same-name Vaca Sagrada in El Dorado, Santiago.",
    // Place listing pin for Vaca Sagrada, Calle El Morro 44, Puerto Plata
    // (19.792658, -70.687974). Reverse-geocodes to Calle El Morro / Barrio Arenoso.
    // Not Vaca Sagrada in El Dorado, Santiago (19.4563, -70.664171).
    lat: 19.792658,
    lng: -70.687974,
    emoji: "🐄",
    instagram: "vacasagradard",
    website: "https://www.instagram.com/vacasagradard/?hl=en",
    phone: "+18097572116",
  },
  {
    slug: "front-loop-cabarete",
    name: "Front Loop Cabarete",
    city: "Cabarete",
    description:
      "Beachfront restaurant and bar on Cabarete Beach at Le Reef Condos — Caribbean/international plates, cocktails, and Saturday live music from 6 PM. Open daily ~8 AM–11 PM. Reservations +1 849-591-1497 · Instagram @frontloopcab · frontloopcabarete.com.",
    // Google Places — Front Loop Cabarete / Cabarete Beach (Le Reef strip).
    lat: 19.750301,
    lng: -70.40957,
    emoji: "🌴",
    instagram: "frontloopcab",
    website: "https://frontloopcabarete.com/",
    phone: "+18495911497",
    googleRating: 4.5,
    googleRatingFetchedAt: "2026-12-18T00:00:00.000Z",
  },
  {
    slug: "el-kaoba-cabarete",
    name: "El Kaoba Hotel & Residence",
    city: "Cabarete",
    description:
      "Hotel and residence on Calle Principal, Cabarete, across from W — pool, Coco-Cafe, and event space a short walk from the beach. Reception +1 849-472-8725 · elkaoba.com.",
    // OSM node Hotel Kaoba on Carretera Sosúa-Cabarete, Cabarete
    // (19.749299, -70.410094). Matches the hotel listing pin, not Cabarete beach.
    lat: 19.749299,
    lng: -70.410094,
    emoji: "🏨",
    website: "https://www.elkaoba.com/",
    phone: "+18494728725",
  },
  {
    slug: "plaza-40",
    name: "Plaza 40 (Casa 40)",
    city: "Puerto Plata",
    description:
      "Victorian house restaurant, bar, and eco-store in the historic center — Calle Duarte #40, corner of Calle Imbert, across from Biblioteca Pública Renovación and two corners from Calle de las Sombrillas. Same place as Casa 40: recycled-art rooms and a patio. TripAdvisor’s managed listing puts the kitchen from 11:30 AM to 11:00 PM, with breakfast from 9:00 AM Saturday and Sunday. Phone +1 849-291-1300 (also +1 809-434-0072) · casa40rd.com · Instagram @plaza40rd.",
    // Google place pin for Plaza 40 / Casa 40, Calle Duarte 40 esq. Imbert (next to Renovación).
    lat: 19.79782,
    lng: -70.69407,
    emoji: "🍽️",
    phone: "+18492911300",
    instagram: "plaza40rd",
    website: "https://www.casa40rd.com/",
  },
  {
    slug: "ultra-infinity-cabarete",
    name: "Ultra Infinity Restaurant & Bar",
    city: "Cabarete",
    description:
      "Beachfront restaurant and bar at Ultra Infinity Boutique Hotel on Calle Principal — open-air sea-view terrace daily 8 AM–11 PM, with sunset live music Wednesday to Friday.",
    lat: 19.75154,
    lng: -70.402987,
    emoji: "🌅",
    instagram: "ultrainfinitycabarete",
    website: "https://ultrainfinityhotel.com",
    phone: "+18094802698",
  },
  {
    slug: "kiandy-ranch-villa-isabela",
    name: "Kiandy Ranch",
    city: "Villa Isabela",
    description:
      "Pool ranch and recreation center in El Carril, Villa Isabela — west of Puerto Plata city, on the road toward Playa La Ensenada. Palapa pool, stone fountain, and a stage for billed nights. Daytime hours close around 5 PM; phone +1 809-915-1874. Concert nights use the flyer WhatsApp. Not the municipal park glorieta and not D’Ocean Bar.",
    // Google Maps place Kiandy Ranch — 19.8323319, -71.0686992 (Plus Code RWJJ+WG).
    lat: 19.8323319,
    lng: -71.0686992,
    emoji: "🏊",
    phone: "+18099151874",
    website:
      "https://www.google.com/maps/place/Kiandy+Ranch/@19.8323319,-71.0686992,17z",
    googleRating: 4.2,
    googleReviewCount: 185,
    googleRatingFetchedAt: "2026-12-11T17:10:00.000Z",
  },
  {
    slug: "five-star-liquor-store",
    name: "Five Star Liquor Store",
    city: "Veragua",
    description:
      "Liquor store and neighborhood nightclub at Cruce de Veragua on the Cabarete–Gaspar Hernández road (Distrito Municipal Veragua / Gaspar Hernández, Espaillat) — DJ nights, VIP seating, and bottle service. Places listing hours about 6:30 PM–4 AM. Confirm doors on Instagram @fivestarliquorstore · reservations +1 849-201-4422. Not Punto Frío Life Bar a short walk west on the same Veragua strip, and not a Sosúa El Batey club.",
    // Places pin for Five Star Liquor Store / FIVE LICOR STAR at Cruce de Veragua — 19.669352, -70.3687. Reverse-geocodes to Cabarete–Gaspar Hernández, Veragua. Distinct from Punto Frío 19.66984, -70.36949.
    lat: 19.669352,
    lng: -70.3687,
    emoji: "⭐",
    instagram: "fivestarliquorstore",
    phone: "+18492014422",
    website: "https://www.instagram.com/fivestarliquorstore/",
    googleRating: 4.4,
    googleReviewCount: 146,
    googleRatingFetchedAt: "2026-12-20T22:00:00.000Z",
  },
  {
    slug: "d-monchi-disco-bar",
    name: "D’ Monchi Disco Bar",
    city: "Puerto Plata",
    description:
      "Nightclub at Calle Pepillo Salcedo 37 in Don Gregorio, Maimón — DJ nights and a local dance floor on the Maimón road toward Puerto Plata. Google Maps lists daily hours 7:00 PM–2:00 AM (Christmas Friday hours may vary) and phone +1 829-848-4259. Confirm billed nights on Instagram @dmonchidiscobar. Not D’Monchi Liquor Store downtown in Puerto Plata city, and not Los Primos Disco Bar on Calle Principal in Maimón.",
    // Google Maps place D´Monchi Disco Bar — 19.8234634, -70.7767833 (Plus Code R6FF+97). Address Calle Pepillo Salcedo 37, Maimón. Reverse-geocodes to Calle Pepillo Salcedo, Maimón. Distinct from downtown D'Monchi Liquor Store ~19.7845,-70.6813.
    lat: 19.8234634,
    lng: -70.7767833,
    emoji: "🪩",
    instagram: "dmonchidiscobar",
    phone: "+18298484259",
    website: "https://www.instagram.com/dmonchidiscobar/",
    googleRating: 5.0,
    googleReviewCount: 2,
    googleRatingFetchedAt: "2026-12-20T23:20:00.000Z",
  },
  {
    slug: "kibayo-cabarete",
    name: "Kibayo Cabarete",
    city: "Cabarete",
    description:
      "Boutique nature stay and group venue on the El Chocó lagoon at Tropical Goleta, Cabarete — eight rooms, an open thatched pavilion, and billed nights such as TIDES. About a 10-minute walk from Kite Beach and 10 minutes by car from Cabarete town. Google Maps lists phone +1 829-972-6343. Confirm public nights on Instagram @kibayocabarete · kibayo.com.",
    // Google Maps place Kibayo Cabarete — 19.7616272, -70.4280454 (Plus Code QH6C+MQ). Address Tropical Goleta SN, Cabarete 57000. Not a Calle Principal strip bar.
    lat: 19.7616272,
    lng: -70.4280454,
    emoji: "🌴",
    instagram: "kibayocabarete",
    phone: "+18299726343",
    website: "https://www.kibayo.com/",
    googleRating: 4.9,
    googleReviewCount: 230,
    googleRatingFetchedAt: "2026-12-23T04:45:00.000Z",
  },
  {
    slug: "ashley-bar-and-lounge-luperon",
    name: "Ashley Bar and Lounge",
    city: "Luperón",
    description:
      "Corner bar and lounge on Av. 27 de Febrero directly across from Parque Central de Luperón — black-marble facade, cocktails, and late DJ nights in Luperón town, west of Puerto Plata city. Phone +1 809-571-8169; confirm doors and billed nights on Instagram @ashley_bar_and_lounge. Not a Puerto Plata city bar on Av. 27 de Febrero.",
    // Google Maps place Ashley Bar and Lounge — 19.892318, -70.961228 (Plus Code V2RQ+WGC, frente al Parque Central de Luperón, Av. 27 de Febrero, Luperón 57000).
    lat: 19.892318,
    lng: -70.961228,
    emoji: "🍸",
    instagram: "ashley_bar_and_lounge",
    phone: "+18095718169",
    website: "https://www.instagram.com/ashley_bar_and_lounge/",
    googleRating: 4.3,
    googleReviewCount: 31,
    googleRatingFetchedAt: "2026-12-27T13:10:00.000Z",
  },
  {
    slug: "brasero-brazilian-steakhouse",
    name: "Brasero Brazilian Steakhouse",
    city: "Playa Dorada",
    description:
      "Brazilian steakhouse at Green One, Playa Dorada Golf Club — a white veranda house with red shutters under the palms, serving picanha, grill plates and dinner nights with live acts. Reservations +1 829-775-2602 · Instagram @brasero.do.",
    // Live Google Maps place pin for Brasero Brazilian Steakhouse (checked 2026-12-28). Address text still shows former Q9C2+QWR Green One; current pin sits inland at the Playa Dorada golf / Green One complex, not the old beach-view room at 19.772025,-70.647697.
    lat: 19.7673844,
    lng: -70.642938,
    emoji: "🥩",
    instagram: "brasero.do",
    phone: "+18297752602",
    website: "https://instagram.com/brasero.do/",
    googleRating: 4.3,
    googleReviewCount: 89,
    googleRatingFetchedAt: "2026-12-28T22:50:00.000Z",
  },
  {
    slug: "teeva-golf-eatery-lounge",
    name: "Teeva Golf Eatery & Lounge",
    city: "Playa Dorada",
    description:
      "Golf-club eatery and lounge at the Playa Dorada Golf Club entrance — terrace over the course, lunch service, cocktails, and billed nights such as NEUTRO’s New Year’s Eve. Open daily 10:00 AM–10:00 PM · +1 849-570-3663 · Instagram @teevagolfeatery.",
    // Cloud / Maps pin used on the NEUTRO NYE listing (checked 2026-12-29).
    lat: 19.7678832,
    lng: -70.6425903,
    emoji: "⛳",
    instagram: "teevagolfeatery",
    phone: "+18495703663",
    website: "https://instagram.com/teevagolfeatery",
  },
  {
    slug: "bomba-texaco-imbert",
    name: "Bomba Texaco Imbert",
    city: "Imbert",
    description:
      "Texaco station and food-shop lot on the Navarrete–Puerto Plata highway in Imbert — fuel by day, beer and billed típico nights on the lot. Open 24 hours · +1 809-581-2998.",
    // Pin for Estación Texaco on the Navarrete road, red canopy (checked 2026-12-29).
    lat: 19.7583449,
    lng: -70.8339452,
    emoji: "⛽",
    phone: "+18095812998",
  },
  {
    slug: "crew-heaven-restaurant",
    name: "Crew Heaven Restaurant",
    city: "Puerto Plata",
    description:
      "Asian-Dominican restaurant in Puerto Plata’s Centro Histórico at Calle Padre Castellanos #4 (Google also lists C. Beller 50) — colonial porch with green shutters and white columns. Restaurant phone +1 809-561-3757 · Instagram @crewheavenpop.",
    // Google listing CREW HEAVEN RESTAURANT, C. Beller 50 — 19.797849, -70.692042. OSM reverse lands on Calle Padre Castellanos, matching the press address Padre Castellanos #4. Sibling “Crew Heaven” pin 19.797639,-70.691947 is ~25 m away and was not used.
    lat: 19.797849,
    lng: -70.692042,
    emoji: "⚓",
    instagram: "crewheavenpop",
    phone: "+18095613757",
    website: "https://www.instagram.com/crewheavenpop/",
    googleRating: 4.7,
    googleReviewCount: 45,
    googleRatingFetchedAt: "2027-01-01T01:00:00.000Z",
  },
];

/** Extra name fragments → seed slug (checked before fuzzy name includes). */
const VENUE_ALIASES: { pattern: RegExp; slug: string }[] = [
  {
    pattern: /casa\s*tuv[aàá]|restaurant\s*tuv[aàá]|tuv[aàá]\s*cabarete/i,
    slug: "casa-tuva-cabarete",
  },
  {
    pattern: /ced[aāă]ky\s*mall|cedakymall/i,
    slug: "cedaky-mall",
  },
  {
    pattern: /aqualia\s*kids|aqualiakids/i,
    slug: "aqualia-kids",
  },
  {
    pattern: /spot\s*land|spotland/i,
    slug: "spotland-puerto-plata",
  },
  {
    pattern: /malec[oó]n\s*empanadas|maleconempanadas/i,
    slug: "malecon-empanadas",
  },
  {
    pattern: /classic\s*cars?\s*(dominicana|rd|puerto\s*plata)?/i,
    slug: "classic-cars-dominicana",
  },
  {
    pattern:
      /trolley\s*(city\s*)?(tours?|pop)|trolley\s*pop\s*city|trolleycitytours|party\s*bus\s*(pop|trolley)/i,
    slug: "trolley-city-tours",
  },
  {
    pattern: /villa\s*ta[ií]na|hotelvillataina/i,
    slug: "hotel-villa-taina",
  },
  {
    pattern:
      /parque(\s+de(\s+b[eé]isbol)?)?\s+jos[eé]\s+brice[nñ]o|estadio(\s+de(\s+b[eé]isbol)?)?\s+jos[eé]\s+brice[nñ]o|jos[eé]\s+brice[nñ]o/i,
    slug: "parque-jose-briceno",
  },
  {
    pattern: /parque\s+las\s+flores|las\s+flores(\s+park|\s+el\s+batey)?/i,
    slug: "parque-las-flores-sosua",
  },
  {
    pattern:
      /casa\s*coco(\s*24\/?7)?|coco\s*24\/?7\s*(eatery|bar|restaurant)/i,
    slug: "casa-coco-sosua",
  },
  {
    pattern: /\bcoconuts\b/i,
    slug: "coconuts-playa-encuentro",
  },
  {
    pattern:
      /gregorio\s+luper[oó]n\s+(international\s+)?airport|aeropuerto(\s+internacional)?\s+(gregorio\s+)?luper[oó]n|puerto\s+plata\s+(international\s+)?airport/i,
    slug: "gregorio-luperon-airport",
  },
  {
    pattern:
      /ta[ií]no\s*bay|port\s*ta[ií]no|puerto\s*ta[ií]no\s*bay/i,
    slug: "taino-bay",
  },
  {
    pattern: /amber\s*cove|puerto\s*amber\s*cove/i,
    slug: "amber-cove",
  },
  {
    pattern: /parque\s+nacional\s+el\s+choc[oó]|choc[oó]\s+national\s+park|cuevas?\s+(del\s+)?choc[oó]|laguna\s+(el\s+)?choc[oó]|deep\s+caves?/i,
    slug: "parque-nacional-el-choco",
  },
  {
    pattern:
      /papirucho|finca\s*papirucho|r[ií]o\s*so[nñ]ador|sonador\s*river/i,
    slug: "finca-papirucho",
  },
  {
    pattern: /jamao(\s+al\s+norte)?|jamao\s*ecotours|yasica\s+river|r[ií]o\s+jamao/i,
    slug: "jamao-al-norte",
  },
  {
    pattern:
      /\baura(\s*beach\s*club(\s*experience)?)?\b|auracabarete/i,
    slug: "aura-beach-club-cabarete",
  },
  {
    pattern: /gypsy\s*bowls|gypsybowls/i,
    slug: "gypsy-bowls-cabarete",
  },
  {
    pattern:
      /international\s*school\s*(of\s*)?sos[uú]a|issosua|iss\s*sos[uú]a|issosuahurricanes/i,
    slug: "international-school-sosua",
  },
  {
    pattern:
      /waterfront(\s+playa\s+alicia)?|playa\s+alicia(\s+(restaurant|villas))?/i,
    slug: "waterfront-playa-alicia",
  },
  {
    pattern:
      /sunset\s*grill(\s+(at\s+)?velero)?|velero\s+sunset\s*grill|velero\s+beach\s*(resort|hotel)/i,
    slug: "sunset-grill-velero",
  },
  {
    pattern:
      /charco(\s+de)?\s+los\s+militares|militares(\s+tubagua)?|piscina\s+de\s+dios/i,
    slug: "charco-los-militares",
  },
  {
    pattern: /la\s+rejoya|rejoya(\s+(waterfall|canyon|river))?|rejolla/i,
    slug: "la-rejoya",
  },
  {
    pattern: /r[ií]o\s+martinico|martinico|r[ií]o\s+azul(\s+sos[uú]a)?|madre\s+vieja/i,
    slug: "rio-martinico",
  },
  {
    pattern:
      /faro(\s+de)?\s+puerto\s+plata|puerto\s+plata\s+lighthouse|lighthouse\s+(of\s+)?puerto\s+plata/i,
    slug: "faro-puerto-plata",
  },
  {
    pattern:
      /grecialand(ia)?|grecia\s*landia|residencia\s+grecia|residencial\s+grecialandia|pueblo\s+griego(\s+en\s+el\s+caribe)?/i,
    slug: "grecialandia",
  },
  {
    pattern:
      /water\s*works(\s+(sos[uú]a|waterpark|water\s*park))?|waterworks(\s+sos[uú]a)?/i,
    slug: "waterworks-sosua",
  },
  {
    pattern:
      /cuartel(\s+de)?\s+bomberos|cuerpo\s+de\s+bomberos|fire\s+(department|station|house)|bomberos(\s+(de|municipales))?\s+puerto\s+plata/i,
    slug: "cuartel-bomberos-puerto-plata",
  },
  {
    pattern: /27\s*charcos|damajagua/i,
    slug: "charcos-damajagua",
  },
  {
    pattern: /cayo\s*arena|cayo\s*para[ií]so/i,
    slug: "cayo-arena",
  },
  {
    pattern:
      /ocean\s*world(\s*(terrace|terraza|&?\s*casino))?|oceanworldterrace|terraza\s*ocean\s*world/i,
    slug: "ocean-world",
  },
  {
    pattern:
      /sos[uú]a\s*food\s*market|sosuafoodmarket/i,
    slug: "sosua-food-market",
  },
  {
    pattern: /victrola\s*037|la\s*victrola/i,
    slug: "victrola-037",
  },
  {
    pattern: /cigar\s*town(\s*pop)?/i,
    slug: "cigar-town-pop",
  },
  {
    pattern:
      /lokura'?s?\s*(pop|bar|caf[eé])|lokuras\s*pop|lokuraspop/i,
    slug: "lokuras-pop",
  },
  {
    pattern:
      /nova\s*(salud|bienestar)|centro\s*nova|novapuertoplata/i,
    slug: "nova-salud-bienestar",
  },
  {
    pattern:
      /c[aá]mara\s*(de\s*)?(comercio|producci[oó]n)|camarapuertoplata|sal[oó]n\s*(de\s*)?eventos\s*fernando\s*cueto/i,
    slug: "camara-comercio-puerto-plata",
  },
  {
    pattern:
      /[aá]mbar\s*lounge(\s*pop)?|ambarloungepop/i,
    slug: "ambar-lounge-pop",
  },
  {
    pattern: /pregame\s*roof|pregameroof/i,
    slug: "pregame-roof-puerto-plata",
  },
  {
    pattern: /\bnueve\b|nueve_rd|nueve\s*restaurante/i,
    slug: "nueve-puerto-plata",
  },
  {
    pattern:
      /grand\s*prix(\s*smart\s*shop)?|grandprixrd|edificio\s*grand\s*prix/i,
    slug: "grand-prix-puerto-plata",
  },
  {
    pattern: /the\s*hideout|hideout\s*(puerto\s*plata|pop)?/i,
    slug: "the-hideout-puerto-plata",
  },
  {
    pattern: /villa\s*coco\s*mar|villa\s*cocomar|villacocomar/i,
    slug: "villa-cocomar",
  },
  {
    pattern:
      /galer[ií]as?\s*p[aá]del(\s*club)?|galeriaspadelclub/i,
    slug: "galerias-padel-club",
  },
  {
    pattern:
      /chameleon(\s*sport(\s*bar)?)?|chameleonsportbar/i,
    slug: "chameleon-sport-bar",
  },
  {
    pattern:
      /el\s*mirador\s*de\s*finely|mirador\s*de\s*finely|finely\s*saludable|finelysaludable/i,
    slug: "el-mirador-de-finely",
  },
  {
    pattern: /luna\s*(lounge|disco)|lunaloungelcb/i,
    slug: "luna-lounge-lcb",
  },
  {
    pattern:
      /iv[aá]n\s*garc[ií]a|teatro\s*escuela\s*iv[aá]n|teatroivangarcia|igte/i,
    slug: "ivan-garcia-teatro-escuela",
  },
  {
    pattern: /ocean\s*winds|hotel\s*ocean\s*winds|amado['’]?s\s*restaurante/i,
    slug: "hotel-ocean-winds",
  },
  {
    pattern: /playa\s*costambar|costambar\s*beach/i,
    slug: "playa-costambar",
  },
  {
    pattern: /ocean\s*one(\s*cabarete)?/i,
    slug: "ocean-one-cabarete",
  },
  {
    pattern: /vip\s*beach\s*lifestyles|lifestyle\s*tropical\s*beach/i,
    slug: "vip-beach-lifestyles-resort",
  },
  {
    pattern: /gran\s*ventana(\s*beach)?(\s*resort)?|hotel\s*gran\s*ventana/i,
    slug: "gran-ventana-beach-resort",
  },
  {
    pattern:
      /cofre[sś][ií]\s*palm(\s*beach)?(\s*(&|and)?\s*spa)?(\s*resort)?/i,
    slug: "cofresi-palm-beach-spa",
  },
  {
    pattern: /latin\s*disco\s*club|disco\s*club(\s*brugal)?|latindiscoclubpp/i,
    slug: "disco-club-brugal",
  },
  {
    pattern:
      /luxury\s*club(\s*(puerto\s*plata|pop))?|luxury\.club\.puerto_plata|luxuryclub\.pop/i,
    slug: "luxury-club-puerto-plata",
  },
  {
    pattern:
      /xanad[uú](\s+(resort|hotel))?(\s*(&|and)?\s*residences)?(\s*(by\s*)?hodelpa)?|hotel\s+xanad[uú]|xanadu\s+playa\s+dorada/i,
    slug: "xanadu-resort-hodelpa",
  },
  {
    pattern:
      /jl\s*coaching(\s*center)?|jl_coachingcenter_pop/i,
    slug: "jl-coaching-center-puerto-plata",
  },
  {
    pattern:
      /los\s*mangos(\s*(golf|country|club|costambar))?|club\s*de\s*golf\s*los\s*mangos|costambar[\s-]*los[\s-]*mangos|aquagym(\s*(costambar|rd))?|aqua\s*gym(\s*costambar)?/i,
    slug: "los-mangos-costambar",
  },
  {
    pattern:
      /tiki\s*bar(\s*cabarete)?|cabarete\s*tiki(\s*bar)?|tikibarcabarete/i,
    slug: "tiki-bar-cabarete",
  },
  {
    pattern:
      /sociedad\s*cultural\s*renovaci[oó]n|biblioteca\s*renovaci[oó]n|sal[oó]n\s*(dr\.?\s*)?osvaldo\s*brugal|screnovacion/i,
    slug: "sociedad-cultural-renovacion",
  },
  {
    pattern:
      /toscana\s*(nightclub|bar|lounge)|toscana_nightclub|toscana_bar_and_lounge/i,
    slug: "toscana-nightclub",
  },
  {
    pattern:
      /goddess(\s*(la\s*)?diosa)?(\s*beach\s*club)?|goddess\.cabarete|la\s*diosa\s*(cabarete|beach)?/i,
    slug: "goddess-la-diosa-cabarete",
  },
  {
    pattern:
      /casa\s*de\s*arte(\s*de)?\s*sos[uú]a|casadeartedesosua/i,
    slug: "casa-de-arte-sosua",
  },
  {
    pattern:
      /castillo\s*mundo\s*king|mundo\s*king(\s*art)?(\s*museum)?|castillomundoking/i,
    slug: "castillo-mundo-king",
  },
  {
    pattern:
      /parque\s*municipal\s*(de\s*)?villa\s*isabela|municipal\s*villa\s*isabela\s*park|villa\s*isabela\s*park/i,
    slug: "parque-municipal-villa-isabela",
  },
  {
    pattern:
      /d['’]?\s*ocean\s*bar|docean\s*bar|d_oceanbar/i,
    slug: "docean-bar-villa-isabela",
  },
  {
    pattern:
      /steven\s*(caf[eé]|restaurant(\s*&\s*bar)?|by\s*(the\s*)?rituales)|steven\s*by\s*rituales|rituales\s*steven/i,
    slug: "steven-cafe-sosua",
  },
  {
    pattern: /twenty\s*disco(\s*(&|and)?\s*lounge)?|twenty_disco_lounge/i,
    slug: "twenty-disco-lounge",
  },
  {
    pattern:
      /los\s*primos\s*disco(\s*bar)?|losprimosdiscobar_?|primos\s*disco\s*bar\s*maim[oó]n/i,
    slug: "los-primos-disco-bar-maimon",
  },
  {
    pattern:
      /evolution\s*disco(\s*club)?(\s*146)?|evolution_disco_club146|antigua\s*villana|la\s*villana(\s*disco)?|villanas\s*disco/i,
    slug: "evolution-disco-club-san-marcos",
  },
  {
    pattern:
      /los\s*guaos(\s*veragua)?|guaos\s*veragua|paraje\s*los\s*guaos|alto\s*grande\s*veragua/i,
    slug: "los-guaos-veragua",
  },
  {
    pattern:
      /punto\s*fr[ií]o(\s*life)?(\s*bar)?|puntofrio_?lifebar|la\s*kalle\s*punto\s*fr[ií]o/i,
    slug: "punto-frio-life-bar",
  },
  {
    pattern:
      /the\s*grounds(\s*(caf[eé]|coffee(\s*&\s*community)?))?|groundsdr|the\.grounds\.dr/i,
    slug: "the-grounds-cafe",
  },
  {
    pattern:
      /parque\s*de\s*la\s*libertad|libertad\s*park/i,
    slug: "parque-de-la-libertad",
  },
  {
    pattern:
      /serie\s*121|serrie\s*121|serie\s*121\s*liquor|serrie\s*121\s*liquor/i,
    slug: "serie-121-villa-isabela",
  },
  {
    // Must win over fuzzy “037” fragments before Victrola 037 Arte Café.
    pattern:
      /037\s*bar(\s*restaurante?)?|037barrestaurant|cero\s*treinta\s*y\s*siete\s*bar/i,
    slug: "037-bar-restaurant",
  },
  {
    pattern:
      /k[-\s]?lo[-\s]?k(\s*smoke)?(\s*bar)?|kloksmokebar|klok\s*smoke/i,
    slug: "klok-smoke-bar",
  },
  {
    pattern:
      /federaci[oó]n\s*de\s*ganaderos(\s*de\s*la)?\s*regi[oó]n\s*norte|explanada\s*(de\s*la\s*)?cooperativa.*ganaderos|asociaci[oó]n\s*de\s*ganaderos\s*de\s*montellano|agmontellano|villa\s*montellano.*ganaderos/i,
    slug: "federacion-ganaderos-norte-montellano",
  },
  {
    pattern: /mecla['’]?o\s*rooftop|meclao\s*rooftop/i,
    slug: "meclao-rooftop",
  },
  {
    pattern: /calle\s*(de\s*las\s*)?sombrillas|umbrella\s*street/i,
    slug: "calle-sombrillas",
  },
  {
    pattern:
      /puente\s*(la\s*)?guinea|puente\s*(de\s*)?(los\s*)?mameyes|the\s*bridge/i,
    slug: "puente-la-guinea",
  },
  {
    pattern:
      /kite\s*street(\s*pop)?|kitestreetpop|calle\s*(de\s*las\s*)?chichiguas/i,
    slug: "kite-street-pop",
  },
  {
    pattern:
      /anfiteatro(\s*(la\s*)?puntilla|\s*puerto\s*plata)?|(la\s*)?puntilla/i,
    slug: "anfiteatro-la-puntilla",
  },
  {
    pattern: /long\s*beach|playa\s*long\s*beach/i,
    slug: "long-beach-puerto-plata",
  },
  {
    pattern: /over\s*(beach\s*)?club|over_beach_club/i,
    slug: "over-beach-club",
  },
  {
    pattern: /kviar|grand\s*oasis\s*marien/i,
    slug: "kviar-costa-dorada",
  },
  {
    pattern: /iberostar(\s+waves)?\s+costa\s+dorada/i,
    slug: "iberostar-waves-costa-dorada",
  },
  {
    pattern: /playa\s*cofre[sś][ií]|cofre[sś][ií]\s*beach/i,
    slug: "playa-cofresi",
  },
  {
    pattern:
      /don\s*lim[oó]n|donlimon(\s*(bar\s*(and|&)\s*grill|cofresi|cofre[sś][ií]))?/i,
    slug: "don-limon-cofresi",
  },
  {
    pattern:
      /los\s*tres\s*cocos|tres\s*cocos(\s*(cofresi|cofre[sś][ií]|la\s*roka))?/i,
    slug: "los-tres-cocos-cofresi",
  },
  {
    pattern:
      /crazy\s*lobster|langosta\s*loca|crazy\s*labster/i,
    slug: "crazy-lobster-maimon",
  },
  {
    pattern:
      /leonel\s*pl[aá]cido|polideportivo(\s*(de\s*)?puerto\s*plata)?|atl[aá]ntico\s*f\.?\s*c/i,
    slug: "estadio-leonel-placido",
  },
  {
    pattern:
      /zona\s*acapella|acapella\s*club|ona\s*acapella/i,
    slug: "zona-acapella-club",
  },
  {
    pattern:
      /vinoteca(\s*wine\s*house)?|la\s*vinoteca|vinoteca\s*marien/i,
    slug: "vinoteca-wine-house",
  },
  {
    pattern: /desarrollo\s*fitness(\s*cabarete)?/i,
    slug: "desarrollo-fitness-cabarete",
  },
  {
    pattern:
      /cabarete\s*boxing\s*club|boxing\s*club\s*cabarete|khong\s*kwan/i,
    slug: "cabarete-boxing-club",
  },
  {
    pattern: /tasty\s*food\s*park/i,
    slug: "tasty-food-park-puerto-plata",
  },
  {
    pattern:
      /el\s*patio\s*de\s*frida|patio\s*de\s*frida|elpatiodefrida/i,
    slug: "el-patio-de-frida",
  },
  {
    pattern: /the\s*last\s*drink|last\s*drink/i,
    slug: "the-last-drink",
  },
  {
    pattern:
      /pop\s*cinemas|cinemas?\s*pop|playa\s*dorada\s*(mall|cinema|cine)/i,
    slug: "pop-cinemas-playa-dorada",
  },
  {
    pattern:
      /petit\s*fran[cç]ois|le\s*petit\s*francois/i,
    slug: "le-petit-francois",
  },
  {
    pattern:
      /green\s*jack|blue\s*jack\s*tar|blue\s*jacktar/i,
    slug: "blue-jacktar-playa-dorada",
  },
  {
    pattern:
      /hotel\s*emotions|emotions\s*(by\s*)?hodelpa|emotions\s*playa\s*dorada/i,
    slug: "hotel-emotions-playa-dorada",
  },
  { pattern: /^aguaj[ií]$|aguaji\s*(alta\s*cocina)?/i, slug: "aguaji-sosua" },
  { pattern: /^baia$|baia\s*lounge/i, slug: "baia-lounge-sosua" },
  { pattern: /bliss\s*cabarete|^bliss$/i, slug: "bliss-cabarete" },
  { pattern: /casa\s*balc[oó]n/i, slug: "casa-balcon-puerto-plata" },
  { pattern: /casa\s*caribe/i, slug: "casa-caribe-puerto-plata" },
  {
    pattern:
      /project\s*paradise|paradise\s*studio|casa\s*azul.*costa\s*azul|costa\s*azul\s*j\s*6/i,
    slug: "project-paradise-cabarete",
  },
  { pattern: /casita\s*azul/i, slug: "casita-azul-puerto-plata" },
  {
    pattern: /la\s*isabela\s*colonial|isabela\s*colonial/i,
    slug: "la-isabela-colonial-puerto-plata",
  },
  {
    pattern:
      /templo\s*(de\s*)?las?\s*am[eé]ricas|santuario\s*(de\s*)?jesucristo\s*evangelizador/i,
    slug: "templo-de-las-americas",
  },
  { pattern: /museo\s*jud[ií]o|jewish\s*museum|sosua\s*jewish/i, slug: "sosua-jewish-museum" },
  {
    pattern: /mike['’]?s?\s*finish\s*line|finish\s*line(\s*bar)?(\s*sosua)?/i,
    slug: "finish-line-sosua",
  },

  { pattern: /la\s*lola|lalola\s*beach/i, slug: "la-lola-malecon" },
  {
    pattern: /latin\s*wok\s*(plaza\s*(uno|1)|puerto\s*plata)|latinwok\s*(plaza|centro)|plaza\s*(uno|1).*latin\s*wok/i,
    slug: "latinwok-plaza-uno",
  },
  {
    pattern: /latin\s*wok|latinwok|latino\s*wok/i,
    slug: "latinwok-puerto-plata",
  },
  { pattern: /^mauros$/i, slug: "mauros-puerto-plata" },
  {
    pattern: /mi\s*bodeg[oó]n|bodeg[oó]n\s*cabarete/i,
    slug: "mi-bodegon-cabarete",
  },
  {
    pattern: /rancho\s*(la\s*)?catalina/i,
    slug: "rancho-catalina-puerto-plata",
  },
  {
    pattern: /passatore|ristorante\s*passatore/i,
    slug: "ristorante-passatore-playa-dorada",
  },
  {
    pattern: /playa\s*riviera|riviera\s*(restaurant|azul)/i,
    slug: "playa-riviera",
  },
  {
    pattern: /bollywood\s*bliss|junta\s*de\s*neveritas/i,
    slug: "bollywood-bliss-sosua",
  },
  {
    pattern:
      /aruma(\s*(auto\s*spa)?\s*lounge)?|arumalounge|nyc\s*drink|ny\s*drink/i,
    slug: "aruma-lounge-sosua",
  },
  {
    pattern: /novus(\s*beach)?(\s*restaurant)?/i,
    slug: "novus-beach-restaurant-cabarete",
  },
  {
    pattern: /caf[eé]\s*l[aá]ngos|langos(\s*(jazz|restaurant))?/i,
    slug: "cafe-langos-puerto-plata",
  },
  {
    pattern:
      /el\s*rinc[oó]n\s*del\s*caf[eé].*(sombrillas|san\s*felipe|umbrella)|rink[oó]n\s*caf[eé].*(sombrillas|umbrella)|rinc[oó]n\s*(del\s*)?caf[eé].*(sombrillas|umbrella)/i,
    slug: "el-rincon-del-cafe-sombrillas",
  },
  {
    pattern:
      /el\s*rinc[oó]n\s*del\s*caf[eé].*separaci[oó]n|rink[oó]n\s*caf[eé].*separaci[oó]n|rinc[oó]n\s*(del\s*)?caf[eé].*separaci[oó]n/i,
    slug: "el-rincon-del-cafe-separacion",
  },
  {
    // Default brand match → Umbrella Street shop (primary tourist pin).
    pattern:
      /el\s*rinc[oó]n\s*del\s*caf[eé]|rink[oó]n\s*caf[eé]|rinc[oó]n\s*caf[eé]\s*(&|and)?\s*chocolate/i,
    slug: "el-rincon-del-cafe-sombrillas",
  },
  {
    pattern: /leo'?s?\s*banana|leosbananabar/i,
    slug: "leos-banana-bar-sosua",
  },
  {
    pattern:
      /ed\s*sal[oó]n\s*de\s*eventos|edsalon|sal[oó]n\s*de\s*eventos\s*ed/i,
    slug: "ed-salon-de-eventos",
  },
  { pattern: /sambal[uú]/i, slug: "sambalu-puerto-plata" },
  { pattern: /^skina$/i, slug: "skina-puerto-plata" },
  {
    pattern: /sun\s*club\s*costa\s*norte|veuve\s*clicquot/i,
    slug: "sun-club-costa-norte-sosua",
  },
  {
    // Local/expat name for Sea Horse Ranch Tennis Club (pickleball / courts).
    pattern: /cabarete\s*sports?\s*club/i,
    slug: "sea-horse-ranch",
  },
  {
    // Oceanfront restaurant — distinct from Aura / Over / La Lola beach clubs.
    pattern:
      /the\s*beach\s*club(\s*(at\s*)?sea\s*horse(\s*ranch)?)?|beach\s*club\s*(at\s*)?sea\s*horse|thebeachclubshr/i,
    slug: "the-beach-club-sea-horse",
  },
  {
    pattern: /terramar\s*pickleball|sv\s*terramar/i,
    slug: "terramar-pickleball-club",
  },
  {
    pattern:
      /plaza\s+s[aá]nchez|parque\s+s[aá]nchez|imbert.*(mercedes|patronal)|mercedes.*imbert/i,
    slug: "plaza-sanchez-imbert",
  },
  {
    pattern:
      /plaza\s+(aida\s+y\s+)?juan\s+brugal|licor\s*lab|licorlab|cars_fans_pop/i,
    slug: "plaza-juan-brugal",
  },
  {
    pattern:
      /rinc[oó]n\s+caliente|guananico.*(san\s*miguel|patronal|t[ií]pico)|san\s*miguel.*guananico/i,
    slug: "rincon-caliente-guananico",
  },
  {
    pattern: /santa\s*fe\s*laguna|hotel\s*laguna\s*sov/i,
    slug: "laguna-sov",
  },
  {
    pattern:
      /laguna\s*sov|lagunasov|parque\s*acu[aá]tico\s*laguna|laguna\s*water\s*park/i,
    slug: "laguna-sov",
  },
  {
    pattern:
      /santa\s*fe(\s*(sov|club|sosua|beach(\s*club)?))?|santafeclub/i,
    slug: "santa-fe-sov",
  },
  {
    pattern:
      /restaurante?\s*mar[ií]a|club\s*house\s*mar[ií]a|casa\s*club\s*mar[ií]a/i,
    slug: "restaurant-maria-sov",
  },
  {
    pattern: /gym\s*sov|sov\s*gym|sosu[aá]\s*ocean\s*village\s*gym/i,
    slug: "gym-sov-sosua-ocean-village",
  },
  {
    pattern:
      /zen\s*fitness|cabarete\s*fitness(\s*camp)?|extreme\s*fitness(\s*camp)?|e?xtreme\s*hotels?\s*cabarete|zen\s*cabarete/i,
    slug: "zen-fitness-cabarete",
  },
  {
    pattern: /love\s*does|loco\s*amor|centro\s*para\s*mujeres/i,
    slug: "love-does-sosua",
  },
  {
    pattern:
      /el\s*cocotazo|cocotazo\s*caf[eé]|agualina\s*kitebeach/i,
    slug: "el-cocotazo-cafe",
  },
  {
    pattern:
      /flip\s*flops?(\s*sports?\s*bar)?|yellow\s*steps|the\s*yellow\s*steps/i,
    slug: "flip-flop-sports-bar-sosua",
  },
  {
    pattern: /drifter(\s*(cabarete|lounge|bar(\s*(and|&)\s*restaurant)?))?/i,
    slug: "drifter-cabarete",
  },
  {
    pattern: /la\s*quinta\s*rosa|laquintarosapop/i,
    slug: "la-quinta-rosa",
  },
  {
    pattern: /terraza\s*isla|terrazaisla|bomba\s*isla/i,
    slug: "terraza-isla-puerto-plata",
  },
  {
    pattern:
      /estudio\s*crea|plaza\s*(del\s*)?popular(\s*(de\s*)?cabarete)?/i,
    slug: "estudio-crea-cabarete",
  },
  {
    pattern:
      /ibiza\s*lounge(\s*(bar|restaurant|beach))?(\s*cabarete)?|ibiza\s*lounge\s*and\s*bar/i,
    slug: "ibiza-lounge-cabarete",
  },
  {
    pattern: /ya\s*habibi|yahabibi|ya\.habibirestaurant/i,
    slug: "ya-habibi-cabarete",
  },
  {
    pattern:
      /escuela\s*de\s*bellas\s*artes(\s*(de\s*)?puerto\s*plata)?|bellas\s*artes\s*puerto\s*plata|defaebellasartesrd/i,
    slug: "escuela-bellas-artes-puerto-plata",
  },
  {
    pattern:
      /green\s*one(\s*(sports?\s*bar|playa\s*dorada))?|greenoneplayadorada/i,
    slug: "green-one-sports-bar",
  },
  {
    pattern:
      /esd\s*european\s*school|european\s*school(\s*(dr|cabarete|bombita))?|europeanschooldr/i,
    slug: "esd-european-school-bombita",
  },
  {
    pattern:
      /mi\s*campito(\s*bar)?(\s*(&|y|and)?\s*piscina)?|micampitobar|sabores\s*del\s*alma/i,
    slug: "mi-campito-bar-piscina",
  },
  {
    pattern: /plaza\s*40|casa\s*40\b|plaza40rd|casa40rd/i,
    slug: "plaza-40",
  },
  {
    pattern:
      /alto['’]?s?\s*after\s*work|altos\s*after\s*work|altosafterwork/i,
    slug: "altos-afterwork-puerto-plata",
  },
  {
    pattern: /vaca\s*sagrada|vacasagradard/i,
    slug: "vaca-sagrada-puerto-plata",
  },
  {
    pattern: /el\s*kaoba|hotel\s*kaoba|kaoba\s*hotel/i,
    slug: "el-kaoba-cabarete",
  },
  {
    pattern: /kiandy\s*ranch|centro\s*recreativo\s*kiandy/i,
    slug: "kiandy-ranch-villa-isabela",
  },
  {
    pattern: /front\s*loop(\s*cabarete)?|frontloopcab/i,
    slug: "front-loop-cabarete",
  },
  {
    pattern: /five\s*star\s*liquor|fivestarliquorstore|five\s*licor\s*star/i,
    slug: "five-star-liquor-store",
  },
  {
    pattern: /d\s*['´’]?\s*monchi\s*disco|dmonchidiscobar/i,
    slug: "d-monchi-disco-bar",
  },
  {
    pattern: /kibayo(\s*cabarete)?|kibayocabarete/i,
    slug: "kibayo-cabarete",
  },
  {
    pattern: /ashley\s*bar(\s*(and|&)\s*lounge)?|ashley_bar_and_lounge|ashley\s*disco\s*bar/i,
    slug: "ashley-bar-and-lounge-luperon",
  },
  {
    pattern:
      /brasero(\s*(brazilian)?\s*steak\s*house)?|brasero\.do|brazilian\s*steak\s*house/i,
    slug: "brasero-brazilian-steakhouse",
  },
  {
    pattern: /teeva(\s*golf)?(\s*eatery)?(\s*(&|and)\s*lounge)?|teevagolfeatery/i,
    slug: "teeva-golf-eatery-lounge",
  },
  {
    pattern: /bomba\s*texaco(\s*imbert)?|texaco\s*imbert|estaci[oó]n\s*texaco.*imbert/i,
    slug: "bomba-texaco-imbert",
  },
  {
    pattern: /crew\s*heavens?|crewheaven(pop|restaurant)?/i,
    slug: "crew-heaven-restaurant",
  },
];

export function getSeedVenue(slug: string): Venue | undefined {
  return SEED_VENUES.find((v) => v.slug === slug);
}

export function matchVenueSlug(venueName?: string): string | undefined {
  if (!venueName) return undefined;
  const lower = venueName.toLowerCase().trim();
  if (!lower) return undefined;

  for (const alias of VENUE_ALIASES) {
    if (alias.pattern.test(lower)) return alias.slug;
  }

  // Prefer longer seed names first so "Parada Típica El Choco" wins over short fragments.
  const byNameLength = [...SEED_VENUES].sort(
    (a, b) => b.name.length - a.name.length,
  );
  for (const v of byNameLength) {
    const name = v.name.toLowerCase();
    const slugWords = v.slug.replace(/-/g, " ");
    if (lower.includes(name) || lower.includes(slugWords)) {
      return v.slug;
    }
  }
  return undefined;
}
