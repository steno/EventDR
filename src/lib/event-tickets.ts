import type { Event } from "./types";

const TICKET_HOSTS = [
  "todotickets.do",
  "tix.do",
  "eventbrite.com",
  "eventbrite.es",
  "eventbrite.ca",
  "eventbrite.co.uk",
  "ticketmaster.com",
  "ticketmaster.es",
  "fareharbor.com",
  "shop.oceanworld.net",
  "chukka.com",
  "rezdy.com",

  "uepatickets.com",
  "viator.com",
  "getyourguide.com",
  "forms.gle",
  "docs.google.com",
  "boletu.com",
  "smartticket.com.do",
  "cabaretestandup.com",
  "local-experiences.iberostar.com",
  "granventanahotel.com",
  "resortpass.com",
];

/** Curated ticket / booking URLs for seed events (verified on official sites). */
export const CURATED_TICKET_URLS: Record<string, string> = {
  // Concerts & ticketed shows (todotickets.do)
  "lil-naay-2026-07-17": "https://todotickets.do/events/lil-naay",
  "lena-dardelet-aura-beach-club-2026-07-24":
    "https://tix.do/event/PororoyLenaDardeletdeaquipallaencabarete-1",
  "sunset-night-party-playa-encuentro-2026-07-25":
    "https://tix.do/event/SUNSETNIGTHPARTYONEEVENTTWOEXPERIENCES-1",
  "silent-run-5k-2026-07-25": "https://boletu.com/event/silent-run-5k",
  "cabarete-run-festival-5k-2026-11-08":
    "https://www.smartticket.com.do/show-event?idEvent=344",
  "cabarete-stand-up-vol-2-2026-10-24": "https://www.cabaretestandup.com/",
  "cabarete-stand-up-vol-3-2026-11-21": "https://www.cabaretestandup.com/",
  "atleticos-pp-vs-capitanes-2026-07-11":
    "https://todotickets.do/events/3-atleticos-vs-capitanes-de-salcedo-11-de-julio",
  "atleticos-pp-vs-mangueros-2026-07-17":
    "https://todotickets.do/events/4-atleticos-vs-mangueros-de-bani-17-de-julio",
  "atleticos-pp-vs-mineros-2026-07-31":
    "https://todotickets.do/events/5-atleticos-vs-mineros-31-de-julio",
  "atleticos-pp-vs-granjeros-2026-08-02":
    "https://todotickets.do/events/6-atleticos-vs-granjeros-02-de-agosto",
  "atleticos-pp-vs-bravos-2026-08-07":
    "https://todotickets.do/events/7-atleticos-vs-bravos-de-la-vega-07-de-agosto",
  "atleticos-pp-vs-reales-2026-08-09":
    "https://todotickets.do/events/8-atleticos-vs-reales-09-de-agosto",
  "atleticos-pp-vs-arroceros-2026-08-22":
    "https://todotickets.do/events/9-atleticos-vs-arroceros-22-de-agosto",
  "atleticos-pp-vs-capitanes-2026-08-28":
    "https://todotickets.do/events/10-atleticos-vs-capitanes-de-salcedo-28-de-agosto",

  "ambar-lounge-reggaeton-la-residencia-2026-12-10": "https://v3.tix.do/",
  "aura-blanco-camilo-taveras-2026-12-19": "https://v3.tix.do/events/blanco",
  "efata-music-show-2026-12-18":
    "https://uepatickets.com/tickets/es/listaEventos",

  // Workshops & festivals (Eventbrite)
  "sosua-10k-road-race-2026": "https://www.sdctickets.do/detail/479",
  "puerto-plata-poker-experience-2026": "https://www.clsop.com/",
  "aventurate-rd-2026": "https://feriaaventuraterd.com/registro",
  "los-event-trilogy-2026-09-03":
    "https://www.trilogylosevent.com/event-details/los-getaway-2026-puerto-plata-dominican-republic",
  "ingest-make-authentic-espadrilles-in-puerto-plata":
    "https://www.eventbrite.es/e/make-authentic-espadrilles-in-puerto-plata-tickets-1981840949630",
  "ingest-18th-annual-cabarete-butterfly-effect":
    "https://www.eventbrite.ca/e/18th-annual-cabarete-butterfly-effect-tickets-1568174655609",
  "ingest-1783371784615-0-18th-annual-cabarete-butterfly-effect":
    "https://www.eventbrite.ca/e/18th-annual-cabarete-butterfly-effect-tickets-1568174655609",
  "ingest-asa-survival-series-cdf-vs-dracos-game-1":
    "https://www.eventbrite.co/e/asa-survival-series-cdf-vs-dracos-vip-game-1-pass-tickets-1993538455184",
  "ingest-asa-survival-series-cdf-vs-dracos-game-2":
    "https://www.eventbrite.co/e/asa-survival-series-cdf-vs-dracos-vip-game-2-pass-tickets-1993540908522",
  "ingest-asa-survival-series-cdf-vs-dracos-game-3":
    "https://www.eventbrite.co/e/asa-survival-series-cdf-vs-dracos-vip-game-3-pass-tickets-1993541033897",
  "ingest-asa-survival-series-cdf-vs-dracos-game-4":
    "https://www.eventbrite.co/e/asa-survival-series-cdf-vs-dracos-vip-series-pass-tickets-1993541200395",
  "ingest-asa-survival-series-cdf-vs-dracos-game-5":
    "https://www.eventbrite.co/e/asa-survival-series-cdf-vs-dracos-vip-series-pass-tickets-1993541200395",

  // Attractions with official online booking
  "ocean-world-daily": "https://shop.oceanworld.net/",
  "monkeyland-puerto-plata-daily":
    "https://fareharbor.com/embeds/book/runnersadventures/items/89951/calendar/",
  "charcos-damajagua-daily": "https://27charcos.com/reservas/",
  "tabacalera-cremo-rolling-experience":
    "https://cremocigars.com/dr/cigar-rolling-experience/#book",
  "coconut-cove-ocean-zipline-daily":
    "https://chukka.com/dominican-republic/ocean-outpost-coconut-cove/321224",

  "outback-safari-daily":
    "https://www.sightseeing.com/packages/outback-safari-adventure-tour-from-puerto-plata/",
  "iberostar-costa-dorada-day-pass":
    "https://local-experiences.iberostar.com/en/dominican-republic/puerto-plata/puerto-plata/iberostar-waves-costa-dorada/all-inclusive-day-pass",
  "gran-ventana-day-pass":
    "https://www.granventanahotel.com/es/paquetes/day-pass/",
  "cofresi-palm-day-pass":
    "https://www.resortpass.com/hotels/cofresi-palm-beach-spa-resort",
  "grecialandia-daily":
    "https://widgets.bokun.io/online-sales/d5bb2f64-ceeb-4e89-bf71-3bacdc759680/experience/932046",
};

