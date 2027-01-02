import { applyActiveEditorialClosure } from "./alerts";
import { localDateISO } from "./event-dates";
import type { LocalizedText } from "./localized-text";
import type { Event } from "./types";

type CuratedPatch = Partial<
  Omit<
    Event,
    | "localized"
    | "recurrence"
    | "recurrenceDay"
    | "recurrenceDays"
    | "isFree"
    | "admissionPrice"
    | "callForPricing"
    | "ticketUrl"
    | "venueSlug"
    | "address"
    | "lat"
    | "lng"
  >
> & {
  localized?: Partial<{
    title: LocalizedText;
    description: LocalizedText;
  }>;
  /** Set to null to remove the field from the merged event (e.g. clear recurrence). */
  recurrence?: Event["recurrence"] | null;
  recurrenceDay?: Event["recurrenceDay"] | null;
  recurrenceDays?: Event["recurrenceDays"] | null;
  isFree?: Event["isFree"] | null;
  admissionPrice?: Event["admissionPrice"] | null;
  callForPricing?: Event["callForPricing"] | null;
  ticketUrl?: Event["ticketUrl"] | null;
  venueSlug?: Event["venueSlug"] | null;
  address?: Event["address"] | null;
  lat?: Event["lat"] | null;
  lng?: Event["lng"] | null;
};

