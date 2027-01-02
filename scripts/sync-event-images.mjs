import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = join(root, "popevent-images");
const destDir = join(root, "public", "events");
const venuesDir = join(root, "public", "venues");
const forceSync =
  process.env.FORCE_IMAGE_SYNC === "1" ||
  process.env.FORCE_VENUE_IMAGE_REFRESH === "1";

/**
 * popevent-images filename → event id.
 * Prefer `{eventId}.jpg` files produced by fetch-venue-images.mjs when present.
 *
 * One unique place shot per venue (`public/venues/`) and one action shot per
 * event (`public/events/`). Do not stamp the same file onto both unless it is
 * explicitly listed in SAME_VENUE_COPIES. Existing dest files are kept —
 * set FORCE_IMAGE_SYNC=1 to overwrite.
 */
const FILE_TO_EVENT_ID = {
  // --- Fetched / venue-accurate ({eventId}.jpg) ---

  "anfiteatro-la-puntilla-mitur-concert.jpg": "anfiteatro-la-puntilla-mitur-concert",

  "voyvoy-saturday-session-band.jpg": "voyvoy-saturday-session-band",
  "drifter-sunset-into-the-night.jpg": "drifter-sunset-into-the-night",
  "drifter-sunset-into-the-night-v2.jpg": "drifter-sunset-into-the-night-v2",
  "aura-after-dark-carlos-rivera-2026-10-10.jpg":
    "aura-after-dark-carlos-rivera-2026-10-10",
  "ivan-garcia-tierra-de-paso-2026-10-15.jpg":
    "ivan-garcia-tierra-de-paso-2026-10-15",
  "voyvoy-monday-night-terrace.jpg": "voyvoy-monday-live-music",
  "voyvoy-karaoke-monday.jpg": "voyvoy-karaoke-monday",
  "voyvoy-karaoke-monday-v2.jpg": "voyvoy-monday-live-music",
  "sosua-jewish-museum-hours.jpg": "sosua-jewish-museum-hours",
  "sosua-diving-adventures-daily.jpg": "sosua-diving-adventures-daily",

  "smileys-saturday-live.jpg": "smileys-saturday-live",
  "finish-line-live-band.jpg": "finish-line-live-band",
  "liquid-blue-sunrise-yoga.jpg": "liquid-blue-sunrise-yoga",
  "cabarete-boxing-club-kids-class.jpg": "cabarete-boxing-club-kids-class",
  "cabarete-boxing-club-open-sparring-friday.jpg":
    "cabarete-boxing-club-open-sparring-friday",
  "cabarete-boxing-club-movie-night-2026-10-16.jpg":
    "cabarete-boxing-club-movie-night-2026-10-16",
  "cabarete-boxing-club-movie-night-2026-10-22.jpg":
    "cabarete-boxing-club-movie-night-2026-10-22",
  "cabarete-boxing-club-movie-night-2026-10-29.jpg":
    "cabarete-boxing-club-movie-night-2026-10-29",
  "cabarete-boxing-club-movie-night-2026-11-05.jpg":
    "cabarete-boxing-club-movie-night-2026-11-05",
  "natura-cabana-jazz-ensemble-2026-11-07.jpg":
    "natura-cabana-jazz-ensemble-2026-11-07",
  "anahid-van-natura-cabana-2026-11-14.jpg":
    "anahid-van-natura-cabana-2026-11-14",
  "frusty-balusti-natura-cabana-2026-11-21.jpg":
    "frusty-balusti-natura-cabana-2026-11-21",
  "novus-flow-dance-noche-latina-weekly.jpg":
    "novus-flow-dance-noche-latina-weekly",
  "novus-flow-dance-noche-latina-weekly-v2.jpg":
    "novus-flow-dance-noche-latina-weekly",
  "natura-sunbar-sunset-sounds-ivan-ramirez-2026-11-05.jpg":
    "natura-sunbar-sunset-sounds-ivan-ramirez-2026-11-05",
  "natura-sunbar-sunset-sounds-aldenkings-2026-11-19.jpg":
    "natura-sunbar-sunset-sounds-aldenkings-2026-11-19",
  "chill-grill-paul-naar-2026-11-18.jpg": "chill-grill-paul-naar-2026-11-18",
  "christmas-popup-market-calle-sombrillas-2026-12-20.jpg":
    "christmas-popup-market-calle-sombrillas-2026-12-20",
  "christmas-popup-market-calle-sombrillas-2026-12-20-v2.jpg":
    "christmas-popup-market-calle-sombrillas-2026-12-20",
  "christmas-popup-market-calle-sombrillas-2026-12-20-v3.jpg":
    "christmas-popup-market-calle-sombrillas-2026-12-20",
  "parada-el-choco-los-frescos-aperitivo-2026-11-03.jpg":
    "parada-el-choco-los-frescos-aperitivo-2026-11-03",
  "parada-el-choco-los-frescos-aperitivo-2026-11-03-v2.jpg":
    "parada-el-choco-los-frescos-aperitivo-2026-11-03",
  "vinoteca-banda-sin-limite-2026-11-14.jpg":
    "vinoteca-banda-sin-limite-2026-11-14",
  "novus-beach-restaurant-cabarete.jpg": "novus-beach-restaurant-cabarete",
  "novus-beach-restaurant-cabarete-v2.jpg": "novus-beach-restaurant-cabarete",
  "cafe-langos-puerto-plata.jpg": "cafe-langos-puerto-plata",
  "el-rincon-del-cafe-sombrillas-v3.jpg": "el-rincon-del-cafe-sombrillas",
  "el-rincon-del-cafe-separacion-v2.jpg": "el-rincon-del-cafe-separacion",
  "leos-banana-bar-sosua.jpg": "leos-banana-bar-sosua",
  "disco-club-gogo-dancers-2026-10-22.jpg": "disco-club-gogo-dancers-2026-10-22",
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-22.jpg":
    "natura-sunbar-sunset-sounds-em-zayd-2026-10-22",
  "twenty-disco-friday-dj-soky-2026-10-23.jpg":
    "twenty-disco-friday-dj-soky-2026-10-23",
  "justin-santos-rancho-catalina-2026-10-25.jpg":
    "justin-santos-rancho-catalina-2026-10-25",
  "proyecto-x-el-calabozo-2026-10-31.jpg":
    "proyecto-x-el-calabozo-2026-10-31",
  "dj-monarka-halloween-noche-striper-2026-10-31.jpg":
    "dj-monarka-halloween-noche-striper-2026-10-31",
  "puente-la-guinea-daily-v2.jpg": "puente-la-guinea-daily",
  "puente-la-guinea-historic-v2.jpg": "puente-la-guinea-historic",
  "cabarete-stand-up-vol-3-2026-11-21.jpg":
    "cabarete-stand-up-vol-3-2026-11-21",
  "cabarete-stand-up-vol-3-2026-11-21-v2.jpg":
    "cabarete-stand-up-vol-3-2026-11-21",
  "cabarete-stand-up-vol-3-2026-11-21-blue.jpg":
    "cabarete-stand-up-vol-3-2026-11-21",
  "la-lola-wicked-night-2026-10-31-v2.jpg":
    "la-lola-wicked-night-2026-10-31",
  "alejandro-pena-rancho-catalina-2026-11-01.jpg":
    "alejandro-pena-rancho-catalina-2026-11-01",
  "playa-riviera-halloween-show-2026-10-31.jpg":
    "playa-riviera-halloween-show-2026-10-31",
  "el-colibri-halloween-masquerade-2026-10-31.jpg":
    "el-colibri-halloween-masquerade-2026-10-31",
  "bollywood-bliss-junta-neveritas-halloween-2026-10-31.jpg":
    "bollywood-bliss-junta-neveritas-halloween-2026-10-31",
  "la-lola-rose-mateo-2026-11-08.jpg": "la-lola-rose-mateo-2026-11-08",
  "la-lola-weekend-vibes-2026-11-06.jpg": "la-lola-weekend-vibes-2026-11-06",
  "luxury-club-halloween-night-2026-10-31.jpg":
    "luxury-club-halloween-night-2026-10-31",
  "twenty-disco-angel-demons-2026-10-24.jpg":
    "twenty-disco-angel-demons-2026-10-24",
  "twenty-disco-angel-demons-2026-10-24-v2.jpg":
    "twenty-disco-angel-demons-2026-10-24",
  "chameleon-haunted-monarka-2026-10-25.jpg":
    "chameleon-haunted-monarka-2026-10-25",
  "victrola-nba-2026-10-23.jpg": "victrola-nba-2026-10-23",
  "victrola-lidom-2026-10-24.jpg": "victrola-lidom-2026-10-24",
  "victrola-sports-sunday-2026-10-25.jpg":
    "victrola-sports-sunday-2026-10-25",
  "aura-allison-sade-live-2026-10-22.jpg": "allison-sade-aura-2026-10-22",
  "parada-el-choco-big-d-aperitivo-2026-10-27.jpg":
    "parada-el-choco-big-d-aperitivo-2026-10-27",
  "hard-rock-deeway-live-mix-2026-10-23.jpg":
    "hard-rock-deeway-live-mix-2026-10-23",
  "tiki-bar-henry-jimenez-2026-10-23.jpg": "tiki-bar-henry-jimenez-2026-10-23",
  "francesca-tiki-bar-cabarete-2026-11-06.jpg":
    "francesca-tiki-bar-cabarete-2026-11-06",
  "francesca-tiki-bar-cabarete-2026-11-06-v2.jpg":
    "francesca-tiki-bar-cabarete-2026-11-06",
  "premios-ola-dorada-2026-12-05.jpg": "premios-ola-dorada-2026-12-05",
  "lokuras-pop-percusion-latina-2026-10-25.jpg":
    "lokuras-pop-percusion-latina-2026-10-25",
  "mirando-pa-otro-lao-8-puerto-plata-2026-11-17-v2.jpg":
    "mirando-pa-otro-lao-8-puerto-plata-2026-11-17",
  "mirando-pa-otro-lao-8-parque-central-2026-11-22.jpg":
    "mirando-pa-otro-lao-8-puerto-plata-2026-11-17",
  "mirando-pa-otro-lao-8-programacion-2026-11-22.jpg":
    "mirando-pa-otro-lao-8-puerto-plata-2026-11-17",
  "mirando-pa-otro-lao-8-parque-central-2026-12-03.jpg":
    "mirando-pa-otro-lao-8-puerto-plata-2026-11-17",
  "vinoteca-caballitos-halloween-2026-10-31.jpg":
    "vinoteca-caballitos-halloween-2026-10-31",
  "bachata-colmado-cabarete-2026-11-01.jpg":
    "bachata-colmado-cabarete-2026-11-01",
  "disco-club-viernes-tropical-2026-10-23.jpg":
    "disco-club-viernes-tropical-2026-10-23",
  "grand-prix-caballitos-2026-10-23.jpg":
    "grand-prix-caballitos-2026-10-23",
  "copa-gencloben-final-2026-10-24.jpg": "copa-gencloben-final-2026-10-24",
  "ivan-garcia-salvador-perez-2026-11-21.jpg":
    "ivan-garcia-salvador-perez-2026-11-21",
  "ivan-garcia-16-aniversario-2026-11-28.jpg":
    "ivan-garcia-16-aniversario-2026-11-28",
  "ivan-garcia-rosa-nina-2026-12-05.jpg":
    "ivan-garcia-rosa-nina-2026-12-05",
  "todos-somos-luperon-montecristi-2026-11-14.jpg":
    "todos-somos-luperon-montecristi-2026-11-14",
  "petit-francois-sunday-brunch.jpg": "petit-francois-sunday-brunch",
  "cremo-karaoke-tuesday.jpg": "cremo-karaoke-tuesday",
  "cremo-karaoke-tuesday-v2.jpg": "cremo-karaoke-tuesday",
  "cremo-karaoke-tuesday-v3.jpg": "cremo-karaoke-tuesday",
  "cremo-salsa-friday.jpg": "cremo-salsa-friday",
  "docean-bar-halloween-poeta-callejero-2026-10-31.jpg":
    "docean-bar-halloween-poeta-callejero-2026-10-31",
  "isabela-food-fest-2026-12-18.jpg": "isabela-food-fest-2026-12-18",
  "isabela-food-fest-bulin-47-2026-12-20.jpg":
    "isabela-food-fest-bulin-47-2026-12-20",
  "isabela-food-fest-dj-melcocha-2026-12-20.jpg":
    "isabela-food-fest-dj-melcocha-2026-12-20",
  "isabela-food-fest-simpaticos-tipicos-2026-12-19.jpg":
    "isabela-food-fest-simpaticos-tipicos-2026-12-19",
  "isabela-food-fest-kiry-curu-2026-12-19.jpg":
    "isabela-food-fest-kiry-curu-2026-12-19",
  "el-patio-de-frida-friday-karaoke.jpg": "el-patio-de-frida-friday-karaoke",
  "el-patio-de-frida-friday-karaoke-v2.jpg": "el-patio-de-frida-friday-karaoke",
  "el-patio-de-frida-mural.jpg": "el-patio-de-frida",
  "the-last-drink-domingo-de-pasarela.jpg":
    "the-last-drink-domingo-de-pasarela",
  "camara-taller-educacion-financiera-2026-10-27.jpg":
    "camara-taller-educacion-financiera-2026-10-27",
  "camara-taller-marketing-digital-2026-11-05.jpg":
    "camara-taller-marketing-digital-2026-11-05",
  "camara-taller-servicio-cliente-2026-11-12.jpg":
    "camara-taller-servicio-cliente-2026-11-12",
  "camara-taller-asociatividad-2026-11-19.jpg":
    "camara-taller-asociatividad-2026-11-19",
  "camara-taller-negocios-sostenibles-2026-12-03.jpg":
    "camara-taller-negocios-sostenibles-2026-12-03",
  "disco-club-domingo-de-desacato.jpg": "disco-club-domingo-de-calle",
  "la-chabola-friday-karaoke.jpg": "la-chabola-friday-karaoke",
  "la-chabola-tuesday-jam.jpg": "la-chabola-tuesday-jam",
  "spotland-laser-tag.jpg": "spotland-laser-tag",
  "twenty-disco-caballitos-mao-2026-11-01.jpg":
    "twenty-disco-caballitos-mao-2026-11-01",
  "ojo-spooktacular-fun-2026-10-31.jpg": "ojo-spooktacular-fun-2026-10-31",
  "luxury-club-exotic-friday.jpg": "luxury-club-exotic-friday",
  "bar-39-jungle-juice-halloween-2026-10-30.jpg":
    "bar-39-jungle-juice-halloween-2026-10-30",
  "over-beach-club-aerial-v2.jpg": "over-beach-club",
  "ambar-lounge-bandoleras-2026-10-23.jpg":
    "ambar-lounge-bandoleras-2026-10-23",
  "disco-club-gogo-dancers-2026-10-29.jpg":
    "disco-club-gogo-dancers-2026-10-29",
  "tiki-bar-flowdance-2026-10-30.jpg": "tiki-bar-flowdance-2026-10-30",
  "ambar-lounge-bandoleras-2026-10-30.jpg":
    "ambar-lounge-bandoleras-2026-10-30",
  "ambar-lounge-house-of-fear-2026-10-31.jpg":
    "ambar-lounge-house-of-fear-2026-10-31",
  "meclao-pre-reapertura-2026-10-29.jpg": "meclao-pre-reapertura-2026-10-29",
  "meclao-white-party-yona-ramz-2026-10-30.jpg":
    "meclao-white-party-yona-ramz-2026-10-30",
  "meclao-blood-night-gaby-luna-2026-10-31.jpg":
    "meclao-blood-night-gaby-luna-2026-10-31",
  "nueve-noche-despecho-tenebroso-2026-10-29.jpg":
    "nueve-noche-despecho-tenebroso-2026-10-29",
  "nueve-sabado-bailable-2026-10-31.jpg":
    "nueve-sabado-bailable-2026-10-31",
  "la-zarina-cup-seahorse-tennis-2026-10-24.jpg":
    "la-zarina-cup-seahorse-tennis-2026-10-24",
  "willman-pena-aniversario-grand-prix-2026-11-27.jpg":
    "willman-pena-aniversario-grand-prix-2026-11-27",
  "hard-rock-fiesta-tipica-deury-luciano-2026-10-29.jpg":
    "hard-rock-fiesta-tipica-deury-luciano-2026-10-29",
  "cedaky-market-2026-11-15.jpg": "cedaky-market-2026-11-15",
  "natura-sunbar-sunset-sounds-halloween-2026-10-29.jpg":
    "natura-sunbar-sunset-sounds-halloween-2026-10-29",
  "tiki-bar-halloween-dr-jake-2026-10-31.jpg":
    "tiki-bar-halloween-dr-jake-2026-10-31",
  "cedaky-halloween-party-2026-10-31.jpg":
    "cedaky-halloween-party-2026-10-31",
  "cedaky-halloween-party-2026-10-31-v2.jpg":
    "cedaky-halloween-party-2026-10-31",
  "the-last-drink-halloween-private-party-2026-10-31.jpg":
    "the-last-drink-halloween-private-party-2026-10-31",
  "twenty-disco-noche-de-brujas-2026-10-29.jpg":
    "twenty-disco-noche-de-brujas-2026-10-29",
  "chameleon-el-purgatorio-2026-10-31.jpg":
    "chameleon-el-purgatorio-2026-10-31",
  "la-lola-wicked-night-2026-10-31.jpg":
    "la-lola-wicked-night-2026-10-31",
  "drifter-last-sunset-halloween-2026-10-31.jpg":
    "drifter-last-sunset-halloween-2026-10-31",
  "los-primos-noche-de-terror-yosma-2026-10-31.jpg":
    "los-primos-noche-de-terror-yosma-2026-10-31",
  "vinoteca-miercoles-karaoke.jpg": "vinoteca-miercoles-karaoke",
  "vinoteca-miercoles-karaoke-v2.jpg": "vinoteca-miercoles-karaoke",
  "kite-street-son-cubano-2026-10-25.jpg":
    "kite-street-son-cubano-2026-10-25",
  "jump-fit-rosa-beard-over-club-2026-10-31-v2.jpg":
    "jump-fit-rosa-beard-over-club-2026-10-31",
  "caribbean-surf-junior-puntilla-2026-11-14.jpg":
    "caribbean-surf-junior-puntilla-2026-11-14",
  "caribbean-surf-junior-encuentro-2026-12-27.jpg":
    "caribbean-surf-junior-encuentro-2026-12-27",
  "caribbean-surf-junior-encuentro-2026-12-27-v2.jpg":
    "caribbean-surf-junior-encuentro-2026-12-27-v2",
  "chill-grill-irka-santos-2026-12-09.jpg":
    "chill-grill-irka-santos-2026-12-09",
  "casa-arte-sosua-dos-corazones-2026-12-15.jpg":
    "casa-arte-sosua-dos-corazones-2026-12-15",
  "ayluin-castro-rancho-catalina-2026-12-13.jpg":
    "ayluin-castro-rancho-catalina-2026-12-13",
  "bazar-navideno-dream-project-cabarete-2026-12-20.jpg":
    "bazar-navideno-dream-project-cabarete-2026-12-20",
  "voyvoy-saturday-session-2026-10-24.jpg": "voyvoy-saturday-session-2026-10-24",
  "voyvoy-saturday-session-2026-11-14.jpg": "voyvoy-saturday-session-2026-11-14",
  "francesca-samuele-natura-cabana-2026-10-24.jpg":
    "francesca-samuele-natura-cabana-2026-10-24",
  "ocean-world-terrace-banda-sin-limite-2026-10-30.jpg":
    "ocean-world-terrace-banda-sin-limite-2026-10-30",
  "chameleon-cursed-room-ronny-alca-2026-11-01.jpg":
    "chameleon-cursed-room-ronny-alca-2026-11-01",
  "tour-de-campeones-gran-final-2026-11-14.jpg":
    "tour-de-campeones-gran-final-2026-11-14",
  "chameleon-monsters-ball-deeway-2026-10-18.jpg":
    "chameleon-monsters-ball-deeway-2026-10-18",
  "ann-soul-jazz-natura-cabana-2026-10-17.jpg":
    "ann-soul-jazz-natura-cabana-2026-10-17",
  "la-quinta-rosa-brunch-pumpkin-umo-2026-10-25-v2.jpg":
    "la-quinta-rosa-brunch-pumpkin-umo-2026-10-25",
  "la-quinta-rosa-taller-decoracion-mobiliario-2026-11-28.jpg":
    "la-quinta-rosa-taller-decoracion-mobiliario-2026-11-28",
  "la-quinta-rosa-call-you-later-2026-11-21.jpg":
    "la-quinta-rosa-call-you-later-2026-11-21",
  "luxury-club-lunes-de-body.jpg": "luxury-club-lunes-de-body",
  "luxury-club-smoked-tuesday.jpg": "luxury-club-smoked-tuesday",
  "luxury-club-smoked-tuesday-v2.jpg": "luxury-club-smoked-tuesday",
  "luxury-club-jueves-de-piranas.jpg": "luxury-club-jueves-de-piranas",
  "luxury-club-glam-saturday.jpg": "luxury-club-glam-saturday",
  "luxury-club-millionaire-sunday.jpg": "luxury-club-millionaire-sunday",
  "xanadu-bowling-center.jpg": "xanadu-bowling-daily",
  "twenty-disco-bichotas-jhon-parra-2026-10-22.jpg":
    "twenty-disco-bichotas-jhon-parra-2026-10-22",
  "hideout-tributos-eddy-vasquez-halloween-2026-10-30.jpg":
    "hideout-tributos-eddy-vasquez-halloween-2026-10-30",
  "ambar-lounge-reggaeton-black-edition-2026-10-29.jpg":
    "ambar-lounge-reggaeton-black-edition-2026-10-29",
  "flip-flop-world-series-g1-2026-10-23.jpg":
    "flip-flop-world-series-g1-2026-10-23",
  "flip-flop-nba-opening-night-2026-10-20.jpg":
    "flip-flop-nba-opening-night-2026-10-20",
  "jl-coaching-zumba-cancer-2026-10-22.jpg":
    "jl-coaching-zumba-cancer-2026-10-22",
  "aura-disco-manny-figueroa-2026-10-24.jpg":
    "aura-disco-manny-figueroa-2026-10-24",
  "voyvoy-social-heartz-2026-11-07.jpg": "voyvoy-social-heartz-2026-11-07",
  "voyvoy-social-heartz-jordy-sanchez-2026-11-07.jpg":
    "voyvoy-social-heartz-2026-11-07",
  "voyvoy-social-heartz-drea-2026-11-07.jpg": "voyvoy-social-heartz-2026-11-07",
  "voyvoy-social-heartz-ale-b2b-oily-2026-11-07.jpg":
    "voyvoy-social-heartz-2026-11-07",
  "voyvoy-social-heartz-nissa-gomez-2026-11-07.jpg":
    "voyvoy-social-heartz-2026-11-07",
  "ivan-garcia-conciliar-sueno-libertad-2026-11-07.jpg":
    "ivan-garcia-conciliar-sueno-libertad-2026-11-07",
  "aquagym-costambar-swim-classes.jpg": "aquagym-costambar-swim-classes",
  "aquagym-costambar-swim-classes-v2.jpg": "aquagym-costambar-swim-classes",
  "aquagym-costambar-swim-classes-v3.jpg": "aquagym-costambar-swim-classes",
  "aquagym-costambar-swim-classes-v4.jpg": "aquagym-costambar-swim-classes",
  "pop-cinemas-week-2026-10-15-posters.jpg": "pop-cinemas-week-2026-10-15",
  "pop-cinemas-week-2026-10-15-sacrificio.jpg":
    "pop-cinemas-week-2026-10-15-sacrificio",
  "pop-cinemas-week-2026-10-15-onslaught.jpg":
    "pop-cinemas-week-2026-10-15-onslaught",
  "natura-cabana-yoga-daily.jpg": "natura-cabana-yoga-daily",
  "liquid-blue-watersports-daily.jpg": "liquid-blue-watersports-daily",
  "la-casita-papi-sand-dining.jpg": "la-casita-papi-sand-dining",
  "el-cocotazo-cafe-beach-dining.jpg": "el-cocotazo-cafe-beach-dining",
  "iberostar-costa-dorada-day-pass.jpg": "iberostar-costa-dorada-day-pass",
  "gran-ventana-day-pass.jpg": "gran-ventana-day-pass",
  "cofresi-palm-day-pass.jpg": "cofresi-palm-day-pass",
  "cofresi-beach-sunset-walk.jpg": "cofresi-beach-sunset-walk",
  "crazy-lobster-beach-dining.jpg": "crazy-lobster-beach-dining",
  "don-limon.jpeg": "don-limon-beach-dining",
  "los-tres-cocos-garden-dining.jpg": "los-tres-cocos-dinner",
  "ocean-winds-karaoke-amados.jpg": "ocean-winds-karaoke-amados",
  "kite-beach-wind-culture.jpg": "kite-beach-wind-culture",
  "d-classico-merengue-bar.jpg": "d-classico-merengue-bar",
  "ojo-latin-night-thursday.jpg": "ojo-latin-night-thursday",
  "ojo-weekend-dj-parties.jpg": "ojo-weekend-dj-parties",
  "el-carey-weekend-nightlife-lanterns.jpg": "el-carey-weekend-nightlife-lanterns",
  "coconut-cove-ocean-zipline-daily.jpg": "coconut-cove-ocean-zipline-daily",

  "womens-reconnection-kite-camp-2026.jpg": "womens-reconnection-kite-camp-2026",
  "brugal-rum-center-weekdays.jpg": "brugal-rum-center-weekdays",
  "brugal-corporate-tours.jpg": "brugal-corporate-tours",
  "del-oro-chocolate-factory-tour-v2.jpg": "del-oro-chocolate-factory-tour",
  "del-oro-chocolate-factory-tour.jpg": "del-oro-chocolate-factory-tour",
  "hacienda-cufa-cacao-tour.jpg": "hacienda-cufa-cacao-tour",
  "tabacalera-cremo-factory-tour.jpg": "tabacalera-cremo-factory-tour",
  "tabacalera-cremo-rolling-experience.jpg": "tabacalera-cremo-rolling-experience",
  "vivonte-cigar-factory-weekdays.jpg": "vivonte-cigar-factory-weekdays",
  "lil-naay-2026-07-17.jpg": "lil-naay-2026-07-17",
  "lena-dardelet-aura-beach-club-2026-07-24.jpg":
    "lena-dardelet-aura-beach-club-2026-07-24",
  "silent-run-5k-2026-07-25.jpg": "silent-run-5k-2026-07-25",
  "los-event-trilogy-2026-09-03.jpg": "los-event-trilogy-2026-09-03",
  "sunset-laughter-club-cabarete-v2.jpg": "sunset-laughter-club-cabarete",
  "master-of-the-ocean-2026.jpg": "master-of-the-ocean-2026",
  "atlantico-fc-vs-delfines-2026-08-22.jpg":
    "atlantico-fc-vs-delfines-2026-08-22",
  "dewry-luciano-zona-acapella-2026-08-23.jpg":
    "dewry-luciano-zona-acapella-2026-08-23",
  "los-caballitos-zona-acapella-2026-09-20.jpg":
    "los-caballitos-zona-acapella-2026-09-20",
  "banda-modelo-vinoteca-2026-09-26.jpg": "banda-modelo-vinoteca-2026-09-26",
  "chiche-almonte-vinoteca-2026-10-17-v2.jpg": "chiche-almonte-vinoteca-2026-10-17",
  "aura-cinema-abigail-2026-10-06.jpg": "aura-cinema-abigail-2026-10-06",
  "aura-cinema-nadie-duerme-bosque-2026-10-13.jpg":
    "aura-cinema-nadie-duerme-bosque-2026-10-13",
  "mkni-after-party-villa-taina-2026-10-24.jpg":
    "mkni-after-party-villa-taina-2026-10-24",
  "aura-disco-dj-melvin-2026-09-19.jpg": "aura-disco-dj-melvin-2026-09-19",
  "aura-disco-dj-christo-2026-09-26.jpg": "aura-disco-dj-christo-2026-09-26",
  "meclao-house-friday-2026-09-18.jpg": "meclao-house-friday-2026-09-18",
  "meclao-rooftop-live-nights-lounge.jpg": "meclao-rooftop-live-nights",
  "meclao-house-friday-2026-09-25-lockward.jpg":
    "meclao-house-friday-2026-09-25",
  "meclao-chris-plasencia-2026-09-26.jpg": "meclao-chris-plasencia-2026-09-26",
  "disco-club-on-fire-night-2026-10-01.jpg":
    "disco-club-on-fire-night-2026-10-01",
  "disco-club-la-mas-doll-2026-10-02.jpg": "disco-club-la-mas-doll-2026-10-02",
  "meclao-sammy-bday-jhon-parra-2026-10-01.jpg":
    "meclao-sammy-bday-jhon-parra-2026-10-01",
  "meclao-galaxy-experience-carloxx-2026-10-03.jpg":
    "meclao-galaxy-experience-carloxx-2026-10-03",
  "meclao-house-friday-2026-10-02.jpg": "meclao-house-friday-2026-10-02",
  "kite-street-salsa-sabor-latino-2026-10-04.jpg":
    "kite-street-salsa-sabor-latino-2026-10-04",
  "kite-street-bachata-sabor-latino-2026-10-11.jpg":
    "kite-street-bachata-sabor-latino-2026-10-11",
  "waterfront-sosua-jazz-collective-2026-10-09.jpg":
    "waterfront-sosua-jazz-collective-2026-10-09",
  "twenty-disco-aventura-edition-2026-10-10.jpg":
    "twenty-disco-aventura-edition-2026-10-10",
  "twenty-disco-friday-dj-yosma-2026-10-09.jpg":
    "twenty-disco-friday-dj-yosma-2026-10-09",
  "meclao-reggaeton-dj-yosma-2026-10-09.jpg":
    "meclao-reggaeton-dj-yosma-2026-10-09",
  "meclao-tulum-after-dark-sebastian-crozz-2026-10-10.jpg":
    "meclao-tulum-after-dark-sebastian-crozz-2026-10-10",
  "meclao-old-school-tropical-dj-choco-2026-10-16.jpg":
    "meclao-old-school-tropical-dj-choco-2026-10-16",
  "meclao-a-oscura-yona-ramz-2026-10-17.jpg":
    "meclao-a-oscura-yona-ramz-2026-10-17",
  "cedaky-mall-fiesta-disfraces-2026-10-24.jpg":
    "cedaky-mall-fiesta-disfraces-2026-10-24",
  "allison-sade-aura-2026-11-05.jpg": "allison-sade-aura-2026-11-05",
  "natalija-tumpej-aura-2026-11-26.jpg": "natalija-tumpej-aura-2026-11-26",
  "casa-tuva-allison-sade-2026-11-08.jpg":
    "casa-tuva-allison-sade-2026-11-08",
  "cedaky-mall-abracadabra-2026-11-08.jpg":
    "cedaky-mall-abracadabra-2026-11-08",
  "hard-rock-pizza-planeta-2026-11-28.jpg":
    "hard-rock-pizza-planeta-2026-11-28",
  "hard-rock-old-school-party-2026-11-07.jpg":
    "hard-rock-old-school-party-2026-11-07",
  "ocean-world-terrace-luces-navidenas-2026-11-01.jpg":
    "ocean-world-terrace-luces-navidenas-2026-11-01",
  "ojo-rojo-halloween-2026-10-31.jpg": "ojo-rojo-halloween-2026-10-31",
  "ambar-lounge-perreo-negro-2026-10-10.jpg":
    "ambar-lounge-perreo-negro-2026-10-10",
  "disco-club-halloween-2026-10-30.jpg": "disco-club-halloween-2026-10-30",
  "disco-club-halloween-weekend-2026-10-31.jpg":
    "disco-club-halloween-weekend-2026-10-31",
  "aruma-flotando-party-2026-11-08.jpg": "aruma-flotando-party-2026-11-08",
  "aruma-jueves-karaoke.jpg": "aruma-jueves-karaoke",
  "aruma-jueves-karaoke-v2.jpg": "aruma-jueves-karaoke",
  "geek-fest-pasarela-cosplay-navidad-2026-12-13.jpg":
    "geek-fest-pasarela-cosplay-navidad-2026-12-13",
  "geek-fest-pasarela-cosplay-navidad-2026-12-13-v2.jpg":
    "geek-fest-pasarela-cosplay-navidad-2026-12-13",
  "voyvoy-saturday-session-2026-12-12.jpg":
    "voyvoy-saturday-session-2026-12-12",
  "drifter-dj-kinue-2026-12-12.jpg": "drifter-dj-kinue-2026-12-12",
  "francesca-samuele-natura-cabana-2026-12-12.jpg":
    "francesca-samuele-natura-cabana-2026-12-12",
  "disco-club-hot-night-gogo-2026-12-10.jpg":
    "disco-club-hot-night-gogo-2026-12-10",
  "disco-club-hot-night-gogo-2026-12-10-v2.jpg":
    "disco-club-hot-night-gogo-2026-12-10",
  "disco-club-hot-night-gogo-2026-12-10-hot-red.jpg":
    "disco-club-hot-night-gogo-2026-12-10",
  "aura-cavalier-son-2026-12-10.jpg": "aura-cavalier-son-2026-12-10",
  "sea-horse-cavalier-son-2026-12-12.jpg": "sea-horse-cavalier-son-2026-12-12",
  "cabarete-boxing-sparring-fury-joshua-2026-12-11.jpg":
    "cabarete-boxing-sparring-fury-joshua-2026-12-11",
  "cedaky-mago-gody-navidad-2026-12-12.jpg":
    "cedaky-mago-gody-navidad-2026-12-12",
  "serie-121-dj-demente-2026-12-12.jpg": "serie-121-dj-demente-2026-12-12",
  "toscana-rey-kruz-2026-12-13.jpg": "toscana-rey-kruz-2026-12-13",
  "toscana-rey-kruz-2026-12-13-v2.jpg": "toscana-rey-kruz-2026-12-13",
  "exploring-nights-el-grupaso-2026-12-16.jpg":
    "exploring-nights-el-grupaso-2026-12-16",
  "exploring-nights-edward-louder-2026-12-18.jpg":
    "exploring-nights-edward-louder-2026-12-18",
  "037-bar-narciso-2026-12-18.jpg": "037-bar-narciso-2026-12-18",
  "efata-music-show-2026-12-18.jpg": "efata-music-show-2026-12-18",
  "nueve-game-night-wednesdays.jpg": "nueve-game-night-wednesdays",
  "voramar-bbq-night-jac-2026-11-06.jpg": "voramar-bbq-night-jac-2026-11-06",
  "aleva-color-vibe-la-lola-2026-12-20.jpg": "aleva-color-vibe-la-lola-2026-12-20",
  "masters-surf-reunion-opening-natura-2026-11-06.jpg":
    "masters-surf-reunion-opening-natura-2026-11-06",
  "masters-surf-reunion-10-2026-fri-opening-v2.jpg":
    "masters-surf-reunion-10-2026",
  "groundzero-viral-sosua-birthday-2026-11-01.jpg":
    "groundzero-viral-sosua-birthday-2026-11-01",
  "alex-rene-rancho-catalina-2026-11-08.jpg":
    "alex-rene-rancho-catalina-2026-11-08",
  "4to-dia-rancho-catalina-2026-11-15.jpg":
    "4to-dia-rancho-catalina-2026-11-15",
  "euridis-mena-rancho-catalina-2026-11-22.jpg":
    "euridis-mena-rancho-catalina-2026-11-22",
  "nicole-espinal-rancho-catalina-2026-11-29.jpg":
    "nicole-espinal-rancho-catalina-2026-11-29",
  "ivano-rancho-catalina-2026-12-06.jpg": "ivano-rancho-catalina-2026-12-06",
  "beach-club-allison-sade-2026-12-03.jpg":
    "beach-club-allison-sade-2026-12-03",
  "beach-club-big-d-2026-12-10.jpg": "beach-club-big-d-2026-12-10",
  "sapphic-poetry-night-crea-2026-12-19.jpg":
    "sapphic-poetry-night-crea-2026-12-19",
  "leos-banana-fiesta-blanca-2026-11-27.jpg":
    "leos-banana-fiesta-blanca-2026-11-27",
  "leos-banana-enrico-music-live-2026-11-26.jpg":
    "leos-banana-enrico-music-live-2026-11-26",
  "leos-banana-nye-saul-tower-2026-12-31.jpg":
    "leos-banana-nye-saul-tower-2026-12-31",
  "terraza-isla-banda-sin-limite-2026-11-20.jpg":
    "terraza-isla-banda-sin-limite-2026-11-20",
  "aguaji-tiempo-de-las-mariposas-2026-11-21.jpg":
    "aguaji-tiempo-de-las-mariposas-2026-11-21",
  "renovacion-hispanidad-felix-jimenez-2026-11-20.jpg":
    "renovacion-hispanidad-felix-jimenez-2026-11-20",
  "isabela-food-fest-dj-opg-2026-12-20.jpg":
    "isabela-food-fest-dj-opg-2026-12-20",
  "disco-club-pijama-party-2026-11-13.jpg":
    "disco-club-pijama-party-2026-11-13",
  "disco-club-pijama-party-2026-11-13-v2.jpg":
    "disco-club-pijama-party-2026-11-13",
  "samuel-gonzalez-la-lola-2026-12-05.jpg":
    "samuel-gonzalez-la-lola-2026-12-05",
  "samuel-gonzalez-la-lola-2026-12-05-v2.jpg":
    "samuel-gonzalez-la-lola-2026-12-05",
  "twenty-disco-gran-noche-tipica-2026-11-08.jpg":
    "twenty-disco-gran-noche-tipica-2026-11-08",
  "ambar-lounge-bandoleras-fridays-weekly.jpg":
    "ambar-lounge-bandoleras-fridays-weekly",
  "ambar-lounge-bandoleras-fridays-weekly-v2.jpg":
    "ambar-lounge-bandoleras-fridays-weekly",
  "ambar-lounge-bandoleras-2026-11-06.jpg":
    "ambar-lounge-bandoleras-2026-11-06",
  "ambar-lounge-bandoleras-2026-11-06-v2.jpg":
    "ambar-lounge-bandoleras-2026-11-06",
  "isabela-food-fest-ronny-manuel-2026-12-20.jpg":
    "isabela-food-fest-ronny-manuel-2026-12-20",
  "ambar-lounge-pau-morales-2026-11-07.jpg":
    "ambar-lounge-pau-morales-2026-11-07",
  "sea-horse-saturday-market-coconuts-2026-11-07.jpg":
    "sea-horse-saturday-market-coconuts-2026-11-07",
  "twenty-disco-sabado-pa-tarima-2026-11-07.jpg":
    "twenty-disco-sabado-pa-tarima-2026-11-07",
  "sea-horse-holiday-night-market-2026-12-12.jpg":
    "sea-horse-holiday-night-market-2026-12-12",
  "voyvoy-social-friday-flow-dance-weekly.jpg":
    "voyvoy-social-friday-flow-dance-weekly",
  "voyvoy-social-friday-flow-dance-weekly-v2.jpg":
    "voyvoy-social-friday-flow-dance-weekly",
  "chiche-almonte-grand-prix-2026-11-06.jpg":
    "chiche-almonte-grand-prix-2026-11-06",
  "meclao-tinder-party-2026-11-07.jpg": "meclao-tinder-party-2026-11-07",
  "meclao-reggaeton-rooftop-mr-alfredo-2026-11-13.jpg":
    "meclao-reggaeton-rooftop-mr-alfredo-2026-11-13",
  "meclao-viernes-social-junier-lockward-2026-11-20.jpg":
    "meclao-viernes-social-junier-lockward-2026-11-20",
  "chameleon-perreo-poca-luz-h23-deeway-2026-11-13.jpg":
    "chameleon-perreo-poca-luz-h23-deeway-2026-11-13",
  "hecho-aqui-boxing-club-martin-lopez-2026-11-28.jpg":
    "hecho-aqui-boxing-club-martin-lopez-2026-11-28",
  "ambar-lounge-sebastian-crozz-2026-11-28.jpg":
    "ambar-lounge-sebastian-crozz-2026-11-28",
  "ambar-lounge-sebastian-crozz-2026-11-28-v2.jpg":
    "ambar-lounge-sebastian-crozz-2026-11-28",
  "camara-nueva-cedula-samir-chami-2026-12-02.jpg":
    "camara-nueva-cedula-samir-chami-2026-12-02",
  "camara-nueva-cedula-samir-chami-2026-12-02-v2.jpg":
    "camara-nueva-cedula-samir-chami-2026-12-02",
  "ocean-world-terrace-graduation-bash-day-2026-12-04.jpg":
    "ocean-world-terrace-graduation-bash-day-2026-12-04",
  "esd-christmas-kids-flea-market-2026-12-05.jpg":
    "esd-christmas-kids-flea-market-2026-12-05",
  "esd-christmas-kids-flea-market-2026-12-05-v2.jpg":
    "esd-christmas-kids-flea-market-2026-12-05",
  "esd-christmas-kids-flea-market-2026-12-05-v3.jpg":
    "esd-christmas-kids-flea-market-2026-12-05",
  "esd-christmas-kids-flea-market-2026-12-05-v4.jpg":
    "esd-christmas-kids-flea-market-2026-12-05",
  "bellas-artes-muestra-didactica-navidad-2026-12-10.jpg":
    "bellas-artes-muestra-didactica-navidad-2026-12-10",
  "bellas-artes-muestra-didactica-navidad-2026-12-10-v2.jpg":
    "bellas-artes-muestra-didactica-navidad-2026-12-10",
  "kite-street-son-de-keka-navidad-2026-12-12.jpg":
    "kite-street-son-de-keka-navidad-2026-12-12",
  "aura-blanco-camilo-taveras-2026-12-19.jpg":
    "aura-blanco-camilo-taveras-2026-12-19",
  "aura-blanco-camilo-taveras-2026-12-19-v2.jpg":
    "aura-blanco-camilo-taveras-2026-12-19",
  "aura-blanco-camilo-taveras-2026-12-19-v3.jpg":
    "aura-blanco-camilo-taveras-2026-12-19",
  "aura-blanco-joaco-venegas-2026-12-19.jpg":
    "aura-blanco-camilo-taveras-2026-12-19",
  "aura-blanco-camilo-taveras-2026-12-19-table-map.jpg":
    "aura-blanco-camilo-taveras-2026-12-19",
  "la-lola-blanco-2026-12-19.jpg":
    "aura-blanco-camilo-taveras-2026-12-19",
  "meclao-aniversario-9-chris-plasencia-2026-12-19.jpg":
    "meclao-aniversario-9-chris-plasencia-2026-12-19",
  "fortaleza-taller-ramon-francisco-2026-12-20.jpg":
    "fortaleza-taller-ramon-francisco-2026-12-20",
  "ambar-lounge-necro-2026-12-19.jpg": "ambar-lounge-necro-2026-12-19",
  "vinoteca-nexo-2026-12-26.jpg": "vinoteca-nexo-2026-12-26",
  "five-star-liquor-mambo-monarka-2026-12-20.jpg":
    "five-star-liquor-mambo-monarka-2026-12-20",
  "d-monchi-lunes-pal-que-puede-la-nota-2026-12-21.jpg":
    "d-monchi-lunes-pal-que-puede-la-nota-2026-12-21",
  "cedaky-santa-claus-2026-12-22.jpg": "cedaky-santa-claus-2026-12-22",
  "ibiza-lounge-full-moon-party-2026-12-23.jpg":
    "ibiza-lounge-full-moon-party-2026-12-23",
  "groundzero-watson-g-sey-fey-fe-2026-12-27.jpg":
    "groundzero-watson-g-sey-fey-fe-2026-12-27",
  "twenty-disco-la-fiesta-darwin-estrella-2026-12-24.jpg":
    "twenty-disco-la-fiesta-darwin-estrella-2026-12-24",
  "twenty-disco-la-fiesta-darwin-estrella-2026-12-24-v2.jpg":
    "twenty-disco-la-fiesta-darwin-estrella-2026-12-24",
  "voyvoy-friday-vibes-davie-b-2026-12-25.jpg":
    "voyvoy-friday-vibes-davie-b-2026-12-25",
  "altos-afterwork-navidad-jose-gonzalez-2026-12-25.jpg":
    "altos-afterwork-navidad-jose-gonzalez-2026-12-25",
  "twenty-disco-que-paso-ayer-2026-12-26.jpg":
    "twenty-disco-que-paso-ayer-2026-12-26",
  "kaovanny-natura-cabana-2026-12-26.jpg":
    "kaovanny-natura-cabana-2026-12-26",
  "exploring-nights-edward-cruz-2027-01-07.jpg":
    "exploring-nights-edward-cruz-2027-01-07",
  "tiki-bar-catamaran-party-2027-01-23.jpg":
    "tiki-bar-catamaran-party-2027-01-23",
  "serenade-nye-gala-villa-taina-2026-12-31.jpg":
    "serenade-nye-gala-villa-taina-2026-12-31",
  "hideout-jangueo-xmas-roger-santana-2026-12-26.jpg":
    "hideout-jangueo-xmas-roger-santana-2026-12-26",
  "front-loop-christmas-dinner-allison-2026-12-25.jpg":
    "front-loop-christmas-dinner-allison-2026-12-25",
  "ibiza-lounge-noche-de-vinilos-2026-12-25.jpg":
    "ibiza-lounge-noche-de-vinilos-2026-12-25",
  "ambar-lounge-merry-christmas-jhon-parra-2026-12-24.jpg":
    "ambar-lounge-merry-christmas-jhon-parra-2026-12-24",
  "ambar-lounge-hasta-que-se-acabe-adrian-tineo-2026-12-26.jpg":
    "ambar-lounge-hasta-que-se-acabe-adrian-tineo-2026-12-26",
  "twenty-disco-after-christmas-manny-figueroa-2026-12-25.jpg":
    "twenty-disco-after-christmas-manny-figueroa-2026-12-25",
  "kibayo-tides-2026-12-26.jpg": "kibayo-tides-2026-12-26",
  "kibayo-cabarete-pavilion.jpg": "kibayo-cabarete-pavilion",
  "nueve-kelvin-gonzalez-2026-12-23.jpg": "nueve-kelvin-gonzalez-2026-12-23",
  "d-monchi-noche-stripper-2026-12-25.jpg":
    "d-monchi-noche-stripper-2026-12-25",
  "the-last-drink-party-de-la-persona-2026-12-25.jpg":
    "the-last-drink-party-de-la-persona-2026-12-25",
  "d-monchi-sabado-de-bandidos-kitipo-2026-12-26.jpg":
    "d-monchi-sabado-de-bandidos-kitipo-2026-12-26",
  "hard-rock-nick-ken-2026-12-26.jpg": "hard-rock-nick-ken-2026-12-26",
  "hard-rock-nick-ken-2026-12-26-v2.jpg": "hard-rock-nick-ken-2026-12-26",
  "d-monchi-noche-de-soltera-2026-12-28.jpg":
    "d-monchi-noche-de-soltera-2026-12-28",
  "punto-frio-show-de-strippers-2026-12-24.jpg":
    "punto-frio-show-de-strippers-2026-12-24",
  "terraza-isla-deury-2026-12-25.jpg": "terraza-isla-deury-2026-12-25",
  "037-bar-crazy-design-2026-12-27.jpg": "037-bar-crazy-design-2026-12-27",
  "casa-tuva-playa-dorada-nye-2026-12-31.jpg":
    "casa-tuva-playa-dorada-black-white-nye-2026-12-31",
  "ocean-world-terrace-nye-2026-12-31.jpg":
    "ocean-world-terrace-nye-2027-2026-12-31",
  "rancho-catalina-sarah-graciano-2026-12-27.jpg":
    "rancho-catalina-sarah-graciano-2026-12-27",
  "tiki-bar-christmas-poche-2026-12-25.jpg":
    "tiki-bar-christmas-poche-2026-12-25",
  "twenty-disco-new-year-madness-soky-2026-12-31.jpg":
    "twenty-disco-new-year-madness-soky-2026-12-31",
  "cheers-jess-root-live-2026-12-26.jpg": "cheers-jess-root-live-2026-12-26",
  "lokuras-pop-los-waristiky-2026-12-27.jpg":
    "lokuras-pop-los-waristiky-2026-12-27",
  "los-primos-new-year-2027-dj-choco-2026-12-31.jpg":
    "los-primos-new-year-2027-dj-choco-2026-12-31",
  "front-loop-yvonnes-band-beach-concert-2026-12-29.jpg":
    "front-loop-yvonnes-band-beach-concert-2026-12-29",
  "ashley-bar-lounge-dj-flacome-2026-12-27.jpg":
    "ashley-bar-lounge-dj-flacome-2026-12-27",
  "ambar-lounge-new-year-on-top-2026-12-31.jpg":
    "ambar-lounge-new-year-on-top-2026-12-31",
  "ambar-lounge-new-year-on-top-side-a-2026-12-31.jpg":
    "ambar-lounge-new-year-on-top-side-a-2026-12-31",
  "ambar-lounge-new-year-on-top-side-b-2026-12-31.jpg":
    "ambar-lounge-new-year-on-top-side-b-2026-12-31",
  "chameleon-welcome-2027-yoan-retro-2027-01-02.jpg":
    "chameleon-welcome-2027-yoan-retro-2027-01-02",
  "twenty-disco-antes-que-se-acabe-marbel-solis-2026-12-30.jpg":
    "twenty-disco-antes-que-se-acabe-marbel-solis-2026-12-30",
  "toscana-party-de-despedida-nye-2026-12-31.jpg":
    "toscana-nightclub-party-de-despedida-nye-2026-12-31",
  "toscana-welcome-2027-dj-yosma-2026-12-31.jpg":
    "toscana-nightclub-party-de-despedida-nye-2026-12-31",
  "lokuras-pop-chiche-almonte-2027-01-03.jpg":
    "lokuras-pop-chiche-almonte-2027-01-03",
  "ambar-lounge-the-end-bandoleras-2026-12-30.jpg":
    "ambar-lounge-the-end-bandoleras-2026-12-30",
  "aura-dj-christoo-nye-2026-12-31.jpg":
    "aura-dj-christoo-nye-2026-12-31",
  "d-monchi-new-year-2027-dj-kitipo-2026-12-31.jpg":
    "d-monchi-new-year-2027-dj-kitipo-2026-12-31",
  "toscana-welcome-2027-dj-choco-2027-01-01.jpg":
    "toscana-welcome-2027-dj-choco-2027-01-01",
  "ibiza-lounge-nye-gino-le-noir-2026-12-31.jpg":
    "ibiza-lounge-nye-gino-le-noir-2026-12-31",
  "ibiza-lounge-golden-groove-2027-01-02.jpg":
    "ibiza-lounge-golden-groove-2027-01-02",
  "d-monchi-sabado-prendio-junier-lockward-2027-01-02.jpg":
    "d-monchi-sabado-prendio-junier-lockward-2027-01-02",
  "d-monchi-sin-limites-dj-real-2027-01-03.jpg":
    "d-monchi-sin-limites-dj-real-2027-01-03",
  "playa-cabarete-simpaticos-quimico-2027-01-04-v2.jpg":
    "playa-cabarete-simpaticos-quimico-2027-01-04",
  "037-bar-pedrito-reynoso-banda-sin-limites-2027-01-02.jpg":
    "037-bar-pedrito-reynoso-banda-sin-limites-2027-01-02",
  "gypsy-bowls-allison-sade-2027-01-03.jpg":
    "gypsy-bowls-allison-sade-2027-01-03",
  "ibiza-lounge-afro-house-aldenkings-taif-2027-01-08.jpg":
    "ibiza-lounge-afro-house-aldenkings-taif-2027-01-08",
  "trolley-pop-arranca-2027-sosua-2027-01-08.jpg":
    "trolley-pop-arranca-2027-sosua-2027-01-08",
  "crew-heaven-ano-nuevo-junier-lockward-2027-01-01-v2.jpg":
    "crew-heaven-ano-nuevo-junier-lockward-2027-01-01",
  "ambar-lounge-the-first-marbel-solis-2027-01-02.jpg":
    "ambar-lounge-the-first-marbel-solis-2027-01-02",
  "twenty-disco-not-sleep-jhnx-parra-2027-01-02.jpg":
    "twenty-disco-not-sleep-jhnx-parra-2027-01-02",
  "rancho-catalina-emileni-francisco-2027-01-03.jpg":
    "rancho-catalina-emileni-francisco-2027-01-03",
  "disco-club-gogo-angel-carela-2026-12-30.jpg":
    "disco-club-gogo-angel-carela-2026-12-30",
  "voyvoy-dominican-party-folklore-2026-12-29.jpg":
    "voyvoy-dominican-party-folklore-2026-12-29",
  "tiki-bar-nye-dr-jake-ronald-2026-12-31.jpg":
    "tiki-bar-nye-dr-jake-ronald-2026-12-31",
  "brasero-ray-junior-nye-dinner-2026-12-31.jpg":
    "brasero-ray-junior-nye-dinner-2026-12-31",
  "front-loop-tyson-soul-nye-dinner-2026-12-31.jpg":
    "front-loop-tyson-soul-nye-dinner-2026-12-31",
  "natura-new-years-eve-dinner-2026-12-31.jpg":
    "natura-new-years-eve-dinner-2026-12-31",
  "twenty-disco-lil-nay-2027-01-01.jpg":
    "twenty-disco-lil-nay-2027-01-01",
  "hideout-save-the-date-2027-01-02.jpg":
    "hideout-save-the-date-2027-01-02",
  "hideout-shiny-disco-balls-yona-ramz-2027-01-02.jpg":
    "hideout-shiny-disco-balls-yona-ramz-2027-01-02",
  "plaza-sinfonica-juvenil-ano-nuevo-2027-01-01.jpg":
    "plaza-sinfonica-juvenil-ano-nuevo-2027-01-01",
  "ojo-welcome-2027-nye-2026-12-31.jpg":
    "ojo-welcome-2027-nye-2026-12-31",
  "the-last-drink-los-de-la-vibra-2027-01-01.jpg":
    "the-last-drink-los-de-la-vibra-2027-01-01",
  "aruma-fiesta-fin-de-ano-2026-12-31.jpg":
    "aruma-fiesta-fin-de-ano-2026-12-31",
  "disco-club-happy-new-year-party-2026-12-31.jpg":
    "disco-club-happy-new-year-party-2026-12-31",
  "meclao-happy-new-year-sebastian-crozz-chris-plasencia-2026-12-31.jpg":
    "meclao-happy-new-year-sebastian-crozz-chris-plasencia-2026-12-31",
  "kerubanda-bomba-texaco-imbert-2026-12-30.jpg":
    "kerubanda-bomba-texaco-imbert-2026-12-30",
  "neutro-teeva-nye-2026-12-31.jpg": "neutro-teeva-nye-2026-12-31",
  "darustin-dj-flow-nye-2026-12-31.jpg": "darustin-dj-flow-nye-2026-12-31",
  "rehabilitahumor-carlos-sanchez-ocean-world-2027-01-10.jpg":
    "rehabilitahumor-carlos-sanchez-ocean-world-2027-01-10",
  "vinoteca-banda-modelo-2027-01-16.jpg": "vinoteca-banda-modelo-2027-01-16",
  "gyfitness-coffee-party-run-2027-01-24.jpg":
    "gyfitness-coffee-party-run-2027-01-24",
  "hard-rock-running-for-love-2027-03-06-v2.jpg":
    "hard-rock-running-for-love-2027-03-06",
  "natura-new-years-eve-dinner-menu-en-2026-12-31.jpg":
    "natura-new-years-eve-dinner-menu-en-2026-12-31",
  "natura-new-years-eve-dinner-menu-es-2026-12-31.jpg":
    "natura-new-years-eve-dinner-menu-es-2026-12-31",
  "aura-eduardo-abi-harb-violin-2026-12-31.jpg":
    "aura-eduardo-abi-harb-violin-2026-12-31",
  "petit-francois-new-years-eve-2026-12-31.jpg":
    "petit-francois-new-years-eve-2026-12-31",
  "petit-francois-new-years-eve-incluye-2026-12-31.jpg":
    "petit-francois-new-years-eve-incluye-2026-12-31",
  "la-lola-new-years-eve-gala-2026-12-31.jpg":
    "la-lola-new-years-eve-gala-2026-12-31",
  "hard-rock-nye-hits-2026-12-31-v2.jpg": "hard-rock-nye-hits-2026-12-31-v2",
  "green-one-xmas-pajama-brunch-2026-12-19.jpg":
    "green-one-xmas-pajama-brunch-2026-12-19",
  "green-one-xmas-pajama-brunch-2026-12-19-v2.jpg":
    "green-one-xmas-pajama-brunch-2026-12-19",
  "green-one-mitch-lopez-2026-12-26.jpg": "green-one-mitch-lopez-2026-12-26",
  "green-one-mitch-lopez-2026-12-26-v2.jpg": "green-one-mitch-lopez-2026-12-26",
  "green-one-mitch-lopez-2026-12-26-v3.jpg": "green-one-mitch-lopez-2026-12-26",
  "alcaldia-encendido-arbol-parque-central-2026-12-06.jpg":
    "alcaldia-encendido-arbol-parque-central-2026-12-06",
  "alcaldia-presentacion-musical-parque-central-2026-12-10.jpg":
    "alcaldia-presentacion-musical-parque-central-2026-12-10",
  "propeep-luces-navidad-mark-b-2026-12-10.jpg":
    "propeep-luces-navidad-mark-b-2026-12-10",
  "grand-prix-manny-manuel-el-tuny-2026-12-11.jpg":
    "grand-prix-manny-manuel-el-tuny-2026-12-11",
  "hecho-aqui-cabarete-sostenible-2026-12-12.jpg":
    "hecho-aqui-cabarete-sostenible-2026-12-12",
  "natura-market-holiday-2026-12-20.jpg": "natura-market-holiday-2026-12-20",
  "natura-market-holiday-2026-12-20-v2.jpg":
    "natura-market-holiday-2026-12-20",
  "los-guaos-gran-cabalgata-natural-2026-11-15.jpg":
    "los-guaos-gran-cabalgata-natural-2026-11-15",
  "037-bar-karaoke-2026-11-13.jpg": "037-bar-karaoke-2026-11-13",
  "el-parq-karaoke-kids-2026-11-12.jpg": "el-parq-karaoke-kids",
  "el-parq-karaoke-kids-v2.jpg": "el-parq-karaoke-kids",
  "el-parq-karaoke-kids-v3.jpg": "el-parq-karaoke-kids",

  "ocean-world-terrace-graduation-bash-2026-11-20.jpg":
    "ocean-world-terrace-graduation-bash-2026-11-20",
  "ocean-world-terrace-graduation-bash-2026-11-20-v2.jpg":
    "ocean-world-terrace-graduation-bash-2026-11-20-v2",
  "el-liquito-deeway-2026-11-15.jpg": "el-liquito-deeway-2026-11-15",
  "dominican-surf-festival-2026-12-10.jpg":
    "dominican-surf-festival-2026-12-10",
  "aguinaldo-5k-navideno-2026-12-19.jpg": "aguinaldo-5k-navideno-2026-12-19",
  "aguinaldo-5k-navideno-2026-12-19-v2.jpg":
    "aguinaldo-5k-navideno-2026-12-19",
  "aguinaldo-5k-navideno-2026-12-19-dj-soky.jpg":
    "aguinaldo-5k-navideno-2026-12-19",
  "waterworks-sosua-daily.jpg": "waterworks-sosua-daily",
  "grand-prix-deury-banda-2026-11-13.jpg": "grand-prix-deury-banda-2026-11-13",
  "cedaky-show-navideno-2026-11-14.jpg": "cedaky-show-navideno-2026-11-14",
  "malecon-empanadas-daily.jpg": "malecon-empanadas-daily",
  "pregame-roof-rooftop-pong-2026-11-08.jpg":
    "pregame-roof-rooftop-pong-2026-11-08",
  "parada-choco-banditalia-2026-11-10.jpg":
    "parada-choco-banditalia-2026-11-10",
  "art-of-scent-petit-francois-2026-11-22.jpg":
    "art-of-scent-petit-francois-2026-11-22",
  "rumble-in-paradise-14-2027-02-12.jpg":
    "rumble-in-paradise-14-2027-02-12",
  "el-colibri-fiesta-latina-fridays-v2.jpg":
    "el-colibri-fiesta-latina-fridays",
  "end-blackouts-protest-plaza-independencia-2026-11-05-v2.jpg":
    "end-blackouts-protest-plaza-independencia-2026-11-05",
  "the-last-drink-sabado-negro-yosma-2026-11-29.jpg":
    "the-last-drink-sabado-negro-yosma-2026-11-29",
  "the-last-drink-alta-gama-junier-lockward-2026-12-12.jpg":
    "the-last-drink-alta-gama-junier-lockward-2026-12-12",
  "the-last-drink-white-party-2026-11-07.jpg":
    "the-last-drink-white-party-2026-11-07",
  "petit-francois-18-anos-2026-11-06.jpg":
    "petit-francois-18-anos-2026-11-06",
  "mercadillo-fest-la-quinta-rosa-2026-12-19.jpg":
    "mercadillo-fest-la-quinta-rosa-2026-12-19",
  "mercadillo-fest-christmas-2026-12-19.jpg":
    "mercadillo-fest-la-quinta-rosa-2026-12-19",
  "parada-choco-enrico-aperitivo-2026-11-24.jpg":
    "parada-choco-enrico-aperitivo-2026-11-24",
  "parada-choco-enrico-aperitivo-2026-11-24-v2.jpg":
    "parada-choco-enrico-aperitivo-2026-11-24",
  "manny-ultimo-del-ano-2026-12-07.jpg": "manny-ultimo-del-ano-2026-12-07",
  "hecho-aqui-hill-van-gogh-2026-11-29.jpg":
    "hecho-aqui-hill-van-gogh-2026-11-29",
  "disco-club-gogo-dancers-2026-11-26.jpg":
    "disco-club-gogo-dancers-2026-11-26",
  "disco-club-gogo-dancers-2026-11-26-v2.jpg":
    "disco-club-gogo-dancers-2026-11-26",
  "natura-cabana-thanksgiving-josh-sax-2026-11-26.jpg":
    "natura-cabana-thanksgiving-josh-sax-2026-11-26",
  "novias-atlantico-letras-lienzos-2026-11-25.jpg":
    "novias-atlantico-letras-lienzos-2026-11-25",
  "novias-atlantico-letras-lienzos-2026-11-25-v2.jpg":
    "novias-atlantico-letras-lienzos-2026-11-25",
  "hendry-fit-boxeo-puntilla-fridays.jpg":
    "hendry-fit-boxeo-puntilla-fridays",
  "hendry-fit-boxeo-puntilla-fridays-v2.jpg":
    "hendry-fit-boxeo-puntilla-fridays",
  "team-animal-aguinaldo-5k-2026-11-28.jpg":
    "team-animal-aguinaldo-5k-2026-11-28",
  "team-animal-aguinaldo-5k-2026-11-28-v2.jpg":
    "team-animal-aguinaldo-5k-2026-11-28",
  "team-animal-aguinaldo-parque-flores-2026-12-05.jpg":
    "team-animal-aguinaldo-parque-flores-2026-12-05",
  "serie-121-viernes-descontrol-2026-11-27.jpg":
    "serie-121-viernes-descontrol-2026-11-27",
  "serie-121-viernes-descontrol-2026-11-27-v2.jpg":
    "serie-121-viernes-descontrol-2026-11-27",
  "serie-121-sabado-exclusivo-dj-mago-2026-11-28.jpg":
    "serie-121-sabado-exclusivo-dj-mago-2026-11-28",
  "serie-121-viernes-dj-franky-2026-12-04.jpg":
    "serie-121-viernes-dj-franky-2026-12-04",
  "serie-121-exoticos-dj-demente-2026-12-05.jpg":
    "serie-121-exoticos-dj-demente-2026-12-05",
  "grand-prix-banda-sin-limite-2026-12-04.jpg":
    "grand-prix-banda-sin-limite-2026-12-04",
  "cabarete-boxing-club-wednesday.jpg":
    "cabarete-boxing-club-wednesday",
  "grounds-mahjong-101-2026-11-27.jpg": "grounds-mahjong-101-2026-11-27",
  "grounds-mahjong-101-2026-11-27-v2.jpg": "grounds-mahjong-101-2026-11-27",
  "grounds-bazar-navideno-2026-12-05.jpg":
    "grounds-bazar-navideno-2026-12-05",
  "aventureros-pop-mujeres-al-volante-2026-11-29.jpg":
    "aventureros-pop-mujeres-al-volante-2026-11-29",
  "aventureros-pop-mujeres-al-volante-2026-11-29-v2.jpg":
    "aventureros-pop-mujeres-al-volante-2026-11-29",
  "bazar-alnier-por-siempre-2026-12-05.jpg":
    "bazar-alnier-por-siempre-2026-12-05",
  "bazar-alnier-por-siempre-2026-12-05-v2.jpg":
    "bazar-alnier-por-siempre-2026-12-05",
  "bazar-alnier-por-siempre-2026-12-05-v3.jpg":
    "bazar-alnier-por-siempre-2026-12-05",
  "bazar-alnier-por-siempre-2026-12-05-v4.jpg":
    "bazar-alnier-por-siempre-2026-12-05",
  "toscana-nightclub-dj-joel-2026-12-06.jpg":
    "toscana-nightclub-dj-joel-2026-12-06",
  "toscana-nightclub-dj-joel-2026-12-06-v2.jpg":
    "toscana-nightclub-dj-joel-2026-12-06",
  "disco-club-la-fucking-vibra-2-2026-12-15.jpg":
    "disco-club-la-fucking-vibra-2-2026-12-15",
  "twenty-disco-afterglow-birthday-2026-12-27.jpg":
    "twenty-disco-afterglow-birthday-2026-12-27",
  "twenty-disco-afterglow-birthday-2026-12-27-v2.jpg":
    "twenty-disco-afterglow-birthday-2026-12-27",
  "amarea-one-last-escape-2026-11-07.jpg":
    "amarea-one-last-escape-2026-11-07",
  "amarea-beach-brunch-aura-2026-11-08.jpg":
    "amarea-beach-brunch-aura-2026-11-08",
  "amarea-rooftop-closing-aura-matoz-2026-11-08.jpg":
    "amarea-rooftop-closing-aura-2026-11-08",
  "amarea-rooftop-closing-aura-jordy-estrella-2026-11-08.jpg":
    "amarea-rooftop-closing-aura-jordy-estrella-2026-11-08",
  "amarea-rooftop-closing-aura-too-noise-2026-11-08.jpg":
    "amarea-rooftop-closing-aura-too-noise-2026-11-08",
  "emileni-francisco-rancho-catalina-2026-10-11.jpg":
    "emileni-francisco-rancho-catalina-2026-10-11",
  "lizandro-diaz-luna-lounge-2026-10-11.jpg":
    "lizandro-diaz-luna-lounge-2026-10-11",
  "feel-the-boom-marianna-kite-street-2026-10-16.jpg":
    "feel-the-boom-marianna-kite-street-2026-10-16",
  "jennifer-nadal-pilates-anfiteatro-2026-10-24.jpg":
    "jennifer-nadal-pilates-anfiteatro-2026-10-24",
  "jump-fit-rosa-beard-over-club-2026-10-31.jpg":
    "jump-fit-rosa-beard-over-club-2026-10-31",
  "trillo-la-guaita-long-beach-2026-09-24.jpg":
    "trillo-la-guaita-long-beach-2026-09-24",
  "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17.jpg":
    "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17",
  "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17-v2.jpg":
    "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17",
  "hard-rock-feria-empleos-2026-10-05.jpg": "hard-rock-feria-empleos-2026-10-05",
  "sarah-graciano-rancho-catalina-2026-10-04.jpg":
    "sarah-graciano-rancho-catalina-2026-10-04",
  "disco-club-gogo-dancers-2026-10-08.jpg":
    "disco-club-gogo-dancers-2026-10-08",
  "disco-club-viernes-salsero-2026-10-09.jpg":
    "disco-club-viernes-salsero-2026-10-09",
  "natura-cabana-halloween-2026-10-31.jpg":
    "natura-cabana-halloween-2026-10-31",
  "blue-ice-halloween-chimbala-2026-10-31.jpg":
    "blue-ice-halloween-chimbala-2026-10-31",
  "rancho-catalina-halloween-trick-or-treat-2026-10-23.jpg":
    "rancho-catalina-halloween-trick-or-treat-2026-10-23",
  "groundzero-bulin47-2026-11-06.jpg": "groundzero-bulin47-2026-11-06",
  "somnia-06-after-dark-hard-rock-2026-11-06.jpg":
    "somnia-06-after-dark-hard-rock-2026-11-06",
  "parada-choco-banditalia-2026-10-06.jpg":
    "parada-choco-banditalia-2026-10-06",
  "hard-rock-banditalia-2026-10-17.jpg": "hard-rock-banditalia-2026-10-17",
  "sosua-emprende-bazar-otono-2026-10-17.jpg":
    "sosua-emprende-bazar-otono-2026-10-17",
  "sosua-emprende-bazar-otono-2026-10-17-v2.jpg":
    "sosua-emprende-bazar-otono-2026-10-17",
  "twenty-disco-friday-dj-tanque-2026-10-02.jpg":
    "twenty-disco-friday-dj-tanque-2026-10-02",
  "twenty-disco-glam-in-the-dark-2026-10-03.jpg":
    "twenty-disco-glam-in-the-dark-2026-10-03",
  "twenty-disco-dj-flaco-mc-2026-10-04.jpg":
    "twenty-disco-dj-flaco-mc-2026-10-04",
  "twenty-disco-paradise-in-hell-2026-10-31.jpg":
    "twenty-disco-paradise-in-hell-2026-10-31",
  "twenty-disco-party-mask-black-white-2026-10-17.jpg":
    "twenty-disco-party-mask-black-white-2026-10-17",
  "twenty-disco-bichotas-night-sebastian-crozz-2026-10-15.jpg":
    "twenty-disco-bichotas-night-sebastian-crozz-2026-10-15",
  "chill-grill-halloween-night-2026-10-31.jpg":
    "chill-grill-halloween-night-2026-10-31",
  "pink-garden-galerias-padel-2026-10-17.jpg":
    "pink-garden-galerias-padel-2026-10-17",
  "galerias-padel-oceano-limpio-2026-11-28.jpg":
    "galerias-padel-oceano-limpio-2026-11-28",
  "petit-francois-halloween-2026-10-30.jpg":
    "petit-francois-halloween-2026-10-30",
  "petit-francois-canadian-thanksgiving-2026-10-12-en.jpg":
    "petit-francois-canadian-thanksgiving-2026-10-12-en",
  "petit-francois-canadian-thanksgiving-2026-10-12-es.jpg":
    "petit-francois-canadian-thanksgiving-2026-10-12-es",
  "petit-francois-canadian-thanksgiving-2026-10-12-fr.jpg":
    "petit-francois-canadian-thanksgiving-2026-10-12-fr",
  "twenty-disco-luis-brown-2026-10-30.jpg":
    "twenty-disco-luis-brown-2026-10-30",
  "gypsy-bowls-last-bowl-call-2026-10-03.jpg":
    "gypsy-bowls-last-bowl-call-2026-10-03",
  "iss-wizard-of-oz-2026-12-17.jpg": "iss-wizard-of-oz-2026-12-17",
  "iss-international-day-2026-10-17.jpg": "iss-international-day-2026-10-17",
  "hard-rock-baseball-game-day-2026-10-11.jpg":
    "hard-rock-baseball-game-day-2026-10-11",
  "coconuts-halloween-costume-contest-2026-10-31.jpg":
    "coconuts-halloween-costume-contest-2026-10-31",
  "twenty-disco-kiry-curu-2026-10-16.jpg": "twenty-disco-kiry-curu-2026-10-16",
  "ivan-garcia-eulogio-badia-2026-10-24-v2.jpg":
    "ivan-garcia-eulogio-badia-2026-10-24",
  "ivan-garcia-cafe-opera-codigo-clown-2026-10-31-v2.jpg":
    "ivan-garcia-cafe-opera-codigo-clown-2026-10-31",
  "fenate-2026-sala-ivan-garcia-v2.jpg": "fenate-2026-sala-ivan-garcia",
  "ann-soul-aura-cabarete-2026-10-15.jpg":
    "ann-soul-aura-cabarete-2026-10-15",
  "voyvoy-saturday-session-2026-10-17.jpg":
    "voyvoy-saturday-session-2026-10-17",
  "ambar-lounge-bandoleras-2026-10-16.jpg":
    "ambar-lounge-bandoleras-2026-10-16",
  "ambar-lounge-too-noise-2026-10-17.jpg":
    "ambar-lounge-too-noise-2026-10-17",
  "cedaky-mall-stand-solidario-2026-10-15.jpg":
    "cedaky-mall-stand-solidario-2026-10-15",
  "cedaky-mall-nutricion-pequenos-gigantes-2026-10-17-v2.jpg":
    "cedaky-mall-nutricion-pequenos-gigantes-2026-10-17",
  "fxs-exhibicion-carros-deportivos-2026-10-18.jpg":
    "fxs-exhibicion-carros-deportivos-2026-10-18",
  "cafe-meclao-rancho-catalina-2026-10-18.jpg":
    "cafe-meclao-rancho-catalina-2026-10-18",
  "cedaky-mall-feria-numismatica-2026-10-31.jpg":
    "cedaky-mall-feria-numismatica-2026-10-31",
  "cabarete-run-festival-after-run-2026-11-08.jpg":
    "cabarete-run-festival-after-run-2026-11-08",
  "cabarete-run-festival-5k-2026-11-08-v2.jpg":
    "cabarete-run-festival-5k-2026-11-08",
  "nova-detras-de-la-mascara-2026-10-16-sold-out.jpg":
    "nova-detras-de-la-mascara-2026-10-16",
  "la-lola-back-to-northside-2026-07-04.jpg":
    "la-lola-back-to-northside-2026-07-04",
  "ambar-lounge-emil-roman-2026-09-26.jpg": "ambar-lounge-emil-roman-2026-09-26",
  "finely-mirador-inauguracion-2026-09-25.jpg":
    "finely-mirador-inauguracion-2026-09-25",
  "cabarete-stand-up-vol-2-2026-10-24.jpg":
    "cabarete-stand-up-vol-2-2026-10-24",
  "hard-rock-the-king-mj-2026-09-19.jpg": "hard-rock-the-king-mj-2026-09-19",
  "geek-fest-rd-2026-09-20.jpg": "geek-fest-rd-2026-09-20",
  "festival-presidente-2026-10-03.jpg": "festival-presidente-2026-10-03",
  "el-colibri-atrevete-saturdays.jpg": "el-colibri-atrevete-saturdays",
  "pop-cinemas-week-2026-08-20.jpg": "pop-cinemas-week-2026-08-20",
  "pop-cinemas-week-2026-09-11.jpg": "pop-cinemas-week-2026-09-11",
  "pop-cinemas-week-2026-09-11-mall.jpg": "pop-cinemas-week-2026-09-11-mall",
  "petit-francois-friday-karaoke.jpg": "petit-francois-friday-karaoke",
  "chill-and-grill-sunday-bingo.jpg": "chill-and-grill-sunday-bingo",
  "chill-and-grill-saturday-karaoke.jpg": "chill-and-grill-saturday-karaoke",
  "flip-flop-happy-hour-schedule.jpg": "flip-flop-happy-hour-schedule",
  "flip-flop-nfl-sunday.jpg": "flip-flop-nfl-sunday",
  "costambar-beach-fitness.png": "costambar-beach-fitness",
  // Atléticos summer league — authentic Atléticos pitcher (athleticosPOP.png); copies below.
  "athleticosPOP.png": "atleticos-pp-vs-mangueros-2026-07-17",
  // ASA Survival Series — same flyer for all five Saturday VIP games.
  "asa-surviaval.jpeg": "ingest-asa-survival-series-cdf-vs-dracos-game-2",

  // --- Logo → action shot replacements ({eventId}.jpg from fetch) ---
  "cabarete-pilates-reformer.jpg": "cabarete-pilates-reformer",
  "ingest-18th-annual-cabarete-butterfly-effect.jpg":
    "ingest-18th-annual-cabarete-butterfly-effect",
  // Kayak action shot only — venue place photo is jamao-al-norte.jpg.
  "ingest-hidden-river-kayak-adventure.jpg":
    "ingest-hidden-river-kayak-adventure",
  "sea-horse-saturday-market-lawn-v2.jpg": "sea-horse-saturday-market-lawn-v2",
  "sea-horse-saturday-market-tents.jpg": "sea-horse-saturday-market-tents",
  "el-carey-wc2026.jpg": "el-carey-wc2026",
  "el-colibri-karaoke-battle-2026.jpg": "el-colibri-karaoke-battle-2026",
  "rumble-in-paradise-12.jpg": "rumble-in-paradise-12",
  "rumble-in-paradise-13.png": "rumble-in-paradise-13",
  "inicio-del-campamento-pp-2026.jpg": "inicio-del-campamento-pp-2026",
  "cabarete-classic-2026.jpg": "cabarete-classic-2026",

  // --- 2026 crawl: food & culture ---
  "paella-pop-el-pueblito-pan-v3.jpg": "paella-pop-el-pueblito",
  "paella-pop-el-pueblito-pan-v2.jpg": "paella-pop-el-pueblito",
  "paella-pop-el-pueblito-pan.jpg": "paella-pop-el-pueblito",
  "paella-pop-el-pueblito.jpg": "paella-pop-el-pueblito",
  "paella-pop-green-one.jpg": "paella-pop-green-one",
  // Filename bump — guests at the bar (empty dining room stays on the venue).
  "hms-valeria-spanish-saturday-guests.jpg": "hms-valeria-spanish-saturday-guests",
  // Filename bump — seated daytime table for Sunday 12–4 lunch.
  "hms-valeria-domingo-table.jpg": "hms-valeria-domingo-table",
  "rum-legacy-museum-daily.jpg": "rum-legacy-museum-daily",
  "la-confluencia-museum-daily.jpg": "la-confluencia-museum-daily",
  "gregorio-luperon-museum.jpg": "gregorio-luperon-museum",
  "macorix-house-of-rum-cellar.jpg": "macorix-house-of-rum",
  "casa-de-la-cultura-gallery-opening.jpg": "casa-de-la-cultura-gallery-opening",


  // --- Dominican-leaning venues / events (2026 curation) ---
  "cabarete-jazz-festival-2026.jpg": "cabarete-jazz-festival-2026",
  "jandy-ventura-legado-caballo-2026.jpg": "jandy-ventura-legado-caballo-2026",
  "natura-cabana-saturday-dining.jpg": "natura-cabana-saturday-dining",
  "el-parq-saturday-night.jpg": "el-parq-saturday-night",
  "el-parq-saturday-foodpark-day.jpg": "el-parq-saturday-foodpark-day",
  "plaza-independencia-weekend-culture.jpg": "plaza-independencia-weekend-culture",
  "el-parq-karaoke-thursday-shaka.jpg": "el-parq-karaoke-thursday",
  "el-parq-latin-friday-poster.png": "el-parq-latin-friday",
  "el-parq-latin-friday-v2.jpg": "el-parq-latin-friday",
  "el-parq-latin-friday-v3.jpg": "el-parq-latin-friday",
  "el-parq-latin-friday-v4.jpg": "el-parq-latin-friday",
  "ElChocoTuesdayLive.jpg": "parada-tipica-el-choco-tuesday-live",
  "puerto-plata-golf-classic-2026.jpg": "puerto-plata-golf-classic-2026",
  "cac-games-surf-playa-encuentro-2026.jpg": "cac-games-surf-playa-encuentro-2026",
  "puerto-plata-beach-soccer-2026-aerial.jpg":
    "puerto-plata-beach-soccer-2026",
  "puerto-plata-beach-soccer-2026.jpg": "puerto-plata-beach-soccer-2026",
  "sosua-10k-road-race-2026.jpg": "sosua-10k-road-race-2026",
  "puerto-plata-poker-experience-2026.jpg": "puerto-plata-poker-experience-2026",
  "aventurate-rd-2026.jpg": "aventurate-rd-2026",
  "todos-somos-luperon-2026-09-08.jpg": "todos-somos-luperon-2026-09-08",
  "imbert-mercedes-patronales-2026.jpg": "imbert-mercedes-patronales-2026",
  "guananico-san-miguel-patronales-2026.jpg":
    "guananico-san-miguel-patronales-2026",
  "la-chabola-wednesday-open-mic-pizza-live.jpg": "la-chabola-wednesday-open-mic",
  "groundzero-domingos-pal-pueblo.jpg": "groundzero-domingos-pal-pueblo",
  "groundzero-domingos-de-hookah.jpg": "groundzero-domingos-pal-pueblo",
  "groundzero-domingos-en-tarima.jpg": "groundzero-domingos-pal-pueblo",
  "groundzero-sabados-latinos.jpg": "groundzero-sabados-latinos",
  "groundzero-jueves-de-frias.jpg": "groundzero-jueves-de-frias",
  "groundzero-golden-night-2026-09-25.jpg": "groundzero-golden-night-2026-09-25",
  "groundzero-tivigunz-2026-10-04.jpg": "groundzero-tivigunz-2026-10-04",
  "groundzero-halloween-2026-10-30.jpg": "groundzero-halloween-2026-10-30",
  "groundzero-halloween-2026-10-30-v2.jpg": "groundzero-halloween-2026-10-30",

  // --- Original curated venue / attraction photos ---
  "LAXSunsetSessions.JPG": "lax-sunset-daily",

  "KiteBeachWindSession.JPG": "kite-beach-daily",
  "LAXFridayReggaeNight.JPG": "lax-reggae-friday",
  "VoramarFridayLive.jpg": "voramar-friday-live",
  "voramar-friday-live-poolside.jpg": "voramar-friday-live",
  "cheers-weekly-live.jpg": "cheers-weekly-live",
  "senor-rock-cadillac-bar.jpg": "senor-rock-cadillac-bar",

  "CremoSalsaFriday.jpg": "cremo-salsa-friday",
  "victrola-sabado-bailable.jpg": "victrola-sabado-bailable",
  "victrola-jueves-social.jpg": "victrola-jueves-social",
  "victrola-mojitos-friday.jpg": "victrola-mojitos-friday",
  "lokuras-pop-percusion-latina-2026-09-20.jpg":
    "lokuras-pop-percusion-latina-2026-09-20",
  "lokuras-pop-friday-karaoke-v2.jpg": "lokuras-pop-friday-karaoke",
  "nova-detras-de-la-mascara-2026-10-16.jpg":
    "nova-detras-de-la-mascara-2026-10-16",
  "camara-empresas-codigo-penal-2026-09-16.jpg":
    "camara-empresas-codigo-penal-2026-09-16",
  "luna-lounge-noche-de-exitos-2026-09-19.jpg":
    "luna-lounge-noche-de-exitos-2026-09-19",
  "ocean-world-terrace-la-fiera-tipica-2026-09-18.jpg":
    "ocean-world-terrace-la-fiera-tipica-2026-09-18",
  "rio-sonador-cierre-del-verano-2026-09-20.jpg":
    "rio-sonador-cierre-del-verano-2026-09-20",
  "ambar-lounge-reggaeton-2026-09-17.jpg": "ambar-lounge-reggaeton-2026-09-17",
  "ambar-lounge-bandoleras-2026-09-18.jpg":
    "ambar-lounge-bandoleras-2026-09-18",
  "ambar-lounge-bandoleras-2026-10-02.jpg":
    "ambar-lounge-bandoleras-2026-10-02",
  "ambar-lounge-bandoleras-2026-10-09.jpg":
    "ambar-lounge-bandoleras-2026-10-09",
  "ambar-lounge-gaby-luna-2026-10-03.jpg":
    "ambar-lounge-gaby-luna-2026-10-03",
  "ocean-world-terrace-deury-luciano-2026-10-16.jpg":
    "ocean-world-terrace-deury-luciano-2026-10-16",
  "ocean-world-terrace-old-school-2026-10-17.jpg":
    "ocean-world-terrace-old-school-2026-10-17",
  "ambar-lounge-adrian-tineo-2026-09-19.jpg":
    "ambar-lounge-adrian-tineo-2026-09-19",
  "meclao-retro-party-2026-09-19.jpg": "meclao-retro-party-2026-09-19",
  "cigar-town-karaoke-ladies-night-2026-09-19.jpg":
    "cigar-town-karaoke-ladies-night-2026-09-19",
  "cigar-town-martes-sensorial.jpg": "cigar-town-martes-sensorial",
  "voyvoy-saturday-session-bay.jpg": "voyvoy-saturday-session-bay",
  "voyvoy-soft-reopening-sunset-2026-10-09.jpg":
    "voyvoy-soft-reopening-sunset-2026-10-09",
  "voyvoy-soft-reopening-saturday-2026-10-10.jpg":
    "voyvoy-soft-reopening-saturday-2026-10-10",
  "voyvoy-soft-reopening-sunday-2026-10-11.jpg":
    "voyvoy-soft-reopening-sunday-2026-10-11",
  "voyvoy-dominican-night-flow-dance-2026-10-27.jpg":
    "voyvoy-dominican-night-flow-dance-2026-10-27",
  "voyvoy-dominican-night-flow-dance-weekly.jpg":
    "voyvoy-dominican-night-flow-dance-weekly",
  "voyvoy-dominican-night-flow-dance-weekly-v2.jpg":
    "voyvoy-dominican-night-flow-dance-weekly",
  "rebeca-duque-aura-2026-10-29.jpg": "rebeca-duque-aura-2026-10-29",
  "tiki-bar-catamaran-party-2026-12-05.jpg":
    "tiki-bar-catamaran-party-2026-12-05",
  "tiki-bar-catamaran-party-2026-12-05-v2.jpg":
    "tiki-bar-catamaran-party-2026-12-05",
  "tiki-bar-catamaran-party-2026-12-05-v3.jpg":
    "tiki-bar-catamaran-party-2026-12-05",
  "voyvoy-halloween-session-2026-10-31.jpg":
    "voyvoy-halloween-session-2026-10-31",
  "aura-beach-club-lunes-especiales.jpg": "aura-beach-club-lunes-especiales",
  "aura-beach-club-miercoles-margaritas.jpg":
    "aura-beach-club-miercoles-margaritas",
  "cisco-vengo-social-heartz-aura-2026-09-25.jpg":
    "cisco-vengo-social-heartz-aura-2026-09-25",
  "el-cuarteto-terrible-zona-acapella-2026-09-27-flyer.jpg":
    "el-cuarteto-terrible-zona-acapella-2026-09-27",
  "natura-sunbar-special-sunset-sounds-2026-09-24.jpg":
    "natura-sunbar-special-sunset-sounds-2026-09-24",
  "kaovanny-natura-cabana-2026-09-26.jpg": "kaovanny-natura-cabana-2026-09-26",
  "kaovanny-agua-natura-cabana-2026-11-28.jpg": "kaovanny-agua-natura-cabana-2026-11-28",
  "kaovanny-hard-rock-2026-11-20.jpg": "kaovanny-hard-rock-2026-11-20",
  "elias-serulle-villa-taina-2026-10-24.jpg":
    "elias-serulle-villa-taina-2026-10-24",
  "natura-cabana-jazz-ensemble-2026-10-03.jpg":
    "natura-cabana-jazz-ensemble-2026-10-03",
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-01.jpg":
    "natura-sunbar-sunset-sounds-em-zayd-2026-10-01",
  "natura-sunbar-sunset-sounds-hyper-2026-10-08.jpg":
    "natura-sunbar-sunset-sounds-hyper-2026-10-08",
  "natura-sunbar-sunset-sounds-aldenkings-2026-10-15.jpg":
    "natura-sunbar-sunset-sounds-aldenkings-2026-10-15",
  "village-festival-fundraiser-villa-cocomar-2026-10-18.jpg":
    "village-festival-fundraiser-villa-cocomar-2026-10-18",
  "disney-dream-taino-bay-2026-10-06.jpg": "disney-dream-taino-bay-2026-10-06",
  "taino-bay-village-daily-lazy-river.jpg": "taino-bay-village-daily",
  "natura-market-2026-10-04.jpg": "natura-market-2026-10-04",
  "natura-market-2026-11-01.jpg": "natura-market-2026-11-01",
  "natura-market-2027-01-03.jpg": "natura-market-2027-01-03",
  "disco-club-domingo-de-calle.jpg": "disco-club-domingo-de-calle",
  "licor-lab-car-show-2026-10-10.jpg": "licor-lab-car-show-2026-10-10",
  "nueve-bingo-friday.jpg": "nueve-bingo-friday",
  "nueve-jueves-despecho.jpg": "nueve-jueves-despecho",
  "vibes-night-live-voramar-2026-10-02-v2.jpg":
    "vibes-night-live-voramar-2026-10-02",
  "dj-ronald-voramar-2026-10-23.jpg": "dj-ronald-voramar-2026-10-23",
  "kaovanny-agua-el-carey-2026-10-02.jpg": "kaovanny-agua-el-carey-2026-10-02",
  "chiche-almonte-zona-acapella-2026-10-04.jpg":
    "chiche-almonte-zona-acapella-2026-10-04",
  "camara-almuerzo-codigo-penal-2026-10-22-v2.jpg":
    "camara-almuerzo-codigo-penal-2026-10-22",
  "teleferico-inicio-obras-2026-10-03.jpg":
    "teleferico-inicio-obras-2026-10-03",
  "serenade-dominican-night-villa-taina-weekly.jpg":
    "serenade-dominican-night-villa-taina-weekly",
  "serenade-mongolian-night-villa-taina-weekly-v3.jpg":
    "serenade-mongolian-night-villa-taina-weekly",
  "serenade-bbq-night-villa-taina-weekly.jpg":
    "serenade-bbq-night-villa-taina-weekly",
  "luna-lounge-jueves-karaoke-weekly.jpg": "luna-lounge-jueves-karaoke-weekly",
  "luna-lounge-jueves-karaoke-weekly-v2.jpg":
    "luna-lounge-jueves-karaoke-weekly",
  "hard-rock-rising-final-local-2026-09-23.jpg":
    "hard-rock-rising-final-local-2026-09-23",
  "ojo-equinoccio-neon-party-2026-09-25.jpg":
    "ojo-equinoccio-neon-party-2026-09-25",
  "sosua-food-market-dj-one-d-2026-09-25.jpg":
    "sosua-food-market-dj-one-d-2026-09-25",
  "sosua-food-market-dj-henry-2026-10-02.jpg":
    "sosua-food-market-dj-henry-2026-10-02",
  "sosua-food-market-oktoberfest-tropical-2026-10-17.jpg":
    "sosua-food-market-oktoberfest-tropical-2026-10-17",
  "sosua-food-market-halloween-cine-2026-10-31.jpg":
    "sosua-food-market-halloween-cine-2026-10-31",
  "sosua-food-market-daily-patio.jpg": "sosua-food-market-daily",
  "ocean-world-terrace-karaoke-wednesday.jpg":
    "ocean-world-terrace-karaoke-wednesday",
  "la-lola-dj-one-d-feriado-2026-09-24.jpg":
    "la-lola-dj-one-d-feriado-2026-09-24",
  "aura-halloween-party-2026-10-31-v2.jpg": "aura-halloween-party-2026-10-31",
  "la-lola-noche-de-nenas-blanco-2026-09-25.jpg":
    "la-lola-noche-de-nenas-blanco-2026-09-25",
  "cigar-town-eddy-almonte-2026-09-26.jpg": "cigar-town-eddy-almonte-2026-09-26",
  "joaquin-sanchez-rancho-catalina-2026-09-27.jpg":
    "joaquin-sanchez-rancho-catalina-2026-09-27",
  "hard-rock-descubre-sosua-2026-09-26.jpg":
    "hard-rock-descubre-sosua-2026-09-26",
  "trolley-descubre-sosua-2026-09-26.jpg": "trolley-descubre-sosua-2026-09-26",
  "eat-street-market-ocean-one-2026-09-27.jpg":
    "eat-street-market-ocean-one-2026-09-27",
  "aldo-sax-casa-caribe-2026-09-24.jpg": "aldo-sax-casa-caribe-2026-09-24",
  "sovereign-sister-summit-2026-11-04.jpg":
    "sovereign-sister-summit-2026-11-04",

  "feria-ganadera-el-cupey-2026.jpg": "feria-ganadera-el-cupey-2026",
  "templo-de-las-americas-daily.jpg": "templo-de-las-americas-daily",
  "sosua-jewish-museum-hours-facade.jpg": "sosua-jewish-museum-hours",
  "nueve-sabados-bailables.jpg": "nueve-sabados-bailables",
  "nueve-sabados-bailables-v2.jpg": "nueve-sabados-bailables",
  "nueve-80s-90s-por-siempre-2026-10-24.jpg":
    "nueve-80s-90s-por-siempre-2026-10-24",
  "nueve-80s-90s-por-siempre-2026-10-24-mixtape.jpg":
    "nueve-80s-90s-por-siempre-2026-10-24",
  "nueve-80s-90s-por-siempre-2026-10-24-disyoquey.jpg":
    "nueve-80s-90s-por-siempre-2026-10-24",
  "cheo-almonte-grand-prix-2026-09-25.jpg":
    "cheo-almonte-grand-prix-2026-09-25",
  "grand-prix-sabado-bailable.jpg": "grand-prix-sabado-bailable",
  "grand-prix-jueves-stripper-show.jpg": "grand-prix-jueves-stripper-show",
  "lizandro-diaz-grand-prix-2026-10-02.jpg":
    "lizandro-diaz-grand-prix-2026-10-02",
  "el-goldito-de-oro-grand-prix-2026-10-09.jpg":
    "el-goldito-de-oro-grand-prix-2026-10-09",
  "fiesta-halloween-grand-prix-2026-10-30.jpg":
    "fiesta-halloween-grand-prix-2026-10-30",
  "pop-cinemas-week-2026-10-08-mall.jpg":
    "pop-cinemas-week-2026-10-08-mall",
  "pop-cinemas-week-2026-10-08-grin.jpg":
    "pop-cinemas-week-2026-10-08-grin",
  "sosua-neon-party-dj-marlon-2026-10-24.jpg":
    "sosua-neon-party-dj-marlon-2026-10-24",
  "el-cuervo-hideout-popup-2026-10-16.jpg":
    "el-cuervo-hideout-popup-2026-10-16",
  "hideout-miercoles-rock-en-espanol.jpg":
    "hideout-miercoles-rock-en-espanol",
  "allison-sade-aura-2026-09-17.jpg": "allison-sade-aura-2026-09-17",
  "francesca-aura-2026-10-01.jpg": "francesca-aura-2026-10-01",
  "ocean-world-terrace-karaoke-encuentro-2026-09-16.jpg":
    "ocean-world-terrace-singing-talent-2026-09-16",
  "duo-maryem-rancho-catalina-2026-09-20.jpg":
    "duo-maryem-rancho-catalina-2026-09-20",
  "cigar-town-acustico-humos-2026-08-14.jpg":
    "cigar-town-acustico-humos-2026-08-14",
  "cigar-town-acustico-humos.jpg": "cigar-town-acustico-humos",
  "chill-and-grill-bingo-terrace.jpg": "chill-and-grill-bingo-terrace",
  "CremoBohemianWednesday.jpg": "cremo-bohemian-wednesday",
  "CremoKaraokeSaturday.jpg": "cremo-karaoke-saturday",
  "BigLeesWeekendMusic.jpg": "big-lees-weekend-music",
  "espadrillas.jpeg": "ingest-make-authentic-espadrilles-in-puerto-plata",
  "feriaartesanal.jpg": "feria-artesanal-verano-2026",
  "ocean-world-daily.jpg": "ocean-world-daily",
  "terraza-ocean-world-evenings.jpg": "terraza-ocean-world-evenings",
  "terraza-ocean-world-evenings-marina.jpg": "terraza-ocean-world-evenings",
  "Damajagua.jpeg": "charcos-damajagua-daily",
  // Filename bump — Wikimedia ramparts + visitors (not the tiny aerial clone).
  "fortaleza-san-felipe-ramparts.jpg": "fortaleza-san-felipe-ramparts",
  "museoambar.jpeg": "museo-ambar-weekdays",
  "teleferico.jpeg": "teleferico-puerto-plata-daily",
  "cayoarena.jpeg": "cayo-arena-tours-daily",
  // Filename bump — landscape pink-alley walk (not the tiny crowded-arch JPEG).
  "paseo-dona-blanca-pink-walk.jpg": "paseo-dona-blanca-pink-walk",
  "callesombrillas.jpeg": "calle-sombrillas-daily",
  "calle-sombrillas-umbrella-walk.jpg": "calle-sombrillas-umbrella-walk",
  "letrero-pop.jpg": "letrero-puerto-plata-daily",
  "funcity.jpeg": "fun-city-daily",
  "monkeyland.jpeg": "monkeyland-puerto-plata-daily",
  "outback-safari.jpeg": "outback-safari-daily",
  "PlayaDoradaSummerFest.JPG": "puerto-plata-carnaval-2026",
  "love-does-cocktails-solidarity-2026-09-04.jpg":
    "love-does-cocktails-solidarity-2026-09-04",
  "waterfront-playa-alicia-sunset-dining.jpg":
    "waterfront-playa-alicia-sunset-dining",
  "waterfront-playa-alicia-friday-jazz.jpg":
    "waterfront-playa-alicia-friday-jazz",
  "rio-sonador-finca-papirucho.jpg": "rio-sonador-finca-papirucho",
  "sunset-grill-velero-beachfront-dining.jpg":
    "sunset-grill-velero-beachfront-dining",
  "sunset-grill-velero-sushi-nights-patio.jpg":
    "sunset-grill-velero-sushi-nights",
  "charco-los-militares-daily.jpg": "charco-los-militares-daily",
  "la-rejoya-trek.jpg": "la-rejoya-trek",
  "rio-martinico-sosua.jpg": "rio-martinico-sosua",
  "flip-flop-live-sports-bar-tvs.jpg": "flip-flop-live-sports-bar-tvs",
  "flip-flop-wing-wednesday.jpg": "flip-flop-wing-wednesday",
  "flip-flop-wing-wednesday-v2.jpg": "flip-flop-wing-wednesday-v2",
  "flip-flop-monday-happy-hour.jpg": "flip-flop-monday-happy-hour",
  "flip-flop-nfl-sunday.jpg": "flip-flop-nfl-sunday",
  "flip-flop-nfl-thursday.jpg": "flip-flop-nfl-thursday",
  "trolley-party-saturday.jpg": "trolley-party-saturday",
  "castillo-mundo-king-daily.jpg": "castillo-mundo-king-daily",
  "castillo-mundo-king-daily-towers.jpg": "castillo-mundo-king-daily",
  "castillo-mundo-king-daily-facade.jpg": "castillo-mundo-king-daily",
  "castillo-mundo-king-daily-entrance.jpg": "castillo-mundo-king-daily",
  "castillo-mundo-king-daily-gallery-hall.jpg": "castillo-mundo-king-daily",
  "castillo-mundo-king-daily-gods-of-art.jpg": "castillo-mundo-king-daily",
  "castillo-mundo-king-daily-sculptures.jpg": "castillo-mundo-king-daily",
  "castillo-mundo-king-daily-stone-head.jpg": "castillo-mundo-king-daily",
  "castillo-mundo-king-daily-carved-bed.jpg": "castillo-mundo-king-daily",
  "meclao-parranda-navidena-2026-12-05.jpg":
    "meclao-parranda-navidena-2026-12-05",
  "kiandy-ranch-luis-vargas-navidad-2026-12-27.jpg":
    "kiandy-ranch-luis-vargas-navidad-2026-12-27",
  "kiandy-ranch-luis-vargas-navidad-2026-12-27-hermanos-lopez.jpg":
    "kiandy-ranch-luis-vargas-navidad-2026-12-27-hermanos-lopez",
  "chameleon-sunday-obsession-deeway-2026-12-13.jpg":
    "chameleon-sunday-obsession-deeway-2026-12-13",
  "chameleon-rey-navidad-monarka-2026-12-27.jpg":
    "chameleon-rey-navidad-monarka-2026-12-27",
  "ambar-lounge-carlos-rivera-2026-12-12.jpg":
    "ambar-lounge-carlos-rivera-2026-12-12",
  "ambar-lounge-reggaeton-la-residencia-2026-12-17-v2.jpg":
    "ambar-lounge-reggaeton-la-residencia-2026-12-17",
  "chameleon-navidad-muy-r-soky-2026-12-20.jpg":
    "chameleon-navidad-muy-r-soky-2026-12-20",
  "toscana-nightclub-jacob-henriquez-2026-12-19.jpg":
    "toscana-nightclub-jacob-henriquez-2026-12-19",
  "toscana-nightclub-jacob-henriquez-2026-12-19-v2.jpg":
    "toscana-nightclub-jacob-henriquez-2026-12-19",
  "tef-grooves-natura-cabana-2026-12-19.jpg":
    "tef-grooves-natura-cabana-2026-12-19",
  "voyvoy-saturday-session-2026-12-19.jpg":
    "voyvoy-saturday-session-2026-12-19",
  "voyvoy-saturday-session-2026-12-19-v2.jpg":
    "voyvoy-saturday-session-2026-12-19",
  "voyvoy-saturday-session-2026-12-26.jpg":
    "voyvoy-saturday-session-2026-12-26",
  "voyvoy-saturday-session-2026-12-26-v2.jpg":
    "voyvoy-saturday-session-2026-12-26",
  "toscana-nightclub-grinch-soky-luna-2026-12-26.jpg":
    "toscana-nightclub-grinch-soky-luna-2026-12-26",
  "voyvoy-nye-randall-2026-12-31.jpg": "voyvoy-nye-randall-2026-12-31",
  "groundzero-musica-sobre-ruedas-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-2026-12-20",
  "groundzero-musica-sobre-ruedas-la-maqui-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-la-maqui-2026-12-20",
  "groundzero-musica-sobre-ruedas-el-baritico-hd-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-el-baritico-hd-2026-12-20",
  "groundzero-musica-sobre-ruedas-el-murcielago-hd-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-el-murcielago-hd-2026-12-20",
  "groundzero-musica-sobre-ruedas-la-lucada-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-la-lucada-2026-12-20",
  "groundzero-musica-sobre-ruedas-team-ciencia-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-team-ciencia-2026-12-20",
  "groundzero-musica-sobre-ruedas-the-candy-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-the-candy-2026-12-20",
  "groundzero-musica-sobre-ruedas-punto-40-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-punto-40-2026-12-20",
  "twenty-disco-bellakeo-yeffrey-estrella-2026-12-19.jpg":
    "twenty-disco-bellakeo-roger-santana-2026-12-19",
  "ruta-navidena-plaza-independencia-2026-12-17.jpg":
    "ruta-navidena-plaza-independencia-2026-12-17",
  "hard-rock-nick-levesque-cavalier-son-2026-12-18.jpg":
    "hard-rock-nick-levesque-cavalier-son-2026-12-18",
  "puerto-plata-beach-soccer-cup-2027.jpg":
    "puerto-plata-beach-soccer-cup-2027",
  "hideout-christmas-edition-jhon-parra-2026-12-19.jpg":
    "hideout-christmas-edition-jhon-parra-2026-12-19",
  "la-quinta-rosa-goals-girlies-2027-01-09.jpg":
    "la-quinta-rosa-goals-girlies-2027-01-09",
  "moa-cabrera-rancho-catalina-2026-12-20.jpg":
    "moa-cabrera-rancho-catalina-2026-12-20",
  "meclao-feliz-navidad-sebastian-crozz-2026-12-24.jpg":
    "meclao-feliz-navidad-sebastian-crozz-2026-12-24",
  "sambalu-christmas-eve-cafe-meclao-2026-12-24.jpg":
    "sambalu-christmas-eve-cafe-meclao-2026-12-24",
  "front-loop-tyson-soul-saturdays.jpg": "front-loop-tyson-soul-saturdays",
  "meclao-navidad-pal-pueblo-gaby-luna-2026-12-25.jpg":
    "meclao-navidad-pal-pueblo-gaby-luna-2026-12-25",
};