/**
 * Door/admission prices for attractions without online checkout.
 * Verify on official sites — DR museum fees change occasionally.
 */
export const CURATED_ADMISSION_PRICES: Record<string, string> = {
  // Concerts & ticketed shows
  "lil-naay-2026-07-17": "RD$700",
  "cabarete-stand-up-vol-2-2026-10-24": "RD$600",
  "cabarete-stand-up-vol-3-2026-11-21": "RD$1,200",
  "playa-riviera-halloween-show-2026-10-31": "RD$250",
  "disco-club-la-mas-doll-2026-10-02": "RD$600",
  "blue-ice-halloween-chimbala-2026-10-31": "RD$1,500",
  "twenty-disco-kiry-curu-2026-10-16": "RD$600",
  "jennifer-nadal-pilates-anfiteatro-2026-10-24": "RD$800",
  "jump-fit-rosa-beard-over-club-2026-10-31": "RD$2,500",
  "proyecto-x-el-calabozo-2026-10-31": "RD$1,500",
  "groundzero-viral-sosua-birthday-2026-11-01": "RD$200",
  "amarea-one-last-escape-2026-11-07": "from RD$1,000",
  "amarea-rooftop-closing-aura-2026-11-08": "from RD$1,000",

  // Museums & historic sites (door price)
  "museo-ambar-weekdays": "RD$250",
  "museo-ambar-saturday": "RD$250",
  "sosua-jewish-museum-hours": "RD$100",
  "castillo-mundo-king-daily": "RD$300",
  "fortaleza-san-felipe-daily": "RD$100",
  "templo-de-las-americas-daily": "RD$120",
  "gregorio-luperon-museum": "RD$50",
  "la-confluencia-museum-daily": "RD$200",
  "macorix-house-of-rum": "US$8",

  // Adventure & tours (typical walk-up / operator rate)
  "hacienda-cufa-cacao-tour": "from RD$400",
  "rio-sonador-finca-papirucho": "RD$200",
  "fun-city-daily": "from RD$200",
  "cayo-arena-tours-daily": "from US$55",
  "sosua-diving-adventures-daily": "from US$35",
  "liquid-blue-watersports-daily": "from US$25",

  // Factory tours & classes
  "vivonte-cigar-factory-weekdays": "US$20",
  "vivonte-cigar-factory-saturday": "US$20",
  "natura-cabana-yoga-daily": "US$15",
  "liquid-blue-sunrise-yoga": "from US$15",
  "ingest-make-authentic-espadrilles-in-puerto-plata": "from €99.90",

  // Tournament registration (official club page)
  "puerto-plata-golf-classic-2026": "US$210",
  "sosua-10k-road-race-2026": "RD$500",
  "pop-cinemas-week-2026-08-20": "RD$300",
  "pop-cinemas-week-2026-09-11": "RD$300",
  "pop-cinemas-week-2026-09-17": "RD$300",
  "pop-cinemas-week-2026-10-08": "RD$300",
  "pop-cinemas-week-2026-10-15": "RD$300",
  "ivan-garcia-tierra-de-paso-2026-10-15": "RD$500",
  "el-cuarteto-terrible-zona-acapella-2026-09-27": "Free",
  "chiche-almonte-zona-acapella-2026-10-04": "Free",
  "camara-almuerzo-codigo-penal-2026-10-22": "RD$3,500",
  "teleferico-inicio-obras-2026-10-03": "Free",
  "wingo-bogota-inauguration-2026-11-06": "Free",
  "serenade-dominican-night-villa-taina-weekly": "RD$952",
  "serenade-mongolian-night-villa-taina-weekly": "RD$906",
  "love-does-cocktails-solidarity-2026-09-04": "RD$2,000",
  "hard-rock-catrinas-halloween-2026-10-31": "RD$1,000",
  "somnia-06-after-dark-hard-rock-2026-11-06": "RD$1,000",
  "hard-rock-the-king-mj-2026-09-19": "RD$1,300",
  "kaovanny-hard-rock-2026-11-20": "RD$500",
  "ocean-world-terrace-rubio-manon-2026-12-04": "RD$1,000",
  "ocean-world-terrace-graduation-bash-2026-11-20": "RD$200",
  "casa-balcon-cooltura-mexico-eterno-2026-11-20": "RD$2,500",
  "puerto-plata-poker-experience-2026": "Main Event US$900 buy-in",
  "los-event-trilogy-2026-09-03": "from US$875",
};

