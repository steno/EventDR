import type { Event } from "./types";
import { SEED_VENUES, matchVenueSlug } from "./venues-seed";

/** Event-specific phones when the venue is missing or differs from the host. */
const EVENT_PHONE_BY_ID: Record<string, string> = {
  "la-chabola-wednesday-open-mic": "+18095435860",
  "groundzero-domingos-pal-pueblo": "+18494651313",
  "groundzero-viernes-locos": "+18494651313",
  "groundzero-sabados-latinos": "+18494651313",
  "groundzero-jueves-de-frias": "+18494651313",
  "groundzero-golden-night-2026-09-25": "+18293463636",
  "groundzero-tivigunz-2026-10-04": "+18299649790",
  "groundzero-party-rojo-2026-08-01": "+18494651313",
  "groundzero-halloween-2026-10-30": "+18494651313",
  "blue-ice-saturday-gogo": "+18297977856",
  "blue-ice-halloween-chimbala-2026-10-31": "+18297977856",
  "el-parq-latin-friday": "+18498549692",
  "rumble-in-paradise-12": "+18298172884",
  "rumble-in-paradise-13": "+18298172884",
  "el-cocotazo-cafe-beach-dining": "+18096576116",
  "love-does-cocktails-solidarity-2026-09-04": "+18095713826",
  "sancocho-sabados-pingui": "+18096682051",
  "el-colibri-karaoke-battle-2026": "+18099709433",
  "el-colibri-atrevete-saturdays": "+18099709433",
  "el-colibri-halloween-masquerade-2026-10-31": "+18099709433",
  "playa-riviera-halloween-show-2026-10-31": "+18297488999",
  "bollywood-bliss-junta-neveritas-halloween-2026-10-31": "+18094849257",
  "la-lola-rose-mateo-2026-11-08": "+18495175705",
  "luxury-club-halloween-night-2026-10-31": "+18498857986",
  "festival-presidente-2026-10-03": "+18092270103",
  "casa-coco-summer-acoustics-ed-mahon-2026-10-03": "+18494435678",
  "ocean-winds-karaoke-nights": "+18495915588",
  "zona-acapella-club-closed": "+18297260344",
  "puerto-plata-golf-classic-2026": "+18093204262",
  "sosua-10k-road-race-2026": "+18095712100",
  "cac-games-surf-playa-encuentro-2026": "+18298934214",
  "puerto-plata-beach-soccer-2026": "+18095866125",
  // LIVE CABARETE EVENTS S.R.L. — cabaretejazz.com terms
  "cabarete-jazz-festival-2026": "+18096899136",
  // Ayuntamiento de Puerto Plata (public festivals / malecón)
  "feria-artesanal-verano-2026": "+18095862526",
  "puerto-plata-carnaval-2026": "+18095862526",

  "master-of-the-ocean-2026": "+18098564798",
  "terraza-ocean-world-evenings": "+18092911000",
  "ocean-world-terrace-singing-talent-2026-09-16": "+18092912400",
  "ocean-world-terrace-deury-luciano-2026-10-16": "+18092912400",
  "ocean-world-terrace-old-school-2026-10-17": "+18092912400",
  "ocean-world-terrace-luces-navidenas-2026-11-01": "+18092912400",

  "iberostar-costa-dorada-day-pass": "+18093201000",
  "gran-ventana-day-pass": "+18093202111",
  "cofresi-palm-day-pass": "+18099707777",
  "atlantico-fc-vs-delfines-2026-08-22": "+18496323133",
  "dewry-luciano-zona-acapella-2026-08-23": "+18297260344",
  "el-cuarteto-del-swing-zona-acapella-2026-09-13": "+18297260344",
  "los-caballitos-zona-acapella-2026-09-20": "+18297260344",
  "ernesto-betances-rancho-catalina-2026-09-13": "+18097813737",
  "duo-maryem-rancho-catalina-2026-09-20": "+18097813737",
  "cabarete-run-festival-5k-2026-11-08": "+18492814137",
  "sosua-neon-partyrun-2026-10-24": "+18495057778",
  "sosua-neon-party-dj-marlon-2026-10-24": "+18495057778",
  "hard-rock-casa-mickey-2026-09-26": "+18495057778",
  "hard-rock-karaoke-wednesday": "+18495057778",
  "hard-rock-rising-segunda-ronda-2026-09-16": "+18495057778",
  "hard-rock-rising-final-local-2026-09-23": "+18495057778",
  "iss-pta-parents-night-out-2026-09-17": "+18495057778",
  "hard-rock-catrinas-halloween-2026-10-31": "+18495057778",
  "hard-rock-baseball-game-day-2026-10-11": "+18495057778",
  "hard-rock-the-king-mj-2026-09-19": "+18495057778",
  "iss-international-day-2026-10-17": "+18095713271",
  "coconuts-halloween-costume-contest-2026-10-31": "+18095710223",
  "ojo-equinoccio-neon-party-2026-09-25": "+18297458811",
  "ojo-rojo-halloween-2026-10-31": "+18297458811",
  "natura-market-moto-2026-09-19": "+18492147010",
  "natura-market-2026-10-04": "+18492147010",
  "natura-market-2026-11-01": "+18492147010",
  "disco-club-domingo-de-calle": "+18295639469",
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-01": "+18492147010",
  "natura-sunbar-sunset-sounds-hyper-2026-10-08": "+18492147010",
  "natura-cabana-jazz-ensemble-2026-10-03": "+18492147010",
  "natura-cabana-halloween-2026-10-31": "+18492147010",
  "latinwok-ramen-party-2026-09-17": "+18092612020",
  "tasty-food-park-karaoke-wednesday": "+18092042939",
  "tasty-food-park-show-de-magia-2026-09-13": "+18092042939",
  "pop-cinemas-week-2026-08-20": "+18093201400",
  "pop-cinemas-week-2026-09-11": "+18093201400",
  "pop-cinemas-week-2026-09-17": "+18093201400",
  "pop-cinemas-week-2026-10-08": "+18093201400",
  "pop-cinemas-week-2026-10-15": "+18093201400",
  "el-cuarteto-terrible-zona-acapella-2026-09-27": "+18297260344",
  "natura-sunbar-special-sunset-sounds-2026-09-24": "+18492147010",
  "kaovanny-natura-cabana-2026-09-26": "+18492147010",
  "kaovanny-agua-natura-cabana-2026-11-28": "+18492147010",
  "kaovanny-hard-rock-2026-11-20": "+18495057778",
  "elias-serulle-villa-taina-2026-10-24": "+18095710722",
  "vibes-night-live-voramar-2026-10-02": "+18095713910",
  "dj-ronald-voramar-2026-10-23": "+18095713910",
  "kaovanny-agua-el-carey-2026-10-02": "+18494404199",
  "chiche-almonte-zona-acapella-2026-10-04": "+18297260344",
  "chiche-almonte-vinoteca-2026-10-17": "+18494511197",
  "aura-cinema-abigail-2026-10-06": "+18297870140",
  "mkni-after-party-villa-taina-2026-10-24": "+18095710722",
  "camara-almuerzo-codigo-penal-2026-10-22": "+18095862390",
  "teleferico-inicio-obras-2026-10-03": "+18099700501",
  "aldo-sax-casa-caribe-2026-09-24": "+18099594087",
  "sovereign-sister-summit-2026-11-04": "+18097105824",
  "serenade-dominican-night-villa-taina-weekly": "+18095710722",
  "serenade-mongolian-night-villa-taina-weekly": "+18095710722",
  "serenade-bbq-night-villa-taina-weekly": "+18095710722",
  "petit-francois-friday-karaoke": "+18294922910",
  // Pablito Guzmán / Cabarete Classic organizer line (long-published)
  "cabarete-classic-2026": "+18098766003",
  "disco-club-on-fire-night-2026-10-01": "+18295639469",
  "disco-club-viernes-salsero-2026-10-09": "+18295639469",
  "disco-club-halloween-2026-10-30": "+18295639469",
  "disco-club-halloween-weekend-2026-10-31": "+18295639469",
  "aruma-flotando-party-2026-11-08": "+18294053888",
  "aruma-jueves-karaoke": "+18294053888",
  "geek-fest-pasarela-cosplay-navidad-2026-12-13": "+18097080960",
  "voramar-bbq-night-jac-2026-11-06": "+18295126695",
  "masters-surf-reunion-opening-natura-2026-11-06": "+18492147010",
  "groundzero-viral-sosua-birthday-2026-11-01": "+18298045200",
  "disco-club-la-mas-doll-2026-10-02": "+18295667071",
  "meclao-sammy-bday-jhon-parra-2026-10-01": "+18293747028",
  "meclao-reggaeton-dj-yosma-2026-10-09": "+18296747028",
  "meclao-tulum-after-dark-sebastian-crozz-2026-10-10": "+18099747098",
  "meclao-old-school-tropical-dj-choco-2026-10-16": "+18293747028",
  "ambar-lounge-perreo-negro-2026-10-10": "+18097818677",
  "amarea-one-last-escape-2026-11-07": "+18099803789",
  "amarea-beach-brunch-aura-2026-11-08": "+18099803789",
  "amarea-rooftop-closing-aura-2026-11-08": "+18099803789",
  "sarah-graciano-rancho-catalina-2026-10-04": "+18097813737",
  "rancho-catalina-halloween-trick-or-treat-2026-10-23": "+18097813737",
  "parada-choco-banditalia-2026-10-06": "+18098042510",
  "parada-choco-banditalia-2026-11-10": "+18098042510",
  "meclao-tinder-party-2026-11-07": "+18293747028",
  "meclao-reggaeton-rooftop-mr-alfredo-2026-11-13": "+18293747028",
  "chameleon-perreo-poca-luz-h23-deeway-2026-11-13": "+18299942304",
  "pregame-roof-rooftop-pong-2026-11-08": "+18097818677",
  "art-of-scent-petit-francois-2026-11-22": "+18294922910",
  "rumble-in-paradise-14-2027-02-12": "+18298172884",
  "el-colibri-fiesta-latina-fridays": "+18099709433",
  "voyvoy-social-friday-flow-dance-weekly": "+18095710805",
  "groundzero-bulin47-2026-11-06": "+18494651313",
  "isabela-food-fest-bulin-47-2026-12-20": "+18293366802",
  "isabela-food-fest-dj-melcocha-2026-12-20": "+18293366802",
  "isabela-food-fest-ronny-manuel-2026-12-20": "+18293366802",
  "isabela-food-fest-2026-12-18": "+18293366802",
  "isabela-food-fest-la-perversa-2026-12-18": "+18293366802",
  "isabela-food-fest-dj-coca-2026-12-18": "+18293366802",
  "isabela-food-fest-dj-dobstim-2026-12-19": "+18293366802",
  "isabela-food-fest-dj-pau-morales-2026-12-20": "+18293366802",
  "voyvoy-friday-vibes-allison-sade-2026-12-18": "+18095710805",
  "isabela-food-fest-simpaticos-tipicos-2026-12-19": "+18293366802",
  "isabela-food-fest-kiry-curu-2026-12-19": "+18293366802",
  "aura-cigar-night-2026-12-12": "+18297870140",
  "aura-younjosh-marley-nye-2026-12-31": "+18297870140",
  "steven-cafe-tj-johnson-2026-12-24": "+18495261849",
  "ambar-lounge-bandoleras-2026-11-13": "+18097818677",
  "ambar-lounge-carlos-rivera-2026-11-14": "+18097818677",
  "ambar-lounge-reggaeton-la-residencia-2026-12-03": "+18097818677",
  "ambar-lounge-reggaeton-la-residencia-2026-12-10": "+18097818677",
  "ambar-lounge-reggaeton-la-residencia-2026-12-17": "+18097818677",
  "ambar-lounge-reggaeton-la-residencia-2026-12-25": "+18097818677",
  "twenty-disco-adrian-tineo-darwin-estrella-2026-11-14": "+18495077676",
  "twenty-disco-money-heist-2026-11-21": "+18495077676",
  "disco-club-gogo-dancers-2026-11-19": "+18295639469",
  "chiche-almonte-vinoteca-2026-11-28": "+18494511197",
  "montellano-gran-dia-de-campo-2026-11-21": "+18297292835",
  "docean-bar-la-insuperable-2026-12-25": "+18098402860",
  "docean-bar-el-prodigio-2026-12-26": "+18098402860",
  "santa-fe-nye-2026-12-31": "+18293451097",
  "aura-girls-in-glow-up-2026-12-05": "+18496309540",
  "natura-sunbar-sunset-sounds-aldenkings-2026-11-19": "+18492147010",
  "chill-grill-paul-naar-2026-11-18": "+18296798389",
  "chill-grill-irka-santos-2026-12-09": "+18296798389",
  "aura-alice-wonderland-2026-11-14": "+18297870140",
  "casa-arte-sosua-morphy-legado-2026-11-14": "+18095712442",
  "casa-arte-sosua-dos-corazones-2026-12-15": "+18095712442",
  "ayluin-castro-rancho-catalina-2026-12-13": "+18097813737",
  "bazar-navideno-dream-project-cabarete-2026-12-20": "+18494967073",
  "hard-rock-anne-live-2026-11-14": "+18495057778",
  "aura-galactic-nights-christoo-2026-11-28": "+18297870140",
  "hard-rock-allison-sade-2026-11-27": "+18495057778",
  "ivano-rancho-catalina-2026-12-06": "+18097813737",
  "beach-club-allison-sade-2026-12-03": "+18494728330",
  "beach-club-big-d-2026-12-10": "+18494728330",
  "ocean-world-terrace-rubio-manon-2026-12-04": "+18295219736",
  "ocean-world-terrace-graduation-bash-2026-11-20": "+18295219736",
  "ocean-world-terrace-graduation-bash-day-2026-12-04": "+18295219736",
  "ambar-lounge-sebastian-crozz-2026-11-28": "+18097818677",
  "camara-nueva-cedula-samir-chami-2026-12-02": "+18095862390",
  "esd-christmas-kids-flea-market-2026-12-05": "+18494515893",
  "bellas-artes-muestra-didactica-navidad-2026-12-10": "+18098017825",
  "kite-street-son-de-keka-navidad-2026-12-12": "+18097698732",
  "aura-blanco-camilo-taveras-2026-12-19": "+18492631109",
  "green-one-xmas-pajama-brunch-2026-12-19": "+18295218298",
  "natura-market-holiday-2026-12-20": "+18492147010",
  "chameleon-mananitas-kreizy-k-2026-12-05": "+18299942304",
  "groundzero-omega-2026-12-18": "+18494651313",
  "voyvoy-sunday-open-mic": "+18095710805",
  "voyvoy-trivia-thursday": "+18095710805",
  "hard-rock-mj-tribute-dance-2026-12-11": "+18495057778",
  "hard-rock-destino-montaner-2026-12-19": "+18495057778",
  "rancho-catalina-tarde-santa-2026-12-12": "+18097813737",
  "pedro-santana-sus-dias-contados-2026-11-24": "+18095866240",
  "el-patio-de-frida-friday-karaoke": "+18494595052",
  "camara-taller-educacion-financiera-2026-10-27": "+18095862390",
  "camara-taller-marketing-digital-2026-11-05": "+18095862390",
  "camara-taller-servicio-cliente-2026-11-12": "+18095862390",
  "camara-taller-asociatividad-2026-11-19": "+18095862390",
  "camara-taller-negocios-sostenibles-2026-12-03": "+18095862390",
  "la-chabola-friday-karaoke": "+18095435860",
  "la-chabola-tuesday-jam": "+18095435860",
  "ojo-spooktacular-fun-2026-10-31": "+18297458811",
  "luxury-club-exotic-friday": "+18298484259",
  "bar-39-jungle-juice-halloween-2026-10-30": "+18298172884",
  "somnia-06-after-dark-hard-rock-2026-11-06": "+18495057778",
  "gypsy-bowls-last-bowl-call-2026-10-03": "+18299454543",
  "iss-wizard-of-oz-2026-12-17": "+18095713271",
  "twenty-disco-kiry-curu-2026-10-16": "+18297160160",
  "ivan-garcia-eulogio-badia-2026-10-24": "+18092617393",
  "ivan-garcia-cafe-opera-codigo-clown-2026-10-31": "+18092617393",
  "ivan-garcia-tierra-de-paso-2026-10-15": "+18092617393",
  "fenate-2026-sala-ivan-garcia": "+18092617393",
  "ann-soul-aura-cabarete-2026-10-15": "+18297870140",
  "voyvoy-saturday-session-2026-10-17": "+18095710805",
  "ambar-lounge-bandoleras-2026-10-16": "+18097818677",
  "ambar-lounge-bandoleras-2026-10-23": "+18097818677",
  "ambar-lounge-bandoleras-2026-10-30": "+18097818677",
  "ambar-lounge-house-of-fear-2026-10-31": "+18097818677",
  "disco-club-gogo-dancers-2026-10-29": "+18295639469",
  "justin-santos-rancho-catalina-2026-10-25": "+18097813737",
  "alejandro-pena-rancho-catalina-2026-11-01": "+18097813737",
  "proyecto-x-el-calabozo-2026-10-31": "+18096147745",
  "ambar-lounge-too-noise-2026-10-17": "+18097818677",
  "cafe-meclao-rancho-catalina-2026-10-18": "+18097813737",
  "cabarete-run-festival-after-run-2026-11-08": "+18097696199",
  "aura-after-dark-carlos-rivera-2026-10-10": "+18297870140",
  "petit-francois-halloween-2026-10-30": "+18294922910",
  "petit-francois-canadian-thanksgiving-2026-10-12": "+18294922910",
  "twenty-disco-luis-brown-2026-10-30": "+18295667071",
  "twenty-disco-party-mask-black-white-2026-10-17": "+18495077676",
  "hard-rock-banditalia-2026-10-17": "+18495057778",
  "hard-rock-deeway-live-mix-2026-10-23": "+18495057778",
  "el-liquito-deeway-2026-11-15": "+18292689174",
  "waterworks-sosua-daily": "+18498657494",
  "parada-el-choco-big-d-aperitivo-2026-10-27": "+18098042510",
  "aura-cinema-nadie-duerme-bosque-2026-10-13": "+18297870140",
  "village-festival-fundraiser-villa-cocomar-2026-10-18": "+18498466026",
  "natura-sunbar-sunset-sounds-aldenkings-2026-10-15": "+18492147010",
  "chill-grill-halloween-night-2026-10-31": "+18296798389",
  "pink-garden-galerias-padel-2026-10-17": "+18296262410",
  "galerias-padel-oceano-limpio-2026-11-28": "+18095437538",
  "la-quinta-rosa-taller-decoracion-mobiliario-2026-11-28": "+18492502925",
  "luxury-club-lunes-de-body": "+18498857986",
  "luxury-club-smoked-tuesday": "+18298484259",
  "luxury-club-jueves-de-piranas": "+18298857986",
  "luxury-club-glam-saturday": "+18498857986",
  "luxury-club-millionaire-sunday": "+18498857986",
};

export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return digits.slice(1);
  }
  return digits;
}

export function formatPhoneTel(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return `+${digits}`;
}

/** Normalize ingest/submit phone strings to E.164 when possible. */
export function normalizeEventPhone(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  if (digits.length >= 10 && digits.length <= 15) return `+${digits}`;
  return undefined;
}

function venuePhoneForSlug(slug?: string): string | undefined {
  if (!slug) return undefined;
  return SEED_VENUES.find((v) => v.slug === slug)?.phone;
}

export function resolveEventPhone(event: Event): string | undefined {
  const explicit = normalizeEventPhone(event.phone);
  if (explicit) return explicit;

  const byId = EVENT_PHONE_BY_ID[event.id];
  if (byId) return byId;

  const slug =
    event.venueSlug ?? matchVenueSlug(event.venue) ?? matchVenueSlug(event.location);
  return venuePhoneForSlug(slug);
}

export function attachEventPhones(events: Event[]): Event[] {
  return events.map((event) => {
    const phone = resolveEventPhone(event);
    return phone ? { ...event, phone } : event;
  });
}