/** Same venue, same photo — copy after primary sync. */
const SAME_VENUE_COPIES = [
  // El Batey salsa vs weekend nightlife now have distinct heroes.
  // Ojo / open mic / LAX headlines use dedicated assets (not salsa social or sunset).
  // Voy Voy: do NOT clone Monday dining onto Saturday — unique band / flyer heroes.
  // Del Oro Sat listing reuses the weekday tour-counter hero via event-images.ts.
  ["vivonte-cigar-factory-weekdays.jpg", "vivonte-cigar-factory-saturday"],
  ["asa-surviaval.jpeg", "ingest-asa-survival-series-cdf-vs-dracos-game-1"],
  ["asa-surviaval.jpeg", "ingest-asa-survival-series-cdf-vs-dracos-game-3"],
  ["asa-surviaval.jpeg", "ingest-asa-survival-series-cdf-vs-dracos-game-4"],
  ["asa-surviaval.jpeg", "ingest-asa-survival-series-cdf-vs-dracos-game-5"],
  // Atléticos home slate — same authentic team photo until per-game authentic shots land.
  ["athleticosPOP.png", "atleticos-pp-vs-capitanes-2026-07-11"],
  ["athleticosPOP.png", "atleticos-pp-vs-mineros-2026-07-31"],
  ["athleticosPOP.png", "atleticos-pp-vs-granjeros-2026-08-02"],
  ["athleticosPOP.png", "atleticos-pp-vs-bravos-2026-08-07"],
  ["athleticosPOP.png", "atleticos-pp-vs-reales-2026-08-09"],
  ["athleticosPOP.png", "atleticos-pp-vs-arroceros-2026-08-22"],
  ["athleticosPOP.png", "atleticos-pp-vs-capitanes-2026-08-28"],
  ["athleticosPOP.png", "atleticos-pp-vs-reales-2026-09-19"],
];