/** Ticketed shows with variable pricing — contact the venue (no fixed door rate). */
export const CURATED_CALL_FOR_PRICING = new Set<string>([
  "aruma-flotando-party-2026-11-08",
  "aruma-jueves-karaoke",
  "geek-fest-pasarela-cosplay-navidad-2026-12-13",
  "voramar-bbq-night-jac-2026-11-06",
  "aleva-color-vibe-la-lola-2026-12-20",
  "masters-surf-reunion-opening-natura-2026-11-06",
  "womens-reconnection-kite-camp-2026",
  "inicio-del-campamento-pp-2026",
  "rumble-in-paradise-12",
  "rumble-in-paradise-13",
  "charco-los-militares-daily",
  "la-rejoya-trek",
  "ingest-hidden-river-kayak-adventure",
  // Club / DJ / dance nights — cover or class fee often applies
  "ojo-weekend-dj-parties",
  "ojo-latin-night-thursday",
  "ojo-pal-mambo-tuesday",
  "d-classico-merengue-nights",
  "el-parq-latin-friday",
  "atlantico-fc-vs-delfines-2026-08-22",
  "ambar-lounge-reggaeton-2026-09-17",
  "ambar-lounge-bandoleras-2026-09-18",
  "ambar-lounge-bandoleras-2026-10-02",
  "ambar-lounge-bandoleras-2026-10-09",
  "ambar-lounge-bandoleras-2026-10-23",
  "ambar-lounge-bandoleras-2026-10-30",
  "ambar-lounge-house-of-fear-2026-10-31",
  "disco-club-gogo-dancers-2026-10-29",
  "tiki-bar-flowdance-2026-10-30",
  "twenty-disco-caballitos-mao-2026-11-01",
  "la-chabola-tuesday-jam",
  "caribbean-surf-junior-puntilla-2026-11-14",
  "caribbean-surf-junior-encuentro-2026-12-27",
  "ambar-lounge-adrian-tineo-2026-09-19",
  "ambar-lounge-emil-roman-2026-09-26",
  "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17",
  "ambar-lounge-gaby-luna-2026-10-03",
  "ambar-lounge-perreo-negro-2026-10-10",
  "ambar-lounge-too-noise-2026-10-17",
  "meclao-reggaeton-dj-yosma-2026-10-09",
  "meclao-tulum-after-dark-sebastian-crozz-2026-10-10",
  "meclao-old-school-tropical-dj-choco-2026-10-16",
  "disco-club-halloween-2026-10-30",
  "aura-disco-dj-melvin-2026-09-19",
  "aura-disco-dj-christo-2026-09-26",
  "meclao-house-friday-2026-09-18",
  "meclao-house-friday-2026-09-25",
  "meclao-chris-plasencia-2026-09-26",
  "disco-club-on-fire-night-2026-10-01",
  "disco-club-gogo-dancers-2026-10-08",
  "disco-club-viernes-salsero-2026-10-09",
  "natura-cabana-halloween-2026-10-31",
  "groundzero-bulin47-2026-11-06",
  "la-lola-back-to-northside-2026-07-04",
  "geek-fest-rd-2026-09-20",
  "festival-presidente-2026-10-03",
  "casa-coco-summer-acoustics-ed-mahon-2026-10-03",
  "kaovanny-agua-natura-cabana-2026-11-28",
  "elias-serulle-villa-taina-2026-10-24",
  "ambar-lounge-bandoleras-2026-11-13",
  "ambar-lounge-carlos-rivera-2026-11-14",
  "ambar-lounge-reggaeton-la-residencia-2026-12-03",
  "ambar-lounge-reggaeton-la-residencia-2026-12-10",
  "ambar-lounge-reggaeton-la-residencia-2026-12-17",
  "ambar-lounge-reggaeton-la-residencia-2026-12-25",
  "twenty-disco-adrian-tineo-darwin-estrella-2026-11-14",
  "aura-alice-wonderland-2026-11-14",
  "aura-galactic-nights-christoo-2026-11-28",
  "toscana-nightclub-gran-apertura-2026-12-04",
  "toscana-nightclub-jacob-henriquez-2026-12-05",
  "chameleon-sunday-on-fire-yosma-2026-11-15",
  "goddess-francesca-samuele-2026-11-27",
  "chameleon-mananitas-kreizy-k-2026-12-05",
  "groundzero-omega-2026-12-18",
]);