/** Stable id patches (preferred over title key). */
const CURATED_EVENT_BY_ID: Record<string, CuratedPatch> = {
  "el-parq-latin-friday": {
    title: "El Parq — Friday Latino · Ninafrika",
    venue: "Ninafrika Dance School at El Parq Foodpark",
    venueSlug: "ninafrika-dance-school-cabarete",
    phone: "+18498549692",
    lat: 19.7739371,
    lng: -70.4446512,
    sourceUrl: "https://ninafrikadance.com",
    description:
      "Friday Latino / Viernes Latino every Friday from December at Encuentro Food Park (El Parq), Cabarete — 8:00–11:00 PM with Ninafrika Dance School Cabarete. Dance salsa, bachata, merengue, and kizomba with the Ninafrika team; music by Ninafrika herself. Call or WhatsApp first to confirm: +1 849-854-9692. Web: ninafrikadance.com · Instagram @ninafrikadance / @ninafrika_kameroruskova. Open-air food-park social — not Ninafrika’s Tuesday/Thursday nights at Ojo.",
    localized: {
      title: {
        en: "El Parq — Friday Latino · Ninafrika",
        es: "El Parq — Viernes Latino · Ninafrika",
        fr: "El Parq — Friday Latino · Ninafrika",
      },
      description: {
        en: "Friday Latino / Viernes Latino every Friday from December at Encuentro Food Park (El Parq), Cabarete — 8:00–11:00 PM with Ninafrika Dance School Cabarete. Dance salsa, bachata, merengue, and kizomba with the Ninafrika team; music by Ninafrika herself. Call or WhatsApp first to confirm: +1 849-854-9692. Web: ninafrikadance.com · Instagram @ninafrikadance / @ninafrika_kameroruskova. Open-air food-park social — not Ninafrika’s Tuesday/Thursday nights at Ojo.",
        es: "Friday Latino / Viernes Latino todos los viernes a partir de diciembre en Encuentro Food Park (El Parq), Cabarete — 8:00–11:00 PM con Ninafrika Dance School Cabarete. Baila salsa, bachata, merengue y kizomba con el equipo Ninafrika; música por Ninafrika. Llama o WhatsApp primero para confirmar: +1 849-854-9692. Web: ninafrikadance.com · Instagram @ninafrikadance / @ninafrika_kameroruskova. Social al aire libre en el food park — no son las noches de martes/jueves de Ninafrika en Ojo.",
        fr: "Friday Latino / Viernes Latino tous les vendredis à partir de décembre à Encuentro Food Park (El Parq), Cabarete — 20 h–23 h avec Ninafrika Dance School Cabarete. Dansez salsa, bachata, merengue et kizomba avec l’équipe Ninafrika ; musique par Ninafrika. Appelez ou WhatsApp d’abord pour confirmer : +1 849-854-9692. Site : ninafrikadance.com · Instagram @ninafrikadance / @ninafrika_kameroruskova. Social en plein air au food park — pas les soirs mardi/jeudi de Ninafrika à Ojo.",
      },
    },
  },
  "el-carey-weekend-nightlife": {
    categories: ["food-drinks", "music"],
    isFree: true,
  },
  "el-carey-bohemian-wednesday": {
    isFree: true,
  },
  "el-carey-sabado-de-son": {
    isFree: true,
  },
  "tasty-food-park-karaoke-wednesday": {
    isFree: true,
    phone: "+18092042939",
    venueSlug: "tasty-food-park-puerto-plata",
  },
  "lokuras-pop-friday-karaoke": {
    callForPricing: true,
    venueSlug: "lokuras-pop",
    sourceUrl: "https://www.instagram.com/lokuraspop/",
  },
  "feel-the-boom-marianna-kite-street-2026-10-16": {
    isFree: false,
    admissionPrice: "RD$800",
    venueSlug: "kite-street-pop",
    sourceUrl: "https://www.instagram.com/kitestreetpop/",
  },
  "jennifer-nadal-pilates-anfiteatro-2026-10-24": {
    isFree: false,
    admissionPrice: "RD$800",
    venueSlug: "anfiteatro-la-puntilla",
    sourceUrl: "https://www.instagram.com/mannythetrainer/",
  },
  "jump-fit-rosa-beard-over-club-2026-10-31": {
    isFree: false,
    admissionPrice: "RD$2,500",
    phone: "+18296961910",
    venueSlug: "over-beach-club",
    sourceUrl: "https://www.instagram.com/mannythetrainer/",
  },
  "justin-santos-rancho-catalina-2026-10-25": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "chameleon-haunted-monarka-2026-10-25": {
    callForPricing: true,
    phone: "+18299942304",
  },
  "victrola-nba-2026-10-23": {
    callForPricing: true,
    venueSlug: "victrola-037",
    sourceUrl: "https://www.instagram.com/victrolart/",
  },
  "victrola-lidom-2026-10-24": {
    callForPricing: true,
    venueSlug: "victrola-037",
    sourceUrl: "https://www.instagram.com/victrolart/",
  },
  "victrola-sports-sunday-2026-10-25": {
    callForPricing: true,
    venueSlug: "victrola-037",
    sourceUrl: "https://www.instagram.com/victrolart/",
  },
  "allison-sade-aura-2026-10-22": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "rebeca-duque-aura-2026-10-29": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "tiki-bar-catamaran-party-2026-12-05": {
    isFree: false,
    admissionPrice: "US$100",
    venueSlug: "tiki-bar-cabarete",
    sourceUrl: "https://www.instagram.com/tikibarcabarete/",
  },
  "francesca-tiki-bar-cabarete-2026-11-06": {
    callForPricing: true,
    venueSlug: "tiki-bar-cabarete",
    sourceUrl: "https://www.instagram.com/tikibarcabarete/",
  },
  "twenty-disco-angel-demons-2026-10-24": {
    isFree: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "ambar-lounge-bandoleras-2026-10-23": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "ambar-lounge-bandoleras-2026-10-30": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "ambar-lounge-house-of-fear-2026-10-31": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "disco-club-gogo-dancers-2026-10-29": {
    callForPricing: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
    sourceUrl: "https://www.instagram.com/latindiscoclubpp/",
  },
  "tiki-bar-flowdance-2026-10-30": {
    callForPricing: true,
    venueSlug: "tiki-bar-cabarete",
    sourceUrl: "https://www.instagram.com/tikibarcabarete/",
  },
  "twenty-disco-caballitos-mao-2026-11-01": {
    callForPricing: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "la-chabola-tuesday-jam": {
    callForPricing: true,
    phone: "+18095435860",
    venueSlug: "la-chabola-cabarete",
    sourceUrl: "https://www.facebook.com/chabolacabaretee",
  },
  "spotland-laser-tag": {
    admissionPrice: "Kids RD$200 · adults free",
    venueSlug: "spotland-puerto-plata",
    sourceUrl: "https://www.instagram.com/spotlandrd/",
  },
  "kite-street-son-cubano-2026-10-25": {
    isFree: true,
    venueSlug: "kite-street-pop",
    sourceUrl: "https://www.instagram.com/kitestreetpop/",
  },
  "caribbean-surf-junior-puntilla-2026-11-14": {
    callForPricing: true,
    venueSlug: "anfiteatro-la-puntilla",
    sourceUrl: "https://www.instagram.com/caribbeansurfconnection/",
  },
  "caribbean-surf-junior-encuentro-2026-12-27": {
    callForPricing: true,
    venueSlug: "playa-encuentro",
    sourceUrl: "https://www.instagram.com/caribbeansurfconnection/",
  },
  "proyecto-x-el-calabozo-2026-10-31": {
    isFree: false,
    admissionPrice: "RD$1,500",
    phone: "+18096147745",
    sourceUrl: "https://www.instagram.com/proyecto_x_pop/",
    ticketUrl: "https://chat.whatsapp.com/JWibgYONhzF0JwtfIOyZWx",
  },
  "dj-monarka-halloween-noche-striper-2026-10-31": {
    isFree: true,
    sourceUrl: "https://www.instagram.com/di_monarka/",
  },
  "puente-la-guinea-daily": {
    isFree: true,
  },
  "cabarete-stand-up-vol-3-2026-11-21": {
    isFree: false,
    admissionPrice: "RD$1,200",
    ticketUrl: "https://cabaretestandup.com/",
    venueSlug: "hotel-villa-taina",
    sourceUrl: "https://cabaretestandup.com/",
  },
  "alejandro-pena-rancho-catalina-2026-11-01": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "playa-riviera-halloween-show-2026-10-31": {
    isFree: false,
    admissionPrice: "RD$250",
    phone: "+18297488999",
    venueSlug: "playa-riviera",
    sourceUrl: "https://www.instagram.com/playarivierabeach/",
  },
  "el-colibri-halloween-masquerade-2026-10-31": {
    callForPricing: true,
    phone: "+18099709433",
    venueSlug: "el-colibri-hotel",
    sourceUrl: "https://www.instagram.com/elcolibrihotel/",
  },
  "bollywood-bliss-junta-neveritas-halloween-2026-10-31": {
    callForPricing: true,
    phone: "+18094849257",
    venueSlug: "bollywood-bliss-sosua",
    sourceUrl: "https://www.instagram.com/bollywoodbliss.rd/",
  },
  "la-lola-rose-mateo-2026-11-08": {
    callForPricing: true,
    phone: "+18495175705",
    venueSlug: "la-lola-malecon",
    sourceUrl: "https://www.instagram.com/lalolabeachclub/",
  },
  "la-lola-weekend-vibes-2026-11-06": {
    callForPricing: true,
    phone: "+18495175705",
    venueSlug: "la-lola-malecon",
    sourceUrl: "https://www.instagram.com/lalolabeachclub/",
  },
  "luxury-club-halloween-night-2026-10-31": {
    callForPricing: true,
    phone: "+18498857986",
    venueSlug: "luxury-club-puerto-plata",
    sourceUrl: "https://www.instagram.com/luxury.club.puerto_plata/",
  },
  "disco-club-halloween-weekend-2026-10-31": {
    isFree: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
    sourceUrl: "https://www.instagram.com/latindiscoclubpp/",
  },
  "aruma-flotando-party-2026-11-08": {
    callForPricing: true,
    phone: "+18294053888",
    venueSlug: "aruma-lounge-sosua",
    sourceUrl: "https://www.instagram.com/arumalounge/",
  },
  "aruma-jueves-karaoke": {
    callForPricing: true,
    phone: "+18294053888",
    venueSlug: "aruma-lounge-sosua",
    sourceUrl: "https://www.instagram.com/arumalounge/",
  },
  "geek-fest-pasarela-cosplay-navidad-2026-12-13": {
    callForPricing: true,
    phone: "+18097080960",
    venueSlug: "ed-salon-de-eventos",
    sourceUrl: "https://www.instagram.com/geek_fest_rd/",
  },
  "voramar-bbq-night-jac-2026-11-06": {
    callForPricing: true,
    phone: "+18295126695",
    venueSlug: "hotel-voramar-sosua",
    sourceUrl: "https://www.hotelvoramar-sosua.com/en",
  },
  "aleva-color-vibe-la-lola-2026-12-20": {
    callForPricing: true,
    venueSlug: "la-lola-malecon",
    sourceUrl: "https://www.instagram.com/alevaexperiences/",
  },
  "masters-surf-reunion-opening-natura-2026-11-06": {
    callForPricing: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
    sourceUrl: "https://www.instagram.com/masterssurfreunionrd/",
  },
  "groundzero-viral-sosua-birthday-2026-11-01": {
    isFree: false,
    admissionPrice: "RD$200",
    phone: "+18298045200",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/groundzero_disco/",
  },
  "groundzero-gala-night-love-love-2026-11-29": {
    isFree: false,
    admissionPrice: "RD$1,200",
    phone: "+18295230252",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/groundzero_disco/",
  },
  "hecho-aqui-cabarete-2026-11-21": {
    isFree: true,
    venueSlug: "estudio-crea-cabarete",
  },
  "voyvoy-saturday-session-2026-11-21": {
    isFree: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
    sourceUrl: "https://www.instagram.com/voyvoybar/",
  },
  "aura-gatsby-by-the-sea-nye-2026-12-31": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "punto-frio-reapertura-gta-monarka-2026-11-21": {
    callForPricing: true,
    phone: "+18099825850",
    venueSlug: "punto-frio-life-bar",
    sourceUrl: "https://www.instagram.com/puntofrio_lifebar/",
  },
  "grand-prix-caballitos-2026-11-20": {
    callForPricing: true,
    phone: "+18097534553",
    venueSlug: "grand-prix-puerto-plata",
    sourceUrl: "https://www.instagram.com/grandprixrd/",
  },
  "trillo-la-guaita-long-beach-2026-09-24": {
    isFree: true,
    venueSlug: "long-beach-puerto-plata",
    sourceUrl: "https://www.instagram.com/ptoptakorreamil/",
  },
  "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17": {
    callForPricing: true,
    venueSlug: "cigar-town-pop",
    sourceUrl: "https://www.instagram.com/cigartownpop/",
  },
  "ernesto-betances-rancho-catalina-2026-09-13": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
  },
  "duo-maryem-rancho-catalina-2026-09-20": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
  },
  "el-cuarteto-del-swing-zona-acapella-2026-09-13": {
    isFree: true,
    phone: "+18297260344",
    venueSlug: "zona-acapella-club",
  },
  "los-caballitos-zona-acapella-2026-09-20": {
    isFree: true,
    phone: "+18297260344",
    venueSlug: "zona-acapella-club",
  },
  "banda-modelo-vinoteca-2026-09-26": {
    isFree: true,
    venueSlug: "vinoteca-wine-house",
    sourceUrl: "https://www.instagram.com/vinotecamarienpp/",
  },
  "cabarete-run-festival-5k-2026-11-08": {
    isFree: false,
    admissionPrice: "RD$1,700",
    phone: "+18492814137",
    venueSlug: "desarrollo-fitness-cabarete",
    ticketUrl: "https://www.smartticket.com.do/show-event?idEvent=344",
    sourceUrl: "https://www.instagram.com/desarrollo_fitness_cabarete/",
    address: "Callejón de la Loma baseball playground, Cabarete",
    description:
      "Inaugural Cabarete Run Festival 5K presented by Desarrollo Fitness — Sunday 8 November 2026 from 6:00 AM, start at the Callejón de la Loma baseball playground, Cabarete. First-edition beach 5K; kit includes official T-shirt, collectible metal medal, and bib. Registration via Smart Ticket (listed RD$1,700) or WhatsApp +1 849-281-4137 / +1 809-769-6199 · Instagram @desarrollo_fitness_cabarete. Organizer posts still cite RD$1,500 and an Oct 26 close — confirm live availability on Smart Ticket before race week.",
    localized: {
      description: {
        en: "Inaugural Cabarete Run Festival 5K presented by Desarrollo Fitness — Sunday 8 November 2026 from 6:00 AM, start at the Callejón de la Loma baseball playground, Cabarete. First-edition beach 5K; kit includes official T-shirt, collectible metal medal, and bib. Registration via Smart Ticket (listed RD$1,700) or WhatsApp +1 849-281-4137 / +1 809-769-6199 · Instagram @desarrollo_fitness_cabarete. Organizer posts still cite RD$1,500 and an Oct 26 close — confirm live availability on Smart Ticket before race week.",
        es: "Cabarete Run Festival 5K inaugural presentado por Desarrollo Fitness — domingo 8 de noviembre 2026 desde las 6:00 AM, salida en el playground de softbol del Callejón de la Loma, Cabarete. Primera edición 5K de playa; el kit incluye camiseta oficial, medalla metálica coleccionable y dorsal. Inscripción vía Smart Ticket (RD$1,700 en cartelera) o WhatsApp +1 849-281-4137 / +1 809-769-6199 · Instagram @desarrollo_fitness_cabarete. Posts del organizador aún citan RD$1,500 y cierre 26 de octubre — confirma disponibilidad en vivo en Smart Ticket antes de la semana de carrera.",
        fr: "Cabarete Run Festival 5K inaugural présenté par Desarrollo Fitness — dimanche 8 novembre 2026 dès 6 h, départ au playground de baseball du Callejón de la Loma, Cabarete. Première édition 5K plage ; le kit inclut T-shirt officiel, médaille métallique collection et dossard. Inscription via Smart Ticket (RD$1,700 à l’affiche) ou WhatsApp +1 849-281-4137 / +1 809-769-6199 · Instagram @desarrollo_fitness_cabarete. Les posts orga citent encore RD$1,500 et clôture 26 oct. — confirmez la dispo live sur Smart Ticket avant la semaine de course.",
      },
    },
  },
  "sosua-neon-partyrun-2026-10-24": {
    isFree: false,
    admissionPrice: "RD$2,000",
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "sosua-neon-party-dj-marlon-2026-10-24": {
    callForPricing: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "hard-rock-casa-mickey-2026-09-26": {
    callForPricing: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "hard-rock-magica-navidad-2026-12-19": {
    callForPricing: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
    sourceUrl: "https://www.instagram.com/produccionesgiank/",
  },
  "hard-rock-karaoke-wednesday": {
    isFree: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "iss-pta-parents-night-out-2026-09-17": {
    callForPricing: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "hard-rock-banditalia-2026-10-17": {
    isFree: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
    sourceUrl: "https://www.instagram.com/hardrockcafepuertoplata/",
  },
  "hard-rock-catrinas-halloween-2026-10-31": {
    isFree: false,
    admissionPrice: "RD$1,000",
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "iss-international-day-2026-10-17": {
    isFree: false,
    admissionPrice: "RD$900",
    phone: "+18095713271",
    venueSlug: "international-school-sosua",
    sourceUrl: "https://www.instagram.com/iss.pta/",
  },
  "hard-rock-baseball-game-day-2026-10-11": {
    callForPricing: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
    sourceUrl: "https://www.instagram.com/hardrockcafepuertoplata/",
  },
  "coconuts-halloween-costume-contest-2026-10-31": {
    callForPricing: true,
    phone: "+18095710223",
    venueSlug: "coconuts-playa-encuentro",
    sourceUrl: "https://coconutsrestaurant.ola.click/products",
  },
  "hard-rock-the-king-mj-2026-09-19": {
    isFree: false,
    admissionPrice: "RD$1,300",
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "geek-fest-rd-2026-09-20": {
    callForPricing: true,
    venueSlug: "estadio-leonel-placido",
  },
  "natura-market-moto-2026-09-19": {
    isFree: true,
    phone: "+18492147010",
    venueSlug: "playa-encuentro",
  },
  "latinwok-ramen-party-2026-09-17": {
    isFree: true,
    phone: "+18092612020",
    venueSlug: "latinwok-plaza-uno",
  },
  "nonas-grill-kitchen-daily": {
    categories: [],
  },
  "flip-flop-monday-happy-hour": {
    title: "Flip Flop Happy Hour",
    time: "Mon all day; Tue–Fri 2:00 PM – 5:00 PM; Sat–Sun 1:00 PM – 3:30 PM",
    recurrence: "weekly",
    recurrenceDay: null,
    recurrenceDays: [0, 1, 2, 3, 4, 5, 6],
    description:
      "Happy hour at Flip Flop Sports Bar by the Sosúa Beach yellow steps — all day Monday, 2:00–5:00 PM Tuesday–Friday, and 1:00–3:30 PM Saturday–Sunday. Local drinks, sports on five TVs. Open daily 8:00 AM–10:00 PM; WhatsApp +1 829-817-8147.",
    localized: {
      title: {
        en: "Flip Flop Happy Hour",
        es: "Happy hour en Flip Flop",
        fr: "Happy hour au Flip Flop",
      },
      description: {
        en: "Happy hour at Flip Flop Sports Bar by the Sosúa Beach yellow steps — all day Monday, 2:00–5:00 PM Tuesday–Friday, and 1:00–3:30 PM Saturday–Sunday. Local drinks, sports on five TVs. Open daily 8:00 AM–10:00 PM; WhatsApp +1 829-817-8147.",
        es: "Happy hour en Flip Flop Sports Bar junto a las gradas amarillas de Playa Sosúa — todo el lunes, 2:00–5:00 PM martes a viernes, y 1:00–3:30 PM sábado y domingo. Tragos locales y deporte en cinco pantallas. Abre diario 8:00 AM–10:00 PM; WhatsApp +1 829-817-8147.",
        fr: "Happy hour au Flip Flop Sports Bar près des marches jaunes de Playa Sosúa — toute la journée le lundi, 14 h–17 h mardi à vendredi, et 13 h–15 h 30 samedi et dimanche. Verres locaux et sport sur cinq écrans. Ouvert tous les jours 8 h–22 h ; WhatsApp +1 829-817-8147.",
      },
    },
  },
  "los-event-trilogy-2026-09-03": {
    title: "LOS Last of Summer — Labor Day Getaway",
    date: "2026-09-03",
    endDate: "2026-09-07",
    time: "See schedule",
    venue: "VIP Beach Lifestyles Resort and Spa",
    venueSlug: "vip-beach-lifestyles-resort",
    address: "Cofresí Beach #1, Puerto Plata 57000",
    location: "Puerto Plata",
    lat: 19.8184013,
    lng: -70.7283993,
    isFree: false,
    callForPricing: null,
    admissionPrice: "from US$875",
    sourceUrl: "https://www.trilogylosevent.com/",
    ticketUrl:
      "https://www.trilogylosevent.com/event-details/los-getaway-2026-puerto-plata-dominican-republic",
    description:
      "Trilogy and Friends present LOS (Last of Summer) — a 5-day, 4-night all-inclusive Labor Day getaway at VIP Beach Lifestyles / Lifestyle Holidays in Cofresí (Sep 3–7). Welcome party, game night, beach workouts, pool and day parties, 80s vs 90s house party, all-white party, and Sunday comedy. Packages from US$875/person include the room and party pass (US$250 deposit); already on the coast? Party pass US$200. Book at trilogylosevent.com; complimentary POP airport transfer.",
    localized: {
      title: {
        en: "LOS Last of Summer — Labor Day Getaway",
        es: "LOS Last of Summer — Getaway de Labor Day",
        fr: "LOS Last of Summer — séjour Labor Day",
      },
      description: {
        en: "Trilogy and Friends present LOS (Last of Summer) — a 5-day, 4-night all-inclusive Labor Day getaway at VIP Beach Lifestyles / Lifestyle Holidays in Cofresí (Sep 3–7). Welcome party, game night, beach workouts, pool and day parties, 80s vs 90s house party, all-white party, and Sunday comedy. Packages from US$875/person include the room and party pass (US$250 deposit); already on the coast? Party pass US$200. Book at trilogylosevent.com; complimentary POP airport transfer.",
        es: "Trilogy and Friends presentan LOS (Last of Summer) — getaway todo incluido de 5 días y 4 noches por Labor Day en VIP Beach Lifestyles / Lifestyle Holidays en Cofresí (3–7 sep). Fiesta de bienvenida, game night, entrenos en la playa, pool y day parties, house party 80s vs 90s, all-white party y comedia el domingo. Paquetes desde US$875/persona con habitación y party pass (depósito US$250); ¿ya estás en la costa? Party pass US$200. Reserva en trilogylosevent.com; traslado POP de cortesía.",
        fr: "Trilogy and Friends présentent LOS (Last of Summer) — séjour tout compris de 5 jours et 4 nuits pour le Labor Day au VIP Beach Lifestyles / Lifestyle Holidays à Cofresí (3–7 sept.). Soirée d'accueil, game night, séances plage, pool et day parties, house party 80s vs 90s, all-white party et comedy le dimanche. Forfaits dès 875 $ US/personne (chambre + party pass, acompte 250 $ US) ; déjà sur la côte ? Party pass 200 $ US. Réservation sur trilogylosevent.com ; transfert POP offert.",
      },
    },
  },
  "aventurate-rd-2026": {
    date: "2026-09-01",
    endDate: "2026-09-03",
    time: "9:00 AM – 5:00 PM",
    venue: "Hotel Marien",
    address: "Hotel Marien, Puerto Plata",
    location: "Puerto Plata",
    lat: 19.7765,
    lng: -70.6585,
    phone: "+18093025910",
    ticketUrl: "https://feriaaventuraterd.com/registro",
    sourceUrl: "https://feriaaventuraterd.com/",
    categories: ["business"],
    description:
      "Dominican adventure-tourism trade fair at Hotel Marien, Puerto Plata — Sep 1–3, 2026. Three days of regional showcases, B2B rounds, forums, and networking for exhibitors and industry professionals (100+ exhibitors, 5,000+ expected visitors). Professional access; register at feriaaventuraterd.com.",
    localized: {
      description: {
        en: "Dominican adventure-tourism trade fair at Hotel Marien, Puerto Plata — Sep 1–3, 2026. Three days of regional showcases, B2B rounds, forums, and networking for exhibitors and industry professionals (100+ exhibitors, 5,000+ expected visitors). Professional access; register at feriaaventuraterd.com.",
        es: "Feria de turismo de aventura de la República Dominicana en el Hotel Marien, Puerto Plata — 1–3 sep. 2026. Tres días de salas regionales, rondas B2B, foros y networking para expositores y profesionales (100+ expositores, 5.000+ visitantes esperados). Acceso profesional; inscripción en feriaaventuraterd.com.",
        fr: "Salon professionnel du tourisme d'aventure de la République dominicaine à l'Hôtel Marien, Puerto Plata — 1–3 sept. 2026. Trois jours de vitrines régionales, rondes B2B, forums et networking pour exposants et professionnels (100+ exposants, 5 000+ visiteurs attendus). Accès professionnel ; inscription sur feriaaventuraterd.com.",
      },
    },
  },
  "lil-naay-2026-07-17": {
    isFree: false,
    admissionPrice: "RD$700",
    ticketUrl: "https://todotickets.do/events/lil-naay",
    sourceUrl: "https://todotickets.do/events/lil-naay",
    time: "8:00 PM – 11:00 PM",
    venue: "Latin Disco Club",
    venueSlug: "disco-club-brugal",
    address: "Depósitos de Brugal, Calle Duarte",
    location: "Puerto Plata",
    description:
      "Dominican urban star Lil Naay live at Latin Disco Club (Depósitos de Brugal, Calle Duarte) — Friday Jul 17, 8–11 PM. Pre-sale RD$700 on todotickets.do (service included); electronic QR entry at the door.",
    localized: {
      description: {
        en: "Dominican urban star Lil Naay live at Latin Disco Club (Depósitos de Brugal, Calle Duarte) — Friday Jul 17, 8–11 PM. Pre-sale RD$700 on todotickets.do (service included); electronic QR entry at the door.",
        es: "El artista urbano dominicano Lil Naay en vivo en Latin Disco Club (Depósitos de Brugal, Calle Duarte) — viernes 17 jul., 8–11 PM. Preventa RD$700 en todotickets.do (cargo por servicio incluido); ingreso con código QR electrónico.",
        fr: "La star urbaine dominicaine Lil Naay en live au Latin Disco Club (Depósitos de Brugal, Calle Duarte) — vendredi 17 juil., 20 h–23 h. Prévente RD$700 sur todotickets.do (frais de service inclus) ; entrée par billet QR électronique.",
      },
    },
  },
  "puerto-plata-carnaval-2026": {
    date: "2026-02-01",
    endDate: "2026-03-01",
    recurrence: null,
    recurrenceDay: null,
  },
  "feria-artesanal-verano-2026": {
    venue: "Plaza Independencia (Parque Central)",
    venueSlug: "plaza-independencia",
    address: "Calle San Felipe, Puerto Plata",
    location: "Puerto Plata",
    isFree: true,
  },
  "imbert-mercedes-patronales-2026": {
    venue: "Plaza Sánchez, Imbert",
    venueSlug: "plaza-sanchez-imbert",
    address: "Calle Sánchez, Imbert",
    location: "Puerto Plata",
    isFree: true,
    lat: 19.75371,
    lng: -70.82906,
  },
  "guananico-san-miguel-patronales-2026": {
    venue: "Rincón Caliente, Guananico",
    venueSlug: "rincon-caliente-guananico",
    address: "Rincón Caliente, Guananico",
    location: "Puerto Plata",
    isFree: true,
    lat: 19.7166,
    lng: -70.9236,
    // Firestore still has endDate 2026-09-29; force past so home rails drop it.
    endDate: "2026-09-28",
    trending: false,
  },
  "cabarete-classic-2026": {
    // Geocoders tag Cabarete under Sosúa municipality — keep zone unambiguous.
    location: "Cabarete",
    venueSlug: "kite-beach",
    address: "Residencial Mañanero, Cabarete",
    isFree: true,
    // Replace legacy midnight all-day placeholder (daytime racing + evening music).
    time: "9:00 AM – 11:00 PM",
  },
  "puerto-plata-golf-classic-2026": {
    venueSlug: "playa-dorada-golf",
    admissionPrice: "US$210",
    phone: "+18093204262",
    sourceUrl: "https://playadoradagolf.com/en/event/puerto-plata-golf-classic/",
    isFree: false,
  },
  "cac-games-surf-playa-encuentro-2026": {
    venueSlug: "playa-encuentro",
    isFree: true,
    phone: "+18298934214",
  },
  "masters-surf-reunion-10-2026": {
    venueSlug: "coconuts-playa-encuentro",
    callForPricing: true,
    phone: "+18095710223",
  },
  "puerto-plata-beach-soccer-2026": {
    venueSlug: "playa-los-charamicos",
    isFree: true,
    phone: "+18095866125",
  },
  "museo-ambar-weekdays": {
    isFree: false,
    admissionPrice: "RD$250",
  },
  "museo-ambar-saturday": {
    isFree: false,
    admissionPrice: "RD$250",
  },
  "sosua-jewish-museum-hours": {
    isFree: false,
    admissionPrice: "RD$100",
  },
  "castillo-mundo-king-daily": {
    isFree: false,
    admissionPrice: "RD$300",
  },
  "fortaleza-san-felipe-daily": {
    isFree: false,
    admissionPrice: "RD$100",
  },
  "templo-de-las-americas-daily": {
    isFree: false,
    admissionPrice: "RD$120",
  },
  "taino-bay-village-daily": {
    isFree: true,
  },
  "amber-cove-village-daily": {
    isFree: true,
  },
  "gregorio-luperon-museum": {
    isFree: false,
    admissionPrice: "RD$50",
  },
  "la-confluencia-museum-daily": {
    isFree: false,
    admissionPrice: "RD$200",
  },
  "rum-legacy-museum-daily": {
    isFree: true,
  },
  "macorix-house-of-rum": {
    isFree: false,
    admissionPrice: "US$8",
  },
  "zona-acapella-club-closed": {
    isFree: true,
    temporarilyClosed: true,
    phone: "+18297260344",
  },
  "teleferico-puerto-plata-daily": {
    isFree: null,
    admissionPrice: null,
    temporarilyClosed: true,
    sourceUrl:
      "https://www.arecoa.com/destinos/2026/08/20/teleferico-de-puerto-plata-sera-reconstruido-por-consorcio-doma-en-18-a-20-meses/",
    description:
      "Caribbean cable car to Pico Isabel de Torres — Christ statue and botanical gardens. Closed since June 2024; Consorcio Doma (Doppelmayr, Bartholet, and Grupo Malespín) won the rebuild bid in August 2026 with an 18–20 month construction window. Reopening is expected around 2028 — the gondola is not operating.",
    localized: {
      description: {
        en: "Caribbean cable car to Pico Isabel de Torres — Christ statue and botanical gardens. Closed since June 2024; Consorcio Doma (Doppelmayr, Bartholet, and Grupo Malespín) won the rebuild bid in August 2026 with an 18–20 month construction window. Reopening is expected around 2028 — the gondola is not operating.",
        es: "Único teleférico del Caribe al pico Isabel de Torres — estatua del Cristo y jardín botánico. Cerrado desde junio 2024; el Consorcio Doma (Doppelmayr, Bartholet y Grupo Malespín) ganó la licitación de reconstrucción en agosto 2026, con 18–20 meses de obra. La reapertura se espera hacia 2028 — el teleférico no está operando.",
        fr: "Téléphérique vers le pic Isabel de Torres — statue du Christ et jardins botaniques. Fermé depuis juin 2024 ; le consortium Doma (Doppelmayr, Bartholet et Grupo Malespín) a remporté l'appel d'offres en août 2026, pour 18–20 mois de travaux. Réouverture prévue vers 2028 — la cabine n'est pas en service.",
      },
    },
  },
  "hacienda-cufa-cacao-tour": {
    isFree: false,
    admissionPrice: "from RD$400",
  },
  "fun-city-daily": {
    isFree: false,
    admissionPrice: "from RD$200",
  },
  "xanadu-bowling-daily": {
    isFree: false,
    admissionPrice: "RD$1,600 / 4 people",
    phone: "+18295480666",
  },
  "twenty-disco-bichotas-jhon-parra-2026-10-22": {
    callForPricing: true,
  },
  "hideout-tributos-eddy-vasquez-halloween-2026-10-30": {
    isFree: false,
    admissionPrice: "RD$800",
    phone: "+18096902559",
  },
  "ambar-lounge-reggaeton-black-edition-2026-10-29": {
    callForPricing: true,
    phone: "+18097818677",
  },
  "flip-flop-world-series-g1-2026-10-23": {
    callForPricing: true,
    phone: "+18298178147",
  },
  "flip-flop-nba-opening-night-2026-10-20": {
    callForPricing: true,
    phone: "+18298178147",
  },
  "jl-coaching-zumba-cancer-2026-10-22": {
    isFree: true,
  },
  "aura-disco-manny-figueroa-2026-10-24": {
    callForPricing: true,
    phone: "+18297870140",
  },
  "voyvoy-social-heartz-2026-11-07": {
    callForPricing: true,
    phone: "+18095710805",
  },
  "ivan-garcia-conciliar-sueno-libertad-2026-11-07": {
    isFree: false,
    admissionPrice: "RD$200",
    phone: "+18092617393",
  },
  "aquagym-costambar-swim-classes": {
    callForPricing: true,
    phone: "+18295105914",
  },
  "grecialandia-daily": {
    isFree: false,
    admissionPrice: "from US$25",
    ticketUrl:
      "https://widgets.bokun.io/online-sales/d5bb2f64-ceeb-4e89-bf71-3bacdc759680/experience/932046",
  },
  "cayo-arena-tours-daily": {
    isFree: false,
    admissionPrice: "from US$55",
    address: "Punta Rucia",
    location: "Puerto Plata",
  },
  "sosua-diving-adventures-daily": {
    isFree: false,
    admissionPrice: "from US$35",
  },
  "liquid-blue-watersports-daily": {
    isFree: false,
    admissionPrice: "from US$25",
  },
  "vivonte-cigar-factory-weekdays": {
    isFree: false,
    admissionPrice: "US$20",
  },
  "vivonte-cigar-factory-saturday": {
    isFree: false,
    admissionPrice: "US$20",
  },
  "natura-cabana-yoga-daily": {
    isFree: false,
    admissionPrice: "US$15",
    // Replace free-text hours so live status can use real windows.
    time: "8:00 AM – 10:00 AM · 5:00 PM – 7:00 PM",
  },
  "liquid-blue-sunrise-yoga": {
    isFree: false,
    admissionPrice: "from US$15",
    time: "6:00 AM – 8:00 AM",
  },
  "brugal-rum-center-weekdays": {
    isFree: true,
  },
  "brugal-corporate-tours": {
    isFree: true,
  },
  "del-oro-chocolate-factory-weekdays": {
    isFree: true,
  },
  "del-oro-chocolate-factory-saturday": {
    isFree: true,
  },
  "tabacalera-cremo-factory-tour": {
    isFree: true,
  },
  "paseo-dona-blanca-daily": {
    isFree: true,
  },
  "calle-sombrillas-daily": {
    isFree: true,
  },
  "letrero-puerto-plata-daily": {
    isFree: true,
  },
  "faro-puerto-plata-daily": {
    isFree: true,
  },
  "cuartel-bomberos-puerto-plata-daily": {
    isFree: true,
  },
  "plaza-independencia-daily": {
    isFree: true,
  },
  "plaza-independencia-weekend-culture": {
    isFree: true,
  },
  "sea-horse-saturday-market": {
    isFree: true,
    // Market supervisor WhatsApp (sea-horse-ranch.com Saturday Market page).
    phone: "+18094678766",
  },
  "casa-de-la-cultura-exhibitions": {
    isFree: true,
  },


  "ingest-make-authentic-espadrilles-in-puerto-plata": {
    isFree: false,
    admissionPrice: "from €99.90",
    ticketUrl:
      "https://www.eventbrite.es/e/make-authentic-espadrilles-in-puerto-plata-tickets-1981840949630",
  },
  "kite-beach-daily": {
    isFree: true,
  },

  "la-casita-papi-beach-dining": {
    // Free entry — order food/drinks to dine; not a ticketed show.
    isFree: true,
    phone: "+18099863750",
  },
  "el-cocotazo-cafe-beach-dining": {
    isFree: true,
    phone: "+18096576116",
  },
  "iberostar-costa-dorada-day-pass": {
    isFree: false,
    phone: "+18093201000",
    ticketUrl:
      "https://local-experiences.iberostar.com/en/dominican-republic/puerto-plata/puerto-plata/iberostar-waves-costa-dorada/all-inclusive-day-pass",
  },
  "gran-ventana-day-pass": {
    isFree: false,
    phone: "+18093202111",
    ticketUrl: "https://www.granventanahotel.com/es/paquetes/day-pass/",
  },
  "cofresi-palm-day-pass": {
    isFree: false,
    phone: "+18099707777",
    ticketUrl:
      "https://www.resortpass.com/hotels/cofresi-palm-beach-spa-resort",
  },
  "crazy-lobster-beach-dining": {
    isFree: true,
    phone: "+18097496917",
  },
  "don-limon-beach-dining": {
    isFree: true,
    phone: "+18092157676",
  },
  "los-tres-cocos-dinner": {
    isFree: true,
    phone: "+18099707627",
  },
  "ocean-winds-karaoke-nights": {
    isFree: true,
    phone: "+18495915588",
    // Keep pin on Calle Guarocuya even if Firestore still has the old beach coords.
    lat: 19.81205,
    lng: -70.71285,
  },
  "atlantico-fc-vs-delfines-2026-08-22": {
    callForPricing: true,
    phone: "+18496323133",
    venueSlug: "estadio-leonel-placido",
  },
  "dewry-luciano-zona-acapella-2026-08-23": {
    isFree: true,
    phone: "+18297260344",
    venueSlug: "zona-acapella-club",
  },
  "pop-cinemas-week-2026-08-20": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18093201400",
    venueSlug: "pop-cinemas-playa-dorada",
  },
  "pop-cinemas-week-2026-09-11": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18093201400",
    venueSlug: "pop-cinemas-playa-dorada",
  },
  "pop-cinemas-week-2026-09-17": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18093201400",
    venueSlug: "pop-cinemas-playa-dorada",
  },
  "pop-cinemas-week-2026-10-08": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18093201400",
    venueSlug: "pop-cinemas-playa-dorada",
  },
  "pop-cinemas-week-2026-10-15": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18093201400",
    venueSlug: "pop-cinemas-playa-dorada",
  },
  "la-quinta-rosa-brunch-pumpkin-umo-2026-10-25": {
    isFree: false,
    admissionPrice: "US$50",
    venueSlug: "la-quinta-rosa",
    sourceUrl: "https://www.instagram.com/laquintarosapop/",
  },
  "la-quinta-rosa-taller-decoracion-mobiliario-2026-11-28": {
    isFree: false,
    admissionPrice: "US$90 / RD$5,500",
    phone: "+18492502925",
    venueSlug: "la-quinta-rosa",
    sourceUrl: "https://www.instagram.com/katzhomerd/",
  },
  "la-quinta-rosa-call-you-later-2026-11-21": {
    temporarilyClosed: true,
    isFree: false,
    admissionPrice: "US$62",
    venueSlug: "la-quinta-rosa",
    sourceUrl: "https://www.instagram.com/laquintarosapop/",
  },
  "luxury-club-lunes-de-body": {
    callForPricing: true,
    phone: "+18498857986",
    venueSlug: "luxury-club-puerto-plata",
    sourceUrl: "https://www.instagram.com/luxury.club.puerto_plata/",
  },
  "luxury-club-smoked-tuesday": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "luxury-club-puerto-plata",
    sourceUrl: "https://www.instagram.com/luxury.club.puerto_plata/",
  },
  "luxury-club-jueves-de-piranas": {
    callForPricing: true,
    phone: "+18298857986",
    venueSlug: "luxury-club-puerto-plata",
    sourceUrl: "https://www.instagram.com/luxury.club.puerto_plata/",
  },
  "luxury-club-exotic-friday": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "luxury-club-puerto-plata",
    sourceUrl: "https://www.instagram.com/luxury.club.puerto_plata/",
  },
  "luxury-club-glam-saturday": {
    callForPricing: true,
    phone: "+18498857986",
    venueSlug: "luxury-club-puerto-plata",
    sourceUrl: "https://www.instagram.com/luxury.club.puerto_plata/",
  },
  "luxury-club-millionaire-sunday": {
    callForPricing: true,
    phone: "+18498857986",
    venueSlug: "luxury-club-puerto-plata",
    sourceUrl: "https://www.instagram.com/luxury.club.puerto_plata/",
  },
  "el-cuarteto-terrible-zona-acapella-2026-09-27": {
    isFree: true,
    phone: "+18297260344",
    venueSlug: "zona-acapella-club",
  },
  "natura-sunbar-special-sunset-sounds-2026-09-24": {
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "kaovanny-natura-cabana-2026-09-26": {
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "kaovanny-agua-natura-cabana-2026-11-28": {
    callForPricing: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "kaovanny-hard-rock-2026-11-20": {
    admissionPrice: "RD$500",
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "ambar-lounge-bandoleras-2026-11-13": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
  },
  "ambar-lounge-carlos-rivera-2026-11-14": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
  },
  "ambar-lounge-darvin-estrella-2026-11-21": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "ambar-lounge-reggaeton-la-residencia-2026-12-03": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "ambar-lounge-reggaeton-la-residencia-2026-12-10": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "ambar-lounge-reggaeton-la-residencia-2026-12-17": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "ambar-lounge-reggaeton-la-residencia-2026-12-25": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "twenty-disco-adrian-tineo-darwin-estrella-2026-11-14": {
    callForPricing: true,
    phone: "+18495077676",
    venueSlug: "twenty-disco-lounge",
  },
  "twenty-disco-money-heist-2026-11-21": {
    callForPricing: true,
    phone: "+18495077676",
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/p/Dfm-b2SRiU0/",
  },
  "disco-club-gogo-dancers-2026-11-19": {
    callForPricing: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
    sourceUrl: "https://www.instagram.com/latindiscoclubpp/",
  },
  "chiche-almonte-vinoteca-2026-11-28": {
    isFree: true,
    phone: "+18494511197",
    venueSlug: "vinoteca-wine-house",
    sourceUrl: "https://www.instagram.com/vinotecamarienpp/",
  },
  "montellano-gran-dia-de-campo-2026-11-21": {
    callForPricing: true,
    phone: "+18297292835",
    venueSlug: "federacion-ganaderos-norte-montellano",
    sourceUrl: "https://www.instagram.com/agmontellano/",
  },
  "docean-bar-la-insuperable-2026-12-25": {
    callForPricing: true,
    phone: "+18098402860",
    venueSlug: "docean-bar-villa-isabela",
    sourceUrl: "https://www.instagram.com/d_oceanbar/",
  },
  "docean-bar-el-prodigio-2026-12-26": {
    callForPricing: true,
    phone: "+18098402860",
    venueSlug: "docean-bar-villa-isabela",
    sourceUrl: "https://www.instagram.com/d_oceanbar/",
  },
  "santa-fe-nye-2026-12-31": {
    isFree: false,
    admissionPrice: "US$50–150",
    phone: "+18293451097",
    venueSlug: "santa-fe-sov",
    sourceUrl: "https://www.instagram.com/santafesov/",
  },
  "natura-sunbar-sunset-sounds-aldenkings-2026-11-19": {
    callForPricing: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
    sourceUrl:
      "https://naturacabana.com/event/events-sunset-and-sounds-cabarete/",
  },
  "chill-grill-paul-naar-2026-11-18": {
    callForPricing: true,
    phone: "+18296798389",
    venueSlug: "castaways-sosua",
    sourceUrl: "https://www.instagram.com/chillandgrilldr/",
  },
  "aura-girls-in-glow-up-2026-12-05": {
    callForPricing: true,
    phone: "+18496309540",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/orchidspabeauty/",
  },
  "aura-alice-wonderland-2026-11-14": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
  },
  "casa-arte-sosua-morphy-legado-2026-11-14": {
    isFree: true,
    phone: "+18095712442",
    venueSlug: "casa-de-arte-sosua",
  },
  "hard-rock-anne-live-2026-11-14": {
    isFree: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "aura-galactic-nights-christoo-2026-11-28": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
  },
  "hard-rock-allison-sade-2026-11-27": {
    isFree: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "ocean-world-terrace-rubio-manon-2026-12-04": {
    admissionPrice: "RD$1,000",
    phone: "+18295219736",
    venueSlug: "ocean-world",
  },
  "ocean-world-terrace-graduation-bash-2026-11-20": {
    admissionPrice: "RD$200",
    phone: "+18295219736",
    venueSlug: "ocean-world",
    sourceUrl: "https://www.instagram.com/oceanworldterrace/",
  },
  "el-liquito-deeway-2026-11-15": {
    callForPricing: true,
    phone: "+18292689174",
  },
  "dominican-surf-festival-2026-12-10": {
    callForPricing: true,
    venueSlug: "playa-encuentro",
    sourceUrl: "https://www.instagram.com/dominicansurffestival/",
  },
  "aguinaldo-5k-navideno-2026-12-19": {
    isFree: false,
    admissionPrice: "RD$600",
    venueSlug: "letrero-puerto-plata",
    sourceUrl: "https://www.instagram.com/__iamanuel/",
  },
  "waterworks-sosua-daily": {
    isFree: false,
    admissionPrice: "Adults RD$250 · kids RD$150",
    phone: "+18498657494",
    venueSlug: "waterworks-sosua",
    sourceUrl: "https://www.instagram.com/waterworks.sosua/",
  },
  "toscana-nightclub-gran-apertura-2026-12-04": {
    callForPricing: true,
    venueSlug: "toscana-nightclub",
  },
  "toscana-nightclub-jacob-henriquez-2026-12-05": {
    callForPricing: true,
    venueSlug: "toscana-nightclub",
    sourceUrl: "https://www.instagram.com/toscana_nightclub/",
  },
  "chameleon-sunday-on-fire-yosma-2026-11-15": {
    callForPricing: true,
    phone: "+18299942304",
    venueSlug: "chameleon-sport-bar",
    sourceUrl: "https://www.instagram.com/chameleonsportbar/",
  },
  "chameleon-vibras-party-monarka-2026-11-22": {
    callForPricing: true,
    phone: "+18299942304",
    venueSlug: "chameleon-sport-bar",
    sourceUrl: "https://www.instagram.com/chameleonsportbar/",
  },
  "goddess-francesca-samuele-2026-11-27": {
    callForPricing: true,
    phone: "+18295212365",
    venueSlug: "goddess-la-diosa-cabarete",
    sourceUrl: "https://www.instagram.com/goddess.cabarete/",
  },
  "latin-disco-semaforo-yeffrey-estrella-2026-11-20": {
    isFree: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
    sourceUrl: "https://www.instagram.com/latindiscoclubpp/",
  },
  "latin-disco-white-party-flaco-mc-2026-11-27": {
    isFree: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
    sourceUrl: "https://www.instagram.com/latindiscoclubpp/",
  },
  "casa-balcon-cooltura-mexico-eterno-2026-11-20": {
    isFree: false,
    admissionPrice: "RD$2,500",
    phone: "+18093816676",
    venueSlug: "casa-balcon-puerto-plata",
    sourceUrl: "https://www.instagram.com/casabalconrd/",
  },
  "chameleon-mananitas-kreizy-k-2026-12-05": {
    callForPricing: true,
    phone: "+18299942304",
    venueSlug: "chameleon-sport-bar",
  },
  "isabela-food-fest-la-perversa-2026-12-18": {
    isFree: true,
    phone: "+18293366802",
    venueSlug: "parque-municipal-villa-isabela",
  },
  "isabela-food-fest-dj-coca-2026-12-18": {
    isFree: true,
    phone: "+18293366802",
    venueSlug: "parque-municipal-villa-isabela",
    sourceUrl: "https://www.instagram.com/isabelafoodfest/",
  },
  "isabela-food-fest-dj-dobstim-2026-12-19": {
    callForPricing: true,
    phone: "+18293366802",
    venueSlug: "parque-municipal-villa-isabela",
    ticketUrl: "https://todotickets.do",
    sourceUrl: "https://www.instagram.com/isabelafoodfest/",
  },
  "isabela-food-fest-dj-pau-morales-2026-12-20": {
    callForPricing: true,
    phone: "+18293366802",
    venueSlug: "parque-municipal-villa-isabela",
    ticketUrl: "https://todotickets.do",
    sourceUrl: "https://www.instagram.com/isabelafoodfest/",
  },
  "voyvoy-friday-vibes-allison-sade-2026-12-18": {
    isFree: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
    sourceUrl: "https://www.instagram.com/voyvoybar/",
  },
  "chameleon-navidad-muy-r-soky-2026-12-20": {
    callForPricing: true,
    phone: "+18299942304",
    venueSlug: "chameleon-sport-bar",
    sourceUrl: "https://www.instagram.com/chameleonsportbar/",
  },
  "toscana-nightclub-jacob-henriquez-2026-12-19": {
    callForPricing: true,
    venueSlug: "toscana-nightclub",
    sourceUrl: "https://www.instagram.com/toscana_nightclub/",
  },
  "tef-grooves-natura-cabana-2026-12-19": {
    callForPricing: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
    sourceUrl: "https://naturacabana.com/events/",
  },
  "voyvoy-saturday-session-2026-12-19": {
    isFree: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
    sourceUrl: "https://www.instagram.com/p/DhEE3FWJWRt/",
  },
  "voyvoy-saturday-session-2026-12-26": {
    callForPricing: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
    sourceUrl: "https://www.instagram.com/voyvoybar/",
  },
  "toscana-nightclub-grinch-soky-luna-2026-12-26": {
    isFree: false,
    admissionPrice: "RD$300 pre-sale / RD$500 door",
    phone: "+18492779659",
    venueSlug: "toscana-nightclub",
    sourceUrl: "https://www.instagram.com/toscana_nightclub/",
  },
  "voyvoy-nye-randall-2026-12-31": {
    callForPricing: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
    sourceUrl: "https://www.instagram.com/voyvoybar/",
  },
  "groundzero-musica-sobre-ruedas-2026-12-20": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/viralsosua/",
  },
  "groundzero-musica-sobre-ruedas-la-maqui-2026-12-20": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/viralsosua/",
  },
  "groundzero-musica-sobre-ruedas-el-baritico-hd-2026-12-20": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/viralsosua/",
  },
  "groundzero-musica-sobre-ruedas-el-murcielago-hd-2026-12-20": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/viralsosua/",
  },
  "groundzero-musica-sobre-ruedas-la-lucada-2026-12-20": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/viralsosua/",
  },
  "groundzero-musica-sobre-ruedas-team-ciencia-2026-12-20": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/viralsosua/",
  },
  "groundzero-musica-sobre-ruedas-the-candy-2026-12-20": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/viralsosua/",
  },
  "groundzero-musica-sobre-ruedas-punto-40-2026-12-20": {
    isFree: false,
    admissionPrice: "RD$300",
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/viralsosua/",
  },
  "ruta-navidena-plaza-independencia-2026-12-17": {
    isFree: true,
    venueSlug: "plaza-independencia",
    sourceUrl: "https://www.instagram.com/alcaldiaptopta/",
  },
  "hard-rock-nick-levesque-cavalier-son-2026-12-18": {
    isFree: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
    sourceUrl: "https://www.instagram.com/hardrockcafepuertoplata/",
  },
  "puerto-plata-beach-soccer-cup-2027": {
    callForPricing: true,
    venueSlug: "playa-dorada",
    sourceUrl: "https://www.instagram.com/puertoplatabeachsoccer/",
  },
  "beyond-the-moon-ibiza-lounge-2026-12-18": {
    admissionPrice: "RD$500 · Early bird RD$300 (8–9 PM)",
    venueSlug: "ibiza-lounge-cabarete",
    sourceUrl: "https://www.instagram.com/ataby_dr/",
  },
  "aura-cigar-night-2026-12-12": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "aura-younjosh-marley-nye-2026-12-31": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "steven-cafe-tj-johnson-2026-12-24": {
    callForPricing: true,
    phone: "+18495261849",
    venueSlug: "steven-cafe-sosua",
    sourceUrl: "https://www.facebook.com/108401080721280",
  },
  "isabela-food-fest-carlos-el-gusto-2026-12-18": {
    isFree: true,
    phone: "+18293366802",
    venueSlug: "parque-municipal-villa-isabela",
    sourceUrl: "https://www.instagram.com/isabelafoodfest/",
  },
  "twenty-disco-kreizy-k-2026-12-05": {
    isFree: false,
    admissionPrice: "RD$600",
    phone: "+18492817727",
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/santana_events0/",
  },
  "groundzero-omega-2026-12-18": {
    callForPricing: true,
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
  },
  "voyvoy-sunday-open-mic": {
    isFree: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
  },
  "pedro-santana-sus-dias-contados-2026-11-24": {
    isFree: true,
    phone: "+18095866240",
    venueSlug: "sociedad-cultural-renovacion",
  },
  "4to-dia-rancho-catalina-2026-11-15": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "la-lola-dancing-weekend-2026-11-13": {
    callForPricing: true,
    phone: "+18495175705",
    venueSlug: "la-lola-malecon",
    sourceUrl: "https://www.instagram.com/lalolabeachclub/",
  },
  "evolution-papy-crish-2026-11-14": {
    isFree: true,
    phone: "+18492535178",
    venueSlug: "evolution-disco-club-san-marcos",
    sourceUrl: "https://www.instagram.com/evolution_disco_club146/",
  },
  "evolution-viernes-contrabandista-weekly": {
    callForPricing: true,
    phone: "+18492535178",
    venueSlug: "evolution-disco-club-san-marcos",
    sourceUrl: "https://www.instagram.com/evolution_disco_club146/",
  },
  "tyson-band-aura-2026-11-12": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "pregame-roof-domino-sessions-weekly": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "pregame-roof-puerto-plata",
    sourceUrl: "https://www.instagram.com/pregameroof/",
  },
  "ojo-noche-latina-back-to-bachata-2026-11-12": {
    callForPricing: true,
    phone: "+18297458811",
    venueSlug: "lax-cabarete",
    sourceUrl: "https://www.instagram.com/ninafrikadance/",
  },
  "twenty-disco-friday-lirol-j-2026-11-13": {
    isFree: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "twenty-disco-ladies-night-2026-11-26": {
    callForPricing: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "twenty-disco-friday-junier-lockward-2026-11-27": {
    callForPricing: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "twenty-disco-flashback-2017-2026-11-28": {
    callForPricing: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "serie-121-sabado-exclusivo-dj-mago-2026-11-28": {
    callForPricing: true,
    venueSlug: "serie-121-villa-isabela",
    sourceUrl: "https://www.instagram.com/serie121liquorstore/",
  },
  "serie-121-viernes-dj-franky-2026-12-04": {
    callForPricing: true,
    venueSlug: "serie-121-villa-isabela",
    sourceUrl: "https://www.instagram.com/serie121liquorstore/",
  },
  "serie-121-exoticos-dj-demente-2026-12-05": {
    callForPricing: true,
    venueSlug: "serie-121-villa-isabela",
    sourceUrl: "https://www.instagram.com/serie121liquorstore/",
  },
  "grand-prix-banda-sin-limite-2026-12-04": {
    callForPricing: true,
    venueSlug: "grand-prix-puerto-plata",
    sourceUrl: "https://www.instagram.com/grandprixrd/",
  },
  "cabarete-boxing-club-wednesday": {
    callForPricing: true,
    venueSlug: "cabarete-boxing-club",
    sourceUrl: "https://www.instagram.com/cabareteboxingclub/",
  },
  "fortaleza-san-felipe-encendido-luces-azules-2026-11-13": {
    isFree: true,
    venueSlug: "fortaleza-san-felipe",
    sourceUrl: "https://www.instagram.com/museosanfelipe/",
  },
  "fortaleza-san-felipe-conversatorio-25-noviembre-2026-11-30": {
    isFree: true,
    venueSlug: "fortaleza-san-felipe",
    sourceUrl: "https://www.instagram.com/museosanfelipe/",
  },
  "twenty-disco-colmadon-2026-11-29": {
    isFree: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "popart-festival-arte-urbano-2026-12-03": {
    isFree: true,
    venueSlug: "plaza-independencia",
    sourceUrl: "https://www.instagram.com/popart.festival/",
  },
  "latin-disco-welcome-christmas-2026-12-04": {
    isFree: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
    sourceUrl: "https://www.instagram.com/latindiscoclubpp/",
  },
  "renovacion-navidad-libros-colores-2026-12-05": {
    isFree: true,
    phone: "+18095866240",
    venueSlug: "sociedad-cultural-renovacion",
    sourceUrl: "https://www.instagram.com/screnovacion/",
  },
  "la-quinta-rosa-gingerbread-house-2026-12-17": {
    isFree: false,
    admissionPrice: "US$48",
    venueSlug: "la-quinta-rosa",
    sourceUrl: "https://www.instagram.com/laquintarosapop/",
  },
  "don-limon-3-anos-aniversario-2026-12-19": {
    callForPricing: true,
    phone: "+18092157676",
    venueSlug: "don-limon-cofresi",
    sourceUrl: "https://www.instagram.com/donlimon02/",
  },
  "jose-flash-party-runner-charamicos-2026-12-26": {
    isFree: false,
    admissionPrice: "RD$1,200",
    phone: "+18097610445",
    venueSlug: "playa-los-charamicos",
    sourceUrl: "https://www.instagram.com/jose_flash_trainer29/",
  },
  "twenty-disco-bellakeo-roger-santana-2026-12-19": {
    callForPricing: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "037-lizandro-diaz-banda-tipica-2026-12-06": {
    callForPricing: true,
    phone: "+18497851822",
    venueSlug: "037-bar-restaurant",
    sourceUrl: "https://www.instagram.com/037barrestaurant/",
  },
  "hard-rock-nye-hits-2026-12-31": {
    admissionPrice: "US$15",
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
    sourceUrl: "https://www.instagram.com/hardrockcafepuertoplata/",
  },
  "spotland-fit-fusion-night-volumen-2-2026-11-18": {
    venueSlug: "spotland-puerto-plata",
    sourceUrl: "https://www.instagram.com/spotlandrd/",
  },
  "elias-serulle-villa-taina-2026-10-24": {
    callForPricing: true,
    phone: "+18095710722",
    ticketUrl: "https://www.bandsintown.com/e/108921175",
    venueSlug: "hotel-villa-taina",
  },
  "vibes-night-live-voramar-2026-10-02": {
    callForPricing: true,
    phone: "+18095713910",
    venueSlug: "hotel-voramar-sosua",
  },
  "dj-ronald-voramar-2026-10-23": {
    callForPricing: true,
    phone: "+18095713910",
    venueSlug: "hotel-voramar-sosua",
  },
  "kaovanny-agua-el-carey-2026-10-02": {
    callForPricing: true,
    phone: "+18494404199",
    venueSlug: "el-carey-puerto-plata",
  },
  "chiche-almonte-zona-acapella-2026-10-04": {
    isFree: true,
    phone: "+18297260344",
    venueSlug: "zona-acapella-club",
  },
  "chiche-almonte-vinoteca-2026-10-17": {
    isFree: true,
    phone: "+18494511197",
    venueSlug: "vinoteca-wine-house",
    sourceUrl: "https://www.instagram.com/vinotecamarienpp/",
  },
  "aura-cinema-abigail-2026-10-06": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "aura-cinema-nadie-duerme-bosque-2026-10-13": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "mkni-after-party-villa-taina-2026-10-24": {
    callForPricing: true,
    phone: "+18095710722",
    venueSlug: "hotel-villa-taina",
    sourceUrl: "https://www.instagram.com/cabaretestandup/",
  },
  "camara-almuerzo-codigo-penal-2026-10-22": {
    isFree: false,
    admissionPrice: "RD$3,500",
    phone: "+18095862390",
    ticketUrl: "https://forms.gle/h9fBh4RsrVjXDUGG7",
    venueSlug: "blue-jacktar-playa-dorada",
  },
  "sosua-food-market-dj-henry-2026-10-02": {
    callForPricing: true,
    venueSlug: "sosua-food-market",
  },
  "sosua-food-market-oktoberfest-tropical-2026-10-17": {
    isFree: true,
    venueSlug: "sosua-food-market",
    sourceUrl: "https://www.instagram.com/sosuafoodmarket/",
  },
  "sosua-food-market-halloween-cine-2026-10-31": {
    isFree: true,
    venueSlug: "sosua-food-market",
    sourceUrl: "https://www.instagram.com/sosuafoodmarket/",
  },
  "natura-market-2026-10-04": {
    isFree: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "natura-market-2026-11-01": {
    isFree: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "disco-club-domingo-de-calle": {
    callForPricing: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
  },
  "el-patio-de-frida-friday-karaoke": {
    callForPricing: true,
    phone: "+18494595052",
    venueSlug: "el-patio-de-frida",
  },
  "the-last-drink-domingo-de-pasarela": {
    callForPricing: true,
    venueSlug: "the-last-drink",
  },
  "the-last-drink-halloween-private-party-2026-10-31": {
    callForPricing: true,
    venueSlug: "the-last-drink",
  },
  "the-last-drink-alta-gama-junier-lockward-2026-12-12": {
    isFree: false,
    admissionPrice: "RD$200",
    venueSlug: "the-last-drink",
    sourceUrl: "https://www.instagram.com/the_last_drink_pop/",
  },
  "the-last-drink-sabado-negro-yosma-2026-11-29": {
    isFree: false,
    admissionPrice: "RD$100",
    venueSlug: "the-last-drink",
    sourceUrl: "https://www.instagram.com/the_last_drink_pop/",
  },
  "isabela-food-fest-simpaticos-tipicos-2026-12-19": {
    callForPricing: true,
    phone: "+18293366802",
    ticketUrl: "https://todotickets.do",
    venueSlug: "parque-municipal-villa-isabela",
  },
  "isabela-food-fest-kiry-curu-2026-12-19": {
    callForPricing: true,
    phone: "+18293366802",
    ticketUrl: "https://todotickets.do",
    venueSlug: "parque-municipal-villa-isabela",
  },
  "isabela-food-fest-dj-melcocha-2026-12-20": {
    callForPricing: true,
    phone: "+18293366802",
    ticketUrl: "https://todotickets.do",
    venueSlug: "parque-municipal-villa-isabela",
  },
  "isabela-food-fest-ronny-manuel-2026-12-20": {
    callForPricing: true,
    phone: "+18293366802",
    ticketUrl: "https://todotickets.do",
    venueSlug: "parque-municipal-villa-isabela",
  },
  "voyvoy-dominican-night-flow-dance-weekly": {
    callForPricing: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
    sourceUrl: "https://www.instagram.com/voyvoybar/",
  },
  "voyvoy-social-friday-flow-dance-weekly": {
    callForPricing: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
    sourceUrl: "https://www.instagram.com/voyvoybar/",
  },
  "camara-taller-educacion-financiera-2026-10-27": {
    callForPricing: true,
    phone: "+18095862390",
    venueSlug: "camara-comercio-puerto-plata",
  },
  "camara-taller-marketing-digital-2026-11-05": {
    callForPricing: true,
    phone: "+18095862390",
    venueSlug: "camara-comercio-puerto-plata",
  },
  "camara-taller-servicio-cliente-2026-11-12": {
    callForPricing: true,
    phone: "+18095862390",
    venueSlug: "camara-comercio-puerto-plata",
  },
  "camara-taller-asociatividad-2026-11-19": {
    callForPricing: true,
    phone: "+18095862390",
    venueSlug: "camara-comercio-puerto-plata",
  },
  "camara-taller-negocios-sostenibles-2026-12-03": {
    callForPricing: true,
    phone: "+18095862390",
    venueSlug: "camara-comercio-puerto-plata",
  },
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-01": {
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "natura-sunbar-sunset-sounds-hyper-2026-10-08": {
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "natura-sunbar-sunset-sounds-aldenkings-2026-10-15": {
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "village-festival-fundraiser-villa-cocomar-2026-10-18": {
    phone: "+18498466026",
    venueSlug: "villa-cocomar",
  },
  "disney-dream-taino-bay-2026-10-06": {
    isFree: true,
    venueSlug: "taino-bay",
  },
  "natura-cabana-jazz-ensemble-2026-10-03": {
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "licor-lab-car-show-2026-10-10": {
    isFree: true,
    venueSlug: "plaza-juan-brugal",
  },
  "nueve-bingo-friday": {
    callForPricing: true,
    venueSlug: "nueve-puerto-plata",
  },
  "teleferico-inicio-obras-2026-10-03": {
    isFree: true,
    phone: "+18099700501",
    venueSlug: "teleferico-puerto-plata",
  },
  "aldo-sax-casa-caribe-2026-09-24": {
    callForPricing: true,
    phone: "+18099594087",
    venueSlug: "casa-caribe-puerto-plata",
  },
  "sovereign-sister-summit-2026-11-04": {
    isFree: false,
    admissionPrice: "RD$2,500",
    phone: "+18097105824",
    ticketUrl: "https://sovereignsistersummit26.netlify.app/",
    venueSlug: "project-paradise-cabarete",
  },
  "petit-francois-friday-karaoke": {
    isFree: true,
    phone: "+18294922910",
    venueSlug: "le-petit-francois",
  },
  "petit-francois-halloween-2026-10-30": {
    isFree: true,
    phone: "+18294922910",
    venueSlug: "le-petit-francois",
  },
  "petit-francois-canadian-thanksgiving-2026-10-12": {
    isFree: false,
    admissionPrice: "RD$1,400",
    phone: "+18294922910",
    venueSlug: "le-petit-francois",
  },
  "twenty-disco-luis-brown-2026-10-30": {
    callForPricing: true,
    phone: "+18295667071",
    venueSlug: "twenty-disco-lounge",
  },
  "twenty-disco-party-mask-black-white-2026-10-17": {
    callForPricing: true,
    phone: "+18495077676",
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "twenty-disco-bichotas-night-sebastian-crozz-2026-10-15": {
    callForPricing: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "chill-grill-halloween-night-2026-10-31": {
    callForPricing: true,
    phone: "+18296798389",
    venueSlug: "castaways-sosua",
    sourceUrl: "https://www.instagram.com/chillandgrilldr/",
  },
  "galerias-padel-oceano-limpio-2026-11-28": {
    isFree: false,
    admissionPrice: "RD$6,000 per person",
    phone: "+18095437538",
    venueSlug: "galerias-padel-club",
    sourceUrl: "https://www.instagram.com/galeriaspadelclub/",
  },
  "pink-garden-galerias-padel-2026-10-17": {
    callForPricing: true,
    phone: "+18296262410",
    venueSlug: "galerias-padel-club",
    sourceUrl: "https://www.instagram.com/greengardendr/",
  },
  "groundzero-halloween-2026-10-30": {
    callForPricing: true,
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
  },
  "groundzero-bulin47-2026-11-06": {
    callForPricing: true,
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
  },
  "somnia-06-after-dark-hard-rock-2026-11-06": {
    admissionPrice: "RD$1,000",
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "disco-club-gogo-dancers-2026-10-08": {
    callForPricing: true,
    venueSlug: "disco-club-brugal",
  },
  "disco-club-gogo-dancers-2026-10-22": {
    callForPricing: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
  },
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-22": {
    callForPricing: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "cabarete-boxing-club-movie-night-2026-10-22": {
    isFree: true,
    venueSlug: "cabarete-boxing-club",
  },
  "cabarete-boxing-club-movie-night-2026-10-29": {
    callForPricing: true,
    venueSlug: "cabarete-boxing-club",
    sourceUrl: "https://www.instagram.com/cabareteboxingclub/",
  },
  "cabarete-boxing-club-movie-night-2026-11-05": {
    callForPricing: true,
    venueSlug: "cabarete-boxing-club",
    sourceUrl: "https://www.instagram.com/cabareteboxingclub/",
  },
  "natura-cabana-jazz-ensemble-2026-11-07": {
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "anahid-van-natura-cabana-2026-11-14": {
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "frusty-balusti-natura-cabana-2026-11-21": {
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "alex-rene-rancho-catalina-2026-11-08": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "euridis-mena-rancho-catalina-2026-11-22": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "nicole-espinal-rancho-catalina-2026-11-29": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "ivano-rancho-catalina-2026-12-06": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "ayluin-castro-rancho-catalina-2026-12-13": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "chill-grill-irka-santos-2026-12-09": {
    callForPricing: true,
    phone: "+18296798389",
    venueSlug: "castaways-sosua",
    sourceUrl: "https://www.instagram.com/chillandgrilldr/",
  },
  "casa-arte-sosua-dos-corazones-2026-12-15": {
    isFree: true,
    phone: "+18095712442",
    venueSlug: "casa-de-arte-sosua",
    sourceUrl: "https://www.instagram.com/casadeartedesosua/",
  },
  "bazar-navideno-dream-project-cabarete-2026-12-20": {
    isFree: true,
    phone: "+18494967073",
  },
  "beach-club-allison-sade-2026-12-03": {
    callForPricing: true,
    phone: "+18494728330",
    venueSlug: "the-beach-club-sea-horse",
    sourceUrl: "https://www.instagram.com/thebeachclubshr/",
  },
  "beach-club-big-d-2026-12-10": {
    callForPricing: true,
    phone: "+18494728330",
    venueSlug: "the-beach-club-sea-horse",
    sourceUrl: "https://www.instagram.com/thebeachclubshr/",
  },
  "sapphic-poetry-night-crea-2026-12-19": {
    admissionPrice: "RD$200 RSVP · RD$300 door",
    venueSlug: "estudio-crea-cabarete",
    sourceUrl: "https://www.instagram.com/estudiocrea.online/",
  },
  "natalija-tumpej-aura-2026-11-26": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "hecho-aqui-boxing-club-martin-lopez-2026-11-28": {
    isFree: true,
    venueSlug: "cabarete-boxing-club",
    sourceUrl: "https://www.instagram.com/cabareteboxingclub/",
  },
  "ambar-lounge-sebastian-crozz-2026-11-28": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
  },
  "camara-nueva-cedula-samir-chami-2026-12-02": {
    callForPricing: true,
    phone: "+18095862390",
    venueSlug: "camara-comercio-puerto-plata",
  },
  "ocean-world-terrace-graduation-bash-day-2026-12-04": {
    callForPricing: true,
    phone: "+18295219736",
    venueSlug: "ocean-world",
  },
  "esd-christmas-kids-flea-market-2026-12-05": {
    isFree: false,
    admissionPrice: "Stand RD$200 (free for ESD families)",
    phone: "+18494515893",
    venueSlug: "esd-european-school-bombita",
  },
  "bellas-artes-muestra-didactica-navidad-2026-12-10": {
    isFree: true,
    phone: "+18098017825",
    venueSlug: "escuela-bellas-artes-puerto-plata",
  },
  "kite-street-son-de-keka-navidad-2026-12-12": {
    callForPricing: true,
    phone: "+18097698732",
    venueSlug: "kite-street-pop",
  },
  "efata-music-show-2026-12-18": {
    callForPricing: true,
    phone: "+18093206226",
    venueSlug: "hotel-emotions-playa-dorada",
  },
  "aura-blanco-camilo-taveras-2026-12-19": {
    isFree: false,
    admissionPrice: "RD$1,300",
    phone: "+18492631109",
    venueSlug: "la-lola-malecon",
    sourceUrl: "https://www.instagram.com/northsiderd_/p/DhHGR-nBAmf/",
  },
  "meclao-aniversario-9-chris-plasencia-2026-12-19": {
    callForPricing: true,
    phone: "+18293747028",
    venueSlug: "meclao-rooftop",
    sourceUrl: "https://www.instagram.com/meclaorooftop/",
  },
  "fortaleza-taller-ramon-francisco-2026-12-20": {
    callForPricing: true,
    venueSlug: "fortaleza-san-felipe",
    sourceUrl: "https://www.instagram.com/museosanfelipe/",
  },
  "ambar-lounge-necro-2026-12-19": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "vinoteca-nexo-2026-12-26": {
    isFree: false,
    admissionPrice: "RD$500",
    phone: "+18494511197",
    venueSlug: "vinoteca-wine-house",
    sourceUrl: "https://www.instagram.com/vinotecamarienpp/",
  },
  "five-star-liquor-mambo-monarka-2026-12-20": {
    callForPricing: true,
    phone: "+18492014422",
    venueSlug: "five-star-liquor-store",
    sourceUrl: "https://www.instagram.com/p/DhA2ED3SaWj/",
  },
  "d-monchi-lunes-pal-que-puede-la-nota-2026-12-21": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "d-monchi-disco-bar",
    sourceUrl: "https://www.instagram.com/dmonchidiscobar/",
  },
  "green-one-xmas-pajama-brunch-2026-12-19": {
    callForPricing: true,
    phone: "+18295218298",
    venueSlug: "green-one-sports-bar",
  },
  "green-one-mitch-lopez-2026-12-26": {
    callForPricing: true,
    phone: "+18295218298",
    venueSlug: "green-one-sports-bar",
  },
  "alcaldia-encendido-arbol-parque-central-2026-12-06": {
    isFree: true,
    venueSlug: "plaza-independencia",
  },
  "alcaldia-presentacion-musical-parque-central-2026-12-10": {
    isFree: true,
    venueSlug: "plaza-independencia",
  },
  "propeep-luces-navidad-mark-b-2026-12-10": {
    isFree: true,
    venueSlug: "plaza-independencia",
    sourceUrl: "https://www.instagram.com/propeep.gob/",
  },
  "grand-prix-manny-manuel-el-tuny-2026-12-11": {
    callForPricing: true,
    venueSlug: "grand-prix-puerto-plata",
    sourceUrl: "https://www.instagram.com/grandprixrd/",
  },
  "hecho-aqui-cabarete-sostenible-2026-12-12": {
    isFree: true,
    sourceUrl: "https://www.instagram.com/estudiocrea.online/",
  },
  "natura-market-holiday-2026-12-20": {
    isFree: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "leos-banana-nye-saul-tower-2026-12-31": {
    callForPricing: true,
    phone: "+18299934971",
    venueSlug: "leos-banana-bar-sosua",
    sourceUrl: "https://www.instagram.com/leosbananabarandrestaurant/",
  },
  "leos-banana-fiesta-blanca-2026-11-27": {
    isFree: false,
    admissionPrice: "RD$500",
    phone: "+18299934071",
    venueSlug: "leos-banana-bar-sosua",
    sourceUrl: "https://www.instagram.com/leosbananabarandrestaurant/",
  },
  "leos-banana-enrico-music-live-2026-11-26": {
    callForPricing: true,
    phone: "+18299934071",
    venueSlug: "leos-banana-bar-sosua",
    sourceUrl: "https://www.instagram.com/leosbananabarandrestaurant/",
  },
  "terraza-isla-banda-sin-limite-2026-11-20": {
    isFree: true,
    venueSlug: "terraza-isla-puerto-plata",
    sourceUrl: "https://www.instagram.com/terrazaisla/",
  },
  "terraza-isla-caballitos-mao-2026-12-04": {
    isFree: true,
    venueSlug: "terraza-isla-puerto-plata",
    sourceUrl: "https://www.instagram.com/terrazaisla/",
  },
  "twenty-disco-pijama-christmas-2026-12-04": {
    isFree: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "twenty-disco-pijama-dj-yosma-2026-12-11": {
    isFree: true,
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "estudio-crea-open-house-hecho-aqui-2026-12-12": {
    isFree: true,
    venueSlug: "estudio-crea-cabarete",
    sourceUrl: "https://www.instagram.com/estudiocrea.online/",
  },
  "hard-rock-mj-tribute-dance-2026-12-11": {
    callForPricing: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
    sourceUrl: "https://www.instagram.com/hardrockcafepuertoplata/",
  },
  "hard-rock-destino-montaner-2026-12-19": {
    callForPricing: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
    sourceUrl: "https://www.instagram.com/hardrockcafepuertoplata/",
  },
  "voyvoy-trivia-thursday": {
    isFree: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
    sourceUrl: "https://www.instagram.com/voyvoybar/",
  },
  "rancho-catalina-tarde-santa-2026-12-12": {
    callForPricing: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "calentamiento-aguinaldo-veragua-2026-12-13": {
    callForPricing: true,
    venueSlug: "los-guaos-veragua",
  },
  "aguaji-tiempo-de-las-mariposas-2026-11-21": {
    callForPricing: true,
    phone: "+18097061482",
    venueSlug: "aguaji-sosua",
    sourceUrl: "https://www.instagram.com/aguaji.altacocina/",
  },
  "renovacion-hispanidad-felix-jimenez-2026-11-20": {
    isFree: true,
    phone: "+18095866240",
    venueSlug: "sociedad-cultural-renovacion",
    sourceUrl: "https://www.instagram.com/screnovacion/",
  },
  "isabela-food-fest-dj-opg-2026-12-20": {
    callForPricing: true,
    phone: "+18293366802",
    ticketUrl: "https://todotickets.do",
    venueSlug: "parque-municipal-villa-isabela",
    sourceUrl: "https://www.instagram.com/isabelafoodfest/",
  },
  "disco-club-pijama-party-2026-11-13": {
    callForPricing: true,
    phone: "+18493164858",
    venueSlug: "disco-club-brugal",
    sourceUrl: "https://www.instagram.com/latindiscoclubpp/",
  },
  "samuel-gonzalez-la-lola-2026-12-05": {
    callForPricing: true,
    phone: "+18495175705",
    venueSlug: "la-lola-malecon",
    sourceUrl: "https://www.instagram.com/lalolabeachclub/",
  },
  "twenty-disco-gran-noche-tipica-2026-11-08": {
    callForPricing: true,
    phone: "+18495077676",
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "ambar-lounge-bandoleras-fridays-weekly": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "ambar-lounge-bandoleras-2026-11-06": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "ambar-lounge-pau-morales-2026-11-07": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "sea-horse-saturday-market-coconuts-2026-11-07": {
    isFree: true,
    venueSlug: "coconuts-playa-encuentro",
    sourceUrl: "https://www.instagram.com/mastersurfreunionrd/",
  },
  "twenty-disco-sabado-pa-tarima-2026-11-07": {
    callForPricing: true,
    phone: "+18495077676",
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "sea-horse-holiday-night-market-2026-12-12": {
    isFree: true,
    // Same market supervisor WhatsApp as Saturday Market (not ranch front-desk 571-3880).
    phone: "+18094678766",
    venueSlug: "sea-horse-ranch",
    sourceUrl: "https://www.sea-horse-ranch.com/",
  },
  "sea-horse-cavalier-son-2026-12-12": {
    callForPricing: true,
    // Same market supervisor WhatsApp — same evening as Holiday Night Market.
    phone: "+18094678766",
    venueSlug: "sea-horse-ranch",
    sourceUrl: "https://www.instagram.com/seahorseranchcabarete/",
  },
  "novus-flow-dance-noche-latina-weekly": {
    callForPricing: true,
    phone: "+18095710646",
    venueSlug: "novus-beach-restaurant-cabarete",
    sourceUrl: "https://novusbeachrestaurant.com/",
  },
  "end-blackouts-protest-plaza-independencia-2026-11-05": {
    temporarilyClosed: true,
    isFree: true,
    venueSlug: "plaza-independencia",
  },
  "natura-sunbar-sunset-sounds-ivan-ramirez-2026-11-05": {
    callForPricing: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
    sourceUrl:
      "https://naturacabana.com/event/events-sunset-and-sounds-cabarete/",
  },
  "christmas-popup-market-calle-sombrillas-2026-12-20": {
    isFree: true,
    phone: "+18099625495",
    venueSlug: "calle-sombrillas",
    sourceUrl: "https://www.instagram.com/umbrellasstreetpop/",
  },
  "parada-el-choco-los-frescos-aperitivo-2026-11-03": {
    isFree: true,
    phone: "+18098042510",
    venueSlug: "parada-tipica-el-choco",
    sourceUrl: "https://www.instagram.com/paradaelchoco/",
  },
  "vinoteca-banda-sin-limite-2026-11-14": {
    isFree: true,
    phone: "+18494511197",
    venueSlug: "vinoteca-wine-house",
    sourceUrl: "https://www.instagram.com/vinotecamarienpp/",
  },
  "twenty-disco-friday-dj-soky-2026-10-23": {
    isFree: true,
    venueSlug: "twenty-disco-lounge",
  },
  "voyvoy-saturday-session-2026-10-24": {
    isFree: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
  },
  "voyvoy-saturday-session-2026-11-14": {
    isFree: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
  },
  "francesca-samuele-natura-cabana-2026-10-24": {
    callForPricing: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "ocean-world-terrace-banda-sin-limite-2026-10-30": {
    isFree: false,
    admissionPrice: "RD$200",
    phone: "+18092912400",
    venueSlug: "ocean-world",
  },
  "chameleon-cursed-room-ronny-alca-2026-11-01": {
    callForPricing: true,
    phone: "+18299942304",
    venueSlug: "chameleon-sport-bar",
  },
  "disco-club-viernes-salsero-2026-10-09": {
    callForPricing: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
  },
  "natura-cabana-halloween-2026-10-31": {
    callForPricing: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
  },
  "blue-ice-halloween-chimbala-2026-10-31": {
    isFree: false,
    admissionPrice: "RD$1,500",
    phone: "+18297977856",
    venueSlug: "blue-ice-pianobar-sosua",
  },
  "sosua-emprende-bazar-otono-2026-10-17": {
    isFree: true,
    venueSlug: "parque-las-flores-sosua",
  },
  "rancho-catalina-halloween-trick-or-treat-2026-10-23": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
  },
  "cedaky-mall-fiesta-disfraces-2026-10-24": {
    isFree: true,
    venueSlug: "cedaky-mall",
  },
  "allison-sade-aura-2026-11-05": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
  },
  "casa-tuva-allison-sade-2026-11-08": {
    callForPricing: true,
    phone: "+18499258818",
    venueSlug: "casa-tuva-cabarete",
  },
  "cedaky-mall-abracadabra-2026-11-08": {
    isFree: true,
    venueSlug: "cedaky-mall",
  },
  "hard-rock-pizza-planeta-2026-11-28": {
    callForPricing: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "meclao-pre-reapertura-2026-10-29": {
    callForPricing: true,
    phone: "+18293747028",
    venueSlug: "meclao-rooftop",
    sourceUrl: "https://www.instagram.com/meclaorooftop/",
  },
  "meclao-a-oscura-yona-ramz-2026-10-17": {
    callForPricing: true,
    phone: "+18293747028",
    venueSlug: "meclao-rooftop",
  },
  "hard-rock-old-school-party-2026-11-07": {
    isFree: false,
    admissionPrice: "RD$1,000–2,000",
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
  },
  "ocean-world-terrace-luces-navidenas-2026-11-01": {
    callForPricing: true,
    phone: "+18092912400",
    venueSlug: "ocean-world",
  },
  "ojo-rojo-halloween-2026-10-31": {
    callForPricing: true,
    phone: "+18297458811",
    venueSlug: "lax-cabarete",
  },
  "parada-choco-banditalia-2026-10-06": {
    isFree: true,
    phone: "+18098042510",
    venueSlug: "parada-tipica-el-choco",
  },
  "parada-choco-banditalia-2026-11-10": {
    isFree: true,
    phone: "+18098042510",
    venueSlug: "parada-tipica-el-choco",
  },
  "chiche-almonte-grand-prix-2026-11-06": {
    callForPricing: true,
    venueSlug: "grand-prix-puerto-plata",
  },
  "meclao-tinder-party-2026-11-07": {
    callForPricing: true,
    phone: "+18293747028",
    venueSlug: "meclao-rooftop",
  },
  "meclao-reggaeton-rooftop-mr-alfredo-2026-11-13": {
    callForPricing: true,
    phone: "+18293747028",
    venueSlug: "meclao-rooftop",
  },
  "meclao-viernes-social-junier-lockward-2026-11-20": {
    callForPricing: true,
    phone: "+18293747028",
    venueSlug: "meclao-rooftop",
    sourceUrl: "https://www.instagram.com/meclaorooftop/",
  },
  "chameleon-perreo-poca-luz-h23-deeway-2026-11-13": {
    callForPricing: true,
    phone: "+18299942304",
    venueSlug: "chameleon-sport-bar",
  },
  "chameleon-la-mas-doll-2026-12-19": {
    callForPricing: true,
    phone: "+18299942304",
    venueSlug: "chameleon-sport-bar",
    sourceUrl: "https://www.instagram.com/pcentertainments/",
  },
  "ivan-garcia-concierto-sinfonico-2026-11-19": {
    isFree: true,
    phone: "+18092617393",
    venueSlug: "ivan-garcia-teatro-escuela",
    sourceUrl: "https://www.instagram.com/teatroivangarcia/",
  },
  "pregame-roof-rooftop-pong-2026-11-08": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "pregame-roof-puerto-plata",
  },
  "art-of-scent-petit-francois-2026-11-22": {
    isFree: false,
    admissionPrice: "US$50",
    phone: "+18294922910",
    venueSlug: "le-petit-francois",
  },
  "rumble-in-paradise-14-2027-02-12": {
    callForPricing: true,
    phone: "+18298172884",
    venueSlug: "bar-39-sosua",
  },
  "el-colibri-fiesta-latina-fridays": {
    isFree: true,
    phone: "+18099709433",
    venueSlug: "el-colibri-hotel",
  },
  "ivan-garcia-cafe-opera-codigo-clown-2026-10-31": {
    callForPricing: true,
    phone: "+18092617393",
    venueSlug: "ivan-garcia-teatro-escuela",
  },
  "fenate-2026-sala-ivan-garcia": {
    callForPricing: true,
    phone: "+18092617393",
    venueSlug: "ivan-garcia-teatro-escuela",
    sourceUrl: "https://www.instagram.com/festivalesdeteatro.rd/",
  },
  "ivan-garcia-tierra-de-paso-2026-10-15": {
    isFree: false,
    admissionPrice: "RD$500",
    phone: "+18092617393",
    venueSlug: "ivan-garcia-teatro-escuela",
  },
  "aura-after-dark-carlos-rivera-2026-10-10": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
  },
  "hms-valeria-spanish-saturday": {
    isFree: true,
    phone: "+18095711693",
  },
  "hms-valeria-domingo-dominicano": {
    isFree: true,
    phone: "+18095711693",
  },
  "sancocho-sabados-pingui": {
    isFree: true,
  },
  "paella-pop-el-pueblito": {
    isFree: true,
  },
  "kite-beach-wind-culture": {
    address: "Carretera 5, Kite Beach",
    location: "Cabarete",
    venue: "Kite Beach",
    venueSlug: "kite-beach",
    isFree: true,
  },
  "womens-reconnection-kite-camp-2026": {
    address: "Cabarete Beach",
    location: "Cabarete",
    venueSlug: "kite-beach",
    isFree: false,
    callForPricing: true,
    phone: "+18299391261",
    time: "8:00 AM – 8:00 PM",
  },
  "charcos-damajagua-daily": {
    address: "Imbert",
    location: "Puerto Plata",
  },
  "monkeyland-puerto-plata-daily": {
    address: "Imbert hills",
    location: "Imbert",
  },

  "rio-sonador-finca-papirucho": {
    // River day with on-site restaurant amenities — not a food listing.
    categories: [],
  },
  "outback-safari-daily": {
    address: "Plaza Turisol, Av. Gregorio Luperón",
    location: "Puerto Plata",
    venue: "Outback Adventures",
    venueSlug: "outback-adventures",
    phone: "+18093202525",
    description:
      "All-inclusive day in open-air safari trucks — rural villages, coffee and cacao plantation tastings, a local school visit, and boogie boarding at a hidden beach. Free hotel pickup from Puerto Plata, Sosúa, and Cabarete; confirm meeting details the day before (~8 hours). One of Puerto Plata's classic full-day cultural adventures.",
    localized: {
      description: {
        en: "All-inclusive day in open-air safari trucks — rural villages, coffee and cacao plantation tastings, a local school visit, and boogie boarding at a hidden beach. Free hotel pickup from Puerto Plata, Sosúa, and Cabarete; confirm meeting details the day before (~8 hours). One of Puerto Plata's classic full-day cultural adventures.",
        es: "Día todo incluido en camiones safari descubiertos — pueblos rurales, degustación de café y cacao, visita a una escuela local y bodyboard en una playa escondida. Recogida gratuita en hoteles de Puerto Plata, Sosúa y Cabarete; confirma el punto de encuentro el día anterior (~8 horas). Una aventura cultural clásica de Puerto Plata.",
        fr: "Journée tout compris en camions safari découverts — villages ruraux, dégustation café et cacao, visite d'une école locale et bodyboard sur une plage cachée. Prise en charge gratuite aux hôtels de Puerto Plata, Sosúa et Cabarete ; confirmez le point de rendez-vous la veille (~8 h). Une aventure culturelle classique de Puerto Plata.",
      },
    },
  },
  "hideout-christmas-edition-jhon-parra-2026-12-19": {
    callForPricing: true,
    phone: "+18096902559",
    venueSlug: "the-hideout-puerto-plata",
    sourceUrl: "https://www.instagram.com/thehideoutpop/",
  },
  "la-quinta-rosa-goals-girlies-2027-01-09": {
    isFree: false,
    admissionPrice: "US$65",
    venueSlug: "la-quinta-rosa",
    sourceUrl: "https://www.instagram.com/laquintarosapop/",
  },
  "moa-cabrera-rancho-catalina-2026-12-20": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "meclao-feliz-navidad-sebastian-crozz-2026-12-24": {
    callForPricing: true,
    phone: "+18293747028",
    venueSlug: "meclao-rooftop",
    sourceUrl: "https://www.instagram.com/meclaorooftop/",
  },
  "meclao-navidad-pal-pueblo-gaby-luna-2026-12-25": {
    callForPricing: true,
    phone: "+18293747028",
    venueSlug: "meclao-rooftop",
    sourceUrl: "https://www.instagram.com/meclaorooftop/",
  },
  "sambalu-christmas-eve-cafe-meclao-2026-12-24": {
    callForPricing: true,
    phone: "+18099594771",
    venueSlug: "sambalu-puerto-plata",
    sourceUrl: "https://www.instagram.com/sambalu.rd/",
  },
  "front-loop-tyson-soul-saturdays": {
    callForPricing: true,
    phone: "+18495911497",
    venueSlug: "front-loop-cabarete",
    sourceUrl: "https://www.instagram.com/frontloopcab/",
  },
  "cedaky-santa-claus-2026-12-22": {
    isFree: true,
    venueSlug: "cedaky-mall",
    sourceUrl: "https://www.instagram.com/cedakymall/",
  },
  "ibiza-lounge-full-moon-party-2026-12-23": {
    admissionPrice: "RD$500 · Early bird RD$300 (8–9 PM)",
    venueSlug: "ibiza-lounge-cabarete",
    sourceUrl: "https://www.instagram.com/ataby_dr/",
  },
  "groundzero-watson-g-sey-fey-fe-2026-12-27": {
    admissionPrice: "RD$1,000",
    phone: "+18494651313",
    venueSlug: "ground-zero-disco",
    sourceUrl: "https://www.instagram.com/groundzero_disco/",
  },
  "twenty-disco-la-fiesta-darwin-estrella-2026-12-24": {
    callForPricing: true,
    phone: "+18094285049",
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "voyvoy-friday-vibes-davie-b-2026-12-25": {
    isFree: true,
    phone: "+18095710805",
    venueSlug: "voyvoy-cabarete",
    sourceUrl: "https://www.instagram.com/voyvoybar/",
  },
  "altos-afterwork-navidad-jose-gonzalez-2026-12-25": {
    callForPricing: true,
    venueSlug: "altos-afterwork-puerto-plata",
    sourceUrl: "https://www.instagram.com/altosafterwork/",
  },
  "twenty-disco-que-paso-ayer-2026-12-26": {
    callForPricing: true,
    phone: "+18495077676",
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "kaovanny-natura-cabana-2026-12-26": {
    callForPricing: true,
    phone: "+18492147010",
    venueSlug: "natura-cabana",
    sourceUrl: "https://naturacabana.com/events/",
  },
  "exploring-nights-edward-cruz-2027-01-07": {
    isFree: true,
    venueSlug: "anfiteatro-la-puntilla",
    sourceUrl: "https://www.instagram.com/centrohistoricopop/",
  },
  "tiki-bar-catamaran-party-2027-01-23": {
    callForPricing: true,
    venueSlug: "tiki-bar-cabarete",
    sourceUrl: "https://www.instagram.com/tikibarcabarete/",
  },
  "serenade-nye-gala-villa-taina-2026-12-31": {
    isFree: false,
    admissionPrice: "US$72 adult · US$36 child under 12",
    phone: "+18292599314",
    venueSlug: "hotel-villa-taina",
    sourceUrl: "https://www.instagram.com/hotelvillataina/",
  },
  "hideout-jangueo-xmas-roger-santana-2026-12-26": {
    callForPricing: true,
    phone: "+18096902559",
    venueSlug: "the-hideout-puerto-plata",
    sourceUrl: "https://www.instagram.com/thehideoutpop/",
  },
  "front-loop-christmas-dinner-allison-2026-12-25": {
    callForPricing: true,
    phone: "+18495911497",
    venueSlug: "front-loop-cabarete",
    sourceUrl: "https://www.instagram.com/frontloopcab/",
  },
  "ibiza-lounge-noche-de-vinilos-2026-12-25": {
    admissionPrice: "RD$300",
    venueSlug: "ibiza-lounge-cabarete",
    sourceUrl: "https://www.instagram.com/ibizacabarete/",
  },
  "ambar-lounge-merry-christmas-jhon-parra-2026-12-24": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "ambar-lounge-hasta-que-se-acabe-adrian-tineo-2026-12-26": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "twenty-disco-after-christmas-manny-figueroa-2026-12-25": {
    callForPricing: true,
    phone: "+18094285049",
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "kibayo-tides-2026-12-26": {
    isFree: false,
    admissionPrice: "RD$600",
    phone: "+18299726343",
    venueSlug: "kibayo-cabarete",
    sourceUrl: "https://www.instagram.com/kibayocabarete/",
  },
  "nueve-kelvin-gonzalez-2026-12-23": {
    callForPricing: true,
    venueSlug: "nueve-puerto-plata",
    sourceUrl: "https://www.instagram.com/nueve_rd/",
  },
  "d-monchi-noche-stripper-2026-12-25": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "d-monchi-disco-bar",
    sourceUrl: "https://www.instagram.com/dmonchidiscobar/",
  },
  "the-last-drink-party-de-la-persona-2026-12-25": {
    callForPricing: true,
    venueSlug: "the-last-drink",
    sourceUrl: "https://www.instagram.com/the_last_drink_pop/",
  },
  "d-monchi-sabado-de-bandidos-kitipo-2026-12-26": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "d-monchi-disco-bar",
    sourceUrl: "https://www.instagram.com/dmonchidiscobar/",
  },
  "hard-rock-nick-ken-2026-12-26": {
    isFree: true,
    phone: "+18495057778",
    venueSlug: "hard-rock-sosua",
    sourceUrl: "https://www.instagram.com/hardrockcafepuertoplata/",
  },
  "d-monchi-noche-de-soltera-2026-12-28": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "d-monchi-disco-bar",
    sourceUrl: "https://www.instagram.com/dmonchidiscobar/",
  },
  "punto-frio-show-de-strippers-2026-12-24": {
    callForPricing: true,
    phone: "+18099825850",
    venueSlug: "punto-frio-life-bar",
    sourceUrl: "https://www.instagram.com/puntofrio_lifebar/",
  },
  "terraza-isla-deury-2026-12-25": {
    isFree: true,
    venueSlug: "terraza-isla-puerto-plata",
    sourceUrl: "https://www.instagram.com/terrazaisla/",
  },
  "037-bar-crazy-design-2026-12-27": {
    isFree: true,
    phone: "+18497851822",
    venueSlug: "037-bar-restaurant",
    sourceUrl: "https://www.instagram.com/037barrestaurant/",
  },
  "casa-tuva-playa-dorada-black-white-nye-2026-12-31": {
    isFree: false,
    admissionPrice: "US$100 per person · drinks not included",
    phone: "+18093501409",
    venue: "Casa Tuvá Cabarete",
    venueSlug: "casa-tuva-cabarete",
    location: "Cabarete",
    address: "Calle Principal, Punta Goleta, Cabarete 57000",
    lat: 19.759052,
    lng: -70.418831,
    sourceUrl: "https://www.instagram.com/casatuvaplayadorada/",
    title: "Casa Tuvá — Black & White NYE · 31 Dec",
    description:
      "Black & White New Year’s Eve at Casa Tuvá, Calle Principal, Punta Goleta, Cabarete — Thursday 31 December 2026. Italian buffet and DJ Danny Núñez. Dress code Black & White. US$100 per person, drinks not included. Reservations +1 809 350 1409 · Instagram @casatuvaplayadorada. Start time is not printed. Casa Tuvá NYE dinner — not Serenade’s gala buffet the same night at Villa Taina.",
    localized: {
      title: {
        en: "Casa Tuvá — Black & White NYE · 31 Dec",
        es: "Casa Tuvá — Black & White NYE · 31 dic",
        fr: "Casa Tuvá — Black & White NYE · 31 déc",
      },
      description: {
        en: "Black & White New Year’s Eve at Casa Tuvá, Calle Principal, Punta Goleta, Cabarete — Thursday 31 December 2026. Italian buffet and DJ Danny Núñez. Dress code Black & White. US$100 per person, drinks not included. Reservations +1 809 350 1409 · Instagram @casatuvaplayadorada. Start time is not printed. Casa Tuvá NYE dinner — not Serenade’s gala buffet the same night at Villa Taina.",
        es: "Nochevieja Black & White en Casa Tuvá, Calle Principal, Punta Goleta, Cabarete — jueves 31 de diciembre de 2026. Buffet italiano y DJ Danny Núñez. Dress code Black & White. US$100 por persona, bebidas no incluidas. Reservas +1 809 350 1409 · Instagram @casatuvaplayadorada. La hora de inicio no está impresa. Cena de fin de año en Casa Tuvá — no es el buffet de gala de Serenade la misma noche en Villa Taina.",
        fr: "Réveillon Black & White à Casa Tuvá, Calle Principal, Punta Goleta, Cabarete — jeudi 31 décembre 2026. Buffet italien et DJ Danny Núñez. Dress code Black & White. 100 $ US par personne, boissons non comprises. Réservations +1 809 350 1409 · Instagram @casatuvaplayadorada. L’heure de début n’est pas imprimée. Dîner du Nouvel An à Casa Tuvá — pas le buffet de gala de Serenade le même soir à Villa Taina.",
      },
    },
  },
  "ocean-world-terrace-nye-2027-2026-12-31": {
    isFree: true,
    callForPricing: null,
    time: "11:00 PM",
    phone: "+18295219736",
    venueSlug: "ocean-world",
    sourceUrl: "https://www.instagram.com/oceanworldterrace/",
    lineup: [
      "Fireworks",
      "Photo space",
      "360 video until 11 PM",
      "Countdown on the big screen",
    ],
    description:
      "New Year’s Eve party at Ocean World Terrace, Calle Principal #3, Cofresí, Puerto Plata — Thursday 31 December 2026 at 11:00 PM. Free entry. Fireworks, New Year accessories for every guest, a photo space, 360 videos until 11:00 PM, and a countdown on the big screen. No minors after 8:00 PM. Limited capacity; tables first come, first served. Información 829-521-9736 · Instagram @oceanworldterrace. Terrace NYE in Cofresí — not the dolphin-park ticket line, and not Casa Tuvá’s Black & White dinner the same night.",
    localized: {
      description: {
        en: "New Year’s Eve party at Ocean World Terrace, Calle Principal #3, Cofresí, Puerto Plata — Thursday 31 December 2026 at 11:00 PM. Free entry. Fireworks, New Year accessories for every guest, a photo space, 360 videos until 11:00 PM, and a countdown on the big screen. No minors after 8:00 PM. Limited capacity; tables first come, first served. Información 829-521-9736 · Instagram @oceanworldterrace. Terrace NYE in Cofresí — not the dolphin-park ticket line, and not Casa Tuvá’s Black & White dinner the same night.",
        es: "Fiesta de Nochevieja en Ocean World Terrace, Calle Principal #3, Cofresí, Puerto Plata — jueves 31 de diciembre de 2026 a las 11:00 PM. Entrada gratis. Fuegos artificiales, accesorios de año nuevo para todos los invitados, espacio para fotos, videos en giro 360 hasta las 11:00 PM y conteo regresivo en pantalla grande. No aceptan menores después de las 8:00 PM. Cupo limitado; mesas por orden de llegada. Información 829-521-9736 · Instagram @oceanworldterrace. Nochevieja en la terraza de Cofresí — no es la taquilla del parque de delfines, ni la cena Black & White de Casa Tuvá la misma noche.",
        fr: "Soirée du Nouvel An à Ocean World Terrace, Calle Principal #3, Cofresí, Puerto Plata — jeudi 31 décembre 2026 à 23 h. Entrée gratuite. Feux d’artifice, accessoires du Nouvel An pour tous les invités, espace photo, vidéos 360 jusqu’à 23 h et compte à rebours sur grand écran. Pas de mineurs après 20 h. Capacité limitée ; tables par ordre d’arrivée. Información 829-521-9736 · Instagram @oceanworldterrace. Réveillon sur la terrasse de Cofresí — pas la billetterie du parc des dauphins, ni le dîner Black & White de Casa Tuvá le même soir.",
      },
    },
  },
  "rancho-catalina-sarah-graciano-2026-12-27": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
  "tiki-bar-christmas-poche-2026-12-25": {
    callForPricing: true,
    venueSlug: "tiki-bar-cabarete",
    sourceUrl: "https://www.instagram.com/tikibarcabarete/",
  },
  "cheers-jess-root-live-2026-12-26": {
    callForPricing: true,
    venueSlug: "cheers-bar-sosua",
    sourceUrl: "https://www.instagram.com/cheers_bar__and_grill/",
  },
  "lokuras-pop-los-waristiky-2026-12-27": {
    isFree: true,
    venueSlug: "lokuras-pop",
    sourceUrl: "https://www.instagram.com/lokuraspop/",
  },
  "los-primos-new-year-2027-dj-choco-2026-12-31": {
    callForPricing: true,
    venueSlug: "los-primos-disco-bar-maimon",
    sourceUrl: "https://www.instagram.com/losprimosdiscobar_/",
  },
  "front-loop-yvonnes-band-beach-concert-2026-12-29": {
    callForPricing: true,
    phone: "+18495911497",
    venueSlug: "front-loop-cabarete",
    sourceUrl: "https://www.instagram.com/frontloopcab/",
  },
  "ashley-bar-lounge-dj-flacome-2026-12-27": {
    callForPricing: true,
    phone: "+18095718169",
    venueSlug: "ashley-bar-and-lounge-luperon",
    sourceUrl: "https://www.instagram.com/ashley_bar_and_lounge/",
  },
  "ambar-lounge-new-year-on-top-2026-12-31": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "chameleon-welcome-2027-yoan-retro-2027-01-02": {
    admissionPrice: "RD$500",
    phone: "+18299942304",
    venueSlug: "chameleon-sport-bar",
    sourceUrl: "https://www.instagram.com/chameleonsportbar/",
  },
  "lokuras-pop-chiche-almonte-2027-01-03": {
    isFree: true,
    phone: "+18095868052",
    venueSlug: "lokuras-pop",
    sourceUrl: "https://www.instagram.com/lokuraspop/",
  },
  "ambar-lounge-the-end-bandoleras-2026-12-30": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "aura-dj-christoo-nye-2026-12-31": {
    callForPricing: true,
    phone: "+18297870140",
    venueSlug: "aura-beach-club-cabarete",
    sourceUrl: "https://www.instagram.com/auracabarete/",
  },
  "toscana-nightclub-party-de-despedida-nye-2026-12-31": {
    callForPricing: true,
    venueSlug: "toscana-nightclub",
    sourceUrl: "https://www.instagram.com/toscana_bar_and_lounge/",
  },
  "hideout-save-the-date-2027-01-02": {
    callForPricing: true,
    phone: "+18096902559",
    venueSlug: "the-hideout-puerto-plata",
    sourceUrl: "https://www.instagram.com/thehideoutpop/",
  },
  "plaza-sinfonica-juvenil-ano-nuevo-2027-01-01": {
    isFree: true,
    venueSlug: "plaza-independencia",
    sourceUrl: "https://www.instagram.com/miavisiontv/",
  },
  "ojo-welcome-2027-nye-2026-12-31": {
    callForPricing: true,
    phone: "+18297458811",
    venueSlug: "lax-cabarete",
    sourceUrl: "https://www.instagram.com/ojoclubcabarete/",
  },
  "the-last-drink-los-de-la-vibra-2027-01-01": {
    callForPricing: true,
    venueSlug: "the-last-drink",
    sourceUrl: "https://www.instagram.com/the_last_drink_pop/",
  },
  "aruma-fiesta-fin-de-ano-2026-12-31": {
    callForPricing: true,
    phone: "+18294053888",
    venueSlug: "aruma-lounge-sosua",
    sourceUrl: "https://www.instagram.com/arumalounge/",
  },
  "disco-club-happy-new-year-party-2026-12-31": {
    callForPricing: true,
    phone: "+18295639469",
    venueSlug: "disco-club-brugal",
    sourceUrl: "https://www.instagram.com/latindiscoclubpp/",
  },
  "meclao-happy-new-year-sebastian-crozz-chris-plasencia-2026-12-31": {
    callForPricing: true,
    phone: "+18293747028",
    venueSlug: "meclao-rooftop",
    sourceUrl: "https://www.instagram.com/meclaorooftop/",
  },
  "d-monchi-new-year-2027-dj-kitipo-2026-12-31": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "d-monchi-disco-bar",
    sourceUrl: "https://www.instagram.com/dmonchidiscobar/",
  },
  "d-monchi-viernes-stripper": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "d-monchi-disco-bar",
    sourceUrl: "https://www.instagram.com/dmonchidiscobar/",
  },
  "toscana-welcome-2027-dj-choco-2027-01-01": {
    callForPricing: true,
    venueSlug: "toscana-nightclub",
    sourceUrl: "https://www.instagram.com/toscana_bar_and_lounge/",
  },
  "ibiza-lounge-nye-gino-le-noir-2026-12-31": {
    admissionPrice: "RD$200",
    venueSlug: "ibiza-lounge-cabarete",
    sourceUrl: "https://www.instagram.com/groovara.events/",
  },
  "ibiza-lounge-golden-groove-2027-01-02": {
    admissionPrice: "RD$200",
    venueSlug: "ibiza-lounge-cabarete",
    sourceUrl: "https://www.instagram.com/ibizacabarete/",
  },
  "d-monchi-sabado-prendio-junier-lockward-2027-01-02": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "d-monchi-disco-bar",
    sourceUrl: "https://www.instagram.com/dmonchidiscobar/",
  },
  "d-monchi-sin-limites-dj-real-2027-01-03": {
    callForPricing: true,
    phone: "+18298484259",
    venueSlug: "d-monchi-disco-bar",
    sourceUrl: "https://www.instagram.com/dmonchidiscobar/",
  },
  "playa-cabarete-simpaticos-quimico-2027-01-04": {
    callForPricing: true,
    sourceUrl: "https://www.instagram.com/cabarete.com.do/",
  },
  "037-bar-pedrito-reynoso-banda-sin-limites-2027-01-02": {
    isFree: true,
    phone: "+18497851822",
    venueSlug: "037-bar-restaurant",
    sourceUrl: "https://www.instagram.com/037barrestaurant/",
  },
  "gypsy-bowls-allison-sade-2027-01-03": {
    callForPricing: true,
    phone: "+18299454543",
    venueSlug: "gypsy-bowls-cabarete",
    sourceUrl: "https://www.instagram.com/gypsybowls/",
  },
  "ibiza-lounge-afro-house-aldenkings-taif-2027-01-08": {
    venueSlug: "ibiza-lounge-cabarete",
    sourceUrl: "https://www.instagram.com/ibizacabarete/",
  },
  "trolley-pop-arranca-2027-sosua-2027-01-08": {
    callForPricing: true,
    phone: "+18097698732",
    venueSlug: "trolley-city-tours",
    sourceUrl: "https://www.instagram.com/trolleycitytours/",
  },
  "crew-heaven-ano-nuevo-junier-lockward-2027-01-01": {
    callForPricing: true,
    phone: "+18299295566",
    venueSlug: "crew-heaven-restaurant",
    sourceUrl: "https://www.instagram.com/crewheavenpop/",
  },
  "ambar-lounge-the-first-marbel-solis-2027-01-02": {
    callForPricing: true,
    phone: "+18097818677",
    venueSlug: "ambar-lounge-pop",
    sourceUrl: "https://www.instagram.com/ambarloungepop/",
  },
  "twenty-disco-not-sleep-jhnx-parra-2027-01-02": {
    callForPricing: true,
    phone: "+18492817727",
    venueSlug: "twenty-disco-lounge",
    sourceUrl: "https://www.instagram.com/twenty_disco_lounge/",
  },
  "rancho-catalina-emileni-francisco-2027-01-03": {
    isFree: true,
    phone: "+18097813737",
    venueSlug: "rancho-catalina-puerto-plata",
    sourceUrl: "https://www.instagram.com/rancholacatalina/",
  },
};
const CURATED_EVENT_PATCHES: Record<string, CuratedPatch> = {
  "18th-annual-cabarete-butterfly-effect": {
    sourceUrl: "https://www.cabaretebutterflyeffect.com/",
    ticketUrl:
      "https://www.eventbrite.ca/e/18th-annual-cabarete-butterfly-effect-tickets-1568174655609",
    venue: "Kite Beach & Cabarete town",
    address: "Carretera 5",
    location: "Cabarete",
    endDate: "2026-07-11",
    venueSlug: "kite-beach",
    description:
      "Five-day women's watersports festival across Cabarete (Jul 7–11): SUP clinics, yoga, beach cleanup, catamaran cruise, and the signature river paddle. See the official site for schedule and registration.",
    localized: {
      description: {
        en: "Five-day women's watersports festival across Cabarete (Jul 7–11): SUP clinics, yoga, beach cleanup, catamaran cruise, and the signature river paddle. See the official site for schedule and registration.",
        es: "Festival de cinco días de deportes acuáticos para mujeres en Cabarete (7–11 jul): clínicas de SUP, yoga, limpieza de playa, crucero en catamarán y la travesía en remo por el río. Consulta el sitio oficial para horarios e inscripción.",
        fr: "Festival de sports nautiques pour femmes sur cinq jours à Cabarete (7–11 juil.) : cliniques SUP, yoga, nettoyage de plage, croisière en catamaran et la traversée emblématique en paddle sur la rivière. Voir le site officiel pour le programme et l'inscription.",
      },
    },
  },
};

export function eventCuratedKey(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}

/** Stable key for saved events — survives ingest id changes. */
export const eventSaveKey = eventCuratedKey;

/**
 * Santa Fe day-pass policy switch (@santafesov, Sep 2026).
 * Overlay beats a stale Firebase ingest; copy swaps on the effective date so
 * we do not need a second commit on 12 Oct.
 */
export const SANTA_FE_NEW_RATES_FROM = "2026-10-12";
const SANTA_FE_DAY_PASS_ID = "santa-fe-sov-day-pass";

const SANTA_FE_RATES_UNTIL_OCT_11: CuratedPatch = {
  description:
    "Oceanfront recreation club inside Sosúa Ocean Village — colonial fortress, pools, waterfalls, and the Santa Maria ship restaurant (Mexican/Asian/Dominican). Through 11 Oct 2026: weekdays 10:00 AM–7:00 PM; weekends and holidays 11:00 AM–9:00 PM; the day pass is consumable at the restaurant/bar. From 12 Oct 2026: daily 10:00 AM–7:00 PM; non-consumable rates (weekdays adults RD$1,000 / kids RD$800; weekends & holidays adults RD$1,200 / kids RD$1,000); outside food and drinks allowed. Buy at pasadia.santafe.do. This is not Restaurant Maria.",
  localized: {
    description: {
      en: "Oceanfront recreation club inside Sosúa Ocean Village — colonial fortress, pools, waterfalls, and the Santa Maria ship restaurant (Mexican/Asian/Dominican). Through 11 Oct 2026: weekdays 10:00 AM–7:00 PM; weekends and holidays 11:00 AM–9:00 PM; the day pass is consumable at the restaurant/bar. From 12 Oct 2026: daily 10:00 AM–7:00 PM; non-consumable rates (weekdays adults RD$1,000 / kids RD$800; weekends & holidays adults RD$1,200 / kids RD$1,000); outside food and drinks allowed. Buy at pasadia.santafe.do. This is not Restaurant Maria.",
      es: "Club recreativo frente al mar dentro de Sosúa Ocean Village — fortaleza colonial, piscinas, cascadas y el restaurante-barco Santa Maria (mexicana/asiática/dominicana). Hasta el 11 oct 2026: lunes a viernes 10:00 AM–7:00 PM; fines de semana y feriados 11:00 AM–9:00 PM; el day pass es consumible en restaurante/bar. Desde el 12 oct 2026: todos los días 10:00 AM–7:00 PM; tarifas no consumibles (entre semana adultos RD$1,000 / niños RD$800; fines de semana y feriados adultos RD$1,200 / niños RD$1,000); puedes traer comida y bebidas. Compra en pasadia.santafe.do. No es Restaurant Maria.",
      fr: "Club océanfront dans Sosúa Ocean Village — forteresse coloniale, piscines, cascades et le restaurant-bateau Santa Maria (mexicain/asiatique/dominicain). Jusqu’au 11 oct. 2026 : lun–ven 10 h–19 h ; week-ends et fériés 11 h–21 h ; le day pass est consommable au restaurant/bar. À partir du 12 oct. 2026 : tous les jours 10 h–19 h ; tarifs non consommables (semaine adultes RD$1,000 / enfants RD$800 ; week-ends et fériés adultes RD$1,200 / enfants RD$1,000) ; nourriture et boissons personnelles autorisées. Achetez sur pasadia.santafe.do. Ce n’est pas Restaurant Maria.",
    },
  },
};

const SANTA_FE_RATES_FROM_OCT_12: CuratedPatch = {
  time: "10:00 AM – 7:00 PM",
  description:
    "Oceanfront recreation club inside Sosúa Ocean Village — colonial fortress, pools, waterfalls, and the Santa Maria ship restaurant (Mexican/Asian/Dominican). Open daily 10:00 AM–7:00 PM. Non-consumable day pass: weekdays adults RD$1,000 / kids RD$800; weekends and holidays adults RD$1,200 / kids RD$1,000. Outside food and drinks allowed. Buy at pasadia.santafe.do. This is not Restaurant Maria.",
  localized: {
    description: {
      en: "Oceanfront recreation club inside Sosúa Ocean Village — colonial fortress, pools, waterfalls, and the Santa Maria ship restaurant (Mexican/Asian/Dominican). Open daily 10:00 AM–7:00 PM. Non-consumable day pass: weekdays adults RD$1,000 / kids RD$800; weekends and holidays adults RD$1,200 / kids RD$1,000. Outside food and drinks allowed. Buy at pasadia.santafe.do. This is not Restaurant Maria.",
      es: "Club recreativo frente al mar dentro de Sosúa Ocean Village — fortaleza colonial, piscinas, cascadas y el restaurante-barco Santa Maria (mexicana/asiática/dominicana). Abierto todos los días 10:00 AM–7:00 PM. Day pass no consumible: entre semana adultos RD$1,000 / niños RD$800; fines de semana y feriados adultos RD$1,200 / niños RD$1,000. Puedes traer comida y bebidas. Compra en pasadia.santafe.do. No es Restaurant Maria.",
      fr: "Club océanfront dans Sosúa Ocean Village — forteresse coloniale, piscines, cascades et le restaurant-bateau Santa Maria (mexicain/asiatique/dominicain). Ouvert tous les jours 10 h–19 h. Day pass non consommable : semaine adultes RD$1,000 / enfants RD$800 ; week-ends et fériés adultes RD$1,200 / enfants RD$1,000. Nourriture et boissons personnelles autorisées. Achetez sur pasadia.santafe.do. Ce n’est pas Restaurant Maria.",
    },
  },
};

function applySantaFeOct2026Rates(event: Event, today: string): Event {
  if (event.id !== SANTA_FE_DAY_PASS_ID) return event;
  const patch =
    today < SANTA_FE_NEW_RATES_FROM
      ? SANTA_FE_RATES_UNTIL_OCT_11
      : SANTA_FE_RATES_FROM_OCT_12;
  return mergeCuratedPatch(event, patch);
}

export function applyCuratedEventPatch(
  event: Event,
  now: Date = new Date(),
): Event {
  const patch =
    CURATED_EVENT_BY_ID[event.id] ??
    CURATED_EVENT_PATCHES[eventCuratedKey(event.title)];
  const patched = patch ? mergeCuratedPatch(event, patch) : event;
  const today = localDateISO(now);
  return applyActiveEditorialClosure(
    applySantaFeOct2026Rates(patched, today),
    today,
  );
}

function mergeCuratedPatch(event: Event, patch: CuratedPatch): Event {
  const { localized: localizedPatch, ...fields } = patch;
  const applied = Object.fromEntries(
    Object.entries(fields).filter(([, value]) => value !== null),
  ) as Partial<Event>;
  const merged: Event = { ...event, ...applied };

  for (const [key, value] of Object.entries(fields)) {
    if (value === null) {
      delete merged[key as keyof Event];
    }
  }

  if (localizedPatch) {
    merged.localized = {
      title: { ...event.localized?.title, ...localizedPatch.title },
      description: {
        ...event.localized?.description,
        ...localizedPatch.description,
      },
    };
    if (localizedPatch.description?.en) {
      merged.description = localizedPatch.description.en;
    }
  }

  return merged;
}

export function applyCuratedEventPatches(
  events: Event[],
  now: Date = new Date(),
): Event[] {
  return events.map((event) => applyCuratedEventPatch(event, now));
}

/** Fallback ids to upsert into Firebase (see fallback-events). */
export const CURATED_SEED_EVENT_IDS = [
  "el-colibri-karaoke-battle-2026",
  "sunset-night-party-playa-encuentro-2026-07-25",
] as const;