/** popevent-images filename → venue slug (copied to public/venues/). */
const FILE_TO_VENUE_SLUG = {
  "terraza-isla-puerto-plata.jpg": "terraza-isla-puerto-plata",
  "pregame-roof-puerto-plata.jpg": "pregame-roof-puerto-plata",
  "casa-tuva-cabarete.jpg": "casa-tuva-cabarete",
  "casa-tuva-playa-chiquita.jpg": "casa-tuva-cabarete",
  "cedaky-mall.jpg": "cedaky-mall",
  "baseballpark.png": "parque-jose-briceno",
  "asa-surviaval.jpeg": "club-deportivo-fantastico",
  "la-casita-de-papi-awning.jpg": "la-casita-de-papi-awning",
  // Filename bump — venue page was reusing the Sunset Sessions deck photo.
  "lax-cabarete-bar.jpg": "lax-cabarete-bar",
  "el-cocotazo-cafe-deck.jpg": "el-cocotazo-cafe-deck",
  // Place shot of the main pool; day-pass listing uses the swim-up bar instead.
  "iberostar-waves-costa-dorada.jpg": "iberostar-waves-costa-dorada",
  "cofresi-palm-beach-spa.jpg": "cofresi-palm-beach-spa",
  "crazy-lobster-maimon.jpg": "crazy-lobster-maimon",
  "don-limon-venue.jpeg": "don-limon-cofresi",
  // Filename bump — POP on-site entrance sign crop (garden dining stays on the event).
  "los-tres-cocos-cofresi-entrance-sign.jpg": "los-tres-cocos-cofresi",
  "hotel-ocean-winds-facade.jpg": "hotel-ocean-winds-facade",
  // Filename bump after replacing a tiny shared dolphin-jump JPEG.
  "ocean-world-park.jpg": "ocean-world-park",
  // Filename bump — Tennis Club patio (Saturday Market flyer/action stay on the event).
  "sea-horse-ranch-tennis-club.jpg": "sea-horse-ranch-tennis-club",
  // POP-supplied — The Beach Club ocean terrace (distinct from Tennis Club / market lawn).
  "the-beach-club-sea-horse-terrace.jpg": "the-beach-club-sea-horse-terrace",
  // Filename bump — night entrance (Cadillac bar stays on the live listing).
  "senor-rock-playa-dorada-entrance.jpg": "senor-rock-playa-dorada-entrance",
  // Filename bump — Kite Beach school patio (official kite jump stays on the event).
  "liquid-blue-cabarete-beach.jpg": "liquid-blue-cabarete-beach",
  // Venue: stage+arch place shot (Wikimedia). Concerts use night hero; weekday uses bowl.
  "anfiteatro-la-puntilla-stage.jpg": "anfiteatro-la-puntilla-stage",
  // Filename bump — daytime Malecón promenade (not night open-air stage).
  "malecon-puerto-plata-promenade.jpg": "malecon-puerto-plata-promenade",
  // Filename bump — daytime street-facing bar (not the Saturday live stage).
  "smileys-bar-sosua-daytime.jpg": "smileys-bar-sosua-daytime",
  // Filename bump — busy pub bar (not the Wednesday live stage).
  "finish-line-sosua-bar.jpg": "finish-line-sosua-bar",
  "d-classico-sosua-daytime.jpg": "d-classico-sosua-daytime",
  // El Batey venue card is the walkable Pedro Clisante restaurant-and-bar strip —
  // not Plaza García / Entrada, not the nightlife event shot.
  "el-batey-pedro-clisante-strip.jpg": "el-batey-pedro-clisante-strip",
  "parque-las-flores-sosua-plaza.jpg": "parque-las-flores-sosua-plaza",
  // Authentic Voyvoy bar interior; Saturday uses dedicated event heroes (see FILE_TO_EVENT_ID).
  "voyvoy-cabarete-bar.jpg": "voyvoy-cabarete-bar",
  // Filename bump — beach patio / umbrellas / bay place shot.
  "voyvoy-cabarete-beach.jpg": "voyvoy-cabarete-beach",
  "drifter-cabarete-sunset.jpg": "drifter-cabarete-sunset",
  // Filename bump — daytime dining room (not the weekly live-music still).
  "cheers-bar-sosua-dining.jpg": "cheers-bar-sosua-dining",
  // Dining/bar interior — distinct filename so browsers don't keep the old concert-stock URL.
  "castaways-sosua-dining.jpg": "castaways-sosua-dining",
  // Filename bumps — place shots (food stills stay on the event listings).
  "paella-pop-el-pueblito-patio.jpg": "paella-pop-el-pueblito-patio",
  "paella-pop-el-pueblito-sign.jpg": "paella-pop-el-pueblito-sign",
  "paella-pop-green-one-resort.jpg": "paella-pop-green-one-resort",
  "plaza-independencia.jpg": "plaza-independencia",
  "plaza-juan-brugal-licorlab.jpg": "plaza-juan-brugal",
  // Filename bump — plaza gazebo aerial (welcome sign stays on the patronales event).
  "plaza-sanchez-imbert-park.jpg": "plaza-sanchez-imbert-park",
  "rincon-caliente-guananico.jpg": "rincon-caliente-guananico",
  "el-parq-cabarete-foodpark.jpg": "el-parq-cabarete-foodpark",
  // Filename bump — Latin Disco Club interior (disco ball / lit floor).
  "disco-club-brugal-interior.jpg": "disco-club-brugal-interior",
  "natura-cabana-recepcion.jpg": "natura-cabana-recepcion",
  // Filename bump — full orange Victorian facade (clearer than palm-obstructed prior).
  "casa-de-la-cultura-facade-v2.jpg": "casa-de-la-cultura-facade-v2",
  // Blue JackTar's decorated event space; keep the Jandy photo for its event card.
  "bjt-detail.jpg": "blue-jacktar-playa-dorada",
  // Real El Choco Sosúa night patio (Sosúa News); Tuesday live uses ElChocoTuesdayLive.jpg.
  "parada-tipica-el-choco.jpg": "parada-tipica-el-choco",
  "puerto-plata-golf-classic-2026.jpg": "playa-dorada-golf",
  "cac-games-surf-playa-encuentro-2026.jpg": "playa-encuentro",
  "puerto-plata-beach-soccer-2026.jpg": "playa-los-charamicos",
  // Filename bump — tiki bar interior (pizza stays on Wednesday open mic).
  "la-chabola-bar.jpg": "la-chabola-bar",
  // Filename bump — branded lounge (Domingos Pal Pueblo flyer stays on the event).
  "ground-zero-disco-lounge.jpg": "ground-zero-disco-lounge",
  "aurabeach.jpg": "aura-beach-club-cabarete",
  "macorix-house-of-rum.jpg": "macorix-house-of-rum",
  // Filename bump — POP-supplied group at oval Del Oro facade (shop stays on the event).
  "del-oro-chocolate-factory-facade-v2.jpg": "del-oro-chocolate-factory-facade",
  "del-oro-chocolate-factory-facade.jpg": "del-oro-chocolate-factory-facade",
  "espadrillas.jpeg": "handmade-the-brand",
  // Filename bump — Wikimedia lawn + flags (event uses the visitors/ramparts shot).
  "fortaleza-san-felipe-bastion.jpg": "fortaleza-san-felipe-bastion",
  "paseo-de-db.jpg": "paseo-dona-blanca",
  "letrero-pop.jpg": "letrero-puerto-plata",
  "elcareyrestaurant.webp": "el-carey-puerto-plata",
  "victrola-037.jpg": "victrola-037",
  "cigar-town-pop.jpg": "cigar-town-pop",
  "ocean-one-cabarete-pool.jpg": "ocean-one-cabarete",
  // Filename bump — official Lifestyle Tropical pool (Ocean World sign stays off this venue).
  "vip-beach-lifestyles-tropical.jpg": "vip-beach-lifestyles-tropical",
  // Filename bump — POP facade with Pingüi + Piña Colada signs (patio kept as alternate place shot).
  "pingui-bar-facade.jpg": "pingui-bar-facade",
  "pingui-bar-patio.jpg": "pingui-bar-patio",
  "pingui-bar-tiki.jpg": "pingui-bar-tiki",
  "gran-ventana-beach-resort.jpg": "gran-ventana-beach-resort",
  // Filename bumps after replacing flyer / logo / park-aerial stand-ins.
  "meclao-rooftop-exterior-dusk.jpg": "meclao-rooftop-exterior-dusk",
  "meclao-rooftop-lounge.jpg": "meclao-rooftop-lounge",
  "kviar-costa-dorada-floor.jpg": "kviar-costa-dorada-floor",
  "playa-cofresi-beach.jpg": "playa-cofresi-beach",
  "laguna-sov-kids-park.jpg": "laguna-sov-kids-park",
  "santa-fe-sov-pools.jpg": "santa-fe-sov-pools",
  "restaurant-maria-sov-terrace.jpg": "restaurant-maria-sov-terrace",
  // Filename bump — POP photo of the Bar 39 palapa and 39 sign.
  "bar-39-sosua-palapa.jpg": "bar-39-sosua-palapa",
  "playa-sosua-shore.jpg": "playa-sosua-shore",
  // Filename bump — POP aerial of Sosúa Bay (editor-provided; carousel badge cropped).
  "playa-sosua-aerial-bay.jpg": "playa-sosua",
  "calle-sombrillas-umbrella-street-v2.jpg": "calle-sombrillas",
  "puente-la-guinea-v2.jpg": "puente-la-guinea",
  "playa-riviera.jpg": "playa-riviera",
  "el-colibri-hotel-pool-v2.jpg": "el-colibri-hotel",
  "bollywood-bliss-sosua.jpg": "bollywood-bliss-sosua",
  "aruma-lounge-sosua.jpg": "aruma-lounge-sosua",
  "ed-salon-de-eventos.jpg": "ed-salon-de-eventos",
  "kite-street-pop-chichiguas.jpg": "kite-street-pop",
  "long-beach-puerto-plata.jpg": "long-beach-puerto-plata",
  "estadio-leonel-placido.jpg": "estadio-leonel-placido",
  "zona-acapella-club.jpg": "zona-acapella-club",
  "vinoteca-wine-house.jpg": "vinoteca-wine-house",
  "pop-cinemas-playa-dorada.jpg": "pop-cinemas-playa-dorada",
  // Filename bump — daytime bistro + sign (not the tall tiki-torch dinner).
  "le-petit-francois-bistro.jpg": "le-petit-francois-bistro",
  "costambar-beach-fitness.png": "playa-costambar",
  "love-does-sosua.jpg": "love-does-sosua",
  // Filename bump — palapa-to-deck (sunset terrace stays on the dining event).
  "waterfront-playa-alicia-palapa.jpg": "waterfront-playa-alicia-palapa",
  // Filename bump — finca campsite (log crossing stays on the river event).
  "finca-papirucho-glamping.jpg": "finca-papirucho-glamping",
  "sunset-grill-velero-beachfront-dining.jpg": "sunset-grill-velero",
  "charco-los-militares-daily.jpg": "charco-los-militares",
  "la-rejoya-trek.jpg": "la-rejoya",
  "rio-martinico-sosua.jpg": "rio-martinico",
  // Place shot of the river corridor — distinct from the kayak action listing.
  "jamao-al-norte.jpg": "jamao-al-norte",
  // Filename bump — yellow-steps entrance (live-sports listing keeps the homepage still).
  "flip-flop-sports-bar-sosua-yellow-steps.jpg":
    "flip-flop-sports-bar-sosua-yellow-steps",
  "lokuras-pop-interior.jpg": "lokuras-pop-interior",
  "nova-salud-bienestar-facade.jpg": "nova-salud-bienestar-facade",
  "camara-comercio-puerto-plata-facade.jpg":
    "camara-comercio-puerto-plata-facade",
  "luna-lounge-lcb-facade.jpg": "luna-lounge-lcb-facade",
  "ivan-garcia-teatro-escuela-facade.jpg":
    "ivan-garcia-teatro-escuela-facade",
  "ambar-lounge-pop-lounge.jpg": "ambar-lounge-pop-lounge",
  // Filename bump — editor interior lounge floor with globe chandeliers.
  "ambar-lounge-pop-interior-v4.jpg": "ambar-lounge-pop-interior-v4",
  // Filename bump — dining terrace with floral arch + valley/ocean view.
  "rancho-catalina-puerto-plata-terrace-dining.jpg":
    "rancho-catalina-puerto-plata-terrace-dining",
  "aura-beach-club-cabarete-entrance.jpg": "aura-beach-club-cabarete-entrance",
  "hotel-voramar-sosua-pool.jpg": "hotel-voramar-sosua-pool",
  "trolley-city-tours-party-bus.jpg": "trolley-city-tours-party-bus",
  "hotel-villa-taina-pool.jpg": "hotel-villa-taina-pool",
  "villa-cocomar-pool.jpg": "villa-cocomar-pool",
  "galerias-padel-club-courts.jpg": "galerias-padel-club-courts",
  "el-mirador-de-finely-balcony.jpg": "el-mirador-de-finely-balcony",
  "sosua-food-market-entrance.jpg": "sosua-food-market-entrance",
  "sosua-jewish-museum-facade.jpg": "sosua-jewish-museum-facade",
  "templo-de-las-americas.jpg": "templo-de-las-americas",
  "nueve-puerto-plata.jpg": "nueve-puerto-plata",
  "grand-prix-puerto-plata.jpg": "grand-prix-puerto-plata",
  "the-hideout-puerto-plata-v2.jpg": "the-hideout-puerto-plata",
  "cabarete-boxing-club-ring.jpg": "cabarete-boxing-club-ring",
  "escuela-bellas-artes-puerto-plata-interior.jpg":
    "escuela-bellas-artes-puerto-plata",
  "green-one-sports-bar-pool.jpg": "green-one-sports-bar",
  "esd-european-school-bombita-courtyard.jpg": "esd-european-school-bombita",
  "chameleon-sport-bar-entrance.jpg": "chameleon-sport-bar-entrance",
  "pedro-santana-sus-dias-contados-2026-11-24.jpg":
    "pedro-santana-sus-dias-contados-2026-11-24",
  "ambar-lounge-bandoleras-2026-11-13.jpg": "ambar-lounge-bandoleras-2026-11-13",
  "ambar-lounge-carlos-rivera-2026-11-14.jpg": "ambar-lounge-carlos-rivera-2026-11-14",
  "ambar-lounge-darvin-estrella-2026-11-21.jpg":
    "ambar-lounge-darvin-estrella-2026-11-21",
  "ambar-lounge-reggaeton-la-residencia-2026-12.jpg":
    "ambar-lounge-reggaeton-la-residencia-2026-12-03",
  "twenty-disco-adrian-tineo-darwin-estrella-2026-11-14.jpg":
    "twenty-disco-adrian-tineo-darwin-estrella-2026-11-14",
  "twenty-disco-money-heist-2026-11-21.jpg":
    "twenty-disco-money-heist-2026-11-21",
  "twenty-disco-money-heist-felix-fire-2026-11-21.jpg":
    "twenty-disco-money-heist-felix-fire-2026-11-21",
  "twenty-disco-money-heist-la-paulina-2026-11-21.jpg":
    "twenty-disco-money-heist-la-paulina-2026-11-21",
  "twenty-disco-money-heist-jhunior-2026-11-21.jpg":
    "twenty-disco-money-heist-jhunior-2026-11-21",
  "twenty-disco-money-heist-masiory-2026-11-21.jpg":
    "twenty-disco-money-heist-masiory-2026-11-21",
  "twenty-disco-money-heist-papi-cejas-2026-11-21.jpg":
    "twenty-disco-money-heist-papi-cejas-2026-11-21",
  "disco-club-gogo-dancers-2026-11-19.jpg":
    "disco-club-gogo-dancers-2026-11-19",
  "chiche-almonte-vinoteca-2026-11-28.jpg":
    "chiche-almonte-vinoteca-2026-11-28",
  "montellano-gran-dia-de-campo-2026-11-21.jpg":
    "montellano-gran-dia-de-campo-2026-11-21",
  "docean-bar-la-insuperable-2026-12-25.jpg":
    "docean-bar-la-insuperable-2026-12-25",
  "docean-bar-el-prodigio-2026-12-26.jpg": "docean-bar-el-prodigio-2026-12-26",
  "docean-bar-el-prodigio-2026-12-26-v2.jpg": "docean-bar-el-prodigio-2026-12-26",
  "037-bar-meneo-agapito-2026-11-28.jpg": "037-bar-meneo-agapito-2026-11-28",
  "evolution-2ble-k-bujia-planton-2026-12-19.jpg":
    "evolution-2ble-k-bujia-planton-2026-12-19",
  "evolution-2ble-k-bujia-planton-2026-12-19-v2.jpg":
    "evolution-2ble-k-bujia-planton-2026-12-19",
  "los-primos-noche-de-perreo-dj-flaco-2026-11-28.jpg":
    "los-primos-noche-de-perreo-dj-flaco-2026-11-28",
  "tiki-bar-retromix-poche-jaquez-2026-11-28.jpg":
    "tiki-bar-retromix-poche-jaquez-2026-11-28",
  "hard-rock-karaoke-wednesday-v2.jpg": "hard-rock-karaoke-wednesday",
  "hard-rock-route-5-live-2026-12-05.jpg": "hard-rock-route-5-live-2026-12-05",
  "hard-rock-route-5-live-2026-12-05-v2.jpg": "hard-rock-route-5-live-2026-12-05",
  "hard-rock-morir-sonando-2026-12-12.jpg": "hard-rock-morir-sonando-2026-12-12",
  "hard-rock-tribute-arjona-sebastian-alarcon-2027-02-13.jpg":
    "hard-rock-tribute-arjona-sebastian-alarcon-2027-02-13",
  "hard-rock-trio-los-panchos-alisha-2027-02-14.jpg":
    "hard-rock-trio-los-panchos-alisha-2027-02-14",
  "isabela-food-fest-el-nene-amenazzy-2026-12-19.jpg":
    "isabela-food-fest-el-nene-amenazzy-2026-12-19",
  "aqualia-kids-rave-host-2026-12-26.jpg": "aqualia-kids-rave-host-2026-12-26",
  "aqualia-kids-rave-host-2026-12-19-incluye.jpg":
    "aqualia-kids-rave-host-2026-12-26",
  "aqualia-kids-rave-host-2026-12-19-info.jpg":
    "aqualia-kids-rave-host-2026-12-26",
  "spotland-fit-fusion-night-volumen-2-2026-12-03.jpg":
    "spotland-fit-fusion-night-volumen-2-2026-12-03",
  "spotland-fit-fusion-night-volumen-2-2026-12-03-v2.jpg":
    "spotland-fit-fusion-night-volumen-2-2026-12-03",
  "salsa-sobre-las-olas-anfiteatro-2026-12-05.jpg":
    "salsa-sobre-las-olas-anfiteatro-2026-12-05",
  "salsa-sobre-las-olas-anfiteatro-2026-12-05-v2.jpg":
    "salsa-sobre-las-olas-anfiteatro-2026-12-05",
  "twenty-disco-colmadon-2026-11-29.jpg":
    "twenty-disco-colmadon-2026-11-29",
  "popart-festival-arte-urbano-2026-12-03.jpg":
    "popart-festival-arte-urbano-2026-12-03",
  "latin-disco-welcome-christmas-2026-12-04.jpg":
    "latin-disco-welcome-christmas-2026-12-04",
  "latin-disco-welcome-christmas-2026-12-04-v2.jpg":
    "latin-disco-welcome-christmas-2026-12-04",
  "latin-disco-welcome-christmas-2026-12-04-v3.jpg":
    "latin-disco-welcome-christmas-2026-12-04",
  "latin-disco-welcome-christmas-2026-12-04-violet.jpg":
    "latin-disco-welcome-christmas-2026-12-04",
  "latin-disco-welcome-christmas-2026-12-04-violet-v2.jpg":
    "latin-disco-welcome-christmas-2026-12-04",
  "renovacion-navidad-libros-colores-2026-12-05.jpg":
    "renovacion-navidad-libros-colores-2026-12-05",
  "renovacion-navidad-libros-colores-2026-12-05-v2.jpg":
    "renovacion-navidad-libros-colores-2026-12-05",
  "la-quinta-rosa-gingerbread-house-2026-12-17.jpg":
    "la-quinta-rosa-gingerbread-house-2026-12-17",
  "don-limon-3-anos-aniversario-2026-12-19.jpg":
    "don-limon-3-anos-aniversario-2026-12-19",
  "don-limon-3-anos-aniversario-2026-12-19-v2.jpg":
    "don-limon-3-anos-aniversario-2026-12-19",
  "jose-flash-party-runner-charamicos-2026-12-26.jpg":
    "jose-flash-party-runner-charamicos-2026-12-26",
  "jose-flash-party-runner-charamicos-2026-12-26-v2.jpg":
    "jose-flash-party-runner-charamicos-2026-12-26",
  "jose-flash-party-runner-charamicos-2026-12-26-v3.jpg":
    "jose-flash-party-runner-charamicos-2026-12-26",
  "037-lizandro-diaz-banda-tipica-2026-12-06.jpg":
    "037-lizandro-diaz-banda-tipica-2026-12-06",
  "037-lizandro-diaz-banda-tipica-2026-12-06-v2.jpg":
    "037-lizandro-diaz-banda-tipica-2026-12-06",
  "037-lizandro-diaz-banda-tipica-2026-12-06-v3.jpg":
    "037-lizandro-diaz-banda-tipica-2026-12-06",
  "hard-rock-nye-hits-2026-12-31.jpg": "hard-rock-nye-hits-2026-12-31",
  "santa-fe-nye-2026-12-31.jpg": "santa-fe-nye-2026-12-31",
  "santa-fe-nye-2026-12-31-v2.jpg": "santa-fe-nye-2026-12-31",
  "santa-fe-nye-2026-12-31-v3.jpg": "santa-fe-nye-2026-12-31",
  "aura-girls-in-glow-up-2026-12-05.jpg": "aura-girls-in-glow-up-2026-12-05",
  "sociedad-cultural-renovacion-library.jpg":
    "sociedad-cultural-renovacion-library",
  "sociedad-cultural-renovacion-reading-room.jpg":
    "sociedad-cultural-renovacion-reading-room",
  "aura-alice-wonderland-2026-11-14.jpg": "aura-alice-wonderland-2026-11-14",
  // Keep -v2 in dest so sync never recreates the retired IG-chrome URL.
  "casa-arte-sosua-morphy-legado-2026-11-14-v2.jpg":
    "casa-arte-sosua-morphy-legado-2026-11-14-v2",
  "hard-rock-anne-live-2026-11-14.jpg": "hard-rock-anne-live-2026-11-14",
  "hard-rock-magica-navidad-2026-12-19.jpg":
    "hard-rock-magica-navidad-2026-12-19",
  "aura-galactic-nights-christoo-2026-11-28.jpg":
    "aura-galactic-nights-christoo-2026-11-28",
  "hard-rock-allison-sade-2026-11-27.jpg": "hard-rock-allison-sade-2026-11-27",
  "ocean-world-terrace-rubio-manon-2026-12-04.jpg":
    "ocean-world-terrace-rubio-manon-2026-12-04",
  "toscana-nightclub-gran-apertura-2026-12-04-v2.jpg":
    "toscana-nightclub-gran-apertura-2026-12-04",
  "toscana-nightclub-gran-apertura-2026-12-04-v3.jpg":
    "toscana-nightclub-gran-apertura-2026-12-04",
  "toscana-nightclub-gran-apertura-2026-12-04-v4.jpg":
    "toscana-nightclub-gran-apertura-2026-12-04",
  "toscana-nightclub-jacob-henriquez-2026-12-05.jpg":
    "toscana-nightclub-jacob-henriquez-2026-12-05",
  "toscana-nightclub-jacob-henriquez-2026-12-05-v2.jpg":
    "toscana-nightclub-jacob-henriquez-2026-12-05",
  "chameleon-sunday-on-fire-yosma-2026-11-15.jpg":
    "chameleon-sunday-on-fire-yosma-2026-11-15",
  "chameleon-vibras-party-monarka-2026-11-22.jpg":
    "chameleon-vibras-party-monarka-2026-11-22",
  "goddess-francesca-samuele-2026-11-27-v2.jpg":
    "goddess-francesca-samuele-2026-11-27",
  "latin-disco-semaforo-yeffrey-estrella-2026-11-20.jpg":
    "latin-disco-semaforo-yeffrey-estrella-2026-11-20",
  "latin-disco-white-party-flaco-mc-2026-11-27.jpg":
    "latin-disco-white-party-flaco-mc-2026-11-27",
  "casa-balcon-cooltura-mexico-eterno-2026-11-20-v2.jpg":
    "casa-balcon-cooltura-mexico-eterno-2026-11-20",
  "chameleon-mananitas-kreizy-k-2026-12-05.jpg":
    "chameleon-mananitas-kreizy-k-2026-12-05",
  "isabela-food-fest-la-perversa-2026-12-18.jpg":
    "isabela-food-fest-la-perversa-2026-12-18",
  "groundzero-omega-2026-12-18.jpg": "groundzero-omega-2026-12-18",
  "groundzero-omega-2026-12-18-v2.jpg": "groundzero-omega-2026-12-18",
  "groundzero-gala-night-love-love-2026-11-29.jpg":
    "groundzero-gala-night-love-love-2026-11-29",
  "groundzero-gala-night-love-love-2026-11-29-junier-melo.jpg":
    "groundzero-gala-night-love-love-2026-11-29",
  "hecho-aqui-cabarete-2026-11-21.jpg": "hecho-aqui-cabarete-2026-11-21",
  "hecho-aqui-cabarete-2026-11-21-v2.jpg": "hecho-aqui-cabarete-2026-11-21",
  "hecho-aqui-cabarete-2026-11-21-v3.jpg": "hecho-aqui-cabarete-2026-11-21",
  "voyvoy-saturday-session-2026-11-21.jpg":
    "voyvoy-saturday-session-2026-11-21",
  "aura-gatsby-by-the-sea-nye-2026-12-31.jpg":
    "aura-gatsby-by-the-sea-nye-2026-12-31",
  "punto-frio-reapertura-gta-monarka-2026-11-21.jpg":
    "punto-frio-reapertura-gta-monarka-2026-11-21",
  "grand-prix-caballitos-2026-11-20.jpg":
    "grand-prix-caballitos-2026-11-20",
  "meclao-sabado-latino-dj-choco-2026-11-21.jpg":
    "meclao-sabado-latino-dj-choco-2026-11-21",
  "surfskate-fest-encuentro-2026-12-11.jpg":
    "surfskate-fest-encuentro-2026-12-11",
  "cab-skateboarding-mini-ramp-jam-2026-12-12.jpg":
    "cab-skateboarding-mini-ramp-jam-2026-12-12",
  "motion-by-the-ocean-encuentro-2026-12-13.jpg":
    "motion-by-the-ocean-encuentro-2026-12-13",
  "lokuras-pop-melvin-swing-2026-12-13.jpg":
    "lokuras-pop-melvin-swing-2026-12-13",
  "ya-habibi-grand-opening-2026-12-15.jpg":
    "ya-habibi-grand-opening-2026-12-15",
  "lokuras-pop-caballitos-padre-jr-2026-12-06.jpg":
    "lokuras-pop-caballitos-padre-jr-2026-12-06",
  "lokuras-pop-caballitos-padre-jr-2026-12-06-v2.jpg":
    "lokuras-pop-caballitos-padre-jr-2026-12-06",
  "terraza-isla-caballitos-mao-2026-12-04.jpg":
    "terraza-isla-caballitos-mao-2026-12-04",
  "twenty-disco-pijama-christmas-2026-12-04.jpg":
    "twenty-disco-pijama-christmas-2026-12-04",
  "twenty-disco-pijama-dj-yosma-2026-12-11.jpg":
    "twenty-disco-pijama-dj-yosma-2026-12-11",
  "estudio-crea-open-house-hecho-aqui-2026-12-12.jpg":
    "estudio-crea-open-house-hecho-aqui-2026-12-12",
  "isabela-food-fest-dj-coca-2026-12-18.jpg":
    "isabela-food-fest-dj-coca-2026-12-18",
  "isabela-food-fest-dj-dobstim-2026-12-19.jpg":
    "isabela-food-fest-dj-dobstim-2026-12-19",
  "beyond-the-moon-ibiza-lounge-2026-12-18.jpg":
    "beyond-the-moon-ibiza-lounge-2026-12-18",
  "aura-cigar-night-2026-12-12.jpg": "aura-cigar-night-2026-12-12",
  "aura-younjosh-marley-nye-2026-12-31-v2.jpg":
    "aura-younjosh-marley-nye-2026-12-31",
  "steven-cafe-tj-johnson-2026-12-24.jpg":
    "steven-cafe-tj-johnson-2026-12-24",
  "altos-afterwork-roger-santana-2026-12-11.jpg":
    "altos-afterwork-roger-santana-2026-12-11",
  "meclao-dembow-reggaeton-junier-lockward-2026-12-11.jpg":
    "meclao-dembow-reggaeton-junier-lockward-2026-12-11",
  "twenty-disco-sabado-de-velocidad-2026-12-12.jpg":
    "twenty-disco-sabado-de-velocidad-2026-12-12",
  "punto-frio-domingo-monarka-2026-12-13.jpg":
    "punto-frio-domingo-monarka-2026-12-13",
  "nueve-very-merry-mahjong-2026-12-16.jpg":
    "nueve-very-merry-mahjong-2026-12-16",
  "pregame-roof-welcome-christmas-2026-12-16.jpg":
    "pregame-roof-welcome-christmas-2026-12-16",
  "el-kaoba-cabarete-a-traves-de-sus-ojos-2026-12-16.jpg":
    "el-kaoba-cabarete-a-traves-de-sus-ojos-2026-12-16",
  "twenty-disco-bellakeo-roger-santana-2026-12-19.jpg":
    "twenty-disco-bellakeo-roger-santana-2026-12-19",
  "twenty-disco-bellakeo-roger-santana-2026-12-19-v2.jpg":
    "twenty-disco-bellakeo-roger-santana-2026-12-19",
  "twenty-disco-bellakeo-gaby-luna-2026-12-19.jpg":
    "twenty-disco-bellakeo-roger-santana-2026-12-19",
  "twenty-disco-bellakeo-gaby-luna-2026-12-19-v2.jpg":
    "twenty-disco-bellakeo-roger-santana-2026-12-19",
  "isabela-food-fest-dj-pau-morales-2026-12-20.jpg":
    "isabela-food-fest-dj-pau-morales-2026-12-20",
  "voyvoy-friday-vibes-allison-sade-2026-12-18.jpg":
    "voyvoy-friday-vibes-allison-sade-2026-12-18",
  "ambar-lounge-reggaeton-la-residencia-2026-12-17-v2.jpg":
    "ambar-lounge-reggaeton-la-residencia-2026-12-17",
  "chameleon-navidad-muy-r-soky-2026-12-20.jpg":
    "chameleon-navidad-muy-r-soky-2026-12-20",
  "toscana-nightclub-jacob-henriquez-2026-12-19.jpg":
    "toscana-nightclub-jacob-henriquez-2026-12-19",
  "toscana-nightclub-jacob-henriquez-2026-12-19-v2.jpg":
    "toscana-nightclub-jacob-henriquez-2026-12-19",
  "tef-grooves-natura-cabana-2026-12-19.jpg":
    "tef-grooves-natura-cabana-2026-12-19",
  "voyvoy-saturday-session-2026-12-19.jpg":
    "voyvoy-saturday-session-2026-12-19",
  "voyvoy-saturday-session-2026-12-19-v2.jpg":
    "voyvoy-saturday-session-2026-12-19",
  "voyvoy-saturday-session-2026-12-26.jpg":
    "voyvoy-saturday-session-2026-12-26",
  "voyvoy-saturday-session-2026-12-26-v2.jpg":
    "voyvoy-saturday-session-2026-12-26",
  "toscana-nightclub-grinch-soky-luna-2026-12-26.jpg":
    "toscana-nightclub-grinch-soky-luna-2026-12-26",
  "voyvoy-nye-randall-2026-12-31.jpg": "voyvoy-nye-randall-2026-12-31",
  "groundzero-musica-sobre-ruedas-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-2026-12-20",
  "groundzero-musica-sobre-ruedas-la-maqui-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-la-maqui-2026-12-20",
  "groundzero-musica-sobre-ruedas-el-baritico-hd-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-el-baritico-hd-2026-12-20",
  "groundzero-musica-sobre-ruedas-el-murcielago-hd-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-el-murcielago-hd-2026-12-20",
  "groundzero-musica-sobre-ruedas-la-lucada-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-la-lucada-2026-12-20",
  "groundzero-musica-sobre-ruedas-team-ciencia-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-team-ciencia-2026-12-20",
  "groundzero-musica-sobre-ruedas-the-candy-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-the-candy-2026-12-20",
  "groundzero-musica-sobre-ruedas-punto-40-2026-12-20.jpg":
    "groundzero-musica-sobre-ruedas-punto-40-2026-12-20",
  "twenty-disco-bellakeo-yeffrey-estrella-2026-12-19.jpg":
    "twenty-disco-bellakeo-roger-santana-2026-12-19",
  "ruta-navidena-plaza-independencia-2026-12-17.jpg":
    "ruta-navidena-plaza-independencia-2026-12-17",
  "hard-rock-nick-levesque-cavalier-son-2026-12-18.jpg":
    "hard-rock-nick-levesque-cavalier-son-2026-12-18",
  "puerto-plata-beach-soccer-cup-2027.jpg":
    "puerto-plata-beach-soccer-cup-2027",
  "vaca-sagrada-cafe-meclao-lisbeth-naar-2026-12-19.jpg":
    "vaca-sagrada-cafe-meclao-lisbeth-naar-2026-12-19",
  "hard-rock-mj-tribute-dance-2026-12-11.jpg":
    "hard-rock-mj-tribute-dance-2026-12-11",
  "hard-rock-destino-montaner-2026-12-19.jpg":
    "hard-rock-destino-montaner-2026-12-19",
  "voyvoy-trivia-thursday.jpg": "voyvoy-trivia-thursday",
  "rancho-catalina-tarde-santa-2026-12-12.jpg":
    "rancho-catalina-tarde-santa-2026-12-12",
  "rancho-catalina-tarde-santa-2026-12-12-v2.jpg":
    "rancho-catalina-tarde-santa-2026-12-12",
  "calentamiento-aguinaldo-veragua-2026-12-13.jpg":
    "calentamiento-aguinaldo-veragua-2026-12-13",
  "mi-campito-rebels-gran-party-navideno-2026-12-27.jpg":
    "mi-campito-rebels-gran-party-navideno-2026-12-27",
  "mi-campito-bar-piscina.jpg": "mi-campito-bar-piscina",
  "voyvoy-saturday-session-2026-11-28.jpg":
    "voyvoy-saturday-session-2026-11-28",
  "voyvoy-saturday-session-2026-12-05.jpg":
    "voyvoy-saturday-session-2026-12-05",
  "vinoteca-meneo-agapito-2026-12-19.jpg":
    "vinoteca-meneo-agapito-2026-12-19",
  "ambar-lounge-finetazo-carlos-rodriguez-2026-12-05.jpg":
    "ambar-lounge-finetazo-carlos-rodriguez-2026-12-05",
  "fortaleza-san-felipe-noche-larga-museos-navidad-2026-12-04.jpg":
    "fortaleza-san-felipe-noche-larga-museos-navidad-2026-12-04",
  "voyvoy-yvonne-band-alain-auclair-2026-12-11.jpg":
    "voyvoy-yvonne-band-alain-auclair-2026-12-11",
  "evolution-de-contrabando-dj-ricky-2026-12-04.jpg":
    "evolution-de-contrabando-dj-ricky-2026-12-04",
  "rancho-catalina-nye-2026-12-31.jpg": "rancho-catalina-nye-2026-12-31",
  "parada-choco-manilos-band-2026-12-08.jpg":
    "parada-choco-manilos-band-2026-12-08",
  "parada-choco-manilos-band-2026-12-08-v2.jpg":
    "parada-choco-manilos-band-2026-12-08",
  "tiki-bar-flowdance-2026-12-04.jpg": "tiki-bar-flowdance-2026-12-04",
  "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25.jpg":
    "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25",
  "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25-v2.jpg":
    "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25",
  "estudio-crea-cabarete-lounge.jpg": "estudio-crea-cabarete",
  "estudio-crea-cabarete-lounge-v2.jpg": "estudio-crea-cabarete",
  "estudio-crea-cabarete-lounge-v3.jpg": "estudio-crea-cabarete",
  "ibiza-lounge-cabarete-patio.jpg": "ibiza-lounge-cabarete",
  "kibayo-cabarete-entrance.jpg": "kibayo-cabarete",
  "ashley-bar-and-lounge-luperon-interior.jpg":
    "ashley-bar-and-lounge-luperon-interior",
  "ashley-bar-and-lounge-luperon-exterior.jpg":
    "ashley-bar-and-lounge-luperon-exterior",
  "brasero-brazilian-steakhouse-exterior.jpg":
    "brasero-brazilian-steakhouse-exterior",
  "brasero-brazilian-steakhouse-interior.jpg":
    "brasero-brazilian-steakhouse-interior",
  "teeva-golf-eatery-lounge.jpg": "teeva-golf-eatery-lounge",
  "bomba-texaco-imbert.jpg": "bomba-texaco-imbert",
  "crew-heaven-restaurant-facade.jpg": "crew-heaven-restaurant",
  "ya-habibi-cabarete-screens.jpg": "ya-habibi-cabarete",
  "steven-cafe-sosua-sunset.jpg": "steven-cafe-sosua",
  "steven-cafe-sosua-patio.jpg": "steven-cafe-sosua",
  "voyvoy-sunday-open-mic-v3.jpg": "voyvoy-sunday-open-mic",
  "voyvoy-sunday-open-mic-v4.jpg": "voyvoy-sunday-open-mic",
  "voyvoy-sunday-open-mic-v5.jpg": "voyvoy-sunday-open-mic",
  "natura-cabana-yoga-daily-v2.jpg": "natura-cabana-yoga-daily",

  "tiki-bar-cabarete.jpg": "tiki-bar-cabarete",
  "xanadu-resort-hodelpa.jpg": "xanadu-resort-hodelpa",
  "jl-coaching-center-puerto-plata.jpg": "jl-coaching-center-puerto-plata",
  "aqualia-kids-ball-pit.jpg": "aqualia-kids",
  "aquagym-costambar.jpg": "aquagym-costambar",
  "aquagym-costambar-v2.jpg": "aquagym-costambar",
  "los-mangos-costambar.jpg": "los-mangos-costambar",
  "parque-municipal-villa-isabela.jpg": "parque-municipal-villa-isabela",
  "docean-bar-villa-isabela.jpg": "docean-bar-villa-isabela",
  "los-primos-disco-bar-maimon-dj-booth.jpg": "los-primos-disco-bar-maimon",
  "evolution-disco-club-san-marcos.jpg": "evolution-disco-club-san-marcos",
  "los-guaos-veragua-field.jpg": "los-guaos-veragua",
  "punto-frio-life-bar-interior.jpg": "punto-frio-life-bar",
  "serie-121-villa-isabela.jpg": "serie-121-villa-isabela",
  "parque-de-la-libertad.jpg": "parque-de-la-libertad",
  "parque-de-la-libertad-v2.jpg": "parque-de-la-libertad",
  "the-grounds-cafe.jpg": "the-grounds-cafe",
  "plaza-40-interior.jpg": "plaza-40",
  "altos-afterwork-puerto-plata-patio.jpg": "altos-afterwork-puerto-plata",
  "el-kaoba-cabarete-facade.jpg": "el-kaoba-cabarete",
  "vaca-sagrada-puerto-plata-patio.jpg": "vaca-sagrada-puerto-plata",
  "front-loop-cabarete.jpg": "front-loop-cabarete",
  "kiandy-ranch-villa-isabela.jpg": "kiandy-ranch-villa-isabela",
  "d-monchi-disco-bar-lounge.jpg": "d-monchi-disco-bar",
  "castillo-mundo-king-facade.jpg": "castillo-mundo-king-facade",
  "037-bar-restaurant-entrance.jpg": "037-bar-restaurant",
  "goddess-la-diosa-cabarete-v2.jpg": "goddess-la-diosa-cabarete",
  "goddess-la-diosa-cabarete-v3.jpg": "goddess-la-diosa-cabarete",
  "goddess-la-diosa-cabarete-lounge.jpg": "goddess-la-diosa-cabarete",
  "sociedad-cultural-renovacion-library.jpg":
    "sociedad-cultural-renovacion-library",
  "sociedad-cultural-renovacion-reading-room.jpg":
    "sociedad-cultural-renovacion-reading-room",
  "klok-smoke-bar-interior.jpg": "klok-smoke-bar",
  "klok-smoke-bar-interior-v2.jpg": "klok-smoke-bar",
  "chameleon-la-mas-doll-2026-12-19.jpg":
    "chameleon-la-mas-doll-2026-12-19",
  "ivan-garcia-concierto-sinfonico-2026-11-19.jpg":
    "ivan-garcia-concierto-sinfonico-2026-11-19",
  "evolution-viernes-contrabandista-weekly.jpg":
    "evolution-viernes-contrabandista-weekly",
  "isabela-food-fest-carlos-el-gusto-2026-12-18.jpg":
    "isabela-food-fest-carlos-el-gusto-2026-12-18",
  "malecon-empanadas.jpg": "malecon-empanadas",
  "waterworks-sosua.jpg": "waterworks-sosua",
  "evolution-papy-crish-2026-11-14.jpg": "evolution-papy-crish-2026-11-14",
  "evolution-papy-crish-2026-11-14-v2.jpg":
    "evolution-papy-crish-2026-11-14",
  "ojo-latin-thursdays-ninafrika-v2.jpg": "ojo-latin-night-thursday",
  "ojo-latin-thursdays-ninafrika-v3.jpg": "ojo-latin-night-thursday",
  "ojo-pal-mambo-tuesday-v2.jpg": "ojo-pal-mambo-tuesday",
  "ojo-pal-mambo-tuesday-v3.jpg": "ojo-pal-mambo-tuesday",
  "twenty-disco-kreizy-k-2026-12-05.jpg": "twenty-disco-kreizy-k-2026-12-05",
  "la-lola-dancing-weekend-2026-11-13.jpg": "la-lola-dancing-weekend-2026-11-13",
  "tyson-band-aura-2026-11-12.jpg": "tyson-band-aura-2026-11-12",
  "bachata-colmado-cabarete-2026-11-27.jpg":
    "bachata-colmado-cabarete-2026-11-27",
  "pregame-roof-domino-sessions-weekly.jpg":
    "pregame-roof-domino-sessions-weekly",
  "ojo-noche-latina-back-to-bachata-2026-11-12-v2.jpg":
    "ojo-noche-latina-back-to-bachata-2026-11-12",
  "twenty-disco-friday-lirol-j-2026-11-13.jpg":
    "twenty-disco-friday-lirol-j-2026-11-13",
  "twenty-disco-ladies-night-2026-11-26.jpg":
    "twenty-disco-ladies-night-2026-11-26",
  "twenty-disco-friday-junier-lockward-2026-11-27.jpg":
    "twenty-disco-friday-junier-lockward-2026-11-27",
  "twenty-disco-flashback-2017-2026-11-28.jpg":
    "twenty-disco-flashback-2017-2026-11-28",
  "fortaleza-san-felipe-encendido-luces-azules-2026-11-13.jpg":
    "fortaleza-san-felipe-encendido-luces-azules-2026-11-13",
  "fortaleza-san-felipe-conversatorio-25-noviembre-2026-11-30.jpg":
    "fortaleza-san-felipe-conversatorio-25-noviembre-2026-11-30",
  "spotland-fit-fusion-night-volumen-2-2026-11-18.jpg":
    "spotland-fit-fusion-night-volumen-2-2026-11-18",
};