/**
 * Confirmed free *admission* (no cover / no ticket).
 * Restaurants and bars belong here when entry is free — ordering food or drinks
 * does not make the listing "paid." Use CURATED_CALL_FOR_PRICING / tickets for
 * cover charges, door fees, and ticketed shows.
 */
export const CURATED_FREE_EVENTS = new Set<string>([
  "disco-club-halloween-weekend-2026-10-31",
  "latin-disco-semaforo-yeffrey-estrella-2026-11-20",
  "latin-disco-white-party-flaco-mc-2026-11-27",
  "lokuras-pop-caballitos-padre-jr-2026-12-06",
  "terraza-isla-caballitos-mao-2026-12-04",
  "twenty-disco-pijama-christmas-2026-12-04",
  "twenty-disco-pijama-dj-yosma-2026-12-11",
  "twenty-disco-sabado-de-velocidad-2026-12-12",
  "el-kaoba-cabarete-a-traves-de-sus-ojos-2026-12-16",
  "estudio-crea-open-house-hecho-aqui-2026-12-12",
  "voyvoy-trivia-thursday",
  "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25",
  "chiche-almonte-vinoteca-2026-11-28",
  "salsa-sobre-las-olas-anfiteatro-2026-12-05",
  // Festivals & public
  "voyvoy-soft-reopening-sunset-2026-10-09",
  "voyvoy-soft-reopening-saturday-2026-10-10",
  "voyvoy-soft-reopening-sunday-2026-10-11",
  "cabarete-classic-2026",
  "puerto-plata-carnaval-2026",

  "costambar-beach-fitness",
  "trillo-la-guaita-long-beach-2026-09-24",
  "el-colibri-karaoke-battle-2026",
  "el-colibri-atrevete-saturdays",
  "feria-artesanal-verano-2026",
  "natura-market-moto-2026-09-19",
  "natura-market-2026-10-04",
  "licor-lab-car-show-2026-10-10",
  "teleferico-inicio-obras-2026-10-03",
  "end-blackouts-protest-plaza-independencia-2026-11-05",
  "petit-francois-18-anos-2026-11-06",
  "mercadillo-fest-la-quinta-rosa-2026-12-19",
  "christmas-popup-market-calle-sombrillas-2026-12-20",
  "parada-el-choco-los-frescos-aperitivo-2026-11-03",
  "vinoteca-banda-sin-limite-2026-11-14",
  "wingo-bogota-inauguration-2026-11-06",
  "ocean-world-terrace-old-school-2026-10-17",
  "cedaky-mall-stand-solidario-2026-10-15",
  "cedaky-mall-feria-numismatica-2026-10-31",
  "cafe-meclao-rancho-catalina-2026-10-18",
  "eat-street-market-ocean-one-2026-09-27",
  "imbert-mercedes-patronales-2026",
  "guananico-san-miguel-patronales-2026",
  // Restaurant / dining nights — free to enter; pay for what you order
  "la-casita-papi-beach-dining",
  "el-cocotazo-cafe-beach-dining",
  "crazy-lobster-beach-dining",
  "don-limon-beach-dining",
  "los-tres-cocos-dinner",
  "sosua-food-market-daily",
  "sosua-food-market-oktoberfest-tropical-2026-10-17",
  "sosua-food-market-halloween-cine-2026-10-31",
  "hms-valeria-spanish-saturday",
  "hms-valeria-domingo-dominicano",
  "sancocho-sabados-pingui",
  "paella-pop-el-pueblito",
  // Open mic / karaoke / pickup
  "la-chabola-wednesday-open-mic",
  "el-carey-karaoke-mujeres-monday",
  "el-carey-bohemian-wednesday",
  "el-carey-sabado-de-son",
  "el-carey-weekend-nightlife",
  "tasty-food-park-karaoke-wednesday",
  "hard-rock-karaoke-wednesday",
  "hard-rock-route-5-live-2026-12-05",
  "hard-rock-morir-sonando-2026-12-12",
  "ocean-winds-karaoke-nights",
  "petit-francois-friday-karaoke",
  "petit-francois-halloween-2026-10-30",
  "chill-and-grill-saturday-karaoke",
  "aura-beach-club-lunes-especiales",
  "aura-beach-club-miercoles-margaritas",
  "dewry-luciano-zona-acapella-2026-08-23",
  "ernesto-betances-rancho-catalina-2026-09-13",
  "duo-maryem-rancho-catalina-2026-09-20",
  "joaquin-sanchez-rancho-catalina-2026-09-27",
  "sarah-graciano-rancho-catalina-2026-10-04",
  "emileni-francisco-rancho-catalina-2026-10-11",
  "justin-santos-rancho-catalina-2026-10-25",
  "kite-street-salsa-sabor-latino-2026-10-04",
  "kite-street-bachata-sabor-latino-2026-10-11",
  "kite-street-son-cubano-2026-10-25",
  "twenty-disco-angel-demons-2026-10-24",
  "rancho-catalina-halloween-trick-or-treat-2026-10-23",
  "parada-choco-banditalia-2026-10-06",
  "parada-choco-banditalia-2026-11-10",
  "el-colibri-fiesta-latina-fridays",
  "hard-rock-banditalia-2026-10-17",
  "sosua-emprende-bazar-otono-2026-10-17",
  "twenty-disco-friday-dj-tanque-2026-10-02",
  "twenty-disco-friday-dj-yosma-2026-10-09",
  "gypsy-bowls-last-bowl-call-2026-10-03",
  "lizandro-diaz-grand-prix-2026-10-02",
  "el-cuarteto-del-swing-zona-acapella-2026-09-13",
  "los-caballitos-zona-acapella-2026-09-20",
  "banda-modelo-vinoteca-2026-09-26",
  "chiche-almonte-vinoteca-2026-10-17",
  "latinwok-ramen-party-2026-09-17",
  "finely-mirador-inauguracion-2026-09-25",
  "meclao-sammy-bday-jhon-parra-2026-10-01",
  "cremo-karaoke-saturday",
  "big-lees-weekend-music",
  "el-parq-karaoke-thursday",
  "chill-and-grill-sunday-bingo",
  // Bar live music / jam — typically no cover (pay for drinks)
  "lax-sunset-daily",
  "lax-reggae-friday",
  "voramar-friday-live",
  "smileys-saturday-live",
  "finish-line-live-wednesday",
  "finish-line-live-saturday",

  "cheers-weekly-live",
  "cheers-mandarin-mondays",
  "cheers-fire-ice-thursdays",
  "cigar-town-la-pena-thursdays",
  "cigar-town-ron-humos",
  "cigar-town-martes-sensorial",
  "cigar-town-noche-bohemia-2026-09-12",
  "cigar-town-karaoke-ladies-night-2026-09-19",
  "senor-rock-live-nightly",
  "cremo-salsa-friday",
  "cremo-bohemian-wednesday",
  "voyvoy-monday-live-music",
  "voyvoy-sunday-open-mic",
  "hard-rock-anne-live-2026-11-14",
  "hard-rock-allison-sade-2026-11-27",
  "ivano-rancho-catalina-2026-12-06",
  "ayluin-castro-rancho-catalina-2026-12-13",
  "moa-cabrera-rancho-catalina-2026-12-20",
  "casa-arte-sosua-morphy-legado-2026-11-14",
  "casa-arte-sosua-dos-corazones-2026-12-15",
  "bazar-navideno-dream-project-cabarete-2026-12-20",
  "isabela-food-fest-la-perversa-2026-12-18",
  "isabela-food-fest-dj-coca-2026-12-18",
  "pedro-santana-sus-dias-contados-2026-11-24",
  "el-parq-live-bands-saturday",
  "waterfront-playa-alicia-sunset-dining",
  "waterfront-playa-alicia-friday-jazz",
  "sunset-grill-velero-beachfront-dining",
  "sunset-grill-velero-sushi-nights",
  "rio-martinico-sosua",
  "flip-flop-nfl-thursday",
  "flip-flop-monday-happy-hour",
  "flip-flop-wing-wednesday",
  "flip-flop-nfl-sunday",
  "taino-bay-village-daily",
  "amber-cove-village-daily",
]);

