import type { EventOpinion } from "@/lib/types";

const AT = "2026-07-16T22:40:00.000Z";

/** Additional researched recurring-night opinions (batch 2). */
export const SEED_EVENT_OPINIONS_MORE: EventOpinion[] = [
  {
    eventId: "ojo-pal-mambo-tuesday",
    seriesKey: "lax-cabarete:weekly:2",
    body: "Black-theme Tuesday social at LAX Ojo — Ninafrika runs salsa, bachata, and merengue from 9 PM; optional all-black look, not the Thursday White & Tropical floor.",
    localized: {
      es: "Social de martes en negro en LAX Ojo — Ninafrika anima salsa, bachata y merengue desde las 9 PM; look all-black opcional, no la pista White & Tropical del jueves.",
      fr: "Social mardi en noir à LAX Ojo — Ninafrika anime salsa, bachata et merengue dès 21 h ; look all-black optionnel, pas la piste White & Tropical du jeudi.",
    },
    priceFeel: "upscale",
    priceNote:
      "Beach-club drink prices — cover isn't printed; ask Ninafrika or Ojo before you go",
    priceNoteLocalized: {
      es: "Precios de beach club — el cover no está impreso; pregunta a Ninafrika u Ojo antes de ir",
      fr: "Tarifs beach club — le cover n'est pas imprimé ; demandez à Ninafrika ou Ojo avant d'y aller",
    },
    attribution: "POP research · Ninafrika Pal Mambo Black Tuesday flyer",
    ratingCite: "Google 4.4",
    googleRating: 4.4,
    researchNotes:
      "Editor flyer Nov 2026 v2: Pal Mambo BLACK TUESDAY; cada martes desde 9 PM; LAX Ojo Club; Ninafrika Dance Team; dress code black optional; salsa bachata merengue.",
    updatedAt: "2026-11-14T00:15:00.000Z",
  },
  {
    eventId: "ojo-latin-night-thursday",
    seriesKey: "lax-cabarete:weekly:4",
    body: "White & Tropical Thursday at LAX Ojo with Ninafrika from 9 PM — optional white/tropical dress; not Pal Mambo Black Tuesday and not Friday reggae downstairs.",
    localized: {
      es: "Jueves White & Tropical en LAX Ojo con Ninafrika desde las 9 PM — dress code blanco/tropical opcional; no es Pal Mambo Black Tuesday ni el reggae del viernes abajo.",
      fr: "Jeudi White & Tropical à LAX Ojo avec Ninafrika dès 21 h — dress code blanc/tropical optionnel ; pas Pal Mambo Black Tuesday ni le reggae du vendredi en bas.",
    },
    priceFeel: "upscale",
    priceNote:
      "Beach-club drink prices — cover isn't printed; ask Ninafrika or Ojo before you go",
    priceNoteLocalized: {
      es: "Precios de beach club — el cover no está impreso; pregunta a Ninafrika u Ojo antes de ir",
      fr: "Tarifs beach club — le cover n'est pas imprimé ; demandez à Ninafrika ou Ojo avant d'y aller",
    },
    attribution: "POP research · Ninafrika Latin Thursdays White & Tropical flyer",
    ratingCite: "Google 4.4",
    googleRating: 4.4,
    researchNotes:
      "Editor flyer Dec 2026 v3 editorial restyle: LATIN THURSDAY'S WHITE & TROPICAL EDITION; cada jueves desde 9 PM; LAX Ojo Club; Ninafrika Dance Team; dress code white & tropical optional.",
    updatedAt: "2026-12-02T12:00:00.000Z",
  },
  {
    eventId: "ojo-weekend-dj-parties",
    seriesKey: "lax-cabarete:weekly",
    body: "This is the late club push, not the sunset hang downstairs — expect two floors of volume after 10 PM.",
    localized: {
      es: "Es el empuje de club tardío, no el hang de atardecer de abajo — espera dos pisos con volumen después de las 10.",
      fr: "C'est la poussée club tardive, pas le hang coucher de soleil du rez — deux étages, du volume après 22 h.",
    },
    priceFeel: "upscale",
    priceNote:
      "Late-night tourist spend — drinks drive the bill; expect Cabarete beach pricing",
    priceNoteLocalized: {
      es: "Gasto turístico de madrugada — los tragos mandan la cuenta; precios de playa Cabarete",
      fr: "Budget touristique tardif — les boissons font l'addition ; tarifs plage Cabarete",
    },
    attribution: "POP research · Cabarete.com nightlife",
    ratingCite: "Google 4.4",
    googleRating: 4.4,
    researchNotes: "Cabarete.com + Petit Futé second-floor club after 23h.",
    updatedAt: AT,
  },
  {
    eventId: "la-casita-papi-beach-dining",
    seriesKey: "la-casita-de-papi:daily",
    body: "Book ahead for sunset tables — this is a sit-down dinner destination, not a quick beer stop.",
    localized: {
      es: "Reserva para las mesas de atardecer — es destino de cena sentada, no parada rápida de cerveza.",
      fr: "Réservez pour les tables sunset — c'est un dîner assis, pas un arrêt rapide pour une bière.",
    },
    priceFeel: "upscale",
    priceNote:
      "Signature pans ~RD$800–850+; plan ~RD$1,500–2,000/person for a full beach dinner",
    priceNoteLocalized: {
      es: "Paelleras firma ~RD$800–850+; planifica ~RD$1,500–2,000/persona por cena completa en la playa",
      fr: "Poêles signature ~RD$800–850+ ; comptez ~RD$1 500–2 000/pers pour un dîner plage complet",
    },
    attribution: "POP research · dining guides + reviews",
    ratingCite: "Google 4.3",
    googleRating: 4.3,
    researchNotes:
      "Select Caribbean langoustine/shrimp pricing; review spend bands DOP 1,500–2,000.",
    updatedAt: AT,
  },
  {
    eventId: "el-cocotazo-cafe-beach-dining",
    seriesKey: "el-cocotazo-cafe:daily",
    body: "Come for mangú and kite-watching, not a sunset booking — breakfast-to-late-lunch on the Agualina deck while the kite line is up. Kitchen wraps ~4:45; happy hour is a short 4–5 window.",
    localized: {
      es: "Ven por el mangú y a ver kite, no por una reserva de atardecer — desayuno hasta almuerzo tarde en la terraza de Agualina con la línea de kite arriba. La cocina cierra ~4:45; el happy hour es un rato corto de 4 a 5.",
      fr: "Venez pour le mangú et le kite, pas pour une table sunset — petit-déj jusqu'au déjeuner tardif sur la terrasse Agualina pendant que la ligne de kite est en l'air. La cuisine ferme vers 16 h 45 ; happy hour court de 16 h à 17 h.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — Dominican breakfast and lunch plates; happy hour 4–5. Confirm kitchen hours at +1 809-657-6116",
    priceNoteLocalized: {
      es: "Sin cover — desayuno y almuerzo dominicano; happy hour 4–5. Confirma cocina al +1 809-657-6116",
      fr: "Sans cover — petit-déj et déjeuner dominicains ; happy hour 16 h–17 h. Confirmez la cuisine au +1 809-657-6116",
    },
    attribution: "POP research · cabaretekitepoint.com/eat + on-site deck photo",
    researchNotes:
      "Official hours breakfast/lunch 9:00 AM–4:45 PM, happy hour 4–5 PM at Agualina Kitebeach Hotel. Family-run (José Luis and Manuel). Phone listings +1 809-657-6116. Distinct from La Casita de Papi sunset dinner on Central Beach.",
    updatedAt: AT,
  },
  {
    eventId: "kite-beach-daily",
    seriesKey: "kite-beach:daily",
    body: "Spectating is free — getting on the water is a separate school/rental spend.",
    localized: {
      es: "Mirar es gratis — meterse al agua es gasto aparte de escuela/alquiler.",
      fr: "Regarder est gratuit — entrer dans l'eau est une dépense école/location à part.",
    },
    priceFeel: "varies",
    priceNote:
      "Beach access free — kite/wing lessons and rentals priced by the hour via schools (often USD)",
    priceNoteLocalized: {
      es: "Acceso a la playa gratis — clases y alquiler de kite/wing por hora vía escuelas (a menudo USD)",
      fr: "Accès plage gratuit — cours et locations kite/wing à l'heure via les écoles (souvent USD)",
    },
    attribution: "POP research · Cabarete kite scene",
    researchNotes: "Public beach + commercial kite schools.",
    updatedAt: AT,
  },
  {
    eventId: "voramar-friday-live",
    seriesKey: "hotel-voramar-sosua:weekly:5",
    body: "Early-evening and guest-friendly — good if you're staying nearby, not a downtown Sosúa crawl stop.",
    localized: {
      es: "Temprano en la noche y amigable para huéspedes — bueno si te quedas cerca, no es parada de crawl del centro.",
      fr: "En début de soirée et guest-friendly — bon si vous logez à proximité, pas un stop de crawl du centre.",
    },
    priceFeel: "moderate",
    priceNote:
      "Hotel BBQ + drinks — expect boutique-hotel menu pricing, not street food",
    priceNoteLocalized: {
      es: "BBQ de hotel + tragos — menú boutique, no comida de calle",
      fr: "BBQ d'hôtel + verres — menu boutique, pas street food",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Hotel Voramar Friday BBQ seed.",
    updatedAt: AT,
  },
  {
    eventId: "smileys-saturday-live",
    seriesKey: "smileys-bar-sosua:weekly:6",
    body: "Dive-bar friendly, not bottle-service — Saturday brings the band; karaoke runs other nights.",
    localized: {
      es: "Dive-bar friendly, no bottle-service — el sábado trae banda; el karaoke es otras noches.",
      fr: "Dive-bar friendly, pas bottle-service — le samedi c'est le groupe ; le karaoké c'est les autres soirs.",
    },
    priceFeel: "moderate",
    priceNote:
      "Pub spend (~Google reviews cite mid bands) — beers and bar food; typically no cover",
    priceNoteLocalized: {
      es: "Gasto de pub (reseñas en banda media) — cervezas y comida de barra; suele sin cover",
      fr: "Budget pub (avis en bande moyenne) — bières et bar food ; souvent sans cover",
    },
    attribution: "POP research · reviews + listing",
    ratingCite: "Google 4.3",
    googleRating: 4.3,
    researchNotes: "Restaurant Guru / Instagram: Saturday live, karaoke other nights.",
    updatedAt: AT,
  },
  {
    eventId: "finish-line-live-wednesday",
    seriesKey: "finish-line-sosua:weekly:3",
    body: "Wednesday high-season live at Mike's on Ayuntamiento 1 — often Denver, quieter than Pedro Clisante; call 829-678-2975 if you need to know whether the set is on this week.",
    localized: {
      es: "Live de miércoles en temporada alta en Mike's, Ayuntamiento 1 — a menudo Denver, más quieto que Pedro Clisante; llama al 829-678-2975 si necesitas saber si hay set esta semana.",
      fr: "Live du mercredi en haute saison chez Mike’s, Ayuntamiento 1 — souvent Denver, plus calme que Pedro Clisante ; appelez le 829-678-2975 pour savoir si le set a lieu cette semaine.",
    },
    priceFeel: "moderate",
    priceNote: "Pub prices — drinks/plates; cover rarely listed",
    priceNoteLocalized: {
      es: "Precios de pub — tragos/platos; cover rara vez publicado",
      fr: "Tarifs pub — verres/plats ; cover rarement affiché",
    },
    attribution: "POP research · Google Mike's Finish Line Bar",
    researchNotes:
      "Google AI/GB: Mike's Finish Line Bar, Calle Ayuntamiento 1 Sosúa 57000; Open closes 10 PM; live Wed+Sat high season (Denver); +1 829-678-2975; 4.8★. Trivia Monday listing removed Oct 2026.",
    updatedAt: "2026-10-08T19:00:00.000Z",
  },
  {
    eventId: "finish-line-live-saturday",
    seriesKey: "finish-line-sosua:weekly:6",
    body: "Saturday live in the same Ayuntamiento room as Wednesday — still a sports-pub send, not a Pedro Clisante crawl; confirm Denver/high-season nights on 829-678-2975.",
    localized: {
      es: "Live de sábado en la misma sala de Ayuntamiento que el miércoles — sigue siendo sports-pub, no crawl de Pedro Clisante; confirma noches Denver/temporada alta al 829-678-2975.",
      fr: "Live du samedi dans la même salle Ayuntamiento que le mercredi — toujours un sports-pub, pas un crawl Pedro Clisante ; confirmez les soirs Denver/haute saison au 829-678-2975.",
    },
    priceFeel: "moderate",
    priceNote: "Pub prices — drinks/plates; cover rarely listed",
    priceNoteLocalized: {
      es: "Precios de pub — tragos/platos; cover rara vez publicado",
      fr: "Tarifs pub — verres/plats ; cover rarement affiché",
    },
    attribution: "POP research · Google Mike's Finish Line Bar",
    researchNotes:
      "Google: live Wed+Sat high season with Denver; Calle Ayuntamiento 1; open daily to 10 PM.",
    updatedAt: "2026-10-08T19:00:00.000Z",
  },
  {
    eventId: "senor-rock-live-nightly",
    seriesKey: "senor-rock-playa-dorada:daily",
    body: "Reliable hotel-guest send in the plaza — tourist-resort energy, not a Sosúa disco crawl.",
    localized: {
      es: "Envío confiable de huéspedes en la plaza — energía de resort turístico, no un crawl de disco en Sosúa.",
      fr: "Envoi fiable pour les touristes d'hôtel dans la plaza — énergie resort touristique, pas un crawl de disco à Sosúa.",
    },
    priceFeel: "moderate",
    priceNote:
      "Resort-plaza dinner + drinks — moderate tourist pricing; music usually included with dining",
    priceNoteLocalized: {
      es: "Cena + tragos de plaza de resort — precios turísticos moderados; música suele ir con la cena",
      fr: "Dîner + verres plaza resort — tarifs touristiques modérés ; musique souvent avec le repas",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Señor Rock Playa Dorada seed.",
    updatedAt: AT,
  },
  {
    eventId: "cremo-salsa-friday",
    seriesKey: "cremo-cigar-bar:weekly:5",
    body: "Free-entry Friday salsa from 8 PM at the downtown cigar lounge — dress a step above beach flip-flops; second-drink discount on the flyer, not Tuesday karaoke.",
    localized: {
      es: "Salsa del viernes con entrada gratis desde las 8 PM en el lounge de cigarros del centro — vístete un escalón por encima de las chancletas; descuento en la segunda bebida en el flyer, no el karaoke del martes.",
      fr: "Salsa du vendredi entrée gratuite dès 20 h au lounge cigares du centre — habillez-vous un cran au-dessus des tongs ; réduction deuxième boisson sur le flyer, pas le karaoké du mardi.",
    },
    priceFeel: "free",
    priceNote: "Free entry · second-drink discount · cigar-lounge drink prices",
    priceNoteLocalized: {
      es: "Entrada gratis · descuento 2.ª bebida · precios de lounge de cigarros",
      fr: "Entrée gratuite · réduction 2e boisson · tarifs lounge cigares",
    },
    attribution: "POP research · Cremo Viernes de Salsa flyer",
    researchNotes:
      "Editor flyer refresh Oct 2026 — Viernes de Salsa 23 Oct dated example; 8 PM; descuento 2a bebida; entrada gratis; Ariza #47.",
    updatedAt: "2026-10-23T19:30:00.000Z",
  },
  {
    eventId: "cremo-bohemian-wednesday",
    seriesKey: "cremo-cigar-bar:weekly:3",
    body: "Softer and more lounge than Friday's salsa — good midweek date energy without a full club commitment.",
    localized: {
      es: "Más suave y lounge que la salsa del viernes — buena energía de cita entre semana sin compromiso de club.",
      fr: "Plus doux et lounge que la salsa du vendredi — bonne énergie date en semaine sans engagement club.",
    },
    priceFeel: "upscale",
    priceNote: "Same lounge check — cocktails and tapas drive the bill",
    priceNoteLocalized: {
      es: "Misma cuenta de lounge — cócteles y tapas mandan el gasto",
      fr: "Même addition lounge — cocktails et tapas font le budget",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Cremo Bohemian Night seed.",
    updatedAt: AT,
  },
  {
    eventId: "cremo-karaoke-saturday",
    seriesKey: "cremo-cigar-bar:weekly:6",
    body: "Louder and looser than Bohemian Wednesday — fun if you want the mic, skip it for a quiet rum tasting.",
    localized: {
      es: "Más fuerte y suelto que el Bohemian del miércoles — divertido si quieres el micrófono, sáltalo para una cata de ron tranquila.",
      fr: "Plus fort et plus loose que le Bohemian du mercredi — fun pour le micro, à éviter pour une dégustation de rhum calme.",
    },
    priceFeel: "upscale",
    priceNote: "Cocktail-bar night — no stage ticket, but drinks are lounge-priced",
    priceNoteLocalized: {
      es: "Noche de cocktail bar — sin boleto de escenario, pero tragos a precio lounge",
      fr: "Soirée cocktail bar — pas de billet scène, mais verres au tarif lounge",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Cremo Karaoke Night seed.",
    updatedAt: AT,
  },
  {
    eventId: "big-lees-weekend-music",
    seriesKey: "big-lees-beach-bar:weekends",
    body: "Louder after dark — daytime here is more chairs-and-Presidente than live music.",
    localized: {
      es: "Más fuerte de noche — de día es más sillas-y-Presidente que música en vivo.",
      fr: "Plus fort le soir — le jour c'est plus chaises-et-Presidente que musique live.",
    },
    priceFeel: "moderate",
    priceNote: "Beach-bar drinks and grill — tourist-moderate, usually no cover",
    priceNoteLocalized: {
      es: "Tragos y parrilla de beach bar — turístico-moderado, suele sin cover",
      fr: "Verres et grill beach bar — touristique-modéré, souvent sans cover",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Big Lee's Cosita Rica seed.",
    updatedAt: AT,
  },
  {
    eventId: "sea-horse-saturday-market",
    seriesKey: "sea-horse-ranch:weekly:6",
    body: "More picnic than party — stroll the lawn, then buy stall-by-stall for coffee and snacks.",
    localized: {
      es: "Más picnic que fiesta — pasea el césped y compra puesto por puesto café y snacks.",
      fr: "Plus pique-nique que fête — promenez-vous sur la pelouse, puis achetez café et snacks stand par stand.",
    },
    priceFeel: "budget",
    priceNote:
      "Pay stall-by-stall — free to stroll; vendor/market WhatsApp (809) 467-8766",
    priceNoteLocalized: {
      es: "Pagas puesto por puesto — pasear es gratis; WhatsApp mercado/vendedores (809) 467-8766",
      fr: "Payez stand par stand — se promener est gratuit ; WhatsApp marché/vendeurs (809) 467-8766",
    },
    attribution: "POP research · venue site",
    researchNotes:
      "sea-horse-ranch.com Saturday Market — supervisor WhatsApp 809-467-8766.",
    updatedAt: AT,
  },
  {
    eventId: "d-classico-merengue-nights",
    seriesKey: "d-classico-sosua:weekly",
    body: "Go late — this is dance-first, not dinner-first, and the floor gets crowded.",
    localized: {
      es: "Ve tarde — es dance-first, no dinner-first, y la pista se llena.",
      fr: "Venez tard — c'est dance-first, pas dinner-first, et la piste se remplit.",
    },
    priceFeel: "budget",
    priceNote:
      "Local bar night — drinks at downtown Sosúa rates; cover uncommon unless a special bill",
    priceNoteLocalized: {
      es: "Noche de barra local — tragos a tarifa del centro; cover raro salvo cartel especial",
      fr: "Soirée bar local — verres au tarif centre ; cover rare sauf show spécial",
    },
    attribution: "POP research · venue listing",
    researchNotes: "D-Classico Merengue Bar seed.",
    updatedAt: AT,
  },
  {
    eventId: "voyvoy-monday-live-music",
    seriesKey: "voyvoy-cabarete:weekly:1",
    body: "Monday karaoke on the bay — grab the mic with dinner, quieter than Halloween/Saturday dance bills; not the Sunday open mic and jam.",
    localized: {
      es: "Karaoke los lunes frente a la bahía — coge el micrófono con la cena, más tranquilo que los carteles dance de sábado/Halloween; no es el open mic y jam del domingo.",
      fr: "Karaoké le lundi face à la baie — prenez le micro avec le dîner, plus calme que les soirées dance samedi/Halloween ; ce n’est pas l’open mic et jam du dimanche.",
    },
    priceFeel: "moderate",
    priceNote: "Bayfront dinner/drinks — typically no cover; tourist-moderate tabs",
    priceNoteLocalized: {
      es: "Cena/tragos frente a la bahía — suele sin cover; cuentas turísticas-moderadas",
      fr: "Dîner/verres front de baie — souvent sans cover ; additions touristiques-modérées",
    },
    attribution: "POP research · VOYVOY Karaoke Monday flyer",
    researchNotes:
      "Editor flyer Karaoke Monday at VOYVOY. Monday stays karaoke; do not retitle it as the Sunday open mic and jam.",
    updatedAt: "2026-10-12T14:00:00.000Z",
  },
  {
    eventId: "sancocho-sabados-pingui",
    seriesKey: "pingui-bar:weekly:6",
    body: "More family lunch energy than late-night club — go for the sancocho, not a nightlife scene.",
    localized: {
      es: "Más energía de almuerzo familiar que de club nocturno — ve por el sancocho, no por ambiente nightlife.",
      fr: "Plus déjeuner famille que club nocturne — venez pour le sancocho, pas pour la nightlife.",
    },
    priceFeel: "moderate",
    priceNote:
      "Beach restaurant plates — sancocho and drinks at tourist-beach rates, not kiosk cheap",
    priceNoteLocalized: {
      es: "Platos de restaurante de playa — sancocho y tragos a tarifa turística, no precio de kiosco",
      fr: "Plats resto plage — sancocho et verres au tarif touristique, pas prix kiosque",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Pingüi Sancocho Saturdays seed.",
    updatedAt: AT,
  },
  {
    eventId: "hms-valeria-spanish-saturday",
    seriesKey: "hms-valeria:weekly:6",
    body: "Book ahead if you want the paella without a long wait — a sit-down dinner, not a bar-crawl stop.",
    localized: {
      es: "Reserva si quieres la paella sin larga espera — cena sentada, no parada de bar crawl.",
      fr: "Réservez pour la paella sans longue attente — dîner assis, pas un stop de bar crawl.",
    },
    priceFeel: "moderate",
    priceNote: "Restaurant paella night — expect a full dinner bill, not free tastes",
    priceNoteLocalized: {
      es: "Noche de paella de restaurante — espera cuenta de cena completa, no degustaciones gratis",
      fr: "Soirée paella resto — comptez une addition dîner, pas des free tastes",
    },
    attribution: "POP research · venue listing",
    researchNotes: "HMS Valeria Spanish Saturday seed.",
    updatedAt: AT,
  },
  {
    eventId: "hms-valeria-domingo-dominicano",
    seriesKey: "hms-valeria:weekly:0",
    body: "Same restaurant as Saturday's paella night, but the menu flips to Dominican specials — still sit-down, not a buffet.",
    localized: {
      es: "Mismo restaurante que la noche de paella del sábado, pero el menú cambia a especiales dominicanos — sigue siendo sentado, no buffet.",
      fr: "Même restaurant que la soirée paella du samedi, mais le menu passe aux spécialités dominicaines — toujours assis, pas un buffet.",
    },
    priceFeel: "moderate",
    priceNote: "Full restaurant lunch/dinner — moderate tourist pricing",
    priceNoteLocalized: {
      es: "Almuerzo/cena de restaurante completo — precios turísticos moderados",
      fr: "Déjeuner/dîner resto complet — tarifs touristiques modérés",
    },
    attribution: "POP research · venue listing",
    researchNotes: "HMS Valeria Domingo Dominicano seed.",
    updatedAt: AT,
  },
  {
    eventId: "paella-pop-el-pueblito",
    seriesKey: "paella-pop-el-pueblito:daily",
    body: "Beach pans on El Pueblito — come for the paella under the patio pergola, not a late club night.",
    localized: {
      es: "Paelleras en El Pueblito — ven por la paella bajo la pérgola del patio, no por una noche de club.",
      fr: "Poêles à El Pueblito — venez pour la paella sous la pergola du patio, pas une soirée club.",
    },
    priceFeel: "moderate",
    priceNote: "Beachfront Spanish meal — restaurant pricing, not street food",
    priceNoteLocalized: {
      es: "Comida española frente al mar — precio de restaurante, no street food",
      fr: "Repas espagnol front de mer — tarif resto, pas street food",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Paella POP El Pueblito daily seed (Green One dumped).",
    updatedAt: AT,
  },
  {
    eventId: "charcos-damajagua-daily",
    seriesKey: "charcos-damajagua:daily",
    body: "Independent entry is cheaper than a hotel-bundled tour — expect jumps and hiking, not a casual stroll.",
    localized: {
      es: "La entrada independiente es más barata que un tour de hotel — espera saltos y caminata, no un paseo casual.",
      fr: "L'entrée indépendante est moins chère qu'un tour packagé par l'hôtel — attendez-vous à des sauts et de la marche, pas une balade casual.",
    },
    priceFeel: "varies",
    priceNote:
      "Gate ~US$11–21 by circuit + guide tip; all-inclusive tours often ~US$60–95 from the coast",
    priceNoteLocalized: {
      es: "Entrada ~US$11–21 según circuito + propina guía; tours all-inclusive suelen ~US$60–95 desde la costa",
      fr: "Entrée ~US$11–21 selon circuit + pourboire guide ; tours all-inclusive souvent ~US$60–95 depuis la côte",
    },
    attribution: "POP research · 27waterfalls.org pricing",
    researchNotes: "Official entrance bands + tour packages 2026 guides.",
    updatedAt: AT,
  },
  {
    eventId: "teleferico-puerto-plata-daily",
    seriesKey: "teleferico-puerto-plata:daily",
    body: "Don't plan a gondola ride — this is a multi-year rebuild, not a weekend closure. Recheck around 2028.",
    localized: {
      es: "No planifiques el teleférico — es una reconstrucción de varios años, no un cierre de fin de semana. Revisa hacia 2028.",
      fr: "Ne comptez pas sur la cabine — c'est une reconstruction de plusieurs années, pas une fermeture de week-end. Revenez vers 2028.",
    },
    priceFeel: "moderate",
    priceNote:
      "Tickets paused while closed — historic walk-up was ~RD$350 / ~US$10 when operating",
    priceNoteLocalized: {
      es: "Boletos pausados mientras está cerrado — históricamente ~RD$350 / ~US$10 adulto cuando operaba",
      fr: "Billets suspendus pendant la fermeture — historiquement ~RD$350 / ~US$10 adulte quand ouvert",
    },
    attribution: "POP research · Puerto Plata Digital / Arecoa Aug 2026",
    researchNotes:
      "Closed 6 Jun 2024 (27 months as of Aug 2026). Consorcio Doma (Doppelmayr AT, Bartholet CH, Grupo Malespín DR) won rebuild bid; 18–20 month construction; reopening 4+ years after closure. https://www.arecoa.com/destinos/2026/08/20/teleferico-de-puerto-plata-sera-reconstruido-por-consorcio-doma-en-18-a-20-meses/",
    updatedAt: "2026-08-23T14:00:00.000Z",
  },
  {
    eventId: "del-oro-chocolate-factory-weekdays",
    seriesKey: "del-oro-chocolate-factory:weekdays",
    body: "One of the easiest quick stops inland from Playa Dorada — short, tasting-led, and free.",
    localized: {
      es: "Una de las paradas más fáciles tierra adentro desde Playa Dorada — corta, con degustación y gratis.",
      fr: "Un des stops les plus faciles depuis Playa Dorada — court, avec dégustation, et gratuit.",
    },
    priceFeel: "free",
    priceNote: "Guided tour typically free — budget for chocolate purchases in the shop",
    priceNoteLocalized: {
      es: "Tour guiado suele ser gratis — presupuesta compras de chocolate en la tienda",
      fr: "Visite guidée souvent gratuite — prévoyez des achats chocolat en boutique",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Del Oro free tour seed.",
    updatedAt: AT,
  },
  {
    eventId: "del-oro-chocolate-factory-saturday",
    seriesKey: "del-oro-chocolate-factory:weekly:6",
    body: "Same free tour as weekdays but busier — arrive earlier for a quieter walkthrough.",
    localized: {
      es: "Mismo tour gratis que entre semana pero más concurrido — llega más temprano para un recorrido tranquilo.",
      fr: "Même visite gratuite qu'en semaine mais plus fréquentée — venez plus tôt pour un passage plus calme.",
    },
    priceFeel: "free",
    priceNote: "Free tour — optional shop spend",
    priceNoteLocalized: {
      es: "Tour gratis — gasto opcional en tienda",
      fr: "Visite gratuite — budget boutique optionnel",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Del Oro Saturday hours seed.",
    updatedAt: AT,
  },
  {
    eventId: "brugal-rum-center-weekdays",
    seriesKey: "brugal-rum-center:weekdays",
    body: "Good if you want rum context before buying a bottle — industrial heritage vibe, not a beach bar.",
    localized: {
      es: "Bueno si quieres contexto de ron antes de comprar una botella — vibe de patrimonio industrial, no beach bar.",
      fr: "Bon si vous voulez du contexte rhum avant d'acheter une bouteille — ambiance patrimoine industriel, pas beach bar.",
    },
    priceFeel: "moderate",
    priceNote:
      "Tour/tasting fees vary — confirm on arrival; shop bottles are the bigger spend",
    priceNoteLocalized: {
      es: "Tarifas de tour/cata varían — confirma al llegar; las botellas en tienda son el gasto mayor",
      fr: "Tarifs visite/dégustation variables — confirmez sur place ; les bouteilles en boutique sont le plus gros poste",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Brugal Rum Center seed.",
    updatedAt: AT,
  },
  {
    eventId: "tabacalera-cremo-factory-tour",
    seriesKey: "tabacalera-cremo:daily",
    body: "A short cultural stop between the park and the Malecón — often includes a welcome drink and a take-home cigar.",
    localized: {
      es: "Parada cultural corta entre el parque y el Malecón — suele incluir trago de bienvenida y cigarro para llevar.",
      fr: "Stop culturel court entre le parc et le Malecón — inclut souvent une boisson de bienvenue et un cigare à emporter.",
    },
    priceFeel: "free",
    priceNote:
      "Factory tour often free — optional purchases and tips; rolling experience is a separate paid add-on",
    priceNoteLocalized: {
      es: "Tour de fábrica suele gratis — compras y propinas opcionales; experiencia de rollo es add-on de pago",
      fr: "Visite usine souvent gratuite — achats et pourboires optionnels ; rolling experience = supplément payant",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Cremo free factory tour seed.",
    updatedAt: AT,
  },
  {
    eventId: "plaza-independencia-daily",
    seriesKey: "plaza-independencia:daily",
    body: "No ticket, no plan needed — sit, people-watch, and move on when you're ready.",
    localized: {
      es: "Sin boleto, sin plan necesario — siéntate, mira gente y sigue cuando quieras.",
      fr: "Pas de billet, pas de plan requis — asseyez-vous, regardez les gens et repartez quand vous voulez.",
    },
    priceFeel: "free",
    priceNote: "Free public square — optional café spend nearby",
    priceNoteLocalized: {
      es: "Plaza pública gratis — café opcional alrededor",
      fr: "Place publique gratuite — café optionnel autour",
    },
    attribution: "POP research · venue listing",
    researchNotes: "isFree on seed.",
    updatedAt: AT,
  },
  {
    eventId: "paseo-dona-blanca-daily",
    seriesKey: "paseo-dona-blanca:daily",
    body: "Worth ten minutes between downtown stops — not an all-afternoon attraction.",
    localized: {
      es: "Vale diez minutos entre paradas del centro — no es atracción de toda la tarde.",
      fr: "Dix minutes entre deux stops du centre — pas une attraction de tout l'après-midi.",
    },
    priceFeel: "free",
    priceNote: "Free to walk — cafés and shops optional",
    priceNoteLocalized: {
      es: "Caminar es gratis — cafés y tiendas opcionales",
      fr: "Se promener est gratuit — cafés et boutiques optionnels",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Public pedestrian alley.",
    updatedAt: AT,
  },
  {
    eventId: "calle-sombrillas-daily",
    seriesKey: "calle-sombrillas:daily",
    body: "Go early or late for photos without the cruise-group crush.",
    localized: {
      es: "Ve temprano o tarde para fotos sin la presión de los grupos de crucero.",
      fr: "Venez tôt ou tard pour des photos sans la foule des groupes de croisière.",
    },
    priceFeel: "free",
    priceNote: "Free street — artisan stalls optional",
    priceNoteLocalized: {
      es: "Calle gratis — puestos artesanales opcionales",
      fr: "Rue gratuite — stands artisans optionnels",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Public umbrella street.",
    updatedAt: AT,
  },
  {
    eventId: "letrero-puerto-plata-daily",
    seriesKey: "letrero-puerto-plata:daily",
    body: "The Malecón must-do selfie stop — five minutes by the letters, then keep walking to the fort.",
    localized: {
      es: "La parada selfie del malecón — cinco minutos en las letras y sigue hacia la fortaleza.",
      fr: "Le stop selfie du malecón — cinq minutes aux lettres, puis continuez vers le fort.",
    },
    priceFeel: "free",
    priceNote: "Free public photo stop — no ticket",
    priceNoteLocalized: {
      es: "Parador fotográfico público gratis — sin boleta",
      fr: "Parador photo public gratuit — pas de billet",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Municipal parador fotográfico on the Malecón.",
    updatedAt: AT,
  },
  {
    eventId: "faro-puerto-plata-daily",
    seriesKey: "faro-puerto-plata:daily",
    body: "The yellow landmark everyone photographs from the park — climb the spiral for the cruise-port panorama, then loop the fort and letters.",
    localized: {
      es: "El hito amarillo que todos fotografían desde el parque — sube la espiral para el panorama del puerto de cruceros y cierra con la fortaleza y las letras.",
      fr: "Le landmark jaune que tout le monde photographie depuis le parc — montez la spirale pour le panorama du port de croisière, puis bouclez fort et lettres.",
    },
    priceFeel: "free",
    priceNote: "Free park landmark — no ticket",
    priceNoteLocalized: {
      es: "Hito del parque gratis — sin boleta",
      fr: "Landmark du parc gratuit — pas de billet",
    },
    attribution: "POP research · venue listing",
    researchNotes: "1879 cast-iron Faro in La Puntilla Park.",
    updatedAt: AT,
  },
  {
    eventId: "cuartel-bomberos-puerto-plata-daily",
    seriesKey: "cuartel-bomberos-puerto-plata:daily",
    body: "Classic Malecón photo stop on city walks — twin towers and trucks if the bay doors are open; still a working station, so keep it brief and polite.",
    localized: {
      es: "Parada foto clásica del malecón en tours por la ciudad — torres gemelas y camiones si las puertas están abiertas; estación en servicio, sé breve y amable.",
      fr: "Stop photo classique du malecón en visite ville — tours jumelles et camions si les portes sont ouvertes ; station en service, restez bref et poli.",
    },
    priceFeel: "free",
    priceNote: "Free exterior visit — no ticket; tip optional if crew shows the bay",
    priceNoteLocalized: {
      es: "Visita exterior gratis — sin boleta; propina opcional si el personal muestra el garaje",
      fr: "Visite extérieure gratuite — pas de billet ; pourboire optionnel si l'équipe montre le garage",
    },
    attribution: "POP research · PuertoPlataDR fire-department guide",
    researchNotes:
      "1930 cuartel on Av. Luperón; common guided-tour stop; active station.",
    updatedAt: AT,
  },
  {
    eventId: "sosua-jewish-museum-hours",
    seriesKey: "sosua-jewish-museum:weekdays",
    body: "Worth an hour if you want history mixed into a beach trip — compact, not a big-attraction time sink.",
    localized: {
      es: "Vale una hora si quieres historia en tu viaje de playa — compacto, no una atracción que consuma el día.",
      fr: "Une heure si vous voulez de l'histoire dans votre séjour plage — compact, pas une attraction qui prend la journée.",
    },
    priceFeel: "budget",
    priceNote: "Modest museum admission — confirm current fee at the door",
    priceNoteLocalized: {
      es: "Entrada de museo modesta — confirma tarifa actual en puerta",
      fr: "Entrée musée modeste — confirmez le tarif à l'entrée",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Sosúa Jewish Museum seed.",
    updatedAt: AT,
  },
  {
    eventId: "taino-bay-village-daily",
    seriesKey: "taino-bay:daily",
    body: "Do this first if you might skip Centro — loungers go early, and you can still walk out to Fortaleza later.",
    localized: {
      es: "Haz esto primero si podrías saltarte el Centro — las tumbonas se van temprano, y igual puedes caminar a la Fortaleza después.",
      fr: "Faites ça d'abord si vous pourriez zapper le centre — les transats partent tôt, et vous pouvez encore marcher vers Fortaleza ensuite.",
    },
    priceFeel: "free",
    priceNote:
      "Pool and lazy river are free for cruise passengers; drinks ~US$11–17; Monkey Island extra (~US$25)",
    priceNoteLocalized: {
      es: "Piscina y río lento son gratis para pasajeros de crucero; tragos ~US$11–17; Monkey Island extra (~US$25)",
      fr: "Piscine et lazy river gratuits pour les croisiéristes ; boissons ~11–17 $ US ; Monkey Island en plus (~25 $ US)",
    },
    attribution: "POP research · Port Taino Bay FAQ + Cruise Critic",
    researchNotes:
      "Official FAQ: free pools/lazy river/hammocks; Monkey Island on-site extra. Cruise Critic: sun loungers first-come. Tripadvisor: drinks US$11–17. Gated — not a public day pass.",
    updatedAt: AT,
  },
  {
    eventId: "amber-cove-village-daily",
    seriesKey: "amber-cove:daily",
    body: "Do this first if you might skip the taxi — Aqua Zone loungers go early, and Cofresí/Centro only make sense with a long window.",
    localized: {
      es: "Haz esto primero si podrías saltarte el taxi — las tumbonas del Aqua Zone se van temprano, y Cofresí/Centro solo valen con una ventana larga.",
      fr: "Faites ça d'abord si vous pourriez zapper le taxi — les transats de l'Aqua Zone partent tôt, et Cofresí/centre ne valent qu'avec une large fenêtre.",
    },
    priceFeel: "free",
    priceNote:
      "Aqua Zone pool and waterslides are free for cruise passengers; zip line and cabanas extra; drinks are ship-port priced",
    priceNoteLocalized: {
      es: "Piscina Aqua Zone y toboganes son gratis para pasajeros de crucero; tirolina y cabañas extra; tragos a precio de puerto",
      fr: "Piscine Aqua Zone et toboggans gratuits pour les croisiéristes ; tyrolienne et cabanas en plus ; boissons au tarif port",
    },
    attribution: "POP research · Amber Cove FAQ + port guides",
    researchNotes:
      "Official FAQ: Aqua Zone pool/slides free; zip line, kayaks, cabanas paid. Cruise-passenger only. Typical hours ~8 AM–6 PM with ship day. Address KM 10 Carretera PP–Navarrete.",
    updatedAt: AT,
  },
  {
    eventId: "fun-city-daily",
    seriesKey: "fun-city:daily",
    body: "Best with kids, or anyone who wants a speed break between beach days.",
    localized: {
      es: "Mejor con niños, o para quien quiera un descanso de velocidad entre días de playa.",
      fr: "Idéal avec des enfants, ou pour une pause vitesse entre deux plages.",
    },
    priceFeel: "moderate",
    priceNote:
      "Pay per ride/session — tourist attraction pricing; check package deals on site",
    priceNoteLocalized: {
      es: "Pagas por vuelta/sesión — precios de atracción turística; mira paquetes en sitio",
      fr: "Payez par tour/session — tarifs attraction ; packs sur place",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Fun City Action Park seed.",
    updatedAt: AT,
  },
  {
    eventId: "outback-safari-daily",
    seriesKey: "outback-adventures:daily",
    body: "More cultural day trip than adrenaline park — bring sun protection for the open-air truck.",
    localized: {
      es: "Más day trip cultural que parque de adrenalina — lleva protección solar para el camión abierto.",
      fr: "Plus day trip culturel que parc d'adrénaline — prévoyez une protection solaire pour le camion ouvert.",
    },
    priceFeel: "upscale",
    priceNote:
      "Full-day tour rate (USD band) — usually includes pickup; confirm inclusions when you book",
    priceNoteLocalized: {
      es: "Tarifa de tour de día completo (banda USD) — suele incluir pickup; confirma inclusiones al reservar",
      fr: "Tarif tour journée (bande USD) — pickup souvent inclus ; confirmez à la réservation",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Outback Adventures seed.",
    updatedAt: AT,
  },
  {
    eventId: "liquid-blue-watersports-daily",
    seriesKey: "liquid-blue-cabarete:daily",
    body: "Book ahead — sessions are wind-dependent, and this is separate from the sunrise yoga on the same beach.",
    localized: {
      es: "Reserva antes — las sesiones dependen del viento, y esto es distinto del yoga al amanecer en la misma playa.",
      fr: "Réservez à l'avance — les sessions dépendent du vent, et c'est distinct du yoga sunrise sur la même plage.",
    },
    priceFeel: "upscale",
    priceNote:
      "Lesson/rental packages in USD — confirm rates on WhatsApp before you go",
    priceNoteLocalized: {
      es: "Paquetes de clase/alquiler en USD — confirma tarifas por WhatsApp antes de ir",
      fr: "Packs cours/location en USD — confirmez les tarifs sur WhatsApp avant d'y aller",
    },
    attribution: "POP research · venue site",
    researchNotes: "Liquid Blue watersports daily seed.",
    updatedAt: AT,
  },
  {
    eventId: "el-carey-weekend-nightlife",
    seriesKey: "el-carey-puerto-plata:weekly",
    body: "Thu/Sun DJ nights on Costambar sand — plan a ride west of town; louder than weekday dining, quieter than a Malecón club crawl.",
    localized: {
      es: "DJ jueves/domingo en la arena de Costambar — planea transporte al oeste del centro; más fuerte que cenar entre semana, más suave que un crawl del Malecón.",
      fr: "DJ jeu/dim sur le sable de Costambar — prévoyez un trajet à l'ouest du centre ; plus fort qu'un dîner en semaine, plus soft qu'un crawl Malecón.",
    },
    priceFeel: "moderate",
    priceNote:
      "Beach-club drinks and food — moderate local/tourist mix; usually no cover",
    priceNoteLocalized: {
      es: "Tragos y comida de beach club — mezcla local/turista moderada; suele ser sin cover",
      fr: "Verres et food beach club — mix local/touriste modéré ; souvent sans cover",
    },
    attribution: "POP research · @diaynocherestaurantelcarey schedule",
    researchNotes:
      "IG weekly schedule Sep 2026: Thu/Sun DJ en vivo. Venue phone +1 849-440-4199.",
    updatedAt: "2026-09-10T15:00:00.000Z",
  },
  {
    eventId: "natura-cabana-yoga-daily",
    seriesKey: "natura-cabana:daily",
    body: "Confirm class times with the resort — this is a guest-oriented practice, not a drop-in public class.",
    localized: {
      es: "Confirma horarios con el resort — es una práctica orientada a huéspedes, no una clase pública de acceso libre.",
      fr: "Confirmez les horaires avec le resort — pratique orientée hôtes, pas un cours public en accès libre.",
    },
    priceFeel: "upscale",
    priceNote:
      "Resort class fees — guests may have different rates; confirm when booking",
    priceNoteLocalized: {
      es: "Tarifas de clase de resort — huéspedes pueden tener tarifas distintas; confirma al reservar",
      fr: "Tarifs cours resort — hôtes peuvent avoir d'autres tarifs ; confirmez à la réservation",
    },
    attribution: "POP research · venue site",
    researchNotes: "Natura Cabana yoga temple seed.",
    updatedAt: AT,
  },
  {
    eventId: "macorix-house-of-rum",
    seriesKey: "macorix-house-of-rum:weekdays",
    body: "A compact alternative to Brugal's bigger campus if you just want brand context and a tasting.",
    localized: {
      es: "Una alternativa compacta a Brugal si solo quieres contexto de marca y una cata.",
      fr: "Une alternative compacte à Brugal si vous voulez juste du contexte de marque et une dégustation.",
    },
    priceFeel: "moderate",
    priceNote:
      "Tour + tasting package — confirm fee on site; bottles extra in the shop",
    priceNoteLocalized: {
      es: "Paquete tour + cata — confirma tarifa en sitio; botellas extra en tienda",
      fr: "Pack visite + dégustation — confirmez sur place ; bouteilles en plus en boutique",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Macorix House of Rum seed.",
    updatedAt: AT,
  },
  {
    eventId: "casa-de-la-cultura-exhibitions",
    seriesKey: "casa-de-la-cultura:weekdays",
    body: "Check what's on that week before you go — the program rotates.",
    localized: {
      es: "Revisa qué hay esa semana antes de ir — el programa rota.",
      fr: "Vérifiez le programme de la semaine avant d'y aller — ça change.",
    },
    priceFeel: "free",
    priceNote:
      "Usually free exhibitions — special ticketed performances when announced",
    priceNoteLocalized: {
      es: "Exposiciones suelen gratis — shows especiales con boleto cuando se anuncian",
      fr: "Expos souvent gratuites — spectacles payants quand annoncés",
    },
    attribution: "POP research · venue listing",
    researchNotes: "Casa de la Cultura seed.",
    updatedAt: AT,
  },
  // ASA Survival Series — same VIP night experience across five Saturdays.
  ...[
    "ingest-asa-survival-series-cdf-vs-dracos-game-1",
    "ingest-asa-survival-series-cdf-vs-dracos-game-2",
    "ingest-asa-survival-series-cdf-vs-dracos-game-3",
    "ingest-asa-survival-series-cdf-vs-dracos-game-4",
    "ingest-asa-survival-series-cdf-vs-dracos-game-5",
  ].map(
    (eventId): EventOpinion => ({
      eventId,
      body: "Buy the VIP pass if you want a reserved seat plus the included meal and drink — otherwise you're in a loud local indoor gym, not a resort show.",
      localized: {
        es: "Compra el pase VIP si quieres asiento reservado más comida y trago incluidos — si no, es un gimnasio techado local ruidoso, no un show de resort.",
        fr: "Prenez le pass VIP pour une place réservée plus repas et boisson inclus — sinon c'est un gymnase couvert local et bruyant, pas un show de resort.",
      },
      priceFeel: "moderate",
      priceNote:
        "VIP Game Pass from ~US$13 on Eventbrite — reserved seat, meal voucher, and one alcoholic or two soft drinks",
      priceNoteLocalized: {
        es: "Pase VIP desde ~US$13 en Eventbrite — asiento reservado, vale de comida y un trago alcohólico o dos sin alcohol",
        fr: "Pass VIP dès ~US$13 sur Eventbrite — place réservée, bon repas et une boisson alcoolisée ou deux softs",
      },
      attribution: "POP research · Eventbrite VIP listing",
      researchNotes:
        "Eventbrite VIP Game Pass from $13; inclusions: reserved VIP seating, meal voucher, one alcoholic or two non-alcoholic drinks; free parking; Club Deportivo Fantastico, Puerto Plata.",
      updatedAt: AT,
    }),
  ),
  {
    eventId: "master-of-the-ocean-2026",
    body: "Watch from Kite Beach for free — this is a five-sport waterman contest, not a kite-festival party on the sand. Bring sun protection; wind and heat run the day.",
    localized: {
      es: "Mira desde Kite Beach gratis — es un contest de cinco deportes, no una fiesta-festival en la arena. Lleva protección solar; viento y calor mandan el día.",
      fr: "Regardez depuis Kite Beach gratuitement — c'est un contest cinq sports, pas une fête-festival sur le sable. Crème solaire ; vent et chaleur font la journée.",
    },
    priceFeel: "free",
    priceNote: "Spectating is free on Kite Beach — food/drinks at beach bars; athlete registration is separate",
    priceNoteLocalized: {
      es: "Ver es gratis en Kite Beach — comida/tragos en bares de playa; el registro de atletas es aparte",
      fr: "Spectating gratuit sur Kite Beach — resto/boissons aux bars plage ; l'inscription athlète est à part",
    },
    attribution: "POP research · masteroftheocean.org",
    researchNotes: "Official 21st edition Sep 16–20 2026 Cabarete; five disciplines; spectator-free.",
    updatedAt: "2026-08-17T13:00:00.000Z",
  },
  {
    eventId: "meclao-rooftop-live-nights",
    seriesKey: "meclao-rooftop:weekly",
    body: "Last weeks on Luis Ginebra — they’re open only through end of 2026, so go after 9 PM for a live set before New Year’s; Monday stays dark.",
    localized: {
      es: "Últimas semanas en Luis Ginebra — solo abren hasta fin de 2026, así que ve después de las 9 PM por un set en vivo antes de Año Nuevo; el lunes sigue cerrado.",
      fr: "Dernières semaines sur Luis Ginebra — ouverts seulement jusqu’à fin 2026, allez après 21 h pour un set live avant le Nouvel An ; lundi reste fermé.",
    },
    priceFeel: "moderate",
    priceNote: "Typical Google spend DOP 500–1,000 — cocktails and rooftop, not a colmado night",
    priceNoteLocalized: {
      es: "Gasto típico en Google DOP 500–1,000 — cócteles y rooftop, no noche de colmado",
      fr: "Budget Google typique DOP 500–1 000 — cocktails rooftop, pas soirée de quartier",
    },
    attribution: "POP research · @meclaorooftop farewell + listing hours",
    ratingCite: "Google 4.5",
    googleRating: 4.5,
    googleReviewCount: 364,
    researchNotes:
      "Venue farewell (@meclaorooftop): open only through end of 2026 / closing after New Year’s. Closed Mon; Tue–Thu/Sun 6pm–2am; Fri–Sat 6pm–4am; Av. Luis Ginebra.",
    updatedAt: "2026-12-18T18:00:00.000Z",
  },
  {
    eventId: "terraza-ocean-world-evenings",
    body: "This is the marina terrace after the dolphin park shuts — drinks and casino, not the day-ticket animal shows.",
    localized: {
      es: "Es la terraza de la marina cuando cierra el parque de delfines — tragos y casino, no los shows de día.",
      fr: "C'est la terrasse marina une fois le parc dauphins fermé — verres et casino, pas les shows de journée.",
    },
    priceFeel: "moderate",
    priceNote: "Google spend band DOP 500–2,500 — evening drinks/casino, separate from the adventure-park ticket",
    priceNoteLocalized: {
      es: "Rango Google DOP 500–2,500 — tragos/casino de noche, aparte del ticket del parque",
      fr: "Fourchette Google DOP 500–2 500 — verres/casino du soir, distinct du billet parc",
    },
    attribution: "POP research · oceanworld.net terrace page",
    ratingCite: "Google 4.6",
    googleRating: 4.6,
    googleReviewCount: 31,
    researchNotes: "Official terrace open daily from 9am; nightlife after park hours. Phone +18092911000.",
    updatedAt: "2026-08-17T13:00:00.000Z",
  },
  {
    eventId: "iberostar-costa-dorada-day-pass",
    seriesKey: "iberostar-waves-costa-dorada:daily",
    body: "Buy the all-inclusive pass for the Costa Dorada resort day next to Kviar — pools, beach, and buffet, not a walk-in, and not the casino next door. Hotel closed 30 Aug–26 Oct 2026 for refurbishment.",
    localized: {
      es: "Compra el pase todo incluido para el día de resort en Costa Dorada junto a Kviar — piscinas, playa y buffet, no es entrar sin reserva ni el casino de al lado. Hotel cerrado del 30 ago al 26 oct 2026 por reforma.",
      fr: "Achetez le pass tout compris pour la journée resort à Costa Dorada à côté de Kviar — piscines, plage et buffet, pas une entrée libre ni le casino d'à côté. Hôtel fermé du 30 août au 26 oct. 2026 pour rénovation.",
    },
    priceFeel: "upscale",
    priceNote:
      "From US$65 adult / US$33 child (2–12) on Iberostar Local Experiences; under 2 free. Pools 9:00 AM–6:00 PM. Hotel closed 30 Aug–26 Oct 2026.",
    priceNoteLocalized: {
      es: "Desde US$65 adulto / US$33 niño (2–12) en Iberostar Local Experiences; menores de 2 gratis. Piscinas 9:00 AM–6:00 PM. Hotel cerrado 30 ago–26 oct 2026.",
      fr: "À partir de 65 $ US adulte / 33 $ US enfant (2–12) sur Iberostar Local Experiences ; moins de 2 ans gratuit. Piscines 9 h–18 h. Hôtel fermé du 30 août au 26 oct. 2026.",
    },
    attribution: "POP research · Iberostar Local Experiences day pass",
    researchNotes:
      "Official day pass: pools 09:00–18:00, from US$65/US$33, under 2 free. OSM 19.775977,-70.657986 next to Kviar/Be Live Marien. Hotel closed 30 Aug–26 Oct 2026. Phone +1 809 320 1000.",
    updatedAt: "2026-08-24T21:00:00.000Z",
  },
  {
    eventId: "gran-ventana-day-pass",
    seriesKey: "gran-ventana-beach-resort:daily",
    body: "Buy the Playa Dorada VH pass — lunch, pools, and snacks, not a walk-in, and Vintage Club is hotel guests only.",
    localized: {
      es: "Compra el pase VH de Playa Dorada — almuerzo, piscinas y snacks, no es entrar sin reserva, y el Vintage Club es solo para huéspedes.",
      fr: "Achetez le pass VH de Playa Dorada — déjeuner, piscines et snacks, pas une entrée libre, et le Vintage Club est réservé aux clients de l'hôtel.",
    },
    priceFeel: "upscale",
    priceNote:
      "From US$62 on the official Gran Ventana day-pass page; lunch 12:30–3:00 PM, snacks until 5:00 PM. Confirm taxes at booking.",
    priceNoteLocalized: {
      es: "Desde US$62 en la página oficial del day pass Gran Ventana; almuerzo 12:30–3:00 PM, snacks hasta las 5:00 PM. Confirma impuestos al reservar.",
      fr: "À partir de 62 $ US sur la page officielle du day pass Gran Ventana ; déjeuner 12 h 30–15 h, snacks jusqu'à 17 h. Confirmez les taxes à la réservation.",
    },
    attribution: "POP research · Gran Ventana official day pass",
    researchNotes:
      "Official package: US$62, lunch Las Almejas 12:30–15:00, Ocean Grill snacks 12:00–17:00, five bars, three pools, beach loungers. Phone +1 809 320 2111. Vintage Club hotel-guest only.",
    updatedAt: "2026-08-27T05:00:00.000Z",
  },
  {
    eventId: "cofresi-palm-day-pass",
    seriesKey: "cofresi-palm-beach-spa:daily",
    body: "Buy the Lifestyle Cofresí daytime pass for pools and lunch — not ICE, not the Colosseum, and not Ocean World next door.",
    localized: {
      es: "Compra el pase de día Lifestyle Cofresí por piscinas y almuerzo — no es ICE, ni el Colosseum, ni Ocean World al lado.",
      fr: "Achetez le pass de jour Lifestyle Cofresí pour piscines et déjeuner — pas ICE, pas le Colosseum, et pas Ocean World à côté.",
    },
    priceFeel: "upscale",
    priceNote:
      "From US$106 on ResortPass; day guest access 10:30 AM–5:30 PM. Wristband nightlife is not included.",
    priceNoteLocalized: {
      es: "Desde US$106 en ResortPass; acceso day guest 10:30 AM–5:30 PM. El nightlife con pulsera no está incluido.",
      fr: "À partir de 106 $ US sur ResortPass ; accès day guest 10 h 30–17 h 30. Le nightlife avec bracelet n'est pas inclus.",
    },
    attribution: "POP research · ResortPass Cofresí Palm day pass",
    researchNotes:
      "ResortPass all-inclusive day pass 10:30–17:30 from US$106. OSM 19.8187231,-70.7303509. Phone +1 809 970 7777. Distinct from public Playa Cofresí and VIP Beach Lifestyles takeovers.",
    updatedAt: "2026-08-27T05:00:00.000Z",
  },
  {
    eventId: "cofresi-beach-sunset-walk",
    seriesKey: "playa-cofresi:daily",
    body: "A free family sunset on the bay — snack cash only, and you are next to the marina, not on a remote wild beach.",
    localized: {
      es: "Atardecer familiar gratis en la bahía — snacks en efectivo, y estás junto a la marina, no en una playa virgen.",
      fr: "Sunset familial gratuit sur la baie — snacks en cash, et vous êtes le long de la marina, pas une plage sauvage.",
    },
    priceFeel: "free",
    priceNote: "No ticket — beach snacks are cash; this is not Ocean World's paid park entry",
    priceNoteLocalized: {
      es: "Sin boleto — meriendas en efectivo; no es la entrada paga del parque Ocean World",
      fr: "Sans billet — meriendas en cash ; ce n'est pas l'entrée payante du parc Ocean World",
    },
    attribution: "POP research · Cofresí beach listing",
    researchNotes: "Public beach west of PP city; family sunset walk.",
    updatedAt: "2026-08-17T13:00:00.000Z",
  },
  {
    eventId: "laguna-sov-day-park",
    seriesKey: "laguna-sov:daily",
    body: "This is the kids’ water park inside the gated village — pay the day pass for slides and inflatables, not a free HOA pool, and not El Choco’s lagoon.",
    localized: {
      es: "Es el parque acuático de niños dentro del residencial — paga el day pass por toboganes e inflables, no es piscina gratis de HOA ni la laguna de El Choco.",
      fr: "C'est le parc aquatique enfants dans le village fermé — payez le day pass pour toboggans et inflatables, pas une piscine HOA gratuite ni la lagune El Choco.",
    },
    priceFeel: "budget",
    priceNote: "Official day pass RD$700 adults (15+) / RD$600 kids (3–14); under 3 free; VIP zone RD$1,500 — food not included",
    priceNoteLocalized: {
      es: "Day pass oficial RD$700 adultos (15+) / RD$600 niños (3–14); menores de 3 gratis; zona VIP RD$1,500 — comida no incluida",
      fr: "Day pass officiel RD$700 adultes (15+) / RD$600 enfants (3–14) ; moins de 3 ans gratuit ; zone VIP RD$1 500 — nourriture non incluse",
    },
    attribution: "POP research · lagunasov.do + Google Maps",
    ratingCite: "Google 4.5",
    googleRating: 4.5,
    googleReviewCount: 529,
    researchNotes:
      "Google Maps Laguna SOV 19.7773238,-70.4988058; hours 10am–6pm daily; June 2025 PASADÍA rates still matching Aug 2026 posts RD$700/600.",
    updatedAt: "2026-08-17T15:10:00.000Z",
  },
  {
    eventId: "santa-fe-sov-day-pass",
    seriesKey: "santa-fe-sov:daily",
    body: "Buy the day pass for the oceanfront fortress, pools, and Santa Maria ship restaurant — the fee is a door price (not a food credit) and you can bring your own food and drinks. This is not Restaurant Maria.",
    localized: {
      es: "Compra el day pass por la fortaleza frente al mar, piscinas y el restaurante-barco Santa Maria — la tarifa es de puerta (no es crédito de comida) y puedes traer comida y bebidas. No es Restaurant Maria.",
      fr: "Achetez le day pass pour la forteresse océanfront, les piscines et le restaurant-bateau Santa Maria — le tarif est un droit d’entrée (ce n’est pas un crédit resto) et vous pouvez apporter nourriture et boissons. Ce n’est pas Restaurant Maria.",
    },
    priceFeel: "upscale",
    priceNote:
      "Non-consumable — weekdays adults RD$1,000 / kids RD$800; weekends & holidays adults RD$1,200 / kids RD$1,000; BYO food and drinks — pasadia.santafe.do",
    priceNoteLocalized: {
      es: "No consumible — entre semana adultos RD$1,000 / niños RD$800; fines de semana y feriados adultos RD$1,200 / niños RD$1,000; puedes traer comida y bebidas — pasadia.santafe.do",
      fr: "Non consommable — semaine adultes RD$1,000 / enfants RD$800 ; week-ends et fériés adultes RD$1,200 / enfants RD$1,000 ; nourriture et boissons perso OK — pasadia.santafe.do",
    },
    attribution: "POP research · @santafesov Nuevas tarifas flyer + pasadia.santafe.do",
    researchNotes:
      "Editor tarifas flyer confirms rates from 12 Oct 2026 still current: daily 10–7; non-consumable weekdays RD$1000/800, weekends & holidays RD$1200/1000; BYO food and drinks; baked pork/chicken + new menu. Ticket URL pasadia.santafe.do.",
    updatedAt: "2026-11-28T15:00:00.000Z",
  },
  {
    eventId: "restaurant-maria-day-pass",
    seriesKey: "restaurant-maria-sov:daily",
    body: "Come for ocean-view dining and the infinity pool — the day pass is for the water, not a free stroll, and it is not Santa Fe’s Santa Maria ship.",
    localized: {
      es: "Ven por la cena con vista al mar y el infinity pool — el day pass es para el agua, no un paseo gratis, y no es el barco Santa Maria de Santa Fe.",
      fr: "Venez pour le dîner vue océan et l'infinity pool — le day pass est pour l'eau, pas une balade gratuite, et ce n'est pas le bateau Santa Maria de Santa Fe.",
    },
    priceFeel: "upscale",
    priceNote: "Day pass available daily — owners/tenants free; Google spend DOP 500–3,000; confirm consumable pool+dining rates on WhatsApp +1 829 961-4455",
    priceNoteLocalized: {
      es: "Day pass disponible todos los días — dueños/inquilinos gratis; gasto Google DOP 500–3,000; confirma tarifas consumibles de piscina+cena por WhatsApp +1 829 961-4455",
      fr: "Day pass tous les jours — propriétaires/locataires gratuits ; budget Google DOP 500–3 000 ; confirmez les tarifs consommables piscine+dîner par WhatsApp +1 829 961-4455",
    },
    attribution: "POP research · oceanvillagedeluxe.com restaurant-maria + Google Maps",
    ratingCite: "Google 4.5",
    googleRating: 4.5,
    googleReviewCount: 629,
    researchNotes:
      "Daily 8am–10pm; Google Maps 19.7813838,-70.5040742; spend band DOP 500–3,000 (147 reports); 2021 published RD$1500/500 not restated on current official page so callForPricing; reservations +18299614455.",
    updatedAt: "2026-08-17T15:10:00.000Z",
  },
  {
    eventId: "crazy-lobster-beach-dining",
    seriesKey: "crazy-lobster-maimon:daily",
    body: "Walk the beach from Senator or Playabachata for grilled lobster at a sand hut — sit-down seafood, not the resort buffet, and hours can shift so call first.",
    localized: {
      es: "Camina por la playa desde Senator o Playabachata por langosta a la parrilla en una caseta — mariscos sentados, no el buffet del resort; las horas cambian, llama antes.",
      fr: "Marchez la plage depuis Senator ou Playabachata pour la langouste grillée en paillote — fruits de mer assis, pas le buffet resort ; les horaires bougent, appelez d'abord.",
    },
    priceFeel: "upscale",
    priceNote:
      "No cover — lobster and seafood at tourist $$–$$$ beach-grill prices; cash-friendly; call +1 809-749-6917",
    priceNoteLocalized: {
      es: "Sin cover — langosta y mariscos a precios de parrilla de playa $$–$$$; fácil en efectivo; llama al +1 809-749-6917",
      fr: "Sans cover — langouste et fruits de mer au tarif grill plage $$–$$$ ; cash friendly ; appelez le +1 809-749-6917",
    },
    attribution: "POP research · TripAdvisor Crazy Lobster Bar And Grill",
    ratingCite: "TripAdvisor 4.9 (9 reviews)",
    researchNotes:
      "Caseta 21 Playa Los Cocos, Maimón; reviews cite Senator Puerto Plata, Playabachata, Amber Cove. Pin at Senator beach 19.8341,-70.7707 — ignore TripAdvisor geo near Buen Hombre. Unclaimed TA hours (24h, closed Mon) look placeholder; guests describe lunch through early evening. Phone +1 809-749-6917. 9 TA reviews.",
    updatedAt: "2026-08-18T14:30:00.000Z",
  },
  {
    eventId: "don-limon-beach-dining",
    seriesKey: "don-limon-cofresi:daily",
    body: "Come for the family-run welcome — reviewers name Don Limón and the staff as much as the Cuban sandwich. Sit down and let them take care of you; this is not a grab-and-go beach hut.",
    localized: {
      es: "Ven por la bienvenida de familia — las reseñas nombran a Don Limón y al staff tanto como el sándwich cubano. Siéntate y déjate atender; no es un kiosco para llevar.",
      fr: "Venez pour l'accueil familial — les avis nomment Don Limón et l'équipe autant que le sandwich cubain. Asseyez-vous et laissez-vous chouchouter ; pas un kiosque à emporter.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — typical Google spend around DOP 500–1,000; Cuban sandwiches and cocktails, not a resort buffet",
    priceNoteLocalized: {
      es: "Sin cover — gasto típico en Google DOP 500–1,000; sándwiches cubanos y cócteles, no buffet de resort",
      fr: "Sans cover — budget Google typique DOP 500–1 000 ; sandwiches cubains et cocktails, pas un buffet resort",
    },
    attribution: "POP research · Google reviews",
    ratingCite: "Google 4.8",
    googleRating: 4.8,
    googleReviewCount: 165,
    researchNotes:
      "Google Maps Don Limon 19.8220126,-70.7301193; 4.8 from 165 reviews (Aug 20 2026). Daily 11AM–1AM. Plus code R7C9+RX Cofresi. Phone +18092157676. Instagram @donlimon02. Review topics: Cuban sandwich 27, Cuban food 21, beach view 10, mojitos 5. Restaurant Guru #1 of 20 in Cofresi; guests cite family service (Joanna Bruno, Mariana Yanes, Lesther Diaz). Price reports DOP 500–1,000 typical; Google $1–2,000 band is DOP.",
    updatedAt: "2026-08-20T18:50:00.000Z",
  },
  {
    eventId: "los-tres-cocos-dinner",
    seriesKey: "los-tres-cocos-cofresi:weekly:closed-tue",
    body: "Book ahead — chef Micky greets the room in a garden dining hall, not a beach hut; Tuesday is closed, and this is the reservation dinner next to casual Don Limón on Cofresí.",
    localized: {
      es: "Reserva con tiempo — el chef Micky saluda en un salón-jardín, no en caseta de playa; martes cerrado, y es la cena con reserva junto al casual Don Limón en Cofresí.",
      fr: "Réservez — le chef Micky accueille en salle jardin, pas en paillote plage ; fermé mardi, et c'est le dîner sur réservation à côté du casual Don Limón à Cofresí.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — Google reports DOP 500–3,000 per person; reserve by phone +1 809-970-7627",
    priceNoteLocalized: {
      es: "Sin cover — Google indica DOP 500–3,000 por persona; reserva al +1 809-970-7627",
      fr: "Sans cover — Google indique DOP 500–3 000 par personne ; réservez au +1 809-970-7627",
    },
    attribution: "POP research · Google Maps",
    ratingCite: "Google 4.8",
    googleRating: 4.8,
    googleReviewCount: 326,
    researchNotes:
      "Google Maps Los Tres Cocos 19.8070375,-70.7270156; 4.8 from 326 reviews (Aug 25 2026). Wed–Mon 5–11 PM, closed Tue. Plus code R74F+R59 La Roka Cofresi. Phone +18099707627. Instagram @lostrescocosrd. TripAdvisor ~4.8/338 historically. Topics: cozy place, chef interaction, mahi mahi, ribs. Austrian chef Micky; Caribbean–European menu.",
    updatedAt: "2026-08-25T16:49:00.000Z",
  },
  {
    eventId: "ocean-winds-karaoke-nights",
    seriesKey: "hotel-ocean-winds:weekly:6",
    body: "New Saturday karaoke at Amado’s — take the mic from 8 PM, not Facebook’s midnight stamp; hotel restaurant, not El Carey’s beach night.",
    localized: {
      es: "Karaoke nuevo los sábados en Amado’s — micrófono desde las 8 PM, no el sello de medianoche de Facebook; restaurante de hotel, no la noche de playa de El Carey.",
      fr: "Nouveau karaoké samedi chez Amado’s — micro dès 20 h, pas le tampon minuit Facebook ; resto d'hôtel, pas la nuit plage d'El Carey.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover announced — pay for food and drinks; WhatsApp +1 849-591-5588",
    priceNoteLocalized: {
      es: "Sin cover anunciado — pagas comida y tragos; WhatsApp +1 849-591-5588",
      fr: "Pas de cover annoncé — vous payez nourriture et verres ; WhatsApp +1 849-591-5588",
    },
    attribution: "POP research · Facebook event + hoteloceanwinds.com",
    researchNotes:
      "FB event 1076617124903340: inauguration Sat 22 Aug 2026, then every Saturday from 8:00 PM at Amado’s, C. Guayacanes 79. Host Carolina Cruz Castillo / Costambar group. Phone matches hotel WhatsApp.",
    updatedAt: "2026-08-18T20:00:00.000Z",
  },
  {
    eventId: "atlantico-fc-vs-delfines-2026-08-22",
    body: "Matchday 1 at a 2,000-seat LDF ground — go for the 4 PM kickoff, not a night game; buy at the gate and don’t confuse it with Atléticos baseball at José Briceño.",
    localized: {
      es: "Jornada 1 en una cancha LDF de 2.000 asientos — ve al saque de las 4 PM, no es partido de noche; boletos en taquilla y no lo confundas con el béisbol de Atléticos en José Briceño.",
      fr: "1re journée dans un stade LDF de 2 000 places — allez pour le coup d'envoi 16 h, pas un match de nuit ; billets au guichet et ne confondez pas avec le baseball Atléticos à José Briceño.",
    },
    priceFeel: "budget",
    priceNote: "Stadium gate tickets — typical LDF home prices, no todotickets page for this match",
    priceNoteLocalized: {
      es: "Boletos en taquilla del estadio — precios típicos LDF de local; no hay página en todotickets para este partido",
      fr: "Billets au guichet du stade — tarifs LDF domicile habituels ; pas de page todotickets pour ce match",
    },
    attribution: "POP research · Fútbol Total RD + El Nuevo Diario + Google 4.2",
    ratingCite: "Google 4.2",
    googleRating: 4.2,
    researchNotes:
      "Fútbol Total RD lists Sat 22 Aug 2026 4:00 PM Atlántico vs Delfines at Leonel Plácido. El Nuevo Diario confirms jornada 1. Google Polideportivo 4.2/394.",
    updatedAt: "2026-08-21T16:00:00.000Z",
  },
  {
    eventId: "dewry-luciano-zona-acapella-2026-08-23",
    body: "18+ Malecón típico — free at the door, but drinks run nightclub money; Sunday accordion night, not a tourist beach bar.",
    localized: {
      es: "Típico 18+ del Malecón — entran gratis, pero los tragos son de discoteca; noche de acordeón del domingo, no un beach bar turista.",
      fr: "Típico 18+ du Malecón — gratuit à l'entrée, mais verres tarif club ; soirée accordéon du dimanche, pas un beach bar touriste.",
    },
    priceFeel: "moderate",
    priceNote: "Free entry and parking; Google reports ~RD$500–1,000 per person on drinks/food",
    priceNoteLocalized: {
      es: "Entrada y parqueo gratis; Google reporta ~RD$500–1,000 por persona en tragos/comida",
      fr: "Entrée et parking gratuits ; Google indique ~RD$500–1 000 par personne en verres/repas",
    },
    attribution: "POP research · flyer + Google Maps (354 reviews, sea-view / Sunday mentions)",
    researchNotes:
      "Flyer: Dewry Luciano Domingo Típico 23 Aug, entrada/parqueo gratis, 18+, WhatsApp 829-726-0344. Google place ChIJMRMD8EvusY4RcIGbv5r8m6U, reviews mention sundays and sea view.",
    updatedAt: "2026-08-21T16:00:00.000Z",
  },
  {
    eventId: "pop-cinemas-week-2026-08-20",
    body: "Spanish dubs only this week — bring a sweater; reviewers still warn the mall AC runs meat-locker cold.",
    localized: {
      es: "Solo doblaje en español esta semana — lleva suéter; las reseñas siguen avisando que el aire del mall está helado.",
      fr: "Uniquement en version espagnole cette semaine — prenez un pull ; les avis préviennent encore que la clim du mall est glaciale.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 per person every day; snacks extra — cinemaspop.com.do / 809-320-1400",
    priceNoteLocalized: {
      es: "RD$300 por persona todos los días; snacks aparte — cinemaspop.com.do / 809-320-1400",
      fr: "RD$300 par personne tous les jours ; snacks en plus — cinemaspop.com.do / 809-320-1400",
    },
    attribution: "POP research · POP Cinemas flyer + Google Maps (788 reviews)",
    researchNotes:
      "Flyer week of 20–26 Aug 2026, all Español, 300 P/P. Google Pop Cinemas in Playa Dorada Shopping Centre. Historic DR1/reviewer notes on cold AC and Spanish prints.",
    updatedAt: "2026-08-21T16:00:00.000Z",
  },
  {
    eventId: "pop-cinemas-week-2026-09-11",
    body: "Spanish-audio mall cinema week — Animal Farm early, Fast & Furious mid-evening; confirm Spider-Man / Código / late horror slots on cinemaspop.com.do. Bring a sweater for the AC.",
    localized: {
      es: "Semana de cine en el mall con audio en español — Animal Farm temprano, Rápido y Furioso a media noche; confirma Spider-Man / Código / terror tarde en cinemaspop.com.do. Lleva suéter por el aire.",
      fr: "Semaine cinéma mall en version espagnole — Animal Farm tôt, Fast & Furious en soirée ; confirmez Spider-Man / Código / horreur tardive sur cinemaspop.com.do. Prenez un pull pour la clim.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 per person every day; snacks extra — cinemaspop.com.do / 809-320-1400",
    priceNoteLocalized: {
      es: "RD$300 por persona todos los días; snacks aparte — cinemaspop.com.do / 809-320-1400",
      fr: "RD$300 par personne tous les jours ; snacks en plus — cinemaspop.com.do / 809-320-1400",
    },
    attribution: "POP research · @cinemaspop Sep 11–17 cartelera",
    researchNotes:
      "Editor screenshot / IG @cinemaspop — week Thu 11–Wed 17 Sep 2026. Timed: Rebelión en la granja 5:45 PM, Rápido y Furioso 25th 7:45 PM (Español). Also Spider-Man, Código: Venganza, La Sombra del Exorcista (late ~to 9:45 PM). RD$300. Do not invent missing times.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "petit-francois-friday-karaoke",
    seriesKey: "le-petit-francois:weekly:5",
    body: "Karaoke from 8 PM with DJ Binbi — Google’s midnight close is the kitchen; the beach party is listed until 2 AM on the official site.",
    localized: {
      es: "Karaoke desde las 8 PM con DJ Binbi — el cierre de medianoche de Google es la cocina; la beach party está hasta las 2 AM en el sitio oficial.",
      fr: "Karaoké dès 20 h avec DJ Binbi — la fermeture minuit Google est la cuisine ; la beach party va jusqu'à 2 h sur le site officiel.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — pay for food and drinks; Limoncello shots 2-for-1 this week; Google 4.4 from 869 reviews",
    priceNoteLocalized: {
      es: "Sin cover — pagas comida y tragos; shots de limoncello 2x1 esta semana; Google 4.4 de 869 reseñas",
      fr: "Pas de cover — vous payez nourriture et verres ; shots limoncello 2 pour 1 cette semaine ; Google 4,4 sur 869 avis",
    },
    attribution: "POP research · lepetitfrancois.com + Google 4.4",
    ratingCite: "Google 4.4",
    googleRating: 4.4,
    researchNotes:
      "Editor correction 2026-10-06: Friday karaoke DJ is DJ Binbi (not Leandro). Spanish site 8 PM–2 AM. Google 4.4/869, phone +1 829-492-2910, El Pueblito / Playa Chaparral.",
    updatedAt: "2026-10-06T18:00:00.000Z",
  },
  {
    eventId: "waterfront-playa-alicia-sunset-dining",
    seriesKey: "waterfront-playa-alicia:daily",
    body: "Come for the Playa Alicia sunset rail, not a quick Pedro Clisante bite — walk-ins work, but book if you want the edge table.",
    localized: {
      es: "Ven por la baranda del atardecer en Playa Alicia, no por un bocado rápido en Pedro Clisante — se puede llegar sin reserva, pero reserva si quieres la mesa del borde.",
      fr: "Venez pour la rambarde sunset de Playa Alicia, pas un snack Pedro Clisante — walk-in possible, mais réservez pour la table du bord.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — pay for dinner and drinks; reviewers call prices fair for the view (TripAdvisor 4.4 / 528)",
    priceNoteLocalized: {
      es: "Sin cover — pagas cena y tragos; las reseñas dicen precios justos por la vista (TripAdvisor 4.4 / 528)",
      fr: "Pas de cover — vous payez dîner et verres ; les avis disent des prix justes pour la vue (TripAdvisor 4,4 / 528)",
    },
    attribution: "POP research · playaalicia.com + TripAdvisor 4.4",
    ratingCite: "TripAdvisor 4.4",
    researchNotes:
      "Official: daily 8 AM–10 PM, 30+ years, walk-ins welcome, +1 809-571-3024. TripAdvisor #2 of 108 Sosúa restaurants, 4.4/528.",
    updatedAt: "2026-08-25T12:00:00.000Z",
  },
  {
    eventId: "waterfront-playa-alicia-friday-jazz",
    seriesKey: "waterfront-playa-alicia:weekly:5",
    body: "Friday is the jazz night on the terrace — pair it with sunset dinner; confirm the set when you WhatsApp the table.",
    localized: {
      es: "El viernes es la noche de jazz en la terraza — combínalo con la cena de atardecer; confirma el set cuando escribas por WhatsApp.",
      fr: "Le vendredi est la soirée jazz sur la terrasse — couplez-la au dîner sunset ; confirmez le set en WhatsApp.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover for the jazz — dinner and drinks on the terrace; WhatsApp +1 809-571-3024",
    priceNoteLocalized: {
      es: "Sin cover por el jazz — cena y tragos en la terraza; WhatsApp +1 809-571-3024",
      fr: "Pas de cover pour le jazz — dîner et verres sur la terrasse ; WhatsApp +1 809-571-3024",
    },
    attribution: "POP research · playaalicia.com/explore-more",
    researchNotes:
      "Official explore-more page: “We do offer live music every Friday.” Menu/review roundups specify jazz Fridays.",
    updatedAt: "2026-08-25T12:00:00.000Z",
  },
  {
    eventId: "rio-sonador-finca-papirucho",
    seriesKey: "finca-papirucho:daily",
    body: "Skip the weekend crush — weekday at Finca Papirucho is the calmer Soñador stretch with bathrooms, a kitchen, and lockers.",
    localized: {
      es: "Sáltate el fin lleno — entre semana en Finca Papirucho es el tramo más tranquilo del Soñador con baños, cocina y lockers.",
      fr: "Évitez le week-end bondé — en semaine à Finca Papirucho, c'est le tronçon Soñador plus calme avec toilettes, cuisine et consigne.",
    },
    priceFeel: "budget",
    priceNote: "Walk-up entry about RD$200; food extra at the finca restaurant",
    priceNoteLocalized: {
      es: "Entrada de walk-up unos RD$200; la comida aparte en el restaurante de la finca",
      fr: "Entrée walk-up environ RD$200 ; repas en plus au restaurant de la finca",
    },
    attribution: "POP research · Puerto Plata DR + local access notes",
    researchNotes:
      "GPS Finca Papirucho / plus code HFW7+4FJ Yásica Arriba. Tourism writeups: ~RD$200 entry, dirt road with cement patches, named pools El Palo and La Cortina. Amenities (bathrooms, restaurant, lockers) and weekday tip from local source.",
    updatedAt: "2026-08-25T12:00:00.000Z",
  },
  {
    eventId: "sunset-grill-velero-beachfront-dining",
    seriesKey: "sunset-grill-velero:daily",
    body: "Hotel terrace on Calle La Punta, open to the public — come for the Cabarete Bay sunset; food reviews are mixed so lead with the view.",
    localized: {
      es: "Terraza de hotel en Calle La Punta, abierta al público — ven por el atardecer en la bahía de Cabarete; las reseñas de comida son mixtas, prioriza la vista.",
      fr: "Terrasse d'hôtel sur Calle La Punta, ouverte au public — venez pour le sunset sur la baie de Cabarete ; avis cuisine mixtes, misez sur la vue.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — dinner/drinks; Google DOP 500–2,500 per person (216 reviews, 4.3)",
    priceNoteLocalized: {
      es: "Sin cover — cena/tragos; Google DOP 500–2,500 por persona (216 reseñas, 4.3)",
      fr: "Pas de cover — dîner/verres ; Google DOP 500–2 500 par personne (216 avis, 4,3)",
    },
    attribution: "POP research · velerobeach.com + Google Maps 4.3",
    ratingCite: "Google 4.3",
    researchNotes:
      "Official: open to public daily ~8 AM–10 PM, +1 809-571-9727. Google: Velero Sunset Grill, Calle La Punta 1, closes 10:30 PM, 4.3/216. Everything Sosúa FB page for the restaurant.",
    updatedAt: "2026-08-25T13:30:00.000Z",
  },
  {
    eventId: "sunset-grill-velero-sushi-nights",
    seriesKey: "sunset-grill-velero:weekly",
    body: "Wed and Thu from 3 PM is the sushi menu on the bay — reserve if you want a sunset table, not a walk-up gamble.",
    localized: {
      es: "Mié y jue desde las 3 PM es el menú de sushi en la bahía — reserva si quieres mesa al atardecer, no un walk-up a ciegas.",
      fr: "Mer et jeu dès 15 h c'est le menu sushi sur la baie — réservez pour une table sunset, pas un walk-up au hasard.",
    },
    priceFeel: "moderate",
    priceNote:
      "Sushi menu Wed/Thu from 3 PM — nigiri/sashimi/rolls à la carte; reserve +1 809-571-9727",
    priceNoteLocalized: {
      es: "Menú sushi mié/jue desde las 3 PM — nigiri/sashimi/rolls à la carte; reserva +1 809-571-9727",
      fr: "Menu sushi mer/jeu dès 15 h — nigiri/sashimi/rolls à la carte ; réservez +1 809-571-9727",
    },
    attribution: "POP research · velerobeach.com sushi menu post",
    researchNotes:
      "Official: Sushi Nights every Wednesday and Thursday from 3pm; Chef Leandro. IG @velerobeachresort confirms open to public + sushi nights.",
    updatedAt: "2026-08-25T13:30:00.000Z",
  },
  {
    eventId: "charco-los-militares-daily",
    seriesKey: "charco-los-militares:daily",
    body: "Book Tubagua — the farm gate is guided-only now, and the 4×4 dirt approach beats getting lost in cane fields.",
    localized: {
      es: "Reserva Tubagua — la finca ahora es solo con guía, y el 4×4 por tierra gana a perderte en caña.",
      fr: "Réservez Tubagua — la ferme est guidée seulement, et le 4×4 sur terre bat de se perdre dans la canne.",
    },
    priceFeel: "varies",
    priceNote: "Call for group guide rate via Tubagua Eco Lodge +1 809-413-9058",
    priceNoteLocalized: {
      es: "Llama por tarifa de guía grupal vía Tubagua Eco Lodge +1 809-413-9058",
      fr: "Appelez pour le tarif guide de groupe via Tubagua Eco Lodge +1 809-413-9058",
    },
    attribution: "POP research · puertoplatadr.com + Tubagua Eco Lodge",
    researchNotes:
      "Guided via Tubagua; coords 19.6743656,-70.5974301; legend of deserting soldiers; deepest ~17 ft; not for small kids.",
    updatedAt: "2026-08-25T13:45:00.000Z",
  },
  {
    eventId: "la-rejoya-trek",
    seriesKey: "la-rejoya:daily",
    body: "Worth the mud if you want wild Camú pools — take a Tubagua guide; cell signal dies inside the canyon.",
    localized: {
      es: "Vale el barro si quieres pozas salvajes del Camú — ve con guía de Tubagua; la señal muere en el cañón.",
      fr: "Ça vaut la boue pour les bassins sauvages du Camú — guide Tubagua ; plus de réseau dans le canyon.",
    },
    priceFeel: "varies",
    priceNote: "Small-group guide via Tubagua Eco Lodge +1 809-413-9058",
    priceNoteLocalized: {
      es: "Guía en grupo pequeño vía Tubagua Eco Lodge +1 809-413-9058",
      fr: "Guide petit groupe via Tubagua Eco Lodge +1 809-413-9058",
    },
    attribution: "POP research · puertoplatadr.com/tours/la-rejoya",
    researchNotes:
      "Juan de Nina / Camú; ~1–1.5 hr; community drinking water — no soap; Google La Rejoya ~4.7/116.",
    updatedAt: "2026-08-25T13:45:00.000Z",
  },
  {
    eventId: "rio-martinico-sosua",
    seriesKey: "rio-martinico:daily",
    body: "Sosúa locals' quiet river — not Damajagua. Ask in Madre Vieja for today's stretch and leave it cleaner than you found it.",
    localized: {
      es: "El río tranquilo de locales en Sosúa — no es Damajagua. Pregunta en Madre Vieja por el tramo de hoy y déjalo más limpio.",
      fr: "La rivière tranquille des locaux à Sosúa — pas Damajagua. Demandez à Madre Vieja le tronçon du jour et laissez plus propre.",
    },
    priceFeel: "budget",
    priceNote: "Typically free / local access — tip a local guide if you hire one",
    priceNoteLocalized: {
      es: "Suele ser gratis / acceso local — propina a guía local si contratas uno",
      fr: "Souvent gratuit / accès local — pourboire si vous prenez un guide local",
    },
    attribution: "POP research · Remolacha / local Madre Vieja notes",
    researchNotes:
      "Also called Río Azul; Madre Vieja Sosúa ~19.65,-70.5087; connects toward Yásica corridor.",
    updatedAt: "2026-08-25T13:45:00.000Z",
  },
  {
    eventId: "ingest-hidden-river-kayak-adventure",
    seriesKey: "jamao-al-norte:daily",
    body: "Book the kayak, don't DIY the river — ~5 km sit-on-top with snack stops and a community lunch; pickup is Parque Central, not a Cabarete beach shack.",
    localized: {
      es: "Reserva el kayak, no improvises el río — ~5 km sit-on-top con merienda y almuerzo comunitario; el pickup es el Parque Central, no un kiosco de playa en Cabarete.",
      fr: "Réservez le kayak, ne bricolez pas la rivière — ~5 km sit-on-top avec goûter et déjeuner chez l'habitant ; le pickup est le Parque Central, pas un kiosque de plage à Cabarete.",
    },
    priceFeel: "varies",
    priceNote: "Call/WhatsApp Jamao Ecotours +1 809-743-5523 — includes gear, lunch, and transport",
    priceNoteLocalized: {
      es: "Llama/WhatsApp Jamao Ecotours +1 809-743-5523 — incluye equipo, almuerzo y transporte",
      fr: "Appelez/WhatsApp Jamao Ecotours +1 809-743-5523 — équipement, déjeuner et transport inclus",
    },
    attribution: "POP research · jamaoecotours.com/excursiones/kayaking",
    researchNotes:
      "Official: 5 km, ~3 hr + lunch, every day, meeting Parque Central Jamao al Norte, age 5+, groups 5–30, WhatsApp +1 809-743-5523. Operator currently notes Sat/Sun pause until September — confirm weekends.",
    updatedAt: "2026-08-26T16:20:00.000Z",
  },
  {
    eventId: "flip-flop-nfl-thursday",
    seriesKey: "flip-flop-sports-bar-sosua:weekly:4",
    body: "Thursday Night Football at the yellow steps — claim a screen seat before kickoff; wings and Presidente, not a Pedro Clisante night out (Sunday NFL is the full slate).",
    localized: {
      es: "Thursday Night Football en las gradas amarillas — llega antes del kickoff por asiento frente a pantallas; alitas y Presidente, no una noche en Pedro Clisante (el domingo es la cartelera completa de NFL).",
      fr: "Thursday Night Football aux marches jaunes — arrivez avant le coup d’envoi pour une place face aux écrans ; ailes et Presidente, pas une soirée Pedro Clisante (le dimanche, c’est la grille NFL complète).",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — pay for wings, beers, and food; TNF games live",
    priceNoteLocalized: {
      es: "Sin cover — pagas alitas, cervezas y comida; partidos TNF en vivo",
      fr: "Pas de cover — vous payez ailes, bières et nourriture ; matchs TNF en direct",
    },
    attribution: "POP research · Flip Flop Thursday Night Football flyer",
    researchNotes:
      "Editor flyer: THURSDAY NIGHT FOOTBALL / ALL GAMES LIVE / Good Food Cold Drinks Great Games. Yellow Steps Sosúa. Converted from prior daily live-sports listing. Phone +1 829-817-8147.",
    updatedAt: "2026-10-09T03:30:00.000Z",
  },
  {
    eventId: "flip-flop-monday-happy-hour",
    body: "One drink window all week at the yellow steps — all day Monday, 2–5 PM Tue–Fri, 1–3:30 PM weekends. Come for the deal, not a nightlife crawl; screens stay on.",
    localized: {
      es: "Una sola ventana de tragos toda la semana en las gradas amarillas — todo el lunes, 2–5 PM mar–vie, 1–3:30 PM fin de semana. Ven por el deal, no por un crawl nocturno; las pantallas siguen.",
      fr: "Une seule fenêtre boissons toute la semaine aux marches jaunes — toute la journée le lundi, 14 h–17 h mar–ven, 13 h–15 h 30 le week-end. Venez pour l'offre, pas un crawl nightlife ; les écrans restent allumés.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — happy hour drinks plus food; hours change by day (see flyer)",
    priceNoteLocalized: {
      es: "Sin cover — tragos de happy hour más comida; el horario cambia según el día (ver flyer)",
      fr: "Pas de cover — boissons happy hour plus nourriture ; horaires selon le jour (voir le flyer)",
    },
    attribution: "POP research · Flip Flop happy-hour flyer",
    researchNotes:
      "Venue flyer: Monday ALL DAY; Tue–Fri 2–5 PM; Sat–Sun 1–3:30 PM. Phone (829) 817-8147. Yellow Steps, Sosúa Beach entry. No seriesKey — NFL Thursday owns flip-flop-sports-bar-sosua:weekly:4.",
    updatedAt: "2026-09-05T18:45:00.000Z",
  },
  {
    eventId: "chill-and-grill-sunday-bingo",
    seriesKey: "castaways-sosua:weekly:0",
    body: "Casa Linda Sunday bingo with free cards — neighborhood night off El Choco, not a tourist-strip hall. WhatsApp first; eat and drink at the bar.",
    localized: {
      es: "Bingo del domingo en Casa Linda con cartones gratis — noche de vecindario fuera de El Choco, no un salón de strip turístico. WhatsApp primero; come y bebe en el bar.",
      fr: "Bingo du dimanche à Casa Linda, cartons gratuits — soirée de quartier hors El Choco, pas une salle touristique. WhatsApp d'abord ; mangez et buvez au bar.",
    },
    priceFeel: "free",
    priceNote: "Bingo cards are free — pay for food and drinks; prizes for winners",
    priceNoteLocalized: {
      es: "Cartones de bingo gratis — pagas comida y tragos; premios para ganadores",
      fr: "Cartons de bingo gratuits — vous payez nourriture et verres ; prix pour les gagnants",
    },
    attribution: "POP research · Chill & Grill bingo flyer",
    researchNotes:
      "Official flyer: This Sunday 7:30 PM, cards free, Casa Linda Phase 7–9, WhatsApp 829-679-8389. Facebook photo fbid=1716968790433509.",
    updatedAt: "2026-09-05T18:30:00.000Z",
  },
  {
    eventId: "chill-and-grill-saturday-karaoke",
    seriesKey: "castaways-sosua:weekly:6",
    body: "Saturday karaoke at Casa Linda's Chill & Grill — neighborhood stage, not Pedro Clisante. 7:30 PM; WhatsApp +1 829-679-8389 to confirm.",
    localized: {
      es: "Karaoke del sábado en Chill & Grill de Casa Linda — escenario de vecindario, no Pedro Clisante. 7:30 PM; WhatsApp +1 829-679-8389 para confirmar.",
      fr: "Karaoké du samedi au Chill & Grill de Casa Linda — scène de quartier, pas Pedro Clisante. 19 h 30 ; WhatsApp +1 829-679-8389 pour confirmer.",
    },
    priceFeel: "free",
    priceNote: "No cover posted — pay for food and drinks; prizes on the night",
    priceNoteLocalized: {
      es: "Sin cover publicado — pagas comida y tragos; premios en la noche",
      fr: "Pas de cover annoncé — vous payez nourriture et verres ; prix sur place",
    },
    attribution: "POP research · Chill & Grill karaoke flyer",
    researchNotes:
      "Official flyer: This Saturday 7:30 PM, Casa Linda Phase 7–9, WhatsApp 829-679-8389.",
    updatedAt: "2026-09-05T18:30:00.000Z",
  },
  {
    eventId: "flip-flop-wing-wednesday",
    seriesKey: "flip-flop-sports-bar-sosua:weekly:3",
    body: "Wednesday is wings-first at the beach entrance — the house special, not a Pedro Clisante bar-band night.",
    localized: {
      es: "El miércoles son alitas primero en la entrada de la playa — el especial de la casa, no una noche de banda en Pedro Clisante.",
      fr: "Le mercredi, ce sont les ailes d'abord à l'entrée de plage — la spécialité maison, pas une soirée groupe Pedro Clisante.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — Wing Wednesday menu and drinks; open 8:00 AM–10:00 PM",
    priceNoteLocalized: {
      es: "Sin cover — menú de Wing Wednesday y tragos; abre 8:00 AM–10:00 PM",
      fr: "Pas de cover — menu Wing Wednesday et verres ; ouvert 8 h–22 h",
    },
    attribution: "POP research · Flip Flop Wing Wednesday flyer",
    researchNotes:
      "Editor flyer: HOME OF THE FAMOUS WINGS & COLDEST BEERS / Yellow Steps Sosúa Beach entry / (829) 817-8147.",
    updatedAt: "2026-10-09T03:15:00.000Z",
  },
  {
    eventId: "flip-flop-nfl-sunday",
    seriesKey: "flip-flop-sports-bar-sosua:weekly:0",
    body: "Sunday NFL slate at the yellow steps — claim a screen seat early for the early kickoffs; wings and Presidente, not a Pedro Clisante night out.",
    localized: {
      es: "Cartelera de NFL del domingo en las gradas amarillas — llega temprano por asiento frente a pantallas para los primeros kickoffs; alitas y Presidente, no una noche en Pedro Clisante.",
      fr: "Grille NFL du dimanche aux marches jaunes — arrivez tôt pour une place face aux écrans dès les premiers coups d'envoi ; ailes et Presidente, pas une soirée Pedro Clisante.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — pay for wings, beers, and food; all NFL games live",
    priceNoteLocalized: {
      es: "Sin cover — pagas alitas, cervezas y comida; todos los partidos de NFL en vivo",
      fr: "Pas de cover — vous payez ailes, bières et nourriture ; tous les matchs NFL en direct",
    },
    attribution: "POP research · Flip Flop NFL Sunday flyer",
    researchNotes:
      "Venue flyer: SUNDAYS IS FOR NFL / ALL GAMES LIVE / Good Food, Cold Beer, Great Vibes. Yellow Steps Sosúa. Phone +1 829-817-8147.",
    updatedAt: "2026-09-21T16:00:00.000Z",
  },
  {
    eventId: "los-event-trilogy-2026-09-03",
    body: "This is a booked NYC-group takeover, not a walk-up Cofresí night — buy the package or the US$200 party pass; the public beach next door is not the guest list.",
    localized: {
      es: "Es un takeover reservado del grupo de NYC, no una noche walk-up en Cofresí — compra el paquete o el party pass de US$200; la playa pública de al lado no es la lista.",
      fr: "C'est un takeover réservé du groupe new-yorkais, pas une soirée walk-up à Cofresí — achetez le forfait ou le party pass à 200 $ US ; la plage publique à côté n'est pas la guest list.",
    },
    priceFeel: "upscale",
    priceNote:
      "Party pass US$200; all-inclusive packages from US$875/person (US$250 deposit). Not a ResortPass day pass.",
    priceNoteLocalized: {
      es: "Party pass US$200; paquetes todo incluido desde US$875/persona (depósito US$250). No es un day pass de ResortPass.",
      fr: "Party pass 200 $ US ; forfaits tout compris dès 875 $ US/personne (acompte 250 $ US). Ce n'est pas un day pass ResortPass.",
    },
    attribution: "POP research · trilogylosevent.com",
    researchNotes:
      "Official LOS Getaway 2026: Sep 3–7 at Lifestyle Holidays / VIP Beach Lifestyles Cofresí. Tropical from US$875, Cofresí Palm and Presidential from US$960, US$250 deposit. Off-property guests need a US$200 party pass. Schedule: Thu welcome 8pm + game night; Fri–Sun beach workouts, pool/day parties; Fri 80s vs 90s; Sat all-white; Sun comedy. POP transfer included.",
    updatedAt: "2026-08-31T01:00:00.000Z",
  },
  {
    eventId: "nonas-grill-kitchen-daily",
    seriesKey: "nonas-grill-kitchen:daily",
    body: "Go for a lunch or early-dinner table — this is family criolla one street back, not a late Pedro Clisante crawl. Bands are billed concert nights (Grupo Braho and similar), so call before you assume a live set.",
    localized: {
      es: "Ve a almorzar o a una cena temprana — es criolla familiar a una calle atrás, no un crawl tardío en Pedro Clisante. Las bandas son noches de concierto con cartel (Grupo Braho y similares); llama antes de asumir que hay live.",
      fr: "Allez-y pour un déjeuner ou un dîner tôt — criolla familiale une rue en retrait, pas un crawl tardif Pedro Clisante. Les groupes sont des soirs concert annoncés (Grupo Braho et similaires) ; appelez avant de compter sur un live.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover for daily dining — pay for plates; billed concert nights are separate. Confirm hours at +1 809-571-1529",
    priceNoteLocalized: {
      es: "Sin cover en el diario — pagas los platos; las noches de concierto son aparte. Confirma horario al +1 809-571-1529",
      fr: "Pas de cover au quotidien — vous payez les plats ; les soirs concert sont à part. Confirmez les horaires au +1 809-571-1529",
    },
    attribution: "POP research · Places to Go RD + Sosua Digital TV",
    researchNotes:
      "Places to Go RD: “Comida Criolla con Historia”, C. Maria Monte No.16 El Batey, (809) 571-1529. Sosua Digital TV: family/gastro tourism + billed Grupo Braho Mother's Day concert. Seed: behind Super Pola, daily 11 AM–10 PM. Restaurant Guru lists 3.5/172 (aggregator, not cited as Google).",
    updatedAt: "2026-09-03T17:30:00.000Z",
  },
  {
    eventId: "el-carey-karaoke-mujeres-monday",
    seriesKey: "el-carey-puerto-plata:weekly:1",
    body: "Sunset karaoke from 6 PM — happier-hour energy than the weekend DJ nights; still Costambar, so budget a ride.",
    localized: {
      es: "Karaoke al atardecer desde las 6 PM — más happy-hour que las noches de DJ del fin; sigue siendo Costambar, planea transporte.",
      fr: "Karaoké au coucher du soleil dès 18 h — plus happy hour que les soirs DJ du week-end ; toujours Costambar, prévoyez un trajet.",
    },
    priceFeel: "moderate",
    priceNote: "No cover typical — drinks at beach-club rates; happy-hour prices on selected cocktails",
    priceNoteLocalized: {
      es: "Sin cover en general — tragos a tarifa beach club; happy hour en cócteles seleccionados",
      fr: "Pas de cover en général — verres au tarif beach club ; happy hour sur cocktails sélectionnés",
    },
    attribution: "POP research · El Carey Mujeres Empoderadas flyer",
    researchNotes: "Recurring Mon 6 PM Patio de Don Ramón seed + IG schedule.",
    updatedAt: "2026-09-10T15:00:00.000Z",
  },
  {
    eventId: "el-carey-bohemian-wednesday",
    seriesKey: "el-carey-puerto-plata:weekly:3",
    body: "Cigar-and-cognac Wednesday — softer than Son Saturday; come for patio pace, not a dance floor.",
    localized: {
      es: "Miércoles de cigarro y cognac — más suave que el Son del sábado; ven por ritmo de patio, no pista de baile.",
      fr: "Mercredi cognac et cigare — plus soft que le Son du samedi ; venez pour le patio, pas une piste de danse.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — spend is drinks and cigars at beachfront rates",
    priceNoteLocalized: {
      es: "Sin cover — el gasto va en tragos y cigarros a tarifa frente al mar",
      fr: "Pas de cover — le budget part en verres et cigares au tarif front de mer",
    },
    attribution: "POP research · El Carey Bohemian Night flyer",
    researchNotes: "IG flyer todos los miércoles + weekly schedule Sep 2026.",
    updatedAt: "2026-09-10T15:00:00.000Z",
  },
  {
    eventId: "el-carey-sabado-de-son",
    seriesKey: "el-carey-puerto-plata:weekly:6",
    body: "Live son and dancing on the Costambar sand — dress for movement; louder and later than Bohemian Wednesday.",
    localized: {
      es: "Son en vivo y baile en la arena de Costambar — vístete para moverte; más fuerte y tarde que el Bohemian del miércoles.",
      fr: "Son live et danse sur le sable de Costambar — habillez-vous pour bouger ; plus fort et plus tard que le Bohemian du mercredi.",
    },
    priceFeel: "moderate",
    priceNote: "No cover typical — beach-club drinks and dinner drive the bill",
    priceNoteLocalized: {
      es: "Sin cover en general — tragos y cena de beach club mandan la cuenta",
      fr: "Pas de cover en général — verres et dîner beach club font l'addition",
    },
    attribution: "POP research · El Carey Sábado de Son flyer",
    researchNotes: "IG flyer + schedule: Sábado de Son every Saturday from 6 PM.",
    updatedAt: "2026-09-10T15:00:00.000Z",
  },
  {
    eventId: "tasty-food-park-karaoke-wednesday",
    seriesKey: "tasty-food-park-puerto-plata:weekly:3",
    body: "Mic night with DJ Koky from 6 PM — food-court energy under the lights, not a Cabarete beach stage; grab a vendor plate before the queue.",
    localized: {
      es: "Noche de micrófono con DJ Koky desde las 6 PM — energía de food court bajo las luces, no un escenario de playa en Cabarete; pide en un puesto antes de la fila.",
      fr: "Soirée micro avec DJ Koky dès 18 h — énergie food court sous les guirlandes, pas une scène plage à Cabarete ; prenez un plat avant la file.",
    },
    priceFeel: "budget",
    priceNote:
      "No cover — pay per vendor; Google ~DOP 500–1,000 per person reported; WhatsApp +1 809-204-2939",
    priceNoteLocalized: {
      es: "Sin cover — pagas por puesto; Google reporta ~DOP 500–1,000 por persona; WhatsApp +1 809-204-2939",
      fr: "Pas de cover — vous payez par stand ; Google indique ~DOP 500–1 000 par personne ; WhatsApp +1 809-204-2939",
    },
    attribution: "POP research · @tastyfoodpark + Google 4.4",
    ratingCite: "Google 4.4",
    googleRating: 4.4,
    googleReviewCount: 183,
    researchNotes:
      "IG: karaoke todos los miércoles 6 PM DJ Koky. Maps: Av. 27 de Febrero, 4.4/183, opens 4 PM.",
    updatedAt: "2026-09-10T15:00:00.000Z",
  },
  {
    eventId: "ernesto-betances-rancho-catalina-2026-09-13",
    body: "Afternoon ranch set at 2:30 PM — no cover, but Sunday tables fill; reserve if you want a meal with the music.",
    localized: {
      es: "Set de tarde a las 2:30 PM en el rancho — sin cover, pero los domingos se llena; reserva si quieres comer con la música.",
      fr: "Set d'après-midi à 14 h 30 au ranch — pas de cover, mais les dimanches se remplissent ; réservez pour manger avec la musique.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — pay for ranch dining; Google 4.7 from 1,500+ reviews; +1 809-781-3737",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; Google 4.7 de 1,500+ reseñas; +1 809-781-3737",
      fr: "Pas de cover — vous payez le repas ranch ; Google 4,7 sur 1 500+ avis ; +1 809-781-3737",
    },
    attribution: "POP research · @rancholacatalina flyer + Google 4.7",
    ratingCite: "Google 4.7",
    googleRating: 4.7,
    googleReviewCount: 1541,
    researchNotes:
      "IG Sep 10 2026: Ernesto Betances 2:30 PM no cover, Sep 13. Venue seed El Cupey.",
    updatedAt: "2026-09-10T15:00:00.000Z",
  },
  {
    eventId: "duo-maryem-rancho-catalina-2026-09-20",
    body: "Same Sunday ranch slot as Betances week — Dúo Maryem at 2:30 PM with no cover; book a table if you want lunch with the set, not standing room only.",
    localized: {
      es: "Misma franja dominical del rancho que la semana de Betances — Dúo Maryem a las 2:30 PM sin cover; reserva mesa si quieres almorzar con el set, no solo de pie.",
      fr: "Même créneau dimanche au ranch que la semaine Betances — Dúo Maryem à 14 h 30 sans cover ; réservez une table pour déjeuner avec le set, pas juste debout.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — pay for ranch dining; Google 4.7 from 1,500+ reviews; +1 809-781-3737",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; Google 4.7 de 1,500+ reseñas; +1 809-781-3737",
      fr: "Pas de cover — vous payez le repas ranch ; Google 4,7 sur 1 500+ avis ; +1 809-781-3737",
    },
    attribution: "POP research · @rancholacatalina flyer + Google 4.7",
    ratingCite: "Google 4.7",
    googleRating: 4.7,
    googleReviewCount: 1541,
    researchNotes:
      "IG Sep 15 2026 @rancholacatalina p/DdUevS3TdVA: Dúo Maryem Sep 20 2:30 PM no cover. Venue seed El Cupey.",
    updatedAt: "2026-09-16T15:00:00.000Z",
  },
  {
    eventId: "el-cuarteto-del-swing-zona-acapella-2026-09-13",
    body: "18+ Malecón típico — free door like Dewry Luciano nights; no start time on the flyer, so arrive early and budget nightclub drinks.",
    localized: {
      es: "Típico 18+ del Malecón — entrada gratis como las noches de Dewry Luciano; el flyer no trae hora, llega temprano y presupuesta tragos de discoteca.",
      fr: "Típico 18+ du Malecón — entrée gratuite comme les soirs Dewry Luciano ; pas d'heure sur l'affiche, arrivez tôt et budgétez des verres club.",
    },
    priceFeel: "moderate",
    priceNote:
      "Free entry and parking; Google ~RD$500–1,000 per person on drinks/food; WhatsApp +1 829-726-0344",
    priceNoteLocalized: {
      es: "Entrada y parqueo gratis; Google ~RD$500–1,000 por persona en tragos/comida; WhatsApp +1 829-726-0344",
      fr: "Entrée et parking gratuits ; Google ~RD$500–1 000 par personne en verres/repas ; WhatsApp +1 829-726-0344",
    },
    attribution: "POP research · @acapella.pop flyer",
    researchNotes:
      "IG Sep 8 2026: Domingo 13 Sept El Cuarteto del Swing, entrada/parqueo gratis, 18+.",
    updatedAt: "2026-09-10T15:00:00.000Z",
  },
  {
    eventId: "cabarete-run-festival-5k-2026-11-08",
    body: "6 AM first-edition beach 5K from Callejón de la Loma — Smart Ticket lists RD$1,700 with shirt sizes often sold out; WhatsApp +1 849-281-4137 before you assume a bib is still open.",
    localized: {
      es: "5K de playa inaugural a las 6 AM desde Callejón de la Loma — Smart Ticket lista RD$1,700 y tallas a menudo agotadas; WhatsApp +1 849-281-4137 antes de asumir que aún hay dorsal.",
      fr: "5K plage inaugural à 6 h depuis Callejón de la Loma — Smart Ticket affiche RD$1,700 et tailles souvent épuisées ; WhatsApp +1 849-281-4137 avant d’assumer qu’un dossard reste ouvert.",
    },
    priceFeel: "moderate",
    priceNote:
      "RD$1,700 Smart Ticket · kit shirt + medal + bib — WA +1 849-281-4137 / +1 809-769-6199 · @desarrollo_fitness_cabarete",
    priceNoteLocalized: {
      es: "RD$1,700 Smart Ticket · kit camiseta + medalla + dorsal — WA +1 849-281-4137 / +1 809-769-6199 · @desarrollo_fitness_cabarete",
      fr: "RD$1,700 Smart Ticket · kit T-shirt + médaille + dossard — WA +1 849-281-4137 / +1 809-769-6199 · @desarrollo_fitness_cabarete",
    },
    attribution: "POP research · @desarrollo_fitness_cabarete medal + registration posts",
    researchNotes:
      "IG medal post + registration post Nov 2026: Dom 8 Nov 2026 6 AM; kit camiseta/medalla/dorsal; RD$1,500 on IG / RD$1,700 on smartticket.com.do idEvent=344; WA 849-281-4137; start Callejón de la Loma baseball playground per L’Agence sponsor note; hero bumped to medal-v2.",
    updatedAt: "2026-11-02T20:00:00.000Z",
  },
  {
    eventId: "latinwok-ramen-party-2026-09-17",
    body: "Guest ramen collab with limited seats — reserve ahead; Plaza Uno in town, not the Cabarete beach Latin Wok.",
    localized: {
      es: "Collab de ramen con cupos limitados — reserva con tiempo; Plaza Uno en la ciudad, no el Latin Wok de playa en Cabarete.",
      fr: "Collab ramen places limitées — réservez à l'avance ; Plaza Uno en ville, pas le Latin Wok plage à Cabarete.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — pay for ramen/plates; reserve +1 809-261-2020; Google 4.3 from 84 reviews",
    priceNoteLocalized: {
      es: "Sin cover — pagas ramen/platos; reserva +1 809-261-2020; Google 4.3 de 84 reseñas",
      fr: "Pas de cover — vous payez ramen/plats ; réservez +1 809-261-2020 ; Google 4,3 sur 84 avis",
    },
    attribution: "POP research · @latinwokrd flyer + Google 4.3",
    ratingCite: "Google 4.3",
    googleRating: 4.3,
    googleReviewCount: 84,
    researchNotes:
      "IG Sep 10 2026: Jueves 17 Sept 6–11 PM El Ramero Solitario, Plaza 1 Luis Ginebra. Maps phone (809) 261-2020.",
    updatedAt: "2026-09-10T15:00:00.000Z",
  },
  {
    eventId: "hard-rock-karaoke-wednesday",
    seriesKey: "hard-rock-sosua:weekly:3",
    body: "Karaoke Night is back Wednesdays from 7 PM at Hard Rock Sosúa — free entry on Calle Duarte’s big stage; budget food and drinks, not a quiet dinner table.",
    localized: {
      es: "Karaoke Night está de vuelta los miércoles desde las 7 PM en Hard Rock Sosúa — entrada gratis en el escenario grande de Calle Duarte; presupuesta comida y tragos, no una mesa de cena quieta.",
      fr: "Karaoke Night est de retour le mercredi dès 19 h au Hard Rock Sosúa — entrée gratuite sur la grande scène de Calle Duarte ; budget nourriture et verres, pas une table de dîner calme.",
    },
    priceFeel: "free",
    priceNote:
      "Free entry — food/drinks on you; WhatsApp +1 849-505-7778",
    priceNoteLocalized: {
      es: "Entrada gratis — comida/tragos por tu cuenta; WhatsApp +1 849-505-7778",
      fr: "Entrée gratuite — repas/verres à votre charge ; WhatsApp +1 849-505-7778",
    },
    attribution: "POP research · @hardrockcafepuertoplata Karaoke Night Are Back flyer",
    researchNotes:
      "Editor flyer bump -v2 — KARAOKE NIGHT ARE BACK; MIÉRCOLES - DESDE 7:00 PM; Entrada GRATIS SOSÚA; Hard Rock Cafe Puerto Plata. Recurring Wed weekly:3.",
    updatedAt: "2026-11-27T17:00:00.000Z",
  },
  {
    eventId: "sosua-neon-partyrun-2026-10-24",
    body: "Evening neon run that ends in a Hard Rock after-party — register 4 PM, start 6:30 PM from Calle Duarte; Zumba with Rosanna Escano joins the glow, so bring race shoes and dance energy, not a morning 5K mindset. DJ Marlon is a separate Neon Party listing the same night.",
    localized: {
      es: "Carrera neon de tarde que termina en after-party en Hard Rock — registro 4 PM, salida 6:30 PM desde Calle Duarte; Zumba con Rosanna Escano se suma al glow, así que trae zapatillas y energía de baile, no mentalidad de 5K matutino. DJ Marlon es un listing aparte de Neon Party la misma noche.",
      fr: "Course néon en soirée qui finit en after-party Hard Rock — inscription 16 h, départ 18 h 30 depuis Calle Duarte ; Zumba avec Rosanna Escano rejoint le glow, donc baskets et énergie danse, pas un mindset 5K du matin. DJ Marlon est une fiche Neon Party séparée le même soir.",
    },
    priceFeel: "moderate",
    priceNote:
      "RD$2,000 includes shirt/medal/snacks/party — WhatsApp +1 849-505-7778 · @gy_fitness_sosua",
    priceNoteLocalized: {
      es: "RD$2,000 incluye camiseta/medalla/picadera/fiesta — WhatsApp +1 849-505-7778 · @gy_fitness_sosua",
      fr: "RD$2,000 inclut t-shirt/médaille/snacks/fête — WhatsApp +1 849-505-7778 · @gy_fitness_sosua",
    },
    attribution: "POP research · @gy_fitness_sosua × Hard Rock × @rescano77",
    researchNotes:
      "IG Sep 9 2026 + Hard Rock IG update: Sábado 24 oct, registro 4 PM, salida 6:30 PM, punto Hard Rock, RD$2,000, WA 849-505-7778; Zumba instructor Rosanna Escano (@rescano77) joins. DJ Marlon Neon Party is a separate seed.",
    updatedAt: "2026-10-18T15:00:00.000Z",
  },
  {
    eventId: "sosua-neon-party-dj-marlon-2026-10-24",
    body: "DJ Marlon neon dance night at Hard Rock the same Saturday as the Partyrun — this is the party listing, not the RD$2,000 race registration; confirm doors on @gy_fitness_sosua / @sdctickets.",
    localized: {
      es: "Noche neon con DJ Marlon en Hard Rock el mismo sábado del Partyrun — este es el listing de fiesta, no la inscripción RD$2,000 de la carrera; confirma puertas en @gy_fitness_sosua / @sdctickets.",
      fr: "Soirée néon DJ Marlon au Hard Rock le même samedi que le Partyrun — c’est la fiche fête, pas l’inscription RD$2,000 à la course ; confirmez les portes sur @gy_fitness_sosua / @sdctickets.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover/doors confirm @gy_fitness_sosua · @sdctickets / @smartticketrd · WA +1 849-505-7778",
    priceNoteLocalized: {
      es: "Cover/puertas confirma @gy_fitness_sosua · @sdctickets / @smartticketrd · WA +1 849-505-7778",
      fr: "Cover/portes confirmez @gy_fitness_sosua · @sdctickets / @smartticketrd · WA +1 849-505-7778",
    },
    attribution: "POP research · @gy_fitness_sosua DJ Marlon Neon Party",
    researchNotes:
      "Editor flyer + Threads @gy_fitness_sosua — DJ Marlon confirmado Sosúa Neon Party 24 Oct; after the race energy; links @sdctickets & @smartticketrd. Separate from Partyrun race seed.",
    updatedAt: "2026-10-09T03:45:00.000Z",
  },
  {
    eventId: "hard-rock-casa-mickey-2026-09-26",
    body: "Family character weekend at Hard Rock — Sat 5:30 PM / Sun 1 PM; reserve first, then confirm ticket price on WhatsApp before you promise the kids.",
    localized: {
      es: "Fin de semana familiar de personajes en Hard Rock — sáb 5:30 PM / dom 1 PM; reserva primero y confirma el precio por WhatsApp antes de prometerles a los niños.",
      fr: "Week-end personnages en famille au Hard Rock — sam 17 h 30 / dim 13 h ; réservez d'abord et confirmez le tarif WhatsApp avant de promettre aux enfants.",
    },
    priceFeel: "moderate",
    priceNote:
      "Price not on flyer — reserve WhatsApp +1 849-505-7778 (similar Hard Rock family shows have been ticketed)",
    priceNoteLocalized: {
      es: "Precio no en el flyer — reserva WhatsApp +1 849-505-7778 (shows familiares similares en Hard Rock han sido con boleta)",
      fr: "Tarif absent du flyer — réservez WhatsApp +1 849-505-7778 (des shows familiaux similaires Hard Rock étaient billetés)",
    },
    attribution: "POP research · @produccionesgiank × Hard Rock",
    researchNotes:
      "Official IG @produccionesgiank: Sáb 26 Sep 5:30 PM, Dom 27 Sep 1:00 PM, Hard Rock Sosúa, boletas 849-505-7778. Earlier promo had Sat 3 PM — corrected to 5:30 PM.",
    updatedAt: "2026-09-28T02:50:00.000Z",
  },
  {
    eventId: "el-choco-cave-tour-swimming-daily",
    seriesKey: "parque-nacional-el-choco:daily",
    body: "Hire the guide at Callejón de la Loma for the cave swim — this is wet limestone and helmets, not a beach lagoon day; morning beats heat and slippery rock.",
    localized: {
      es: "Contrata el guía en Callejón de la Loma para nadar en las cuevas — es caliza mojada y casco, no un día de laguna de playa; la mañana gana al calor y a la roca resbalosa.",
      fr: "Prenez le guide à Callejón de la Loma pour nager dans les grottes — calcaire mouillé et casque, pas une journée lagune plage ; le matin bat la chaleur et la roche glissante.",
    },
    priceFeel: "varies",
    priceNote:
      "Park entry small + guide often ~US$15–25 all-in at the gate; hotel excursions run higher — cash, water shoes",
    priceNoteLocalized: {
      es: "Entrada pequeña + guía suele ~US$15–25 todo en la puerta; excursiones de hotel salen más — efectivo, zapatos de agua",
      fr: "Entrée légère + guide souvent ~US$15–25 tout compris à la porte ; excursions hôtel plus chères — cash, chaussures d'eau",
    },
    attribution: "POP research · dominicanrepublic365.com + visitor reports",
    researchNotes:
      "Daily ~8 AM–5 PM; Cuevas del Choco swimming highlight; guide recommended at Callejón de la Loma; ~2–3 hr; phone +1 809-984-9823.",
    updatedAt: "2026-09-10T19:00:00.000Z",
  },
  {
    eventId: "grecialandia-daily",
    seriesKey: "grecialandia:daily",
    body: "Half-day Greek village photo stop inland from centro — book the lunch package if you're making the taxi ride; bring cash for extras like donkey photos.",
    localized: {
      es: "Parada foto de media jornada en aldea griega tierra adentro del centro — reserva el paquete con almuerzo si vas en taxi; lleva efectivo para extras como foto con burro.",
      fr: "Stop photo demi-journée dans un village grec à l'intérieur depuis le centro — réservez le forfait déjeuner si vous prenez un taxi ; cash pour extras (photo âne).",
    },
    priceFeel: "moderate",
    priceNote:
      "From US$25 entry without food; US$35–45 with lunch packages; kids 0–5 free, under 12 half price — book grecialandia.com / Bokun; Google 3.9 from 243 reviews",
    priceNoteLocalized: {
      es: "Desde US$25 entrada sin comida; US$35–45 con paquetes de almuerzo; niños 0–5 gratis, menores de 12 a mitad — reserva grecialandia.com / Bokun; Google 3.9 de 243 reseñas",
      fr: "Dès US$25 entrée sans repas ; US$35–45 avec forfaits déjeuner ; enfants 0–5 gratuits, moins de 12 à moitié — réservez grecialandia.com / Bokun ; Google 3,9 sur 243 avis",
    },
    attribution: "POP research · grecialandia.com + Google 3.9",
    ratingCite: "Google 3.9",
    googleRating: 3.9,
    googleReviewCount: 243,
    researchNotes:
      "Open daily 10am–7pm; Residencia Grecia / Sabana del Corozo El Cupey; packages US$25/35/45; phone +1 849-460-6644; IG @grecialandia; Maps 19.7779525,-70.7457056.",
    updatedAt: "2026-09-11T15:30:00.000Z",
  },
  {
    eventId: "drifter-sunset-into-the-night",
    seriesKey: "drifter-cabarete:weekly:6",
    body: "Book a Saturday table if you want dinner before the floor opens — Mediterranean on the bay, then DJ from 8 and dancing from 10; this is not a walk-up LAX reggae night.",
    localized: {
      es: "Reserva mesa el sábado si quieres cenar antes de que abra la pista — mediterráneo en la bahía, luego DJ desde las 8 y baile desde las 10; no es la reggae night walk-up de LAX.",
      fr: "Réservez une table le samedi si vous voulez dîner avant l’ouverture de la piste — méditerranéen sur la baie, puis DJ dès 20 h et danse dès 22 h ; ce n’est pas la reggae night walk-up de LAX.",
    },
    priceFeel: "upscale",
    priceNote:
      "No published cover on the flyer — spend is dinner and cocktails (Google DOP 500–3,000); reserve +1 829 702-2312",
    priceNoteLocalized: {
      es: "Sin cover publicado en el flyer — el gasto es cena y cócteles (Google DOP 500–3,000); reserva +1 829 702-2312",
      fr: "Pas de cover publié sur le flyer — le budget part en dîner et cocktails (Google DOP 500–3 000) ; réservez +1 829 702-2312",
    },
    attribution: "POP research · driftercabarete.com + editor Sunset Into the Night flyer",
    researchNotes:
      "Saturday schedule from venue flyer: Dinner · DJ · Dance; DJ from 8 PM, dance floor from 10 PM until 1 AM. Maps 19.7504244,-70.4056606; phone +1 829 702-2312; Cabarete Bay Beach 5; Mediterranean beachfront; IG @driftercabarete; Google ~394 reviews (spend DOP 500–3,000). Hero: editor flyer v2 (typography-heavy).",
    updatedAt: "2026-10-08T23:40:00.000Z",
  },
  {
    eventId: "groundzero-sabados-latinos",
    seriesKey: "ground-zero-disco:weekly:6",
    body: "Saturday is the big Latin floor night here — go-go and surprise sets, not a quiet dinner stop. Book a table if your group wants a base away from the crush.",
    localized: {
      es: "El sábado es la gran noche latina aquí — gogós y show sorpresa, no una parada de cena tranquila. Reserva mesa si tu grupo quiere base lejos del gentío.",
      fr: "Le samedi est la grande nuit latine ici — go-gos et set surprise, pas un stop dîner calme. Réservez une table si votre groupe veut une base hors de la foule.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not published on the flyer — call 849-465-1313; expect local discoteca drink prices, not beach-club VIP",
    priceNoteLocalized: {
      es: "Cover no publicado en el flyer — llama 849-465-1313; espera precios de disco local, no VIP de beach club",
      fr: "Cover non publié sur le flyer — appelez 849-465-1313 ; tarifs discothèque locale, pas VIP beach club",
    },
    attribution: "POP research · @groundzero_disco Sábados Latinos flyer",
    researchNotes:
      "Sep 4 2026 IG post Dc5X4Tau-R5 — weekly Saturdays, DJ Melo & DJ Panda, go-go + surprise show; reserve 849-465-1313.",
    updatedAt: "2026-09-11T21:00:00.000Z",
  },
  {
    eventId: "groundzero-jueves-de-frias",
    seriesKey: "ground-zero-disco:weekly:4",
    body: "Thursday is the beer-first warm-up before the weekend crush — cold bottles, still a highway club, so plan the ride home.",
    localized: {
      es: "El jueves es el warm-up de cerveza antes del gentío del fin de semana — botellas frías, sigue siendo disco de carretera, así que planea el regreso.",
      fr: "Le jeudi est l’échauffement bière avant la foule du week-end — bouteilles froides, toujours un club sur la route, donc prévoyez le retour.",
    },
    priceFeel: "budget",
    priceNote:
      "Beer promo night (Presidente/Modelo/Heineken/Corona) — cover not on flyer; call 849-465-1313",
    priceNoteLocalized: {
      es: "Noche de promo de cerveza (Presidente/Modelo/Heineken/Corona) — cover no en flyer; llama 849-465-1313",
      fr: "Soirée promo bière (Presidente/Modelo/Heineken/Corona) — cover absent du flyer ; appelez 849-465-1313",
    },
    attribution: "POP research · @groundzero_disco Jueves de Frías flyer",
    researchNotes:
      "Sep 3 2026 IG post Dc00ACvOqW8 — weekly Thursdays; beer brands listed; no cover published.",
    updatedAt: "2026-09-11T21:00:00.000Z",
  },
  {
    eventId: "groundzero-golden-night-2026-09-25",
    body: "A billed Friday guest night — Afriken Bmixx plus house DJs — so expect a denser floor than a normal Viernes Locos whisky promo.",
    localized: {
      es: "Viernes con artista anunciado — Afriken Bmixx más DJs de casa — espera pista más densa que un Viernes Locos normal de whisky.",
      fr: "Vendredi avec artiste annoncé — Afriken Bmixx plus DJs maison — attendez-vous à une piste plus dense qu’un Viernes Locos whisky habituel.",
    },
    priceFeel: "moderate",
    priceNote: "Entry RD$1,000 (flyer); RSV 829-346-3636 · 829-523-0252 · 809-814-9588",
    priceNoteLocalized: {
      es: "Entrada RD$1,000 (flyer); RSV 829-346-3636 · 829-523-0252 · 809-814-9588",
      fr: "Entrée RD$1,000 (flyer) ; RSV 829-346-3636 · 829-523-0252 · 809-814-9588",
    },
    attribution: "POP research · @groundzero_disco Golden Night flyer",
    researchNotes:
      "Aug 31 2026 IG post DctdsVcOtm- — Fri Sep 25 9 PM; Afriken Bmixx, DJ Chriss, DJ Adonny, Sovage; Chocolate Production + SMARC.",
    updatedAt: "2026-09-11T21:00:00.000Z",
  },
  {
    eventId: "groundzero-tivigunz-2026-10-04",
    body: "First-time Tivigunz at Ground Zero — treat it as a ticketed urban show, not the usual Domingos hookah night; arrive early if you want the Old Parr + hookah combo before 11.",
    localized: {
      es: "Primera vez de Tivigunz en Ground Zero — trátalo como show urbano con boleto, no el Domingos de hookah de siempre; llega temprano si quieres el combo Old Parr + hookah antes de las 11.",
      fr: "Première de Tivigunz à Ground Zero — traitez-le comme un show urbain billeté, pas le dimanche hookah habituel ; arrivez tôt pour le combo Old Parr + chicha avant 23 h.",
    },
    priceFeel: "moderate",
    priceNote:
      "Pre-sale RD$800 / door RD$1,000; Old Parr + hookah RD$5,000 until 11 PM; Motocross 829-964-9790 · Viral Sosúa 829-804-5200",
    priceNoteLocalized: {
      es: "Pre-venta RD$800 / puerta RD$1,000; Old Parr + hookah RD$5,000 hasta las 11 PM; Motocross 829-964-9790 · Viral Sosúa 829-804-5200",
      fr: "Prévente RD$800 / porte RD$1,000 ; Old Parr + chicha RD$5,000 jusqu’à 23 h ; Motocross 829-964-9790 · Viral Sosúa 829-804-5200",
    },
    attribution: "POP research · @groundzero_disco Tivigunz flyer",
    researchNotes:
      "Sep 4 2026 IG post Dc5N13XjnNd — Sun Oct 4 from 10 PM; Motocross + Viral Sosúa; flyer pricing.",
    updatedAt: "2026-09-11T21:00:00.000Z",
  },
  {
    eventId: "tasty-food-park-show-de-magia-2026-09-13",
    body: "One-off Sunday magic set at 7 PM — food-court tables under the lights, not a theater seat; grab a vendor plate before showtime and confirm cover on WhatsApp.",
    localized: {
      es: "Show de magia único el domingo a las 7 PM — mesas de food court bajo las luces, no butaca de teatro; pide en un puesto antes del show y confirma cover por WhatsApp.",
      fr: "Spectacle de magie unique dimanche à 19 h — tables food court sous les guirlandes, pas un siège de théâtre ; prenez un plat avant le show et confirmez le cover WhatsApp.",
    },
    priceFeel: "budget",
    priceNote:
      "Cover not on flyer — budget vendor plates/drinks; WhatsApp +1 809-204-2939",
    priceNoteLocalized: {
      es: "Cover no en el flyer — presupuesta platos/tragos del food court; WhatsApp +1 809-204-2939",
      fr: "Cover absent du flyer — budget plats/verres food court ; WhatsApp +1 809-204-2939",
    },
    attribution: "POP research · @tastyfoodpark Show de Magia flyer",
    researchNotes:
      "Editor-supplied flyer + IG https://www.instagram.com/p/DdNiin9De2O/ — Domingo 13, 7:00 PM, Tasty Food Park. No cover/admission on art.",
    updatedAt: "2026-09-13T15:00:00.000Z",
  },
  {
    eventId: "cigar-town-domingo-de-matine",
    seriesKey: "cigar-town-pop:weekly:0",
    body: "Sunday daytime lounge promo — 10% off on café+2 drinks or 2 beers; quieter than Thursday La Peña bottle nights, still cigar-lounge spend.",
    localized: {
      es: "Promo de lounge diurna los domingo — 10% off en café+2 tragos o 2 cervezas; más quieto que La Peña de jueves con botella, igual gasto de lounge.",
      fr: "Promo lounge en journée le dimanche — 10 % off sur café+2 verres ou 2 bières ; plus calme que La Peña du jeudi en bouteille, toujours budget lounge.",
    },
    priceFeel: "moderate",
    priceNote:
      "Flyer promo with 10% off — no published RD$ package price or start time; ask @cigartownpop",
    priceNoteLocalized: {
      es: "Promo del flyer con 10% off — sin precio RD$ ni hora publicados; pregunta en @cigartownpop",
      fr: "Promo de l'affiche avec 10 % off — pas de prix RD$ ni d'heure publiés ; demandez à @cigartownpop",
    },
    attribution: "POP research · @cigartownpop Domingo de Matiné",
    researchNotes:
      "Editor-supplied flyer — Todos los domingos; 1 café + 2 tragos o 2 cervezas con 10% off; Av. Luis Ginebra 56. No start time or base price. A previously stored Reel belonged to Tasty Food Park and was removed.",
    updatedAt: "2026-09-13T15:00:00.000Z",
  },
  {
    eventId: "hard-rock-rising-segunda-ronda-2026-09-16",
    body: "Competition stage night at 8 PM — live Rising round, not karaoke Wednesday; confirm door price on WhatsApp before you treat it as a free hang.",
    localized: {
      es: "Noche de competencia a las 8 PM — ronda Rising en vivo, no el karaoke de miércoles; confirma cover por WhatsApp antes de tratarlo como plan gratis.",
      fr: "Soirée compétition à 20 h — tour Rising live, pas le karaoké du mercredi ; confirmez le cover WhatsApp avant de le traiter comme une soirée gratuite.",
    },
    priceFeel: "moderate",
    priceNote:
      "Ticket/cover not on flyer — WhatsApp +1 849-505-7778; budget Hard Rock food and drinks either way",
    priceNoteLocalized: {
      es: "Boleto/cover no en el flyer — WhatsApp +1 849-505-7778; presupuesta comida y tragos Hard Rock de todos modos",
      fr: "Billet/cover absent du flyer — WhatsApp +1 849-505-7778 ; budget nourriture et boissons Hard Rock dans tous les cas",
    },
    attribution: "POP research · Hard Rock Rising × Coca-Cola flyer",
    researchNotes:
      "Editor-supplied flyer + IG https://www.instagram.com/p/DdO4DKoxoRk/ — Sep 16 8 PM Segunda Ronda, Hard Rock Rising Global Live Music Challenge powered by Coca-Cola. Venue assumed Hard Rock Cafe Puerto Plata (Sosúa) from series context; no price on art.",
    updatedAt: "2026-09-13T15:00:00.000Z",
  },
  {
    eventId: "lokuras-pop-percusion-latina-2026-09-20",
    body: "Dance-first in a compact centro room — skip if you want a waterfront table; sit by 6 before the 2x1 window fills the bar.",
    localized: {
      es: "Noche de baile en un local chico del centro — sáltalo si quieres mesa frente al mar; siéntate cerca de las 6 antes de que el 2x1 llene la barra.",
      fr: "Soirée dance-first dans une petite salle du centre — skip si vous voulez une table front de mer ; asseyez-vous vers 18 h avant que le 2x1 ne remplisse le bar.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover on the flyer — budget picadera and drinks; 2x1 mojitos 7–9 PM is the known deal",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — presupuesta picadera y tragos; el 2x1 de mojitos de 7 a 9 PM es la promo conocida",
      fr: "Pas de cover sur l'affiche — budget picadera et verres ; le 2x1 mojitos de 19 h à 21 h est l'offre connue",
    },
    attribution: "POP research · @lokuraspop",
    researchNotes:
      "Editor-supplied flyer + IG https://www.instagram.com/lokuraspop/ — Sunday 20 Sep 2026 from 6 PM, Percusión Latina Somos Salsa; Calle Profesor Juan Bosch #11 near JCE; 2x1 mojitos 7–9 PM. No cover or phone published.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "lokuras-pop-friday-karaoke",
    seriesKey: "lokuras-pop:weekly:5",
    body: "Friday mic night in a compact centro café-bar by the JCE — sing downtown, not on a Malecón deck; confirm start on @lokuraspop before you pin Juan Bosch #11.",
    localized: {
      es: "Noche de micrófono los viernes en un café-bar chico del centro junto a la JCE — canta downtown, no en una terraza del Malecón; confirma hora en @lokuraspop antes de clavar Juan Bosch #11.",
      fr: "Soirée micro le vendredi dans un petit café-bar du centre près de la JCE — chantez downtown, pas sur une terrasse du Malecón ; confirmez l’heure sur @lokuraspop avant d’épingler Juan Bosch #11.",
    },
    priceFeel: "varies",
    priceNote: "Start/cover not on flyer — confirm @lokuraspop; budget picadera and drinks",
    priceNoteLocalized: {
      es: "Hora/cover no en el flyer — confirma @lokuraspop; presupuesta picadera y tragos",
      fr: "Heure/cover absents de l’affiche — confirmez @lokuraspop ; budget picadera et verres",
    },
    attribution: "POP research · @lokuraspop Noche de Karaoke flyer",
    researchNotes:
      "Editor flyer Noche de Karaoke / LOKURAS — recurring Friday at Lokura's Pop Bar Café, Calle Profesor Juan Bosch #11; no time or cover on art.",
    updatedAt: "2026-10-03T12:00:00.000Z",
  },
  {
    eventId: "nova-detras-de-la-mascara-2026-10-16",
    body: "Sold out — sit-down psychology talk at Centro Nova on Margarita Mears; keep it on the calendar only as a reference, not a walk-up plan for Oct 16.",
    localized: {
      es: "Agotado — charla de psicología en Centro Nova sobre Margarita Mears; déjala en el calendario solo como referencia, no como plan walk-up para el 16 de octubre.",
      fr: "Complet — conférence de psychologie au Centro Nova sur Margarita Mears ; gardez-la au calendrier seulement comme référence, pas comme plan walk-up pour le 16 octobre.",
    },
    priceFeel: "moderate",
    priceNote: "Sold out — was RD$1,000 / WhatsApp 809-280-0077",
    priceNoteLocalized: {
      es: "Agotado — era RD$1,000 / WhatsApp 809-280-0077",
      fr: "Complet — était RD$1 000 / WhatsApp 809-280-0077",
    },
    attribution: "POP research · @novapuertoplata sold-out flyer",
    researchNotes:
      "Editor sold-out stamp flyer — Thu 16 Oct 2026 5 PM, Ana María Rivera + Felipe Acosta; Margarita Mears #6; RD$1,000; now soldOut.",
    updatedAt: "2026-10-14T21:00:00.000Z",
  },
  {
    eventId: "camara-empresas-codigo-penal-2026-09-16",
    body: "Afternoon chamber panel on Beller — skip if you want a beach day; confirm entry with @camarapuertoplata before pinning centro at 3 PM.",
    localized: {
      es: "Panel de tarde en la Cámara sobre Beller — sáltalo si prefieres playa; confirma entrada con @camarapuertoplata antes de clavar el centro a las 3 PM.",
      fr: "Panel d’après-midi à la Chambre sur Beller — skip si vous voulez la plage ; confirmez l’entrée via @camarapuertoplata avant d’épingler le centre à 15 h.",
    },
    priceFeel: "varies",
    priceNote: "Admission not on the flyer — confirm with the chamber",
    priceNoteLocalized: {
      es: "Admisión no publicada en el flyer — confirma con la Cámara",
      fr: "Entrée non publiée sur l’affiche — confirmez auprès de la Chambre",
    },
    attribution: "POP research · @camarapuertoplata / @eventospop037",
    researchNotes:
      "IG https://www.instagram.com/p/DdE4D7OONB0/ + editor flyer — Wed 16 Sep 2026 3 PM, Salón Fernando Cueto / Beller 17; speakers Serrata, Frías, Fernández Liranzo. No price on flyer. Venue facade POP-supplied.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "luna-lounge-noche-de-exitos-2026-09-19",
    body: "Late billed night on Luis Ginebra — skip if you want an early dinner; doors energy after 11 with Guegue + Narciso, confirm cover on @lunaloungelcb.",
    localized: {
      es: "Noche tarde con cartel en Luis Ginebra — sáltala si quieres cena temprana; la energía arranca después de las 11 con Guegue + Narciso, confirma cover en @lunaloungelcb.",
      fr: "Soirée tardive à l’affiche sur Luis Ginebra — skip si vous voulez un dîner tôt ; l’énergie démarre après 23 h avec Guegue + Narciso, confirmez le cover sur @lunaloungelcb.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on the flyer — confirm with Luna Lounge",
    priceNoteLocalized: {
      es: "Cover no publicado en el flyer — confirma con Luna Lounge",
      fr: "Cover non publié sur l’affiche — confirmez auprès de Luna Lounge",
    },
    attribution: "POP research · @lunaloungelcb",
    researchNotes:
      "Editor flyer + caption — Sat 19 Sep 2026 from 11 PM, Guegue La Yanta & Narciso; Av. Luis Ginebra #42 near Odisea. Venue facade POP-supplied.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-la-fiera-tipica-2026-09-18",
    body: "RD$300 típico night on the Cofresí terrace — skip the dolphin queue; WhatsApp a free table and arrive for 8 PM accordion energy.",
    localized: {
      es: "Noche típica a RD$300 en la terraza de Cofresí — sáltate la fila de delfines; reserva mesa gratis por WhatsApp y llega a las 8 PM por el acordeón.",
      fr: "Soirée típico à RD$300 sur la terrasse de Cofresí — skip la file des dauphins ; réservez une table gratuite via WhatsApp et arrivez pour 20 h l’accordéon.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 entry; free table reservations via WhatsApp 809-815-9682",
    priceNoteLocalized: {
      es: "Entrada RD$300; mesa gratis por WhatsApp 809-815-9682",
      fr: "Entrée RD$300 ; table gratuite via WhatsApp 809-815-9682",
    },
    attribution: "POP research · Terraza Ocean World & Casino · @oceanworldterrace",
    researchNotes:
      "Editor flyer + IG caption — Fri 18 Sep 2026 from 8 PM, La Fiera Típica at Terraza Ocean World & Casino (venue slug ocean-world); Calle Principal #3 Cofresí; RD$300; WA 809-815-9682.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "rio-sonador-cierre-del-verano-2026-09-20",
    body: "Named host now: Hacienda Doña Mariana (La Puntilla) on Río Sonador from 10 AM — still call 829-463-9793 for dirt-road directions and cover before you commit the drive.",
    localized: {
      es: "Anfitrión ahora nombrado: Hacienda Doña Mariana (La Puntilla) en Río Sonador desde las 10 AM — igual llama al 829-463-9793 por direcciones de tierra y cover antes de comprometer el viaje.",
      fr: "Hôte nommé maintenant : Hacienda Doña Mariana (La Puntilla) sur le Río Sonador dès 10 h — appelez quand même le 829-463-9793 pour les pistes et le cover avant de vous engager.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on the reel — confirm 829-463-9793; VIP furniture / no outside drinks",
    priceNoteLocalized: {
      es: "Cover no está en el reel — confirma 829-463-9793; VIP con muebles / no bebidas de afuera",
      fr: "Cover absent du reel — confirmez 829-463-9793 ; VIP meublé / pas de boissons externes",
    },
    attribution: "POP research · @noticia_gurabocityrd reel + flyer",
    researchNotes:
      "IG reel DdHlhSphRAo — Sun 20 Sep 2026 Hacienda Doña Mariana – La Puntilla, Río Sonador; @elrubioacordeonoficial @nachoestrella_ @ronnymanuelofficial; tagged @haciendadonamariana. Flyer still has 10 AM, DJs, VIP, phone 829-463-9793. Not Puerto Plata Anfiteatro La Puntilla.",
    updatedAt: "2026-09-16T15:20:00.000Z",
  },
  {
    eventId: "ambar-lounge-reggaeton-2026-09-17",
    body: "Invitation-first reggaeton on Luis Ginebra — skip walk-up expectations; DM @ambarloungepop or call (809) 781-8677 before Thursday, and don’t confuse it with the airport Sala Ambar.",
    localized: {
      es: "Reggaeton con invitación primero en Luis Ginebra — no esperes entrada walk-up; escribe a @ambarloungepop o llama al (809) 781-8677 antes del jueves, y no lo confundas con la Sala Ambar del aeropuerto.",
      fr: "Reggaeton sur invitation d’abord sur Luis Ginebra — pas d’entrée walk-up ; DM @ambarloungepop ou appelez le (809) 781-8677 avant jeudi, et ne confondez pas avec la Sala Ambar de l’aéroport.",
    },
    priceFeel: "varies",
    priceNote:
      "Invitation / cover not published — request access via DM or (809) 781-8677",
    priceNoteLocalized: {
      es: "Invitación / cover no publicados — pide acceso por DM o (809) 781-8677",
      fr: "Invitation / cover non publiés — demandez l’accès via DM ou (809) 781-8677",
    },
    attribution: "POP research · @ambarloungepop",
    researchNotes:
      "Editor flyer + IG caption — Thu 17 Sep 2026 Reggaeton with Ramon x Raul; acceso exclusivo con invitación; Av. Luis Ginebra 45-a; phone (809) 781-8677; closed Tue. Venue lounge photo POP-supplied.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-bandoleras-2026-09-18",
    body: "Ladies-forward Friday with Carlos Rivera — free drinks for women until 11 PM is the hook; confirm cover and doors with @ambarloungepop before you pin Luis Ginebra.",
    localized: {
      es: "Viernes orientado a chicas con Carlos Rivera — tragos gratis para mujeres hasta las 11 PM es el gancho; confirma cover y puertas con @ambarloungepop antes de clavar Luis Ginebra.",
      fr: "Vendredi orienté dames avec Carlos Rivera — verres gratuits pour les femmes jusqu’à 23 h est l’accroche ; confirmez cover et portes avec @ambarloungepop avant d’épingler Luis Ginebra.",
    },
    priceFeel: "varies",
    priceNote:
      "Free drinks for ladies until 11 PM — other cover/pricing confirm with lounge",
    priceNoteLocalized: {
      es: "Tragos gratis para chicas hasta las 11 PM — cover/otros precios confirma con el lounge",
      fr: "Verres gratuits pour les dames jusqu’à 23 h — cover/autres prix à confirmer avec le lounge",
    },
    attribution: "POP research · @ambarloungepop",
    researchNotes:
      "Editor flyer — Fri 18 Sep 2026 Bandoleras Fridays / Carlos Rivera; free drinks ladies until 11 PM; Av. Luis Ginebra 45-a; (809) 781-8677.",
    updatedAt: "2026-09-16T12:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-bandoleras-2026-10-02",
    body: "Weekly ladies Friday returns with Carlos Rivera — free drinks for women until 11 PM is still the hook; RSVP (809) 781-8677 / @ambarloungepop before you treat Luis Ginebra as walk-in.",
    localized: {
      es: "Vuelve el viernes de chicas con Carlos Rivera — tragos gratis para mujeres hasta las 11 PM sigue siendo el gancho; RSVP (809) 781-8677 / @ambarloungepop antes de tratar Luis Ginebra como walk-in.",
      fr: "Le vendredi dames revient avec Carlos Rivera — verres gratuits pour les femmes jusqu’à 23 h reste l’accroche ; RSVP (809) 781-8677 / @ambarloungepop avant de traiter Luis Ginebra comme walk-in.",
    },
    priceFeel: "varies",
    priceNote:
      "Free drinks for ladies until 11 PM — other cover/pricing confirm with lounge",
    priceNoteLocalized: {
      es: "Tragos gratis para chicas hasta las 11 PM — cover/otros precios confirma con el lounge",
      fr: "Verres gratuits pour les dames jusqu’à 23 h — cover/autres prix à confirmer avec le lounge",
    },
    attribution: "POP research · @ambarloungepop",
    researchNotes:
      "Editor flyer + IG caption @ambarloungepop — Vie 02 Oct Bandoleras Friday, beats by @djcarlosrivera_, free drinks ladies until 11 PM, RSVP 809-781-8677. Vocatus co-brand on art.",
    updatedAt: "2026-09-30T22:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-adrian-tineo-2026-09-19",
    body: "Saturday live set with Adrián Tineo on the Luis Ginebra rooftop — billed artist night, not the Wednesday mojito promo; DM @ambarloungepop for doors before you walk up.",
    localized: {
      es: "Set en vivo el sábado con Adrián Tineo en el rooftop de Luis Ginebra — noche con artista en cartel, no la promo de mojitos del miércoles; DM @ambarloungepop para puertas antes de llegar walk-up.",
      fr: "Set live le samedi avec Adrián Tineo sur le rooftop Luis Ginebra — soirée artiste à l’affiche, pas la promo mojitos du mercredi ; DM @ambarloungepop pour les portes avant d’arriver walk-up.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover / set time not on the flyer — confirm via @ambarloungepop or (809) 781-8677",
    priceNoteLocalized: {
      es: "Cover / hora del set no en el flyer — confirma con @ambarloungepop o (809) 781-8677",
      fr: "Cover / heure du set absents de l’affiche — confirmez via @ambarloungepop ou (809) 781-8677",
    },
    attribution: "POP research · @ambarloungepop",
    researchNotes:
      "Editor flyer — Sat 19 Sep 2026 Adrián Tineo live; Av. Luis Ginebra 45-a; phone (809) 781-8677; closed Tue.",
    updatedAt: "2026-09-16T12:00:00.000Z",
  },
  {
    eventId: "cigar-town-karaoke-ladies-night-2026-09-19",
    body: "Mic-and-drinks Saturday at the cigar lounge — louder and sillier than Noche Bohemia; go for Ladies Night energy, not a quiet puro tasting.",
    localized: {
      es: "Sábado de micrófono y tragos en el cigar lounge — más fuerte y divertido que Noche Bohemia; ve por energía Ladies Night, no por una cata quieta de puros.",
      fr: "Samedi micro-et-verres au cigar lounge — plus fort et plus fun que Noche Bohemia ; venez pour l’énergie Ladies Night, pas une dégustation de puros tranquille.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover or start time on the flyer — confirm with @cigartownpop",
    priceNoteLocalized: {
      es: "Sin cover ni hora en el flyer — confirma con @cigartownpop",
      fr: "Pas de cover ni d’heure sur l’affiche — confirmez avec @cigartownpop",
    },
    attribution: "POP research · @cigartownpop",
    researchNotes:
      "Editor flyer + caption — Sat 19 Sep 2026 Karaoke Saturday / Ladies Night; Av. Luis Ginebra 56; no start time or price published.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "cigar-town-martes-sensorial",
    seriesKey: "cigar-town-pop:weekly:2",
    body: "Tuesday café–chocolate–cigar tasting at the lounge — quieter and more seated than La Peña bottle nights; go for the trio, not a dance floor.",
    localized: {
      es: "Cata de martes café–chocolate–cigarro en el lounge — más quieto y sentado que La Peña con botella; ve por el trío, no por pista de baile.",
      fr: "Dégustation mardi café–chocolat–cigare au lounge — plus calme et assise que La Peña en bouteille ; venez pour le trio, pas une piste de danse.",
    },
    priceFeel: "moderate",
    priceNote:
      "Flyer names café, chocolate, and cigar — no published RD$ package price or start time; ask @cigartownpop",
    priceNoteLocalized: {
      es: "El flyer nombra café, chocolate y cigarro — sin precio RD$ ni hora publicados; pregunta en @cigartownpop",
      fr: "L’affiche nomme café, chocolat et cigare — pas de prix RD$ ni d’heure publiés ; demandez à @cigartownpop",
    },
    attribution: "POP research · @cigartownpop Martes Sensorial",
    researchNotes:
      "Editor-supplied Story flyer — Todos los martes; Tres placeres. Una experiencia: café | chocolate | cigarro; Cigar Town Pop, Av. Luis Ginebra 56. No start time or package price on art.",
    updatedAt: "2026-09-15T12:00:00.000Z",
  },
  {
    eventId: "aura-beach-club-lunes-especiales",
    seriesKey: "aura-beach-club-cabarete:weekly:1",
    body: "Early-week 2x1 window on Calle Principal sand — come 4–7 PM for margarita/gin deals, not a late dance night; WhatsApp a table before sunset fills the bay seats.",
    localized: {
      es: "Ventana 2x1 de inicio de semana en la arena de Calle Principal — ven de 4 a 7 PM por margarita/gin, no por noche de baile tarde; reserva mesa por WhatsApp antes de que el atardecer llene la bahía.",
      fr: "Fenêtre 2x1 en début de semaine sur le sable de Calle Principal — venez 16 h–19 h pour margarita/gin, pas une soirée dance tardive ; WhatsApp une table avant que le sunset remplisse la baie.",
    },
    priceFeel: "moderate",
    priceNote:
      "2x1 margaritas (Tiscaz) and gin tonics (Gibson’s) 4–7 PM — no cover on flyer; reserve +1 829-787-0140",
    priceNoteLocalized: {
      es: "2x1 margaritas (Tiscaz) y gin tonics (Gibson’s) 4–7 PM — sin cover en el flyer; reserva +1 829-787-0140",
      fr: "2x1 margaritas (Tiscaz) et gin tonics (Gibson’s) 16 h–19 h — pas de cover sur l’affiche ; réservez +1 829-787-0140",
    },
    attribution: "POP research · @auracabarete Lunes Especiales",
    researchNotes:
      "Editor flyer — every Monday 4–7 PM; 2x1 Margaritas & Gin Tonic; Tiscaz + Gibson’s; Aura Beach Club Cabarete Calle Principal. WA/DM for tables.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "aura-beach-club-miercoles-margaritas",
    seriesKey: "aura-beach-club-cabarete:weekly:3",
    body: "Wednesday margarita night with live music on Cabarete Bay — 2x1 Tiscaz classics and bay seats, not Saturday’s late Aura Disco; start time not on the flyer, so confirm before you pin Calle Principal.",
    localized: {
      es: "Miércoles de margaritas con música en vivo en la bahía de Cabarete — 2x1 clásicas Tiscaz y asientos en la bahía, no el Aura Disco tarde del sábado; la hora no está en el flyer, confirma antes de clavar Calle Principal.",
      fr: "Mercredi margaritas avec musique live sur la baie de Cabarete — 2x1 classiques Tiscaz et places sur la baie, pas l’Aura Disco tardif du samedi ; l’heure n’est pas sur l’affiche, confirmez avant d’épingler Calle Principal.",
    },
    priceFeel: "moderate",
    priceNote:
      "2x1 classic Tiscaz margaritas — no cover or start time on flyer; WhatsApp +1 829-787-0140",
    priceNoteLocalized: {
      es: "2x1 margaritas clásicas Tiscaz — sin cover ni hora en el flyer; WhatsApp +1 829-787-0140",
      fr: "2x1 margaritas classiques Tiscaz — pas de cover ni d’heure sur l’affiche ; WhatsApp +1 829-787-0140",
    },
    attribution: "POP research · @auracabarete Miércoles de Margaritas",
    researchNotes:
      "Editor flyer — every Wednesday; 2x1 Margarita Clásicas Tiscaz; live music; WA +1 809/829-787-0140 listed on promo (venue site uses 829). No clock time on art.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "classic-cars-puerto-plata-daily",
    seriesKey: "classic-cars-dominicana:daily",
    body: "Book the convertible for photo stops and a private driver-guide — this is a reserved sightseeing ride, not a hop-on Malecón taxi; DM @classiccarsrd before cruise day fills the fleet.",
    localized: {
      es: "Reserva el convertible para fotos y guía-conductor privado — es un tour con cita, no un taxi hop-on del Malecón; escribe a @classiccarsrd antes de que el día de crucero llene la flota.",
      fr: "Réservez le convertible pour stops photo et chauffeur-guide privé — visite sur réservation, pas un taxi hop-on du Malecón ; DM @classiccarsrd avant que le jour croisière remplisse la flotte.",
    },
    priceFeel: "upscale",
    priceNote:
      "Call for pricing — private tour; confirm group rate via IG @classiccarsrd or (809) 769-8732",
    priceNoteLocalized: {
      es: "Consultar precio — tour privado; confirma tarifa de grupo por IG @classiccarsrd o (809) 769-8732",
      fr: "Prix sur demande — visite privée ; confirmez le tarif groupe via IG @classiccarsrd ou (809) 769-8732",
    },
    attribution: "POP research · @classiccarsrd + TripAdvisor product",
    researchNotes:
      "IG bio: exclusive classic-car tours PP, events/weddings/photo; (809) 769-8732. Blog: ~3 hr, slots 8/10/2/4, reservation-only. TripAdvisor AttractionProductReview-g147288-d25984973.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "trolley-party-saturday",
    seriesKey: "trolley-city-tours:weekly:6",
    body: "Pin Saturday for the public evening trolley party — themed weekend outing on the mural bus, not a daily hop-on; book ahead via @trolleycitytours / (809) 769-8732 (same line as Classic Cars).",
    localized: {
      es: "Anota el sábado para el trolley party público de noche — salida de fin de semana en el bus mural, no un hop-on diario; reserva con @trolleycitytours / (809) 769-8732 (misma línea que Classic Cars).",
      fr: "Bloquez le samedi pour le trolley party public du soir — sortie week-end sur le bus mural, pas un hop-on quotidien ; réservez via @trolleycitytours / (809) 769-8732 (même ligne que Classic Cars).",
    },
    priceFeel: "moderate",
    priceNote:
      "Call for pricing — Saturday public party; private charters separately via IG @trolleycitytours or (809) 769-8732",
    priceNoteLocalized: {
      es: "Consultar precio — party público del sábado; charters privados aparte por IG @trolleycitytours o (809) 769-8732",
      fr: "Prix sur demande — party public du samedi ; charters privés à part via IG @trolleycitytours ou (809) 769-8732",
    },
    attribution: "POP research · @trolleycitytours",
    researchNotes:
      "IG @trolleycitytours: public evening outings are themed weekend events prioritizing Saturday nights. Flyer: Trolley PARTY sábado with Victrola 037 + Kite Street Pop. Bio: Rutas Puerto Plata | Sosúa | Privado; (809) 769-8732 (same as @classiccarsrd).",
    updatedAt: "2026-09-15T12:00:00.000Z",
  },
  {
    eventId: "spotland-sabado-retro-familiar-2026-09-19",
    seriesKey: "spotland-puerto-plata:2026-09-19",
    body: "Family ’80s dress-up Saturday on Luis Ginebra — bring neon for the kids RD$150 promo and plan on inflatables plus retro playlist, not a late disco crawl; adult cover still confirm on @spotlandrd.",
    localized: {
      es: "Sábado familiar de vestuario 80s en Luis Ginebra — trae neón para la promo kids RD$150 y cuenta con brinca-brincas más playlist retro, no un crawl disco tarde; el cover de adultos confírmalo en @spotlandrd.",
      fr: "Samedi familial déguisé années 80 sur Luis Ginebra — amenez du néon pour la promo kids RD$150 et comptez gonflables + playlist rétro, pas un crawl disco tardif ; confirmez le cover adultes sur @spotlandrd.",
    },
    priceFeel: "budget",
    priceNote:
      "Kids RD$150 in ’80s dress — adult cover not on flyer; confirm via @spotlandrd",
    priceNoteLocalized: {
      es: "Niños RD$150 con vestuario 80s — cover adultos no está en el flyer; confirma con @spotlandrd",
      fr: "Enfants RD$150 en tenue 80s — cover adultes absent de l’affiche ; confirmez via @spotlandrd",
    },
    attribution: "POP research · @spotlandrd Sábado Retro Familiar",
    researchNotes:
      "Editor flyer + Story: Sat 19 Sep 2026 2–10 PM; ’80s dress; music/food/cocktails/games/inflatables; kids RD$150 with 80s flow; Av. Luis Ginebra Spot Land.",
    updatedAt: "2026-09-14T12:00:00.000Z",
  },
  {
    eventId: "cisco-vengo-social-heartz-aura-2026-09-25",
    seriesKey: "aura-beach-club-cabarete:2026-09-25",
    body: "Vengo x Social Heartz stacks C.I.S.C.O and OILY with local openers — still no doors time on the flyer, so confirm with Aura before you cross-town from Sosúa for a sand-floor party.",
    localized: {
      es: "Vengo x Social Heartz apila C.I.S.C.O y OILY con apertura local — sigue sin hora de puertas en el flyer; confirma con Aura antes de cruzar desde Sosúa por una fiesta en la arena.",
      fr: "Vengo x Social Heartz enchaîne C.I.S.C.O et OILY avec des openers locaux — toujours pas d’heure de portes sur l’affiche ; confirmez avec Aura avant de traverser depuis Sosúa pour une fête sur le sable.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover and doors not published — confirm @auracabarete / WhatsApp +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover y puertas no publicados — confirma @auracabarete / WhatsApp +1 829-787-0140",
      fr: "Cover et portes non publiés — confirmez @auracabarete / WhatsApp +1 829-787-0140",
    },
    attribution: "POP research · Vengo x Social Heartz flyer + @auracabarete",
    researchNotes:
      "Editor flyer Fri 25 Sep 2026 Aura Cabarete: C.I.S.C.O, OILY, Valentin Rodriguez, Nissa Gomez; Vengo x Social Heartz. No doors/cover/time on art.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-singing-talent-2026-09-16",
    body: "Cofresí terrace karaoke tonight — not the dolphin park ticket line; call +1 809-291-2400 or @oceanworldterrace before you treat it like a free open mic.",
    localized: {
      es: "Karaoke esta noche en la terraza de Cofresí — no es la fila de delfines; llama al +1 809-291-2400 o @oceanworldterrace antes de tratarlo como open mic gratis.",
      fr: "Karaoke ce soir sur la terrasse de Cofresí — pas la file des dauphins ; appelez le +1 809-291-2400 ou @oceanworldterrace avant d’y aller comme un open mic gratuit.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover/doors not on the flyer — confirm @oceanworldterrace / +1 809-291-2400",
    priceNoteLocalized: {
      es: "Cover/puertas no están en el flyer — confirma @oceanworldterrace / +1 809-291-2400",
      fr: "Cover/portes absents de l’affiche — confirmez @oceanworldterrace / +1 809-291-2400",
    },
    attribution: "POP research · Terraza Ocean World karaoke flyer · @oceanworldterrace",
    researchNotes:
      "Editor-supplied karaoke flyer — Wed 16 Sep 2026 Un encuentro de talentos / Noche de Karaoke; Calle Principal #3 Cofresí; info 809.291.2400; venue slug ocean-world; no cover/time on art.",
    updatedAt: "2026-09-16T15:00:00.000Z",
  },
  {
    eventId: "iss-pta-parents-night-out-2026-09-17",
    body: "Parents-only game night at Hard Rock — bingo, friendly poker, and dominoes; RSVP on @iss.pta before you treat it like a walk-up tourist show.",
    localized: {
      es: "Noche de juegos solo para padres en Hard Rock — bingo, póker amistoso y dominó; confirma en @iss.pta antes de tratarlo como show turístico sin cupo.",
      fr: "Soirée jeux réservée aux parents au Hard Rock — bingo, poker amical et dominos ; confirmez sur @iss.pta avant d’y aller comme un show touristique sans réservation.",
    },
    priceFeel: "varies",
    priceNote:
      "Game fees on the ISS PTA signup (@iss.pta bio) — not a single Hard Rock door price; budget food and drinks either way",
    priceNoteLocalized: {
      es: "Tarifas de juegos en el registro del PTA ISS (@iss.pta bio) — no es un solo cover de Hard Rock; presupuesta comida y tragos de todos modos",
      fr: "Tarifs des jeux sur l’inscription PTA ISS (@iss.pta bio) — pas un seul cover Hard Rock ; budget nourriture et boissons dans tous les cas",
    },
    attribution: "POP research · @iss.pta × Hard Rock Cafe Puerto Plata",
    researchNotes:
      "Editor flyer + IG https://www.instagram.com/p/Dc_emGfEVsC/ — Thu 17 Sep 2026 6 PM Hard Rock Sosúa; Parents only; Bingo / Friendly poker / Dominoes; signup @iss.pta bio.",
    updatedAt: "2026-09-16T17:00:00.000Z",
  },
  {
    eventId: "hard-rock-catrinas-halloween-2026-10-31",
    body: "Halloween costume night at Hard Rock with Catrina glam and podium prizes — pre-sale WhatsApp seat beats door scramble on Oct 31.",
    localized: {
      es: "Noche de disfraces de Halloween en Hard Rock con glam catrina y premios al podio — la preventa por WhatsApp gana a la fila de puertas el 31 oct.",
      fr: "Soirée costumes Halloween au Hard Rock avec glam Catrina et prix podium — la prévente WhatsApp bat la file aux portes le 31 oct.",
    },
    priceFeel: "moderate",
    priceNote: "Pre-sale RD$1,000 — WhatsApp +1 849-505-7778; doors 8:00 PM",
    priceNoteLocalized: {
      es: "Preventa RD$1,000 — WhatsApp +1 849-505-7778; puertas 8:00 PM",
      fr: "Prévente RD$1 000 — WhatsApp +1 849-505-7778 ; portes 20 h",
    },
    attribution: "POP research · Hard Rock Cafe Puerto Plata Catrinas flyer",
    researchNotes:
      "Editor flyer: The Haunted House Halloween Party Catrinas, Octubre 31, doors 8 PM, pre-sale RD$1,000, prizes 1.2.3, register 849-505-7778, venue partner Hard Rock Puerto Plata (Sosúa Calle Duarte).",
    updatedAt: "2026-09-16T17:00:00.000Z",
  },
  {
    eventId: "natura-market-moto-2026-09-19",
    body: "Daytime artisan market on the Encuentro sand during MOTO week — not the hotel’s usual first-Sunday Natura Market, and not a Kite Beach contest day. Come for crafts and lunch, not the competition heat.",
    localized: {
      es: "Mercado artesanal de día en la arena de Encuentro durante la semana MOTO — no es el Natura Market del primer domingo en el hotel, ni un día de competencia en Kite Beach. Ven por crafts y almuerzo, no por el heat.",
      fr: "Marché artisanal de jour sur le sable d’Encuentro pendant la semaine MOTO — pas le Natura Market du premier dimanche à l’hôtel, ni une journée de contest à Kite Beach. Venez pour crafts et déjeuner, pas pour le heat.",
    },
    priceFeel: "free",
    priceNote:
      "Free to stroll — pay stall-by-stall for goods and food; Natura Cabana +1 849-214-7010",
    priceNoteLocalized: {
      es: "Pasear es gratis — pagas puesto por puesto comida y productos; Natura Cabana +1 849-214-7010",
      fr: "Promenade gratuite — vous payez stand par stand nourriture et produits ; Natura Cabana +1 849-214-7010",
    },
    attribution: "POP research · Natura Cabana × Master of the Ocean flyer",
    researchNotes:
      "Editor flyer + naturacabana.com/es/event/natura-market-in-cabarete-special/ + FB group post: Special Natura Market Master of the Ocean Edition, Sept 19–20 2026, 10:30 AM–3:00 PM at Playa Encuentro (user/FB). Site template still lists Natura Cabana hotel address for the regular market series; this edition is seeded at playa-encuentro per flyer/partner context. Phone +18492147010.",
    updatedAt: "2026-09-16T12:00:00.000Z",
  },
  {
    eventId: "meclao-retro-party-2026-09-19",
    body: "Themed ’80s–’90s dress-up night with Camilo Taveraz — not the usual open live-music listing; call 829-374-7028 for a table before you assume walk-up on Luis Ginebra.",
    localized: {
      es: "Noche temática años 80–90 con Camilo Taveraz — no es el listing habitual de música en vivo; llama al 829-374-7028 por mesa antes de asumir entrada libre en Luis Ginebra.",
      fr: "Soirée thématique années 80–90 avec Camilo Taveraz — pas le listing live habituel ; appelez le 829-374-7028 pour une table avant d’assumer l’entrée libre sur Luis Ginebra.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not posted — reserve 829-374-7028; weekend rooftop spend typically DOP 500–1,000",
    priceNoteLocalized: {
      es: "Cover no publicado — reserva 829-374-7028; gasto típico de rooftop fin de semana DOP 500–1,000",
      fr: "Cover non publié — réservez 829-374-7028 ; budget rooftop week-end typique DOP 500–1 000",
    },
    attribution: "POP research · @meclaorooftop RETRO Party post",
    researchNotes:
      "IG https://www.instagram.com/p/DdXjTwGpYGm/ — Sáb 19 Sep 2026 RETRO Party, Camilo Taveraz, dress code años 80–90, Luis Ginebra No. 49, reservas 829-374-7028. No start time or cover on flyer/caption.",
    updatedAt: "2026-09-16T12:00:00.000Z",
  },
  {
    eventId: "allison-sade-aura-2026-09-17",
    body: "Named Thursday 8 PM set on Calle Principal sand — not the weekly Wednesday margarita/Latin Flow promo; pin cover with Aura WhatsApp before you treat it like a free open-mic.",
    localized: {
      es: "Set con nombre el jueves a las 8 PM en la arena de Calle Principal — no es el promo semanal de margaritas/Latin Flow del miércoles; confirma cover con WhatsApp de Aura antes de tratarlo como open mic gratis.",
      fr: "Set nommé jeudi à 20 h sur le sable de Calle Principal — pas la promo hebdo margaritas/Latin Flow du mercredi ; confirmez le cover via WhatsApp Aura avant de le traiter comme open mic gratuit.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — confirm @auracabarete / WhatsApp +1 829-787-0140; budget beach-club drinks",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / WhatsApp +1 829-787-0140; presupuesta drinks de beach club",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / WhatsApp +1 829-787-0140 ; budget boissons beach club",
    },
    attribution: "POP research · @auracabarete × @allisonsadeofficial flyer",
    researchNotes:
      "Editor flyer: Allison Sade LIVE MUSIC, Jueves 17, 8:00 PM, @allisonsadeofficial; venue Aura Cabarete per user. No cover on art.",
    updatedAt: "2026-09-16T12:00:00.000Z",
  },
  {
    eventId: "los-caballitos-zona-acapella-2026-09-20",
    body: "Another free Malecón Domingo Típico — accordion night with Los Caballitos de Mao; no start time on the flyer, so arrive early and budget nightclub drinks like the Cuarteto Sunday.",
    localized: {
      es: "Otro Domingo Típico gratis en el Malecón — acordeón con Los Caballitos de Mao; el flyer no trae hora, llega temprano y presupuesta tragos de discoteca como el domingo del Cuarteto.",
      fr: "Encore un Domingo Típico gratuit sur le Malecón — accordéon avec Los Caballitos de Mao ; pas d'heure sur l'affiche, arrivez tôt et budgétez des verres club comme le dimanche Cuarteto.",
    },
    priceFeel: "moderate",
    priceNote:
      "Free entry and parking; WhatsApp +1 829-726-0344 · drinks/food at nightclub prices",
    priceNoteLocalized: {
      es: "Entrada y parqueo gratis; WhatsApp +1 829-726-0344 · tragos/comida a precios de discoteca",
      fr: "Entrée et parking gratuits ; WhatsApp +1 829-726-0344 · verres/repas tarif club",
    },
    attribution: "POP research · @acapella.pop flyer",
    researchNotes:
      "IG https://www.instagram.com/p/DdXrhbYsny_/ — Dom 20 Sep Los Caballitos de Mao / @los.caballitosal2x1, Cuarto de Milla Malecón, entrada + parqueo gratis. No start time on flyer.",
    updatedAt: "2026-09-17T15:00:00.000Z",
  },
  {
    eventId: "banda-modelo-vinoteca-2026-09-26",
    body: "Free 10 PM band night at Hotel Marien's wine lounge — same Costa Dorada complex as Kviar, but this is Vinoteca bottles and lounge tables, not the casino disco.",
    localized: {
      es: "Noche de banda gratis a las 10 PM en la vinoteca del Hotel Marien — mismo complejo de Costa Dorada que Kviar, pero aquí son botellas y mesas de lounge, no el disco-casino.",
      fr: "Soirée groupe gratuite à 22 h au lounge à vins de l'Hotel Marien — même complexe Costa Dorada que Kviar, mais ici bouteilles et tables lounge, pas le disco-casino.",
    },
    priceFeel: "moderate",
    priceNote:
      "Free entry · wine-bar tabs; Carretera Luperón / Hotel Marien · @vinotecamarienpp",
    priceNoteLocalized: {
      es: "Entrada gratis · cuenta de vinoteca; Carretera Luperón / Hotel Marien · @vinotecamarienpp",
      fr: "Entrée gratuite · addition bar à vins ; Carretera Luperón / Hotel Marien · @vinotecamarienpp",
    },
    attribution: "POP research · @vinotecamarienpp flyer",
    researchNotes:
      "Editor flyer: Banda Modelo, Sáb 26 Sep 10 PM, Vinoteca wine house, Carretera Luperon (Hotel Marien), totalmente gratis. Profile https://www.instagram.com/vinotecamarienpp/",
    updatedAt: "2026-09-17T15:00:00.000Z",
  },
  {
    eventId: "aura-disco-dj-melvin-2026-09-19",
    body: "Named Saturday disco with DJ Melvin from 11:30 PM on Calle Principal sand — not the weekly Wednesday margarita/Latin Flow; pin cover with Aura WhatsApp before you treat it like a free beach bar after midnight.",
    localized: {
      es: "Disco del sábado con DJ Melvin desde las 11:30 PM en la arena de Calle Principal — no es el promo semanal de margaritas/Latin Flow del miércoles; confirma cover con WhatsApp de Aura antes de tratarlo como bar de playa gratis después de medianoche.",
      fr: "Disco du samedi avec DJ Melvin dès 23 h 30 sur le sable de Calle Principal — pas la promo hebdo margaritas/Latin Flow du mercredi ; confirmez le cover via WhatsApp Aura avant de le traiter comme un bar de plage gratuit après minuit.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — confirm @auracabarete / WhatsApp +1 829-787-0140; budget beach-club drinks until 3 AM",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / WhatsApp +1 829-787-0140; presupuesta drinks de beach club hasta las 3 AM",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / WhatsApp +1 829-787-0140 ; budget boissons beach club jusqu’à 3 h",
    },
    attribution: "POP research · @auracabarete Aura Disco flyer",
    researchNotes:
      "Editor flyer + IG https://www.instagram.com/p/DdZi0Osp5t5/ — DJ Melvin, Aura Disco, Saturday 19, 11:30 till 3:00 AM, Aura Beach Club. No cover on art.",
    updatedAt: "2026-09-18T12:00:00.000Z",
  },
  {
    eventId: "aura-disco-dj-christo-2026-09-26",
    body: "House-DJ Saturday after Melvin’s guest week — Christo from 11:30 PM on Aura Rooftop, not the Monday 2x1 hour or Wednesday Latin Flow; pin cover with Aura WhatsApp before you assume free beach-bar entry after midnight.",
    localized: {
      es: "Sábado con DJ house después de la semana de Melvin — Christo desde las 11:30 PM en Aura Rooftop, no es la hora 2x1 del lunes ni el Latin Flow del miércoles; confirma cover con WhatsApp de Aura antes de asumir entrada gratis de beach bar después de medianoche.",
      fr: "Samedi DJ house après la semaine Melvin — Christo dès 23 h 30 sur l’Aura Rooftop, pas l’heure 2x1 du lundi ni le Latin Flow du mercredi ; confirmez le cover via WhatsApp Aura avant d’assumer une entrée beach-bar gratuite après minuit.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — confirm @auracabarete / WhatsApp +1 829-787-0140; budget beach-club drinks until 3 AM",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / WhatsApp +1 829-787-0140; presupuesta drinks de beach club hasta las 3 AM",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / WhatsApp +1 829-787-0140 ; budget boissons beach club jusqu’à 3 h",
    },
    attribution: "POP research · @auracabarete Aura Disco / DJ Christo flyer",
    researchNotes:
      "Editor flyer + caption from @auracabarete — Aura Disco, Saturday 26, Live DJ Christo (@djchristoo) at the house, 11:30 PM–3:00 AM, Aura Rooftop. Caption frames Saturdays as recurring; seeded as dated night matching guest-DJ pattern. No cover on art.",
    updatedAt: "2026-09-24T16:00:00.000Z",
  },
  {
    eventId: "meclao-house-friday-2026-09-18",
    body: "Billed house night with DJ Choco on the Luis Ginebra rooftop — not the generic live-music listing, and Saturday is already RETRO with Camilo Taveraz. Cover not posted; call 829-374-7028 for a table.",
    localized: {
      es: "Noche house con cartel y DJ Choco en el rooftop de Luis Ginebra — no es el listing genérico de música en vivo, y el sábado ya es RETRO con Camilo Taveraz. Cover no publicado; llama al 829-374-7028 por mesa.",
      fr: "Soirée house à l’affiche avec DJ Choco sur le rooftop Luis Ginebra — pas le listing live générique, et samedi c’est déjà RETRO avec Camilo Taveraz. Cover non publié ; appelez le 829-374-7028 pour une table.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not posted — reserve 829-374-7028; weekend rooftop spend typically DOP 500–1,000",
    priceNoteLocalized: {
      es: "Cover no publicado — reserva 829-374-7028; gasto típico de rooftop fin de semana DOP 500–1,000",
      fr: "Cover non publié — réservez 829-374-7028 ; budget rooftop week-end typique DOP 500–1 000",
    },
    attribution: "POP research · @meclaorooftop House Friday flyer",
    researchNotes:
      "Editor flyer + IG https://www.instagram.com/p/DdZi0Osp5t5/ carousel — House Friday, Vie 18 Sep, DJ Choco, Mecla'o Rooftop Lounge. No start time or cover on art. Same weekend as RETRO Party Sat 19.",
    updatedAt: "2026-09-18T12:00:00.000Z",
  },
  {
    eventId: "cabarete-stand-up-vol-2-2026-10-24",
    body: "Paid beachfront comedy at Hotel Villa Taina — RD$600 is a table seat, not drinks, and this is Vol. 2 (Oct 24), not the free August Comedy Night. Book at cabaretestandup.com; not a walk-up bar show.",
    localized: {
      es: "Comedia de playa de pago en Hotel Villa Taina — RD$600 es asiento en mesa, no tragos, y esto es el Vol. 2 (24 oct), no la Comedy Night gratis de agosto. Reserva en cabaretestandup.com; no es un show walk-up de bar.",
      fr: "Comédie en bord de mer payante à l’Hotel Villa Taina — RD$600 c’est un siège à table, pas les verres, et c’est le Vol. 2 (24 oct.), pas la Comedy Night gratuite d’août. Réservez sur cabaretestandup.com ; pas un show walk-up de bar.",
    },
    priceFeel: "budget",
    priceNote:
      "RD$600 cover via cabaretestandup.com — table seat included; food/drinks extra · not for kids",
    priceNoteLocalized: {
      es: "Cover RD$600 en cabaretestandup.com — asiento en mesa incluido; comida/tragos aparte · no apto para niños",
      fr: "Cover RD$600 via cabaretestandup.com — siège à table inclus ; nourriture/boissons en extra · pas pour enfants",
    },
    attribution: "POP research · @cabaretestandup + cabaretestandup.com",
    researchNotes:
      "IG https://www.instagram.com/p/DdZyjTkRZfY/ + cabaretestandup.com: Vol. 2, 24 Oct 2026 7:00 PM, Hotel Villa Taina, host Laura Nanita, Harú, Elías Serulle, Starlyn. RD$600 includes table seat; F&B extra; not for kids; Live Cabarete Events. Distinct from free 15 Aug 2026 Cabarete Comedy Night (Dulcita Lieggi / different lineup).",
    updatedAt: "2026-09-18T12:00:00.000Z",
  },
  {
    eventId: "hard-rock-the-king-mj-2026-09-19",
    body: "Billed MJ tribute night on the Hard Rock floor — RD$1,300 cover is the door price, not drinks; confirm showtime with JMJ before you pin Calle Duarte.",
    localized: {
      es: "Noche tributo a MJ en el piso de Hard Rock — RD$1,300 es el cover de puerta, no los tragos; confirma la hora con JMJ antes de clavar Calle Duarte.",
      fr: "Soirée hommage MJ sur la scène Hard Rock — RD$1,300 c’est le cover d’entrée, pas les verres ; confirmez l’heure avec JMJ avant d’épingler Calle Duarte.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover RD$1,300 on the JMJ flyer — WhatsApp Hard Rock +1 849-505-7778; budget food and drinks on top",
    priceNoteLocalized: {
      es: "Cover RD$1,300 en el flyer de JMJ — WhatsApp Hard Rock +1 849-505-7778; presupuesta comida y tragos aparte",
      fr: "Cover RD$1,300 sur l’affiche JMJ — WhatsApp Hard Rock +1 849-505-7778 ; budget nourriture et boissons en plus",
    },
    attribution: "POP research · @jmj.productions_ × Hard Rock Cafe Puerto Plata",
    researchNotes:
      "Editor-supplied flyer + IG @jmj.productions_: THE KING Michael Jackson, 19 Sep, Hard Rock Cafe Puerto Plata venue partner, cover RD$1,300. No start time on art.",
    updatedAt: "2026-09-19T12:00:00.000Z",
  },
  {
    eventId: "geek-fest-rd-2026-09-20",
    body: "Full-day geek/games block at the polideportivo — not an Atlántico FC match, and the mini volleyball tourney is same-day signup at 3:30 PM, not a separate ticket. Confirm any door fee with @geek_fest_rd before you bring a team.",
    localized: {
      es: "Bloque geek/juegos de día completo en el polideportivo — no es un partido de Atlántico FC, y el mini torneo de voleibol es inscripción el mismo día a las 3:30 PM, no un boleto aparte. Confirma cualquier fee con @geek_fest_rd antes de armar equipo.",
      fr: "Bloc geek/jeux journée complète au polideportivo — pas un match Atlántico FC, et le mini tournoi de volleyball s’inscrit le jour même à 15 h 30, pas un billet séparé. Confirmez tout droit d’entrée avec @geek_fest_rd avant d’amener une équipe.",
    },
    priceFeel: "varies",
    priceNote:
      "Admission not on the flyer — volleyball signup same day; confirm with @geek_fest_rd",
    priceNoteLocalized: {
      es: "Admisión no en el flyer — inscripción de voleibol el mismo día; confirma con @geek_fest_rd",
      fr: "Entrée absente de l’affiche — inscription volleyball le jour même ; confirmez avec @geek_fest_rd",
    },
    attribution: "POP research · @geek_fest_rd",
    researchNotes:
      "Editor-supplied volleyball flyer + cronograma + IG @geek_fest_rd: Sun 20 Sep 2026 Polideportivo Puerto Plata; doors 10 AM; cosplay runway 2:50 PM; mini voleibol 3:30 PM same-day signup; close ~4 PM. No entry price published. Venue slug estadio-leonel-placido (polideportivo complex).",
    updatedAt: "2026-09-19T12:00:00.000Z",
  },
  {
    eventId: "festival-presidente-2026-10-03",
    body: "Big-brand Presidente stop on the Malecón amphitheater — expect ticketed urban/salsa energy, not a free Mitur culture night; confirm doors and pricing before you pin La Puntilla for Oct 3.",
    localized: {
      es: "Parada de marca Presidente en el anfiteatro del Malecón — espera energía urbana/salsa con boleta, no una noche cultural Mitur gratis; confirma puertas y precios antes de clavar La Puntilla el 3 de oct.",
      fr: "Étape de marque Presidente à l’amphithéâtre du Malecón — attendez une énergie urbaine/salsa billetée, pas une soirée culturelle Mitur gratuite ; confirmez portes et prix avant d’épingler La Puntilla le 3 oct.",
    },
    priceFeel: "varies",
    priceNote:
      "Tickets/doors not on the city promo flyer — confirm closer to Oct 3; amphitheater +1 809-227-0103",
    priceNoteLocalized: {
      es: "Boletas/puertas no en el flyer de promoción — confirma cerca del 3 de oct.; anfiteatro +1 809-227-0103",
      fr: "Billets/portes absents de l’affiche promo — confirmez près du 3 oct. ; amphithéâtre +1 809-227-0103",
    },
    attribution: "POP research · city Festival Presidente promo flyer",
    researchNotes:
      "Editor-supplied flyer + Entérate Pop city promo: Sat 3 Oct 2026 Tercera Parada Festival Presidente at Anfiteatro Puerto Plata / La Puntilla; lineup El Lápiz, Chiquito Team Band, Shadow Blow, El Blachy, DJ Joe; urban/salsa/other rhythms. No start time or ticket price on art.",
    updatedAt: "2026-09-19T12:00:00.000Z",
  },
  {
    eventId: "atleticos-pp-vs-reales-2026-09-19",
    body: "Circuit Norte-Central final Game 2 at José Briceño — not a regular-season Friday; Atléticos lead 1–0 after Friday’s 13–3 in Santiago, so this can clinch at home. Buy at the gate; there is no todotickets playoff page.",
    localized: {
      es: "Final del Circuito Norte-Central, juego 2 en José Briceño — no es un viernes de temporada regular; Atléticos van 1–0 tras el 13–3 del viernes en Santiago, así que pueden cerrar en casa. Compra en taquilla; no hay página de playoffs en todotickets.",
      fr: "Finale Circuit Norte-Central, match 2 à José Briceño — pas un vendredi de saison régulière ; les Atléticos mènent 1–0 après le 13–3 vendredi à Santiago, donc ils peuvent clôturer à domicile. Billets au guichet ; pas de page playoffs todotickets.",
    },
    priceFeel: "budget",
    priceNote:
      "Tickets at the stadium gate only — confirm price at boletería; first pitch 6:00 PM",
    priceNoteLocalized: {
      es: "Solo boletos en taquilla del estadio — confirma precio en boletería; primera bola 6:00 PM",
      fr: "Billets uniquement au guichet du stade — confirmez le prix à la billetterie ; première balle 18 h",
    },
    attribution:
      "POP research · MyStats Liga Nacional de Béisbol de Verano + CostaverdeDR",
    researchNotes:
      "User + Google search friday night baseball puerto plata; MyStats schedule https://www.mystatsonline.com/ballsports/visitor/league/schedule_scores/schedule.aspx?IDLeague=71710; CostaverdeDR: Sat 19 Sep 2026 6 PM José Briceño Game 2 after Atléticos 13–3 Game 1 in Santiago; gate tickets, no todotickets playoff page.",
    updatedAt: "2026-09-19T12:00:00.000Z",
  },
  {
    eventId: "atleticos-pp-vs-mineros-2026-09-27",
    body: "Serie Final Game 2 at José Briceño — afternoon first pitch (4 PM), not the usual 6 PM slate; Mineros lead 1–0 after a 4–3 Game 1, so Atléticos need this home win to even the championship series. Buy at the gate; no todotickets playoff page.",
    localized: {
      es: "Serie Final, juego 2 en José Briceño — primera bola a las 4 PM, no el horario habitual de 6 PM; Mineros van 1–0 tras el 4–3 del juego 1, así que Atléticos necesitan este triunfo en casa para empatar. Compra en taquilla; no hay página de playoffs en todotickets.",
      fr: "Serie Final, match 2 à José Briceño — première balle 16 h, pas le créneau habituel 18 h ; les Mineros mènent 1–0 après le 4–3 du match 1, donc les Atléticos ont besoin de cette victoire à domicile pour égaliser. Billets au guichet ; pas de page playoffs todotickets.",
    },
    priceFeel: "budget",
    priceNote:
      "Tickets at the stadium gate only — confirm price at boletería; first pitch 4:00 PM",
    priceNoteLocalized: {
      es: "Solo boletos en taquilla del estadio — confirma precio en boletería; primera bola 4:00 PM",
      fr: "Billets uniquement au guichet du stade — confirmez le prix à la billetterie ; première balle 16 h",
    },
    attribution:
      "POP research · @atleticosdepuertoplata Serie Final Game 2 announcement",
    researchNotes:
      "Editor-supplied IG Stories/post screenshots from @atleticosdepuertoplata: Domingo 27 Sep 2026, 4:00 PM, Estadio/Parque José Briceño, Serie Final Game 2 Atléticos vs Mineros de Bonao; Mineros lead 1–0 after Game 1 4–3; gate tickets, no todotickets playoff page.",
    updatedAt: "2026-09-27T16:00:00.000Z",
  },
  {
    eventId: "pop-cinemas-week-2026-09-17",
    body: "Three Spanish prints only this week — Animal Farm early, Practical Magic sequel mid, Beekeeper late; same RD$300 and the usual mall AC freeze.",
    localized: {
      es: "Solo tres películas en español esta semana — Animal Farm temprano, secuela de Hechizo de Amor al medio, Beekeeper tarde; mismos RD$300 y el congelador de aire del mall.",
      fr: "Trois films espagnols seulement cette semaine — Animal Farm tôt, suite de Practical Magic au milieu, Beekeeper tard ; mêmes RD$300 et clim de mall glaciale.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 per person daily — cinemaspop.com.do / 809-320-1400",
    priceNoteLocalized: {
      es: "RD$300 por persona al día — cinemaspop.com.do / 809-320-1400",
      fr: "RD$300 par personne par jour — cinemaspop.com.do / 809-320-1400",
    },
    attribution: "POP research · @cinemaspop Sep 17–23 cartelera",
    researchNotes:
      "Editor flyer Sep 17–23 2026: Rebelión en la Granja 5:45 PM, Hechizo de Amor 7:30 PM, Código: Venganza 9:30 PM, Español, RD$300.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "el-cuarteto-terrible-zona-acapella-2026-09-27",
    body: "Free típico on the Malecón the Sunday after Los Caballitos — same free parking story, but El Cuarteto Terrible is a different accordion energy; arrive early for a sea-view table.",
    localized: {
      es: "Típico gratis en el Malecón el domingo después de Los Caballitos — mismo parqueo gratis, pero El Cuarteto Terrible es otra energía de acordeón; llega temprano por mesa con vista al mar.",
      fr: "Típico gratuit sur le Malecón le dimanche après Los Caballitos — même parking gratuit, mais El Cuarteto Terrible est une autre énergie d’accordéon ; arrivez tôt pour une table vue mer.",
    },
    priceFeel: "free",
    priceNote: "Free entry and parking — budget drinks/food on site",
    priceNoteLocalized: {
      es: "Entrada y parqueo gratis — presupuesta tragos/comida en el club",
      fr: "Entrée et parking gratuits — budget boissons/repas sur place",
    },
    attribution: "POP research · @acapella.pop Domingo Típico flyer",
    researchNotes:
      "Editor flyer + IG: Sun 27 Sep 2026 El Cuarteto Terrible, Zona Acapella, entrada/parqueo gratis, WhatsApp 829-726-0344.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "natura-sunbar-special-sunset-sounds-2026-09-24",
    body: "SunBar sunset stack with DJ Taïf plus a fire show — Perla Marina midweek, not Cabarete strip noise; happy hour is the draw if you skip dinner at the main restaurant.",
    localized: {
      es: "Atardecer en SunBar con DJ Taïf y show de fuego — Perla Marina entre semana, no el ruido de la strip de Cabarete; el happy hour es el gancho si saltas la cena del restaurante principal.",
      fr: "Sunset au SunBar avec DJ Taïf et show de feu — Perla Marina en semaine, pas le bruit de la strip Cabarete ; le happy hour vaut le détour si vous sautez le dîner au restaurant principal.",
    },
    priceFeel: "moderate",
    priceNote: "No cover on flyer — cocktails/happy hour; +1 849-214-7010",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — cócteles/happy hour; +1 849-214-7010",
      fr: "Pas de cover sur l’affiche — cocktails/happy hour ; +1 849-214-7010",
    },
    attribution: "POP research · Natura SunBar Sunset & Sounds flyer",
    researchNotes:
      "Editor flyer Thu 24 Sep 2026 6–9 PM SunBar Natura Cabana: DJ Taïf, Kriuslack fire show, extended happy hour.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "natura-sunbar-sunset-sounds-em-zayd-2026-10-01",
    body: "Thursday SunBar sunset with guest DJ EM ZAYD and extended happy hour — Perla Marina / Cabarete ocean deck, not a Cabarete strip club night; come for cocktails at golden hour.",
    localized: {
      es: "Atardecer de jueves en SunBar con guest DJ EM ZAYD y happy hour extendido — terraza océano Perla Marina / Cabarete, no un club de la strip; ven por cócteles a la hora dorada.",
      fr: "Sunset du jeudi au SunBar avec guest DJ EM ZAYD et happy hour prolongé — terrasse océan Perla Marina / Cabarete, pas un club de la strip ; venez pour les cocktails à l’heure dorée.",
    },
    priceFeel: "moderate",
    priceNote: "No cover on flyer — cocktails/happy hour; +1 849-214-7010",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — cócteles/happy hour; +1 849-214-7010",
      fr: "Pas de cover sur l’affiche — cocktails/happy hour ; +1 849-214-7010",
    },
    attribution: "POP research · SunBar Sunset & Sounds EM ZAYD flyer",
    researchNotes:
      "Editor flyer + naturacabana.com: Thu 1 Oct 2026 6–9 PM SunBar Guest DJ EM ZAYD, special extended happy hour; weekly Thursday Sunset & Sounds series.",
    updatedAt: "2026-09-30T12:00:00.000Z",
  },
  {
    eventId: "natura-sunbar-sunset-sounds-hyper-2026-10-08",
    body: "Thursday SunBar sunset with guest DJ HYPER and extended happy hour — Perla Marina / Cabarete ocean deck, not a Cabarete strip club night; come for cocktails at golden hour.",
    localized: {
      es: "Atardecer de jueves en SunBar con guest DJ HYPER y happy hour extendido — terraza océano Perla Marina / Cabarete, no un club de la strip; ven por cócteles a la hora dorada.",
      fr: "Sunset du jeudi au SunBar avec guest DJ HYPER et happy hour prolongé — terrasse océan Perla Marina / Cabarete, pas un club de la strip ; venez pour les cocktails à l’heure dorée.",
    },
    priceFeel: "moderate",
    priceNote: "No cover on flyer — cocktails/happy hour; +1 849-214-7010",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — cócteles/happy hour; +1 849-214-7010",
      fr: "Pas de cover sur l’affiche — cocktails/happy hour ; +1 849-214-7010",
    },
    attribution: "POP research · SunBar Sunset & Sounds HYPER flyer",
    researchNotes:
      "Editor flyer + naturacabana.com: Thu 8 Oct 2026 6–9 PM SunBar Guest DJ HYPER (@hyper.dj), special extended happy hour; weekly Thursday Sunset & Sounds series.",
    updatedAt: "2026-10-05T18:00:00.000Z",
  },
  {
    eventId: "disney-dream-taino-bay-2026-10-06",
    body: "First Disney Cruise Line call at Taino Bay — watch arrival and sail-away from Fortaleza / Malecón if you’re shore-side; the pier village stays cruise-passenger only, so don’t plan a public day pass.",
    localized: {
      es: "Primera escala de Disney Cruise Line en Taíno Bay — mira la llegada y la zarpa desde Fortaleza / Malecón si estás en tierra; el pueblo del muelle sigue solo para pasajeros de crucero, no planifiques pase de día público.",
      fr: "Première escale Disney Cruise Line à Taino Bay — regardez l’arrivée et le départ depuis Fortaleza / Malecón si vous êtes à terre ; le village du quai reste réservé aux passagers, ne comptez pas sur un day pass public.",
    },
    priceFeel: "free",
    priceNote:
      "Free to watch from Fortaleza/Malecón — pier village cruise passengers only",
    priceNoteLocalized: {
      es: "Gratis desde Fortaleza/Malecón — pueblo del muelle solo pasajeros de crucero",
      fr: "Gratuit depuis Fortaleza/Malecón — village du quai réservé aux passagers",
    },
    attribution: "POP research · Puerto Plata Travel Disney Dream flyer + MITUR Oct 2026 slate",
    researchNotes:
      "Editor Puerto Plata Travel flyer: La magia llega por mar / primera visita Disney Dream 6 oct 2026 Taíno Bay; cruise.ts datedCall 7:45–17:15; post confirms first Disney Cruise Line visit tomorrow.",
    updatedAt: "2026-10-05T19:00:00.000Z",
  },
  {
    eventId: "voyvoy-soft-reopening-sunset-2026-10-09",
    body: "First night back on the bay after the pause — Sunset Session with Luis De La Cruz from 5 PM, no cover; come for golden-hour drinks, not the late Saturday dance push.",
    localized: {
      es: "Primera noche de vuelta frente a la bahía tras la pausa — Sunset Session con Luis De La Cruz desde las 5 PM, sin cover; ven por tragos a la hora dorada, no por el baile tarde del sábado.",
      fr: "Première soirée de retour face à la baie après la pause — Sunset Session avec Luis De La Cruz dès 17 h, sans cover ; venez pour les verres à l’heure dorée, pas la danse tardive du samedi.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — spend is drinks/dinner; bayfront prices",
    priceNoteLocalized: {
      es: "Sin cover — el gasto es tragos/cena; precios de bahía",
      fr: "Sans cover — le budget part en boissons/dîner ; tarifs baie",
    },
    attribution: "POP research · VOYVOY soft reopen Sunset Session flyer",
    researchNotes:
      "Editor flyers: Soft Reopening Sunset Session Fri 9 Oct 2026 5 PM Luis De La Cruz; no cover; venue reopensOn 2026-10-09 after closed until 2026-10-08.",
    updatedAt: "2026-10-05T20:00:00.000Z",
  },
  {
    eventId: "voyvoy-soft-reopening-saturday-2026-10-10",
    body: "First Saturday Session back — Fabrizio Paolucci, Andrew Encarnación, and Zeoxx from 9 PM with no cover; expect the louder dance crowd, not a quiet dinner table.",
    localized: {
      es: "Primer Saturday Session de vuelta — Fabrizio Paolucci, Andrew Encarnación y Zeoxx desde las 9 PM sin cover; espera el público de baile más fuerte, no una mesa de cena tranquila.",
      fr: "Premier Saturday Session de retour — Fabrizio Paolucci, Andrew Encarnación et Zeoxx dès 21 h sans cover ; attendez-vous à la foule dance plus forte, pas une table de dîner calme.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — spend is drinks; bayfront prices until 3 AM",
    priceNoteLocalized: {
      es: "Sin cover — el gasto es en tragos; precios de bahía hasta las 3 AM",
      fr: "Sans cover — le budget part en boissons ; tarifs baie jusqu’à 3 h",
    },
    attribution: "POP research · VOYVOY soft reopen Saturday Session flyer",
    researchNotes:
      "Editor flyer: Soft Reopening Saturday Session Sat 10 Oct 2026 9 PM Fabrizio Paolucci, Andrew Encarnación, Zeoxx; no cover.",
    updatedAt: "2026-10-05T22:00:00.000Z",
  },
  {
    eventId: "voyvoy-soft-reopening-sunday-2026-10-11",
    body: "Sunday soft-reopen close-out with Luis De La Cruz from 5 PM, no cover — afternoon bay session before the week resumes; lighter than Saturday’s 9 PM dance start.",
    localized: {
      es: "Cierre del soft reopen del domingo con Luis De La Cruz desde las 5 PM, sin cover — sesión de tarde frente a la bahía antes de que vuelva la semana; más ligera que el sábado a las 9 PM.",
      fr: "Clôture soft reopen du dimanche avec Luis De La Cruz dès 17 h, sans cover — session d’après-midi face à la baie avant la reprise de la semaine ; plus légère que le samedi à 21 h.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — spend is drinks/dinner; bayfront prices",
    priceNoteLocalized: {
      es: "Sin cover — el gasto es tragos/cena; precios de bahía",
      fr: "Sans cover — le budget part en boissons/dîner ; tarifs baie",
    },
    attribution: "POP research · VOYVOY soft reopen Sunday Session flyer",
    researchNotes:
      "Editor flyer: Soft Reopening Sunday Session Sun 11 Oct 2026 5 PM Luis De La Cruz; no cover.",
    updatedAt: "2026-10-05T21:00:00.000Z",
  },
  {
    eventId: "voyvoy-dominican-night-flow-dance-2026-10-27",
    body: "Flow Dance takes over VOYVOY on a Tuesday — merengue/bachata social energy on the bay, earlier than Saturday Session; confirm whether there’s a cover before you promise free entry.",
    localized: {
      es: "Flow Dance se toma VOYVOY un martes — energía social merengue/bachata frente a la bahía, más temprano que Saturday Session; confirma si hay cover antes de prometer entrada gratis.",
      fr: "Flow Dance prend VOYVOY un mardi — énergie sociale merengue/bachata face à la baie, plus tôt que Saturday Session ; confirmez s’il y a un cover avant de promettre l’entrée gratuite.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @voyvoybar / +1 809-571-0805",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @voyvoybar / +1 809-571-0805",
      fr: "Cover absent de l’affiche — confirmez @voyvoybar / +1 809-571-0805",
    },
    attribution: "POP research · VOYVOY Dominican Night Flow Dance flyer",
    researchNotes:
      "Editor flyer: Dominican Night At Voy Voy hosted by Flow Dance Tue Oct 27 7:00 PM; no cover printed. Superseded as weekly by voyvoy-dominican-night-flow-dance-weekly (8 PM flyer).",
    updatedAt: "2026-10-05T23:00:00.000Z",
  },
  {
    eventId: "voyvoy-dominican-night-flow-dance-weekly",
    seriesKey: "voyvoy-cabarete:weekly:2",
    body: "Every Tuesday 8 PM Flow Dance Dominican Night on VOYVOY’s bay — merengue/bachata social energy earlier than Saturday Session; confirm cover before you call it free, and don’t mix it with Serenade’s Monday Dominican buffet at Villa Taina.",
    localized: {
      es: "Todos los martes a las 8 PM Dominican Night de Flow Dance en la bahía de VOYVOY — energía social merengue/bachata más temprano que Saturday Session; confirma cover antes de decir que es gratis, y no lo mezcles con el buffet dominicano del lunes de Serenade en Villa Taina.",
      fr: "Tous les mardis à 20 h Dominican Night Flow Dance sur la baie du VOYVOY — énergie sociale merengue/bachata plus tôt que Saturday Session ; confirmez le cover avant de dire que c’est gratuit, et ne confondez pas avec le buffet dominicain du lundi Serenade à Villa Taina.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @voyvoybar / +1 809-571-0805",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @voyvoybar / +1 809-571-0805",
      fr: "Cover absent de l’affiche — confirmez @voyvoybar / +1 809-571-0805",
    },
    attribution: "POP research · VOYVOY Dominican Night Flow Dance weekly flyer",
    researchNotes:
      "Editor flyer update — EVERY TUESDAY 8:00 PM At VoyVoy hosted by Flow Dance; Cabarete Beach; replaces dated 27 Oct 7 PM one-off as the ongoing series.",
    updatedAt: "2026-10-29T13:00:00.000Z",
  },
  {
    eventId: "voyvoy-halloween-session-2026-10-31",
    body: "Costume Saturday on the bay with Jordy Sánchez, Yorjan, Ale Álvarez, and Eduardo Peña until 3 AM — treat it as the Halloween edition of Saturday Session, and confirm cover before you call it free.",
    localized: {
      es: "Sábado de disfraces frente a la bahía con Jordy Sánchez, Yorjan, Ale Álvarez y Eduardo Peña hasta las 3 AM — tómalo como la edición Halloween de Saturday Session y confirma cover antes de decir que es gratis.",
      fr: "Samedi costumes face à la baie avec Jordy Sánchez, Yorjan, Ale Álvarez et Eduardo Peña jusqu’à 3 h — voyez-le comme l’édition Halloween de Saturday Session et confirmez le cover avant de dire que c’est gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @voyvoybar / +1 809-571-0805",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @voyvoybar / +1 809-571-0805",
      fr: "Cover absent de l’affiche — confirmez @voyvoybar / +1 809-571-0805",
    },
    attribution: "POP research · VOYVOY Halloween Session flyer",
    researchNotes:
      "Editor flyer: Halloween Session at Voyvoy Oct 31 9 PM–3 AM; Jordy Sánchez, Yorjan, Ale Álvarez, Eduardo Peña; no cover printed. Generic weekly Saturday Session seed removed.",
    updatedAt: "2026-10-05T23:30:00.000Z",
  },
  {
    eventId: "natura-cabana-jazz-ensemble-2026-10-03",
    body: "Sosua Jazz Collective on Natura’s Saturday 7–9:30 PM live slot — book a table like the flyer; dinner-show pace at the boutique restaurant, not a late Cabarete disco run.",
    localized: {
      es: "Sosua Jazz Collective en el slot de sábado 7–9:30 PM de Natura — reserva mesa como dice el flyer; ritmo cena-show en el restaurante boutique, no disco tarde hacia Cabarete.",
      fr: "Sosua Jazz Collective sur le créneau live du samedi 19 h–21 h 30 à Natura — réservez une table comme sur l’affiche ; rythme dîner-show au restaurant boutique, pas une disco tardive vers Cabarete.",
    },
    priceFeel: "moderate",
    priceNote: "No cover listed — budget dinner/drinks; book +1 849-214-7010",
    priceNoteLocalized: {
      es: "Sin cover publicado — presupuesta cena/tragos; reserva +1 849-214-7010",
      fr: "Pas de cover publié — budget dîner/boissons ; réservez +1 849-214-7010",
    },
    attribution:
      "POP research · Natura Live Jazz Ensemble flyer + @sosuajazzcollective",
    researchNotes:
      "Editor flyer Sat 3 Oct 2026 7–9:30 PM Live Jazz Ensemble at Natura; performers are Sosua Jazz Collective (Instagram https://www.instagram.com/sosuajazzcollective/); naturacabana.com Saturday live music series at Paseo del Sol 5 Cabarete.",
    updatedAt: "2026-10-01T15:30:00.000Z",
  },
  {
    eventId: "kaovanny-natura-cabana-2026-09-26",
    body: "Named Afro Soul set on the Saturday live-music slot — book a table like the flyer says; this is dinner-show pacing at Natura, not a late disco run into Cabarete.",
    localized: {
      es: "Set de Afro Soul con nombre en el slot de sábado — reserva mesa como dice el flyer; es ritmo cena-show en Natura, no disco tarde hacia Cabarete.",
      fr: "Set Afro Soul affiché sur le créneau live du samedi — réservez une table comme sur l’affiche ; rythme dîner-show à Natura, pas une disco tardive vers Cabarete.",
    },
    priceFeel: "moderate",
    priceNote: "No cover listed — budget dinner/drinks; +1 849-214-7010",
    priceNoteLocalized: {
      es: "Sin cover publicado — presupuesta cena/tragos; +1 849-214-7010",
      fr: "Pas de cover publié — budget dîner/boissons ; +1 849-214-7010",
    },
    attribution: "POP research · Natura Saturday live flyer (Kaovanny)",
    researchNotes:
      "Editor flyer Sat 26 Sep 2026 7–9:30 PM live music Kaovanny Afro Soul, book your table; Natura Cabana beach restaurant.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "serenade-dominican-night-villa-taina-weekly",
    seriesKey: "hotel-villa-taina:weekly:1",
    body: "Monday buffet on Cabarete sand — RD$952 is the adult buffet line, not drinks, and kids half under 12; taxes/service still hit the check.",
    localized: {
      es: "Buffet de lunes sobre la arena de Cabarete — RD$952 es la línea adulto del buffet, no tragos, y menores mitad bajo 12; impuestos/servicio siguen en la cuenta.",
      fr: "Buffet du lundi sur le sable de Cabarete — RD$952 c’est la ligne adulte buffet, pas les verres, et enfants moitié prix sous 12 ans ; taxes/service s’ajoutent.",
    },
    priceFeel: "moderate",
    priceNote: "Adults RD$952 buffet; kids under 12 half; +1 809-571-0722",
    priceNoteLocalized: {
      es: "Adultos RD$952 buffet; menores mitad; +1 809-571-0722",
      fr: "Adultes RD$952 buffet ; enfants moitié prix ; +1 809-571-0722",
    },
    attribution: "POP research · Serenade Dominican Night flyer + Villa Taina story",
    researchNotes:
      "Editor flyer Mon 7–9:30 PM all-you-can-eat Dominican buffet RD$952, kids under 12 half, taxes/service extra; Serenade x Villa Taina weekly board confirms Mon/Wed/Fri themed nights.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "serenade-mongolian-night-villa-taina-weekly",
    seriesKey: "hotel-villa-taina:weekly:3",
    body: "Wednesday all-you-can-grill Mongolian buffet at Serenade Beach Lounge with Josh Messer live — midweek counterpart to Monday Dominican and Friday BBQ; RD$906 adults, kids under 12 half price, taxes/service not included.",
    localized: {
      es: "Buffet mongol all-you-can-grill del miércoles en Serenade Beach Lounge con Josh Messer en vivo — contraparte de mitad de semana al dominicano del lunes y BBQ del viernes; RD$906 adultos, menores de 12 mitad de precio, impuestos/servicio no incluidos.",
      fr: "Buffet mongol all-you-can-grill du mercredi à Serenade Beach Lounge avec Josh Messer en live — pendant milieu de semaine du dominicain du lundi et BBQ du vendredi ; RD$906 adultes, moins de 12 ans moitié prix, taxes/service non inclus.",
    },
    priceFeel: "moderate",
    priceNote:
      "Adults RD$906; kids under 12 half price; taxes & service not included — +1 809-571-0722 / @hotelvillataina",
    priceNoteLocalized: {
      es: "Adultos RD$906; menores de 12 mitad de precio; impuestos y servicio no incluidos — +1 809-571-0722 / @hotelvillataina",
      fr: "Adultes RD$906 ; moins de 12 ans moitié prix ; taxes et service non inclus — +1 809-571-0722 / @hotelvillataina",
    },
    attribution: "POP research · Villa Taina Serenade Mongolian Grill flyer",
    researchNotes:
      "Editor flyers: Wed Mongolian Grill / All You Can Grill from 7 PM, live music Josh Messer, Beach Lounge & New Bossa; companion art RD$906/person, kids under 12 half price, taxes/service not included, special menu if skipping buffet.",
    updatedAt: "2026-09-30T12:00:00.000Z",
  },
  {
    eventId: "serenade-bbq-night-villa-taina-weekly",
    seriesKey: "hotel-villa-taina:weekly:5",
    body: "Friday BBQ buffet on the bay — end-of-week Serenade night before the late Aura disco crowd; reserve a sand table early in high season.",
    localized: {
      es: "Buffet BBQ de viernes en la bahía — noche Serenade de fin de semana antes de la multitud disco de Aura; reserva mesa en la arena temprano en temporada alta.",
      fr: "Buffet BBQ du vendredi sur la baie — soirée Serenade de fin de semaine avant la foule disco d’Aura ; réservez une table sur le sable tôt en haute saison.",
    },
    priceFeel: "varies",
    priceNote: "Buffet price not on story art — +1 809-571-0722 / @hotelvillataina",
    priceNoteLocalized: {
      es: "Precio del buffet no está en el arte — +1 809-571-0722 / @hotelvillataina",
      fr: "Tarif buffet absent de l’affiche — +1 809-571-0722 / @hotelvillataina",
    },
    attribution: "POP research · Villa Taina Serenade weekly story",
    researchNotes:
      "Editor story Fri BBQ Night 7–9:30 PM Serenade on sand, Hotel Villa Taina Calle Principal 1.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "luna-lounge-jueves-karaoke-weekly",
    seriesKey: "luna-lounge-lcb:weekly:4",
    body: "Thursday karaoke behind Plaza Amapola — earlier-week sing-along with DJ Koky, not the late Noche de Éxitos bill; confirm cover on @lunaloungelcb.",
    localized: {
      es: "Karaoke de jueves detrás de Plaza Amapola — sing-along más temprano en la semana con DJ Koky, no la cartelera tardía de Noche de Éxitos; confirma cover en @lunaloungelcb.",
      fr: "Karaoké du jeudi derrière Plaza Amapola — sing-along plus tôt dans la semaine avec DJ Koky, pas la soirée tardive Noche de Éxitos ; confirmez le cover sur @lunaloungelcb.",
    },
    priceFeel: "varies",
    priceNote: "Cover/time not on flyer — @lunaloungelcb",
    priceNoteLocalized: {
      es: "Cover/hora no en el flyer — @lunaloungelcb",
      fr: "Cover/heure absents de l’affiche — @lunaloungelcb",
    },
    attribution: "POP research · Luna Disco Bar Jueves de Karaoke flyer",
    researchNotes:
      "Editor flyer Jueves de Karaoke, Luis Ginebra #42 behind Plaza Amapola, DJ Koky; Luna Disco Bar branding.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "hard-rock-rising-final-local-2026-09-23",
    body: "Audience-vote local final at 8 PM — Allison vs Tierra Fertil on the Rising stage, not karaoke Wednesday; WhatsApp the door before you treat it as a free hang.",
    localized: {
      es: "Final local con voto del público a las 8 PM — Allison vs Tierra Fertil en el escenario Rising, no el karaoke de miércoles; confirma cover por WhatsApp antes de tratarlo como plan gratis.",
      fr: "Finale locale au vote du public à 20 h — Allison vs Tierra Fertil sur la scène Rising, pas le karaoké du mercredi ; confirmez le cover WhatsApp avant de le traiter comme une soirée gratuite.",
    },
    priceFeel: "moderate",
    priceNote:
      "Ticket/cover not on flyer — WhatsApp +1 849-505-7778; budget Hard Rock food and drinks either way",
    priceNoteLocalized: {
      es: "Boleto/cover no en el flyer — WhatsApp +1 849-505-7778; presupuesta comida y tragos Hard Rock de todos modos",
      fr: "Billet/cover absent du flyer — WhatsApp +1 849-505-7778 ; budget nourriture et boissons Hard Rock dans tous les cas",
    },
    attribution: "POP research · Hard Rock Rising × Coca-Cola final flyer",
    researchNotes:
      "Editor-supplied flyer + IG caption @hardrockcafepuertoplata — Wed 23 Sep 2026 from 8 PM local final Allison vs Tierra Fertil, Hard Rock Rising Global Live Music Challenge powered by Coca-Cola. No price on art.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "ojo-equinoccio-neon-party-2026-09-25",
    body: "Billed neon night with DJ OPG on Cabarete Bay — sharper than the usual weekend Ojo set; reserve early and confirm start time on the club lines.",
    localized: {
      es: "Noche neón con DJ OPG en bahía Cabarete — más marcada que el set de fin de semana habitual de Ojo; reserva temprano y confirma la hora en las líneas del club.",
      fr: "Soirée néon avec DJ OPG sur la baie de Cabarete — plus marquée que le set week-end habituel d'Ojo ; réservez tôt et confirmez l'heure sur les lignes du club.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover/start time not on flyer — reserve +1 829-745-8811 / +1 829-745-8812",
    priceNoteLocalized: {
      es: "Cover/hora no en el flyer — reserva +1 829-745-8811 / +1 829-745-8812",
      fr: "Cover/heure absents de l'affiche — réservez +1 829-745-8811 / +1 829-745-8812",
    },
    attribution: "POP research · Ojo Club UNC Equinoccio flyer",
    researchNotes:
      "Editor-supplied flyer + IG caption @ojoclubcabarete — Fri 25 Sep 2026 Equinoccio See You in the Future Neon Party, DJ OPG, Ron Barceló RD, Playa Cabarete. Reservations 829-745-8811 / 829-745-8812. No start time or cover on art.",
    updatedAt: "2026-09-22T12:00:00.000Z",
  },
  {
    eventId: "sosua-food-market-dj-one-d-2026-09-25",
    body: "Friday 6 PM DJ set in Sosúa's newer central food court — plates under the green arch at Anacaona & Pablo Neruda, not a Pedro Clisante disco; confirm cover on @sosuafoodmarket before you treat it as free.",
    localized: {
      es: "Set de DJ el viernes a las 6 PM en el food court nuevo del centro de Sosúa — platos bajo el arco verde en Anacaona y Pablo Neruda, no un disco de Pedro Clisante; confirma cover en @sosuafoodmarket antes de tratarlo como gratis.",
      fr: "Set DJ vendredi 18 h dans le nouveau food court du centre de Sosúa — assiettes sous l’arche verte à Anacaona & Pablo Neruda, pas une disco Pedro Clisante ; confirmez le cover sur @sosuafoodmarket avant d’y aller comme gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — @sosuafoodmarket",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — @sosuafoodmarket",
      fr: "Cover absent de l’affiche — @sosuafoodmarket",
    },
    attribution: "POP research · Sosúa Food Market · @sosuafoodmarket",
    researchNotes:
      "Editor flyer + IG caption — Fri 25 Sep 2026 from 6 PM Live Session DJ ONE D (@one.d12) at Sosúa Food Market; Calle Anacaona & Pablo Neruda; venue opens 4 PM–12 AM; no cover on art.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "sosua-food-market-dj-henry-2026-10-02",
    body: "Friday 6 PM DJ Henry set in Sosúa's central food court — same Anacaona & Pablo Neruda patio as the ONE D night, not a Pedro Clisante disco; confirm cover on @sosuafoodmarket before you treat it as free.",
    localized: {
      es: "Set de DJ Henry el viernes a las 6 PM en el food court del centro de Sosúa — mismo patio Anacaona y Pablo Neruda que la noche de ONE D, no un disco de Pedro Clisante; confirma cover en @sosuafoodmarket antes de tratarlo como gratis.",
      fr: "Set DJ Henry vendredi 18 h dans le food court du centre de Sosúa — même patio Anacaona & Pablo Neruda que la soirée ONE D, pas une disco Pedro Clisante ; confirmez le cover sur @sosuafoodmarket avant d’y aller comme gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — @sosuafoodmarket",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — @sosuafoodmarket",
      fr: "Cover absent de l’affiche — @sosuafoodmarket",
    },
    attribution: "POP research · Sosúa Food Market · @sosuafoodmarket",
    researchNotes:
      "Editor flyer + IG/Threads caption — Fri 2 Oct 2026 from 6 PM Live Session DJ Henry (@djhenryjimenez) at Sosúa Food Market; Calle Anacaona & Pablo Neruda; no cover on art.",
    updatedAt: "2026-09-30T12:00:00.000Z",
  },
  {
    eventId: "natura-market-2026-10-04",
    body: "First-Sunday monthly market on the Natura Cabana grounds in Cabarete — artisans, crafts, and food by the sea with Samu Ricci live/DJ this October, not the Encuentro sand MOTO special; free entry and leash-friendly dogs, pay stall-by-stall.",
    localized: {
      es: "Mercado mensual del primer domingo en Natura Cabana, Cabarete — artesanos, crafts y comida junto al mar con Samu Ricci en vivo/DJ este octubre, no la edición MOTO en la arena de Encuentro; entrada gratis y perros con correa, pagas puesto por puesto.",
      fr: "Marché mensuel du premier dimanche à Natura Cabana, Cabarete — artisans, crafts et nourriture au bord de mer avec Samu Ricci live/DJ en octobre, pas l’édition MOTO sur le sable d’Encuentro ; entrée gratuite et chiens en laisse, payez stand par stand.",
    },
    priceFeel: "free",
    priceNote:
      "Free entry — pay stall-by-stall for goods and food; Natura Cabana +1 849-214-7010",
    priceNoteLocalized: {
      es: "Entrada gratis — pagas puesto por puesto comida y productos; Natura Cabana +1 849-214-7010",
      fr: "Entrée gratuite — vous payez stand par stand nourriture et produits ; Natura Cabana +1 849-214-7010",
    },
    attribution: "POP research · Natura Market flyer + naturacabana.com listing",
    researchNotes:
      "Official listing: Natura Market in Cabarete – Natura Cabana, Oct 4 10:30 AM–3:00 PM, Paseo del Sol 5 Cabarete; every first Sunday monthly at the boutique hotel. Editor flyer adds Samu Ricci live/DJ, free entry, dogs on leash. Seeded as dated Oct 2026 first-Sunday (no monthly recurrence type).",
    updatedAt: "2026-09-30T12:00:00.000Z",
  },
  {
    eventId: "licor-lab-car-show-2026-10-10",
    body: "Saturday afternoon car + Harley hang at Plaza Juan Brugal on Carretera Luperón — Licor Lab 2.0 with POP Sport / Cars Fans POP, not a Playa Dorada strip stop; free to stroll, pay food and drinks.",
    localized: {
      es: "Tarde de sábado de autos y Harley en Plaza Juan Brugal en Carretera Luperón — Licor Lab 2.0 con POP Sport / Cars Fans POP, no un stop de la franja a Playa Dorada; entrada libre, pagas comida y tragos.",
      fr: "Après-midi samedi autos + Harley à Plaza Juan Brugal sur Carretera Luperón — Licor Lab 2.0 avec POP Sport / Cars Fans POP, pas un stop vers Playa Dorada ; entrée libre, payez nourriture et boissons.",
    },
    priceFeel: "free",
    priceNote: "Free plaza hang — pay food & drinks; @licor_lab / @cars_fans_pop",
    priceNoteLocalized: {
      es: "Plaza libre — pagas comida y tragos; @licor_lab / @cars_fans_pop",
      fr: "Plaza libre — payez nourriture et boissons ; @licor_lab / @cars_fans_pop",
    },
    attribution: "POP research · @cars_fans_pop · Licor Lab Car Show flyer",
    researchNotes:
      "Editor flyer + IG @cars_fans_pop: Sat 10 Oct 2026 from 3 PM Plaza Juan Brugal, Carretera Luperón frente Depósitos Ferreteros; exhibición de autos, Harley, food & drinks; collab POP Sport Classic Cars Club, Licor Lab, POP Bikers RD.",
    updatedAt: "2026-09-30T12:00:00.000Z",
  },
  {
    eventId: "nueve-bingo-friday",
    seriesKey: "nueve-puerto-plata:weekly:5",
    body: "Friday musical bingo at Nueve on Luis Ginebra #45 — Latin-song cartones and prizes from the Semana Nueve board, earlier and quieter than Sábados Bailables; confirm start and card fee on @nueve_rd.",
    localized: {
      es: "Bingo musical de viernes en Nueve en Luis Ginebra #45 — cartones de canciones latinas y premios del board Semana Nueve, más temprano y tranquilo que Sábados Bailables; confirma hora y cartón en @nueve_rd.",
      fr: "Bingo musical du vendredi à Nueve au 45 Luis Ginebra — cartons de chansons latines et prix du board Semana Nueve, plus tôt et plus calme que Sábados Bailables ; confirmez l’heure et le carton sur @nueve_rd.",
    },
    priceFeel: "varies",
    priceNote: "Start time / card fee not on Semana flyer — @nueve_rd",
    priceNoteLocalized: {
      es: "Hora / cartón no están en el flyer Semana — @nueve_rd",
      fr: "Heure / carton absents du flyer Semaine — @nueve_rd",
    },
    attribution: "POP research · @nueve_rd Semana Nueve flyer",
    researchNotes:
      "Editor Semana Nueve board: Viernes De Bingo a ganar premios; musical bingo cartones photo. Weekly Fri at nueve-puerto-plata; no start time on art.",
    updatedAt: "2026-09-30T12:00:00.000Z",
  },
  {
    eventId: "sosua-food-market-daily",
    seriesKey: "sosua-food-market:daily",
    body: "Central Sosúa food-court hang from 4 PM — multi-vendor plates, turf patio, and a kids playground on site, not the Pedro Clisante bar crawl or the beach vendor strip. Free to stroll; pay per stall; DJ nights are separate when billed.",
    localized: {
      es: "Food court del centro de Sosúa desde las 4 PM — puestos varios, patio de césped y playground para niños en el mismo sitio, no el bar-hop de Pedro Clisante ni la franja de vendedores de la playa. Entrada libre; pagas en cada puesto; las noches de DJ son aparte cuando hay cartel.",
      fr: "Food court du centre de Sosúa dès 16 h — stands, patio gazon et aire de jeux enfants sur place, pas le bar-hop Pedro Clisante ni la bande vendeurs plage. Entrée libre ; payez aux stands ; les soirs DJ sont à part quand annoncés.",
    },
    priceFeel: "moderate",
    priceNote:
      "Free admission — pay per stall; billed DJ nights may add cover (@sosuafoodmarket)",
    priceNoteLocalized: {
      es: "Entrada libre — pagas en cada puesto; las noches de DJ con cartel pueden tener cover (@sosuafoodmarket)",
      fr: "Entrée libre — payez aux stands ; les soirs DJ annoncés peuvent avoir un cover (@sosuafoodmarket)",
    },
    attribution: "POP research · Sosúa Food Market · @sosuafoodmarket",
    researchNotes:
      "Editor: daily open-air food court with playground; hours 4 PM–12 AM; IG @sosuafoodmarket. Patio scene photo supplied for daily listing; DJ ONE D Sep 25 remains a separate billed night.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-karaoke-wednesday",
    seriesKey: "ocean-world:weekly:3",
    body: "Cofresí terrace karaoke every Wednesday from 8 PM — cash prizes when billed, not the dolphin park ticket line; call +1 809-291-2400 or @oceanworldterrace before you treat it like a free open mic.",
    localized: {
      es: "Karaoke en la terraza de Cofresí todos los miércoles desde las 8 PM — premios en efectivo cuando hay cartel, no la fila de delfines; llama al +1 809-291-2400 o @oceanworldterrace antes de tratarlo como open mic gratis.",
      fr: "Karaoké sur la terrasse de Cofresí tous les mercredis dès 20 h — prix cash quand annoncé, pas la file des dauphins ; appelez le +1 809-291-2400 ou @oceanworldterrace avant d’y aller comme un open mic gratuit.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on flyer — confirm @oceanworldterrace / +1 809-291-2400",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @oceanworldterrace / +1 809-291-2400",
      fr: "Cover absent de l’affiche — confirmez @oceanworldterrace / +1 809-291-2400",
    },
    attribution: "POP research · Terraza Ocean World · @oceanworldterrace",
    researchNotes:
      "Editor flyer + IG caption — weekly Miércoles de Karaoke from 8 PM, cash prizes; Calle Principal #3 Cofresí; venue slug ocean-world; info 809-291-2400.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "la-lola-dj-one-d-feriado-2026-09-24",
    body: "Mercedes feriado Thursday on the Malecón — DJ ONE D and free shots at La Lola’s patio, not a Cabarete beach club night; confirm start time on @lalolabeachclub / +1 849-517-5705.",
    localized: {
      es: "Jueves feriado de Mercedes en el Malecón — DJ ONE D y shots gratis en el patio de La Lola, no una noche de beach club en Cabarete; confirma hora en @lalolabeachclub / +1 849-517-5705.",
      fr: "Jeudi férié Mercedes sur le Malecón — DJ ONE D et shots gratuits sur le patio de La Lola, pas une soirée beach club à Cabarete ; confirmez l’heure sur @lalolabeachclub / +1 849-517-5705.",
    },
    priceFeel: "varies",
    priceNote:
      "Free shots billed; cover/start time not on flyer — @lalolabeachclub / +1 849-517-5705",
    priceNoteLocalized: {
      es: "Shots gratis anunciados; cover/hora no en el flyer — @lalolabeachclub / +1 849-517-5705",
      fr: "Shots gratuits annoncés ; cover/heure absents de l’affiche — @lalolabeachclub / +1 849-517-5705",
    },
    attribution: "POP research · La Lola Beach Club · @lalolabeachclub",
    researchNotes:
      "Editor flyer + IG caption — Thu 24 Sep 2026 Día de las Mercedes feriado, DJ ONE D, shots gratis, el weekend arranca el jueves; Malecón Puerto Plata; no start time/cover on art.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "aura-halloween-party-2026-10-31",
    body: "Rooftop Nightmare Lineup — Blacky at 8, Melvin at 9, Christoo at 10:30 — with a RD$20k best-dress prize and RD$1,000 cover; sharper than Aura’s Wednesday margarita floor, and not Natura’s dinner costume night the same Saturday.",
    localized: {
      es: "Nightmare Lineup en el rooftop — Blacky a las 8, Melvin a las 9, Christoo a las 10:30 — con premio best dress RD$20k y cover RD$1,000; más marcada que el piso de margaritas de miércoles en Aura, y no la cena de disfraces de Natura el mismo sábado.",
      fr: "Nightmare Lineup sur le rooftop — Blacky à 20 h, Melvin à 21 h, Christoo à 22 h 30 — avec prix best dress RD$20k et cover RD$1,000 ; plus marquée que le floor margaritas du mercredi à Aura, et pas le dîner costumes de Natura le même samedi.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover RD$1,000 · best dress costume prize RD$20,000 — tables @auracabarete / +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover RD$1,000 · premio best dress costume RD$20,000 — mesas @auracabarete / +1 829-787-0140",
      fr: "Cover RD$1,000 · prix best dress costume RD$20 000 — tables @auracabarete / +1 829-787-0140",
    },
    attribution: "POP research · Aura Beach Club Halloween Nightmare Lineup · @auracabarete",
    researchNotes:
      "Editor flyer update — Sat 31 Oct 2026 rooftop The Nightmare Lineup; DJ Blacky 8 PM, DJ Melvin 9 PM, DJ Christoo 10:30 PM; cover RD$1,000; best dress prize RD$20,000; Corona/Red Bull art; Calle Principal Cabarete.",
    updatedAt: "2026-10-18T12:00:00.000Z",
  },
  {
    eventId: "la-lola-noche-de-nenas-blanco-2026-09-25",
    body: "White-dress Friday on the Malecón — open bar for women until 9:30 PM at La Lola, not a Cabarete club night; RSVP +1 849-517-5705 before you assume free entry.",
    localized: {
      es: "Viernes de blanco en el Malecón — open bar para las nenas hasta las 9:30 PM en La Lola, no una noche de club en Cabarete; RSVP +1 849-517-5705 antes de asumir entrada gratis.",
      fr: "Vendredi en blanc sur le Malecón — open bar pour les filles jusqu’à 21 h 30 à La Lola, pas une soirée club à Cabarete ; RSVP +1 849-517-5705 avant d’assumer l’entrée libre.",
    },
    priceFeel: "varies",
    priceNote:
      "Open bar for women until 9:30 PM — cover/RSVP +1 849-517-5705 / @lalolabeachclub",
    priceNoteLocalized: {
      es: "Open bar para las nenas hasta las 9:30 PM — cover/RSVP +1 849-517-5705 / @lalolabeachclub",
      fr: "Open bar pour les filles jusqu’à 21 h 30 — cover/RSVP +1 849-517-5705 / @lalolabeachclub",
    },
    attribution: "POP research · La Lola Beach Club · @lalolabeachclub",
    researchNotes:
      "Editor flyer + IG caption — Fri 25 Sep 2026 Todas de Blanco Noche de Nenas, open bar hasta 9:30 PM para las nenas, DJ en vivo, regalos, fotos, Corona; RSVP 849-517-5705.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "cigar-town-eddy-almonte-2026-09-26",
    body: "Saturday 8 PM cigar-lounge set downtown — Eddy Almonte on resonator at Cigar Town, not karaoke ladies night; confirm cover on @cigartownpop before you treat it as free.",
    localized: {
      es: "Set de lounge sábado a las 8 PM en el centro — Eddy Almonte con resonator en Cigar Town, no es karaoke ladies night; confirma cover en @cigartownpop antes de tratarlo como gratis.",
      fr: "Set lounge samedi 20 h en centre-ville — Eddy Almonte au resonator à Cigar Town, pas le karaoke ladies night ; confirmez le cover sur @cigartownpop avant d’y aller comme gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — @cigartownpop",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — @cigartownpop",
      fr: "Cover absent de l’affiche — @cigartownpop",
    },
    attribution: "POP research · Cigar Town Pop · Eddy Almonte (@eddyalmb)",
    researchNotes:
      "Editor flyer SÁBADO 26 SEP @ 8:00 PM CIGAR TOWN; bald resonator guitarist corrected to Eddy Almonte (@eddyalmb), matching prior Cigar Town Sessions listings.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "joaquin-sanchez-rancho-catalina-2026-09-27",
    body: "Sunday 2:30 PM ranch bohemia with Joaquín Sánchez — no cover like Maryem week; book a table if you want lunch with the set, not standing room only.",
    localized: {
      es: "Domingo 2:30 PM de bohemia en el rancho con Joaquín Sánchez — sin cover como la semana de Maryem; reserva mesa si quieres almorzar con el set, no solo de pie.",
      fr: "Dimanche 14 h 30 de bohème au ranch avec Joaquín Sánchez — pas de cover comme la semaine Maryem ; réservez une table pour déjeuner avec le set, pas juste debout.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — vous payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · Joaquín Sánchez flyer",
    researchNotes:
      "Editor flyer + IG caption — Sun 27 Sep 2026 2:30 PM Joaquín Sánchez El Rey de la Bohemia, no cover, El Cupey; romantic afternoon set.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "hard-rock-descubre-sosua-2026-09-26",
    body: "MITUR-backed Descubre Sosúa host day at Hard Rock — 9:30 registration into a sold-out 10–4 panels day on lodging regulation; don’t send walk-ups, and point afternoon guests at the separate trolley listing.",
    localized: {
      es: "Jornada Descubre Sosúa con MITUR en Hard Rock — registro 9:30 y paneles 10–4 agotados sobre hospedaje temporal; no mandes walk-ups, y para la tarde apunta al listado del trolley aparte.",
      fr: "Journée Descubre Sosúa soutenue par le MITUR au Hard Rock — inscription 9 h 30 puis panels 10–16 complets sur l’hébergement temporaire ; pas de walk-ups, et orientez l’après-midi vers la fiche trolley séparée.",
    },
    priceFeel: "varies",
    priceNote: "Sold out — @clubanfitrioneszonanorterd",
    priceNoteLocalized: {
      es: "Agotado — @clubanfitrioneszonanorterd",
      fr: "Complet — @clubanfitrioneszonanorterd",
    },
    attribution:
      "POP research · Club Anfitriones Zona Norte · @clubanfitrioneszonanorterd",
    researchNotes:
      "Editor schedule — Sat 26 Sep 2026 Hard Rock: 9:30 registro, 10:00–16:00 jornada educativa (hospedaje temporal, novedades, alianzas turismo sostenible); sold out; Sunday Waterfront closing separate.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "trolley-descubre-sosua-2026-09-26",
    body: "4–6 PM Descubre Sosúa MITUR loop for key points and renovation works — limited seats after the Hard Rock panels day; confirm @clubanfitrioneszonanorterd / @trolleycitytours before treating it as an open hop-on.",
    localized: {
      es: "Loop Descubre Sosúa 4–6 PM con MITUR por puntos clave y obras de renovación — cupos limitados después de los paneles en Hard Rock; confirma @clubanfitrioneszonanorterd / @trolleycitytours antes de tratarlo como hop-on abierto.",
      fr: "Boucle Descubre Sosúa 16–18 h avec le MITUR sur points clés et rénovations — places limitées après les panels Hard Rock ; confirmez @clubanfitrioneszonanorterd / @trolleycitytours avant d’y aller en hop-on libre.",
    },
    priceFeel: "varies",
    priceNote:
      "Limited seats — confirm @clubanfitrioneszonanorterd / @trolleycitytours / (809) 769-8732",
    priceNoteLocalized: {
      es: "Cupos limitados — confirma @clubanfitrioneszonanorterd / @trolleycitytours / (809) 769-8732",
      fr: "Places limitées — confirmez @clubanfitrioneszonanorterd / @trolleycitytours / (809) 769-8732",
    },
    attribution:
      "POP research · Club Anfitriones × TrolleyCity Tours · MITUR",
    researchNotes:
      "Editor schedule — Sat 26 Sep 2026 4–6 PM recorrido especial Sosúa with Trolley City Tours + MITUR: puntos clave y obras de renovación del municipio.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "waterfront-descubre-sosua-2026-09-27",
    body: "Sunday 11 AM Descubre Sosúa closing at Waterfront Playa Alicia — community networking on family tourism and Sosúa’s economy, not a Hard Rock encore; send people who missed Saturday’s sold-out panels here.",
    localized: {
      es: "Domingo 11 AM cierre Descubre Sosúa en Waterfront Playa Alicia — networking comunitario sobre turismo familiar y la economía de Sosúa, no es bis del Hard Rock; manda aquí a quien se perdió los paneles agotados del sábado.",
      fr: "Dimanche 11 h clôture Descubre Sosúa au Waterfront Playa Alicia — networking communautaire sur le tourisme familial et l’économie de Sosúa, pas un bis du Hard Rock ; envoyez ici ceux qui ont raté les panels complets du samedi.",
    },
    priceFeel: "varies",
    priceNote: "Confirm @clubanfitrioneszonanorterd",
    priceNoteLocalized: {
      es: "Confirma @clubanfitrioneszonanorterd",
      fr: "Confirmez @clubanfitrioneszonanorterd",
    },
    attribution:
      "POP research · Club Anfitriones Zona Norte · Waterfront Playa Alicia",
    researchNotes:
      "Editor schedule — Sun 27 Sep 2026 11:00 AM Encuentro Comunitario at Waterfront Playa Alicia Restaurant: ideas, networking libre, turismo familiar y desarrollo económico en Sosúa.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "eat-street-market-ocean-one-2026-09-27",
    body: "Sunday 4 PM Honey Company food-market afternoon at Ocean One — DJ Kinue plus a long stall list (empanadas, pizza, Filipino, cacao, ice cream); free to stroll, pay stall-by-stall, not a ticketed nightclub set.",
    localized: {
      es: "Domingo 4 PM de food market Honey Company en Ocean One — DJ Kinue más una lista larga de puestos (empanadas, pizza, filipino, cacao, helado); pasear es gratis, pagas puesto por puesto, no es set de discoteca con boleto.",
      fr: "Dimanche 16 h food market Honey Company à Ocean One — DJ Kinue plus une longue liste de stands (empanadas, pizza, philippin, cacao, glace) ; promenade libre, payez stand par stand, pas un set club billeté.",
    },
    priceFeel: "free",
    priceNote:
      "Free to stroll — pay stall-by-stall; @thehoneyco / +1 809-340-5994",
    priceNoteLocalized: {
      es: "Pasear es gratis — pagas puesto por puesto; @thehoneyco / +1 809-340-5994",
      fr: "Promenade gratuite — payez stand par stand ; @thehoneyco / +1 809-340-5994",
    },
    attribution: "POP research · The Honey Company · @thehoneyco",
    researchNotes:
      "Editor flyer + IG post Eat Street Vol. 4 — Sun 27 Sep 2026 4 PM Ocean One Calle Los Pinos #2; DJ Kinue; 12 vendor stations named on art; thehoneyco.com / 809-340-5994.",
    updatedAt: "2026-09-23T12:00:00.000Z",
  },
  {
    eventId: "aldo-sax-casa-caribe-2026-09-24",
    body: "Thursday 7 PM sax dinner downtown — Aldo Sax at yellow-door Casa Caribe on Luis Ginebra, not a Malecón beach set; book a table early and expect to pay for plates/cocktails rather than a clear cover.",
    localized: {
      es: "Jueves 7 PM de sax y cena en el centro — Aldo Sax en Casa Caribe de puerta amarilla en Luis Ginebra, no es set de playa del Malecón; reserva mesa temprano y espera pagar platos/cócteles más que un cover claro.",
      fr: "Jeudi 19 h sax et dîner en centre-ville — Aldo Sax chez Casa Caribe à porte jaune sur Luis Ginebra, pas un set plage du Malecón ; réservez tôt et prévoyez de payer assiettes/cocktails plutôt qu’un cover clair.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — typical plates/drinks RD$1,000–2,500; @casacaribepop / ReservaYa / +1 809-959-4087",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — platos/tragos típicos RD$1,000–2,500; @casacaribepop / ReservaYa / +1 809-959-4087",
      fr: "Cover absent de l’affiche — assiettes/verres typiques RD$1,000–2,500 ; @casacaribepop / ReservaYa / +1 809-959-4087",
    },
    attribution: "POP research · Casa Caribe · @casacaribepop · Aldo Sax flyer",
    researchNotes:
      "Editor flyer ESTE JUEVES | 7:00 P.M. Aldo Sax MÚSICA EN VIVO; venue Av. Luis Ginebra #52 next to Iglesia Bíblica Sinaí; ReservaYa / @casacaribepop / +1 809-959-4087; typical spend note RD$1,000–2,500.",
    updatedAt: "2026-09-24T12:00:00.000Z",
  },
  {
    eventId: "sovereign-sister-summit-2026-11-04",
    body: "Wednesday Nov 4 women’s wellness day at gated Project Paradise in Costa Azul — RD$2,500 GA with sound healing, pilates, and dance workshops; buy tickets before you send walk-ups, and confirm gate access.",
    localized: {
      es: "Miércoles 4 nov día de bienestar para mujeres en Project Paradise cerrado en Costa Azul — RD$2,500 GA con sound healing, pilates y talleres de danza; compra boletos antes de mandar walk-ups y confirma acceso al portón.",
      fr: "Mercredi 4 nov journée wellness femmes à Project Paradise sécurisé à Costa Azul — RD$2,500 GA avec sound healing, pilates et ateliers danse ; achetez les billets avant les walk-ups et confirmez l’accès au portail.",
    },
    priceFeel: "moderate",
    priceNote:
      "GA RD$2,500 — SovereignSisterSummit26.netlify.app / +1 809-710-5824",
    priceNoteLocalized: {
      es: "GA RD$2,500 — SovereignSisterSummit26.netlify.app / +1 809-710-5824",
      fr: "GA RD$2,500 — SovereignSisterSummit26.netlify.app / +1 809-710-5824",
    },
    attribution:
      "POP research · CG Wellness · @ninafrikadance · Sovereign Sister Summit site",
    researchNotes:
      "Editor IG @ninafrikadance + flyer + ticket site — Wed 4 Nov 2026 Project Paradise / Casa Azul Costa Azul Cabarete; GA RD$2,500; facilitators listed on SovereignSisterSummit26.netlify.app; CG Wellness +1 809-710-5824.",
    updatedAt: "2026-09-24T12:00:00.000Z",
  },
  {
    eventId: "meclao-house-friday-2026-09-25",
    body: "This week’s House Friday swaps DJ Choco for Junier Lockward on the same Luis Ginebra rooftop — still not the RETRO Saturday format, and cover isn’t posted; call 829-374-7028 for a table before you assume walk-in.",
    localized: {
      es: "El House Friday de esta semana cambia a DJ Choco por Junier Lockward en el mismo rooftop de Luis Ginebra — sigue sin ser el formato RETRO del sábado, y el cover no está publicado; llama al 829-374-7028 por mesa antes de asumir walk-in.",
      fr: "Le House Friday de cette semaine remplace DJ Choco par Junier Lockward sur le même rooftop Luis Ginebra — ce n’est toujours pas le format RETRO du samedi, et le cover n’est pas affiché ; appelez le 829-374-7028 pour une table avant d’assumer le walk-in.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not posted — reserve 829-374-7028; weekend rooftop spend typically DOP 500–1,000",
    priceNoteLocalized: {
      es: "Cover no publicado — reserva 829-374-7028; gasto típico de rooftop fin de semana DOP 500–1,000",
      fr: "Cover non publié — réservez 829-374-7028 ; budget rooftop week-end typique DOP 500–1 000",
    },
    attribution: "POP research · @meclaorooftop House Friday / Junier Lockward flyer",
    researchNotes:
      "Editor IG @meclaorooftop — House Friday, Vie 25 Sep, Junier Lockward (@jlockward), Mecla'o Rooftop Lounge, Luis Ginebra 49. Reservations 829-374-7028. No start time or cover on art. Distinct from House Friday 18 Sep (DJ Choco).",
    updatedAt: "2026-09-25T15:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-emil-roman-2026-09-26",
    body: "Saturday beats night with Emil Román on the Luis Ginebra rooftop — not Bandoleras Friday and not a free street set; RSVP (809) 781-8677 / @ambarloungepop before you treat it as walk-in after 5 PM.",
    localized: {
      es: "Noche de beats el sábado con Emil Román en el rooftop de Luis Ginebra — no es Bandoleras del viernes ni un set de calle gratis; RSVP (809) 781-8677 / @ambarloungepop antes de tratarlo como walk-in después de las 5 PM.",
      fr: "Soirée beats le samedi avec Emil Román sur le rooftop Luis Ginebra — pas Bandoleras du vendredi ni un set de rue gratuit ; RSVP (809) 781-8677 / @ambarloungepop avant de le traiter comme walk-in après 17 h.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — RSVP (809) 781-8677; budget downtown rooftop drinks",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP (809) 781-8677; presupuesta drinks de rooftop downtown",
      fr: "Cover absent de l’affiche — RSVP (809) 781-8677 ; budget boissons rooftop downtown",
    },
    attribution: "POP research · @ambarloungepop Emil Román flyer",
    researchNotes:
      "Editor flyer + IG @ambarloungepop — Emil Román / @djemilroman, Sábado 26, Ambar Lounge, Av Luis Ginebra 45 segundo y tercer nivel, RSVP (809) 781-8677. No cover or start time on art.",
    updatedAt: "2026-09-25T14:00:00.000Z",
  },
  {
    eventId: "finely-mirador-inauguracion-2026-09-25",
    body: "Cerro Mar kitchen debut with welcome drinks and tastings — pin Calle Esmeralda 53, not a Luis Ginebra rooftop crawl, and treat Lisbeth Naar / Café Meclao’ as restaurant live music, not a club door night.",
    localized: {
      es: "Debut de cocina en Cerro Mar con tragos de bienvenida y degustaciones — clava Calle Esmeralda 53, no un crawl de rooftops en Luis Ginebra, y trata a Lisbeth Naar / Café Meclao’ como música en vivo de restaurante, no una noche de puerta de club.",
      fr: "Début de cuisine à Cerro Mar avec verres de bienvenue et dégustations — épinglez Calle Esmeralda 53, pas un crawl de rooftops Luis Ginebra, et voyez Lisbeth Naar / Café Meclao’ comme live de restaurant, pas une nuit de porte de club.",
    },
    priceFeel: "moderate",
    priceNote:
      "Free entry per flyer — pay for food/drinks; confirm via @finelysaludable",
    priceNoteLocalized: {
      es: "Entrada gratis según el flyer — pagas comida/tragos; confirma por @finelysaludable",
      fr: "Entrée gratuite selon l’affiche — payez nourriture/boissons ; confirmez via @finelysaludable",
    },
    attribution: "POP research · @finelysaludable Gran Inauguración flyer",
    researchNotes:
      "Editor flyer + IG @finelysaludable — Gran Inauguración / nueva cocina profesional, Vie 25 Sep, El Mirador de Finely, Lisbeth Naar y Café Meclao', tragos de bienvenida, degustaciones, ofertas especiales. Address from directory: Calle Esmeralda 53, Urb. Cerro Mar. No phone on art.",
    updatedAt: "2026-09-25T16:00:00.000Z",
  },
  {
    eventId: "meclao-chris-plasencia-2026-09-26",
    body: "Saturday beats night with Chris Plasencia on the Luis Ginebra rooftop — not House Friday’s Lockward set and not Ambar next door; reserve 829-374-7028 before you assume a walk-in table.",
    localized: {
      es: "Noche de beats el sábado con Chris Plasencia en el rooftop de Luis Ginebra — no es el set de Lockward del House Friday ni Ambar al lado; reserva 829-374-7028 antes de asumir mesa walk-in.",
      fr: "Soirée beats le samedi avec Chris Plasencia sur le rooftop Luis Ginebra — pas le set Lockward du House Friday ni Ambar à côté ; réservez 829-374-7028 avant d’assumer une table walk-in.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not posted — reserve 829-374-7028; weekend rooftop spend typically DOP 500–1,000",
    priceNoteLocalized: {
      es: "Cover no publicado — reserva 829-374-7028; gasto típico de rooftop fin de semana DOP 500–1,000",
      fr: "Cover non publié — réservez 829-374-7028 ; budget rooftop week-end typique DOP 500–1 000",
    },
    attribution: "POP research · @meclaorooftop Chris Plasencia flyer",
    researchNotes:
      "Editor IG @meclaorooftop — Pa Que La Pases Bien / Chris Plasencia (@chrisplasencia_), Sab 26 Sep, Mecla'o Rooftop Lounge, Luis Ginebra 49. Reservations 829-374-7028. No start time or cover on art. Distinct from House Friday 25 Sep (Junier Lockward).",
    updatedAt: "2026-09-25T17:00:00.000Z",
  },
  {
    eventId: "la-lola-back-to-northside-2026-07-04",
    body: "North Side crew takeover on the Malecón from 6:00 PM — patio beach-club vibes at La Lola, not a Cabarete club night; RSVP (829) 874-0640 / TIX before you treat entry as free.",
    localized: {
      es: "Toma del crew North Side en el Malecón desde las 6:00 PM — vibes de patio beach-club en La Lola, no una noche de club en Cabarete; RSVP (829) 874-0640 / TIX antes de tratar la entrada como gratis.",
      fr: "Takeover du crew North Side sur le Malecón dès 18 h — vibes patio beach-club à La Lola, pas une soirée club à Cabarete ; RSVP (829) 874-0640 / TIX avant de traiter l’entrée comme gratuite.",
    },
    priceFeel: "moderate",
    priceNote:
      "Tickets via TIX — RSVP (829) 874-0640; cover not printed on flyer",
    priceNoteLocalized: {
      es: "Boletas por TIX — RSVP (829) 874-0640; cover no está en el flyer",
      fr: "Billets via TIX — RSVP (829) 874-0640 ; cover absent de l’affiche",
    },
    attribution: "POP research · North Side / La Lola Beach Club flyer",
    researchNotes:
      "Editor flyer — Back to Northside Vibes, Sábado 4 de Julio 6PM, Lalola Beach Club, RSVP (829) 874-0640, boletas en TIX. Sponsors Stoli / Brugal / Lifestyle Holidays / Red Bull. Distinct phone from venue desk +1 849-517-5705.",
    updatedAt: "2026-09-25T16:30:00.000Z",
  },
  {
    eventId: "feria-ganadera-el-cupey-2026",
    body: "Three-day El Cupey livestock fair — go for the Sunday auction/Paso Fino if you want the ranch climax, or Friday inauguration + Deury Luciano if you want the opening party; tap Guarda el programa for hour-by-hour, not the DJ flyer alone.",
    localized: {
      es: "Feria ganadera de tres días en El Cupey — ve el domingo a la subasta/Paso Fino si quieres el clímax ranchero, o el viernes inauguración + Deury Luciano si quieres la fiesta de apertura; usa Guarda el programa para el horario hora por hora, no solo el flyer del DJ.",
      fr: "Foire d’élevage de trois jours à El Cupey — dimanche pour la vente/Paso Fino si vous voulez le climax ranch, ou vendredi inauguration + Deury Luciano pour la fête d’ouverture ; utilisez Voir le programme pour l’horaire heure par heure, pas seulement le flyer DJ.",
    },
    priceFeel: "free",
    priceNote:
      "Free fairgrounds hang — pay food, bingo, raffle; confirm any paid contests on @agppc",
    priceNoteLocalized: {
      es: "Feria de acceso libre — pagas comida, bingo, rifa; confirma concursos de pago en @agppc",
      fr: "Accès libre à la foire — payez nourriture, bingo, tombola ; confirmez concours payants sur @agppc",
    },
    attribution: "POP research · A.G.P.P.C. · @agppc",
    researchNotes:
      "Editor AGPPC flyers — 18ª Feria Ganadera Ecoturística El Cupey 25–27 Sep 2026; official program Fri–Sun; DJ Flacome promo art; nights Deury Luciano / Lisandro Díaz + Banda Modelo / Pedrito Reynoso.",
    updatedAt: "2026-09-26T12:00:00.000Z",
  },
  {
    eventId: "templo-de-las-americas-daily",
    seriesKey: "templo-de-las-americas:daily",
    body: "Worth the Luperón / La Isabela drive if you want first-settlement history with a quiet garden church — not a same-block Centro walk like Fortaleza or the Amber Museum.",
    localized: {
      es: "Vale el viaje a Luperón / La Isabela si quieres historia del primer asentamiento con una iglesia-jardín tranquila — no es un paseo del Centro como la Fortaleza o el Museo del Ámbar.",
      fr: "Vaut le trajet Luperón / La Isabela si vous voulez l’histoire du premier peuplement avec une église-jardin calme — pas une balade du centre comme Fortaleza ou le musée de l’Ambre.",
    },
    priceFeel: "budget",
    priceNote:
      "~RD$120 historic-area gate fee reported — confirm hours/fee on site; GoDR lists the temple visit",
    priceNoteLocalized: {
      es: "~RD$120 de entrada a la zona histórica reportada — confirma horario/tarifa en sitio; GoDR lista la visita al templo",
      fr: "~RD$120 d’entrée zone historique signalée — confirmez horaires/tarif sur place ; GoDR liste la visite du temple",
    },
    attribution: "POP research · GoDominicanRepublic · PuertoPlataDR La Isabela",
    researchNotes:
      "GoDR templo-de-las-americas; Mapcarta 19.8882,-71.07656; park hours ~9–5; VisitDominican / Visitarepublica ~RD$120; temple commemorative church near archaeological park.",
    updatedAt: "2026-09-26T14:00:00.000Z",
  },
  {
    eventId: "nueve-sabados-bailables",
    seriesKey: "nueve-puerto-plata:weekly:6",
    body: "Saturday dance floor at Nueve on Luis Ginebra #45 — downtown Puerto Plata nightlife, not a Sosúa beach-bar crawl; confirm cover on @nueve_rd before you Uber.",
    localized: {
      es: "Pista de sábados en Nueve en Luis Ginebra #45 — nightlife del centro de Puerto Plata, no un crawl de beach bar en Sosúa; confirma cover en @nueve_rd antes del Uber.",
      fr: "Piste du samedi à Nueve au 45 Luis Ginebra — nightlife du centre de Puerto Plata, pas un crawl beach bar à Sosúa ; confirmez le cover sur @nueve_rd avant l’Uber.",
    },
    priceFeel: "varies",
    priceNote: "Cover/doors confirm @nueve_rd — not printed on the Sábados Bailables art",
    priceNoteLocalized: {
      es: "Cover/puertas confirma @nueve_rd — no está en el arte de Sábados Bailables",
      fr: "Cover/portes confirmez @nueve_rd — absent de l’art Sábados Bailables",
    },
    attribution: "POP research · @nueve_rd",
    researchNotes:
      "Editor IG assets — weekly Sábados Bailables at Nueve; venue @nueve_rd; Av. Luis Ginebra 45 (editor-confirmed). Hero bump nueve-sabados-bailables-v2.jpg (DJ deck).",
    updatedAt: "2026-11-28T20:00:00.000Z",
  },
  {
    eventId: "nueve-jueves-despecho",
    seriesKey: "nueve-puerto-plata:weekly:4",
    body: "Thursday heartbreak karaoke at Nueve on Luis Ginebra #45 — drinks, group chorus, and food before Bingo Friday and Sábados Bailables; confirm doors on @nueve_rd.",
    localized: {
      es: "Karaoke de despecho los jueves en Nueve en Luis Ginebra #45 — tragos, coro y comida antes del Bingo del viernes y los Sábados Bailables; confirma puertas en @nueve_rd.",
      fr: "Karaoké chagrin d’amour le jeudi à Nueve au 45 Luis Ginebra — verres, chœur et cuisine avant le Bingo du vendredi et les Sábados Bailables ; confirmez les portes sur @nueve_rd.",
    },
    priceFeel: "varies",
    priceNote: "Cover/doors confirm @nueve_rd — not printed on the Despecho art",
    priceNoteLocalized: {
      es: "Cover/puertas confirma @nueve_rd — no está en el arte de Despecho",
      fr: "Cover/portes confirmez @nueve_rd — absent de l’art Despecho",
    },
    attribution: "POP research · @nueve_rd",
    researchNotes:
      "Editor-supplied Noche de Despecho carousel still + venue IG copy (terapia/tragos/coro). Weekly Thu at nueve-puerto-plata; Av. Luis Ginebra 45.",
    updatedAt: "2026-11-28T20:00:00.000Z",
  },
  {
    eventId: "nueve-80s-90s-por-siempre-2026-10-24",
    body: "Theme-dress 80s/90s Saturday at Nueve on Luis Ginebra #45 with Los Disyoquey — DJ Yona and DJ Alex G on the decks; ignore the Oct 10 date on the theme flyer if it’s still in the art, and confirm doors on @nueve_rd / @thehost_rd.",
    localized: {
      es: "Sábado temático 80s/90s en Nueve en Luis Ginebra #45 con Los Disyoquey — DJ Yona y DJ Alex G en las decks; ignora el 10 oct en el flyer temático si sigue en el arte, y confirma puertas en @nueve_rd / @thehost_rd.",
      fr: "Samedi thème 80s/90s à Nueve au 45 Luis Ginebra avec Los Disyoquey — DJ Yona et DJ Alex G aux platines ; ignorez le 10 oct sur le flyer thème s’il est encore dans l’image, et confirmez les portes sur @nueve_rd / @thehost_rd.",
    },
    priceFeel: "varies",
    priceNote:
      "Dress 80s/90s — cover/doors confirm @nueve_rd / @thehost_rd",
    priceNoteLocalized: {
      es: "Tire 80s/90s — cover/puertas confirma @nueve_rd / @thehost_rd",
      fr: "Tenue 80s/90s — cover/portes confirmez @nueve_rd / @thehost_rd",
    },
    attribution: "POP research · @nueve_rd · @thehost_rd · Los Disyoquey flyer",
    researchNotes:
      "Rescheduled — Sat 24 Oct 2026 80s-90s POR SIEMPRE at Nueve; Los Disyoquey / DJ Yona / DJ Alex G flyer (24.10) is the DJ bill for this night, not a separate venue. Host IG @thehost_rd; dress code tire 80s/90s. Theme flyer art may still show 10 Oct — listing copy tells guests to ignore poster date.",
    updatedAt: "2026-10-24T03:00:00.000Z",
  },
  {
    eventId: "cheo-almonte-grand-prix-2026-09-25",
    body: "Free Friday live set in La Javilla — pin Grand Prix by Bomba on Manolo Tavares, not a Malecón tourist stage; flyer said gratis for Cheo Almonte.",
    localized: {
      es: "Set en vivo gratis el viernes en La Javilla — clava Grand Prix junto a Bomba en Manolo Tavares, no un escenario turístico del Malecón; el flyer decía gratis para Cheo Almonte.",
      fr: "Set live gratuit le vendredi à La Javilla — épinglez Grand Prix près de Bomba sur Manolo Tavares, pas une scène touristique du Malecón ; le flyer disait gratis pour Cheo Almonte.",
    },
    priceFeel: "free",
    priceNote: "No cover on flyer — confirm any extras @grandprixrd",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — confirma extras @grandprixrd",
      fr: "Pas de cover sur le flyer — confirmez extras @grandprixrd",
    },
    attribution: "POP research · @grandprixrd · @cheoalmonterd",
    researchNotes:
      "Editor flyer — Cheo Almonte Show en Vivo Gratis, Vie 25 Sep, Grand Prix Smart Shop La Javilla, Av Manolo Tavares Justo esq Presidente Caamaño #1.",
    updatedAt: "2026-09-26T17:00:00.000Z",
  },
  {
    eventId: "vibes-night-live-voramar-2026-10-02",
    body: "Named Friday with Deja New + Cool Rock Blues on the Voramar poolside — 18+, BBQ included in the vibe; treat it as a billed night, not the anonymous weekly Friday seed.",
    localized: {
      es: "Viernes con nombre — Deja New + Cool Rock Blues en la piscina del Voramar — 18+, BBQ en el vibe; trátalo como noche cartelada, no el seed anónimo de viernes.",
      fr: "Vendredi affiché — Deja New + Cool Rock Blues au bord de la piscine Voramar — 18+, BBQ dans le vibe ; traitez-le comme une soirée à l’affiche, pas le seed vendredi anonyme.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — confirm with hotel +1 809-571-3910",
    priceNoteLocalized: {
      es: "Cover no publicado — confirma con el hotel +1 809-571-3910",
      fr: "Cover non publié — confirmez auprès de l’hôtel +1 809-571-3910",
    },
    attribution: "POP research · Hotel Voramar Vibes Night Live flyer",
    researchNotes:
      "Editor flyer Fri 2 Oct 2026 7:30 PM Vibes Night Live, Deja New and BBQ, Cool Rock Blues, 18+ only, Hotel Voramar Sosúa.",
    updatedAt: "2026-09-29T16:00:00.000Z",
  },
  {
    eventId: "dj-ronald-voramar-2026-10-23",
    body: "Friday poolside at Voramar with DJ Ronald, BBQ, and billiards from 6 PM to midnight by Playa Chiquita — a named Oct 23 bill, not the anonymous weekly Friday live seed and not Deja New’s earlier Vibes Night; cover isn’t on the flyer, so call +1 809-571-3910 before you walk up.",
    localized: {
      es: "Viernes junto a la piscina del Voramar con DJ Ronald, BBQ y billar de 6 PM a medianoche por Playa Chiquita — cartel del 23 oct con nombre, no el seed semanal anónimo ni el Vibes Night anterior con Deja New; el cover no está en el flyer, así que llama +1 809-571-3910 antes de llegar walk-up.",
      fr: "Vendredi au bord de la piscine Voramar avec DJ Ronald, BBQ et billard de 18 h à minuit près de Playa Chiquita — affiche du 23 oct nominative, pas le seed vendredi anonyme ni le Vibes Night Deja New d’avant ; le cover n’est pas sur l’affiche, donc appelez +1 809-571-3910 avant d’arriver walk-up.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm +1 809-571-3910; budget BBQ/drinks",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma +1 809-571-3910; presupuesta BBQ/tragos",
      fr: "Cover absent de l’affiche — confirmez +1 809-571-3910 ; budgétez BBQ/boissons",
    },
    attribution: "POP research · Hotel Voramar DJ Ronald flyer",
    researchNotes:
      "Editor shorter flyer — Vie 23 Oct DJ Ronald en Voramar, 6 PM–12 AM, BBQ, buena música/vibra, fuego de billar. Sosúa por Playa Chiquita. No cover/age on art.",
    updatedAt: "2026-10-12T13:00:00.000Z",
  },
  {
    eventId: "kaovanny-agua-el-carey-2026-10-02",
    body: "Album-release sunset on Costambar sand — pin El Carey at 6:30 PM for Kaovanny ‘La Caoba’, not the Natura Afro Soul set from the week before; book a table before the wave crowd.",
    localized: {
      es: "Lanzamiento al atardecer en arena Costambar — clava El Carey a las 6:30 PM por Kaovanny ‘La Caoba’, no el set Afro Soul de Natura de la semana anterior; reserva mesa antes de la ola.",
      fr: "Sortie d’album au coucher du soleil sur le sable Costambar — épinglez El Carey à 18 h 30 pour Kaovanny ‘La Caoba’, pas le set Afro Soul Natura de la semaine d’avant ; réservez une table avant la vague.",
    },
    priceFeel: "moderate",
    priceNote: "No cover on flyer — budget dinner/drinks; +1 849-440-4199",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — presupuesta cena/tragos; +1 849-440-4199",
      fr: "Pas de cover sur l’affiche — budget dîner/boissons ; +1 849-440-4199",
    },
    attribution: "POP research · Kaovanny agua LIVE / El Carey flyer",
    researchNotes:
      "Editor flyer Fri 2 Oct 2026 sunset 6:30 PM Kaovanny La Caoba agua LIVE debut album, El Carey Restaurant Costambar.",
    updatedAt: "2026-09-29T15:00:00.000Z",
  },
  {
    eventId: "zona-acapella-club-closed",
    body: "Skip the Malecón típico pin for now — Zona Acapella is closed until further notice; watch @acapella.pop before any Cuarto de Milla accordion night.",
    localized: {
      es: "Salta el pin de típico del Malecón por ahora — Zona Acapella está cerrado hasta nuevo aviso; mira @acapella.pop antes de cualquier noche de acordeón en Cuarto de Milla.",
      fr: "Ignorez l’épingle típico du Malecón pour l’instant — Zona Acapella est fermé jusqu’à nouvel ordre ; regardez @acapella.pop avant toute soirée accordéon à Cuarto de Milla.",
    },
    priceFeel: "free",
    priceNote: "Venue closed — no door plan until reopen",
    priceNoteLocalized: {
      es: "Local cerrado — sin plan de puerta hasta reabrir",
      fr: "Lieu fermé — pas de plan d’entrée avant réouverture",
    },
    attribution: "POP research · @acapella.pop closure notice",
    researchNotes:
      "Standing closed listing so the Malecón pin stays on the map with Closed status (same pattern as Teleférico).",
    updatedAt: "2026-10-08T12:00:00.000Z",
  },
  {
    eventId: "chiche-almonte-zona-acapella-2026-10-04",
    body: "Don’t plan this Domingo Típico — Zona Acapella (@acapella.pop) is closed until further notice, so Chiché Almonte on 4 Oct is off; recheck IG before any Malecón accordion night.",
    localized: {
      es: "No planees este Domingo Típico — Zona Acapella (@acapella.pop) está cerrado hasta nuevo aviso, así que Chiché Almonte el 4 oct está cancelado; revisa IG antes de cualquier noche de acordeón en el Malecón.",
      fr: "Ne comptez pas sur ce Domingo Típico — Zona Acapella (@acapella.pop) est fermé jusqu’à nouvel ordre, donc Chiché Almonte le 4 oct. est annulé ; vérifiez IG avant toute soirée accordéon sur le Malecón.",
    },
    priceFeel: "free",
    priceNote: "Venue closed — do not treat free entry as a plan",
    priceNoteLocalized: {
      es: "Local cerrado — no trates la entrada gratis como un plan",
      fr: "Lieu fermé — ne traitez pas l’entrée gratuite comme un plan",
    },
    attribution: "POP research · @acapella.pop Domingo Típico flyer",
    researchNotes:
      "Editor notice 2 Oct 2026: Acapella Pop / Zona Acapella closed until further notice — Oct 4 Chiché Almonte listing paused.",
    updatedAt: "2026-10-02T12:00:00.000Z",
  },
  {
    eventId: "camara-almuerzo-codigo-penal-2026-10-22",
    body: "Paid chamber lunch at Blue JackTar — RD$3,500 with lunch for Domingo Acevedo on the new Penal Code; not the free September Beller panel, and not a beach day.",
    localized: {
      es: "Almuerzo de Cámara de pago en Blue JackTar — RD$3,500 con almuerzo por Domingo Acevedo sobre el nuevo Código Penal; no es el panel gratis de septiembre en Beller, ni un día de playa.",
      fr: "Déjeuner payant de la Chambre au Blue JackTar — RD$3,500 avec déjeuner pour Domingo Acevedo sur le nouveau code pénal ; pas le panel gratuit de septembre sur Beller, ni une journée plage.",
    },
    priceFeel: "upscale",
    priceNote: "RD$3,500 includes lunch — register via Google Form; limited seats",
    priceNoteLocalized: {
      es: "RD$3,500 incluye almuerzo — inscríbete por el formulario; cupos limitados",
      fr: "RD$3,500 inclut le déjeuner — inscription via le formulaire ; places limitées",
    },
    attribution: "POP research · @camarapuertoplata lunch conference flyer",
    researchNotes:
      "Editor topic poster + logistics: Thu 22 Oct 2026 Salón Lotus Blue JackTar, registro 11:30, inicio 12:00, Lic. Domingo Acevedo, RD$3500, forms.gle/h9fBh4RsrVjXDUGG7.",
    updatedAt: "2026-09-29T13:00:00.000Z",
  },
  {
    eventId: "teleferico-inicio-obras-2026-10-03",
    body: "Civic groundbreaking at 10 AM — watch the obra kickoff, not a gondola ride; the cable car stays shut for the multi-year rebuild after this ceremony.",
    localized: {
      es: "Acto cívico de inicio de obras a las 10 AM — ve el arranque de la obra, no un viaje en góndola; el teleférico sigue cerrado por la reconstrucción de varios años después de la ceremonia.",
      fr: "Cérémonie civique de lancement à 10 h — venez voir le coup d’envoi des travaux, pas une course en cabine ; le téléphérique reste fermé pour la reconstruction pluriannuelle après la cérémonie.",
    },
    priceFeel: "free",
    priceNote: "Free civic ceremony — gondola not operating",
    priceNoteLocalized: {
      es: "Ceremonia cívica gratis — góndola no opera",
      fr: "Cérémonie civique gratuite — cabine non en service",
    },
    attribution: "POP research · Teleférico inicio de obras invitation",
    researchNotes:
      "Editor invitation: Sat 3 Oct 2026 10:00 AM Acto de inicio de obras nuevo Teleférico de Puerto Plata; Presidencia, URBE, MITUR, IDAC; C. del Teleférico.",
    updatedAt: "2026-09-29T17:00:00.000Z",
  },
  {
    eventId: "grand-prix-sabado-bailable",
    seriesKey: "grand-prix-puerto-plata:weekly:6",
    body: "La Javilla Saturday dance bar by Bomba — local DJ floor energy; confirm doors on @grandprixrd before you treat it like a Playa Dorada resort night.",
    localized: {
      es: "Bar de baile los sábados en La Javilla junto a Bomba — energía de pista local con DJ; confirma puertas en @grandprixrd antes de tratarlo como noche de resort en Playa Dorada.",
      fr: "Bar dansant le samedi à La Javilla près de Bomba — énergie piste locale avec DJ ; confirmez les portes sur @grandprixrd avant d’en faire une soirée resort Playa Dorada.",
    },
    priceFeel: "varies",
    priceNote: "Cover/doors confirm @grandprixrd",
    priceNoteLocalized: {
      es: "Cover/puertas confirma @grandprixrd",
      fr: "Cover/portes confirmez @grandprixrd",
    },
    attribution: "POP research · @grandprixrd",
    researchNotes:
      "Editor Sábado Bailable DJ art for Grand Prix; weekly Saturday dance night.",
    updatedAt: "2026-09-26T15:00:00.000Z",
  },
  {
    eventId: "grand-prix-jueves-stripper-show",
    seriesKey: "grand-prix-puerto-plata:weekly:4",
    body: "Thursday stripper night at Grand Prix in La Javilla with DJ Ariel — same Manolo Tavarez / Bomba pin as Saturday Bailable, not Latin Disco Club’s On Fire Thursday across town; confirm cover on @grandprixrd.",
    localized: {
      es: "Jueves de strippers en Grand Prix en La Javilla con DJ Ariel — el mismo pin Manolo Tavarez / Bomba que el Sábado Bailable, no el On Fire de Latin Disco Club al otro lado; confirma cover en @grandprixrd.",
      fr: "Jeudi strippers au Grand Prix à La Javilla avec DJ Ariel — même pin Manolo Tavarez / Bomba que le Sábado Bailable, pas l’On Fire du Latin Disco Club de l’autre côté ; confirmez le cover sur @grandprixrd.",
    },
    priceFeel: "varies",
    priceNote: "Cover/doors confirm @grandprixrd",
    priceNoteLocalized: {
      es: "Cover/puertas confirma @grandprixrd",
      fr: "Cover/portes confirmez @grandprixrd",
    },
    attribution: "POP research · @grandprixrd D'Goldy Stripper Show flyer",
    researchNotes:
      "Editor flyer — weekly Thursday Show Stripper / D'Goldy Stripper Show, Music by DJ Ariel, Edificio Grand Prix La Javilla. User confirmed every Thursday.",
    updatedAt: "2026-10-01T22:30:00.000Z",
  },
  {
    eventId: "disco-club-on-fire-night-2026-10-01",
    body: "Thursday On Fire / Jueves de Strippers at Latin Disco Club by the Brugal depots — gogo-show energy on Manolo Tavarez Justo, not a Malecón beach club; reserve 829-563-9469 before you treat doors as walk-in.",
    localized: {
      es: "Jueves On Fire / Jueves de Strippers en Latin Disco Club frente a los depósitos Brugal — energía de show gogo en Manolo Tavarez Justo, no un beach club del Malecón; reserva 829-563-9469 antes de asumir entrada walk-in.",
      fr: "Jeudi On Fire / Jueves de Strippers au Latin Disco Club face aux dépôts Brugal — énergie show gogo sur Manolo Tavarez Justo, pas un beach club du Malecón ; réservez 829-563-9469 avant d’assumer une entrée walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — reserve 829-563-9469; club night spend typical",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reserva 829-563-9469; gasto típico de noche de club",
      fr: "Cover absent de l’affiche — réservez 829-563-9469 ; budget soirée club typique",
    },
    attribution: "POP research · @latindiscoclubpp On Fire / Stripper Thursday posts",
    researchNotes:
      "Editor IG @latindiscoclubpp — On Fire Night flyer (Jue 01 Oct, gogo dancers) + text post for tradicional Jueves de Strippers. Address Av. Manolo Tavarez Justo frente a depósitos Brugal. Reservations 829-563-9469. No cover/start time on art.",
    updatedAt: "2026-09-30T22:45:00.000Z",
  },
  {
    eventId: "disco-club-la-mas-doll-2026-10-02",
    body: "PC Entertainments / TRIVI pink-theme Friday at Latin Disco Club — RD$600 door night by the Brugal depots; reserve 829-566-7071, and don’t confuse it with Ambar Bandoleras on Luis Ginebra the same night.",
    localized: {
      es: "Viernes pink de PC Entertainments / TRIVI en Latin Disco Club — noche de puerta RD$600 frente a los depósitos Brugal; reserva 829-566-7071, y no lo confundas con Bandoleras de Ambar en Luis Ginebra la misma noche.",
      fr: "Vendredi pink PC Entertainments / TRIVI au Latin Disco Club — soirée porte RD$600 face aux dépôts Brugal ; réservez 829-566-7071, et ne confondez pas avec Bandoleras d’Ambar sur Luis Ginebra la même nuit.",
    },
    priceFeel: "moderate",
    priceNote: "Entrada RD$600 — reserve 829-566-7071",
    priceNoteLocalized: {
      es: "Entrada RD$600 — reserva 829-566-7071",
      fr: "Entrée RD$600 — réservez 829-566-7071",
    },
    attribution: "POP research · PC Entertainments / @latindiscoclubpp La Más Doll flyer",
    researchNotes:
      "Editor IG @pcentertaiments / Latin Disco Club — La Más Doll Bienvenida Oficial, Vie 02 Oct, entrada RD$600, reservaciones 829-566-7071, Av. Manolo Tavarez Justo frente a depósitos Brugal. Promoters PC Entertainments + TRIVI.",
    updatedAt: "2026-09-30T23:00:00.000Z",
  },
  {
    eventId: "meclao-sammy-bday-jhon-parra-2026-10-01",
    body: "Sammy B-Day on the Luis Ginebra rooftop with beats by @djhxnparra — flyer says no cover; reserve 829-374-7028, and don’t mix it with Latin Disco Club’s Thursday On Fire night across town.",
    localized: {
      es: "Sammy B-Day en el rooftop de Luis Ginebra con beats by @djhxnparra — el flyer dice no cover; reserva 829-374-7028, y no lo mezcles con el jueves On Fire de Latin Disco Club al otro lado de la ciudad.",
      fr: "Sammy B-Day sur le rooftop Luis Ginebra avec beats by @djhxnparra — l’affiche dit no cover ; réservez 829-374-7028, et ne le mélangez pas avec le jeudi On Fire du Latin Disco Club de l’autre côté de la ville.",
    },
    priceFeel: "moderate",
    priceNote: "No cover on flyer — reserve 829-374-7028; pay drinks",
    priceNoteLocalized: {
      es: "No cover en el flyer — reserva 829-374-7028; pagas tragos",
      fr: "No cover sur l’affiche — réservez 829-374-7028 ; payez les boissons",
    },
    attribution: "POP research · @meclaorooftop Sammy B-Day flyer",
    researchNotes:
      "Editor IG @meclaorooftop — Sammy B-Day, Jue 01 Oct, Beats by @djhxnparra, Mecla'o Rooftop Lounge, Luis Ginebra 49. NO COVER. Reservations 829-374-7028. No start time on art.",
    updatedAt: "2026-10-01T15:33:00.000Z",
  },
  {
    eventId: "francesca-aura-2026-10-01",
    seriesKey: "aura-beach-club-cabarete:2026-10-01",
    body: "Named Thursday 8 PM live set on Calle Principal sand — not El Parq’s Francesca karaoke at Shaka, and not Aura’s Wednesday margarita/Latin Flow; pin cover with Aura WhatsApp before you treat it like a free open-mic.",
    localized: {
      es: "Set en vivo con nombre el jueves a las 8 PM en la arena de Calle Principal — no es el karaoke de Francesca en Shaka/El Parq, ni el promo de margaritas/Latin Flow del miércoles en Aura; confirma cover con WhatsApp de Aura antes de tratarlo como open mic gratis.",
      fr: "Set live nommé jeudi à 20 h sur le sable de Calle Principal — pas le karaoké Francesca à Shaka/El Parq, ni la promo margaritas/Latin Flow du mercredi chez Aura ; confirmez le cover via WhatsApp Aura avant de le traiter comme open mic gratuit.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — confirm @auracabarete / WhatsApp +1 829-787-0140; budget beach-club drinks",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / WhatsApp +1 829-787-0140; presupuesta drinks de beach club",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / WhatsApp +1 829-787-0140 ; budget boissons beach club",
    },
    attribution: "POP research · Aura Cabarete Francesca live flyer",
    researchNotes:
      "Editor flyer: Francesca LIVE MUSIC, Jueves 1 Oct, 8 PM, aura Cabarete. No cover on art. Distinct from weekly El Parq/Shaka Thursday karaoke hosted by Francesca Crystals.",
    updatedAt: "2026-10-01T12:00:00.000Z",
  },
  {
    eventId: "casa-coco-summer-acoustics-ed-mahon-2026-10-03",
    body: "Ed Mahon acoustic covers on Pedro Clisante at Casa Coco — dinner-table classic rock/country, not Smiley’s karaoke courtyard a few doors down; call +1 849-443-5678 for cover before you pin the strip.",
    localized: {
      es: "Covers acústicos de Ed Mahon en Pedro Clisante en Casa Coco — rock/country clásico de mesa, no el patio karaoke de Smiley’s unas puertas más allá; llama al +1 849-443-5678 por el cover antes de ir a la franja.",
      fr: "Reprises acoustiques d’Ed Mahon sur Pedro Clisante chez Casa Coco — rock/country classique à table, pas la cour karaoké de Smiley’s quelques portes plus loin ; appelez +1 849-443-5678 pour le cover avant de viser le strip.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — confirm Facebook event or +1 849-443-5678; budget dinner + drinks",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma el evento de Facebook o +1 849-443-5678; presupuesta cena + tragos",
      fr: "Cover absent de l’affiche — confirmez l’événement Facebook ou +1 849-443-5678 ; budget dîner + boissons",
    },
    attribution:
      "POP research · CASA COCO Facebook event + editor flyer",
    researchNotes:
      "Facebook https://www.facebook.com/events/2622455568233693 — Sat 3 Oct 2026 7 PM, Pedro Clisante 3 Sosúa, Ed Mahon returning; flyer lists classic covers. Phone +1 849-443-5678. No cover price on art.",
    updatedAt: "2026-10-01T16:00:00.000Z",
  },
  {
    eventId: "atleticos-pp-vs-mineros-2026-10-03",
    body: "Serie Final Game 3 resumes Sunday 2 PM in Bonao — tied 3–3, bottom of the 9th at Estadio Municipal; don’t go to José Briceño for this one, and confirm gate pricing on site.",
    localized: {
      es: "Serie Final, juego 3 se reanuda domingo 2 PM en Bonao — 3–3, parte baja del 9 en el Municipal; no vayas a José Briceño para este, y confirma precios en taquilla allá.",
      fr: "Serie Final, match 3 reprend dimanche 14 h à Bonao — 3–3, bas de 9e au Municipal ; n’allez pas à José Briceño pour celui-ci, et confirmez les prix au guichet sur place.",
    },
    priceFeel: "budget",
    priceNote: "Away gate in Bonao — confirm pricing on site; no José Briceño home tariffs",
    priceNoteLocalized: {
      es: "Taquilla de visitante en Bonao — confirma precios allá; no son las tarifas de José Briceño",
      fr: "Guichet extérieur à Bonao — confirmez les prix sur place ; pas les tarifs José Briceño",
    },
    attribution:
      "POP research · Atléticos Game 3 continuation flyer 4 Oct 2026",
    researchNotes:
      "Editor flyer: Continuación del juego suspendido No. 3, Marcador 3-3, Parte Baja del 9, Domingo 4 Octubre 2:00 PM, Estadio Municipal de Bonao. Kept seed id atleticos-pp-vs-mineros-2026-10-03 live with no venueSlug (Bonao not in POP venue catalog).",
    updatedAt: "2026-10-04T15:00:00.000Z",
  },
  {
    eventId: "wingo-bogota-inauguration-2026-11-06",
    body: "Airport ceremony for Wingo’s first Bogotá–POP flights — pin Gregorio Luperón terminal for 10:02–11:23 AM, not a beach day; book seats on wingo.com if you’re flying, and treat the Facebook invite as a free public send-off.",
    localized: {
      es: "Ceremonia en el aeropuerto por los primeros vuelos Bogotá–POP de Wingo — pin el terminal Gregorio Luperón 10:02–11:23 AM, no un día de playa; reserva asientos en wingo.com si vuelas, y trata el invite de Facebook como despedida pública gratis.",
      fr: "Cérémonie aéroport pour les premiers vols Bogotá–POP de Wingo — épinglez le terminal Gregorio Luperón 10 h 02–11 h 23, pas une journée plage ; réservez sur wingo.com si vous volez, et traitez l’invite Facebook comme un départ public gratuit.",
    },
    priceFeel: "free",
    priceNote:
      "Free inauguration — flights from ~US$300 RT on wingo.com (seasonal Mon/Fri through 25 Jan 2027)",
    priceNoteLocalized: {
      es: "Inauguración gratis — vuelos desde ~US$300 ida y vuelta en wingo.com (temporada lun/vie hasta 25 ene 2027)",
      fr: "Inauguration gratuite — vols dès ~US$300 A/R sur wingo.com (saison lun/ven jusqu’au 25 jan 2027)",
    },
    attribution:
      "POP research · TMA Puerto Plata Facebook + noticias037 / Wingo route launch",
    researchNotes:
      "FB https://www.facebook.com/events/1591066336028829/ Fri 6 Nov 2026 10:02–11:23 AM POP airport; noticias037.net Wingo Bogotá–Puerto Plata from 6 Nov 2026 through 25 Jan 2027, Mon/Fri, from US$300 RT. User Aerodom promo flyer.",
    updatedAt: "2026-10-01T14:00:00.000Z",
  },
  {
    eventId: "sarah-graciano-rancho-catalina-2026-10-04",
    body: "Sunday 2:30 PM ranch live with Sarah Graciano — same no-cover El Cupey lunch slot as the recent Catalina Sundays; book a table if you want the set with the meal, not standing room only.",
    localized: {
      es: "Domingo 2:30 PM de live en el rancho con Sarah Graciano — el mismo slot sin cover de almuerzo en El Cupey que los domingos recientes de Catalina; reserva mesa si quieres el set con la comida, no solo de pie.",
      fr: "Dimanche 14 h 30 live au ranch avec Sarah Graciano — même créneau déjeuner sans cover à El Cupey que les dimanches Catalina récents ; réservez une table pour le set avec le repas, pas juste debout.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — vous payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · Sarah Graciano flyer",
    researchNotes:
      "Editor flyer + IG @rancholacatalina caption — Sun 4 Oct 2026 2:30 PM Sarah Graciano Música en Vivo, no cover, El Cupey; afternoon music/food send.",
    updatedAt: "2026-10-01T18:00:00.000Z",
  },
  {
    eventId: "twenty-disco-friday-dj-tanque-2026-10-02",
    body: "Playa Dorada Mall Friday with DJ Tanque and free cover — pin Twenty Disco Lounge inside the mall, not Latin Disco Club’s same-night La Más Doll RD$600 door across town.",
    localized: {
      es: "Viernes en Playa Dorada Mall con DJ Tanque y free cover — pin Twenty Disco Lounge dentro del mall, no la puerta RD$600 de La Más Doll en Latin Disco Club la misma noche al otro lado de la ciudad.",
      fr: "Vendredi à Playa Dorada Mall avec DJ Tanque et free cover — épinglez Twenty Disco Lounge dans le mall, pas la porte RD$600 de La Más Doll au Latin Disco Club la même nuit de l’autre côté de la ville.",
    },
    priceFeel: "moderate",
    priceNote: "Free cover on flyer — pay drinks; @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Free cover en el flyer — pagas tragos; @twenty_disco_lounge",
      fr: "Free cover sur l’affiche — payez les boissons ; @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge It's Friday Night flyer",
    researchNotes:
      "Editor IG @twenty_disco_lounge — It's Friday Night, Vie 2 Oct 2026, Music by DJ Tanque (@djtanque__), FREE COVER, Playa Dorada Mall. Venue photos editor-supplied bar + neon lounge.",
    updatedAt: "2026-10-01T17:00:00.000Z",
  },
  {
    eventId: "twenty-disco-glam-in-the-dark-2026-10-03",
    body: "Saturday concept night at Playa Dorada Mall — dress dark for GLAM In The Dark with Darvin Estrella, Gaby Luna, and Jhon Parra; cover isn’t on the flyer, so pin @twenty_disco_lounge before you treat it like Friday’s free-cover Tanque night.",
    localized: {
      es: "Noche concept el sábado en Playa Dorada Mall — viste de oscuro para GLAM In The Dark con Darvin Estrella, Gaby Luna y Jhon Parra; el cover no está en el flyer, así que pin @twenty_disco_lounge antes de tratarlo como el viernes free cover de Tanque.",
      fr: "Soirée concept samedi à Playa Dorada Mall — habillez-vous en noir pour GLAM In The Dark avec Darvin Estrella, Gaby Luna et Jhon Parra ; le cover n’est pas sur l’affiche, donc épinglez @twenty_disco_lounge avant de la traiter comme le vendredi free cover de Tanque.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @twenty_disco_lounge; budget mall-disco drinks",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @twenty_disco_lounge; presupuesta tragos de disco del mall",
      fr: "Cover absent de l’affiche — confirmez @twenty_disco_lounge ; budgétez les boissons disco du mall",
    },
    attribution:
      "POP research · @twenty_disco_lounge / __ivn.ali GLAM In The Dark flyer",
    researchNotes:
      "Editor flyer + IG caption — Sat 3 Oct 2026 GLAM IN THE DARK, Dress dark shine bright, Music by Darvin Estrella · Gaby Luna · Jhon Parra, Playa Dorada Mall. Logos CDS Clouds Dream Society, Twenty Disco & Lounge, Awa Vibra. No cover/price on art.",
    updatedAt: "2026-10-01T19:00:00.000Z",
  },
  {
    eventId: "twenty-disco-dj-flaco-mc-2026-10-04",
    body: "Sunday mall disco with DJ Flaco MC — not Friday’s free-cover Tanque night; cover is at the door, and the Old Parr for five is the group hook, so don’t show up solo expecting a free bottle.",
    localized: {
      es: "Disco del mall el domingo con DJ Flaco MC — no es el viernes free cover de Tanque; el cover es en puerta, y el Old Parr para cinco es el gancho grupal, no llegues solo esperando botella gratis.",
      fr: "Disco du mall le dimanche avec DJ Flaco MC — pas le vendredi free cover de Tanque ; cover à la porte, et l’Old Parr pour cinq est l’accroche de groupe, ne venez pas seul en espérant une bouteille gratuite.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover at door (amount TBA) — Old Parr free for groups of 5; @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Cover en puerta (monto por confirmar) — Old Parr gratis para grupos de 5; @twenty_disco_lounge",
      fr: "Cover à la porte (montant à confirmer) — Old Parr gratuit pour groupes de 5 ; @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge DJ Flaco MC flyer",
    researchNotes:
      "Editor flyer + IG @twenty_disco_lounge — Dom 4 Oct 2026 DJ FLACO MC / FLACOMC, OLD PARR GRATIS PARA GRUPO DE 5 PERSONAS, COVER IN DOOR, Playa Dorada Mall.",
    updatedAt: "2026-10-03T13:00:00.000Z",
  },
  {
    eventId: "gypsy-bowls-last-bowl-call-2026-10-03",
    body: "Last Saturday bowls before remodel — DJ Muir Head 8 AM–5 PM on Carretera Principal; after this day the patio is closed until 15 October, so don’t treat Gypsy like an open brunch stop mid-glow-up.",
    localized: {
      es: "Último sábado de bowls antes del remodel — DJ Muir Head 8 AM–5 PM en Carretera Principal; después de este día el patio cierra hasta el 15 de octubre, no trates Gypsy como brunch abierto a mitad del glow-up.",
      fr: "Dernier samedi bowls avant remodelage — DJ Muir Head 8 h–17 h sur Carretera Principal ; après ce jour le patio est fermé jusqu’au 15 octobre, ne traitez pas Gypsy comme un brunch ouvert en plein glow-up.",
    },
    priceFeel: "moderate",
    priceNote: "No cover on flyer — pay for bowls; closed 4–14 Oct, back 15 Oct · @gypsybowls",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — pagas bowls; cerrado 4–14 oct, vuelve 15 oct · @gypsybowls",
      fr: "Pas de cover sur l’affiche — payez les bowls ; fermé 4–14 oct., retour 15 oct. · @gypsybowls",
    },
    attribution: "POP research · @gypsybowls Last Bowl Call flyer",
    researchNotes:
      "Editor flyer + IG @gypsybowls — Sat 3 Oct 2026 8am–5pm Last Bowl Call, DJ Muir Head, special promos; closed for remodel after, back Oct 15.",
    updatedAt: "2026-10-01T20:00:00.000Z",
  },
  {
    eventId: "iss-wizard-of-oz-2026-12-17",
    body: "December 17 6:30 PM Wizard of Oz on the ISS campus in El Batey — save-the-date only so far; pin La Mulata #1, not Hard Rock, and wait on @issosuahurricanes for tickets before you treat it like a walk-up.",
    localized: {
      es: "17 de diciembre 6:30 PM El Mago de Oz en el campus ISS en El Batey — por ahora solo save the date; pin La Mulata #1, no Hard Rock, y espera a @issosuahurricanes para boletas antes de tratarlo como walk-up.",
      fr: "17 décembre 18 h 30 Le Magicien d’Oz sur le campus ISS à El Batey — pour l’instant save the date seulement ; épinglez La Mulata #1, pas le Hard Rock, et attendez @issosuahurricanes pour les billets avant un walk-up.",
    },
    priceFeel: "varies",
    priceNote:
      "Tickets TBA — confirm @issosuahurricanes / +1 809-571-3271 · issosua.com",
    priceNoteLocalized: {
      es: "Boletas por confirmar — @issosuahurricanes / +1 809-571-3271 · issosua.com",
      fr: "Billets à confirmer — @issosuahurricanes / +1 809-571-3271 · issosua.com",
    },
    attribution: "POP research · @issosuahurricanes Wizard of Oz save-the-date",
    researchNotes:
      "Editor flyer + IG @issosuahurricanes — Wed 17 Dec 2026 6:30 PM ISS Winter Musical The Wizard of Oz at International School of Sosúa. More details coming soon.",
    updatedAt: "2026-10-01T21:00:00.000Z",
  },
  {
    eventId: "twenty-disco-kiry-curu-2026-10-16",
    body: "Friday 16 Oct Kiry Curu at Playa Dorada Mall — preventa RD$600 via Santana Events; reserve 829-716-0160, and don’t mix it with Twenty’s free-cover Friday Tanque night earlier in the month.",
    localized: {
      es: "Viernes 16 oct Kiry Curu en Playa Dorada Mall — preventa RD$600 vía Santana Events; reserva 829-716-0160, y no lo mezcles con el viernes free cover de Tanque a principios de mes.",
      fr: "Vendredi 16 oct. Kiry Curu à Playa Dorada Mall — prévente RD$600 via Santana Events ; réservez 829-716-0160, et ne confondez pas avec le vendredi free cover Tanque plus tôt dans le mois.",
    },
    priceFeel: "moderate",
    priceNote: "Preventa RD$600 — reserve 829-716-0160 / @santana_events0",
    priceNoteLocalized: {
      es: "Preventa RD$600 — reserva 829-716-0160 / @santana_events0",
      fr: "Prévente RD$600 — réservez 829-716-0160 / @santana_events0",
    },
    attribution: "POP research · @santana_events0 Kiry Curu flyer",
    researchNotes:
      "Editor flyer + IG @santana_events0 — Fri 16 Oct 2026 Kiry Curu live, Twenty Disco Lounge Playa Dorada Mall, preventa RD$600, reservaciones 829-716-0160.",
    updatedAt: "2026-10-01T22:00:00.000Z",
  },
  {
    eventId: "ivan-garcia-eulogio-badia-2026-10-24",
    body: "Adults-only gran reapertura — Eulogio Badía at 7:00 PM on Juan Bosch #72 is a mantra play about needing a place to feel well, not a family matinee. RSVP 809-261-7393 before you send guests.",
    localized: {
      es: "Gran reapertura solo adultos — Eulogio Badía a las 7:00 PM en Juan Bosch #72 es una obra-mantra sobre necesitar un espacio para sentirse bien, no una matiné familiar. RSVP 809-261-7393 antes de mandar gente.",
      fr: "Grande réouverture adultes — Eulogio Badía à 19 h au 72 Juan Bosch est une pièce-mantra sur le besoin d’un espace pour se sentir bien, pas une matinée familiale. RSVP 809-261-7393 avant d’envoyer du monde.",
    },
    priceFeel: "varies",
    priceNote: "RSVP 809-261-7393 — confirm tickets/cover @teatroivangarcia",
    priceNoteLocalized: {
      es: "RSVP 809-261-7393 — confirma boletas/cover @teatroivangarcia",
      fr: "RSVP 809-261-7393 — confirmez billets/cover @teatroivangarcia",
    },
    attribution: "POP research · @teatroivangarcia Eulogio Badia reapertura flyer",
    researchNotes:
      "Editor flyer — Sat 24 Oct 2026 7:00 PM Eulogio Badia, gran reapertura Iván García Teatro-Escuela, IX Festival Nacional de Teatro S.D. 2026, Calle Prof. Juan Bosch #72, RSVP 809-261-7393. Closure alert ended 2026-10-12.",
    updatedAt: "2026-10-01T21:30:00.000Z",
  },
  {
    eventId: "ambar-lounge-gaby-luna-2026-10-03",
    body: "Saturday beats night with Gaby Luna on the Luis Ginebra rooftop — not Bandoleras Friday and not the free-entry Ocean World Old School; RSVP (809) 781-8677 / @ambarloungepop before you treat it as walk-in after 5 PM.",
    localized: {
      es: "Noche de beats el sábado con Gaby Luna en el rooftop de Luis Ginebra — no es Bandoleras del viernes ni el Old School gratis de Ocean World; RSVP (809) 781-8677 / @ambarloungepop antes de tratarlo como walk-in después de las 5 PM.",
      fr: "Soirée beats le samedi avec Gaby Luna sur le rooftop Luis Ginebra — pas Bandoleras du vendredi ni l’Old School gratuit d’Ocean World ; RSVP (809) 781-8677 / @ambarloungepop avant de le traiter comme walk-in après 17 h.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover / set time not on the flyer — confirm via @ambarloungepop or (809) 781-8677",
    priceNoteLocalized: {
      es: "Cover / hora del set no en el flyer — confirma con @ambarloungepop o (809) 781-8677",
      fr: "Cover / heure du set absents de l’affiche — confirmez via @ambarloungepop ou (809) 781-8677",
    },
    attribution: "POP research · @ambarloungepop Gaby Luna flyer",
    researchNotes:
      "Editor flyer + IG @ambarloungepop — Sáb 03 Oct Gaby Luna / @djgabyluna, Ambar Lounge, Av Luis Ginebra 45 segundo y tercer nivel, RSVP (809) 781-8677. Vocatus co-brand on art. No cover or start time on flyer.",
    updatedAt: "2026-10-01T23:00:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-deury-luciano-2026-10-16",
    body: "RD$200 accordion Friday on the Cofresí terrace with Deury Luciano from 8 PM — skip the dolphin queue; call +1 809-291-2400 or pin @oceanworldterrace before you assume walk-up tables.",
    localized: {
      es: "Viernes de acordeón a RD$200 en la terraza de Cofresí con Deury Luciano desde las 8 PM — sáltate la fila de delfines; llama al +1 809-291-2400 o pin @oceanworldterrace antes de asumir mesas walk-up.",
      fr: "Vendredi accordéon à RD$200 sur la terrasse de Cofresí avec Deury Luciano dès 20 h — skip la file des dauphins ; appelez +1 809-291-2400 ou pin @oceanworldterrace avant de compter sur des tables walk-up.",
    },
    priceFeel: "budget",
    priceNote: "RD$200 entry per person — drinks pay as you go",
    priceNoteLocalized: {
      es: "Entrada RD$200 p/p — tragos se pagan aparte",
      fr: "Entrée RD$200 par personne — boissons à part",
    },
    attribution: "POP research · Terraza Ocean World · @oceanworldterrace",
    researchNotes:
      "Editor flyer — Vie 16 Oct 2026 Deury Luciano, Ocean World Terrace, desde 8 PM, Entrada RD$200 p/p, info 809.291.2400, Calle Principal Cofresí; Brugal present; venue slug ocean-world.",
    updatedAt: "2026-10-10T12:00:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-old-school-2026-10-17",
    body: "Cofresí terrace Old School Saturday — free entry with welcome shots and beer specials, not the dolphin park ticket line; pin @oceanworldterrace / +1 809-291-2400 before you treat it as a walk-up open mic.",
    localized: {
      es: "Sábado Old School en la terraza de Cofresí — entrada gratis con shots de bienvenida y especiales de cerveza, no la fila de delfines; pin @oceanworldterrace / +1 809-291-2400 antes de tratarlo como open mic walk-up.",
      fr: "Samedi Old School sur la terrasse de Cofresí — entrée gratuite avec shots de bienvenue et spéciales bières, pas la file des dauphins ; pin @oceanworldterrace / +1 809-291-2400 avant d’y aller comme un open mic walk-up.",
    },
    priceFeel: "free",
    priceNote: "Free entry — drinks/shots/beer specials pay as you go",
    priceNoteLocalized: {
      es: "Entrada gratis — tragos/shots/cervezas se pagan aparte",
      fr: "Entrée gratuite — verres/shots/bières à payer à part",
    },
    attribution: "POP research · Terraza Ocean World · @oceanworldterrace",
    researchNotes:
      "Editor flyer + IG @oceanworldterrace — Sáb 17 Oct Old School, Ocean World Terrace, shots de bienvenida, DJ en vivo, ambiente alusivo, especiales de cervezas, Entrada gratis!",
    updatedAt: "2026-10-01T22:30:00.000Z",
  },
  {
    eventId: "meclao-galaxy-experience-carloxx-2026-10-03",
    body: "Saturday space-theme rooftop with Carloxx Rodriguez on Luis Ginebra — not Twenty’s GLAM In The Dark the same night at Playa Dorada Mall; reserve 829-374-7028, and pin cover with @meclaorooftop before you treat it like Sammy B-Day’s no-cover Thursday.",
    localized: {
      es: "Sábado tema espacial en el rooftop con Carloxx Rodriguez en Luis Ginebra — no es el GLAM In The Dark de Twenty la misma noche en Playa Dorada Mall; reserva 829-374-7028, y pin cover con @meclaorooftop antes de tratarlo como el Sammy B-Day sin cover del jueves.",
      fr: "Samedi thème spatial sur le rooftop avec Carloxx Rodriguez sur Luis Ginebra — pas le GLAM In The Dark de Twenty la même nuit à Playa Dorada Mall ; réservez 829-374-7028, et épinglez le cover avec @meclaorooftop avant de le traiter comme le Sammy B-Day sans cover du jeudi.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on flyer — reserve 829-374-7028 / @meclaorooftop; budget rooftop drinks",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reserva 829-374-7028 / @meclaorooftop; presupuesta tragos de rooftop",
      fr: "Cover absent de l’affiche — réservez 829-374-7028 / @meclaorooftop ; budget boissons rooftop",
    },
    attribution: "POP research · @meclaorooftop Galaxy Experience flyer",
    researchNotes:
      "Editor flyer + IG @meclaorooftop — Sáb 03 Oct Galaxy Experience, Carloxx Rodriguez / @dj.carlox, Mecla'o Rooftop Lounge, Luis Ginebra No. 49, reservaciones 829-374-7028. No cover or start time on art.",
    updatedAt: "2026-10-02T16:00:00.000Z",
  },
  {
    eventId: "hard-rock-feria-empleos-2026-10-05",
    body: "One-day Hard Rock hiring fair in El Batey — Mon 10 AM–4 PM only; bring documents for Sosúa and Puerto Plata roles, and don’t treat it like a tourist show or the Oct 31 Catrinas party night.",
    localized: {
      es: "Feria de empleos Hard Rock de un solo día en El Batey — lun 10 AM–4 PM únicamente; lleva documentos para vacantes Sosúa y Puerto Plata, y no la trates como show turístico ni como la fiesta Catrinas del 31 oct.",
      fr: "Foire à l’emploi Hard Rock d’un seul jour à El Batey — lun. 10 h–16 h uniquement ; apportez vos documents pour postes Sosúa et Puerto Plata, et ne la traitez pas comme un show touristique ni comme la soirée Catrinas du 31 oct.",
    },
    priceFeel: "free",
    priceNote: "Free to apply — walk-in with documents; (849) 505-7778",
    priceNoteLocalized: {
      es: "Gratis para aplicar — walk-in con documentos; (849) 505-7778",
      fr: "Gratuit pour postuler — walk-in avec documents ; (849) 505-7778",
    },
    attribution: "POP research · @hardrockcafepuertoplata Feria de Empleos flyer",
    researchNotes:
      "Editor flyer + IG @hardrockcafepuertoplata — Lunes 05 Oct 2026 10 AM–4 PM, Hard Rock El Batey Sosúa, único día para aplicar; vacantes camarer@s, bartender, host, contadores, cocina for Sosúa y Puerto Plata. Phone (849) 505-7778.",
    updatedAt: "2026-10-02T15:00:00.000Z",
  },
  {
    eventId: "twenty-disco-paradise-in-hell-2026-10-31",
    body: "Halloween costume night at Playa Dorada Mall with Jhon Parra, Gaby Luna, and Carlos Rivera — not Hard Rock’s Catrinas the same date; cover isn’t on the flyer, so pin @twenty_disco_lounge before you treat it like the free-cover Friday Tanque nights.",
    localized: {
      es: "Noche de disfraces de Halloween en Playa Dorada Mall con Jhon Parra, Gaby Luna y Carlos Rivera — no es Catrinas de Hard Rock la misma fecha; el cover no está en el flyer, así que pin @twenty_disco_lounge antes de tratarlo como los viernes free cover de Tanque.",
      fr: "Soirée costumes Halloween à Playa Dorada Mall avec Jhon Parra, Gaby Luna et Carlos Rivera — pas les Catrinas Hard Rock le même jour ; le cover n’est pas sur l’affiche, donc épinglez @twenty_disco_lounge avant de la traiter comme les vendredis free cover Tanque.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @twenty_disco_lounge; budget mall-disco drinks",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @twenty_disco_lounge; presupuesta tragos de disco del mall",
      fr: "Cover absent de l’affiche — confirmez @twenty_disco_lounge ; budgétez les boissons disco du mall",
    },
    attribution:
      "POP research · Stylusion Events × Twenty Disco Paradise In Hell flyer",
    researchNotes:
      "Editor flyer + IG caption — Sat 31 Oct Paradise In Hell, Jhon Parra · Gaby Luna · Carlos Rivera, Twenty Disco & Lounge, Playa Dorada Mall. Stylusion events branding. Caption said 'Hoy' but flyer date is SAT 31 OCT. No cover/price on art.",
    updatedAt: "2026-10-02T14:00:00.000Z",
  },
  {
    eventId: "meclao-house-friday-2026-10-02",
    body: "Tonight’s House Friday brings Jhon Parra to the Luis Ginebra rooftop with 2x1 cocktails, sangría, and Cuba Libre until 10 PM — not Galaxy Experience tomorrow and not Sammy B-Day’s no-cover Thursday; reserve 829-374-7028.",
    localized: {
      es: "El House Friday de hoy trae a Jhon Parra al rooftop de Luis Ginebra con 2x1 en coctelería, sangría y Cuba Libre hasta las 10 PM — no es Galaxy Experience de mañana ni el Sammy B-Day sin cover del jueves; reserva 829-374-7028.",
      fr: "Le House Friday de ce soir amène Jhon Parra sur le rooftop Luis Ginebra avec 2 pour 1 cocktails, sangría et Cuba Libre jusqu’à 22 h — pas Galaxy Experience demain ni le Sammy B-Day sans cover du jeudi ; réservez 829-374-7028.",
    },
    priceFeel: "moderate",
    priceNote:
      "2x1 cocktails / sangría / Cuba Libre until 10 PM — cover not posted; reserve 829-374-7028",
    priceNoteLocalized: {
      es: "2x1 coctelería / sangría / Cuba Libre hasta las 10 PM — cover no publicado; reserva 829-374-7028",
      fr: "2 pour 1 cocktails / sangría / Cuba Libre jusqu’à 22 h — cover non publié ; réservez 829-374-7028",
    },
    attribution: "POP research · @meclaorooftop House Friday / Jhon Parra flyer",
    researchNotes:
      "Editor flyer + IG @meclaorooftop — Vie 02 Oct House Friday, Jhon Parra, Mecla'o Rooftop Lounge, 2x1 coctelería/sangría/Cuba Libre hasta 10 PM. Reservations 829-374-7028. No start time or cover on art.",
    updatedAt: "2026-10-02T18:00:00.000Z",
  },
  {
    eventId: "kite-street-salsa-sabor-latino-2026-10-04",
    body: "Free Sunday 6 PM salsa class on Calle Sánchez Kite Street (Chichiguas) with Academia Sabor Latino — not Umbrella Street on San Felipe and not Victrola’s indoor café; beginners welcome, confirm @kitestreetpop before you treat it as drop-in every week.",
    localized: {
      es: "Clase de salsa gratis el domingo a las 6 PM en Kite Street / Calle Sánchez (Chichiguas) con Academia Sabor Latino — no es Calle de las Sombrillas en San Felipe ni el café interior de Victrola; principiantes bienvenidos, confirma @kitestreetpop antes de tratarlo como drop-in semanal.",
      fr: "Cours de salsa gratuit dimanche à 18 h sur Kite Street / Calle Sánchez (Chichiguas) avec Academia Sabor Latino — pas Umbrella Street sur San Felipe ni le café intérieur Victrola ; débutants bienvenus, confirmez @kitestreetpop avant de le traiter comme un drop-in hebdo.",
    },
    priceFeel: "free",
    priceNote: "Free class — no cover on flyer · @kitestreetpop",
    priceNoteLocalized: {
      es: "Clase gratis — sin cover en el flyer · @kitestreetpop",
      fr: "Cours gratuit — pas de cover sur l’affiche · @kitestreetpop",
    },
    attribution:
      "POP research · @kitestreetpop × Academia de Baile Sabor Latino",
    researchNotes:
      "Editor flyer + IG @kitestreetpop — Dom 4 Oct 2026 6:00 PM Clases Salsa GRATIS, Kite Street POP Puerto Plata, Academia de Baile Sabor Latino, Victrola 037 Special branding.",
    updatedAt: "2026-10-02T17:00:00.000Z",
  },
  {
    eventId: "feel-the-boom-marianna-kite-street-2026-10-16",
    body: "Paid Friday cardio-dance night under the Chichiguas kites — RD$800 cover with Marianna Chiroldy, not the free Sunday salsa class; pin Calle Sánchez Kite Street, not Umbrella Street.",
    localized: {
      es: "Noche de cardio dance de pago el viernes bajo las chichiguas — cover RD$800 con Marianna Chiroldy, no la clase de salsa gratis del domingo; pin Calle Sánchez Kite Street, no Calle de las Sombrillas.",
      fr: "Soirée cardio dance payante le vendredi sous les cerfs-volants — cover RD$800 avec Marianna Chiroldy, pas le cours de salsa gratuit du dimanche ; épinglez Calle Sánchez Kite Street, pas Umbrella Street.",
    },
    priceFeel: "moderate",
    priceNote: "Cover RD$800 on flyer · @marianna_chiroldi / @kitestreetpop",
    priceNoteLocalized: {
      es: "Cover RD$800 en el flyer · @marianna_chiroldi / @kitestreetpop",
      fr: "Cover RD$800 sur l’affiche · @marianna_chiroldi / @kitestreetpop",
    },
    attribution: "POP research · Feel the Boom / Marianna Chiroldy flyer",
    researchNotes:
      "Editor flyer VIE 16 OCT 7:00 PM KITE STREET RD$800 cover + bio slide @mannythetrainer / @marianna_chiroldi (caption said 17 Oct; flyer VIE 16 Oct wins).",
    updatedAt: "2026-10-03T14:00:00.000Z",
  },
  {
    eventId: "jennifer-nadal-pilates-anfiteatro-2026-10-24",
    body: "Paid 7 AM oceanfront Pilates at La Puntilla — RD$800 with Jennifer Nadal’s costaCORE, not a free Malecón stretch; amphitheater nights are sparse in renovation, so treat the flyer date as the send.",
    localized: {
      es: "Pilates de pago a las 7 AM frente al mar en La Puntilla — RD$800 con costaCORE de Jennifer Nadal, no un estiramiento gratis del Malecón; las noches del anfiteatro son escasas en renovación, así que manda con la fecha del flyer.",
      fr: "Pilates payant à 7 h face à l’océan à La Puntilla — RD$800 avec costaCORE de Jennifer Nadal, pas un étirement gratuit du Malecón ; les soirées de l’amphithéâtre sont rares en rénovation, donc envoyez avec la date du flyer.",
    },
    priceFeel: "moderate",
    priceNote: "Cover RD$800 on flyer · @mannythetrainer / Jennifer Nadal",
    priceNoteLocalized: {
      es: "Cover RD$800 en el flyer · @mannythetrainer / Jennifer Nadal",
      fr: "Cover RD$800 sur l’affiche · @mannythetrainer / Jennifer Nadal",
    },
    attribution: "POP research · Jennifer Nadal Pilates / costaCORE flyer",
    researchNotes:
      "Editor flyer SÁB 24 OCT 7:00 AM ANFITEATRO RD$800 + bio slide @mannythetrainer CONOCE A JENNIFER costaCORE, puntilla, 24 de octubre 2026.",
    updatedAt: "2026-10-04T15:00:00.000Z",
  },
  {
    eventId: "jump-fit-rosa-beard-over-club-2026-10-31",
    body: "Halloween Saturday at Over Club stacks cycling, Feel the Boom, Jump Fit, welcome drinks, and DJ Yona/Pau into one Old School Party After Workout — still the steep RD$2,500 cover from the prior Jump Fit flyer; confirm the Over Beach Club pin before you treat it like a free Malecón bootcamp.",
    localized: {
      es: "El sábado de Halloween en Over Club junta cycling, Feel the Boom, Jump Fit, tragos de bienvenida y DJ Yona/Pau en un Old School Party After Workout — sigue el cover alto de RD$2,500 del flyer Jump Fit previo; confirma el pin de Over Beach Club antes de tratarlo como bootcamp gratis del Malecón.",
      fr: "Le samedi d’Halloween à Over Club enchaîne cycling, Feel the Boom, Jump Fit, boissons de bienvenue et DJ Yona/Pau en un Old School Party After Workout — toujours le cover élevé RD$2,500 du flyer Jump Fit précédent ; confirmez le pin Over Beach Club avant de le traiter comme bootcamp gratuit du Malecón.",
    },
    priceFeel: "upscale",
    priceNote: "Cover RD$2,500 on prior Jump Fit flyer · @mannythetrainer / Over Club",
    priceNoteLocalized: {
      es: "Cover RD$2,500 en el flyer Jump Fit previo · @mannythetrainer / Over Club",
      fr: "Cover RD$2,500 sur le flyer Jump Fit précédent · @mannythetrainer / Over Club",
    },
    attribution: "POP research · Manny The Trainer Old School Party After Workout flyer",
    researchNotes:
      "Editor flyer 31 DE OCTUBRE 6:00 PM OLD SCHOOL PARTY AFTER WORKOUT — DJ Yona, DJ Pau; cycling, Feel the Boom, Jump Fit, tragos de bienvenida, refrigerio. Venue not printed on new art; prior Jump Fit / Rosa Beard flyer same date/time Over Club RD$2,500 · @over_beach_club · +1 829-696-1910. Kept same event id.",
    updatedAt: "2026-10-21T22:30:00.000Z",
  },
  {
    eventId: "trillo-la-guaita-long-beach-2026-09-24",
    body: "Free 5:30 AM trail meetup at Long Beach with Puerto Plata Korre a Mil — not a race bib day; bring something to share after La Guaita kilometers, and expect wind on the eastern Malecón.",
    localized: {
      es: "Encuentro gratis de trillo a las 5:30 AM en Long Beach con Puerto Plata Korre a Mil — no es día de dorsal; trae algo para compartir después de los kilómetros por La Guaita, y espera brisa en el Malecón este.",
      fr: "Rendez-vous trail gratuit à 5 h 30 à Long Beach avec Puerto Plata Korre a Mil — pas un jour de dossard ; apportez quelque chose à partager après les kilomètres La Guaita, et attendez-vous au vent sur le Malecón est.",
    },
    priceFeel: "free",
    priceNote: "Free open run · bring something to share · @ptoptakorreamil",
    priceNoteLocalized: {
      es: "Corrida abierta gratis · trae algo para compartir · @ptoptakorreamil",
      fr: "Course ouverte gratuite · apportez quelque chose à partager · @ptoptakorreamil",
    },
    attribution: "POP research · Trillo en la Guaita flyer",
    researchNotes:
      "Editor flyer JUEVES 24 5:30 A.M. Long Beach meetup + IG @ptoptakorreamil caption Este jueves 24. Calendar: 24 Sep 2026 is Thursday (24 Oct 2026 is Saturday).",
    updatedAt: "2026-10-04T14:00:00.000Z",
  },
  {
    eventId: "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17",
    body: "Birthday bash with Cruzmonty and Ivano at Cigar Town on Luis Ginebra — not karaoke ladies night; no start time or cover on the flyer, so confirm doors on @cigartownpop / @cruzmonty / @ivanomusica before you pin it.",
    localized: {
      es: "Birthday bash con Cruzmonty e Ivano en Cigar Town en Luis Ginebra — no es karaoke ladies night; el flyer no trae hora ni cover, confirma puertas en @cigartownpop / @cruzmonty / @ivanomusica antes de clavarlo.",
      fr: "Birthday bash avec Cruzmonty et Ivano à Cigar Town sur Luis Ginebra — pas le karaoke ladies night ; l’affiche n’a ni heure ni cover, confirmez les portes sur @cigartownpop / @cruzmonty / @ivanomusica avant d’épingler.",
    },
    priceFeel: "varies",
    priceNote: "Cover / doors not on flyer — @cigartownpop · @cruzmonty · @ivanomusica",
    priceNoteLocalized: {
      es: "Cover / puertas no están en el flyer — @cigartownpop · @cruzmonty · @ivanomusica",
      fr: "Cover / portes absents de l’affiche — @cigartownpop · @cruzmonty · @ivanomusica",
    },
    attribution: "POP research · Cigar Town Pop · Cruzmonty & Ivano / Manuel Cocco flyer",
    researchNotes:
      "Editor flyer SÁBADO 17 DE OCTUBRE CRUZMONTY & IVANO MANUEL COCCO BIRTHDAY BASH; Av. Luis Ginebra No. 56; sponsors Campos / Cigar Town / Brugal. IG @cigartownpop caption · @cruzmonty · @ivanomusica. No start time or cover on art. Flyer -v2 adds Ivano.",
    updatedAt: "2026-10-13T15:00:00.000Z",
  },
  {
    eventId: "lizandro-diaz-grand-prix-2026-10-02",
    body: "Free Friday accordion live with Lizandro Díaz at Grand Prix in La Javilla — same Manolo Tavarez / Bomba pin as Thursday stripper and Saturday Bailable, not a Playa Dorada mall night; confirm doors on @grandprixrd.",
    localized: {
      es: "Viernes gratis de acordeón en vivo con Lizandro Díaz en Grand Prix en La Javilla — el mismo pin Manolo Tavarez / Bomba que el jueves stripper y el Sábado Bailable, no una noche de mall en Playa Dorada; confirma puertas en @grandprixrd.",
      fr: "Vendredi gratuit d’accordéon live avec Lizandro Díaz au Grand Prix à La Javilla — même pin Manolo Tavarez / Bomba que le jeudi stripper et le Sábado Bailable, pas une soirée mall Playa Dorada ; confirmez les portes sur @grandprixrd.",
    },
    priceFeel: "free",
    priceNote: "Free show on flyer — pay drinks; @grandprixrd",
    priceNoteLocalized: {
      es: "Show gratis en el flyer — pagas tragos; @grandprixrd",
      fr: "Show gratuit sur l’affiche — payez les boissons ; @grandprixrd",
    },
    attribution: "POP research · @grandprixrd Lizandro Díaz flyer",
    researchNotes:
      "Editor flyer — Vie 2 Oct 2026 SHOW EN VIVO GRATIS Lizandro Díaz, Grand Prix Smart Shop, La Javilla Puerto Plata. No start time on art.",
    updatedAt: "2026-10-02T19:00:00.000Z",
  },
  {
    eventId: "petit-francois-halloween-2026-10-30",
    body: "Halloween Friday at the El Pueblito beach bar with DJ, karaoke, and an RD$5,000 best-costume prize — not Twenty Disco’s Luis Brown the same night and not their weekly Limoncello karaoke Fridays; reserve +1 829 492 2910 if you want a table by the sea.",
    localized: {
      es: "Viernes de Halloween en el beach bar de El Pueblito con DJ, karaoke y premio de RD$5,000 al mejor disfraz — no es Luis Brown en Twenty Disco la misma noche ni el karaoke Limoncello semanal; reserva +1 829 492 2910 si quieres mesa frente al mar.",
      fr: "Vendredi Halloween au beach bar d’El Pueblito avec DJ, karaoké et prix RD$5,000 pour le meilleur costume — pas Luis Brown au Twenty Disco la même nuit ni le karaoké Limoncello hebdo ; réservez +1 829 492 2910 pour une table face à la mer.",
    },
    priceFeel: "free",
    priceNote:
      "No cover on flyer — pay food/drinks; RD$5,000 costume prize; +1 829 492 2910",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — pagas comida/tragos; premio disfraz RD$5,000; +1 829 492 2910",
      fr: "Pas de cover sur l’affiche — payez nourriture/boissons ; prix costume RD$5,000 ; +1 829 492 2910",
    },
    attribution: "POP research · @lepetitfrancois.rd Halloween Night flyer",
    researchNotes:
      "Editor flyer + IG @lepetitfrancois.rd — Vie 30 Oct Halloween Night, DJ, Karaoke Night, Decoración Especial, Premio para el mejor disfraz $5,000. El Pueblito Puerto Plata. No cover/time on art.",
    updatedAt: "2026-10-05T13:00:00.000Z",
  },
  {
    eventId: "petit-francois-canadian-thanksgiving-2026-10-12",
    body: "Monday Canadian Thanksgiving set menu at the El Pueblito beach bar — Filet Maître d'Hôtel with house wine and dessert for RD$1,400, not Friday karaoke or Halloween costume night; call +1 829 492 2910 to lock a table before walk-up fills.",
    localized: {
      es: "Lunes de menú Thanksgiving canadiense en el beach bar de El Pueblito — filete Maître d'Hôtel con vino de la casa y postre por RD$1,400, no es el karaoke de viernes ni la noche de disfraces de Halloween; llama +1 829 492 2910 para asegurar mesa antes de que se llene walk-up.",
      fr: "Lundi menu Action de grâce canadienne au beach bar d’El Pueblito — filet maître d’hôtel avec vin maison et dessert à RD$1,400, pas le karaoké du vendredi ni la soirée costumes d’Halloween ; appelez +1 829 492 2910 pour réserver avant le walk-up.",
    },
    priceFeel: "moderate",
    priceNote: "RD$1,400 pp — filet + house wine + dessert; reserve +1 829 492 2910",
    priceNoteLocalized: {
      es: "RD$1,400 p/p — filete + vino de la casa + postre; reserva +1 829 492 2910",
      fr: "RD$1,400 p/p — filet + vin maison + dessert ; réservez +1 829 492 2910",
    },
    attribution:
      "POP research · @lepetitfrancois.rd Canadian Thanksgiving flyer (EN/ES/FR)",
    researchNotes:
      "Editor flyers EN/ES/FR — Mon 12 Oct Canadian Thanksgiving / Thanksgiving canadiense / Action de grâce canadienne. Filet Maître d'Hôtel + house wine + dessert, RD$1,400 pp. Reserve table. El Pueblito / Playa Chaparral. No start time on art.",
    updatedAt: "2026-10-12T12:00:00.000Z",
  },
  {
    eventId: "twenty-disco-luis-brown-2026-10-30",
    body: "Friday Luis Brown live at Playa Dorada Mall — not Le Petit François Halloween karaoke the same date and not Paradise In Hell Saturday with Jhon Parra; cover isn’t on the flyer, so pin @twenty_disco_lounge or call 829-566-7071 before you treat it like free-cover Tanque Fridays.",
    localized: {
      es: "Viernes con Luis Brown en vivo en Playa Dorada Mall — no es el Halloween karaoke de Le Petit François la misma fecha ni Paradise In Hell el sábado con Jhon Parra; el cover no está en el flyer, así que pin @twenty_disco_lounge o llama 829-566-7071 antes de tratarlo como los viernes free cover de Tanque.",
      fr: "Vendredi Luis Brown live à Playa Dorada Mall — pas le Halloween karaoké de Le Petit François le même jour ni Paradise In Hell samedi avec Jhon Parra ; le cover n’est pas sur l’affiche, donc épinglez @twenty_disco_lounge ou appelez 829-566-7071 avant de le traiter comme les vendredis free cover Tanque.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on flyer — confirm @twenty_disco_lounge / 829-566-7071; budget mall-disco drinks",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @twenty_disco_lounge / 829-566-7071; presupuesta tragos de disco del mall",
      fr: "Cover absent de l’affiche — confirmez @twenty_disco_lounge / 829-566-7071 ; budgétez les boissons disco du mall",
    },
    attribution:
      "POP research · PC Entertainments × Twenty Disco Luis Brown flyer",
    researchNotes:
      "Editor flyer + IG @twenty_disco_lounge — Vie 30 Oct Luis Brown, PC Entertainments, Twenty Disco & Lounge Playa Dorada Mall. Caption phone 829-566-7071. No cover/price on art.",
    updatedAt: "2026-10-05T14:00:00.000Z",
  },
  {
    eventId: "groundzero-halloween-2026-10-30",
    body: "Halloween costume contest on the Puerto Plata–Sosúa highway opposite the airport — 1st RD$15k / 2nd RD$10k / 3rd RD$5k, RD$1,000 to compete; not Petit François karaoke, Twenty’s Luis Brown, or Latin Disco Halloween the same Friday, and not whisky Viernes Locos (paused for this billed night).",
    localized: {
      es: "Concurso de disfraces de Halloween en la carretera Puerto Plata–Sosúa frente al aeropuerto — 1er RD$15k / 2do RD$10k / 3er RD$5k, RD$1,000 para concursar; no es el karaoke de Petit François, Luis Brown en Twenty ni el Halloween de Latin Disco el mismo viernes, ni el Viernes Locos de whisky (pausado por esta noche con cartel).",
      fr: "Concours de costumes Halloween sur la route Puerto Plata–Sosúa face à l’aéroport — 1er RD$15k / 2e RD$10k / 3e RD$5k, RD$1,000 pour concourir ; pas le karaoké Petit François, Luis Brown au Twenty ni l’Halloween Latin Disco le même vendredi, ni le Viernes Locos whisky (en pause pour cette nuit à l’affiche).",
    },
    priceFeel: "varies",
    priceNote:
      "RD$1,000 to compete · door cover not on flyer — WhatsApp 849-465-1313",
    priceNoteLocalized: {
      es: "RD$1,000 para concursar · cover de puerta no está en el flyer — WhatsApp 849-465-1313",
      fr: "RD$1,000 pour concourir · cover de porte absent de l’affiche — WhatsApp 849-465-1313",
    },
    attribution:
      "POP research · @groundzero_disco Halloween costume contest flyer + prize IG post",
    researchNotes:
      "Editor flyer clown HALLOWEEN Vie 30 Oct Premio al mejor disfraz RD$15,000 + IG caption 1er 15k / 2do 10k / 3er 5k / RD$1,000 para concursar; replaces prior Una Noche de Terror art; Viernes Locos series date bumped to 2026-11-13 (skip Oct 30 + Nov 6 Bulin 47).",
    updatedAt: "2026-10-25T23:30:00.000Z",
  },
  {
    eventId: "ivan-garcia-cafe-opera-codigo-clown-2026-10-31",
    body: "16+ FENATE lyric night at 7:00 PM on Juan Bosch #72 — classic arias with stage acting, not Eulogio Badía on the 24th and not a costume club bill at Twenty Disco the same Saturday. Price isn’t on the poster, so RSVP 809-261-7393 before you walk up.",
    localized: {
      es: "Noche lírica FENATE +16 a las 7:00 PM en Juan Bosch #72 — arias clásicas con actuación, no Eulogio Badía del 24 ni una noche de club/disfraces en Twenty Disco el mismo sábado. El precio no está en el cartel, así que RSVP 809-261-7393 antes de llegar walk-up.",
      fr: "Soirée lyrique FENATE 16+ à 19 h au 72 Juan Bosch — arias classiques et jeu, pas Eulogio Badía du 24 ni une soirée club/costumes au Twenty Disco le même samedi. Le prix n’est pas sur l’affiche : RSVP 809-261-7393 avant d’arriver walk-up.",
    },
    priceFeel: "varies",
    priceNote: "RSVP 809-261-7393 — confirm tickets @teatroivangarcia",
    priceNoteLocalized: {
      es: "RSVP 809-261-7393 — confirma boletas @teatroivangarcia",
      fr: "RSVP 809-261-7393 — confirmez billets @teatroivangarcia",
    },
    attribution: "POP research · @teatroivangarcia Café Ópera Código Clown flyer",
    researchNotes:
      "Official FENATE poster — Sáb 31 Oct 7:00 PM Café Ópera Código Clown, público adultos +16, Teatro Escuela Iván García. No ticket price on art.",
    updatedAt: "2026-10-05T16:00:00.000Z",
  },
  {
    eventId: "parada-choco-banditalia-2026-10-06",
    body: "BandItalia on the Sosúa–Cabarete corridor aperitivo — free finger food at the table opposite Ocean Village; RSVP 809-804-2510 so you don’t lose the 5–7 PM window to a walk-up crowd.",
    localized: {
      es: "BandItalia en el aperitivo del corredor Sosúa–Cabarete — finger food gratis en la mesa frente a Ocean Village; RSVP 809-804-2510 para no perder la ventana 5–7 PM ante el walk-up.",
      fr: "BandItalia à l’apéritivo du corridor Sosúa–Cabarete — finger food offert à table face à Ocean Village ; RSVP 809-804-2510 pour ne pas perdre la fenêtre 17 h–19 h face au walk-up.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — pay for Swiss-Italian dining; RSVP +1 809-804-2510",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida suizo-italiana; RSVP +1 809-804-2510",
      fr: "Pas de cover — vous payez le repas suisse-italien ; RSVP +1 809-804-2510",
    },
    attribution: "POP research · @paradaelchoco BandItalia aperitivo flyer",
    researchNotes:
      "Editor flyer — Tue 6 Oct 2026 5–7 PM BandItalia International at Parada Choco / House of Music, Plaza Buen Gusto Sosúa–Cabarete opposite Ocean Village; free finger food; RSVP +1 809 804 2510. Better-quality brand flyer used as hero.",
    updatedAt: "2026-10-06T13:00:00.000Z",
  },
  {
    eventId: "disco-club-gogo-dancers-2026-10-08",
    body: "Another Thursday gogo night at Latin Disco Club by the Brugal depots — Oct 8 flyer, not the Oct 1 On Fire date; cover isn’t printed, so confirm @latindiscoclubpp before you treat doors as walk-in.",
    localized: {
      es: "Otro jueves de gogo en Latin Disco Club frente a los depósitos Brugal — flyer del 8 oct, no la fecha On Fire del 1 oct; el cover no está impreso, confirma @latindiscoclubpp antes de asumir walk-in.",
      fr: "Encore un jeudi gogo au Latin Disco Club face aux dépôts Brugal — affiche du 8 oct, pas la date On Fire du 1er oct ; le cover n’est pas imprimé, confirmez @latindiscoclubpp avant d’assumer walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @latindiscoclubpp",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @latindiscoclubpp",
      fr: "Cover absent de l’affiche — confirmez @latindiscoclubpp",
    },
    attribution: "POP research · @latindiscoclubpp GOGO Dancers flyer",
    researchNotes:
      "Editor flyer — Jue 08 Oct GOGO Dancers at Latin Disco Club. No phone/cover/time on art.",
    updatedAt: "2026-10-06T14:00:00.000Z",
  },
  {
    eventId: "disco-club-viernes-salsero-2026-10-09",
    body: "House salsa Friday at Latin Disco Club by the Brugal depots — descarga energy, not Thursday gogo; cover isn’t printed, so call 829-563-9469 before you treat doors as walk-in.",
    localized: {
      es: "Viernes de salsa de casa en Latin Disco Club frente a Brugal — energía de descarga, no el gogo del jueves; el cover no está impreso, llama al 829-563-9469 antes de asumir walk-in.",
      fr: "Vendredi salsa maison au Latin Disco Club face à Brugal — énergie descarga, pas le gogo du jeudi ; le cover n’est pas imprimé, appelez le 829-563-9469 avant d’assumer walk-in.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — 829-563-9469 / @latindiscoclubpp",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — 829-563-9469 / @latindiscoclubpp",
      fr: "Cover absent de l’affiche — 829-563-9469 / @latindiscoclubpp",
    },
    attribution: "POP research · @latindiscoclubpp Viernes Salsero flyer",
    researchNotes:
      "Editor IG @latindiscoclubpp — Viernes Salsero flyer + caption: Latín Disco Club presenta, mejor descarga de salsa, Av. Circunvalación Sur frente depósitos Brugal, info 829-563-9469. No cover/start time/age on art. Not adult-entertainment bill — no ageHint.",
    updatedAt: "2026-10-09T23:00:00.000Z",
  },
  {
    eventId: "natura-cabana-halloween-2026-10-31",
    body: "Eco-resort dinner Halloween at Natura Restaurant from 6:30 PM — costumes with 1st–3rd prizes and a spooky cocktail, not Aura’s Cabarete Bay RD$20k costume party the same Saturday; RSVP tables on +1 849-214-7010 before you assume walk-in.",
    localized: {
      es: "Halloween de cena en eco-resort en Natura Restaurant desde las 6:30 PM — disfraces con premios 1.º–3.º y cóctel spooky, no la fiesta de disfraces RD$20k de Aura en bahía Cabarete el mismo sábado; RSVP mesas al +1 849-214-7010 antes de asumir walk-in.",
      fr: "Halloween dîner éco-resort au Natura Restaurant dès 18 h 30 — costumes avec prix 1er–3e et cocktail spooky, pas la fête costumes RD$20k d’Aura sur la baie de Cabarete le même samedi ; RSVP tables au +1 849-214-7010 avant d’assumer walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover/menu not on flyer — RSVP +1 849-214-7010 / naturacabana.com",
    priceNoteLocalized: {
      es: "Cover/menú no está en el flyer — RSVP +1 849-214-7010 / naturacabana.com",
      fr: "Cover/menu absents de l’affiche — RSVP +1 849-214-7010 / naturacabana.com",
    },
    attribution: "POP research · Natura Cabana Halloween flyer",
    researchNotes:
      "Editor flyer — Sat 31 Oct 2026 from 6:30 PM Halloween at Natura Restaurant, Natura Cabana; bewitching flavors, spooky cocktail, costumes; prizes 1st/2nd/3rd; RSVP blank on art — use venue +1 849-214-7010 / naturacabana.com. Not adult-entertainment — no ageHint.",
    updatedAt: "2026-10-09T23:30:00.000Z",
  },
  {
    eventId: "blue-ice-halloween-chimbala-2026-10-31",
    body: "Chimbala Halloween at Blue Ice on Dr. Rosen for the re-launch weekend — RD$1,500 door, not the usual Saturday gogo and not Natura’s dinner costume night or Aura’s Cabarete Bay party the same Saturday; WhatsApp 829-797-7856 for a table.",
    localized: {
      es: "Halloween de Chimbala en Blue Ice en Dr. Rosen por el fin de semana de relanzamiento — puerta RD$1,500, no el gogo habitual de sábado ni la cena de disfraces de Natura ni la fiesta de Aura en bahía Cabarete el mismo sábado; WhatsApp 829-797-7856 para mesa.",
      fr: "Halloween Chimbala au Blue Ice sur Dr. Rosen pour le week-end de relance — porte RD$1,500, pas le gogo samedi habituel ni le dîner costumes de Natura ni la fête d’Aura sur la baie de Cabarete le même samedi ; WhatsApp 829-797-7856 pour une table.",
    },
    priceFeel: "moderate",
    priceNote: "Entrada RD$1,500 — WhatsApp 829-797-7856",
    priceNoteLocalized: {
      es: "Entrada RD$1,500 — WhatsApp 829-797-7856",
      fr: "Entrée RD$1,500 — WhatsApp 829-797-7856",
    },
    attribution: "POP research · @blueice_pianobar Halloween Chimbala flyer",
    researchNotes:
      "Editor flyer — Sáb 31 Oct Blue Ice Social Club / Piano Bar, Calle Dr Rosen Batey Sosúa, Chimbala, fin de semana de relanzamiento, entrada 1500, WhatsApp 829 797 7856. Not adult-entertainment bill — no ageHint.",
    updatedAt: "2026-10-09T23:45:00.000Z",
  },
  {
    eventId: "sosua-emprende-bazar-otono-2026-10-17",
    body: "Two-day merchants’ bazaar in Parque Las Flores — crafts, food, inflatables, and face painting for a family afternoon; vendor booth fees aren’t your entry cost, so walk the park and spend at stalls you like.",
    localized: {
      es: "Bazar de comerciantes de dos días en Parque Las Flores — artesanías, comida, inflables y pinta caritas para una tarde en familia; el costo de carpa no es tu entrada, camina el parque y gasta en los puestos que te gusten.",
      fr: "Bazar de commerçants sur deux jours au Parque Las Flores — artisanat, nourriture, structures gonflables et maquillage pour un après-midi famille ; le tarif stand n’est pas votre entrée, parcourez le parc et dépensez aux stands qui vous plaisent.",
    },
    priceFeel: "budget",
    priceNote: "Public browsing free — pay for food/stalls; vendor booths separate",
    priceNoteLocalized: {
      es: "Recorrido público gratis — pagas comida/puestos; carpas de vendedores aparte",
      fr: "Visite publique gratuite — payez nourriture/stands ; stands vendeurs à part",
    },
    attribution: "POP research · Asociación de Comerciantes Sosúa / Sosúa Emprende flyer",
    researchNotes:
      "Editor flyer + caption — Sáb 17–Dom 18 Oct 2026 9 AM–9 PM Parque Las Flores El Batey; family bazaar; ageHint family. Crowd place shot as event hero; plaza place shot on venue.",
    updatedAt: "2026-10-06T19:00:00.000Z",
  },
  {
    eventId: "elias-serulle-villa-taina-2026-10-24",
    body: "Stand-up Vol. 2 at Hotel Villa Taina with HARÚ and STARLYN on the bill — buy via Bandsintown before you treat the beach hotel as a free Serenade dinner night.",
    localized: {
      es: "Stand-up Vol. 2 en Hotel Villa Taina con HARÚ y STARLYN en cartel — compra en Bandsintown antes de tratar el hotel de playa como una cena Serenade gratis.",
      fr: "Stand-up Vol. 2 à l’Hotel Villa Taina avec HARÚ et STARLYN à l’affiche — achetez via Bandsintown avant de traiter l’hôtel plage comme un dîner Serenade gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Tickets via Bandsintown — confirm door; hotel +1 809-571-0722",
    priceNoteLocalized: {
      es: "Boletas vía Bandsintown — confirma puerta; hotel +1 809-571-0722",
      fr: "Billets via Bandsintown — confirmez porte ; hôtel +1 809-571-0722",
    },
    attribution: "POP research · Bandsintown e/108921175",
    researchNotes:
      "Bandsintown — Sat Oct 24 2026 7 PM AST, Hotel Villa Taina Cabarete, comedy Vol. 2 HARÚ · ELÍAS · STARLYN. Portrait hero editor-supplied.",
    updatedAt: "2026-10-06T20:00:00.000Z",
  },
  {
    eventId: "kaovanny-hard-rock-2026-11-20",
    body: "Kaovanny AGUA album-release at Hard Rock Sosúa — RD$500 door at 8:00 PM; downtown El Batey concert energy, not Natura’s dinner-table Agua Tour a week later.",
    localized: {
      es: "Lanzamiento AGUA de Kaovanny en Hard Rock Sosúa — RD$500 en puerta a las 8:00 PM; energía de concierto downtown El Batey, no el Agua Tour a mesa en Natura una semana después.",
      fr: "Sortie d’album AGUA de Kaovanny au Hard Rock Sosúa — RD$500 à la porte à 20 h ; énergie concert downtown El Batey, pas l’Agua Tour à table à Natura une semaine plus tard.",
    },
    priceFeel: "moderate",
    priceNote: "RD$500 cover — @hardrockcafepuertoplata / +1 849-505-7778",
    priceNoteLocalized: {
      es: "Cover RD$500 — @hardrockcafepuertoplata / +1 849-505-7778",
      fr: "Cover RD$500 — @hardrockcafepuertoplata / +1 849-505-7778",
    },
    attribution: "POP research · Hard Rock Puerto Plata Kaovanny AGUA flyer",
    researchNotes:
      "Editor flyer refresh — Fri Nov 20 2026 8:00 PM; RD$500; AGUA album release; Hard Rock Cafe Puerto Plata.",
    updatedAt: "2026-11-11T12:00:00.000Z",
  },
  {
    eventId: "kaovanny-agua-natura-cabana-2026-11-28",
    body: "Agua Live Tour acoustic night with a 4-piece and Juan Guivín — book the Natura table like the Sep bill; dinner-show pacing, not Hard Rock’s Nov 20 concert stage.",
    localized: {
      es: "Noche acústica Agua Live Tour con banda de 4 y Juan Guivín — reserva mesa en Natura como el cartel de sep; ritmo cena-show, no el escenario de concierto del Hard Rock el 20 nov.",
      fr: "Soirée acoustique Agua Live Tour avec un groupe de 4 et Juan Guivín — réservez la table Natura comme l’affiche de sep ; rythme dîner-show, pas la scène concert du Hard Rock le 20 nov.",
    },
    priceFeel: "moderate",
    priceNote: "No cover listed — budget dinner/drinks; book +1 849-214-7010",
    priceNoteLocalized: {
      es: "Sin cover publicado — presupuesta cena/tragos; reserva +1 849-214-7010",
      fr: "Pas de cover publié — budget dîner/boissons ; réservez +1 849-214-7010",
    },
    attribution: "POP research · Natura Cabana Kaovanny Agua Live Tour",
    researchNotes:
      "Editor flyer — Sat Nov 28 2026 7 PM Natura Cabana; Agua Live Tour / Afro Soul; 4-piece + Juan Guivín; hero `kaovanny-agua-natura-cabana-2026-11-28.jpg`.",
    updatedAt: "2026-10-06T22:00:00.000Z",
  },
  {
    eventId: "chiche-almonte-vinoteca-2026-10-17",
    body: "Free 10 PM accordion night at Hotel Marien's wine lounge — Chiche Almonte, not Zona Acapella's típico bill; same Costa Dorada complex as Kviar but Vinoteca bottles and lounge tables, not the casino disco.",
    localized: {
      es: "Noche de acordeón gratis a las 10 PM en la vinoteca del Hotel Marien — Chiche Almonte, no el típico de Zona Acapella; mismo complejo Costa Dorada que Kviar, pero aquí botellas y mesas de lounge, no el disco-casino.",
      fr: "Soirée accordéon gratuite à 22 h au lounge à vins de l'Hotel Marien — Chiche Almonte, pas le típico de Zona Acapella ; même complexe Costa Dorada que Kviar, mais ici bouteilles et tables lounge, pas le disco-casino.",
    },
    priceFeel: "moderate",
    priceNote:
      "Free entry · wine-bar tabs; +1 849-451-1197 · @vinotecamarienpp",
    priceNoteLocalized: {
      es: "Entrada gratis · cuenta de vinoteca; +1 849-451-1197 · @vinotecamarienpp",
      fr: "Entrée gratuite · addition bar à vins ; +1 849-451-1197 · @vinotecamarienpp",
    },
    attribution: "POP research · @vinotecamarienpp flyer",
    researchNotes:
      "Editor flyer — Sat 17 Oct 2026 from 10 PM, free entry, Vinoteca Wine House / Hotel Marien Costa Dorada; phone 849-451-1197. Hero is this night’s flyer (`chiche-almonte-vinoteca-2026-10-17-v2.jpg`).",
    updatedAt: "2026-10-06T23:00:00.000Z",
  },
  {
    eventId: "aura-cinema-abigail-2026-10-06",
    body: "Beach-club Abigail screening Tuesday 8 PM on Calle Principal — Aura Cinema, not POP Cinemas Playa Dorada; cover and seats aren’t on the flyer, so pin @auracabarete before you treat it like a free open-air night.",
    localized: {
      es: "Proyección de Abigail martes 8 PM en Calle Principal — Aura Cinema, no POP Cinemas Playa Dorada; cover y asientos no están en el flyer, así que confirma @auracabarete antes de tratarlo como noche al aire libre gratis.",
      fr: "Projection d’Abigail mardi 20 h sur Calle Principal — Aura Cinema, pas POP Cinemas Playa Dorada ; cover et places absents de l’affiche, confirmez @auracabarete avant de le traiter comme une soirée plein air gratuite.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on flyer — confirm @auracabarete / WhatsApp +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / WhatsApp +1 829-787-0140",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / WhatsApp +1 829-787-0140",
    },
    attribution: "POP research · @auracabarete Aura Cinema flyer",
    researchNotes:
      "Editor flyer — Aura Cinema, Martes 8 PM, película Abigail. No calendar date; seeded as Tue 6 Oct 2026 (upload day). Not a weekly recurring until series confirmed.",
    updatedAt: "2026-10-06T23:30:00.000Z",
  },
  {
    eventId: "mkni-after-party-villa-taina-2026-10-24",
    body: "Official dance after Cabarete Stand Up Vol. 2 — MKNI on the decks at Villa Taina once the comedy ends; not the 7 PM RD$600 table show and not a Serenade buffet night.",
    localized: {
      es: "Baile oficial después de Cabarete Stand Up Vol. 2 — MKNI en las decks de Villa Taina cuando termina la comedia; no es el show de mesa RD$600 a las 7 PM ni una noche buffet Serenade.",
      fr: "Danse officielle après Cabarete Stand Up Vol. 2 — MKNI aux platines de Villa Taina une fois la comédie finie ; pas le show table RD$600 à 19 h ni un buffet Serenade.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on flyer — confirm @cabaretestandup / @hotelvillataina · +1 809-571-0722",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @cabaretestandup / @hotelvillataina · +1 809-571-0722",
      fr: "Cover absent de l’affiche — confirmez @cabaretestandup / @hotelvillataina · +1 809-571-0722",
    },
    attribution: "POP research · @cabaretestandup MKNI after-party",
    researchNotes:
      "Editor IG @cabaretestandup — after party oficial with @davidmkni at @hotelvillataina after Stand Up; up to 20% stay discount. Date tied to Vol. 2 Sat 24 Oct 2026 (not upload day).",
    updatedAt: "2026-10-06T23:45:00.000Z",
  },
  {
    eventId: "rancho-catalina-halloween-trick-or-treat-2026-10-23",
    body: "Kids Halloween at the El Cupey ranch from 5 PM — trick-or-treat, cotton candy, magic show, and costume prizes; family afternoon, not Ground Zero’s Oct 30 club terror night.",
    localized: {
      es: "Halloween para niños en el rancho de El Cupey desde las 5 PM — trick-or-treat, algodón de azúcar, magia y premios de disfraz; tarde familiar, no la noche de terror de club del 30 oct en Ground Zero.",
      fr: "Halloween enfants au ranch d’El Cupey dès 17 h — trick-or-treat, barbe à papa, magie et prix costumes ; après-midi famille, pas la nuit club terror du 30 oct au Ground Zero.",
    },
    priceFeel: "moderate",
    priceNote: "No cover listed — budget ranch dining; +1 809-781-3737",
    priceNoteLocalized: {
      es: "Sin cover listado — presupuesta comida del rancho; +1 809-781-3737",
      fr: "Pas de cover listé — budget repas ranch ; +1 809-781-3737",
    },
    attribution: "POP research · @rancholacatalina Halloween Trick or Treat",
    researchNotes:
      "Editor IG @rancholacatalina — Vie 23 Oct 5 PM Trick or Treat kids afternoon: costumes, popcorn, cotton candy, characters, surprises, magic show, top-3 costume prizes. AgeHint family.",
    updatedAt: "2026-10-06T15:00:00.000Z",
  },
  {
    eventId: "somnia-06-after-dark-hard-rock-2026-11-06",
    body: "Somnia’s ticketed After Dark at Hard Rock El Batey — RD$1,000 first sale via the flyer sellers; same Friday as Ground Zero’s Bulin 47, so pick the downtown stage, not the airport-highway disco.",
    localized: {
      es: "After Dark con boleto de Somnia en Hard Rock El Batey — primera venta RD$1,000 con los vendedores del flyer; el mismo viernes que Bulin 47 en Ground Zero, así que elige el escenario downtown, no la disco de la carretera del aeropuerto.",
      fr: "After Dark billeté de Somnia au Hard Rock El Batey — première vente RD$1,000 via les vendeurs de l’affiche ; le même vendredi que Bulin 47 au Ground Zero, donc choisissez la scène downtown, pas la disco de la route aéroport.",
    },
    priceFeel: "moderate",
    priceNote: "First sale RD$1,000 — sellers on flyer; venue +1 849-505-7778",
    priceNoteLocalized: {
      es: "Primera venta RD$1,000 — vendedores en el flyer; venue +1 849-505-7778",
      fr: "Première vente RD$1,000 — vendeurs sur l’affiche ; lieu +1 849-505-7778",
    },
    attribution: "POP research · Somnia Events 06 After Dark flyer",
    researchNotes:
      "Editor flyer — Nov 6 Somnia 06 After Dark at Hard Rock Sosúa Puerto Plata; first sale $1,000; sellers Bernard Pérez / Michelle Saiz / Mariana Ovalles / Juan De Lemos / Job Rojas / Sergio Jiménez / Guillermo Fernandez.",
    updatedAt: "2026-10-06T16:00:00.000Z",
  },
  {
    eventId: "groundzero-bulin47-2026-11-06",
    body: "Bulin 47 live for Carla Peppel’s birthday at Ground Zero on the airport highway — not Somnia’s Hard Rock After Dark the same Friday; cover isn’t on the flyer, so WhatsApp 849-465-1313 before you walk up.",
    localized: {
      es: "Bulin 47 en vivo por el cumpleaños de Carla Peppel en Ground Zero en la carretera del aeropuerto — no es el After Dark de Somnia en Hard Rock el mismo viernes; el cover no está en el flyer, así que WhatsApp 849-465-1313 antes de llegar walk-up.",
      fr: "Bulin 47 en live pour l’anniversaire de Carla Peppel au Ground Zero sur la route aéroport — pas l’After Dark de Somnia au Hard Rock le même vendredi ; le cover n’est pas sur l’affiche, donc WhatsApp 849-465-1313 avant d’arriver walk-up.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — WhatsApp 849-465-1313",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — WhatsApp 849-465-1313",
      fr: "Cover absent de l’affiche — WhatsApp 849-465-1313",
    },
    attribution: "POP research · @groundzero_disco Bulin 47 flyer",
    researchNotes:
      "Editor flyer + IG @groundzero_disco — Vie 06 Nov Bulin 47 / Bun47 en vivo, cumpleaños Carla Peppel, reservas 849-465-1313. No cover/time on art.",
    updatedAt: "2026-10-06T17:00:00.000Z",
  },
  {
    eventId: "masters-surf-reunion-10-2026",
    body: "Four-day masters reunion on Encuentro sand — Fri opening at Natura Cabana, then heats and sunset parties at Coconuts; register via @MastersSurfReunionRD before slots go, this isn’t a casual beach hang.",
    localized: {
      es: "Reunión de masters de cuatro días en la arena de Encuentro — apertura el vie en Natura Cabana, luego heats y fiestas al atardecer en Coconuts; inscríbete vía @MastersSurfReunionRD antes de que se llenen los cupos, no es un hangout de playa casual.",
      fr: "Réunion masters de quatre jours sur le sable d’Encuentro — ouverture ven à Natura Cabana, puis heats et fêtes au coucher du soleil chez Coconuts ; inscrivez-vous via @MastersSurfReunionRD avant que les places partent, ce n’est pas un hangout plage casual.",
    },
    priceFeel: "varies",
    priceNote:
      "Competitor slots via @MastersSurfReunionRD — US$13,000 prize pool; spectator hang at Coconuts",
    priceNoteLocalized: {
      es: "Cupos de competencia vía @MastersSurfReunionRD — US$13,000 en premios; público en Coconuts",
      fr: "Places compétiteurs via @MastersSurfReunionRD — 13 000 US$ de prize money ; public chez Coconuts",
    },
    attribution: "POP research · @MastersSurfReunionRD #10 itinerary",
    researchNotes:
      "Editor itinerary flyer Nov 6–9 2026: Fri 5 PM Natura Cabana Perla Marina opening; Sat–Mon Coconuts Playa Encuentro heats/parties/awards. Venue seeded coconuts-playa-encuentro; gallery slides link Natura vs Coconuts.",
    updatedAt: "2026-10-05T16:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-bandoleras-2026-10-09",
    body: "Ladies Friday on Luis Ginebra with Jhon Parra — free drinks for women until 11 PM is the hook; RSVP (809) 781-8677 before you treat Ambar as walk-in, and don’t confuse it with Mecla’o’s same-street rooftop.",
    localized: {
      es: "Viernes de chicas en Luis Ginebra con Jhon Parra — tragos gratis para mujeres hasta las 11 PM es el gancho; RSVP (809) 781-8677 antes de tratar Ambar como walk-in, y no lo confundas con el rooftop de Mecla’o en la misma calle.",
      fr: "Vendredi dames sur Luis Ginebra avec Jhon Parra — verres gratuits pour les femmes jusqu’à 23 h est l’accroche ; RSVP (809) 781-8677 avant de traiter Ambar comme walk-in, et ne confondez pas avec le rooftop Mecla’o dans la même rue.",
    },
    priceFeel: "varies",
    priceNote:
      "Free drinks for ladies until 11 PM — other cover/pricing confirm with lounge",
    priceNoteLocalized: {
      es: "Tragos gratis para chicas hasta las 11 PM — cover/otros precios confirma con el lounge",
      fr: "Verres gratuits pour les dames jusqu’à 23 h — cover/autres prix à confirmer avec le lounge",
    },
    attribution: "POP research · @ambarloungepop",
    researchNotes:
      "Editor flyer + IG caption @ambarloungepop — Vie 9 Oct Bandoleras Friday, beats by @djhxnparra, free drinks ladies until 11 PM, RSVP 809-781-8677. Vocatus co-brand on Stories banner.",
    updatedAt: "2026-10-07T17:00:00.000Z",
  },
  {
    eventId: "waterfront-sosua-jazz-collective-2026-10-09",
    body: "Named Sosua Jazz Collective on Waterfront’s Friday Playa Alicia rail at 7 PM — book the bay table; this is dinner-jazz in El Batey, not Natura Cabana’s Saturday ensemble slot.",
    localized: {
      es: "Sosua Jazz Collective nominado en la baranda del viernes de Waterfront en Playa Alicia a las 7 PM — reserva la mesa de bahía; es jazz-cena en El Batey, no el slot de sábado de Natura Cabana.",
      fr: "Sosua Jazz Collective nommé sur la rambarde du vendredi au Waterfront Playa Alicia à 19 h — réservez la table baie ; c’est jazz-dîner à El Batey, pas le créneau samedi de Natura Cabana.",
    },
    priceFeel: "moderate",
    priceNote: "Dinner + drinks — reserve +1 809-571-3024 / @waterfrontplayaalicia",
    priceNoteLocalized: {
      es: "Cena + tragos — reserva +1 809-571-3024 / @waterfrontplayaalicia",
      fr: "Dîner + boissons — réservez +1 809-571-3024 / @waterfrontplayaalicia",
    },
    attribution: "POP research · Waterfront Live Jazz by the sea flyer",
    researchNotes:
      "Editor flyer — Live Jazz by the sea, Sosua Jazz Collective, WATERFRONT PLAYA ALICIA, Saturday 09 · 7:00 PM on art; Oct 9 2026 is Friday and Waterfront’s standing jazz night is Friday — seeded 2026-10-09 7 PM.",
    updatedAt: "2026-10-07T12:00:00.000Z",
  },
  {
    eventId: "twenty-disco-aventura-edition-2026-10-10",
    body: "Aventura-themed Saturday inside Playa Dorada Mall with Luna / Estrella / Soky — pin Twenty Disco Lounge, not Latin Disco Club across town; cover isn’t on the flyer so check @twenty_disco_lounge before you dress for the mall.",
    localized: {
      es: "Sábado temático Aventura dentro de Playa Dorada Mall con Luna / Estrella / Soky — pin Twenty Disco Lounge, no Latin Disco Club al otro lado de la ciudad; el cover no está en el flyer, así que chequea @twenty_disco_lounge antes de vestirte para el mall.",
      fr: "Samedi thématique Aventura dans Playa Dorada Mall avec Luna / Estrella / Soky — épinglez Twenty Disco Lounge, pas Latin Disco Club de l’autre côté de la ville ; le cover n’est pas sur l’affiche, donc vérifiez @twenty_disco_lounge avant de vous habiller pour le mall.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — @twenty_disco_lounge",
      fr: "Cover absent de l’affiche — @twenty_disco_lounge",
    },
    attribution: "POP research · Twenty Disco Club Edition Aventura flyer",
    researchNotes:
      "Editor flyer — SÁBADO 10 TWENTY DISCO CLUB EDITION Aventura, LUNA / ESTRELLA / SOKY, Playa Dorada Mall Puerto Plata RD; Luna Pro Eventos + Brugal.",
    updatedAt: "2026-10-07T13:00:00.000Z",
  },
  {
    eventId: "emileni-francisco-rancho-catalina-2026-10-11",
    body: "Sunday 2:30 PM ranch live with Emileni Francisco — same no-cover El Cupey lunch slot as the recent Catalina Sundays; book a table if you want the set with the meal, not standing room only.",
    localized: {
      es: "Domingo 2:30 PM en vivo en el rancho con Emileni Francisco — el mismo slot sin cover de almuerzo en El Cupey que los domingos recientes de Catalina; reserva mesa si quieres el set con la comida, no solo de pie.",
      fr: "Dimanche 14 h 30 live au ranch avec Emileni Francisco — même créneau déjeuner sans cover à El Cupey que les dimanches Catalina récents ; réservez une table si vous voulez le set avec le repas, pas seulement debout.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — paga la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · Emileni Francisco flyer",
    researchNotes:
      "Editor flyer — OCT. 11 Música en Vivo EMILENI FRANCISCO 2:30PM | NO COVER; RESTAURANT header cropped; matches Rancho La Catalina Sunday 2:30 series pattern.",
    updatedAt: "2026-10-07T14:00:00.000Z",
  },
  {
    eventId: "kite-street-bachata-sabor-latino-2026-10-11",
    body: "Free Sunday 6 PM bachata on Calle Sánchez Kite Street with Academia Sabor Latino — same Chichiguas outdoor class format as the Oct 4 salsa night, not Umbrella Street and not Victrola’s indoor café.",
    localized: {
      es: "Bachata gratis el domingo a las 6 PM en Kite Street / Calle Sánchez con Academia Sabor Latino — el mismo formato de clase al aire libre en Chichiguas que la salsa del 4 oct, no Calle de las Sombrillas ni el café interior de Victrola.",
      fr: "Bachata gratuite dimanche à 18 h sur Kite Street / Calle Sánchez avec Academia Sabor Latino — même format de cours outdoor Chichiguas que la salsa du 4 oct, pas Umbrella Street ni le café intérieur Victrola.",
    },
    priceFeel: "free",
    priceNote: "Free class — no cover on flyer · @kitestreetpop",
    priceNoteLocalized: {
      es: "Clase gratis — sin cover en el flyer · @kitestreetpop",
      fr: "Cours gratuit — pas de cover sur l’affiche · @kitestreetpop",
    },
    attribution:
      "POP research · @kitestreetpop × Academia de Baile Sabor Latino",
    researchNotes:
      "Editor flyer — DOM 11 OCT 6:00 PM Clases de Bachata GRATIS, Kite Street Pop, Victrola 037 Arte Cafe + Academia de Baile Sabor Latino logos.",
    updatedAt: "2026-10-07T15:00:00.000Z",
  },
  {
    eventId: "lizandro-diaz-luna-lounge-2026-10-11",
    body: "Sunday típica accordion night behind Plaza Amapola with El 4tetazo — not Lizandro’s free Grand Prix Friday in La Javilla; cover isn’t printed, so check @lunaloungelcb before you roll up at 8.",
    localized: {
      es: "Domingo de típica con acordeón detrás de Plaza Amapola con El 4tetazo — no es el viernes gratis de Lizandro en Grand Prix en La Javilla; el cover no está impreso, así que chequea @lunaloungelcb antes de llegar a las 8.",
      fr: "Dimanche típica accordéon derrière Plaza Amapola avec El 4tetazo — pas le vendredi gratuit de Lizandro au Grand Prix à La Javilla ; le cover n’est pas imprimé, donc vérifiez @lunaloungelcb avant d’arriver à 20 h.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — @lunaloungelcb",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — @lunaloungelcb",
      fr: "Cover absent de l’affiche — @lunaloungelcb",
    },
    attribution: "POP research · @lunaloungelcb Lizandro Díaz 4tetazo flyer",
    researchNotes:
      "Editor flyer + IG @lunaloungelcb — Dom 11 Oct desde 8 PM El 4tetazo de Lizandro Díaz, Luna Disco Bar, Av. Luis Ginebra #42 detrás Plaza Amapola; pura típica.",
    updatedAt: "2026-10-07T16:00:00.000Z",
  },
  {
    eventId: "twenty-disco-friday-dj-yosma-2026-10-09",
    body: "Free-cover Friday inside Playa Dorada Mall with DJ Yosma — pin Twenty Disco Lounge, not Mecla'o's same-night Yosma reggaetón on Luis Ginebra; save Aventura Edition for Saturday if that's your mall crew.",
    localized: {
      es: "Viernes sin cover dentro de Playa Dorada Mall con DJ Yosma — pin Twenty Disco Lounge, no el reggaetón de Mecla'o la misma noche con Yosma en Luis Ginebra; guarda Aventura Edition para el sábado si ese es tu crew del mall.",
      fr: "Vendredi sans cover dans Playa Dorada Mall avec DJ Yosma — épinglez Twenty Disco Lounge, pas le reggaetón de Mecla'o la même nuit avec Yosma sur Luis Ginebra ; gardez Aventura Edition pour samedi si c’est votre crew du mall.",
    },
    priceFeel: "free",
    priceNote: "No cover on flyer — @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — @twenty_disco_lounge",
      fr: "Pas de cover sur l’affiche — @twenty_disco_lounge",
    },
    attribution: "POP research · Twenty Disco Friday Night DJ Yosma flyer",
    researchNotes:
      "Editor flyer + IG @twenty_disco_lounge — VIE 09 OCT Friday Night, BEATS BY DJ YOSMA, NO COVER; caption Lo que pasa en Twenty.",
    updatedAt: "2026-10-08T16:00:00.000Z",
  },
  {
    eventId: "meclao-reggaeton-dj-yosma-2026-10-09",
    body: "Rooftop reggaetón on Luis Ginebra 49 with Yosma — not the free-cover Twenty set at Playa Dorada Mall the same Friday; reserve 829-674-7028 if you want a table before the urbano crowd fills the terrace.",
    localized: {
      es: "Reggaetón en el rooftop de Luis Ginebra 49 con Yosma — no es el set sin cover de Twenty en Playa Dorada Mall el mismo viernes; reserva 829-674-7028 si quieres mesa antes de que el crowd urbano llene la terraza.",
      fr: "Reggaetón sur le rooftop Luis Ginebra 49 avec Yosma — pas le set gratis de Twenty à Playa Dorada Mall le même vendredi ; réservez 829-674-7028 si vous voulez une table avant que le crowd urbano remplisse la terrasse.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — reservas 829-674-7028 / @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reservas 829-674-7028 / @meclaorooftop",
      fr: "Cover absent de l’affiche — résas 829-674-7028 / @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop Noche de Reggaetón flyer",
    researchNotes:
      "Editor flyer + IG @meclaorooftop — Vie 09 Oct DJ Yosma, reggaetón toda la noche, dress code URBANO, Reservas 829-674-7028; Av. Luis Ginebra No. 49.",
    updatedAt: "2026-10-08T15:00:00.000Z",
  },
  {
    eventId: "meclao-tulum-after-dark-sebastian-crozz-2026-10-10",
    body: "Saturday Tulum After Dark with Sebastian Crozz on the Luis Ginebra 49 rooftop — not Ambar’s Perreo Negro with Yona Ramz the same night at No. 45, and not Twenty’s Aventura Edition at the mall; reserve 809-974-7098, cover isn’t on the flyer.",
    localized: {
      es: "Sábado Tulum After Dark con Sebastian Crozz en el rooftop de Luis Ginebra 49 — no es el Perreo Negro de Ambar con Yona Ramz la misma noche en el No. 45, ni la Aventura Edition de Twenty en el mall; reserva 809-974-7098, el cover no está en el flyer.",
      fr: "Samedi Tulum After Dark avec Sebastian Crozz sur le rooftop Luis Ginebra 49 — pas le Perreo Negro d’Ambar avec Yona Ramz le même soir au n° 45, ni l’Aventura Edition de Twenty au mall ; réservez 809-974-7098, le cover n’est pas sur l’affiche.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — reservas 809-974-7098 / @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reservas 809-974-7098 / @meclaorooftop",
      fr: "Cover absent de l’affiche — résas 809-974-7098 / @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop Tulum After Dark flyer",
    researchNotes:
      "Editor flyer — SAB 10 OCT TULUM AFTER DARK, SEBASTIAN CROZZ, MECLAO Rooftop Lounge; flyer prints Luis Ginebra No. 45 but venue pin stays No. 49; reservas 809-974-7098; IG ME:CLAOROOPTOP / @meclaorooftop; LAES co-brand.",
    updatedAt: "2026-10-08T18:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-perreo-negro-2026-10-10",
    body: "Saturday Perreo Negro with Yona Ramz on Luis Ginebra 45 — not Bandoleras Friday with Jhon Parra the night before; RSVP 809-781-8677 before walk-up, cover isn’t on the flyer.",
    localized: {
      es: "Sábado Perreo Negro con Yona Ramz en Luis Ginebra 45 — no es Bandoleras Friday con Jhon Parra la noche anterior; RSVP 809-781-8677 antes de walk-up, el cover no está en el flyer.",
      fr: "Samedi Perreo Negro avec Yona Ramz sur Luis Ginebra 45 — pas Bandoleras Friday avec Jhon Parra la veille ; RSVP 809-781-8677 avant walk-up, le cover n’est pas sur l’affiche.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — RSVP (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP (809) 781-8677 / @ambarloungepop",
      fr: "Cover absent de l’affiche — RSVP (809) 781-8677 / @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop Perreo Negro flyer",
    researchNotes:
      "Editor flyer + IG @ambarloungepop — SÁB 10 OCT PERREO NEGRO, BEATS BY YONA RAMZ; caption este sábado / @yonaramzmusic; RSVP 809-781-8677; Vocatus co-brand.",
    updatedAt: "2026-10-08T14:00:00.000Z",
  },
  {
    eventId: "disco-club-halloween-2026-10-30",
    body: "Costume-contest Halloween at Latin Disco Club by the Brugal depots — not Ground Zero’s terror night, Petit François karaoke, or Twenty’s Luis Brown the same Friday; confirm cover on 829-563-9469 before you dress up.",
    localized: {
      es: "Halloween con concurso de disfraces en Latin Disco Club frente a los depósitos Brugal — no es la noche de terror de Ground Zero, el karaoke de Petit François, ni Luis Brown en Twenty el mismo viernes; confirma cover al 829-563-9469 antes de disfrazarte.",
      fr: "Halloween concours de costumes au Latin Disco Club face aux dépôts Brugal — pas la nuit terreur de Ground Zero, le karaoké Petit François, ni Luis Brown au Twenty le même vendredi ; confirmez le cover au 829-563-9469 avant de vous déguiser.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — 829-563-9469 / @latindiscoclubpp",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — 829-563-9469 / @latindiscoclubpp",
      fr: "Cover absent de l’affiche — 829-563-9469 / @latindiscoclubpp",
    },
    attribution: "POP research · @latindiscoclubpp Halloween Night Party flyer",
    researchNotes:
      "Editor flyer + IG @latindiscoclubpp — Vie 30 Oct Halloween Night Party, premios mejores disfraces; Circunvalación Sur frente depósitos Brugal; info 809-402-9630 / caption 829-563-9469.",
    updatedAt: "2026-10-08T13:00:00.000Z",
  },
  {
    eventId: "amarea-one-last-escape-2026-11-07",
    body: "Kenley’s last Cabarete weekend of the year — one listing for both rooftop nights at Aura; Early Bird one night RD$1,000 or both RD$1,800 on Boletu, and call 809-980-3789 if you want dinner/brunch tables (not in the party ticket).",
    localized: {
      es: "El último fin de semana de Kenley en Cabarete del año — un listing para ambas noches de rooftop en Aura; Early Bird una noche RD$1,000 o ambas RD$1,800 en Boletu, y llama al 809-980-3789 si quieres mesas de cena/brunch (no van en el ticket de party).",
      fr: "Le dernier week-end Cabarete de Kenley de l’année — une fiche pour les deux nuits rooftop à Aura ; Early Bird une nuit RD$1,000 ou les deux RD$1,800 sur Boletu, et appelez le 809-980-3789 pour les tables dîner/brunch (hors ticket party).",
    },
    priceFeel: "moderate",
    priceNote:
      "Early Bird from RD$1,000 one night / RD$1,800 weekend — Boletu · tables 809-980-3789",
    priceNoteLocalized: {
      es: "Early Bird desde RD$1,000 una noche / RD$1,800 weekend — Boletu · mesas 809-980-3789",
      fr: "Early Bird dès RD$1,000 une nuit / RD$1,800 week-end — Boletu · tables 809-980-3789",
    },
    attribution: "POP research · @kenleyevents AMAREA One Last Escape flyer",
    researchNotes:
      "Editor flyer + IG @kenleyevents — AMAREA ONE LAST ESCAPE Nov 7-8 Aura Beach Club Cabarete; Early Bird / Presale / Final Release tiers; weekend pass; dinner & beach brunch separate; Boletu; 809-980-3789.",
    updatedAt: "2026-10-08T17:00:00.000Z",
  },
  {
    eventId: "amarea-beach-brunch-aura-2026-11-08",
    body: "Sunday sand brunch under the AMAREA banner — Eduardo & Ale Álvarez from noon, reservations-only tables, not the Boletu rooftop night tickets from the Sat–Sun weekend pass.",
    localized: {
      es: "Brunch en la arena del domingo bajo AMAREA — Eduardo & Ale Álvarez desde mediodía, mesas solo con reserva, no los tickets de rooftop de Boletu del fin de semana sáb–dom.",
      fr: "Brunch sur le sable du dimanche sous la bannière AMAREA — Eduardo & Ale Álvarez dès midi, tables sur réservation uniquement, pas les billets rooftop Boletu du week-end sam.–dim.",
    },
    priceFeel: "varies",
    priceNote: "Reservations only — 809-980-3789; brunch/cocktails billed separately from rooftop tickets",
    priceNoteLocalized: {
      es: "Solo reservas — 809-980-3789; brunch/cocktails aparte de los tickets de rooftop",
      fr: "Réservation uniquement — 809-980-3789 ; brunch/cocktails hors billets rooftop",
    },
    attribution: "POP research · @kenleyevents AMAREA beach brunch flyer",
    researchNotes:
      "Editor flyer + IG caption — AMAREA ONE LAST ESCAPE beach brunch Sun 8 Nov 2026 from 12 PM Aura Beach Club Cabarete; Eduardo | Ale Álvarez; beach attire; reservations 809-980-3789; Patrón / Red Bull / Bombay; distinct from weekend rooftop Boletu tickets.",
    updatedAt: "2026-11-08T16:00:00.000Z",
  },
  {
    eventId: "amarea-rooftop-closing-aura-2026-11-08",
    body: "Sunday 9 PM rooftop closer under AMAREA — Matoz, Jordy Estrella, and Too Noise on three flyer slides; Boletu for entry and 809-980-3789 for tables, not the noon sand brunch.",
    localized: {
      es: "Cierre de rooftop domingo 9 PM bajo AMAREA — Matoz, Jordy Estrella y Too Noise en tres slides del flyer; Boletu para entrada y 809-980-3789 para mesas, no el brunch de arena del mediodía.",
      fr: "Clôture rooftop dimanche 21 h sous AMAREA — Matoz, Jordy Estrella et Too Noise sur trois slides ; Boletu pour l’entrée et 809-980-3789 pour les tables, pas le brunch sable de midi.",
    },
    priceFeel: "moderate",
    priceNote:
      "Tickets on Boletu (from ~RD$1,000 one night) · tables 809-980-3789",
    priceNoteLocalized: {
      es: "Tickets en Boletu (desde ~RD$1,000 una noche) · mesas 809-980-3789",
      fr: "Billets sur Boletu (dès ~RD$1,000 une nuit) · tables 809-980-3789",
    },
    attribution: "POP research · @kenleyevents AMAREA Sunday rooftop closing",
    researchNotes:
      "Editor flyers + IG @kenleyevents — AMAREA Sunday Rooftop Closing Party Nov 8 2026 9 PM Aura Beach Club; Matoz · Jordy Estrella · Too Noise; Boletu; tables 809-980-3789; Monday holiday note; gallery three DJ flyers.",
    updatedAt: "2026-11-08T17:00:00.000Z",
  },
  {
    eventId: "el-goldito-de-oro-grand-prix-2026-10-09",
    body: "Friday accordion night with El Goldito de Oro at Grand Prix in La Javilla — same Manolo Tavarez / Bomba pin as Lizandro last week, not a Playa Dorada mall set; cover not on the flyer so confirm @grandprixrd before you go.",
    localized: {
      es: "Viernes de acordeón con El Goldito de Oro en Grand Prix en La Javilla — el mismo pin Manolo Tavarez / Bomba que Lizandro la semana pasada, no un set de mall en Playa Dorada; el cover no viene en el flyer, confirma en @grandprixrd.",
      fr: "Vendredi accordéon avec El Goldito de Oro au Grand Prix à La Javilla — même pin Manolo Tavarez / Bomba que Lizandro la semaine dernière, pas un set mall Playa Dorada ; le cover n’est pas sur l’affiche, confirmez sur @grandprixrd.",
    },
    priceFeel: "varies",
    priceNote: "Cover not listed — confirm @grandprixrd; pay drinks",
    priceNoteLocalized: {
      es: "Cover no listado — confirma @grandprixrd; pagas tragos",
      fr: "Cover non indiqué — confirmez @grandprixrd ; payez les boissons",
    },
    attribution: "POP research · @grandprixrd El Goldito de Oro flyer",
    researchNotes:
      "Editor flyer — Vie 9 Oct 2026 El Goldito de Oro, Grand Prix Smart Shop, La Javilla Puerto Plata. No start time or cover on art.",
    updatedAt: "2026-10-08T22:00:00.000Z",
  },
  {
    eventId: "fiesta-halloween-grand-prix-2026-10-30",
    body: "Halloween Friday at Grand Prix in La Javilla — beer-mug and skeleton flyer energy at the Bomba Next pin, not Latin Disco by Brugal, Petit François beach karaoke, or Twenty Disco the same night; confirm cover on @grandprixrd.",
    localized: {
      es: "Viernes de Halloween en Grand Prix en La Javilla — vibe de jarras y esqueletos en el pin de Bomba Next, no Latin Disco frente a Brugal, karaoke de playa en Petit François ni Twenty Disco la misma noche; confirma cover en @grandprixrd.",
      fr: "Vendredi Halloween au Grand Prix à La Javilla — vibe chopes et squelettes au pin Bomba Next, pas Latin Disco face à Brugal, karaoké plage Petit François ni Twenty Disco la même nuit ; confirmez le cover sur @grandprixrd.",
    },
    priceFeel: "varies",
    priceNote: "Cover not listed — confirm @grandprixrd",
    priceNoteLocalized: {
      es: "Cover no listado — confirma @grandprixrd",
      fr: "Cover non indiqué — confirmez @grandprixrd",
    },
    attribution: "POP research · @grandprixrd Fiesta Halloween flyer",
    researchNotes:
      "Editor flyer — Vie 30 Oct 2026 Fiesta Halloween Grand Prix, Bomba Next La Javilla, Puerto Plata. No start time or cover on art.",
    updatedAt: "2026-10-08T21:00:00.000Z",
  },
  {
    eventId: "pop-cinemas-week-2026-10-08",
    body: "Mall cinema week with Grin: El juego de la ouija plus Avengers: Endgame Encore still on the board — same RD$300 daily; showtimes weren’t on either promo so check cinemaspop.com.do before you drive to Playa Dorada Mall, and bring a sweater for the AC.",
    localized: {
      es: "Semana de cine en el mall con Grin: El juego de la ouija y Avengers: Endgame Encore aún en cartelera — mismos RD$300 al día; los horarios no venían en los promos, mira cinemaspop.com.do antes de ir al mall de Playa Dorada, y lleva suéter por el aire.",
      fr: "Semaine cinéma mall avec Grin: El juego de la ouija et Avengers: Endgame Encore toujours à l’affiche — mêmes RD$300 par jour ; horaires absents des promos, vérifiez cinemaspop.com.do avant Playa Dorada Mall, et prenez un pull pour la clim.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 per person daily — cinemaspop.com.do / 809-320-1400",
    priceNoteLocalized: {
      es: "RD$300 por persona al día — cinemaspop.com.do / 809-320-1400",
      fr: "RD$300 par personne par jour — cinemaspop.com.do / 809-320-1400",
    },
    attribution: "POP research · @cinemaspoprd Grin + Endgame Encore promos",
    researchNotes:
      "Editor IG @cinemaspoprd Grin poster + Avengers Endgame Encore / SIGUE EN CARTELERA — no showtimes on promos. Week id Thu 8 Oct–Wed 14 Oct 2026; RD$300. Do not seed per-film events.",
    updatedAt: "2026-10-13T16:00:00.000Z",
  },
  {
    eventId: "el-cuervo-hideout-popup-2026-10-16",
    body: "Three nights only of El Cuervo burgers upstairs at The Hideout on Luis Ginebra #56 — 6–11 PM Oct 16–18; climb to segundo nivel (not Cigar Town downstairs) and confirm the menu drop on @elcuervostreetfood.",
    localized: {
      es: "Solo tres noches de hamburguesas El Cuervo arriba en The Hideout en Luis Ginebra #56 — 6–11 PM del 16–18 oct; sube al segundo nivel (no Cigar Town abajo) y confirma el menú en @elcuervostreetfood.",
      fr: "Trois soirs seulement de burgers El Cuervo à l’étage au The Hideout, Luis Ginebra n° 56 — 18 h–23 h du 16–18 oct ; montez au 2e (pas Cigar Town en bas) et confirmez le menu sur @elcuervostreetfood.",
    },
    priceFeel: "varies",
    priceNote: "Menu prices on site — @elcuervostreetfood",
    priceNoteLocalized: {
      es: "Precios en el local — @elcuervostreetfood",
      fr: "Prix sur place — @elcuervostreetfood",
    },
    attribution: "POP research · @elcuervostreetfood Hideout pop-up",
    researchNotes:
      "Editor IG @elcuervostreetfood + flyer — Solo Tres Noches 16–18 Oct 2026, 6–11 PM, The Hideout Av. Luis Ginebra #56 segundo nivel. Burgers / papas.",
    updatedAt: "2026-10-08T23:30:00.000Z",
  },
  {
    eventId: "hideout-miercoles-rock-en-espanol",
    seriesKey: "the-hideout-puerto-plata:weekly:3",
    body: "Weekly Wednesday Rock en Español upstairs at The Hideout — Soda Stereo / Héroes playlist energy on Luis Ginebra #56 segundo nivel, not Cigar Town’s Ron & Humos downstairs; cover/doors confirm at the lounge.",
    localized: {
      es: "Miércoles semanal de Rock en Español arriba en The Hideout — energía playlist Soda Stereo / Héroes en Luis Ginebra #56 segundo nivel, no el Ron & Humos de Cigar Town abajo; cover/puertas confirma en el lounge.",
      fr: "Mercredi hebdo Rock en Español à l’étage au The Hideout — énergie playlist Soda Stereo / Héroes au 56 Luis Ginebra 2e étage, pas le Ron & Humos de Cigar Town en bas ; cover/portes à confirmer au lounge.",
    },
    priceFeel: "varies",
    priceNote: "Cover/doors confirm at The Hideout",
    priceNoteLocalized: {
      es: "Cover/puertas confirma en The Hideout",
      fr: "Cover/portes confirmez au The Hideout",
    },
    attribution: "POP research · The Hideout Rock en Español flyer",
    researchNotes:
      "Editor flyer Miércoles de Rock en Español, The Hideout, Av. Luis Ginebra #56. No start time or cover on art.",
    updatedAt: "2026-10-08T23:00:00.000Z",
  },
  {
    eventId: "aura-after-dark-carlos-rivera-2026-10-10",
    body: "Late Aura After Dark with Carlos Rivera from 11:30 PM on Calle Principal — beach-club close of Saturday, not Twenty’s Aventura Edition at Playa Dorada Mall the same night; confirm cover/tables +1 829-787-0140 / @auracabarete.",
    localized: {
      es: "Aura After Dark tarde con Carlos Rivera desde las 11:30 PM en Calle Principal — cierre de beach club del sábado, no Aventura Edition en Twenty en Playa Dorada Mall la misma noche; confirma cover/mesas +1 829-787-0140 / @auracabarete.",
      fr: "Aura After Dark tardif avec Carlos Rivera dès 23 h 30 sur Calle Principal — fin de soirée beach club le samedi, pas l’Aventura Edition de Twenty à Playa Dorada Mall la même nuit ; confirmez cover/tables +1 829-787-0140 / @auracabarete.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @auracabarete / +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover no en el flyer — confirma @auracabarete / +1 829-787-0140",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / +1 829-787-0140",
    },
    attribution: "POP research · @auracabarete Aura After Dark flyer",
    researchNotes:
      "Editor flyer — Sat 10 Oct 2026 11:30 PM Live DJ Carlos Rivera, Aura After Dark, Aura Beach Club Cabarete. No cover on art.",
    updatedAt: "2026-10-08T23:50:00.000Z",
  },
  {
    eventId: "ivan-garcia-tierra-de-paso-2026-10-15",
    body: "Be inside before 7:10 PM — the sala locks the doors then for Tierra de Paso and does not reopen until the show ends. Carlota Carretero’s Indios adaptation is RD$500 / RD$150 students; not Eulogio Badía on the 24th.",
    localized: {
      es: "Entra antes de las 7:10 PM — la sala cierra las puertas a esa hora para Tierra de Paso y no las abre hasta que termine la función. La adaptación de Indios de Carlota Carretero es RD$500 / RD$150 estudiantes; no es Eulogio Badía del 24.",
      fr: "Soyez à l’intérieur avant 19 h 10 — la salle ferme alors pour Tierra de Paso et ne rouvre pas avant la fin. L’adaptation d’Indios de Carlota Carretero est à RD$500 / RD$150 étudiants ; pas Eulogio Badía du 24.",
    },
    priceFeel: "budget",
    priceNote: "RD$500 general · RD$150 students — RSVP 809-261-7393",
    priceNoteLocalized: {
      es: "RD$500 general · RD$150 estudiantes — RSVP 809-261-7393",
      fr: "RD$500 général · RD$150 étudiants — RSVP 809-261-7393",
    },
    attribution: "POP research · @teatroivangarcia Tierra de Paso flyer",
    researchNotes:
      "Editor cropped flyer + door notice — Thu 15 Oct 2026 7:00 PM Tierra de Paso; doors close promptly at 7:10 PM and stay shut until the show ends. RD$500 / students RD$150.",
    updatedAt: "2026-10-08T23:45:00.000Z",
  },
  {
    eventId: "iss-international-day-2026-10-17",
    body: "Saturday campus fair on La Mulata — pin the ISS gate for 11:00 AM–3:00 PM cultures day, not Hard Rock; ISS families and under-5s walk free while 18+ is RD$900 at the PTA door.",
    localized: {
      es: "Feria de sábado en campus en La Mulata — pin la puerta ISS para el día de culturas 11:00 AM–3:00 PM, no Hard Rock; familias ISS y menores de 5 entran gratis y 18+ paga RD$900 en la puerta del PTA.",
      fr: "Foire du samedi sur le campus La Mulata — épinglez la porte ISS pour la journée des cultures 11 h–15 h, pas le Hard Rock ; familles ISS et moins de 5 ans gratuits, 18+ à RD$900 à la porte PTA.",
    },
    priceFeel: "budget",
    priceNote:
      "Under 5 + current ISS students/parents free · ages 6–17 RD$600 · 18+ RD$900 · @iss.pta",
    priceNoteLocalized: {
      es: "Menores de 5 + estudiantes/padres ISS actuales gratis · 6–17 RD$600 · 18+ RD$900 · @iss.pta",
      fr: "Moins de 5 ans + élèves/parents ISS actuels gratuits · 6–17 RD$600 · 18+ RD$900 · @iss.pta",
    },
    attribution: "POP research · ISS PTA Crew International Day flyer",
    researchNotes:
      "Editor flyer — Sat 17 Oct 2026 11:00 AM–3:00 PM ISS Campus; International Day / Un día muchas culturas; FREE current ISS students parents & under 5; ages 6–17 RD$600; 18+ RD$900. PTA Crew logo.",
    updatedAt: "2026-10-11T16:00:00.000Z",
  },
  {
    eventId: "hard-rock-baseball-game-day-2026-10-11",
    body: "Hard Rock Sosúa posts five baseball screen nights this week — one listing for the flyer block; times jump from 8:00 PM (Sun/Tue/Wed) to 9:00 PM (Thu/Fri), and matchups were not on the art so confirm @hardrockcafepuertoplata before you plan around a specific series.",
    localized: {
      es: "Hard Rock Sosúa publica cinco noches de béisbol en pantalla esta semana — un solo listing para el bloque del flyer; las horas saltan de 8:00 PM (dom/mar/mié) a 9:00 PM (jue/vie), y los rivales no vienen en el arte, confirma @hardrockcafepuertoplata antes de planear una serie concreta.",
      fr: "Hard Rock Sosúa affiche cinq soirées baseball à l’écran cette semaine — une seule fiche pour le bloc de l’affiche ; les heures passent de 20 h (dim/mar/mer) à 21 h (jeu/ven), et les adversaires ne sont pas sur l’art, confirmez @hardrockcafepuertoplata avant de viser une série précise.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on flyer — food/drinks at Hard Rock · WhatsApp +1 849-505-7778",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — comida/tragos en Hard Rock · WhatsApp +1 849-505-7778",
      fr: "Cover absent de l’affiche — nourriture/boissons au Hard Rock · WhatsApp +1 849-505-7778",
    },
    attribution: "POP research · Hard Rock Cafe Puerto Plata Game Day flyer",
    researchNotes:
      "Editor flyer GAME DAY Hard Rock Cafe Puerto Plata — DOM 11 8PM, MAR 13 8PM, MIE 14 8PM, JUE 15 9PM, VIE 16 9PM. No teams/league on art; allocated as one multi-night seed Oct 11–16 at hard-rock-sosua.",
    updatedAt: "2026-10-11T15:00:00.000Z",
  },
  {
    eventId: "coconuts-halloween-costume-contest-2026-10-31",
    body: "Encuentro patio Halloween with Allison Sade at 6:00 PM — reserve and say Halloween Party before you walk up; 18+ only, and the costume prize is dinner for two, not cash like Aura’s Cabarete Bay contest the same night.",
    localized: {
      es: "Halloween de patio en Encuentro con Allison Sade a las 6:00 PM — reserva y di Halloween Party antes de llegar; solo 18+, y el premio del disfraz es cena para dos, no efectivo como el concurso de Aura en la bahía de Cabarete la misma noche.",
      fr: "Halloween patio à Encuentro avec Allison Sade à 18 h — réservez et dites Halloween Party avant d’arriver ; 18+ seulement, et le prix costume est un dîner pour deux, pas du cash comme le concours d’Aura sur la baie de Cabarete la même nuit.",
    },
    priceFeel: "varies",
    priceNote:
      "Reservations required (mention Halloween Party) · cover TBA · +1 809-571-0223 · prize dinner for two",
    priceNoteLocalized: {
      es: "Reservación obligatoria (menciona Halloween Party) · cover por confirmar · +1 809-571-0223 · premio cena para dos",
      fr: "Réservation obligatoire (mentionnez Halloween Party) · cover à confirmer · +1 809-571-0223 · prix dîner pour deux",
    },
    attribution: "POP research · Coconuts Restaurant Halloween Costume Contest flyer",
    researchNotes:
      "Editor flyer — Sat 31 Oct 2026 6:00 PM Coconuts Restaurant Hideaway Beach; Allison Sade live; costume contest dinner-for-two prize; 18+; reservations required mention Halloween Party. Venue coconuts-playa-encuentro +1 809-571-0223.",
    updatedAt: "2026-10-11T17:00:00.000Z",
  },
  {
    eventId: "sosua-food-market-oktoberfest-tropical-2026-10-17",
    body: "Tropical Oktoberfest at Coconut Bar inside Sosúa Food Market from 4:00 PM — cold beer and a live DJ on the patio food court, not a Bavarian tent in Playa Dorada; free entry, pay stall-by-stall, confirm on @sosuafoodmarket.",
    localized: {
      es: "Oktoberfest tropical en Coconut Bar dentro de Sosúa Food Market desde las 4:00 PM — cerveza fría y DJ en vivo en el food court patio, no una carpa bávara en Playa Dorada; entrada libre, pagas puesto por puesto, confirma en @sosuafoodmarket.",
      fr: "Oktoberfest tropical au Coconut Bar dans le Sosúa Food Market dès 16 h — bière froide et DJ live sur le food court patio, pas une tente bavaroise à Playa Dorada ; entrée libre, payez stand par stand, confirmez sur @sosuafoodmarket.",
    },
    priceFeel: "free",
    priceNote: "Free entry — pay beer/food stall-by-stall · @sosuafoodmarket",
    priceNoteLocalized: {
      es: "Entrada libre — pagas cerveza/comida puesto por puesto · @sosuafoodmarket",
      fr: "Entrée libre — payez bière/nourriture stand par stand · @sosuafoodmarket",
    },
    attribution: "POP research · @sosuafoodmarket Oktoberfest Tropical flyer",
    researchNotes:
      "Editor flyer — Sábado 17 oct. 4:00PM Oktoberfest tropical en Coconut Bar, Sosúa Food Market. Cerveza fría, DJ en vivo, buena comida.",
    updatedAt: "2026-10-13T15:00:00.000Z",
  },
  {
    eventId: "sosua-food-market-halloween-cine-2026-10-31",
    body: "Family Halloween movie afternoon on the Sosúa Food Market patio — Hotel Transylvania on the big outdoor screen Saturday 31 Oct from 5:00 PM with costumes and popcorn; free entry, pay snacks stall-by-stall (rescheduled from the earlier 24 Oct listing).",
    localized: {
      es: "Tarde de cine familiar de Halloween en el patio de Sosúa Food Market — Hotel Transylvania en pantalla grande el sábado 31 oct desde las 5:00 PM con disfraces y palomitas; entrada libre, pagas snacks puesto por puesto (reprogramado del listado del 24 oct).",
      fr: "Après-midi cinéma familial Halloween sur le patio du Sosúa Food Market — Hotel Transylvania en grand écran le samedi 31 oct dès 17 h avec costumes et popcorn ; entrée libre, payez les snacks stand par stand (reporté de la fiche du 24 oct).",
    },
    priceFeel: "free",
    priceNote: "Free entry — pay popcorn/food stall-by-stall · @sosuafoodmarket",
    priceNoteLocalized: {
      es: "Entrada libre — pagas palomitas/comida puesto por puesto · @sosuafoodmarket",
      fr: "Entrée libre — payez popcorn/nourriture stand par stand · @sosuafoodmarket",
    },
    attribution: "POP research · @sosuafoodmarket Tarde de Cine de Halloween flyer (31 Oct)",
    researchNotes:
      "Editor flyer — Sábado 31 de octubre 5:00PM Tarde de Cine de Halloween, Hotel Transylvania, Sosúa Food Market. Disfraces, palomitas, diversión en familia. Replaced 2026-10-24 seed (date moved). ageHint family.",
    updatedAt: "2026-10-28T18:30:00.000Z",
  },
  {
    eventId: "twenty-disco-party-mask-black-white-2026-10-17",
    body: "Black-and-white mask Saturday at Twenty Disco in Playa Dorada Mall with Imbert × Yona Ramz — first 100 get a free antifaz, dress code is B&W, and this is not Paradise In Hell on the 31st; cover isn’t on the flyer so confirm doors when you reserve 849-507-7676.",
    localized: {
      es: "Sábado de máscaras blanco y negro en Twenty Disco en Playa Dorada Mall con Imbert × Yona Ramz — los primeros 100 llevan antifaz gratis, dress code B&W, y no es Paradise In Hell del 31; el cover no está en el flyer, confirma puertas al reservar 849-507-7676.",
      fr: "Samedi masques noir et blanc au Twenty Disco dans Playa Dorada Mall avec Imbert × Yona Ramz — les 100 premiers ont un antifaz gratuit, dress code N&B, et ce n’est pas Paradise In Hell du 31 ; le cover n’est pas sur l’affiche, confirmez les portes en réservant 849-507-7676.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reserve 849-507-7676 / +1 849-650-6386 · @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva 849-507-7676 / +1 849-650-6386 · @twenty_disco_lounge",
      fr: "Cover à confirmer — réservez 849-507-7676 / +1 849-650-6386 · @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Party Mask Black & White flyer",
    researchNotes:
      "Editor IG @twenty_disco_lounge + flyer — Sáb 17 Oct 2026 Party Mask Black & White Halloween Edition, Imbert × Yona Ramz, B&W dress code, first 100 free mask, Playa Dorada Mall. Reservations 849-507-7676 / +1 849-650-6386. No cover on art.",
    updatedAt: "2026-10-13T17:00:00.000Z",
  },
  {
    eventId: "fenate-2026-sala-ivan-garcia",
    body: "Pin Sala Iván García as the Puerto Plata FENATE host (22 Oct–1 Nov). Dated local nights are Eulogio Badía Sat 24 Oct 7:00 PM (adults) and Café Ópera Código Clown Sat 31 Oct 7:00 PM (16+). Salomé on the 22nd is the national opening elsewhere.",
    localized: {
      es: "Clava Sala Iván García como sede FENATE en Puerto Plata (22 oct–1 nov). Noches locales fechadas: Eulogio Badía sáb 24 oct 7:00 PM (adultos) y Café Ópera Código Clown sáb 31 oct 7:00 PM (+16). Salomé el 22 es la inauguración nacional en otro sitio.",
      fr: "Épinglez Sala Iván García comme siège FENATE à Puerto Plata (22 oct–1 nov). Soirs locaux datés : Eulogio Badía sam 24 oct 19 h (adultes) et Café Ópera Código Clown sam 31 oct 19 h (16+). Salomé le 22 est l’ouverture nationale ailleurs.",
    },
    priceFeel: "varies",
    priceNote: "Tickets TBA per bill — 809-261-7393 · @festivalesdeteatro.rd / @teatroivangarcia",
    priceNoteLocalized: {
      es: "Boletas por anunciar según cartel — 809-261-7393 · @festivalesdeteatro.rd / @teatroivangarcia",
      fr: "Billets à confirmer selon le bill — 809-261-7393 · @festivalesdeteatro.rd / @teatroivangarcia",
    },
    attribution: "POP research · FENATE 2026 / Sala Iván García flyer · Ministerio de Cultura",
    researchNotes:
      "Official FENATE posters — window 22 Oct–1 Nov; Eulogio Badía adults Sat 24 Oct 7 PM; Café Ópera Código Clown +16 Sat 31 Oct 7 PM. Salomé 22 Oct is the national opening, not confirmed at this sala.",
    updatedAt: "2026-10-13T18:00:00.000Z",
  },
  {
    eventId: "ann-soul-aura-cabarete-2026-10-15",
    body: "Named Thursday 8 PM set on Calle Principal — Ann Soul, not the weekly Wednesday margarita / Latin Flow bill. Cover isn’t on the poster, so confirm with Aura WhatsApp before you treat it as walk-up.",
    localized: {
      es: "Set con nombre el jueves a las 8 PM en Calle Principal — Ann Soul, no el cartel semanal de margaritas / Latin Flow del miércoles. El cover no está en el poster, así que confirma con WhatsApp de Aura antes de ir walk-up.",
      fr: "Set nommé jeudi à 20 h sur Calle Principal — Ann Soul, pas le bill hebdo margaritas / Latin Flow du mercredi. Le cover n’est pas sur l’affiche : confirmez via WhatsApp Aura avant d’y aller walk-up.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — confirm @auracabarete / WhatsApp +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / WhatsApp +1 829-787-0140",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / WhatsApp +1 829-787-0140",
    },
    attribution: "POP research · @ann.gruszczynska × @auracabarete flyer",
    researchNotes:
      "Editor flyer — Jueves 15, 8:00 PM, Ann Soul live music, “Las noches tienen otro ritmo en aura.” No cover or door price on art. WhatsApp +1 829-787-0140.",
    updatedAt: "2026-10-14T17:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-bandoleras-2026-10-16",
    body: "Ladies Friday on Luis Ginebra with Sebastian Crozz this week — free drinks for women until 11 PM is still the hook; RSVP (809) 781-8677 before walk-in, and don’t mix it with Pregame Roof one floor up or Mecla’o’s same-street rooftop.",
    localized: {
      es: "Viernes de chicas en Luis Ginebra con Sebastian Crozz esta semana — tragos gratis para mujeres hasta las 11 PM sigue siendo el gancho; RSVP (809) 781-8677 antes del walk-in, y no lo mezcles con Pregame Roof un piso arriba ni el rooftop de Mecla’o en la misma calle.",
      fr: "Vendredi dames sur Luis Ginebra avec Sebastian Crozz cette semaine — verres gratuits pour les femmes jusqu’à 23 h reste l’accroche ; RSVP (809) 781-8677 avant le walk-in, et ne confondez pas avec Pregame Roof un étage plus haut ni le rooftop Mecla’o dans la même rue.",
    },
    priceFeel: "varies",
    priceNote:
      "Free drinks for ladies until 11 PM — other cover/pricing confirm with lounge",
    priceNoteLocalized: {
      es: "Tragos gratis para chicas hasta las 11 PM — cover/otros precios confirma con el lounge",
      fr: "Verres gratuits pour les dames jusqu’à 23 h — cover/autres prix à confirmer avec le lounge",
    },
    attribution: "POP research · @ambarloungepop Bandoleras Sebastian Crozz flyer",
    researchNotes:
      "Editor flyer — Vie 16 Oct Bandoleras Friday, beats by Sebastian Crozz, free drinks ladies until 11 PM, RSVP 809-781-8677, Av Luis Ginebra 45 2nd/3rd level. Vocatus co-brand.",
    updatedAt: "2026-10-14T22:00:00.000Z",
  },
  {
    eventId: "cedaky-mall-stand-solidario-2026-10-15",
    body: "Three afternoons at the mall main entrance (15–17 Oct, 3–7 PM) with Manos Unidas Contra el Cáncer — awareness stand, not a nightclub bill and not the Saturday 4 PM nutrition talk upstairs.",
    localized: {
      es: "Tres tardes en la entrada principal del mall (15–17 oct, 3–7 PM) con Manos Unidas Contra el Cáncer — stand de conciencia, no una noche de club ni la charla de nutrición del sábado a las 4 PM en el primer nivel.",
      fr: "Trois après-midis à l’entrée principale du mall (15–17 oct, 15 h–19 h) avec Manos Unidas Contra el Cáncer — stand de sensibilisation, pas une soirée club ni la confé nutrition du samedi à 16 h au premier niveau.",
    },
    priceFeel: "budget",
    priceNote: "Free awareness stand — @cedakymall",
    priceNoteLocalized: {
      es: "Stand solidario gratis — @cedakymall",
      fr: "Stand solidaire gratuit — @cedakymall",
    },
    attribution: "POP research · @cedakymall Stand Solidario flyer",
    researchNotes:
      "Editor flyer + IG @cedakymall — Stand Solidario La Lucha Nos Une, 15–17 Oct 3–7 PM, entrada principal, Patronato Manos Unidas Contra el Cáncer.",
    updatedAt: "2026-10-14T21:00:00.000Z",
  },
  {
    eventId: "cedaky-mall-nutricion-pequenos-gigantes-2026-10-17",
    body: "Saturday 4 PM first-level nutrition talk with Dra. Marcelle Cueto — limited seats via the @cedakymall bio link; not the main-entrance solidarity stand running the same weekend.",
    localized: {
      es: "Charla de nutrición el sábado a las 4 PM en el primer nivel con la Dra. Marcelle Cueto — cupos limitados por el link de la bio @cedakymall; no es el stand solidario de la entrada principal el mismo fin de semana.",
      fr: "Conférence nutrition samedi à 16 h au premier niveau avec Dra. Marcelle Cueto — places limitées via le lien bio @cedakymall ; pas le stand solidaire de l’entrée principale le même week-end.",
    },
    priceFeel: "varies",
    priceNote: "Register via @cedakymall bio — seats limited",
    priceNoteLocalized: {
      es: "Inscríbete por la bio @cedakymall — cupos limitados",
      fr: "Inscrivez-vous via la bio @cedakymall — places limitées",
    },
    attribution: "POP research · @cedakymall nutrition post",
    researchNotes:
      "Editor IG @cedakymall — Alimentación divertida para pequeños gigantes, Dra. Marcelle Cueto, Sáb 17 Oct 4 PM, primer nivel. Limited spots / bio link.",
    updatedAt: "2026-10-14T20:00:00.000Z",
  },
  {
    eventId: "fxs-exhibicion-carros-deportivos-2026-10-18",
    body: "Sunday sports-car lot show from 2 PM on Manolo Tavárez Justo #1 — FXS is the body shop/car wash hosting, not a mall night and not Classic Cars Dominicana’s convertible tours. Confirm the lot on @fxs_servicioautomotriz.",
    localized: {
      es: "Show de deportivos el domingo desde las 2 PM en Manolo Tavárez Justo #1 — FXS es el taller/car wash anfitrión, no una noche de mall ni los tours en convertible de Classic Cars Dominicana. Confirma el lote en @fxs_servicioautomotriz.",
      fr: "Show de sportives dimanche dès 14 h sur Manolo Tavárez Justo n° 1 — FXS est l’atelier/car wash hôte, pas une soirée mall ni les tours convertible de Classic Cars Dominicana. Confirmez le lot sur @fxs_servicioautomotriz.",
    },
    priceFeel: "varies",
    priceNote: "Entry TBA — confirm @fxs_servicioautomotriz",
    priceNoteLocalized: {
      es: "Entrada por confirmar — @fxs_servicioautomotriz",
      fr: "Entrée à confirmer — @fxs_servicioautomotriz",
    },
    attribution: "POP research · @fxs_servicioautomotriz exhibition flyer",
    researchNotes:
      "Editor flyer — Dom 18 Oct from 2 PM Exhibición de Carros Deportivos, FXS Servicios Automotriz & Car Wash. No venue slug (body shop). Pin Av Manolo Tavarez Justo 1 / FXS Carwash coords.",
    updatedAt: "2026-10-14T19:00:00.000Z",
  },
  {
    eventId: "cafe-meclao-rancho-catalina-2026-10-18",
    body: "Sunday 2:30 PM acoustic set at Rancho La Catalina in El Cupey — no cover, ranch dining, and not Mecla’o Rooftop’s Luis Ginebra club nights. Book the table if you’re sending guests for lunch-into-live.",
    localized: {
      es: "Set acústico el domingo a las 2:30 PM en Rancho La Catalina en El Cupey — sin cover, cena de rancho, y no las noches de club de Mecla’o Rooftop en Luis Ginebra. Reserva mesa si mandas gente de almuerzo a live.",
      fr: "Set acoustique dimanche à 14 h 30 au Rancho La Catalina à El Cupey — pas de cover, dîner de ranch, et pas les soirées club de Mecla’o Rooftop sur Luis Ginebra. Réservez la table si vous envoyez du monde déjeuner-live.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — reserve +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — reserva +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — réservez +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · Rancho La Catalina Café Meclao flyer",
    researchNotes:
      "Editor flyer — Oct 18 2:30 PM Música en Vivo Café Meclao, NO COVER, Rancho La Catalina Restaurant. Not Luis Ginebra Mecla'o Rooftop.",
    updatedAt: "2026-10-14T18:30:00.000Z",
  },
  {
    eventId: "voyvoy-saturday-session-2026-10-17",
    body: "Named Saturday Session on the bay — Lui Flores, Jeanpi, and Nissa Gomez — not the 10 October reopen lineup and not Halloween on the 31st. Start time isn’t on the art; Saturday hours now run until 3:00 AM, and Wednesday is closed.",
    localized: {
      es: "Saturday Session con nombre frente a la bahía — Lui Flores, Jeanpi y Nissa Gomez — no es el cartel del reopen del 10 de octubre ni Halloween el 31. La hora de inicio no está en el arte; el sábado ahora cierra a las 3:00 AM y el miércoles está cerrado.",
      fr: "Saturday Session nommée face à la baie — Lui Flores, Jeanpi et Nissa Gomez — pas le lineup du reopen du 10 octobre ni Halloween le 31. L’heure de début n’est pas sur l’art ; le samedi ferme maintenant à 3 h et le mercredi est fermé.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @voyvoybar / +1 809-571-0805",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @voyvoybar / +1 809-571-0805",
      fr: "Cover absent de l’affiche — confirmez @voyvoybar / +1 809-571-0805",
    },
    attribution: "POP research · @voyvoybar Saturday Session flyer",
    researchNotes:
      "Editor flyer — Saturday Session at VOYVOY, Lui Flores, Jeanpi, Nissa Gomez. No date or start time on art; next Saturday is 17 Oct 2026. Hours poster: Sat 7:30 AM–3:00 AM, Wednesday closed.",
    updatedAt: "2026-10-14T18:00:00.000Z",
  },
  {
    eventId: "aura-cinema-nadie-duerme-bosque-2026-10-13",
    body: "Martes 13 horror screening at Aura Beach Club — Nadie Duerme en el Bosque at 8:00 PM on Calle Principal, not Abigail from last week and not POP Cinemas; cover isn’t on the flyer so confirm seats on @auracabarete / WhatsApp +1 829-787-0140 before you treat it as walk-up.",
    localized: {
      es: "Proyección de terror Martes 13 en Aura Beach Club — Nadie Duerme en el Bosque a las 8:00 PM en Calle Principal, no Abigail de la semana pasada ni POP Cinemas; el cover no está en el flyer, confirma asientos en @auracabarete / WhatsApp +1 829-787-0140 antes de ir walk-up.",
      fr: "Projection horreur Mardi 13 à Aura Beach Club — Nadie Duerme en el Bosque à 20 h sur Calle Principal, pas Abigail de la semaine dernière ni POP Cinemas ; le cover n’est pas sur l’affiche, confirmez les places sur @auracabarete / WhatsApp +1 829-787-0140 avant d’y aller walk-up.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on flyer — confirm @auracabarete / WhatsApp +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / WhatsApp +1 829-787-0140",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / WhatsApp +1 829-787-0140",
    },
    attribution: "POP research · @auracabarete Aura Cinema Nadie Duerme flyer",
    researchNotes:
      "Editor flyer — Aura Cinema, Martes 13 8:00PM, película Nadie Duerme en el Bosque. Seeded Tue 13 Oct 2026 (tonight). Distinct from aura-cinema-abigail-2026-10-06.",
    updatedAt: "2026-10-13T20:00:00.000Z",
  },
  {
    eventId: "hard-rock-banditalia-2026-10-17",
    body: "Free Saturday BandItalia set at Hard Rock on Calle Duarte from 8:00 PM — same Italian live bill as the Parada Choco aperitivo, different night and venue; reserve WhatsApp +1 849-505-7778 if you want a table before the walk-up fills the cafe.",
    localized: {
      es: "Sábado gratis de BandItalia en Hard Rock en Calle Duarte desde las 8:00 PM — el mismo cartel italiano en vivo que el aperitivo de Parada Choco, otra noche y otro local; reserva WhatsApp +1 849-505-7778 si quieres mesa antes de que el walk-up llene el café.",
      fr: "Samedi gratuit BandItalia au Hard Rock sur Calle Duarte dès 20 h — même bill italien live que l’apéritivo Parada Choco, autre soir et autre lieu ; réservez WhatsApp +1 849-505-7778 pour une table avant que le walk-up remplisse le café.",
    },
    priceFeel: "free",
    priceNote: "Free entry — reserve WhatsApp +1 849-505-7778 · @hardrockcafepuertoplata",
    priceNoteLocalized: {
      es: "Entrada gratis — reserva WhatsApp +1 849-505-7778 · @hardrockcafepuertoplata",
      fr: "Entrée gratuite — réservez WhatsApp +1 849-505-7778 · @hardrockcafepuertoplata",
    },
    attribution: "POP research · @hardrockcafepuertoplata BandItalia flyer",
    researchNotes:
      "Editor flyer + IG caption — Sáb 17 Oct 2026 from 8:00 PM BandItalia International, Hard Rock Cafe Puerto Plata, entrada gratis, reservations 849-505-7778. Distinct from parada-choco-banditalia-2026-10-06.",
    updatedAt: "2026-10-13T19:00:00.000Z",
  },
  {
    eventId: "village-festival-fundraiser-villa-cocomar-2026-10-18",
    body: "Sunday daytime community fundraiser on the private Villa Cocomar pool lawn east of Cabarete — facilitators day with @ecstaticlove_events, not a Calle Principal club night; confirm tickets before you assume open gates (+1 849-846-6026 / @ecstaticlove_events).",
    localized: {
      es: "Fundraiser comunitario diurno del domingo en el césped de piscina de Villa Cocomar al este de Cabarete — día de facilitadores con @ecstaticlove_events, no una noche de club en Calle Principal; confirma boletas antes de asumir puertas abiertas (+1 849-846-6026 / @ecstaticlove_events).",
      fr: "Fundraiser communautaire de jour le dimanche sur la pelouse piscine de Villa Cocomar à l’est de Cabarete — journée facilitateurs avec @ecstaticlove_events, pas une nuit club sur Calle Principal ; confirmez les billets avant de croire les portes ouvertes (+1 849-846-6026 / @ecstaticlove_events).",
    },
    priceFeel: "varies",
    priceNote:
      "Tickets not on flyer — @ecstaticlove_events · villa +1 849-846-6026",
    priceNoteLocalized: {
      es: "Boletas no están en el flyer — @ecstaticlove_events · villa +1 849-846-6026",
      fr: "Billets absents de l’affiche — @ecstaticlove_events · villa +1 849-846-6026",
    },
    attribution: "POP research · @ecstaticlove_events The Village Festival Fundraiser flyer",
    researchNotes:
      "Editor flyer — The Village Festival Fundraiser, Sun Oct 18 10 AM–6 PM, Villa Cocomar; facilitators collage; @ecstaticlove_events. Venue Google Maps Route 5 Cabarete / Plus Code PJP6+JH. No age/price on flyer.",
    updatedAt: "2026-10-13T22:00:00.000Z",
  },
  {
    eventId: "natura-sunbar-sunset-sounds-aldenkings-2026-10-15",
    body: "Thursday SunBar sunset with guest DJ ALDENKINGS and extended happy hour — Perla Marina / Cabarete ocean deck, not a Cabarete strip club night; come for cocktails at golden hour.",
    localized: {
      es: "Atardecer de jueves en SunBar con guest DJ ALDENKINGS y happy hour extendido — terraza océano Perla Marina / Cabarete, no un club de la strip; ven por cócteles a la hora dorada.",
      fr: "Sunset du jeudi au SunBar avec guest DJ ALDENKINGS et happy hour prolongé — terrasse océan Perla Marina / Cabarete, pas un club de la strip ; venez pour les cocktails à l’heure dorée.",
    },
    priceFeel: "varies",
    priceNote: "Happy hour / menu — +1 849-214-7010 · naturacabana.com",
    priceNoteLocalized: {
      es: "Happy hour / menú — +1 849-214-7010 · naturacabana.com",
      fr: "Happy hour / menu — +1 849-214-7010 · naturacabana.com",
    },
    attribution: "POP research · SunBar Sunset & Sounds ALDENKINGS flyer",
    researchNotes:
      "Editor flyer + naturacabana.com/events/: Thu 15 Oct 2026 6–9 PM SunBar Guest DJ ALDENKINGS, special extended happy hour; weekly Thursday Sunset & Sounds series.",
    updatedAt: "2026-10-13T21:00:00.000Z",
  },
  {
    eventId: "twenty-disco-bichotas-night-sebastian-crozz-2026-10-15",
    body: "Thursday ladies-night pink set at Twenty inside Playa Dorada Mall with Sebastian Crozz — free Baileys + Midori for women on the flyer, men’s cover unstated; not Natura’s same-Thursday SunBar sunset and not Crozz’s Mecla'o Tulum night from Oct 10.",
    localized: {
      es: "Jueves ladies night rosa en Twenty dentro de Playa Dorada Mall con Sebastian Crozz — Baileys + Midori gratis para ellas en el flyer, cover de ellos no dicho; no es el sunset del mismo jueves en SunBar de Natura ni el Tulum de Crozz en Mecla'o del 10 de oct.",
      fr: "Jeudi ladies night rose au Twenty dans Playa Dorada Mall avec Sebastian Crozz — Baileys + Midori gratuits pour elles sur l’affiche, cover hommes non dit ; pas le sunset du même jeudi au SunBar Natura ni le Tulum de Crozz chez Mecla'o du 10 oct.",
    },
    priceFeel: "varies",
    priceNote:
      "Baileys + Midori free for women — men’s cover not on flyer · @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Baileys + Midori gratis para ellas — cover de ellos no está en el flyer · @twenty_disco_lounge",
      fr: "Baileys + Midori gratuits pour elles — cover hommes absent de l’affiche · @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Bichotas Night flyer",
    researchNotes:
      "Editor flyer + IG @twenty_disco_lounge — JUE 15 OCT BICHOTAS NIGHT, Sebastian Crozz, Baileys y Midoris gratis para ellas; caption ELLAS MANDAN / ellas no pagan. Same Thu as natura-sunbar-sunset-sounds-aldenkings-2026-10-15.",
    updatedAt: "2026-10-13T23:00:00.000Z",
  },
  {
    eventId: "chill-grill-halloween-night-2026-10-31",
    body: "Casa Linda neighborhood Halloween at Chill & Grill — live rock from 6:30 PM and costume contest at 8:00 PM on Carretera El Choco, not Natura’s resort dinner contest or Blue Ice Chimbala the same Saturday; cover isn’t on the flyer so confirm +1 829-679-8389 / @chillandgrilldr.",
    localized: {
      es: "Halloween de vecindario en Chill & Grill, Casa Linda — rock en vivo desde las 6:30 PM y concurso de disfraces a las 8:00 PM en Carretera El Choco, no es la cena-concurso de Natura ni Chimbala en Blue Ice el mismo sábado; el cover no está en el flyer, confirma +1 829-679-8389 / @chillandgrilldr.",
      fr: "Halloween de quartier au Chill & Grill, Casa Linda — rock live dès 18 h 30 et concours de costumes à 20 h sur Carretera El Choco, pas le dîner-concours Natura ni Chimbala à Blue Ice le même samedi ; le cover n’est pas sur l’affiche, confirmez +1 829-679-8389 / @chillandgrilldr.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — +1 829-679-8389 · @chillandgrilldr",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — +1 829-679-8389 · @chillandgrilldr",
      fr: "Cover absent de l’affiche — +1 829-679-8389 · @chillandgrilldr",
    },
    attribution: "POP research · @chillandgrilldr Halloween Night flyer",
    researchNotes:
      "Editor flyer + IG @chillandgrilldr — Sat 31 Oct 2026 Halloween Night, live rock band 6:30 PM, costume contest 8:00 PM, Casa Linda Sosúa. Venue slug castaways-sosua.",
    updatedAt: "2026-10-13T23:30:00.000Z",
  },
  {
    eventId: "pink-garden-galerias-padel-2026-10-17",
    body: "Saturday pink-dress wellness fundraiser on Luis Ginebra pádel courts — register limited pilates/pádel slots on WhatsApp +1 829-626-2410 before you show in rose; not Twenty’s Party Mask Halloween the same night at Playa Dorada Mall.",
    localized: {
      es: "Fundraiser de wellness de sábado con dress code rosa en las canchas de pádel de Luis Ginebra — reserva cupos limitados de pilates/pádel por WhatsApp +1 829-626-2410 antes de llegar de rosa; no es el Party Mask Halloween de Twenty la misma noche en Playa Dorada Mall.",
      fr: "Fundraiser wellness du samedi en rose sur les terrains de padel Luis Ginebra — réservez les places limitées pilates/padel via WhatsApp +1 829-626-2410 avant d’arriver en rose ; pas le Party Mask Halloween de Twenty le même soir à Playa Dorada Mall.",
    },
    priceFeel: "varies",
    priceNote:
      "Class spots limited — WhatsApp +1 829-626-2410 · @greengardendr / @galeriaspadelclub",
    priceNoteLocalized: {
      es: "Cupos limitados — WhatsApp +1 829-626-2410 · @greengardendr / @galeriaspadelclub",
      fr: "Places limitées — WhatsApp +1 829-626-2410 · @greengardendr / @galeriaspadelclub",
    },
    attribution: "POP research · @greengardendr The Pink Garden flyer",
    researchNotes:
      "Editor flyer + IG @greengardendr — Sat 17 Oct 2026 from 4 PM The Pink Garden at Galerías Pádel Club; Green Garden × Galerías; Patronato Manos Unidas; pádel/pilates/charlas/mindfulness/mahjong; dress code rosa; WhatsApp +1 829-626-2410. Venue playbypoint + Maps Av. Luis Ginebra.",
    updatedAt: "2026-10-13T23:45:00.000Z",
  },
  {
    eventId: "cedaky-mall-feria-numismatica-2026-10-31",
    body: "Two-day coin-and-bill fair on the mall first level — family daytime hours (Sat to 7:30 PM, Sun to 6:00 PM), not a nightlife deck and not the solidarity stand earlier in October. Ideal if guests want a collector plan without a ticket gate.",
    localized: {
      es: "Feria de monedas y billetes de dos días en el primer nivel del mall — horarios diurnos familiares (sáb hasta 7:30 PM, dom hasta 6:00 PM), no una terraza de nightlife ni el stand solidario de octubre. Ideal si buscan plan de coleccionistas sin boletería.",
      fr: "Foire monnaies et billets sur deux jours au premier niveau du mall — horaires de jour familiaux (sam jusqu’à 19 h 30, dim jusqu’à 18 h), pas une terrasse nightlife ni le stand solidaire d’octobre. Idéal pour un plan collectionneur sans billetterie.",
    },
    priceFeel: "free",
    priceNote: "Mall fair — free to browse · @cedakymall",
    priceNoteLocalized: {
      es: "Feria en el mall — entrada libre para recorrer · @cedakymall",
      fr: "Foire au mall — libre de parcourir · @cedakymall",
    },
    attribution: "POP research · @cedakymall Feria Numismática flyer",
    researchNotes:
      "Editor flyer + IG @cedakymall — 31 Oct 9 AM–7:30 PM and 1 Nov 10 AM–6 PM, primer nivel Cedāky Mall; Feria Numismática del Cibao Puerto Plata 2026.",
    updatedAt: "2026-10-14T22:30:00.000Z",
  },
  {
    eventId: "cabarete-run-festival-after-run-2026-11-08",
    body: "Post-5K stage party with Raylin and Pide Tu Bachata the same Sunday as the race — not the 6:00 AM start line. Cover and After Run kickoff aren’t on the flyer; confirm with @desarrollo_fitness_cabarete after you register for the run.",
    localized: {
      es: "Fiesta en tarima post-5K con Raylin y Pide Tu Bachata el mismo domingo de la carrera — no es la salida de las 6:00 AM. Cover y hora del After Run no están en el flyer; confirma con @desarrollo_fitness_cabarete después de inscribirte a la carrera.",
      fr: "Fête sur scène post-5K avec Raylin et Pide Tu Bachata le même dimanche que la course — pas le départ 6 h. Cover et heure de l’After Run absents de l’affiche ; confirmez avec @desarrollo_fitness_cabarete après l’inscription à la course.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @desarrollo_fitness_cabarete / +1 809-769-6199",
    priceNoteLocalized: {
      es: "Cover por confirmar — @desarrollo_fitness_cabarete / +1 809-769-6199",
      fr: "Cover à confirmer — @desarrollo_fitness_cabarete / +1 809-769-6199",
    },
    attribution: "POP research · @desarrollo_fitness_cabarete After Run flyer",
    researchNotes:
      "Editor flyer + IG — Dom 8 Nov After Run, Raylin el Bachatero + Pide Tu Bachata; Cabarete; same day as 5K listing cabarete-run-festival-5k-2026-11-08.",
    updatedAt: "2026-10-14T22:15:00.000Z",
  },
  {
    eventId: "cabarete-boxing-club-kids-class",
    body: "Tue/Thu 4:30 PM and Sat 11:00 AM kids boxing at Cabarete Boxing Club — self-defence and coordination on the flyer, not a beach club kids camp. Confirm ages and drop-in fees on @cabareteboxingclub before you enroll.",
    localized: {
      es: "Mar/jue 4:30 PM y sáb 11:00 AM kids boxing en Cabarete Boxing Club — defensa personal y coordinación en el flyer, no un kids camp de beach club. Confirma edades y tarifa suelta en @cabareteboxingclub antes de inscribir.",
      fr: "Mar/jeu 16 h 30 et sam 11 h kids boxing au Cabarete Boxing Club — self-défense et coordination sur l’affiche, pas un kids camp de beach club. Confirmez âges et tarif à l’unité sur @cabareteboxingclub avant d’inscrire.",
    },
    priceFeel: "varies",
    priceNote: "Fees not on the flyer — @cabareteboxingclub",
    priceNoteLocalized: {
      es: "Tarifas no publicadas en el flyer — @cabareteboxingclub",
      fr: "Tarifs non publiés sur l’affiche — @cabareteboxingclub",
    },
    attribution: "POP research · @cabareteboxingclub Kids Class flyer",
    researchNotes:
      "Editor flyer — Kids Class Tue/Thu 4:30 PM, Sat 11:00 AM; boxing, self defence, coordination, discipline, fun.",
    updatedAt: "2026-10-15T14:00:00.000Z",
  },
  {
    eventId: "cabarete-boxing-club-open-sparring-friday",
    seriesKey: "cabarete-boxing-club:weekly:5",
    body: "Friday 5:30–7:30 PM open sparring for pro and amateur North Coast fighters — food combos from RD$600 and a live DJ after the rounds. Cancelled 30 Oct and 6 Nov; weekly series resumes 13 Nov — confirm on @cabareteboxingclub.",
    localized: {
      es: "Viernes 5:30–7:30 PM sparring abierto para amateurs y profesionales de la costa norte — combos desde RD$600 y DJ en vivo después de los rounds. Cancelado 30 oct y 6 nov; la serie semanal retoma el 13 nov — confirma en @cabareteboxingclub.",
      fr: "Vendredi 17 h 30–19 h 30 open sparring pour amateurs et pros de la côte nord — combos dès RD$600 et DJ live après les rounds. Annulé les 30 oct. et 6 nov. ; la série hebdo reprend le 13 nov. — confirmez sur @cabareteboxingclub.",
    },
    priceFeel: "moderate",
    priceNote: "Food specials RD$600–800 · cover TBA — @cabareteboxingclub",
    priceNoteLocalized: {
      es: "Especiales de comida RD$600–800 · cover por confirmar — @cabareteboxingclub",
      fr: "Spéciaux nourriture RD$600–800 · cover à confirmer — @cabareteboxingclub",
    },
    attribution: "POP research · @cabareteboxingclub Open Sparring flyer + cancel notice",
    researchNotes:
      "Editor flyer — Fri 5:30–7:30 PM open sparring; cancel notice Oct 29 2026: this Friday cancelled; resume Friday after next → skip 2026-10-30 and 2026-11-06, series date bumped to 2026-11-13.",
    updatedAt: "2026-10-29T17:30:00.000Z",
  },
  {
    eventId: "cabarete-boxing-club-movie-night-2026-10-29",
    body: "Thursday double feature at the boxing club — Hotel Transylvania 6 PM then Beetlejuice 8 PM with Khong Kwan plates and popcorn; gym-yard Halloween movie night, not POP Cinemas Playa Dorada.",
    localized: {
      es: "Doble función del jueves en el boxing club — Hotel Transylvania a las 6 PM y luego Beetlejuice a las 8 PM con platos Khong Kwan y popcorn; cine de Halloween en el patio del gym, no POP Cinemas Playa Dorada.",
      fr: "Double programme du jeudi au boxing club — Hotel Transylvania à 18 h puis Beetlejuice à 20 h avec plats Khong Kwan et popcorn ; cinéma Halloween dans la cour du gym, pas POP Cinemas Playa Dorada.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA · Thai menu + popcorn — @cabareteboxingclub",
    priceNoteLocalized: {
      es: "Cover por confirmar · menú thai + popcorn — @cabareteboxingclub",
      fr: "Cover à confirmer · menu thaï + popcorn — @cabareteboxingclub",
    },
    attribution: "POP research · @cabareteboxingclub Movie Night Hotel Transylvania / Beetlejuice flyer",
    researchNotes:
      "Editor flyer — Movie Night Hotel Transylvania 6:00 PM + Beetlejuice 8:00 PM; full Khong Kwan menu + popcorn; dated tonight Thu 29 Oct 2026.",
    updatedAt: "2026-10-29T17:30:00.000Z",
  },
  {
    eventId: "cabarete-boxing-club-movie-night-2026-10-16",
    body: "Thursday 6:30 PM Spider-Man screening at the boxing club — full Khong Kwan Thai menu, drinks, and popcorn, not POP Cinemas Playa Dorada. Confirm which Spider-Man cut and cover on @cabareteboxingclub.",
    localized: {
      es: "Jueves 6:30 PM proyección de Spider-Man en el boxing club — menú Khong Kwan completo, tragos y popcorn, no es POP Cinemas Playa Dorada. Confirma qué Spider-Man y el cover en @cabareteboxingclub.",
      fr: "Jeudi 18 h 30 séance Spider-Man au boxing club — menu Khong Kwan complet, boissons et popcorn, pas POP Cinemas Playa Dorada. Confirmez quel Spider-Man et le cover sur @cabareteboxingclub.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA · Thai menu + popcorn — @cabareteboxingclub",
    priceNoteLocalized: {
      es: "Cover por confirmar · menú thai + popcorn — @cabareteboxingclub",
      fr: "Cover à confirmer · menu thaï + popcorn — @cabareteboxingclub",
    },
    attribution: "POP research · @cabareteboxingclub Movie Night flyer",
    researchNotes:
      "Editor flyer — Thu 6:30 PM new Spider-Man screening, Khong Kwan Thai menu, drinks, popcorn; dated nearest Thu 16 Oct 2026.",
    updatedAt: "2026-10-15T16:00:00.000Z",
  },
  {
    eventId: "tour-de-campeones-gran-final-2026-11-14",
    body: "Season closer on the Robert Trent Jones layout — Sat 14 Nov at Playa Dorada Golf Club, not the July Ashonorte scramble. Category winners get a Caribbean golf-cruise week via Rosa Golf Travel; confirm entry fees with @tourdecampeones / the club before you book a tee time.",
    localized: {
      es: "Cierre de temporada en el layout Robert Trent Jones — sáb 14 nov en Playa Dorada Golf Club, no el scramble Ashonorte de julio. Ganadores por categoría se llevan una semana de crucero de golf caribeño con Rosa Golf Travel; confirma inscripción con @tourdecampeones / el club antes de reservar tee time.",
      fr: "Clôture de saison sur le parcours Robert Trent Jones — sam. 14 nov. au Playa Dorada Golf Club, pas le scramble Ashonorte de juillet. Les vainqueurs de catégorie gagnent une semaine de croisière golf Caraïbes via Rosa Golf Travel ; confirmez l’inscription auprès de @tourdecampeones / le club avant de réserver un départ.",
    },
    priceFeel: "varies",
    priceNote: "Entry TBA — @tourdecampeones / +1 809-320-4262",
    priceNoteLocalized: {
      es: "Inscripción por confirmar — @tourdecampeones / +1 809-320-4262",
      fr: "Inscription à confirmer — @tourdecampeones / +1 809-320-4262",
    },
    attribution: "POP research · @tourdecampeones Gran Final flyer",
    researchNotes:
      "Editor flyer + IG caption — Sáb 14 Nov 2026 Gran Final Tour de Campeones at @playadoradagolfcourse; Caribbean golf-cruise prize per category via Rosa Golf Travel.",
    updatedAt: "2026-10-15T17:00:00.000Z",
  },
  {
    eventId: "chameleon-monsters-ball-deeway-2026-10-18",
    body: "Sunday horror-theme DJ night at Sosúa Bay Center with Deeway — pin Chameleon next to Coral Reef Casino, not Pedro Clisante beach bars; cover isn’t on the flyer so RSVP +1 829-994-2304 / @chameleonsportbar before you Uber.",
    localized: {
      es: "Noche DJ de temática horror el domingo en Sosúa Bay Center con Deeway — pin Chameleon junto a Coral Reef Casino, no los bars de playa en Pedro Clisante; el cover no está en el flyer, así que RSVP +1 829-994-2304 / @chameleonsportbar antes del Uber.",
      fr: "Soirée DJ thème horreur le dimanche au Sosúa Bay Center avec Deeway — épinglez Chameleon à côté du Coral Reef Casino, pas les bars de plage Pedro Clisante ; le cover n’est pas sur l’affiche, donc RSVP +1 829-994-2304 / @chameleonsportbar avant l’Uber.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — +1 849-657-1500 / +1 829-994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — +1 849-657-1500 / +1 829-994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — +1 849-657-1500 / +1 829-994-2304 · @chameleonsportbar",
    },
    attribution: "POP research · @chameleonsportbar Monster's Ball flyer",
    researchNotes:
      "Editor flyer — DOM Oct 18 Monster's Ball, music live by DJ Deeway, RSVP (829) 994-2304, Sosua Bay Center Calle Alejo Martinez #1 El Batey. Venue hours Mon–Sun 7 PM–5 AM.",
    updatedAt: "2026-10-15T18:00:00.000Z",
  },
  {
    eventId: "ann-soul-jazz-natura-cabana-2026-10-17",
    body: "Saturday 7–9:30 PM Soul Jazz dinner set at Natura’s beach restaurant — book +1 849-214-7010; not Ann’s Thursday Aura Cabarete night and not the same-evening Float & Frequency pool workshop.",
    localized: {
      es: "Set Soul Jazz de sábado 7–9:30 PM en el restaurante de playa de Natura — reserva +1 849-214-7010; no es la noche de Ann el jueves en Aura Cabarete ni el taller Float & Frequency en la piscina la misma tarde.",
      fr: "Set Soul Jazz samedi 19 h–21 h 30 au restaurant de plage de Natura — réservez +1 849-214-7010 ; pas la soirée Ann du jeudi à Aura Cabarete ni l’atelier Float & Frequency en piscine le même soir.",
    },
    priceFeel: "moderate",
    priceNote: "No cover listed — budget dinner/drinks; book +1 849-214-7010",
    priceNoteLocalized: {
      es: "Sin cover publicado — presupuesta cena/tragos; reserva +1 849-214-7010",
      fr: "Pas de cover publié — budget dîner/boissons ; réservez +1 849-214-7010",
    },
    attribution: "POP research · Natura Saturday live flyer (Ann Soul Jazz)",
    researchNotes:
      "Editor flyer — Sat Oct 17 2026 7–9:30 PM live music Ann Soul Jazz at Natura. Same design as prior Natura Saturday dinner live series. Site also lists Float & Frequency workshop 8–9 PM same night (separate).",
    updatedAt: "2026-10-15T19:00:00.000Z",
  },
  {
    eventId: "pop-cinemas-week-2026-10-15",
    body: "Two daily prints at Playa Dorada Mall this week — Onslaught in Spanish at 7:30 PM (Rated R) and premiere Sacrificio: Los Elegidos subtitled at 7:45 PM; same RD$300, bring a sweater for the AC, and don’t mix it with Aura Beach Club’s outdoor cinema nights.",
    localized: {
      es: "Dos funciones diarias en el mall de Playa Dorada esta semana — Onslaught en español a las 7:30 PM (Rated R) y el estreno Sacrificio: Los Elegidos subtitulada a las 7:45 PM; mismos RD$300, lleva suéter por el aire, y no lo mezcles con el cine al aire libre de Aura Beach Club.",
      fr: "Deux séances quotidiennes au mall de Playa Dorada cette semaine — Onslaught en espagnol à 19 h 30 (Rated R) et la première Sacrificio: Los Elegidos sous-titrée à 19 h 45 ; mêmes RD$300, prenez un pull pour la clim, et ne confondez pas avec le cinéma en plein air d’Aura Beach Club.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 per person daily — cinemaspop.com.do / 809-320-1400",
    priceNoteLocalized: {
      es: "RD$300 por persona al día — cinemaspop.com.do / 809-320-1400",
      fr: "RD$300 par personne par jour — cinemaspop.com.do / 809-320-1400",
    },
    attribution: "POP research · @cinemaspop Oct 15–21 cartelera posters",
    researchNotes:
      "Editor posters + showtime flyers — Onslaught daily 7:30 PM ESPAÑOL Rated R RD$300; Sacrificio: Los Elegidos ESTRENO Thu 15–Wed 21 Oct 7:45 PM SUBTITULADA RD$300.",
    updatedAt: "2026-10-15T20:00:00.000Z",
  },
  {
    eventId: "la-quinta-rosa-brunch-pumpkin-umo-2026-10-25",
    body: "Sunday 10 AM candle brunch in the pink 1912 house on Calle 12 de Julio #88 with UMO Candle — US$50 and reserve via @laquintarosapop bio; not Call You Later (21 Nov) or the Katz Home workshop (28 Nov).",
    localized: {
      es: "Brunch de velas el domingo a las 10 AM en la casa rosa de 1912 en Calle 12 de Julio #88 con UMO Candle — US$50 y reserva por la bio de @laquintarosapop; no es Call You Later (21 nov) ni el taller Katz Home (28 nov).",
      fr: "Brunch bougies dimanche à 10 h dans la maison rose de 1912 au Calle 12 de Julio #88 avec UMO Candle — US$50 et réservation via la bio @laquintarosapop ; pas Call You Later (21 nov) ni l’atelier Katz Home (28 nov).",
    },
    priceFeel: "upscale",
    priceNote: "US$50 per person — reserve via @laquintarosapop bio link",
    priceNoteLocalized: {
      es: "US$50 por persona — reserva en el link de la bio @laquintarosapop",
      fr: "US$50 par personne — réservez via le lien bio @laquintarosapop",
    },
    attribution: "POP research · @laquintarosapop Brunch & Pumpkin flyer",
    researchNotes:
      "Editor flyer update — Sun 25 Oct 2026 10 AM Brunch & Pumpkin × UMO Candle; US$50/person; reserve bio link. Filename bump -v2.",
    updatedAt: "2026-10-20T13:30:00.000Z",
  },
  {
    eventId: "la-quinta-rosa-call-you-later-2026-11-21",
    body: "Postponed — don’t plan the Sat 21 Nov podcast brunch at La Quinta Rosa; watch @laquintarosapop for a new date, and keep the Katz Home furniture workshop on 28 Nov separate.",
    localized: {
      es: "Aplazado — no planees el brunch de podcast del sáb 21 nov en La Quinta Rosa; mira @laquintarosapop para nueva fecha, y separa el taller Katz Home del 28 nov.",
      fr: "Reporté — ne planifiez pas le brunch podcast du sam. 21 nov. à La Quinta Rosa ; suivez @laquintarosapop pour une nouvelle date, et gardez l’atelier Katz Home du 28 nov. à part.",
    },
    priceFeel: "upscale",
    priceNote: "Postponed — was US$62 · watch @laquintarosapop",
    priceNoteLocalized: {
      es: "Aplazado — era US$62 · mira @laquintarosapop",
      fr: "Reporté — était US$62 · suivez @laquintarosapop",
    },
    attribution: "POP research · @laquintarosapop Call You Later flyer + postpone notice",
    researchNotes:
      "POSTPONED 2026-11-13 editor — was Sáb 21 Nov 2026 10 AM–2 PM Call You Later; listing kept with temporarilyClosed until new date. Original: Rosemilia García, Zaliris Made, Dhara Hernández; US$62; DM reserve.",
    updatedAt: "2026-11-13T18:50:00.000Z",
  },
  {
    eventId: "la-quinta-rosa-taller-decoracion-mobiliario-2026-11-28",
    body: "Saturday morning painted-furniture workshop in the pink Victorian at Calle 12 de Julio #88 — Katz Home × La Quinta Rosa, materials included for US$90 / RD$5,500; WhatsApp +1 849-250-2925 before spots fill, and don’t mix it with Brunch & Pumpkin on 25 Oct.",
    localized: {
      es: "Taller matutino de mobiliario pintado el sábado en la casa victoriana rosa de Calle 12 de Julio #88 — Katz Home × La Quinta Rosa, materiales incluidos por US$90 / RD$5,500; WhatsApp +1 849-250-2925 antes de que se llenen los cupos, y no lo mezcles con Brunch & Pumpkin del 25 oct.",
      fr: "Atelier matinal de mobilier peint le samedi dans la maison victorienne rose au Calle 12 de Julio #88 — Katz Home × La Quinta Rosa, matériel inclus pour US$90 / RD$5,500 ; WhatsApp +1 849-250-2925 avant que les places partent, et ne confondez pas avec Brunch & Pumpkin du 25 oct.",
    },
    priceFeel: "upscale",
    priceNote: "US$90 / RD$5,500 · materials included · +1 849-250-2925",
    priceNoteLocalized: {
      es: "US$90 / RD$5,500 · materiales incluidos · +1 849-250-2925",
      fr: "US$90 / RD$5,500 · matériel inclus · +1 849-250-2925",
    },
    attribution: "POP research · @katzhomerd furniture workshop flyer",
    researchNotes:
      "Editor flyer + IG caption — Sat 28 Nov 2026 8 AM–12 PM Taller de Decoración y Mobiliario at La Quinta Rosa; US$90 / RD$5,500 materials included; WhatsApp +1 849-250-2925.",
    updatedAt: "2026-10-15T21:00:00.000Z",
  },
  {
    eventId: "meclao-old-school-tropical-dj-choco-2026-10-16",
    body: "Friday classics-meets-tropical with DJ Choco on the Luis Ginebra 49 rooftop — not Ambar’s Bandoleras with Sebastian Crozz the same night at No. 45, and not Twenty’s Kiry Curu live at the mall; reserve 829-374-7028, cover isn’t on the flyer.",
    localized: {
      es: "Viernes de clásicos con vibe tropical con DJ Choco en el rooftop de Luis Ginebra 49 — no es Bandoleras de Ambar con Sebastian Crozz la misma noche en el No. 45, ni Kiry Curu en vivo en Twenty en el mall; reserva 829-374-7028, el cover no está en el flyer.",
      fr: "Vendredi classiques meets tropical avec DJ Choco sur le rooftop Luis Ginebra 49 — pas Bandoleras d’Ambar avec Sebastian Crozz le même soir au n° 45, ni Kiry Curu live à Twenty au mall ; réservez 829-374-7028, le cover n’est pas sur l’affiche.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — reservas 829-374-7028 / @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reservas 829-374-7028 / @meclaorooftop",
      fr: "Cover absent de l’affiche — résas 829-374-7028 / @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop Old School & Tropical Night flyer",
    researchNotes:
      "Editor flyer + IG caption — Vie 16 Oct Old School & Tropical Night, DJ Choco (@ch.17x), tropical dress code, Mecla'o Rooftop Lounge Luis Ginebra No. 49, reservas 829-374-7028. No cover or start time on art.",
    updatedAt: "2026-10-15T23:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-too-noise-2026-10-17",
    body: "Saturday beats with Too Noise (@wearetoonoise, from STI) on the Luis Ginebra rooftop — not Bandoleras Friday with Sebastian Crozz the night before, and not Pregame Roof one floor up for baseball; RSVP (809) 781-8677 / @ambarloungepop before you treat it as walk-in after 5 PM.",
    localized: {
      es: "Beats el sábado con Too Noise (@wearetoonoise, from STI) en el rooftop de Luis Ginebra — no es Bandoleras del viernes con Sebastian Crozz la noche anterior, ni Pregame Roof un piso arriba por el béisbol; RSVP (809) 781-8677 / @ambarloungepop antes de tratarlo como walk-in después de las 5 PM.",
      fr: "Beats samedi avec Too Noise (@wearetoonoise, from STI) sur le rooftop Luis Ginebra — pas Bandoleras du vendredi avec Sebastian Crozz la veille, ni Pregame Roof un étage plus haut pour le baseball ; RSVP (809) 781-8677 / @ambarloungepop avant de le traiter comme walk-in après 17 h.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover / set time not on the flyer — confirm via @ambarloungepop or (809) 781-8677",
    priceNoteLocalized: {
      es: "Cover / hora del set no en el flyer — confirma con @ambarloungepop o (809) 781-8677",
      fr: "Cover / heure du set absents de l’affiche — confirmez via @ambarloungepop ou (809) 781-8677",
    },
    attribution: "POP research · @ambarloungepop Too Noise flyer",
    researchNotes:
      "Editor flyer + IG @ambarloungepop — Sáb 17 Oct Too Noise / @wearetoonoise From STI, Ambar Lounge, Av Luis Ginebra 45 segundo y tercer nivel, RSVP (809) 781-8677. Vocatus co-brand on art. No cover or start time on flyer.",
    updatedAt: "2026-10-15T23:30:00.000Z",
  },
  {
    eventId: "cedaky-mall-fiesta-disfraces-2026-10-24",
    body: "Free kids costume party on the mall first level at 4:00 PM for ages 1–14 — daytime Halloween for families, not Rancho La Catalina Trick or Treat the night before and not the coin fair on Halloween weekend; walk the primer nivel with @cedakymall.",
    localized: {
      es: "Fiesta de disfraces gratis en el primer nivel del mall a las 4:00 PM para edades 1–14 — Halloween diurno familiar, no el Trick or Treat de Rancho La Catalina la noche anterior ni la feria de monedas del fin de Halloween; camina el primer nivel con @cedakymall.",
      fr: "Fête de déguisements gratuite au premier niveau du mall à 16 h pour les 1–14 ans — Halloween de jour en famille, pas le Trick or Treat de Rancho La Catalina la veille ni la foire monnaies du week-end d’Halloween ; filtez le primer nivel avec @cedakymall.",
    },
    priceFeel: "free",
    priceNote: "Free entry · ages 1–14 · @cedakymall",
    priceNoteLocalized: {
      es: "Entrada gratuita · edades 1–14 · @cedakymall",
      fr: "Entrée gratuite · âges 1–14 · @cedakymall",
    },
    attribution: "POP research · @cedakymall Fiesta de Disfraces flyer",
    researchNotes:
      "Editor flyer — Sáb 24 Oct 2026 4 PM, primer nivel Cedāky Mall, edades 1–14, entrada gratuita, princesas/superhéroes/brujitas/monstruos.",
    updatedAt: "2026-10-16T15:00:00.000Z",
  },
  {
    eventId: "meclao-a-oscura-yona-ramz-2026-10-17",
    body: "Saturday black-outfit rooftop with Yona Ramz at Luis Ginebra 49 — not Ambar’s Too Noise the same night at No. 45, and not Mecla'o Old School Tropical with DJ Choco the Friday before; reserve 829-374-7028, cover isn’t on the flyer.",
    localized: {
      es: "Sábado de outfit negro en el rooftop con Yona Ramz en Luis Ginebra 49 — no es Too Noise de Ambar la misma noche en el No. 45, ni Old School Tropical de Mecla'o con DJ Choco el viernes anterior; reserva 829-374-7028, el cover no está en el flyer.",
      fr: "Samedi tenue noire sur le rooftop avec Yona Ramz au Luis Ginebra 49 — pas Too Noise d’Ambar le même soir au n° 45, ni Old School Tropical de Mecla'o avec DJ Choco le vendredi précédent ; réservez 829-374-7028, le cover n’est pas sur l’affiche.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — reservas 829-374-7028 / @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reservas 829-374-7028 / @meclaorooftop",
      fr: "Cover absent de l’affiche — résas 829-374-7028 / @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop A Oscura / Yona Ramz flyer",
    researchNotes:
      "Editor flyer + Threads @meclaorooftop — Sáb 17 Oct A Oscura by @yonaramzmusic, black outfit, Mecla'o Rooftop Luis Ginebra No. 49, reservas 829-374-7028. No cover or start time on art.",
    updatedAt: "2026-10-16T16:00:00.000Z",
  },
  {
    eventId: "hard-rock-old-school-party-2026-11-07",
    body: "NOVIGO Old School Special Edition at Hard Rock Sosúa from 9:00 PM — pre-sale from RD$1,000 / door up to VIP RD$2,000; not Mecla'o’s Old School Tropical on Luis Ginebra and not Ocean World Terrace’s free Old School. Lock tickets via +1 849-505-7778 before door prices jump.",
    localized: {
      es: "Old School Special Edition de NOVIGO en Hard Rock Sosúa desde las 9:00 PM — pre-venta desde RD$1,000 / puerta hasta VIP RD$2,000; no es Old School Tropical de Mecla'o en Luis Ginebra ni el Old School gratis de Ocean World Terrace. Asegura boletas al +1 849-505-7778 antes de que suba la puerta.",
      fr: "Old School Special Edition de NOVIGO au Hard Rock Sosúa dès 21 h — prévente dès RD$1,000 / porte jusqu’à VIP RD$2,000 ; pas Old School Tropical de Mecla'o sur Luis Ginebra ni l’Old School gratuit d’Ocean World Terrace. Verrouillez via +1 849-505-7778 avant la hausse à la porte.",
    },
    priceFeel: "moderate",
    priceNote:
      "Pre-sale Gen RD$1,000 / VIP RD$1,500 · door Gen RD$1,500 / VIP RD$2,000 · +1 849-505-7778",
    priceNoteLocalized: {
      es: "Pre-venta Gen RD$1,000 / VIP RD$1,500 · puerta Gen RD$1,500 / VIP RD$2,000 · +1 849-505-7778",
      fr: "Prévente Gen RD$1,000 / VIP RD$1,500 · porte Gen RD$1,500 / VIP RD$2,000 · +1 849-505-7778",
    },
    attribution: "POP research · Hard Rock / Producciones NOVIGO Old School Party flyer",
    researchNotes:
      "Editor flyer — Sáb 07 Nov 2026 from 9:00 PM OLD SCHOOL Party Special Edition, Hard Rock Cafe Puerto Plata, Producciones NOVIGO, pre-venta/puerta General+VIP pricing, info 849-505-7778.",
    updatedAt: "2026-10-16T14:00:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-luces-navidenas-2026-11-01",
    body: "Sunday 7 PM tree lighting on the Cofresí terrace — welcome drink, photo spots, and a 360 video, not a dolphin-park ticket and not the free Old School Saturday. Entry price isn’t on the flyer; confirm @oceanworldterrace or +1 809-291-2400.",
    localized: {
      es: "Encendido del arbolito el domingo a las 7 PM en la terraza de Cofresí — trago de bienvenida, fotos y video 360, no un boleto del parque de delfines ni el Old School gratis del sábado. El precio no está en el flyer; confirma @oceanworldterrace o +1 809-291-2400.",
      fr: "Allumage du sapin dimanche à 19 h sur la terrasse de Cofresí — verre de bienvenue, photos et vidéo 360, pas un billet du parc des dauphins ni l’Old School gratuit du samedi. Le prix n’est pas sur l’affiche ; confirmez @oceanworldterrace ou +1 809-291-2400.",
    },
    priceFeel: "varies",
    priceNote: "Entry price not on flyer — @oceanworldterrace / +1 809-291-2400",
    priceNoteLocalized: {
      es: "Precio de entrada no está en el flyer — @oceanworldterrace / +1 809-291-2400",
      fr: "Prix d’entrée absent de l’affiche — @oceanworldterrace / +1 809-291-2400",
    },
    attribution: "POP research · @oceanworldterrace Luces Navideñas flyer",
    researchNotes:
      "Editor flyer — Dom 1 Nov 2026 desde las 7:00 PM, Encendido de las Luces Navideñas, Ocean World Terrace. Trago de bienvenida, espacios para fotos, videos 360, encendido del arbolito. No entry price on art.",
    updatedAt: "2026-10-17T15:00:00.000Z",
  },
  {
    eventId: "ojo-rojo-halloween-2026-10-31",
    body: "Saturday costume night at Ojo on Playa Cabarete with DJ Polanco and Deeway — not Deeway’s Monster’s Ball at Chameleon in Sosúa on 18 Oct, and not Coconuts’ costume contest the same night. Cover isn’t on the flyer; reserve +1 829-745-8811 or WhatsApp +1 829-745-8812.",
    localized: {
      es: "Noche de disfraces el sábado en Ojo, Playa Cabarete, con DJ Polanco y Deeway — no es el Monster’s Ball de Deeway en Chameleon, Sosúa, el 18 oct, ni el concurso de disfraces de Coconuts la misma noche. El cover no está en el flyer; reserva +1 829-745-8811 o WhatsApp +1 829-745-8812.",
      fr: "Soirée costumes le samedi à Ojo, Playa Cabarete, avec DJ Polanco et Deeway — pas le Monster’s Ball de Deeway au Chameleon à Sosúa le 18 oct., ni le concours de costumes de Coconuts le même soir. Le cover n’est pas sur l’affiche ; réservez +1 829-745-8811 ou WhatsApp +1 829-745-8812.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on flyer — reservas +1 829-745-8811 / WhatsApp +1 829-745-8812",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reservas +1 829-745-8811 / WhatsApp +1 829-745-8812",
      fr: "Cover absent de l’affiche — résas +1 829-745-8811 / WhatsApp +1 829-745-8812",
    },
    attribution: "POP research · @ojoclubcabarete Rojo Halloween flyer",
    researchNotes:
      "Editor flyer + IG caption @ojoclubcabarete — Sáb 31 Oct 2026 Rojo: Un nuevo despertar, Halloween costume party, DJ Polanco (@dj_polanco_) and Deeway (@deewayiam), Playa Cabarete. Reservations 829-745-8811 / 829-745-8812. No start time or cover on art.",
    updatedAt: "2026-10-17T16:00:00.000Z",
  },
  {
    eventId: "natura-market-2026-11-01",
    body: "November’s first-Sunday market on the Natura Cabana grounds — local goods, food, art, and a DJ set by the sea, not the Encuentro MOTO sand edition; free entry and leash-friendly dogs, pay stall-by-stall.",
    localized: {
      es: "Mercado del primer domingo de noviembre en Natura Cabana — productos locales, comida, arte y DJ set junto al mar, no la edición MOTO en la arena de Encuentro; entrada gratis y perros con correa, pagas puesto por puesto.",
      fr: "Marché du premier dimanche de novembre à Natura Cabana — produits locaux, nourriture, art et DJ set au bord de mer, pas l’édition MOTO sur le sable d’Encuentro ; entrée gratuite et chiens en laisse, payez stand par stand.",
    },
    priceFeel: "free",
    priceNote:
      "Free entry — pay stall-by-stall for goods and food; Natura Cabana +1 849-214-7010",
    priceNoteLocalized: {
      es: "Entrada gratis — pagas puesto por puesto comida y productos; Natura Cabana +1 849-214-7010",
      fr: "Entrée gratuite — vous payez stand par stand nourriture et produits ; Natura Cabana +1 849-214-7010",
    },
    attribution: "POP research · Natura Market Nov 1 flyer + naturacabana.com",
    researchNotes:
      "Editor flyer — Sun 1 Nov 2026 10:30 AM–3 PM Natura Market at Natura Cabana; local goods, food, art, community, DJ set; free entry; dogs on leash. First Sunday monthly series; dated Nov seed distinct from Oct 4.",
    updatedAt: "2026-10-18T15:00:00.000Z",
  },
  {
    eventId: "disco-club-domingo-de-calle",
    body: "Weekly Sunday Desacato club night at Latin Disco by the Brugal depots — not Thursday gogo or Friday tropical; cover isn’t printed, so call 829-563-9469 before you treat doors as walk-in.",
    localized: {
      es: "Domingo de Desacato semanal en Latin Disco frente a los depósitos Brugal — no el gogo de jueves ni el tropical de viernes; el cover no está impreso, llama al 829-563-9469 antes de asumir walk-in.",
      fr: "Dimanche Desacato hebdo au Latin Disco face aux dépôts Brugal — pas le gogo du jeudi ni le tropical du vendredi ; le cover n’est pas imprimé, appelez le 829-563-9469 avant d’assumer walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — 829-563-9469 / @latindiscoclubpp",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — 829-563-9469 / @latindiscoclubpp",
      fr: "Cover absent de l’affiche — 829-563-9469 / @latindiscoclubpp",
    },
    attribution: "POP research · @latindiscoclubpp Domingo de Desacato flyer",
    researchNotes:
      "Editor flyer — Latin Disco Club presenta Domingo de Desacato; Av. Circunvalación Sur frente depósitos Brugal; 829-563-9469. Replaces prior Domingo de Calle branding; same weekly Sunday series id.",
    updatedAt: "2026-10-25T23:00:00.000Z",
  },
  {
    eventId: "luxury-club-lunes-de-body",
    body: "Monday gogo night at Luxury Club on Costa Dorada Km 4.5 with DJ Maikol and DJ La Nota — 18+ energy and 2x1 bottle deals; RSVP +1 849-885-7986, and don’t mix it with Kviar’s casino disco in the same strip.",
    localized: {
      es: "Lunes de gogo en Luxury Club en Costa Dorada Km 4.5 con DJ Maikol y DJ La Nota — energía 18+ y botellas 2x1; RSVP +1 849-885-7986, y no lo mezcles con el disco-casino de Kviar en la misma franja.",
      fr: "Lundi gogo au Luxury Club sur Costa Dorada Km 4.5 avec DJ Maikol et DJ La Nota — énergie 18+ et bouteilles 2x1 ; RSVP +1 849-885-7986, et ne le mélangez pas avec le disco-casino Kviar sur la même bande.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — RSVP +1 849-885-7986 / @luxury.club.puerto_plata",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP +1 849-885-7986 / @luxury.club.puerto_plata",
      fr: "Cover absent de l’affiche — RSVP +1 849-885-7986 / @luxury.club.puerto_plata",
    },
    attribution: "POP research · Luxury Club Lunes de Body flyer",
    researchNotes:
      "Editor flyer — weekly Monday Lunes de Body; DJ Maikol + DJ La Nota; gogo dancer; Extra Viejo/XV/Chivas 2x1; RSV 849-885-7986; Costa Dorada Km 4.5. ageHint 18-plus for gogo bill.",
    updatedAt: "2026-10-19T18:00:00.000Z",
  },
  {
    eventId: "luxury-club-smoked-tuesday",
    body: "Tuesday hookah night at Luxury Club — DJ La Nota, free hookah until 11, and bottle prices on the flyer; RSVP +1 829-848-4259, not the Monday gogo bill.",
    localized: {
      es: "Martes de hookah en Luxury Club — DJ La Nota, hookah gratis hasta las 11 y precios de botella en el flyer; RSVP +1 829-848-4259, no el gogo del lunes.",
      fr: "Mardi chicha au Luxury Club — DJ La Nota, chicha gratuite jusqu’à 23 h et prix bouteilles sur l’affiche ; RSVP +1 829-848-4259, pas le gogo du lundi.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — RSVP +1 829-848-4259 / @luxury.club.puerto_plata",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP +1 829-848-4259 / @luxury.club.puerto_plata",
      fr: "Cover absent de l’affiche — RSVP +1 829-848-4259 / @luxury.club.puerto_plata",
    },
    attribution: "POP research · Luxury Club Smoked Tuesday flyer",
    researchNotes:
      "Editor flyer — weekly Tuesday Smoked Tuesday; DJ La Nota; Brugal XV 995, Buchanan’s 18 5495; hookah gratis hasta 11; RSV 829-848-4259.",
    updatedAt: "2026-10-19T17:00:00.000Z",
  },
  {
    eventId: "luxury-club-jueves-de-piranas",
    body: "Thursday drink-special night at Luxury Club with DJ La Nota — Presidente from RD$100 on the flyer; RSVP +1 829-885-7986, and pin Costa Dorada, not downtown Latin Disco.",
    localized: {
      es: "Jueves de oferta de bebidas en Luxury Club con DJ La Nota — Presidente desde RD$100 en el flyer; RSVP +1 829-885-7986, y pin Costa Dorada, no Latin Disco en el centro.",
      fr: "Jeudi offres boissons au Luxury Club avec DJ La Nota — Presidente dès RD$100 sur l’affiche ; RSVP +1 829-885-7986, et épinglez Costa Dorada, pas Latin Disco en ville.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — RSVP +1 829-885-7986 / @luxury.club.puerto_plata",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP +1 829-885-7986 / @luxury.club.puerto_plata",
      fr: "Cover absent de l’affiche — RSVP +1 829-885-7986 / @luxury.club.puerto_plata",
    },
    attribution: "POP research · Luxury Club Jueves de Pirañas flyer",
    researchNotes:
      "Editor flyer — weekly Thursday Jueves de Pirañas; DJ La Nota; drink specials; RSV 829-885-7986.",
    updatedAt: "2026-10-19T16:00:00.000Z",
  },
  {
    eventId: "luxury-club-glam-saturday",
    body: "Saturday glam bottle night at Luxury Club — DJ La Nota with Old Parr and Gold Reserva 2x1 on the art; RSVP +1 849-885-7986 before you dress for Costa Dorada, not the mall’s Twenty Disco.",
    localized: {
      es: "Sábado glam de botellas en Luxury Club — DJ La Nota con Old Parr y Gold Reserva 2x1 en el flyer; RSVP +1 849-885-7986 antes de vestirte para Costa Dorada, no Twenty Disco del mall.",
      fr: "Samedi glam bouteilles au Luxury Club — DJ La Nota avec Old Parr et Gold Reserva 2x1 sur l’affiche ; RSVP +1 849-885-7986 avant de vous habiller pour Costa Dorada, pas Twenty Disco au mall.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — RSVP +1 849-885-7986 / @luxury.club.puerto_plata",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP +1 849-885-7986 / @luxury.club.puerto_plata",
      fr: "Cover absent de l’affiche — RSVP +1 849-885-7986 / @luxury.club.puerto_plata",
    },
    attribution: "POP research · Luxury Club Glam Sat flyer",
    researchNotes:
      "Editor flyer — weekly Saturday Glam Sat; DJ La Nota; Old Parr 2x1 6000, Gold Reserva 2x1 11000; RSV 849-885-7986.",
    updatedAt: "2026-10-19T15:00:00.000Z",
  },
  {
    eventId: "luxury-club-millionaire-sunday",
    body: "Sunday bottle-flex night at Luxury Club with DJ La Nota — Don Julio and Buchanan’s 2x1 on the flyer; RSVP +1 849-885-7986, not Millionaire branding at another club.",
    localized: {
      es: "Domingo de botellas en Luxury Club con DJ La Nota — Don Julio y Buchanan’s 2x1 en el flyer; RSVP +1 849-885-7986, no es branding Millionaire de otro club.",
      fr: "Dimanche bouteilles au Luxury Club avec DJ La Nota — Don Julio et Buchanan’s 2x1 sur l’affiche ; RSVP +1 849-885-7986, pas le branding Millionaire d’un autre club.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — RSVP +1 849-885-7986 / @luxury.club.puerto_plata",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP +1 849-885-7986 / @luxury.club.puerto_plata",
      fr: "Cover absent de l’affiche — RSVP +1 849-885-7986 / @luxury.club.puerto_plata",
    },
    attribution: "POP research · Luxury Club Millionaire Sunday flyer",
    researchNotes:
      "Editor flyer — weekly Sunday Millionaire Sunday; DJ La Nota; Don Julio Reposado 2x1 11000, Buchanan’s 12 2x1 6000; RSV 849-885-7986.",
    updatedAt: "2026-10-19T14:00:00.000Z",
  },
  {
    eventId: "xanadu-bowling-daily",
    seriesKey: "xanadu-resort-hodelpa:bowling-daily",
    body: "Indoor neon bowling inside Playa Dorada when the beach is done — call +1 829-548-0666 for a lane first; walk-ins work but availability is the gate.",
    localized: {
      es: "Boliche indoor con neón dentro de Playa Dorada cuando ya acabaste la playa — llama al +1 829-548-0666 por una pista primero; entran walk-ins, pero la disponibilidad manda.",
      fr: "Bowling indoor néon dans Playa Dorada quand la plage est finie — appelez le +1 829-548-0666 pour une piste d’abord ; les walk-ins passent, mais la dispo décide.",
    },
    priceFeel: "moderate",
    priceNote:
      "About RD$1,600 for 4 people including shoes — confirm on site; call ahead for lanes",
    priceNoteLocalized: {
      es: "Unos RD$1,600 para 4 personas con zapatos — confirma en sitio; llama antes por pistas",
      fr: "Environ RD$1,600 pour 4 personnes chaussures incluses — confirmez sur place ; appelez pour les pistes",
    },
    attribution: "POP research · walk-in tip + editor photos",
    researchNotes:
      "Editor-supplied entrance + bowling lane photos; walk-in tip RD$1600/4 incl shoes; call 829-548-0666 for avail; hours not published — daily amenity assumed.",
    updatedAt: "2026-10-20T12:00:00.000Z",
  },
  {
    eventId: "twenty-disco-bichotas-jhon-parra-2026-10-22",
    body: "Pink ladies night at the mall disco with DJ Jhon Parra — Baileys + Midori gratis para ellas on the flyer; confirm cover before you promise free entry for the whole group.",
    localized: {
      es: "Noche rosa de ladies en el disco del mall con DJ Jhon Parra — Baileys + Midori gratis para ellas en el flyer; confirma cover antes de prometer entrada gratis para todo el grupo.",
      fr: "Soirée ladies rose au disco du mall avec DJ Jhon Parra — Baileys + Midori gratuits pour elles sur l’affiche ; confirmez le cover avant de promettre l’entrée gratuite pour tout le groupe.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — ladies Baileys + Midori free; confirm @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — Baileys + Midori gratis para ellas; confirma @twenty_disco_lounge",
      fr: "Cover absent de l’affiche — Baileys + Midori gratuits pour elles ; confirmez @twenty_disco_lounge",
    },
    attribution: "POP research · Twenty Disco Bichotas Night flyer",
    researchNotes:
      "Editor flyer + IG @twenty_disco_lounge — JUE 22 OCT BICHOTAS NIGHTS, DJ Jhon Parra, Baileys y Midoris gratis para ellas.",
    updatedAt: "2026-10-20T19:00:00.000Z",
  },
  {
    eventId: "hideout-tributos-eddy-vasquez-halloween-2026-10-30",
    body: "Halloween live-band classics upstairs at The Hideout for RD$800 — reserve +1 809-690-2559; don’t mix it with Cigar Town downstairs or Twenty’s next-night Halloween club bill.",
    localized: {
      es: "Clásicos de banda en vivo de Halloween arriba en The Hideout por RD$800 — reserva +1 809-690-2559; no lo mezcles con Cigar Town abajo ni con el Halloween de Twenty al día siguiente.",
      fr: "Classiques live band Halloween à l’étage au The Hideout pour RD$800 — réservez +1 809-690-2559 ; ne confondez pas avec Cigar Town en bas ni le Halloween Twenty du lendemain.",
    },
    priceFeel: "moderate",
    priceNote: "Cover RD$800 — reserve +1 809-690-2559 / @thehideoutpop",
    priceNoteLocalized: {
      es: "Cover RD$800 — reserva +1 809-690-2559 / @thehideoutpop",
      fr: "Cover RD$800 — réservez +1 809-690-2559 / @thehideoutpop",
    },
    attribution: "POP research · The Hideout Tributos Halloween flyer",
    researchNotes:
      "Editor flyer + IG @thehideoutpop — Viernes 30 Oct Tributos by Eddy Vásquez Halloween Live Band; RD$800; Luis Ginebra #56; 809-690-2559; Brugal.",
    updatedAt: "2026-10-20T14:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-reggaeton-black-edition-2026-10-29",
    body: "Invite-only Black Edition reggaeton with Ramon Camilo x Yonander Raúl — DM @ambarloungepop first; walk-up without an invite is the wrong plan.",
    localized: {
      es: "Reggaeton Black Edition solo con invitación con Ramon Camilo x Yonander Raúl — DM @ambarloungepop primero; llegar sin invite es el plan equivocado.",
      fr: "Reggaeton Black Edition sur invitation seulement avec Ramon Camilo x Yonander Raúl — DM @ambarloungepop d’abord ; arriver sans invite est le mauvais plan.",
    },
    priceFeel: "varies",
    priceNote: "Invitation only — DM @ambarloungepop / +1 809-781-8677",
    priceNoteLocalized: {
      es: "Solo con invitación — DM @ambarloungepop / +1 809-781-8677",
      fr: "Sur invitation seulement — DM @ambarloungepop / +1 809-781-8677",
    },
    attribution: "POP research · Ámbar Lounge Black Edition flyer",
    researchNotes:
      "Editor flyer + IG @ambarloungepop — 29/10/2026 Reggaeton Black Edition, Ramon Camilo x Yonander Raúl; acceso únicamente con invitación; Brugal + Red Bull.",
    updatedAt: "2026-10-20T15:00:00.000Z",
  },
  {
    eventId: "flip-flop-world-series-g1-2026-10-23",
    body: "World Series Game 1 only at Flip Flop — Rays vs Brewers Friday 8 PM on FOX; extend the listing if the series needs more games.",
    localized: {
      es: "Solo el Juego 1 de la World Series en Flip Flop — Rays vs Brewers el viernes 8 PM en FOX; extiende el listing si la serie necesita más partidos.",
      fr: "Match 1 de la World Series seulement au Flip Flop — Rays vs Brewers vendredi 20 h sur FOX ; prolongez la fiche si la série demande d’autres matchs.",
    },
    priceFeel: "moderate",
    priceNote: "Bar pricing — WhatsApp +1 829-817-8147",
    priceNoteLocalized: {
      es: "Precios de bar — WhatsApp +1 829-817-8147",
      fr: "Tarifs bar — WhatsApp +1 829-817-8147",
    },
    attribution: "POP research · Flip Flop World Series flyer",
    researchNotes:
      "Contingent series — remove when clinched. Editor flyer: SERIES STARTS 10/23 8:00 PM FOX; Rays vs Brewers. Seed Game 1 only.",
    updatedAt: "2026-10-20T17:00:00.000Z",
  },
  {
    eventId: "flip-flop-nba-opening-night-2026-10-20",
    body: "NBA tip-off doubleheader on the yellow-steps TVs — Celtics–Pistons afternoon, then 76ers–Knicks evening; claim a table early if you want both.",
    localized: {
      es: "Doble jornada NBA en las TVs de los escalones amarillos — Celtics–Pistons en la tarde y luego 76ers–Knicks en la noche; asegura mesa temprano si quieres ambos.",
      fr: "Double programme NBA sur les TVs des yellow steps — Celtics–Pistons l’après-midi, puis 76ers–Knicks le soir ; prenez une table tôt si vous voulez les deux.",
    },
    priceFeel: "moderate",
    priceNote: "Bar pricing — WhatsApp +1 829-817-8147",
    priceNoteLocalized: {
      es: "Precios de bar — WhatsApp +1 829-817-8147",
      fr: "Tarifs bar — WhatsApp +1 829-817-8147",
    },
    attribution: "POP research · Flip Flop NBA Opening Night flyer",
    researchNotes:
      "Editor flyer: NBA Opening Night Tue 20 Oct; Celtics vs Pistons 3PM ET; 76ers vs Knicks 7PM ET; ALL GAMES LIVE.",
    updatedAt: "2026-10-20T20:00:00.000Z",
  },
  {
    eventId: "jl-coaching-zumba-cancer-2026-10-22",
    body: "Free pink-polo Zumba for Octubre Rosa at JL Coaching — open to non-members; wear the polo and don’t confuse it with Twenty’s paid Bichotas the same night.",
    localized: {
      es: "Zumba gratis de polo rosado por Octubre Rosa en JL Coaching — abierto a no miembros; ponte el polo y no lo confundas con el Bichotas de pago en Twenty la misma noche.",
      fr: "Zumba gratuite polo rose pour Octubre Rosa au JL Coaching — ouvert aux non-membres ; portez le polo et ne confondez pas avec le Bichotas payant à Twenty la même soirée.",
    },
    priceFeel: "free",
    priceNote: "Free entry — pink polo dress code; @jl_coachingcenter_pop",
    priceNoteLocalized: {
      es: "Entrada gratis — código polo rosado; @jl_coachingcenter_pop",
      fr: "Entrée gratuite — code polo rose ; @jl_coachingcenter_pop",
    },
    attribution: "POP research · JL Coaching Zumba Party flyer",
    researchNotes:
      "Editor flyer + IG @jl_coachingcenter_pop — Jueves 22 oct 6PM Zumba Party Contra el Cáncer de Mama; gratis; Gustavo + Antony Jerad; polo rosado.",
    updatedAt: "2026-10-20T18:00:00.000Z",
  },
  {
    eventId: "aura-disco-manny-figueroa-2026-10-24",
    body: "Saturday Aura Disco with Manny Figueroa from 8 PM — confirm cover/tables on @auracabarete; earlier start than some past 11:30 PM Aura Disco bills.",
    localized: {
      es: "Aura Disco del sábado con Manny Figueroa desde las 8 PM — confirma cover/mesas en @auracabarete; arranca antes que algunos Aura Disco a las 11:30 PM.",
      fr: "Aura Disco du samedi avec Manny Figueroa dès 20 h — confirmez cover/tables sur @auracabarete ; plus tôt que certains Aura Disco à 23 h 30.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @auracabarete / +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / +1 829-787-0140",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / +1 829-787-0140",
    },
    attribution: "POP research · Aura Disco Manny Figueroa flyer",
    researchNotes:
      "Editor flyer + IG @auracabarete — Saturday 24th 8:00PM Live DJ Manny Figueroa.",
    updatedAt: "2026-10-20T16:00:00.000Z",
  },
  {
    eventId: "voyvoy-social-heartz-2026-11-07",
    body: "Social Heartz builds a day-to-night sonic arc at VOYVOY from 4 PM — Sibil, Jordy, drea, ale b2b oily, and Nissa on the bill; Phase 1 tickets via @social.heartz, and swipe the detail carousel for each DJ flyer.",
    localized: {
      es: "Social Heartz arma un arco de día a noche en VOYVOY desde las 4 PM — Sibil, Jordy, drea, ale b2b oily y Nissa en el cartel; tickets Phase 1 vía @social.heartz, y desliza el carrusel del detalle por cada flyer de DJ.",
      fr: "Social Heartz construit un arc jour-nuit à VOYVOY dès 16 h — Sibil, Jordy, drea, ale b2b oily et Nissa à l’affiche ; tickets Phase 1 via @social.heartz, et glissez le carrousel détail pour chaque flyer DJ.",
    },
    priceFeel: "varies",
    priceNote: "Phase 1 tickets via @social.heartz bio — confirm @voyvoybar",
    priceNoteLocalized: {
      es: "Tickets Phase 1 vía bio @social.heartz — confirma @voyvoybar",
      fr: "Tickets Phase 1 via bio @social.heartz — confirmez @voyvoybar",
    },
    attribution: "POP research · Social Heartz DJ flyers @social.heartz",
    researchNotes:
      "Editor DJ flyers Nov 7 4PM VOYVOY: Sibil, Jordy Sánchez, drea, ale b2b oily, Nissa Gomez; Phase 1 tickets @social.heartz; gallery slides wired.",
    updatedAt: "2026-10-20T21:00:00.000Z",
  },
  {
    eventId: "ivan-garcia-conciliar-sueno-libertad-2026-11-07",
    body: "IGTE student night of Conciliar un Sueño de Libertad at 7:30 PM for RD$200 (+12) — same Saturday as Social Heartz at VOYVOY, so pick teatro or bayfront, not both without a plan.",
    localized: {
      es: "Noche de estudiantes IGTE con Conciliar un Sueño de Libertad a las 7:30 PM por RD$200 (+12) — mismo sábado que Social Heartz en VOYVOY, así que elige teatro o bahía, no ambos sin plan.",
      fr: "Soirée étudiants IGTE Conciliar un Sueño de Libertad à 19 h 30 pour RD$200 (+12) — même samedi que Social Heartz à VOYVOY, donc choisissez théâtre ou baie, pas les deux sans plan.",
    },
    priceFeel: "budget",
    priceNote: "RD$200 · +12 — RSVP 809-261-7393 / @teatroivangarcia",
    priceNoteLocalized: {
      es: "RD$200 · +12 — RSVP 809-261-7393 / @teatroivangarcia",
      fr: "RD$200 · +12 — RSVP 809-261-7393 / @teatroivangarcia",
    },
    attribution: "POP research · Iván García Conciliar flyer",
    researchNotes:
      "Editor flyer — Sáb 7 Nov 2026 7:30pm Sala Iván García; Conciliar un Sueño de Libertad; autor Eduardo Gautreau de Windt; dirección Arisleyda Beard; estudiantes IGTE; RD$200; +12 años.",
    updatedAt: "2026-10-20T21:00:00.000Z",
  },
  {
    eventId: "aquagym-costambar-swim-classes",
    seriesKey: "los-mangos-costambar:aquagym-swim-classes",
    body: "AquaGym swim and aquafitness in the Los Mangos club pool — kids from age 1 through adults; call +1 829-510-5914 for the class grid before you drive into Costambar.",
    localized: {
      es: "Natación y aquafitness AquaGym en la piscina de Los Mangos — niños desde 1 año hasta adultos; llama al +1 829-510-5914 por la grilla antes de ir a Costambar.",
      fr: "Natation et aquafitness AquaGym dans la piscine de Los Mangos — enfants dès 1 an jusqu’aux adultes ; appelez le +1 829-510-5914 pour la grille avant d’aller à Costambar.",
    },
    priceFeel: "varies",
    priceNote: "Call for class pricing — WhatsApp +1 829-510-5914 / @aquagymrd",
    priceNoteLocalized: {
      es: "Llama por precios de clase — WhatsApp +1 829-510-5914 / @aquagymrd",
      fr: "Appelez pour les tarifs de cours — WhatsApp +1 829-510-5914 / @aquagymrd",
    },
    attribution: "POP research · AquaGym flyer at Los Mangos Costambar",
    researchNotes:
      "Editor flyer @aquagymrd — Costambar Clases de Natación at Los Mangos Golf & Country Club (costambar-losmangos.com); kids from 1, aquafitness adults; 829-510-5914. Venue is the club, not AquaGym as a place.",
    updatedAt: "2026-10-22T01:00:00.000Z",
  },
  {
    eventId: "disco-club-gogo-dancers-2026-10-22",
    body: "Thursday gogo night at Latin Disco Club by the Brugal depots with Angel Carela hosting — adult-show energy on Manolo Tavarez, not a Malecón beach club; reserve 829-563-9469 before you treat doors as walk-in.",
    localized: {
      es: "Jueves de gogo en Latin Disco Club frente a los depósitos Brugal con Angel Carela — energía de show adulto en Manolo Tavarez, no un beach club del Malecón; reserva 829-563-9469 antes de asumir entrada walk-in.",
      fr: "Jeudi gogo au Latin Disco Club face aux dépôts Brugal avec Angel Carela — énergie show adulte sur Manolo Tavarez, pas un beach club du Malecón ; réservez 829-563-9469 avant d’assumer une entrée walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @latindiscoclubpp / 829-563-9469",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @latindiscoclubpp / 829-563-9469",
      fr: "Cover absent de l’affiche — confirmez @latindiscoclubpp / 829-563-9469",
    },
    attribution: "POP research · @latindiscoclubpp GOGO Dancers Night flyer",
    researchNotes:
      "Editor flyer + IG @latindiscoclubpp — Jueves 22 Oct GOGO Dancers Night; animación Angel Carela; Av. Circunvalación Sur / Manolo Tavarez frente depósitos Brugal; 829-563-9469; RG Production; ageHint 18-plus.",
    updatedAt: "2026-10-21T18:00:00.000Z",
  },
  {
    eventId: "natura-sunbar-sunset-sounds-em-zayd-2026-10-22",
    body: "Thursday SunBar sunset with guest DJ EM ZAYD again and extended happy hour — Perla Marina / Cabarete ocean deck at 6:15–9:15, not a Cabarete strip club night; come for cocktails at golden hour.",
    localized: {
      es: "Atardecer de jueves en SunBar con guest DJ EM ZAYD de nuevo y happy hour extendido — terraza océano Perla Marina / Cabarete 6:15–9:15, no un club de la strip; ven por cócteles a la hora dorada.",
      fr: "Sunset du jeudi au SunBar avec guest DJ EM ZAYD à nouveau et happy hour prolongé — terrasse océan Perla Marina / Cabarete 18 h 15–21 h 15, pas un club de la strip ; venez pour les cocktails à l’heure dorée.",
    },
    priceFeel: "moderate",
    priceNote: "Drinks + table — book +1 849-214-7010 / naturacabana.com",
    priceNoteLocalized: {
      es: "Bebidas + mesa — reserva +1 849-214-7010 / naturacabana.com",
      fr: "Boissons + table — réservez +1 849-214-7010 / naturacabana.com",
    },
    attribution: "POP research · SunBar Sunset & Sounds EM ZAYD Oct 22 flyer",
    researchNotes:
      "Editor flyer + naturacabana.com: Thu 22 Oct 2026 6:15–9:15 PM SunBar Guest DJ EM ZAYD, special extended happy hour; distinct from 1 Oct EM ZAYD seed.",
    updatedAt: "2026-10-21T17:00:00.000Z",
  },
  {
    eventId: "cabarete-boxing-club-movie-night-2026-10-22",
    body: "Free Surf’s Up screening at Cabarete Boxing Club Thursday 7 PM with Khong Kwan plates and popcorn — gym-yard movie night, not POP Cinemas Playa Dorada; everyone-welcome family send.",
    localized: {
      es: "Proyección gratis de Surf’s Up en Cabarete Boxing Club el jueves a las 7 PM con platos Khong Kwan y popcorn — cine en el patio del gym, no POP Cinemas Playa Dorada; todos bienvenidos.",
      fr: "Projection gratuite de Surf’s Up au Cabarete Boxing Club jeudi à 19 h avec plats Khong Kwan et popcorn — cinéma dans la cour du gym, pas POP Cinemas Playa Dorada ; tout le monde bienvenu.",
    },
    priceFeel: "free",
    priceNote: "Free movie — food/drinks on Khong Kwan menu · @cabareteboxingclub",
    priceNoteLocalized: {
      es: "Película gratis — comida/bebidas en menú Khong Kwan · @cabareteboxingclub",
      fr: "Film gratuit — boissons/plats menu Khong Kwan · @cabareteboxingclub",
    },
    attribution: "POP research · Cabarete Boxing Club Movie Night Surf’s Up flyer",
    researchNotes:
      "Editor flyer — Thursday 7 PM Movie Night Surf’s Up; free movie; everyone welcome; full Khong Kwan menu & popcorn; dated to 22 Oct 2026 (next Thu after ingest).",
    updatedAt: "2026-10-21T16:00:00.000Z",
  },
  {
    eventId: "twenty-disco-friday-dj-soky-2026-10-23",
    body: "No-cover Friday at Twenty Disco in Playa Dorada Mall with DJ Soky — mall club night, not Bichotas Thursday the night before; confirm doors on @twenty_disco_lounge if you need a table.",
    localized: {
      es: "Viernes sin cover en Twenty Disco en Playa Dorada Mall con DJ Soky — noche de club del mall, no el jueves Bichotas de la noche anterior; confirma puertas en @twenty_disco_lounge si quieres mesa.",
      fr: "Vendredi sans cover au Twenty Disco au Playa Dorada Mall avec DJ Soky — soirée club du mall, pas le jeudi Bichotas la veille ; confirmez les portes sur @twenty_disco_lounge si vous voulez une table.",
    },
    priceFeel: "free",
    priceNote: "No cover — drinks inside · @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Sin cover — bebidas adentro · @twenty_disco_lounge",
      fr: "Sans cover — boissons à l’intérieur · @twenty_disco_lounge",
    },
    attribution: "POP research · Twenty Disco Friday Night DJ Soky flyer",
    researchNotes:
      "Editor flyer — Vie 23 Oct Friday Night; beats by DJ Soky; no cover; Playa Dorada Mall.",
    updatedAt: "2026-10-21T15:00:00.000Z",
  },
  {
    eventId: "voyvoy-saturday-session-2026-10-24",
    body: "Bayfront Saturday Session at VOYVOY with Mohikaa and Emilio Sánchez, no cover, 9 PM–3 AM — dance-club energy on Cabarete Beach, not the soft-reopening bills earlier in October.",
    localized: {
      es: "Saturday Session frente a la bahía en VOYVOY con Mohikaa y Emilio Sánchez, sin cover, 9 PM–3 AM — energía de dance club en Cabarete Beach, no las noches de soft reopening de octubre.",
      fr: "Saturday Session face à la baie au VOYVOY avec Mohikaa et Emilio Sánchez, sans cover, 21 h–3 h — énergie dance club sur Cabarete Beach, pas les soft reopenings d’octobre.",
    },
    priceFeel: "free",
    priceNote: "No cover — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Sin cover — @voyvoybar · +1 809-571-0805",
      fr: "Sans cover — @voyvoybar · +1 809-571-0805",
    },
    attribution: "POP research · VOYVOY Saturday Session Mohikaa flyer",
    researchNotes:
      "Editor flyer + IG @voyvoybar — Sat 24 Oct 2026 9 PM–3 AM; Mohikaa + Emilio Sánchez; no cover; Cabarete Beach.",
    updatedAt: "2026-10-21T14:00:00.000Z",
  },
  {
    eventId: "francesca-samuele-natura-cabana-2026-10-24",
    body: "Saturday dinner-hour live duo at Natura Restaurant — Francesca & Samuele 7–9:30 PM on the Perla Marina beach deck; book a table before you treat it like a free open mic on Calle Principal.",
    localized: {
      es: "Dúo en vivo a la hora de cena en Natura Restaurant — Francesca & Samuele 7–9:30 PM en la terraza de playa de Perla Marina; reserva mesa antes de tratarlo como open mic gratis en Calle Principal.",
      fr: "Duo live à l’heure du dîner au Natura Restaurant — Francesca & Samuele 19 h–21 h 30 sur la terrasse plage de Perla Marina ; réservez une table avant de le traiter comme open mic gratuit sur Calle Principal.",
    },
    priceFeel: "moderate",
    priceNote: "Book your table — +1 849-214-7010 / naturacabana.com",
    priceNoteLocalized: {
      es: "Reserva tu mesa — +1 849-214-7010 / naturacabana.com",
      fr: "Réservez votre table — +1 849-214-7010 / naturacabana.com",
    },
    attribution: "POP research · Natura Saturday live Francesca & Samuele flyer",
    researchNotes:
      "Editor flyer Sat 24 Oct 2026 7–9:30 PM live music Francesca & Samuele, book your table; Natura Cabana Saturday live.music template (venue not printed on art).",
    updatedAt: "2026-10-21T13:00:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-banda-sin-limite-2026-10-30",
    body: "Cofresí terrace típico with Banda Sin Límite Friday from 8 PM for RD$200 — Ocean World Terrace stage, not the dolphin-park ticket line; call +1 809-291-2400 if you need a table.",
    localized: {
      es: "Típico en la terraza de Cofresí con Banda Sin Límite el viernes desde las 8 PM por RD$200 — tarima de Ocean World Terrace, no la fila de delfines; llama al +1 809-291-2400 si necesitas mesa.",
      fr: "Típico sur la terrasse de Cofresí avec Banda Sin Límite vendredi dès 20 h pour RD$200 — scène Ocean World Terrace, pas la file des dauphins ; appelez le +1 809-291-2400 si vous voulez une table.",
    },
    priceFeel: "budget",
    priceNote: "RD$200 p/p — info 809-291-2400 / @oceanworldterrace",
    priceNoteLocalized: {
      es: "RD$200 p/p — info 809-291-2400 / @oceanworldterrace",
      fr: "RD$200 p/p — info 809-291-2400 / @oceanworldterrace",
    },
    attribution: "POP research · Ocean World Terrace Banda Sin Límite flyer",
    researchNotes:
      "Editor flyer + IG @oceanworldterrace — Viernes 30 de octubre desde 8 PM; Banda Sin Límite; merengue típico; RD$200; Calle Principal #3 Cofresí; 809.291.2400.",
    updatedAt: "2026-10-21T12:00:00.000Z",
  },
  {
    eventId: "chameleon-cursed-room-ronny-alca-2026-11-01",
    body: "Ronny Alca’s last Sosúa stage night before Alofoke 3 — The Cursed Room Halloween at Chameleon Sport Bar (Sosúa Bay Center), not Natura’s same-Sunday Halloween dinner; RSVP +1 829-994-2304 before you treat doors as walk-in.",
    localized: {
      es: "La última noche de Ronny Alca en Sosúa antes de Alofoke 3 — The Cursed Room Halloween en Chameleon Sport Bar (Sosúa Bay Center), no la cena Halloween de Natura el mismo domingo; RSVP +1 829-994-2304 antes de asumir entrada walk-in.",
      fr: "Dernière nuit scène de Ronny Alca à Sosúa avant Alofoke 3 — The Cursed Room Halloween au Chameleon Sport Bar (Sosúa Bay Center), pas le dîner Halloween de Natura le même dimanche ; RSVP +1 829-994-2304 avant d’assumer une entrée walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP +1 829-994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP +1 829-994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — RSVP +1 829-994-2304 · @chameleonsportbar",
    },
    attribution: "POP research · The Cursed Room Ronny Alca flyer",
    researchNotes:
      "Editor flyer + caption — Domingo 01 Nov 2026 The Cursed Room Halloween Party; Ronny Alca last party before Casa de Alofoke 3; Chameleon Sport Bar Sosúa Bay Center Calle Alejo Martinez #1; RSVP (829) 994-2304; PD Entertainments / Pekke Redes.",
    updatedAt: "2026-10-21T19:00:00.000Z",
  },
  {
    eventId: "twenty-disco-angel-demons-2026-10-24",
    body: "Saturday Angel & Demons at Twenty Disco stacks DJ Yerry and DJ Choco with no cover until 1 AM — mall club night in Playa Dorada, not Ambar Bandoleras Friday on Luis Ginebra the night before.",
    localized: {
      es: "Angel & Demons del sábado en Twenty Disco junta a DJ Yerry y DJ Choco con sin cover hasta la 1 AM — noche de club del mall en Playa Dorada, no Bandoleras del viernes en Ambar en Luis Ginebra la noche anterior.",
      fr: "Angel & Demons du samedi au Twenty Disco aligne DJ Yerry et DJ Choco avec pas de cover jusqu’à 1 h — soirée club du mall à Playa Dorada, pas Bandoleras du vendredi à Ambar sur Luis Ginebra la veille.",
    },
    priceFeel: "free",
    priceNote: "No cover until 1 AM — drinks inside · @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Sin cover hasta la 1 AM — bebidas adentro · @twenty_disco_lounge",
      fr: "Sans cover jusqu’à 1 h — boissons à l’intérieur · @twenty_disco_lounge",
    },
    attribution: "POP research · Twenty Disco Angel & Demons flyer",
    researchNotes:
      "Editor flyer SAB 24 OCT Angel & Demons; DJ Yerry x DJ Choco; caption @ruddydelossantos_ — Playa Dorada Mall; no cover hasta la 1 AM. Flyer filename bump -v2.",
    updatedAt: "2026-10-22T01:00:00.000Z",
  },
  {
    eventId: "chameleon-haunted-monarka-2026-10-25",
    body: "Sunday Haunted night at Chameleon with DJ Monarka (now billed El Therian) — Sosúa Bay Center next to Coral Reef Casino; RSVP +1 829-994-2304 before you treat doors as walk-in, and don’t mix it with Twenty’s Angel & Demons the night before.",
    localized: {
      es: "Domingo Haunted en Chameleon con DJ Monarka (ahora El Therian) — Sosúa Bay Center junto a Coral Reef Casino; RSVP +1 829-994-2304 antes de asumir walk-in, y no lo mezcles con Angel & Demons de Twenty la noche anterior.",
      fr: "Dimanche Haunted au Chameleon avec DJ Monarka (désormais El Therian) — Sosúa Bay Center à côté du Coral Reef Casino ; RSVP +1 829-994-2304 avant d’assumer le walk-in, et ne confondez pas avec Angel & Demons de Twenty la veille.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP +1 829-994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP +1 829-994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — RSVP +1 829-994-2304 · @chameleonsportbar",
    },
    attribution: "POP research · Chameleon The Haunted flyer",
    researchNotes:
      "Editor flyer + caption @chameleonsportbar — Dom 25 Oct THE HAUNTED SAL SI PUEDES; DJ Monarka / flyer says LA VIBRA, caption says now EL THERIAN; Sosúa Bay Center Calle Alejo Martínez #1; RSVP (829) 994-2304; Pekke Redes.",
    updatedAt: "2026-10-22T01:00:00.000Z",
  },
  {
    eventId: "victrola-nba-2026-10-23",
    body: "Malecón NBA doubleheader on Victrola’s TVs — Pistons–Heat at 8, then Pelicans–Jazz at 9:30; claim a table early if you want both tips.",
    localized: {
      es: "Doble NBA en las TVs de Victrola en el Malecón — Pistons–Heat a las 8 y luego Pelicans–Jazz a las 9:30; asegura mesa temprano si quieres ambos tips.",
      fr: "Double NBA sur les TVs de Victrola sur le Malecón — Pistons–Heat à 20 h, puis Pelicans–Jazz à 21 h 30 ; prenez une table tôt si vous voulez les deux tip-offs.",
    },
    priceFeel: "moderate",
    priceNote: "Bar pricing — @victrolart",
    priceNoteLocalized: {
      es: "Precios de bar — @victrolart",
      fr: "Tarifs bar — @victrolart",
    },
    attribution: "POP research · Victrola NBA Friday flyer",
    researchNotes:
      "Editor carousel @victrolart — Vie 23 Oct NBA; Pistons vs Heat 8PM; Pelicans vs Jazz 9:30PM. Day card (not per-game seeds).",
    updatedAt: "2026-10-22T01:30:00.000Z",
  },
  {
    eventId: "victrola-lidom-2026-10-24",
    body: "Three LIDOM windows on one Saturday card at Victrola — Toros–Escogido 4 PM, Licey–Águilas 6 PM with the welcome-drink promo, Gigantes–Estrellas 7:30; ask which screen before you sit.",
    localized: {
      es: "Tres ventanas LIDOM en una ficha de sábado en Victrola — Toros–Escogido 4 PM, Licey–Águilas 6 PM con el trago de bienvenida, Gigantes–Estrellas 7:30; pregunta qué pantalla antes de sentarte.",
      fr: "Trois fenêtres LIDOM sur une fiche samedi à Victrola — Toros–Escogido 16 h, Licey–Águilas 18 h avec la boisson de bienvenue, Gigantes–Estrellas 19 h 30 ; demandez quel écran avant de vous asseoir.",
    },
    priceFeel: "moderate",
    priceNote: "Bar pricing — welcome drink promo on Licey–Águilas flyer · @victrolart",
    priceNoteLocalized: {
      es: "Precios de bar — promo trago de bienvenida en flyer Licey–Águilas · @victrolart",
      fr: "Tarifs bar — promo boisson de bienvenue sur l’affiche Licey–Águilas · @victrolart",
    },
    attribution: "POP research · Victrola LIDOM Saturday flyers",
    researchNotes:
      "Editor carousel @victrolart — Sab 24 Oct LIDOM day card: Toros vs Escogido 4PM; Licey vs Aguilas 6PM Ballantine welcome drink; Gigantes vs Estrellas 7:30PM (caption). Not per-game seeds.",
    updatedAt: "2026-10-22T01:45:00.000Z",
  },
  {
    eventId: "victrola-sports-sunday-2026-10-25",
    body: "One Sunday card stacks NFL at 1, Clásico at 4, then LIDOM + F1 from 5 — pick your screen at Victrola; don’t expect every matchup on the same TV.",
    localized: {
      es: "Una ficha de domingo apila NFL a la 1, Clásico a las 4 y luego LIDOM + F1 desde las 5 — elige pantalla en Victrola; no esperes todos los partidos en la misma TV.",
      fr: "Une fiche dimanche empile NFL à 13 h, Clasico à 16 h, puis LIDOM + F1 dès 17 h — choisissez l’écran à Victrola ; n’attendez pas tous les matchs sur la même TV.",
    },
    priceFeel: "moderate",
    priceNote: "Bar pricing — @victrolart",
    priceNoteLocalized: {
      es: "Precios de bar — @victrolart",
      fr: "Tarifs bar — @victrolart",
    },
    attribution: "POP research · Victrola Sports Sunday carousel",
    researchNotes:
      "Editor carousel @victrolart — Dom 25 Oct day card: Jets vs Dolphins 1PM; Barça vs Madrid 4PM; LIDOM triple 5PM; F1 US GP COTA 5PM. Lean day seed — not per-matchup.",
    updatedAt: "2026-10-22T02:00:00.000Z",
  },
  {
    eventId: "allison-sade-aura-2026-10-22",
    body: "Thursday 8 PM Allison Sade on Calle Principal sand — same named-set format as her Sep 17 Aura night; confirm cover before you treat it like a free open mic, and don’t mix it with Aura Disco Saturday.",
    localized: {
      es: "Jueves 8 PM Allison Sade en la arena de Calle Principal — el mismo formato de set con nombre que su noche del 17 sep en Aura; confirma cover antes de tratarlo como open mic gratis, y no lo mezcles con Aura Disco del sábado.",
      fr: "Jeudi 20 h Allison Sade sur le sable de Calle Principal — même format de set nommé que sa soirée du 17 sept. à Aura ; confirmez le cover avant de le traiter comme open mic gratuit, et ne confondez pas avec Aura Disco samedi.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — confirm @auracabarete / WhatsApp +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / WhatsApp +1 829-787-0140",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / WhatsApp +1 829-787-0140",
    },
    attribution: "POP research · Aura × Allison Sade flyer",
    researchNotes:
      "Editor flyer + user: Allison Sade LIVE MUSIC at Aura Cabarete; Thu 22 Oct 2026 8:00 PM. No date on art — date/time from user. Distinct title from allison-sade-aura-2026-09-17.",
    updatedAt: "2026-10-22T02:15:00.000Z",
  },
  {
    eventId: "rebeca-duque-aura-2026-10-29",
    body: "Thursday 8 PM Rebeca Duque on Calle Principal sand — same Aura live-music window as Allison Sade’s recent Thursday; confirm cover before you treat it like a free open mic, and don’t mix it with Aura Disco / Halloween later in the week.",
    localized: {
      es: "Jueves 8 PM Rebeca Duque en la arena de Calle Principal — la misma ventana de música en vivo de Aura que el jueves reciente de Allison Sade; confirma cover antes de tratarlo como open mic gratis, y no lo mezcles con Aura Disco / Halloween más tarde en la semana.",
      fr: "Jeudi 20 h Rebeca Duque sur le sable de Calle Principal — même créneau live Aura que le jeudi récent d’Allison Sade ; confirmez le cover avant de le traiter comme open mic gratuit, et ne confondez pas avec Aura Disco / Halloween plus tard dans la semaine.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — confirm @auracabarete / WhatsApp +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @auracabarete / WhatsApp +1 829-787-0140",
      fr: "Cover absent de l’affiche — confirmez @auracabarete / WhatsApp +1 829-787-0140",
    },
    attribution: "POP research · Aura × Rebeca Duque flyer",
    researchNotes:
      "Editor flyer: Rebeca Duque LIVE MUSIC at Aura; 8:00 PM | JUEVES 29 → Thu 29 Oct 2026. Distinct from allison-sade-aura-2026-10-22.",
    updatedAt: "2026-10-29T16:00:00.000Z",
  },
  {
    eventId: "tiki-bar-catamaran-party-2026-12-05",
    body: "Saturday Dec 5 Sosúa catamaran with Tiki — US$100 for open bar premium + sushi all-inclusive, Nattmusic and Lisa Oleinik 4–10 PM, ~40 people; don’t mix it with Premios Ola Dorada the same Saturday.",
    localized: {
      es: "Sábado 5 dic catamarán en Sosúa con Tiki — US$100 open bar premium + sushi all-inclusive, Nattmusic y Lisa Oleinik 4–10 PM, ~40 personas; no lo mezcles con Premios Ola Dorada el mismo sábado.",
      fr: "Samedi 5 déc. catamaran à Sosúa avec Tiki — US$100 open bar premium + sushi all-inclusive, Nattmusic et Lisa Oleinik 16 h–22 h, ~40 personnes ; ne confondez pas avec Premios Ola Dorada le même samedi.",
    },
    priceFeel: "varies",
    priceNote: "US$100 · open bar + sushi · @tikibarcabarete",
    priceNoteLocalized: {
      es: "US$100 · open bar + sushi · @tikibarcabarete",
      fr: "US$100 · open bar + sushi · @tikibarcabarete",
    },
    attribution: "POP research · @tikibarcabarete Catamaran Party flyer refresh",
    researchNotes:
      "Editor flyer refresh — Sat Dec 5 2026 4–10 PM; Sosúa; OPEN BAR PREMIUM + SUSHI BAR ALL INCLUSIVE; Nattmusic · Lisa Oleinik; $100 US; ~40 people. Hero -v3 editorial restyle.",
    updatedAt: "2026-12-01T22:00:00.000Z",
  },
  {
    eventId: "parada-el-choco-big-d-aperitivo-2026-10-27",
    body: "Tuesday 5–7 PM free-finger-food aperitivo with Big D on the Sosúa–Cabarete corridor — same House of Music window as BandItalia nights, not the RD$1,650 Thanksgiving dinner in November; RSVP WhatsApp +1 809-804-2510 if you want a table.",
    localized: {
      es: "Martes 5–7 PM aperitivo con finger food gratis y Big D en la carretera Sosúa–Cabarete — la misma ventana House of Music que las noches BandItalia, no la cena de Thanksgiving a RD$1,650 en noviembre; RSVP WhatsApp +1 809-804-2510 si quieres mesa.",
      fr: "Mardi 17 h–19 h apéritivo finger food offert avec Big D sur la route Sosúa–Cabarete — même créneau House of Music que les soirs BandItalia, pas le dîner Thanksgiving à RD$1 650 en novembre ; RSVP WhatsApp +1 809-804-2510 si vous voulez une table.",
    },
    priceFeel: "free",
    priceNote: "Free finger food · RSVP +1 809-804-2510 / @paradaelchoco",
    priceNoteLocalized: {
      es: "Finger food gratis · RSVP +1 809-804-2510 / @paradaelchoco",
      fr: "Finger food offert · RSVP +1 809-804-2510 / @paradaelchoco",
    },
    attribution: "POP research · @paradaelchoco Big D aperitivo flyer",
    researchNotes:
      "Editor flyer — Tue 27 Oct 2026 5–7 PM APERITIVO Big D (Dooner) LIVE, free finger food, WA +1 809 804 2510, Plaza Buen Gusto. (Thanksgiving Big D 26 Nov listing cancelled.)",
    updatedAt: "2026-10-22T18:00:00.000Z",
  },
  {
    eventId: "hard-rock-deeway-live-mix-2026-10-23",
    body: "Friday Deeway Live Mix on the Hard Rock El Batey floor — same DJ name as Chameleon’s Monster’s Ball, different room and night; confirm cover and set time on @hardrockcafepuertoplata before you treat Calle Duarte 7 as a walk-up free night.",
    localized: {
      es: "Viernes Deeway Live Mix en el piso del Hard Rock El Batey — el mismo nombre de DJ que el Monster’s Ball de Chameleon, otra sala y otra noche; confirma cover y hora del set en @hardrockcafepuertoplata antes de tratar Calle Duarte 7 como noche gratis walk-up.",
      fr: "Vendredi Deeway Live Mix sur le dancefloor Hard Rock El Batey — même nom de DJ que le Monster’s Ball de Chameleon, autre salle et autre nuit ; confirmez cover et heure du set sur @hardrockcafepuertoplata avant de traiter Calle Duarte 7 comme une soirée gratuite walk-in.",
    },
    priceFeel: "moderate",
    priceNote: "Cover/set time TBA — @hardrockcafepuertoplata / +1 849-505-7778",
    priceNoteLocalized: {
      es: "Cover/hora por confirmar — @hardrockcafepuertoplata / +1 849-505-7778",
      fr: "Cover/heure à confirmer — @hardrockcafepuertoplata / +1 849-505-7778",
    },
    attribution: "POP research · Hard Rock × Deeway Live Mix flyer",
    researchNotes:
      "Editor flyer Hard Rock Cafe Puerto Plata LIVE MIX DEEWAY; user: Friday at Hard Rock (= Fri 23 Oct 2026). No clock time or cover on art. Phone +1 849-505-7778 from venue seed.",
    updatedAt: "2026-10-22T17:00:00.000Z",
  },
  {
    eventId: "tiki-bar-henry-jimenez-2026-10-23",
    body: "Friday open-format booth at the central Cabarete thatch bar near Casino #1 — Henry Jiménez on decks, not a beach-club sand set; confirm doors on @tikibarcabarete (usually closed Mondays) before you pin the neon parrot.",
    localized: {
      es: "Cabina open format del viernes en el bar tiki del centro de Cabarete cerca del Casino #1 — Henry Jiménez en las decks, no un set de arena de beach club; confirma puertas en @tikibarcabarete (suele cerrar lunes) antes de clavar el loro neón.",
      fr: "Cabine open format du vendredi au bar tiki du centre de Cabarete près du Casino #1 — Henry Jiménez aux platines, pas un set sable de beach club ; confirmez les portes sur @tikibarcabarete (souvent fermé lundi) avant d’épingler le perroquet néon.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — confirm @tikibarcabarete",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @tikibarcabarete",
      fr: "Cover absent de l’affiche — confirmez @tikibarcabarete",
    },
    attribution: "POP research · @tikibarcabarete × @djhenryjimenez flyer",
    researchNotes:
      "Editor flyer + caption — Viernes 23 open format by djay Henry @tikibarcabarete; no clock time on art; venue happy hour typically 5–8 PM.",
    updatedAt: "2026-10-22T16:00:00.000Z",
  },
  {
    eventId: "premios-ola-dorada-2026-12-05",
    body: "December beauty-and-culture awards night at Casa Marina Reef — red carpet 7 PM, show 8 PM; follow @missoladorada_rd for tickets/dress code, and treat the hotel pin as a one-night listing (no POP venue page).",
    localized: {
      es: "Noche de premios de belleza y cultura en diciembre en Casa Marina Reef — alfombra roja 7 PM, show 8 PM; sigue @missoladorada_rd para boletos/dress code, y trata el pin del hotel como listado de una sola noche (sin página de venue POP).",
      fr: "Soirée de prix beauté et culture en décembre à Casa Marina Reef — tapis rouge 19 h, spectacle 20 h ; suivez @missoladorada_rd pour billets/dress code, et traitez l’épingle hôtel comme une fiche d’une seule nuit (pas de page venue POP).",
    },
    priceFeel: "varies",
    priceNote:
      "Tickets/dress not on flyer — @missoladorada_rd · IG place casa-marina-reef-puerto-plata",
    priceNoteLocalized: {
      es: "Boletos/dress no en el flyer — @missoladorada_rd · IG place casa-marina-reef-puerto-plata",
      fr: "Billets/dress absents de l’affiche — @missoladorada_rd · IG place casa-marina-reef-puerto-plata",
    },
    attribution: "POP research · Premios Ola Dorada flyer · @missoladorada_rd",
    researchNotes:
      "Editor flyer + IG @premiosoladorada caption — 5 Dec 2026 Casa Marina Reef Sosúa; alfombra 7 PM / show 8 PM. No venueSlug per editor (hotel night only). Links: https://www.instagram.com/missoladorada_rd/ and https://www.instagram.com/popular/casa-marina-reef-puerto-plata/.",
    updatedAt: "2026-10-22T14:00:00.000Z",
  },
  {
    eventId: "lokuras-pop-percusion-latina-2026-10-25",
    body: "Sunday 6 PM congas in the centro café-bar by the JCE — same Somos Salsa descarga as Sep 20, dated Oct 25; pin Juan Bosch #11, not a Malecón deck, and confirm cover on @lokuraspop.",
    localized: {
      es: "Domingo 6 PM de congas en el café-bar del centro junto a la JCE — la misma descarga Somos Salsa del 20 sep, fechada 25 oct; clava Juan Bosch #11, no una terraza del Malecón, y confirma cover en @lokuraspop.",
      fr: "Dimanche 18 h de congas dans le café-bar du centre près de la JCE — même descarga Somos Salsa que le 20 sept., datée 25 oct. ; épinglez Juan Bosch n° 11, pas une terrasse du Malecón, et confirmez le cover sur @lokuraspop.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — confirm @lokuraspop; budget picadera and drinks",
    priceNoteLocalized: {
      es: "Cover no en el flyer — confirma @lokuraspop; presupuesta picadera y tragos",
      fr: "Cover absent de l’affiche — confirmez @lokuraspop ; budget picadera et verres",
    },
    attribution: "POP research · @lokuraspop Percusión Latina flyer",
    researchNotes:
      "Editor flyer + IG @lokuraspop — Domingo 25 de octubre desde 6:00 PM Percusión Latina Somos Salsa; Calle Profesor Juan Bosch near JCE. Distinct title from lokuras-pop-percusion-latina-2026-09-20.",
    updatedAt: "2026-10-22T15:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-bandoleras-2026-10-23",
    body: "Bandoleras Friday with Jhon Parra at Ambar — ladies free drinks until 11 PM, cowboy dress code for the Fri–Sat theme; walk-ups OK, but reserved tables must land by 11:30 PM or you can lose the hold — not Twenty’s no-cover DJ Soky Friday at Playa Dorada Mall.",
    localized: {
      es: "Bandoleras del viernes con Jhon Parra en Ambar — free drinks for ladies hasta las 11 PM y dress code vaquero del tema vie–sáb; walk-up OK, pero si tienes reserva llega antes de las 11:30 PM o puedes perderla — no es el viernes sin cover de DJ Soky en Twenty en Playa Dorada Mall.",
      fr: "Bandoleras du vendredi avec Jhon Parra à Ambar — free drinks for ladies jusqu’à 23 h et dress code cowboy du thème ven–sam ; walk-in OK, mais une réservation exige l’arrivée avant 23 h 30 sinon vous pouvez la perdre — pas le vendredi sans cover DJ Soky au Twenty au Playa Dorada Mall.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — ladies free drinks to 11 PM · RSVP (809) 781-8677",
    priceNoteLocalized: {
      es: "Cover por confirmar — free drinks for ladies hasta las 11 PM · RSVP (809) 781-8677",
      fr: "Cover à confirmer — free drinks for ladies jusqu’à 23 h · RSVP (809) 781-8677",
    },
    attribution: "POP research · Ambar Lounge Bandoleras flyer + dress-code post",
    researchNotes:
      "Editor flyer BANDOLERAS FRIDAY beats by Jhon Parra; free drinks for ladys hasta las 11 PM; RSVP (809)-781-8677. Follow-up IG post: themed Fri+Sat dress code; walk-ups OK; reserved arrival max 11:30 PM or lose hold. Removed unconfirmed Sat 24 Chris Plasencia x Adrián Tineo caption seed (no flyer / not on IG).",
    updatedAt: "2026-10-23T18:40:00.000Z",
  },
  {
    eventId: "justin-santos-rancho-catalina-2026-10-25",
    body: "Sunday 2:30 PM no-cover live set with Justin Santos at Rancho La Catalina in El Cupey — ranch lunch energy, not a Playa Dorada mall club night; call ahead if you want a shaded table for the set.",
    localized: {
      es: "Domingo 2:30 PM sin cover con Justin Santos en Rancho La Catalina en El Cupey — energía de almuerzo de rancho, no una noche de club del mall en Playa Dorada; llama si quieres mesa a la sombra para el set.",
      fr: "Dimanche 14 h 30 sans cover avec Justin Santos au Rancho La Catalina à El Cupey — énergie déjeuner ranch, pas une soirée club du mall à Playa Dorada ; appelez si vous voulez une table à l’ombre pour le set.",
    },
    priceFeel: "free",
    priceNote: "No cover — food/drinks on the ranch menu · +1 809-781-3737",
    priceNoteLocalized: {
      es: "Sin cover — comida/bebidas en el menú del rancho · +1 809-781-3737",
      fr: "Sans cover — repas/boissons au menu du ranch · +1 809-781-3737",
    },
    attribution: "POP research · Rancho La Catalina Justin Santos flyer",
    researchNotes:
      "Editor flyer OCT. 25 Música en Vivo JUSTIN SANTOS 2:30PM | NO COVER · @rancholacatalina.",
    updatedAt: "2026-10-21T21:00:00.000Z",
  },
  {
    eventId: "kite-street-son-cubano-2026-10-25",
    body: "Free Sunday 6 PM son cubano class on Calle Sánchez Kite Street with Academia Sabor Latino — not Umbrella Street and not the prior salsa/bachata free Sundays; beginners welcome, confirm @kitestreetpop before you treat it as drop-in.",
    localized: {
      es: "Clase gratis de son cubano el domingo a las 6 PM en Kite Street / Calle Sánchez con Academia Sabor Latino — no es Calle de las Sombrillas ni los domingos previos de salsa/bachata gratis; principiantes bienvenidos, confirma @kitestreetpop antes de tratarlo como drop-in.",
      fr: "Cours gratuit de son cubain dimanche à 18 h sur Kite Street / Calle Sánchez avec Academia Sabor Latino — pas Umbrella Street ni les dimanches salsa/bachata gratuits précédents ; débutants bienvenus, confirmez @kitestreetpop avant de le traiter comme drop-in.",
    },
    priceFeel: "free",
    priceNote: "Free class — no cover on flyer · @kitestreetpop",
    priceNoteLocalized: {
      es: "Clase gratis — sin cover en el flyer · @kitestreetpop",
      fr: "Cours gratuit — pas de cover sur l’affiche · @kitestreetpop",
    },
    attribution: "POP research · @kitestreetpop × Academia de Baile Sabor Latino",
    researchNotes:
      "Editor flyer + IG @kitestreetpop — Dom 25 Oct 2026 6:00 PM Clases de Son Cubano GRATIS; Victrola 037 + Academia de Baile Sabor Latino.",
    updatedAt: "2026-10-21T20:30:00.000Z",
  },
  {
    eventId: "caribbean-surf-junior-puntilla-2026-11-14",
    body: "Cancelled — CSC pulled the 14 Nov La Puntilla junior surf day; watch @caribbeansurfconnection for a reschedule, and keep Dec 27–28 Encuentro on the calendar separately.",
    localized: {
      es: "Cancelado — CSC retiró el día junior de surf del 14 nov en La Puntilla; sigue @caribbeansurfconnection por una nueva fecha, y mantén aparte el 27–28 dic en Encuentro.",
      fr: "Annulé — CSC a retiré la journée junior de surf du 14 nov à La Puntilla ; suivez @caribbeansurfconnection pour une reprise, et gardez à part les 27–28 déc. à Encuentro.",
    },
    priceFeel: "varies",
    priceNote: "Register via @caribbeansurfconnection link in bio",
    priceNoteLocalized: {
      es: "Inscríbete vía link in bio de @caribbeansurfconnection",
      fr: "Inscription via link in bio @caribbeansurfconnection",
    },
    attribution: "POP research · Caribbean Surf Connection junior comps flyer",
    researchNotes:
      "CANCELLED — @caribbeansurfconnection IG + urgent flyer: Sat 14 Nov La Puntilla junior surf competition cancelled; more info later. Seed id in REMOVED_SEED_EVENT_IDS.",
    updatedAt: "2026-11-12T22:30:00.000Z",
  },
  {
    eventId: "caribbean-surf-junior-encuentro-2026-12-27",
    body: "Two-day junior surf stop at Playa Encuentro La Izquierda (27–28 Dec) — register on @caribbeansurfconnection; not Masters Surf Reunion’s early-November Encuentro week, and not the cancelled Nov 14 La Puntilla junior day.",
    localized: {
      es: "Parada junior de dos días en Playa Encuentro La Izquierda (27–28 dic) — inscríbete en @caribbeansurfconnection; no es la semana de Masters Surf Reunion a principios de noviembre en Encuentro, ni el día junior del 14 nov en La Puntilla (cancelado).",
      fr: "Étape junior de deux jours à Playa Encuentro La Izquierda (27–28 déc.) — inscrivez-vous sur @caribbeansurfconnection ; pas la semaine Masters Surf Reunion début novembre à Encuentro, ni la journée junior du 14 nov à La Puntilla (annulée).",
    },
    priceFeel: "varies",
    priceNote: "Register via @caribbeansurfconnection link in bio",
    priceNoteLocalized: {
      es: "Inscríbete vía link in bio de @caribbeansurfconnection",
      fr: "Inscription via link in bio @caribbeansurfconnection",
    },
    attribution: "POP research · Caribbean Surf Connection junior comps flyer",
    researchNotes:
      "Editor flyer divisions refresh 2026-12-09 — Dec 27–28 Cabarete Playa Encuentro La Izquierda; White Water Push-In, Open Parent Assist, 11-8/14-12/17-15 Girls & Boys, Men’s Division; @caribbeansurfconnection. Nov 14 Puntilla cancelled 2026-11-12. Hero bumped to -v2.",
    updatedAt: "2026-12-09T14:30:00.000Z",
  },
  {
    eventId: "proyecto-x-el-calabozo-2026-10-31",
    body: "Secret-location Halloween house party from Proyecto X — RD$1,500 (4-for-3) with a full overnight game schedule; join Los silenciosos POP on WhatsApp or DM @proyecto_x_pop for the address (no map pin).",
    localized: {
      es: "Fiesta Halloween de ubicación secreta de Proyecto X — RD$1,500 (4 pagan 3) con cronograma de juegos toda la noche; únete a Los silenciosos POP en WhatsApp o DM @proyecto_x_pop para la dirección (no hay pin walk-up).",
      fr: "Soirée Halloween lieu secret de Proyecto X — RD$1,500 (4 pour 3) avec programme de jeux toute la nuit ; rejoignez Los silenciosos POP sur WhatsApp ou DM @proyecto_x_pop pour l’adresse (pas d’épingle walk-in).",
    },
    priceFeel: "moderate",
    priceNote: "RD$1,500 · group of 4 pay for 3 · WhatsApp +1 809-614-7745",
    priceNoteLocalized: {
      es: "RD$1,500 · coro de 4 pagan 3 · WhatsApp +1 809-614-7745",
      fr: "RD$1,500 · groupe de 4 = 3 payent · WhatsApp +1 809-614-7745",
    },
    attribution: "POP research · Proyecto X El Calabozo flyer + WhatsApp invite",
    researchNotes:
      "Editor flyers — Sábado 31 Oct El Calabozo; ubicación secreta Puerto Plata; RD$1,500; coro de 4 solo pagan 3; +1 809-614-7745 / DM @proyecto_x_pop; cronograma 8 PM–5 AM; WhatsApp group Los silenciosos POP invite https://chat.whatsapp.com/JWibgYONhzF0JwtfIOyZWx. No venueSlug / no map pin — secret location.",
    updatedAt: "2026-10-30T21:50:00.000Z",
  },
  {
    eventId: "mirando-pa-otro-lao-8-puerto-plata-2026-11-17",
    body: "Parque Central outdoor screen moved to Thursday 3 Dec at 7:00 PM — same Plaza Independencia pin as the rain-out Sunday 22 night; grab the film order on @mirandopaotrolao before you sit down.",
    localized: {
      es: "La pantalla del Parque Central pasó al jueves 3 dic a las 7:00 PM — el mismo pin de Plaza Independencia de la noche del domingo 22; revisa el orden de films en @mirandopaotrolao antes de sentarte.",
      fr: "L’écran du Parque Central est reporté au jeudi 3 déc. à 19 h — même épingle Plaza Independencia que la soirée dimanche 22 ; vérifiez l’ordre des films sur @mirandopaotrolao avant de vous asseoir.",
    },
    priceFeel: "varies",
    priceNote: "Admission not posted — @mirandopaotrolao · Thu 3 Dec 7:00 PM",
    priceNoteLocalized: {
      es: "Entrada no publicada — @mirandopaotrolao · jue 3 dic 7:00 PM",
      fr: "Entrée non publiée — @mirandopaotrolao · jeu. 3 déc. 19 h",
    },
    attribution:
      "POP research · @mirandopaotrolao Parque Central reschedule flyer (Thu 3 Dec)",
    researchNotes:
      "Editor purple Parque Central flyer — Jueves 3 Diciembre 2026 7:00 PM Parque Central Puerto Plata. Reschedule of prior Dom 22 Nov pin; keep event id mirando-pa-otro-lao-8-puerto-plata-2026-11-17; venueSlug plaza-independencia. New flyer as card hero; Dom 22 programación no longer listed (confirm on IG).",
    updatedAt: "2026-11-28T22:00:00.000Z",
  },
  {
    eventId: "vinoteca-caballitos-halloween-2026-10-31",
    body: "Halloween típico at Marien’s wine lounge from 10 PM — free Caballitos set, not Grand Prix’s Friday Caballitos; WhatsApp +1 849-451-1197 before you dress for Costa Dorada.",
    localized: {
      es: "Típico de Halloween en el wine lounge del Marien desde las 10 PM — set gratis de Caballitos, no el Caballitos del viernes en Grand Prix; WhatsApp +1 849-451-1197 antes de vestirte para Costa Dorada.",
      fr: "Típico d’Halloween au wine lounge du Marien dès 22 h — set gratuit Caballitos, pas le Caballitos du vendredi au Grand Prix ; WhatsApp +1 849-451-1197 avant de vous habiller pour Costa Dorada.",
    },
    priceFeel: "free",
    priceNote: "Free show · drinks on you · WhatsApp +1 849-451-1197",
    priceNoteLocalized: {
      es: "Show gratis · tragos aparte · WhatsApp +1 849-451-1197",
      fr: "Spectacle gratuit · boissons à part · WhatsApp +1 849-451-1197",
    },
    attribution: "POP research · @vinotecamarienpp Halloween Caballitos flyer",
    researchNotes:
      "Editor flyer + IG @vinotecamarienpp — Sáb 31 Oct 10 PM Fiesta de los Caballitos AL 2x1 El Padre y El Jr.; GRATIS; Carretera Luperón Costa Dorada; WA 849-451-1197; Vinotinto wine house logo.",
    updatedAt: "2026-10-23T22:00:00.000Z",
  },
  {
    eventId: "bachata-colmado-cabarete-2026-11-01",
    body: "Sunday bachata and dominó at Mini Market Vásquez on Callejón de la Loma (frente al Dream Project) — no POP venue page for the colmado; pin the market and confirm on @fraimy.nadine before you treat it like a club night.",
    localized: {
      es: "Bachata y dominó del domingo en Mini Market Vásquez en Callejón de la Loma (frente al Dream Project) — sin página de venue POP para el colmado; clava el mercado y confirma en @fraimy.nadine antes de tratarlo como noche de club.",
      fr: "Bachata et dominó du dimanche au Mini Market Vásquez sur Callejón de la Loma (face au Dream Project) — pas de page venue POP pour le colmado ; épinglez le marché et confirmez sur @fraimy.nadine avant d’y aller comme une nuit club.",
    },
    priceFeel: "budget",
    priceNote: "Colmado hang — cover not printed · confirm @fraimy.nadine",
    priceNoteLocalized: {
      es: "Hang de colmado — cover no impreso · confirma @fraimy.nadine",
      fr: "Hang colmado — cover non imprimé · confirmez @fraimy.nadine",
    },
    attribution: "POP research · Bachata Escape × Flow Dance colmado flyer",
    researchNotes:
      "Editor flyer + IG @fraimy.nadine — Dom 1 Nov 6–10 PM Bachata Colmado Cabarete; Mini Market Vasquez; Callejón de la Loma frente al Dream Project. No venueSlug per editor.",
    updatedAt: "2026-10-23T21:45:00.000Z",
  },
  {
    eventId: "disco-club-viernes-tropical-2026-10-23",
    body: "Friday tropical floor at Latin Disco Club with DJ Rafelito — same Brugal-warehouse stretch as other Disco Club bills, not Thursday’s GOGO; call +1 829-563-9469 for cover before you pin Circunvalación Sur.",
    localized: {
      es: "Pista tropical del viernes en Latin Disco Club con DJ Rafelito — el mismo tramo frente a Brugal que otras noches del Disco Club, no el GOGO del jueves; llama +1 829-563-9469 por el cover antes de clavar Circunvalación Sur.",
      fr: "Piste tropicale du vendredi au Latin Disco Club avec DJ Rafelito — même tronçon face Brugal que les autres nuits Disco Club, pas le GOGO du jeudi ; appelez +1 829-563-9469 pour le cover avant d’épingler Circunvalación Sur.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — info +1 829-563-9469 · @latindiscoclubpp",
    priceNoteLocalized: {
      es: "Cover por confirmar — info +1 829-563-9469 · @latindiscoclubpp",
      fr: "Cover à confirmer — infos +1 829-563-9469 · @latindiscoclubpp",
    },
    attribution: "POP research · Latin Disco Club Viernes Tropical flyer",
    researchNotes:
      "Editor flyer — Viernes 23 Tropical; DJ Rafelito; 829-563-9469; Av. Circunvalación Sur frente depósitos Brugal.",
    updatedAt: "2026-10-23T21:30:00.000Z",
  },
  {
    eventId: "grand-prix-caballitos-2026-10-23",
    body: "Free Friday Caballitos at Grand Prix in La Javilla (Edificio Grand Prix by Bomba) — El Padre y El Hijo al 2x1, not Vinoteca’s Halloween Caballitos a week later; confirm doors on @grandprixrd.",
    localized: {
      es: "Caballitos gratis del viernes en Grand Prix en La Javilla (Edificio Grand Prix junto a Bomba) — El Padre y El Hijo al 2x1, no el Caballitos Halloween de Vinoteca una semana después; confirma puertas en @grandprixrd.",
      fr: "Caballitos gratuit du vendredi au Grand Prix à La Javilla (Edificio Grand Prix près de Bomba) — El Padre y El Hijo al 2x1, pas le Caballitos Halloween Vinoteca une semaine plus tard ; confirmez les portes sur @grandprixrd.",
    },
    priceFeel: "free",
    priceNote: "Free live show — drinks on you · @grandprixrd",
    priceNoteLocalized: {
      es: "Show en vivo gratis — tragos aparte · @grandprixrd",
      fr: "Show live gratuit — boissons à part · @grandprixrd",
    },
    attribution: "POP research · @grandprixrd Los Caballitos flyer",
    researchNotes:
      "Editor flyer — Viernes 23 Oct Los Caballitos El Padre y El Hijo al 2x1; show en vivo GRATIS; Grand Prix Smart Shop La Javilla; Brugal logos.",
    updatedAt: "2026-10-23T21:15:00.000Z",
  },
  {
    eventId: "copa-gencloben-final-2026-10-24",
    body: "Public tennis final day at Sea Horse Ranch courts on the Sosúa–Cabarete road — open gates, not a Hard Rock concert; confirm with @seahorseranchcabarete / @caplinpointrd before you treat the ranch like a walk-up beach club.",
    localized: {
      es: "Día de final de tenis abierta al público en las canchas de Sea Horse Ranch en la carretera Sosúa–Cabarete — puertas abiertas, no un concierto de Hard Rock; confirma con @seahorseranchcabarete / @caplinpointrd antes de tratar el ranch como beach club walk-up.",
      fr: "Journée de finale de tennis ouverte au public sur les courts Sea Horse Ranch sur la route Sosúa–Cabarete — portes ouvertes, pas un concert Hard Rock ; confirmez avec @seahorseranchcabarete / @caplinpointrd avant de traiter le ranch comme un beach club walk-in.",
    },
    priceFeel: "free",
    priceNote: "Open to the public — confirm gates @seahorseranchcabarete",
    priceNoteLocalized: {
      es: "Abierto al público — confirma puertas @seahorseranchcabarete",
      fr: "Ouvert au public — confirmez les portes @seahorseranchcabarete",
    },
    attribution: "POP research · II Copa Gencloben Gran Final flyer",
    researchNotes:
      "Editor flyer — 24 Oct Gran Final; abierto al público; Sea Horse Ranch court hero; partners Caplin Point, Hard Rock, Millennium, La Zarina, Dwight Global.",
    updatedAt: "2026-10-23T21:00:00.000Z",
  },
  {
    eventId: "ivan-garcia-salvador-perez-2026-11-21",
    body: "Free actor talk with Salvador Pérez Martínez (El Pera) at Sala Iván García on 21 Nov — not the 28 Nov anniversary graduation and not La Rosa Niña outdoors on 5 Dec.",
    localized: {
      es: "Charla gratis con el actor Salvador Pérez Martínez (El Pera) en Sala Iván García el 21 nov — no es la graduación del aniversario del 28 nov ni La Rosa Niña al aire libre el 5 dic.",
      fr: "Rencontre gratuite avec l’acteur Salvador Pérez Martínez (El Pera) à Sala Iván García le 21 nov. — pas la remise des diplômes du 28 nov. ni La Rosa Niña en plein air le 5 déc.",
    },
    priceFeel: "free",
    priceNote: "Free entry — @teatroivangarcia",
    priceNoteLocalized: {
      es: "Entrada gratis — @teatroivangarcia",
      fr: "Entrée gratuite — @teatroivangarcia",
    },
    attribution: "POP research · Iván García × Salvador Pérez flyer",
    researchNotes:
      "Editor flyer — Sáb 21 Nov 7:30 PM Encuentro con Salvador Pérez Martínez (El Pera o Perita); entrada gratis; Sala Iván García.",
    updatedAt: "2026-10-23T20:45:00.000Z",
  },
  {
    eventId: "ivan-garcia-16-aniversario-2026-11-28",
    body: "16th-anniversary night plus acting-program graduation with student demo at Sala Iván García — 7:30 PM on 28 Nov; not the Salvador Pérez talk the week before.",
    localized: {
      es: "Noche del 16.º aniversario más graduación del programa de actuación con demo de estudiantes en Sala Iván García — 7:30 PM el 28 nov; no es la charla con Salvador Pérez de la semana anterior.",
      fr: "Soirée du 16e anniversaire plus remise des diplômes du programme d’acteur avec démo des élèves à Sala Iván García — 19 h 30 le 28 nov. ; pas la rencontre Salvador Pérez de la semaine précédente.",
    },
    priceFeel: "varies",
    priceNote: "Admission not on flyer — confirm @teatroivangarcia",
    priceNoteLocalized: {
      es: "Entrada no en el flyer — confirma @teatroivangarcia",
      fr: "Entrée absente du flyer — confirmez @teatroivangarcia",
    },
    attribution: "POP research · Iván García 16 años / graduación flyer",
    researchNotes:
      "Editor flyer — Sáb 28 Nov 7:30 PM; 16 años; graduación jóvenes y adultos; demostración artística estudiantes; Sala Iván García Puerto Plata.",
    updatedAt: "2026-10-23T20:30:00.000Z",
  },
  {
    eventId: "ivan-garcia-rosa-nina-2026-12-05",
    body: "Free outdoor La Rosa Niña at Parque Central on 5 Dec — Rubén Darío / Christmas-miracle inspired, not the indoor anniversary graduation on 28 Nov; pin Plaza Independencia.",
    localized: {
      es: "La Rosa Niña gratis al aire libre en Parque Central el 5 dic — inspirada en Rubén Darío / milagro de la navidad, no la graduación de aniversario bajo techo del 28 nov; clava Plaza Independencia.",
      fr: "La Rosa Niña gratuite en plein air au Parque Central le 5 déc. — inspirée de Rubén Darío / miracle de Noël, pas la remise des diplômes d’anniversaire en salle du 28 nov. ; épinglez Plaza Independencia.",
    },
    priceFeel: "free",
    priceNote: "Free outdoor show — Parque Central Puerto Plata",
    priceNoteLocalized: {
      es: "Función al aire libre gratis — Parque Central Puerto Plata",
      fr: "Spectacle en plein air gratuit — Parque Central Puerto Plata",
    },
    attribution: "POP research · Iván García La Rosa Niña flyer",
    researchNotes:
      "Editor flyer — Sáb 5 Dic 7:30 PM; Parque Central; entrada gratis; obra inspirada en poema Rubén Darío y El milagro de la navidad.",
    updatedAt: "2026-10-23T20:15:00.000Z",
  },
  {
    eventId: "todos-somos-luperon-montecristi-2026-11-14",
    body: "Civic Todos Somos Luperón outdoors at Parque Central de Montecristi on 14 Nov — west of the usual North Coast strip, no POP venue page; not the Puerto Plata Plaza Independencia run from 8 Sep.",
    localized: {
      es: "Todos Somos Luperón cívico al aire libre en el Parque Central de Montecristi el 14 nov — al oeste de la franja Norte habitual, sin página de venue POP; no es la función de Plaza Independencia en Puerto Plata del 8 sep.",
      fr: "Todos Somos Luperón civique en plein air au Parque Central de Montecristi le 14 nov. — à l’ouest de la bande Nord habituelle, pas de page venue POP ; pas la représentation Plaza Independencia à Puerto Plata du 8 sept.",
    },
    priceFeel: "varies",
    priceNote: "Admission not on flyer — Montecristi Parque Central pin only",
    priceNoteLocalized: {
      es: "Entrada no en el flyer — solo pin Parque Central Montecristi",
      fr: "Entrée absente du flyer — épingle Parque Central Montecristi seulement",
    },
    attribution: "POP research · Iván García Todos Somos Luperón Montecristi flyer",
    researchNotes:
      "Editor flyer — Sáb 14 Nov 6:30 PM; Parque Central de Montecristi; no venueSlug. Distinct from todos-somos-luperon-2026-09-08 Puerto Plata.",
    updatedAt: "2026-10-23T20:00:00.000Z",
  },
  {
    eventId: "petit-francois-sunday-brunch",
    seriesKey: "le-petit-francois:weekly:0",
    body: "Sunday brunch tables at the Chaparral beach bar — call +1 829-492-2910 before you assume walk-up; not Friday karaoke and not the dated Halloween or Canadian Thanksgiving menus.",
    localized: {
      es: "Mesas de brunch del domingo en el beach bar de Chaparral — llama +1 829-492-2910 antes de asumir walk-up; no es el karaoke del viernes ni los menús fechados de Halloween o Thanksgiving canadiense.",
      fr: "Tables brunch du dimanche au beach bar de Chaparral — appelez +1 829-492-2910 avant d’assumer le walk-in ; pas le karaoké du vendredi ni les menus Halloween / Thanksgiving canadien datés.",
    },
    priceFeel: "moderate",
    priceNote: "Brunch pricing TBA — +1 829-492-2910 · @lepetitfrancois.rd",
    priceNoteLocalized: {
      es: "Precio de brunch por confirmar — +1 829-492-2910 · @lepetitfrancois.rd",
      fr: "Tarif brunch à confirmer — +1 829-492-2910 · @lepetitfrancois.rd",
    },
    attribution: "POP research · Le Petit François Domingos de Brunch flyer",
    researchNotes:
      "Editor flyer — Domingos de Brunch en Le Petit François; liquor store / beach bar / restaurante; todos los domingos.",
    updatedAt: "2026-10-23T19:45:00.000Z",
  },
  {
    eventId: "cremo-karaoke-tuesday",
    seriesKey: "cremo-cigar-bar:weekly:2",
    body: "Tuesday mic night at Cremo from 7 PM — free entry, prize for best singer, second-drink discount; not the Saturday karaoke slot in the same lounge.",
    localized: {
      es: "Noche de micrófono del martes en Cremo desde las 7 PM — entrada gratis, premio al mejor cantante, descuento en la segunda bebida; no es el karaoke del sábado en el mismo lounge.",
      fr: "Soirée micro du mardi au Cremo dès 19 h — entrée gratuite, prix au meilleur chanteur, réduction deuxième boisson ; pas le karaoké du samedi dans le même lounge.",
    },
    priceFeel: "free",
    priceNote: "Free entry · second-drink discount · downtown cigar lounge prices",
    priceNoteLocalized: {
      es: "Entrada gratis · descuento 2.ª bebida · precios de lounge de cigarros del centro",
      fr: "Entrée gratuite · réduction 2e boisson · tarifs lounge cigares du centre",
    },
    attribution: "POP research · Cremo Martes de Karaoke flyer",
    researchNotes:
      "Editor flyer — Martes de Karaoke; 20 de octubre dated example; 7 PM; premio; descuento 2a bebida; entrada gratis; Ariza #47. Seeded as weekly Tuesday.",
    updatedAt: "2026-10-23T19:30:00.000Z",
  },
  {
    eventId: "docean-bar-halloween-poeta-callejero-2026-10-31",
    body: "Halloween from 10 PM at D'Ocean Bar in Villa Isabela with Poeta Callejero — west of Puerto Plata city, not Vinoteca Caballitos the same night; RSVP +1 829-336-6802 before you assume a walk-up.",
    localized: {
      es: "Halloween desde las 10 PM en D'Ocean Bar en Villa Isabela con Poeta Callejero — al oeste de Puerto Plata ciudad, no es Caballitos de Vinoteca la misma noche; RSVP +1 829-336-6802 antes de asumir walk-up.",
      fr: "Halloween dès 22 h au D'Ocean Bar à Villa Isabela avec Poeta Callejero — à l’ouest de Puerto Plata ville, pas Caballitos Vinoteca la même nuit ; RSVP +1 829-336-6802 avant d’assumer un walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP +1 829-336-6802 · @d_oceanbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP +1 829-336-6802 · @d_oceanbar",
      fr: "Cover à confirmer — RSVP +1 829-336-6802 · @d_oceanbar",
    },
    attribution: "POP research · D'Ocean Bar Halloween flyer",
    researchNotes:
      "Editor flyer — Sáb 31 Oct desde 10 PM; Poeta Callejero; DJ Negro; DJ Coca; premios mejor disfraz; batalla freestyle; Villa Isabela; 829-336-6802 El Doctorado Carlos; Isabela Food Fest logo on art.",
    updatedAt: "2026-10-23T23:00:00.000Z",
  },
  {
    eventId: "isabela-food-fest-2026-12-18",
    body: "Three-day pueblo fest at Parque Municipal Villa Isabela (18–20 Dec) — food, DJs, and live acts on the glorieta plaza; La Perversa and Carlos El Gusto Friday, Los Simpáticos Típicos plus Kiry Curu (and DJ Flacome) Saturday, Ronny Manuel plus DJ Melcocha and Bulin 47 gran cierre Sunday (own listings) — buy tickets on todotickets.do / Plaza Lama, and don’t confuse it with D'Ocean’s Oct 31 Halloween night in the same town.",
    localized: {
      es: "Fest del pueblo de tres días en el Parque Municipal Villa Isabela (18–20 dic) — comida, DJs y actos en vivo en la plaza de la glorieta; La Perversa y Carlos El Gusto el viernes, Los Simpáticos Típicos más Kiry Curu (y DJ Flacome) el sábado, Ronny Manuel más DJ Melcocha y Bulin 47 gran cierre el domingo (fichas aparte) — compra boletas en todotickets.do / Plaza Lama, y no lo confundas con el Halloween del 31 oct en D'Ocean en el mismo pueblo.",
      fr: "Fest du pueblo de trois jours au Parque Municipal Villa Isabela (18–20 déc.) — food, DJs et acts live sur la place de la gloriette ; La Perversa et Carlos El Gusto le vendredi, Los Simpáticos Típicos plus Kiry Curu (et DJ Flacome) le samedi, Ronny Manuel plus DJ Melcocha et Bulin 47 gran cierre le dimanche (fiches séparées) — achetez les billets sur todotickets.do / Plaza Lama, et ne confondez pas avec l’Halloween du 31 oct. au D'Ocean dans la même ville.",
    },
    priceFeel: "varies",
    priceNote: "Tickets todotickets.do / Plaza Lama · info +1 829-336-6802",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama · info +1 829-336-6802",
      fr: "Billets todotickets.do / Plaza Lama · infos +1 829-336-6802",
    },
    attribution:
      "POP research · @isabelafoodfest official poster + La Perversa + Carlos El Gusto + Simpáticos Típicos + Kiry Curu + DJ Flacome + Ronny Manuel + DJ Melcocha + Bulin 47 gran cierre",
    researchNotes:
      "Editor assets — El Festival del Pueblo official poster; La Perversa Fri 18; Carlos El Gusto Fri 18 (separate seed); Los Simpáticos Típicos Sat 19 flyer (separate seed); Kiry Curu Sat 19 flyer (separate seed); DJ Flacome Sat 19; Ronny Manuel Dom 20 (separate seed); DJ Melcocha Dom 20 (separate seed); Bulin 47 Dom 20 gran cierre (separate seed); more artists TBA; IG caption Dec 18–20; park place shot for venue; phone 829-336-6802.",
    updatedAt: "2026-11-21T01:00:00.000Z",
  },
  {
    eventId: "isabela-food-fest-simpaticos-tipicos-2026-12-19",
    body: "Saturday típico bill at Isabela Food Fest with Los Simpáticos Típicos on the Parque Municipal stage — same Dec 19 park night as Kiry Curu’s urbano set; festival weekend ticket via todotickets.do / Plaza Lama, not the Sunday Bulin 47 gran cierre; pin Villa Isabela, not downtown Puerto Plata.",
    localized: {
      es: "Cartel típico del sábado en Isabela Food Fest con Los Simpáticos Típicos en el escenario del Parque Municipal — la misma noche del 19 dic que el set urbano de Kiry Curu; boleta del fin de semana vía todotickets.do / Plaza Lama, no el gran cierre de Bulin 47 del domingo; clava Villa Isabela, no el centro de Puerto Plata.",
      fr: "Affiche típico du samedi à Isabela Food Fest avec Los Simpáticos Típicos sur la scène du Parque Municipal — même soirée du 19 déc. que le set urbain de Kiry Curu ; billet week-end festival via todotickets.do / Plaza Lama, pas le gran cierre Bulin 47 du dimanche ; épinglez Villa Isabela, pas le centre de Puerto Plata.",
    },
    priceFeel: "varies",
    priceNote: "Tickets todotickets.do / Plaza Lama · info +1 829-336-6802",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama · info +1 829-336-6802",
      fr: "Billets todotickets.do / Plaza Lama · infos +1 829-336-6802",
    },
    attribution: "POP research · @isabelafoodfest Los Simpáticos Típicos flyer",
    researchNotes:
      "Editor flyer — ARTISTAS CONFIRMADOS Los Simpáticos Típicos, Sab 19 Dic, Parque Villa Isabela; related to isabela-food-fest-2026-12-18; same Saturday as Kiry Curu; not bulin-47 Dom 20; phone 829-336-6802; todotickets.do / Plaza Lama.",
    updatedAt: "2026-11-21T01:00:00.000Z",
  },
  {
    eventId: "isabela-food-fest-kiry-curu-2026-12-19",
    body: "Saturday Kiry Curu at Isabela Food Fest on the Parque Municipal stage — same Dec 19 park night as Los Simpáticos Típicos; festival weekend ticket via todotickets.do / Plaza Lama, not his October Twenty Disco mall show and not Sunday’s Bulin 47 gran cierre.",
    localized: {
      es: "Kiry Curu el sábado en Isabela Food Fest en el escenario del Parque Municipal — la misma noche del 19 dic que Los Simpáticos Típicos; boleta del fin de semana vía todotickets.do / Plaza Lama, no su show de octubre en Twenty Disco en el mall ni el gran cierre de Bulin 47 del domingo.",
      fr: "Kiry Curu le samedi à Isabela Food Fest sur la scène du Parque Municipal — même soirée du 19 déc. que Los Simpáticos Típicos ; billet week-end via todotickets.do / Plaza Lama, pas son show d’octobre à Twenty Disco au mall ni le gran cierre Bulin 47 du dimanche.",
    },
    priceFeel: "varies",
    priceNote: "Tickets todotickets.do / Plaza Lama · info +1 829-336-6802",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama · info +1 829-336-6802",
      fr: "Billets todotickets.do / Plaza Lama · infos +1 829-336-6802",
    },
    attribution: "POP research · @isabelafoodfest Kiry Curu flyer",
    researchNotes:
      "Editor flyer — ARTISTA CONFIRMADO Kiry Curu, Sab 19 Dic, Parque Villa Isabela; related to isabela-food-fest-2026-12-18; same Saturday as Simpáticos Típicos; not twenty-disco-kiry-curu-2026-10-16; not bulin-47 Dom 20; phone 829-336-6802; todotickets.do / Plaza Lama; photoTags kirycuru.",
    updatedAt: "2026-11-21T01:00:00.000Z",
  },
  {
    eventId: "isabela-food-fest-bulin-47-2026-12-20",
    body: "Sunday gran cierre of Isabela Food Fest with Bulin 47 on the Parque Municipal stage — festival weekend ticket, not Ground Zero’s Nov 6 disco bill; Ronny Manuel and DJ Melcocha are confirmed the same Sunday (own listings).",
    localized: {
      es: "Gran cierre del domingo de Isabela Food Fest con Bulin 47 en el escenario del Parque Municipal — boleta del fin de semana del festival, no el cartel disco del 6 nov en Ground Zero; Ronny Manuel y DJ Melcocha están confirmados el mismo domingo (fichas aparte).",
      fr: "Gran cierre du dimanche d’Isabela Food Fest avec Bulin 47 sur la scène du Parque Municipal — billet week-end festival, pas l’affiche disco du 6 nov au Ground Zero ; Ronny Manuel et DJ Melcocha sont confirmés le même dimanche (fiches séparées).",
    },
    priceFeel: "varies",
    priceNote: "Tickets todotickets.do / Plaza Lama / C28 · info +1 829-336-6802",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama / C28 · info +1 829-336-6802",
      fr: "Billets todotickets.do / Plaza Lama / C28 · infos +1 829-336-6802",
    },
    attribution: "POP research · @isabelafoodfest Bulin 47 gran cierre flyer",
    researchNotes:
      "Editor flyer — ARTISTA CONFIRMADO GRAN CIERRE BULIN 47, Dom 20 Dic, Parque Villa Isabela; related to isabela-food-fest-2026-12-18; not groundzero-bulin47-2026-11-06; Ronny Manuel + DJ Melcocha also Dom 20 (separate seeds); phone 829-336-6802; todotickets.do / Plaza Lama / C28.",
    updatedAt: "2026-11-06T03:30:00.000Z",
  },
  {
    eventId: "isabela-food-fest-dj-melcocha-2026-12-20",
    body: "Sunday DJ Melcocha at Isabela Food Fest on the Parque Municipal stage — same Dec 20 park night as Ronny Manuel and Bulin 47’s gran cierre, festival weekend ticket via todotickets.do / Plaza Lama; pin Villa Isabela, not a Cabarete club set.",
    localized: {
      es: "DJ Melcocha del domingo en Isabela Food Fest en el escenario del Parque Municipal — la misma noche del 20 dic en el parque que Ronny Manuel y el gran cierre de Bulin 47, boleta del fin de semana vía todotickets.do / Plaza Lama; clava Villa Isabela, no un set de club en Cabarete.",
      fr: "DJ Melcocha du dimanche à Isabela Food Fest sur la scène du Parque Municipal — même soirée du 20 déc. au parc que Ronny Manuel et le gran cierre Bulin 47, billet week-end via todotickets.do / Plaza Lama ; épinglez Villa Isabela, pas un set club à Cabarete.",
    },
    priceFeel: "varies",
    priceNote: "Tickets todotickets.do / Plaza Lama · info +1 829-336-6802",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama · info +1 829-336-6802",
      fr: "Billets todotickets.do / Plaza Lama · infos +1 829-336-6802",
    },
    attribution: "POP research · @isabelafoodfest DJ Melcocha flyer",
    researchNotes:
      "Editor flyer — DJ'S CONFIRMADOS DJ MELCOCHA, Dom 20 Dic, Parque Villa Isabela; related to isabela-food-fest-2026-12-18; same Sunday as Ronny Manuel + bulin-47 gran cierre; phone 829-336-6802; todotickets.do / Plaza Lama.",
    updatedAt: "2026-11-06T03:30:00.000Z",
  },
  {
    eventId: "isabela-food-fest-ronny-manuel-2026-12-20",
    body: "Sunday Ronny Manuel (El Chamaquito del Sonido) at Isabela Food Fest on the Parque Municipal stage — same Dec 20 park night as DJ Melcocha and Bulin 47’s gran cierre; festival weekend ticket via todotickets.do / Plaza Lama, not his September Hacienda Doña Mariana opener.",
    localized: {
      en: "Sunday Ronny Manuel (El Chamaquito del Sonido) at Isabela Food Fest on the Parque Municipal stage — same Dec 20 park night as DJ Melcocha and Bulin 47’s gran cierre; festival weekend ticket via todotickets.do / Plaza Lama, not his September Hacienda Doña Mariana opener.",
      es: "Ronny Manuel (El Chamaquito del Sonido) el domingo en Isabela Food Fest en el escenario del Parque Municipal — la misma noche del 20 dic que DJ Melcocha y el gran cierre de Bulin 47; boleta del fin de semana vía todotickets.do / Plaza Lama, no su apertura de septiembre en Hacienda Doña Mariana.",
      fr: "Ronny Manuel (El Chamaquito del Sonido) le dimanche à Isabela Food Fest sur la scène du Parque Municipal — même soirée du 20 déc. que DJ Melcocha et le gran cierre Bulin 47 ; billet week-end via todotickets.do / Plaza Lama, pas son ouverture de septembre à Hacienda Doña Mariana.",
    },
    priceFeel: "varies",
    priceNote: "Tickets todotickets.do / Plaza Lama · info +1 829-336-6802",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama · info +1 829-336-6802",
      fr: "Billets todotickets.do / Plaza Lama · infos +1 829-336-6802",
    },
    attribution: "POP research · @isabelafoodfest Ronny Manuel flyer",
    researchNotes:
      "Editor flyer — ARTISTA CONFIRMADO Ronny Manuel El Chamaquito del Sonido, Dom 20 Dic, Parque Villa Isabela; related to isabela-food-fest-2026-12-18; same Sunday as Melcocha + bulin-47; phone 829-336-6802; todotickets.do / Plaza Lama.",
    updatedAt: "2026-11-06T03:30:00.000Z",
  },
  {
    eventId: "la-chabola-friday-karaoke",
    seriesKey: "la-chabola-cabarete:weekly:5",
    body: "Friday karaoke with Host Cris from 7:30 PM in the Callejón pizza bar — different night from Wednesday open mic; small room, so come early if you want a seat.",
    localized: {
      es: "Karaoke del viernes con Host Cris desde las 7:30 PM en el pizza-bar del Callejón — otra noche que el open mic del miércoles; sala chica, llega temprano si quieres asiento.",
      fr: "Karaoke du vendredi avec Host Cris dès 19 h 30 au pizza-bar du Callejón — autre soirée que l’open mic du mercredi ; petite salle, venez tôt pour une place.",
    },
    priceFeel: "budget",
    priceNote: "Cover not on flyer — +1 809-543-5860 / Facebook Chabola Cabarete",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — +1 809-543-5860 / Facebook Chabola Cabarete",
      fr: "Cover absent de l’affiche — +1 809-543-5860 / Facebook Chabola Cabarete",
    },
    attribution: "POP research · La Chabola Karaoke Night flyer · Host Cris",
    researchNotes:
      "Editor flyer — KARAOKE NIGHT TODOS LOS VIERNES / EVERY FRIDAY 7:30 PM Host Cris; venue la-chabola-cabarete; distinct from la-chabola-wednesday-open-mic.",
    updatedAt: "2026-10-24T04:00:00.000Z",
  },
  {
    eventId: "ojo-spooktacular-fun-2026-10-31",
    body: "Afternoon family Halloween on Playa Cabarete at Ojo (4–8 PM) — candies and costume prizes, not the same-night Rojo DJ party with Polanco and Deeway; pin LAX beach, not Aura’s rooftop Nightmare Lineup.",
    localized: {
      es: "Halloween familiar de tarde en Playa Cabarete en Ojo (4–8 PM) — dulces y premios de disfraz, no la fiesta Rojo de la misma noche con Polanco y Deeway; pin playa LAX, no el Nightmare Lineup de Aura en la azotea.",
      fr: "Halloween familial d’après-midi sur Playa Cabarete à Ojo (16 h–20 h) — bonbons et prix costumes, pas la fête Rojo de la même nuit avec Polanco et Deeway ; épinglez la plage LAX, pas le Nightmare Lineup d’Aura en rooftop.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — +1 829-745-8811 / @ojoclubcabarete",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — +1 829-745-8811 / @ojoclubcabarete",
      fr: "Cover absent de l’affiche — +1 829-745-8811 / @ojoclubcabarete",
    },
    attribution: "POP research · @ojoclubcabarete Spooktacular Fun flyer",
    researchNotes:
      "Editor flyer + IG story — Spooktacular Fun Halloween Day, Sábado 31 Oct 4–8 PM, Playa Cabarete / Ojo Club; family ageHint; distinct from ojo-rojo-halloween-2026-10-31.",
    updatedAt: "2026-10-24T03:45:00.000Z",
  },
  {
    eventId: "luxury-club-exotic-friday",
    seriesKey: "luxury-club-puerto-plata:weekly:5",
    body: "Friday gogo Exotic night at Luxury Club with Angel Carela — bottle 2x1s on the flyer; RSVP +1 829-848-4259 and pin Costa Dorada, not Kviar next door or downtown Latin Disco.",
    localized: {
      es: "Viernes Exotic con gogo en Luxury Club con Angel Carela — 2x1 de botellas en el flyer; RSVP +1 829-848-4259 y pin Costa Dorada, no Kviar al lado ni Latin Disco en el centro.",
      fr: "Vendredi Exotic gogo au Luxury Club avec Angel Carela — 2x1 bouteilles sur l’affiche ; RSVP +1 829-848-4259 et épinglez Costa Dorada, pas Kviar à côté ni Latin Disco en ville.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — RSVP +1 829-848-4259 / @luxuryclub.pop",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP +1 829-848-4259 / @luxuryclub.pop",
      fr: "Cover absent de l’affiche — RSVP +1 829-848-4259 / @luxuryclub.pop",
    },
    attribution: "POP research · Luxury Club Exotic Friday flyer · Angel Carela",
    researchNotes:
      "Editor flyer — EXOTIC FRIDAY weekly; Angel Carela; gogo show; Old Parr 2x1 6000, Ciroc 2x1 11000, Doble Reserva 2x1 3000; RSV 829-848-4259; ageHint 18-plus; fills Friday gap in Luxury weekly board.",
    updatedAt: "2026-10-24T03:30:00.000Z",
  },
  {
    eventId: "bar-39-jungle-juice-halloween-2026-10-30",
    body: "Halloween-weekend frozen Jungle Juice at Bar 39 on Sosúa Beach (RD$500 each) — Fri 30 Oct–Sun 1 Nov drink promo on the same sand as Rumble boxing Friday; not a Pedro Clisante disco crawl.",
    localized: {
      es: "Jungle Juice frozen del fin de Halloween en Bar 39 en Playa Sosúa (RD$500 c/u) — promo de tragos vie 30 oct–dom 1 nov en la misma arena que el boxeo Rumble el viernes; no es crawl de disco en Pedro Clisante.",
      fr: "Jungle Juice frozen du week-end Halloween au Bar 39 sur Playa Sosúa (RD$500 chacune) — promo boissons ven 30 oct–dim 1er nov sur le même sable que la boxe Rumble le vendredi ; pas un crawl disco Pedro Clisante.",
    },
    priceFeel: "budget",
    priceNote: "RD$500 per frozen drink — +1 829-817-2884",
    priceNoteLocalized: {
      es: "RD$500 por frozen — +1 829-817-2884",
      fr: "RD$500 par frozen — +1 829-817-2884",
    },
    attribution: "POP research · 39 Jungle Juice Halloween Party flyer",
    researchNotes:
      "Editor flyer — HALLOWEEN PARTY 39 Jungle Juice Get Frozen 500 PESOS EACH Sosúa Beach; whole weekend Oct 30–Nov 1 per editor; companion to rumble-in-paradise-13 same venue Fri 30; venue bar-39-sosua.",
    updatedAt: "2026-10-24T03:00:00.000Z",
  },
  {
    eventId: "francesca-tiki-bar-cabarete-2026-11-06",
    body: "Friday Francesca live at the central Cabarete thatch bar near Casino #1 — earlier promo also had DJ Poché Jáquez and a Brugal 2x1 from ~10 PM; not her dinner duo at Natura or the Aura sand set; confirm cover on @tikibarcabarete before you treat it as free.",
    localized: {
      es: "Viernes Francesca en vivo en el bar tiki del centro de Cabarete cerca del Casino #1 — promo anterior también tenía DJ Poché Jáquez y 2x1 Brugal desde ~10 PM; no su dúo de cena en Natura ni el set en la arena de Aura; confirma cover en @tikibarcabarete antes de tratarlo como gratis.",
      fr: "Vendredi Francesca en live au bar tiki du centre de Cabarete près du Casino #1 — une promo antérieure avait aussi DJ Poché Jáquez et 2x1 Brugal vers 22 h ; pas son duo dîner à Natura ni le set sable d’Aura ; confirmez le cover sur @tikibarcabarete avant de le traiter comme gratuit.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — confirm doors / any Brugal 2x1 @tikibarcabarete",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma puertas / 2x1 Brugal @tikibarcabarete",
      fr: "Cover absent de l’affiche — confirmez portes / 2x1 Brugal @tikibarcabarete",
    },
    attribution: "POP research · @tikibarcabarete Francesca En Vivo flyer",
    researchNotes:
      "Editor flyer refresh — VIERNES 6 NOVIEMBRE / Friday / FRANCESCA EN VIVO; prior IG also listed DJ Poché Jáquez + 2x1 Brugal from 10 PM; day corrected Thu→Fri (6 Nov 2026 is Friday); hero bumped to -v2.",
    updatedAt: "2026-11-03T16:00:00.000Z",
  },
  {
    eventId: "el-patio-de-frida-friday-karaoke",
    seriesKey: "el-patio-de-frida:weekly:5",
    body: "Friday karaoke from 7 PM on the Frida patio at Profesor Juan Bosch #30 with 2x1 margaritas 6:30–9:30 — Mexican courtyard mic night opposite Paseo de Doña Blanca, not Lokura’s karaoke a few doors up at #11.",
    localized: {
      es: "Karaoke del viernes desde las 7 PM en el patio Frida de Profesor Juan Bosch #30 con margaritas 2x1 6:30–9:30 — micrófono en el patio mexicano frente al Paseo de Doña Blanca, no el karaoke de Lokura’s unas puertas más arriba en el #11.",
      fr: "Karaoke du vendredi dès 19 h sur le patio Frida au 30 Profesor Juan Bosch avec margaritas 2x1 18 h 30–21 h 30 — mic sur la cour mexicaine face au Paseo de Doña Blanca, pas le karaoke de Lokura’s quelques portes plus haut au 11.",
    },
    priceFeel: "moderate",
    priceNote: "2x1 margaritas 6:30–9:30 PM — cover not on flyer; +1 849-459-5052",
    priceNoteLocalized: {
      es: "Margaritas 2x1 6:30–9:30 PM — cover no está en el flyer; +1 849-459-5052",
      fr: "Margaritas 2x1 18 h 30–21 h 30 — cover absent de l’affiche ; +1 849-459-5052",
    },
    attribution: "POP research · @elpatiodefridard Karaoke Friday flyer",
    researchNotes:
      "Editor flyer — Todos los viernes karaoke from 7 PM; 2x1 margaritas 6:30–9:30; Calle Prof Juan Bosch #30 frente Paseo Doña Blanca; hours flyer closed Mon / Tue–Sun 12–11:30 (Sat to midnight); new venue el-patio-de-frida.",
    updatedAt: "2026-10-25T23:00:00.000Z",
  },
  {
    eventId: "the-last-drink-domingo-de-pasarela",
    seriesKey: "the-last-drink:weekly:0",
    body: "Sunday Pasarela next to Repuesto Amin Cid (old Maggy Bar) by Puente de la Guinea — printed beer/rum/hookah specials from 6–8 PM, local dembow until about midnight; pin José del Carmen Ariza / La Rigola, not a Malecón tourist lounge or Latin Disco’s Desacato Sunday.",
    localized: {
      es: "Pasarela del domingo al lado de Repuesto Amin Cid (antiguo Maggy Bar) junto al Puente de la Guinea — especiales impresos de cerveza/ron/hookah de 6–8 PM, dembow local hasta cerca de medianoche; clava José del Carmen Ariza / La Rigola, no un lounge turístico del Malecón ni el Domingo de Desacato de Latin Disco.",
      fr: "Pasarela du dimanche à côté de Repuesto Amin Cid (ancien Maggy Bar) près du Puente de la Guinea — specials imprimés bière/rhum/chicha de 18 h–20 h, dembow local jusqu’environ minuit ; épinglez José del Carmen Ariza / La Rigola, pas un lounge touristique du Malecón ni le Domingo de Desacato du Latin Disco.",
    },
    priceFeel: "budget",
    priceNote:
      "Flyer specials from RD$120 beers · cover not printed; hours not officially posted",
    priceNoteLocalized: {
      es: "Especiales del flyer desde RD$120 cervezas · cover no impreso; horario no publicado oficialmente",
      fr: "Specials flyer dès RD$120 bières · cover non imprimé ; horaires non publiés officiellement",
    },
    attribution: "POP research · The Last Drink Domingo de Pasarela flyer + IG location",
    researchNotes:
      "Editor flyer — DOMINGO DE PASARELA; De 6:PM a 8:PM; Pisa hasta las 12; One peq 120, Presidente Light 125, Doble Reserva + mezcla 1500, Hooka 250; IG location: próximo al Puente de la Guinea, al lado de Repuesto Amin Cid (antiguo Maggy Bar); pin on Amin Cid / José del Carmen Ariza 85 coords; empty-seats interior for venue hero.",
    updatedAt: "2026-10-25T23:50:00.000Z",
  },
  {
    eventId: "camara-taller-educacion-financiera-2026-10-27",
    body: "Weeknight Potencia MIPYMES money skills on Beller — skip if you want nightlife; pin Salón Fernando Cueto at 6 PM and confirm seat with @camarapuertoplata before centro commute.",
    localized: {
      es: "Taller Potencia MIPYMES de educación financiera entre semana en Beller — sáltalo si buscas nightlife; clava el Salón Fernando Cueto a las 6 PM y confirma cupo con @camarapuertoplata antes de ir al centro.",
      fr: "Atelier Potencia MIPYMES finance en semaine sur Beller — skip si vous voulez la nightlife ; épinglez le Salón Fernando Cueto à 18 h et confirmez la place via @camarapuertoplata avant le trajet centre-ville.",
    },
    priceFeel: "varies",
    priceNote: "Admission not on the flyer — confirm with the chamber · +1 809-586-2390",
    priceNoteLocalized: {
      es: "Admisión no publicada en el flyer — confirma con la Cámara · +1 809-586-2390",
      fr: "Entrée non publiée sur l’affiche — confirmez auprès de la Chambre · +1 809-586-2390",
    },
    attribution: "POP research · @camarapuertoplata Potencia MIPYMES carousel",
    researchNotes:
      "Editor IG flyers — Tue 27 Oct 2026 6–8 PM Educación Financiera; Programa Potencia MIPYMES Visión 2026; Calle Beller 17 / Salón Fernando Cueto; no price; phone +1 809-586-2390; venue already seeded.",
    updatedAt: "2026-10-26T23:00:00.000Z",
  },
  {
    eventId: "camara-taller-marketing-digital-2026-11-05",
    body: "Three-hour digital marketing workshop at the chamber — skip if you want a beach afternoon; confirm with @camarapuertoplata before locking Wednesday 6–9 PM on Beller.",
    localized: {
      es: "Taller de marketing digital de tres horas en la Cámara — sáltalo si prefieres playa; confirma con @camarapuertoplata antes de clavar el miércoles 6–9 PM en Beller.",
      fr: "Atelier marketing digital de trois heures à la Chambre — skip si vous préférez la plage ; confirmez via @camarapuertoplata avant de bloquer mercredi 18 h–21 h sur Beller.",
    },
    priceFeel: "varies",
    priceNote: "Admission not on the flyer — confirm with the chamber · +1 809-586-2390",
    priceNoteLocalized: {
      es: "Admisión no publicada en el flyer — confirma con la Cámara · +1 809-586-2390",
      fr: "Entrée non publiée sur l’affiche — confirmez auprès de la Chambre · +1 809-586-2390",
    },
    attribution: "POP research · @camarapuertoplata Potencia MIPYMES carousel",
    researchNotes:
      "Editor IG flyer — Wed 5 Nov 2026 6–9 PM Marketing Digital y de Negocios; 3 horas; Beller 17; no price; phone +1 809-586-2390.",
    updatedAt: "2026-10-26T22:45:00.000Z",
  },
  {
    eventId: "camara-taller-servicio-cliente-2026-11-12",
    body: "Customer-service skills night for MIPYMES on Beller — not a party; pin the chamber Thursday 6–9 PM and ask @camarapuertoplata about seats before you go.",
    localized: {
      es: "Noche de servicio al cliente para MIPYMES en Beller — no es party; clava la Cámara el jueves 6–9 PM y pregunta cupo a @camarapuertoplata antes de ir.",
      fr: "Soirée service client pour MIPYMES sur Beller — pas une party ; épinglez la Chambre jeudi 18 h–21 h et demandez les places à @camarapuertoplata avant d’y aller.",
    },
    priceFeel: "varies",
    priceNote: "Admission not on the flyer — confirm with the chamber · +1 809-586-2390",
    priceNoteLocalized: {
      es: "Admisión no publicada en el flyer — confirma con la Cámara · +1 809-586-2390",
      fr: "Entrée non publiée sur l’affiche — confirmez auprès de la Chambre · +1 809-586-2390",
    },
    attribution: "POP research · @camarapuertoplata Potencia MIPYMES carousel",
    researchNotes:
      "Editor IG flyer — Thu 12 Nov 2026 6–9 PM Servicio al Cliente; 3 horas; Beller 17; no price; phone +1 809-586-2390.",
    updatedAt: "2026-10-26T22:30:00.000Z",
  },
  {
    eventId: "camara-taller-asociatividad-2026-11-19",
    body: "Association and collaboration workshop at the chamber — skip if you want nightlife; Thursday 6–9 PM on Beller, confirm with @camarapuertoplata first.",
    localized: {
      es: "Taller de asociatividad en la Cámara — sáltalo si buscas nightlife; jueves 6–9 PM en Beller, confirma primero con @camarapuertoplata.",
      fr: "Atelier associativité à la Chambre — skip si vous voulez la nightlife ; jeudi 18 h–21 h sur Beller, confirmez d’abord via @camarapuertoplata.",
    },
    priceFeel: "varies",
    priceNote: "Admission not on the flyer — confirm with the chamber · +1 809-586-2390",
    priceNoteLocalized: {
      es: "Admisión no publicada en el flyer — confirma con la Cámara · +1 809-586-2390",
      fr: "Entrée non publiée sur l’affiche — confirmez auprès de la Chambre · +1 809-586-2390",
    },
    attribution: "POP research · @camarapuertoplata Potencia MIPYMES carousel",
    researchNotes:
      "Editor IG flyer — Thu 19 Nov 2026 6–9 PM Importancia de la Asociatividad; 3 horas; Beller 17; no price; phone +1 809-586-2390.",
    updatedAt: "2026-10-26T22:15:00.000Z",
  },
  {
    eventId: "camara-taller-negocios-sostenibles-2026-12-03",
    body: "Sustainability workshop with PROMIPYME partners on Beller — not a beach day; pin Cámara Thursday 6–9 PM and confirm admission with @camarapuertoplata.",
    localized: {
      es: "Taller de negocios sostenibles con aliados PROMIPYME en Beller — no es día de playa; clava la Cámara el jueves 6–9 PM y confirma admisión con @camarapuertoplata.",
      fr: "Atelier entreprises durables avec partenaires PROMIPYME sur Beller — pas une journée plage ; épinglez la Chambre jeudi 18 h–21 h et confirmez l’entrée via @camarapuertoplata.",
    },
    priceFeel: "varies",
    priceNote: "Admission not on the flyer — confirm with the chamber · +1 809-586-2390",
    priceNoteLocalized: {
      es: "Admisión no publicada en el flyer — confirma con la Cámara · +1 809-586-2390",
      fr: "Entrée non publiée sur l’affiche — confirmez auprès de la Chambre · +1 809-586-2390",
    },
    attribution: "POP research · @camarapuertoplata Potencia MIPYMES carousel",
    researchNotes:
      "Editor IG flyer — Thu 3 Dec 2026 6–9 PM Negocios Sostenibles; 3 horas; Beller 17; PROMIPYME + ministries logos; no price; phone +1 809-586-2390.",
    updatedAt: "2026-10-26T22:00:00.000Z",
  },
  {
    eventId: "disco-club-gogo-dancers-2026-10-29",
    body: "Thursday gogo night at Latin Disco by the Brugal depots — baseball-jersey show energy on Circunvalación, adult bill; reserve 829-563-9469 before you treat doors as walk-in, and don’t confuse it with Ambar’s Black Edition the same night on Luis Ginebra.",
    localized: {
      es: "Jueves de gogo en Latin Disco frente a los depósitos Brugal — energía de show con jersey de béisbol en Circunvalación, cartel adulto; reserva 829-563-9469 antes de asumir walk-in, y no lo confundas con el Black Edition de Ambar la misma noche en Luis Ginebra.",
      fr: "Jeudi gogo au Latin Disco face aux dépôts Brugal — énergie show jersey baseball sur Circunvalación, bill adulte ; réservez 829-563-9469 avant d’assumer walk-in, et ne le confondez pas avec le Black Edition d’Ambar la même nuit sur Luis Ginebra.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @latindiscoclubpp / 829-563-9469",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @latindiscoclubpp / 829-563-9469",
      fr: "Cover absent de l’affiche — confirmez @latindiscoclubpp / 829-563-9469",
    },
    attribution: "POP research · @latindiscoclubpp GOGO Dancers Night Jueves 29 flyer",
    researchNotes:
      "Editor flyer — Jueves 29 GOGO DANCERS NIGHT; Av. Circunvalación Sur frente depósitos Brugal; 829-563-9469; ageHint 18-plus; no named host on art.",
    updatedAt: "2026-10-27T00:00:00.000Z",
  },
  {
    eventId: "tiki-bar-flowdance-2026-10-30",
    body: "Friday 9 PM Flowdance animation at the central Cabarete thatch bar near Casino #1 — tropical dance-floor night, not Ambar Bandoleras in Puerto Plata the same evening; confirm doors on @tikibarcabarete before you pin the neon parrot.",
    localized: {
      es: "Animación Flowdance del viernes a las 9 PM en el bar tiki del centro de Cabarete cerca del Casino #1 — noche de pista tropical, no Bandoleras de Ambar en Puerto Plata la misma noche; confirma puertas en @tikibarcabarete antes de clavar el loro neón.",
      fr: "Animación Flowdance du vendredi à 21 h au bar tiki du centre de Cabarete près du Casino #1 — soirée dancefloor tropicale, pas Bandoleras d’Ambar à Puerto Plata le même soir ; confirmez les portes sur @tikibarcabarete avant d’épingler le perroquet néon.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — confirm @tikibarcabarete",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @tikibarcabarete",
      fr: "Cover absent de l’affiche — confirmez @tikibarcabarete",
    },
    attribution: "POP research · @tikibarcabarete Animación Flowdance flyer",
    researchNotes:
      "Editor flyer — 30/10 9 PM ANIMACIÓN FLOWDANCE @tikibarcabarete; Friday confirmed by editor.",
    updatedAt: "2026-10-26T23:45:00.000Z",
  },
  {
    eventId: "ambar-lounge-bandoleras-2026-10-30",
    body: "HallowWeekend Bandoleras with Carlos Rivera at Ambar — ladies free drinks until 11 PM; RSVP (809) 781-8677, and don’t mix it with House of Fear the next night or Tiki Flowdance the same Friday in Cabarete.",
    localized: {
      es: "Bandoleras HallowWeekend con Carlos Rivera en Ambar — free drinks for ladies hasta las 11 PM; RSVP (809) 781-8677, y no lo mezcles con House of Fear la noche siguiente ni Flowdance de Tiki el mismo viernes en Cabarete.",
      fr: "Bandoleras HallowWeekend avec Carlos Rivera à Ambar — free drinks for ladies jusqu’à 23 h ; RSVP (809) 781-8677, et ne le mélangez pas avec House of Fear le lendemain ni Flowdance du Tiki le même vendredi à Cabarete.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — ladies free drinks to 11 PM · RSVP (809) 781-8677",
    priceNoteLocalized: {
      es: "Cover por confirmar — free drinks for ladies hasta las 11 PM · RSVP (809) 781-8677",
      fr: "Cover à confirmer — free drinks for ladies jusqu’à 23 h · RSVP (809) 781-8677",
    },
    attribution: "POP research · @ambarloungepop Bandoleras Friday + HallowWeekend carousel",
    researchNotes:
      "Editor flyer BANDOLERAS FRIDAY VIERNES 30 beats by Carlos Rivera; free drinks for ladys hasta las 11 PM; RSVP (809)-781-8677; HallowWeekend IG caption pairs with House of Fear Sat 31. Title dated · 30 Oct to stay unique vs Oct 2 Carlos Rivera seed.",
    updatedAt: "2026-10-26T23:30:00.000Z",
  },
  {
    eventId: "ambar-lounge-house-of-fear-2026-10-31",
    body: "Saturday Halloween House of Fear at Ambar with Darvin, Emilio, and Sebas — spooky HallowWeekend closer on Luis Ginebra, not Bandoleras Friday the night before; RSVP (809) 781-8677 before you walk up.",
    localized: {
      es: "House of Fear de Halloween el sábado en Ambar con Darvin, Emilio y Sebas — cierre HallowWeekend en Luis Ginebra, no Bandoleras del viernes anterior; RSVP (809) 781-8677 antes de llegar walk-up.",
      fr: "House of Fear Halloween le samedi à Ambar avec Darvin, Emilio et Sebas — clôture HallowWeekend sur Luis Ginebra, pas Bandoleras du vendredi précédent ; RSVP (809) 781-8677 avant d’arriver walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677 · @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677 · @ambarloungepop",
      fr: "Cover à confirmer — RSVP (809) 781-8677 · @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop House of Fear + HallowWeekend carousel",
    researchNotes:
      "Editor flyer HOUSE OF FEAR; Darvin x Emilio x Sebas; Av. Luis Ginebra 45 segundo y tercer nivel; RSVP (809)-781-8677; Brugal; CDS + Clouds Dream Society; HallowWeekend Sat 31 after Bandoleras Fri 30.",
    updatedAt: "2026-10-26T23:15:00.000Z",
  },
  {
    eventId: "twenty-disco-caballitos-mao-2026-11-01",
    body: "Sunday típico accordion night at Twenty with El Caballito de Mao & JR from 9 PM — AL 2x1 on the flyer; mall disco energy, not the Vinoteca/Grand Prix Caballitos bills, and not Paradise In Hell the night before.",
    localized: {
      es: "Domingo de típico/acordeón en Twenty con El Caballito de Mao & JR desde las 9 PM — AL 2x1 en el flyer; energía de disco del mall, no los carteles Caballitos de Vinoteca/Grand Prix, ni Paradise In Hell la noche anterior.",
      fr: "Dimanche típico/accordéon au Twenty avec El Caballito de Mao & JR dès 21 h — AL 2x1 sur l’affiche ; énergie disco mall, pas les bills Caballitos de Vinoteca/Grand Prix, ni Paradise In Hell la veille.",
    },
    priceFeel: "varies",
    priceNote: "AL 2x1 on flyer — cover TBA · @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "AL 2x1 en el flyer — cover por confirmar · @twenty_disco_lounge",
      fr: "AL 2x1 sur l’affiche — cover à confirmer · @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Caballito de Mao flyer",
    researchNotes:
      "Editor flyer — Domingo 1ro Noviembre desde las 9 PM; El Caballito de Mao & El Caballito JR; AL 2X1; Playa Dorada Mall.",
    updatedAt: "2026-10-27T00:30:00.000Z",
  },
  {
    eventId: "la-chabola-tuesday-jam",
    seriesKey: "la-chabola-cabarete:weekly:2",
    body: "Tuesday guitar jam in the Callejón pizza bar — closed Mondays, different night from Wednesday open mic and Friday karaoke; small room, so come early if you want a seat.",
    localized: {
      es: "Jam de guitarra del martes en el pizza-bar del Callejón — cerrado lunes, otra noche que el open mic del miércoles y el karaoke del viernes; sala chica, llega temprano si quieres asiento.",
      fr: "Jam guitare du mardi au pizza-bar du Callejón — fermé lundi, autre soirée que l’open mic du mercredi et le karaoke du vendredi ; petite salle, venez tôt pour une place.",
    },
    priceFeel: "budget",
    priceNote: "Cover not posted — +1 809-543-5860 / Facebook Chabola Cabarete",
    priceNoteLocalized: {
      es: "Cover no publicado — +1 809-543-5860 / Facebook Chabola Cabarete",
      fr: "Cover non publié — +1 809-543-5860 / Facebook Chabola Cabarete",
    },
    attribution: "POP research · La Chabola hours story + Tuesday Jam stage photo",
    researchNotes:
      "Editor story — Lunes cerrado; Martes Tuesday Jam (guitar emoji); stage photo with live guitarist for hero; update venue hours copy closed Mon + Tue jam; weekly recurrenceDay 2.",
    updatedAt: "2026-10-27T00:15:00.000Z",
  },
  {
    eventId: "spotland-laser-tag",
    seriesKey: "spotland-puerto-plata:weekly:laser-tag",
    body: "New Laser Tag at Spot Land on Luis Ginebra — kids-and-adults arena fun Wed–Sun 2–10 PM (closed Mon–Tue); park access is typically kids RD$200 / adults free, confirm session price on @spotlandrd before you treat it as all-inclusive.",
    localized: {
      es: "Nuevo Laser Tag en Spot Land en Luis Ginebra — diversión de arena para niños y adultos mié–dom 2–10 PM (cerrado lun–mar); el acceso al parque suele ser niños RD$200 / adultos gratis, confirma precio de sesión en @spotlandrd antes de asumirlo todo incluido.",
      fr: "Nouveau Laser Tag à Spot Land sur Luis Ginebra — fun d’arène enfants et adultes mer–dim 14 h–22 h (fermé lun–mar) ; l’accès parc est typiquement enfants RD$200 / adultes gratuits, confirmez le prix de session sur @spotlandrd avant de le traiter comme tout inclus.",
    },
    priceFeel: "budget",
    priceNote: "Kids RD$200 · adults free (park) — laser session TBA · @spotlandrd",
    priceNoteLocalized: {
      es: "Niños RD$200 · adultos gratis (parque) — sesión laser por confirmar · @spotlandrd",
      fr: "Enfants RD$200 · adultes gratuits (parc) — session laser à confirmer · @spotlandrd",
    },
    attribution: "POP research · @spotlandrd Laser Tag flyer + editor hours/pricing",
    researchNotes:
      "Editor flyer NUEVA DIVERSIÓN LASER TAG para niños y adultos; hours Wed–Sun 2–10 PM closed Mon–Tue; kids RD$200 adults free park access; laser session price not on flyer; ageHint family; weekly recurrenceDays 0,3,4,5,6.",
    updatedAt: "2026-10-27T00:45:00.000Z",
  },
  {
    eventId: "meclao-pre-reapertura-2026-10-29",
    body: "Thursday soft reopen on Luis Ginebra after renovations — welcome drinks and picadera on the refreshed Brugal-lounge rooftop; confirm doors with @meclaorooftop / 829-374-7028, and don’t treat it as Friday’s White Party or Saturday Blood Night.",
    localized: {
      es: "Soft reopen del jueves en Luis Ginebra tras renovaciones — tragos de bienvenida y picadera en el rooftop renovado estilo lounge Brugal; confirma puertas con @meclaorooftop / 829-374-7028, y no lo trates como la White Party del viernes ni Blood Night del sábado.",
      fr: "Soft reopen du jeudi sur Luis Ginebra après rénovations — verres de bienvenue et picadera sur le rooftop rénové style lounge Brugal ; confirmez les portes avec @meclaorooftop / 829-374-7028, et ne le traitez pas comme la White Party du vendredi ni Blood Night du samedi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reserve 829-374-7028 · @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva 829-374-7028 · @meclaorooftop",
      fr: "Cover à confirmer — réservez 829-374-7028 · @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop PRE-REAPERTURA flyer + caption",
    researchNotes:
      "Editor IG @meclaorooftop + PRE-REAPERTURA TONIGHT! story/flyer — Jueves 29 Oct; tragos de bienvenida + picadera; Meclao Rooftop; renovated space. Moves editorial reopen from Fri 30 to Thu 29.",
    updatedAt: "2026-10-29T17:00:00.000Z",
  },
  {
    eventId: "meclao-white-party-yona-ramz-2026-10-30",
    body: "Friday White Party with Yona Ramz and a blanco dress code — first weekend bill after Thursday’s soft reopen; reserve 829-374-7028 before you treat the rooftop as a walk-in, and don’t confuse it with Ambar Bandoleras the same Friday at No. 45.",
    localized: {
      es: "White Party del viernes con Yona Ramz y dress code blanco — primer cartel de fin de semana tras el soft reopen del jueves; reserva 829-374-7028 antes de tratar el rooftop como walk-in, y no lo confundas con Bandoleras de Ambar el mismo viernes en el n.º 45.",
      fr: "White Party du vendredi avec Yona Ramz et dress code blanc — première affiche week-end après le soft reopen du jeudi ; réservez 829-374-7028 avant de traiter le rooftop comme walk-in, et ne confondez pas avec Bandoleras d’Ambar le même vendredi au n° 45.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reserve 829-374-7028 · @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva 829-374-7028 · @meclaorooftop",
      fr: "Cover à confirmer — réservez 829-374-7028 · @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop REAPERTURA White Party flyer",
    researchNotes:
      "Editor flyer REAPERTURA / WHITE PARTY / YONA RAMZ / VIE 30 OCT / BLANCO; Luis Ginebra 49; 829-374-7028; after Thu 29 pre-reopening.",
    updatedAt: "2026-10-29T17:00:00.000Z",
  },
  {
    eventId: "meclao-blood-night-gaby-luna-2026-10-31",
    body: "Halloween Saturday Blood Night with Gaby Luna on the reopened Mecla'o rooftop — costume energy after Thursday’s soft reopen and Friday White Party; reserve 829-374-7028, and don’t mix it with Ambar House of Fear the same Saturday at No. 45.",
    localized: {
      es: "Blood Night de Halloween el sábado con Gaby Luna en el rooftop reabierto de Mecla'o — energía de disfraz tras el soft reopen del jueves y la White Party del viernes; reserva 829-374-7028, y no lo mezcles con House of Fear de Ambar el mismo sábado en el n.º 45.",
      fr: "Blood Night Halloween le samedi avec Gaby Luna sur le rooftop rouvert de Mecla'o — énergie costume après le soft reopen du jeudi et la White Party du vendredi ; réservez 829-374-7028, et ne le mélangez pas avec House of Fear d’Ambar le même samedi au n° 45.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reserve 829-374-7028 · @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva 829-374-7028 · @meclaorooftop",
      fr: "Cover à confirmer — réservez 829-374-7028 · @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop Blood Night Gaby Luna flyer + caption",
    researchNotes:
      "Editor flyer BLOOD NIGHT / GABY LUNA / SAB 31 OCT; IG caption la noche más sangrienta; vestir disfraz; 829-374-7028.",
    updatedAt: "2026-10-29T17:00:00.000Z",
  },
  {
    eventId: "nueve-noche-despecho-tenebroso-2026-10-29",
    body: "Semana Nueve Thursday heartbreak karaoke at Nueve on Luis Ginebra #45 — surprises and no cover on the flyer; not the Saturday Bailable bill.",
    localized: {
      es: "Jueves de Semana Nueve de despecho en Nueve en Luis Ginebra #45 — sorpresas y no cover en el flyer; no es el Sábado Bailable.",
      fr: "Jeudi Semana Nueve chagrin d’amour à Nueve au 45 Luis Ginebra — surprises et no cover sur l’affiche ; pas le Sábado Bailable.",
    },
    priceFeel: "budget",
    priceNote: "No cover on flyer — confirm @nueve_rd",
    priceNoteLocalized: {
      es: "No cover en el flyer — confirma @nueve_rd",
      fr: "No cover sur l’affiche — confirmez @nueve_rd",
    },
    attribution: "POP research · @nueve_rd Semana Nueve week flyer (29 highlighted)",
    researchNotes:
      "Editor-supplied Semana Nueve flyer with 29 card highlighted / others blacked out; no cover; karaoke despecho.",
    updatedAt: "2026-10-28T15:30:00.000Z",
  },
  {
    eventId: "nueve-sabado-bailable-2026-10-31",
    body: "Halloween Saturday dance floor at Nueve on Luis Ginebra #45 with live DJ — Semana Nueve’s bailable closer; confirm cover on @nueve_rd, and don’t confuse it with Thursday’s Despecho card.",
    localized: {
      es: "Pista de Halloween el sábado en Nueve en Luis Ginebra #45 con DJ en vivo — cierre bailable de Semana Nueve; confirma cover en @nueve_rd, y no lo confundas con la tarjeta de Despecho del jueves.",
      fr: "Piste Halloween le samedi à Nueve au 45 Luis Ginebra avec DJ live — clôture bailable de Semana Nueve ; confirmez le cover sur @nueve_rd, et ne confondez pas avec la carte Despecho du jeudi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @nueve_rd",
    priceNoteLocalized: {
      es: "Cover por confirmar — @nueve_rd",
      fr: "Cover à confirmer — @nueve_rd",
    },
    attribution: "POP research · @nueve_rd Semana Nueve week flyer (31 highlighted)",
    researchNotes:
      "Editor-supplied Semana Nueve flyer with 31 card highlighted / others blacked out; DJ en vivo pista encendida.",
    updatedAt: "2026-10-28T15:15:00.000Z",
  },
  {
    eventId: "twenty-disco-noche-de-brujas-2026-10-29",
    body: "Ladies Night witches at Twenty with Hon Parra — free drinks and hats for the brujas on the flyer; mall disco Thursday, not Paradise In Hell on Saturday.",
    localized: {
      es: "Ladies Night de brujas en Twenty con Hon Parra — tragos y sombreros gratis para las brujas en el flyer; disco del mall el jueves, no Paradise In Hell el sábado.",
      fr: "Ladies Night sorcières au Twenty avec Hon Parra — boissons et chapeaux gratuits pour les brujas sur l’affiche ; disco mall le jeudi, pas Paradise In Hell le samedi.",
    },
    priceFeel: "varies",
    priceNote: "Free drinks/hats for ladies on flyer — cover TBA · @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Tragos/sombreros gratis para brujas en el flyer — cover por confirmar · @twenty_disco_lounge",
      fr: "Boissons/chapeaux gratuits pour brujas sur l’affiche — cover à confirmer · @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Noche de Brujas flyer + IG caption jueves 29",
    researchNotes:
      "Flyer date JUE 28 OCT but IG caption Este jueves 29; DJ Hon Parra; tragos y sombreros gratis; seed on 29.",
    updatedAt: "2026-10-28T15:00:00.000Z",
  },
  {
    eventId: "natura-sunbar-sunset-sounds-halloween-2026-10-29",
    body: "Halloween Thursday Sunset & Sounds at SunBar with Taïf plus a stilt act and extended happy hour — Perla Marina sunset patio, not the Oct 22 EM ZAYD week.",
    localized: {
      es: "Sunset & Sounds de Halloween el jueves en SunBar con Taïf más acto de zancos y happy hour extendido — patio de atardecer en Perla Marina, no la semana EM ZAYD del 22 oct.",
      fr: "Sunset & Sounds Halloween le jeudi au SunBar avec Taïf plus numéro sur échasses et happy hour prolongé — patio coucher de soleil à Perla Marina, pas la semaine EM ZAYD du 22 oct.",
    },
    priceFeel: "moderate",
    priceNote: "Dinner/drinks · +1 849-214-7010 · naturacabana.com",
    priceNoteLocalized: {
      es: "Cena/tragos · +1 849-214-7010 · naturacabana.com",
      fr: "Dîner/boissons · +1 849-214-7010 · naturacabana.com",
    },
    attribution: "POP research · Natura SunBar Halloween Edition flyer",
    researchNotes:
      "Editor flyer SunBar PRESENTA HALLOWEEN EDITION SUNSET & SOUNDS; TAÏF DJ SET; STILT ACT; Oct 29th 6:15–9:15 PM; extended happy hour.",
    updatedAt: "2026-10-28T14:45:00.000Z",
  },
  {
    eventId: "hard-rock-fiesta-tipica-deury-luciano-2026-10-29",
    body: "Accordion tipico and medal handoff at Hard Rock Sosúa with Deury Luciano from 8 PM — 6x4 national beers on the flyer; Thursday bill, not Friday’s Catrinas Halloween.",
    localized: {
      es: "Típico de acordeón y entrega de medallas en Hard Rock Sosúa con Deury Luciano desde las 8 PM — 6x4 cervezas nacionales en el flyer; cartel del jueves, no Catrinas Halloween del viernes.",
      fr: "Típico accordéon et remise de médailles au Hard Rock Sosúa avec Deury Luciano dès 20 h — 6x4 bières nationales sur l’affiche ; bill du jeudi, pas Catrinas Halloween du vendredi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — WhatsApp +1 849-505-7778",
    priceNoteLocalized: {
      es: "Cover por confirmar — WhatsApp +1 849-505-7778",
      fr: "Cover à confirmer — WhatsApp +1 849-505-7778",
    },
    attribution: "POP research · Hard Rock / GY Fitness Fiesta Típica Deury Luciano flyer",
    researchNotes:
      "Editor flyer FIESTA TIPICA Y ENTREGA DE MEDALLAS CON DEURY LUCIANO; JUEVES 29 OCT; Apertura 8 PM; 6X4 CERVEZAS NAC; Hard Rock + GY logos.",
    updatedAt: "2026-10-28T14:30:00.000Z",
  },
  {
    eventId: "la-zarina-cup-seahorse-tennis-2026-10-24",
    body: "Week-long ITF juniors Second La Zarina Cup on the Sea Horse Ranch courts through Oct 31 — sports category only (stays off Today’s specials); confirm draws on @seahorsetennis, and don’t confuse it with the Caplin Point Gencloben final day.",
    localized: {
      es: "Copa junior ITF Segunda La Zarina toda la semana en las canchas de Sea Horse Ranch hasta el 31 oct — solo categoría sports (fuera de Today’s specials); confirma cuadros en @seahorsetennis, y no la confundas con el día final Gencloben de Caplin Point.",
      fr: "Coupe junior ITF Deuxième La Zarina toute la semaine sur les courts de Sea Horse Ranch jusqu’au 31 oct. — catégorie sports seulement (hors Today’s specials) ; confirmez les tableaux sur @seahorsetennis, et ne confondez pas avec le jour final Gencloben Caplin Point.",
    },
    priceFeel: "varies",
    priceNote: "Gate/draw TBA — @seahorsetennis",
    priceNoteLocalized: {
      es: "Acceso/cuadro por confirmar — @seahorsetennis",
      fr: "Accès/tableau à confirmer — @seahorsetennis",
    },
    attribution: "POP research · @seahorsetennis Second La Zarina Cup flyer + caption",
    researchNotes:
      "ITF World Tennis Tour Juniors; Second Cup / La Zarina; Sosúa Cabarete Until October 31; caption Oct 24–31; category sports + endDate ≠ date so isListedTodaySpecial false.",
    updatedAt: "2026-10-28T14:15:00.000Z",
  },
  {
    eventId: "chameleon-el-purgatorio-2026-10-31",
    body: "Halloween Purgatorio at Chameleon with DJ H23 and FlacoMC — El Batey late night; book VIP on @chameleonsportbar before you assume walk-in tables.",
    localized: {
      es: "Purgatorio de Halloween en Chameleon con DJ H23 y FlacoMC — madrugada en El Batey; reserva VIP en @chameleonsportbar antes de asumir mesas walk-in.",
      fr: "Purgatorio Halloween au Chameleon avec DJ H23 et FlacoMC — nuit tardive à El Batey ; réservez VIP sur @chameleonsportbar avant d’assumer des tables walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover/VIP TBA — @chameleonsportbar · +1 849-657-1500",
    priceNoteLocalized: {
      es: "Cover/VIP por confirmar — @chameleonsportbar · +1 849-657-1500",
      fr: "Cover/VIP à confirmer — @chameleonsportbar · +1 849-657-1500",
    },
    attribution: "POP research · @chameleonsportbar El Purgatorio flyer",
    researchNotes:
      "Editor flyer CHAMELEON SPORT BAR PRESENTA EL PURGATORIO; SAB 31 OCT; LIVE MUSIC DJ H23 DJ FLACOMC; EL BATEY SOSÚA.",
    updatedAt: "2026-10-28T14:00:00.000Z",
  },
  {
    eventId: "la-lola-wicked-night-2026-10-31",
    body: "Wicked Night on the Malecón with DJ Tanque, costume prizes, and themed games — RSVP 849-517-5705; beach-club patio Halloween, not The Last Drink’s private party by the Guinea bridge the same Saturday.",
    localized: {
      es: "Wicked Night en el Malecón con DJ Tanque, premios de disfraz y juegos temáticos — RSVP 849-517-5705; Halloween de patio beach club, no la private party de The Last Drink junto al Puente de la Guinea el mismo sábado.",
      fr: "Wicked Night sur le Malecón avec DJ Tanque, prix costumes et jeux thématiques — RSVP 849-517-5705 ; Halloween patio beach club, pas la private party de The Last Drink près du Puente de la Guinea le même samedi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP +1 849-517-5705 · @lalolabeachclub",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP +1 849-517-5705 · @lalolabeachclub",
      fr: "Cover à confirmer — RSVP +1 849-517-5705 · @lalolabeachclub",
    },
    attribution: "POP research · @lalolabeachclub Wicked Night flyer",
    researchNotes:
      "Editor flyer refresh — HALLOWEEN AT lalola beach / WICKED Night / DJ TANQUE / SAB 31 Oct / PREMIOS PARA LOS DISFRAZADOS; DJ EN VIVO · JUEGOS SORPRESAS · ANIMACIÓN TEMÁTICA; RSVP 849-517-5705.",
    updatedAt: "2026-10-30T15:00:00.000Z",
  },
  {
    eventId: "puente-la-guinea-daily",
    seriesKey: "puente-la-guinea:daily",
    body: "Free 1879 brick-arch walk-in over Los Mameyes — daylight photo stop on the old Camino Real near Separación / José del Carmen Ariza; not a Malecón cruise-letter shot.",
    localized: {
      es: "Arco de ladrillo de 1879 sobre Los Mameyes, acceso libre — parada foto de día en el antiguo Camino Real cerca de Separación / José del Carmen Ariza; no es selfie de letras del malecón.",
      fr: "Arche de briques de 1879 sur Los Mameyes, accès libre — stop photo de jour sur l’ancien Camino Real près de Separación / José del Carmen Ariza ; pas un selfie des lettres du malecón.",
    },
    priceFeel: "free",
    priceNote: "Free open walk-in — no ticket",
    priceNoteLocalized: {
      es: "Acceso libre — sin boleta",
      fr: "Accès libre — pas de billet",
    },
    attribution: "POP research · @centrohistoricopop + editor place photos",
    researchNotes:
      "Editor photos + centrohistoricopop history — Puente La Guinea / Los Mameyes; 1879 / restored 1979; open walk-in daily landmark.",
    updatedAt: "2026-10-30T16:00:00.000Z",
  },
  {
    eventId: "cabarete-stand-up-vol-3-2026-11-21",
    body: "Paid Villa Taina comedy with Juan Carlos Pichardo headlining — RD$1,200 via cabaretestandup.com includes a table seat (F&B extra); adult-oriented bill; Vol. 3 on 21 Nov, not the Oct Vol. 2 lineup.",
    localized: {
      es: "Comedia de pago en Villa Taina con Juan Carlos Pichardo de headliner — RD$1,200 en cabaretestandup.com incluye asiento en mesa (comida/tragos aparte); cartel adulto; Vol. 3 el 21 nov, no el lineup del Vol. 2 de oct.",
      fr: "Comédie payante à Villa Taina avec Juan Carlos Pichardo en headliner — RD$1,200 via cabaretestandup.com inclus siège à table (nourriture/boissons en extra) ; soirée adulte ; Vol. 3 le 21 nov., pas le lineup du Vol. 2 d’oct.",
    },
    priceFeel: "moderate",
    priceNote:
      "RD$1,200 table seat via cabaretestandup.com — F&B extra · not for kids",
    priceNoteLocalized: {
      es: "RD$1,200 asiento en mesa en cabaretestandup.com — comida/tragos aparte · no apto para niños",
      fr: "RD$1,200 siège à table via cabaretestandup.com — nourriture/boissons en extra · pas pour enfants",
    },
    attribution: "POP research · cabaretestandup.com Vol. 3 posters",
    researchNotes:
      "Official site + cream/blue posters — Sat 21 Nov 2026 7 PM Hotel Villa Taina; Juan Carlos Pichardo; opener David Melaza; host Laura Nanita; RD$1,200 table seat; F&B extra; adult-oriented FAQ; cabaretestandup.com.",
    updatedAt: "2026-11-04T20:15:00.000Z",
  },
  {
    eventId: "alejandro-pena-rancho-catalina-2026-11-01",
    body: "Sunday 2:30 PM no-cover live set with Alejandro Peña at Rancho La Catalina — countryside ranch afternoon, not a ticketed concert; call +1 809-781-3737 if you want a table.",
    localized: {
      es: "Domingo 2:30 PM sin cover con Alejandro Peña en Rancho La Catalina — tarde de rancho, no un concierto con boleta; llama +1 809-781-3737 si quieres mesa.",
      fr: "Dimanche 14 h 30 sans cover avec Alejandro Peña à Rancho La Catalina — après-midi ranch, pas un concert billet ; appelez +1 809-781-3737 pour une table.",
    },
    priceFeel: "budget",
    priceNote: "No cover — food/drinks · @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — comida/tragos · @rancholacatalina",
      fr: "Sans cover — nourriture/boissons · @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina Alejandro Peña flyer",
    researchNotes:
      "Editor flyer — NOV. 01; Alejandro Peña; 2:30PM | NO COVER; Rancho La Catalina.",
    updatedAt: "2026-10-30T15:00:00.000Z",
  },
  {
    eventId: "playa-riviera-halloween-show-2026-10-31",
    body: "Beachfront Halloween show at Riviera Azul with Julio Ortega — RD$250 includes a welcome drink and a fogata after; pin Playa Dorada, not El Colibri’s masquerade in Sosúa the same night.",
    localized: {
      es: "Show Halloween frente al mar en Riviera Azul con Julio Ortega — RD$250 incluye trago de bienvenida y fogata después; clava Playa Dorada, no el masquerade de El Colibri en Sosúa la misma noche.",
      fr: "Show Halloween en bord de mer à Riviera Azul avec Julio Ortega — RD$250 inclut drink de bienvenue et fogata après ; épinglez Playa Dorada, pas le masquerade d’El Colibri à Sosúa la même nuit.",
    },
    priceFeel: "budget",
    priceNote: "RD$250 reservation · welcome drink · @playarivierabeach",
    priceNoteLocalized: {
      es: "Reservación RD$250 · trago de bienvenida · @playarivierabeach",
      fr: "Réservation RD$250 · drink de bienvenue · @playarivierabeach",
    },
    attribution: "POP research · @playarivierabeach Halloween Show flyer",
    researchNotes:
      "Editor flyer — Show de Halloween Julio Ortega @elpopidenailon; Sábado 31 Oct 7:30–10 PM; RD$250 + welcome drink; fogata after; Playa Riviera Restaurant & Bar.",
    updatedAt: "2026-10-31T16:00:00.000Z",
  },
  {
    eventId: "el-colibri-halloween-masquerade-2026-10-31",
    body: "Sosúa poolside Masquerade Ball with DJ Blue on 31 Oct — masks and downtown boutique-hotel energy; cover TBA via @elcolibrihotel, not Playa Riviera’s Julio Ortega show the same Saturday.",
    localized: {
      es: "Masquerade Ball junto a la piscina en Sosúa con DJ Blue el 31 oct — máscaras y vibe de hotel boutique; cover por confirmar vía @elcolibrihotel, no el show de Julio Ortega en Playa Riviera el mismo sábado.",
      fr: "Masquerade Ball au bord de la piscine à Sosúa avec DJ Blue le 31 oct. — masques et vibe hôtel boutique ; cover à confirmer via @elcolibrihotel, pas le show Julio Ortega à Playa Riviera le même samedi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — +1 809-970-9433 · @elcolibrihotel",
    priceNoteLocalized: {
      es: "Cover por confirmar — +1 809-970-9433 · @elcolibrihotel",
      fr: "Cover à confirmer — +1 809-970-9433 · @elcolibrihotel",
    },
    attribution: "POP research · El Colibri Halloween Masquerade Ball flyer",
    researchNotes:
      "Editor flyer — HALLOWEEN MASQUERADE BALL; SATURDAY OCTOBER 31ST; DJ BLUE; El Colibri Hotel Sosúa. Venue hero bumped to pool-v2.",
    updatedAt: "2026-10-31T15:30:00.000Z",
  },
  {
    eventId: "bollywood-bliss-junta-neveritas-halloween-2026-10-31",
    body: "Neverita sound-system Halloween on Dr. Rosen with guest DJ Flow — bottle specials include free hookah; pin Bollywood Bliss, not Blue Ice’s Chimbala night further down the same street.",
    localized: {
      es: "Halloween de neveritas en Dr. Rosen con DJ invitado Flow — especiales de botella incluyen hookah gratis; clava Bollywood Bliss, no la noche de Chimbala en Blue Ice más adelante en la misma calle.",
      fr: "Halloween neveritas sur Dr. Rosen avec DJ invité Flow — specials bouteille incluent chicha gratuite ; épinglez Bollywood Bliss, pas la nuit Chimbala de Blue Ice plus loin sur la même rue.",
    },
    priceFeel: "varies",
    priceNote:
      "Bottle specials + free hookah — cover TBA · @bollywoodbliss.rd",
    priceNoteLocalized: {
      es: "Especiales de botella + hookah gratis — cover por confirmar · @bollywoodbliss.rd",
      fr: "Specials bouteille + chicha gratuite — cover à confirmer · @bollywoodbliss.rd",
    },
    attribution:
      "POP research · @bollywoodbliss.rd Junta de Neveritas Halloween flyer",
    researchNotes:
      "Editor flyer — JUNTA DE NEVERITAS HALLOWEEN PARTY; Sábado 31 Oct; DJ Flow; El Batey Sosúa Calle Dr. Rosén; Old Parr / Brugal specials + hookah gratis.",
    updatedAt: "2026-10-31T17:00:00.000Z",
  },
  {
    eventId: "la-lola-rose-mateo-2026-11-08",
    body: "Sunday 3:30 PM Malecón live with Rose Mateo at La Lola — afternoon patio set, not Wicked Night; RSVP +1 849-517-5705 before you assume free entry.",
    localized: {
      es: "Domingo 3:30 PM en el Malecón con Rose Mateo en La Lola — set de tarde en el patio, no Wicked Night; RSVP +1 849-517-5705 antes de asumir entrada gratis.",
      fr: "Dimanche 15 h 30 sur le Malecón avec Rose Mateo à La Lola — set d’après-midi sur le patio, pas Wicked Night ; RSVP +1 849-517-5705 avant d’assumer l’entrée libre.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP +1 849-517-5705 · @lalolabeachclub",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP +1 849-517-5705 · @lalolabeachclub",
      fr: "Cover à confirmer — RSVP +1 849-517-5705 · @lalolabeachclub",
    },
    attribution: "POP research · @lalolabeachclub Rose Mateo flyer",
    researchNotes:
      "Editor flyer — Rose Mateo; Música en vivo; Domingo 08 de noviembre; a partir de las 3:30 PM; Malecón Puerto Plata; RSVP 849-517-5705; venue la-lola-malecon.",
    updatedAt: "2026-10-31T17:30:00.000Z",
  },
  {
    eventId: "luxury-club-halloween-night-2026-10-31",
    body: "Costa Dorada Halloween with DJ La Nota and the same Old Parr / Gold Reserva 2x1 bottle art as Glam Sat — RSVP +1 849-885-7986; pin Luxury Club, not Kviar next door.",
    localized: {
      es: "Halloween en Costa Dorada con DJ La Nota y el mismo arte 2x1 Old Parr / Gold Reserva de Glam Sat — RSVP +1 849-885-7986; clava Luxury Club, no Kviar al lado.",
      fr: "Halloween à Costa Dorada avec DJ La Nota et le même art 2x1 Old Parr / Gold Reserva que Glam Sat — RSVP +1 849-885-7986 ; épinglez Luxury Club, pas Kviar à côté.",
    },
    priceFeel: "upscale",
    priceNote:
      "Old Parr 2x1 RD$6,000 · Gold Reserva 2x1 RD$11,000 — cover TBA · @luxury.club.puerto_plata",
    priceNoteLocalized: {
      es: "Old Parr 2x1 RD$6,000 · Gold Reserva 2x1 RD$11,000 — cover por confirmar · @luxury.club.puerto_plata",
      fr: "Old Parr 2x1 RD$6,000 · Gold Reserva 2x1 RD$11,000 — cover à confirmer · @luxury.club.puerto_plata",
    },
    attribution: "POP research · Luxury Club Halloween Night flyer",
    researchNotes:
      "Editor flyer — HALLOWEEN NIGHT; MIXERS BY DJ LA NOTA; Old Parr 2x1 RD$6,000; Gold Reserva 2x1 RD$11,000; RSV 849-885-7986; @LUXURYCLUB.POP; Carretera Luperón Km 4.5 Costa Dorada.",
    updatedAt: "2026-10-31T21:00:00.000Z",
  },
  {
    eventId: "disco-club-halloween-weekend-2026-10-31",
    body: "Saturday Halloween Weekend at Latin Disco by the Brugal depots — IG says no cover; not Friday’s costume-contest night alone, and not Luxury Club Costa Dorada the same Saturday.",
    localized: {
      es: "Halloween Weekend del sábado en Latin Disco frente a Brugal — IG dice no cover; no es solo el concurso del viernes, ni Luxury Club en Costa Dorada el mismo sábado.",
      fr: "Halloween Weekend du samedi au Latin Disco face à Brugal — IG dit no cover ; pas seulement le concours du vendredi, ni Luxury Club à Costa Dorada le même samedi.",
    },
    priceFeel: "free",
    priceNote: "No cover / entrada gratis — 829-563-9469 · @latindiscoclubpp",
    priceNoteLocalized: {
      es: "No cover / entrada gratis — 829-563-9469 · @latindiscoclubpp",
      fr: "No cover / entrée gratuite — 829-563-9469 · @latindiscoclubpp",
    },
    attribution: "POP research · @latindiscoclubpp Halloween Weekend flyer + caption",
    researchNotes:
      "Editor flyer + IG caption — SÁBADO 31 DE OCTUBRE Halloween Weekend; INFORMACIÓN 829-563-9469; Av. Circunvalación Sur frente depósitos Brugal; caption NO COVER / ENTRADA GRATIS. Venue disco-club-brugal.",
    updatedAt: "2026-10-31T22:00:00.000Z",
  },
  {
    eventId: "aruma-flotando-party-2026-11-08",
    body: "Sunday Flotando Party at Aruma on Pedro Clisante with DJ Black Money and Diferente — old NY Drink shell; WhatsApp +1 829-405-3888 before you dress for El Colibri or Hard Rock by mistake.",
    localized: {
      es: "Flotando Party del domingo en Aruma en Pedro Clisante con DJ Black Money y Diferente — antiguo NY Drink; WhatsApp +1 829-405-3888 antes de vestirte para El Colibri o Hard Rock por error.",
      fr: "Flotando Party du dimanche à Aruma sur Pedro Clisante avec DJ Black Money et Diferente — ancienne coque NY Drink ; WhatsApp +1 829-405-3888 avant de vous habiller pour El Colibri ou Hard Rock par erreur.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — WhatsApp +1 829-405-3888 · @arumalounge",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — WhatsApp +1 829-405-3888 · @arumalounge",
      fr: "Cover absent de l’affiche — WhatsApp +1 829-405-3888 · @arumalounge",
    },
    attribution: "POP research · @arumalounge Flotando Party flyer",
    researchNotes:
      "Editor flyer — LOS 23 PRESENTAN; FLOTANDO PARTY; Live DJ Black Money + Diferente; DOM 8; Av. Pedro Clisante Sosúa; venue aruma-lounge-sosua (Antiguo NY Drink).",
    updatedAt: "2026-11-02T16:00:00.000Z",
  },
  {
    eventId: "aruma-jueves-karaoke",
    body: "Thursday 7:30 PM karaoke at Aruma with DJ Máster and a weekly contest toward a prize final — Pedro Clisante / old NY Drink, not El Colibri pool karaoke or Hard Rock Wednesday.",
    localized: {
      es: "Karaoke jueves 7:30 PM en Aruma con DJ Máster y concurso semanal hacia una final con premios — Pedro Clisante / antiguo NY Drink, no el karaoke de piscina de El Colibri ni el miércoles de Hard Rock.",
      fr: "Karaoke jeudi 19 h 30 à Aruma avec DJ Máster et concours hebdo vers une finale avec prix — Pedro Clisante / ancienne coque NY Drink, pas le karaoke piscine d’El Colibri ni le mercredi Hard Rock.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — WhatsApp +1 829-405-3888 · @arumalounge",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — WhatsApp +1 829-405-3888 · @arumalounge",
      fr: "Cover absent de l’affiche — WhatsApp +1 829-405-3888 · @arumalounge",
    },
    attribution: "POP research · @arumalounge Jueves de Karaoke flyer",
    researchNotes:
      "Editor flyer — JUEVES DE KARAOKE; DJ Máster; Lulú welcome; 7:30 PM; weekly contest → final with prizes; Batey Sosúa Antiguo NY Drink; WS 829-405-3888.",
    updatedAt: "2026-11-02T15:00:00.000Z",
  },
  {
    eventId: "geek-fest-pasarela-cosplay-navidad-2026-12-13",
    body: "Christmas cosplay runway plus K-pop Random Dance at ED Salón on Andrés Brugal — indoor Ensanche Luperón hall, not September’s Polideportivo day; confirm fee on @geek_fest_rd / +1 809-708-0960.",
    localized: {
      es: "Pasarela cosplay navideña más K-pop Random Dance en ED Salón en Andrés Brugal — salón techado en Ensanche Luperón, no el día de septiembre en el Polideportivo; confirma fee en @geek_fest_rd / +1 809-708-0960.",
      fr: "Défilé cosplay de Noël plus K-pop Random Dance à ED Salón sur Andrés Brugal — salon couvert à Ensanche Luperón, pas la journée de septembre au Polideportivo ; confirmez le droit sur @geek_fest_rd / +1 809-708-0960.",
    },
    priceFeel: "varies",
    priceNote: "Admission not on flyer — @geek_fest_rd · venue +1 809-708-0960",
    priceNoteLocalized: {
      es: "Admisión no está en el flyer — @geek_fest_rd · venue +1 809-708-0960",
      fr: "Entrée absente de l’affiche — @geek_fest_rd · venue +1 809-708-0960",
    },
    attribution:
      "POP research · @geek_fest_rd Pasarela Cosplay + K-pop Random Dance flyers",
    researchNotes:
      "Editor flyers + IG — 13 Dic; Pasarela Cosplay Navideña + Kpop Random Dance; ED Salón; partners Impresos Polanco / Pixeles / Eternal Moon.",
    updatedAt: "2026-11-11T12:30:00.000Z",
  },
  {
    eventId: "voramar-bbq-night-jac-2026-11-06",
    body: "Friday 7 PM BBQ at Voramar with JAC live — book before Thursday on 829-512-6695 / 809-856-2466; dated JAC night, not only the weekly BBQ & Live Music template.",
    localized: {
      es: "BBQ viernes 7 PM en Voramar con JAC en vivo — reserva antes del jueves al 829-512-6695 / 809-856-2466; noche fechada con JAC, no solo el template semanal BBQ & Live Music.",
      fr: "BBQ vendredi 19 h au Voramar avec JAC live — réservez avant jeudi au 829-512-6695 / 809-856-2466 ; soirée datée avec JAC, pas seulement le template hebdo BBQ & Live Music.",
    },
    priceFeel: "varies",
    priceNote: "Book before Thursday — WhatsApp +1 829-512-6695 / +1 809-856-2466",
    priceNoteLocalized: {
      es: "Reserva antes del jueves — WhatsApp +1 829-512-6695 / +1 809-856-2466",
      fr: "Réservez avant jeudi — WhatsApp +1 829-512-6695 / +1 809-856-2466",
    },
    attribution: "POP research · Hotel Voramar BBQ Night JAC flyer",
    researchNotes:
      "Editor flyer — BBQ Night; Nov 6th Friday 7:00 PM; LIVE MUSIC JAC; PLEASE BOOK BEFORE THURSDAY; 829.512.6695 / 809.856.2466; venue hotel-voramar-sosua.",
    updatedAt: "2026-11-02T16:30:00.000Z",
  },
  {
    eventId: "aleva-color-vibe-la-lola-2026-12-20",
    body: "5:30 AM color-run morning at La Lola with a Coffee Party after — first ALEVA edition on the Malecón; price isn’t on the flyer, so lock a cupo on @alevaexperiences before Dec 20.",
    localized: {
      es: "Mañana color-run a las 5:30 AM en La Lola con Coffee Party después — primera edición ALEVA en el Malecón; el precio no está en el flyer, asegura cupo en @alevaexperiences antes del 20 dic.",
      fr: "Matinée color-run à 5 h 30 à La Lola avec Coffee Party après — première édition ALEVA sur le Malecón ; le prix n’est pas sur l’affiche, réservez via @alevaexperiences avant le 20 déc.",
    },
    priceFeel: "varies",
    priceNote: "Price TBA — limited spots · @alevaexperiences",
    priceNoteLocalized: {
      es: "Precio por confirmar — cupos limitados · @alevaexperiences",
      fr: "Prix à confirmer — places limitées · @alevaexperiences",
    },
    attribution: "POP research · @alevaexperiences Color Vibe flyer",
    researchNotes:
      "Editor flyer + IG — ALEVA COLOR VIBE EXPERIENCE; Dom 20 Dic 2026; 5:30 AM; La Lola Beach Puerto Plata; Coffee Party; cupos limitados; venue la-lola-malecon.",
    updatedAt: "2026-11-02T18:00:00.000Z",
  },
  {
    eventId: "masters-surf-reunion-opening-natura-2026-11-06",
    body: "Friday 5 PM athlete accreditation and opening dinner at Natura Cabana — Perla Marina bridge night before Coconuts heats; confirm category on @MastersSurfReunionRD, not a casual Coconuts beach day.",
    localized: {
      es: "Viernes 5 PM acreditación de atletas y cena de apertura en Natura Cabana — noche del puente en Perla Marina antes de los heats en Coconuts; confirma categoría en @MastersSurfReunionRD, no es un día de playa casual en Coconuts.",
      fr: "Vendredi 17 h accréditation athlètes et dîner d’ouverture à Natura Cabana — soirée pont à Perla Marina avant les heats chez Coconuts ; confirmez la catégorie sur @MastersSurfReunionRD, pas une journée plage casual chez Coconuts.",
    },
    priceFeel: "varies",
    priceNote:
      "Athlete / dinner pricing via @MastersSurfReunionRD — Natura +1 849-214-7010",
    priceNoteLocalized: {
      es: "Precio atleta / cena vía @MastersSurfReunionRD — Natura +1 849-214-7010",
      fr: "Tarif athlète / dîner via @MastersSurfReunionRD — Natura +1 849-214-7010",
    },
    attribution: "POP research · MSR 10 Acreditación Oficial flyer",
    researchNotes:
      "Editor flyer — ACREDITACIÓN OFICIAL DE ATLETAS; NOCHE DE APERTURA; Vie 6 Nov desde 5 PM; Natura Cabana Perla Marina; pulsera/bolsa/cena/bar/música; companion to masters-surf-reunion-10-2026; gallery fri-opening bumped to v2.",
    updatedAt: "2026-11-02T18:30:00.000Z",
  },
  {
    eventId: "groundzero-viral-sosua-birthday-2026-11-01",
    body: "Sunday Viral Sosúa birthday at Ground Zero with DJ Flow — RD$200 door, Old Parr special, and first hookah free; reserve 829-804-5200, not the regular Domingos de Hookah template alone.",
    localized: {
      es: "Cumpleaños de Viral Sosúa el domingo en Ground Zero con DJ Flow — puerta RD$200, especial Old Parr y primera hookah gratis; reserva 829-804-5200, no solo el template de Domingos de Hookah.",
      fr: "Anniversaire Viral Sosúa le dimanche au Ground Zero avec DJ Flow — porte RD$200, spécial Old Parr et première chicha gratuite ; réservez 829-804-5200, pas seulement le template Domingos de Hookah.",
    },
    priceFeel: "budget",
    priceNote:
      "Entrada RD$200 · Old Parr special · 1st hookah free — WA +1 829-804-5200",
    priceNoteLocalized: {
      es: "Entrada RD$200 · especial Old Parr · 1.ª hookah gratis — WA +1 829-804-5200",
      fr: "Entrée RD$200 · spécial Old Parr · 1re chicha gratuite — WA +1 829-804-5200",
    },
    attribution: "POP research · Viral Sosúa birthday / DJ Flow flyer",
    researchNotes:
      "Editor flyer — Cumpleaños VIRALSOSUA; DJ FLOW confirmado; DJ INVITADOS; Dom 1 Nov; ENTRADA 200; Especial Old Parr; Primera Hookah Gratis; WA 829-804-5200; Ground Zero Discoteca sponsor.",
    updatedAt: "2026-11-02T19:00:00.000Z",
  },
  {
    eventId: "end-blackouts-protest-plaza-independencia-2026-11-05",
    body: "Cancelled — do not go to Parque Central at 5:30 PM on 5 Nov; organizers stamped CANCELADO on the End Blackouts flyer; listing stays up as notice only.",
    localized: {
      es: "Cancelado — no vayas al Parque Central a las 5:30 PM el 5 nov; los organizadores sellaron CANCELADO en el flyer Fin a los apagones; el listado queda solo como aviso.",
      fr: "Annulé — n’allez pas au Parque Central à 17 h 30 le 5 nov. ; les organisateurs ont tamponné CANCELADO sur l’affiche Fin aux blackouts ; la fiche reste à titre d’avis seulement.",
    },
    priceFeel: "free",
    priceNote: "Cancelled — listing kept for notice only",
    priceNoteLocalized: {
      es: "Cancelado — listado solo como aviso",
      fr: "Annulé — fiche conservée à titre d’avis",
    },
    attribution: "POP research · End Blackouts CANCELADO flyer",
    researchNotes:
      "Editor cancel — flyer stamped CANCELADO; Thu 5 Nov 5:30 PM Parque Central / Plaza Independencia; listing kept with temporarilyClosed.",
    updatedAt: "2026-11-05T18:26:00.000Z",
  },
  {
    eventId: "the-last-drink-white-party-2026-11-07",
    body: "Saturday White Party 8–10 PM by Puente de la Guinea with Flaco MC and Jeffre Estrella — wear one white piece for the first beer free; pin The Last Drink next to Amin Cid, not Mecla'o’s rooftop White Party.",
    localized: {
      es: "White Party el sábado 8–10 PM junto al Puente de la Guinea con Flaco MC y Jeffre Estrella — una pieza blanca y la primera cerveza gratis; clava The Last Drink al lado de Amin Cid, no la White Party rooftop de Mecla'o.",
      fr: "White Party le samedi 20 h–22 h près du Puente de la Guinea avec Flaco MC et Jeffre Estrella — une pièce blanche et la première bière gratuite ; épinglez The Last Drink à côté d’Amin Cid, pas la White Party rooftop de Mecla'o.",
    },
    priceFeel: "budget",
    priceNote:
      "First beer free with white piece · cubetazos from RD$750 · @the_last_drink_pop",
    priceNoteLocalized: {
      es: "Primera cerveza gratis con pieza blanca · cubetazos desde RD$750 · @the_last_drink_pop",
      fr: "Première bière gratuite avec pièce blanche · cubetazos dès RD$750 · @the_last_drink_pop",
    },
    attribution: "POP research · The Last Drink White Party flyer · @the_last_drink_pop",
    researchNotes:
      "Editor flyer + IG caption — WHITE PARTY; Sáb 7 Nov 8–10 PM; DJ Flaco MC + DJ Jeffre/Yeffrey Estrella; Puente de la Guinea al lado de Amin Cid; una pieza blanca = primera cerveza gratis; One/Presidente peq 750, Hooka 300, Doble Reserva 1000.",
    updatedAt: "2026-11-03T15:00:00.000Z",
  },
  {
    eventId: "petit-francois-18-anos-2026-11-06",
    body: "Friday 18th-anniversary beach night at El Pueblito — Binbin from 6 PM, cocktails 7–9, then Cactus / Mavryk / Steve Watt from 9; not the usual Friday karaoke template alone, and not Francesca at Tiki the same night; reserve 829-492-2910.",
    localized: {
      es: "Viernes de aniversario 18 años en El Pueblito — Binbin desde las 6 PM, cócteles 7–9 y luego Cactus / Mavryk / Steve Watt desde las 9; no es solo el karaoke de viernes habitual, ni Francesca en Tiki la misma noche; reserva 829-492-2910.",
      fr: "Vendredi anniversaire 18 ans à El Pueblito — Binbin dès 18 h, cocktails 19 h–21 h, puis Cactus / Mavryk / Steve Watt dès 21 h ; pas seulement le karaoké du vendredi habituel, ni Francesca au Tiki la même nuit ; réservez 829-492-2910.",
    },
    priceFeel: "moderate",
    priceNote:
      "No cover on flyer — food & drinks · +1 829-492-2910 · @lepetitfrancois.rd",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — comida y bebidas · +1 829-492-2910 · @lepetitfrancois.rd",
      fr: "Pas de cover sur l’affiche — nourriture et boissons · +1 829-492-2910 · @lepetitfrancois.rd",
    },
    attribution: "POP research · @lepetitfrancois.rd 18 Años flyer",
    researchNotes:
      "Editor flyer + IG — 18 AÑOS; Vie 6 Nov; DJ Binbin 6–9 PM; Cóctel 7–9 PM; Fiesta 9 PM DJ Cactus / Mister Mavryk / DJ Steve Watt; El Pueblito Puerto Plata; +1 829 492 2910.",
    updatedAt: "2026-11-03T16:00:00.000Z",
  },
  {
    eventId: "mercadillo-fest-la-quinta-rosa-2026-12-19",
    body: "Christmas Fest weekend at La Quinta Rosa now runs 10 AM–9 PM with pet-friendly stalls, talks, and craft sales — pink Victorian bazaar, not Bazar Alnier at Parque de la Libertad two weeks earlier.",
    localized: {
      es: "Christmas Fest de fin de semana en La Quinta Rosa ahora de 10 AM–9 PM con stalls pet-friendly, charlas y artesanía — bazar de la casa victoriana rosa, no Bazar Alnier en Parque de la Libertad dos semanas antes.",
      fr: "Christmas Fest du week-end à La Quinta Rosa désormais 10 h–21 h avec stands pet-friendly, conférences et artisanat — bazar de la maison victorienne rose, pas Bazar Alnier au Parque de la Libertad deux semaines plus tôt.",
    },
    priceFeel: "free",
    priceNote: "Free entry · pay stall-by-stall · @mercadillofest",
    priceNoteLocalized: {
      es: "Entrada gratis · paga puesto a puesto · @mercadillofest",
      fr: "Entrée gratuite · payez stand par stand · @mercadillofest",
    },
    attribution: "POP research · @mercadillofest Christmas Fest flyer",
    researchNotes:
      "Editor Christmas Fest flyer refresh — 19–20 Dic 10 AM–9 PM; petfriendly; charlas/rifas/comida/tragos/artesanías; ageHint family. Filename bump mercadillo-fest-christmas-2026-12-19.jpg.",
    updatedAt: "2026-11-24T16:15:00.000Z",
  },
  {
    eventId: "cabarete-boxing-club-movie-night-2026-11-05",
    body: "Thursday double feature at the boxing club — Toy Story 5 at 6 PM then MICHAEL at 8 PM with Khong Kwan plates and popcorn; gym-yard movie night, not POP Cinemas Playa Dorada or the 29 Oct Transylvania bill.",
    localized: {
      es: "Doble función del jueves en el boxing club — Toy Story 5 a las 6 PM y luego MICHAEL a las 8 PM con platos Khong Kwan y popcorn; cine en el patio del gym, no POP Cinemas Playa Dorada ni la cartelera Transylvania del 29 oct.",
      fr: "Double programme du jeudi au boxing club — Toy Story 5 à 18 h puis MICHAEL à 20 h avec plats Khong Kwan et popcorn ; cinéma dans la cour du gym, pas POP Cinemas Playa Dorada ni la soirée Transylvania du 29 oct.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover not on flyer — Khong Kwan full menu + popcorn · @cabareteboxingclub",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — menú Khong Kwan + popcorn · @cabareteboxingclub",
      fr: "Cover absent de l’affiche — menu Khong Kwan + popcorn · @cabareteboxingclub",
    },
    attribution: "POP research · Cabarete Boxing Club / Khong Kwan Movie Night flyer",
    researchNotes:
      "Editor flyer — MOVIE NIGHT THURSDAY; Toy Story 5 6:00 PM; MICHAEL 8:00 PM; popcorn; Khong Kwan full menu; dated next Thu 5 Nov 2026.",
    updatedAt: "2026-11-03T18:00:00.000Z",
  },
  {
    eventId: "natura-cabana-jazz-ensemble-2026-11-07",
    body: "First-Saturday dinner jazz 7–9:30 PM at Natura’s beach restaurant — book +1 849-214-7010; Nov 7 first-Saturday slot, not the 3 Oct Sosua Jazz Collective bill alone and not Ann Soul Jazz on 17 Oct.",
    localized: {
      es: "Jazz de cena del primer sábado 7–9:30 PM en el restaurante de playa de Natura — reserva +1 849-214-7010; slot del 7 nov, no solo el cartel del Sosua Jazz Collective del 3 oct ni Ann Soul Jazz del 17 oct.",
      fr: "Jazz-dîner du premier samedi 19 h–21 h 30 au restaurant de plage de Natura — réservez +1 849-214-7010 ; créneau du 7 nov., pas seulement la fiche Sosua Jazz Collective du 3 oct. ni Ann Soul Jazz du 17 oct.",
    },
    priceFeel: "moderate",
    priceNote: "Book table +1 849-214-7010 — dinner & jazz · naturacabana.com",
    priceNoteLocalized: {
      es: "Reserva mesa +1 849-214-7010 — cena y jazz · naturacabana.com",
      fr: "Réservez table +1 849-214-7010 — dîner & jazz · naturacabana.com",
    },
    attribution: "POP research · Natura Live Jazz Ensemble first-Saturday flyer",
    researchNotes:
      "Editor flyer — Live JAZZ Ensemble; Every First Saturday; Saturday Nov 7; 7 PM–9:30 PM; Book your table +1 849 214 7010; Natura Restaurant.",
    updatedAt: "2026-11-03T19:00:00.000Z",
  },
  {
    eventId: "anahid-van-natura-cabana-2026-11-14",
    body: "Saturday 7–9:30 PM soulful acoustic with Anahid & Van at Natura’s beach restaurant — book +1 849-214-7010; Nov 14 dinner live, not Frusty Balusti the week after or the first-Saturday jazz on 7 Nov.",
    localized: {
      es: "Sábado 7–9:30 PM acústico soulful con Anahid & Van en el restaurante de playa de Natura — reserva +1 849-214-7010; live de cena del 14 nov, no Frusty Balusti la semana siguiente ni el jazz del primer sábado el 7 nov.",
      fr: "Samedi 19 h–21 h 30 acoustique soulful avec Anahid & Van au restaurant de plage de Natura — réservez +1 849-214-7010 ; live dîner du 14 nov., pas Frusty Balusti la semaine suivante ni le jazz du premier samedi le 7 nov.",
    },
    priceFeel: "moderate",
    priceNote: "Book table +1 849-214-7010 — dinner live · naturacabana.com",
    priceNoteLocalized: {
      es: "Reserva mesa +1 849-214-7010 — cena en vivo · naturacabana.com",
      fr: "Réservez table +1 849-214-7010 — dîner live · naturacabana.com",
    },
    attribution: "POP research · Natura Saturdays in November Anahid & Van flyer",
    researchNotes:
      "Editor flyer — Saturdays in November; Saturday 14; Anahid & Van; Soulful Acoustic; 7–9:30 PM; Natura Restaurant.",
    updatedAt: "2026-11-04T01:00:00.000Z",
  },
  {
    eventId: "frusty-balusti-natura-cabana-2026-11-21",
    body: "Saturday 7–9:30 PM electronic fusion duo Frusty Balusti at Natura’s beach restaurant — book +1 849-214-7010; Nov 21 dinner live, not Anahid & Van the week before or Kaovanny Agua on 28 Nov.",
    localized: {
      es: "Sábado 7–9:30 PM dúo de fusión electrónica Frusty Balusti en el restaurante de playa de Natura — reserva +1 849-214-7010; live de cena del 21 nov, no Anahid & Van la semana anterior ni Kaovanny Agua el 28 nov.",
      fr: "Samedi 19 h–21 h 30 duo fusion électronique Frusty Balusti au restaurant de plage de Natura — réservez +1 849-214-7010 ; live dîner du 21 nov., pas Anahid & Van la semaine d’avant ni Kaovanny Agua le 28 nov.",
    },
    priceFeel: "moderate",
    priceNote: "Book table +1 849-214-7010 — dinner live · naturacabana.com",
    priceNoteLocalized: {
      es: "Reserva mesa +1 849-214-7010 — cena en vivo · naturacabana.com",
      fr: "Réservez table +1 849-214-7010 — dîner live · naturacabana.com",
    },
    attribution: "POP research · Natura Saturdays in November Frusty Balusti flyer",
    researchNotes:
      "Editor flyer — Saturdays in November; Saturday 21; Frusty Balusti; Electronic Fusion Duo; 7–9:30 PM; Natura Restaurant.",
    updatedAt: "2026-11-04T02:00:00.000Z",
  },
  {
    eventId: "novus-flow-dance-noche-latina-weekly",
    seriesKey: "novus-beach-restaurant-cabarete:weekly:3",
    body: "Wednesday 9 PM salsa/bachata/merengue with Flow Dance on the Novus sand terrace — beach restaurant that flips late, not VOYVOY’s Tuesday Dominican Night or Tiki Flowdance Fridays; call +1 809-571-0646 before you treat cover as free.",
    localized: {
      es: "Miércoles 9 PM salsa/bachata/merengue con Flow Dance en la terraza de arena de Novus — restaurante de playa que se pone tarde, no Dominican Night de VOYVOY los martes ni Flowdance de Tiki los viernes; llama +1 809-571-0646 antes de tratar el cover como gratis.",
      fr: "Mercredi 21 h salsa/bachata/merengue avec Flow Dance sur la terrasse sable de Novus — restaurant de plage qui bascule tard, pas Dominican Night du VOYVOY le mardi ni Flowdance du Tiki le vendredi ; appelez +1 809-571-0646 avant de traiter le cover comme gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — +1 809-571-0646 · novusbeachrestaurant.com",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — +1 809-571-0646 · novusbeachrestaurant.com",
      fr: "Cover absent de l’affiche — +1 809-571-0646 · novusbeachrestaurant.com",
    },
    attribution: "POP research · Flow Dance Noche Latina / Novus Beach flyer",
    researchNotes:
      "Editor restore — Wednesdays live again after cancel pause; FLOW DANCE NOCHE LATINA; 9 PM; Salsa Bachata Merengue; Novus Beach Restaurant.",
    updatedAt: "2026-11-11T20:45:00.000Z",
  },
  {
    eventId: "natura-sunbar-sunset-sounds-ivan-ramirez-2026-11-05",
    body: "Thursday 6:30–9:30 PM Sunset & Sounds with Iván Ramírez at Natura SunBar — extended happy hour cocktails on the Perla Marina rail, not the Halloween Taïf night and not Saturday jazz two days later.",
    localized: {
      es: "Jueves 6:30–9:30 PM Sunset & Sounds con Iván Ramírez en SunBar de Natura — cócteles de happy hour extendido en la baranda de Perla Marina, no la noche Halloween de Taïf ni el jazz del sábado dos días después.",
      fr: "Jeudi 18 h 30–21 h 30 Sunset & Sounds avec Iván Ramírez au SunBar de Natura — cocktails happy hour prolongée sur la rambarde de Perla Marina, pas la soirée Halloween Taïf ni le jazz du samedi deux jours plus tard.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — extended happy hour · +1 849-214-7010",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — happy hour extendido · +1 849-214-7010",
      fr: "Cover absent de l’affiche — happy hour prolongée · +1 849-214-7010",
    },
    attribution: "POP research · SunBar Sunset & Sounds Iván Ramírez flyer",
    researchNotes:
      "Editor flyer — Sunset & Sounds; DJ SET BY IVÁN RAMÍREZ; Thursday Nov 5; 6:30–9:30 PM; Special Extended Happy Hour at SunBar.",
    updatedAt: "2026-11-03T22:00:00.000Z",
  },
  {
    eventId: "christmas-popup-market-calle-sombrillas-2026-12-20",
    body: "Dec 20 maker market under the 178 umbrellas from 11 AM — browse or WhatsApp +1 809-962-5495 for a booth; not Mercadillo Fest at La Quinta Rosa the same weekend.",
    localized: {
      es: "Mercado de makers el 20 dic bajo las 178 sombrillas desde las 11 AM — visita o WhatsApp +1 809-962-5495 por stand; no es Mercadillo Fest en La Quinta Rosa el mismo fin de semana.",
      fr: "Marché de makers le 20 déc. sous les 178 ombrelles dès 11 h — flânez ou WhatsApp +1 809-962-5495 pour un stand ; pas Mercadillo Fest à La Quinta Rosa le même week-end.",
    },
    priceFeel: "free",
    priceNote:
      "Free to browse — exhibitor slots WA +1 809-962-5495 · @umbrellasstreetpop",
    priceNoteLocalized: {
      es: "Gratis para visitar — cupos expositor WA +1 809-962-5495 · @umbrellasstreetpop",
      fr: "Gratuit pour flâner — stands exposants WA +1 809-962-5495 · @umbrellasstreetpop",
    },
    attribution: "POP research · @umbrellasstreetpop Christmas Pop-Up Market flyer",
    researchNotes:
      "Editor flyer + IG @umbrellasstreetpop — Christmas Pop-Up Market; Dic 20 11:00 AM; Calle de las Sombrillas; WA 809.962.5495; Puerto Plaza branding.",
    updatedAt: "2026-11-03T23:00:00.000Z",
  },
  {
    eventId: "parada-el-choco-los-frescos-aperitivo-2026-11-03",
    body: "Tuesday 5–7 PM aperitivo with Los Frescos and free finger food at Parada El Choco on the Sosúa–Cabarete corridor — RSVP +1 809-804-2510; not Big D’s 27 Oct guest night or Thanksgiving dinner.",
    localized: {
      es: "Aperitivo martes 5–7 PM con Los Frescos y finger food gratis en Parada El Choco en el corredor Sosúa–Cabarete — RSVP +1 809-804-2510; no es la noche guest de Big D del 27 oct ni la cena de Thanksgiving.",
      fr: "Apéritivo mardi 17 h–19 h avec Los Frescos et finger food offert à Parada El Choco sur le corridor Sosúa–Cabarete — RSVP +1 809-804-2510 ; pas la soirée guest Big D du 27 oct. ni le dîner Thanksgiving.",
    },
    priceFeel: "free",
    priceNote:
      "Free finger food — RSVP +1 809-804-2510 · @paradaelchoco",
    priceNoteLocalized: {
      es: "Finger food gratis — RSVP +1 809-804-2510 · @paradaelchoco",
      fr: "Finger food offert — RSVP +1 809-804-2510 · @paradaelchoco",
    },
    attribution: "POP research · @paradaelchoco Los Frescos Aperitivo flyer",
    researchNotes:
      "Editor flyer refresh — LOS FRESCOS | APERITIVO; TUESDAY NOV 3; 5-7 PM; PARADA CHOCO; @CHOCOHOUSEOFMUSIC; +1 809 804 2510; hero bumped to -v2.",
    updatedAt: "2026-11-03T23:45:00.000Z",
  },
  {
    eventId: "vinoteca-banda-sin-limite-2026-11-14",
    body: "Free Saturday from 10 PM with Banda Sin Límite at Vinoteca Wine House on Costa Dorada — WhatsApp +1 849-451-1197; hotel wine-bar live, not Ocean World Terrace’s Oct 30 típico bill or Wednesday karaoke.",
    localized: {
      es: "Sábado gratis desde las 10 PM con Banda Sin Límite en Vinoteca Wine House en Costa Dorada — WhatsApp +1 849-451-1197; live de vinoteca del hotel, no el típico de Ocean World Terrace del 30 oct ni el karaoke de miércoles.",
      fr: "Samedi gratuit dès 22 h avec Banda Sin Límite à Vinoteca Wine House à Costa Dorada — WhatsApp +1 849-451-1197 ; live wine bar de l’hôtel, pas le típico d’Ocean World Terrace du 30 oct. ni le karaoke du mercredi.",
    },
    priceFeel: "free",
    priceNote: "Free entry — WA +1 849-451-1197 · @vinotecamarienpp",
    priceNoteLocalized: {
      es: "Entrada gratis — WA +1 849-451-1197 · @vinotecamarienpp",
      fr: "Entrée gratuite — WA +1 849-451-1197 · @vinotecamarienpp",
    },
    attribution: "POP research · Vinoteca Banda Sin Límite flyer",
    researchNotes:
      "Editor flyer — BANDA Sin Límite; Sábado 14 de noviembre; desde 10 PM; GRATIS; Carretera Luperón Costa Dorada; WA 849-451-1197.",
    updatedAt: "2026-11-04T00:00:00.000Z",
  },
  {
    eventId: "tiki-bar-halloween-dr-jake-2026-10-31",
    body: "Halloween from 10 PM at Cabarete Tiki with DR-JAKE and 2x1 Blood Diamond on the flyer — central Cabarete thatch bar, not Flowdance Friday the night before.",
    localized: {
      es: "Halloween desde las 10 PM en Cabarete Tiki con DR-JAKE y 2x1 Blood Diamond en el flyer — bar de paja en Cabarete centro, no Flowdance del viernes anterior.",
      fr: "Halloween dès 22 h au Cabarete Tiki avec DR-JAKE et 2x1 Blood Diamond sur l’affiche — bar chaume au centre de Cabarete, pas Flowdance du vendredi précédent.",
    },
    priceFeel: "varies",
    priceNote: "2x1 Blood Diamond on flyer — cover TBA · @tikibarcabarete",
    priceNoteLocalized: {
      es: "2x1 Blood Diamond en el flyer — cover por confirmar · @tikibarcabarete",
      fr: "2x1 Blood Diamond sur l’affiche — cover à confirmer · @tikibarcabarete",
    },
    attribution: "POP research · @tikibarcabarete Halloween DJ DR-JAKE flyer",
    researchNotes:
      "Editor flyer HALLOWEEN / SÁBADO 31 DE OCTUBRE / DESDE LAS 10:00 PM / DJ DR-JAKE / 2X1 BLOOD DIAMOND.",
    updatedAt: "2026-10-28T13:30:00.000Z",
  },
  {
    eventId: "cedaky-halloween-party-2026-10-31",
    body: "Early mall Halloween 7–10 PM with Darvin Estrella live and Puerto Plata Craft Beer on the floor — family-friendly Las Yaguitas stop before the late club crawl; free walk-in atmosphere, confirm on @cedakymall.",
    localized: {
      es: "Halloween temprano en el mall 7–10 PM con Darvin Estrella en vivo y Puerto Plata Craft Beer en el piso — parada familiar en Las Yaguitas antes del crawl de clubes; ambiente walk-in gratis, confirma en @cedakymall.",
      fr: "Halloween tôt au mall 19 h–22 h avec Darvin Estrella en live et Puerto Plata Craft Beer sur le plateau — arrêt familial à Las Yaguitas avant le crawl de clubs ; ambiance walk-in gratuite, confirmez sur @cedakymall.",
    },
    priceFeel: "budget",
    priceNote: "Free mall party — @cedakymall",
    priceNoteLocalized: {
      es: "Fiesta gratis en el mall — @cedakymall",
      fr: "Fête gratuite au mall — @cedakymall",
    },
    attribution:
      "POP research · @cedakymall Halloween Party flyer + @darvinestrella caption",
    researchNotes:
      "Editor flyer + caption refresh — Sat 31 Oct Darvin Estrella live + Puerto Plata Craft Beer; keep 7–10 PM from prior seed; ageHint family; distinct from the-last-drink-halloween-private-party-2026-10-31.",
    updatedAt: "2026-10-30T00:00:00.000Z",
  },
  {
    eventId: "the-last-drink-halloween-private-party-2026-10-31",
    body: "Saturday Halloween private party by Puente de la Guinea with printed cubetazo/hookah specials 8–10 PM and a RD$2,000 best-costume prize — pin The Last Drink next to Amin Cid, not Cedāky Mall’s Darvin Estrella set the same night.",
    localized: {
      es: "Private party de Halloween el sábado junto al Puente de la Guinea con especiales impresos de cubetazo/hookah 8–10 PM y premio al mejor disfraz RD$2,000 — clava The Last Drink al lado de Amin Cid, no el set de Darvin Estrella en Cedāky Mall la misma noche.",
      fr: "Private party Halloween le samedi près du Puente de la Guinea avec specials imprimés cubetazo/chicha 20 h–22 h et prix meilleur costume RD$2,000 — épinglez The Last Drink à côté d’Amin Cid, pas le set Darvin Estrella au Cedāky Mall la même nuit.",
    },
    priceFeel: "budget",
    priceNote:
      "Printed drink specials · best costume RD$2,000 — confirm at the door",
    priceNoteLocalized: {
      es: "Especiales impresos · mejor disfraz RD$2,000 — confirma en la puerta",
      fr: "Specials imprimés · meilleur costume RD$2,000 — confirmez à la porte",
    },
    attribution: "POP research · The Last Drink Halloween Private Party flyer",
    researchNotes:
      "Editor flyer — HALLOWEEN PRIVATE PARTY; SÁBADO 31 OCT; Puente de la Guinea; 8 PM–10 PM; Open Bar All Night; AL MEJOR DISFRAZ $2000; cubetazo/Presidente/One/Hooka/Doble Reserva prices; venue The Last Drink (OCR 'The LASA DRINK').",
    updatedAt: "2026-10-30T00:30:00.000Z",
  },
  {
    eventId: "dj-monarka-halloween-noche-striper-2026-10-31",
    body: "Invite-only secret-location Halloween with DJ Monarka + El Therian, free entry/drinks, and a striper bill — DM @di_monarka or @malona_rc for the address (no map pin); not Proyecto X El Calabozo the same Saturday.",
    localized: {
      es: "Halloween de ubicación secreta solo por invitación con DJ Monarka + El Therian, entrada/bebidas gratis y noche de striper — DM @di_monarka o @malona_rc para la dirección (no hay pin); no es Proyecto X El Calabozo el mismo sábado.",
      fr: "Halloween lieu secret sur invitation avec DJ Monarka + El Therian, entrée/boissons gratuites et soirée striper — DM @di_monarka ou @malona_rc pour l’adresse (pas d’épingle) ; pas Proyecto X El Calabozo le même samedi.",
    },
    priceFeel: "budget",
    priceNote: "Free entry + drinks · invite only — DM @di_monarka",
    priceNoteLocalized: {
      es: "Entrada + bebidas gratis · solo invitados — DM @di_monarka",
      fr: "Entrée + boissons gratuites · sur invitation — DM @di_monarka",
    },
    attribution:
      "POP research · @di_monarka Halloween Noche de Striper flyer",
    researchNotes:
      "Editor flyers — Sábado 31 Oct; Noche de Striper / 70 Horas Sin Dormir; DJ Monarka + El Therian; entrada gratis; bebidas incluidas; tatuajes gratis @suzu_tattoo21; premios US$100/US$50; ubicación secreta solo invitados; Patrocina La Malona @malona_rc; stripper @goldyshow3127; ageHint 18-plus. No venueSlug / no map pin — secret location like proyecto-x-el-calabozo-2026-10-31.",
    updatedAt: "2026-10-30T01:00:00.000Z",
  },
  {
    eventId: "cedaky-market-2026-11-15",
    body: "All-day Cedāky’s Market 11 AM–9 PM — retail, food, beauty, and craft stalls across the mall floor; free entry daytime shop, not the Oct 31 Halloween Party.",
    localized: {
      es: "Cedāky’s Market todo el día 11 AM–9 PM — stands de retail, comida, belleza y craft en el mall; entrada gratis de día, no es el Halloween Party del 31 oct.",
      fr: "Cedāky’s Market toute la journée 11 h–21 h — stands retail, food, beauté et craft dans le mall ; entrée gratuite de jour, pas le Halloween Party du 31 oct.",
    },
    priceFeel: "budget",
    priceNote: "Free entry — shop stall-by-stall · @cedakymall",
    priceNoteLocalized: {
      es: "Entrada gratis — compras puesto a puesto · @cedakymall",
      fr: "Entrée gratuite — achats stand par stand · @cedakymall",
    },
    attribution: "POP research · @cedakymall Cedāky’s Market flyer",
    researchNotes:
      "Editor flyer 15 DE NOVIEMBRE / CEDĀKY’S MARKET / 11:00 A.M. A 9:00 P.M.; icon grid shopping/food/jewelry/etc; ageHint family.",
    updatedAt: "2026-10-28T13:00:00.000Z",
  },
  {
    eventId: "willman-pena-aniversario-grand-prix-2026-11-27",
    body: "Anniversary live night with Willman Peña at Grand Prix from 9 PM — RD$500 cover on the flyer; La Javilla patio show, not a free Caballitos tipico set.",
    localized: {
      es: "Noche de aniversario en vivo con Willman Peña en Grand Prix desde las 9 PM — cover RD$500 en el flyer; show de patio en La Javilla, no un set gratis de Caballitos típico.",
      fr: "Soirée anniversaire live avec Willman Peña au Grand Prix dès 21 h — cover RD$500 sur l’affiche ; show patio à La Javilla, pas un set Caballitos típico gratuit.",
    },
    priceFeel: "budget",
    priceNote: "RD$500 cover — WhatsApp 809-753-4553 · @grandprixrd",
    priceNoteLocalized: {
      es: "Cover RD$500 — WhatsApp 809-753-4553 · @grandprixrd",
      fr: "Cover RD$500 — WhatsApp 809-753-4553 · @grandprixrd",
    },
    attribution: "POP research · @grandprixrd Willman Peña Fiesta de Aniversario flyer",
    researchNotes:
      "Editor flyer WILLMAN PEÑA / FIESTA DE ANIVERSARIO / VIERNES 27 DE NOVIEMBRE / 9:00 PM / COVER $500 / 809-753-4553.",
    updatedAt: "2026-10-28T12:45:00.000Z",
  },
  {
    eventId: "drifter-last-sunset-halloween-2026-10-31",
    body: "Halloween Saturday at Drifter with resident Henry Jimenez from 9 PM — dark elegance, masks welcome on the beachfront patio; reserve +1 829 702-2312, and don’t confuse it with Tiki Bar’s DR-JAKE Halloween the same night inland.",
    localized: {
      es: "Halloween el sábado en Drifter con el residente Henry Jimenez desde las 9 PM — dark elegance, máscaras bienvenidas en el patio de playa; reserva +1 829 702-2312, y no lo confundas con el Halloween de DR-JAKE en Tiki Bar la misma noche tierra adentro.",
      fr: "Halloween le samedi au Drifter avec le résident Henry Jimenez dès 21 h — dark elegance, masques bienvenus sur le patio beachfront ; réservez +1 829 702-2312, et ne confondez pas avec l’Halloween DR-JAKE au Tiki Bar la même nuit à l’intérieur des terres.",
    },
    priceFeel: "moderate",
    priceNote: "Cover TBA — reserve +1 829 702-2312 · @driftercabarete",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva +1 829 702-2312 · @driftercabarete",
      fr: "Cover à confirmer — réservez +1 829 702-2312 · @driftercabarete",
    },
    attribution: "POP research · @driftercabarete Last Sunset of October / Halloween flyer",
    researchNotes:
      "Editor flyer LAST SUNSET OF OCTOBER / HALLOWEEN; SAT OCT 31; DJ FROM 9 PM; DJ HENRY JIMENEZ Resident DJ; Dark Elegance masks welcome; +1 829 702 2312; distinct from weekly drifter-sunset-into-the-night.",
    updatedAt: "2026-10-28T16:30:00.000Z",
  },
  {
    eventId: "los-primos-noche-de-terror-yosma-2026-10-31",
    body: "Halloween Noche de Terror with DJ Yosma on Calle Principal in Maimón — inland disco night, not the highway Los Primos Fish Shop (~1 km away) and not the Puerto Plata rooftop/mall Halloween bills the same Saturday; confirm doors on @losprimosdiscobar_.",
    localized: {
      es: "Noche de Terror de Halloween con DJ Yosma en Calle Principal de Maimón — disco tierra adentro, no el Los Primos Fish Shop de la carretera (~1 km) ni los Halloween de rooftop/mall en Puerto Plata el mismo sábado; confirma puertas en @losprimosdiscobar_.",
      fr: "Noche de Terror Halloween avec DJ Yosma sur Calle Principal à Maimón — disco à l’intérieur des terres, pas le Los Primos Fish Shop sur la route (~1 km) ni les Halloween rooftop/mall à Puerto Plata le même samedi ; confirmez les portes sur @losprimosdiscobar_.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @losprimosdiscobar_ / @djyosma",
    priceNoteLocalized: {
      es: "Cover por confirmar — @losprimosdiscobar_ / @djyosma",
      fr: "Cover à confirmer — @losprimosdiscobar_ / @djyosma",
    },
    attribution: "POP research · @losprimosdiscobar_ Noche de Terror DJ Yosma flyer",
    researchNotes:
      "Editor flyer LOS PRIMOS DISCOS BAR / NOCHE DE TERROR / CON DJ YOSMA; user confirmed Sat 31 Oct; venue inland Calle Principal Maimón vs highway fish shop.",
    updatedAt: "2026-10-28T17:00:00.000Z",
  },
  {
    eventId: "vinoteca-miercoles-karaoke",
    seriesKey: "vinoteca-wine-house:weekly:3",
    body: "Wednesday karaoke from 6 PM at Vinoteca Wine House in Hotel Marien on Costa Dorada — free-dinner prize for a winning singer; wine-bar mic night next to the hotel casino, not Hard Rock or Ocean World Terrace Wednesday karaoke.",
    localized: {
      es: "Karaoke del miércoles desde las 6 PM en Vinoteca Wine House del Hotel Marien en Costa Dorada — premio de cena gratis para un cantante ganador; micrófono de vinoteca junto al casino del hotel, no el karaoke de miércoles de Hard Rock ni de Terraza Ocean World.",
      fr: "Karaoké du mercredi dès 18 h à Vinoteca Wine House de l’Hôtel Marien à Costa Dorada — prix dîner gratuit pour un chanteur gagnant ; micro wine bar à côté du casino de l’hôtel, pas le karaoké du mercredi du Hard Rock ni de la Terraza Ocean World.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — wine-bar tabs; free dinner prize at Hotel Marien · +1 849-451-1197",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — cuenta de vinoteca; premio cena gratis Hotel Marien · +1 849-451-1197",
      fr: "Cover absent de l’affiche — addition wine bar ; prix dîner gratuit Hôtel Marien · +1 849-451-1197",
    },
    attribution: "POP research · Vinoteca Miércoles de Karaoke flyer · @vinotecamarienpp",
    researchNotes:
      "Editor flyer — MIÉRCOLES DE KARAOKE; A PARTIR DE LAS 6:00 PM; Premio Cena Gratis Hotel Marien Puerto Plata; Calle Luperon Costa Dorada; 849-451-1197; weekly Wednesday recurrenceDay 3.",
    updatedAt: "2026-10-28T18:00:00.000Z",
  },
  {
    eventId: "alex-rene-rancho-catalina-2026-11-08",
    body: "Sunday 2:30 PM ranch live with Alex René — same no-cover El Cupey lunch slot as the recent Catalina Sundays; book a table if you want the set with the meal, not standing room only.",
    localized: {
      es: "Domingo 2:30 PM de live en el rancho con Alex René — el mismo slot sin cover de almuerzo en El Cupey que los domingos recientes de Catalina; reserva mesa si quieres el set con la comida, no solo de pie.",
      fr: "Dimanche 14 h 30 live au ranch avec Alex René — même créneau déjeuner sans cover à El Cupey que les dimanches Catalina récents ; réservez une table pour le set avec le repas, pas juste debout.",
    },
    priceFeel: "free",
    priceNote: "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — vous payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · Alex René flyer",
    researchNotes:
      "Editor flyer — NOV. 08 Música en Vivo ALEX RENÉ 2:30PM | NO COVER; Rancho La Catalina Restaurant.",
    updatedAt: "2026-11-04T16:00:00.000Z",
  },
  {
    eventId: "leos-banana-fiesta-blanca-2026-11-27",
    body: "Friday 7 PM White Party on Sosúa Bay with DJ Alfredo Elibo — RD$500 cover includes a cocktail, dress white, and pin Leo's on Calle Coral behind Casino Reef, not The Last Drink or Mecla'o White Parties.",
    localized: {
      es: "Viernes 7 PM Fiesta Blanca en Bahía de Sosúa con DJ Alfredo Elibo — cover RD$500 incluye un cóctel, vístete de blanco, y clava Leo's en Calle Coral detrás del Casino Reef, no las White Parties de The Last Drink ni Mecla'o.",
      fr: "Vendredi 19 h White Party sur la baie de Sosúa avec DJ Alfredo Elibo — cover RD$500 inclus un cocktail, habillé de blanc, et épinglez Leo’s sur Calle Coral derrière Casino Reef, pas les White Parties de The Last Drink ni Mecla'o.",
    },
    priceFeel: "moderate",
    priceNote: "Cover RD$500 (1 cocktail) — WA +1 829-993-4071 / @leosbananabarandrestaurant",
    priceNoteLocalized: {
      es: "Cover RD$500 (1 cóctel) — WA +1 829-993-4071 / @leosbananabarandrestaurant",
      fr: "Cover RD$500 (1 cocktail) — WA +1 829-993-4071 / @leosbananabarandrestaurant",
    },
    attribution:
      "POP research · Leo's Banana Fiesta Blanca flyer · @leosbananabarandrestaurant",
    researchNotes:
      "Editor flyer + IG @leosbananabarandrestaurant — Vie 27 Nov desde 7 PM; DJ Alfredo Elibo; Cover $500 pesos incluye 1 cóctel; Vístete de Blanco; Calle Coral Antiguo Hotel Sosúa Bay detrás Casino Reef; WA 829-993-4071.",
    updatedAt: "2026-11-04T17:00:00.000Z",
  },
  {
    eventId: "disco-club-pijama-party-2026-11-13",
    body: "Friday pajama theme at Latin Disco by the Brugal depots with DJ Choco, Soky, and Yosma — cover not on the flyer; reserve +1 849-316-4858, and don’t pin La Lola’s Malecón live nights by mistake.",
    localized: {
      es: "Viernes de pijama en Latin Disco junto a los depósitos de Brugal con DJ Choco, Soky y Yosma — cover no está en el flyer; reserva +1 849-316-4858, y no clavés los lives de La Lola en el Malecón por error.",
      fr: "Vendredi pyjama au Latin Disco près des dépôts Brugal avec DJ Choco, Soky et Yosma — cover absent de l’affiche ; réservez +1 849-316-4858, et n’épinglez pas les lives de La Lola sur le Malecón par erreur.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — reserve +1 849-316-4858 / @latindiscoclubpp",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reserva +1 849-316-4858 / @latindiscoclubpp",
      fr: "Cover absent de l’affiche — réservez +1 849-316-4858 / @latindiscoclubpp",
    },
    attribution: "POP research · Latin Disco Club Pijama Party flyer · BSM Entertainment",
    researchNotes:
      "Editor flyer v2 — Viernes 13 Noviembre; Pijama Party; Latin Disco Club; Av. Manolo Tavarez Justo frente depósitos Brugal; DJ Choco / DJ Soky / DJ Yosma; Premios a la mejor pijama; 849-316-4858; BSM Entertainment; D Loren Carteras sponsor.",
    updatedAt: "2026-11-13T16:00:00.000Z",
  },
  {
    eventId: "samuel-gonzalez-la-lola-2026-12-05",
    body: "Saturday 7:30 PM Malecón live with Samuel González at La Lola — RSVP +1 849-517-5705; seafront dinner set, not Rose Mateo’s Sunday afternoon bill or Aleva Color Vibe later in December.",
    localized: {
      es: "Sábado 7:30 PM de live en el Malecón con Samuel González en La Lola — RSVP +1 849-517-5705; set de cena frente al mar, no el cartel de tarde del domingo de Rose Mateo ni Aleva Color Vibe más tarde en diciembre.",
      fr: "Samedi 19 h 30 live Malecón avec Samuel González à La Lola — RSVP +1 849-517-5705 ; set dîner face à la mer, pas le cartel d’après-midi du dimanche de Rose Mateo ni Aleva Color Vibe plus tard en décembre.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — RSVP +1 849-517-5705 / @lalolabeachclub",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP +1 849-517-5705 / @lalolabeachclub",
      fr: "Cover absent de l’affiche — RSVP +1 849-517-5705 / @lalolabeachclub",
    },
    attribution:
      "POP research · La Lola Samuel González flyer · @samuelgonzalezmusic",
    researchNotes:
      "Editor flyer + IG @samuelgonzalezmusic — Sábado 5 dic desde 7:30 PM; Samuel González; La Lola Beach; El Malecón Puerto Plata; RSVP 849-517-5705.",
    updatedAt: "2026-11-04T20:30:00.000Z",
  },
  {
    eventId: "twenty-disco-gran-noche-tipica-2026-11-08",
    body: "Sunday 8 PM Gran Noche Típica at Twenty with El Caballito de Mao & Jr — mall accordion night; not the 1 Nov 9 PM Caballitos bill; reserve +1 849-507-7676 (Twenty also pitches Sundays as típico).",
    localized: {
      es: "Domingo 8 PM Gran Noche Típica en Twenty con El Caballito de Mao & Jr — noche de acordeón en el mall; no es el cartel Caballitos del 1 nov a las 9 PM; reserva +1 849-507-7676 (Twenty también vende los domingos como típico).",
      fr: "Dimanche 20 h Gran Noche Típica au Twenty avec El Caballito de Mao & Jr — soirée accordéon au mall ; pas le bill Caballitos du 1er nov. à 21 h ; réservez +1 849-507-7676 (Twenty vend aussi les dimanches comme típico).",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — reserve +1 849-507-7676 / @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reserva +1 849-507-7676 / @twenty_disco_lounge",
      fr: "Cover absent de l’affiche — réservez +1 849-507-7676 / @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Gran Noche Típica flyer",
    researchNotes:
      "Editor flyer + IG caption — Domingo 8 Nov 8 PM; Gran Noche Típica; El Caballito de Mao y El Caballito Jr; Playa Dorada Mall; 849-507-7676; caption says todos los domingos son de típico (dated guest bill seeded).",
    updatedAt: "2026-11-04T20:55:00.000Z",
  },
  {
    eventId: "ambar-lounge-bandoleras-fridays-weekly",
    seriesKey: "ambar-lounge-pop:weekly:5",
    body: "Friday Bandoleras residency on Luis Ginebra 45 — guest DJ changes weekly; ladies free drinks until 11 PM when printed; RSVP (809) 781-8677, and don’t pin Mecla'o at No. 49 by mistake.",
    localized: {
      es: "Residencia Bandoleras de viernes en Luis Ginebra 45 — el DJ invitado cambia cada semana; free drinks for ladies hasta las 11 PM cuando está impreso; RSVP (809) 781-8677, y no clavés Mecla'o en el n.º 49 por error.",
      fr: "Résidence Bandoleras du vendredi sur Luis Ginebra 45 — le DJ invité change chaque semaine ; free drinks for ladies jusqu’à 23 h quand c’est imprimé ; RSVP (809) 781-8677, et n’épinglez pas Mecla'o au n° 49 par erreur.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover TBA — ladies free drinks to 11 PM when printed · (809) 781-8677",
    priceNoteLocalized: {
      es: "Cover por confirmar — free drinks for ladies hasta las 11 PM cuando está impreso · (809) 781-8677",
      fr: "Cover à confirmer — free drinks for ladies jusqu’à 23 h quand c’est imprimé · (809) 781-8677",
    },
    attribution: "POP research · @ambarloungepop Bandoleras Fridays series",
    researchNotes:
      "Editor: series was only dated one-offs before; weekly recurrenceDay 5 added Nov 2026 from Bandoleras Fridays branding + continuous Friday bills.",
    updatedAt: "2026-11-04T21:50:00.000Z",
  },
  {
    eventId: "ambar-lounge-bandoleras-2026-11-06",
    body: "Friday 6 Nov Bandoleras with Jhon Parra — ladies free drinks until 11 PM; RSVP (809) 781-8677; same Luis Ginebra series as prior Bandoleras Fridays, not Mecla'o at No. 49.",
    localized: {
      es: "Viernes 6 nov Bandoleras con Jhon Parra — free drinks for ladies hasta las 11 PM; RSVP (809) 781-8677; misma serie en Luis Ginebra que Bandoleras Fridays anteriores, no Mecla'o en el n.º 49.",
      fr: "Vendredi 6 nov. Bandoleras avec Jhon Parra — free drinks for ladies jusqu’à 23 h ; RSVP (809) 781-8677 ; même série Luis Ginebra que les Bandoleras Fridays précédents, pas Mecla'o au n° 49.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover TBA — ladies free drinks to 11 PM · (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover por confirmar — free drinks for ladies hasta las 11 PM · (809) 781-8677 / @ambarloungepop",
      fr: "Cover à confirmer — free drinks for ladies jusqu’à 23 h · (809) 781-8677 / @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop Bandoleras Jhon Parra flyer",
    researchNotes:
      "Editor flyer — Bandoleras Fridays; JHON PARRA; VIERNES 6; FREE DRINKS FOR LADYS HASTA LAS 11:00 PM.",
    updatedAt: "2026-11-04T21:50:00.000Z",
  },
  {
    eventId: "allison-sade-aura-2026-11-05",
    body: "Thursday 8 PM Allison Sade at Aura on Calle Principal — tables via +1 829-787-0140; tonight’s beach-club set, not her Casa Tuvá dinner live on Sunday 8 Nov.",
    localized: {
      es: "Jueves 8 PM Allison Sade en Aura en Calle Principal — mesas vía +1 829-787-0140; el set de beach club de esta noche, no su cena live en Casa Tuvá el domingo 8 nov.",
      fr: "Jeudi 20 h Allison Sade à Aura sur Calle Principal — tables via +1 829-787-0140 ; le set beach club de ce soir, pas son dîner live à Casa Tuvá le dimanche 8 nov.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — +1 829-787-0140 / @auracabarete",
    priceNoteLocalized: {
      es: "Cover por confirmar — +1 829-787-0140 / @auracabarete",
      fr: "Cover à confirmer — +1 829-787-0140 / @auracabarete",
    },
    attribution: "POP research · @auracabarete Allison Sade LIVE MUSIC flyer",
    researchNotes:
      "Editor flyer — aura; Allison Sade LIVE MUSIC; Thursday 5 Nov 2026 (today); pattern matches prior Aura Thursday 8 PM live bills.",
    updatedAt: "2026-11-05T18:20:00.000Z",
  },
  {
    eventId: "casa-tuva-allison-sade-2026-11-08",
    body: "Sunday 8 PM Allison Sade dinner set at Casa Tuvá on Calle Principal — reserve +1 849-925-8818; Cabarete beach Italian live, not her prior Aura Thursday bills.",
    localized: {
      es: "Domingo 8 PM set de cena con Allison Sade en Casa Tuvá en Calle Principal — reserva +1 849-925-8818; live italiano frente a la playa en Cabarete, no sus carteles de jueves en Aura.",
      fr: "Dimanche 20 h set dîner Allison Sade à Casa Tuvá sur Calle Principal — réservez +1 849-925-8818 ; live italien face à la plage à Cabarete, pas ses bills du jeudi à Aura.",
    },
    priceFeel: "moderate",
    priceNote: "À la carte + cover TBA — reserve +1 849-925-8818 / @casatuvaplayadorada",
    priceNoteLocalized: {
      es: "A la carta + cover por confirmar — reserva +1 849-925-8818 / @casatuvaplayadorada",
      fr: "À la carte + cover à confirmer — réservez +1 849-925-8818 / @casatuvaplayadorada",
    },
    attribution: "POP research · @casatuvaplayadorada Allison Sade flyer",
    researchNotes:
      "Editor flyer + IG — Sunday 8 Nov 8 PM; Allison Sade; Casa Tuva Cabarete; MENU A LA CARTA / LIVE MUSIC; 849-925-8818; Playa Dorada opening mentioned in caption.",
    updatedAt: "2026-11-05T18:00:00.000Z",
  },
  {
    eventId: "cedaky-mall-abracadabra-2026-11-08",
    body: "Free Sunday 4 PM Abracadabra anniversary at Cedāky first level — magic, dance, characters, dog show; walk-up mall family bill, not Cedāky’s Market on 15 Nov.",
    localized: {
      es: "Gratis domingo 4 PM Abracadabra de aniversario en Cedāky primer nivel — magia, baile, personajes, show canino; cartel familiar walk-up en el mall, no Cedāky’s Market del 15 nov.",
      fr: "Gratuit dimanche 16 h Abracadabra anniversaire au Cedāky premier niveau — magie, danse, personnages, show canin ; bill famille walk-up au mall, pas Cedāky’s Market du 15 nov.",
    },
    priceFeel: "free",
    priceNote: "Free entry — @cedakymall",
    priceNoteLocalized: {
      es: "Entrada gratuita — @cedakymall",
      fr: "Entrée gratuite — @cedakymall",
    },
    attribution: "POP research · @cedakymall ¡Abracadabra! flyer",
    researchNotes:
      "Editor flyer + IG — Domingo 8 Nov 4 PM; 1er nivel Cedaky Mall; entrada gratuita; magia, baile, personajes, show canino; primer aniversario El Puerto de la Magia.",
    updatedAt: "2026-11-05T18:00:00.000Z",
  },
  {
    eventId: "hard-rock-pizza-planeta-2026-11-28",
    body: "Saturday 3 PM Pizza Planeta kids theater at Hard Rock Plaza Downtown — limited spots via +1 849-505-7778; afternoon family show, not Hard Rock’s nightclub Old School bills.",
    localized: {
      es: "Sábado 3 PM teatro infantil Pizza Planeta en Hard Rock Plaza Downtown — cupos limitados vía +1 849-505-7778; show familiar de tarde, no las Old School nocturnas de Hard Rock.",
      fr: "Samedi 15 h théâtre enfants Pizza Planeta au Hard Rock Plaza Downtown — places limitées via +1 849-505-7778 ; show famille de l’après-midi, pas les Old School nocturnes du Hard Rock.",
    },
    priceFeel: "varies",
    priceNote: "Tickets TBA — +1 849-505-7778 / @downtownsosua7",
    priceNoteLocalized: {
      es: "Boletas por confirmar — +1 849-505-7778 / @downtownsosua7",
      fr: "Billets à confirmer — +1 849-505-7778 / @downtownsosua7",
    },
    attribution:
      "POP research · @downtownsosua7 Pizza Planeta flyer · Teatrando Producciones",
    researchNotes:
      "Editor flyer + IG downtownsosua7 — Sábado 28 Nov 3 PM; Hard Rock Cafe Sosúa Plaza Downtown; cupos limitados; 849-505-7778; Teatrando Producciones.",
    updatedAt: "2026-11-05T18:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-pau-morales-2026-11-07",
    body: "Saturday Pau Morales on Luis Ginebra #45 — RSVP (809) 781-8677 before you assume walk-up; not Bandoleras Friday next door on the calendar, and not Twenty’s mall stage the same night.",
    localized: {
      en: "Saturday Pau Morales on Luis Ginebra #45 — RSVP (809) 781-8677 before you assume walk-up; not Bandoleras Friday next door on the calendar, and not Twenty’s mall stage the same night.",
      es: "Sábado Pau Morales en Luis Ginebra #45 — RSVP (809) 781-8677 antes de asumir walk-up; no es Bandoleras Friday en el calendario, ni la tarima de Twenty en el mall la misma noche.",
      fr: "Samedi Pau Morales sur Luis Ginebra #45 — RSVP (809) 781-8677 avant de croire au walk-up ; pas Bandoleras Friday au calendrier, ni la scène Twenty au mall le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677 / @ambarloungepop",
      fr: "Cover à confirmer — RSVP (809) 781-8677 / @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop Pau Morales flyer + caption",
    researchNotes:
      "Editor flyer + IG @ambarloungepop / @paumoralesdj — Sáb 7 Nov 2026; Ambar Lounge Av Luis Ginebra 45; RSVP 809-781-8677.",
    updatedAt: "2026-11-06T03:00:00.000Z",
  },
  {
    eventId: "sea-horse-saturday-market-coconuts-2026-11-07",
    body: "This weekend only — same Sea Horse Saturday Market stalls at Coconuts / Playa Encuentro for Masters Surf Reunion 10 (7–9 Nov); do not drive to the ranch lawn Saturday.",
    localized: {
      en: "This weekend only — same Sea Horse Saturday Market stalls at Coconuts / Playa Encuentro for Masters Surf Reunion 10 (7–9 Nov); do not drive to the ranch lawn Saturday.",
      es: "Solo este fin de semana — el mismo Saturday Market de Sea Horse en Coconuts / Playa Encuentro por Masters Surf Reunion 10 (7–9 nov); no vayas al césped del ranch el sábado.",
      fr: "Ce week-end seulement — le même Saturday Market Sea Horse chez Coconuts / Playa Encuentro pour Masters Surf Reunion 10 (7–9 nov) ; n’allez pas à la pelouse du ranch samedi.",
    },
    priceFeel: "budget",
    priceNote:
      "Free to stroll — pay stall-by-stall; confirm Sun–Mon hours on site",
    priceNoteLocalized: {
      es: "Pasear gratis — pagas puesto por puesto; confirma horario dom–lun en el sitio",
      fr: "Se promener gratuit — payez stand par stand ; confirmez horaires dim–lun sur place",
    },
    attribution:
      "POP research · Sea Horse / @mastersurfreunionRD venue-change flyer",
    researchNotes:
      "Editor flyer — Saturday Market moving to Coconuts Hideaway Beach Playa Encuentro 7–9 Nov 2026 for Master Surf Reunion 10; NOT at Sea Horse Ranch.",
    updatedAt: "2026-11-06T03:00:00.000Z",
  },
  {
    eventId: "twenty-disco-sabado-pa-tarima-2026-11-07",
    body: "Mall stage Saturday with DJ Soky × Chris Placencia at Playa Dorada Mall — cover not printed; confirm doors on @twenty_disco_lounge, and don’t mix it with Ambar’s Pau Morales downtown the same night.",
    localized: {
      en: "Mall stage Saturday with DJ Soky × Chris Placencia at Playa Dorada Mall — cover not printed; confirm doors on @twenty_disco_lounge, and don’t mix it with Ambar’s Pau Morales downtown the same night.",
      es: "Sábado de tarima con DJ Soky × Chris Placencia en Playa Dorada Mall — cover no impreso; confirma puertas en @twenty_disco_lounge, y no lo mezcles con Pau Morales en Ambar el mismo noche.",
      fr: "Samedi scène avec DJ Soky × Chris Placencia au Playa Dorada Mall — cover non imprimé ; confirmez les portes sur @twenty_disco_lounge, et ne confondez pas avec Pau Morales chez Ambar le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @twenty_disco_lounge / +1 849-507-7676",
    priceNoteLocalized: {
      es: "Cover por confirmar — @twenty_disco_lounge / +1 849-507-7676",
      fr: "Cover à confirmer — @twenty_disco_lounge / +1 849-507-7676",
    },
    attribution:
      "POP research · @twenty_disco_lounge / @ruddydelossantos_ Sábado Pa’ Tarima flyer",
    researchNotes:
      "Editor flyer — SAB 07 NOV; Sábado Pa Tarima; DJ Soky // Chris Placencia; Twenty Disco & Lounge Playa Dorada Mall.",
    updatedAt: "2026-11-06T03:00:00.000Z",
  },
  {
    eventId: "sea-horse-holiday-night-market-2026-12-12",
    body: "Evening holiday market on the ranch (6–9 PM) — gifts, food, live music; not the Saturday morning 10 AM–1 PM lawn market, and not the Nov Coconuts Masters Surf weekend move.",
    localized: {
      en: "Evening holiday market on the ranch (6–9 PM) — gifts, food, live music; not the Saturday morning 10 AM–1 PM lawn market, and not the Nov Coconuts Masters Surf weekend move.",
      es: "Mercado nocturno navideño en el ranch (6–9 PM) — regalos, comida, música en vivo; no es el Saturday Market matutino 10 a. m.–1 p. m., ni el traslado a Coconuts de Masters Surf en nov.",
      fr: "Marché de nuit des fêtes au ranch (18 h–21 h) — cadeaux, food, musique live ; pas le Saturday Market du matin 10 h–13 h, ni le week-end Coconuts Masters Surf de nov.",
    },
    priceFeel: "budget",
    priceNote: "Free entry — stall purchases; WhatsApp (809) 467-8766",
    priceNoteLocalized: {
      es: "Entrada gratis — compras en puestos; WhatsApp (809) 467-8766",
      fr: "Entrée libre — achats aux stands ; WhatsApp (809) 467-8766",
    },
    attribution: "POP research · Sea Horse Ranch Holiday Night Market flyer",
    researchNotes:
      "Editor flyer — Sat 12 Dec 2026 6–9 PM; Sea Horse Ranch Rt 5 Km 2.5; gifts food live music; The Cavalier Son billed 6:30–9:30 PM same evening (sea-horse-cavalier-son-2026-12-12); market WhatsApp 809-467-8766 (not ranch Int 571-3880).",
    updatedAt: "2026-12-09T19:00:00.000Z",
  },
  {
    eventId: "voyvoy-social-friday-flow-dance-weekly",
    seriesKey: "voyvoy-cabarete:weekly:5",
    body: "Friday 9 PM Flow Dance social on VOYVOY’s bay — confirm cover on @voyvoybar; not Tuesday Dominican Night at the same bar, and not Tiki Flowdance or El Colibri Fiesta Latina the same night.",
    localized: {
      es: "Viernes 9 PM social de Flow Dance en la bahía de VOYVOY — confirma cover en @voyvoybar; no es Dominican Night de martes en el mismo bar, ni Flowdance de Tiki ni Fiesta Latina de El Colibri la misma noche.",
      fr: "Vendredi 21 h social Flow Dance sur la baie du VOYVOY — confirmez le cover sur @voyvoybar ; pas Dominican Night du mardi au même bar, ni Flowdance du Tiki ni Fiesta Latina d’El Colibri le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @voyvoybar / +1 809-571-0805",
    priceNoteLocalized: {
      es: "Cover por confirmar — @voyvoybar / +1 809-571-0805",
      fr: "Cover à confirmer — @voyvoybar / +1 809-571-0805",
    },
    attribution: "POP research · @voyvoybar Social Friday Flow Dance flyer",
    researchNotes:
      "Editor flyer — Social Friday @ VoyVoy; Hosted by Flow Dance; Hoy toca BAILAR; Special Edition Nov 06th Long Weekend; Friday 9:00 PM; user confirmed recurring weekly Fridays.",
    updatedAt: "2026-11-06T19:45:00.000Z",
  },
  {
    eventId: "chiche-almonte-grand-prix-2026-11-06",
    body: "Friday accordion with Chiche Almonte at Grand Prix in La Javilla — same Manolo Tavarez / Bomba pin as Lizandro and Goldito nights; cover isn’t on the flyer, so check @grandprixrd before you roll up, and don’t confuse it with El Colibri’s new Fiesta Latina in Sosúa the same night.",
    localized: {
      es: "Viernes de acordeón con Chiche Almonte en Grand Prix en La Javilla — el mismo pin Manolo Tavarez / Bomba que Lizandro y Goldito; el cover no viene en el flyer, chequea @grandprixrd antes de llegar, y no lo mezcles con la nueva Fiesta Latina de El Colibri en Sosúa la misma noche.",
      fr: "Vendredi accordéon avec Chiche Almonte au Grand Prix à La Javilla — même pin Manolo Tavarez / Bomba que Lizandro et Goldito ; le cover n’est pas sur l’affiche, vérifiez @grandprixrd avant d’y aller, et ne confondez pas avec la nouvelle Fiesta Latina d’El Colibri à Sosúa le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @grandprixrd",
    priceNoteLocalized: {
      es: "Cover por confirmar — @grandprixrd",
      fr: "Cover à confirmer — @grandprixrd",
    },
    attribution: "POP research · @grandprixrd Chiche Almonte flyer",
    researchNotes:
      "Editor flyer — VIERNES 06 NOV; CHICHE ALMONTE; Grand Prix Smart Shop; LA JAVILLA. No start time or cover on art.",
    updatedAt: "2026-11-06T19:00:00.000Z",
  },
  {
    eventId: "meclao-tinder-party-2026-11-07",
    body: "Saturday status-color dress code on Luis Ginebra with Sebastian Crozz — red/yellow/blue hearts are the hook; reserve 829-374-7028, and don’t mix it with Pregame Roof pong Sunday or Twenty’s mall stage the same night.",
    localized: {
      es: "Sábado con dress code de status en Luis Ginebra con Sebastian Crozz — corazones rojo/amarillo/azul son el gancho; reserva 829-374-7028, y no lo mezcles con el pong de Pregame Roof el domingo ni la tarima de Twenty en el mall la misma noche.",
      fr: "Samedi dress code statut sur Luis Ginebra avec Sebastian Crozz — cœurs rouge/jaune/bleu sont l’accroche ; réservez 829-374-7028, et ne confondez pas avec le pong Pregame Roof dimanche ni la scène mall de Twenty le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reserve 829-374-7028 / @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva 829-374-7028 / @meclaorooftop",
      fr: "Cover à confirmer — réservez 829-374-7028 / @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop Tinder Party flyer",
    researchNotes:
      "Editor flyer + IG caption — 07 NOV SAB; TINDER PARTY; SEBASTIAN CROZZ; Meclao Rooftop; Luis Ginebra No. 49; 829-374-7028; Brugal; Soltero/Complicado/Vine a gozar colors.",
    updatedAt: "2026-11-06T18:30:00.000Z",
  },
  {
    eventId: "pregame-roof-rooftop-pong-2026-11-08",
    body: "Sunday beer-pong on the third-level deck above Ámbar with Rafa Hernandez — RSVP (809) 781-8677; not Bandoleras downstairs and not Mecla’o’s Tinder Party the night before at No. 49.",
    localized: {
      es: "Beer pong del domingo en la terraza del tercer nivel sobre Ámbar con Rafa Hernandez — RSVP (809) 781-8677; no es Bandoleras abajo ni el Tinder Party de Mecla’o la noche anterior en el No. 49.",
      fr: "Beer pong du dimanche sur la terrasse 3e niveau au-dessus d’Ámbar avec Rafa Hernandez — RSVP (809) 781-8677 ; pas Bandoleras en bas ni le Tinder Party Mecla’o la veille au n° 49.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677 / @pregameroof",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677 / @pregameroof",
      fr: "Cover à confirmer — RSVP (809) 781-8677 / @pregameroof",
    },
    attribution: "POP research · @pregameroof Rooftop Pong flyer",
    researchNotes:
      "Editor flyer + IG — DOMINGO 08 NOV; ROOFTOP PONG; RAFA HERNANDEZ; Av Luis Ginebra 45 2do/3er nivel; (809) 781-8677; Ambar + Pregame Roof logos.",
    updatedAt: "2026-11-06T18:30:00.000Z",
  },
  {
    eventId: "parada-choco-banditalia-2026-11-10",
    body: "Tuesday 5–7 PM BandItalia aperitivo with free finger food at Parada El Choco on the Sosúa–Cabarete corridor — RSVP +1 809-804-2510; not Los Frescos on 3 Nov or the Thanksgiving dinner on 26 Nov.",
    localized: {
      es: "Aperitivo martes 5–7 PM con BandItalia y finger food gratis en Parada El Choco en el corredor Sosúa–Cabarete — RSVP +1 809-804-2510; no es Los Frescos del 3 nov ni la cena de Thanksgiving del 26 nov.",
      fr: "Apéritivo mardi 17 h–19 h avec BandItalia et finger food offert à Parada El Choco sur le corridor Sosúa–Cabarete — RSVP +1 809-804-2510 ; pas Los Frescos du 3 nov. ni le dîner Thanksgiving du 26 nov.",
    },
    priceFeel: "free",
    priceNote:
      "Free finger food — RSVP +1 809-804-2510 · @paradaelchoco",
    priceNoteLocalized: {
      es: "Finger food gratis — RSVP +1 809-804-2510 · @paradaelchoco",
      fr: "Finger food offert — RSVP +1 809-804-2510 · @paradaelchoco",
    },
    attribution: "POP research · @paradaelchoco BandItalia aperitivo flyer",
    researchNotes:
      "Editor flyer refresh — BandItalia INTERNATIONAL APERITIVO; Tuesday November 10; 5-7 PM; free finger food; Plaza Buen Gusto; +1 809 804 2510; cleaner brand art supplied.",
    updatedAt: "2026-11-06T18:30:00.000Z",
  },
  {
    eventId: "art-of-scent-petit-francois-2026-11-22",
    body: "Sunday candle workshop + brunch + live sax at Le Petit François with Sapphire Events / Viva Botanicals — US$50 p/p via flyer QR; beach-bar daytime craft, not Friday karaoke at the same spot.",
    localized: {
      es: "Taller de velas + brunch + sax en vivo el domingo en Le Petit François con Sapphire Events / Viva Botanicals — US$50 p/p por QR del flyer; craft diurno en beach bar, no el karaoke de viernes en el mismo local.",
      fr: "Atelier bougies + brunch + saxo live le dimanche au Le Petit François avec Sapphire Events / Viva Botanicals — US$50 p/p via QR du flyer ; craft de jour beach bar, pas le karaoke du vendredi au même endroit.",
    },
    priceFeel: "moderate",
    priceNote: "US$50 p/p — flyer QR / @lepetitfrancois.rd · +1 829-492-2910",
    priceNoteLocalized: {
      es: "US$50 p/p — QR del flyer / @lepetitfrancois.rd · +1 829-492-2910",
      fr: "US$50 p/p — QR du flyer / @lepetitfrancois.rd · +1 829-492-2910",
    },
    attribution:
      "POP research · Sapphire Events The Art of Scent flyer @ Le Petit François",
    researchNotes:
      "Editor flyer — THE ART OF SCENT; Sun Nov 22 from 11 AM; Le Petit Francois El Pueblito Playa Dorada; USD 50; Sapphire Events + Viva Botanicals; candle + brunch + saxophone.",
    updatedAt: "2026-11-06T18:30:00.000Z",
  },
  {
    eventId: "rumble-in-paradise-14-2027-02-12",
    body: "Beach boxing edition 14 on Sosúa sand for Super Bowl weekend (Fri 12 Feb 2027) with Chiro Boxing, Bar 39, and Tiki Wiki — confirm card and VIP on WhatsApp +1 829-817-2884; not Rumble 13 from Halloween weekend.",
    localized: {
      es: "Boxeo en la playa edición 14 en arena de Sosúa el fin de semana del Super Bowl (vie 12 feb 2027) con Chiro Boxing, Bar 39 y Tiki Wiki — confirma cartel y VIP por WhatsApp +1 829-817-2884; no es Rumble 13 del Halloween.",
      fr: "Boxe plage édition 14 sur le sable de Sosúa le week-end du Super Bowl (ven. 12 fév. 2027) avec Chiro Boxing, Bar 39 et Tiki Wiki — confirmez carte et VIP WhatsApp +1 829-817-2884 ; pas Rumble 13 du week-end Halloween.",
    },
    priceFeel: "varies",
    priceNote: "VIP/packages TBA — WA +1 829-817-2884 / +1 829-586-3118",
    priceNoteLocalized: {
      es: "VIP/paquetes por confirmar — WA +1 829-817-2884 / +1 829-586-3118",
      fr: "VIP/forfaits à confirmer — WA +1 829-817-2884 / +1 829-586-3118",
    },
    attribution: "POP research · Rumble in Paradise 14 flyer",
    researchNotes:
      "Editor flyer — RUMBLE IN PARADISE 14; SOSUA BEACH; FRIDAY 12 SUPER BOWL WEEKEND; Chiro Boxing + Bar 39 + Tiki Wiki; Super Bowl LXI is Sun 14 Feb 2027 → Friday 12 Feb 2027.",
    updatedAt: "2026-11-06T18:30:00.000Z",
  },
  {
    eventId: "el-colibri-fiesta-latina-fridays",
    seriesKey: "el-colibri-hotel:weekly:5",
    body: "New Friday Latin night at El Colibri with DJ Blue — dance classes, 2-for-1 until midnight, pizza half-off; WhatsApp +1 917-523-7259; not Atrévete Saturdays Ladies Night the next evening.",
    localized: {
      es: "Nueva noche latina de viernes en El Colibri con DJ Blue — clases de baile, 2x1 hasta medianoche, pizza a mitad; WhatsApp +1 917-523-7259; no es Atrévete Saturdays Ladies Night la noche siguiente.",
      fr: "Nouvelle soirée latine du vendredi à El Colibri avec DJ Blue — cours de danse, 2 pour 1 jusqu’à minuit, pizza à moitié ; WhatsApp +1 917-523-7259 ; pas Atrévete Saturdays Ladies Night le lendemain.",
    },
    priceFeel: "budget",
    priceNote: "No cover on flyer — WA +1 917-523-7259 · 2-for-1 / pizza specials",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — WA +1 917-523-7259 · 2x1 / specials de pizza",
      fr: "Pas de cover sur le flyer — WA +1 917-523-7259 · 2 pour 1 / specials pizza",
    },
    attribution: "POP research · El Colibri Fiesta Latina flyer",
    researchNotes:
      "Editor flyer — Every Friday Starting November 6th; Fiesta Latina; DJ BLUE; 2-FOR-1 9PM-12AM; 50% OFF pizzas; WA 917-523-7259; El Colibri Hotel Sosúa.",
    updatedAt: "2026-11-06T18:30:00.000Z",
  },
  {
    eventId: "la-lola-weekend-vibes-2026-11-06",
    body: "Four Malecón patio nights at La Lola — Zelman Fri, Tanque Sat, live + DJ One Sun, DJ One Mon; RSVP +1 849-517-5705. Keep Rose Mateo’s named Sunday 3:30 PM live set separate if you want that afternoon bill.",
    localized: {
      es: "Cuatro noches de patio en La Lola en el Malecón — Zelman vie, Tanque sáb, live + DJ One dom, DJ One lun; RSVP +1 849-517-5705. Deja aparte el live nombrado de Rose Mateo el domingo a las 3:30 PM si quieres ese cartel de tarde.",
      fr: "Quatre soirées patio à La Lola sur le Malecón — Zelman ven., Tanque sam., live + DJ One dim., DJ One lun. ; RSVP +1 849-517-5705. Gardez à part le live nommé de Rose Mateo dimanche à 15 h 30 si vous voulez ce cartel d’après-midi.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — RSVP +1 849-517-5705 · @lalolabeachclub",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP +1 849-517-5705 · @lalolabeachclub",
      fr: "Cover absent de l’affiche — RSVP +1 849-517-5705 · @lalolabeachclub",
    },
    attribution: "POP research · @lalolabeachclub Weekend Vibes flyer",
    researchNotes:
      "Editor flyer — WEEKEND Vibes; VIE 06 DJ ZELMAN; SAB 07 DJ TANQUE; DOM 08 MÚSICA EN VIVO & DJ ONE; LUN 09 DJ ONE; RSVP 849-517-5705; keep la-lola-rose-mateo-2026-11-08 as named Sunday afternoon live.",
    updatedAt: "2026-11-07T14:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-bandoleras-2026-11-13",
    body: "Friday Bandoleras with Jhon Parra on Luis Ginebra #45 — ladies free drinks to 11 PM; RSVP (809) 781-8677 before you assume walk-up, and don’t mix it with Carlos Rivera’s Saturday next door on the calendar.",
    localized: {
      es: "Viernes Bandoleras con Jhon Parra en Luis Ginebra #45 — tragos gratis para damas hasta las 11 PM; RSVP (809) 781-8677 antes de asumir walk-up, y no lo mezcles con el sábado de Carlos Rivera en el calendario.",
      fr: "Vendredi Bandoleras avec Jhon Parra sur Luis Ginebra #45 — boissons gratuites pour les dames jusqu’à 23 h ; RSVP (809) 781-8677 avant de croire au walk-up, et ne confondez pas avec le samedi Carlos Rivera au calendrier.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — ladies free drinks to 11 PM · RSVP (809) 781-8677",
    priceNoteLocalized: {
      es: "Cover por confirmar — tragos gratis damas hasta 11 PM · RSVP (809) 781-8677",
      fr: "Cover à confirmer — boissons gratuites dames jusqu’à 23 h · RSVP (809) 781-8677",
    },
    attribution: "POP research · @ambarloungepop Bandoleras 13 Nov flyer",
    researchNotes:
      "Editor flyer — Vie 13 Nov 2026; Jhon Parra; free drinks ladies hasta 11 PM; Av Luis Ginebra 45.",
    updatedAt: "2026-11-11T16:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-carlos-rivera-2026-11-14",
    body: "Saturday Carlos Rivera “casita de todos” on Luis Ginebra #45 — RSVP (809) 781-8677; not Bandoleras Friday with Jhon Parra, and not Twenty’s Adrian Tineo × Darwin Estrella mall stage the same night.",
    localized: {
      es: "Sábado Carlos Rivera “casita de todos” en Luis Ginebra #45 — RSVP (809) 781-8677; no es Bandoleras Friday con Jhon Parra, ni la tarima de Twenty con Adrian Tineo × Darwin Estrella la misma noche.",
      fr: "Samedi Carlos Rivera « casita de todos » sur Luis Ginebra #45 — RSVP (809) 781-8677 ; pas Bandoleras Friday avec Jhon Parra, ni la scène Twenty Adrian Tineo × Darwin Estrella le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677 / @ambarloungepop",
      fr: "Cover à confirmer — RSVP (809) 781-8677 / @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop Carlos Rivera Saturday flyer",
    researchNotes:
      "Editor flyer — Sáb 14 Nov 2026; Carlos Rivera; Ambar Lounge; RSVP 809-781-8677.",
    updatedAt: "2026-11-11T15:45:00.000Z",
  },
  {
    eventId: "twenty-disco-adrian-tineo-darwin-estrella-2026-11-14",
    body: "Mall-stage Saturday with Adrian Tineo × Darwin Estrella at Playa Dorada — reserve +1 849-507-7676; not Ambar’s Carlos Rivera downtown the same night.",
    localized: {
      es: "Sábado de tarima en el mall con Adrian Tineo × Darwin Estrella en Playa Dorada — reserva +1 849-507-7676; no es Carlos Rivera en Ambar el mismo día.",
      fr: "Samedi scène mall avec Adrian Tineo × Darwin Estrella à Playa Dorada — réservez +1 849-507-7676 ; pas Carlos Rivera chez Ambar le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reservas +1 849-507-7676 · @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Cover por confirmar — reservas +1 849-507-7676 · @twenty_disco_lounge",
      fr: "Cover à confirmer — réservations +1 849-507-7676 · @twenty_disco_lounge",
    },
    attribution: "POP research · Twenty Disco Adrian Tineo × Darwin Estrella flyer",
    researchNotes:
      "Editor flyer + IG — Sab 14 Nov; Adrian Tineo x Darwin Estrella; Playa Dorada Mall; 849-507-7676.",
    updatedAt: "2026-11-11T15:30:00.000Z",
  },
  {
    eventId: "aura-alice-wonderland-2026-11-14",
    body: "10:30 PM Alice in Wonderland show at Aura Cabarete — late beach-club bill; confirm tables on @auracabarete / +1 829-787-0140, and don’t confuse it with Twenty’s mall live the same Saturday.",
    localized: {
      es: "Show Alice in Wonderland a las 10:30 PM en Aura Cabarete — cartel late de beach club; confirma mesas en @auracabarete / +1 829-787-0140, y no lo mezcles con el live del mall en Twenty el mismo sábado.",
      fr: "Show Alice in Wonderland à 22 h 30 à Aura Cabarete — cartel late beach club ; confirmez tables sur @auracabarete / +1 829-787-0140, et ne confondez pas avec le live mall chez Twenty le même samedi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @auracabarete / +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover por confirmar — @auracabarete / +1 829-787-0140",
      fr: "Cover à confirmer — @auracabarete / +1 829-787-0140",
    },
    attribution: "POP research · @auracabarete Alice in Wonderland flyer",
    researchNotes:
      "Editor flyer — Sat 14 Nov 2026 10:30 PM; Aura Cabarete; Alice in Wonderland Show.",
    updatedAt: "2026-11-11T15:15:00.000Z",
  },
  {
    eventId: "casa-arte-sosua-morphy-legado-2026-11-14",
    body: "6 PM Morphy gallery evening at Casa de Arte on Pedro Clisante — typically free exhibition energy; confirm on @casadeartedesosua, and don’t treat it like Hard Rock’s Anne live a few blocks later.",
    localized: {
      es: "Noche Morphy a las 6 PM en Casa de Arte en Pedro Clisante — energía de exposición (suele ser gratis); confirma en @casadeartedesosua, y no la trates como Anne en vivo en Hard Rock unas cuadras después.",
      fr: "Soirée Morphy à 18 h à Casa de Arte sur Pedro Clisante — énergie d’exposition (souvent gratuite) ; confirmez sur @casadeartedesosua, et ne la confondez pas avec Anne live au Hard Rock quelques rues plus loin.",
    },
    priceFeel: "budget",
    priceNote: "Usually free gallery entry — confirm @casadeartedesosua / +1 809-571-2442",
    priceNoteLocalized: {
      es: "Entrada de galería suele ser gratis — confirma @casadeartedesosua / +1 809-571-2442",
      fr: "Entrée galerie souvent gratuite — confirmez @casadeartedesosua / +1 809-571-2442",
    },
    attribution: "POP research · @casadeartedesosua Morphy flyer",
    researchNotes:
      "Editor flyer — Sáb 14 Nov 6 PM; Morphy miradas a un legado; Casa de Arte Sosúa.",
    updatedAt: "2026-11-11T15:00:00.000Z",
  },
  {
    eventId: "hard-rock-anne-live-2026-11-14",
    body: "No-cover 8 PM Anne live at Hard Rock Sosúa — downtown El Batey stage, not Casa de Arte’s 6 PM Morphy gallery the same Saturday; tables via +1 849-505-7778.",
    localized: {
      es: "Anne en vivo a las 8 PM sin cover en Hard Rock Sosúa — escenario downtown El Batey, no Morphy a las 6 PM en Casa de Arte el mismo sábado; mesas vía +1 849-505-7778.",
      fr: "Anne live à 20 h sans cover au Hard Rock Sosúa — scène downtown El Batey, pas Morphy à 18 h à Casa de Arte le même samedi ; tables via +1 849-505-7778.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — food/drinks; WA +1 849-505-7778",
    priceNoteLocalized: {
      es: "Sin cover — comida/tragos; WA +1 849-505-7778",
      fr: "Pas de cover — repas/boissons ; WA +1 849-505-7778",
    },
    attribution: "POP research · Hard Rock Puerto Plata Anne flyer",
    researchNotes:
      "Editor flyer — Sab 14 Nov 8 PM; Live Music by Anne; NO COVER; Hard Rock Puerto Plata.",
    updatedAt: "2026-11-11T14:45:00.000Z",
  },
  {
    eventId: "aura-galactic-nights-christoo-2026-11-28",
    body: "Galactic Nights with DJ Christoo from 8 PM at Aura — outfit encouraged; confirm cover on @auracabarete, and don’t confuse it with Natura’s Kaovanny Agua Tour the same Saturday.",
    localized: {
      es: "Galactic Nights con DJ Christoo desde las 8 PM en Aura — outfit galáctico; confirma cover en @auracabarete, y no lo mezcles con el Agua Tour de Kaovanny en Natura el mismo sábado.",
      fr: "Galactic Nights avec DJ Christoo dès 20 h à Aura — outfit galactique ; confirmez le cover sur @auracabarete, et ne confondez pas avec l’Agua Tour de Kaovanny à Natura le même samedi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @auracabarete / +1 829-787-0140",
    priceNoteLocalized: {
      es: "Cover por confirmar — @auracabarete / +1 829-787-0140",
      fr: "Cover à confirmer — @auracabarete / +1 829-787-0140",
    },
    attribution: "POP research · @auracabarete Galactic Nights / DJ Christoo flyer",
    researchNotes:
      "Editor flyer + Threads — Sat 28 Nov 2026 8 PM; DJ Christoo; Aura Beach Club.",
    updatedAt: "2026-11-11T14:30:00.000Z",
  },
  {
    eventId: "hard-rock-allison-sade-2026-11-27",
    body: "No-cover Allison Sade Friday at Hard Rock Sosúa — not her prior Aura Thursday bills; tables via +1 849-505-7778 / @allisonsadeofficial.",
    localized: {
      es: "Allison Sade el viernes sin cover en Hard Rock Sosúa — no son sus jueves previos en Aura; mesas vía +1 849-505-7778 / @allisonsadeofficial.",
      fr: "Allison Sade vendredi sans cover au Hard Rock Sosúa — pas ses jeudis Aura ; tables via +1 849-505-7778 / @allisonsadeofficial.",
    },
    priceFeel: "moderate",
    priceNote: "No cover — food/drinks; WA +1 849-505-7778",
    priceNoteLocalized: {
      es: "Sin cover — comida/tragos; WA +1 849-505-7778",
      fr: "Pas de cover — repas/boissons ; WA +1 849-505-7778",
    },
    attribution: "POP research · Hard Rock Puerto Plata Allison Sade flyer",
    researchNotes:
      "Editor flyer — Vie 27 Nov 8 PM; Allison Sade; NO COVER; Hard Rock Puerto Plata.",
    updatedAt: "2026-11-11T14:15:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-rubio-manon-2026-12-04",
    body: "RD$1,000 terrace típico with Rubio Acordeón + Manon from 8 PM — WhatsApp +1 829-521-9736 for stage-side tables only (door tickets day-of); not Toscana’s downtown grand opening the same Friday.",
    localized: {
      es: "Típico en terraza a RD$1,000 con Rubio Acordeón + Manon desde las 8 PM — WhatsApp +1 829-521-9736 solo para mesas cerca de tarima (boletos en puerta el día); no es la gran apertura de Toscana el mismo viernes en el centro.",
      fr: "Típico en terrasse à RD$1,000 avec Rubio Acordeón + Manon dès 20 h — WhatsApp +1 829-521-9736 pour tables près de la scène seulement (billets à la porte le jour J) ; pas la grande ouverture de Toscana le même vendredi en centre-ville.",
    },
    priceFeel: "moderate",
    priceNote: "RD$1,000 door · table WA +1 829-521-9736",
    priceNoteLocalized: {
      es: "RD$1,000 en puerta · mesa WA +1 829-521-9736",
      fr: "RD$1,000 à la porte · table WA +1 829-521-9736",
    },
    attribution: "POP research · Ocean World Terrace Rubio + Manon flyer",
    researchNotes:
      "Editor flyer + reservation Story — Vie 4 Dic 8 PM; RD$1000; Rubio Acordeón + Manon Tambora; WA 829-521-9736 tables.",
    updatedAt: "2026-11-11T14:00:00.000Z",
  },
  {
    eventId: "toscana-nightclub-gran-apertura-2026-12-04",
    body: "Dec 4 gran apertura at Toscana with Deury Luciano live + DJ Choco and a champagne toast — segundo nivel Siblings Food Park on Luis Ginebra; confirm doors on @toscana_nightclub, and don’t pin Ambar at No. 45 by mistake.",
    localized: {
      es: "Gran apertura el 4 dic en Toscana con Deury Luciano en vivo + DJ Choco y brindis de champán — segundo nivel Siblings Food Park en Luis Ginebra; confirma puertas en @toscana_nightclub, y no lo pines como Ambar en el No. 45.",
      fr: "Grande ouverture le 4 déc chez Toscana avec Deury Luciano live + DJ Choco et toast champagne — 2e niveau Siblings Food Park sur Luis Ginebra ; confirmez les portes sur @toscana_nightclub, et ne le placez pas comme Ambar au n° 45.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @toscana_nightclub · from 6:00 PM Dec 4",
    priceNoteLocalized: {
      es: "Cover por confirmar — @toscana_nightclub · desde 6:00 PM 4 dic",
      fr: "Cover à confirmer — @toscana_nightclub · dès 18 h le 4 déc",
    },
    attribution:
      "POP research · @toscana_nightclub Gran Apertura Deury Luciano × DJ Choco flyer",
    researchNotes:
      "Editor flyer bump -v2 — Vie 4 Dic 2026; Deury Luciano + DJ Choco; brindis champán; Plaza Siblings segundo nivel; Av Luis Ginebra.",
    updatedAt: "2026-11-11T15:00:00.000Z",
  },
  {
    eventId: "chameleon-mananitas-kreizy-k-2026-12-05",
    body: "Kreizy K Mañanitas at Chameleon in Sosúa Bay Center — late/after-hours energy; RSVP (829) 994-2304; not Twenty’s same-night preventa RD$600 mall bill.",
    localized: {
      es: "Mañanitas con Kreizy K en Chameleon en Sosúa Bay Center — energía late/after-hours; RSVP (829) 994-2304; no es el preventa RD$600 de Twenty la misma noche en el mall.",
      fr: "Mañanitas avec Kreizy K au Chameleon à Sosúa Bay Center — énergie late/after-hours ; RSVP (829) 994-2304 ; pas le preventa RD$600 de Twenty la même nuit au mall.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (829) 994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (829) 994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — RSVP (829) 994-2304 · @chameleonsportbar",
    },
    attribution: "POP research · @chameleonsportbar Mañanitas Kreizy K flyer",
    researchNotes:
      "Editor flyer + IG — Sáb 05 Dic; Kreizy K; Sosúa Bay Center Calle Alejo Martínez #1; 829-994-2304. Same Sat as twenty-disco-kreizy-k-2026-12-05.",
    updatedAt: "2026-11-14T00:20:00.000Z",
  },
  {
    eventId: "twenty-disco-kreizy-k-2026-12-05",
    body: "Kreizy K preventa RD$600 at Twenty in Playa Dorada Mall — reserve +1 849-281-7727; mall disco Saturday, not Chameleon’s same-night Mañanitas in Sosúa.",
    localized: {
      es: "Kreizy K preventa RD$600 en Twenty en Playa Dorada Mall — reserva +1 849-281-7727; sábado de disco del mall, no el Mañanitas de Chameleon la misma noche en Sosúa.",
      fr: "Kreizy K preventa RD$600 au Twenty dans Playa Dorada Mall — réservez +1 849-281-7727 ; samedi disco du mall, pas les Mañanitas de Chameleon la même nuit à Sosúa.",
    },
    priceFeel: "moderate",
    priceNote: "Preventa RD$600 — +1 849-281-7727 · @santana_events0",
    priceNoteLocalized: {
      es: "Preventa RD$600 — +1 849-281-7727 · @santana_events0",
      fr: "Preventa RD$600 — +1 849-281-7727 · @santana_events0",
    },
    attribution:
      "POP research · @santana_events0 Kreizy K flyer + caption · Twenty Disco",
    researchNotes:
      "Editor flyer + IG caption @santana_events0 — Sáb 5 Dic; Kreizy K; Twenty Disco Playa Dorada Mall; preventa RD$600; reservas 849-281-7727; Santana Events × Twenty; Red Bull / Brugal / Obra Leggend. Same Sat as chameleon-mananitas-kreizy-k-2026-12-05.",
    updatedAt: "2026-11-14T00:20:00.000Z",
  },
  {
    eventId: "isabela-food-fest-la-perversa-2026-12-18",
    body: "Free Friday plaza night with La Perversa at Villa Isabela — same free bill as Carlos El Gusto; tourism-sponsored door, not Ground Zero’s Omega club night the same Friday on the airport road.",
    localized: {
      es: "Noche gratis del viernes con La Perversa en la plaza de Villa Isabela — mismo cartel gratis que Carlos El Gusto; puerta patrocinada por turismo, no es la noche de club de Omega en Ground Zero el mismo viernes en la carretera del aeropuerto.",
      fr: "Soirée gratuite du vendredi avec La Perversa sur la place de Villa Isabela — même affiche gratuite que Carlos El Gusto ; porte sponsorisée tourisme, pas la soirée club d’Omega au Ground Zero le même vendredi sur la route de l’aéroport.",
    },
    priceFeel: "budget",
    priceNote: "Totally free — info +1 829-336-6802 · @isabelafoodfest",
    priceNoteLocalized: {
      es: "Totalmente gratis — info +1 829-336-6802 · @isabelafoodfest",
      fr: "Totalement gratuit — info +1 829-336-6802 · @isabelafoodfest",
    },
    attribution: "POP research · @isabelafoodfest La Perversa flyer",
    researchNotes:
      "Editor flyer + IG — Vie 18 Dic; La Perversa; Parque Municipal Villa Isabela; TOTALMENTE GRATIS; 829-336-6802. Same Friday as Carlos El Gusto.",
    updatedAt: "2026-11-13T19:00:00.000Z",
  },
  {
    eventId: "groundzero-omega-2026-12-18",
    body: "Omega El Fuerte Christmas kickoff at Ground Zero Km 18 — reserve +1 849-465-1313; airport-road disco, not Isabela Food Fest’s free Friday plaza night (La Perversa / Carlos El Gusto).",
    localized: {
      es: "Arranque navideño de Omega El Fuerte en Ground Zero Km 18 — reserva +1 849-465-1313; disco en la carretera del aeropuerto, no la noche gratis del viernes en Isabela Food Fest (La Perversa / Carlos El Gusto).",
      fr: "Lancement de Noël d’Omega El Fuerte au Ground Zero Km 18 — réservez +1 849-465-1313 ; disco route aéroport, pas la soirée gratuite du vendredi à Isabela Food Fest (La Perversa / Carlos El Gusto).",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reservas +1 849-465-1313 · @groundzero_disco",
    priceNoteLocalized: {
      es: "Cover por confirmar — reservas +1 849-465-1313 · @groundzero_disco",
      fr: "Cover à confirmer — réservations +1 849-465-1313 · @groundzero_disco",
    },
    attribution: "POP research · @groundzero_disco Omega Dec 18 flyer",
    researchNotes:
      "Editor flyer + IG — Fri 18 Dic 2026 (IG said Jueves; calendar Friday); Omega; Km 18; 849-465-1313.",
    updatedAt: "2026-11-11T13:00:00.000Z",
  },
  {
    eventId: "voyvoy-sunday-open-mic",
    seriesKey: "voyvoy-cabarete:weekly:0",
    body: "Sunday 5–8 PM open mic with Lester Grant on Cabarete Beach — all musicians welcome; not Karaoke Monday at the same bayfront bar.",
    localized: {
      es: "Open mic dominical 5–8 PM con Lester Grant en Cabarete Beach — todos los músicos bienvenidos; no es Karaoke Monday en el mismo bar frente a la bahía.",
      fr: "Open mic du dimanche 17 h–20 h avec Lester Grant sur Cabarete Beach — tous les musiciens bienvenus ; pas le Karaoke Monday au même bar face à la baie.",
    },
    priceFeel: "budget",
    priceNote: "No cover on flyer — dinner/drinks · @voyvoybar / +1 809-571-0805",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — cena/tragos · @voyvoybar / +1 809-571-0805",
      fr: "Pas de cover sur le flyer — dîner/boissons · @voyvoybar / +1 809-571-0805",
    },
    attribution: "POP research · VOYVOY Open Mic Lester Grant flyer",
    researchNotes:
      "Editor flyer bump -v3 — Open Mic at Voyvoy; Hosted by Lester Grant; every Sunday 5–8 PM; Cabarete Beach sunset silhouette hero.",
    updatedAt: "2026-11-11T15:10:00.000Z",
  },
  {
    eventId: "pedro-santana-sus-dias-contados-2026-11-24",
    body: "Free 6:30 PM puesta en circulación for Pedro Santana’s Sus días contados at Salón Osvaldo Brugal — Omar Messón presents; call +1 809-586-6240 / @screnovacion for seats, and don’t treat Duarte #41 like a Malecón night stop.",
    localized: {
      es: "Puesta en circulación gratis a las 6:30 PM de Sus días contados de Pedro Santana en el Salón Osvaldo Brugal — presenta Omar Messón; llama al +1 809-586-6240 / @screnovacion por asientos, y no trates Duarte #41 como una parada nocturna del Malecón.",
      fr: "Lancement gratuit à 18 h 30 de Sus días contados de Pedro Santana au Salón Osvaldo Brugal — présenté par Omar Messón ; appelez +1 809-586-6240 / @screnovacion pour les places, et ne traitez pas Duarte #41 comme une halte nocturne du Malecón.",
    },
    priceFeel: "budget",
    priceNote: "Free entry typical — confirm +1 809-586-6240 · @screnovacion",
    priceNoteLocalized: {
      es: "Entrada libre típica — confirma +1 809-586-6240 · @screnovacion",
      fr: "Entrée libre typique — confirmez +1 809-586-6240 · @screnovacion",
    },
    attribution: "POP research · @screnovacion Sus días contados flyer",
    researchNotes:
      "Editor flyer + IG — Martes 24 Nov 2026 6:30 PM; Pedro Santana; Omar Messón; Salón Dr. Osvaldo Brugal; Sociedad Cultural Renovación; free typical.",
    updatedAt: "2026-11-11T16:30:00.000Z",
  },
  {
    eventId: "4to-dia-rancho-catalina-2026-11-15",
    body: "Sunday 2:30 PM no-cover live with 4to Día at Rancho La Catalina in El Cupey — ranch lunch energy after Alex René’s prior Sunday; call +1 809-781-3737 if you want a table for the set.",
    localized: {
      es: "Domingo 2:30 PM sin cover con 4to Día en Rancho La Catalina en El Cupey — energía de almuerzo de rancho después del domingo de Alex René; llama al +1 809-781-3737 si quieres mesa para el set.",
      fr: "Dimanche 14 h 30 sans cover avec 4to Día au Rancho La Catalina à El Cupey — énergie déjeuner ranch après le dimanche d’Alex René ; appelez +1 809-781-3737 si vous voulez une table pour le set.",
    },
    priceFeel: "free",
    priceNote: "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — vous payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · 4to Día flyer",
    researchNotes:
      "Editor flyer + IG @rancholacatalina — NOV. 15 Música en Vivo 4TO DÍA 2:30PM | NO COVER; Rancho La Catalina Restaurant.",
    updatedAt: "2026-11-11T17:00:00.000Z",
  },
  {
    eventId: "la-lola-dancing-weekend-2026-11-13",
    body: "Three Malecón patio nights at La Lola — Zelman Fri 13, Tanque Sat 14, One D Sun 15; RSVP +1 849-517-5705. Separate from the earlier Weekend Vibes 6–9 Nov block if you already sent that card.",
    localized: {
      es: "Tres noches de patio en La Lola en el Malecón — Zelman vie 13, Tanque sáb 14, One D dom 15; RSVP +1 849-517-5705. Sepáralo del bloque Weekend Vibes del 6–9 nov si ya mandaste esa tarjeta.",
      fr: "Trois soirées patio à La Lola sur le Malecón — Zelman ven. 13, Tanque sam. 14, One D dim. 15 ; RSVP +1 849-517-5705. Séparez-le du bloc Weekend Vibes du 6–9 nov si vous avez déjà envoyé cette carte.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not on flyer — RSVP +1 849-517-5705 · @lalolabeachclub",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — RSVP +1 849-517-5705 · @lalolabeachclub",
      fr: "Cover absent de l’affiche — RSVP +1 849-517-5705 · @lalolabeachclub",
    },
    attribution: "POP research · @lalolabeachclub Dancing Weekend flyer",
    researchNotes:
      "Editor flyer + IG — DANCING WEEKEND; JUEVES BAILABLES DJ ZELMAN; VIE 13 DJ ZELMAN; SAB 14 DJ TANQUE; DOM 15 DJ ONE D; RSVP 849-517-5705; dated Fri–Sun 13–15 Nov 2026.",
    updatedAt: "2026-11-11T17:30:00.000Z",
  },
  {
    eventId: "evolution-papy-crish-2026-11-14",
    body: "Saturday San Marcos club night with Papy Crish at Evolution — same pin as Antigua Villana / old La Villana on Calle Principal; free until 11 PM, no menores, and not La Lola’s Malecón Dancing Weekend the same night.",
    localized: {
      es: "Noche de club sábado en San Marcos con Papy Crish en Evolution — el mismo pin de Antigua Villana / ex La Villana en Calle Principal; gratis hasta las 11 PM, no menores, y no el Dancing Weekend de La Lola en el Malecón la misma noche.",
      fr: "Soirée club samedi à San Marcos avec Papy Crish à Evolution — même pin qu’Antigua Villana / ancienne La Villana sur Calle Principal ; gratuit jusqu’à 23 h, pas de mineurs, et pas le Dancing Weekend de La Lola sur le Malecón la même nuit.",
    },
    priceFeel: "free",
    priceNote: "Free until 11 PM — cover after TBA · +1 849-253-5178 / @evolution_disco_club146",
    priceNoteLocalized: {
      es: "Gratis hasta las 11 PM — cover después TBA · +1 849-253-5178 / @evolution_disco_club146",
      fr: "Gratuit jusqu’à 23 h — cover après TBA · +1 849-253-5178 / @evolution_disco_club146",
    },
    attribution: "POP research · @evolution_disco_club146 Papy Crish flyer",
    researchNotes:
      "Editor flyer + IG — Sábado 14 Nov; Papy Crish / DJ Maicol / DJ Yordy; Antigua Villana San Marcos; entradas gratis hasta 11 PM; door NO MENORES → ageHint 18-plus; Maps pin Villanas Q7VH+2W9.",
    updatedAt: "2026-11-11T17:45:00.000Z",
  },
  {
    eventId: "tyson-band-aura-2026-11-12",
    body: "Thursday 8 PM Tyson Band at Aura on Calle Principal — tables via +1 829-787-0140; this week’s beach-club live, not Allison Sade’s prior Thursday and not Alice in Wonderland on Saturday.",
    localized: {
      es: "Jueves 8 PM Tyson Band en Aura en Calle Principal — mesas vía +1 829-787-0140; el live de beach club de esta semana, no el jueves previo de Allison Sade ni Alice in Wonderland el sábado.",
      fr: "Jeudi 20 h Tyson Band à Aura sur Calle Principal — tables via +1 829-787-0140 ; le live beach club de cette semaine, pas le jeudi Allison Sade précédent ni Alice in Wonderland le samedi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — +1 829-787-0140 / @auracabarete",
    priceNoteLocalized: {
      es: "Cover por confirmar — +1 829-787-0140 / @auracabarete",
      fr: "Cover à confirmer — +1 829-787-0140 / @auracabarete",
    },
    attribution: "POP research · @auracabarete Tyson Band flyer",
    researchNotes:
      "Editor flyer — aura BEACH CLUB; TYSON BAND; Jueves 12 · 8:00 PM; Thu 12 Nov 2026; Cabarete Thursday live pattern.",
    updatedAt: "2026-11-11T18:00:00.000Z",
  },
  {
    eventId: "bachata-colmado-cabarete-2026-11-27",
    body: "Friday 6–10 PM bachata and dominó at Mini Market Vásquez on Callejón de la Loma (frente al Dream Project) — same colmado pin as the Sunday 1 Nov night, no POP venue page; confirm on @fraimy.nadine before you treat it like a club.",
    localized: {
      es: "Viernes 6–10 PM de bachata y dominó en Mini Market Vásquez en Callejón de la Loma (frente al Dream Project) — el mismo pin del colmado que el domingo 1 nov, sin página de venue POP; confirma en @fraimy.nadine antes de tratarlo como club.",
      fr: "Vendredi 18 h–22 h bachata et dominó au Mini Market Vásquez sur Callejón de la Loma (face au Dream Project) — même pin colmado que le dimanche 1er nov., pas de page venue POP ; confirmez sur @fraimy.nadine avant d’y aller comme un club.",
    },
    priceFeel: "budget",
    priceNote: "Colmado hang — cover not printed · confirm @fraimy.nadine",
    priceNoteLocalized: {
      es: "Hang de colmado — cover no impreso · confirma @fraimy.nadine",
      fr: "Hang colmado — cover non imprimé · confirmez @fraimy.nadine",
    },
    attribution: "POP research · Bachata Escape × Flow Dance colmado flyer",
    researchNotes:
      "Editor flyer — Vie 27 Nov 6–10 PM Bachata Colmado Cabarete; Mini Market Vasquez; Callejón de la Loma frente al Dream Project; Bachata Escape × Flow Dance. No venueSlug (same as Nov 1).",
    updatedAt: "2026-11-11T18:15:00.000Z",
  },
  {
    eventId: "pregame-roof-domino-sessions-weekly",
    seriesKey: "pregame-roof-puerto-plata:weekly:3",
    body: "Wednesday Domino Sessions on Pregame Roof’s third level at Luis Ginebra #45 — DJ set 6 PM–midnight, 2x1 Cuba Libre until 8 PM; RSVP (809) 781-8677, and don’t confuse it with Ámbar Bandoleras downstairs on Fridays.",
    localized: {
      es: "Miércoles Domino Sessions en el tercer nivel de Pregame Roof en Luis Ginebra #45 — DJ set 6 PM–medianoche, 2x1 Cuba Libre hasta las 8 PM; RSVP (809) 781-8677, y no lo confundas con Bandoleras de Ámbar abajo los viernes.",
      fr: "Mercredi Domino Sessions au troisième niveau de Pregame Roof sur Luis Ginebra #45 — DJ set 18 h–minuit, 2x1 Cuba Libre jusqu’à 20 h ; RSVP (809) 781-8677, et ne confondez pas avec Bandoleras d’Ámbar en bas le vendredi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — 2x1 Cuba Libre 6–8 PM · (809) 781-8677 / @pregameroof",
    priceNoteLocalized: {
      es: "Cover por confirmar — 2x1 Cuba Libre 6–8 PM · (809) 781-8677 / @pregameroof",
      fr: "Cover à confirmer — 2x1 Cuba Libre 18 h–20 h · (809) 781-8677 / @pregameroof",
    },
    attribution: "POP research · @pregameroof Domino Sessions flyer",
    researchNotes:
      "Editor flyer — DOMINO SESSIONS; MIERCOLES 6 PM–12 PM (read as midnight); 2X1 CUBA LIBRE 6–8 PM; Luis Ginebra No.45 3er nivel; DJ set on the rooftop; weekly recurrenceDay 3.",
    updatedAt: "2026-11-11T18:30:00.000Z",
  },
  {
    eventId: "ojo-noche-latina-back-to-bachata-2026-11-12",
    body: "Thursday 9 PM–2 AM Ninafrika Noche Latina at Ojo with Back to Bachata from DC and Academia de Bachata live — special guest Latin Thursday on Cabarete Bay; confirm cover with +1 849-854-9692 / +1 829-745-8811 before you treat it like the plain weekly template.",
    localized: {
      es: "Jueves 9 PM–2 AM Noche Latina de Ninafrika en Ojo con Back to Bachata desde DC y Academia de Bachata en vivo — Latin Thursday especial en Bahía de Cabarete; confirma cover con +1 849-854-9692 / +1 829-745-8811 antes de tratarlo como la plantilla semanal sola.",
      fr: "Jeudi 21 h–2 h Noche Latina Ninafrika à Ojo avec Back to Bachata de DC et Academia de Bachata en live — Latin Thursday spécial sur la baie de Cabarete ; confirmez le cover au +1 849-854-9692 / +1 829-745-8811 avant de le traiter comme le modèle hebdo seul.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — Ninafrika +1 849-854-9692 · Ojo +1 829-745-8811",
    priceNoteLocalized: {
      es: "Cover por confirmar — Ninafrika +1 849-854-9692 · Ojo +1 829-745-8811",
      fr: "Cover à confirmer — Ninafrika +1 849-854-9692 · Ojo +1 829-745-8811",
    },
    attribution: "POP research · @ninafrikadance Noche Latina / Back to Bachata flyer",
    researchNotes:
      "Editor flyer + IG captions — Thu 12 Nov 2026 9 PM–2 AM; Ojo Club Cabarete; Back to Bachata DC; Academia de Bachata LIVE; Ninafrika Dance School presents; salsa/bachata/merengue; not weekly ojo-latin-night-thursday alone.",
    updatedAt: "2026-11-11T19:00:00.000Z",
  },
  {
    eventId: "twenty-disco-friday-lirol-j-2026-11-13",
    body: "Friday no-cover Lirol J live at Twenty in Playa Dorada Mall — pin the mall disco, not Latin Disco Club’s same-night Pijama Party, and not Twenty’s Saturday Adrian Tineo × Darwin Estrella bill.",
    localized: {
      es: "Viernes sin cover con Lirol J en vivo en Twenty en Playa Dorada Mall — clava el disco del mall, no el Pijama Party de Latin Disco Club la misma noche, ni el cartel del sábado de Adrian Tineo × Darwin Estrella en Twenty.",
      fr: "Vendredi sans cover avec Lirol J en live au Twenty dans Playa Dorada Mall — épinglez le disco du mall, pas le Pijama Party de Latin Disco Club la même nuit, ni le cartel samedi Adrian Tineo × Darwin Estrella au Twenty.",
    },
    priceFeel: "free",
    priceNote: "No cover on flyer — pay drinks · @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — pagas tragos · @twenty_disco_lounge",
      fr: "Pas de cover sur l’affiche — payez les boissons · @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Lirol J Friday Night flyer",
    researchNotes:
      "Editor flyer + IG — Vie 13 Nov; LIVE PERFORMANCE LIROL J; NO COVER; Playa Dorada Mall; Friday Night series with live act.",
    updatedAt: "2026-11-11T18:45:00.000Z",
  },
  {
    eventId: "fortaleza-san-felipe-conversatorio-25-noviembre-2026-11-30",
    body: "Free Instagram Live at 5:30 PM with Dra. Patria Mirabal González for Un 25 de noviembre — watch on @museosanfelipe; this is not an in-person fortress visit that night.",
    localized: {
      es: "Instagram Live gratis a las 5:30 PM con la Dra. Patria Mirabal González por Un 25 de noviembre — mira en @museosanfelipe; no es una visita presencial a la fortaleza esa noche.",
      fr: "Instagram Live gratuit à 17 h 30 avec Dra. Patria Mirabal González pour Un 25 de noviembre — regardez sur @museosanfelipe ; ce n’est pas une visite sur place à la forteresse ce soir-là.",
    },
    priceFeel: "free",
    priceNote: "Free Instagram Live · @museosanfelipe · Mon 30 Nov 5:30 PM",
    priceNoteLocalized: {
      es: "Instagram Live gratis · @museosanfelipe · lun 30 nov 5:30 PM",
      fr: "Instagram Live gratuit · @museosanfelipe · lun. 30 nov. 17 h 30",
    },
    attribution:
      "POP research · @museosanfelipe Un 25 de noviembre conversatorio flyer + caption",
    researchNotes:
      "Editor flyer + IG caption — Lun 30 Nov 2026 5:30 PM; Conversatorio virtual Un 25 de noviembre; Dra. Patria Mirabal González; nieta de Doña Patria Mirabal; Día Internacional Eliminación Violencia contra la Mujer; transmisión @museosanfelipe; Ministerio de Cultura + Dirección General de Museos + Museo Fortaleza San Felipe. format digital; isFree; venueSlug fortaleza-san-felipe.",
    updatedAt: "2026-11-28T22:50:00.000Z",
  },
  {
    eventId: "fortaleza-san-felipe-encendido-luces-azules-2026-11-13",
    body: "Friday 5:30 PM free blue-lights lighting on the San Felipe fortress for World Diabetes Day with ENDONORTE — pin La Puntilla for the commemorative wash, not the daytime museum circuit alone and not Ocean World’s Christmas lights encendido.",
    localized: {
      es: "Viernes 5:30 PM encendido gratis de luces azules en la Fortaleza San Felipe por el Día Mundial de la Diabetes con ENDONORTE — clava La Puntilla para el lavado conmemorativo, no solo el circuito diurno del museo ni el encendido navideño de Ocean World.",
      fr: "Vendredi 17 h 30 allumage gratuit de lumières bleues sur la Fortaleza San Felipe pour la Journée mondiale du diabète avec ENDONORTE — épinglez La Puntilla pour le wash commémoratif, pas seulement le circuit diurne du musée ni l’allumage de Noël d’Ocean World.",
    },
    priceFeel: "free",
    priceNote: "Free public invitation · @museosanfelipe",
    priceNoteLocalized: {
      es: "Invitación pública gratis · @museosanfelipe",
      fr: "Invitation publique gratuite · @museosanfelipe",
    },
    attribution: "POP research · @museosanfelipe Encendido de Luces Azules flyer",
    researchNotes:
      "Editor flyer + IG caption — Vie 13 Nov 2026 5:30 PM; Museo Fortaleza San Felipe + ENDONORTE; World Diabetes Day; Dirección General de Museos / Ministerio de Cultura logos; free public commemorative lighting.",
    updatedAt: "2026-11-11T19:15:00.000Z",
  },
  {
    eventId: "spotland-fit-fusion-night-volumen-2-2026-11-18",
    body: "Wednesday 7 PM Coolgym Fit Fusion at Spot Land — aerobics, functional, Zumba, and yoga for RD$700 pre-sale / RD$800 door with snacks and hydration; bring a towel or mat and pay ahead for limited spots — not Laser Tag hours alone.",
    localized: {
      es: "Miércoles 7 PM Fit Fusion de Coolgym en Spot Land — aeróbicos, funcional, Zumba y yoga por RD$700 preventa / RD$800 puerta con refrigerios e hidratación; lleva toalla o mat y paga antes por cupos limitados — no es solo el horario de Laser Tag.",
      fr: "Mercredi 19 h Fit Fusion Coolgym à Spot Land — aérobic, fonctionnel, Zumba et yoga pour RD$700 prévente / RD$800 porte avec collations et hydratation ; apportez serviette ou tapis et payez avant pour les places limitées — pas seulement les horaires Laser Tag.",
    },
    priceFeel: "moderate",
    priceNote: "RD$700 pre-sale · RD$800 door · includes snacks & hydration",
    priceNoteLocalized: {
      es: "RD$700 preventa · RD$800 puerta · incluye refrigerios e hidratación",
      fr: "RD$700 prévente · RD$800 porte · inclut collations et hydratation",
    },
    attribution: "POP research · Spot Land / Coolgym Fit Fusion Night Vol. 2 flyer",
    researchNotes:
      "REMOVED from mix — editor 2026-11-18. Was: Mié 18 Nov 2026 7 PM; Spot Land; Coolgym Fit Fusion Vol. 2; RD$700/800. Id in REMOVED_SEED_EVENT_IDS → /venue/spotland-puerto-plata.",
    updatedAt: "2026-11-18T19:30:00.000Z",
  },
  {
    eventId: "meclao-reggaeton-rooftop-mr-alfredo-2026-11-13",
    body: "Friday reggaetón rooftop on Luis Ginebra with Mr Alfredo — reserve 829-374-7028 before you treat doors as walk-in, and don’t mix it with Ambar Bandoleras one block over or Chameleon’s low-light Sosúa bill the same night.",
    localized: {
      es: "Viernes de reggaetón en el rooftop de Luis Ginebra con Mr Alfredo — reserva 829-374-7028 antes de asumir walk-in, y no lo mezcles con Bandoleras de Ambar a una cuadra ni el perreo a poca luz de Chameleon en Sosúa la misma noche.",
      fr: "Vendredi reggaetón sur le rooftop Luis Ginebra avec Mr Alfredo — réservez 829-374-7028 avant d’assumer le walk-in, et ne confondez pas avec Bandoleras d’Ambar une rue plus loin ni le perreo low-light de Chameleon à Sosúa la même nuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reserve 829-374-7028 / @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva 829-374-7028 / @meclaorooftop",
      fr: "Cover à confirmer — réservez 829-374-7028 / @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop Reggaeton Rooftop / Mr Alfredo flyer",
    researchNotes:
      "Editor flyer — 13 VIE NOV; REGGAETON ROOFTOP; MR ALFREDO; MECLAO Rooftop Lounge. No start time or cover on art. Same Friday as Ambar Bandoleras, Twenty Lirol J, Chameleon Perreo a Poca Luz.",
    updatedAt: "2026-11-12T20:00:00.000Z",
  },
  {
    eventId: "chameleon-perreo-poca-luz-h23-deeway-2026-11-13",
    body: "Friday low-light perreo at Sosúa Bay Center with DJ H23 × Deeway — RSVP +1 829-994-2304 before you Uber, and don’t confuse it with Mecla'o’s Mr Alfredo rooftop the same night in Puerto Plata.",
    localized: {
      es: "Viernes de perreo a poca luz en Sosúa Bay Center con DJ H23 × Deeway — RSVP +1 829-994-2304 antes del Uber, y no lo confundas con el rooftop de Mr Alfredo en Mecla'o la misma noche en Puerto Plata.",
      fr: "Vendredi perreo low-light au Sosúa Bay Center avec DJ H23 × Deeway — RSVP +1 829-994-2304 avant l’Uber, et ne le confondez pas avec le rooftop Mr Alfredo chez Mecla'o la même nuit à Puerto Plata.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP +1 829-994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP +1 829-994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — RSVP +1 829-994-2304 · @chameleonsportbar",
    },
    attribution: "POP research · @chameleonsportbar Perreo a Poca Luz flyer + caption",
    researchNotes:
      "Editor flyer + IG caption @chameleonsportbar — Vie 13 Nov 2026; PERREO A POCA LUZ; LIVE PERFORMANCE DJ H23 X DEEWAY; Sosúa Bay Center Calle Alejo Martínez #1 El Batey; RSVP (829) 994-2304; Pekke Redes. No start time or cover on art.",
    updatedAt: "2026-11-12T19:45:00.000Z",
  },
  {
    eventId: "los-guaos-gran-cabalgata-natural-2026-11-15",
    body: "Sunday cabalgata day in Los Guaos, Veragua — from 2 PM with DJ Monarka (El Therian), Team Pisacascaras hosts, and a 5 PM bachata contest with prizes; pin the countryside field inland from Cabarete, not Rancho La Catalina’s 4to Día set the same afternoon in El Cupey.",
    localized: {
      es: "Domingo de cabalgata en Los Guaos, Veragua — desde las 2 PM con DJ Monarka (El Therian), anfitriones Team Pisacascaras, y concurso de bachata a las 5 PM con premios; clava el pastizal tierra adentro desde Cabarete, no el set de 4to Día en Rancho La Catalina el mismo domingo en El Cupey.",
      fr: "Dimanche de cabalgata à Los Guaos, Veragua — dès 14 h avec DJ Monarka (El Therian), hôtes Team Pisacascaras, et concours de bachata à 17 h avec prix ; épinglez le pâturage à l’intérieur depuis Cabarete, pas le set 4to Día à Rancho La Catalina le même dimanche à El Cupey.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — confirm with hosts (Pisacascaras / Ovidio)",
    priceNoteLocalized: {
      es: "Cover por confirmar — confirma con anfitriones (Pisacascaras / Ovidio)",
      fr: "Cover à confirmer — confirmez avec les hôtes (Pisacascaras / Ovidio)",
    },
    attribution:
      "POP research · Los Guaos Gran Cabalgata Natural / DJ Monarka flyers (editor-provided)",
    researchNotes:
      "Editor flyers — Dom 15 Nov; desde las 2 de la tarde; concurso de bachata a las 5; DJ Monarka El Therian; invitan Los Pisacascaras, Los Therians y Ovidio; Gran Cabalgata Natural; patrocinadores Veragua ranchos; Pekke Redes. Field place shot POP-supplied for new venue los-guaos-veragua. Same Sunday as 4to Día at Rancho Catalina.",
    updatedAt: "2026-11-12T21:00:00.000Z",
  },
  {
    eventId: "037-bar-karaoke-2026-11-13",
    body: "Friday karaoke from 7 PM at 037 Bar Restaurante on Malecón Gregorio Luperón #34 A — neon seafood bar nights here, not Victrola 037 Arte Café on the same avenue, and not Mecla'o’s Mr Alfredo rooftop or Chameleon’s Sosúa perreo the same Friday.",
    localized: {
      es: "Viernes de karaoke desde las 7 PM en 037 Bar Restaurante en el Malecón Gregorio Luperón #34 A — noches de bar de mariscos con neón aquí, no Victrola 037 Arte Café en la misma avenida, ni el rooftop de Mr Alfredo en Mecla'o ni el perreo de Chameleon en Sosúa el mismo viernes.",
      fr: "Vendredi karaoke dès 19 h au 037 Bar Restaurante sur le Malecón Gregorio Luperón #34 A — soirées bar fruits de mer néon ici, pas Victrola 037 Arte Café sur la même avenue, ni le rooftop Mr Alfredo chez Mecla'o ni le perreo de Chameleon à Sosúa le même vendredi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @037barrestaurant · WhatsApp +1 849-785-1822",
    priceNoteLocalized: {
      es: "Cover por confirmar — @037barrestaurant · WhatsApp +1 849-785-1822",
      fr: "Cover à confirmer — @037barrestaurant · WhatsApp +1 849-785-1822",
    },
    attribution:
      "POP research · @037barrestaurant Noche de Karaoke flyer (editor-provided)",
    researchNotes:
      "Editor flyer + IG @037barrestaurant — Vie 13 Nov from 7 PM; Noche de Karaoke; Av. Gral. Gregorio Luperón #34 A; not Victrola 037. Same Friday as Meclao Mr Alfredo, Chameleon Perreo, Ambar Bandoleras, Twenty Lirol J.",
    updatedAt: "2026-11-12T21:30:00.000Z",
  },
  {
    eventId: "el-parq-karaoke-kids",
    body: "2nd & 4th Thursday kids karaoke at Encuentro Food Park / El Parq 5–7 PM with Francesca — family mic hour before Shaka’s adult Thursday karaoke from 7:30 PM; bring cash for the stalls, and skip 1st/3rd Thursdays unless the park posts otherwise.",
    localized: {
      es: "Karaoke kids del 2.º y 4.º jueves en Encuentro Food Park / El Parq 5–7 PM con Francesca — hora familiar de micrófono antes del karaoke adulto de Shaka desde las 7:30 PM; lleva efectivo para los puestos, y salta 1.º/3.º jueves salvo que el park diga otra cosa.",
      fr: "Karaoke kids des 2e et 4e jeudis à Encuentro Food Park / El Parq 17 h–19 h avec Francesca — heure famille au micro avant le karaoke adulte de Shaka dès 19 h 30 ; prenez du cash pour les stands, et sautez 1er/3e jeudis sauf avis du park.",
    },
    priceFeel: "budget",
    priceNote: "Cover TBA — food-park stall spend",
    priceNoteLocalized: {
      es: "Cover por confirmar — gasto de puestos del food park",
      fr: "Cover à confirmer — dépenses des stands du food park",
    },
    attribution: "POP research · El Parq Big Day Karaoke Kids flyer",
    researchNotes:
      "Moved from dated fallback seeds to recurring weekly Thu (no month-week recurrence type). Flyer: 2nd & 4th Thursday 5–7 PM; Hosted by Francesca. Distinct from el-parq-karaoke-thursday 7:30–9:30 PM. Title/copy keep 2nd & 4th cadence.",
    updatedAt: "2026-11-26T17:00:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-graduation-bash-2026-11-20",
    body: "UTESA graduation Friday on the Cofresí terrace — RD$200 with Melving Swing headlining from 8 PM; reserve a decorated graduate table on WhatsApp +1 829-521-9736, and don’t mix it with the dolphin-park ticket line or Rubio + Manon on 4 Dec.",
    localized: {
      es: "Viernes de graduación UTESA en la terraza de Cofresí — RD$200 con Melving Swing de headliner desde las 8 PM; reserva mesa decorada estilo graduados por WhatsApp +1 829-521-9736, y no lo mezcles con la fila de delfines ni Rubio + Manon el 4 dic.",
      fr: "Vendredi graduation UTESA sur la terrasse de Cofresí — RD$200 avec Melving Swing en tête d’affiche dès 20 h ; réservez une table décorée style diplômés via WhatsApp +1 829-521-9736, et ne confondez pas avec la file des dauphins ni Rubio + Manon le 4 déc.",
    },
    priceFeel: "budget",
    priceNote: "RD$200 · tables WhatsApp +1 829-521-9736",
    priceNoteLocalized: {
      es: "RD$200 · mesas WhatsApp +1 829-521-9736",
      fr: "RD$200 · tables WhatsApp +1 829-521-9736",
    },
    attribution:
      "POP research · @oceanworldterrace Graduation Bash + Melving Swing flyer",
    researchNotes:
      "Editor flyers + IG @oceanworldterrace — Vie 20 Nov; Graduation Bash UTESA + Melving Swing El Swing Diferente desde 8 PM; RD$200; mesas 829-521-9736; info 809-291-2400. Cover hero -v2 Melvin flyer; gallery keeps graduation art.",
    updatedAt: "2026-11-17T18:00:00.000Z",
  },
  {
    eventId: "el-liquito-deeway-2026-11-15",
    body: "Sunday Deeway live at El Liquito on Callejón de la Loma Calle 7 — reserve on +1 829-268-9174 before you treat it as a walk-up free night; no POP venue page, and don’t mix it with Chameleon’s Fri 13 Deeway set.",
    localized: {
      es: "Domingo Deeway en vivo en El Liquito, Callejón de la Loma Calle 7 — reserva al +1 829-268-9174 antes de tratarlo como noche gratis walk-up; sin página de venue POP, y no lo mezcles con el set Deeway del vie 13 en Chameleon.",
      fr: "Dimanche Deeway en vivo chez El Liquito, Callejón de la Loma Calle 7 — réservez au +1 829-268-9174 avant d’y aller en walk-in gratuit ; pas de page venue POP, et ne confondez pas avec le set Deeway du ven. 13 à Chameleon.",
    },
    priceFeel: "moderate",
    priceNote: "Cover/set TBA — reservas +1 829-268-9174",
    priceNoteLocalized: {
      es: "Cover/hora por confirmar — reservas +1 829-268-9174",
      fr: "Cover/heure à confirmer — réservations +1 829-268-9174",
    },
    attribution: "POP research · El Liquito × Deeway flyer",
    researchNotes:
      "Editor flyer — EL LIQUITO BAR AND DRINK PRESENTA DEEWAY EN VIVO; Domingo 15 de noviembre; Cabarete Callejón de la Loma Calle 7; reservas 829-268-9174. No venueSlug per editor (venue in copy only).",
    updatedAt: "2026-11-12T23:30:00.000Z",
  },
  {
    eventId: "dominican-surf-festival-2026-12-10",
    body: "Four-day Encuentro surf + culture fest (10–13 Dec) with junior-through-Gran Kahuna heats plus bachata, dominó, and live music — register on @dominicansurffestival; not CAC Games Surf, not Masters Surf Reunion, and not CSC juniors on 27–28 Dec.",
    localized: {
      es: "Fest de surf y cultura de cuatro días en Encuentro (10–13 dic) con heats de juniors a Gran Kahuna más bachata, dominó y música en vivo — inscríbete en @dominicansurffestival; no es Surf CAC, ni Masters Surf Reunion, ni los juniors CSC del 27–28 dic.",
      fr: "Fest surf + culture de quatre jours à Encuentro (10–13 déc.) avec heats juniors jusqu’à Gran Kahuna plus bachata, dominó et musique live — inscrivez-vous sur @dominicansurffestival ; pas le surf CAC, ni Masters Surf Reunion, ni les juniors CSC des 27–28 déc.",
    },
    priceFeel: "varies",
    priceNote: "Register / heats via @dominicansurffestival",
    priceNoteLocalized: {
      es: "Inscripción / heats vía @dominicansurffestival",
      fr: "Inscription / heats via @dominicansurffestival",
    },
    attribution:
      "POP research · @dominicansurffestival Dec 2026 post · Hard Rock logo art",
    researchNotes:
      "Editor IG @dominicansurffestival — 10–13 dic 2026 Playa Encuentro; categories White Water Push In, Juniors 8–19, Open, Longboard, SUP, Gran Kahuna 50+, Padre e Hijo; bachata/dominó/volleyball/live music; 30+ boards awarded historically; Hard Rock Cafe Puerto Plata sponsor. venueSlug playa-encuentro.",
    updatedAt: "2026-11-12T23:15:00.000Z",
  },
  {
    eventId: "aguinaldo-5k-navideno-2026-12-19",
    body: "Christmas-dress evening 5K at the Malecón letters with Edwin Exercise and Manuel Fitness — RD$600, meet the Letrero at 6 PM, DJ Soky confirmed on the live truck; register on @__iamanuel, not Silent Run headphones and not Cabarete’s morning race.",
    localized: {
      es: "5K de tarde con vestimenta navideña en las letras del Malecón con Edwin Exercise y Manuel Fitness — RD$600, encuentro en el Letrero a las 6 PM, DJ Soky confirmado en el camión; inscríbete en @__iamanuel, no es Silent Run con audífonos ni la carrera matutina de Cabarete.",
      fr: "5K du soir en tenue de Noël aux lettres du Malecón avec Edwin Exercise et Manuel Fitness — RD$600, RDV au Letrero à 18 h, DJ Soky confirmé sur le camion ; inscription sur @__iamanuel, pas Silent Run casque et pas la course du matin à Cabarete.",
    },
    priceFeel: "budget",
    priceNote: "RD$600 p/p · register @__iamanuel link in bio",
    priceNoteLocalized: {
      es: "RD$600 p/p · inscripción @__iamanuel link in bio",
      fr: "RD$600 p/p · inscription @__iamanuel link in bio",
    },
    attribution:
      "POP research · @__iamanuel Aguinaldo 5K Navideño flyer · DJ Soky Confirmado gallery",
    researchNotes:
      "Editor flyer + IG @__iamanuel — Sáb 19 dic 2026 6 PM; Letrero Malecón; RD$600; Edwin Exercise × Manuel Fitness; DJ truck, medical, hydration, after party; dress NAVIDEÑO. venueSlug letrero-puerto-plata. 2026-12-15: DJ Soky Confirmado poster as gallery secondary (aguinaldo-5k-navideno-2026-12-19-dj-soky.jpg); hero stays -v2; lineup + photoTags djsoky.",
    updatedAt: "2026-12-15T14:30:00.000Z",
  },
  {
    eventId: "waterworks-sosua-daily",
    seriesKey: "waterworks-sosua:weekly",
    body: "Casa Linda aqua-park splash for little kids — closed Mondays; pin Carretera El Choco, not Ocean World’s dolphin ticket line in Cofresí.",
    localized: {
      es: "Splash de aqua park en Casa Linda para niños pequeños — cerrado lunes; clava Carretera El Choco, no la fila de delfines de Ocean World en Cofresí.",
      fr: "Splash aqua park Casa Linda pour petits enfants — fermé le lundi ; épinglez Carretera El Choco, pas la file dauphins d’Ocean World à Cofresí.",
    },
    priceFeel: "budget",
    priceNote:
      "About RD$250 adults / RD$150 kids — confirm WhatsApp +1 849-865-7494",
    priceNoteLocalized: {
      es: "Alrededor de RD$250 adultos / RD$150 niños — confirma WhatsApp +1 849-865-7494",
      fr: "Environ RD$250 adultes / RD$150 enfants — confirmez WhatsApp +1 849-865-7494",
    },
    attribution: "POP research · @waterworks.sosua · Google Places hours",
    ratingCite: "Google 3.8",
    googleRating: 3.8,
    researchNotes:
      "Google/Places + FB Waterworks Waterpark Sosua: Casa Linda Phase 7–9 Carretera El Choco; closed Mon; Tue–Fri ~11–6, Sat–Sun ~11–7; phone +1 849-865-7494; IG @waterworks.sosua; Aug 2026 post adults RD$250 kids RD$150. Editor place photos. Distinct from ocean-world-daily.",
    updatedAt: "2026-11-12T20:00:00.000Z",
  },
  {
    eventId: "grand-prix-deury-banda-2026-11-13",
    body: "Friday accordion with Deury Banda at Grand Prix in La Javilla — Manolo Tavarez / Bomba pin; cover isn’t on the flyer, so check @grandprixrd before you roll up.",
    localized: {
      es: "Viernes de acordeón con Deury Banda en Grand Prix en La Javilla — pin Manolo Tavarez / Bomba; el cover no viene en el flyer, chequea @grandprixrd antes de ir.",
      fr: "Vendredi accordéon avec Deury Banda au Grand Prix à La Javilla — pin Manolo Tavarez / Bomba ; le cover n’est pas sur l’affiche, vérifiez @grandprixrd avant d’y aller.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @grandprixrd · WhatsApp +1 809-753-4553",
    priceNoteLocalized: {
      es: "Cover por confirmar — @grandprixrd · WhatsApp +1 809-753-4553",
      fr: "Cover à confirmer — @grandprixrd · WhatsApp +1 809-753-4553",
    },
    attribution: "POP research · @grandprixrd Deury Banda flyer",
    researchNotes:
      "Editor Grand Prix flyer — VIERNES 13 NOV; DEURY BANDA; Grand Prix Smart Shop; LA JAVILLA PUERTO PLATA; Av. Manolo Tavares Justo esq Presidente Caamaño #1. Iberostar / Lifestyle / Nuestro Bar tour lines not listed.",
    updatedAt: "2026-11-13T01:45:00.000Z",
  },
  {
    eventId: "cedaky-show-navideno-2026-11-14",
    body: "Free 5:30 PM Christmas welcome show at Cedāky Mall — family Magia de la Navidad on Manolo Tavárez Justo; not Sunday’s Cedāky’s Market and not the Dec 19 Aguinaldo 5K on the Malecón.",
    localized: {
      es: "Show navideño gratis a las 5:30 PM en Cedāky Mall — Magia de la Navidad familiar en Manolo Tavárez Justo; no es el Cedāky’s Market del domingo ni el Aguinaldo 5K del 19 dic en el Malecón.",
      fr: "Spectacle de Noël gratuit à 17 h 30 au Cedāky Mall — Magia de la Navidad familiale sur Manolo Tavárez Justo ; pas le Cedāky’s Market du dimanche ni l’Aguinaldo 5K du 19 déc. sur le Malecón.",
    },
    priceFeel: "free",
    priceNote: "Free mall show — @cedakymall",
    priceNoteLocalized: {
      es: "Show gratis en el mall — @cedakymall",
      fr: "Spectacle gratuit au mall — @cedakymall",
    },
    attribution: "POP research · @cedakymall Show Navideño flyer",
    researchNotes:
      "Editor flyer + IG caption @cedakymall — SHOW NAVIDEÑO; ACOMPÁÑANOS A RECIBIR LA MAGIA DE LA NAVIDAD; Sáb 14 Nov 5:30 PM; Av. Manolo Tavárez Justo. Family free Christmas welcome.",
    updatedAt: "2026-11-13T02:30:00.000Z",
  },
  {
    eventId: "malecon-empanadas-daily",
    seriesKey: "malecon-empanadas:daily",
    body: "Malecón patio for crispy empanadas — try the Tres Golpes (mangú, salami, egg, cheese) or classic fillings under the Empanadas awning; Komida App for delivery, and don’t pin Separación’s Empanadas Monumental by mistake.",
    localized: {
      es: "Patio del Malecón para empanadas crujientes — prueba los Tres Golpes (mangú, salami, huevo, queso) u otros rellenos bajo el toldo Empanadas; Komida App para delivery, y no claves Empanadas Monumental en Separación por error.",
      fr: "Patio du Malecón pour empanadas croustillantes — goûtez les Tres Golpes (mangú, salami, œuf, fromage) ou d’autres farces sous l’auvent Empanadas ; Komida App pour la livraison, et n’épinglez pas Empanadas Monumental sur Separación par erreur.",
    },
    priceFeel: "budget",
    priceNote: "Pay per empanada — confirm hours @maleconempanadas · Komida App",
    priceNoteLocalized: {
      es: "Paga por empanada — confirma horario @maleconempanadas · Komida App",
      fr: "Payez à l’empanada — confirmez horaires @maleconempanadas · Komida App",
    },
    attribution: "POP research · @maleconempanadas Tres Golpes post + patio photo",
    researchNotes:
      "Editor IG text + food + patio photos @maleconempanadas — Empanada de los Tres Golpes (mangú, salami, huevo, queso); Malecón Empanadas Puerto Plata; Komida App delivery. Google Maps pin Av. Gral. Gregorio Luperón (Q8X6+7F) · +1 829-977-5448.",
    updatedAt: "2026-11-13T02:15:00.000Z",
  },
  {
    eventId: "chameleon-la-mas-doll-2026-12-19",
    body: "Saturday Christmas bill with La Más Doll at Chameleon by Coral Reef Casino — reserve 829-566-7071 / (829) 994-2304; Sosúa Bay Center night, not Aguinaldo 5K on the Puerto Plata Malecón the same day, and not her earlier Latin Disco Club date.",
    localized: {
      es: "Cartel navideño del sábado con La Más Doll en Chameleon junto a Coral Reef Casino — reserva 829-566-7071 / (829) 994-2304; noche en Sosúa Bay Center, no el Aguinaldo 5K en el Malecón de Puerto Plata el mismo día, ni su fecha anterior en Latin Disco Club.",
      fr: "Cartel de Noël du samedi avec La Más Doll au Chameleon près du Coral Reef Casino — réservez 829-566-7071 / (829) 994-2304 ; nuit à Sosúa Bay Center, pas l’Aguinaldo 5K sur le Malecón de Puerto Plata le même jour, ni sa date antérieure au Latin Disco Club.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reserve 829-566-7071 / (829) 994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva 829-566-7071 / (829) 994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — réservez 829-566-7071 / (829) 994-2304 · @chameleonsportbar",
    },
    attribution:
      "POP research · @pcentertainments La Más Doll flyer + caption · @chameleonsportbar",
    researchNotes:
      "Editor flyer + IG caption @pcentertainments — Sábado 19 de diciembre; LA MAS DOLL; Chameleón Sport Bar Casino Coral Reef Sosúa; PC Entertainments / Trivii Promoción; reservas 829-566-7071 | 829-994-2304; @la_mas_doll. Same Sat as aguinaldo-5k-navideno-2026-12-19. Prior Latin Disco bill disco-club-la-mas-doll-2026-10-02.",
    updatedAt: "2026-11-13T17:30:00.000Z",
  },
  {
    eventId: "ivan-garcia-concierto-sinfonico-2026-11-19",
    body: "Free Thursday symphony at Sala Iván García with the Puerto Plata youth orchestra under Juan Melo and Geumsil Oh — 7 PM doors; not Salvador Pérez on Saturday 21 Nov and not the 28 Nov anniversary graduation.",
    localized: {
      es: "Sinfonía gratis el jueves en Sala Iván García con la orquesta juvenil de Puerto Plata bajo Juan Melo y Geumsil Oh — 7 PM; no es Salvador Pérez el sábado 21 nov ni la graduación del aniversario del 28 nov.",
      fr: "Symphonie gratuite le jeudi à Sala Iván García avec l’orchestre jeunesse de Puerto Plata sous Juan Melo et Geumsil Oh — 19 h ; pas Salvador Pérez le samedi 21 nov. ni la remise des diplômes du 28 nov.",
    },
    priceFeel: "free",
    priceNote: "Free entry — 809-261-7393 · @teatroivangarcia",
    priceNoteLocalized: {
      es: "Entrada gratis — 809-261-7393 · @teatroivangarcia",
      fr: "Entrée gratuite — 809-261-7393 · @teatroivangarcia",
    },
    attribution:
      "POP research · Gran Concierto Sinfónico flyer · Orquesta Sinfónica Juvenil de POP",
    researchNotes:
      "Editor flyer + caption (empleospuertoplata) — GRATIS; Gran Concierto Sinfónico; Orquesta Sinfónica Juvenil de POP / Puerto Plata; Juan Melo Director Orquesta Rep. Dom.; Geumsil Oh Director Musical Korea; Jueves 19 Nov 2026 7:00 p.m.; Teatro Escuela Iván García.",
    updatedAt: "2026-11-13T18:15:00.000Z",
  },
  {
    eventId: "isabela-food-fest-carlos-el-gusto-2026-12-18",
    body: "Free Friday bachata with Carlos El Gusto at Villa Isabela’s municipal plaza — same free door as La Perversa; not Ground Zero’s Omega club night the same Friday on the airport road.",
    localized: {
      es: "Bachata gratis el viernes con Carlos El Gusto en la plaza municipal de Villa Isabela — misma puerta gratis que La Perversa; no es la noche de club de Omega en Ground Zero el mismo viernes en la carretera del aeropuerto.",
      fr: "Bachata gratuite le vendredi avec Carlos El Gusto sur la place municipale de Villa Isabela — même porte gratuite que La Perversa ; pas la soirée club d’Omega au Ground Zero le même vendredi sur la route de l’aéroport.",
    },
    priceFeel: "budget",
    priceNote: "Totally free — info +1 829-336-6802 · @isabelafoodfest",
    priceNoteLocalized: {
      es: "Totalmente gratis — info +1 829-336-6802 · @isabelafoodfest",
      fr: "Totalement gratuit — info +1 829-336-6802 · @isabelafoodfest",
    },
    attribution: "POP research · @isabelafoodfest Carlos El Gusto flyer",
    researchNotes:
      "Editor flyer — ARTISTA CONFIRMADO Carlos El Gusto de la Bachata; Vie 18 Dic; Parque Villa Isabela; TOTALMENTE GRATIS; 829-336-6802; Triv Promoción; RD Lo Tiene Todo. Same Friday as La Perversa.",
    updatedAt: "2026-11-13T19:00:00.000Z",
  },
  {
    eventId: "evolution-viernes-contrabandista-weekly",
    seriesKey: "evolution-disco-club-san-marcos:weekly:5",
    body: "Friday BYOB at Evolution / Antigua Villana in San Marcos — no menores at the door; confirm cover on @evolution_disco_club146, and don’t pin Luxury’s Exotic Friday on Costa Dorada by mistake.",
    localized: {
      es: "Viernes BYOB en Evolution / Antigua Villana en San Marcos — no menores en la puerta; confirma cover en @evolution_disco_club146, y no clavés Exotic Friday de Luxury en Costa Dorada por error.",
      fr: "Vendredi BYOB à Evolution / Antigua Villana à San Marcos — pas de mineurs à la porte ; confirmez le cover sur @evolution_disco_club146, et n’épinglez pas Exotic Friday de Luxury à Costa Dorada par erreur.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — BYOB · +1 849-253-5178 / @evolution_disco_club146",
    priceNoteLocalized: {
      es: "Cover por confirmar — BYOB · +1 849-253-5178 / @evolution_disco_club146",
      fr: "Cover à confirmer — BYOB · +1 849-253-5178 / @evolution_disco_club146",
    },
    attribution:
      "POP research · @evolution_disco_club146 Viernes D' Contrabandista flyer",
    researchNotes:
      "Editor flyer — Antigua Villana Presenta; Viernes D' Contrabandista; BYOB; Evolution Disco Club 146. Weekly Fri (recurrenceDay 5). Editor removed christmas hub tag (keep parties/music only). Door no menores → ageHint 18-plus.",
    updatedAt: "2026-11-17T22:00:00.000Z",
  },
  {
    eventId: "voyvoy-saturday-session-2026-11-14",
    body: "Bayfront Saturday Session at VOYVOY with Bencosmic, Marc Rosa, and Broken Doll — no cover, start not on the flyer; treat it as late dance energy on Cabarete Beach until 3 AM, not the Mohikaa October bill.",
    localized: {
      es: "Saturday Session frente a la bahía en VOYVOY con Bencosmic, Marc Rosa y Broken Doll — sin cover, hora de inicio no está en el flyer; trátalo como energía de baile tarde en Cabarete Beach hasta las 3 AM, no la noche de Mohikaa de octubre.",
      fr: "Saturday Session face à la baie au VOYVOY avec Bencosmic, Marc Rosa et Broken Doll — sans cover, heure de début absente de l’affiche ; traitez-le comme énergie dance tardive sur Cabarete Beach jusqu’à 3 h, pas la soirée Mohikaa d’octobre.",
    },
    priceFeel: "free",
    priceNote: "No cover — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Sin cover — @voyvoybar · +1 809-571-0805",
      fr: "Sans cover — @voyvoybar · +1 809-571-0805",
    },
    attribution: "POP research · VOYVOY Saturday Session Nov 14 flyer",
    researchNotes:
      "Editor flyer + IG @voyvoybar caption — Sat 14 Nov 2026; Bencosmic (@djbencosmic), Marc Rosa (@marcosadj), Broken Doll (@brokendoll.dj); NO COVER; start time not printed; venue Saturdays until 3 AM.",
    updatedAt: "2026-11-14T02:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-reggaeton-la-residencia-2026-12-03",
    body: "Thursday opener of Ambar's December reggaeton run — Ramón x Raúl. Tickets go through TIX, not the door, and no cover is printed, so buy ahead before you walk down Luis Ginebra.",
    localized: {
      es: "Noche inaugural del jueves del ciclo de reggaetón de diciembre en Ambar — Ramón x Raúl. Los boletos van por TIX, no por la puerta, y el cover no aparece impreso; compra antes de caminar por Luis Ginebra.",
      fr: "Ouverture du jeudi du cycle reggaeton de décembre chez Ambar — Ramón x Raúl. Les billets passent par TIX, pas par la porte, et aucun cover n’est imprimé ; achetez avant de descendre Luis Ginebra.",
    },
    priceFeel: "varies",
    priceNote: "Tickets on TIX — cover TBA · (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Tickets en TIX — cover por confirmar · (809) 781-8677 / @ambarloungepop",
      fr: "Billets sur TIX — cover à confirmer · (809) 781-8677 / @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop Reggaeton La Residencia flyer",
    researchNotes: "Catalog split 2026-12-06 from the single La Residencia series listing into four dated nights (3 / 10 / 17 / 25 Dic). Flyer prints 3 DIC + TIX + Brugal; DJ per date from editor lineup.",
    updatedAt: "2026-12-06T16:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-reggaeton-la-residencia-2026-12-10",
    body: "Second Thursday of Ambar's run, with DJ Mike Dizla and the Dream Team on the decks. Tickets are sold online at v3.tix.do; no start time or cover is printed, so check the listing or @ambarloungepop before you plan the night around it.",
    localized: {
      es: "Segundo jueves del ciclo de Ambar, con DJ Mike Dizla y el Dream Team en la cabina. Los tickets se venden en línea en v3.tix.do; no hay hora ni cover impresos, así que revisa el listado o @ambarloungepop antes de armar la noche alrededor de esto.",
      fr: "Deuxième jeudi du cycle Ambar, avec DJ Mike Dizla et le Dream Team aux platines. Les billets se vendent en ligne sur v3.tix.do ; ni heure ni cover imprimés, vérifiez la page ou @ambarloungepop avant de caler la soirée dessus.",
    },
    priceFeel: "varies",
    priceNote: "Tickets at v3.tix.do — cover TBA · (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Tickets en v3.tix.do — cover por confirmar · (809) 781-8677 / @ambarloungepop",
      fr: "Billets sur v3.tix.do — cover à confirmer · (809) 781-8677 / @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop Reggaeton La Residencia flyer + IG Story (Este jueves 10, @djmikedizla Dream Team)",
    researchNotes: "Catalog split 2026-12-06 from the single La Residencia series listing into four dated nights (3 / 10 / 17 / 25 Dic). Flyer prints 3 DIC + TIX + Brugal; DJ per date from editor lineup. 2026-12-07: IG Story from @ambarloungepop — 'Este jueves 10 @djmikedizla Dream Team'; editor says tickets at v3.tix.do.",
    updatedAt: "2026-12-07T14:40:00.000Z",
  },
  {
    eventId: "ambar-lounge-reggaeton-la-residencia-2026-12-17",
    body: "Third Thursday with Manuel Figueroa, the penultimate date of the Ambar run. Tickets go through TIX, and the RSVP line (809) 781-8677 handles table questions, so message before you count on a walk-in spot.",
    localized: {
      es: "Tercer jueves con Manuel Figueroa, la penúltima fecha del ciclo de Ambar. Los tickets van por TIX y la línea RSVP (809) 781-8677 atiende las mesas; escribe antes de contar con un lugar de walk-in.",
      fr: "Troisième jeudi avec Manuel Figueroa, l’avant-dernière date du cycle Ambar. Les billets passent par TIX et la ligne RSVP (809) 781-8677 gère les tables ; écrivez avant de compter sur une place walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Tickets on TIX — cover TBA · (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Tickets en TIX — cover por confirmar · (809) 781-8677 / @ambarloungepop",
      fr: "Billets sur TIX — cover à confirmer · (809) 781-8677 / @ambarloungepop",
    },
    attribution:
      "POP research · @ambarloungepop Reggaeton La Residencia · Manuel Figueroa flyer",
    researchNotes:
      "Catalog split 2026-12-06 from the single La Residencia series listing into four dated nights (3 / 10 / 17 / 25 Dic). 2026-12-15: editor Manuel Figueroa date flyer (17 DIC) — filename bump ambar-lounge-reggaeton-la-residencia-2026-12-17-v2.jpg; TIX + Brugal.",
    updatedAt: "2026-12-15T13:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-reggaeton-la-residencia-2026-12-25",
    body: "Christmas Friday closes the Ambar run with DJ Camilo Taveras B2B Yona Ramz — the holiday-dated night of the four. Buy on TIX ahead rather than planning a walk-up.",
    localized: {
      es: "El viernes de Navidad cierra el ciclo de Ambar con DJ Camilo Taveras B2B Yona Ramz — la noche con fecha navideña de las cuatro. Compra en TIX con anticipación en vez de planear llegar sin entrada.",
      fr: "Le vendredi de Noël clôt le cycle Ambar avec DJ Camilo Taveras B2B Yona Ramz — la soirée à date de Noël parmi les quatre. Achetez sur TIX à l’avance plutôt que de prévoir une entrée sur place.",
    },
    priceFeel: "varies",
    priceNote: "Tickets on TIX — cover TBA · (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Tickets en TIX — cover por confirmar · (809) 781-8677 / @ambarloungepop",
      fr: "Billets sur TIX — cover à confirmer · (809) 781-8677 / @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop Reggaeton La Residencia flyer",
    researchNotes: "Catalog split 2026-12-06 from the single La Residencia series listing into four dated nights (3 / 10 / 17 / 25 Dic). Flyer prints 3 DIC + TIX + Brugal; DJ per date from editor lineup.",
    updatedAt: "2026-12-06T13:00:00.000Z",
  },
  {
    eventId: "toscana-nightclub-jacob-henriquez-2026-12-05",
    body: "Night two after Toscana’s Dec 4 gran apertura — Jacob Henriquez live with DJ Wakanda from Punta Cana on the Siblings Food Park segundo nivel; confirm cover on @toscana_nightclub, and don’t pin Chameleon’s same-Saturday Kreizy K Mañanitas in Sosúa.",
    localized: {
      es: "Segunda noche tras la gran apertura de Toscana el 4 dic — Jacob Henriquez en vivo con DJ Wakanda desde Punta Cana en el segundo nivel de Siblings Food Park; confirma cover en @toscana_nightclub, y no lo pines como el Mañanitas de Kreizy K en Chameleon el mismo sábado en Sosúa.",
      fr: "Deuxième soir après la gran apertura de Toscana le 4 déc — Jacob Henriquez live avec DJ Wakanda depuis Punta Cana au 2e niveau de Siblings Food Park ; confirmez le cover sur @toscana_nightclub, et ne le placez pas comme les Mañanitas Kreizy K de Chameleon le même samedi à Sosúa.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @toscana_nightclub · Sat 5 Dec",
    priceNoteLocalized: {
      es: "Cover por confirmar — @toscana_nightclub · sáb 5 dic",
      fr: "Cover à confirmer — @toscana_nightclub · sam 5 déc",
    },
    attribution:
      "POP research · @toscana_nightclub Jacob Henriquez × DJ Wakanda flyer",
    researchNotes:
      "Editor flyer + IG caption — Sáb 5 Dic 2026; Jacob Henriquez + DJ Wakanda desde Punta Cana; Plaza Siblin/Siblings 2do nivel; post–gran apertura.",
    updatedAt: "2026-11-15T17:30:00.000Z",
  },
  {
    eventId: "chameleon-sunday-on-fire-yosma-2026-11-15",
    body: "Sunday On Fire with DJ Yosma at Chameleon in Sosúa Bay Center — RSVP (829) 994-2304; late sport-bar Sunday, not El Liquito’s same-day Deeway set in Cabarete.",
    localized: {
      es: "Sunday On Fire con DJ Yosma en Chameleon en Sosúa Bay Center — RSVP (829) 994-2304; domingo late de sport bar, no el set de Deeway el mismo día en El Liquito (Cabarete).",
      fr: "Sunday On Fire avec DJ Yosma au Chameleon à Sosúa Bay Center — RSVP (829) 994-2304 ; dimanche late sport bar, pas le set Deeway le même jour à El Liquito (Cabarete).",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (829) 994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (829) 994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — RSVP (829) 994-2304 · @chameleonsportbar",
    },
    attribution: "POP research · @chameleonsportbar Sunday On Fire DJ Yosma flyer",
    researchNotes:
      "Editor flyer + IG — Dom 15 Nov 2026; DJ Yosma; Sosúa Bay Center Calle Alejo Martínez #1; 829-994-2304. Same Sun as el-liquito-deeway-2026-11-15.",
    updatedAt: "2026-11-15T15:30:00.000Z",
  },
  {
    eventId: "goddess-francesca-samuele-2026-11-27",
    body: "4–6 PM Francesca y Samuele on Cabarete sand at Goddess La Diosa — Brugal-backed afternoon live; confirm doors on @goddess.cabarete / +1 829-521-2365, not Natura Cabana’s earlier duo date.",
    localized: {
      es: "4–6 PM Francesca y Samuele en la arena de Cabarete en Goddess La Diosa — en vivo de tarde con Brugal; confirma puertas en @goddess.cabarete / +1 829-521-2365, no la fecha anterior del dúo en Natura Cabana.",
      fr: "16 h–18 h Francesca y Samuele sur le sable de Cabarete au Goddess La Diosa — live d’après-midi avec Brugal ; confirmez les portes sur @goddess.cabarete / +1 829-521-2365, pas la date duo plus tôt à Natura Cabana.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @goddess.cabarete · +1 829-521-2365 · 4–6 PM",
    priceNoteLocalized: {
      es: "Cover por confirmar — @goddess.cabarete · +1 829-521-2365 · 4–6 PM",
      fr: "Cover à confirmer — @goddess.cabarete · +1 829-521-2365 · 16 h–18 h",
    },
    attribution:
      "POP research · Goddess La Diosa Francesca y Samuele flyer + Brugal",
    researchNotes:
      "Editor flyer — Vie 27 Nov 2026 4–6 PM; Francesca y Samuele; Goddess Beach Club Cabarete; Brugal; @goddess.cabarete; +1 829-521-2365.",
    updatedAt: "2026-11-15T17:00:00.000Z",
  },
  {
    eventId: "latin-disco-semaforo-yeffrey-estrella-2026-11-20",
    body: "Free Semaforo Party with DJ Yeffrey Estrella at Latin Disco by the Brugal warehouses — wear the traffic-light code; not Ocean World Terrace’s same-Friday Melving Swing / Graduation Bash in Cofresí.",
    localized: {
      es: "Semaforo Party gratis con DJ Yeffrey Estrella en Latin Disco junto a los depósitos Brugal — viste el código semáforo; no es Melving Swing / Graduation Bash de Ocean World Terrace el mismo viernes en Cofresí.",
      fr: "Semaforo Party gratuit avec DJ Yeffrey Estrella au Latin Disco près des dépôts Brugal — portez le code feu ; pas Melving Swing / Graduation Bash d’Ocean World Terrace le même vendredi à Cofresí.",
    },
    priceFeel: "free",
    priceNote: "No cover — 829-563-9469 · @latindiscoclubpp",
    priceNoteLocalized: {
      es: "Sin cover — 829-563-9469 · @latindiscoclubpp",
      fr: "Sans cover — 829-563-9469 · @latindiscoclubpp",
    },
    attribution:
      "POP research · @latindiscoclubpp Estrella Semaforo Party flyer",
    researchNotes:
      "Editor flyer + IG — Vie 20 Nov 2026; DJ Yeffrey Estrella; NO COVER; Circunvalación Sur frente depósitos Brugal; 829-563-9469 / 829-453-9469. Same Fri as ocean-world-terrace-graduation-bash + casa-balcon-cooltura.",
    updatedAt: "2026-11-15T16:00:00.000Z",
  },
  {
    eventId: "latin-disco-white-party-flaco-mc-2026-11-27",
    body: "Free White Party Friday with DJ Flaco MC at Latin Disco by the Brugal depots — wear white for the surprises; not Leo’s Banana Fiesta Blanca the same night in Sosúa, and not Willman Peña’s Grand Prix anniversary in La Javilla.",
    localized: {
      es: "White Party gratis el viernes con DJ Flaco MC en Latin Disco frente a los depósitos Brugal — viste de blanco por las sorpresas; no es la Fiesta Blanca de Leo’s Banana la misma noche en Sosúa, ni el aniversario de Willman Peña en Grand Prix La Javilla.",
      fr: "White Party gratuit le vendredi avec DJ Flaco MC au Latin Disco face aux dépôts Brugal — venez en blanc pour les surprises ; pas la Fiesta Blanca de Leo’s Banana la même nuit à Sosúa, ni l’anniversaire Willman Peña au Grand Prix La Javilla.",
    },
    priceFeel: "free",
    priceNote: "No cover — 829-563-9469 · @latindiscoclubpp",
    priceNoteLocalized: {
      es: "Sin cover — 829-563-9469 · @latindiscoclubpp",
      fr: "Sans cover — 829-563-9469 · @latindiscoclubpp",
    },
    attribution:
      "POP research · @latindiscoclubpp White Party / DJ Flaco MC flyer",
    researchNotes:
      "Editor flyer + IG caption — Vie 27 Nov 2026; WHITE PARTY / FIESTA BLANCA; DJ Flaco MC; VEN VESTIDO DE BLANCO; ENTRADA TOTALMENTE GRATIS; Circunvalación Sur frente depósitos Brugal; 829-563-9469. Same Fri as leos-banana-fiesta-blanca + willman-pena-aniversario-grand-prix.",
    updatedAt: "2026-11-21T19:00:00.000Z",
  },
  {
    eventId: "casa-balcon-cooltura-mexico-eterno-2026-11-20",
    body: "RD$2,500 Cooltura México Eterno at Casa Balcón — Iris Gan Hernandez talk + pointillism piece, three Mexican snack courses and wine included; plaza balcony culture night, not the free Semaforo Party at Latin Disco the same Friday.",
    localized: {
      es: "Cooltura México Eterno a RD$2,500 en Casa Balcón — charla de Iris Gan Hernandez + pieza de puntillismo, tres tiempos de bocadillos mexicanos y vino incluidos; noche cultural en balcón de plaza, no el Semaforo Party gratis de Latin Disco el mismo viernes.",
      fr: "Cooltura México Eterno à RD$2,500 chez Casa Balcón — talk d’Iris Gan Hernandez + pièce en pointillisme, trois temps de snacks mexicains et vin inclus ; soirée culture en balcon de place, pas le Semaforo Party gratuit de Latin Disco le même vendredi.",
    },
    priceFeel: "upscale",
    priceNote: "RD$2,500 — talk, materials, snacks & wine · @casabalconrd",
    priceNoteLocalized: {
      es: "RD$2,500 — charla, materiales, bocadillos y vino · @casabalconrd",
      fr: "RD$2,500 — talk, matériel, snacks et vin · @casabalconrd",
    },
    attribution:
      "POP research · Cooltura vol. 2 México Eterno flyer + The Host caption",
    researchNotes:
      "Editor flyer + caption — Vie 20 Nov 6 PM; Casa Balcón; Iris Gan Hernandez; RD$2500 (caption; flyer starburst showed 500); includes materials, pointillism workshop, Mexican snacks, wine. Same Fri as latin-disco-semaforo + ocean-world graduation.",
    updatedAt: "2026-11-15T16:30:00.000Z",
  },
  {
    eventId: "twenty-disco-money-heist-2026-11-21",
    body: "Money Heist costume Saturday from 8 PM at Twenty Playa Dorada — Félix Fire, La Paulina, Jhunior, Masiory, and 5th invitee Papi Cejas are confirmed; more cast still dropping so follow @twenty_disco_lounge for revelations, and call +1 849-507-7676 before you dress for the atraco (cover TBA).",
    localized: {
      es: "Sábado Money Heist desde las 8 PM en Twenty Playa Dorada — Félix Fire, La Paulina, Jhunior, Masiory y el 5.º invitado Papi Cejas están confirmados; todavía faltan piezas, sigue @twenty_disco_lounge para más revelaciones, y llama al +1 849-507-7676 antes de vestirte para el atraco (cover por confirmar).",
      fr: "Samedi Money Heist dès 20 h chez Twenty Playa Dorada — Félix Fire, La Paulina, Jhunior, Masiory et le 5e invité Papi Cejas sont confirmés ; d’autres révélations à venir, suivez @twenty_disco_lounge, et appelez +1 849-507-7676 avant de vous habiller pour le braquage (cover à confirmer).",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reservas +1 849-507-7676 · follow @twenty_disco_lounge for more reveals",
    priceNoteLocalized: {
      es: "Cover por confirmar — reservas +1 849-507-7676 · sigue @twenty_disco_lounge para más revelaciones",
      fr: "Cover à confirmer — réservations +1 849-507-7676 · suivez @twenty_disco_lounge pour plus de révélations",
    },
    attribution:
      "POP research · @twenty_disco_lounge Money Heist flyers (editor-provided)",
    researchNotes:
      "Editor IG screenshots + masked-men cover — Sáb 21 Nov 2026 from 8:00 PM (editor-announced start); Money Heist: La Casa de Papel; guests Félix Fire, La Paulina, Jhunior, Masiory (4th), Papi Cejas (5th); more reveals pending @twenty_disco_lounge; Playa Dorada Mall; reservas 849-507-7676; cover not printed.",
    updatedAt: "2026-11-19T03:30:00.000Z",
  },
  {
    eventId: "disco-club-gogo-dancers-2026-11-19",
    body: "Thursday gogo night at Latin Disco by the Brugal warehouses with Angel Carela hosting — adult-show energy, not Friday’s free Semaforo with DJ Yeffrey Estrella; reserve 829-563-9469 before you treat doors as walk-in.",
    localized: {
      es: "Jueves de gogo en Latin Disco junto a los depósitos Brugal con Angel Carela — energía de show adulto, no el Semaforo gratis del viernes con DJ Yeffrey Estrella; reserva 829-563-9469 antes de asumir entrada walk-in.",
      fr: "Jeudi gogo au Latin Disco près des dépôts Brugal avec Angel Carela — énergie show adulte, pas le Semaforo gratuit du vendredi avec DJ Yeffrey Estrella ; réservez 829-563-9469 avant d’assumer une entrée walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — 829-563-9469 · @latindiscoclubpp · 18+",
    priceNoteLocalized: {
      es: "Cover por confirmar — 829-563-9469 · @latindiscoclubpp · 18+",
      fr: "Cover à confirmer — 829-563-9469 · @latindiscoclubpp · 18+",
    },
    attribution:
      "POP research · @latindiscoclubpp Noche de Gogo Dancers flyer",
    researchNotes:
      "Editor flyer + IG caption — Jue 19 Nov 2026; GOGO Dancers; Angel Carela El Terremoto; Circunvalación Sur frente Brugal; 829-563-9469; ageHint 18-plus. Same week as latin-disco-semaforo Fri 20.",
    updatedAt: "2026-11-17T15:00:00.000Z",
  },
  {
    eventId: "chiche-almonte-vinoteca-2026-11-28",
    body: "Free Pre-Navidad Chiche Almonte típico from 10 PM at Vinoteca / Hotel Marien Costa Dorada — accordion night with wine-house energy, not Aura’s Galactic Nights the same Saturday; WhatsApp +1 849-451-1197 for tables.",
    localized: {
      es: "Chiche Almonte Pre-Navidad gratis desde las 10 PM en Vinoteca / Hotel Marien Costa Dorada — noche de acordeón con energía de vinoteca, no Galactic Nights de Aura el mismo sábado; WhatsApp +1 849-451-1197 para mesas.",
      fr: "Chiche Almonte Pre-Navidad gratuit dès 22 h à Vinoteca / Hotel Marien Costa Dorada — soirée accordéon énergie wine house, pas Galactic Nights d’Aura le même samedi ; WhatsApp +1 849-451-1197 pour les tables.",
    },
    priceFeel: "free",
    priceNote: "Free entry — WA +1 849-451-1197 · @vinotecamarienpp",
    priceNoteLocalized: {
      es: "Entrada gratis — WA +1 849-451-1197 · @vinotecamarienpp",
      fr: "Entrée gratuite — WA +1 849-451-1197 · @vinotecamarienpp",
    },
    attribution:
      "POP research · Vinoteca Fiesta con Chiche Almonte Pre-Navidad flyer",
    researchNotes:
      "Editor flyer — Sáb 28 Nov 2026 from 10 PM; GRATIS; Chiche Almonte; Carretera Luperón Costa Dorada; 849-451-1197. Distinct from chiche-almonte-vinoteca-2026-10-17.",
    updatedAt: "2026-11-17T14:00:00.000Z",
  },
  {
    eventId: "montellano-gran-dia-de-campo-2026-11-21",
    body: "Two-day Montellano livestock fairgrounds hang — Saturday cabalgata at 3 PM, Sunday milking/Paso Fino/raffle block; pin Villa Montellano and confirm the gate on +1 829-729-2835, not Twenty’s Money Heist mall night the same Saturday.",
    localized: {
      es: "Fin de semana en la explanada ganadera de Montellano — cabalgata sábado a las 3 PM, bloque de ordeño/Paso Fino/rifa el domingo; clava Villa Montellano y confirma el portón al +1 829-729-2835, no Money Heist en Twenty el mismo sábado.",
      fr: "Week-end sur l’explanada d’élevage de Montellano — cabalgata samedi à 15 h, bloc traite/Paso Fino/tombola dimanche ; épinglez Villa Montellano et confirmez la porte au +1 829-729-2835, pas Money Heist chez Twenty le même samedi.",
    },
    priceFeel: "varies",
    priceNote: "Admission TBA — WA +1 829-729-2835 · @agmontellano",
    priceNoteLocalized: {
      es: "Entrada por confirmar — WA +1 829-729-2835 · @agmontellano",
      fr: "Entrée à confirmer — WA +1 829-729-2835 · @agmontellano",
    },
    attribution:
      "POP research · @agmontellano / D’emanuel Gran Día de Campo flyer",
    researchNotes:
      "Editor flyer + Threads/IG — Sáb 21 Nov cabalgata 3 PM + grounds 8–6; Dom 22 Nov from 8 AM ordeño, Paso Fino, insumos, rifa; Villa Montellano explanada Federación Ganaderos Norte; 829-729-2835; ageHint family. New venueSlug federacion-ganaderos-norte-montellano.",
    updatedAt: "2026-11-17T16:00:00.000Z",
  },
  {
    eventId: "docean-bar-la-insuperable-2026-12-25",
    body: "Christmas Day La Insuperable at D'Ocean in Villa Isabela — west of Puerto Plata city; RSVP +1 809-840-2860 before you treat it like a Playa Dorada mall walk-up, and don’t mix it with El Prodigio there on the 26th.",
    localized: {
      es: "Día de Navidad con La Insuperable en D'Ocean en Villa Isabela — al oeste de Puerto Plata ciudad; RSVP +1 809-840-2860 antes de tratarlo como walk-up del mall de Playa Dorada, y no lo mezcles con El Prodigio ahí el 26.",
      fr: "Jour de Noël avec La Insuperable au D'Ocean à Villa Isabela — à l’ouest de Puerto Plata ville ; RSVP +1 809-840-2860 avant de le traiter comme un walk-in du mall de Playa Dorada, et ne le confondez pas avec El Prodigio là-bas le 26.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reservas +1 809-840-2860 · @d_oceanbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — reservas +1 809-840-2860 · @d_oceanbar",
      fr: "Cover à confirmer — réservations +1 809-840-2860 · @d_oceanbar",
    },
    attribution:
      "POP research · D'Ocean / Ramirito La Insuperable Christmas flyer",
    researchNotes:
      "Editor flyer — Vie 25 Dic 2026; La Insuperable; D'Ocean Bar Villa Isabela; Ramirito Eventos / Trivypromocion; 809-840-2860; cover not printed.",
    updatedAt: "2026-11-17T17:00:00.000Z",
  },
  {
    eventId: "docean-bar-el-prodigio-2026-12-26",
    body: "Boxing Day El Prodigio Marca País at D'Ocean on Malecón Seco (Colón #128) — típico energy the night after La Insuperable; call +1 809-840-2860, and don’t confuse it with Food Fest at Parque Municipal earlier that week.",
    localized: {
      es: "Boxing Day con El Prodigio Marca País en D'Ocean en el Malecón Seco (Colón #128) — energía típico la noche después de La Insuperable; llama al +1 809-840-2860, y no lo confundas con Food Fest en el Parque Municipal esa misma semana.",
      fr: "Boxing Day avec El Prodigio Marca País au D'Ocean sur le Malecón Seco (Colón #128) — énergie típico la nuit après La Insuperable ; appelez +1 809-840-2860, et ne le confondez pas avec Food Fest au Parque Municipal plus tôt dans la semaine.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reservas +1 809-840-2860 · @d_oceanbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — reservas +1 809-840-2860 · @d_oceanbar",
      fr: "Cover à confirmer — réservations +1 809-840-2860 · @d_oceanbar",
    },
    attribution:
      "POP research · D'Ocean El Prodigio Marca País Christmas flyer",
    researchNotes:
      "Editor flyer bump -v2 — 26 Dic; EL PRODIGIO MARCA PAIS; Av. Cristóbal Colón No. 128 (Malecón Seco), Villa Isabela; Info & Resv 809-840-2860; Christmas décor; cover not printed.",
    updatedAt: "2026-11-27T16:00:00.000Z",
  },
  {
    eventId: "santa-fe-nye-2026-12-31",
    body: "New Year’s Eve at Santa Fe’s Ocean Village pool — buffet from 9 PM is US$150 adults / US$75 kids (owners US$135 / US$65), or door-only from 10 PM at US$50 / US$30 (owners US$45 / US$25); book WhatsApp +1 829-345-1097, and don’t mix it with Hard Rock’s downtown hits night or Aura’s Gatsby NYE.",
    localized: {
      es: "Año Nuevo en la piscina de Santa Fe en Ocean Village — buffet desde las 9 PM a US$150 adultos / US$75 niños (propietarios US$135 / US$65), o solo entrada desde las 10 PM a US$50 / US$30 (propietarios US$45 / US$25); reserva WhatsApp +1 829-345-1097, y no lo mezcles con la noche de hits de Hard Rock en el centro ni el NYE Gatsby de Aura.",
      fr: "Réveillon à la piscine Santa Fe à Ocean Village — buffet dès 21 h à US$150 adultes / US$75 enfants (propriétaires US$135 / US$65), ou entrée seule dès 22 h à US$50 / US$30 (propriétaires US$45 / US$25) ; réservez WhatsApp +1 829-345-1097, et ne le mélangez pas avec la nuit hits de Hard Rock en centre-ville ni le réveillon Gatsby d’Aura.",
    },
    priceFeel: "varies",
    priceNote:
      "Buffet adults US$150 (owners US$135) · door US$50 (owners US$45) · kids 3–12 lower — WA +1 829-345-1097",
    priceNoteLocalized: {
      es: "Buffet adultos US$150 (propietarios US$135) · entrada US$50 (propietarios US$45) · niños 3–12 más bajo — WA +1 829-345-1097",
      fr: "Buffet adultes US$150 (propriétaires US$135) · entrée US$50 (propriétaires US$45) · enfants 3–12 moins cher — WA +1 829-345-1097",
    },
    attribution: "POP research · @santafesov New Year’s Eve Party 2027 flyer",
    researchNotes:
      "Editor flyer refresh -v2 — 31 Dec 2026; fireworks, live DJ, Hora Loca, buffet, Santa. Buffet 9PM–4AM public adults 13+ US$150 / kids 3–12 US$75; owners US$135 / US$65. Door 10PM–4AM public US$50 / US$30; owners US$45 / US$25. ageHint family. WA +1 829-345-1097 kept from prior IG caption.",
    updatedAt: "2026-11-30T20:50:00.000Z",
  },
  {
    eventId: "aura-girls-in-glow-up-2026-12-05",
    body: "Saturday 4 PM spa/glow afternoon upstairs at Aura for 20 Glow Girls only — Orchid Beauty Spa owns the RSVP on (849) 630-9540; don’t treat it like Aura Disco late night or the same-Saturday Kreizy K bills at Twenty / Chameleon.",
    localized: {
      es: "Sábado 4 PM tarde spa/glow en el piso de arriba de Aura solo para 20 Glow Girls — Orchid Beauty Spa maneja el RSVP al (849) 630-9540; no lo trates como Aura Disco de madrugada ni los Kreizy K del mismo sábado en Twenty / Chameleon.",
      fr: "Samedi 16 h après-midi spa/glow à l’étage d’Aura pour 20 Glow Girls seulement — Orchid Beauty Spa gère le RSVP au (849) 630-9540 ; ne le traitez pas comme Aura Disco tard le soir ni les Kreizy K du même samedi à Twenty / Chameleon.",
    },
    priceFeel: "varies",
    priceNote: "Admission TBA — (849) 630-9540 · @orchidspabeauty",
    priceNoteLocalized: {
      es: "Entrada por confirmar — (849) 630-9540 · @orchidspabeauty",
      fr: "Entrée à confirmer — (849) 630-9540 · @orchidspabeauty",
    },
    attribution:
      "POP research · @orchidspabeauty Girls in Glow Up flyer + caption",
    researchNotes:
      "Editor flyer + IG caption @orchidspabeauty — Sáb 5 Dic 2026 4 PM; 2do nivel Restaurante Aura zona VIP Cabarete; 20 Glow Girls; Orquidea C. Henríquez Almonte; (849) 630-9540; Aura Beach Club logo on art.",
    updatedAt: "2026-11-17T18:30:00.000Z",
  },
  {
    eventId: "natura-sunbar-sunset-sounds-aldenkings-2026-11-19",
    body: "Thursday 6:30–9:30 PM Sunset & Sounds with ALDENKINGS at Natura SunBar — extended happy hour on the Perla Marina rail; not the 15 Oct ALDENKINGS bill, not Taïf’s 26 Nov Thanksgiving-week session, and not Disco Club gogo the same Thursday in town.",
    localized: {
      es: "Jueves 6:30–9:30 PM Sunset & Sounds con ALDENKINGS en SunBar de Natura — happy hour extendido en la baranda de Perla Marina; no es el cartel ALDENKINGS del 15 oct, ni la sesión de Taïf del 26 nov en semana de Thanksgiving, ni el gogo de Disco Club ese mismo jueves en la ciudad.",
      fr: "Jeudi 18 h 30–21 h 30 Sunset & Sounds avec ALDENKINGS au SunBar de Natura — happy hour prolongée sur la rambarde de Perla Marina ; pas l’affiche ALDENKINGS du 15 oct., ni la session Taïf du 26 nov. semaine Thanksgiving, ni les gogo de Disco Club le même jeudi en ville.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — extended happy hour · +1 849-214-7010",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — happy hour extendido · +1 849-214-7010",
      fr: "Cover absent de l’affiche — happy hour prolongée · +1 849-214-7010",
    },
    attribution: "POP research · SunBar Sunset & Sounds ALDENKINGS Nov 19 flyer",
    researchNotes:
      "Editor flyer + naturacabana.com/events — Sunset & Sounds; DJ SET BY ALDENKINGS; Thursday Nov 19; flyer 6:30–9:30 PM (site lists 6:15–9:30); Special Extended Happy Hour at SunBar; confirmed Guest DJ ALDENKINGS on site calendar.",
    updatedAt: "2026-11-17T19:30:00.000Z",
  },
  {
    eventId: "chill-grill-paul-naar-2026-11-18",
    body: "Wednesday 6:30 PM Paul Naar Latin Version at Chill & Grill on Carretera El Choco — dinner-and-dance on the Casa Linda terrace; reserve +1 829-679-8389, and don’t mix it with Saturday karaoke or Sunday bingo on the same terrace.",
    localized: {
      es: "Miércoles 6:30 PM Paul Naar Latin Version en Chill & Grill en Carretera El Choco — cena y baile en la terraza de Casa Linda; reserva +1 829-679-8389, y no lo mezcles con el karaoke del sábado ni el bingo del domingo en la misma terraza.",
      fr: "Mercredi 18 h 30 Paul Naar Latin Version au Chill & Grill sur Carretera El Choco — dîner et danse sur la terrasse Casa Linda ; réservez +1 829-679-8389, et ne le confondez pas avec le karaoké du samedi ni le bingo du dimanche sur la même terrasse.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — reservations +1 829-679-8389 · @chillandgrilldr",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reservaciones +1 829-679-8389 · @chillandgrilldr",
      fr: "Cover absent de l’affiche — réservations +1 829-679-8389 · @chillandgrilldr",
    },
    attribution:
      "POP research · @chillandgrilldr Paul Naar Latin Version flyer + caption",
    researchNotes:
      "Editor flyer + IG caption @chillandgrilldr — TOMORROW 6:30 PM (= Wed 18 Nov 2026 from editor capture day Tue 17 Nov); Paul Naar Latin Version Live Music; Casa Linda Phase 7-9; reservations 829-679-8389.",
    updatedAt: "2026-11-17T20:00:00.000Z",
  },
  {
    eventId: "leos-banana-enrico-music-live-2026-11-26",
    body: "Thursday 5:30 PM Enrico Music Live on Sosúa Bay at Leo's — food-and-drinks terrace set, cover TBA so WhatsApp +1 829-993-4071; not Fiesta Blanca the next evening.",
    localized: {
      es: "Jueves 5:30 PM Enrico Music Live en Bahía de Sosúa en Leo's — set de terraza con comida y drinks, cover por confirmar vía WhatsApp +1 829-993-4071; no es la Fiesta Blanca al día siguiente.",
      fr: "Jeudi 17 h 30 Enrico Music Live sur la baie de Sosúa chez Leo’s — set terrasse food & drinks, cover à confirmer via WhatsApp +1 829-993-4071 ; pas la Fiesta Blanca le lendemain.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover TBA — WA +1 829-993-4071 · @leosbananabarandrestaurant",
    priceNoteLocalized: {
      es: "Cover por confirmar — WA +1 829-993-4071 · @leosbananabarandrestaurant",
      fr: "Cover à confirmer — WA +1 829-993-4071 · @leosbananabarandrestaurant",
    },
    attribution:
      "POP research · Leo's Banana Enrico Music Live flyer · @leosbananabarandrestaurant",
    researchNotes:
      "Editor flyer — Thu 26 Nov 2026 5:30 PM; Enrico Music Live; LEOS BANANA Bar & Restaurant; no cover on art; WA 829-993-4071 from venue seed.",
    updatedAt: "2026-11-18T20:00:00.000Z",
  },
  {
    eventId: "terraza-isla-banda-sin-limite-2026-11-20",
    body: "Friday 9 PM free Banda Sin Límite upstairs at Terraza Isla over the Shell pumps on 12 de Julio #88 — climb the station stairs, not La Quinta Rosa’s pink Victorian at the same street number, and not Vinoteca’s earlier Sin Límite night.",
    localized: {
      es: "Viernes 9 PM Banda Sin Límite gratis arriba en Terraza Isla sobre las bombas Shell en 12 de Julio #88 — sube las escaleras de la estación, no la casa rosa de La Quinta Rosa en el mismo número, ni la noche anterior de Sin Límite en Vinoteca.",
      fr: "Vendredi 21 h Banda Sin Límite gratuit en haut à Terraza Isla au-dessus des pompes Shell au 12 de Julio #88 — montez les escaliers de la station, pas la maison rose de La Quinta Rosa au même numéro, ni la soirée Sin Límite plus tôt à Vinoteca.",
    },
    priceFeel: "free",
    priceNote: "Free entry — @terrazaisla · Shell / 12 de Julio #88 stairs",
    priceNoteLocalized: {
      es: "Entrada gratis — @terrazaisla · escaleras Shell / 12 de Julio #88",
      fr: "Entrée gratuite — @terrazaisla · escaliers Shell / 12 de Julio #88",
    },
    attribution: "POP research · @terrazaisla Banda Sin Límite flyer",
    researchNotes:
      "Editor flyer — Vie 20 Nov 2026 9 PM; Banda Sin Limite; Terraza Isla; Calle 12 de Julio No.88 esq 27 de Febrero; ENTRADA GRATIS; Brugal logo; new venue @terrazaisla over Shell.",
    updatedAt: "2026-11-18T21:00:00.000Z",
  },
  {
    eventId: "aguaji-tiempo-de-las-mariposas-2026-11-21",
    body: "Saturday 7 PM women’s gastronomy encuentro at Aguají / Chef Tita on Ocean Club — reserve +1 809-706-1482 before you treat it like walk-in dinner; not Twenty’s Money Heist the same night.",
    localized: {
      es: "Sábado 7 PM encuentro gastronómico de mujeres en Aguají / Chef Tita en Ocean Club — reserva +1 809-706-1482 antes de asumir walk-in; no es Money Heist de Twenty esa misma noche.",
      fr: "Samedi 19 h rencontre gastronomique femmes chez Aguají / Chef Tita à Ocean Club — réservez +1 809-706-1482 avant d’assumer le walk-in ; pas Money Heist au Twenty la même nuit.",
    },
    priceFeel: "varies",
    priceNote: "Price TBA — reservas +1 809-706-1482 · @aguaji.altacocina",
    priceNoteLocalized: {
      es: "Precio por confirmar — reservas +1 809-706-1482 · @aguaji.altacocina",
      fr: "Prix à confirmer — réservations +1 809-706-1482 · @aguaji.altacocina",
    },
    attribution:
      "POP research · Aguají En el Tiempo de las Mariposas flyer",
    researchNotes:
      "Editor flyer — Sáb 21 Nov 2026 7 PM; En el Tiempo de las Mariposas; Aguají by Chef Tita; Ocean Club Costa Norte; reservas +1 809-706-1482; price not on art.",
    updatedAt: "2026-11-18T20:45:00.000Z",
  },
  {
    eventId: "renovacion-hispanidad-felix-jimenez-2026-11-20",
    body: "Friday 6:30 PM free Félix A. Jiménez talk at Salón Osvaldo Brugal / Renovación on Duarte — historic-center conference energy, not Terraza Isla’s free banda set at 9 PM the same night.",
    localized: {
      es: "Viernes 6:30 PM charla gratis de Félix A. Jiménez en el Salón Osvaldo Brugal / Renovación en Duarte — energía de conferencia del centro histórico, no el set gratis de banda en Terraza Isla a las 9 PM esa misma noche.",
      fr: "Vendredi 18 h 30 conférence gratuite de Félix A. Jiménez au Salón Osvaldo Brugal / Renovación sur Duarte — énergie conférence du centre historique, pas le set banda gratuit à Terraza Isla à 21 h la même nuit.",
    },
    priceFeel: "free",
    priceNote: "Free entry — +1 809-586-6240 · @screnovacion",
    priceNoteLocalized: {
      es: "Entrada libre — +1 809-586-6240 · @screnovacion",
      fr: "Entrée libre — +1 809-586-6240 · @screnovacion",
    },
    attribution:
      "POP research · @screnovacion La hispanidad… Félix A. Jiménez flyer",
    researchNotes:
      "Editor flyer + IG caption @screnovacion — Vie 20 Nov 2026 6:30 PM; Félix A. Jiménez; Salón Dr. Osvaldo Brugal; entrada libre; Gran Ventana + INPOSDOM co-invite.",
    updatedAt: "2026-11-18T20:30:00.000Z",
  },
  {
    eventId: "isabela-food-fest-dj-opg-2026-12-20",
    body: "Sunday DJ OPG on the Villa Isabela park stage — same Dec 20 night as Ronny Manuel, Melcocha, and Bulin 47’s gran cierre; tickets via todotickets.do / Plaza Lama, and don’t mix it with Ojo’s earlier Equinoccio OPG neon night.",
    localized: {
      es: "Domingo DJ OPG en el escenario del parque de Villa Isabela — misma noche del 20 dic que Ronny Manuel, Melcocha y el gran cierre de Bulin 47; boletas en todotickets.do / Plaza Lama, y no lo mezcles con la noche neón Equinoccio de OPG en Ojo.",
      fr: "Dimanche DJ OPG sur la scène du parc de Villa Isabela — même soirée du 20 déc. que Ronny Manuel, Melcocha et le grand closing Bulin 47 ; billets via todotickets.do / Plaza Lama, et ne confondez pas avec la soirée néon Equinoccio OPG à Ojo.",
    },
    priceFeel: "varies",
    priceNote:
      "Tickets todotickets.do / Plaza Lama — info +1 829-336-6802 · @isabelafoodfest",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama — info +1 829-336-6802 · @isabelafoodfest",
      fr: "Billets todotickets.do / Plaza Lama — info +1 829-336-6802 · @isabelafoodfest",
    },
    attribution: "POP research · Isabela Food Fest DJ OPG flyer",
    researchNotes:
      "Editor flyer — Dom 20 Dic; DJ OPG @djopg; Parque Villa Isabela; same Sunday slate as Melcocha/Ronny/Bulin; 829-336-6802; todotickets.do / Plaza Lama.",
    updatedAt: "2026-11-18T20:15:00.000Z",
  },
  {
    eventId: "chameleon-vibras-party-monarka-2026-11-22",
    body: "Sunday Vibras Party at Chameleon with DJ Monarka (El Therians) — pin Sosúa Bay Center next to Coral Reef Casino; cover TBA so RSVP (829) 994-2304, and don’t mix it with Mirando Pa' Otro Lao at Parque Central the same evening.",
    localized: {
      es: "Domingo Vibras Party en Chameleon con DJ Monarka (El Therians) — clava Sosúa Bay Center junto a Coral Reef Casino; cover por confirmar, RSVP (829) 994-2304, y no lo mezcles con Mirando Pa' Otro Lao en Parque Central esa misma noche.",
      fr: "Dimanche Vibras Party au Chameleon avec DJ Monarka (El Therians) — épinglez Sosúa Bay Center à côté du Coral Reef Casino ; cover à confirmer, RSVP (829) 994-2304, et ne confondez pas avec Mirando Pa' Otro Lao au Parque Central le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (829) 994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (829) 994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — RSVP (829) 994-2304 · @chameleonsportbar",
    },
    attribution: "POP research · @chameleonsportbar Vibras Party flyer + caption",
    researchNotes:
      "Editor flyer + IG caption @chameleonsportbar — Dom 22 Nov 2026; Vibras Party; DJ Monarka / El Therians live; Sosúa Bay Center Calle Alejo Martínez #1; RSVP (829) 994-2304; cover not printed; Pekke Redes.",
    updatedAt: "2026-11-19T03:00:00.000Z",
  },
  {
    eventId: "meclao-viernes-social-junier-lockward-2026-11-20",
    body: "Friday social on Luis Ginebra with Junier Lockward — 2x1 mojitos/sangría/Cuba Libre 6–9 PM before the late rooftop set; reserve 829-374-7028, and don’t mix it with Terraza Isla’s free Banda Sin Límite the same night or Ambar one block over.",
    localized: {
      es: "Viernes social en Luis Ginebra con Junier Lockward — 2x1 de mojitos/sangría/Cuba Libre 6–9 PM antes del set late del rooftop; reserva 829-374-7028, y no lo mezcles con el Banda Sin Límite gratis de Terraza Isla esa misma noche ni Ambar a una cuadra.",
      fr: "Vendredi social sur Luis Ginebra avec Junier Lockward — 2x1 mojitos/sangría/Cuba Libre 18 h–21 h avant le set late du rooftop ; réservez 829-374-7028, et ne confondez pas avec le Banda Sin Límite gratuit de Terraza Isla la même nuit ni Ambar une rue plus loin.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover TBA · 2x1 drinks 6–9 PM — 829-374-7028 · @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar · 2x1 tragos 6–9 PM — 829-374-7028 · @meclaorooftop",
      fr: "Cover à confirmer · 2x1 boissons 18 h–21 h — 829-374-7028 · @meclaorooftop",
    },
    attribution:
      "POP research · @meclaorooftop Viernes Social Junier Lockward flyer + caption",
    researchNotes:
      "Editor flyer + IG caption @meclaorooftop — Vie 20 Nov 2026; Viernes Social; Junier Lockward @jlockward; 2x1 mojitos/sangría/Cuba Libre 6–9 PM; open 6 PM–3 AM; Luis Ginebra 49; reservas 829-374-7028; cover not printed.",
    updatedAt: "2026-11-19T03:15:00.000Z",
  },
  {
    eventId: "hard-rock-magica-navidad-2026-12-19",
    body: "Producciones Giank family Christmas at Hard Rock Sosúa — Sat 19 Dec 3 PM and Sun 20 Dec 1 PM for Santa letters, shows, and face painting; WhatsApp +1 849-505-7778 for boletas, and don’t mix it with Chameleon’s La Más Doll the same Saturday night.",
    localized: {
      es: "Navidad familiar de Producciones Giank en Hard Rock Sosúa — sáb 19 dic 3 PM y dom 20 dic 1 PM para cartas a Santa, shows y pintacaritas; WhatsApp +1 849-505-7778 por boletas, y no lo mezcles con La Más Doll de Chameleon esa misma noche del sábado.",
      fr: "Noël famille Producciones Giank au Hard Rock Sosúa — sam. 19 déc. 15 h et dim. 20 déc. 13 h pour lettres au Père Noël, shows et peinture faciale ; WhatsApp +1 849-505-7778 pour les billets, et ne confondez pas avec La Más Doll de Chameleon le même samedi soir.",
    },
    priceFeel: "varies",
    priceNote: "Tickets TBA — WhatsApp +1 849-505-7778 · @produccionesgiank",
    priceNoteLocalized: {
      es: "Boletas por confirmar — WhatsApp +1 849-505-7778 · @produccionesgiank",
      fr: "Billets à confirmer — WhatsApp +1 849-505-7778 · @produccionesgiank",
    },
    attribution:
      "POP research · @produccionesgiank Mágica Navidad flyer + caption",
    researchNotes:
      "Editor flyer + IG @produccionesgiank — Sáb 19 Dic 3 PM / Dom 20 Dic 1 PM; Mágica Navidad Tu Carta para Santa; Family Fun Fest; Hard Rock Sosúa; boletas 849-505-7778; ageHint family; price not printed.",
    updatedAt: "2026-11-19T03:30:00.000Z",
  },
  {
    eventId: "ambar-lounge-darvin-estrella-2026-11-21",
    body: "Saturday Antes que se acabe at Ambar with Darvin Estrella on Luis Ginebra — RSVP (809) 781-8677 before you treat doors as walk-in, and don’t mix it with Twenty’s Money Heist the same night at Playa Dorada Mall.",
    localized: {
      es: "Sábado Antes que se acabe en Ambar con Darvin Estrella en Luis Ginebra — RSVP (809) 781-8677 antes de asumir walk-in, y no lo mezcles con Money Heist de Twenty esa misma noche en Playa Dorada Mall.",
      fr: "Samedi Antes que se acabe à Ambar avec Darvin Estrella sur Luis Ginebra — RSVP (809) 781-8677 avant d’assumer le walk-in, et ne confondez pas avec Money Heist au Twenty la même nuit à Playa Dorada Mall.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677 · @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677 · @ambarloungepop",
      fr: "Cover à confirmer — RSVP (809) 781-8677 · @ambarloungepop",
    },
    attribution:
      "POP research · @ambarloungepop Antes que se acabe / Darvin Estrella flyer + caption",
    researchNotes:
      "Editor flyer + IG caption @ambarloungepop — Sáb 21 Nov 2026; Antes que se acabe; Darvin Estrella @darvinestrella; Luis Ginebra 45; RSVP 809-781-8677; cover not printed.",
    updatedAt: "2026-11-19T03:45:00.000Z",
  },
  {
    eventId: "euridis-mena-rancho-catalina-2026-11-22",
    body: "Sunday 2:30 PM ranch live with Euridis Mena — same no-cover El Cupey lunch slot as 4to Día and Alex René; book a table if you want the set with the meal, not Chameleon’s Vibras Party later the same night.",
    localized: {
      es: "Domingo 2:30 PM de live en el rancho con Euridis Mena — el mismo slot sin cover de almuerzo en El Cupey que 4to Día y Alex René; reserva mesa si quieres el set con la comida, no el Vibras Party de Chameleon más tarde esa misma noche.",
      fr: "Dimanche 14 h 30 live au ranch avec Euridis Mena — même créneau déjeuner sans cover à El Cupey que 4to Día et Alex René ; réservez une table pour le set avec le repas, pas le Vibras Party de Chameleon plus tard le même soir.",
    },
    priceFeel: "free",
    priceNote: "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — vous payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · Euridis Mena flyer",
    researchNotes:
      "Editor flyer + IG caption @rancholacatalina — Dom 22 Nov 2026 2:30 PM; Euridis Mena; NO COVER; Rancho La Catalina Restaurant.",
    updatedAt: "2026-11-19T04:00:00.000Z",
  },
  {
    eventId: "groundzero-gala-night-love-love-2026-11-29",
    body: "Sunday 29 Nov Gala Night Love Love at Ground Zero with L WON — RD$1,200 doors from 9 PM; reserve 829-523-0252 before you treat it like free Domingos de Hookah.",
    localized: {
      es: "Domingo 29 nov Gala Night Love Love en Ground Zero con L WON — RD$1,200 desde las 9 PM; reserva 829-523-0252 antes de tratarlo como Domingos de Hookah gratis.",
      fr: "Dimanche 29 nov. Gala Night Love Love au Ground Zero avec L WON — RD$1,200 dès 21 h ; réservez 829-523-0252 avant de le traiter comme un Domingos de Hookah gratuit.",
    },
    priceFeel: "varies",
    priceNote: "RD$1,200 entrada · doors 9 PM — 829-523-0252 / 849-465-1313",
    priceNoteLocalized: {
      es: "RD$1,200 entrada · puertas 9 PM — 829-523-0252 / 849-465-1313",
      fr: "RD$1,200 entrée · portes 21 h — 829-523-0252 / 849-465-1313",
    },
    attribution:
      "POP research · @groundzero_disco Gala Night Love Love + Junier/Melo flyers",
    researchNotes:
      "Editor flyers — Dom 29 Nov 2026; Gala Night Love Love; L WON; DJ Adoni Mix; Animador Sovaj; DJ Junior Lockward; RD$1,200; doors 9 PM; Chocolate 13; phones 829-523-0252 / 829-329-2624 / 809-814-9588; second flyer DJ Junier & DJ Melo WA 849-465-1313; gallery both images.",
    updatedAt: "2026-11-19T22:00:00.000Z",
  },
  {
    eventId: "hecho-aqui-cabarete-2026-11-21",
    body: "IV HECHO AQUÍ opens Sat 21 Nov 5:30 PM at Estudio CREA, then Genaro Reyes Sun 22 Nov and Casa Museo Hill van Gogh on Callejón de la Loma Sun 29 Nov 11 AM — month through 21 Dec; Plaza Popular inauguration, not VOYVOY’s Saturday Session later that evening.",
    localized: {
      es: "IV HECHO AQUÍ abre sáb 21 nov 5:30 PM en Estudio CREA, luego Genaro Reyes dom 22 nov y Casa Museo Hill van Gogh en el Callejón de la Loma dom 29 nov 11 AM — mes hasta el 21 dic; inauguración en Plaza Popular, no el Saturday Session de VOYVOY más tarde esa noche.",
      fr: "IV HECHO AQUÍ ouvre sam. 21 nov. 17 h 30 à Estudio CREA, puis Genaro Reyes dim. 22 nov. et Casa Museo Hill van Gogh sur le Callejón de la Loma dim. 29 nov. 11 h — mois jusqu’au 21 déc. ; inauguration Plaza Popular, pas le Saturday Session de VOYVOY plus tard le même soir.",
    },
    priceFeel: "free",
    priceNote: "Inauguration / exhibition stroll — confirm site hours on the night",
    priceNoteLocalized: {
      es: "Inauguración / recorrido de exposición — confirma horarios de cada sede esa noche",
      fr: "Inauguration / parcours d’expo — confirmez les horaires de chaque lieu le soir même",
    },
    attribution: "POP research · HECHO AQUÍ Cabarete IV flyer + inauguration notice",
    researchNotes:
      "Editor flyer + inauguration copy — Sat 21 Nov 2026 5:30 PM Estudio CREA Plaza Popular; month 21 Nov–21 Dec; ~40 artists; satellite sites Fresh Fresh, Lili & Lou, Ferretería Linares, Vagamundo, Coconuts, Fundación Cabarete Sostenible, Honey Company, Cabarete Boxing Club; same flyer Genaro Reyes (Cayuco) Cuevas 22 Nov 11 AM; program also notes Casa Museo Hill van Gogh 29 Nov 11 AM (separate seed, own flyer hero).",
    updatedAt: "2026-11-24T17:45:00.000Z",
  },
  {
    eventId: "voyvoy-saturday-session-2026-11-21",
    body: "Bayfront Saturday Session at VOYVOY with Robert Heyaime, ROM (Argentina), and Bryant Burgos — no cover, start not on the flyer; treat it as late dance energy on Cabarete Beach until 3 AM, not HECHO AQUÍ’s Estudio CREA inauguration the same afternoon.",
    localized: {
      es: "Saturday Session frente a la bahía en VOYVOY con Robert Heyaime, ROM (Argentina) y Bryant Burgos — sin cover, hora de inicio no está en el flyer; trátalo como energía de baile tarde en Cabarete Beach hasta las 3 AM, no la inauguración de HECHO AQUÍ en Estudio CREA esa misma tarde.",
      fr: "Saturday Session face à la baie au VOYVOY avec Robert Heyaime, ROM (Argentine) et Bryant Burgos — sans cover, heure de début absente de l’affiche ; traitez-le comme énergie dance tardive sur Cabarete Beach jusqu’à 3 h, pas l’inauguration HECHO AQUÍ à Estudio CREA le même après-midi.",
    },
    priceFeel: "free",
    priceNote: "No cover — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Sin cover — @voyvoybar · +1 809-571-0805",
      fr: "Sans cover — @voyvoybar · +1 809-571-0805",
    },
    attribution: "POP research · VOYVOY Saturday Session Nov 21 flyer",
    researchNotes:
      "Editor flyer + IG @voyvoybar — Sat 21 Nov 2026; Robert Heyaime, ROM (Argentina), Bryant Burgos; NO COVER assumed (series pattern); start time not printed; venue Saturdays until 3 AM.",
    updatedAt: "2026-11-19T23:00:00.000Z",
  },
  {
    eventId: "aura-gatsby-by-the-sea-nye-2026-12-31",
    body: "Aura’s Gatsby by the Sea NYE on Calle Principal is reservation-only for Dec 31 ringing in 2027 — three billed experiences, black-tie/Gatsby dress; don’t confuse it with Santa Fe’s Ocean Village countdown the same night.",
    localized: {
      es: "El NYE Gatsby by the Sea de Aura en Calle Principal es solo con reserva el 31 dic para recibir 2027 — tres experiencias, dress code Gatsby/black-tie; no lo mezcles con el countdown de Santa Fe en Ocean Village esa misma noche.",
      fr: "Le NYE Gatsby by the Sea d’Aura sur Calle Principal est sur réservation le 31 déc. pour accueillir 2027 — trois expériences, dress code Gatsby/black-tie ; ne confondez pas avec le countdown de Santa Fe à Ocean Village le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Reservation only — @auracabarete / +1 829-787-0140",
    priceNoteLocalized: {
      es: "Solo con reserva — @auracabarete / +1 829-787-0140",
      fr: "Sur réservation uniquement — @auracabarete / +1 829-787-0140",
    },
    attribution: "POP research · @auracabarete Gatsby by the Sea NYE flyer + caption",
    researchNotes:
      "Editor flyer + IG caption @auracabarete — Gatsby by the Sea NEW YEAR’S EVE 2027; Thu 31 Dec 2026; three experiences; reservation only; dress Gatsby glamour / black tie; no start time or cover on art; WA +1 829-787-0140.",
    updatedAt: "2026-11-19T23:30:00.000Z",
  },
  {
    eventId: "punto-frio-reapertura-gta-monarka-2026-11-21",
    body: "Veragua reopening Saturday with DJ Monarka’s GTA night on C/ Duarte #51 — table special 2 Stoli + hookah RD$2,999 on the flyer; pin Villa Progreso inland from Cabarete, not Chameleon’s Vibras Party with Monarka Sunday in Sosúa or VOYVOY’s Saturday Session the same night.",
    localized: {
      es: "Reapertura del sábado en Veragua con la noche GTA de DJ Monarka en C/ Duarte #51 — especial de mesa 2 Stoli + hookah RD$2,999 en el flyer; clava Villa Progreso tierra adentro desde Cabarete, no el Vibras Party de Chameleon con Monarka el domingo en Sosúa ni el Saturday Session de VOYVOY la misma noche.",
      fr: "Réouverture du samedi à Veragua avec la soirée GTA de DJ Monarka au C/ Duarte #51 — spécial table 2 Stoli + hookah RD$2,999 sur l’affiche ; épinglez Villa Progreso à l’intérieur depuis Cabarete, pas le Vibras Party de Chameleon avec Monarka dimanche à Sosúa ni le Saturday Session de VOYVOY le même soir.",
    },
    priceFeel: "varies",
    priceNote:
      "Cover TBA · flyer 2 Stoli + hookah RD$2,999 — @puntofrio_lifebar · WhatsApp +1 809-982-5850",
    priceNoteLocalized: {
      es: "Cover por confirmar · flyer 2 Stoli + hookah RD$2,999 — @puntofrio_lifebar · WhatsApp +1 809-982-5850",
      fr: "Cover à confirmer · flyer 2 Stoli + hookah RD$2,999 — @puntofrio_lifebar · WhatsApp +1 809-982-5850",
    },
    attribution:
      "POP research · @puntofrio_lifebar Reapertura / Sábado de GTA flyer",
    researchNotes:
      "Editor flyer — REAPERTURA DEL PUNTO FRÍO; sábado de GTA; 21 NOVIEMBRE; DJ MONARKA; 2 STOLI + HOOKAH X RD$2,999; WA 809-982-5850; C/ Duarte #51 Villa Progreso Veragua G.H.; Licor Star; Instagram puntofrio_lifebar. New venue seed. Same Saturday as VOYVOY Session; Monarka also bills Chameleon Vibras Sun 22 Nov.",
    updatedAt: "2026-11-20T16:00:00.000Z",
  },
  {
    eventId: "grand-prix-caballitos-2026-11-20",
    body: "Friday Caballitos (El Padre y El Hijo al 2x1) at Grand Prix in La Javilla — Manolo Tavarez / Bomba pin; cover isn’t on the flyer, so check @grandprixrd before you roll up, and don’t confuse it with the free Oct 23 Caballitos set or Willman’s RD$500 anniversary on 27 Nov.",
    localized: {
      es: "Caballitos del viernes (El Padre y El Hijo al 2x1) en Grand Prix en La Javilla — pin Manolo Tavarez / Bomba; el cover no viene en el flyer, chequea @grandprixrd antes de ir, y no lo mezcles con el Caballitos gratis del 23 oct ni el aniversario de Willman a RD$500 el 27 nov.",
      fr: "Caballitos du vendredi (El Padre y El Hijo al 2x1) au Grand Prix à La Javilla — pin Manolo Tavarez / Bomba ; le cover n’est pas sur l’affiche, vérifiez @grandprixrd avant d’y aller, et ne confondez pas avec le Caballitos gratuit du 23 oct. ni l’anniversaire de Willman à RD$500 le 27 nov.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @grandprixrd · WhatsApp +1 809-753-4553",
    priceNoteLocalized: {
      es: "Cover por confirmar — @grandprixrd · WhatsApp +1 809-753-4553",
      fr: "Cover à confirmer — @grandprixrd · WhatsApp +1 809-753-4553",
    },
    attribution: "POP research · @grandprixrd Los Caballitos 20 Nov flyer",
    researchNotes:
      "Editor flyer — VIERNES 20 NOV; LOS CABALLITOS; EL PADRE Y EL HIJO AL 2X1; Grand Prix Smart Shop; LA JAVILLA — PUERTO PLATA. No gratis / start / cover on art (unlike 23 Oct free Caballitos).",
    updatedAt: "2026-11-20T15:00:00.000Z",
  },
  {
    eventId: "meclao-sabado-latino-dj-choco-2026-11-21",
    body: "Saturday Latin rooftop at Mecla'o with DJ Choco (@ch.17x) on Luis Ginebra 49 — cover isn’t printed, so RSVP 829-374-7028; don’t mix it up with Ambar’s Darvin Estrella night the same Saturday at No. 45 or Mecla'o’s Junier Lockward Friday before.",
    localized: {
      es: "Rooftop latino del sábado en Mecla'o con DJ Choco (@ch.17x) en Luis Ginebra 49 — el cover no viene impreso, RSVP 829-374-7028; no lo mezcles con Darvin Estrella en Ambar el mismo sábado en el No. 45 ni el Viernes Social de Junier Lockward la noche anterior en Mecla'o.",
      fr: "Rooftop latino du samedi au Mecla'o avec DJ Choco (@ch.17x) au Luis Ginebra 49 — le cover n’est pas imprimé, RSVP 829-374-7028 ; ne confondez pas avec Darvin Estrella à Ambar le même samedi au n° 45 ni le Viernes Social de Junier Lockward la veille au Mecla'o.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @meclaorooftop · 829-374-7028",
    priceNoteLocalized: {
      es: "Cover por confirmar — @meclaorooftop · 829-374-7028",
      fr: "Cover à confirmer — @meclaorooftop · 829-374-7028",
    },
    attribution:
      "POP research · @meclaorooftop Sábado Latino DJ Choco flyer + caption",
    researchNotes:
      "Editor flyer + IG caption — SABADO LATINO; DJ CHOCO @ch.17x; SAB 21 NOV; MECLAO ROOFTOP; Luis Ginebra No. 49; res 829-374-7028; @meclaorooftop. Same Saturday as Ambar Darvin Estrella.",
    updatedAt: "2026-11-20T17:00:00.000Z",
  },
  {
    eventId: "surfskate-fest-encuentro-2026-12-11",
    body: "Friday 4:30 PM Encuentro surfskate day (Groms 6–11 / Adults 12+) with RD$300 registration at Parallel Surf reception — prizes include a new board for 1st; it’s a Parallel × Dominican Surf Festival side day during DSF week, not the main ocean heats alone or CSC juniors on 27–28 Dec.",
    localized: {
      es: "Viernes 4:30 PM de surfskate en Encuentro (Groms 6–11 / Adults 12+) con inscripción RD$300 en recepción Parallel Surf — premios incluyen tabla nueva al 1.er lugar; es un día Parallel × Dominican Surf Festival dentro de la semana DSF, no solo los heats de ola ni los juniors CSC del 27–28 dic.",
      fr: "Vendredi 16 h 30 de surfskate à Encuentro (Groms 6–11 / Adults 12+) avec inscription RD$300 à la réception Parallel Surf — prix incluent une planche neuve pour le 1er ; journée Parallel × Dominican Surf Festival pendant la semaine DSF, pas seulement les heats océan ni les juniors CSC des 27–28 déc.",
    },
    priceFeel: "budget",
    priceNote: "Registration RD$300 — @parallel.surf · @dominicansurffestival",
    priceNoteLocalized: {
      es: "Inscripción RD$300 — @parallel.surf · @dominicansurffestival",
      fr: "Inscription RD$300 — @parallel.surf · @dominicansurffestival",
    },
    attribution:
      "POP research · @parallel.surf Surfskate Fest flyer + caption",
    researchNotes:
      "Editor flyer + IG @parallel.surf — SURFSKATE FEST; FRI DEC 11 4:30 PM PLAYA ENCUENTRO; Groms 6–11 / Adults 12+; prizes 1st new surfskate / 2nd protection / 3rd goodies; RD$300 register Parallel Surf reception; logos Parallel Surf + Hard Rock Dominican Surf Festival; @dominicansurffestival. During DSF 10–13 Dec week.",
    updatedAt: "2026-11-20T16:45:00.000Z",
  },
  {
    eventId: "parada-choco-enrico-aperitivo-2026-11-24",
    body: "Tuesday Enrico LIVE aperitivo at Parada Choco opposite Ocean Village — free finger food 5–7 PM, RSVP 809-804-2510; not the BandItalia Tuesdays.",
    localized: {
      es: "Aperitivo de martes con Enrico LIVE en Parada Choco frente a Ocean Village — finger food gratis 5–7 PM, RSVP 809-804-2510; no son los martes BandItalia.",
      fr: "Aperitivo du mardi avec Enrico LIVE à Parada Choco face à Ocean Village — finger food gratuit 17 h–19 h, RSVP 809-804-2510 ; pas les mardis BandItalia.",
    },
    priceFeel: "free",
    priceNote: "Free finger food · RSVP +1 809-804-2510",
    priceNoteLocalized: {
      es: "Finger food gratis · RSVP +1 809-804-2510",
      fr: "Finger food gratuit · RSVP +1 809-804-2510",
    },
    attribution: "POP research · @paradaelchoco Enrico LIVE aperitivo flyer",
    researchNotes:
      "Editor flyer — APERITIVO Enrico LIVE; Tue Nov 24; 5–7pm; free finger food; RSVP +1 809-804-2510; Plaza Buen Gusto / Sosúa–Cabarete vis-à-vis Ocean Village. Venue parada-tipica-el-choco.",
    updatedAt: "2026-11-24T13:15:00.000Z",
  },
  {
    eventId: "disco-club-gogo-dancers-2026-11-26",
    body: "Another Thursday gogo night at Latin Disco by the Brugal depots — Nov 26 flyer for ellas y ellos, not the Nov 19 Angel Carela date; cover isn’t printed, so call 829-563-9469 before you treat doors as walk-in.",
    localized: {
      es: "Otro jueves de gogo en Latin Disco frente a Brugal — flyer del 26 nov para ellas y ellos, no la fecha Angel Carela del 19; el cover no está impreso, llama al 829-563-9469 antes de asumir walk-in.",
      fr: "Encore un jeudi gogo au Latin Disco face à Brugal — affiche du 26 nov pour elles et eux, pas la date Angel Carela du 19 ; le cover n’est pas imprimé, appelez le 829-563-9469 avant d’assumer walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — 829-563-9469 · @latindiscoclubpp · 18+",
    priceNoteLocalized: {
      es: "Cover por confirmar — 829-563-9469 · @latindiscoclubpp · 18+",
      fr: "Cover à confirmer — 829-563-9469 · @latindiscoclubpp · 18+",
    },
    attribution: "POP research · @latindiscoclubpp GOGO Dancers Night flyer",
    researchNotes:
      "Editor flyer — Jue 26 Nov GOGO DANCERS NIGHT; para ellas y ellos; Circunvalación Sur frente Brugal; 829-563-9469; ageHint 18-plus. Same week as Natura Thanksgiving / Parada Thanksgiving.",
    updatedAt: "2026-11-24T14:00:00.000Z",
  },
  {
    eventId: "natura-cabana-thanksgiving-josh-sax-2026-11-26",
    body: "Thanksgiving dinner with Josh on sax at Natura Restaurant from 6 PM — book +1 849-214-7010; same Thursday as Leo’s Banana Enrico, so pick your table early.",
    localized: {
      es: "Cena Thanksgiving con Josh al sax en Natura Restaurant desde las 6 PM — reserva +1 849-214-7010; el mismo jueves que Enrico en Leo’s Banana, así que aparta mesa temprano.",
      fr: "Dîner Thanksgiving avec Josh au sax au Natura Restaurant dès 18 h — réservez +1 849-214-7010 ; même jeudi qu’Enrico au Leo’s Banana, donc réservez tôt.",
    },
    priceFeel: "upscale",
    priceNote: "Reservations from 6 PM — +1 849-214-7010 · naturacabana.com",
    priceNoteLocalized: {
      es: "Reservas desde las 6 PM — +1 849-214-7010 · naturacabana.com",
      fr: "Réservations dès 18 h — +1 849-214-7010 · naturacabana.com",
    },
    attribution: "POP research · Natura Cabana Thanksgiving Josh sax flyer",
    researchNotes:
      "Editor flyer + naturacabana.com/events/ — Thu 26 Nov Thanksgiving Dinner; music by Josh Sax Night; reservations from 6 PM; Perla Marina Cabarete. Confirmed on Natura calendar.",
    updatedAt: "2026-11-24T13:45:00.000Z",
  },
  {
    eventId: "novias-atlantico-letras-lienzos-2026-11-25",
    body: "Free Letras & Lienzos tribute to Johanna Goede at Plaza Independencia at 6:30 PM — downtown art open-air, not a ticketed gallery night; show up for Non-Violence Against Women month canvases.",
    localized: {
      es: "Letras & Lienzos gratis en homenaje a Johanna Goede en Plaza Independencia a las 6:30 PM — arte al aire libre en el centro, no una galería con boleto; ve por los lienzos del mes de la No Violencia contra la Mujer.",
      fr: "Letras & Lienzos gratuit en hommage à Johanna Goede à Plaza Independencia à 18 h 30 — art en plein air au centre, pas une galerie payante ; venez pour les toiles du mois de la Non-Violence contre les femmes.",
    },
    priceFeel: "free",
    priceNote: "Free entry — @novias_del_atlantico",
    priceNoteLocalized: {
      es: "Entrada gratis — @novias_del_atlantico",
      fr: "Entrée gratuite — @novias_del_atlantico",
    },
    attribution: "POP research · @novias_del_atlantico Letras y Lienzos flyer",
    researchNotes:
      "Editor flyer + IG caption — Mié 25 Nov 6:30 PM; Plaza Independencia; homenaje Johanna Goede/Goode; free; ageHint all-ages.",
    updatedAt: "2026-11-24T13:30:00.000Z",
  },
  {
    eventId: "team-animal-aguinaldo-5k-2026-11-28",
    body: "5:30 AM Christmas carol 5K at Plaza de los Charamicos with hot chocolate — early Sosúa community run, not the Dec 19 Aguinaldo 5K at the Malecón Letrero; confirm registration with Team Animal before race morning.",
    localized: {
      es: "5K navideño a las 5:30 AM en Plaza de los Charamicos con chocolate caliente — carrera comunitaria temprana en Sosúa, no el Aguinaldo 5K del 19 dic en el Letrero del Malecón; confirma inscripción con Team Animal antes de la mañana de carrera.",
      fr: "5K de Noël à 5 h 30 à Plaza de los Charamicos avec chocolat chaud — course communautaire tôt à Sosúa, pas l’Aguinaldo 5K du 19 déc au Letrero du Malecón ; confirmez l’inscription avec Team Animal avant le matin de course.",
    },
    priceFeel: "varies",
    priceNote: "Registration TBA — Team Animal · Plaza Charamicos 5:30 AM",
    priceNoteLocalized: {
      es: "Inscripción por confirmar — Team Animal · Plaza Charamicos 5:30 AM",
      fr: "Inscription à confirmer — Team Animal · Plaza Charamicos 5 h 30",
    },
    attribution: "POP research · Team Animal Aguinaldo 5K flyer",
    researchNotes:
      "Editor flyer — Este sábado 28; 5:30 a.m.; Plaza de los Charamico; chocolate caliente / té; ageHint family. Venue playa-los-charamicos (plaza pin). Not aguinaldo-5k-navideno-2026-12-19.",
    updatedAt: "2026-11-24T14:45:00.000Z",
  },
  {
    eventId: "serie-121-viernes-descontrol-2026-11-27",
    body: "Villa Isabela liquor-store Friday with DJ Franky and RD$100/150 bottle promos — west-of-city local night, not Latin Disco’s same-Friday White Party in Puerto Plata; confirm the Serie 121 pin before you Uber from the coast.",
    localized: {
      es: "Viernes de licorería en Villa Isabela con DJ Franky y promos de botella RD$100/150 — noche local al oeste de la ciudad, no la White Party de Latin Disco el mismo viernes; confirma el pin Serie 121 antes del Uber desde la costa.",
      fr: "Vendredi liquor store à Villa Isabela avec DJ Franky et promos bouteilles RD$100/150 — soirée locale à l’ouest de la ville, pas la White Party du Latin Disco le même vendredi ; confirmez le pin Serie 121 avant l’Uber depuis la côte.",
    },
    priceFeel: "budget",
    priceNote: "Bottle promos RD$100 / RD$150 — cover TBA",
    priceNoteLocalized: {
      es: "Promos botella RD$100 / RD$150 — cover por confirmar",
      fr: "Promos bouteille RD$100 / RD$150 — cover à confirmer",
    },
    attribution: "POP research · Serie 121 Viernes de Descontrol flyer",
    researchNotes:
      "Editor flyer — Vie 27 Nov; Serie 121 Live; DJ Franky; Villa Isabela; pequeña 100 / mediana 150. New venueSlug serie-121-villa-isabela. Same Fri as latin-disco-white-party-flaco-mc.",
    updatedAt: "2026-11-24T14:30:00.000Z",
  },
  {
    eventId: "serie-121-sabado-exclusivo-dj-mago-2026-11-28",
    body: "Villa Isabela liquor-store Saturday with DJ Mago and the same RD$100/150 bottle promos as Friday’s Descontrol — west-of-city local night after Franky’s bill; pin @serie121liquorstore before you Uber from the coast.",
    localized: {
      es: "Sábado de licorería en Villa Isabela con DJ Mago y las mismas promos de botella RD$100/150 que el Descontrol del viernes — noche local al oeste de la ciudad después de Franky; clava @serie121liquorstore antes del Uber desde la costa.",
      fr: "Samedi liquor store à Villa Isabela avec DJ Mago et les mêmes promos bouteilles RD$100/150 que le Descontrol du vendredi — soirée locale à l’ouest après Franky ; épinglez @serie121liquorstore avant l’Uber depuis la côte.",
    },
    priceFeel: "budget",
    priceNote: "Pequeña RD$100 · Mediana RD$150 while supplies last · @serie121liquorstore",
    priceNoteLocalized: {
      es: "Pequeña RD$100 · Mediana RD$150 hasta agotar · @serie121liquorstore",
      fr: "Pequeña RD$100 · Mediana RD$150 jusqu’à épuisement · @serie121liquorstore",
    },
    attribution: "POP research · Serie 121 Sábado Exclusivo DJ Mago flyer + IG",
    researchNotes:
      "Editor flyer + IG @serie121liquorstore — Sáb 28 Nov 2026; SÁBADO EXCLUSIVO DJ MAGO; Villa Isabela; pequeña 100 / mediana 150. Distinct from serie-121-viernes-descontrol-2026-11-27.",
    updatedAt: "2026-11-26T16:00:00.000Z",
  },
  {
    eventId: "grounds-mahjong-101-2026-11-27",
    body: "5:30 PM Mahjong 101 at The Grounds on Carretera Montellano — beginner workshop with snacks and a printed guide, limited seats on 829-678-2574; café tables inland, not Serie 121’s Villa Isabela party the same evening.",
    localized: {
      es: "Mahjong 101 a las 5:30 PM en The Grounds en Carretera Montellano — taller para principiantes con refrigerio y guía impresa, cupos limitados al 829-678-2574; mesas de café tierra adentro, no la fiesta Serie 121 en Villa Isabela esa misma noche.",
      fr: "Mahjong 101 à 17 h 30 au The Grounds sur Carretera Montellano — atelier débutants avec snack et guide imprimé, places limitées au 829-678-2574 ; tables café à l’intérieur, pas la fête Serie 121 à Villa Isabela le même soir.",
    },
    priceFeel: "varies",
    priceNote: "RSVP +1 829-678-2574 · limited spots",
    priceNoteLocalized: {
      es: "Reserva +1 829-678-2574 · cupos limitados",
      fr: "Réservation +1 829-678-2574 · places limitées",
    },
    attribution: "POP research · Always Mahj × The Grounds Mahjong 101 flyer",
    researchNotes:
      "Editor flyer — Vie 27 Nov 5:30 PM; The Grounds Café Carretera Montellano; Always Mahj; 829-678-2574. New venueSlug the-grounds-cafe.",
    updatedAt: "2026-11-24T14:15:00.000Z",
  },
  {
    eventId: "aventureros-pop-mujeres-al-volante-2026-11-29",
    body: "Women’s invitational 4x4 monteo staging at Estadio Leonel Plácido at 8 AM — RD$2,000 for pilot + co-pilot with shirts, meals, and medals; real off-road outing for Non-Violence Against Women month, not a club night.",
    localized: {
      es: "Monteo invitacional femenino 4x4 con concentración en Estadio Leonel Plácido a las 8 AM — RD$2,000 piloto + copiloto con camisetas, comidas y medallas; salida off-road real por el mes de la No Violencia contra la Mujer, no una noche de club.",
      fr: "Monteo invitational féminin 4x4 au départ de l’Estadio Leonel Plácido à 8 h — RD$2,000 pilote + copilote avec t-shirts, repas et médailles ; vraie sortie off-road pour le mois de la Non-Violence contre les femmes, pas une soirée club.",
    },
    priceFeel: "moderate",
    priceNote: "Inscripción RD$2,000 (piloto + copiloto) · +RD$400 extras",
    priceNoteLocalized: {
      es: "Inscripción RD$2,000 (piloto + copiloto) · +RD$400 extras",
      fr: "Inscription RD$2,000 (pilote + copilote) · +RD$400 extras",
    },
    attribution: "POP research · Aventureros POP Mujeres al Volante flyer",
    researchNotes:
      "Editor flyer — Dom 29 Nov 2026 8 AM; Estadio Pto. Pta.; RD$2,000 / +RD$400; Non-Violence Against Women month; non-modified 4x4s. Venue estadio-leonel-placido. category adventure.",
    updatedAt: "2026-11-24T15:00:00.000Z",
  },
  {
    eventId: "bazar-alnier-por-siempre-2026-12-05",
    body: "Two-day Christmas bazaar at Parque de la Libertad (27 de Febrero) 8 AM–6 PM — vendor tables, not Mercadillo Fest at La Quinta Rosa two weeks later; WhatsApp +1 829-390-4358 for a mesa.",
    localized: {
      es: "Bazar navideño de dos días en Parque de la Libertad (27 de Febrero) 8 AM–6 PM — mesas de vendedores, no Mercadillo Fest en La Quinta Rosa dos semanas después; WhatsApp +1 829-390-4358 por mesa.",
      fr: "Bazar de Noël sur deux jours au Parque de la Libertad (27 de Febrero) 8 h–18 h — tables vendeurs, pas Mercadillo Fest à La Quinta Rosa deux semaines plus tard ; WhatsApp +1 829-390-4358 pour une mesa.",
    },
    priceFeel: "free",
    priceNote: "Free entry · vendor tables WhatsApp +1 829-390-4358",
    priceNoteLocalized: {
      es: "Entrada gratis · mesas WhatsApp +1 829-390-4358",
      fr: "Entrée gratuite · tables WhatsApp +1 829-390-4358",
    },
    attribution: "POP research · Bazar Alnier Por Siempre flyer",
    researchNotes:
      "Editor flyer — 05 y 06 Dic; 8 AM–6 PM; Parque de la Libertad Av. 27 de Febrero; 829-390-4358 / 809-244-4176; ageHint family. New venueSlug parque-de-la-libertad.",
    updatedAt: "2026-11-24T15:15:00.000Z",
  },
  {
    eventId: "toscana-nightclub-dj-joel-2026-12-06",
    body: "Sunday 80s/90s vs now with DJ Joel at Toscana on Plaza Siblings’ second level — after the Dec 4–5 opening weekend; confirm cover on @toscana_nightclub before you dress for Luis Ginebra.",
    localized: {
      es: "Domingo 80s/90s vs ahora con DJ Joel en Toscana en el segundo nivel de Plaza Siblings — después del fin de semana de apertura 4–5 dic; confirma cover en @toscana_nightclub antes de vestirte para Luis Ginebra.",
      fr: "Dimanche 80s/90s vs maintenant avec DJ Joel au Toscana au 2e niveau de Plaza Siblings — après le week-end d’ouverture 4–5 déc ; confirmez le cover sur @toscana_nightclub avant de vous habiller pour Luis Ginebra.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @toscana_nightclub · @djjoelmixrd",
    priceNoteLocalized: {
      es: "Cover por confirmar — @toscana_nightclub · @djjoelmixrd",
      fr: "Cover à confirmer — @toscana_nightclub · @djjoelmixrd",
    },
    attribution: "POP research · @toscana_nightclub DJ Joel flyer",
    researchNotes:
      "Editor flyer refresh — Dom 6 Dic; DJ Joel Lizardo; De ahora vs 80s/90s; Plaza Siblings segundo nivel; Toscana crest. photoTags djjoelmixrd. Kept existing -v2 editorial hero.",
    updatedAt: "2026-11-24T15:30:00.000Z",
  },
  {
    eventId: "disco-club-la-fucking-vibra-2-2026-12-15",
    body: "Happy Tour’s black-dress-code Monday at Latin Disco with Yona / Camilo / Soky / Yeffrey / Tanque — cover in door, RSV 849-885-7027; not Thursday gogo and not Twenty’s AfterGlow later in December.",
    localized: {
      es: "Lunes de dress code black de Happy Tour en Latin Disco con Yona / Camilo / Soky / Yeffrey / Tanque — cover in door, RSV 849-885-7027; no es el gogo de jueves ni AfterGlow en Twenty más adelante en diciembre.",
      fr: "Lundi dress code black de Happy Tour au Latin Disco avec Yona / Camilo / Soky / Yeffrey / Tanque — cover in door, RSV 849-885-7027 ; pas le gogo du jeudi ni AfterGlow au Twenty plus tard en décembre.",
    },
    priceFeel: "varies",
    priceNote: "Cover in door — RSV +1 849-885-7027 · @happytour02",
    priceNoteLocalized: {
      es: "Cover in door — RSV +1 849-885-7027 · @happytour02",
      fr: "Cover in door — RSV +1 849-885-7027 · @happytour02",
    },
    attribution: "POP research · @happytour02 La Fucking Vibra 2 flyer",
    researchNotes:
      "Editor flyer + IG @happytour02 — 15 Dic 2026; Latin Disco; dress code black; DJ lineup; RSV 849.885.7027. photoTags djsoky.",
    updatedAt: "2026-11-24T15:45:00.000Z",
  },
  {
    eventId: "twenty-disco-afterglow-birthday-2026-12-27",
    body: "Kamil & Sprewell birthday AfterGlow at Twenty inside Playa Dorada Mall — BSM × Santana neon night; reserve 849-319-4858, and don’t pin Latin Disco across town.",
    localized: {
      es: "Cumpleaños AfterGlow de Kamil & Sprewell en Twenty dentro de Playa Dorada Mall — noche neón BSM × Santana; reserva 849-319-4858, y no claves Latin Disco al otro lado de la ciudad.",
      fr: "Anniversaire AfterGlow de Kamil & Sprewell au Twenty dans Playa Dorada Mall — nuit néon BSM × Santana ; réservez 849-319-4858, et n’épinglez pas Latin Disco de l’autre côté de la ville.",
    },
    priceFeel: "varies",
    priceNote: "Reservaciones +1 849-319-4858 · @bsmentertainmentrd",
    priceNoteLocalized: {
      es: "Reservaciones +1 849-319-4858 · @bsmentertainmentrd",
      fr: "Réservations +1 849-319-4858 · @bsmentertainmentrd",
    },
    attribution: "POP research · @bsmentertainmentrd AfterGlow flyer",
    researchNotes:
      "Editor flyer + IG caption — Dic 27; AfterGlow; Kamil & Sprewell Birthday Bash; Twenty Disco; BSM × Santana; 849-319-4858. photoTags whois__kamiii, sssssssokpp, santana_events0.",
    updatedAt: "2026-11-24T16:00:00.000Z",
  },
  {
    eventId: "hendry-fit-boxeo-puntilla-fridays",
    body: "Free Friday 5:30 AM boxing at Anfiteatro La Puntilla with @hendry_fit_ — sunrise Malecón class for all levels, not Cabarete Boxing Club’s evening open sparring; show up ready to move, no cover.",
    localized: {
      es: "Boxeo gratis los viernes a las 5:30 AM en el Anfiteatro La Puntilla con @hendry_fit_ — clase al amanecer en el Malecón para todos los niveles, no el open sparring de noche en Cabarete Boxing Club; llega listo para moverte, sin cover.",
      fr: "Boxe gratuite le vendredi à 5 h 30 à l’Anfiteatro La Puntilla avec @hendry_fit_ — cours au lever du soleil sur le Malecón pour tous niveaux, pas l’open sparring du soir au Cabarete Boxing Club ; venez prêts à bouger, sans cover.",
    },
    priceFeel: "free",
    priceNote: "Totalmente gratis — @hendry_fit_ · 5:30 AM Fridays",
    priceNoteLocalized: {
      es: "Totalmente gratis — @hendry_fit_ · viernes 5:30 AM",
      fr: "Totalement gratuit — @hendry_fit_ · vendredis 5 h 30",
    },
    attribution: "POP research · @hendry_fit_ Entrenamiento Aire Libre flyer",
    researchNotes:
      "Editor flyer + IG caption @hendry_fit_ — LOS VIERNES 5:30 AM; Anfiteatro La Puntilla; clase de boxeo; totalmente gratis; all levels. Venue anfiteatro-la-puntilla. Weekly recurrenceDay 5.",
    updatedAt: "2026-11-24T16:30:00.000Z",
  },
  {
    eventId: "grounds-bazar-navideno-2026-12-05",
    body: "Saturday Christmas makers market at The Grounds on Carretera Montellano 10 AM–7 PM — coffee-and-community stalls inland, not Bazar Alnier at Parque de la Libertad the same weekend; free to browse, pay stall-by-stall.",
    localized: {
      es: "Mercado navideño de makers el sábado en The Grounds en Carretera Montellano 10 AM–7 PM — puestos de café y comunidad tierra adentro, no Bazar Alnier en Parque de la Libertad el mismo fin de semana; gratis para recorrer, paga puesto a puesto.",
      fr: "Marché de Noël makers le samedi au The Grounds sur Carretera Montellano 10 h–19 h — stands café-communauté à l’intérieur, pas Bazar Alnier au Parque de la Libertad le même week-end ; gratuit pour flâner, payez stand par stand.",
    },
    priceFeel: "free",
    priceNote: "Free entry · stalls pay-as-you-go · @the.grounds.dr",
    priceNoteLocalized: {
      es: "Entrada gratis · puestos por compra · @the.grounds.dr",
      fr: "Entrée gratuite · stands à l’achat · @the.grounds.dr",
    },
    attribution: "POP research · @the.grounds.dr Bazar Navideño flyer",
    researchNotes:
      "Editor flyer + IG caption @the.grounds.dr — Sáb 5 Dic 10 AM–7 PM; Bazar Navideño; emprendedores locales; Carretera Montellano. Same weekend as bazar-alnier-por-siempre-2026-12-05. ageHint family.",
    updatedAt: "2026-11-24T17:00:00.000Z",
  },
  {
    eventId: "manny-ultimo-del-ano-2026-12-07",
    body: "Manny’s 15-day El Último Del Año outdoor block runs 7–21 Dec for RD$2,000 — confirm the beach meet via @mannythetrainer; it’s not Cabarete Boxing Club’s Friday sparring or Hendry Fit’s free La Puntilla mornings.",
    localized: {
      es: "El bloque outdoor El Último Del Año de Manny corre del 7–21 dic por RD$2,000 — confirma el punto en la playa con @mannythetrainer; no es el sparring del viernes en Cabarete Boxing Club ni las mañanas gratis de Hendry Fit en La Puntilla.",
      fr: "Le bloc outdoor El Último Del Año de Manny court du 7–21 déc. pour RD$2,000 — confirmez le point plage via @mannythetrainer ; ce n’est pas le sparring du vendredi au Cabarete Boxing Club ni les matins gratuits Hendry Fit à La Puntilla.",
    },
    priceFeel: "budget",
    priceNote: "RD$2,000 · reserva (809) 614-5354 · @mannythetrainer",
    priceNoteLocalized: {
      es: "RD$2,000 · reserva (809) 614-5354 · @mannythetrainer",
      fr: "RD$2,000 · réservation (809) 614-5354 · @mannythetrainer",
    },
    attribution: "POP research · @mannythetrainer El Último Del Año flyer + caption",
    researchNotes:
      "Editor flyer + IG @mannythetrainer — EL ÚLTIMO DEL AÑO; 7–21 DIC 2026; ENTRENAMIENTO AL AIRE LIBRE; RD$2,000; (809) 614-5354; no fixed pin — Cabarete meet via IG. No venue seed.",
    updatedAt: "2026-11-24T17:30:00.000Z",
  },
  {
    eventId: "natalija-tumpej-aura-2026-11-26",
    body: "Thursday 8 PM Natalija Tumpej at Aura on Calle Principal — tables via +1 829-787-0140; beach-club live set, not Natura’s Thanksgiving Josh Sax dinner the same evening.",
    localized: {
      es: "Jueves 8 PM Natalija Tumpej en Aura en Calle Principal — mesas vía +1 829-787-0140; set live de beach club, no la cena Thanksgiving con Josh Sax en Natura esa misma noche.",
      fr: "Jeudi 20 h Natalija Tumpej à Aura sur Calle Principal — tables via +1 829-787-0140 ; set live beach club, pas le dîner Thanksgiving Josh Sax à Natura le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — +1 829-787-0140 / @auracabarete",
    priceNoteLocalized: {
      es: "Cover por confirmar — +1 829-787-0140 / @auracabarete",
      fr: "Cover à confirmer — +1 829-787-0140 / @auracabarete",
    },
    attribution: "POP research · @auracabarete Natalija Tumpej LIVE MUSIC flyer",
    researchNotes:
      "Editor flyer — aura; Natalija Tumpej LIVE MUSIC; Thu 26 Nov 2026 8 PM (user-confirmed). Same night as natura-cabana-thanksgiving-josh-sax-2026-11-26 + disco-club-gogo-dancers-2026-11-26.",
    updatedAt: "2026-11-24T18:30:00.000Z",
  },
  {
    eventId: "the-last-drink-sabado-negro-yosma-2026-11-29",
    body: "Sábado Negro at The Last Drink by Puente de la Guinea with DJ Yosma — RD$100 cover and printed drink specials 8–9:30 PM; street-bar black Saturday, not Chameleon’s Yosma Sunday or Catalina’s Nicole Espinal afternoon the same date.",
    localized: {
      es: "Sábado Negro en The Last Drink junto al Puente de la Guinea con DJ Yosma — cover RD$100 y especiales impresos 8–9:30 PM; sábado negro de street-bar, no el domingo de Yosma en Chameleon ni la tarde de Nicole Espinal en Catalina la misma fecha.",
      fr: "Sábado Negro au The Last Drink près du Puente de la Guinea avec DJ Yosma — cover RD$100 et specials imprimés 20 h–21 h 30 ; samedi noir street-bar, pas le dimanche Yosma à Chameleon ni l’après-midi Nicole Espinal à Catalina le même jour.",
    },
    priceFeel: "budget",
    priceNote: "Cover RD$100 · One/Presidente peq RD$75 · @the_last_drink_pop",
    priceNoteLocalized: {
      es: "Cover RD$100 · One/Presidente peq RD$75 · @the_last_drink_pop",
      fr: "Cover RD$100 · One/Presidente peq RD$75 · @the_last_drink_pop",
    },
    attribution: "POP research · @the_last_drink_pop Sábado Negro DJ Yosma flyer",
    researchNotes:
      "Editor flyer — SÁBADO NEGRO; Music By DJ YOSMA; Cover $100 p/p; De 8:pm A 9:30pm; One peq 75, Presidente Light peq 75, Corona 100, Hooka 300 toda la noche; Puente de la guinea. No calendar day printed — seeded next Sat 29 Nov 2026. photoTags djyosma.",
    updatedAt: "2026-11-24T18:15:00.000Z",
  },
  {
    eventId: "nicole-espinal-rancho-catalina-2026-11-29",
    body: "Sunday 2:30 PM ranch live with Nicole Espinal — no-cover El Cupey lunch slot like Euridis Mena the week before; book a table for the set with the meal, not Ground Zero’s Gala Night Love Love later that night.",
    localized: {
      es: "Domingo 2:30 PM de live en el rancho con Nicole Espinal — el mismo slot sin cover de almuerzo en El Cupey que Euridis Mena la semana anterior; reserva mesa si quieres el set con la comida, no el Gala Night Love Love de Ground Zero más tarde esa noche.",
      fr: "Dimanche 14 h 30 live au ranch avec Nicole Espinal — même créneau déjeuner sans cover à El Cupey qu’Euridis Mena la semaine d’avant ; réservez une table pour le set avec le repas, pas le Gala Night Love Love de Ground Zero plus tard le même soir.",
    },
    priceFeel: "free",
    priceNote: "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — vous payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · Nicole Espinal flyer",
    researchNotes:
      "Editor flyer — Dom 29 Nov 2026 2:30 PM; Nicole Espinal; NO COVER; Rancho La Catalina Restaurant. Same Sunday as Ground Zero Gala + HECHO AQUÍ Hill van Gogh.",
    updatedAt: "2026-11-24T18:00:00.000Z",
  },
  {
    eventId: "hecho-aqui-hill-van-gogh-2026-11-29",
    body: "Sunday 11 AM HECHO AQUÍ visit at Casa Museo Hill van Gogh on Callejón de la Loma — private artist house, not a gallery pin and not Cuevas del Choco; program hub is the CREA inauguration listing.",
    localized: {
      es: "Visita HECHO AQUÍ el domingo a las 11 AM en Casa Museo Hill van Gogh en el Callejón de la Loma — casa-taller privada, no una galería con pin ni Cuevas del Choco; el hub del programa es la inauguración en CREA.",
      fr: "Visite HECHO AQUÍ dimanche à 11 h à Casa Museo Hill van Gogh sur le Callejón de la Loma — maison-atelier privée, pas une galerie avec pin ni Cuevas del Choco ; le hub du programme est l’inauguration à CREA.",
    },
    priceFeel: "free",
    priceNote: "Free invitation · Callejón de la Loma · part of HECHO AQUÍ IV",
    priceNoteLocalized: {
      es: "Invitación gratis · Callejón de la Loma · parte de HECHO AQUÍ IV",
      fr: "Invitation gratuite · Callejón de la Loma · dans HECHO AQUÍ IV",
    },
    attribution:
      "POP research · HECHO AQUÍ Casa Museo Hill van Gogh invitation flyer",
    researchNotes:
      "Editor flyer + invitation text — Dom 29 Nov 2026 11:00 AM; Casa Museo Hill van Gogh; Callejón de la Loma; IV Edición HECHO AQUÍ; no official venue seed (private house).",
    updatedAt: "2026-11-24T17:45:00.000Z",
  },
  {
    eventId: "hecho-aqui-boxing-club-martin-lopez-2026-11-28",
    body: "Saturday 5:30 PM HECHO AQUÍ audiovisual night with Martín López at Cabarete Boxing Club on Callejón de la Loma — not CREA’s 21 Nov inauguration and not Hill van Gogh on 29 Nov; free welcome, pin the gym alley.",
    localized: {
      es: "Sábado 5:30 PM de HECHO AQUÍ audiovisual con Martín López en Cabarete Boxing Club en el Callejón de la Loma — no es la inauguración de CREA del 21 nov ni Hill van Gogh el 29; bienvenida gratis, clava el callejón del gym.",
      fr: "Samedi 17 h 30 HECHO AQUÍ audiovisuel avec Martín López au Cabarete Boxing Club sur le Callejón de la Loma — pas l’inauguration CREA du 21 nov. ni Hill van Gogh le 29 ; accueil gratuit, épinglez l’allée du gym.",
    },
    priceFeel: "free",
    priceNote: "Free invitation · @cabareteboxingclub · HECHO AQUÍ IV",
    priceNoteLocalized: {
      es: "Invitación gratis · @cabareteboxingclub · HECHO AQUÍ IV",
      fr: "Invitation gratuite · @cabareteboxingclub · HECHO AQUÍ IV",
    },
    attribution: "POP research · @cabareteboxingclub HECHO AQUÍ / Martín López flyer + caption",
    researchNotes:
      "Editor flyer + IG captions — Sáb 28 Nov 2026 5:30 PM; Callejón de la Loma; Martín López imagen en movimiento; IV Edición HECHO AQUÍ; todos bienvenidos.",
    updatedAt: "2026-11-25T21:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-sebastian-crozz-2026-11-28",
    body: "Saturday Sebastián Crozz on Luis Ginebra #45 — RSVP (809) 781-8677; same night as Aura Galactic Nights and HECHO AQUÍ Boxing Club, different room.",
    localized: {
      es: "Sábado Sebastián Crozz en Luis Ginebra #45 — RSVP (809) 781-8677; misma noche que Galactic Nights de Aura y HECHO AQUÍ Boxing Club, otra sala.",
      fr: "Samedi Sebastián Crozz au 45 Luis Ginebra — RSVP (809) 781-8677 ; même nuit que Galactic Nights d’Aura et HECHO AQUÍ Boxing Club, autre salle.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677 / @ambarloungepop",
      fr: "Cover à confirmer — RSVP (809) 781-8677 / @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop Sebastián Crozz Sábado 28 flyer",
    researchNotes:
      "Editor flyer — SÁBADO 28; SEBASTIÁN CROZZ; Ambar Lounge. Month confirmed editor 28 Nov 2026. No cover/start on art.",
    updatedAt: "2026-11-25T20:45:00.000Z",
  },
  {
    eventId: "camara-nueva-cedula-samir-chami-2026-12-02",
    body: "Wednesday 5:30 PM chamber talk on the new cédula with JCE member Samir Chami Isa at Beller No. 17 — for members/allies and family paperwork, not a nightlife door.",
    localized: {
      es: "Miércoles 5:30 PM charla de la Cámara sobre la nueva cédula con el miembro de la JCE Samir Chami Isa en Beller No. 17 — para socios/aliados y trámites familiares, no una puerta de nightlife.",
      fr: "Mercredi 17 h 30 conférence Chambre sur la nouvelle cédula avec le membre JCE Samir Chami Isa au 17 Beller — pour membres/alliés et démarches familiales, pas une porte nightlife.",
    },
    priceFeel: "varies",
    priceNote: "Confirm signup · @camarapuertoplata / +1 809-586-2390",
    priceNoteLocalized: {
      es: "Confirma inscripción · @camarapuertoplata / +1 809-586-2390",
      fr: "Confirmez l’inscription · @camarapuertoplata / +1 809-586-2390",
    },
    attribution: "POP research · @camarapuertoplata Nueva Cédula / Samir Chami Isa flyer + caption",
    researchNotes:
      "Editor flyer + IG — Mié 2 Dic 2026 5:30 PM; Samir Chami Isa; JCE; Salón de Eventos Cámara; members + family.",
    updatedAt: "2026-11-25T20:30:00.000Z",
  },
  {
    eventId: "ocean-world-terrace-graduation-bash-day-2026-12-04",
    body: "Friday noon–6 PM O&M graduate day at Ocean World Terrace — welcome drink, photo booth, 360 video; WhatsApp tables +1 829-521-9736. Night Rubio + Manon RD$1,000 is the separate evening listing.",
    localized: {
      es: "Viernes mediodía–6 PM día de egresados O&M en Ocean World Terrace — bebida de bienvenida, photo booth, video 360; mesas WhatsApp +1 829-521-9736. La noche Rubio + Manon RD$1,000 es el listado aparte.",
      fr: "Vendredi midi–18 h journée diplômés O&M à Ocean World Terrace — boisson de bienvenue, photo booth, vidéo 360 ; tables WhatsApp +1 829-521-9736. La soirée Rubio + Manon RD$1,000 est la fiche séparée.",
    },
    priceFeel: "varies",
    priceNote: "Day tables WA +1 829-521-9736 · night is separate RD$1,000 listing",
    priceNoteLocalized: {
      es: "Mesas de día WA +1 829-521-9736 · la noche es el listado aparte RD$1,000",
      fr: "Tables de jour WA +1 829-521-9736 · la nuit est la fiche séparée RD$1,000",
    },
    attribution: "POP research · @oceanworldterrace Graduation Bash / O&M day flyer + caption",
    researchNotes:
      "Editor flyer + caption — Vie 4 Dic 2026; day 12–6 PM O&M; welcome drink, photo booth, 360 12–5; night Rubio+Manon RD$1000 already seeded separately.",
    updatedAt: "2026-11-25T20:15:00.000Z",
  },
  {
    eventId: "esd-christmas-kids-flea-market-2026-12-05",
    body: "Saturday 10 AM kids flea market on the ESD Bombita campus — stand RD$200 (free for ESD families) via +33 6 14 17 89 12; open to everyone for preloved toys and clothes, not a Cabarete beach brunch.",
    localized: {
      es: "Sábado 10 AM flea market kids en el campus ESD Bombita — stand RD$200 (gratis familias ESD) vía +33 6 14 17 89 12; abierto a todos por juguetes y ropa de segunda, no un brunch de playa en Cabarete.",
      fr: "Samedi 10 h flea market kids sur le campus ESD Bombita — stand RD$200 (gratuit familles ESD) via +33 6 14 17 89 12 ; ouvert à tous pour jouets et vêtements d’occasion, pas un brunch plage à Cabarete.",
    },
    priceFeel: "budget",
    priceNote: "Stand RD$200 · free for ESD families · school +1 849-451-5893",
    priceNoteLocalized: {
      es: "Stand RD$200 · gratis familias ESD · escuela +1 849-451-5893",
      fr: "Stand RD$200 · gratuit familles ESD · école +1 849-451-5893",
    },
    attribution: "POP research · @europeanschooldr Christmas Kids Flea Market flyer + caption",
    researchNotes:
      "Editor flyer + caption — Sáb 5 Dic 2026 10 AM; ESD Bombita; RD$200 stands; free ESD families; French WA +33614178912; ageHint family.",
    updatedAt: "2026-11-25T20:00:00.000Z",
  },
  {
    eventId: "bellas-artes-muestra-didactica-navidad-2026-12-10",
    body: "Wednesday 5 PM student piano/flute concert and visual-arts show at Separación & Beller — free public Christmas didactic showcase, not a Luis Ginebra club door.",
    localized: {
      es: "Miércoles 5 PM concierto de piano/flauta y muestra de artes visuales de estudiantes en Separación y Beller — muestra didáctica navideña pública gratis, no una puerta de club en Luis Ginebra.",
      fr: "Mercredi 17 h concert piano/flûte et expo arts visuels d’élèves à Separación & Beller — vitrine didactique de Noël publique gratuite, pas une porte club Luis Ginebra.",
    },
    priceFeel: "free",
    priceNote: "Open to the public · (809) 801-7825 / @defaebellasartesrd",
    priceNoteLocalized: {
      es: "Abierta al público · (809) 801-7825 / @defaebellasartesrd",
      fr: "Ouverte au public · (809) 801-7825 / @defaebellasartesrd",
    },
    attribution: "POP research · @defaebellasartesrd Muestra Didáctica Navideña flyer + caption",
    researchNotes:
      "Editor flyer + caption — 10 Dic 2026 5 PM; piano/flauta + artes visuales; Separación esq Beller; abierta al público; ageHint family.",
    updatedAt: "2026-11-25T19:45:00.000Z",
  },
  {
    eventId: "kite-street-son-de-keka-navidad-2026-12-12",
    body: "Saturday 6 PM Christmas dance with El Son de Keka under the chichiguas on Calle Sánchez — centro histórico hang, not Umbrella Street and not BLANCO the next Saturday.",
    localized: {
      es: "Sábado 6 PM baile navideño con El Son de Keka bajo las chichiguas en Calle Sánchez — hang del centro histórico, no Calle de las Sombrillas ni BLANCO el sábado siguiente.",
      fr: "Samedi 18 h danse de Noël avec El Son de Keka sous les cerfs-volants sur Calle Sánchez — hang du centre historique, pas Umbrella Street ni BLANCO le samedi suivant.",
    },
    priceFeel: "varies",
    priceNote: "Confirm doors · @kitestreetpop / +1 809-769-8732",
    priceNoteLocalized: {
      es: "Confirma puertas · @kitestreetpop / +1 809-769-8732",
      fr: "Confirmez les portes · @kitestreetpop / +1 809-769-8732",
    },
    attribution: "POP research · @kitestreetpop Navidad El Son de Keka flyer + caption",
    researchNotes:
      "Editor flyer + caption — Sáb 12 Dic 2026 6 PM; El Son de Keka; Kite Street POP / Calle Sánchez.",
    updatedAt: "2026-11-25T19:30:00.000Z",
  },
  {
    eventId: "the-last-drink-alta-gama-junier-lockward-2026-12-12",
    body: "Saturday Alta Gama at The Last Drink by Puente de la Guinea with Junier Lockward — RD$200 cover and beer specials only until 10:30 PM; street-bar energy next to Amin Cid, not Twenty Disco’s Junier Friday.",
    localized: {
      es: "Sábado Alta Gama en The Last Drink junto al Puente de la Guinea con Junier Lockward — cover RD$200 y especiales de cerveza solo hasta 10:30 PM; energía street-bar al lado de Amin Cid, no el viernes de Junier en Twenty Disco.",
      fr: "Samedi Alta Gama au The Last Drink près du Puente de la Guinea avec Junier Lockward — cover RD$200 et spéciales bière seulement jusqu’à 22 h 30 ; énergie street-bar à côté d’Amin Cid, pas le vendredi Junier à Twenty Disco.",
    },
    priceFeel: "budget",
    priceNote: "Cover RD$200 · beer peq RD$25 until 10:30 PM · hookah RD$400",
    priceNoteLocalized: {
      es: "Cover RD$200 · cerveza peq RD$25 hasta 10:30 PM · hookah RD$400",
      fr: "Cover RD$200 · bière peq RD$25 jusqu’à 22 h 30 · hookah RD$400",
    },
    attribution: "POP research · The Last Drink Party Alta Gama flyer",
    researchNotes:
      "Editor flyer — Sáb 12 Dic; The Last Drink / Puente de la Guinea; DJ Junier Lockward; cover $200; Presidente Light / One peq $25 9–10:30 PM; hookah $400 toda la noche; @the_last_drink_pop.",
    updatedAt: "2026-12-09T02:30:00.000Z",
  },
  {
    eventId: "leos-banana-nye-saul-tower-2026-12-31",
    body: "New Year’s Eve from 8 PM on Leo’s Banana bay terrace with DJ Saúl Tower (80s/90s) plus fireworks — reserve +1 829-993-4971; El Batey dinner-party energy, not Aura Gatsby or Hard Rock Hits the same night.",
    localized: {
      es: "Año Nuevo desde las 8 PM en la terraza de Leo’s Banana con DJ Saúl Tower (80s/90s) y fuegos — reserva +1 829-993-4971; energía de cena-fiesta en El Batey, no Aura Gatsby ni Hard Rock Hits esa misma noche.",
      fr: "Nouvel An dès 20 h sur la terrasse de Leo’s Banana avec DJ Saúl Tower (années 80/90) et feux — réservez +1 829-993-4971 ; énergie dîner-fête à El Batey, pas Aura Gatsby ni Hard Rock Hits la même nuit.",
    },
    priceFeel: "varies",
    priceNote: "Reservations +1 829-993-4971 · leosbananarest@gmail.com",
    priceNoteLocalized: {
      es: "Reservas +1 829-993-4971 · leosbananarest@gmail.com",
      fr: "Réservations +1 829-993-4971 · leosbananarest@gmail.com",
    },
    attribution: "POP research · Leo's Banana NYE flyer + IG caption",
    researchNotes:
      "Editor flyer + IG @leosbananabarandrestaurant — Thu 31 Dec 2026 from 8 PM; DJ Saúl Tower; 80s & 90s; fireworks; high-end menu; Calle Coral Antiguo Hotel Sosúa Bay; reserve 829-993-4971 / leosbananarest@gmail.com. Note flyer phone 4971 vs older Leo's seeds 4071.",
    updatedAt: "2026-12-09T02:00:00.000Z",
  },
  {
    eventId: "efata-music-show-2026-12-18",
    body: "Friday 8 PM jazz–gospel–cinema show in the Hotel Emotions salon at Playa Dorada — buy on Uepa/CCN before you Uber; family-friendly concert energy, not Malecón club night the same Friday at 037 Narciso.",
    localized: {
      es: "Viernes 8 PM show de jazz–gospel–cine en el salón de Hotel Emotions en Playa Dorada — compra en Uepa/CCN antes del Uber; energía de concierto familiar, no noche de club en el Malecón el mismo viernes con Narciso en 037.",
      fr: "Vendredi 20 h show jazz–gospel–cinéma au salon Hotel Emotions à Playa Dorada — achetez sur Uepa/CCN avant l’Uber ; énergie concert familiale, pas une nuit club sur le Malecón le même vendredi avec Narciso au 037.",
    },
    priceFeel: "varies",
    priceNote: "Uepa Tickets / CCN Nacional & Jumbo · Hotel Emotions +1 809-320-6226",
    priceNoteLocalized: {
      es: "Uepa Tickets / CCN Nacional y Jumbo · Hotel Emotions +1 809-320-6226",
      fr: "Uepa Tickets / CCN Nacional et Jumbo · Hotel Emotions +1 809-320-6226",
    },
    attribution: "POP research · EFATA Music Show flyer + Uepa listing",
    researchNotes:
      "Editor flyer + Uepa listaEventos + press — Vie 18 Dic 2026 8 PM; Hotel Emotions salón de eventos, Playa Dorada; Jazz | Gospel | Música de cine; boletas Uepa/CCN/Nacional/Jumbo/Merca; +1 809-320-6226; family-friendly.",
    updatedAt: "2026-12-09T01:00:00.000Z",
  },
  {
    eventId: "aura-blanco-camilo-taveras-2026-12-19",
    body: "Saturday 9 PM BLANCO at La Lola on the Malecón — North Side moved the bill from Aura; same Yona Ramz, Camilo Taveras, and Joaco Venegas lineup. Last Chance RD$1,300 on TIX, extra tables via +1 849-263-1109. TIX still says Aura / 8 PM, so follow North Side’s La Lola update. Not Mecla’o’s Aniversario #9 the same night.",
    localized: {
      es: "Sábado 9 PM BLANCO en La Lola en el Malecón — North Side movió el cartel desde Aura; mismo lineup Yona Ramz, Camilo Taveras y Joaco Venegas. Last Chance RD$1,300 en TIX, mesas extras vía +1 849-263-1109. TIX todavía dice Aura / 8 PM, así que sigue la actualización de North Side a La Lola. No es el Aniversario #9 de Mecla’o la misma noche.",
      fr: "Samedi 21 h BLANCO à La Lola sur le Malecón — North Side a déplacé l’affiche depuis Aura ; même lineup Yona Ramz, Camilo Taveras et Joaco Venegas. Last Chance RD$1,300 sur TIX, tables extra via +1 849-263-1109. TIX indique encore Aura / 20 h, suivez donc la mise à jour North Side vers La Lola. Pas l’Aniversario #9 de Mecla’o le même soir.",
    },
    priceFeel: "moderate",
    priceNote: "Last Chance RD$1,300 on TIX · extra tables +1 849-263-1109 · @northsiderd_",
    priceNoteLocalized: {
      es: "Last Chance RD$1,300 en TIX · mesas extras +1 849-263-1109 · @northsiderd_",
      fr: "Last Chance RD$1,300 sur TIX · tables extra +1 849-263-1109 · @northsiderd_",
    },
    attribution: "POP research · North Side BLANCO venue-move posts + TIX",
    researchNotes:
      "IG @northsiderd_ aviso 19 Dec — trasladar BLANCO a La Lola Beach Club; caption Que placer volver a casa @lalolabeachclub. Follow-up: See u tonight @lalolabeachclub a partir de las 9:00pm; mesas y muebles extras 849-263-1109. New flyer logos Camilo Taveras / North Side / La Lola beach; Yona Ramz | Camilo Taveras | Joaco Venegas; opening Elkin Rodriguez B2B Fernando Duran; 19|12|26; Brugal / Red Bull. TIX v3.tix.do/events/blanco still lists Aura Beach Club Cabarete / 8:00 PM; Early Bird / Second Chance / 3er Chance sold out; Last Chance RD$1,300. Existing La Lola pin 19.789103,-70.669808.",
    updatedAt: "2026-12-19T14:30:00.000Z",
  },
  {
    eventId: "green-one-xmas-pajama-brunch-2026-12-19",
    body: "Saturday 11 AM pajama brunch on the Green One Playa Dorada pool deck — RSVP by 10 Dec; gated residential access, not BLANCO at La Lola that night.",
    localized: {
      es: "Sábado 11 AM pajama brunch en el deck de piscina de Green One Playa Dorada — RSVP antes del 10 dic; acceso residencial controlado, no el BLANCO de La Lola esa noche.",
      fr: "Samedi 11 h pajama brunch sur le deck piscine de Green One Playa Dorada — RSVP avant le 10 déc. ; accès résidentiel contrôlé, pas le BLANCO de La Lola le soir.",
    },
    priceFeel: "varies",
    priceNote: "RSVP by 10 Dec · +1 829-521-8298 · greenoneplayadorada.com",
    priceNoteLocalized: {
      es: "RSVP antes del 10 dic · +1 829-521-8298 · greenoneplayadorada.com",
      fr: "RSVP avant le 10 déc. · +1 829-521-8298 · greenoneplayadorada.com",
    },
    attribution: "POP research · Green One XMAS Pajama Brunch flyer",
    researchNotes:
      "Editor flyer — 19 Dic 2026 11 AM; Green One Sports Bar; RSVP a más tardar 10 Dic 2026.",
    updatedAt: "2026-11-25T19:00:00.000Z",
  },
  {
    eventId: "natura-market-holiday-2026-12-20",
    body: "Sunday 4–8:30 PM holiday market at Natura Cabana with Beach Santa and free entry (dogs on leash) — later and festively themed versus the first-Sunday daytime market series.",
    localized: {
      es: "Domingo 4–8:30 PM mercado holiday en Natura Cabana con Beach Santa y entrada gratis (perros con correa) — más tarde y más festivo que la serie diurna del primer domingo.",
      fr: "Dimanche 16 h–20 h 30 marché holiday à Natura Cabana avec Beach Santa et entrée gratuite (chiens en laisse) — plus tard et plus festif que la série diurne du premier dimanche.",
    },
    priceFeel: "free",
    priceNote: "Free entry — pay stall-by-stall; +1 849-214-7010 / @naturacabana",
    priceNoteLocalized: {
      es: "Entrada gratis — pagas puesto por puesto; +1 849-214-7010 / @naturacabana",
      fr: "Entrée gratuite — payez stand par stand ; +1 849-214-7010 / @naturacabana",
    },
    attribution: "POP research · Natura Market! Holiday Edition flyer",
    researchNotes:
      "Editor flyer — Sun Dec 20 4–8:30 PM; Holiday Edition; free entry; dogs on leash; Beach Santa; Perla Marina Cabarete; ageHint family.",
    updatedAt: "2026-11-25T18:45:00.000Z",
  },
  {
    eventId: "twenty-disco-ladies-night-2026-11-26",
    body: "Thursday Ladies Night at the Playa Dorada Mall disco — Baileys + Midoris gratis para ellas on the flyer; confirm men’s cover on @twenty_disco_lounge before you promise a free night for the whole group.",
    localized: {
      es: "Ladies Night del jueves en el disco del mall de Playa Dorada — Baileys + Midoris gratis para ellas en el flyer; confirma cover de ellos en @twenty_disco_lounge antes de prometer noche gratis para todo el grupo.",
      fr: "Ladies Night du jeudi au disco du mall Playa Dorada — Baileys + Midoris gratuits pour elles sur l’affiche ; confirmez le cover hommes sur @twenty_disco_lounge avant de promettre une soirée gratuite pour tout le groupe.",
    },
    priceFeel: "varies",
    priceNote: "Ladies Baileys + Midoris free — cover TBA · @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Baileys + Midoris gratis para ellas — cover por confirmar · @twenty_disco_lounge",
      fr: "Baileys + Midoris gratuits pour elles — cover à confirmer · @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Ladies Night flyer + caption",
    researchNotes:
      "Editor flyer + IG caption — Jue 26 Nov 2026; LADIES Night; Baileys y Midoris gratis para ellas; Playa Dorada Mall. No start time or general cover on art.",
    updatedAt: "2026-11-25T21:30:00.000Z",
  },
  {
    eventId: "twenty-disco-friday-junier-lockward-2026-11-27",
    body: "Friday Junier Lockward live at Twenty in Playa Dorada Mall — same night as Latin Disco’s free White Party downtown; confirm cover on @twenty_disco_lounge before you treat the mall door as walk-in free.",
    localized: {
      es: "Viernes Junier Lockward en vivo en Twenty en Playa Dorada Mall — misma noche que la White Party gratis de Latin Disco en el centro; confirma cover en @twenty_disco_lounge antes de tratar la puerta del mall como walk-in gratis.",
      fr: "Vendredi Junier Lockward live au Twenty dans Playa Dorada Mall — même nuit que la White Party gratuite de Latin Disco en ville ; confirmez le cover sur @twenty_disco_lounge avant de traiter la porte mall comme walk-in gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Cover por confirmar — @twenty_disco_lounge",
      fr: "Cover à confirmer — @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Friday Night / Junier Lockward flyer",
    researchNotes:
      "Editor flyer — Vie 27 Nov 2026; FRIDAY night; LIVE PERFORMANCE JUNIER LOCKWARD; Playa Dorada Mall. No cover/start on art. Same Fri as latin-disco-white-party-flaco-mc.",
    updatedAt: "2026-11-25T21:15:00.000Z",
  },
  {
    eventId: "twenty-disco-flashback-2017-2026-11-28",
    body: "Saturday FLASHBACK 2017 at Playa Dorada Mall with Soky & DJHON — throwback set after Friday’s Junier Lockward night; cover isn’t on the flyer, so pin @twenty_disco_lounge before you treat the mall door as walk-in free.",
    localized: {
      es: "Sábado FLASHBACK 2017 en Playa Dorada Mall con Soky y DJHON — set throwback después del viernes de Junier Lockward; el cover no está en el flyer, así que pin @twenty_disco_lounge antes de tratar la puerta del mall como walk-in gratis.",
      fr: "Samedi FLASHBACK 2017 à Playa Dorada Mall avec Soky & DJHON — set throwback après le vendredi Junier Lockward ; le cover n’est pas sur l’affiche, donc épinglez @twenty_disco_lounge avant de traiter la porte mall comme walk-in gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @twenty_disco_lounge · @djsoky @djhxnparra",
    priceNoteLocalized: {
      es: "Cover por confirmar — @twenty_disco_lounge · @djsoky @djhxnparra",
      fr: "Cover à confirmer — @twenty_disco_lounge · @djsoky @djhxnparra",
    },
    attribution: "POP research · FLASHBACK 2017 flyer + IG caption (Soky & DJHON)",
    researchNotes:
      "Editor flyer + IG caption @ruddydelossantos_ / @twenty_disco_lounge — Sáb 28 Nov 2026; FLASHBACK 2017; LIVE PERFORMANCE SOKY & DJHON; Playa Dorada Mall. Handles @djsoky @djhxnparra. No cover/start on art. Theme year 2017, event year 2026.",
    updatedAt: "2026-11-26T15:00:00.000Z",
  },
  {
    eventId: "galerias-padel-oceano-limpio-2026-11-28",
    body: "Sat–Sun 8 AM charity padel at Galerías on Luis Ginebra for Fundación Océano Limpio — RD$6,000/person, WhatsApp +1 809-543-7538 before spots go; not Ambar Crozz or HECHO AQUÍ Boxing Club the same Saturday night.",
    localized: {
      es: "Sáb–dom 8 AM pádel solidario en Galerías en Luis Ginebra para Fundación Océano Limpio — RD$6,000/persona, WhatsApp +1 809-543-7538 antes de que se llenen los cupos; no es Crozz en Ambar ni HECHO AQUÍ Boxing Club el sábado por la noche.",
      fr: "Sam–dim 8 h padel solidaire à Galerías sur Luis Ginebra pour Fundación Océano Limpio — RD$6,000/personne, WhatsApp +1 809-543-7538 avant saturation ; pas Crozz à Ambar ni HECHO AQUÍ Boxing Club le samedi soir.",
    },
    priceFeel: "upscale",
    priceNote: "RD$6,000 per person · WA +1 809-543-7538 · limited spots",
    priceNoteLocalized: {
      es: "RD$6,000 por persona · WA +1 809-543-7538 · cupos limitados",
      fr: "RD$6,000 par personne · WA +1 809-543-7538 · places limitées",
    },
    attribution:
      "POP research · @galeriaspadelclub Torneo Océano Limpio flyer + caption",
    researchNotes:
      "Editor flyer + IG — 28–29 Nov 2026 from 8 AM; Fundación Océano Limpio; 8 pairs/category; RD$6000 pp; prizes US$1000/500; WA +1 809-543-7538 / +54 911-6855-7319; Bridge Markets.",
    updatedAt: "2026-11-25T21:45:00.000Z",
  },
  {
    eventId: "lokuras-pop-caballitos-padre-jr-2026-12-06",
    body: "Free Sunday típico at Lokura's on Juan Bosch #11 — El Caballito de Mao & Jr from 6 PM with 2x1 on the bill; centro café-bar night, not Twenty or Grand Prix Caballitos and not Friday karaoke here.",
    localized: {
      es: "Típico gratis el domingo en Lokura's en Juan Bosch #11 — El Caballito de Mao y Jr desde las 6 PM con 2x1 en el cartel; noche de café-bar en el centro, no Caballitos en Twenty o Grand Prix ni el karaoke de viernes aquí.",
      fr: "Típico gratuit le dimanche chez Lokura's sur Juan Bosch #11 — El Caballito de Mao & Jr dès 18 h avec 2x1 à l’affiche ; soirée café-bar en centro, pas les Caballitos Twenty ou Grand Prix ni le karaoke du vendredi ici.",
    },
    priceFeel: "free",
    priceNote: "Free entry · drinks/picadera on you — @lokuraspop",
    priceNoteLocalized: {
      es: "Entrada gratis · tragos/picadera por tu cuenta — @lokuraspop",
      fr: "Entrée gratuite · verres/picadera à votre charge — @lokuraspop",
    },
    attribution: "POP research · @lokuraspop El Padre & El Jr flyer + caption",
    researchNotes:
      "Editor flyer + IG @lokuraspop — Domingo 6 de diciembre desde 6:00 PM; El Caballito de Mao y El Caballito Jr; fiesta típica totalmente GRATIS; 2x1; Calle Profesor Juan Bosch No. 11. Distinct from Twenty / Grand Prix / Vinoteca Caballitos nights and lokuras Friday karaoke.",
    updatedAt: "2026-11-26T19:00:00.000Z",
  },
  {
    eventId: "cab-skateboarding-mini-ramp-jam-2026-12-12",
    body: "Saturday 4 PM mini-ramp jam + CAB skate demo on Encuentro sand during Dominican Surf Festival week — beach skate side day, not Parallel’s Friday Surfskate Fest (RD$300 / Groms–Adults) and not the ocean heats alone; cover isn’t printed so check @cabareteskateboarding.",
    localized: {
      es: "Sábado 4 PM mini-ramp jam + demo de skate CAB en la arena de Encuentro durante la semana Dominican Surf Festival — día de skate en la playa, no el Surfskate Fest de Parallel del viernes (RD$300 / Groms–Adults) ni solo los heats de ola; cover no está impreso, checa @cabareteskateboarding.",
      fr: "Samedi 16 h mini-ramp jam + démo skate CAB sur le sable d’Encuentro pendant la semaine Dominican Surf Festival — journée skate plage, pas le Surfskate Fest Parallel du vendredi (RD$300 / Groms–Adults) ni seulement les heats océan ; cover non imprimé, vérifiez @cabareteskateboarding.",
    },
    priceFeel: "varies",
    priceNote: "Price TBA — @cabareteskateboarding · @dominicansurffestival",
    priceNoteLocalized: {
      es: "Precio por confirmar — @cabareteskateboarding · @dominicansurffestival",
      fr: "Prix à confirmer — @cabareteskateboarding · @dominicansurffestival",
    },
    attribution:
      "POP research · @cabareteskateboarding Mini Ramp Jam flyer + caption",
    researchNotes:
      "Editor flyer + IG @cabareteskateboarding — MINI RAMP JAM; DIC. 12 4:00 PM PLAYA ENCUENTRO; CAB. SKATEBOARDING demo; Hard Rock Dominican Surf Festival logos; partners The Spot Exodus / Exodus Surf Shop / PAUER. During DSF 10–13 Dec week; distinct from surfskate-fest-encuentro-2026-12-11.",
    updatedAt: "2026-11-26T20:00:00.000Z",
  },
  {
    eventId: "mi-campito-rebels-gran-party-navideno-2026-12-27",
    body: "Sunday Christmas Gran Party with DJ Flow at Mi Campito’s Vista Alegre pavilion — RD$100 cover, inland Navas west of the city toward Los Hidalgos, not Twenty Afterglow the same night in Playa Dorada Mall; pin +1 849-485-4027 / @micampitobar before you Uber the hills.",
    localized: {
      es: "Gran Party navideño del domingo con DJ Flow en el pabellón de Mi Campito en Vista Alegre — cover RD$100, inland en Navas al oeste de la ciudad hacia Los Hidalgos, no es Afterglow de Twenty la misma noche en Playa Dorada Mall; clava +1 849-485-4027 / @micampitobar antes del Uber a las lomas.",
      fr: "Gran Party de Noël du dimanche avec DJ Flow au pavillon Mi Campito à Vista Alegre — cover RD$100, inland Navas à l’ouest de la ville vers Los Hidalgos, pas Afterglow Twenty la même nuit au Playa Dorada Mall ; épinglez +1 849-485-4027 / @micampitobar avant l’Uber dans les collines.",
    },
    priceFeel: "budget",
    priceNote: "Cover RD$100 · +1 849-485-4027 · @micampitobar",
    priceNoteLocalized: {
      es: "Cover RD$100 · +1 849-485-4027 · @micampitobar",
      fr: "Cover RD$100 · +1 849-485-4027 · @micampitobar",
    },
    attribution:
      "POP research · @micampitobar / Promo REBELS Gran Party Navideño flyer + caption",
    researchNotes:
      "Editor flyer + IG caption — GRAN PARTY DJ FLOW; 27 DE DICIEMBRE; MI CAMPITO BAR - VISTA ALEGRE; COVER 100 PESOS; La Promo REBELS; Domingo 27 dic; boletas RD$100. Venue new mi-campito-bar-piscina; Sabores del Alma cafeteria note; phone +1 849-485-4027. Christmas primary. Distinct from twenty-disco-afterglow-birthday-2026-12-27.",
    updatedAt: "2026-11-26T21:00:00.000Z",
  },
  {
    eventId: "voyvoy-saturday-session-2026-11-28",
    body: "Bayfront Saturday Session at VOYVOY with Fabrizio Paolucci, Luis de la Cruz, and Bryant Burgos — next after the 21 Nov Heyaime/ROM night; start isn’t on the art, so expect late dance energy until 3 AM and confirm cover before you call it free.",
    localized: {
      es: "Saturday Session frente a la bahía en VOYVOY con Fabrizio Paolucci, Luis de la Cruz y Bryant Burgos — el siguiente tras la noche del 21 nov con Heyaime/ROM; la hora no está en el arte, así que espera baile tarde hasta las 3 AM y confirma cover antes de decir que es gratis.",
      fr: "Saturday Session face à la baie au VOYVOY avec Fabrizio Paolucci, Luis de la Cruz et Bryant Burgos — après la nuit du 21 nov. Heyaime/ROM ; l’heure n’est pas sur l’art, donc attendez-vous à danser tard jusqu’à 3 h et confirmez le cover avant de dire que c’est gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Cover por confirmar — @voyvoybar · +1 809-571-0805",
      fr: "Cover à confirmer — @voyvoybar · +1 809-571-0805",
    },
    attribution: "POP research · @voyvoybar Saturday Session flyer (Paolucci lineup)",
    researchNotes:
      "Editor flyer — SATURDAY SESSION AT VOYVOY; Fabrizio Paolucci, Luis de la Cruz, Bryant Burgos; no date/start/cover on art. Next Saturday after 21 Nov session = 28 Nov 2026. Distinct title from voyvoy-saturday-session-2026-11-21.",
    updatedAt: "2026-11-26T22:00:00.000Z",
  },
  {
    eventId: "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25",
    body: "Christmas Day 3 PM live set at Rancho La Catalina in El Cupey with Daniel Galán and Café Colao — no cover on the flyer; countryside holiday lunch energy, not Ambar’s Christmas Reggaeton downtown the same day.",
    localized: {
      es: "Set en vivo el Día de Navidad a las 3 PM en Rancho La Catalina en El Cupey con Daniel Galán y Café Colao — sin cover en el flyer; energía de almuerzo navideño en el campo, no el Reggaeton de Ambar en el centro el mismo día.",
      fr: "Set live le jour de Noël à 15 h au Rancho La Catalina à El Cupey avec Daniel Galán et Café Colao — no cover sur l’affiche ; énergie déjeuner de fête à la campagne, pas le Reggaeton Ambar en centre-ville le même jour.",
    },
    priceFeel: "free",
    priceNote: "No cover · food/drinks on you — @rancholacatalina · +1 809-781-3737",
    priceNoteLocalized: {
      es: "Sin cover · comida/tragos por tu cuenta — @rancholacatalina · +1 809-781-3737",
      fr: "No cover · repas/verres à votre charge — @rancholacatalina · +1 809-781-3737",
    },
    attribution:
      "POP research · @rancholacatalina Navidad Daniel Galán & Café Colao flyer",
    researchNotes:
      "Editor flyer — Navidad al ritmo de Música en vivo; DANIEL GALAN • CAFÉ COLAO; 25 DIC | 3:00PM; NO COVER; Rancho LA CATALINA RESTAURANT. Christmas primary. Distinct from ambar-lounge-reggaeton-la-residencia-2026-12-25 night.",
    updatedAt: "2026-11-26T21:45:00.000Z",
  },
  {
    eventId: "037-bar-meneo-agapito-2026-11-28",
    body: "Saturday 9 PM típica/bachata at 037 on Luperón #34A with Meneo La Voz and Agapito Almonte — Malecón seafood-bar night, not Twenty Flashback or VOYVOY Session the same Saturday; cover isn’t printed, so WhatsApp +1 849-785-1822 before you treat doors as walk-in free.",
    localized: {
      es: "Sábado 9 PM de típica/bachata en 037 en Luperón #34A con Meneo La Voz y Agapito Almonte — noche de bar de mariscos en el Malecón, no Flashback de Twenty ni Session de VOYVOY el mismo sábado; el cover no está impreso, así que WhatsApp +1 849-785-1822 antes de tratar la puerta como walk-in gratis.",
      fr: "Samedi 21 h típica/bachata au 037, Luperón #34A, avec Meneo La Voz et Agapito Almonte — soirée bar fruits de mer sur le Malecón, pas Flashback Twenty ni Session VOYVOY le même samedi ; le cover n’est pas imprimé, donc WhatsApp +1 849-785-1822 avant de traiter la porte comme walk-in gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @037barrestaurant · WA +1 849-785-1822",
    priceNoteLocalized: {
      es: "Cover por confirmar — @037barrestaurant · WA +1 849-785-1822",
      fr: "Cover à confirmer — @037barrestaurant · WA +1 849-785-1822",
    },
    attribution:
      "POP research · @037barrestaurant Meneo & Agapito flyer + caption",
    researchNotes:
      "Editor flyer + IG — Sáb 28 Nov 9 PM; Meneo La Voz; Agapito Almonte El Swing Millonario; típica y bachata; Av. Gregorio Luperón Malecón; @037barrestaurant.",
    updatedAt: "2026-11-27T16:00:00.000Z",
  },
  {
    eventId: "evolution-2ble-k-bujia-planton-2026-12-19",
    body: "Saturday club bill at Evolution Antigua Villana with El Rapper RD, 2BLE K, Bujía Lirical, and Plantón RD plus DJs Yordy / Maikol — San Marcos perreo night, not Isabela Food Fest the same weekend; cover TBA, and the room posts no menores.",
    localized: {
      es: "Cartel de sábado en Evolution Antigua Villana con El Rapper RD, 2BLE K, Bujía Lirical y Plantón RD más DJs Yordy / Maikol — noche de perreo en San Marcos, no Isabela Food Fest ese fin de semana; cover por confirmar, y la sala anuncia no menores.",
      fr: "Affiche du samedi à Evolution Antigua Villana avec El Rapper RD, 2BLE K, Bujía Lirical et Plantón RD plus DJs Yordy / Maikol — soirée perreo à San Marcos, pas Isabela Food Fest ce week-end ; cover à confirmer, et la salle affiche no menores.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA · 18+ door — @evolution_disco_club146 · +1 849-253-5178",
    priceNoteLocalized: {
      es: "Cover por confirmar · puerta 18+ — @evolution_disco_club146 · +1 849-253-5178",
      fr: "Cover à confirmer · porte 18+ — @evolution_disco_club146 · +1 849-253-5178",
    },
    attribution:
      "POP research · @evolution_disco_club146 El Rapper RD / 2BLE K / Bujía / Plantón flyer + caption",
    researchNotes:
      "Editor flyer refresh 19 Dec — Sáb 19 Dic; El Rapper RD added; 2BLE K; Bujía Lirical; Plantón RD; DJ Yordy Mundial; DJ Maikol El MVP; Respira Tu Dema; San Marcos; Tao Préstamos / Kako 40. photoTags elplantonrd bujialiricalrd dj_maikol yordymundial29 respiratudema031. ageHint 18-plus (venue no menores). Hero filename bump v2.",
    updatedAt: "2026-12-19T19:30:00.000Z",
  },
  {
    eventId: "los-primos-noche-de-perreo-dj-flaco-2026-11-28",
    body: "Saturday perreo with DJ Flaco at Los Primos Disco Bar on Calle Principal in Maimón — inland town disco, not the highway Fish Shop ~1 km away and not 037’s típica bill the same night on the Malecón; cover isn’t printed.",
    localized: {
      es: "Perreo del sábado con DJ Flaco en Los Primos Disco Bar en Calle Principal de Maimón — disco del pueblo inland, no el Fish Shop de la carretera a ~1 km ni la típica de 037 la misma noche en el Malecón; el cover no está impreso.",
      fr: "Perreo du samedi avec DJ Flaco au Los Primos Disco Bar sur Calle Principal à Maimón — disco du bourg inland, pas le Fish Shop sur la route à ~1 km ni la típica du 037 la même nuit sur le Malecón ; le cover n’est pas imprimé.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @losprimosdiscobar_",
    priceNoteLocalized: {
      es: "Cover por confirmar — @losprimosdiscobar_",
      fr: "Cover à confirmer — @losprimosdiscobar_",
    },
    attribution:
      "POP research · @losprimosdiscobar_ Noche de Perreo DJ Flaco flyer",
    researchNotes:
      "Editor flyer — SAB 28; Noche de PERREO CON DJ FLACO; Los Primos DISCOS BAR. Interpreted as 28 Nov 2026 with same-day 037/Tiki/Voyvoy batch. Distinct from los-primos-noche-de-terror-yosma-2026-10-31.",
    updatedAt: "2026-11-27T15:30:00.000Z",
  },
  {
    eventId: "tiki-bar-retromix-poche-jaquez-2026-11-28",
    body: "Saturday 10 PM Retromix with Poché Jáquez at Tiki Bar Cabarete Center — 3motion dance-floor memories night, not VOYVOY’s Saturday Session the same evening on the bay; confirm cover before you call it free.",
    localized: {
      es: "Sábado 10 PM Retromix con Poché Jáquez en Tiki Bar Cabarete Center — noche de recuerdos 3motion en la pista, no Saturday Session de VOYVOY la misma noche frente a la bahía; confirma cover antes de decir que es gratis.",
      fr: "Samedi 22 h Retromix avec Poché Jáquez au Tiki Bar Cabarete Center — soirée souvenirs 3motion sur la piste, pas Saturday Session VOYVOY la même nuit face à la baie ; confirmez le cover avant de dire que c’est gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @tikibarcabarete · @poche_is_music",
    priceNoteLocalized: {
      es: "Cover por confirmar — @tikibarcabarete · @poche_is_music",
      fr: "Cover à confirmer — @tikibarcabarete · @poche_is_music",
    },
    attribution:
      "POP research · Tiki Bar / 3motion Retromix Poché Jáquez flyer + caption",
    researchNotes:
      "Editor flyer + IG caption — RETROMIX BY POCHÉ JÁQUEZ; Saturday 28 Nov; START 10 PM; Tiki Bar Cabarete Beach Club; 3motion Events; @poche_is_music.",
    updatedAt: "2026-11-27T15:15:00.000Z",
  },
  {
    eventId: "hard-rock-route-5-live-2026-12-05",
    body: "Free-cover Saturday 8 PM with Route 5 at Hard Rock Sosúa — downtown Calle Duarte live band, not Tiki’s Catamaran Party the same day in Cabarete.",
    localized: {
      es: "Sábado 8 PM sin cover con Route 5 en Hard Rock Sosúa — banda en vivo en Calle Duarte, no el Catamaran Party de Tiki el mismo día en Cabarete.",
      fr: "Samedi 20 h sans cover avec Route 5 au Hard Rock Sosúa — live band sur Calle Duarte, pas le Catamaran Party de Tiki le même jour à Cabarete.",
    },
    priceFeel: "free",
    priceNote: "Free cover · food/drinks on you — @hardrockcafepuertoplata · +1 849-505-7778",
    priceNoteLocalized: {
      es: "Cover gratis · comida/tragos por tu cuenta — @hardrockcafepuertoplata · +1 849-505-7778",
      fr: "Cover gratuit · repas/verres à votre charge — @hardrockcafepuertoplata · +1 849-505-7778",
    },
    attribution: "POP research · @hardrockcafepuertoplata Route 5 Live flyer",
    researchNotes:
      "Editor flyer — ROUTE 5 LIVE MUSIC; SAT 05 DEC 8:00 PM; FREE COVER; SOSÚA; Hard Rock Cafe Puerto Plata.",
    updatedAt: "2026-11-27T17:00:00.000Z",
  },
  {
    eventId: "hard-rock-morir-sonando-2026-12-12",
    body: "Free Saturday 8 PM acoustic duo Morir Soñando at Hard Rock Sosúa — after Route 5 the week before; not the Encuentro Mini Ramp Jam the same afternoon.",
    localized: {
      es: "Dúo acústico gratis el sábado a las 8 PM — Morir Soñando en Hard Rock Sosúa — después de Route 5 la semana anterior; no es el Mini Ramp Jam de Encuentro la misma tarde.",
      fr: "Duo acoustique gratuit le samedi à 20 h — Morir Soñando au Hard Rock Sosúa — après Route 5 la semaine précédente ; pas le Mini Ramp Jam d’Encuentro le même après-midi.",
    },
    priceFeel: "free",
    priceNote: "Free entry · food/drinks on you — @hardrockcafepuertoplata · +1 849-505-7778",
    priceNoteLocalized: {
      es: "Entrada gratis · comida/tragos por tu cuenta — @hardrockcafepuertoplata · +1 849-505-7778",
      fr: "Entrée gratuite · repas/verres à votre charge — @hardrockcafepuertoplata · +1 849-505-7778",
    },
    attribution: "POP research · @hardrockcafepuertoplata Morir Soñando flyer",
    researchNotes:
      "Editor flyer — LIVE MUSIC MORIR SOÑANDO; SAB 12 DIC - 8 PM; Entrada GRATIS SOSÚA; Hard Rock Cafe Puerto Plata.",
    updatedAt: "2026-11-27T16:45:00.000Z",
  },
  {
    eventId: "hard-rock-tribute-arjona-sebastian-alarcon-2027-02-13",
    body: "Valentine’s weekend Tribute to Arjona with Sebastián Alarcón at Hard Rock Sosúa — doors 8 PM Saturday 13 Feb; not Los Panchos the next night; confirm tables on +1 849-505-7778.",
    localized: {
      es: "Tribute to Arjona con Sebastián Alarcón el fin de semana de San Valentín en Hard Rock Sosúa — apertura 8 PM sábado 13 feb; no es Los Panchos la noche siguiente; confirma mesas al +1 849-505-7778.",
      fr: "Tribute to Arjona avec Sebastián Alarcón le week-end de la Saint-Valentin au Hard Rock Sosúa — ouverture 20 h samedi 13 févr. ; pas Los Panchos le lendemain ; confirmez les tables au +1 849-505-7778.",
    },
    priceFeel: "varies",
    priceNote: "Tickets/tables TBA — @hardrockcafepuertoplata · +1 849-505-7778",
    priceNoteLocalized: {
      es: "Boletas/mesas por confirmar — @hardrockcafepuertoplata · +1 849-505-7778",
      fr: "Billets/tables à confirmer — @hardrockcafepuertoplata · +1 849-505-7778",
    },
    attribution:
      "POP research · @hardrockcafepuertoplata Tribute to Arjona Lovers Edition flyer",
    researchNotes:
      "Editor flyer — TRIBUTE TO ARJONA LOVERS EDITION; SEBASTIÁN ALARCÓN; SAB 13 FEB; Apertura 8:00 PM; Hard Rock Cafe Puerto Plata. Year 2027 (next Feb after Nov 2026).",
    updatedAt: "2026-11-27T16:30:00.000Z",
  },
  {
    eventId: "hard-rock-trio-los-panchos-alisha-2027-02-14",
    body: "Valentine’s Day Trío Los Panchos & Alisha Navarro at Hard Rock Sosúa — tickets +1 849-505-7778; bolero Sunday after Arjona tribute the night before.",
    localized: {
      es: "San Valentín con Trío Los Panchos y Alisha Navarro en Hard Rock Sosúa — boletas +1 849-505-7778; bolero el domingo después del tributo a Arjona la noche anterior.",
      fr: "Saint-Valentin avec Trío Los Panchos & Alisha Navarro au Hard Rock Sosúa — billets +1 849-505-7778 ; boléro le dimanche après l’hommage Arjona la veille.",
    },
    priceFeel: "varies",
    priceNote: "Tickets +1 849-505-7778 — @hardrockcafepuertoplata",
    priceNoteLocalized: {
      es: "Boletas +1 849-505-7778 — @hardrockcafepuertoplata",
      fr: "Billets +1 849-505-7778 — @hardrockcafepuertoplata",
    },
    attribution:
      "POP research · @hardrockcafepuertoplata Trío Los Panchos & Alisha Navarro flyer",
    researchNotes:
      "Editor flyer — TRIO LOS PANCHOS & ALISHA NAVARRO; DOM 14 FEB; Tickets 8495057778; Hard Rock Cafe Puerto Plata. Year 2027.",
    updatedAt: "2026-11-27T16:15:00.000Z",
  },
  {
    eventId: "isabela-food-fest-el-nene-amenazzy-2026-12-19",
    body: "Saturday Amenazzy on the Parque Municipal Villa Isabela stage during Isabela Food Fest — same Dec 19 park night as Simpáticos and Kiry Curu; festival tickets via todotickets.do / Plaza Lama, not Evolution’s San Marcos club bill the same Saturday.",
    localized: {
      es: "Amenazzy el sábado en el escenario del Parque Municipal Villa Isabela durante Isabela Food Fest — misma noche del 19 dic que Simpáticos y Kiry Curu; boletas del festival en todotickets.do / Plaza Lama, no el cartel de club de Evolution en San Marcos el mismo sábado.",
      fr: "Amenazzy le samedi sur la scène du Parque Municipal Villa Isabela pendant Isabela Food Fest — même soirée du 19 déc. que Simpáticos et Kiry Curu ; billets festival via todotickets.do / Plaza Lama, pas l’affiche club Evolution à San Marcos le même samedi.",
    },
    priceFeel: "varies",
    priceNote: "Tickets todotickets.do / Plaza Lama · info +1 829-336-6802",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama · info +1 829-336-6802",
      fr: "Billets todotickets.do / Plaza Lama · infos +1 829-336-6802",
    },
    attribution: "POP research · Isabela Food Fest El Nene Amenazzy flyer",
    researchNotes:
      "Editor flyer — EL NENE AMENAZZY; SAB 19 DIC; PARQUE VILLA ISABELA; Info y Resv 829-336-6802; boletas todotickets.do / Plaza Lama. Same Saturday as simpaticos/kiry; related to isabela-food-fest-2026-12-18.",
    updatedAt: "2026-11-27T17:15:00.000Z",
  },
  {
    eventId: "aqualia-kids-rave-host-2026-12-26",
    body: "Saturday 26 Dec 4:30 PM The Host × AqualiaKids rave in La Estancia (moved from the 19th) — RD$1,800 per child (2 for RD$3,000), adults free, ages 2+ with a guardian; register on @thehost_rd bio, not Spot Land Laser Tag.",
    localized: {
      es: "Sábado 26 dic 4:30 PM Kids Rave The Host × AqualiaKids en La Estancia (movido del 19) — RD$1,800 por niño (2 por RD$3,000), adultos gratis, desde 2 años con tutor; inscríbete en la bio de @thehost_rd, no es Laser Tag de Spot Land.",
      fr: "Samedi 26 déc 16 h 30 Kids Rave The Host × AqualiaKids à La Estancia (reporté du 19) — RD$1,800 par enfant (2 pour RD$3,000), adultes gratuits, dès 2 ans avec tuteur ; inscription via bio @thehost_rd, pas le Laser Tag Spot Land.",
    },
    priceFeel: "moderate",
    priceNote: "RD$1,800 / child · 2 for RD$3,000 · adults free — @thehost_rd bio form",
    priceNoteLocalized: {
      es: "RD$1,800 / niño · 2 por RD$3,000 · adultos gratis — formulario bio @thehost_rd",
      fr: "RD$1,800 / enfant · 2 pour RD$3,000 · adultes gratuits — formulaire bio @thehost_rd",
    },
    attribution: "POP research · @thehost_rd × @aqualiakids Kids Rave reschedule flyer",
    researchNotes:
      "Editor flyer — THE HOST X AQUALIAKIDS; KIDS RAVE; 26 DIC 4:30PM (moved from 19 DIC); Aqualia Kids Indoor Playground; RD$1800 / 2x3000; adults free; ages 2+; guardian required; DJ, goodie bag, pintacaritas, snacks; form in bio.",
    updatedAt: "2026-12-18T21:30:00.000Z",
  },
  {
    eventId: "spotland-fit-fusion-night-volumen-2-2026-12-03",
    body: "Thursday 7 PM Coolgym Fit Fusión Vol. 2 returns at Spot Land after the Nov 18 postpone — RD$700 pre-sale / RD$800 door with snacks and hydration; bring a towel or mat and pay ahead — not Laser Tag hours alone.",
    localized: {
      es: "Jueves 7 PM Fit Fusión Vol. 2 de Coolgym vuelve a Spot Land tras el aplazamiento del 18 nov — RD$700 preventa / RD$800 puerta con refrigerios e hidratación; lleva toalla o mat y paga antes — no es solo el horario de Laser Tag.",
      fr: "Jeudi 19 h Fit Fusión Vol. 2 Coolgym revient à Spot Land après le report du 18 nov. — RD$700 prévente / RD$800 porte avec collations et hydratation ; apportez serviette ou tapis et payez avant — pas seulement les horaires Laser Tag.",
    },
    priceFeel: "moderate",
    priceNote: "RD$700 pre-sale · RD$800 door · includes snacks & hydration",
    priceNoteLocalized: {
      es: "RD$700 preventa · RD$800 puerta · incluye refrigerios e hidratación",
      fr: "RD$700 prévente · RD$800 porte · inclut collations et hydratation",
    },
    attribution: "POP research · Spot Land / Coolgym Fit Fusión Night Vol. 2 reschedule flyer",
    researchNotes:
      "Editor flyer — NUEVA FECHA JUEVES 3; Fit Fusión NIGHT VOLUMEN 2; Spot Land; Coolgym / E.O.; RD$700/800; was Mié 18 Nov (REMOVED_SEED id …-2026-11-18).",
    updatedAt: "2026-11-28T15:45:00.000Z",
  },
  {
    eventId: "salsa-sobre-las-olas-anfiteatro-2026-12-05",
    body: "Free Saturday 7 PM salsa at Anfiteatro La Puntilla with Fineta Records and Revolución Salsera — grab complimentary tickets on eventfull.do before you assume walk-up; oceanfront Mitur stage, not a Hard Rock Sosúa cover night.",
    localized: {
      es: "Salsa gratis el sábado 7 PM en el Anfiteatro La Puntilla con Fineta Records y Revolución Salsera — saca boletas en eventfull.do antes de asumir walk-up; tarima Mitur frente al mar, no un cover de Hard Rock Sosúa.",
      fr: "Salsa gratuite samedi 19 h à l’Anfiteatro La Puntilla avec Fineta Records et Revolución Salsera — prenez les billets sur eventfull.do avant d’assumer le walk-up ; scène Mitur face à la mer, pas un cover Hard Rock Sosúa.",
    },
    priceFeel: "free",
    priceNote: "Free tickets — eventfull.do",
    priceNoteLocalized: {
      es: "Boletas gratis — eventfull.do",
      fr: "Billets gratuits — eventfull.do",
    },
    attribution:
      "POP research · Salsa Sobre Las Olas flyer + @exploringpuertoplata",
    researchNotes:
      "Editor flyer + @exploringpuertoplata — SÁBADO 5 DE DICIEMBRE 7PM; Anfiteatro de Puerto Plata; Fineta Records + Revolución Salsera; boletas gratis eventfull.do.",
    updatedAt: "2026-11-28T15:30:00.000Z",
  },
  {
    eventId: "twenty-disco-colmadon-2026-11-29",
    body: "No-cover Sunday Colmadón at Playa Dorada Mall with board prices from Presidente RD$100 — pin Twenty Disco inside the mall, not Aventureros POP’s same-morning Mujeres al Volante at Estadio PP, and not Lokura’s free Caballitos típico on 6 Dec downtown.",
    localized: {
      es: "Domingo Colmadón sin cover en Playa Dorada Mall con precios de pizarra desde Presidente RD$100 — pin Twenty Disco dentro del mall, no Mujeres al Volante de Aventureros POP la misma mañana en el Estadio PP, ni el típico gratis Caballitos en Lokura’s el 6 dic en el centro.",
      fr: "Dimanche Colmadón sans cover à Playa Dorada Mall avec prix affichés dès Presidente RD$100 — épinglez Twenty Disco dans le mall, pas Mujeres al Volante d’Aventureros POP le même matin au Estadio PP, ni le típico gratuit Caballitos chez Lokura’s le 6 déc. en centre-ville.",
    },
    priceFeel: "free",
    priceNote: "No cover — pay colmado board drinks (@twenty_disco_lounge)",
    priceNoteLocalized: {
      es: "Sin cover — pagas tragos de pizarra de colmadón (@twenty_disco_lounge)",
      fr: "Pas de cover — payez les boissons du tableau colmadón (@twenty_disco_lounge)",
    },
    attribution: "POP research · @twenty_disco_lounge TWENTY Colmadón flyer",
    researchNotes:
      "Editor flyer + IG caption — Dom 29 Nov 2026; NO COVER; Playa Dorada Mall; drink board Presidente $100 … Old Parr $2500; slogan Tú vas a tender tu ropa en el alambre mío.",
    updatedAt: "2026-11-29T16:00:00.000Z",
  },
  {
    eventId: "popart-festival-arte-urbano-2026-12-03",
    body: "Week-long first international urban-art fest across Puerto Plata (3–10 Dec) — pin Plaza Independencia as the downtown hub and chase daily mural sites on @popart.festival; not Toscana’s Dec 4 grand opening on Luis Ginebra and not Bellas Artes’ student Christmas muestra on the 10th.",
    localized: {
      es: "Primera semana de festival internacional de arte urbano por Puerto Plata (3–10 dic) — pin Plaza Independencia como hub del centro y sigue los murales diarios en @popart.festival; no es la gran apertura de Toscana el 4 dic en Luis Ginebra ni la muestra navideña de Bellas Artes el 10.",
      fr: "Première semaine de festival international d’art urbain à Puerto Plata (3–10 déc.) — épinglez Plaza Independencia comme hub du centre et suivez les murales quotidiennes sur @popart.festival ; pas la grande ouverture de Toscana le 4 déc. sur Luis Ginebra ni la muestra de Noël de Bellas Artes le 10.",
    },
    priceFeel: "free",
    priceNote: "Public city art fest — confirm daily sites @popart.festival",
    priceNoteLocalized: {
      es: "Fest público de arte en la ciudad — confirma sitios diarios @popart.festival",
      fr: "Fest d’art public en ville — confirmez les sites quotidiens @popart.festival",
    },
    attribution: "POP research · @popart.festival POPART flyer (@humone_sf)",
    researchNotes:
      "Editor flyer + IG @popart.festival — 1er Festival Internacional de Arte Urbano; Del 3 al 10 de diciembre 2026; Puerto Plata; Apoya includes @alcaldiaptopta and local partners; flyer @humone_sf. No single mural address — hub pin plaza-independencia.",
    updatedAt: "2026-11-29T15:00:00.000Z",
  },
  {
    eventId: "latin-disco-welcome-christmas-2026-12-04",
    body: "Free Welcome Christmas Friday at Latin Disco by the Brugal warehouses with DJ Yordy Mundial and DJ Maikol — not Toscana’s same-night gran apertura on Luis Ginebra; info +1 829-563-9469 before you dress for Circunvalación Sur.",
    localized: {
      es: "Viernes Welcome Christmas gratis en Latin Disco junto a los depósitos de Brugal con DJ Yordy Mundial y DJ Maikol — no es la gran apertura de Toscana la misma noche en Luis Ginebra; info +1 829-563-9469 antes de vestirte para Circunvalación Sur.",
      fr: "Vendredi Welcome Christmas gratuit au Latin Disco près des dépôts Brugal avec DJ Yordy Mundial et DJ Maikol — pas la grande ouverture de Toscana la même nuit sur Luis Ginebra ; infos +1 829-563-9469 avant de vous habiller pour Circunvalación Sur.",
    },
    priceFeel: "free",
    priceNote: "No cover — Empana House · +1 829-563-9469",
    priceNoteLocalized: {
      es: "Sin cover — Empana House · +1 829-563-9469",
      fr: "Pas de cover — Empana House · +1 829-563-9469",
    },
    attribution: "POP research · @latindiscoclubpp Welcome Christmas flyer",
    researchNotes:
      "Editor flyer + IG — Vie 4 Dic 2026; Welcome Christmas; DJ Yordy Mundial | DJ Maikol El MVP; NO COVER; Empana House; Circunvalación Sur frente depósitos Brugal; 829-563-9469. photoTags yordymundial29 dj_maikol. christmas primary.",
    updatedAt: "2026-11-30T16:00:00.000Z",
  },
  {
    eventId: "renovacion-navidad-libros-colores-2026-12-05",
    body: "Saturday 9 AM–1 PM library Christmas morning at Renovación — reserve the 13–17 painting workshop (25 spots) on WhatsApp +1 809-586-6240 before you show for Sole Fermín; storytelling time differs on flyer vs IG, so confirm @screnovacion, and don’t pin Anfiteatro salsa that evening.",
    localized: {
      es: "Sábado 9 AM–1 PM de mañana navideña en la biblioteca Renovación — reserva el taller de pintura 13–17 (25 cupos) por WhatsApp +1 809-586-6240 antes de llegar con Sole Fermín; la hora del cuentacuentos difiere flyer vs IG, confirma @screnovacion, y no lo pines como la salsa del Anfiteatro esa noche.",
      fr: "Samedi 9 h–13 h matinée Noël à la bibliothèque Renovación — réservez l’atelier peinture 13–17 (25 places) via WhatsApp +1 809-586-6240 avant Sole Fermín ; l’heure des contes diffère flyer vs IG, confirmez @screnovacion, et ne le placez pas comme la salsa de l’Anfiteatro le soir.",
    },
    priceFeel: "free",
    priceNote: "Free — workshop RSVP WhatsApp +1 809-586-6240 (25 spots)",
    priceNoteLocalized: {
      es: "Gratis — RSVP taller WhatsApp +1 809-586-6240 (25 cupos)",
      fr: "Gratuit — RSVP atelier WhatsApp +1 809-586-6240 (25 places)",
    },
    attribution: "POP research · @screnovacion Navidad entre Libros y Colores flyer",
    researchNotes:
      "Editor flyer + IG @screnovacion — Sáb 5 Dic 9AM–1PM; taller Sole Fermín 9AM ages 13–17 cupo 25; cuentacuentos Perla de Chance flyer 11:00 / IG 11:30; Santa Divertilindo chocolate pintacaritas; Museo San Felipe · Divertilindo · Del Oro; WA 809-586-6240. christmas primary · ageHint family.",
    updatedAt: "2026-11-30T15:00:00.000Z",
  },
  {
    eventId: "la-quinta-rosa-gingerbread-house-2026-12-17",
    body: "Thursday 6 PM gingerbread afterwork at the pink Victorian with UMO Candle for US$48 — reserve on @laquintarosapop before spots go; first hot chocolate is on UMO, and don’t mix it with Mercadillo Fest at the same house on 19–20 Dec.",
    localized: {
      es: "Jueves 6 PM afterwork de casitas de jengibre en la casa victoriana rosa con UMO Candle por US$48 — reserva en @laquintarosapop antes de que se llenen; el primer chocolate lo pone UMO, y no lo mezcles con Mercadillo Fest en la misma casa el 19–20 dic.",
      fr: "Jeudi 18 h afterwork pain d’épices dans la maison victorienne rose avec UMO Candle pour US$48 — réservez sur @laquintarosapop avant que ça parte ; le premier chocolat est offert par UMO, et ne le mélangez pas avec Mercadillo Fest dans la même maison les 19–20 déc.",
    },
    priceFeel: "moderate",
    priceNote: "US$48 — reserve @laquintarosapop · first hot chocolate free (UMO)",
    priceNoteLocalized: {
      es: "US$48 — reserva @laquintarosapop · primer chocolate gratis (UMO)",
      fr: "US$48 — réservez @laquintarosapop · premier chocolat offert (UMO)",
    },
    attribution:
      "POP research · @laquintarosapop The Gingerbread House × UMO Candle flyer",
    researchNotes:
      "Editor flyer + IG — Jue 17 Dic 6PM; La Quinta Rosa Pop × UMO Candle; US$48; casitas jengibre; chocolate UMO; copitas; picadera; fotos @snapmemoriesrd. christmas primary. photoTags snapmemoriesrd.",
    updatedAt: "2026-11-30T17:00:00.000Z",
  },
  {
    eventId: "don-limon-3-anos-aniversario-2026-12-19",
    body: "Saturday 9 PM Cofresí anniversary salsa y son at Don Limón — cover isn’t on the flyer, so pin @donlimon02 or call +1 809-215-7676 before you Uber to the beach; not Mercadillo Fest downtown or Hard Rock Mágica Navidad the same weekend.",
    localized: {
      es: "Sábado 9 PM de aniversario con salsa y son en Don Limón Cofresí — el cover no está en el flyer, así que pin @donlimon02 o llama +1 809-215-7676 antes de Uber a la playa; no es Mercadillo Fest en el centro ni Mágica Navidad de Hard Rock ese mismo fin de semana.",
      fr: "Samedi 21 h anniversaire salsa y son chez Don Limón Cofresí — le cover n’est pas sur l’affiche, donc épinglez @donlimon02 ou appelez +1 809-215-7676 avant l’Uber plage ; pas Mercadillo Fest en centre-ville ni Mágica Navidad Hard Rock le même week-end.",
    },
    priceFeel: "moderate",
    priceNote: "Cover TBA — @donlimon02 · +1 809-215-7676",
    priceNoteLocalized: {
      es: "Cover por confirmar — @donlimon02 · +1 809-215-7676",
      fr: "Cover à confirmer — @donlimon02 · +1 809-215-7676",
    },
    attribution: "POP research · @donlimon02 3 años anniversary flyer",
    researchNotes:
      "Editor flyer — Sáb 19 Dic desde 9PM; Cumplimos 3 años (flyer art may read Baños typo); gran descarga salsa y son; Playa Cofresí; venue @donlimon02 +18092157676.",
    updatedAt: "2026-11-30T16:45:00.000Z",
  },
  {
    eventId: "jose-flash-party-runner-charamicos-2026-12-26",
    body: "Saturday 5:30 PM year-end Party Runner at Los Charamicos with Jose Flash and official DJ Deeway on the route — RD$1,200 for the course, two surprise stops, and a best-outfit gift; WhatsApp +1 809-761-0445, and don’t confuse it with El Prodigio at D’Ocean in Villa Isabela the same night.",
    localized: {
      es: "Sábado 5:30 PM Party Runner de fin de año en Los Charamicos con Jose Flash y DJ oficial Deeway en el recorrido — RD$1,200 por el trayecto, dos paradas sorpresa y regalo al mejor outfit; WhatsApp +1 809-761-0445, y no lo confundas con El Prodigio en D’Ocean en Villa Isabela esa misma noche.",
      fr: "Samedi 17 h 30 Party Runner de fin d’année à Los Charamicos avec Jose Flash et DJ officiel Deeway sur le parcours — RD$1,200 pour le trajet, deux arrêts surprise et cadeau meilleur outfit ; WhatsApp +1 809-761-0445, et ne le confondez pas avec El Prodigio au D’Ocean à Villa Isabela le même soir.",
    },
    priceFeel: "moderate",
    priceNote: "RD$1,200 — WA +1 809-761-0445 · @jose_flash_trainer29 / @deewayiam",
    priceNoteLocalized: {
      es: "RD$1,200 — WA +1 809-761-0445 · @jose_flash_trainer29 / @deewayiam",
      fr: "RD$1,200 — WA +1 809-761-0445 · @jose_flash_trainer29 / @deewayiam",
    },
    attribution: "POP research · @jose_flash_trainer29 / @deewayiam Party Runner flyers",
    researchNotes:
      "Editor flyer + @deewayiam caption — Sáb 26 Dic 5:30 PM; Sosúa Los Charamicos; RD$1,200; DJ Deeway official; 2 paradas sorpresa; WA 809-761-0445; photoTags jose_flash_trainer29 deewayiam. Existing venue playa-los-charamicos — no new venue page. Hero bumped to -v3 Deeway flyer. No age on art.",
    updatedAt: "2026-12-14T17:00:00.000Z",
  },
  {
    eventId: "037-lizandro-diaz-banda-tipica-2026-12-06",
    body: "Sunday 9 PM típica at 037 on Luperón #34A with Lizandro Díaz y su Banda Típica — Malecón seafood-bar night, not Lokura’s Caballitos or Toscana’s DJ Joel the same Sunday; cover isn’t printed, so WhatsApp +1 849-785-1822 before you treat doors as walk-in free.",
    localized: {
      es: "Domingo 9 PM de típica en 037 en Luperón #34A con Lizandro Díaz y su Banda Típica — noche de bar de mariscos en el Malecón, no Caballitos de Lokura’s ni DJ Joel en Toscana ese mismo domingo; el cover no está impreso, así que WhatsApp +1 849-785-1822 antes de tratar la puerta como walk-in gratis.",
      fr: "Dimanche 21 h típica au 037, Luperón #34A, avec Lizandro Díaz y su Banda Típica — soirée bar fruits de mer sur le Malecón, pas Caballitos chez Lokura’s ni DJ Joel à Toscana le même dimanche ; le cover n’est pas imprimé, donc WhatsApp +1 849-785-1822 avant de traiter la porte comme walk-in gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @037barrestaurant · WA +1 849-785-1822",
    priceNoteLocalized: {
      es: "Cover por confirmar — @037barrestaurant · WA +1 849-785-1822",
      fr: "Cover à confirmer — @037barrestaurant · WA +1 849-785-1822",
    },
    attribution: "POP research · @037barrestaurant Lizandro Díaz flyer",
    researchNotes:
      "Editor flyer — Dom 6 Dic 9:00 PM; Lizandro Díaz y su Banda Típica; Av. Gregorio Luperón #34A Malecón. No cover/age on art. Distinct from 037-bar-meneo-agapito-2026-11-28.",
    updatedAt: "2026-11-30T18:30:00.000Z",
  },
  {
    eventId: "hard-rock-nye-hits-2026-12-31",
    body: "Thursday 8 PM New Year 2027 Hits at Hard Rock Sosúa on Calle Duarte — countdown on the downtown stage, not Santa Fe’s Ocean Village NYE or Aura’s Gatsby night in Cabarete; cover isn’t on the art, so WhatsApp +1 849-505-7778 for a table.",
    localized: {
      es: "Jueves 8 PM New Year 2027 Hits en Hard Rock Sosúa en Calle Duarte — conteo en el escenario del centro, no el NYE de Santa Fe en Ocean Village ni la noche Gatsby de Aura en Cabarete; el cover no está en el arte, así que WhatsApp +1 849-505-7778 para mesa.",
      fr: "Jeudi 20 h New Year 2027 Hits au Hard Rock Sosúa, Calle Duarte — compte à rebours sur la scène du centre, pas le réveillon Santa Fe à Ocean Village ni la nuit Gatsby d’Aura à Cabarete ; le cover n’est pas sur l’affiche, donc WhatsApp +1 849-505-7778 pour une table.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @hardrockcafepuertoplata · WA +1 849-505-7778",
    priceNoteLocalized: {
      es: "Cover por confirmar — @hardrockcafepuertoplata · WA +1 849-505-7778",
      fr: "Cover à confirmer — @hardrockcafepuertoplata · WA +1 849-505-7778",
    },
    attribution: "POP research · @hardrockcafepuertoplata New Year 2027 Hits flyer",
    researchNotes:
      "Editor flyer — DECEMBER 31 8 PM; CELEBRATE THE NEW YEAR 2027 HITS; Hard Rock Cafe Puerto Plata. No cover/age on art. Distinct from santa-fe-nye-2026-12-31 and aura-gatsby-by-the-sea-nye-2026-12-31.",
    updatedAt: "2026-11-30T18:00:00.000Z",
  },
  {
    eventId: "ivano-rancho-catalina-2026-12-06",
    body: "Sunday 2:30 PM ranch live with Ivano — no-cover El Cupey lunch slot like Nicole Espinal the week before; book a table for the set with the meal, not 037’s Lizandro Díaz típica on the Malecón later that night.",
    localized: {
      es: "Domingo 2:30 PM de live en el rancho con Ivano — el mismo slot sin cover de almuerzo en El Cupey que Nicole Espinal la semana anterior; reserva mesa si quieres el set con la comida, no la típica de Lizandro Díaz en 037 en el Malecón más tarde esa noche.",
      fr: "Dimanche 14 h 30 live au ranch avec Ivano — même créneau déjeuner sans cover à El Cupey que Nicole Espinal la semaine d’avant ; réservez une table pour le set avec le repas, pas la típica de Lizandro Díaz au 037 sur le Malecón plus tard le même soir.",
    },
    priceFeel: "free",
    priceNote: "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — vous payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · Ivano flyer",
    researchNotes:
      "Editor flyer — Dic 6 2:30 PM; IVANO; NO COVER; Rancho La Catalina Restaurant. photoTags ivanomusica. Same Sunday as 037 Lizandro Díaz típica.",
    updatedAt: "2026-12-01T16:00:00.000Z",
  },
  {
    eventId: "beach-club-allison-sade-2026-12-03",
    body: "Thursday 7 PM Allison Sade on the Sea Horse Ranch cliff terrace — reserve +1 849-472-8330 and tell the gate you’re going to The Beach Club; dinner live, not her Hard Rock Sosúa Friday or Aura Cabarete Thursdays.",
    localized: {
      es: "Jueves 7 PM Allison Sade en la terraza del acantilado de Sea Horse Ranch — reserva +1 849-472-8330 y dile al portón que vas a The Beach Club; live de cena, no su viernes en Hard Rock Sosúa ni los jueves de Aura en Cabarete.",
      fr: "Jeudi 19 h Allison Sade sur la terrasse falaise de Sea Horse Ranch — réservez +1 849-472-8330 et dites au portail que vous allez au The Beach Club ; live dîner, pas son vendredi Hard Rock Sosúa ni les jeudis Aura à Cabarete.",
    },
    priceFeel: "varies",
    priceNote: "Reservations +1 849-472-8330 · @thebeachclubshr / @allisonsadeofficial",
    priceNoteLocalized: {
      es: "Reservas +1 849-472-8330 · @thebeachclubshr / @allisonsadeofficial",
      fr: "Réservations +1 849-472-8330 · @thebeachclubshr / @allisonsadeofficial",
    },
    attribution:
      "POP research · The Beach Club × @allisonsadeofficial flyer",
    researchNotes:
      "Editor flyer — Thursday December 3 7:00 PM; ALLISON SADE LIVE MUSIC; The Beach Club; reservations recommended +1 (849) 472-8330. photoTags allisonsadeofficial. No cover/age on art.",
    updatedAt: "2026-12-01T15:00:00.000Z",
  },
  {
    eventId: "beach-club-big-d-2026-12-10",
    body: "Thursday 6:30–9:30 PM jazz–soul–blues with Big D on the Sea Horse Ranch cliff terrace — reserve +1 849-472-8330 and tell the gate you’re going to The Beach Club; dinner live, not Allison Sade’s prior Beach Club Thursday or his Parada El Choco aperitivo sets.",
    localized: {
      es: "Jueves 6:30–9:30 PM jazz–soul–blues con Big D en la terraza del acantilado de Sea Horse Ranch — reserva +1 849-472-8330 y dile al portón que vas a The Beach Club; live de cena, no el jueves previo de Allison Sade en The Beach Club ni sus aperitivos en Parada El Choco.",
      fr: "Jeudi 18 h 30–21 h 30 jazz–soul–blues avec Big D sur la terrasse falaise de Sea Horse Ranch — réservez +1 849-472-8330 et dites au portail que vous allez au The Beach Club ; live dîner, pas le jeudi Allison Sade précédent au Beach Club ni ses apéritivos à Parada El Choco.",
    },
    priceFeel: "varies",
    priceNote: "Reservations +1 849-472-8330 · @thebeachclubshr",
    priceNoteLocalized: {
      es: "Reservas +1 849-472-8330 · @thebeachclubshr",
      fr: "Réservations +1 849-472-8330 · @thebeachclubshr",
    },
    attribution:
      "POP research · The Beach Club Big D flyer · editorial one-poster",
    researchNotes:
      "Editor flyer — Thurs Dec 10 6:30–9:30pm; Jazz-Soul-Blues Live W/ Big D; The Beach Club Sea Horse Ranch; reservations 849-472-8330; IG on art @thebeachclubdr / @seahorseranchcabarete (venue seed uses @thebeachclubshr). Hero is POP editorial restyle. No cover/age on art.",
    updatedAt: "2026-12-09T17:00:00.000Z",
  },
  {
    eventId: "sapphic-poetry-night-crea-2026-12-19",
    body: "Saturday 5:30 PM upstairs at Estudio CREA — poetry, open mic, kombucha cocktails, and Nattmusic closing; RD$200 RSVP / RD$300 door via @estudiocrea.online, not La Lola Blanco or Don Limón the same night.",
    localized: {
      es: "Sábado 5:30 PM arriba en Estudio CREA — poesía, open mic, cócteles de kombucha y cierre de Nattmusic; RD$200 RSVP / RD$300 puerta vía @estudiocrea.online, no Blanco de La Lola ni Don Limón esa misma noche.",
      fr: "Samedi 17 h 30 à l’étage d’Estudio CREA — poésie, open mic, cocktails kombucha et clôture Nattmusic ; RD$200 RSVP / RD$300 porte via @estudiocrea.online, pas Blanco de La Lola ni Don Limón la même nuit.",
    },
    priceFeel: "budget",
    priceNote: "RD$200 RSVP · RD$300 door · @estudiocrea.online",
    priceNoteLocalized: {
      es: "RD$200 RSVP · RD$300 puerta · @estudiocrea.online",
      fr: "RD$200 RSVP · RD$300 porte · @estudiocrea.online",
    },
    attribution:
      "POP research · @estudiocrea.online Sapphic Poetry Night flyer + caption",
    researchNotes:
      "Editor flyer + IG caption — Sat 12/19 5:30 PM; Estudio Crea Cabarete; $200 RSVP / $300 door; poemas, acoustic jam, open mic, kombucha, closing DJ Nattmusic (@_nattmusic); collaborators @hija.de.atabey & @cians.apothecary. photoTags _nattmusic. No age on art.",
    updatedAt: "2026-12-01T14:00:00.000Z",
  },
  {
    eventId: "serie-121-viernes-dj-franky-2026-12-04",
    body: "Villa Isabela liquor-store Friday with DJ Franky and RD$100/150 bottle promos — west-of-city local night, not Latin Disco’s Welcome Christmas downtown the same Friday; pin @serie121liquorstore before you Uber from the coast.",
    localized: {
      es: "Viernes de licorería en Villa Isabela con DJ Franky y promos de botella RD$100/150 — noche local al oeste de la ciudad, no el Welcome Christmas de Latin Disco en el centro el mismo viernes; clava @serie121liquorstore antes del Uber desde la costa.",
      fr: "Vendredi liquor store à Villa Isabela avec DJ Franky et promos bouteilles RD$100/150 — soirée locale à l’ouest de la ville, pas le Welcome Christmas du Latin Disco en centre-ville le même vendredi ; épinglez @serie121liquorstore avant l’Uber depuis la côte.",
    },
    priceFeel: "budget",
    priceNote: "Pequeña RD$100 · Mediana RD$150 while supplies last · @serie121liquorstore",
    priceNoteLocalized: {
      es: "Pequeña RD$100 · Mediana RD$150 hasta agotar · @serie121liquorstore",
      fr: "Pequeña RD$100 · Mediana RD$150 jusqu’à épuisement · @serie121liquorstore",
    },
    attribution: "POP research · Serie 121 Viernes DJ Franky flyer + editorial poster",
    researchNotes:
      "Editor flyer restyle — Vie 4 Dic 2026; Viernes de Serie 121; DJ Franky; Villa Isabela; pequeña 100 / mediana 150. Distinct from serie-121-viernes-descontrol-2026-11-27. Same Fri as latin-disco-welcome-christmas-2026-12-04.",
    updatedAt: "2026-12-02T15:00:00.000Z",
  },
  {
    eventId: "serie-121-exoticos-dj-demente-2026-12-05",
    body: "Villa Isabela liquor-store Saturday branded Exóticos with DJ Demente and the same RD$100/150 bottle promos as Friday’s Franky night — west-of-city local bill; pin @serie121liquorstore before you Uber from the coast.",
    localized: {
      es: "Sábado de licorería en Villa Isabela bajo Exóticos con DJ Demente y las mismas promos de botella RD$100/150 que el viernes con Franky — noche local al oeste de la ciudad; clava @serie121liquorstore antes del Uber desde la costa.",
      fr: "Samedi liquor store à Villa Isabela sous Exóticos avec DJ Demente et les mêmes promos bouteilles RD$100/150 que le vendredi avec Franky — soirée locale à l’ouest ; épinglez @serie121liquorstore avant l’Uber depuis la côte.",
    },
    priceFeel: "budget",
    priceNote: "Pequeña RD$100 · Mediana RD$150 while supplies last · @serie121liquorstore",
    priceNoteLocalized: {
      es: "Pequeña RD$100 · Mediana RD$150 hasta agotar · @serie121liquorstore",
      fr: "Pequeña RD$100 · Mediana RD$150 jusqu’à épuisement · @serie121liquorstore",
    },
    attribution: "POP research · Serie 121 Exóticos DJ Demente flyer + editorial poster",
    researchNotes:
      "Editor flyer restyle — Sáb 5 Dic 2026; EXÓTICOS; DJ Demente; Villa Isabela; pequeña 100 / mediana 150. Distinct from serie-121-sabado-exclusivo-dj-mago-2026-11-28. No explicit age on flyer — omit ageHint.",
    updatedAt: "2026-12-02T16:00:00.000Z",
  },
  {
    eventId: "grand-prix-banda-sin-limite-2026-12-04",
    body: "La Javilla Friday típico with Banda Sin Límite at Grand Prix by Bomba — same Manolo Tavares pin as Saturday Bailable, not Serie 121’s Villa Isabela Franky night or Latin Disco’s Welcome Christmas downtown the same Friday; confirm cover on @grandprixrd.",
    localized: {
      es: "Típico de viernes en La Javilla con Banda Sin Límite en Grand Prix junto a Bomba — el mismo pin Manolo Tavares que el Sábado Bailable, no el Franky de Serie 121 en Villa Isabela ni el Welcome Christmas de Latin Disco en el centro el mismo viernes; confirma cover en @grandprixrd.",
      fr: "Típico du vendredi à La Javilla avec Banda Sin Límite au Grand Prix près de Bomba — même pin Manolo Tavares que le Sábado Bailable, pas le Franky de Serie 121 à Villa Isabela ni le Welcome Christmas du Latin Disco en centre-ville le même vendredi ; confirmez le cover sur @grandprixrd.",
    },
    priceFeel: "varies",
    priceNote: "Cover / doors TBA — @grandprixrd",
    priceNoteLocalized: {
      es: "Cover / puertas por confirmar — @grandprixrd",
      fr: "Cover / portes à confirmer — @grandprixrd",
    },
    attribution: "POP research · Grand Prix Banda Sin Límite flyer",
    researchNotes:
      "Editor flyer — Vie 4 Dic 2026; BANDA SIN LÍMITE; Grand Prix Smart Shop La Javilla; Santa hat on logo only — not christmas primary. Same Fri as serie-121-viernes-dj-franky + latin-disco-welcome-christmas.",
    updatedAt: "2026-12-02T17:00:00.000Z",
  },
  {
    eventId: "twenty-disco-pijama-christmas-2026-12-04",
    body: "No-cover Christmas pajama night at Twenty in Playa Dorada Mall with Chris Placencia live — pan y chocolate on arrival; mall disco Friday, not Terraza Isla Caballitos downtown the same night.",
    localized: {
      es: "Noche de pijama navideña sin cover en Twenty en Playa Dorada Mall con Chris Placencia en vivo — pan y chocolate al llegar; viernes de disco del mall, no Caballitos en Terraza Isla en el centro la misma noche.",
      fr: "Soirée pyjama de Noël sans cover au Twenty dans Playa Dorada Mall avec Chris Placencia en live — pan y chocolate à l’arrivée ; vendredi disco du mall, pas les Caballitos à Terraza Isla en centre-ville la même nuit.",
    },
    priceFeel: "free",
    priceNote: "No cover · pan y chocolate — @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Sin cover · pan y chocolate — @twenty_disco_lounge",
      fr: "Pas de cover · pan y chocolate — @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Pijama Christmas Edition flyer + IG",
    researchNotes:
      "Editor flyer + IG @ruddydelossantos_ / @twenty_disco_lounge — Vie 04 Dic; PIJAMA Christmas Edition; Chris Placencia live; NO COVER; pan y chocolate; 4 mujeres en pijama antes 11 PM = doble reserva gratis. Christmas primary. Same Fri as terraza-isla-caballitos-mao-2026-12-04.",
    updatedAt: "2026-12-02T19:00:00.000Z",
  },
  {
    eventId: "hard-rock-mj-tribute-dance-2026-12-11",
    body: "Friday 8 PM JMJ Michael Jackson tribute dance at Hard Rock Sosúa Plaza Downtown — call +1 849-505-7778 for tickets/tables before you treat it as free walk-in; not Route 5 the Saturday before or Morir Soñando the week after.",
    localized: {
      es: "Viernes 8 PM tributo dance a Michael Jackson de JMJ en Hard Rock Sosúa Plaza Downtown — llama +1 849-505-7778 por tickets/mesas antes de asumir walk-in gratis; no es Route 5 el sábado anterior ni Morir Soñando la semana siguiente.",
      fr: "Vendredi 20 h hommage dance Michael Jackson de JMJ au Hard Rock Sosúa Plaza Downtown — appelez +1 849-505-7778 pour billets/tables avant d’assumer le walk-in gratuit ; pas Route 5 le samedi d’avant ni Morir Soñando la semaine d’après.",
    },
    priceFeel: "varies",
    priceNote: "Tickets TBA — +1 849-505-7778 · @hardrockcafepuertoplata",
    priceNoteLocalized: {
      es: "Tickets por confirmar — +1 849-505-7778 · @hardrockcafepuertoplata",
      fr: "Billets à confirmer — +1 849-505-7778 · @hardrockcafepuertoplata",
    },
    attribution:
      "POP research · @hardrockcafepuertoplata MJ Tribute Dance flyer · JMJ Producciones",
    researchNotes:
      "Editor flyer + Hard Rock IG post — Vie 11 Dic 2026 8 PM; Michael Jackson Tribute Show Dance; JMJ PRODUCCIONES; Hard Rock Cafe Puerto Plata Sosúa; tickets/reservas 849-505-7778. Cover not printed (unlike Sep THE KING RD$1,300). Distinct title from hard-rock-the-king-mj-2026-09-19.",
    updatedAt: "2026-12-02T19:30:00.000Z",
  },
  {
    eventId: "rancho-catalina-tarde-santa-2026-12-12",
    body: "Saturday 4 PM kids afternoon with Santa at Rancho La Catalina in El Cupey — pajamas and a letter for Santa; ranch family hour, not Hard Rock’s Morir Soñando the same evening, and not the ranch’s Dec 25 Galán Christmas dinner. Price isn’t on the flyer — confirm +1 809-781-3737.",
    localized: {
      es: "Sábado 4 PM tarde de niños con Santa en Rancho La Catalina en El Cupey — pijama y cartita para Santa; hora familiar en el rancho, no Morir Soñando en Hard Rock esa noche, ni la cena de Navidad con Galán el 25 dic. Precio no está en el flyer — confirma +1 809-781-3737.",
      fr: "Samedi 16 h après-midi enfants avec Santa au Rancho La Catalina à El Cupey — pyjama et lettre pour Santa ; heure famille au ranch, pas Morir Soñando au Hard Rock le même soir, ni le dîner de Noël Galán le 25 déc. Prix absent de l’affiche — confirmez +1 809-781-3737.",
    },
    priceFeel: "varies",
    priceNote: "Price TBA — +1 809-781-3737 · @rancholacatalina",
    priceNoteLocalized: {
      es: "Precio por confirmar — +1 809-781-3737 · @rancholacatalina",
      fr: "Prix à confirmer — +1 809-781-3737 · @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina Tarde con Santa flyer + caption",
    researchNotes:
      "Editor flyer + IG caption — Sáb 12 Dic 2026 4 PM; Una tarde mágica junto a Santa; palomitas, algodón, juegos, fogata marshmallows; pijama + cartita; #Navidad2026. Christmas primary; ageHint family. Cover not printed.",
    updatedAt: "2026-12-02T20:30:00.000Z",
  },
  {
    eventId: "voyvoy-trivia-thursday",
    seriesKey: "voyvoy-cabarete:weekly:4",
    body: "Thursday 7 PM trivia with Lea Call on Cabarete Beach at VOYVOY — bring a team or join solo for prizes; all-ages bayfront quiz night, not Karaoke Monday or Sunday Open Mic at the same bar.",
    localized: {
      es: "Jueves 7 PM trivia con Lea Call en Cabarete Beach en VOYVOY — trae equipo o únete solo por premios; trivia frente a la bahía para todas las edades, no es Karaoke Monday ni el Open Mic del domingo en el mismo bar.",
      fr: "Jeudi 19 h trivia avec Lea Call sur Cabarete Beach au VOYVOY — venez en équipe ou solo pour les prix ; quiz face à la baie tous âges, pas Karaoke Monday ni l’Open Mic du dimanche au même bar.",
    },
    priceFeel: "free",
    priceNote: "No cover on flyer — drinks/specials · @voyvoybar",
    priceNoteLocalized: {
      es: "Sin cover en el flyer — tragos/especiales · @voyvoybar",
      fr: "Pas de cover sur le flyer — boissons/specials · @voyvoybar",
    },
    attribution: "POP research · VOYVOY Trivia Night flyer + Lea Call post",
    researchNotes:
      "Editor flyer Dec 10 + FB post — WEEKLY Thursday 7 PM; Hosted by Lea Call; prize for winners; All Ages / Teams welcome; Cabarete Beach. Recurring recurrenceDay 4.",
    updatedAt: "2026-12-02T20:00:00.000Z",
  },
  {
    eventId: "terraza-isla-caballitos-mao-2026-12-04",
    body: "Free Friday accordion night upstairs at Terraza Isla over the Shell pumps — El Caballito de Mao & Jr from 8 PM; climb the station stairs at 12 de Julio #88, not La Quinta Rosa’s pink Victorian, and not Lokura’s Sunday Caballitos or Grand Prix’s same-Friday Banda Sin Límite.",
    localized: {
      es: "Viernes de acordeón gratis arriba en Terraza Isla sobre las bombas Shell — El Caballito de Mao y Jr desde las 8 PM; sube las escaleras de la estación en 12 de Julio #88, no la casa rosa de La Quinta Rosa, ni el domingo de Caballitos en Lokura’s ni el Banda Sin Límite del mismo viernes en Grand Prix.",
      fr: "Vendredi accordéon gratuit en haut à Terraza Isla au-dessus des pompes Shell — El Caballito de Mao & Jr dès 20 h ; montez les escaliers de la station au 12 de Julio #88, pas la maison rose de La Quinta Rosa, ni les Caballitos du dimanche chez Lokura’s ni Banda Sin Límite le même vendredi au Grand Prix.",
    },
    priceFeel: "free",
    priceNote: "Free entry — @terrazaisla · Shell / 12 de Julio #88 stairs",
    priceNoteLocalized: {
      es: "Entrada gratis — @terrazaisla · escaleras Shell / 12 de Julio #88",
      fr: "Entrée gratuite — @terrazaisla · escaliers Shell / 12 de Julio #88",
    },
    attribution: "POP research · El Caballito de Mao & Jr flyer · Terraza Isla",
    researchNotes:
      "Editor flyer — Vie 4 Dic 2026; EL CABALLITO & EL CABALLITO JR DE MAO; ENTRADA GRATIS AL PÚBLICO; venue confirmed Terraza Isla (@terrazaisla). No start time on art — used venue Fri/Sat 8 PM hours from IG bio. Distinct from lokuras-pop-caballitos-padre-jr-2026-12-06 and grand-prix-banda-sin-limite-2026-12-04.",
    updatedAt: "2026-12-02T18:00:00.000Z",
  },
  {
    eventId: "cabarete-boxing-club-wednesday",
    body: "Wednesday stack at Cabarete Boxing Club — 6 AM fitness through 6:30 PM women’s, with a free 4 PM community class for local kids under 18; midweek gym day, not Friday open sparring or the Tue/Thu/Sat kids block — confirm drop-in fees on @cabareteboxingclub.",
    localized: {
      es: "Stack de miércoles en Cabarete Boxing Club — fitness a las 6 AM hasta clase de mujeres a las 6:30 PM, con clase comunitaria gratis a las 4 PM para niños locales menores de 18; día de gym a mitad de semana, no el sparring del viernes ni el bloque kids de mar/jue/sáb — confirma tarifas en @cabareteboxingclub.",
      fr: "Journée mercredi au Cabarete Boxing Club — fitness à 6 h jusqu’au women’s à 18 h 30, avec community class gratuite à 16 h pour enfants locaux de moins de 18 ans ; jour gym en milieu de semaine, pas l’open sparring du vendredi ni le bloc kids mar/jeu/sam — confirmez les tarifs sur @cabareteboxingclub.",
    },
    priceFeel: "varies",
    priceNote: "Community kids class free · other drop-ins TBA — @cabareteboxingclub",
    priceNoteLocalized: {
      es: "Clase comunitaria kids gratis · otras tarifas por confirmar — @cabareteboxingclub",
      fr: "Community kids gratuite · autres drop-ins à confirmer — @cabareteboxingclub",
    },
    attribution: "POP research · Cabarete Boxing Club Wednesday schedule flyer",
    researchNotes:
      "Editor flyer — WEDNESDAY/MIÉRCOLES schedule; 6AM Boxing Fitness; 2:30 Semi-Private with local PRO; 4PM Community Class free local kids under 18; 5:30 All Levels; 6:30 Women’s. recurrenceDay 3. Venue tip refreshed.",
    updatedAt: "2026-12-02T14:00:00.000Z",
  },
  {
    eventId: "voyvoy-saturday-session-2026-12-05",
    body: "Bayfront Saturday Session at VOYVOY with Justin Beatz and Andrew Encarnación — next after the 28 Nov Paolucci night; start and cover aren’t on the art, so expect late dance energy until 3 AM and confirm the door before you call it free.",
    localized: {
      es: "Saturday Session frente a la bahía en VOYVOY con Justin Beatz y Andrew Encarnación — el siguiente tras la noche del 28 nov con Paolucci; la hora y el cover no están en el arte, así que espera baile tarde hasta las 3 AM y confirma puerta antes de decir que es gratis.",
      fr: "Saturday Session face à la baie au VOYVOY avec Justin Beatz et Andrew Encarnación — après la nuit du 28 nov. Paolucci ; l’heure et le cover ne sont pas sur l’art, donc attendez-vous à danser tard jusqu’à 3 h et confirmez la porte avant de dire que c’est gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Cover por confirmar — @voyvoybar · +1 809-571-0805",
      fr: "Cover à confirmer — @voyvoybar · +1 809-571-0805",
    },
    attribution: "POP research · @voyvoybar Saturday Session flyer (Justin Beatz lineup)",
    researchNotes:
      "Editor flyer — SATURDAY SESSION AT VOYVOY; Justin Beatz, Andrew Encarnación; Popovichu + VoyVoy logos; no date/start/cover on art. Next Saturday after 28 Nov session = 5 Dec 2026. Distinct title from voyvoy-saturday-session-2026-11-28. No confirmed DJ IG handles for photoTags.",
    updatedAt: "2026-12-03T15:00:00.000Z",
  },
  {
    eventId: "calentamiento-aguinaldo-veragua-2026-12-13",
    body: "Sunday 2 PM Aguinaldo cabalgata warm-up in Veragua with DJ Monarka — meet at Cafetería La China before the ride toward Los Guaos / Ovilio; countryside Christmas horse day, not Geek Fest’s cosplay runway the same Sunday in Puerto Plata.",
    localized: {
      es: "Domingo 2 PM calentamiento de Aguinaldo en Veragua con DJ Monarka — queda en Cafetería La China antes de la cabalgata hacia Los Guaos / Ovilio; día de caballos navideño de campo, no la pasarela cosplay de Geek Fest el mismo domingo en Puerto Plata.",
      fr: "Dimanche 14 h échauffement d’Aguinaldo à Veragua avec DJ Monarka — rendez-vous à Cafetería La China avant la cabalgata vers Los Guaos / Ovilio ; journée cheval de Noël à la campagne, pas le défilé cosplay Geek Fest le même dimanche à Puerto Plata.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm with hosts / Team Pisa Cascara",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma con anfitriones / Team Pisa Cascara",
      fr: "Cover absent de l’affiche — confirmez avec les hôtes / Team Pisa Cascara",
    },
    attribution: "POP research · Calentamiento de Aguinaldo Veragua / DJ Monarka flyer (SP RD)",
    researchNotes:
      "Editor flyer — DOMINGO 13 DE DICIEMBRE; Punto de Encuentro Cafetería LA CHINA; Veragua arriba después del arbolito hacia Los Guao dónde Ovilio; Hora de Salida 2:00 PM; DJ Monarka El Therian en vivo; Organizado por La Abogada, Ovilio, Team Los Pisa Cascara & DJ Monarka, Hacienda Luis Canela, ranchos Veragua/Tenares. Cleaned poster hero. Reused venue los-guaos-veragua. Christmas primary + adventure + music. Same Sunday as geek-fest-pasarela-cosplay-navidad-2026-12-13.",
    updatedAt: "2026-12-02T21:00:00.000Z",
  },
  {
    eventId: "vinoteca-meneo-agapito-2026-12-19",
    body: "Free Christmas típico from 10 PM at Vinoteca / Hotel Marien Costa Dorada with Meneo La Voz and Agapito Almonte — wine-house accordion night, not Evolution’s El Rapper RD / 2BLE K club bill the same Saturday and not their 037 Malecón set on 28 Nov; WhatsApp +1 849-451-1197 for tables.",
    localized: {
      es: "Típico navideño gratis desde las 10 PM en Vinoteca / Hotel Marien Costa Dorada con Meneo La Voz y Agapito Almonte — noche de acordeón de vinoteca, no el cartel El Rapper RD / 2BLE K de Evolution el mismo sábado ni su set en 037 Malecón del 28 nov; WhatsApp +1 849-451-1197 para mesas.",
      fr: "Típico de Noël gratuit dès 22 h à Vinoteca / Hotel Marien Costa Dorada avec Meneo La Voz et Agapito Almonte — soirée accordéon wine house, pas le bill El Rapper RD / 2BLE K d’Evolution le même samedi ni leur set au 037 Malecón du 28 nov. ; WhatsApp +1 849-451-1197 pour les tables.",
    },
    priceFeel: "free",
    priceNote: "Free entry — WA +1 849-451-1197 · @vinotecamarienpp",
    priceNoteLocalized: {
      es: "Entrada gratis — WA +1 849-451-1197 · @vinotecamarienpp",
      fr: "Entrée gratuite — WA +1 849-451-1197 · @vinotecamarienpp",
    },
    attribution: "POP research · @vinotecamarienpp Meneo & Agapito Christmas flyer",
    researchNotes:
      "Editor flyer + IG caption @vinotecamarienpp — Sáb 19 Dic 2026 from 10 PM; GRATIS; Meneo La Voz & Agapito Almonte; Carretera Luperón Costa Dorada; RSVP 849-451-1197; Christmas primary (Navidad / Santa hat). Distinct from 037-bar-meneo-agapito-2026-11-28 and chiche-almonte-vinoteca-2026-11-28.",
    updatedAt: "2026-12-03T19:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-finetazo-carlos-rodriguez-2026-12-05",
    body: "Unofficial Finetazo after with Carlos Rodríguez on the Luis Ginebra rooftop — café-con-ron late energy, not Bandoleras Friday and not VOYVOY’s Saturday Session the same night in Cabarete; RSVP (809) 781-8677 / @ambarloungepop before you treat it as walk-in.",
    localized: {
      es: "After no oficial El Finetazo con Carlos Rodríguez en el rooftop de Luis Ginebra — energía tarde de café con ron, no Bandoleras del viernes ni el Saturday Session de VOYVOY esa misma noche en Cabarete; RSVP (809) 781-8677 / @ambarloungepop antes de asumir walk-in.",
      fr: "After non officiel El Finetazo avec Carlos Rodríguez sur le rooftop Luis Ginebra — énergie café-ron tardive, pas Bandoleras du vendredi ni le Saturday Session de VOYVOY la même nuit à Cabarete ; RSVP (809) 781-8677 / @ambarloungepop avant d’assumer un walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677 · @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677 · @ambarloungepop",
      fr: "Cover à confirmer — RSVP (809) 781-8677 · @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop El Finetazo After Party flyer",
    researchNotes:
      "Editor flyer + IG caption @ambarloungepop — Sáb 5 Dic 2026; AFTER PARTY EL FINETAZO NO OFICIAL; Carlos Rodríguez; Av. Luis Ginebra No. 45; RSVP (809) 781-8677. Same Sat as voyvoy-saturday-session-2026-12-05. Distinct from ambar-lounge-sebastian-crozz-2026-11-28.",
    updatedAt: "2026-12-03T18:45:00.000Z",
  },
  {
    eventId: "fortaleza-san-felipe-noche-larga-museos-navidad-2026-12-04",
    body: "Christmas Noche Larga at Fortaleza San Felipe Fri–Sun with extended hours (to 9 PM Fri/Sat, 6 PM Sun) — La Puntilla museum weekend from Dirección General de Museos, not Ocean World’s Christmas lights alone and not the fortress’s earlier blue-lights diabetes encendido.",
    localized: {
      es: "Noche Larga Navidad en Fortaleza San Felipe vie–dom con horario extendido (hasta 9 PM vie/sáb, 6 PM dom) — fin de semana de museo en La Puntilla de la Dirección General de Museos, no solo las luces de Ocean World ni el encendido azul de diabetes anterior de la fortaleza.",
      fr: "Noche Larga de Noël à Fortaleza San Felipe ven–dim avec horaires prolongés (jusqu’à 21 h ven/sam, 18 h dim) — week-end musée à La Puntilla de la Dirección General de Museos, pas seulement les lumières d’Ocean World ni l’allumage bleu diabète précédent de la forteresse.",
    },
    priceFeel: "varies",
    priceNote: "Admission TBA — @museosanfelipe · museosrd.gob.do",
    priceNoteLocalized: {
      es: "Entrada por confirmar — @museosanfelipe · museosrd.gob.do",
      fr: "Entrée à confirmer — @museosanfelipe · museosrd.gob.do",
    },
    attribution: "POP research · Museo Fortaleza San Felipe Noche Larga Navidad flyer",
    researchNotes:
      "Editor flyer — Noche Larga de Museos Versión Navidad; Museo Fortaleza San Felipe; 4, 5 y 6 diciembre 2026; Vie/Sáb 9 AM–9 PM; Dom 9 AM–6 PM; Dirección General de Museos + Ministerio de Cultura. Christmas primary + culture + festivals. ageHint all-ages. Distinct from fortaleza-san-felipe-encendido-luces-azules-2026-11-13.",
    updatedAt: "2026-12-03T18:30:00.000Z",
  },
  {
    eventId: "voyvoy-yvonne-band-alain-auclair-2026-12-11",
    body: "Free 7 PM Friday Vibes with The Yvonne Band at VOYVOY Cabarete Beach in loving memory of Alain Auclair — Live Music Season open on the bay, not Hard Rock’s MJ Tribute the same Friday and not the Saturday Session dance night the weekend before.",
    localized: {
      es: "Friday Vibes gratis a las 7 PM con The Yvonne Band en VOYVOY Cabarete Beach en memoria de Alain Auclair — arranque de Live Music Season frente a la bahía, no el Tribute MJ de Hard Rock ese mismo viernes ni el Saturday Session del fin de semana anterior.",
      fr: "Friday Vibes gratuit à 19 h avec The Yvonne Band à VOYVOY Cabarete Beach en mémoire d’Alain Auclair — ouverture de la Live Music Season face à la baie, pas le Tribute MJ du Hard Rock le même vendredi ni le Saturday Session du week-end d’avant.",
    },
    priceFeel: "free",
    priceNote: "No cover — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Sin cover — @voyvoybar · +1 809-571-0805",
      fr: "Sans cover — @voyvoybar · +1 809-571-0805",
    },
    attribution: "POP research · @voyvoybar The Yvonne Band / Alain Auclair flyer",
    researchNotes:
      "Editor flyer + FB Everything Cabarete post by voyvoy — Fri Dec 11 2026 7 PM; The Yvonne Band; in loving memory of Alain Auclair; NO COVER; Cabarete Beach. Distinct from voyvoy-saturday-session-2026-12-05 and hard-rock-mj-tribute-dance-2026-12-11.",
    updatedAt: "2026-12-03T18:15:00.000Z",
  },
  {
    eventId: "evolution-de-contrabando-dj-ricky-2026-12-04",
    body: "Friday De Contrabando at Evolution in San Marcos with DJ Ricky and neveritas stacks — GTA VI–themed club night at Antigua Villana, not Latin Disco’s Welcome Christmas or Twenty’s Pijama Christmas the same Friday; confirm cover on @evolution_disco_club146.",
    localized: {
      es: "Viernes De Contrabando en Evolution San Marcos con DJ Ricky y neveritas — noche de club vibe GTA VI en Antigua Villana, no Welcome Christmas de Latin Disco ni Pijama Christmas de Twenty ese mismo viernes; confirma cover en @evolution_disco_club146.",
      fr: "Vendredi De Contrabando à Evolution San Marcos avec DJ Ricky et neveritas — soirée club vibe GTA VI à Antigua Villana, pas Welcome Christmas de Latin Disco ni Pijama Christmas de Twenty le même vendredi ; confirmez le cover sur @evolution_disco_club146.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @evolution_disco_club146 · +1 849-253-5178",
    priceNoteLocalized: {
      es: "Cover por confirmar — @evolution_disco_club146 · +1 849-253-5178",
      fr: "Cover à confirmer — @evolution_disco_club146 · +1 849-253-5178",
    },
    attribution: "POP research · @evolution_disco_club146 De Contrabando flyer",
    researchNotes:
      "Editor flyer — Vie 4 Dic 2026; DE CONTRABANDO; DJ RICKY + NEVERITAS; Evolution Disco Club 146 Antigua Villana; GTA VI art. Same Fri as latin-disco-welcome-christmas-2026-12-04 / twenty-disco-pijama-christmas-2026-12-04. Distinct from evolution-2ble-k-bujia-planton-2026-12-19.",
    updatedAt: "2026-12-03T20:00:00.000Z",
  },
  {
    eventId: "rancho-catalina-nye-2026-12-31",
    body: "New Year’s Eve at Rancho La Catalina with Ray Polanco, Henry Garcia, Charlie Rodriguez, Monchy Capricho, and Raul Román — countryside live send-off in El Cupey, not Hard Rock Sosúa’s Hits countdown the same night; reserve +1 809-781-3737 before you assume walk-in.",
    localized: {
      es: "Año Nuevo en Rancho La Catalina con Ray Polanco, Henry Garcia, Charlie Rodriguez, Monchy Capricho y Raul Román — despedida en vivo en El Cupey, no el countdown Hits de Hard Rock Sosúa esa misma noche; reserva +1 809-781-3737 antes de asumir walk-in.",
      fr: "Nouvel An au Rancho La Catalina avec Ray Polanco, Henry Garcia, Charlie Rodriguez, Monchy Capricho et Raul Román — soirée live à El Cupey, pas le countdown Hits du Hard Rock Sosúa la même nuit ; réservez +1 809-781-3737 avant d’assumer un walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Reserve +1 809-781-3737 · @rancholacatalina",
    priceNoteLocalized: {
      es: "Reserva +1 809-781-3737 · @rancholacatalina",
      fr: "Réservez +1 809-781-3737 · @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina Happy New Year flyer",
    researchNotes:
      "Editor flyer + IG caption @rancholacatalina — 31 Dic 2026; Ray Polanco · Henry Garcia · Charlie Rodriguez · Monchy Capricho · Raul Román; Reserva 809.781.3737. Same night as hard-rock-nye-hits-2026-12-31. Distinct from rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25.",
    updatedAt: "2026-12-03T20:15:00.000Z",
  },
  {
    eventId: "parada-choco-manilos-band-2026-12-08",
    body: "Tuesday 5–7 PM Manilo's Band aperitivo at Parada Choco on the Sosúa–Cabarete road — free finger food at the table, Swiss-Italian House of Music energy, not Enrico’s Nov 24 guest set; RSVP +1 809-804-2510 / @paradaelchoco.",
    localized: {
      es: "Martes 5–7 PM aperitivo Manilo's Band en Parada Choco en la carretera Sosúa–Cabarete — finger food gratis en la mesa, energía House of Music suizo-italiana, no el set de Enrico del 24 nov; RSVP +1 809-804-2510 / @paradaelchoco.",
      fr: "Mardi 17 h–19 h aperitivo Manilo's Band à Parada Choco sur la route Sosúa–Cabarete — finger food gratuit à table, énergie House of Music suisse-italienne, pas le set d’Enrico du 24 nov. ; RSVP +1 809-804-2510 / @paradaelchoco.",
    },
    priceFeel: "free",
    priceNote: "Free finger food 5–7 PM — RSVP +1 809-804-2510 · @paradaelchoco",
    priceNoteLocalized: {
      es: "Finger food gratis 5–7 PM — RSVP +1 809-804-2510 · @paradaelchoco",
      fr: "Finger food gratuit 17 h–19 h — RSVP +1 809-804-2510 · @paradaelchoco",
    },
    attribution: "POP research · @paradaelchoco Manilo's Band aperitivo flyer",
    researchNotes:
      "Editor flyer + IG @paradaelchoco — Tue Dec 8 2026 5–7p; MANILO'S BAND; free finger food; Plaza Buen Gusto; RSVP +1 809 804 2510. Distinct from parada-choco-enrico-aperitivo-2026-11-24. Hero is editorial restyle (`parada-choco-manilos-band-2026-12-08-v2.jpg`).",
    updatedAt: "2026-12-03T20:30:00.000Z",
  },
  {
    eventId: "tiki-bar-flowdance-2026-12-04",
    body: "Friday 9 PM Flowdance is back for this night at the central Cabarete thatch bar near Casino #1 — tropical dance-floor energy, not Latin Disco Welcome Christmas or Evolution De Contrabando the same Friday; confirm doors on @tikibarcabarete.",
    localized: {
      es: "Viernes 9 PM Flowdance de vuelta esta noche en el bar tiki del centro de Cabarete cerca del Casino #1 — energía de pista tropical, no Welcome Christmas de Latin Disco ni De Contrabando de Evolution ese mismo viernes; confirma puertas en @tikibarcabarete.",
      fr: "Vendredi 21 h Flowdance de retour pour cette soirée au bar tiki du centre de Cabarete près du Casino #1 — énergie dancefloor tropicale, pas Welcome Christmas de Latin Disco ni De Contrabando d’Evolution le même vendredi ; confirmez les portes sur @tikibarcabarete.",
    },
    priceFeel: "varies",
    priceNote: "Cover not on flyer — confirm @tikibarcabarete",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — confirma @tikibarcabarete",
      fr: "Cover absent de l’affiche — confirmez @tikibarcabarete",
    },
    attribution: "POP research · @tikibarcabarete Animación Flowdance flyer",
    researchNotes:
      "Editor flyer — 04/12 9 PM ANIMACIÓN FLOWDANCE @tikibarcabarete; one-off (not weekly). Distinct title from tiki-bar-flowdance-2026-10-30. Same Fri as latin-disco-welcome-christmas-2026-12-04 / evolution-de-contrabando-dj-ricky-2026-12-04.",
    updatedAt: "2026-12-04T01:00:00.000Z",
  },
  {
    eventId: "castillo-mundo-king-daily",
    seriesKey: "castillo-mundo-king:daily",
    body: "Worth the hill taxi when you want weird architecture and bay terraces — plan stairs and heat, not a quick Pedro Clisante gallery hop.",
    localized: {
      es: "Vale el taxi a la colina si quieres arquitectura rara y terrazas a la bahía — planifica escaleras y calor, no un salto rápido de galería en Pedro Clisante.",
      fr: "Ça vaut le taxi jusqu’à la colline pour l’architecture bizarre et les terrasses sur la baie — prévoyez marches et chaleur, pas un saut galerie rapide sur Pedro Clisante.",
    },
    priceFeel: "budget",
    priceNote: "Typical door ~RD$300 — confirm at castillomundoking.com / +1 809-309-1888",
    priceNoteLocalized: {
      es: "Entrada típica ~RD$300 — confirma en castillomundoking.com / +1 809-309-1888",
      fr: "Entrée typique ~RD$300 — confirmez sur castillomundoking.com / +1 809-309-1888",
    },
    attribution: "POP research · castillomundoking.com + editor place photos",
    researchNotes:
      "Official site Camino del Llibre +1 809-309-1888; visitor guides cite daily ~8–18h / RD$300. Rolf Schulz 1990–2018. Coords Google Places 19.75521,-70.50842. Discovery FB El tránsito en puerto plata; heroes are editor-supplied place shots (not FB scrapes).",
    updatedAt: "2026-12-04T14:00:00.000Z",
  },
  {
    eventId: "team-animal-aguinaldo-parque-flores-2026-12-05",
    body: "5:30 AM Christmas carol run at Parque Las Flores with Sosúa Runners joining Team Animal — El Batey plaza start with hot chocolate, not the Nov Charamicos Aguinaldo and not the Dec 19 Malecón 5K; confirm the meeting point before you set an alarm.",
    localized: {
      es: "Carrera-aguinaldo a las 5:30 AM en Parque Las Flores con Sosúa Runners acompañando a Team Animal — salida en la plaza de El Batey con chocolate caliente, no el Aguinaldo de Charamicos en nov ni el 5K del Malecón el 19 dic; confirma el punto de encuentro antes de poner la alarma.",
      fr: "Course-aguinaldo à 5 h 30 au Parque Las Flores avec Sosúa Runners aux côtés de Team Animal — départ sur la place d’El Batey avec chocolat chaud, pas l’Aguinaldo de Charamicos en nov. ni le 5K du Malecón le 19 déc. ; confirmez le point de rendez-vous avant de régler le réveil.",
    },
    priceFeel: "varies",
    priceNote: "Registration TBA — Team Animal · Sosúa Runners · Parque Las Flores 5:30 AM",
    priceNoteLocalized: {
      es: "Inscripción por confirmar — Team Animal · Sosúa Runners · Parque Las Flores 5:30 AM",
      fr: "Inscription à confirmer — Team Animal · Sosúa Runners · Parque Las Flores 5 h 30",
    },
    attribution:
      "POP research · Team Animal / Sosúa Runners Aguinaldo flyer",
    researchNotes:
      "Editor flyer — Sábado 5; 5:30 a.m.; Parque las Flores El Batey; Sosúa Runners acompañando Team Animal; té / chocolate; gorros y pijama navideños; ageHint family. Venue parque-las-flores-sosua. Not team-animal-aguinaldo-5k-2026-11-28 / aguinaldo-5k-navideno-2026-12-19. Hero is editorial restyle.",
    updatedAt: "2026-12-04T17:00:00.000Z",
  },
  {
    eventId: "meclao-parranda-navidena-2026-12-05",
    body: "Saturday Parranda Navideña at Meclao on Luis Ginebra 49 with Sebastián Cross and DJ Choco — Christmas dress (brillo) and welcome drink until 10 PM; rooftop holiday party, not Ambar’s Finetazo After Party the same night at No. 45; reserve +1 829-374-7028.",
    localized: {
      es: "Sábado Parranda Navideña en Meclao en Luis Ginebra 49 con Sebastián Cross y DJ Choco — dress code navideño (brillo) y welcome drink hasta las 10 PM; fiesta de rooftop, no el Finetazo After Party de Ambar la misma noche en el No. 45; reserva +1 829-374-7028.",
      fr: "Samedi Parranda Navideña au Meclao, Luis Ginebra 49, avec Sebastián Cross et DJ Choco — dress code Noël (brillo) et welcome drink jusqu’à 22 h ; fête rooftop, pas le Finetazo After Party d’Ambar la même nuit au n° 45 ; réservez +1 829-374-7028.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA · welcome drink until 10 PM — +1 829-374-7028 · @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar · welcome drink hasta 10 PM — +1 829-374-7028 · @meclaorooftop",
      fr: "Cover à confirmer · welcome drink jusqu’à 22 h — +1 829-374-7028 · @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop Parranda Navideña flyer",
    researchNotes:
      "Editor flyer + IG caption @meclaorooftop — Sáb 5 Dic 2026; PARRANDA NAVIDEÑA; Sebastián Cross x DJ Choco (@sebastiancrozz x @ch.17x); dress code Navideño brillo; welcome drink hasta 10 PM; reservas 829-374-7028 (caption also typed 829-874-7028 — used flyer/venue 374). Christmas primary. Same Sat as ambar-lounge-finetazo-carlos-rodriguez-2026-12-05. Flyer hero; one-poster stays in raw-exports until use it.",
    updatedAt: "2026-12-04T17:30:00.000Z",
  },
  {
    eventId: "green-one-mitch-lopez-2026-12-26",
    body: "Saturday 8 PM Mitch López live at Green One’s Playa Dorada pool deck — gated residential sports-bar night with Corona; confirm guest access +1 829-521-8298 before you treat it like a public mall crawl, and don’t confuse it with the pajama brunch earlier in December.",
    localized: {
      es: "Sábado 8 PM Mitch López en vivo en el deck de piscina de Green One en Playa Dorada — noche de sports bar residencial con Corona; confirma acceso de invitados +1 829-521-8298 antes de tratarlo como un mall público, y no lo confundas con el pajama brunch a principios de diciembre.",
      fr: "Samedi 20 h Mitch López en live sur le deck piscine Green One à Playa Dorada — soirée sports bar résidentielle avec Corona ; confirmez l’accès invités +1 829-521-8298 avant de le traiter comme un mall public, et ne le confondez pas avec le pajama brunch plus tôt en décembre.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — +1 829-521-8298 · greenoneplayadorada.com",
    priceNoteLocalized: {
      es: "Cover por confirmar — +1 829-521-8298 · greenoneplayadorada.com",
      fr: "Cover à confirmer — +1 829-521-8298 · greenoneplayadorada.com",
    },
    attribution: "POP research · Green One Mitch López flyer",
    researchNotes:
      "Editor flyer — Sáb 26 Dic 2026 8:00 PM; Green One Sports Bar & Restaurante; Música en vivo Mitch López; Invita Corona. callForPricing; guest access may be gated.",
    updatedAt: "2026-12-05T16:00:00.000Z",
  },
  {
    eventId: "alcaldia-encendido-arbol-parque-central-2026-12-06",
    body: "Free Sunday 6:30 PM tree lighting in Parque Central under Alcaldía “Llegó la Navidad” — pin Plaza Independencia for the civic encendido, not the Alcaldía musical night at the same park on Thursday 10 Dec.",
    localized: {
      es: "Encendido gratis el domingo a las 6:30 PM en el Parque Central bajo “Llegó la Navidad” de la Alcaldía — clava Plaza Independencia para el encendido cívico, no la noche musical de la Alcaldía en el mismo parque el jueves 10 dic.",
      fr: "Allumage gratuit dimanche à 18 h 30 au Parque Central sous « Llegó la Navidad » de l’Alcaldía — épinglez Plaza Independencia pour l’encendido civique, pas la soirée musicale de l’Alcaldía au même parc le jeudi 10 déc.",
    },
    priceFeel: "free",
    priceNote: "Free civic tree lighting — Parque Central Puerto Plata",
    priceNoteLocalized: {
      es: "Encendido cívico gratis — Parque Central Puerto Plata",
      fr: "Allumage civique gratuit — Parque Central Puerto Plata",
    },
    attribution: "POP research · Alcaldía Encendido del Árbol flyer",
    researchNotes:
      "Editor flyer — Dom 06 Dic 6:30 PM; Encendido del Árbol Navideño; Parque Central; Alcalde Roquelito García; PROPEEP. Christmas primary + culture + festivals. ageHint family. Distinct from alcaldia-presentacion-musical-parque-central-2026-12-10.",
    updatedAt: "2026-12-05T15:00:00.000Z",
  },
  {
    eventId: "alcaldia-presentacion-musical-parque-central-2026-12-10",
    body: "Free Thursday park concert under the Alcaldía “Llegó la Navidad” banner — Plaza Independencia pin; start time isn’t on the flyer, and don’t mix it with PROPEEP’s 7 PM Luces de Navidad Mark B bill the same park night.",
    localized: {
      es: "Concierto gratis el jueves en el parque bajo el lema “Llegó la Navidad” de la Alcaldía — pin Plaza Independencia; la hora no está en el flyer, y no lo mezcles con Luces de Navidad Mark B de PROPEEP a las 7 PM la misma noche en el parque.",
      fr: "Concert gratuit le jeudi dans le parc sous la bannière « Llegó la Navidad » de l’Alcaldía — épingle Plaza Independencia ; l’heure n’est pas sur l’affiche, et ne le confondez pas avec Luces de Navidad Mark B de PROPEEP à 19 h la même soirée au parc.",
    },
    priceFeel: "free",
    priceNote: "Free civic park concert — start time TBA on flyer",
    priceNoteLocalized: {
      es: "Concierto cívico gratis — hora de inicio por confirmar en el flyer",
      fr: "Concert civique gratuit — heure de début à confirmer sur l’affiche",
    },
    attribution: "POP research · Alcaldía Presentación Musical flyer",
    researchNotes:
      "Editor flyer — Jue 10 Dic; Presentación Musical; Parque Central; Llegó la Navidad / Alcaldía. No start time printed. Christmas primary + music + culture. ageHint family. Distinct from propeep-luces-navidad-mark-b-2026-12-10 and alcaldia-encendido-arbol-parque-central-2026-12-06.",
    updatedAt: "2026-12-09T20:30:00.000Z",
  },
  {
    eventId: "propeep-luces-navidad-mark-b-2026-12-10",
    body: "Free Thursday 7 PM Luces de Navidad at Parque Central with Mark B and Pablo Martínez — Plaza Independencia pin under the PROPEEP / Alcaldía banner; family lights night, not the Alcaldía Presentación Musical listing and not Grand Prix’s Friday típico in La Javilla.",
    localized: {
      es: "Gratis el jueves a las 7 PM Luces de Navidad en el Parque Central con Mark B y Pablo Martínez — pin Plaza Independencia bajo el lema PROPEEP / Alcaldía; noche familiar de luces, no la Presentación Musical de la Alcaldía ni el típico del viernes en Grand Prix La Javilla.",
      fr: "Gratuit jeudi 19 h Luces de Navidad au Parque Central avec Mark B et Pablo Martínez — épingle Plaza Independencia sous la bannière PROPEEP / Alcaldía ; soirée familiale sous les lumières, pas la Présentation musicale de l’Alcaldía ni le típico du vendredi au Grand Prix La Javilla.",
    },
    priceFeel: "free",
    priceNote: "Free civic park concert — 7:00 PM",
    priceNoteLocalized: {
      es: "Concierto cívico gratis — 7:00 PM",
      fr: "Concert civique gratuit — 19 h",
    },
    attribution: "POP research · PROPEEP Luces de Navidad / Mark B flyer",
    researchNotes:
      "Editor PROPEEP flyer + IG @propeep.gob — Jue 10 Dic 2026 7:00 PM; Mark B + Pablo Martínez; Parque Central; La Brisita Viene a Ti con Luces de Navidad; PROPEEP + Alcaldía. Christmas primary + music + culture. ageHint family. Separate id from alcaldia-presentacion-musical-parque-central-2026-12-10. Distinct from alcaldia-encendido-arbol-parque-central-2026-12-06.",
    updatedAt: "2026-12-09T20:00:00.000Z",
  },
  {
    eventId: "ultra-infinity-natalija-tumpej-thursdays-weekly",
    seriesKey: "ultra-infinity-cabarete:weekly:4",
    body: "Sit-down Thursday — the opposite of Ojo's Latin Thursdays dance floor; come for dinner at sunset, not to dance.",
    localized: {
      es: "Jueves de mesa, lo contrario de la pista latina de Ojo los mismos jueves; ven a cenar al atardecer, no a bailar.",
      fr: "Jeudi assis, à l’opposé de la piste latine d’Ojo le même soir ; venez dîner au coucher du soleil, pas pour danser.",
    },
    priceFeel: "varies",
    priceNote: "Cover not printed — restaurant spend; confirm with the hotel at +1 809-480-2698",
    priceNoteLocalized: {
      es: "Cover no impreso — gasto de restaurante; confirma con el hotel al +1 809-480-2698",
      fr: "Cover non imprimé — dépense restaurant ; confirmez avec l’hôtel au +1 809-480-2698",
    },
    attribution: "POP research · Ultra Infinity flyer + IG",
    ratingCite: "Trip.com 4.6/5 · 7 reviews",
    researchNotes: "Editor flyer 'Live Music Nights' — Natalija Tumpej every Thu 7–9 PM; IG profile + hotel policy page for address/phone/hours; contrast with LAX Ojo Latin Thursdays.",
    updatedAt: "2026-12-06T16:00:00.000Z",
  },
  {
    eventId: "ultra-infinity-nick-levesque-wednesdays-weekly",
    seriesKey: "ultra-infinity-cabarete:weekly:3",
    body: "The quietest of the three — an acoustic start-of-week set; go for the guitar and the sunset, not a late night.",
    localized: {
      es: "El más tranquilo de los tres — set acústico de inicio de semana; ven por la guitarra y el atardecer, no por la noche larga.",
      fr: "Le plus calme des trois — set acoustique en début de semaine ; venez pour la guitare et le coucher du soleil, pas pour la nuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover not printed — restaurant spend; confirm with the hotel at +1 809-480-2698",
    priceNoteLocalized: {
      es: "Cover no impreso — gasto de restaurante; confirma con el hotel al +1 809-480-2698",
      fr: "Cover non imprimé — dépense restaurant ; confirmez avec l’hôtel au +1 809-480-2698",
    },
    attribution: "POP research · Ultra Infinity flyer + IG",
    ratingCite: "Trip.com 4.6/5 · 7 reviews",
    researchNotes: "Editor flyer — Nick Levesque (The Cavalier Son) every Wed 7–9 PM starting 16 Dec 2026.",
    updatedAt: "2026-12-06T15:00:00.000Z",
  },
  {
    eventId: "ultra-infinity-francesca-samu-fridays-weekly",
    seriesKey: "ultra-infinity-cabarete:weekly:5",
    body: "A seated Friday duo at dinner hour — the early alternative to LAX's late reggae Friday; arrive before nine for the set.",
    localized: {
      es: "Dúo sentado en horario de cena — la alternativa temprana al reggae tardío del viernes en LAX; llega antes de las nueve para el set.",
      fr: "Duo assis à l’heure du dîner — l’option tôt le soir face au reggae tardif du vendredi au LAX ; arrivez avant 21 h pour le set.",
    },
    priceFeel: "varies",
    priceNote: "Cover not printed — restaurant spend; confirm with the hotel at +1 809-480-2698",
    priceNoteLocalized: {
      es: "Cover no impreso — gasto de restaurante; confirma con el hotel al +1 809-480-2698",
      fr: "Cover non imprimé — dépense restaurant ; confirmez avec l’hôtel au +1 809-480-2698",
    },
    attribution: "POP research · Ultra Infinity flyer + IG",
    ratingCite: "Trip.com 4.6/5 · 7 reviews",
    researchNotes: "Editor flyer — Francesca & Samu every Friday. Flyer crop cuts off the end time ('TO 9'); assumed 9 PM, confirm with the hotel.",
    updatedAt: "2026-12-06T14:00:00.000Z",
  },
  {
    eventId: "disco-club-hot-night-gogo-2026-12-10",
    body: "Thursday Hot Night gogo bill at Latin Disco by the Brugal depots — Dec 10 flyer after Welcome Christmas; cover isn’t printed, so call 829-563-9469 before you treat doors as walk-in.",
    localized: {
      es: "Jueves Hot Night de gogo en Latin Disco frente a Brugal — flyer del 10 dic después de Welcome Christmas; el cover no está impreso, llama al 829-563-9469 antes de asumir walk-in.",
      fr: "Jeudi Hot Night gogo au Latin Disco face à Brugal — affiche du 10 déc après Welcome Christmas ; le cover n’est pas imprimé, appelez le 829-563-9469 avant d’assumer walk-in.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — 829-563-9469 · @latindiscoclubpp · 18+",
    priceNoteLocalized: {
      es: "Cover por confirmar — 829-563-9469 · @latindiscoclubpp · 18+",
      fr: "Cover à confirmer — 829-563-9469 · @latindiscoclubpp · 18+",
    },
    attribution: "POP research · @latindiscoclubpp Hot Night GOGO Dancers flyer",
    researchNotes:
      "Editor flyer — Jue 10 Dic HOT NIGHT GOGO DANCERS NIGHT; Av. Manolo Tavarez Justo frente Brugal; 829-563-9469; ageHint 18-plus. Distinct from disco-club-gogo-dancers-2026-11-26 and latin-disco-welcome-christmas-2026-12-04.",
    updatedAt: "2026-12-07T13:00:00.000Z",
  },
  {
    eventId: "francesca-samuele-natura-cabana-2026-12-12",
    body: "Saturday 7–9:30 PM rock/pop/funk duo at Natura Restaurant — Francesca & Samuele back on the Perla Marina deck after their Oct 24 set; book +1 849-214-7010 before you treat it like a free Calle Principal open mic.",
    localized: {
      es: "Dúo rock/pop/funk sábado 7–9:30 PM en Natura Restaurant — Francesca & Samuele de vuelta en la terraza de Perla Marina tras el set del 24 oct; reserva +1 849-214-7010 antes de tratarlo como open mic gratis en Calle Principal.",
      fr: "Duo rock/pop/funk samedi 19 h–21 h 30 au Natura Restaurant — Francesca & Samuele de retour sur la terrasse Perla Marina après le 24 oct. ; réservez +1 849-214-7010 avant de le traiter comme open mic gratuit sur Calle Principal.",
    },
    priceFeel: "moderate",
    priceNote: "Book your table — +1 849-214-7010 / naturacabana.com",
    priceNoteLocalized: {
      es: "Reserva tu mesa — +1 849-214-7010 / naturacabana.com",
      fr: "Réservez votre table — +1 849-214-7010 / naturacabana.com",
    },
    attribution: "POP research · Natura Saturday live Francesca & Samuele Dec 12 flyer",
    researchNotes:
      "Editor flyer — SATURDAY DEC 12; 7 PM–9:30 PM; Francesca & Samuele; Rock, pop, funk; Natura Restaurant. Distinct title from francesca-samuele-natura-cabana-2026-10-24. Same Sat as drifter-dj-kinue + voyvoy OF REZZ session.",
    updatedAt: "2026-12-07T14:00:00.000Z",
  },
  {
    eventId: "drifter-dj-kinue-2026-12-12",
    body: "Dinner by the sea at Drifter then DJ Kinue from 8 PM — New York-to-Cabarete guest set on Plaza Carib Wind; WhatsApp +1 829-702-2312 for a table before the bay gets packed, and don’t confuse it with VOYVOY’s Saturday Session the same night.",
    localized: {
      es: "Cena frente al mar en Drifter y luego DJ Kinue desde las 8 PM — set invitado de Nueva York a Cabarete en Plaza Carib Wind; WhatsApp +1 829-702-2312 para mesa antes de que se llene la bahía, y no lo confundas con el Saturday Session de VOYVOY la misma noche.",
      fr: "Dîner au bord de mer au Drifter puis DJ Kinue dès 20 h — set invité New York→Cabarete à Plaza Carib Wind ; WhatsApp +1 829-702-2312 pour une table avant que la baie se remplisse, et ne confondez pas avec le Saturday Session du VOYVOY la même nuit.",
    },
    priceFeel: "moderate",
    priceNote: "Reservations WhatsApp +1 829-702-2312 · @driftercabarete",
    priceNoteLocalized: {
      es: "Reservaciones WhatsApp +1 829-702-2312 · @driftercabarete",
      fr: "Réservations WhatsApp +1 829-702-2312 · @driftercabarete",
    },
    attribution: "POP research · @driftercabarete DJ Kinue flyer + caption",
    researchNotes:
      "Editor flyer + IG — Sat 12 Dec; FROM NEW YORK TO CABARETE; dinner by the sea; live DJ from 8 PM; @djkinue; WhatsApp +1 829 702 2312; Plaza Carib Wind. photoTags djkinue. Same Sat as francesca-samuele-natura + voyvoy-saturday-session-2026-12-12.",
    updatedAt: "2026-12-07T15:00:00.000Z",
  },
  {
    eventId: "voyvoy-saturday-session-2026-12-12",
    body: "Bayfront Saturday Session at VOYVOY with OF REZZ and ZEOX — next after the 5 Dec Justin Beatz night; start and cover aren’t on the art, so expect late dance until 3 AM and confirm the door before you call it free.",
    localized: {
      es: "Saturday Session frente a la bahía en VOYVOY con OF REZZ y ZEOX — el siguiente tras la noche del 5 dic con Justin Beatz; la hora y el cover no están en el arte, así que espera baile tarde hasta las 3 AM y confirma puerta antes de decir que es gratis.",
      fr: "Saturday Session face à la baie au VOYVOY avec OF REZZ et ZEOX — après la nuit du 5 déc. Justin Beatz ; l’heure et le cover ne sont pas sur l’art, donc attendez-vous à danser tard jusqu’à 3 h et confirmez la porte avant de dire que c’est gratuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Cover por confirmar — @voyvoybar · +1 809-571-0805",
      fr: "Cover à confirmer — @voyvoybar · +1 809-571-0805",
    },
    attribution: "POP research · @voyvoybar Saturday Session flyer (OF REZZ / ZEOX)",
    researchNotes:
      "Editor flyer — SATURDAY SESSION AT VOYVOY; OF REZZ, ZEOX; Popovichu + VoyVoy logos; no date/start/cover on art (Add-to-story UI removed). Next Saturday after 5 Dec session = 12 Dec 2026. Distinct title from voyvoy-saturday-session-2026-12-05. Same Sat as drifter-dj-kinue-2026-12-12.",
    updatedAt: "2026-12-07T16:00:00.000Z",
  },
  {
    eventId: "aura-cavalier-son-2026-12-10",
    body: "Thursday 8 PM acoustic at Aura with The Cavalier Son — a one-off bay set before Nick’s Ultra Infinity Wednesday residency starts 16 Dec; WhatsApp +1 829-787-0140 for a table, and don’t confuse it with Natalija’s Aura Thursday template.",
    localized: {
      es: "Jueves 8 PM acústico en Aura con The Cavalier Son — set único frente a la bahía antes de que la residencia de miércoles de Nick en Ultra Infinity empiece el 16 dic; WhatsApp +1 829-787-0140 por mesa, y no lo confundas con el template de jueves de Natalija en Aura.",
      fr: "Jeudi 20 h acoustique à Aura avec The Cavalier Son — set ponctuel face à la baie avant la résidence mercredi de Nick à Ultra Infinity le 16 déc. ; WhatsApp +1 829-787-0140 pour une table, et ne confondez pas avec le template jeudi Natalija à Aura.",
    },
    priceFeel: "varies",
    priceNote: "Tables WhatsApp +1 829-787-0140 · @auracabarete",
    priceNoteLocalized: {
      es: "Mesas WhatsApp +1 829-787-0140 · @auracabarete",
      fr: "Tables WhatsApp +1 829-787-0140 · @auracabarete",
    },
    attribution: "POP research · @auracabarete The Cavalier Son flyer",
    researchNotes:
      "Editor flyer — aura; The Cavalier Son LIVE MUSIC; Jueves 10 / 8:00 PM. Seeded 10 Dec 2026. Distinct from ultra-infinity-nick-levesque-wednesdays-weekly (starts 16 Dec).",
    updatedAt: "2026-12-08T12:30:00.000Z",
  },
  {
    eventId: "sea-horse-cavalier-son-2026-12-12",
    body: "Saturday 6:30–9:30 PM The Cavalier Son at Sea Horse Ranch — acoustic rock-to-folk hits the same evening as the Holiday Night Market; WhatsApp (809) 467-8766 for gate questions, and don’t treat it as Nick’s Aura Thursday or his Ultra Infinity Wednesday residency.",
    localized: {
      es: "Sábado 6:30–9:30 p. m. The Cavalier Son en Sea Horse Ranch — hits acústicos de rock a folk la misma noche del Holiday Night Market; WhatsApp (809) 467-8766 para el portón, y no lo trates como el jueves de Nick en Aura ni su residencia de miércoles en Ultra Infinity.",
      fr: "Samedi 18 h 30–21 h 30 The Cavalier Son à Sea Horse Ranch — hits acoustiques rock-to-folk le même soir que le Holiday Night Market ; WhatsApp (809) 467-8766 pour le portail, et ne le traitez pas comme le jeudi de Nick à Aura ni sa résidence mercredi à Ultra Infinity.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — market WhatsApp (809) 467-8766 · @seahorseranchcabarete",
    priceNoteLocalized: {
      es: "Cover por confirmar — WhatsApp mercado (809) 467-8766 · @seahorseranchcabarete",
      fr: "Cover à confirmer — WhatsApp marché (809) 467-8766 · @seahorseranchcabarete",
    },
    attribution: "POP research · @seahorseranchcabarete The Cavalier Son flyer",
    researchNotes:
      "Editor flyer — SEA HORSE RANCH Fine Caribbean Living; The Cavalier Son; SATURDAY DECEMBER 12; FROM 6:30 - 9:30; rock country blues folk. Same evening as sea-horse-holiday-night-market-2026-12-12. Distinct from aura-cavalier-son-2026-12-10 and ultra-infinity-nick-levesque-wednesdays-weekly.",
    updatedAt: "2026-12-09T19:00:00.000Z",
  },
  {
    eventId: "cabarete-boxing-sparring-fury-joshua-2026-12-11",
    body: "Friday 6 PM open sparring at CBC then Fury vs Joshua on the big screen — confirmed Cardiff fight night with Khong Kwan food specials; ring time is for amateurs through pros, so treat the watch party as the late main event.",
    localized: {
      es: "Viernes 6 PM open sparring en CBC y luego Fury vs Joshua en pantalla grande — pelea confirmada de Cardiff con especiales de Khong Kwan; el ring es para amateurs hasta pros, así que trata el watch party como el main event tarde.",
      fr: "Vendredi 18 h open sparring au CBC puis Fury vs Joshua sur grand écran — combat Cardiff confirmé avec specials Khong Kwan ; le ring va des amateurs aux pros, donc traitez le watch party comme le main event tardif.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @cabareteboxingclub · Khong Kwan food specials",
    priceNoteLocalized: {
      es: "Cover por confirmar — @cabareteboxingclub · especiales Khong Kwan",
      fr: "Cover à confirmer — @cabareteboxingclub · specials Khong Kwan",
    },
    attribution: "POP research · @cabareteboxingclub Open Sparring / Fury vs Joshua flyer",
    researchNotes:
      "Editor flyer + caption — THIS FRIDAY 6 PM open sparring; Fury vs Joshua live on big screen; confirmed fight Fri 11 Dec 2026 Cardiff. Khong Kwan Thai. Distinct from earlier CBC movie nights.",
    updatedAt: "2026-12-08T13:00:00.000Z",
  },
  {
    eventId: "cedaky-mago-gody-navidad-2026-12-12",
    body: "Free 6 PM Christmas magic with Mago Gody on Cedaky’s first level — family mall show with entrada gratuita; easier than a ticketed amphitheater night, and not the Nov 14 Show Navideño slot.",
    localized: {
      es: "Magia navideña gratis a las 6 PM con Mago Gody en el primer nivel de Cedaky — show familiar del mall con entrada gratuita; más fácil que una noche de anfiteatro con ticket, y no es el slot del Show Navideño del 14 nov.",
      fr: "Magie de Noël gratuite à 18 h avec Mago Gody au premier niveau de Cedaky — show familial du mall en entrée libre ; plus simple qu’une soirée amphithéâtre billetée, et pas le créneau Show Navideño du 14 nov.",
    },
    priceFeel: "free",
    priceNote: "Entrada gratuita — @cedakymall · primer nivel",
    priceNoteLocalized: {
      es: "Entrada gratuita — @cedakymall · primer nivel",
      fr: "Entrée gratuite — @cedakymall · premier niveau",
    },
    attribution: "POP research · @cedakymall Mago Gody Navidad flyer + caption",
    researchNotes:
      "Editor flyer — Sábado 12 Dic 6 PM; ENTRADA GRATUITA; Mago Gody; primer nivel; christmas primary; ageHint family. Distinct from cedaky-show-navideno-2026-11-14.",
    updatedAt: "2026-12-08T14:00:00.000Z",
  },
  {
    eventId: "serie-121-dj-demente-2026-12-12",
    body: "DJ Demente back at Serie 121 in Villa Isabela on Sat 12 Dec — same liquor-store floor as the 5 Dec Exóticos night, with printed beer specials; confirm doors before you treat the trip west as walk-in free.",
    localized: {
      es: "DJ Demente de vuelta en Serie 121 en Villa Isabela el sáb 12 dic — el mismo piso de liquor store que el Exóticos del 5 dic, con especiales de cerveza impresos; confirma puertas antes de tratar el viaje al oeste como walk-in gratis.",
      fr: "DJ Demente de retour chez Serie 121 à Villa Isabela le sam. 12 déc. — même liquor store que l’Exóticos du 5 déc., avec specials bière imprimés ; confirmez les portes avant de traiter le trajet ouest comme walk-in gratuit.",
    },
    priceFeel: "budget",
    priceNote: "Cerveza peq RD$100 / grande RD$150 on flyer — @serie121liquorstore",
    priceNoteLocalized: {
      es: "Cerveza peq RD$100 / grande RD$150 en flyer — @serie121liquorstore",
      fr: "Bière peq RD$100 / grande RD$150 sur flyer — @serie121liquorstore",
    },
    attribution: "POP research · @serie121liquorstore DJ Demente Live flyer",
    researchNotes:
      "Editor flyer — SAB 12 DIC; DJ DEMENTE LIVE; cervezas peq $100 & grande $150; Villa Isabela. Distinct from serie-121-exoticos-dj-demente-2026-12-05.",
    updatedAt: "2026-12-08T13:30:00.000Z",
  },
  {
    eventId: "toscana-rey-kruz-2026-12-13",
    body: "Sunday típico with Rey Kruz from 8 PM at Toscana on Plaza Siblings — accordion live upstairs by the Palacio de Justicia; still a new room after gran apertura, so confirm doors on @toscana_nightclub before you Uber.",
    localized: {
      es: "Domingo típico con Rey Kruz desde las 8 PM en Toscana en Plaza Siblings — acordeón en vivo en el segundo nivel junto al Palacio de Justicia; sigue siendo un local nuevo tras la gran apertura, confirma puertas en @toscana_nightclub antes del Uber.",
      fr: "Dimanche típico avec Rey Kruz dès 20 h au Toscana à Plaza Siblings — accordéon live au segundo nivel près du Palacio de Justicia ; salle encore neuve après la gran apertura, confirmez les portes sur @toscana_nightclub avant l’Uber.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @toscana_nightclub · @reykruz",
    priceNoteLocalized: {
      es: "Cover por confirmar — @toscana_nightclub · @reykruz",
      fr: "Cover à confirmer — @toscana_nightclub · @reykruz",
    },
    attribution: "POP research · @toscana_nightclub Rey Kruz flyer + caption",
    researchNotes:
      "Editor flyer + IG — Dom 13 Dic from 8 PM; REY KRUZ EN VIVO; típico; Plaza Siblings. photoTags reykruz. Distinct from toscana gran apertura / Joel nights.",
    updatedAt: "2026-12-08T14:30:00.000Z",
  },
  {
    eventId: "exploring-nights-el-grupaso-2026-12-16",
    body: "Free Wednesday 7 PM El Grupaso at La Puntilla under Exploring Nights — outdoor Atlantic stage energy without a ticket line; pin Anfiteatro La Puntilla even when copy says Parque Juan Lockward.",
    localized: {
      es: "Miércoles 7 PM gratis con El Grupaso en La Puntilla bajo Exploring Nights — energía outdoor frente al Atlántico sin fila de tickets; clava Anfiteatro La Puntilla aunque el copy diga Parque Juan Lockward.",
      fr: "Mercredi 19 h gratuit avec El Grupaso à La Puntilla sous Exploring Nights — énergie outdoor face à l’Atlantique sans file de tickets ; épinglez Anfiteatro La Puntilla même si le copy dit Parque Juan Lockward.",
    },
    priceFeel: "free",
    priceNote: "Entrada gratuita — @exploringpuertoplata",
    priceNoteLocalized: {
      es: "Entrada gratuita — @exploringpuertoplata",
      fr: "Entrée gratuite — @exploringpuertoplata",
    },
    attribution: "POP research · @exploringpuertoplata Exploring Nights El Grupaso flyer",
    researchNotes:
      "Editor flyer + caption — Mié 16 Dic 7 PM; El Grupaso; Parque Juan Lockward pinned to anfiteatro-la-puntilla; GRATIS. Distinct from exploring-nights-edward-louder-2026-12-18.",
    updatedAt: "2026-12-08T15:00:00.000Z",
  },
  {
    eventId: "exploring-nights-edward-louder-2026-12-18",
    body: "Free Friday 7 PM DJ Edward Louder at La Puntilla Exploring Nights — same outdoor Atlantic pin as El Grupaso midweek; don’t double-book Narciso’s free 9 PM set at 037 Bar the same night.",
    localized: {
      es: "Viernes 7 PM gratis con DJ Edward Louder en Exploring Nights La Puntilla — el mismo pin outdoor frente al Atlántico que El Grupaso a mitad de semana; no dobles agenda con Narciso gratis a las 9 PM en 037 Bar la misma noche.",
      fr: "Vendredi 19 h gratuit avec DJ Edward Louder à Exploring Nights La Puntilla — même pin outdoor face à l’Atlantique qu’El Grupaso en milieu de semaine ; ne doublez pas avec Narciso gratuit à 21 h au 037 Bar la même nuit.",
    },
    priceFeel: "free",
    priceNote: "Entrada gratuita — @exploringpuertoplata",
    priceNoteLocalized: {
      es: "Entrada gratuita — @exploringpuertoplata",
      fr: "Entrée gratuite — @exploringpuertoplata",
    },
    attribution: "POP research · @exploringpuertoplata Exploring Nights Edward Louder flyer",
    researchNotes:
      "Editor flyer + caption — Vie 18 Dic 7 PM; DJ Edward Louder / Edwardo Louder; Parque Juan Lockward → anfiteatro-la-puntilla; GRATIS. Same Fri as 037-bar-narciso-2026-12-18.",
    updatedAt: "2026-12-08T16:00:00.000Z",
  },
  {
    eventId: "037-bar-narciso-2026-12-18",
    body: "Free Friday from 9 PM with Narciso on the Malecón at 037 — seafood-bar live by public demand; earlier Exploring Nights at La Puntilla is a different free outdoor pin the same night.",
    localized: {
      es: "Viernes gratis desde las 9 PM con Narciso en el Malecón en 037 — live del bar de mariscos a petición del público; Exploring Nights más temprano en La Puntilla es otro pin outdoor gratis la misma noche.",
      fr: "Vendredi gratuit dès 21 h avec Narciso sur le Malecón au 037 — live du bar fruits de mer à la demande du public ; Exploring Nights plus tôt à La Puntilla est un autre pin outdoor gratuit la même nuit.",
    },
    priceFeel: "free",
    priceNote: "Totalmente gratis — @037barrestaurant · +1 849-785-1822",
    priceNoteLocalized: {
      es: "Totalmente gratis — @037barrestaurant · +1 849-785-1822",
      fr: "Totalement gratuit — @037barrestaurant · +1 849-785-1822",
    },
    attribution: "POP research · @037barrestaurant Narciso En Vivo flyer + caption",
    researchNotes:
      "Editor flyer + caption — Vie 18 Dic from 9 PM; Narciso; TOTALMENTE GRATIS; Av. Gregorio Luperón #34. Same Fri as exploring-nights-edward-louder-2026-12-18.",
    updatedAt: "2026-12-08T15:30:00.000Z",
  },
  {
    eventId: "nueve-game-night-wednesdays",
    seriesKey: "nueve-puerto-plata:weekly:3",
    body: "Wednesday afterwork board games at Nueve from 6 PM — mahjong through Monopoly on Luis Ginebra #45 before Despecho Thursday; bring a house game if you want a table that isn’t only UNO.",
    localized: {
      es: "Miércoles afterwork de juegos de mesa en Nueve desde las 6 PM — de mahjong a Monopoly en Luis Ginebra #45 antes del Despecho del jueves; trae un juego de casa si quieres una mesa que no sea solo UNO.",
      fr: "Mercredi afterwork jeux de société au Nueve dès 18 h — du mahjong au Monopoly au 45 Luis Ginebra avant le Despecho du jeudi ; apportez un jeu de la maison si vous voulez une table qui n’est pas que UNO.",
    },
    priceFeel: "varies",
    priceNote: "Afterwork from 6 PM — food/drinks; confirm @nueve_rd",
    priceNoteLocalized: {
      es: "Afterwork desde las 6 PM — comida/tragos; confirma @nueve_rd",
      fr: "Afterwork dès 18 h — food/boissons ; confirmez @nueve_rd",
    },
    attribution: "POP research · @nueve_rd Game Night Wednesdays flyer",
    researchNotes:
      "Editor flyer — MIERCOLES de GAME NIGHT; AFTERWORK 6PM; game list in caption. Weekly Wed recurrenceDay 3 at nueve-puerto-plata.",
    updatedAt: "2026-12-08T12:00:00.000Z",
  },
  {
    eventId: "chill-grill-irka-santos-2026-12-09",
    body: "Tuesday 6:30 PM Irka Santos with Relativos Band at Chill & Grill — Casa Linda dinner-and-live on Carretera El Choco; reserve +1 829-679-8389, and don’t mix it with Saturday karaoke or Sunday bingo on the same terrace.",
    localized: {
      es: "Martes 6:30 PM Irka Santos con Relativos Band en Chill & Grill — cena y live en Casa Linda sobre Carretera El Choco; reserva +1 829-679-8389, y no lo mezcles con el karaoke del sábado ni el bingo del domingo en la misma terraza.",
      fr: "Mardi 18 h 30 Irka Santos avec Relativos Band au Chill & Grill — dîner et live à Casa Linda sur Carretera El Choco ; réservez +1 829-679-8389, et ne le confondez pas avec le karaoké du samedi ni le bingo du dimanche sur la même terrasse.",
    },
    priceFeel: "moderate",
    priceNote:
      "Cover not on flyer — reservations +1 829-679-8389 · @chillandgrilldr",
    priceNoteLocalized: {
      es: "Cover no está en el flyer — reservaciones +1 829-679-8389 · @chillandgrilldr",
      fr: "Cover absent de l’affiche — réservations +1 829-679-8389 · @chillandgrilldr",
    },
    attribution:
      "POP research · @chillandgrilldr Irka Santos / Relativos Band flyer",
    researchNotes:
      "Editor flyer — 09 DEC / TOMORROW 6:30 PM (= Tue 9 Dec 2026 from editor capture); Irka Santos + Relativos Band; Casa Linda Phase 7-9; 829-679-8389.",
    updatedAt: "2026-12-09T16:00:00.000Z",
  },
  {
    eventId: "casa-arte-sosua-dos-corazones-2026-12-15",
    body: "Monday 5 PM twin-choir concert at Casa de Arte on Pedro Clisante — kids’ choir plus Fundación El Caballo Cantante; usually free gallery energy, confirm @casadeartedesosua, and don’t treat it like Latin Disco’s club night the same Monday in Puerto Plata.",
    localized: {
      es: "Lunes 5 PM concierto de dos coros en Casa de Arte en Pedro Clisante — coro infantil más Fundación El Caballo Cantante; suele ser energía de galería gratis, confirma @casadeartedesosua, y no lo trates como la noche de club de Latin Disco el mismo lunes en Puerto Plata.",
      fr: "Lundi 17 h concert à deux chœurs à Casa de Arte sur Pedro Clisante — chœur d’enfants plus Fundación El Caballo Cantante ; souvent énergie galerie gratuite, confirmez @casadeartedesosua, et ne le confondez pas avec la soirée club Latin Disco le même lundi à Puerto Plata.",
    },
    priceFeel: "budget",
    priceNote: "Usually free — confirm @casadeartedesosua / +1 809-571-2442",
    priceNoteLocalized: {
      es: "Suele ser gratis — confirma @casadeartedesosua / +1 809-571-2442",
      fr: "Souvent gratuit — confirmez @casadeartedesosua / +1 809-571-2442",
    },
    attribution:
      "POP research · Casa de Arte Dos Corazones Una Misma Voz flyer",
    researchNotes:
      "Editor flyer — 15 de diciembre / 5:00 p.m.; Coro Infantil Casa de Arte + Fundación El Caballo Cantante; ageHint family.",
    updatedAt: "2026-12-09T15:00:00.000Z",
  },
  {
    eventId: "ayluin-castro-rancho-catalina-2026-12-13",
    body: "Sunday 2:30 PM ranch live with Ayluin Castro — no-cover El Cupey lunch slot like Ivano the week before; book a table for the set with the meal, not Geek Fest’s cosplay runway or Toscana’s Rey Kruz típico later that night.",
    localized: {
      es: "Domingo 2:30 PM de live en el rancho con Ayluin Castro — el mismo slot sin cover de almuerzo en El Cupey que Ivano la semana anterior; reserva mesa si quieres el set con la comida, no la pasarela cosplay de Geek Fest ni Rey Kruz en Toscana más tarde esa noche.",
      fr: "Dimanche 14 h 30 live au ranch avec Ayluin Castro — même créneau déjeuner sans cover à El Cupey qu’Ivano la semaine d’avant ; réservez une table pour le set avec le repas, pas la passerelle cosplay Geek Fest ni Rey Kruz à Toscana plus tard le même soir.",
    },
    priceFeel: "free",
    priceNote: "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — vous payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · Ayluin Castro flyer",
    researchNotes:
      "Editor flyer — Diciembre 13 2:30 PM; Ayluin Castro; NO COVER; Rancho La Catalina Restaurant. Same Sunday as Geek Fest cosplay + Toscana Rey Kruz.",
    updatedAt: "2026-12-09T14:00:00.000Z",
  },
  {
    eventId: "bazar-navideno-dream-project-cabarete-2026-12-20",
    body: "Sunday 10 AM–6 PM Christmas bazaar at Dream Project on Callejón de la Loma (calle #9) — Cabarete day-market gifts before Natura’s 4 PM Holiday Market the same Sunday; call Amelia Vargas +1 849-496-7073, and don’t confuse it with Calle de las Sombrillas’ Puerto Plata pop-up the same date.",
    localized: {
      es: "Domingo 10 AM–6 PM de bazar navideño en Dream Project en el Callejón de la Loma (calle #9) — mercado de día en Cabarete antes del Holiday Market de Natura a las 4 PM el mismo domingo; llama a Amelia Vargas +1 849-496-7073, y no lo confundas con el pop-up de Calle de las Sombrillas en Puerto Plata la misma fecha.",
      fr: "Dimanche 10 h–18 h bazar de Noël au Dream Project sur le Callejón de la Loma (calle #9) — marché de jour à Cabarete avant le Holiday Market Natura à 16 h le même dimanche ; appelez Amelia Vargas +1 849-496-7073, et ne le confondez pas avec le pop-up Calle de las Sombrillas à Puerto Plata le même jour.",
    },
    priceFeel: "free",
    priceNote: "Free to browse — info Amelia Vargas +1 849-496-7073",
    priceNoteLocalized: {
      es: "Gratis para recorrer — info Amelia Vargas +1 849-496-7073",
      fr: "Gratuit pour flâner — infos Amelia Vargas +1 849-496-7073",
    },
    attribution: "POP research · Bazar Navideño Dream Project Cabarete flyer",
    researchNotes:
      "Editor flyer — DOM 20 de DICIEMBRE 10 AM–6 PM; Cabarete Callejón de la Loma Dream Project frente calle #9; Amelia Vargas 849-496-7073. No venueSlug (Dream Project pin only, same alley as bachata-colmado). Primary christmas. Same Sun as natura-market-holiday + calle-sombrillas popup.",
    updatedAt: "2026-12-09T17:00:00.000Z",
  },
  {
    eventId: "grand-prix-manny-manuel-el-tuny-2026-12-11",
    body: "Friday bachata típico with Manny Manuel and El Tuny at Grand Prix in La Javilla — same Manolo Tavarez / Bomba Next pin as Banda Sin Límite last week; cover isn’t printed, so check @grandprixrd before you roll up.",
    localized: {
      es: "Viernes de bachata típico con Manny Manuel y El Tuny en Grand Prix en La Javilla — el mismo pin Manolo Tavarez / Bomba Next que Banda Sin Límite la semana pasada; el cover no está en el flyer, así que chequea @grandprixrd antes de llegar.",
      fr: "Vendredi bachata típico avec Manny Manuel et El Tuny au Grand Prix à La Javilla — même pin Manolo Tavarez / Bomba Next que Banda Sin Límite la semaine dernière ; le cover n’est pas sur l’affiche, donc vérifiez @grandprixrd avant d’y aller.",
    },
    priceFeel: "varies",
    priceNote: "Cover not printed — confirm @grandprixrd",
    priceNoteLocalized: {
      es: "Cover no impreso — confirma @grandprixrd",
      fr: "Cover non imprimé — confirmez @grandprixrd",
    },
    attribution: "POP research · Grand Prix Manny Manuel / El Tuny flyer",
    researchNotes:
      "Editor flyer — Vie 11 Dic 2026; Manny Manuel El Tuny Bachata Típico; Grand Prix Smart Shop Bomba Next La Javilla. No start time or cover on art. Distinct from grand-prix-banda-sin-limite-2026-12-04 and alcaldia Luces Mark B Thu 10.",
    updatedAt: "2026-12-09T21:00:00.000Z",
  },
  {
    eventId: "hecho-aqui-cabarete-sostenible-2026-12-12",
    body: "Saturday 1 PM HECHO AQUÍ inauguration at Cabarete Sostenible on Callejón de la Loma — satellite site through 21 Dec, not CREA’s Nov 21 Plaza Popular open and not Sea Horse’s Cavalier Son the same evening.",
    localized: {
      es: "Sábado 1 PM de inauguración HECHO AQUÍ en Cabarete Sostenible en el Callejón de la Loma — sede satélite hasta el 21 dic, no la apertura de CREA el 21 nov en Plaza Popular ni Cavalier Son en Sea Horse esa misma noche.",
      fr: "Samedi 13 h inauguration HECHO AQUÍ à Cabarete Sostenible sur le Callejón de la Loma — site satellite jusqu’au 21 déc., pas l’ouverture CREA du 21 nov. à Plaza Popular ni Cavalier Son à Sea Horse le même soir.",
    },
    priceFeel: "free",
    priceNote: "Free inauguration / exhibition stroll — Callejón de la Loma",
    priceNoteLocalized: {
      es: "Inauguración / recorrido gratis — Callejón de la Loma",
      fr: "Inauguration / parcours gratuit — Callejón de la Loma",
    },
    attribution: "POP research · HECHO AQUÍ Cabarete Sostenible flyer",
    researchNotes:
      "Editor flyer — Exhibición de Arte; exposición colectiva; 21 Nov–21 Dic 2026; Inauguración Sábado 12 1:00 p.m.; Cabarete Sostenible Callejón de la Loma. Sat 12 Dec 2026 (not Nov 12). No venueSlug (same alley pattern as Dream Project / Hill van Gogh). Distinct from hecho-aqui-cabarete-2026-11-21 hub.",
    updatedAt: "2026-12-09T20:30:00.000Z",
  },
  {
    eventId: "twenty-disco-pijama-dj-yosma-2026-12-11",
    body: "No-cover pajama Friday at Twenty in Playa Dorada Mall with DJ Yosma and Baileys on arrival — theme optional, mall disco energy; not the Dec 4 Christmas pajama edition, and not Hard Rock’s MJ tribute the same Friday in Sosúa.",
    localized: {
      es: "Viernes de pijama sin cover en Twenty en Playa Dorada Mall con DJ Yosma y Baileys al llegar — la temática es opcional, energía de disco del mall; no es la edición navideña del 4 dic, ni el tributo MJ de Hard Rock el mismo viernes en Sosúa.",
      fr: "Vendredi pyjama sans cover au Twenty dans Playa Dorada Mall avec DJ Yosma et Baileys à l’arrivée — thème optionnel, énergie disco du mall ; pas l’édition Noël du 4 déc., ni le tribut MJ de Hard Rock le même vendredi à Sosúa.",
    },
    priceFeel: "free",
    priceNote: "No cover · Baileys de bienvenida — @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Sin cover · Baileys de bienvenida — @twenty_disco_lounge",
      fr: "Pas de cover · Baileys de bienvenida — @twenty_disco_lounge",
    },
    attribution:
      "POP research · @twenty_disco_lounge Viernes de Pijama flyer + IG caption",
    researchNotes:
      "Editor flyer + IG — Vie 11 Dic 2026; VIERNES DE PIJAMA; LIVE PERFOMANCE DJ YOSMA; NO COVER; BAILEYS DE BIENVENIDA; Playa Dorada Mall. photoTags djyosma. Distinct from twenty-disco-pijama-christmas-2026-12-04. Same Fri as hard-rock-mj-tribute-dance-2026-12-11 / grand-prix-manny-manuel-el-tuny-2026-12-11. No age on flyer — omit ageHint.",
    updatedAt: "2026-12-09T22:00:00.000Z",
  },
  {
    eventId: "estudio-crea-open-house-hecho-aqui-2026-12-12",
    body: "Saturday noon–8 PM free open house upstairs at Estudio CREA — Hecho Aquí art still up, drinks and live music, come-and-go; Plaza Popular above Banco Popular, not the 1 PM Cabarete Sostenible inauguration on Callejón de la Loma the same day.",
    localized: {
      es: "Sábado mediodía–8 PM open house gratis arriba en Estudio CREA — arte de Hecho Aquí todavía montado, bebidas y música en vivo, entra y sal; Plaza Popular arriba del Banco Popular, no la inauguración a la 1 PM en Cabarete Sostenible el mismo día en el Callejón de la Loma.",
      fr: "Samedi midi–20 h open house gratuit à l’étage d’Estudio CREA — expo Hecho Aquí encore montée, boissons et musique live, come-and-go ; Plaza Popular au-dessus de Banco Popular, pas l’inauguration 13 h à Cabarete Sostenible le même jour sur le Callejón de la Loma.",
    },
    priceFeel: "free",
    priceNote: "Free admission · 12–8 PM — @estudiocrea.online",
    priceNoteLocalized: {
      es: "Admisión gratis · 12–8 PM — @estudiocrea.online",
      fr: "Entrée gratuite · 12 h–20 h — @estudiocrea.online",
    },
    attribution:
      "POP research · @estudiocrea.online Open House Art + Music flyer + IG caption",
    researchNotes:
      "Editor flyer + IG — Sat Dec 12 12–8PM; Open House Art + Music; Above Banco Popular Cabarete; Hecho Aquí exhibit; Free admisión; drinks/music. Same Sat as hecho-aqui-cabarete-sostenible-2026-12-12 (1 PM Callejón) — distinct venue. Free all-ages art hang.",
    updatedAt: "2026-12-09T21:30:00.000Z",
  },
  {
    eventId: "isabela-food-fest-dj-coca-2026-12-18",
    body: "Free Friday plaza set with DJ Coca at Isabela Food Fest in Villa Isabela — same Ministerio de Turismo free night as La Perversa / Carlos El Gusto; not Ground Zero’s Omega the same Friday on the airport road.",
    localized: {
      es: "Set gratis del viernes con DJ Coca en Isabela Food Fest en Villa Isabela — la misma noche gratis del Ministerio de Turismo que La Perversa / Carlos El Gusto; no es Omega en Ground Zero el mismo viernes en la vía del aeropuerto.",
      fr: "Set gratuit du vendredi avec DJ Coca à Isabela Food Fest à Villa Isabela — même soirée gratuite Ministerio de Turismo que La Perversa / Carlos El Gusto ; pas Omega au Ground Zero le même vendredi sur la route aéroport.",
    },
    priceFeel: "free",
    priceNote: "Totally free — info +1 829-336-6802 · @isabelafoodfest",
    priceNoteLocalized: {
      es: "Totalmente gratis — info +1 829-336-6802 · @isabelafoodfest",
      fr: "Totalement gratuit — info +1 829-336-6802 · @isabelafoodfest",
    },
    attribution: "POP research · @isabelafoodfest DJ Coca flyer",
    researchNotes:
      "Editor flyer — VIE 18 DIC; DJ COCA; TOTALMENTE GRATIS; Parque Villa Isabela; 829-336-6802. Same free Friday as la-perversa / carlos-el-gusto. Distinct from isabela-food-fest-dj-dobstim-2026-12-19.",
    updatedAt: "2026-12-10T03:00:00.000Z",
  },
  {
    eventId: "isabela-food-fest-dj-dobstim-2026-12-19",
    body: "Saturday electrónica comercial / pilita with DJ Dobstim on the Parque Municipal Villa Isabela stage — same Dec 19 park night as Simpáticos and Kiry; festival tickets via todotickets.do / Plaza Lama, not Friday’s free Coca set.",
    localized: {
      es: "Sábado de electrónica comercial / pilita con DJ Dobstim en el escenario del Parque Municipal Villa Isabela — misma noche del 19 dic que Simpáticos y Kiry; boletas del festival vía todotickets.do / Plaza Lama, no el set gratis de Coca del viernes.",
      fr: "Samedi electrónica comercial / pilita avec DJ Dobstim sur la scène du Parque Municipal Villa Isabela — même soirée du 19 déc. que Simpáticos et Kiry ; billets festival via todotickets.do / Plaza Lama, pas le set gratuit Coca du vendredi.",
    },
    priceFeel: "varies",
    priceNote: "Tickets todotickets.do / Plaza Lama — info +1 829-336-6802 · @isabelafoodfest",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama — info +1 829-336-6802 · @isabelafoodfest",
      fr: "Billets todotickets.do / Plaza Lama — info +1 829-336-6802 · @isabelafoodfest",
    },
    attribution: "POP research · @isabelafoodfest DJ Dobstim flyer + IG caption",
    researchNotes:
      "Editor flyer + IG — SÁB 19 DIC; DJ DOBSTIM; Electronica Comercial y Pilita; Parque Municipal Villa Isabela; boletas todotickets.do / Blumbox / Plaza Lama; 829-336-6802; photoTags dobstim. Same Sat as simpaticos/kiry/amenazzy.",
    updatedAt: "2026-12-10T02:45:00.000Z",
  },
  {
    eventId: "beyond-the-moon-ibiza-lounge-2026-12-18",
    body: "Friday 8 PM–2 AM deep/electronic night at Ibiza Lounge on Kite Beach with Henry Jiménez, Nattmusic, and Fabrizio Paolucci — RD$500 door / RD$300 early bird 8–9 PM via @ataby_dr; not Isabela Food Fest’s free Friday plaza in Villa Isabela.",
    localized: {
      es: "Viernes 8 PM–2 AM de deep/electrónica en Ibiza Lounge en Kite Beach con Henry Jiménez, Nattmusic y Fabrizio Paolucci — RD$500 puerta / RD$300 early bird 8–9 PM vía @ataby_dr; no es la plaza gratis de Isabela Food Fest el mismo viernes en Villa Isabela.",
      fr: "Vendredi 20 h–2 h deep/électro à Ibiza Lounge sur Kite Beach avec Henry Jiménez, Nattmusic et Fabrizio Paolucci — RD$500 porte / RD$300 early bird 20 h–21 h via @ataby_dr ; pas la place gratuite d’Isabela Food Fest le même vendredi à Villa Isabela.",
    },
    priceFeel: "budget",
    priceNote: "RD$500 · Early bird RD$300 (8–9 PM) — @ataby_dr",
    priceNoteLocalized: {
      es: "RD$500 · Early bird RD$300 (8–9 PM) — @ataby_dr",
      fr: "RD$500 · Early bird RD$300 (20 h–21 h) — @ataby_dr",
    },
    attribution: "POP research · @ataby_dr Beyond the Moon flyer + IG caption",
    researchNotes:
      "Editor flyer + IG — Fri 18 Dec 8pm–2am; Ibiza Lounge Kite Beach Cabarete; Henry Jimenez, Nattmusic, Fabrizio Paolucci; Entrance 500 RD / 8–9pm 300 RD; Ataby × Afrodita Collective. New venueSlug ibiza-lounge-cabarete (Kite Beach corridor pin). photoTags djhenryjimenez _nattmusic. Same Fri as isabela free night + groundzero-omega.",
    updatedAt: "2026-12-10T02:30:00.000Z",
  },
  {
    eventId: "aura-cigar-night-2026-12-12",
    body: "Saturday cigar lovers’ invite at Aura on Calle Principal with live rolling — beach-club smoke evening; cover/start aren’t printed, so WhatsApp +1 829-787-0140 before you treat it as walk-in, and don’t mix it with Sea Horse’s Cavalier Son the same night.",
    localized: {
      es: "Sábado de invitación para amantes del cigarro en Aura en Calle Principal con live rolling — noche de humo en beach club; cover/hora no están impresos, así que WhatsApp +1 829-787-0140 antes de asumir walk-in, y no lo mezcles con Cavalier Son en Sea Horse la misma noche.",
      fr: "Samedi invitation cigares à Aura sur Calle Principal avec live rolling — soirée fumée beach club ; cover/heure non imprimés, donc WhatsApp +1 829-787-0140 avant d’assumer le walk-in, et ne confondez pas avec Cavalier Son à Sea Horse la même nuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — +1 829-787-0140 · @auracabarete",
    priceNoteLocalized: {
      es: "Cover por confirmar — +1 829-787-0140 · @auracabarete",
      fr: "Cover à confirmer — +1 829-787-0140 · @auracabarete",
    },
    attribution: "POP research · @auracabarete Cigar Night flyer",
    researchNotes:
      "Editor flyer — SATURDAY DECEMBER 12; CIGAR night; LIVE CIGAR ROLLING; Aura Beach Club. No time/price on art. Same Sat as sea-horse-cavalier-son / estudio-crea-open-house / hecho-aqui-sostenible.",
    updatedAt: "2026-12-10T02:15:00.000Z",
  },
  {
    eventId: "aura-younjosh-marley-nye-2026-12-31",
    body: "NYE with YounJosh Marley at Aura Cabarete — same Dec 31 calendar night as Gatsby by the Sea; confirm which package via @auracabarete / +1 829-787-0140 before you assume one door list, and don’t confuse it with Santa Fe’s Sosúa Ocean Village NYE.",
    localized: {
      es: "NYE con YounJosh Marley en Aura Cabarete — misma noche del 31 dic que Gatsby by the Sea; confirma qué paquete vía @auracabarete / +1 829-787-0140 antes de asumir una sola lista de puertas, y no lo confundas con el NYE de Santa Fe en Sosúa Ocean Village.",
      fr: "NYE avec YounJosh Marley à Aura Cabarete — même soirée du 31 déc. que Gatsby by the Sea ; confirmez quel forfait via @auracabarete / +1 829-787-0140 avant d’assumer une seule liste de portes, et ne confondez pas avec le NYE Santa Fe à Sosúa Ocean Village.",
    },
    priceFeel: "varies",
    priceNote: "Reservation / package TBA — +1 829-787-0140 · @auracabarete",
    priceNoteLocalized: {
      es: "Reserva / paquete por confirmar — +1 829-787-0140 · @auracabarete",
      fr: "Réservation / forfait à confirmer — +1 829-787-0140 · @auracabarete",
    },
    attribution: "POP research · @auracabarete YounJosh Marley NYE flyer",
    researchNotes:
      "Editor flyer — NEW YEAR'S EVE THURSDAY DECEMBER 31; YOUNJOSH MARLEY; AURA BEACH CLUB CABARETE. Same date as aura-gatsby-by-the-sea-nye-2026-12-31 — cross-disambiguate; may be headliner vs theme package. Distinct title required.",
    updatedAt: "2026-12-10T02:00:00.000Z",
  },
  {
    eventId: "steven-cafe-tj-johnson-2026-12-24",
    body: "Christmas Eve 7 PM dinner show with Ted T.J. Johnson at Steven Café on Dr. Rosen overlooking Playa Alicia — Rituales × Savvy One; call +1 849-526-1849 for a table, and don’t pin Blue Ice or Bollywood Bliss further down the same street.",
    localized: {
      es: "Show-cena de Nochebuena a las 7 PM con Ted T.J. Johnson en Steven Café en Dr. Rosen con vista a Playa Alicia — Rituales × Savvy One; llama +1 849-526-1849 para mesa, y no claves Blue Ice ni Bollywood Bliss más adelante en la misma calle.",
      fr: "Dîner-spectacle du réveillon à 19 h avec Ted T.J. Johnson au Steven Café sur Dr. Rosen avec vue sur Playa Alicia — Rituales × Savvy One ; appelez +1 849-526-1849 pour une table, et n’épinglez pas Blue Ice ni Bollywood Bliss plus loin sur la même rue.",
    },
    priceFeel: "varies",
    priceNote: "Reservations / drink specials — +1 849-526-1849",
    priceNoteLocalized: {
      es: "Reservas / especiales de tragos — +1 849-526-1849",
      fr: "Réservations / spéciaux boissons — +1 849-526-1849",
    },
    attribution:
      "POP research · Steven by Rituales × Savvy One T.J. Johnson flyer + Places Steven Café",
    researchNotes:
      "Editor flyer — Thu Dec 24 2026 7 PM; Ted T.J. Johnson The Entertainer; Dr. Rosen 1 Sosúa; Steven by the Rituales; Savvy One Entertainment; drink specials. Venue Places pin Steven Café 19.764775,-70.518313; phone +18495261849; FB 108401080721280. Not christmas primary (no Navidad brand on art). Distinct from blue-ice / bollywood on same street.",
    updatedAt: "2026-12-10T03:30:00.000Z",
  },
  {
    eventId: "motion-by-the-ocean-encuentro-2026-12-13",
    body: "Sunday 10 AM aerial arts and gymnastics showcase by Cabarete Motion Arts Academy on Encuentro sand during Dominican Surf Festival week — a morning student performance, not Parallel’s Friday Surfskate Fest, not CAB’s Saturday mini-ramp jam, and not the ocean heats alone; admission isn’t printed, so check @cabaretemotionarts.",
    localized: {
      es: "Domingo 10 AM, showcase de artes aéreas y gimnasia de Cabarete Motion Arts Academy en la arena de Encuentro durante la semana Dominican Surf Festival — función matutina de estudiantes, no el Surfskate Fest de Parallel del viernes, ni el mini-ramp de CAB del sábado, ni solo los heats de ola; la entrada no está impresa, checa @cabaretemotionarts.",
      fr: "Dimanche 10 h, showcase d’arts aériens et de gymnastique de Cabarete Motion Arts Academy sur le sable d’Encuentro pendant la semaine Dominican Surf Festival — représentation matinale des élèves, pas le Surfskate Fest Parallel du vendredi, ni le mini-ramp CAB du samedi, ni seulement les heats océan ; l’entrée n’est pas imprimée, vérifiez @cabaretemotionarts.",
    },
    priceFeel: "varies",
    priceNote: "Admission TBA — @cabaretemotionarts · @dominicansurffestival",
    priceNoteLocalized: {
      es: "Entrada por confirmar — @cabaretemotionarts · @dominicansurffestival",
      fr: "Entrée à confirmer — @cabaretemotionarts · @dominicansurffestival",
    },
    attribution:
      "POP research · @cabaretemotionarts Motion by the Ocean flyer + caption",
    researchNotes:
      "Editor flyer + IG @cabaretemotionarts — MOTION BY THE OCEAN; AERIAL ARTS & GYMNASTICS SHOW; SUNDAY DECEMBER 13; 10:00 AM; PLAYA ENCUENTRO; official sponsor Cabarete Motion Arts Academy; Hard Rock Dominican Surf Festival logo. During DSF 10–13 Dec week; distinct from surfskate-fest-encuentro-2026-12-11 and cab-skateboarding-mini-ramp-jam-2026-12-12.",
    updatedAt: "2026-12-10T12:00:00.000Z",
  },
  {
    eventId: "lokuras-pop-melvin-swing-2026-12-13",
    body: "Free Sunday live concert with Melvin Swing at Lokura’s on Juan Bosch #11 next to Nuevo Color — centro café-bar, not the 6 Dec Caballitos típico here and not his November Ocean World Terrace graduation set; start time isn’t printed, so RSVP 809-586-8052 before you walk over.",
    localized: {
      es: "Concierto en vivo gratis el domingo con Melvin Swing en Lokura’s en Juan Bosch #11 al lado de Nuevo Color — café-bar del centro, no el típico Caballitos del 6 dic aquí ni su set de graduación de noviembre en Ocean World Terrace; la hora no está impresa, así que reserva al 809-586-8052 antes de ir.",
      fr: "Concert live gratuit le dimanche avec Melvin Swing chez Lokura’s au 11 Juan Bosch, à côté de Nuevo Color — café-bar du centre, pas le típico Caballitos du 6 déc. ici ni son set de graduation de novembre à Ocean World Terrace ; l’heure n’est pas imprimée, donc réservez au 809-586-8052 avant d’y aller.",
    },
    priceFeel: "budget",
    priceNote: "Free entry · drinks/picadera on you — RSVP 809-586-8052",
    priceNoteLocalized: {
      es: "Entrada gratis · tragos/picadera por tu cuenta — reservas 809-586-8052",
      fr: "Entrée gratuite · verres/picadera à votre charge — réservations 809-586-8052",
    },
    attribution: "POP research · @lokuraspop Melvin Swing flyer + caption",
    researchNotes:
      "Editor flyer + IG @lokuraspop — MELVIN SWING; DOMINGO 13 DE DICIEMBRE; concierto en vivo totalmente gratis; RSVP 809-586-8052 / 809-753-7221; Calle Prof. Juan Bosch #11 al lado de nuevo color. No start time on art. Distinct from lokuras-pop-caballitos-padre-jr-2026-12-06 and Ocean World Terrace Melving Swing 20 Nov.",
    updatedAt: "2026-12-10T12:30:00.000Z",
  },
  {
    eventId: "ya-habibi-grand-opening-2026-12-15",
    body: "Tuesday 6 PM grand opening of Ya Habibi inside Connection Residency at Cabarete Encuentro — first-days Mediterranean menu, breakfast later until noon; reserve on yahabibi-dr.com and wait for WhatsApp, and don’t pin Coconuts on the beach.",
    localized: {
      es: "Martes 6 PM, gran apertura de Ya Habibi dentro de Connection Residency en Cabarete Encuentro — menú mediterráneo de los primeros días, desayuno luego hasta el mediodía; reserva en yahabibi-dr.com y espera WhatsApp, y no claves Coconuts en la playa.",
      fr: "Mardi 18 h, grande ouverture de Ya Habibi dans Connection Residency à Cabarete Encuentro — menu méditerranéen des premiers jours, petit-déjeuner ensuite jusqu’à midi ; réservez sur yahabibi-dr.com et attendez WhatsApp, et n’épinglez pas Coconuts sur la plage.",
    },
    priceFeel: "varies",
    priceNote: "Menu prices TBA — reserve on yahabibi-dr.com",
    priceNoteLocalized: {
      es: "Precios del menú por confirmar — reserva en yahabibi-dr.com",
      fr: "Prix du menu à confirmer — réservez sur yahabibi-dr.com",
    },
    attribution: "POP research · @ya.habibirestaurant grand opening flyer + yahabibi-dr.com",
    researchNotes:
      "Editor flyer + IG @ya.habibirestaurant — YA HABIBI MEDITERRANEAN CUISINE; GRAND OPENING; Diciembre 15; 6:00 PM; CABARETE ENCUENTRO (CONNECTION). Site: Connection Residency Cabarete Encuentro, Puerto Plata; breakfast until noon. Pin CONNECTIONS at Encuentro 19.77674,-70.452993. Venue photo editor-supplied screens/doorway.",
    updatedAt: "2026-12-10T13:00:00.000Z",
  },
  {
    eventId: "altos-afterwork-roger-santana-2026-12-11",
    body: "Friday Roger Santana night at Alto’s Afterwork behind Siblings Food Park — 2x1 Brugal Doble Reserva on the patio, doors follow the Wednesday–Sunday 5 PM–midnight hours. Walk the rear of the food park, not Toscana upstairs, and RSVP by Instagram DM @altosafterwork if you want a table.",
    localized: {
      es: "Viernes con Roger Santana en Alto’s Afterwork detrás de Siblings Food Park — 2x1 Brugal Doble Reserva en el patio, con horario de miércoles a domingo 5 PM–medianoche. Entra por detrás del food park, no a Toscana arriba, y reserva mesa por DM de Instagram @altosafterwork.",
      fr: "Vendredi Roger Santana chez Alto’s Afterwork derrière Siblings Food Park — 2x1 Brugal Doble Reserva sur le patio, horaires mercredi–dimanche 17 h–minuit. Passez par l’arrière du food park, pas chez Toscana à l’étage, et réservez une table par DM Instagram @altosafterwork.",
    },
    priceFeel: "budget",
    priceNote: "Cover TBA — 2x1 Brugal Doble Reserva on the flyer",
    priceNoteLocalized: {
      es: "Cover por confirmar — 2x1 Brugal Doble Reserva en el flyer",
      fr: "Cover à confirmer — 2x1 Brugal Doble Reserva sur le flyer",
    },
    attribution: "POP research · @altosafterwork Roger Santana flyer",
    researchNotes:
      "Editor flyer + IG https://www.instagram.com/p/DgpyZFtRN5k/ — VIERNES 11.12.2026; ROGER SANTANA; 2X1 BRUGAL DOBLE RESERVA; LOC. DETRÁS DE SIBLINGS FOOD PARK, PUERTO PLATA. No start time or cover on art. Venue hours MIER-DOM 5PM-12AM. Pin rear yard 19.784398,-70.673168, not Siblings entrance, Toscana upstairs, or Lust Afterwork on Manolo Tavárez Justo. photoTags rogersantanaa.",
    updatedAt: "2026-12-10T14:00:00.000Z",
  },
  {
    eventId: "meclao-dembow-reggaeton-junier-lockward-2026-12-11",
    body: "Friday dembow and reggaeton with Junier Lockward at Mecla'o on Luis Ginebra 49 — cover is not on the flyer, so reserve a table at 829-374-7028. This is the rooftop, not Alto's Afterwork the same Friday behind Siblings Food Park.",
    localized: {
      es: "Viernes de dembow y reggaetón con Junier Lockward en Mecla'o, Luis Ginebra 49 — el cover no está en el flyer, así que reserva mesa al 829-374-7028. Es el rooftop, no Alto's Afterwork el mismo viernes detrás de Siblings Food Park.",
      fr: "Vendredi dembow et reggaeton avec Junier Lockward au Mecla'o, Luis Ginebra 49 — le cover n'est pas sur le flyer, réservez une table au 829-374-7028. C'est le rooftop, pas Alto's Afterwork le même vendredi derrière Siblings Food Park.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reservations 829-374-7028",
    priceNoteLocalized: {
      es: "Cover por confirmar — reservas 829-374-7028",
      fr: "Cover à confirmer — réservations 829-374-7028",
    },
    attribution: "POP research · @meclaorooftop Dembow y Reggaetón flyer",
    researchNotes:
      "Editor story flyer @meclaorooftop — DEMBOW Y REGGAETON; VIE 11 DIC; JUNIER LOCKWARD; RESERVACIONES 829-374-7028; LUIS GINEBRA, NO. 49, PUERTO PLATA. Story audio line names DJ Roman, Maximiliano Bernard… not used as confirmed lineup. Existing venue pin 19.788312,-70.677453 reverse-geocodes to Av. Luis Ginebra. photoTags jlockward.",
    updatedAt: "2026-12-10T18:30:00.000Z",
  },
  {
    eventId: "twenty-disco-sabado-de-velocidad-2026-12-12",
    body: "Saturday no-cover night at Twenty in Playa Dorada Mall with DJ Soky and DJ David Martínez — walk in without a cover charge, and don't mix it up with The Last Drink's Junier Lockward party the same Saturday by the bridge.",
    localized: {
      es: "Sábado sin cover en Twenty, Playa Dorada Mall, con DJ Soky y DJ David Martínez — entra sin cover y no lo confundas con la fiesta de Junier Lockward en The Last Drink el mismo sábado junto al puente.",
      fr: "Samedi sans cover au Twenty, Playa Dorada Mall, avec DJ Soky et DJ David Martínez — entrez sans cover et ne le confondez pas avec la soirée Junier Lockward de The Last Drink le même samedi près du pont.",
    },
    priceFeel: "budget",
    priceNote: "No cover — @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Sin cover — @twenty_disco_lounge",
      fr: "Sans cover — @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Sábado de Velocidad flyer",
    researchNotes:
      "Editor flyer + IG caption @twenty_disco_lounge — SÁBADO DE VELOCIDAD; Sábado 12 de diciembre; @djsoky y @djdavid.martinez; Twenty — Playa Dorada Mall, Puerto Plata; NO COVER. Existing venue pin 19.769476,-70.643033 reverse-geocodes to Calle Principal Playa Dorada. photoTags djsoky djdavid.martinez.",
    updatedAt: "2026-12-10T18:15:00.000Z",
  },
  {
    eventId: "punto-frio-domingo-monarka-2026-12-13",
    body: "Sunday DJ Monarka live mix at Punto Frío on C/ Duarte 51 in Villa Progreso — cubetazo is RD$1,000, cover is not printed, and this is the Veragua bar, not a Cabarete strip club. WhatsApp 809-982-5850 before you ride inland.",
    localized: {
      es: "Domingo de live mix con DJ Monarka en Punto Frío, C/ Duarte 51, Villa Progreso — el cubetazo es RD$1,000, el cover no está impreso, y es el bar de Veragua, no un club de la franja de Cabarete. WhatsApp 809-982-5850 antes de subir tierra adentro.",
      fr: "Dimanche live mix avec DJ Monarka au Punto Frío, C/ Duarte 51, Villa Progreso — le cubetazo est à RD$1,000, le cover n'est pas imprimé, et c'est le bar de Veragua, pas un club de la bande de Cabarete. WhatsApp 809-982-5850 avant de monter à l'intérieur.",
    },
    priceFeel: "budget",
    priceNote: "Cover TBA · cubetazo RD$1,000 — WhatsApp 809-982-5850",
    priceNoteLocalized: {
      es: "Cover por confirmar · cubetazo RD$1,000 — WhatsApp 809-982-5850",
      fr: "Cover à confirmer · cubetazo RD$1,000 — WhatsApp 809-982-5850",
    },
    attribution: "POP research · @puntofrio_lifebar DJ Monarka flyer",
    researchNotes:
      "Editor flyer — PUNTO FRIO LIFE BAR; DOMINGO 13; DJ MONARKA EL THERIAN; LIVE MIX; CUBETAZO POR $1,000; INFO & RSV 809-982-5850; C/DUARTE #51, VILLA PROGRESO, VERAGUA G.H. Existing venue pin 19.66984,-70.36949 reverse-geocodes to Cabarete–Gaspar Hernández road, Veragua. photoTags dj_monarka.",
    updatedAt: "2026-12-10T18:00:00.000Z",
  },
  {
    eventId: "nueve-very-merry-mahjong-2026-12-16",
    body: "Wednesday Christmas mahjong at Nueve on Luis Ginebra 45 — beginners take Mahjong 101 at 6 PM for RD$2,000 with only 12 spots, and open play starts at 7:30 PM for RD$500. Come for the lesson if you don't already play.",
    localized: {
      es: "Mahjong navideño el miércoles en Nueve, Luis Ginebra 45 — quien empieza toma Mahjong 101 a las 6 PM por RD$2,000 con solo 12 cupos, y el open play arranca a las 7:30 PM por RD$500. Ven a la clase si todavía no sabes jugar.",
      fr: "Mahjong de Noël le mercredi au Nueve, Luis Ginebra 45 — les débutants prennent Mahjong 101 à 18 h pour RD$2,000 avec seulement 12 places, et l'open play commence à 19 h 30 pour RD$500. Venez au cours si vous ne savez pas encore jouer.",
    },
    priceFeel: "moderate",
    priceNote: "Open play RD$500 · Mahjong 101 RD$2,000",
    priceNoteLocalized: {
      es: "Open play RD$500 · Mahjong 101 RD$2,000",
      fr: "Open play RD$500 · Mahjong 101 RD$2,000",
    },
    attribution: "POP research · @thehost_rd × Nueve mahjong flyer",
    researchNotes:
      "Editor flyer + caption @thehost_rd — A VERY MERRY MAHJONG PARTY; MAHJONG 101 Y OPEN PLAY; con Susana Maria; 16 DIC; miércoles 16 de diciembre en Nueve; mahjong party navideño; Mahjong 101 6:00 p.m. RD$2,000; Open Play desde 7:30 p.m. RD$500; trago de bienvenida, trinkets + rifas; 2x1 tequila y ginebra 7–9 PM; solo 12 cupos para Mahjong 101. Existing venue pin 19.7894175,-70.6788284 reverse-geocodes to Av. Luis Ginebra. photoTags thehost_rd soysusanamaria.",
    updatedAt: "2026-12-10T17:45:00.000Z",
  },
  {
    eventId: "pregame-roof-welcome-christmas-2026-12-16",
    body: "Wednesday Welcome Christmas with Lizbeth Naar and Café Meclao Band from 8 PM across Pregame Roof and Ambar Lounge at Luis Ginebra 45 — RSVP (809) 781-8677. Same building as Nueve's mahjong night, different floor and a live band instead of tiles.",
    localized: {
      es: "Welcome Christmas el miércoles con Lizbeth Naar y Café Meclao Band desde las 8 PM en Pregame Roof y Ambar Lounge, Luis Ginebra 45 — RSVP (809) 781-8677. Mismo edificio que el mahjong de Nueve, otro piso y banda en vivo en vez de fichas.",
      fr: "Welcome Christmas le mercredi avec Lizbeth Naar et Café Meclao Band dès 20 h au Pregame Roof et Ambar Lounge, Luis Ginebra 45 — RSVP (809) 781-8677. Même immeuble que le mahjong de Nueve, autre étage et groupe live plutôt que des tuiles.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677",
      fr: "Cover à confirmer — RSVP (809) 781-8677",
    },
    attribution: "POP research · @pregameroof Welcome Christmas flyer",
    researchNotes:
      "Editor flyer + caption @pregameroof — WELCOME CHRISTMAS; LIZBETH NAAR & CAFE MECLAO BAND EN VIVO; 16 DIC; a partir de las 8:00pm; RSVP (809) 781 8677; AVENIDA LUIS GINEBRA NO.45, SEGUNDO Y TERCER NIVEL, PUERTO PLATA. Existing Pregame pin 19.7894021,-70.678834 reverse-geocodes to Av. Luis Ginebra. photoTags lisbethnaar cafemeclaoband.",
    updatedAt: "2026-12-10T17:30:00.000Z",
  },
  {
    eventId: "el-kaoba-cabarete-a-traves-de-sus-ojos-2026-12-16",
    body: "Free Wednesday evening at El Kaoba on Calle Principal — kids' Cabarete photos, awards, and live music with Lena Dardelet from 5:00 to 7:30 PM. Audience votes on site, so arrive in time to see the prints.",
    localized: {
      es: "Miércoles gratis en El Kaoba, Calle Principal — fotos de Cabarete hechas por jóvenes, premiación y música en vivo con Lena Dardelet de 5:00 a 7:30 PM. El público vota en el lugar, así que llega a tiempo para ver las fotos.",
      fr: "Mercredi gratuit à El Kaoba, Calle Principal — photos de Cabarete par des jeunes, remise de prix et musique live avec Lena Dardelet de 17 h à 19 h 30. Le public vote sur place, arrivez à temps pour voir les tirages.",
    },
    priceFeel: "budget",
    priceNote: "Free entry — open to all",
    priceNoteLocalized: {
      es: "Entrada libre — abierto a todos",
      fr: "Entrée libre — ouvert à tous",
    },
    attribution: "POP research · @insidelens.dr Cabarete photo reveal flyer",
    researchNotes:
      "Editor flyer + caption @insidelens.dr — CABARETE a través de sus ojos; 16.12; 5:00–7:30 PM; Revelado y premiación; LENA DARDELET; EL KAOBA, CABARETE; Entrada libre · Abierto a todos. Pin OSM Hotel Kaoba 19.749299,-70.410094. Official site facade used as venue hero. photoTags lenadardelet insidelens.dr.",
    updatedAt: "2026-12-10T17:15:00.000Z",
  },
  {
    eventId: "twenty-disco-bellakeo-roger-santana-2026-12-19",
    body: "Saturday Bellakeo at Twenty in Playa Dorada Mall with Roger Santana, Gaby Luna, and Yeffrey Estrella all confirmed — cover still isn’t printed, so check @twenty_disco_lounge before you go. Different night from Roger’s Alto’s Afterwork set on 11 December.",
    localized: {
      es: "Bellakeo el sábado en Twenty, Playa Dorada Mall, con Roger Santana, Gaby Luna y Yeffrey Estrella confirmados — el cover sigue sin imprimirse, así que mira @twenty_disco_lounge antes de ir. Es otra noche, distinta del set de Roger en Alto’s Afterwork el 11 de diciembre.",
      fr: "Bellakeo le samedi au Twenty, Playa Dorada Mall, avec Roger Santana, Gaby Luna et Yeffrey Estrella confirmés — le cover n’est toujours pas imprimé, vérifiez @twenty_disco_lounge avant d’y aller. Autre soirée que le set de Roger chez Alto’s Afterwork le 11 décembre.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @twenty_disco_lounge",
    priceNoteLocalized: {
      es: "Cover por confirmar — @twenty_disco_lounge",
      fr: "Cover à confirmer — @twenty_disco_lounge",
    },
    attribution: "POP research · @twenty_disco_lounge Bellakeo flyers",
    researchNotes:
      "Editor flyers + caption @twenty_disco_lounge — BELLAKEO; sábado 19 de diciembre; multi-DJ Roger Santana + Gaby Luna (@djgabyluna) + Yeffrey Estrella (@djyeffreyestrella); TWENTY DISCO & LOUNGE; Playa Dorada Mall; 19/12/26. Cover not printed. Hero keeps Roger flyer; gallery adds Gaby -v2 + Yeffrey Estrella slide. Existing venue pin 19.769476,-70.643033. photoTags rogersantanaa djgabyluna djyeffreyestrella.",
    updatedAt: "2026-12-15T22:00:00.000Z",
  },
  {
    eventId: "vaca-sagrada-cafe-meclao-lisbeth-naar-2026-12-19",
    body: "Saturday live music from 9 PM at Vaca Sagrada on Calle El Morro 44 — Café Meclao with Lisbeth Naar, dinner and a drink. Reserve at 809-757-2116, and use the Puerto Plata dining room, not the Santiago restaurant with the same name.",
    localized: {
      es: "Música en vivo el sábado desde las 9 PM en Vaca Sagrada, Calle El Morro 44 — Café Meclao con Lisbeth Naar, cena y un trago. Reserva al 809-757-2116, y usa el comedor de Puerto Plata, no el restaurante de Santiago con el mismo nombre.",
      fr: "Musique live le samedi dès 21 h chez Vaca Sagrada, Calle El Morro 44 — Café Meclao avec Lisbeth Naar, dîner et un verre. Réservez au 809-757-2116, et allez à la salle de Puerto Plata, pas au restaurant de Santiago du même nom.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reserve 809-757-2116",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva 809-757-2116",
      fr: "Cover à confirmer — réservez au 809-757-2116",
    },
    attribution: "POP research · @vacasagradard Café Meclao flyer",
    researchNotes:
      "Editor flyer + caption @vacasagradard — MÚSICA EN VIVO; CAFÉ MECLAO ft. LISBETH NAAR; SÁBADO 19 DE DICIEMBRE; A PARTIR DE LAS 9:00 PM; Reserva de mesa 809-757-2116. Puerto Plata place listing Calle El Morro 44, pin 19.792658,-70.687974, reverse-geocodes to Calle El Morro. Not Santiago Vaca Sagrada at 19.4563,-70.664171. Venue hero is the editor-supplied patio shot under the Vaca Sagrada Asadero Callejero sign. photoTags lisbethnaar cafemeclaoband.",
    updatedAt: "2026-12-10T16:45:00.000Z",
  },
  {
    eventId: "kiandy-ranch-luis-vargas-navidad-2026-12-27",
    body: "Sunday 9 PM merengue at Kiandy Ranch in El Carril, Villa Isabela — Luis Vargas, with Los Hermanos López opening early. Presale is RD$1,000 on WhatsApp +1 849-657-0126. Google’s daytime hours close around 5 PM, so this is a billed night, not a drop-in swim, and it is west of the pueblo park, not D’Ocean or the Food Fest stage.",
    localized: {
      es: "Merengue el domingo a las 9 PM en Kiandy Ranch, El Carril, Villa Isabela — Luis Vargas, con Los Hermanos López de apertura temprano. La preventa es RD$1,000 por WhatsApp +1 849-657-0126. El horario diurno de Google cierra alrededor de las 5 PM, así que es una noche con cartel, no un chapuzón de paso, y queda al oeste del parque del pueblo, no en D’Ocean ni en el escenario del Food Fest.",
      fr: "Merengue dimanche à 21 h au Kiandy Ranch, El Carril, Villa Isabela — Luis Vargas, avec Los Hermanos López en première partie. La prévente est à RD$1,000 sur WhatsApp +1 849-657-0126. Les horaires de jour sur Google ferment vers 17 h : c’est une soirée à l’affiche, pas une baignade au passage, et c’est à l’ouest du parc du pueblo, pas à D’Ocean ni sur la scène du Food Fest.",
    },
    priceFeel: "moderate",
    priceNote: "Presale RD$1,000 · WhatsApp +1 849-657-0126",
    priceNoteLocalized: {
      es: "Preventa RD$1,000 · WhatsApp +1 849-657-0126",
      fr: "Prévente RD$1,000 · WhatsApp +1 849-657-0126",
    },
    attribution: "POP research · editor flyer + Google Maps Kiandy Ranch",
    ratingCite: "Google 4.2 · 185 reviews",
    googleRating: 4.2,
    googleReviewCount: 185,
    researchNotes:
      "Editor flyers — Dom 27 diciembre; Luis Vargas El Rey Supremo; Fiesta de Navidad; opening temprano en tarima Los Hermanos López; preventa RD$1000; WhatsApp 849-657-0126. BoletosExpress https://www.boletosexpress.com/luis-vargas-el-rey-supremo-rdvi/91531/ lists Sun 27 Dec 2026 9:00pm, Kiandy Ranch Villa Isabela, opening Los Hermanos Lopez; no tickets on sale when seeded (so no ticketUrl — door presale stays on the flyer). New venue kiandy-ranch-villa-isabela. Google Maps pin 19.8323319,-71.0686992 Plus Code RWJJ+WG; phone (809) 915-1874; 4.2/185; daytime close ~5pm. Gallery second slide is the Los Hermanos López flyer. Both flyers are typography-heavy.",
    updatedAt: "2026-12-11T12:00:00.000Z",
  },
  {
    eventId: "chameleon-sunday-obsession-deeway-2026-12-13",
    body: "Sunday live set with DJ DeeWay at Chameleon in Sosúa Bay Center — perreo night, cover not printed, so RSVP (829) 994-2304. The same Sunday DJ Monarka is at Punto Frío in Veragua, not on this floor.",
    localized: {
      es: "Set en vivo el domingo con DJ DeeWay en Chameleon, Sosúa Bay Center — noche de perreo, cover sin imprimir, así que RSVP (829) 994-2304. Ese mismo domingo DJ Monarka está en Punto Frío en Veragua, no en esta pista.",
      fr: "Set live dimanche avec DJ DeeWay au Chameleon, Sosúa Bay Center — nuit perreo, cover non imprimé, donc RSVP (829) 994-2304. Le même dimanche DJ Monarka est au Punto Frío à Veragua, pas sur cette piste.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (829) 994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (829) 994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — RSVP (829) 994-2304 · @chameleonsportbar",
    },
    attribution: "POP research · @chameleonsportbar Sunday Obsession flyer",
    researchNotes:
      "Editor flyer + IG caption @chameleonsportbar — SUNDAY OBSESSION; live performance @deewayiam; Domingo 13 de diciembre; Sosúa Bay Center, Calle Alejo Martínez #1, El Batey; RSVP (829) 994-2304. Cover not printed. Existing pin 19.762438,-70.516813. Same Sunday as punto-frio-domingo-monarka-2026-12-13. photoTags deewayiam.",
    updatedAt: "2026-12-11T21:00:00.000Z",
  },
  {
    eventId: "chameleon-rey-navidad-monarka-2026-12-27",
    body: "Sunday 27 Dec Christmas party at Chameleon with DJ Monarka — El Rey de la Navidad at Sosúa Bay Center, not Luis Vargas at Kiandy Ranch the same night. Cover is not printed; RSVP (829) 994-2304.",
    localized: {
      es: "Fiesta de Navidad el domingo 27 dic en Chameleon con DJ Monarka — El Rey de la Navidad en Sosúa Bay Center, no Luis Vargas en Kiandy Ranch esa misma noche. El cover no está impreso; RSVP (829) 994-2304.",
      fr: "Fête de Noël le dimanche 27 déc. au Chameleon avec DJ Monarka — El Rey de la Navidad au Sosúa Bay Center, pas Luis Vargas au Kiandy Ranch le même soir. Le cover n'est pas imprimé ; RSVP (829) 994-2304.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (829) 994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (829) 994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — RSVP (829) 994-2304 · @chameleonsportbar",
    },
    attribution: "POP research · @chameleonsportbar El Rey de la Navidad flyer",
    researchNotes:
      "Editor flyer — EL REY DE LA NAVIDAD; DOMINGO 27 DICIEMBRE; live performance DJ MONARKA; Sosúa Bay Center Calle Alejo Martínez #1; RSVP (829) 994-2304. Cover not printed. Existing pin 19.762438,-70.516813. Same Sunday as kiandy-ranch-luis-vargas-navidad-2026-12-27. No @ printed for Monarka, so no photoTag (catalog has both dj_monarka and di_monarka).",
    updatedAt: "2026-12-11T20:30:00.000Z",
  },
  {
    eventId: "ambar-lounge-carlos-rivera-2026-12-12",
    body: "Saturday 12 Dec with Carlos Rivera at Ambar Lounge on Luis Ginebra #45 — RSVP (809) 781-8677. This is the December Saturday, not his 14 Nov night, and the flyer names Ambar’s second and third level, not a separate Pregame Roof bill.",
    localized: {
      es: "Sábado 12 dic con Carlos Rivera en Ambar Lounge, Luis Ginebra #45 — RSVP (809) 781-8677. Es el sábado de diciembre, no su noche del 14 nov, y el flyer nombra el segundo y tercer nivel de Ambar, no un cartel aparte de Pregame Roof.",
      fr: "Samedi 12 déc. avec Carlos Rivera à Ambar Lounge, Luis Ginebra #45 — RSVP (809) 781-8677. C'est le samedi de décembre, pas sa nuit du 14 nov., et le flyer nomme le deuxième et le troisième niveau d'Ambar, pas une affiche Pregame Roof à part.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677 / @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677 / @ambarloungepop",
      fr: "Cover à confirmer — RSVP (809) 781-8677 / @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop Carlos Rivera Saturday flyer",
    researchNotes:
      "Editor flyer — CARLOS RIVERA; SÁBADO 12; Av. Luis Ginebra No 45, segundo y tercer nivel, Puerto Plata; RSVP (809) 781-8677. Cover not printed. Existing pin 19.7894021,-70.678834. Not ambar-lounge-carlos-rivera-2026-11-14. photoTags djcarlosrivera_ from prior Ambar bill.",
    updatedAt: "2026-12-11T20:00:00.000Z",
  },
  {
    eventId: "isabela-food-fest-dj-pau-morales-2026-12-20",
    body: "Sunday DJ Pau Morales on the Parque Municipal Villa Isabela stage — same Dec 20 park night as Melcocha, Ronny Manuel, and Bulin 47’s gran cierre; festival tickets via todotickets.do / Plaza Lama, not his November Ambar Lounge set.",
    localized: {
      es: "Domingo con DJ Pau Morales en el escenario del Parque Municipal Villa Isabela — misma noche del 20 dic que Melcocha, Ronny Manuel y el gran cierre de Bulin 47; boletas del festival vía todotickets.do / Plaza Lama, no su set de noviembre en Ambar Lounge.",
      fr: "Dimanche DJ Pau Morales sur la scène du Parque Municipal Villa Isabela — même soirée du 20 déc. que Melcocha, Ronny Manuel et le gran cierre Bulin 47 ; billets festival via todotickets.do / Plaza Lama, pas son set de novembre à Ambar Lounge.",
    },
    priceFeel: "varies",
    priceNote: "Tickets todotickets.do / Plaza Lama — info +1 829-336-6802 · @isabelafoodfest",
    priceNoteLocalized: {
      es: "Boletas todotickets.do / Plaza Lama — info +1 829-336-6802 · @isabelafoodfest",
      fr: "Billets todotickets.do / Plaza Lama — info +1 829-336-6802 · @isabelafoodfest",
    },
    attribution: "POP research · @isabelafoodfest DJ Pau Morales flyer",
    researchNotes:
      "Editor flyer — DOM 20 DIC; DJ PAU MORALES; Parque Villa Isabela; boletas Blumbox / todotickets.do / Plaza Lama; 829-336-6802; photoTags paumoralesdj. Same Sun as melcocha / ronny / bulin. Existing park pin 19.813027,-71.055725.",
    updatedAt: "2026-12-14T17:00:00.000Z",
  },
  {
    eventId: "voyvoy-friday-vibes-allison-sade-2026-12-18",
    body: "Friday 7 PM bayfront live at VOYVOY with Allison Sade & The Daydreamers — no cover, and not Beyond the Moon at Ibiza Lounge the same Friday on Kite Beach.",
    localized: {
      es: "Viernes 7 PM en vivo frente a la bahía en VOYVOY con Allison Sade & The Daydreamers — sin cover, y no es Beyond the Moon en Ibiza Lounge el mismo viernes en Kite Beach.",
      fr: "Vendredi 19 h live face à la baie au VOYVOY avec Allison Sade & The Daydreamers — sans cover, et pas Beyond the Moon à Ibiza Lounge le même vendredi sur Kite Beach.",
    },
    priceFeel: "free",
    priceNote: "No cover — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Sin cover — @voyvoybar · +1 809-571-0805",
      fr: "Sans cover — @voyvoybar · +1 809-571-0805",
    },
    attribution: "POP research · VOYVOY Friday Vibes Allison Sade flyer",
    researchNotes:
      "Editor flyer — Friday Vibes at voyvoy; ALLISON SADE & THE DAYDREAMERS; FRIDAY DEC 18TH; 7:00 PM; NO COVER. Existing VOYVOY pin 19.7502161,-70.4066784. photoTags allisonsadeofficial. Same Fri as beyond-the-moon-ibiza-lounge-2026-12-18.",
    updatedAt: "2026-12-14T16:30:00.000Z",
  },
  {
    eventId: "chameleon-navidad-muy-r-soky-2026-12-20",
    body: "Christmas perreo Sunday with DJ Soky at Chameleon in Sosúa Bay Center — RSVP (829) 994-2304; holiday El Batey night, not Monarka’s Rey de la Navidad the following Sunday.",
    localized: {
      es: "Domingo de perreo navideño con DJ Soky en Chameleon en Sosúa Bay Center — RSVP (829) 994-2304; noche festiva en El Batey, no El Rey de la Navidad de Monarka el domingo siguiente.",
      fr: "Dimanche perreo de Noël avec DJ Soky au Chameleon à Sosúa Bay Center — RSVP (829) 994-2304 ; soirée festive à El Batey, pas El Rey de la Navidad de Monarka le dimanche suivant.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (829) 994-2304 · @chameleonsportbar",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (829) 994-2304 · @chameleonsportbar",
      fr: "Cover à confirmer — RSVP (829) 994-2304 · @chameleonsportbar",
    },
    attribution:
      "POP research · @chameleonsportbar Navidad Muy R!! DJ Soky flyer + IG caption",
    researchNotes:
      "Editor flyer + IG caption @chameleonsportbar — DOMINGO 20 DICIEMBRE; NAVIDAD MUY R!!; LIVE PERFORMANCE DJ SOKY; Sosúa Bay Center; RSVP (829) 994-2304; photoTags djsoky. Christmas primary. Existing pin 19.762438,-70.516813. Not chameleon-rey-navidad-monarka-2026-12-27.",
    updatedAt: "2026-12-15T15:00:00.000Z",
  },
  {
    eventId: "toscana-nightclub-jacob-henriquez-2026-12-19",
    body: "Típica accordion encore at Toscana’s Siblings segundo nivel — Jacob Henriquez y sus muchachos from 10 PM; confirm cover on @toscana_nightclub, and don’t confuse it with his 5 Dec Wakanda night.",
    localized: {
      es: "Bis de típico con acordeón en el segundo nivel de Siblings en Toscana — Jacob Henriquez y sus muchachos desde las 10 PM; confirma cover en @toscana_nightclub, y no lo confundas con su noche del 5 dic con Wakanda.",
      fr: "Rappel típico accordéon au 2e niveau Siblings de Toscana — Jacob Henriquez y sus muchachos dès 22 h ; confirmez le cover sur @toscana_nightclub, et ne le confondez pas avec sa soirée du 5 déc. avec Wakanda.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @toscana_nightclub · Sat 19 Dec 10 PM",
    priceNoteLocalized: {
      es: "Cover por confirmar — @toscana_nightclub · sáb 19 dic 10 PM",
      fr: "Cover à confirmer — @toscana_nightclub · sam 19 déc 22 h",
    },
    attribution:
      "POP research · @toscana_nightclub Una Noche Típica Jacob Henriquez flyer + IG",
    researchNotes:
      "Editor flyer + IG @toscana_nightclub — SÁBADO 19 DE DICIEMBRE 10:00 P.M.; JACOB HENRIQUE Y SUS MUCHACHOS; Plaza Siblings 2do nivel; a petición del público. photoTags jacobhenriquezofficial. Existing pin 19.784313,-70.673503. Not toscana-nightclub-jacob-henriquez-2026-12-05.",
    updatedAt: "2026-12-15T13:30:00.000Z",
  },
  {
    eventId: "tef-grooves-natura-cabana-2026-12-19",
    body: "Dinner-hour live at Natura Restaurant with TeF Grooves, 7–9:30 PM — book +1 849-214-7010; Cabarete boutique-hotel patio, not VOYVOY’s Christmas Saturday Session the same night on the bay.",
    localized: {
      es: "Música en vivo a la hora de la cena en Natura Restaurant con TeF Grooves, 7–9:30 PM — reserva +1 849-214-7010; patio de hotel boutique en Cabarete, no la Saturday Session navideña de VOYVOY la misma noche en la bahía.",
      fr: "Live à l’heure du dîner au Natura Restaurant avec TeF Grooves, 19 h–21 h 30 — réservez +1 849-214-7010 ; patio hôtel boutique à Cabarete, pas la Saturday Session de Noël de VOYVOY la même soirée sur la baie.",
    },
    priceFeel: "varies",
    priceNote: "Table booking +1 849-214-7010 · @naturacabana",
    priceNoteLocalized: {
      es: "Reserva mesa +1 849-214-7010 · @naturacabana",
      fr: "Réservation table +1 849-214-7010 · @naturacabana",
    },
    attribution: "POP research · Natura Cabana TeF Grooves live music flyer",
    researchNotes:
      "Editor flyer — SATURDAY, DEC 19; 7 PM — 9:30 PM; TeF Grooves; Natura Restaurant / Natura Cabana Perla Marina Cabarete; BOOK YOUR TABLE +1 849 214 7010. Existing natura-cabana pin 19.7833499,-70.4621124. Same Sat as voyvoy-saturday-session-2026-12-19.",
    updatedAt: "2026-12-15T13:00:00.000Z",
  },
  {
    eventId: "voyvoy-saturday-session-2026-12-19",
    body: "No-cover Saturday Session with Ale Álvarez and Eduardo Peña on the Cabarete bay, 10:00 PM–4:00 AM — late beach dance night, not TeF Grooves’ early Natura dinner set the same evening.",
    localized: {
      es: "Saturday Session sin cover con Ale Álvarez y Eduardo Peña en la bahía de Cabarete, 10:00 PM–4:00 AM — noche late de baile en la playa, no el set temprano de cena de TeF Grooves en Natura esa misma tarde.",
      fr: "Saturday Session entrée libre avec Ale Álvarez et Eduardo Peña sur la baie de Cabarete, 22 h–4 h — soirée dance late sur la plage, pas le set dinner tôt de TeF Grooves à Natura le même soir.",
    },
    priceFeel: "budget",
    priceNote: "No cover — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Sin cover — @voyvoybar · +1 809-571-0805",
      fr: "Entrée libre — @voyvoybar · +1 809-571-0805",
    },
    attribution:
      "POP research · @voyvoybar Saturday Session Ale Álvarez / Eduardo Peña flyer + IG caption",
    researchNotes:
      "IG @voyvoybar post DhEE3FWJWRt — Saturday Session December 19th; Music by @alejandroalvarezzbr @eduardopenam_; 10:00 pm–04:00 am; flyer header SATURDAY DECEMBER 19TH / 10:00 P.M. NO COVER. Hero filename bump to -v2 after 19/26 swap. Existing VOYVOY pin. Same Sat as tef-grooves-natura-cabana-2026-12-19. photoTags alejandroalvarezzbr, eduardopenam_.",
    updatedAt: "2026-12-19T22:20:00.000Z",
  },
  {
    eventId: "voyvoy-saturday-session-2026-12-26",
    body: "Christmas Saturday Session with Luca Pereyra and Jeanpi on the bay — cover TBA; not Toscana’s Grinch night with Soky & Luna the same Saturday in Puerto Plata.",
    localized: {
      es: "Saturday Session de Navidad con Luca Pereyra y Jeanpi en la bahía — cover TBA; no es la noche del Grinch en Toscana con Soky y Luna el mismo sábado en Puerto Plata.",
      fr: "Saturday Session de Noël avec Luca Pereyra et Jeanpi sur la baie — cover TBA ; pas la soirée Grinch de Toscana avec Soky & Luna le même samedi à Puerto Plata.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — @voyvoybar · +1 809-571-0805",
    priceNoteLocalized: {
      es: "Cover por confirmar — @voyvoybar · +1 809-571-0805",
      fr: "Cover à confirmer — @voyvoybar · +1 809-571-0805",
    },
    attribution:
      "POP research · @voyvoybar Christmas Saturday Session Luca Pereyra / Jeanpi flyer",
    researchNotes:
      "Editor flyer — SATURDAY SESSION AT VOYVOU; LUCA PEREYRA · JEANPI; Christmas Santa surfing art; no date/start/cover on the cropped card. Date swap 19 Dec 2026: IG confirms Ale Álvarez / Eduardo Peña for 19 Dic, so this Santa bill is Sat 26 Dic 2026. Christmas primary. Hero filename bump to -v2. Existing VOYVOY pin. Same Sat as toscana-nightclub-grinch-soky-luna-2026-12-26.",
    updatedAt: "2026-12-19T22:20:00.000Z",
  },
  {
    eventId: "toscana-nightclub-grinch-soky-luna-2026-12-26",
    body: "Christmas Grinch party at Toscana with DJ Soky and DJ Gaby Luna — RD$300 pre-sale / RD$500 door via 849-277-9659; Puerto Plata club night, not VOYVOY’s Luca / Jeanpi Christmas Saturday Session the same date.",
    localized: {
      es: "Fiesta navideña del Grinch en Toscana con DJ Soky y DJ Gaby Luna — RD$300 preventa / RD$500 puerta vía 849-277-9659; noche de club en Puerto Plata, no la Saturday Session de Navidad de Luca / Jeanpi en VOYVOY la misma fecha.",
      fr: "Soirée Grinch de Noël à Toscana avec DJ Soky et DJ Gaby Luna — RD$300 prévente / RD$500 porte via 849-277-9659 ; soirée club à Puerto Plata, pas la Saturday Session de Noël Luca / Jeanpi à VOYVOY le même jour.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 pre-sale / RD$500 door — WhatsApp 849-277-9659",
    priceNoteLocalized: {
      es: "RD$300 preventa / RD$500 puerta — WhatsApp 849-277-9659",
      fr: "RD$300 prévente / RD$500 porte — WhatsApp 849-277-9659",
    },
    attribution:
      "POP research · @toscana_nightclub Se Desacató el Grinch flyer + IG caption",
    researchNotes:
      "Editor flyer + IG caption @toscana_nightclub — 26 de diciembre; DJ Gaby Luna & DJ Soky; ENTRADA 300 PRE-V / 500 puerta; WhatsApp 849-277-9659; Plaza Siblings 2do nivel. Christmas primary. photoTags djsoky, djgabyluna. Existing Toscana pin. Same Sat as voyvoy-saturday-session-2026-12-26.",
    updatedAt: "2026-12-15T15:30:00.000Z",
  },
  {
    eventId: "voyvoy-nye-randall-2026-12-31",
    body: "Bayfront NYE at VOYVOY with international DJ Randall and a deep support lineup — cover at the door from 11 PM; not Aura’s Younjosh Marley or Hard Rock Hits the same night.",
    localized: {
      es: "Año Nuevo frente a la bahía en VOYVOY con el DJ internacional Randall y un lineup de soporte largo — cover en la puerta desde las 11 PM; no es Younjosh Marley de Aura ni Hits de Hard Rock la misma noche.",
      fr: "Nouvel An face à la baie au VOYVOY avec le DJ international Randall et une longue lineup de soutien — cover à la porte dès 23 h ; pas Younjosh Marley d’Aura ni Hits du Hard Rock la même nuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover at door — @voyvoybar · +1 809-571-0805 · 11 PM–6 AM",
    priceNoteLocalized: {
      es: "Cover en la puerta — @voyvoybar · +1 809-571-0805 · 11 PM–6 AM",
      fr: "Cover à la porte — @voyvoybar · +1 809-571-0805 · 23 h–6 h",
    },
    attribution: "POP research · @voyvoybar New Year's Eve Randall flyer",
    researchNotes:
      "Editor flyer — NEW YEAR'S Eve AT VOYVOY; RANDALL INTERNATIONAL DJ; Mohikaa, Fabrizio Paolucci, Oscar Rodriguez, Emilio Sanchez; 11:00 PM–6:00 AM; COVER AT DOOR. Christmas/NYE primary. Existing VOYVOY pin. Same night as aura-younjosh-marley-nye / hard-rock-nye-hits / aura-gatsby.",
    updatedAt: "2026-12-15T16:00:00.000Z",
  },
  {
    eventId: "groundzero-musica-sobre-ruedas-2026-12-20",
    body: "Sunday car-audio meetup in the Ground Zero parking lot from 6 PM — RD$300, guest judge José Ramos, then neverita inside the disco at midnight; not Chameleon’s Navidad Muy R!! the same night in El Batey.",
    localized: {
      es: "Encuentro de audio el domingo en el parqueo de Ground Zero desde las 6 PM — RD$300, juez invitado José Ramos, y neverita dentro de la disco a medianoche; no es Navidad Muy R!! de Chameleon la misma noche en El Batey.",
      fr: "Meetup car-audio dimanche sur le parking de Ground Zero dès 18 h — RD$300, juge invité José Ramos, puis neverita dans la disco à minuit ; pas Navidad Muy R!! de Chameleon la même nuit à El Batey.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 entry — @viralsosua / @groundzero_disco · +1 849-465-1313",
    priceNoteLocalized: {
      es: "Entrada RD$300 — @viralsosua / @groundzero_disco · +1 849-465-1313",
      fr: "Entrée RD$300 — @viralsosua / @groundzero_disco · +1 849-465-1313",
    },
    attribution:
      "POP research · @viralsosua Ground Zero música sobre ruedas main flyer",
    researchNotes:
      "Editor flyer — 20 DE DICIEMBRE desde 6 PM; parqueo Ground Zero; ENTRADA RD$300; juez José Ramos; midnight neverita in disco; organizers Anyelo Music + ViralSosua. Isabela-style hub + separate project seeds. Existing ground-zero-disco pin 19.7497279,-70.5630864. Same Sun as chameleon-navidad-muy-r-soky-2026-12-20.",
    updatedAt: "2026-12-15T21:00:00.000Z",
  },
  {
    eventId: "groundzero-musica-sobre-ruedas-la-maqui-2026-12-20",
    body: "Confirmed project La Maqui (Team Anyelo Music) on the Ground Zero parking-lot música sobre ruedas night — RD$300 for the main meetup; see the hub listing for the rest of the wall.",
    localized: {
      es: "Proyecto confirmado La Maqui (Team Anyelo Music) en la noche de música sobre ruedas del parqueo de Ground Zero — RD$300 de la entrada principal; mira el listado hub para el resto de proyectos.",
      fr: "Projet confirmé La Maqui (Team Anyelo Music) sur la soirée música sobre ruedas du parking Ground Zero — RD$300 de l’entrée principale ; voir la fiche hub pour le reste.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 (main night) — @viralsosua · @crisostomoanyelo",
    priceNoteLocalized: {
      es: "RD$300 (noche principal) — @viralsosua · @crisostomoanyelo",
      fr: "RD$300 (soirée principale) — @viralsosua · @crisostomoanyelo",
    },
    attribution: "POP research · @viralsosua La Maqui proyecto confirmado flyer",
    researchNotes:
      "Editor flyer + IG @viralsosua — LA MAQUI / TEAM ANYELO MUSIC; 20 dic; parqueo Ground Zero; related to groundzero-musica-sobre-ruedas-2026-12-20. photoTags crisostomoanyelo viralsosua.",
    updatedAt: "2026-12-15T20:45:00.000Z",
  },
  {
    eventId: "groundzero-musica-sobre-ruedas-el-baritico-hd-2026-12-20",
    body: "Confirmed project El Baritico HD with Capellán Music on the same Ground Zero parking-lot Sunday — RD$300 via the main meetup, not a separate door.",
    localized: {
      es: "Proyecto confirmado El Baritico HD con Capellán Music el mismo domingo en el parqueo de Ground Zero — RD$300 vía la entrada principal, no una puerta aparte.",
      fr: "Projet confirmé El Baritico HD avec Capellán Music le même dimanche sur le parking Ground Zero — RD$300 via l’entrée principale, pas une porte à part.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 (main night) — @viralsosua · @capellanmusic24",
    priceNoteLocalized: {
      es: "RD$300 (noche principal) — @viralsosua · @capellanmusic24",
      fr: "RD$300 (soirée principale) — @viralsosua · @capellanmusic24",
    },
    attribution:
      "POP research · @viralsosua El Baritico HD proyecto confirmado flyer",
    researchNotes:
      "Editor flyer + IG @viralsosua — EL BARITICO HD / TEAM CAPELLÁN MUSIC; 20 dic; related hub groundzero-musica-sobre-ruedas-2026-12-20. photoTags capellanmusic24.",
    updatedAt: "2026-12-15T20:30:00.000Z",
  },
  {
    eventId: "groundzero-musica-sobre-ruedas-el-murcielago-hd-2026-12-20",
    body: "Confirmed project El Murciélago HD with Chapulín Music on the Ground Zero parking-lot Sunday — RD$300 via the main meetup.",
    localized: {
      es: "Proyecto confirmado El Murciélago HD con Chapulín Music el domingo en el parqueo de Ground Zero — RD$300 vía la entrada principal.",
      fr: "Projet confirmé El Murciélago HD avec Chapulín Music le dimanche sur le parking Ground Zero — RD$300 via l’entrée principale.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 (main night) — @viralsosua · @chapulin.music",
    priceNoteLocalized: {
      es: "RD$300 (noche principal) — @viralsosua · @chapulin.music",
      fr: "RD$300 (soirée principale) — @viralsosua · @chapulin.music",
    },
    attribution:
      "POP research · @viralsosua El Murciélago HD proyecto confirmado flyer",
    researchNotes:
      "Editor flyer + IG @viralsosua — EL MURCIÉLAGO HD / CHAPULÍN MUSIC; 20 dic; related hub. photoTags chapulin.music.",
    updatedAt: "2026-12-15T20:15:00.000Z",
  },
  {
    eventId: "groundzero-musica-sobre-ruedas-la-lucada-2026-12-20",
    body: "Confirmed project La Lucada (Team Ángelo Music) on the Ground Zero parking-lot Sunday — RD$300 via the main meetup.",
    localized: {
      es: "Proyecto confirmado La Lucada (Team Ángelo Music) el domingo en el parqueo de Ground Zero — RD$300 vía la entrada principal.",
      fr: "Projet confirmé La Lucada (Team Ángelo Music) le dimanche sur le parking Ground Zero — RD$300 via l’entrée principale.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 (main night) — @viralsosua",
    priceNoteLocalized: {
      es: "RD$300 (noche principal) — @viralsosua",
      fr: "RD$300 (soirée principale) — @viralsosua",
    },
    attribution:
      "POP research · @viralsosua La Lucada proyecto confirmado flyer",
    researchNotes:
      "Editor flyer + IG @viralsosua — LA LUCADA / TEAM ÁNGELO MUSIC; 20 dic; related hub.",
    updatedAt: "2026-12-15T20:00:00.000Z",
  },
  {
    eventId: "groundzero-musica-sobre-ruedas-team-ciencia-2026-12-20",
    body: "Confirmed project Team Ciencia Music on the Ground Zero parking-lot Sunday — RD$300 via the main meetup.",
    localized: {
      es: "Proyecto confirmado Team Ciencia Music el domingo en el parqueo de Ground Zero — RD$300 vía la entrada principal.",
      fr: "Projet confirmé Team Ciencia Music le dimanche sur le parking Ground Zero — RD$300 via l’entrée principale.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 (main night) — @viralsosua",
    priceNoteLocalized: {
      es: "RD$300 (noche principal) — @viralsosua",
      fr: "RD$300 (soirée principale) — @viralsosua",
    },
    attribution:
      "POP research · @viralsosua Team Ciencia Music proyecto confirmado flyer",
    researchNotes:
      "Editor flyer + IG @viralsosua — TEAM CIENCIA MUSIC; 20 dic; related hub.",
    updatedAt: "2026-12-15T19:45:00.000Z",
  },
  {
    eventId: "groundzero-musica-sobre-ruedas-the-candy-2026-12-20",
    body: "Confirmed project The Candy (Team La Fiera) on the Ground Zero parking-lot Sunday — RD$300 via the main meetup.",
    localized: {
      es: "Proyecto confirmado The Candy (Team La Fiera) el domingo en el parqueo de Ground Zero — RD$300 vía la entrada principal.",
      fr: "Projet confirmé The Candy (Team La Fiera) le dimanche sur le parking Ground Zero — RD$300 via l’entrée principale.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 (main night) — @viralsosua",
    priceNoteLocalized: {
      es: "RD$300 (noche principal) — @viralsosua",
      fr: "RD$300 (soirée principale) — @viralsosua",
    },
    attribution:
      "POP research · @viralsosua The Candy / Team La Fiera proyecto confirmado flyer",
    researchNotes:
      "Editor flyer + IG @viralsosua — THE CANDY / TEAM LA FIERA; 20 dic; related hub.",
    updatedAt: "2026-12-15T19:30:00.000Z",
  },
  {
    eventId: "groundzero-musica-sobre-ruedas-punto-40-2026-12-20",
    body: "Confirmed neverita-category project Punto 40 (Team Anyelo Music) on the Ground Zero parking-lot Sunday — RD$300 via the main meetup, with neverita continuing inside at midnight.",
    localized: {
      es: "Proyecto confirmado categoría neverita Punto 40 (Team Anyelo Music) el domingo en el parqueo de Ground Zero — RD$300 vía la entrada principal, con neverita dentro a medianoche.",
      fr: "Projet confirmé catégorie neverita Punto 40 (Team Anyelo Music) le dimanche sur le parking Ground Zero — RD$300 via l’entrée principale, neverita dans la disco à minuit.",
    },
    priceFeel: "budget",
    priceNote: "RD$300 (main night) — @viralsosua · @crisostomoanyelo",
    priceNoteLocalized: {
      es: "RD$300 (noche principal) — @viralsosua · @crisostomoanyelo",
      fr: "RD$300 (soirée principale) — @viralsosua · @crisostomoanyelo",
    },
    attribution:
      "POP research · @viralsosua Punto 40 categoría neverita flyer",
    researchNotes:
      "Editor flyer + IG @viralsosua — PUNTO 40 / CATEGORÍA NEVERITA / TEAM ANYELO MUSIC; 20 dic; related hub. photoTags crisostomoanyelo.",
    updatedAt: "2026-12-15T19:15:00.000Z",
  },
  {
    eventId: "ruta-navidena-plaza-independencia-2026-12-17",
    body: "Free Thursday 8 PM Alcaldía Christmas concert at Plaza Independencia with Villalona, Chimbala, and Steffany Constanza — downtown park night, not Ambar’s Reggaeton La Residencia the same evening on Luis Ginebra.",
    localized: {
      es: "Concierto navideño gratis de la Alcaldía el jueves a las 8 PM en Plaza Independencia con Villalona, Chimbala y Steffany Constanza — noche de parque en el centro, no Reggaetón La Residencia de Ambar la misma tarde en Luis Ginebra.",
      fr: "Concert de Noël gratuit de l’Alcaldía jeudi 20 h à Plaza Independencia avec Villalona, Chimbala et Steffany Constanza — soirée parc du centre, pas Reggaeton La Residencia d’Ambar le même soir sur Luis Ginebra.",
    },
    priceFeel: "free",
    priceNote: "Free — @alcaldiaptopta · Plaza Independencia 8 PM",
    priceNoteLocalized: {
      es: "Gratis — @alcaldiaptopta · Plaza Independencia 8 PM",
      fr: "Gratuit — @alcaldiaptopta · Plaza Independencia 20 h",
    },
    attribution:
      "POP research · @alcaldiaptopta La Ruta Navideña flyer + IG caption",
    researchNotes:
      "Editor flyer + IG @alcaldiaptopta — JUE 17 DIC 8 PM; Plaza Parque Independencia; Steffany Constanza, Fernando Villalona, Chimbala; Christmas primary; ageHint family; free. Existing plaza-independencia pin. Same Thu as ambar-lounge-reggaeton-la-residencia-2026-12-17.",
    updatedAt: "2026-12-15T22:00:00.000Z",
  },
  {
    eventId: "hard-rock-nick-levesque-cavalier-son-2026-12-18",
    body: "No-cover Friday 8 PM acoustic with Nick Levesque (The Cavalier Son) at Hard Rock Sosúa — reserve +1 849-505-7778; not his Aura Thursday or Ultra Infinity Wednesday residency nights.",
    localized: {
      es: "Viernes 8 PM acústico sin cover con Nick Levesque (The Cavalier Son) en Hard Rock Sosúa — reserva +1 849-505-7778; no es su jueves en Aura ni la residencia de miércoles en Ultra Infinity.",
      fr: "Vendredi 20 h acoustique sans cover avec Nick Levesque (The Cavalier Son) au Hard Rock Sosúa — réservez +1 849-505-7778 ; pas son jeudi à Aura ni la résidence mercredi à Ultra Infinity.",
    },
    priceFeel: "free",
    priceNote: "No cover — reserve +1 849-505-7778 · @hardrockcafepuertoplata",
    priceNoteLocalized: {
      es: "Sin cover — reserva +1 849-505-7778 · @hardrockcafepuertoplata",
      fr: "Sans cover — réservez +1 849-505-7778 · @hardrockcafepuertoplata",
    },
    attribution:
      "POP research · @hardrockcafepuertoplata Nick Levesque / The Cavalier Son flyer",
    researchNotes:
      "Editor flyer + IG caption — FRI 18 DIC 8 PM; Nick Levesque The Cavalier Son; Sosúa / Hard Rock Puerto Plata; NO COVER; free reservation 849-505-7778. Existing hard-rock-sosua pin. Distinct from aura-cavalier-son-2026-12-10 / sea-horse-cavalier-son-2026-12-12 / ultra-infinity-nick-levesque-wednesdays-weekly.",
    updatedAt: "2026-12-15T21:45:00.000Z",
  },
  {
    eventId: "puerto-plata-beach-soccer-cup-2027",
    body: "Third edition moves to Playa Dorada sand for 14–16 May 2027 — follow @puertoplatabeachsoccer for brackets; not the 2026 Charamicos weekend and not a mall nightlife pin.",
    localized: {
      es: "La tercera edición pasa a la arena de Playa Dorada del 14 al 16 de mayo de 2027 — sigue @puertoplatabeachsoccer para brackets; no es el fin de semana 2026 en Charamicos ni un pin de nightlife del mall.",
      fr: "La troisième édition passe sur le sable de Playa Dorada du 14 au 16 mai 2027 — suivez @puertoplatabeachsoccer pour les brackets ; pas le week-end 2026 à Charamicos ni une épingle nightlife du mall.",
    },
    priceFeel: "varies",
    priceNote: "Confirm on @puertoplatabeachsoccer · Playa Dorada 14–16 May 2027",
    priceNoteLocalized: {
      es: "Confirma en @puertoplatabeachsoccer · Playa Dorada 14–16 mayo 2027",
      fr: "Confirmez sur @puertoplatabeachsoccer · Playa Dorada 14–16 mai 2027",
    },
    attribution:
      "POP research · @puertoplatabeachsoccer Beach Soccer Cup 2027 flyer",
    researchNotes:
      "Editor flyer + IG @puertoplatabeachsoccer — Puerto Plata Beach Soccer Cup 2027; 14–16 mayo 2027; Playa Dorada; tercera edición. New venueSlug playa-dorada pin 19.7732,-70.6538. Distinct from puerto-plata-beach-soccer-2026 (Charamicos Aug 2026). ageHint family.",
    updatedAt: "2026-12-15T21:30:00.000Z",
  },
  {
    eventId: "lokuras-pop-caballitos-junior-2026-12-20",
    body: "Free Sunday típico with Los Caballitos Junior at Lokura’s on Juan Bosch #11 next to Nuevo Color — centro café-bar accordion night; start time isn’t printed, so RSVP 809-586-8052 before you walk over, and don’t mix it with Ground Zero’s car-audio Sunday the same day.",
    localized: {
      es: "Típico gratis el domingo con Los Caballitos Junior en Lokura’s en Juan Bosch #11 al lado de Nuevo Color — noche de acordeón en café-bar del centro; la hora no está impresa, así que reserva al 809-586-8052 antes de ir, y no lo confundas con el domingo de car audio en Ground Zero el mismo día.",
      fr: "Típico gratuit le dimanche avec Los Caballitos Junior chez Lokura’s au 11 Juan Bosch, à côté de Nuevo Color — soirée accordéon café-bar en centro ; l’heure n’est pas imprimée, donc réservez au 809-586-8052 avant d’y aller, et ne le confondez pas avec le dimanche car-audio de Ground Zero le même jour.",
    },
    priceFeel: "free",
    priceNote: "Free entry · drinks/picadera on you — RSVP 809-586-8052",
    priceNoteLocalized: {
      es: "Entrada gratis · tragos/picadera por tu cuenta — reservas 809-586-8052",
      fr: "Entrée gratuite · verres/picadera à votre charge — réservations 809-586-8052",
    },
    attribution:
      "POP research · @lokuraspop Domingo de Típico / Los Caballitos Junior flyer + caption",
    researchNotes:
      "Editor flyer + IG @lokuraspop — ¡Este domingo se baila típico!; Los Caballitos Junior; concierto en vivo totalmente gratis; RSVP 809-586-8052 / 809-753-7221; Calle Prof. Juan Bosch #11 al lado de Nuevo Color. No start time on art. Distinct from lokuras-pop-caballitos-padre-jr-2026-12-06, lokuras-pop-melvin-swing-2026-12-13, groundzero-musica-sobre-ruedas-2026-12-20.",
    updatedAt: "2026-12-17T15:00:00.000Z",
  },
  {
    eventId: "meclao-frankely-bday-black-white-2026-12-26",
    body: "Saturday Frankely B-Day black-and-white rooftop at Mecla'o with Camilo Taveras, DJ Choco, and Chris Plasencia — dress the code, reserve 829-374-7028, and don’t pin La Lola’s BLANCO Camilo night from 19 Dic or Green One’s Mitch López the same Saturday.",
    localized: {
      es: "Sábado Frankely B-Day blanco y negro en el rooftop de Mecla'o con Camilo Taveras, DJ Choco y Chris Plasencia — viste el dress code, reserva 829-374-7028, y no pines BLANCO de La Lola con Camilo del 19 dic ni Mitch López en Green One el mismo sábado.",
      fr: "Samedi Frankely B-Day noir et blanc sur le rooftop Mecla'o avec Camilo Taveras, DJ Choco et Chris Plasencia — respectez le dress code, réservez 829-374-7028, et n’épinglez pas BLANCO de La Lola avec Camilo du 19 déc ni Mitch López à Green One le même samedi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reservations 829-374-7028 · @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar — reservas 829-374-7028 · @meclaorooftop",
      fr: "Cover à confirmer — réservations 829-374-7028 · @meclaorooftop",
    },
    attribution:
      "POP research · @meclaorooftop Frankely B-Day Black and White flyer",
    researchNotes:
      "Editor flyer @meclaorooftop — FRANKELY B-DAY BLACK AND WHITE; SAB 26 DIC; CAMILO TAVERAS; DJ CHOCO X DJ CHRIS PLASENCIA; DRESS CODE BLANCO Y NEGRO; HOST RANDY DESING; RESERVACIONES 829-374-7028; LUIS GINEBRA NO. 49. No start/cover on art. photoTags ch.17x, chrisplasencia_. Distinct from aura-blanco-camilo-taveras-2026-12-19 and green-one-mitch-lopez-2026-12-26.",
    updatedAt: "2026-12-17T16:00:00.000Z",
  },
  {
    eventId: "hideout-christmas-edition-jhon-parra-2026-12-19",
    body: "Saturday Christmas Edition upstairs at The Hideout with Jhon Parra — welcome drink to open, cover/doors TBA at Luis Ginebra #56 segundo nivel; dress the night, don’t pin Cigar Town downstairs or Mercadillo Fest at La Quinta Rosa the same Saturday.",
    localized: {
      es: "Sábado Christmas Edition arriba en The Hideout con Jhon Parra — trago de bienvenida al abrir, cover/puertas por confirmar en Luis Ginebra #56 segundo nivel; viste la noche, no pines Cigar Town abajo ni Mercadillo Fest en La Quinta Rosa el mismo sábado.",
      fr: "Samedi Christmas Edition à l’étage au The Hideout avec Jhon Parra — verre de bienvenue à l’ouverture, cover/portes à confirmer au 56 Luis Ginebra 2e ; habillez la soirée, n’épinglez pas Cigar Town en bas ni Mercadillo Fest à La Quinta Rosa le même samedi.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — welcome drink · reserve +1 809-690-2559 / @thehideoutpop",
    priceNoteLocalized: {
      es: "Cover por confirmar — trago de bienvenida · reserva +1 809-690-2559 / @thehideoutpop",
      fr: "Cover à confirmer — verre de bienvenue · réservez +1 809-690-2559 / @thehideoutpop",
    },
    attribution: "POP research · @thehideoutpop Christmas Edition flyer + caption",
    researchNotes:
      "Editor flyer + IG @thehideoutpop — Christmas Edition; Sábado 19/12; Beats by Jhon Parra / @djhxnparra; trago de bienvenida; The Hideout Luis Ginebra #56. No start/cover on art. Primary christmas. Distinct from mercadillo-fest-la-quinta-rosa-2026-12-19 and twenty-disco Bellakeo same Sat.",
    updatedAt: "2026-12-17T18:00:00.000Z",
  },
  {
    eventId: "la-quinta-rosa-goals-girlies-2027-01-09",
    body: "Saturday 2 PM vision-board workshop at the pink 1912 house — La Quinta Rosa × La Casita Creativa, US$65 preventa through Christmas via DM; materials, goodie bag, toast, and aperitivos are on the ticket, and don’t mix it with December’s Mercadillo Fest or Gingerbread House at the same address.",
    localized: {
      es: "Sábado 2 PM de taller de vision board en la casa rosa de 1912 — La Quinta Rosa × La Casita Creativa, preventa US$65 hasta Navidad por DM; materiales, goodie bag, brindis y aperitivos van en la entrada, y no lo mezcles con el Mercadillo Fest de diciembre ni The Gingerbread House en la misma dirección.",
      fr: "Samedi 14 h atelier vision board dans la maison rose de 1912 — La Quinta Rosa × La Casita Creativa, prévente US$65 jusqu’à Noël via DM ; matériel, goodie bag, toast et apéritifs sont inclus, et ne le confondez pas avec le Mercadillo Fest de décembre ni The Gingerbread House à la même adresse.",
    },
    priceFeel: "upscale",
    priceNote: "US$65 preventa through 25 Dec — DM @laquintarosapop",
    priceNoteLocalized: {
      es: "US$65 preventa hasta el 25 dic — DM @laquintarosapop",
      fr: "US$65 prévente jusqu’au 25 déc. — DM @laquintarosapop",
    },
    attribution:
      "POP research · @laquintarosapop Goals & Girlies flyer + caption",
    researchNotes:
      "Editor flyer + IG @laquintarosapop — Goals & Girlies; Sábado 9.1.27 2:00 PM; La Quinta Rosa × La Casita Creativa; Preventa US$65 hasta 25 dic; includes goodie bags, materiales, aperitivos, brindis, rifas. Culture workshop — not christmas primary.",
    updatedAt: "2026-12-17T17:30:00.000Z",
  },
  {
    eventId: "moa-cabrera-rancho-catalina-2026-12-20",
    body: "Sunday 2:30 PM ranch live with Moa Cabrera — no-cover El Cupey lunch slot like Ayluin the week before; book a table for the set with the meal, not Ground Zero’s car-audio Sunday or Lokura’s Caballitos Junior the same afternoon downtown.",
    localized: {
      es: "Domingo 2:30 PM de live en el rancho con Moa Cabrera — el mismo slot sin cover de almuerzo en El Cupey que Ayluin la semana anterior; reserva mesa si quieres el set con la comida, no el domingo de car audio en Ground Zero ni Caballitos Junior en Lokura’s el mismo día en el centro.",
      fr: "Dimanche 14 h 30 live au ranch avec Moa Cabrera — même créneau déjeuner sans cover à El Cupey qu’Ayluin la semaine d’avant ; réservez une table pour le set avec le repas, pas le dimanche car-audio de Ground Zero ni Caballitos Junior chez Lokura’s le même après-midi en centro.",
    },
    priceFeel: "free",
    priceNote: "No cover — pay for ranch dining; +1 809-781-3737 / @rancholacatalina",
    priceNoteLocalized: {
      es: "Sin cover — pagas la comida del rancho; +1 809-781-3737 / @rancholacatalina",
      fr: "Pas de cover — vous payez le repas ranch ; +1 809-781-3737 / @rancholacatalina",
    },
    attribution: "POP research · @rancholacatalina · Moa Cabrera flyer",
    researchNotes:
      "Editor flyer — DICIEMBRE 20 | 2:30PM; Moa Cabrera; NO COVER; Rancho La Catalina Restaurant. Same Sun as groundzero-musica-sobre-ruedas + lokuras-pop-caballitos-junior-2026-12-20.",
    updatedAt: "2026-12-17T17:00:00.000Z",
  },
  {
    eventId: "meclao-feliz-navidad-sebastian-crozz-2026-12-24",
    body: "Christmas Eve Feliz Navidad with Sebastian Crozz on the Luis Ginebra 49 rooftop — reserve 829-374-7028 before you treat it as walk-in, and don’t pin Gaby Luna’s Navidad Pal Pueblo the next night or Rancho’s Christmas Day live.",
    localized: {
      es: "Nochebuena Feliz Navidad con Sebastian Crozz en el rooftop de Luis Ginebra 49 — reserva 829-374-7028 antes de tratarlo como walk-in, y no pines Navidad Pal Pueblo con Gaby Luna la noche siguiente ni el live de Navidad del rancho.",
      fr: "Veille de Noël Feliz Navidad avec Sebastian Crozz sur le rooftop Luis Ginebra 49 — réservez 829-374-7028 avant de le traiter en walk-in, et n’épinglez pas Navidad Pal Pueblo avec Gaby Luna le lendemain ni le live de Noël du ranch.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reservations 829-374-7028 · @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar — reservas 829-374-7028 · @meclaorooftop",
      fr: "Cover à confirmer — réservations 829-374-7028 · @meclaorooftop",
    },
    attribution:
      "POP research · @meclaorooftop Feliz Navidad Sebastian Crozz flyer",
    researchNotes:
      "Editor flyer — Feliz Navidad; JUE 24 DIC; SEBASTIAN CROZZ; @MECLAOROFTOP; 829-374-7028; Luis Ginebra No. 49. Christmas primary. photoTags sebastiancrozz. Distinct from meclao-navidad-pal-pueblo-gaby-luna-2026-12-25 and rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25.",
    updatedAt: "2026-12-17T19:00:00.000Z",
  },
  {
    eventId: "meclao-navidad-pal-pueblo-gaby-luna-2026-12-25",
    body: "Christmas Day Navidad Pal Pueblo with Gaby Luna on the same Mecla'o rooftop — reserve 829-374-7028, and don’t mix it with Crozz’s Feliz Navidad Eve set, Rancho’s Christmas Day afternoon, or Frankely B-Day the next night.",
    localized: {
      es: "Navidad Pal Pueblo el 25 con Gaby Luna en el mismo rooftop de Mecla'o — reserva 829-374-7028, y no lo mezcles con Feliz Navidad de Crozz en Nochebuena, el live de Navidad del rancho esa tarde, ni Frankely B-Day la noche siguiente.",
      fr: "Navidad Pal Pueblo le 25 avec Gaby Luna sur le même rooftop Mecla'o — réservez 829-374-7028, et ne le confondez pas avec Feliz Navidad de Crozz la veille, le live de Noël du ranch cet après-midi, ni Frankely B-Day le lendemain.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reservations 829-374-7028 · @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar — reservas 829-374-7028 · @meclaorooftop",
      fr: "Cover à confirmer — réservations 829-374-7028 · @meclaorooftop",
    },
    attribution:
      "POP research · @meclaorooftop Navidad Pal Pueblo Gaby Luna flyer",
    researchNotes:
      "Editor flyer — NAVIDAD Pal Pueblo; VIE 25 DIC; GABY LUNA; @MECLAOROFTOP; 829-374-7028; Luis Ginebra No. 49. Christmas primary. photoTags djgabyluna. Distinct from meclao-feliz-navidad-sebastian-crozz-2026-12-24, rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25, meclao-frankely-bday-black-white-2026-12-26.",
    updatedAt: "2026-12-17T18:30:00.000Z",
  },
  {
    eventId: "sambalu-christmas-eve-cafe-meclao-2026-12-24",
    body: "Centro Nochebuena with a named buffet + wine and Café Meclao Band on Ariza — book the terrace table; don’t confuse it with Mecla’o’s rooftop Feliz Navidad the same Eve.",
    localized: {
      es: "Nochebuena en el centro con buffet + vino y Café Meclao Band en Ariza — reserva la terraza; no la confundas con Feliz Navidad del rooftop de Mecla’o la misma Nochebuena.",
      fr: "Réveillon en centre-ville avec buffet + vin et Café Meclao Band sur Ariza — réservez la terrasse ; ne le confondez pas avec Feliz Navidad du rooftop Mecla’o le même soir.",
    },
    priceFeel: "varies",
    priceNote: "Buffet price TBA — tables @sambalu.rd / +1 809-959-4771",
    priceNoteLocalized: {
      es: "Precio del buffet por confirmar — mesas @sambalu.rd / +1 809-959-4771",
      fr: "Prix du buffet à confirmer — tables @sambalu.rd / +1 809-959-4771",
    },
    attribution: "POP research · @sambalu.rd Christmas Eve Session flyer",
    researchNotes:
      "Editor flyer — SAMBALÚ PRESENTA; Christmas Eve Session; 24 DIC; HORA 8:00PM; CAFÉ MECLAO BAND; BUFFET ESPECIAL + COPA DE VINO. Venue pin José del Carmen Ariza #35 (19.79795, -70.69345). Christmas primary + music + food-drinks. Distinct from meclao-feliz-navidad-sebastian-crozz-2026-12-24 same night.",
    updatedAt: "2026-12-18T16:00:00.000Z",
  },
  {
    eventId: "front-loop-tyson-soul-saturdays",
    seriesKey: "front-loop-cabarete:weekly:6",
    body: "Early Saturday live on Cabarete sand at Front Loop — Tyson Soul from 6 PM with dinner tables; pick this over VOYVOY’s late Saturday Sessions if you want ocean breeze before midnight.",
    localized: {
      es: "Live temprano del sábado en la arena de Cabarete en Front Loop — Tyson Soul desde las 6 PM con mesas de cena; elige esto sobre las Saturday Sessions tardías de VOYVOY si quieres brisa antes de medianoche.",
      fr: "Live tôt le samedi sur le sable de Cabarete au Front Loop — Tyson Soul dès 18 h avec tables de dîner ; choisissez ceci plutôt que les Saturday Sessions tardives de VOYVOY si vous voulez la brise avant minuit.",
    },
    priceFeel: "varies",
    priceNote: "Cover not printed — restaurant spend; +1 849-591-1497 · @frontloopcab",
    priceNoteLocalized: {
      es: "Cover no impreso — gasto de restaurante; +1 849-591-1497 · @frontloopcab",
      fr: "Cover non imprimé — dépense restaurant ; +1 849-591-1497 · @frontloopcab",
    },
    attribution: "POP research · @frontloopcab Saturday live flyer + frontloopcabarete.com",
    ratingCite: "Google 4.5/5 · 400+ reviews",
    researchNotes:
      "Editor flyer — LIVE MUSIC; TYSON SOUL EXPERIENCE; EVERY SATURDAY · 6 PM; Front Loop. Caption: Cabarete Beach; +1 (849) 591-1497; @frontloopcab. New venue pin 19.750301, -70.40957 (Le Reef / Cabarete Beach). Distinct from voyvoy Saturday Sessions and smileys-saturday-live.",
    updatedAt: "2026-12-18T15:00:00.000Z",
  },
  {
    eventId: "meclao-aniversario-9-chris-plasencia-2026-12-19",
    body: "Saturday Aniversario #9 on the Luis Ginebra rooftop with Chris Plasencia — reserve 829-374-7028 for the farewell-year party, and don’t pin La Lola’s BLANCO white party the same night on the Malecón or Frankely’s black-and-white Mecla’o night on 26 Dic.",
    localized: {
      es: "Sábado Aniversario #9 en el rooftop de Luis Ginebra con Chris Plasencia — reserva 829-374-7028 para la fiesta del año de despedida, y no pines BLANCO de La Lola la misma noche en el Malecón ni el Frankely black-and-white de Mecla’o el 26 dic.",
      fr: "Samedi Aniversario #9 sur le rooftop Luis Ginebra avec Chris Plasencia — réservez 829-374-7028 pour la fête de l’année d’adieu, et n’épinglez pas BLANCO de La Lola le même soir sur le Malecón ni le Frankely noir et blanc de Mecla’o le 26 déc.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — reserve 829-374-7028 · @meclaorooftop",
    priceNoteLocalized: {
      es: "Cover por confirmar — reserva 829-374-7028 · @meclaorooftop",
      fr: "Cover à confirmer — réservez 829-374-7028 · @meclaorooftop",
    },
    attribution: "POP research · @meclaorooftop Aniversario #9 Chris Plasencia flyer",
    researchNotes:
      "Editor flyer + IG caption @meclaorooftop — Aniversario Meclao #9; SAB 19 DIC; CHRIS PLASENCIA (@chrisplasencia_); #9aniversario; último año; RESERVACIONES 829-374-7028; LUIS GINEBRA NO. 49. No start/cover on art. Existing venue pin 19.788312,-70.677453. photoTags chrisplasencia_. Distinct from aura-blanco-camilo-taveras-2026-12-19 and meclao-frankely-bday-black-white-2026-12-26.",
    updatedAt: "2026-12-18T18:00:00.000Z",
  },
  {
    eventId: "fortaleza-taller-ramon-francisco-2026-12-20",
    body: "Sunday 4 PM family literary evening at Fortaleza San Felipe — piano, violins, poems on La Puntilla; confirm admission with @museosanfelipe before you treat it as a free drop-in, and don’t confuse it with Natura Market Holiday the same afternoon in Cabarete.",
    localized: {
      es: "Domingo 4 PM noche familiar literaria en Fortaleza San Felipe — piano, violines y poemas en La Puntilla; confirma entrada con @museosanfelipe antes de tratarlo como drop-in gratis, y no lo confundas con Natura Market Holiday esa misma tarde en Cabarete.",
      fr: "Dimanche 16 h soirée familiale littéraire à Fortaleza San Felipe — piano, violons et poèmes à La Puntilla ; confirmez l’entrée avec @museosanfelipe avant de le traiter comme un drop-in gratuit, et ne le confondez pas avec Natura Market Holiday le même après-midi à Cabarete.",
    },
    priceFeel: "varies",
    priceNote: "Admission TBA — @museosanfelipe · Historic Center Puerto Plata",
    priceNoteLocalized: {
      es: "Entrada por confirmar — @museosanfelipe · Historic Center Puerto Plata",
      fr: "Entrée à confirmer — @museosanfelipe · Historic Center Puerto Plata",
    },
    attribution:
      "POP research · Historic Center Puerto Plata / Ramón Francisco Literary Workshop flyer",
    researchNotes:
      "Editor flyer — Historic Center Puerto Plata; Ramón Francisco Literary Workshop; Sunday December 20, 2026 4:00 p.m.; San Felipe Fortress Museum; piano, violins, poems and stories. ageHint family. Existing fortress pin 19.8041466,-70.6958831. Distinct from natura-market-holiday-2026-12-20 and lokuras-pop-caballitos-junior-2026-12-20.",
    updatedAt: "2026-12-18T17:00:00.000Z",
  },
  {
    eventId: "ambar-lounge-necro-2026-12-19",
    body: "Saturday NECRO all-black at Ambar with Corniele and Darvin Estrella — RSVP (809) 781-8677, and don’t confuse it with La Lola’s BLANCO white party the same night on the Malecón or Mecla’o’s Aniversario #9 at No. 49.",
    localized: {
      es: "Sábado NECRO all-black en Ambar con Corniele y Darvin Estrella — RSVP (809) 781-8677, y no lo confundas con BLANCO de La Lola la misma noche en el Malecón ni el Aniversario #9 de Mecla’o en el n.º 49.",
      fr: "Samedi NECRO all-black à Ambar avec Corniele et Darvin Estrella — RSVP (809) 781-8677, et ne le confondez pas avec BLANCO de La Lola le même soir sur le Malecón ni l’Aniversario #9 de Mecla’o au n° 49.",
    },
    priceFeel: "varies",
    priceNote: "Cover TBA — RSVP (809) 781-8677 · @ambarloungepop",
    priceNoteLocalized: {
      es: "Cover por confirmar — RSVP (809) 781-8677 · @ambarloungepop",
      fr: "Cover à confirmer — RSVP (809) 781-8677 · @ambarloungepop",
    },
    attribution: "POP research · @ambarloungepop NECRO flyer + caption",
    researchNotes:
      "Editor flyer + IG caption @ambarloungepop — NECRO; ALL BLACK IS BETTER; SÁB 19; DJ CORNIELE (@corniele_); DARVIN ESTRELLA (@darvinestrella); AV LUIS GINEBRA NO.45; RSVP (809) 781-8677. No start/cover on art. Existing Ambar pin 19.7894021,-70.678834. Distinct from aura-blanco-camilo-taveras-2026-12-19 and meclao-aniversario-9-chris-plasencia-2026-12-19.",
    updatedAt: "2026-12-18T19:00:00.000Z",
  },
  {
    eventId: "vinoteca-nexo-2026-12-26",
    body: "RD$500 típico from 10 PM with NEXO El Xpectáculo at Vinoteca / Hotel Marien Costa Dorada — sax-and-accordion wine-house show, not Toscana’s Grinch club night the same Saturday on Luis Ginebra and not last week’s free Meneo & Agapito bill; WhatsApp +1 849-451-1197 for tables.",
    localized: {
      es: "Típico a RD$500 desde las 10 PM con NEXO El Xpectáculo en Vinoteca / Hotel Marien Costa Dorada — show de saxo y acordeón en vinoteca, no la noche Grinch de Toscana el mismo sábado en Luis Ginebra ni el cartel gratis de Meneo y Agapito la semana anterior; WhatsApp +1 849-451-1197 para mesas.",
      fr: "Típico à RD$500 dès 22 h avec NEXO El Xpectáculo à Vinoteca / Hotel Marien Costa Dorada — show saxo-accordéon wine house, pas la soirée Grinch de Toscana le même samedi sur Luis Ginebra ni le bill gratuit Meneo & Agapito la semaine d’avant ; WhatsApp +1 849-451-1197 pour les tables.",
    },
    priceFeel: "moderate",
    priceNote: "Cover RD$500 p/p — WA +1 849-451-1197 · @vinotecamarienpp",
    priceNoteLocalized: {
      es: "Cover RD$500 p/p — WA +1 849-451-1197 · @vinotecamarienpp",
      fr: "Cover RD$500 p/p — WA +1 849-451-1197 · @vinotecamarienpp",
    },
    attribution: "POP research · @vinotecamarienpp NEXO El Xpectáculo flyer",
    researchNotes:
      "Editor flyer + IG caption @vinotecamarienpp — Sáb 26 Dic 2026 from 10 PM; Cover RD$500 p/p; NEXO El Xpectáculo (merengue típico, IG @nexomuzic); Reserva 849-451-1197. Existing Vinoteca pin 19.7768222,-70.6597699 confirmed vs Maps ~19.7768,-70.65973. photoTags nexomuzic. Distinct from vinoteca-meneo-agapito-2026-12-19 and toscana-nightclub-grinch-soky-luna-2026-12-26. Not Christmas-branded — concert primary.",
    updatedAt: "2026-12-20T12:00:00.000Z",
  },
  {
    eventId: "five-star-liquor-mambo-monarka-2026-12-20",
    body: "Sunday live mix with DJ Mambo and DJ Monarka at Five Star Liquor Store in Cruce de Veragua — bottle special 2 Old Parr RD$4,999, cover and start not printed; inland Veragua night, not Chameleon’s Soky bill the same Sunday in Sosúa and not nearby Punto Frío. Reservations 849-201-4422.",
    localized: {
      es: "Live mix de domingo con DJ Mambo y DJ Monarka en Five Star Liquor Store, Cruce de Veragua — especial 2 Old Parr RD$4,999, cover y hora no impresos; noche tierra adentro en Veragua, no el cartel de Soky en Chameleon el mismo domingo en Sosúa ni el Punto Frío cercano. Reservas 849-201-4422.",
      fr: "Live mix du dimanche avec DJ Mambo et DJ Monarka au Five Star Liquor Store, Cruce de Veragua — spécial 2 Old Parr RD$4,999, cover et heure non imprimés ; soirée à l’intérieur à Veragua, pas le bill Soky de Chameleon le même dimanche à Sosúa ni le Punto Frío voisin. Réservations 849-201-4422.",
    },
    priceFeel: "moderate",
    priceNote: "Cover not printed · 2 Old Parr RD$4,999 · RSVP 849-201-4422",
    priceNoteLocalized: {
      es: "Cover no impreso · 2 Old Parr RD$4,999 · RSVP 849-201-4422",
      fr: "Cover non imprimé · 2 Old Parr RD$4,999 · RSVP 849-201-4422",
    },
    attribution: "POP research · @fivestarliquorstore Domingo DJ Mambo / DJ Monarka flyer",
    researchNotes:
      "Editor flyer — FIVE STAR LIQUOR STORE PRESENTA; DOMINGO; LIVE MIX DJ MAMBO · DJ MONARKA; HOSTED BY CRIS GLOW; ESPECIAL DE BEBIDAS 2 OLD PARR X RD$4,999; RESERVAS 849-201-4422 @JHONBURGOS_02B @FIVESTARLIQUORSTORE; VERAGUA GASP. HDEZ. IG post https://www.instagram.com/p/DhA2ED3SaWj/ caption Domingo 20. Places pin 19.669352,-70.3687 reverse-geocodes to Cabarete–Gaspar Hernández, Veragua; distinct from Punto Frío 19.66984,-70.36949. photoTags dj_monarka (catalog handle; flyer prints venue + jhonburgos_02b, not DJ @). Mambo handle not confirmed. Same Sunday as chameleon-navidad-muy-r-soky-2026-12-20.",
    updatedAt: "2026-12-20T14:00:00.000Z",
  },
];