if (!existsSync(sourceDir)) {
  console.log("popevent-images/ not found — skipping sync");
  process.exit(0);
}

mkdirSync(destDir, { recursive: true });

const files = readdirSync(sourceDir);
let copied = 0;
let skipped = 0;

function destExtension(filename) {
  const dot = filename.lastIndexOf(".");
  return dot >= 0 ? filename.slice(dot).toLowerCase() : ".jpg";
}

function hasCommittedImage(path) {
  try {
    return existsSync(path) && statSync(path).size > 1024;
  } catch {
    return false;
  }
}

async function writeDest(resolvedSrc, dest, ext) {
  if (/\.jpe?g$/i.test(ext)) {
    await sharp(resolvedSrc)
      .rotate()
      .resize(1200, null, { withoutEnlargement: true })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(dest);
    return;
  }
  copyFileSync(resolvedSrc, dest);
}

async function syncOne(filename, eventId, targetDir = destDir) {
  const src = join(sourceDir, filename);
  const match = existsSync(src)
    ? filename
    : files.find((f) => f.toLowerCase() === filename.toLowerCase());
  if (!match) {
    console.warn(`missing source: ${filename}`);
    return;
  }
  const resolvedSrc = join(sourceDir, match);
  const ext = destExtension(resolvedSrc);
  const dest = join(targetDir, `${eventId}${ext}`);
  const rel = targetDir === destDir ? "events" : "venues";
  if (!forceSync && hasCommittedImage(dest)) {
    skipped++;
    return;
  }
  await writeDest(resolvedSrc, dest, ext);
  copied++;
  console.log(`${filename} → ${rel}/${eventId}${ext}`);
}

for (const [filename, eventId] of Object.entries(FILE_TO_EVENT_ID)) {
  await syncOne(filename, eventId);
}

for (const [filename, eventId] of SAME_VENUE_COPIES) {
  await syncOne(filename, eventId);
}

mkdirSync(venuesDir, { recursive: true });
for (const [filename, venueSlug] of Object.entries(FILE_TO_VENUE_SLUG)) {
  await syncOne(filename, venueSlug, venuesDir);
}

console.log(
  `Synced ${copied} image(s) (${skipped} kept committed${forceSync ? ", FORCE_IMAGE_SYNC" : ""})`,
);