const ADMISSION_PRICE_MAX_LEN = 32;

/** Normalize door-price strings from ingest, submit, or curated data. */
export function normalizeAdmissionPrice(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if (!trimmed || /^free$/i.test(trimmed)) return undefined;
  if (trimmed.length > ADMISSION_PRICE_MAX_LEN) return undefined;

  const rdRange = trimmed.match(
    /^(from\s+)?RD\$?\s*([\d.,]+)(?:\s*[-–]\s*(?:RD\$?\s*)?([\d.,]+))?$/i,
  );
  if (rdRange) {
    const [, fromPrefix, low, high] = rdRange;
    const base = high ? `RD$${low}–${high}` : `RD$${low}`;
    return fromPrefix ? `from ${base}` : base;
  }

  const usMatch = trimmed.match(/^(from\s+)?US\$?\s*([\d.,]+)$/i);
  if (usMatch) {
    const price = `US$${usMatch[2]}`;
    return usMatch[1] ? `from ${price}` : price;
  }

  if (/^\$\s*[\d.,]+/.test(trimmed)) {
    return `US$${trimmed.replace(/^\$\s*/, "")}`;
  }

  const dopSuffix = trimmed.match(/^([\d.,]+)\s*(?:RD|DOP)$/i);
  if (dopSuffix) return `RD$${dopSuffix[1]}`;

  return undefined;
}

function normalizeIsFree(raw: unknown): boolean | undefined {
  if (raw === true || raw === "true") return true;
  if (raw === false || raw === "false") return false;
  return undefined;
}

type AdmissionAwareEvent = Pick<
  Event,
  | "id"
  | "ticketUrl"
  | "sourceUrl"
  | "isFree"
  | "admissionPrice"
  | "callForPricing"
>;

function normalizeCallForPricing(raw: unknown): boolean | undefined {
  if (raw === true || raw === "true") return true;
  if (raw === false || raw === "false") return false;
  return undefined;
}

/** Reconcile ticket links, free flags, and door prices on one event. */
export function normalizeEventAdmission<T extends AdmissionAwareEvent>(
  event: T,
): T {
  const ticketUrl = resolveTicketUrl(event);
  const explicitFree = normalizeIsFree(event.isFree);
  const curatedFree = CURATED_FREE_EVENTS.has(event.id);
  const explicitPrice = normalizeAdmissionPrice(event.admissionPrice);
  const curatedPrice = CURATED_ADMISSION_PRICES[event.id];
  const explicitCall = normalizeCallForPricing(event.callForPricing);
  const callForPricing =
    explicitCall === true || CURATED_CALL_FOR_PRICING.has(event.id);

  if (ticketUrl) {
    return {
      ...event,
      ticketUrl,
      isFree: false,
      admissionPrice: undefined,
      callForPricing: false,
    };
  }
  if (explicitFree === true || (curatedFree && explicitFree !== false)) {
    return {
      ...event,
      isFree: true,
      admissionPrice: undefined,
      callForPricing: false,
    };
  }

  const admissionPrice = explicitPrice ?? curatedPrice;
  if (admissionPrice) {
    return {
      ...event,
      isFree: false,
      admissionPrice,
      callForPricing: false,
    };
  }
  if (callForPricing && explicitCall !== false) {
    return {
      ...event,
      isFree: false,
      admissionPrice: undefined,
      callForPricing: true,
    };
  }
  if (explicitFree === false) {
    return { ...event, isFree: false };
  }
  return event;
}

export function withAdmissionMetadata<T extends AdmissionAwareEvent>(event: T): T {
  return normalizeEventAdmission(withTicketUrl(event));
}

export function attachAdmissionMetadata<T extends AdmissionAwareEvent>(
  events: T[],
): T[] {
  return events.map(withAdmissionMetadata);
}

const FREE_TEXT_RE =
  /\b(free admission|free entry|no cover|sin cover|entrada libre|entrada gratuita|entrée gratuite|admission gratuite|free guided|visita gratuita|visite gratuite)\b/i;

/** Door price when paid at the venue (not online tickets). */
export function resolveAdmissionPrice(
  event: Pick<Event, "id" | "admissionPrice" | "isFree">,
): string | undefined {
  if (event.isFree) return undefined;
  const explicit = event.admissionPrice?.trim();
  if (explicit) return explicit;
  return CURATED_ADMISSION_PRICES[event.id];
}

function isCallForPricingFlag(
  event: Pick<Event, "id" | "callForPricing">,
): boolean {
  if (event.callForPricing === false) return false;
  return event.callForPricing === true || CURATED_CALL_FOR_PRICING.has(event.id);
}

/**
 * Free *admission* only when explicitly known — curated list, isFree flag, or
 * clear free-entry / no-cover copy. Ordering food or drinks does not count as
 * paid admission. Unknown recurring nightlife is not assumed free.
 */
export function isEventFree(
  event: Pick<
    Event,
    | "id"
    | "title"
    | "description"
    | "category"
    | "ticketUrl"
    | "sourceUrl"
    | "recurrence"
    | "communitySubmitted"
    | "isFree"
    | "admissionPrice"
    | "callForPricing"
  >,
): boolean {
  if (resolveTicketUrl(event)) return false;
  if (resolveAdmissionPrice(event)) return false;
  if (isCallForPricingFlag(event)) return false;
  if (event.isFree === false) return false;
  if (event.isFree === true || CURATED_FREE_EVENTS.has(event.id)) return true;
  if (event.communitySubmitted) return true;

  const copy = `${event.title} ${event.description}`;
  return FREE_TEXT_RE.test(copy);
}

/** Variable pricing with no listed rate and no phone — status badge. */
export function showsAdmissionVaries(
  event: Pick<
    Event,
    | "id"
    | "ticketUrl"
    | "sourceUrl"
    | "isFree"
    | "admissionPrice"
    | "callForPricing"
    | "phone"
    | "title"
    | "description"
    | "category"
    | "recurrence"
    | "communitySubmitted"
  >,
): boolean {
  if (resolveTicketUrl(event)) return false;
  if (resolveAdmissionPrice(event)) return false;
  if (isEventFree(event)) return false;
  if (!isCallForPricingFlag(event)) return false;
  return !event.phone?.trim();
}

export function showsPaidAdmission(
  event: Pick<
    Event,
    | "id"
    | "ticketUrl"
    | "sourceUrl"
    | "isFree"
    | "admissionPrice"
    | "callForPricing"
    | "title"
    | "description"
    | "category"
    | "recurrence"
    | "communitySubmitted"
  >,
): boolean {
  if (resolveTicketUrl(event)) return false;
  if (isEventFree(event)) return false;
  if (isCallForPricingFlag(event)) return false;
  return resolveAdmissionPrice(event) != null || event.isFree === false;
}

export function formatPaidAdmissionLabel(
  price: string,
  dict: { detail: { paidAdmission: string } },
): string {
  return dict.detail.paidAdmission.replace("{price}", price);
}

/** Whether a URL points at an online ticket checkout page. */
export function isTicketSalesUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (TICKET_HOSTS.some((ticketHost) => host === ticketHost || host.endsWith(`.${ticketHost}`))) {
      return true;
    }
    // Chukka product pages end in a numeric tour id.
    return host.endsWith("chukka.com") && /\/\d+\/?$/.test(parsed.pathname);
  } catch {
    return false;
  }
}

function curatedTicketUrl(eventId: string): string | undefined {
  return CURATED_TICKET_URLS[eventId];
}

/** Ticket purchase link — explicit field, curated map, or ticket-vendor sourceUrl. */
export function resolveTicketUrl(
  event: Pick<Event, "id" | "ticketUrl" | "sourceUrl">,
): string | undefined {
  if (event.ticketUrl) return event.ticketUrl;
  const curated = curatedTicketUrl(event.id);
  if (curated) return curated;
  if (event.sourceUrl && isTicketSalesUrl(event.sourceUrl)) return event.sourceUrl;
  return undefined;
}

export function withTicketUrl<T extends Pick<Event, "id" | "ticketUrl" | "sourceUrl">>(
  event: T,
): T & { ticketUrl?: string } {
  const ticketUrl = resolveTicketUrl(event);
  return ticketUrl ? { ...event, ticketUrl } : event;
}

export function attachTicketUrls<T extends AdmissionAwareEvent>(events: T[]): T[] {
  return attachAdmissionMetadata(events);
}
