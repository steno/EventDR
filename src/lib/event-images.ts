/** Maps seed event ids to image files under /public/events (synced from popevent-images). */
import type { Locale } from "@/i18n/config";
import { getAppVersion } from "./app-version";
import { isOptimizableImageSrc } from "./optimizable-image";
import { getVenueImageUrl } from "./venue-images";

const EVENT_IMAGE_FILES: Record<string, string> = {
  "ultra-infinity-natalija-tumpej-thursdays-weekly": "ultra-infinity-natalija-tumpej-thursdays.jpg",
  "ultra-infinity-nick-levesque-wednesdays-weekly": "ultra-infinity-nick-levesque-wednesdays.jpg",
  "ultra-infinity-francesca-samu-fridays-weekly": "ultra-infinity-francesca-samu-fridays.jpg",
  "voyvoy-saturday-session-2026-12-12":
    "voyvoy-saturday-session-2026-12-12.jpg",
  "drifter-dj-kinue-2026-12-12": "drifter-dj-kinue-2026-12-12.jpg",
  "francesca-samuele-natura-cabana-2026-12-12":
    "francesca-samuele-natura-cabana-2026-12-12.jpg",
  "disco-club-hot-night-gogo-2026-12-10":
    "disco-club-hot-night-gogo-2026-12-10-v2.jpg",
  "aura-cavalier-son-2026-12-10": "aura-cavalier-son-2026-12-10.jpg",
  "sea-horse-cavalier-son-2026-12-12": "sea-horse-cavalier-son-2026-12-12.jpg",
  "cabarete-boxing-sparring-fury-joshua-2026-12-11":
    "cabarete-boxing-sparring-fury-joshua-2026-12-11.jpg",
  "cedaky-mago-gody-navidad-2026-12-12":
    "cedaky-mago-gody-navidad-2026-12-12.jpg",
  "serie-121-dj-demente-2026-12-12": "serie-121-dj-demente-2026-12-12.jpg",
  // Filename bump — prior hero file was wrongly saved as the Narciso flyer.
  "toscana-rey-kruz-2026-12-13": "toscana-rey-kruz-2026-12-13-v2.jpg",
  "exploring-nights-el-grupaso-2026-12-16":
    "exploring-nights-el-grupaso-2026-12-16.jpg",
  "exploring-nights-edward-louder-2026-12-18":
    "exploring-nights-edward-louder-2026-12-18.jpg",
  "037-bar-narciso-2026-12-18": "037-bar-narciso-2026-12-18.jpg",
  "efata-music-show-2026-12-18": "efata-music-show-2026-12-18.jpg",
  "nueve-game-night-wednesdays": "nueve-game-night-wednesdays.jpg",
  "la-quinta-rosa-gingerbread-house-2026-12-17":
    "la-quinta-rosa-gingerbread-house-2026-12-17.jpg",
  "don-limon-3-anos-aniversario-2026-12-19":
    "don-limon-3-anos-aniversario-2026-12-19-v2.jpg",
  "jose-flash-party-runner-charamicos-2026-12-26":
    "jose-flash-party-runner-charamicos-2026-12-26-v3.jpg",
  "037-lizandro-diaz-banda-tipica-2026-12-06":
    "037-lizandro-diaz-banda-tipica-2026-12-06-v3.jpg",
  "hard-rock-nye-hits-2026-12-31":
    "hard-rock-nye-hits-2026-12-31-v2.jpg",
  "latin-disco-welcome-christmas-2026-12-04":
    "latin-disco-welcome-christmas-2026-12-04-v3.jpg",
  "renovacion-navidad-libros-colores-2026-12-05":
    "renovacion-navidad-libros-colores-2026-12-05-v2.jpg",
  "twenty-disco-colmadon-2026-11-29":
    "twenty-disco-colmadon-2026-11-29.jpg",
  "popart-festival-arte-urbano-2026-12-03":
    "popart-festival-arte-urbano-2026-12-03.jpg",
  "parada-choco-enrico-aperitivo-2026-11-24":
    "parada-choco-enrico-aperitivo-2026-11-24-v2.jpg",
  "manny-ultimo-del-ano-2026-12-07":
    "manny-ultimo-del-ano-2026-12-07.jpg",
  "hecho-aqui-hill-van-gogh-2026-11-29":
    "hecho-aqui-hill-van-gogh-2026-11-29.jpg",
  "disco-club-gogo-dancers-2026-11-26":
    "disco-club-gogo-dancers-2026-11-26-v2.jpg",
  "natura-cabana-thanksgiving-josh-sax-2026-11-26":
    "natura-cabana-thanksgiving-josh-sax-2026-11-26.jpg",
  "novias-atlantico-letras-lienzos-2026-11-25":
    "novias-atlantico-letras-lienzos-2026-11-25-v2.jpg",
  "hendry-fit-boxeo-puntilla-fridays":
    "hendry-fit-boxeo-puntilla-fridays-v2.jpg",
  "team-animal-aguinaldo-5k-2026-11-28":
    "team-animal-aguinaldo-5k-2026-11-28-v2.jpg",
  "team-animal-aguinaldo-parque-flores-2026-12-05":
    "team-animal-aguinaldo-parque-flores-2026-12-05.jpg",
  "serie-121-viernes-descontrol-2026-11-27":
    "serie-121-viernes-descontrol-2026-11-27-v2.jpg",
  "serie-121-sabado-exclusivo-dj-mago-2026-11-28":
    "serie-121-sabado-exclusivo-dj-mago-2026-11-28.jpg",
  "serie-121-viernes-dj-franky-2026-12-04":
    "serie-121-viernes-dj-franky-2026-12-04.jpg",
  "serie-121-exoticos-dj-demente-2026-12-05":
    "serie-121-exoticos-dj-demente-2026-12-05.jpg",
  "grand-prix-banda-sin-limite-2026-12-04":
    "grand-prix-banda-sin-limite-2026-12-04.jpg",
  "cabarete-boxing-club-wednesday":
    "cabarete-boxing-club-wednesday.jpg",
  "grounds-mahjong-101-2026-11-27":
    "grounds-mahjong-101-2026-11-27-v2.jpg",
  "grounds-bazar-navideno-2026-12-05":
    "grounds-bazar-navideno-2026-12-05.jpg",
  "aventureros-pop-mujeres-al-volante-2026-11-29":
    "aventureros-pop-mujeres-al-volante-2026-11-29-v2.jpg",
  "bazar-alnier-por-siempre-2026-12-05":
    "bazar-alnier-por-siempre-2026-12-05-v4.jpg",
  // Filename bump — editorial restyle (electric-blue field).
  "toscana-nightclub-dj-joel-2026-12-06":
    "toscana-nightclub-dj-joel-2026-12-06-v2.jpg",
  "disco-club-la-fucking-vibra-2-2026-12-15":
    "disco-club-la-fucking-vibra-2-2026-12-15.jpg",
  "twenty-disco-afterglow-birthday-2026-12-27":
    "twenty-disco-afterglow-birthday-2026-12-27-v2.jpg",
  "voyvoy-social-friday-flow-dance-weekly":
    "voyvoy-social-friday-flow-dance-weekly-v2.jpg",
  "chiche-almonte-grand-prix-2026-11-06":
    "chiche-almonte-grand-prix-2026-11-06.jpg",
  "meclao-tinder-party-2026-11-07": "meclao-tinder-party-2026-11-07.jpg",
  "meclao-reggaeton-rooftop-mr-alfredo-2026-11-13":
    "meclao-reggaeton-rooftop-mr-alfredo-2026-11-13.jpg",
  "meclao-viernes-social-junier-lockward-2026-11-20":
    "meclao-viernes-social-junier-lockward-2026-11-20.jpg",
  "meclao-sabado-latino-dj-choco-2026-11-21":
    "meclao-sabado-latino-dj-choco-2026-11-21.jpg",
  "surfskate-fest-encuentro-2026-12-11":
    "surfskate-fest-encuentro-2026-12-11.jpg",
  "cab-skateboarding-mini-ramp-jam-2026-12-12":
    "cab-skateboarding-mini-ramp-jam-2026-12-12.jpg",
  "motion-by-the-ocean-encuentro-2026-12-13":
    "motion-by-the-ocean-encuentro-2026-12-13.jpg",
  "lokuras-pop-melvin-swing-2026-12-13":
    "lokuras-pop-melvin-swing-2026-12-13.jpg",
  "lokuras-pop-caballitos-junior-2026-12-20":
    "lokuras-pop-caballitos-junior-2026-12-20.jpg",
  "meclao-frankely-bday-black-white-2026-12-26":
    "meclao-frankely-bday-black-white-2026-12-26.jpg",
  "hideout-christmas-edition-jhon-parra-2026-12-19":
    "hideout-christmas-edition-jhon-parra-2026-12-19.jpg",
  "la-quinta-rosa-goals-girlies-2027-01-09":
    "la-quinta-rosa-goals-girlies-2027-01-09.jpg",
  "moa-cabrera-rancho-catalina-2026-12-20":
    "moa-cabrera-rancho-catalina-2026-12-20.jpg",
  "meclao-feliz-navidad-sebastian-crozz-2026-12-24":
    "meclao-feliz-navidad-sebastian-crozz-2026-12-24.jpg",
  "meclao-navidad-pal-pueblo-gaby-luna-2026-12-25":
    "meclao-navidad-pal-pueblo-gaby-luna-2026-12-25.jpg",
  "sambalu-christmas-eve-cafe-meclao-2026-12-24":
    "sambalu-christmas-eve-cafe-meclao-2026-12-24.jpg",
  "front-loop-tyson-soul-saturdays": "front-loop-tyson-soul-saturdays.jpg",
  "ya-habibi-grand-opening-2026-12-15":
    "ya-habibi-grand-opening-2026-12-15.jpg",
  "lokuras-pop-caballitos-padre-jr-2026-12-06":
    "lokuras-pop-caballitos-padre-jr-2026-12-06-v2.jpg",
  "terraza-isla-caballitos-mao-2026-12-04":
    "terraza-isla-caballitos-mao-2026-12-04.jpg",
  "twenty-disco-pijama-christmas-2026-12-04":
    "twenty-disco-pijama-christmas-2026-12-04.jpg",
  "twenty-disco-pijama-dj-yosma-2026-12-11":
    "twenty-disco-pijama-dj-yosma-2026-12-11.jpg",
  "estudio-crea-open-house-hecho-aqui-2026-12-12":
    "estudio-crea-open-house-hecho-aqui-2026-12-12.jpg",
  "hard-rock-mj-tribute-dance-2026-12-11":
    "hard-rock-mj-tribute-dance-2026-12-11.jpg",
  "hard-rock-destino-montaner-2026-12-19":
    "hard-rock-destino-montaner-2026-12-19.jpg",
  "voyvoy-trivia-thursday": "voyvoy-trivia-thursday.jpg",
  "rancho-catalina-tarde-santa-2026-12-12":
    "rancho-catalina-tarde-santa-2026-12-12-v2.jpg",
  "calentamiento-aguinaldo-veragua-2026-12-13":
    "calentamiento-aguinaldo-veragua-2026-12-13.jpg",
  "mi-campito-rebels-gran-party-navideno-2026-12-27":
    "mi-campito-rebels-gran-party-navideno-2026-12-27.jpg",
  "voyvoy-saturday-session-2026-11-28":
    "voyvoy-saturday-session-2026-11-28.jpg",
  "voyvoy-saturday-session-2026-12-05":
    "voyvoy-saturday-session-2026-12-05.jpg",
  "vinoteca-meneo-agapito-2026-12-19":
    "vinoteca-meneo-agapito-2026-12-19.jpg",
  "ambar-lounge-finetazo-carlos-rodriguez-2026-12-05":
    "ambar-lounge-finetazo-carlos-rodriguez-2026-12-05.jpg",
  "fortaleza-san-felipe-noche-larga-museos-navidad-2026-12-04":
    "fortaleza-san-felipe-noche-larga-museos-navidad-2026-12-04.jpg",
  "voyvoy-yvonne-band-alain-auclair-2026-12-11":
    "voyvoy-yvonne-band-alain-auclair-2026-12-11.jpg",
  "evolution-de-contrabando-dj-ricky-2026-12-04":
    "evolution-de-contrabando-dj-ricky-2026-12-04.jpg",
  "rancho-catalina-nye-2026-12-31": "rancho-catalina-nye-2026-12-31.jpg",
  "parada-choco-manilos-band-2026-12-08":
    "parada-choco-manilos-band-2026-12-08-v2.jpg",
  "tiki-bar-flowdance-2026-12-04": "tiki-bar-flowdance-2026-12-04.jpg",
  "meclao-parranda-navidena-2026-12-05":
    "meclao-parranda-navidena-2026-12-05.jpg",
  "castillo-mundo-king-daily": "castillo-mundo-king-daily.jpg",
  "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25":
    "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25-v2.jpg",
  "chameleon-perreo-poca-luz-h23-deeway-2026-11-13":
    "chameleon-perreo-poca-luz-h23-deeway-2026-11-13.jpg",
  "hecho-aqui-boxing-club-martin-lopez-2026-11-28":
    "hecho-aqui-boxing-club-martin-lopez-2026-11-28.jpg",
  "ambar-lounge-sebastian-crozz-2026-11-28":
    "ambar-lounge-sebastian-crozz-2026-11-28-v2.jpg",
  "camara-nueva-cedula-samir-chami-2026-12-02":
    "camara-nueva-cedula-samir-chami-2026-12-02-v2.jpg",
  "ocean-world-terrace-graduation-bash-day-2026-12-04":
    "ocean-world-terrace-graduation-bash-day-2026-12-04.jpg",
  "esd-christmas-kids-flea-market-2026-12-05":
    "esd-christmas-kids-flea-market-2026-12-05-v4.jpg",
  "bellas-artes-muestra-didactica-navidad-2026-12-10":
    "bellas-artes-muestra-didactica-navidad-2026-12-10-v2.jpg",
  "kite-street-son-de-keka-navidad-2026-12-12":
    "kite-street-son-de-keka-navidad-2026-12-12.jpg",
  "aura-blanco-camilo-taveras-2026-12-19":
    "la-lola-blanco-2026-12-19.jpg",
  "meclao-aniversario-9-chris-plasencia-2026-12-19":
    "meclao-aniversario-9-chris-plasencia-2026-12-19.jpg",
  "fortaleza-taller-ramon-francisco-2026-12-20":
    "fortaleza-taller-ramon-francisco-2026-12-20.jpg",
  "ambar-lounge-necro-2026-12-19":
    "ambar-lounge-necro-2026-12-19.jpg",
  "vinoteca-nexo-2026-12-26":
    "vinoteca-nexo-2026-12-26.jpg",
  "five-star-liquor-mambo-monarka-2026-12-20":
    "five-star-liquor-mambo-monarka-2026-12-20.jpg",
  "d-monchi-lunes-pal-que-puede-la-nota-2026-12-21":
    "d-monchi-lunes-pal-que-puede-la-nota-2026-12-21.jpg",
  "cedaky-santa-claus-2026-12-22": "cedaky-santa-claus-2026-12-22.jpg",
  "ibiza-lounge-full-moon-party-2026-12-23":
    "ibiza-lounge-full-moon-party-2026-12-23.jpg",
  "groundzero-watson-g-sey-fey-fe-2026-12-27":
    "groundzero-watson-g-sey-fey-fe-2026-12-27.jpg",
  "twenty-disco-la-fiesta-darwin-estrella-2026-12-24":
    "twenty-disco-la-fiesta-darwin-estrella-2026-12-24-v2.jpg",
  "voyvoy-friday-vibes-davie-b-2026-12-25":
    "voyvoy-friday-vibes-davie-b-2026-12-25.jpg",
  "altos-afterwork-navidad-jose-gonzalez-2026-12-25":
    "altos-afterwork-navidad-jose-gonzalez-2026-12-25.jpg",
  "twenty-disco-que-paso-ayer-2026-12-26":
    "twenty-disco-que-paso-ayer-2026-12-26.jpg",
  "kaovanny-natura-cabana-2026-12-26":
    "kaovanny-natura-cabana-2026-12-26.jpg",
  "exploring-nights-edward-cruz-2027-01-07":
    "exploring-nights-edward-cruz-2027-01-07.jpg",
  "tiki-bar-catamaran-party-2027-01-23":
    "tiki-bar-catamaran-party-2027-01-23.jpg",
  "serenade-nye-gala-villa-taina-2026-12-31":
    "serenade-nye-gala-villa-taina-2026-12-31.jpg",
  "hideout-jangueo-xmas-roger-santana-2026-12-26":
    "hideout-jangueo-xmas-roger-santana-2026-12-26.jpg",
  "front-loop-christmas-dinner-allison-2026-12-25":
    "front-loop-christmas-dinner-allison-2026-12-25.jpg",
  "ibiza-lounge-noche-de-vinilos-2026-12-25":
    "ibiza-lounge-noche-de-vinilos-2026-12-25.jpg",
  "ambar-lounge-merry-christmas-jhon-parra-2026-12-24":
    "ambar-lounge-merry-christmas-jhon-parra-2026-12-24.jpg",
  "ambar-lounge-hasta-que-se-acabe-adrian-tineo-2026-12-26":
    "ambar-lounge-hasta-que-se-acabe-adrian-tineo-2026-12-26.jpg",
  "twenty-disco-after-christmas-manny-figueroa-2026-12-25":
    "twenty-disco-after-christmas-manny-figueroa-2026-12-25.jpg",
  "kibayo-tides-2026-12-26": "kibayo-tides-2026-12-26.jpg",
  "nueve-kelvin-gonzalez-2026-12-23": "nueve-kelvin-gonzalez-2026-12-23.jpg",
  "d-monchi-noche-stripper-2026-12-25":
    "d-monchi-noche-stripper-2026-12-25.jpg",
  "the-last-drink-party-de-la-persona-2026-12-25":
    "the-last-drink-party-de-la-persona-2026-12-25.jpg",
  "d-monchi-sabado-de-bandidos-kitipo-2026-12-26":
    "d-monchi-sabado-de-bandidos-kitipo-2026-12-26.jpg",
  "hard-rock-nick-ken-2026-12-26": "hard-rock-nick-ken-2026-12-26-v2.jpg",
  "d-monchi-noche-de-soltera-2026-12-28":
    "d-monchi-noche-de-soltera-2026-12-28.jpg",
  "punto-frio-show-de-strippers-2026-12-24":
    "punto-frio-show-de-strippers-2026-12-24.jpg",
  "terraza-isla-deury-2026-12-25": "terraza-isla-deury-2026-12-25.jpg",
  "037-bar-crazy-design-2026-12-27": "037-bar-crazy-design-2026-12-27.jpg",
  "casa-tuva-playa-dorada-black-white-nye-2026-12-31":
    "casa-tuva-playa-dorada-nye-2026-12-31.jpg",
  "ocean-world-terrace-nye-2027-2026-12-31":
    "ocean-world-terrace-nye-2026-12-31.jpg",
  "rancho-catalina-sarah-graciano-2026-12-27":
    "rancho-catalina-sarah-graciano-2026-12-27.jpg",
  "tiki-bar-christmas-poche-2026-12-25":
    "tiki-bar-christmas-poche-2026-12-25.jpg",
  "twenty-disco-new-year-madness-soky-2026-12-31":
    "twenty-disco-new-year-madness-soky-2026-12-31.jpg",
  "cheers-jess-root-live-2026-12-26": "cheers-jess-root-live-2026-12-26.jpg",
  "lokuras-pop-los-waristiky-2026-12-27":
    "lokuras-pop-los-waristiky-2026-12-27.jpg",
  "los-primos-new-year-2027-dj-choco-2026-12-31":
    "los-primos-new-year-2027-dj-choco-2026-12-31.jpg",
  "front-loop-yvonnes-band-beach-concert-2026-12-29":
    "front-loop-yvonnes-band-beach-concert-2026-12-29.jpg",
  "ashley-bar-lounge-dj-flacome-2026-12-27":
    "ashley-bar-lounge-dj-flacome-2026-12-27.jpg",
  "ambar-lounge-new-year-on-top-2026-12-31":
    "ambar-lounge-new-year-on-top-2026-12-31.jpg",
  "chameleon-welcome-2027-yoan-retro-2027-01-02":
    "chameleon-welcome-2027-yoan-retro-2027-01-02.jpg",
  "twenty-disco-antes-que-se-acabe-marbel-solis-2026-12-30":
    "twenty-disco-antes-que-se-acabe-marbel-solis-2026-12-30.jpg",
  "toscana-nightclub-party-de-despedida-nye-2026-12-31":
    "toscana-welcome-2027-dj-yosma-2026-12-31.jpg",
  "lokuras-pop-chiche-almonte-2027-01-03":
    "lokuras-pop-chiche-almonte-2027-01-03.jpg",
  "ambar-lounge-the-end-bandoleras-2026-12-30":
    "ambar-lounge-the-end-bandoleras-2026-12-30.jpg",
  "aura-dj-christoo-nye-2026-12-31":
    "aura-dj-christoo-nye-2026-12-31.jpg",
  "d-monchi-new-year-2027-dj-kitipo-2026-12-31":
    "d-monchi-new-year-2027-dj-kitipo-2026-12-31.jpg",
  "toscana-welcome-2027-dj-choco-2027-01-01":
    "toscana-welcome-2027-dj-choco-2027-01-01.jpg",
  "ibiza-lounge-nye-gino-le-noir-2026-12-31":
    "ibiza-lounge-nye-gino-le-noir-2026-12-31.jpg",
  "ibiza-lounge-golden-groove-2027-01-02":
    "ibiza-lounge-golden-groove-2027-01-02.jpg",
  "d-monchi-sabado-prendio-junier-lockward-2027-01-02":
    "d-monchi-sabado-prendio-junier-lockward-2027-01-02.jpg",
  "d-monchi-sin-limites-dj-real-2027-01-03":
    "d-monchi-sin-limites-dj-real-2027-01-03.jpg",
  "playa-cabarete-simpaticos-quimico-2027-01-04":
    "playa-cabarete-simpaticos-quimico-2027-01-04-v2.jpg",
  "037-bar-pedrito-reynoso-banda-sin-limites-2027-01-02":
    "037-bar-pedrito-reynoso-banda-sin-limites-2027-01-02.jpg",
  "gypsy-bowls-allison-sade-2027-01-03":
    "gypsy-bowls-allison-sade-2027-01-03.jpg",
  "ibiza-lounge-afro-house-aldenkings-taif-2027-01-08":
    "ibiza-lounge-afro-house-aldenkings-taif-2027-01-08.jpg",
  "trolley-pop-arranca-2027-sosua-2027-01-08":
    "trolley-pop-arranca-2027-sosua-2027-01-08.jpg",
  "crew-heaven-ano-nuevo-junier-lockward-2027-01-01":
    "crew-heaven-ano-nuevo-junier-lockward-2027-01-01-v2.jpg",
  "ambar-lounge-the-first-marbel-solis-2027-01-02":
    "ambar-lounge-the-first-marbel-solis-2027-01-02.jpg",
  "twenty-disco-not-sleep-jhnx-parra-2027-01-02":
    "twenty-disco-not-sleep-jhnx-parra-2027-01-02.jpg",
  "rancho-catalina-emileni-francisco-2027-01-03":
    "rancho-catalina-emileni-francisco-2027-01-03.jpg",
  "disco-club-gogo-angel-carela-2026-12-30":
    "disco-club-gogo-angel-carela-2026-12-30.jpg",
  "voyvoy-dominican-party-folklore-2026-12-29":
    "voyvoy-dominican-party-folklore-2026-12-29.jpg",
  "tiki-bar-nye-dr-jake-ronald-2026-12-31":
    "tiki-bar-nye-dr-jake-ronald-2026-12-31.jpg",
  "brasero-ray-junior-nye-dinner-2026-12-31":
    "brasero-ray-junior-nye-dinner-2026-12-31.jpg",
  "aura-eduardo-abi-harb-violin-2026-12-31":
    "aura-eduardo-abi-harb-violin-2026-12-31.jpg",
  "petit-francois-new-years-eve-2026-12-31":
    "petit-francois-new-years-eve-2026-12-31.jpg",
  "la-lola-new-years-eve-gala-2026-12-31":
    "la-lola-new-years-eve-gala-2026-12-31.jpg",
  "green-one-xmas-pajama-brunch-2026-12-19":
    "green-one-xmas-pajama-brunch-2026-12-19-v2.jpg",
  "green-one-mitch-lopez-2026-12-26":
    "green-one-mitch-lopez-2026-12-26-v3.jpg",
  "alcaldia-encendido-arbol-parque-central-2026-12-06":
    "alcaldia-encendido-arbol-parque-central-2026-12-06.jpg",
  "alcaldia-presentacion-musical-parque-central-2026-12-10":
    "alcaldia-presentacion-musical-parque-central-2026-12-10.jpg",
  "propeep-luces-navidad-mark-b-2026-12-10":
    "propeep-luces-navidad-mark-b-2026-12-10.jpg",
  "grand-prix-manny-manuel-el-tuny-2026-12-11":
    "grand-prix-manny-manuel-el-tuny-2026-12-11.jpg",
  "hecho-aqui-cabarete-sostenible-2026-12-12":
    "hecho-aqui-cabarete-sostenible-2026-12-12.jpg",
  "natura-market-holiday-2026-12-20":
    "natura-market-holiday-2026-12-20-v2.jpg",
  "chameleon-la-mas-doll-2026-12-19":
    "chameleon-la-mas-doll-2026-12-19.jpg",
  "ivan-garcia-concierto-sinfonico-2026-11-19":
    "ivan-garcia-concierto-sinfonico-2026-11-19.jpg",
  "evolution-viernes-contrabandista-weekly":
    "evolution-viernes-contrabandista-weekly.jpg",
  "los-guaos-gran-cabalgata-natural-2026-11-15":
    "los-guaos-gran-cabalgata-natural-2026-11-15.jpg",
  "037-bar-karaoke-2026-11-13": "037-bar-karaoke-2026-11-13.jpg",
  "el-parq-karaoke-kids": "el-parq-karaoke-kids-v3.jpg",
  "el-parq-karaoke-kids-2026-11-12": "el-parq-karaoke-kids-2026-11-12.jpg",
  "ocean-world-terrace-graduation-bash-2026-11-20":
    "ocean-world-terrace-graduation-bash-2026-11-20-v2.jpg",
  "el-liquito-deeway-2026-11-15": "el-liquito-deeway-2026-11-15.jpg",
  "dominican-surf-festival-2026-12-10":
    "dominican-surf-festival-2026-12-10.jpg",
  "aguinaldo-5k-navideno-2026-12-19":
    "aguinaldo-5k-navideno-2026-12-19-v2.jpg",
  "waterworks-sosua-daily": "waterworks-sosua-daily.jpg",
  "grand-prix-deury-banda-2026-11-13":
    "grand-prix-deury-banda-2026-11-13.jpg",
  "cedaky-show-navideno-2026-11-14":
    "cedaky-show-navideno-2026-11-14.jpg",
  "malecon-empanadas-daily": "malecon-empanadas-daily.jpg",
  "pregame-roof-rooftop-pong-2026-11-08":
    "pregame-roof-rooftop-pong-2026-11-08.jpg",
  "parada-choco-banditalia-2026-11-10":
    "parada-choco-banditalia-2026-11-10.jpg",
  "art-of-scent-petit-francois-2026-11-22":
    "art-of-scent-petit-francois-2026-11-22.jpg",
  "rumble-in-paradise-14-2027-02-12":
    "rumble-in-paradise-14-2027-02-12.jpg",
  "el-colibri-fiesta-latina-fridays":
    "el-colibri-fiesta-latina-fridays-v2.jpg",
  "rumble-in-paradise-12": "rumble-in-paradise-12.jpg",
  "rumble-in-paradise-13": "rumble-in-paradise-13.png",
  "cabarete-boxing-club-kids-class": "cabarete-boxing-club-kids-class.jpg",
  "cabarete-boxing-club-open-sparring-friday":
    "cabarete-boxing-club-open-sparring-friday.jpg",
  "cabarete-boxing-club-movie-night-2026-10-16":
    "cabarete-boxing-club-movie-night-2026-10-16.jpg",
  "cabarete-boxing-club-movie-night-2026-10-22":
    "cabarete-boxing-club-movie-night-2026-10-22.jpg",
  "cabarete-boxing-club-movie-night-2026-10-29":
    "cabarete-boxing-club-movie-night-2026-10-29.jpg",
  "cabarete-boxing-club-movie-night-2026-11-05":
    "cabarete-boxing-club-movie-night-2026-11-05.jpg",
  "natura-cabana-jazz-ensemble-2026-11-07":
    "natura-cabana-jazz-ensemble-2026-11-07.jpg",
  "anahid-van-natura-cabana-2026-11-14":
    "anahid-van-natura-cabana-2026-11-14.jpg",
  "frusty-balusti-natura-cabana-2026-11-21":
    "frusty-balusti-natura-cabana-2026-11-21.jpg",
  // Filename bump — POP editorial restyle (palms/sky fade into magenta).
  "novus-flow-dance-noche-latina-weekly":
    "novus-flow-dance-noche-latina-weekly.jpg",
  "natura-sunbar-sunset-sounds-ivan-ramirez-2026-11-05":
    "natura-sunbar-sunset-sounds-ivan-ramirez-2026-11-05.jpg",
  "natura-sunbar-sunset-sounds-aldenkings-2026-11-19":
    "natura-sunbar-sunset-sounds-aldenkings-2026-11-19.jpg",
  "chill-grill-paul-naar-2026-11-18":
    "chill-grill-paul-naar-2026-11-18.jpg",
  "chill-grill-irka-santos-2026-12-09":
    "chill-grill-irka-santos-2026-12-09.jpg",
  "casa-arte-sosua-dos-corazones-2026-12-15":
    "casa-arte-sosua-dos-corazones-2026-12-15.jpg",
  "ayluin-castro-rancho-catalina-2026-12-13":
    "ayluin-castro-rancho-catalina-2026-12-13.jpg",
  "bazar-navideno-dream-project-cabarete-2026-12-20":
    "bazar-navideno-dream-project-cabarete-2026-12-20.jpg",
  "christmas-popup-market-calle-sombrillas-2026-12-20":
    "christmas-popup-market-calle-sombrillas-2026-12-20-v3.jpg",
  "parada-el-choco-los-frescos-aperitivo-2026-11-03":
    "parada-el-choco-los-frescos-aperitivo-2026-11-03-v2.jpg",
  "vinoteca-banda-sin-limite-2026-11-14":
    "vinoteca-banda-sin-limite-2026-11-14.jpg",
  "disco-club-gogo-dancers-2026-10-22": "disco-club-gogo-dancers-2026-10-22.jpg",
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-22":
    "natura-sunbar-sunset-sounds-em-zayd-2026-10-22.jpg",
  "twenty-disco-friday-dj-soky-2026-10-23":
    "twenty-disco-friday-dj-soky-2026-10-23.jpg",
  "justin-santos-rancho-catalina-2026-10-25":
    "justin-santos-rancho-catalina-2026-10-25.jpg",
  "proyecto-x-el-calabozo-2026-10-31":
    "proyecto-x-el-calabozo-2026-10-31.jpg",
  // Filename bump — clean Angel & Demons flyer (editor re-supply).
  "twenty-disco-angel-demons-2026-10-24":
    "twenty-disco-angel-demons-2026-10-24-v2.jpg",
  "chameleon-haunted-monarka-2026-10-25":
    "chameleon-haunted-monarka-2026-10-25.jpg",
  "victrola-nba-2026-10-23": "victrola-nba-2026-10-23.jpg",
  "victrola-lidom-2026-10-24": "victrola-lidom-2026-10-24.jpg",
  "victrola-sports-sunday-2026-10-25": "victrola-sports-sunday-2026-10-25.jpg",
  "allison-sade-aura-2026-10-22": "aura-allison-sade-live-2026-10-22.jpg",
  "natalija-tumpej-aura-2026-11-26":
    "natalija-tumpej-aura-2026-11-26.jpg",
  "rebeca-duque-aura-2026-10-29": "rebeca-duque-aura-2026-10-29.jpg",
  "tiki-bar-catamaran-party-2026-12-05":
    "tiki-bar-catamaran-party-2026-12-05-v3.jpg",
  "isabela-food-fest-dj-melcocha-2026-12-20":
    "isabela-food-fest-dj-melcocha-2026-12-20.jpg",
  "isabela-food-fest-ronny-manuel-2026-12-20":
    "isabela-food-fest-ronny-manuel-2026-12-20.jpg",
  "voyvoy-dominican-night-flow-dance-weekly":
    "voyvoy-dominican-night-flow-dance-weekly.jpg",
  "parada-el-choco-big-d-aperitivo-2026-10-27":
    "parada-el-choco-big-d-aperitivo-2026-10-27.jpg",
  "hard-rock-deeway-live-mix-2026-10-23":
    "hard-rock-deeway-live-mix-2026-10-23.jpg",
  "tiki-bar-henry-jimenez-2026-10-23":
    "tiki-bar-henry-jimenez-2026-10-23.jpg",
  "francesca-tiki-bar-cabarete-2026-11-06":
    "francesca-tiki-bar-cabarete-2026-11-06-v2.jpg",
  "premios-ola-dorada-2026-12-05": "premios-ola-dorada-2026-12-05.jpg",
  "lokuras-pop-percusion-latina-2026-10-25":
    "lokuras-pop-percusion-latina-2026-10-25.jpg",
  "mirando-pa-otro-lao-8-puerto-plata-2026-11-17":
    "mirando-pa-otro-lao-8-parque-central-2026-12-03.jpg",
  "vinoteca-caballitos-halloween-2026-10-31":
    "vinoteca-caballitos-halloween-2026-10-31.jpg",
  "bachata-colmado-cabarete-2026-11-01":
    "bachata-colmado-cabarete-2026-11-01.jpg",
  "disco-club-viernes-tropical-2026-10-23":
    "disco-club-viernes-tropical-2026-10-23.jpg",
  "grand-prix-caballitos-2026-10-23":
    "grand-prix-caballitos-2026-10-23.jpg",
  "grand-prix-caballitos-2026-11-20":
    "grand-prix-caballitos-2026-11-20.jpg",
  "punto-frio-reapertura-gta-monarka-2026-11-21":
    "punto-frio-reapertura-gta-monarka-2026-11-21.jpg",
  "copa-gencloben-final-2026-10-24":
    "copa-gencloben-final-2026-10-24.jpg",
  "ivan-garcia-salvador-perez-2026-11-21":
    "ivan-garcia-salvador-perez-2026-11-21.jpg",
  "ivan-garcia-16-aniversario-2026-11-28":
    "ivan-garcia-16-aniversario-2026-11-28.jpg",
  "ivan-garcia-rosa-nina-2026-12-05":
    "ivan-garcia-rosa-nina-2026-12-05.jpg",
  "todos-somos-luperon-montecristi-2026-11-14":
    "todos-somos-luperon-montecristi-2026-11-14.jpg",
  "petit-francois-sunday-brunch": "petit-francois-sunday-brunch.jpg",
  // Filename bump — POP-supplied Martes Karaoke flyer refresh (mic + blue margarita).
  "cremo-karaoke-tuesday": "cremo-karaoke-tuesday-v3.jpg",
  "docean-bar-halloween-poeta-callejero-2026-10-31":
    "docean-bar-halloween-poeta-callejero-2026-10-31.jpg",
  "isabela-food-fest-2026-12-18": "isabela-food-fest-2026-12-18.jpg",
  "isabela-food-fest-bulin-47-2026-12-20":
    "isabela-food-fest-bulin-47-2026-12-20.jpg",
  "isabela-food-fest-simpaticos-tipicos-2026-12-19":
    "isabela-food-fest-simpaticos-tipicos-2026-12-19.jpg",
  "isabela-food-fest-kiry-curu-2026-12-19":
    "isabela-food-fest-kiry-curu-2026-12-19.jpg",
  "isabela-food-fest-el-nene-amenazzy-2026-12-19":
    "isabela-food-fest-el-nene-amenazzy-2026-12-19.jpg",
  // Filename bump — POP editorial restyle of Noche de Karaoke flyer.
  "el-patio-de-frida-friday-karaoke":
    "el-patio-de-frida-friday-karaoke-v2.jpg",
  "the-last-drink-domingo-de-pasarela":
    "the-last-drink-domingo-de-pasarela.jpg",
  "camara-taller-educacion-financiera-2026-10-27":
    "camara-taller-educacion-financiera-2026-10-27.jpg",
  "camara-taller-marketing-digital-2026-11-05":
    "camara-taller-marketing-digital-2026-11-05.jpg",
  "camara-taller-servicio-cliente-2026-11-12":
    "camara-taller-servicio-cliente-2026-11-12.jpg",
  "camara-taller-asociatividad-2026-11-19":
    "camara-taller-asociatividad-2026-11-19.jpg",
  "camara-taller-negocios-sostenibles-2026-12-03":
    "camara-taller-negocios-sostenibles-2026-12-03.jpg",
  "la-chabola-friday-karaoke": "la-chabola-friday-karaoke.jpg",
  "la-chabola-tuesday-jam": "la-chabola-tuesday-jam.jpg",
  "spotland-laser-tag": "spotland-laser-tag.jpg",
  "twenty-disco-caballitos-mao-2026-11-01":
    "twenty-disco-caballitos-mao-2026-11-01.jpg",
  "ojo-spooktacular-fun-2026-10-31": "ojo-spooktacular-fun-2026-10-31.jpg",
  "luxury-club-exotic-friday": "luxury-club-exotic-friday.jpg",
  "bar-39-jungle-juice-halloween-2026-10-30":
    "bar-39-jungle-juice-halloween-2026-10-30.jpg",
  "ambar-lounge-bandoleras-2026-10-23":
    "ambar-lounge-bandoleras-2026-10-23.jpg",
  "disco-club-gogo-dancers-2026-10-29":
    "disco-club-gogo-dancers-2026-10-29.jpg",
  "meclao-pre-reapertura-2026-10-29":
    "meclao-pre-reapertura-2026-10-29.jpg",
  "meclao-white-party-yona-ramz-2026-10-30":
    "meclao-white-party-yona-ramz-2026-10-30.jpg",
  "meclao-blood-night-gaby-luna-2026-10-31":
    "meclao-blood-night-gaby-luna-2026-10-31.jpg",
  "nueve-noche-despecho-tenebroso-2026-10-29":
    "nueve-noche-despecho-tenebroso-2026-10-29.jpg",
  "nueve-sabado-bailable-2026-10-31":
    "nueve-sabado-bailable-2026-10-31.jpg",
  "la-zarina-cup-seahorse-tennis-2026-10-24":
    "la-zarina-cup-seahorse-tennis-2026-10-24.jpg",
  "willman-pena-aniversario-grand-prix-2026-11-27":
    "willman-pena-aniversario-grand-prix-2026-11-27.jpg",
  "hard-rock-fiesta-tipica-deury-luciano-2026-10-29":
    "hard-rock-fiesta-tipica-deury-luciano-2026-10-29.jpg",
  "cedaky-market-2026-11-15": "cedaky-market-2026-11-15.jpg",
  "natura-sunbar-sunset-sounds-halloween-2026-10-29":
    "natura-sunbar-sunset-sounds-halloween-2026-10-29.jpg",
  "tiki-bar-halloween-dr-jake-2026-10-31":
    "tiki-bar-halloween-dr-jake-2026-10-31.jpg",
  // Filename bump — Darvin Estrella × Puerto Plata Craft Beer flyer.
  "cedaky-halloween-party-2026-10-31":
    "cedaky-halloween-party-2026-10-31-v2.jpg",
  "the-last-drink-halloween-private-party-2026-10-31":
    "the-last-drink-halloween-private-party-2026-10-31.jpg",
  "dj-monarka-halloween-noche-striper-2026-10-31":
    "dj-monarka-halloween-noche-striper-2026-10-31.jpg",
  "puente-la-guinea-daily": "puente-la-guinea-daily-v2.jpg",
  "cabarete-stand-up-vol-3-2026-11-21":
    "cabarete-stand-up-vol-3-2026-11-21-v2.jpg",
  "alejandro-pena-rancho-catalina-2026-11-01":
    "alejandro-pena-rancho-catalina-2026-11-01.jpg",
  "playa-riviera-halloween-show-2026-10-31":
    "playa-riviera-halloween-show-2026-10-31.jpg",
  "el-colibri-halloween-masquerade-2026-10-31":
    "el-colibri-halloween-masquerade-2026-10-31.jpg",
  "bollywood-bliss-junta-neveritas-halloween-2026-10-31":
    "bollywood-bliss-junta-neveritas-halloween-2026-10-31.jpg",
  "la-lola-rose-mateo-2026-11-08": "la-lola-rose-mateo-2026-11-08.jpg",
  "la-lola-weekend-vibes-2026-11-06":
    "la-lola-weekend-vibes-2026-11-06.jpg",
  "luxury-club-halloween-night-2026-10-31":
    "luxury-club-halloween-night-2026-10-31.jpg",
  "disco-club-halloween-weekend-2026-10-31":
    "disco-club-halloween-weekend-2026-10-31.jpg",
  "aruma-flotando-party-2026-11-08": "aruma-flotando-party-2026-11-08.jpg",
  "aruma-jueves-karaoke": "aruma-jueves-karaoke-v2.jpg",
  "geek-fest-pasarela-cosplay-navidad-2026-12-13":
    "geek-fest-pasarela-cosplay-navidad-2026-12-13-v2.jpg",
  "voramar-bbq-night-jac-2026-11-06": "voramar-bbq-night-jac-2026-11-06.jpg",
  "aleva-color-vibe-la-lola-2026-12-20": "aleva-color-vibe-la-lola-2026-12-20.jpg",
  "masters-surf-reunion-opening-natura-2026-11-06":
    "masters-surf-reunion-opening-natura-2026-11-06.jpg",
  "groundzero-viral-sosua-birthday-2026-11-01":
    "groundzero-viral-sosua-birthday-2026-11-01.jpg",
  "alex-rene-rancho-catalina-2026-11-08":
    "alex-rene-rancho-catalina-2026-11-08.jpg",
  "4to-dia-rancho-catalina-2026-11-15":
    "4to-dia-rancho-catalina-2026-11-15.jpg",
  "euridis-mena-rancho-catalina-2026-11-22":
    "euridis-mena-rancho-catalina-2026-11-22.jpg",
  "nicole-espinal-rancho-catalina-2026-11-29":
    "nicole-espinal-rancho-catalina-2026-11-29.jpg",
  "ivano-rancho-catalina-2026-12-06":
    "ivano-rancho-catalina-2026-12-06.jpg",
  "beach-club-allison-sade-2026-12-03":
    "beach-club-allison-sade-2026-12-03.jpg",
  "beach-club-big-d-2026-12-10": "beach-club-big-d-2026-12-10.jpg",
  "sapphic-poetry-night-crea-2026-12-19":
    "sapphic-poetry-night-crea-2026-12-19.jpg",
  "la-lola-dancing-weekend-2026-11-13":
    "la-lola-dancing-weekend-2026-11-13.jpg",
  "evolution-papy-crish-2026-11-14":
    "evolution-papy-crish-2026-11-14-v2.jpg",
  "tyson-band-aura-2026-11-12": "tyson-band-aura-2026-11-12.jpg",
  "bachata-colmado-cabarete-2026-11-27":
    "bachata-colmado-cabarete-2026-11-27.jpg",
  "pregame-roof-domino-sessions-weekly":
    "pregame-roof-domino-sessions-weekly.jpg",
  "ojo-noche-latina-back-to-bachata-2026-11-12":
    "ojo-noche-latina-back-to-bachata-2026-11-12-v2.jpg",
  "twenty-disco-friday-lirol-j-2026-11-13":
    "twenty-disco-friday-lirol-j-2026-11-13.jpg",
  "twenty-disco-ladies-night-2026-11-26":
    "twenty-disco-ladies-night-2026-11-26.jpg",
  "twenty-disco-friday-junier-lockward-2026-11-27":
    "twenty-disco-friday-junier-lockward-2026-11-27.jpg",
  "twenty-disco-flashback-2017-2026-11-28":
    "twenty-disco-flashback-2017-2026-11-28.jpg",
  "fortaleza-san-felipe-encendido-luces-azules-2026-11-13":
    "fortaleza-san-felipe-encendido-luces-azules-2026-11-13.jpg",
  "fortaleza-san-felipe-conversatorio-25-noviembre-2026-11-30":
    "fortaleza-san-felipe-conversatorio-25-noviembre-2026-11-30.jpg",
  "spotland-fit-fusion-night-volumen-2-2026-11-18":
    "spotland-fit-fusion-night-volumen-2-2026-11-18.jpg",
  // Filename bump — POP editorial restyle (crimson field, no meta).
  "spotland-fit-fusion-night-volumen-2-2026-12-03":
    "spotland-fit-fusion-night-volumen-2-2026-12-03-v2.jpg",
  "aqualia-kids-rave-host-2026-12-26": "aqualia-kids-rave-host-2026-12-26.jpg",
  "salsa-sobre-las-olas-anfiteatro-2026-12-05":
    "salsa-sobre-las-olas-anfiteatro-2026-12-05-v2.jpg",
  "leos-banana-fiesta-blanca-2026-11-27":
    "leos-banana-fiesta-blanca-2026-11-27.jpg",
  "leos-banana-enrico-music-live-2026-11-26":
    "leos-banana-enrico-music-live-2026-11-26.jpg",
  "leos-banana-nye-saul-tower-2026-12-31":
    "leos-banana-nye-saul-tower-2026-12-31.jpg",
  "terraza-isla-banda-sin-limite-2026-11-20":
    "terraza-isla-banda-sin-limite-2026-11-20.jpg",
  "aguaji-tiempo-de-las-mariposas-2026-11-21":
    "aguaji-tiempo-de-las-mariposas-2026-11-21.jpg",
  "renovacion-hispanidad-felix-jimenez-2026-11-20":
    "renovacion-hispanidad-felix-jimenez-2026-11-20.jpg",
  "isabela-food-fest-dj-opg-2026-12-20":
    "isabela-food-fest-dj-opg-2026-12-20.jpg",
  "disco-club-pijama-party-2026-11-13":
    "disco-club-pijama-party-2026-11-13-v2.jpg",
  "samuel-gonzalez-la-lola-2026-12-05":
    "samuel-gonzalez-la-lola-2026-12-05-v2.jpg",
  "twenty-disco-gran-noche-tipica-2026-11-08":
    "twenty-disco-gran-noche-tipica-2026-11-08.jpg",
  "ambar-lounge-bandoleras-fridays-weekly":
    "ambar-lounge-bandoleras-fridays-weekly-v2.jpg",
  "ambar-lounge-bandoleras-2026-11-06":
    "ambar-lounge-bandoleras-2026-11-06-v2.jpg",
  "ambar-lounge-pau-morales-2026-11-07":
    "ambar-lounge-pau-morales-2026-11-07.jpg",
  "sea-horse-saturday-market-coconuts-2026-11-07":
    "sea-horse-saturday-market-coconuts-2026-11-07.jpg",
  "twenty-disco-sabado-pa-tarima-2026-11-07":
    "twenty-disco-sabado-pa-tarima-2026-11-07.jpg",
  "sea-horse-holiday-night-market-2026-12-12":
    "sea-horse-holiday-night-market-2026-12-12.jpg",
  "end-blackouts-protest-plaza-independencia-2026-11-05":
    "end-blackouts-protest-plaza-independencia-2026-11-05-v2.jpg",
  "the-last-drink-white-party-2026-11-07":
    "the-last-drink-white-party-2026-11-07.jpg",
  "the-last-drink-sabado-negro-yosma-2026-11-29":
    "the-last-drink-sabado-negro-yosma-2026-11-29.jpg",
  "the-last-drink-alta-gama-junier-lockward-2026-12-12":
    "the-last-drink-alta-gama-junier-lockward-2026-12-12.jpg",
  "petit-francois-18-anos-2026-11-06":
    "petit-francois-18-anos-2026-11-06.jpg",
  "mercadillo-fest-la-quinta-rosa-2026-12-19":
    "mercadillo-fest-christmas-2026-12-19.jpg",
  "twenty-disco-noche-de-brujas-2026-10-29":
    "twenty-disco-noche-de-brujas-2026-10-29.jpg",
  "chameleon-el-purgatorio-2026-10-31":
    "chameleon-el-purgatorio-2026-10-31.jpg",
  // Filename bump — DJ Tanque Wicked Night flyer.
  "la-lola-wicked-night-2026-10-31":
    "la-lola-wicked-night-2026-10-31-v2.jpg",
  "drifter-last-sunset-halloween-2026-10-31":
    "drifter-last-sunset-halloween-2026-10-31.jpg",
  "los-primos-noche-de-terror-yosma-2026-10-31":
    "los-primos-noche-de-terror-yosma-2026-10-31.jpg",
  // Filename bump — POP editorial restyle of Miércoles de Karaoke flyer.
  "vinoteca-miercoles-karaoke": "vinoteca-miercoles-karaoke-v2.jpg",
  "tiki-bar-flowdance-2026-10-30": "tiki-bar-flowdance-2026-10-30.jpg",
  "ambar-lounge-bandoleras-2026-10-30":
    "ambar-lounge-bandoleras-2026-10-30.jpg",
  "ambar-lounge-house-of-fear-2026-10-31":
    "ambar-lounge-house-of-fear-2026-10-31.jpg",
  "kite-street-son-cubano-2026-10-25":
    "kite-street-son-cubano-2026-10-25.jpg",
  "caribbean-surf-junior-puntilla-2026-11-14":
    "caribbean-surf-junior-puntilla-2026-11-14.jpg",
  "caribbean-surf-junior-encuentro-2026-12-27":
    "caribbean-surf-junior-encuentro-2026-12-27-v2.jpg",
  "voyvoy-saturday-session-2026-10-24":
    "voyvoy-saturday-session-2026-10-24.jpg",
  "voyvoy-saturday-session-2026-11-14":
    "voyvoy-saturday-session-2026-11-14.jpg",
  "francesca-samuele-natura-cabana-2026-10-24":
    "francesca-samuele-natura-cabana-2026-10-24.jpg",
  "ocean-world-terrace-banda-sin-limite-2026-10-30":
    "ocean-world-terrace-banda-sin-limite-2026-10-30.jpg",
  "chameleon-cursed-room-ronny-alca-2026-11-01":
    "chameleon-cursed-room-ronny-alca-2026-11-01.jpg",
  "tour-de-campeones-gran-final-2026-11-14":
    "tour-de-campeones-gran-final-2026-11-14.jpg",
  "chameleon-monsters-ball-deeway-2026-10-18":
    "chameleon-monsters-ball-deeway-2026-10-18.jpg",
  "ann-soul-jazz-natura-cabana-2026-10-17":
    "ann-soul-jazz-natura-cabana-2026-10-17.jpg",
  "la-quinta-rosa-brunch-pumpkin-umo-2026-10-25":
    "la-quinta-rosa-brunch-pumpkin-umo-2026-10-25-v2.jpg",
  "la-quinta-rosa-taller-decoracion-mobiliario-2026-11-28":
    "la-quinta-rosa-taller-decoracion-mobiliario-2026-11-28.jpg",
  "la-quinta-rosa-call-you-later-2026-11-21":
    "la-quinta-rosa-call-you-later-2026-11-21.jpg",
  "luxury-club-lunes-de-body": "luxury-club-lunes-de-body.jpg",
  "luxury-club-smoked-tuesday": "luxury-club-smoked-tuesday-v2.jpg",
  "luxury-club-jueves-de-piranas": "luxury-club-jueves-de-piranas.jpg",
  "luxury-club-glam-saturday": "luxury-club-glam-saturday.jpg",
  "luxury-club-millionaire-sunday": "luxury-club-millionaire-sunday.jpg",
  "lax-sunset-daily": "lax-sunset-daily.jpg",

  "kite-beach-daily": "kite-beach-daily.jpg",
  "liquid-blue-sunrise-yoga": "liquid-blue-sunrise-yoga.jpg",
  // Filename bump — DJ over packed dance floor (not the old deck still).
  "lax-reggae-friday": "lax-reggae-friday-crowd.png",
  "voramar-friday-live": "voramar-friday-live-poolside.jpg",
  "smileys-saturday-live": "smileys-saturday-live.jpg",
  // Filename bump — house-band live set (not the El Batey open-mic clone).
  "finish-line-live-wednesday": "finish-line-live-band.jpg",
  "finish-line-live-saturday": "finish-line-live-band.jpg",

  "cheers-weekly-live": "cheers-weekly-live.jpg",
  // Filename bump — cleaner flyer crop (social caption chrome removed).
  "cheers-mandarin-mondays": "cheers-mandarin-mondays-menu.jpg",
  "cheers-fire-ice-thursdays": "cheers-fire-ice-thursdays.jpg",
  "cigar-town-la-pena-thursdays": "cigar-town-la-pena-thursdays.jpg",
  "cigar-town-ron-humos": "cigar-town-ron-humos.jpg",
  "cigar-town-martes-sensorial": "cigar-town-martes-sensorial.jpg",
  // Filename bump — live bar with hanging Cadillac (entrance stays on the venue).
  "senor-rock-live-nightly": "senor-rock-cadillac-bar.jpg",
  "cremo-salsa-friday": "cremo-salsa-friday.jpg",
  "cremo-bohemian-wednesday": "cremo-bohemian-wednesday.jpg",
  "cremo-karaoke-saturday": "cremo-karaoke-saturday.jpg",
  "big-lees-weekend-music": "big-lees-weekend-music.jpg",
  "sea-horse-saturday-market": "sea-horse-saturday-market-lawn-v2.jpg",
  "ingest-make-authentic-espadrilles-in-puerto-plata":
    "ingest-make-authentic-espadrilles-in-puerto-plata.jpg",
  "ingest-18th-annual-cabarete-butterfly-effect":
    "ingest-18th-annual-cabarete-butterfly-effect.jpg",
  "cabarete-classic-2026": "cabarete-classic-2026.jpg",
  "cabarete-pilates-reformer": "cabarete-pilates-reformer.jpg",
  "sancocho-sabados-pingui": "sancocho-sabados-pingui.jpg",
  "inicio-del-campamento-pp-2026": "inicio-del-campamento-pp-2026.jpg",
  "feria-artesanal-verano-2026": "feria-artesanal-verano-2026.jpg",
  "imbert-mercedes-patronales-2026": "imbert-mercedes-patronales-2026.jpg",
  "guananico-san-miguel-patronales-2026":
    "guananico-san-miguel-patronales-2026.jpg",
  "plaza-independencia-daily": "plaza-independencia-daily.jpg",
  "plaza-independencia-weekend-culture": "plaza-independencia-weekend-culture.jpg",
  "el-carey-wc2026": "el-carey-wc2026.jpg",
  "el-colibri-karaoke-battle-2026": "el-colibri-karaoke-battle-2026.jpg",
  "el-colibri-atrevete-saturdays": "el-colibri-atrevete-saturdays.jpg",
  "festival-presidente-2026-10-03": "festival-presidente-2026-10-03.jpg",
  "ocean-winds-karaoke-nights": "ocean-winds-karaoke-amados.jpg",
  "ocean-world-daily": "ocean-world-daily.jpg",
  "terraza-ocean-world-evenings": "terraza-ocean-world-evenings.jpg",
  "charcos-damajagua-daily": "charcos-damajagua-daily.jpeg",
  "el-choco-cave-tour-swimming-daily": "el-choco-cave-tour-swimming-daily.jpg",
  "taino-bay-village-daily": "taino-bay-village-daily-lazy-river.jpg",
  "amber-cove-village-daily": "amber-cove-village-daily.jpg",
  // Filename bump — Wikimedia ramparts + visitors (not the 524px aerial clone).
  "fortaleza-san-felipe-daily": "fortaleza-san-felipe-ramparts.jpg",
  "museo-ambar-weekdays": "museo-ambar-weekdays.jpeg",
  "teleferico-puerto-plata-daily": "teleferico-puerto-plata-daily.jpeg",
  "cayo-arena-tours-daily": "cayo-arena-tours-daily.jpeg",
  // Filename bump — landscape walk down the pink alley (not the 597px crowded arch).
  "paseo-dona-blanca-daily": "paseo-dona-blanca-pink-walk.jpg",
  // Filename bump — looking down Calle San Felipe under the canopy (not the tiny
  // looking-up clone shared with the venue).
  "calle-sombrillas-daily": "calle-sombrillas-umbrella-walk.jpg",
  "letrero-puerto-plata-daily": "letrero-puerto-plata-daily.jpg",
  "faro-puerto-plata-daily": "faro-puerto-plata-spiral.jpg",
  "cuartel-bomberos-puerto-plata-daily": "cuartel-bomberos-puerto-plata-trucks.jpg",
  "fun-city-daily": "fun-city-daily.jpeg",
  "grecialandia-daily": "grecialandia-entrance.jpg",
  "xanadu-bowling-daily": "xanadu-bowling-center.jpg",
  "twenty-disco-bichotas-jhon-parra-2026-10-22":
    "twenty-disco-bichotas-jhon-parra-2026-10-22.jpg",
  "hideout-tributos-eddy-vasquez-halloween-2026-10-30":
    "hideout-tributos-eddy-vasquez-halloween-2026-10-30.jpg",
  "ambar-lounge-reggaeton-black-edition-2026-10-29":
    "ambar-lounge-reggaeton-black-edition-2026-10-29.jpg",
  "flip-flop-world-series-g1-2026-10-23":
    "flip-flop-world-series-g1-2026-10-23.jpg",
  "flip-flop-nba-opening-night-2026-10-20":
    "flip-flop-nba-opening-night-2026-10-20.jpg",
  "jl-coaching-zumba-cancer-2026-10-22":
    "jl-coaching-zumba-cancer-2026-10-22.jpg",
  "aura-disco-manny-figueroa-2026-10-24":
    "aura-disco-manny-figueroa-2026-10-24.jpg",
  "voyvoy-social-heartz-2026-11-07": "voyvoy-social-heartz-2026-11-07.jpg",
  "ivan-garcia-conciliar-sueno-libertad-2026-11-07":
    "ivan-garcia-conciliar-sueno-libertad-2026-11-07.jpg",
  // Filename bump — editor FB @aquagymrd Costambar flyer (v1 Twenty Bichotas; v2/v3 cache; v4 editorial one-poster).
  "aquagym-costambar-swim-classes": "aquagym-costambar-swim-classes-v4.jpg",
  "monkeyland-puerto-plata-daily": "monkeyland-puerto-plata-daily.jpeg",
  "coconut-cove-ocean-zipline-daily": "coconut-cove-ocean-zipline-daily.jpg",
  "brugal-rum-center-weekdays": "brugal-rum-center-weekdays.jpg",
  "brugal-corporate-tours": "brugal-corporate-tours.jpg",
  // Filename bump — Google Maps tour-counter action (not the chocolate-box overlay).
  // Filename bump — POP-supplied shop floor (facade stays on the venue).
  "del-oro-chocolate-factory-weekdays": "del-oro-chocolate-factory-tour-v2.jpg",
  "del-oro-chocolate-factory-saturday": "del-oro-chocolate-factory-tour-v2.jpg",
  "hacienda-cufa-cacao-tour": "hacienda-cufa-cacao-tour.jpg",
  "tabacalera-cremo-factory-tour": "tabacalera-cremo-factory-tour.jpg",
  "tabacalera-cremo-rolling-experience": "tabacalera-cremo-rolling-experience.jpg",
  "vivonte-cigar-factory-weekdays": "vivonte-cigar-factory-weekdays.jpg",
  "vivonte-cigar-factory-saturday": "vivonte-cigar-factory-weekdays.jpg",

  "outback-safari-daily": "outback-safari-daily.jpeg",
  // Filename bump — Mitur night concert in this seating bowl (not a generic waterfront stage).


  // Filename bump — POP-supplied Mujeres Empoderadas flyer refresh (PWA caches old path).
  "el-carey-karaoke-mujeres-monday": "el-carey-karaoke-mujeres-monday-2026.jpg",
  "classic-cars-puerto-plata-daily": "classic-cars-puerto-plata-daily.jpg",
  "trolley-party-saturday": "trolley-party-saturday.jpg",
  "spotland-sabado-retro-familiar-2026-09-19":
    "spotland-sabado-retro-familiar-2026-09-19.jpg",
  "el-carey-weekend-nightlife": "el-carey-weekend-nightlife-lanterns.jpg",
  "el-carey-bohemian-wednesday": "el-carey-bohemian-wednesday.jpg",
  "el-carey-sabado-de-son": "el-carey-sabado-de-son.jpg",
  "tasty-food-park-karaoke-wednesday": "tasty-food-park-karaoke-wednesday.jpg",
  "tasty-food-park-show-de-magia-2026-09-13":
    "tasty-food-park-show-de-magia-2026-09-13.jpg",
  "cigar-town-domingo-de-matine": "cigar-town-domingo-de-matine.jpg",
  // Filename bump — PWA detail heroes strip ?v=, so the flyer filename stayed cached;
  // terrace place shot is the listing hero (flyer stays in public/events for reference).
  "ernesto-betances-rancho-catalina-2026-09-13":
    "ernesto-betances-rancho-catalina-terrace.jpg",
  "el-cuarteto-del-swing-zona-acapella-2026-09-13":
    "el-cuarteto-del-swing-zona-acapella-2026-09-13.jpg",
  "los-caballitos-zona-acapella-2026-09-20":
    "los-caballitos-zona-acapella-2026-09-20.jpg",
  // Filename bump — refreshed Domingo Típico duo flyer (PWA caches old path).
  "el-cuarteto-terrible-zona-acapella-2026-09-27":
    "el-cuarteto-terrible-zona-acapella-2026-09-27-flyer.jpg",
  "natura-sunbar-special-sunset-sounds-2026-09-24":
    "natura-sunbar-special-sunset-sounds-2026-09-24.jpg",
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-01":
    "natura-sunbar-sunset-sounds-em-zayd-2026-10-01.jpg",
  "natura-sunbar-sunset-sounds-hyper-2026-10-08":
    "natura-sunbar-sunset-sounds-hyper-2026-10-08.jpg",
  "natura-sunbar-sunset-sounds-aldenkings-2026-10-15":
    "natura-sunbar-sunset-sounds-aldenkings-2026-10-15.jpg",
  "village-festival-fundraiser-villa-cocomar-2026-10-18":
    "village-festival-fundraiser-villa-cocomar-2026-10-18.jpg",
  "disney-dream-taino-bay-2026-10-06": "disney-dream-taino-bay-2026-10-06.jpg",
  "natura-cabana-jazz-ensemble-2026-10-03":
    "natura-cabana-jazz-ensemble-2026-10-03.jpg",
  "kaovanny-natura-cabana-2026-09-26": "kaovanny-natura-cabana-2026-09-26.jpg",
  // Filename bump — Nov 28 Agua Live Tour flyer (was reusing Sep 26 Natura art).
  "kaovanny-agua-natura-cabana-2026-11-28":
    "kaovanny-agua-natura-cabana-2026-11-28.jpg",
  "kaovanny-hard-rock-2026-11-20": "kaovanny-hard-rock-2026-11-20.jpg",
  "elias-serulle-villa-taina-2026-10-24":
    "elias-serulle-villa-taina-2026-10-24.jpg",
  // Filename bump — refreshed Vibes Night Live flyer (PWA caches old path).
  "vibes-night-live-voramar-2026-10-02":
    "vibes-night-live-voramar-2026-10-02-v2.jpg",
  "dj-ronald-voramar-2026-10-23": "dj-ronald-voramar-2026-10-23.jpg",
  "kaovanny-agua-el-carey-2026-10-02": "kaovanny-agua-el-carey-2026-10-02.jpg",
  "chiche-almonte-zona-acapella-2026-10-04":
    "chiche-almonte-zona-acapella-2026-10-04.jpg",
  // Filename bump — topic poster preferred over smaller logistics crop.
  "camara-almuerzo-codigo-penal-2026-10-22":
    "camara-almuerzo-codigo-penal-2026-10-22-v2.jpg",
  "teleferico-inicio-obras-2026-10-03":
    "teleferico-inicio-obras-2026-10-03.jpg",
  "serenade-dominican-night-villa-taina-weekly":
    "serenade-dominican-night-villa-taina-weekly.jpg",
  // Filename bump — official Villa Taina Mongolian Night flyer (Josh Messer / grill).
  "serenade-mongolian-night-villa-taina-weekly":
    "serenade-mongolian-night-villa-taina-weekly-v3.jpg",
  "serenade-bbq-night-villa-taina-weekly":
    "serenade-bbq-night-villa-taina-weekly.jpg",
  "luna-lounge-jueves-karaoke-weekly":
    "luna-lounge-jueves-karaoke-weekly-v2.jpg",
  "banda-modelo-vinoteca-2026-09-26": "banda-modelo-vinoteca-2026-09-26.jpg",
  "chiche-almonte-vinoteca-2026-10-17": "chiche-almonte-vinoteca-2026-10-17-v2.jpg",
  "aura-cinema-abigail-2026-10-06": "aura-cinema-abigail-2026-10-06.jpg",
  "aura-cinema-nadie-duerme-bosque-2026-10-13":
    "aura-cinema-nadie-duerme-bosque-2026-10-13.jpg",
  "mkni-after-party-villa-taina-2026-10-24":
    "mkni-after-party-villa-taina-2026-10-24.jpg",
  "cabarete-run-festival-5k-2026-11-08":
    "cabarete-run-festival-5k-2026-11-08-v2.jpg",
  "latinwok-ramen-party-2026-09-17": "latinwok-ramen-party-2026-09-17.jpg",
  "hard-rock-karaoke-wednesday": "hard-rock-karaoke-wednesday-v2.jpg",
  "hard-rock-route-5-live-2026-12-05":
    "hard-rock-route-5-live-2026-12-05-v2.jpg",
  "hard-rock-morir-sonando-2026-12-12": "hard-rock-morir-sonando-2026-12-12.jpg",
  "hard-rock-tribute-arjona-sebastian-alarcon-2027-02-13":
    "hard-rock-tribute-arjona-sebastian-alarcon-2027-02-13.jpg",
  "hard-rock-trio-los-panchos-alisha-2027-02-14":
    "hard-rock-trio-los-panchos-alisha-2027-02-14.jpg",
  // Filename bump — finisher medal hero (PWA strips ?v=; old flyer path stayed cached).
  "sosua-neon-partyrun-2026-10-24":
    "sosua-neon-partyrun-2026-10-24-medal.jpg",
  "sosua-neon-party-dj-marlon-2026-10-24":
    "sosua-neon-party-dj-marlon-2026-10-24.jpg",
  "hard-rock-casa-mickey-2026-09-26": "hard-rock-casa-mickey-2026-09-26.jpg",
  "hard-rock-rising-segunda-ronda-2026-09-16":
    "hard-rock-rising-segunda-ronda-2026-09-16.jpg",
  "hard-rock-rising-final-local-2026-09-23":
    "hard-rock-rising-final-local-2026-09-23.jpg",
  "ojo-equinoccio-neon-party-2026-09-25":
    "ojo-equinoccio-neon-party-2026-09-25.jpg",
  "sosua-food-market-dj-one-d-2026-09-25":
    "sosua-food-market-dj-one-d-2026-09-25.jpg",
  "sosua-food-market-dj-henry-2026-10-02":
    "sosua-food-market-dj-henry-2026-10-02.jpg",
  "sosua-food-market-oktoberfest-tropical-2026-10-17":
    "sosua-food-market-oktoberfest-tropical-2026-10-17.jpg",
  "sosua-food-market-halloween-cine-2026-10-31":
    "sosua-food-market-halloween-cine-2026-10-31.jpg",
  "sosua-food-market-daily": "sosua-food-market-daily-patio.jpg",
  "ocean-world-terrace-karaoke-wednesday":
    "ocean-world-terrace-karaoke-wednesday.jpg",
  "la-lola-dj-one-d-feriado-2026-09-24":
    "la-lola-dj-one-d-feriado-2026-09-24.jpg",
  "aura-halloween-party-2026-10-31": "aura-halloween-party-2026-10-31-v2.jpg",
  "la-lola-noche-de-nenas-blanco-2026-09-25":
    "la-lola-noche-de-nenas-blanco-2026-09-25.jpg",
  "cigar-town-eddy-almonte-2026-09-26": "cigar-town-eddy-almonte-2026-09-26.jpg",
  "joaquin-sanchez-rancho-catalina-2026-09-27":
    "joaquin-sanchez-rancho-catalina-2026-09-27.jpg",
  "hard-rock-descubre-sosua-2026-09-26":
    "hard-rock-descubre-sosua-2026-09-26.jpg",
  "trolley-descubre-sosua-2026-09-26": "trolley-descubre-sosua-2026-09-26.jpg",
  "waterfront-descubre-sosua-2026-09-27":
    "waterfront-descubre-sosua-2026-09-27.jpg",
  "eat-street-market-ocean-one-2026-09-27":
    "eat-street-market-ocean-one-2026-09-27.jpg",
  "aldo-sax-casa-caribe-2026-09-24": "aldo-sax-casa-caribe-2026-09-24.jpg",
  "sovereign-sister-summit-2026-11-04":
    "sovereign-sister-summit-2026-11-04.jpg",

  "feria-ganadera-el-cupey-2026": "feria-ganadera-el-cupey-2026.jpg",
  "nueve-sabados-bailables": "nueve-sabados-bailables-v2.jpg",
  "nueve-jueves-despecho": "nueve-jueves-despecho.jpg",
  "nueve-80s-90s-por-siempre-2026-10-24":
    "nueve-80s-90s-por-siempre-2026-10-24-mixtape.jpg",
  "cheo-almonte-grand-prix-2026-09-25":
    "cheo-almonte-grand-prix-2026-09-25.jpg",
  "grand-prix-sabado-bailable": "grand-prix-sabado-bailable.jpg",
  "grand-prix-jueves-stripper-show": "grand-prix-jueves-stripper-show.jpg",
  "lizandro-diaz-grand-prix-2026-10-02":
    "lizandro-diaz-grand-prix-2026-10-02.jpg",
  "el-goldito-de-oro-grand-prix-2026-10-09":
    "el-goldito-de-oro-grand-prix-2026-10-09.jpg",
  "fiesta-halloween-grand-prix-2026-10-30":
    "fiesta-halloween-grand-prix-2026-10-30.jpg",
  "el-cuervo-hideout-popup-2026-10-16":
    "el-cuervo-hideout-popup-2026-10-16.jpg",
  "hideout-miercoles-rock-en-espanol":
    "hideout-miercoles-rock-en-espanol.jpg",
  "iss-pta-parents-night-out-2026-09-17":
    "iss-pta-parents-night-out-flyer.jpg",
  "hard-rock-catrinas-halloween-2026-10-31":
    "hard-rock-catrinas-halloween-2026-10-31.jpg",
  "hard-rock-banditalia-2026-10-17": "hard-rock-banditalia-2026-10-17.jpg",
  "natura-market-moto-2026-09-19": "natura-market-moto-2026-09-19.jpg",
  "natura-market-2026-10-04": "natura-market-2026-10-04.jpg",
  "natura-market-2026-11-01": "natura-market-2026-11-01.jpg",
  "natura-market-2027-01-03": "natura-market-2027-01-03.jpg",
  "front-loop-tyson-soul-nye-dinner-2026-12-31":
    "front-loop-tyson-soul-nye-dinner-2026-12-31.jpg",
  "natura-new-years-eve-dinner-2026-12-31":
    "natura-new-years-eve-dinner-2026-12-31.jpg",
  "twenty-disco-lil-nay-2027-01-01":
    "twenty-disco-lil-nay-2027-01-01.jpg",
  "hideout-save-the-date-2027-01-02":
    "hideout-shiny-disco-balls-yona-ramz-2027-01-02.jpg",
  "plaza-sinfonica-juvenil-ano-nuevo-2027-01-01":
    "plaza-sinfonica-juvenil-ano-nuevo-2027-01-01.jpg",
  "ojo-welcome-2027-nye-2026-12-31":
    "ojo-welcome-2027-nye-2026-12-31.jpg",
  "the-last-drink-los-de-la-vibra-2027-01-01":
    "the-last-drink-los-de-la-vibra-2027-01-01.jpg",
  "aruma-fiesta-fin-de-ano-2026-12-31":
    "aruma-fiesta-fin-de-ano-2026-12-31.jpg",
  "disco-club-happy-new-year-party-2026-12-31":
    "disco-club-happy-new-year-party-2026-12-31.jpg",
  "meclao-happy-new-year-sebastian-crozz-chris-plasencia-2026-12-31":
    "meclao-happy-new-year-sebastian-crozz-chris-plasencia-2026-12-31.jpg",
  "kerubanda-bomba-texaco-imbert-2026-12-30":
    "kerubanda-bomba-texaco-imbert-2026-12-30.jpg",
  "neutro-teeva-nye-2026-12-31": "neutro-teeva-nye-2026-12-31.jpg",
  "darustin-dj-flow-nye-2026-12-31": "darustin-dj-flow-nye-2026-12-31.jpg",
  "rehabilitahumor-carlos-sanchez-ocean-world-2027-01-10":
    "rehabilitahumor-carlos-sanchez-ocean-world-2027-01-10.jpg",
  "vinoteca-banda-modelo-2027-01-16": "vinoteca-banda-modelo-2027-01-16.jpg",
  "gyfitness-coffee-party-run-2027-01-24":
    "gyfitness-coffee-party-run-2027-01-24.jpg",
  "hard-rock-running-for-love-2027-03-06":
    "hard-rock-running-for-love-2027-03-06-v2.jpg",
  // Filename bump — Domingo de Desacato flyer (replaces Domingo de Calle art).
  "disco-club-domingo-de-calle": "disco-club-domingo-de-desacato.jpg",
  "licor-lab-car-show-2026-10-10": "licor-lab-car-show-2026-10-10.jpg",
  "nueve-bingo-friday": "nueve-bingo-friday.jpg",
  "lokuras-pop-percusion-latina-2026-09-20":
    "lokuras-pop-percusion-latina-2026-09-20.jpg",
  "lokuras-pop-friday-karaoke": "lokuras-pop-friday-karaoke-v2.jpg",
  // Filename bump — sold-out stamp flyer (PWA strips ?v=).
  "nova-detras-de-la-mascara-2026-10-16":
    "nova-detras-de-la-mascara-2026-10-16-sold-out.jpg",
  "camara-empresas-codigo-penal-2026-09-16":
    "camara-empresas-codigo-penal-2026-09-16.jpg",
  "luna-lounge-noche-de-exitos-2026-09-19":
    "luna-lounge-noche-de-exitos-2026-09-19.jpg",
  "ocean-world-terrace-la-fiera-tipica-2026-09-18":
    "ocean-world-terrace-la-fiera-tipica-2026-09-18.jpg",
  "rio-sonador-cierre-del-verano-2026-09-20":
    "rio-sonador-cierre-del-verano-2026-09-20.jpg",
  "ambar-lounge-reggaeton-2026-09-17":
    "ambar-lounge-reggaeton-2026-09-17.jpg",
  "ambar-lounge-bandoleras-2026-09-18":
    "ambar-lounge-bandoleras-2026-09-18.jpg",
  "ambar-lounge-bandoleras-2026-10-02":
    "ambar-lounge-bandoleras-2026-10-02.jpg",
  "ambar-lounge-bandoleras-2026-10-09":
    "ambar-lounge-bandoleras-2026-10-09.jpg",
  "ambar-lounge-adrian-tineo-2026-09-19":
    "ambar-lounge-adrian-tineo-2026-09-19.jpg",
  "meclao-retro-party-2026-09-19": "meclao-retro-party-2026-09-19.jpg",
  "cigar-town-karaoke-ladies-night-2026-09-19":
    "cigar-town-karaoke-ladies-night-2026-09-19.jpg",
  "aura-beach-club-lunes-especiales": "aura-beach-club-lunes-especiales.jpg",
  "aura-beach-club-miercoles-margaritas":
    "aura-beach-club-miercoles-margaritas.jpg",
  "cisco-vengo-social-heartz-aura-2026-09-25":
    "cisco-vengo-social-heartz-aura-2026-09-25.jpg",
  "allison-sade-aura-2026-09-17": "allison-sade-aura-2026-09-17.jpg",
  "francesca-aura-2026-10-01": "francesca-aura-2026-10-01.jpg",
  "casa-coco-summer-acoustics-ed-mahon-2026-10-03":
    "casa-coco-summer-acoustics-ed-mahon-2026-10-03.jpg",
  "atleticos-pp-vs-mineros-2026-10-03":
    "atleticos-pp-vs-mineros-2026-10-04-g3-continuation.jpg",
  "wingo-bogota-inauguration-2026-11-06":
    "wingo-bogota-inauguration-2026-11-06.jpg",
  "aura-disco-dj-melvin-2026-09-19": "aura-disco-dj-melvin-2026-09-19.jpg",
  "aura-disco-dj-christo-2026-09-26": "aura-disco-dj-christo-2026-09-26.jpg",
  "meclao-house-friday-2026-09-18": "meclao-house-friday-2026-09-18.jpg",
  // Filename bump — lounge night (women at tables) kept on the recurring live listing;
  // venue hero is the dusk exterior.
  "meclao-rooftop-live-nights": "meclao-rooftop-live-nights-lounge.jpg",
  // Filename bump — full Junier Lockward flyer (immutable CDN kept the caption-crop).
  "meclao-house-friday-2026-09-25":
    "meclao-house-friday-2026-09-25-lockward.jpg",
  "meclao-chris-plasencia-2026-09-26":
    "meclao-chris-plasencia-2026-09-26.jpg",
  "disco-club-on-fire-night-2026-10-01":
    "disco-club-on-fire-night-2026-10-01.jpg",
  "disco-club-gogo-dancers-2026-10-08":
    "disco-club-gogo-dancers-2026-10-08.jpg",
  "disco-club-viernes-salsero-2026-10-09":
    "disco-club-viernes-salsero-2026-10-09.jpg",
  "natura-cabana-halloween-2026-10-31":
    "natura-cabana-halloween-2026-10-31.jpg",
  "blue-ice-halloween-chimbala-2026-10-31":
    "blue-ice-halloween-chimbala-2026-10-31.jpg",
  "disco-club-la-mas-doll-2026-10-02":
    "disco-club-la-mas-doll-2026-10-02.jpg",
  "rancho-catalina-halloween-trick-or-treat-2026-10-23":
    "rancho-catalina-halloween-trick-or-treat-2026-10-23.jpg",
  "groundzero-bulin47-2026-11-06": "groundzero-bulin47-2026-11-06.jpg",
  "somnia-06-after-dark-hard-rock-2026-11-06":
    "somnia-06-after-dark-hard-rock-2026-11-06.jpg",
  "parada-choco-banditalia-2026-10-06":
    "parada-choco-banditalia-2026-10-06.jpg",
  "sosua-emprende-bazar-otono-2026-10-17":
    "sosua-emprende-bazar-otono-2026-10-17-v2.jpg",
  "meclao-sammy-bday-jhon-parra-2026-10-01":
    "meclao-sammy-bday-jhon-parra-2026-10-01.jpg",
  "sarah-graciano-rancho-catalina-2026-10-04":
    "sarah-graciano-rancho-catalina-2026-10-04.jpg",
  "twenty-disco-friday-dj-tanque-2026-10-02":
    "twenty-disco-friday-dj-tanque-2026-10-02.jpg",
  "twenty-disco-glam-in-the-dark-2026-10-03":
    "twenty-disco-glam-in-the-dark-2026-10-03.jpg",
  "twenty-disco-dj-flaco-mc-2026-10-04":
    "twenty-disco-dj-flaco-mc-2026-10-04.jpg",
  "gypsy-bowls-last-bowl-call-2026-10-03":
    "gypsy-bowls-last-bowl-call-2026-10-03.jpg",
  "iss-wizard-of-oz-2026-12-17": "iss-wizard-of-oz-2026-12-17.jpg",
  "iss-international-day-2026-10-17": "iss-international-day-2026-10-17.jpg",
  "hard-rock-baseball-game-day-2026-10-11":
    "hard-rock-baseball-game-day-2026-10-11.jpg",
  "coconuts-halloween-costume-contest-2026-10-31":
    "coconuts-halloween-costume-contest-2026-10-31.jpg",
  "twenty-disco-kiry-curu-2026-10-16":
    "twenty-disco-kiry-curu-2026-10-16.jpg",
  "ivan-garcia-eulogio-badia-2026-10-24":
    "ivan-garcia-eulogio-badia-2026-10-24-v2.jpg",
  "ivan-garcia-cafe-opera-codigo-clown-2026-10-31":
    "ivan-garcia-cafe-opera-codigo-clown-2026-10-31-v2.jpg",
  "ann-soul-aura-cabarete-2026-10-15":
    "ann-soul-aura-cabarete-2026-10-15.jpg",
  "voyvoy-saturday-session-2026-10-17":
    "voyvoy-saturday-session-2026-10-17.jpg",
  "ambar-lounge-bandoleras-2026-10-16":
    "ambar-lounge-bandoleras-2026-10-16.jpg",
  "ambar-lounge-too-noise-2026-10-17":
    "ambar-lounge-too-noise-2026-10-17.jpg",
  "cedaky-mall-stand-solidario-2026-10-15":
    "cedaky-mall-stand-solidario-2026-10-15.jpg",
  // Filename bump — proper Dra. Marcelle Cueto flyer (PWA strips ?v=; IG caption crop stayed cached).
  "cedaky-mall-nutricion-pequenos-gigantes-2026-10-17":
    "cedaky-mall-nutricion-pequenos-gigantes-2026-10-17-v2.jpg",
  "fxs-exhibicion-carros-deportivos-2026-10-18":
    "fxs-exhibicion-carros-deportivos-2026-10-18.jpg",
  "cafe-meclao-rancho-catalina-2026-10-18":
    "cafe-meclao-rancho-catalina-2026-10-18.jpg",
  "cedaky-mall-feria-numismatica-2026-10-31":
    "cedaky-mall-feria-numismatica-2026-10-31.jpg",
  "cabarete-run-festival-after-run-2026-11-08":
    "cabarete-run-festival-after-run-2026-11-08.jpg",
  "la-lola-back-to-northside-2026-07-04":
    "la-lola-back-to-northside-2026-07-04.jpg",
  "ambar-lounge-emil-roman-2026-09-26":
    "ambar-lounge-emil-roman-2026-09-26.jpg",
  "ambar-lounge-gaby-luna-2026-10-03":
    "ambar-lounge-gaby-luna-2026-10-03.jpg",
  "ocean-world-terrace-deury-luciano-2026-10-16":
    "ocean-world-terrace-deury-luciano-2026-10-16.jpg",
  "ocean-world-terrace-old-school-2026-10-17":
    "ocean-world-terrace-old-school-2026-10-17.jpg",
  "meclao-galaxy-experience-carloxx-2026-10-03":
    "meclao-galaxy-experience-carloxx-2026-10-03.jpg",
  "meclao-house-friday-2026-10-02": "meclao-house-friday-2026-10-02.jpg",
  "kite-street-salsa-sabor-latino-2026-10-04":
    "kite-street-salsa-sabor-latino-2026-10-04.jpg",
  "kite-street-bachata-sabor-latino-2026-10-11":
    "kite-street-bachata-sabor-latino-2026-10-11.jpg",
  "waterfront-sosua-jazz-collective-2026-10-09":
    "waterfront-sosua-jazz-collective-2026-10-09.jpg",
  "twenty-disco-aventura-edition-2026-10-10":
    "twenty-disco-aventura-edition-2026-10-10.jpg",
  "twenty-disco-friday-dj-yosma-2026-10-09":
    "twenty-disco-friday-dj-yosma-2026-10-09.jpg",
  "meclao-reggaeton-dj-yosma-2026-10-09":
    "meclao-reggaeton-dj-yosma-2026-10-09.jpg",
  "meclao-tulum-after-dark-sebastian-crozz-2026-10-10":
    "meclao-tulum-after-dark-sebastian-crozz-2026-10-10.jpg",
  "meclao-old-school-tropical-dj-choco-2026-10-16":
    "meclao-old-school-tropical-dj-choco-2026-10-16.jpg",
  "meclao-a-oscura-yona-ramz-2026-10-17":
    "meclao-a-oscura-yona-ramz-2026-10-17.jpg",
  "cedaky-mall-fiesta-disfraces-2026-10-24":
    "cedaky-mall-fiesta-disfraces-2026-10-24.jpg",
  "allison-sade-aura-2026-11-05": "allison-sade-aura-2026-11-05.jpg",
  "casa-tuva-allison-sade-2026-11-08":
    "casa-tuva-allison-sade-2026-11-08.jpg",
  "cedaky-mall-abracadabra-2026-11-08":
    "cedaky-mall-abracadabra-2026-11-08.jpg",
  "hard-rock-pizza-planeta-2026-11-28":
    "hard-rock-pizza-planeta-2026-11-28.jpg",
  "hard-rock-old-school-party-2026-11-07":
    "hard-rock-old-school-party-2026-11-07.jpg",
  "ocean-world-terrace-luces-navidenas-2026-11-01":
    "ocean-world-terrace-luces-navidenas-2026-11-01.jpg",
  "ojo-rojo-halloween-2026-10-31": "ojo-rojo-halloween-2026-10-31.jpg",
  "ambar-lounge-perreo-negro-2026-10-10":
    "ambar-lounge-perreo-negro-2026-10-10.jpg",
  "disco-club-halloween-2026-10-30":
    "disco-club-halloween-2026-10-30.jpg",
  "amarea-one-last-escape-2026-11-07":
    "amarea-one-last-escape-2026-11-07.jpg",
  "amarea-beach-brunch-aura-2026-11-08":
    "amarea-beach-brunch-aura-2026-11-08.jpg",
  "amarea-rooftop-closing-aura-2026-11-08":
    "amarea-rooftop-closing-aura-matoz-2026-11-08.jpg",
  "emileni-francisco-rancho-catalina-2026-10-11":
    "emileni-francisco-rancho-catalina-2026-10-11.jpg",
  "lizandro-diaz-luna-lounge-2026-10-11":
    "lizandro-diaz-luna-lounge-2026-10-11.jpg",
  "feel-the-boom-marianna-kite-street-2026-10-16":
    "feel-the-boom-marianna-kite-street-2026-10-16.jpg",
  "jennifer-nadal-pilates-anfiteatro-2026-10-24":
    "jennifer-nadal-pilates-anfiteatro-2026-10-24.jpg",
  "jump-fit-rosa-beard-over-club-2026-10-31":
    "jump-fit-rosa-beard-over-club-2026-10-31-v2.jpg",
  "trillo-la-guaita-long-beach-2026-09-24":
    "trillo-la-guaita-long-beach-2026-09-24.jpg",
  "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17":
    "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17-v2.jpg",
  "hard-rock-feria-empleos-2026-10-05":
    "hard-rock-feria-empleos-2026-10-05.jpg",
  "twenty-disco-paradise-in-hell-2026-10-31":
    "twenty-disco-paradise-in-hell-2026-10-31.jpg",
  "twenty-disco-party-mask-black-white-2026-10-17":
    "twenty-disco-party-mask-black-white-2026-10-17.jpg",
  "twenty-disco-bichotas-night-sebastian-crozz-2026-10-15":
    "twenty-disco-bichotas-night-sebastian-crozz-2026-10-15.jpg",
  "chill-grill-halloween-night-2026-10-31":
    "chill-grill-halloween-night-2026-10-31.jpg",
  "pink-garden-galerias-padel-2026-10-17":
    "pink-garden-galerias-padel-2026-10-17.jpg",
  "galerias-padel-oceano-limpio-2026-11-28":
    "galerias-padel-oceano-limpio-2026-11-28.jpg",
  "petit-francois-halloween-2026-10-30":
    "petit-francois-halloween-2026-10-30.jpg",
  "petit-francois-canadian-thanksgiving-2026-10-12":
    "petit-francois-canadian-thanksgiving-2026-10-12-en.jpg",
  "twenty-disco-luis-brown-2026-10-30":
    "twenty-disco-luis-brown-2026-10-30.jpg",
  "finely-mirador-inauguracion-2026-09-25":
    "finely-mirador-inauguracion-2026-09-25.jpg",
  "cabarete-stand-up-vol-2-2026-10-24":
    "cabarete-stand-up-vol-2-2026-10-24.jpg",
  "hard-rock-the-king-mj-2026-09-19":
    "hard-rock-the-king-mj-2026-09-19.jpg",
  "geek-fest-rd-2026-09-20": "geek-fest-rd-2026-09-20.jpg",
  "ocean-world-terrace-singing-talent-2026-09-16":
    "ocean-world-terrace-karaoke-encuentro-2026-09-16.jpg",
  "duo-maryem-rancho-catalina-2026-09-20":
    "duo-maryem-rancho-catalina-2026-09-20.jpg",
  "drifter-sunset-into-the-night": "drifter-sunset-into-the-night-v2.jpg",
  "aura-after-dark-carlos-rivera-2026-10-10":
    "aura-after-dark-carlos-rivera-2026-10-10.jpg",
  "ivan-garcia-tierra-de-paso-2026-10-15":
    "ivan-garcia-tierra-de-paso-2026-10-15.jpg",
  "fenate-2026-sala-ivan-garcia": "fenate-2026-sala-ivan-garcia-v2.jpg",

  "sosua-jewish-museum-hours": "sosua-jewish-museum-hours-facade.jpg",
  "templo-de-las-americas-daily": "templo-de-las-americas-daily.jpg",
  "sosua-diving-adventures-daily": "sosua-diving-adventures-daily.jpg",
  // Filename bump — packed night bar (not the daytime Club 59 facade).
  "d-classico-merengue-nights": "d-classico-merengue-bar.jpg",
  // Filename bump — POP-supplied yoga-temple class photo (prior still stays as file).
  "natura-cabana-yoga-daily": "natura-cabana-yoga-daily-v2.jpg",
  // Filename bump — POP editorial restyle of Latin Thursdays White & Tropical flyer.
  "ojo-latin-night-thursday": "ojo-latin-thursdays-ninafrika-v3.jpg",
  "ojo-pal-mambo-tuesday": "ojo-pal-mambo-tuesday-v2.jpg",
  "twenty-disco-kreizy-k-2026-12-05":
    "twenty-disco-kreizy-k-2026-12-05.jpg",
  "ojo-weekend-dj-parties": "ojo-weekend-dj-parties.jpg",
  "la-casita-papi-beach-dining": "la-casita-papi-sand-dining.jpg",
  "el-cocotazo-cafe-beach-dining": "el-cocotazo-cafe-beach-dining.jpg",
  "iberostar-costa-dorada-day-pass": "iberostar-costa-dorada-day-pass.jpg",
  "gran-ventana-day-pass": "gran-ventana-day-pass.jpg",
  "cofresi-palm-day-pass": "cofresi-palm-day-pass.jpg",
  "cofresi-beach-sunset-walk": "cofresi-beach-sunset-walk.jpg",
  "crazy-lobster-beach-dining": "crazy-lobster-beach-dining.jpg",
  "don-limon-beach-dining": "don-limon-beach-dining.jpeg",
  // Filename bump — POP on-site garden dining room (entrance sign stays on the venue).
  "los-tres-cocos-dinner": "los-tres-cocos-garden-dining.jpg",
  "liquid-blue-watersports-daily": "liquid-blue-watersports-daily.jpg",

  // Reverted to original Karaoke Monday flyer (pre–editorial restyle).
  "voyvoy-monday-live-music": "voyvoy-karaoke-monday.jpg",
  // Reverted to original Lester Grant sunset flyer (pre–editorial restyle).
  "voyvoy-sunday-open-mic": "voyvoy-sunday-open-mic-v3.jpg",
  "ambar-lounge-bandoleras-2026-11-13":
    "ambar-lounge-bandoleras-2026-11-13.jpg",
  "ambar-lounge-carlos-rivera-2026-11-14":
    "ambar-lounge-carlos-rivera-2026-11-14.jpg",
  "ambar-lounge-darvin-estrella-2026-11-21":
    "ambar-lounge-darvin-estrella-2026-11-21.jpg",
  "ambar-lounge-reggaeton-la-residencia-2026-12-03":
    "ambar-lounge-reggaeton-la-residencia-2026-12.jpg",
  "ambar-lounge-reggaeton-la-residencia-2026-12-10":
    "ambar-lounge-reggaeton-la-residencia-2026-12.jpg",
  "ambar-lounge-reggaeton-la-residencia-2026-12-17":
    "ambar-lounge-reggaeton-la-residencia-2026-12-17-v2.jpg",
  "ambar-lounge-reggaeton-la-residencia-2026-12-25":
    "ambar-lounge-reggaeton-la-residencia-2026-12.jpg",
  "chameleon-navidad-muy-r-soky-2026-12-20":
    "chameleon-navidad-muy-r-soky-2026-12-20.jpg",
  "toscana-nightclub-jacob-henriquez-2026-12-19":
    "toscana-nightclub-jacob-henriquez-2026-12-19-v2.jpg",
  "tef-grooves-natura-cabana-2026-12-19":
    "tef-grooves-natura-cabana-2026-12-19.jpg",
  "voyvoy-saturday-session-2026-12-19":
    "voyvoy-saturday-session-2026-12-19-v2.jpg",
  "voyvoy-saturday-session-2026-12-26":
    "voyvoy-saturday-session-2026-12-26-v2.jpg",
  "toscana-nightclub-grinch-soky-luna-2026-12-26":
    "toscana-nightclub-grinch-soky-luna-2026-12-26.jpg",
  "voyvoy-nye-randall-2026-12-31": "voyvoy-nye-randall-2026-12-31.jpg",
  "groundzero-musica-sobre-ruedas-2026-12-20":
    "groundzero-musica-sobre-ruedas-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-la-maqui-2026-12-20":
    "groundzero-musica-sobre-ruedas-la-maqui-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-el-baritico-hd-2026-12-20":
    "groundzero-musica-sobre-ruedas-el-baritico-hd-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-el-murcielago-hd-2026-12-20":
    "groundzero-musica-sobre-ruedas-el-murcielago-hd-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-la-lucada-2026-12-20":
    "groundzero-musica-sobre-ruedas-la-lucada-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-team-ciencia-2026-12-20":
    "groundzero-musica-sobre-ruedas-team-ciencia-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-the-candy-2026-12-20":
    "groundzero-musica-sobre-ruedas-the-candy-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-punto-40-2026-12-20":
    "groundzero-musica-sobre-ruedas-punto-40-2026-12-20.jpg",
  "ruta-navidena-plaza-independencia-2026-12-17":
    "ruta-navidena-plaza-independencia-2026-12-17.jpg",
  "hard-rock-nick-levesque-cavalier-son-2026-12-18":
    "hard-rock-nick-levesque-cavalier-son-2026-12-18.jpg",
  "puerto-plata-beach-soccer-cup-2027":
    "puerto-plata-beach-soccer-cup-2027.jpg",
  "twenty-disco-adrian-tineo-darwin-estrella-2026-11-14":
    "twenty-disco-adrian-tineo-darwin-estrella-2026-11-14.jpg",
  "twenty-disco-money-heist-2026-11-21":
    "twenty-disco-money-heist-2026-11-21.jpg",
  "disco-club-gogo-dancers-2026-11-19":
    "disco-club-gogo-dancers-2026-11-19.jpg",
  "chiche-almonte-vinoteca-2026-11-28":
    "chiche-almonte-vinoteca-2026-11-28.jpg",
  "montellano-gran-dia-de-campo-2026-11-21":
    "montellano-gran-dia-de-campo-2026-11-21.jpg",
  "docean-bar-la-insuperable-2026-12-25":
    "docean-bar-la-insuperable-2026-12-25.jpg",
  "docean-bar-el-prodigio-2026-12-26":
    "docean-bar-el-prodigio-2026-12-26-v2.jpg",
  "037-bar-meneo-agapito-2026-11-28":
    "037-bar-meneo-agapito-2026-11-28.jpg",
  "evolution-2ble-k-bujia-planton-2026-12-19":
    "evolution-2ble-k-bujia-planton-2026-12-19-v2.jpg",
  "los-primos-noche-de-perreo-dj-flaco-2026-11-28":
    "los-primos-noche-de-perreo-dj-flaco-2026-11-28.jpg",
  "tiki-bar-retromix-poche-jaquez-2026-11-28":
    "tiki-bar-retromix-poche-jaquez-2026-11-28.jpg",
  // Filename bump — POP editorial restyle (gold field).
  "santa-fe-nye-2026-12-31": "santa-fe-nye-2026-12-31-v3.jpg",
  "aura-girls-in-glow-up-2026-12-05": "aura-girls-in-glow-up-2026-12-05.jpg",
  "aura-alice-wonderland-2026-11-14": "aura-alice-wonderland-2026-11-14.jpg",
  "casa-arte-sosua-morphy-legado-2026-11-14":
    "casa-arte-sosua-morphy-legado-2026-11-14-v2.jpg",
  "hard-rock-anne-live-2026-11-14": "hard-rock-anne-live-2026-11-14.jpg",
  "hard-rock-magica-navidad-2026-12-19":
    "hard-rock-magica-navidad-2026-12-19.jpg",
  "aura-galactic-nights-christoo-2026-11-28":
    "aura-galactic-nights-christoo-2026-11-28.jpg",
  "hard-rock-allison-sade-2026-11-27": "hard-rock-allison-sade-2026-11-27.jpg",
  "ocean-world-terrace-rubio-manon-2026-12-04":
    "ocean-world-terrace-rubio-manon-2026-12-04.jpg",
  // Filename bump — editorial restyle (crimson field; v3 cool violet).
  "toscana-nightclub-gran-apertura-2026-12-04":
    "toscana-nightclub-gran-apertura-2026-12-04-v4.jpg",
  // Filename bump — editorial restyle (amber-gold field).
  "toscana-nightclub-jacob-henriquez-2026-12-05":
    "toscana-nightclub-jacob-henriquez-2026-12-05-v2.jpg",
  "chameleon-sunday-on-fire-yosma-2026-11-15":
    "chameleon-sunday-on-fire-yosma-2026-11-15.jpg",
  "chameleon-vibras-party-monarka-2026-11-22":
    "chameleon-vibras-party-monarka-2026-11-22.jpg",
  "goddess-francesca-samuele-2026-11-27":
    "goddess-francesca-samuele-2026-11-27-v2.jpg",
  "latin-disco-semaforo-yeffrey-estrella-2026-11-20":
    "latin-disco-semaforo-yeffrey-estrella-2026-11-20.jpg",
  "latin-disco-white-party-flaco-mc-2026-11-27":
    "latin-disco-white-party-flaco-mc-2026-11-27.jpg",
  "casa-balcon-cooltura-mexico-eterno-2026-11-20":
    "casa-balcon-cooltura-mexico-eterno-2026-11-20-v2.jpg",
  "chameleon-mananitas-kreizy-k-2026-12-05":
    "chameleon-mananitas-kreizy-k-2026-12-05.jpg",
  "isabela-food-fest-la-perversa-2026-12-18":
    "isabela-food-fest-la-perversa-2026-12-18.jpg",
  "isabela-food-fest-carlos-el-gusto-2026-12-18":
    "isabela-food-fest-carlos-el-gusto-2026-12-18.jpg",
  "groundzero-omega-2026-12-18": "groundzero-omega-2026-12-18-v2.jpg",
  "groundzero-gala-night-love-love-2026-11-29":
    "groundzero-gala-night-love-love-2026-11-29.jpg",
  "hecho-aqui-cabarete-2026-11-21":
    "hecho-aqui-cabarete-2026-11-21-v3.jpg",
  "voyvoy-saturday-session-2026-11-21":
    "voyvoy-saturday-session-2026-11-21.jpg",
  "aura-gatsby-by-the-sea-nye-2026-12-31":
    "aura-gatsby-by-the-sea-nye-2026-12-31.jpg",
  "pedro-santana-sus-dias-contados-2026-11-24":
    "pedro-santana-sus-dias-contados-2026-11-24.jpg",
  "voyvoy-soft-reopening-sunset-2026-10-09":
    "voyvoy-soft-reopening-sunset-2026-10-09.jpg",
  "voyvoy-soft-reopening-saturday-2026-10-10":
    "voyvoy-soft-reopening-saturday-2026-10-10.jpg",
  "voyvoy-soft-reopening-sunday-2026-10-11":
    "voyvoy-soft-reopening-sunday-2026-10-11.jpg",
  "voyvoy-dominican-night-flow-dance-2026-10-27":
    "voyvoy-dominican-night-flow-dance-2026-10-27.jpg",
  "voyvoy-halloween-session-2026-10-31":
    "voyvoy-halloween-session-2026-10-31.jpg",
  "womens-reconnection-kite-camp-2026": "womens-reconnection-kite-camp-2026.jpg",
  "kite-beach-wind-culture": "kite-beach-wind-culture.jpg",
  "puerto-plata-carnaval-2026": "puerto-plata-carnaval-2026.jpg",

  // Filename bump — guests at the bar (empty dining room stays on the venue).
  "hms-valeria-spanish-saturday": "hms-valeria-spanish-saturday-guests.jpg",
  // Filename bump — seated daytime table (Sunday lunch, not a food plate).
  "hms-valeria-domingo-dominicano": "hms-valeria-domingo-table.jpg",
  "rum-legacy-museum-daily": "rum-legacy-museum-daily.jpg",
  "la-confluencia-museum-daily": "la-confluencia-museum-daily.jpg",
  "gregorio-luperon-museum": "gregorio-luperon-museum.jpg",
  // Filename bump — barrel cellar tour (Ron Macorix entrance stays on the venue).
  "macorix-house-of-rum": "macorix-house-of-rum-cellar.jpg",
  // Filename bump — gallery opening (peach facade stays on the venue).
  "casa-de-la-cultura-exhibitions": "casa-de-la-cultura-gallery-opening.jpg",

  // Filename bump — plating action + Paellas POP sign (patio stays on the venue).
  "paella-pop-el-pueblito": "paella-pop-el-pueblito-pan-v3.jpg",
  "lil-naay-2026-07-17": "lil-naay-2026-07-17.jpg",
  "lena-dardelet-aura-beach-club-2026-07-24":
    "lena-dardelet-aura-beach-club-2026-07-24.jpg",
  "cabarete-jazz-festival-2026": "cabarete-jazz-festival-2026.jpg",
  "jandy-ventura-legado-caballo-2026": "jandy-ventura-legado-caballo-2026.jpg",
  // Filename bump — Cabarete foodpark night (not Wikimedia Tulum).
  // Filename bump — daytime foodpark stalls (not the night patio still).
  "el-parq-live-bands-saturday": "el-parq-saturday-foodpark-day.jpg",
  "el-parq-karaoke-thursday": "el-parq-karaoke-thursday-shaka.jpg",
  // Filename bump — editor Friday Latino / Ninafrika team flyer (not crimson -v3 restyle).
  "el-parq-latin-friday": "el-parq-latin-friday-v4.jpg",
  "parada-tipica-el-choco-tuesday-live": "parada-tipica-el-choco-tuesday-live.jpg",
  "atleticos-pp-vs-capitanes-2026-07-11": "atleticos-pp-vs-capitanes-2026-07-11.jpg",
  "atleticos-pp-vs-mangueros-2026-07-17": "atleticos-pp-vs-mangueros-2026-07-17.jpg",
  "atleticos-pp-vs-mineros-2026-07-31": "atleticos-pp-vs-mineros-2026-07-31.jpg",
  "atleticos-pp-vs-granjeros-2026-08-02": "atleticos-pp-vs-granjeros-2026-08-02.jpg",
  "atleticos-pp-vs-bravos-2026-08-07": "atleticos-pp-vs-bravos-2026-08-07.jpg",
  "atleticos-pp-vs-reales-2026-08-09": "atleticos-pp-vs-reales-2026-08-09.jpg",
  "atleticos-pp-vs-arroceros-2026-08-22": "atleticos-pp-vs-arroceros-2026-08-22.jpg",
  "atleticos-pp-vs-capitanes-2026-08-28": "atleticos-pp-vs-capitanes-2026-08-28.jpg",
  "atleticos-pp-vs-reales-2026-09-19": "atleticos-pp-vs-reales-2026-09-19.jpg",
  "atleticos-pp-vs-mineros-2026-09-27": "atleticos-pp-vs-mineros-2026-09-27.jpg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-1":
    "ingest-asa-survival-series-cdf-vs-dracos-game-1.jpeg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-2":
    "ingest-asa-survival-series-cdf-vs-dracos-game-2.jpeg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-3":
    "ingest-asa-survival-series-cdf-vs-dracos-game-3.jpeg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-4":
    "ingest-asa-survival-series-cdf-vs-dracos-game-4.jpeg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-5":
    "ingest-asa-survival-series-cdf-vs-dracos-game-5.jpeg",
  "puerto-plata-golf-classic-2026": "puerto-plata-golf-classic-2026.jpg",
  "cac-games-surf-playa-encuentro-2026": "cac-games-surf-playa-encuentro-2026.jpg",
  "puerto-plata-beach-soccer-2026":
    "puerto-plata-beach-soccer-2026-aerial.jpg",
  "sosua-10k-road-race-2026": "sosua-10k-road-race-2026.jpg",
  "puerto-plata-poker-experience-2026": "puerto-plata-poker-experience-2026.jpg",
  "aventurate-rd-2026": "aventurate-rd-2026.jpg",
  "todos-somos-luperon-2026-09-08": "todos-somos-luperon-2026-09-08.jpg",
  "restaurant-week-puerto-plata-2026":
    "restaurant-week-puerto-plata-2026-calendar.jpg",
  "masters-surf-reunion-10-2026": "masters-surf-reunion-10-2026-badge.jpg",
  // Filename bump — pizza + live band night (not the branded FB pizza cover).
  "la-chabola-wednesday-open-mic": "la-chabola-wednesday-open-mic-pizza-live.jpg",
  // Filename bump — Domingos en Tarima flyer (rebrand of Domingos de Hookah / Pal Pueblo Sunday).
  "groundzero-domingos-pal-pueblo": "groundzero-domingos-en-tarima.jpg",
  "isabela-food-fest-dj-coca-2026-12-18":
    "isabela-food-fest-dj-coca-2026-12-18.jpg",
  "isabela-food-fest-dj-dobstim-2026-12-19":
    "isabela-food-fest-dj-dobstim-2026-12-19.jpg",
  "beyond-the-moon-ibiza-lounge-2026-12-18":
    "beyond-the-moon-ibiza-lounge-2026-12-18.jpg",
  "aura-cigar-night-2026-12-12": "aura-cigar-night-2026-12-12.jpg",
  "aura-younjosh-marley-nye-2026-12-31":
    "aura-younjosh-marley-nye-2026-12-31-v2.jpg",
  "steven-cafe-tj-johnson-2026-12-24":
    "steven-cafe-tj-johnson-2026-12-24.jpg",
  "altos-afterwork-roger-santana-2026-12-11":
    "altos-afterwork-roger-santana-2026-12-11.jpg",
  "meclao-dembow-reggaeton-junier-lockward-2026-12-11":
    "meclao-dembow-reggaeton-junier-lockward-2026-12-11.jpg",
  "twenty-disco-sabado-de-velocidad-2026-12-12":
    "twenty-disco-sabado-de-velocidad-2026-12-12.jpg",
  "punto-frio-domingo-monarka-2026-12-13":
    "punto-frio-domingo-monarka-2026-12-13.jpg",
  "nueve-very-merry-mahjong-2026-12-16":
    "nueve-very-merry-mahjong-2026-12-16.jpg",
  "pregame-roof-welcome-christmas-2026-12-16":
    "pregame-roof-welcome-christmas-2026-12-16.jpg",
  "el-kaoba-cabarete-a-traves-de-sus-ojos-2026-12-16":
    "el-kaoba-cabarete-a-traves-de-sus-ojos-2026-12-16.jpg",
  "twenty-disco-bellakeo-roger-santana-2026-12-19":
    "twenty-disco-bellakeo-roger-santana-2026-12-19.jpg",
  "vaca-sagrada-cafe-meclao-lisbeth-naar-2026-12-19":
    "vaca-sagrada-cafe-meclao-lisbeth-naar-2026-12-19.jpg",
  "kiandy-ranch-luis-vargas-navidad-2026-12-27":
    "kiandy-ranch-luis-vargas-navidad-2026-12-27.jpg",
  "chameleon-sunday-obsession-deeway-2026-12-13":
    "chameleon-sunday-obsession-deeway-2026-12-13.jpg",
  "chameleon-rey-navidad-monarka-2026-12-27":
    "chameleon-rey-navidad-monarka-2026-12-27.jpg",
  "ambar-lounge-carlos-rivera-2026-12-12":
    "ambar-lounge-carlos-rivera-2026-12-12.jpg",
  "isabela-food-fest-dj-pau-morales-2026-12-20":
    "isabela-food-fest-dj-pau-morales-2026-12-20.jpg",
  "voyvoy-friday-vibes-allison-sade-2026-12-18":
    "voyvoy-friday-vibes-allison-sade-2026-12-18.jpg",
  "groundzero-viernes-locos": "groundzero-viernes-locos.jpg",
  "groundzero-sabados-latinos": "groundzero-sabados-latinos.jpg",
  "groundzero-jueves-de-frias": "groundzero-jueves-de-frias.jpg",
  "groundzero-golden-night-2026-09-25": "groundzero-golden-night-2026-09-25.jpg",
  "groundzero-tivigunz-2026-10-04": "groundzero-tivigunz-2026-10-04.jpg",
  // Filename bump — costume-contest clown flyer + prize tiers (replaces prior Noche de Terror art).
  "groundzero-halloween-2026-10-30": "groundzero-halloween-2026-10-30-v2.jpg",
  "groundzero-party-rojo-2026-08-01": "groundzero-party-rojo-2026-08-01.jpg",
  // Filename bump — lounge interior night (not the Saturday gogo flyer).
  "blue-ice-saturday-gogo": "blue-ice-saturday-lounge.png",
  "silent-run-5k-2026-07-25": "silent-run-5k-2026-07-25.jpg",
  "victrola-sabado-bailable": "victrola-sabado-bailable.jpg",
  "victrola-jueves-social": "victrola-jueves-social.jpg",
  "victrola-mojitos-friday": "victrola-mojitos-friday.jpg",
  "cigar-town-acustico-humos-2026-08-14":
    "cigar-town-acustico-humos-2026-08-14.jpg",
  "cigar-town-acustico-humos-2026-08-28": "cigar-town-acustico-humos.jpg",
  "cigar-town-noche-bohemia-2026-09-12": "cigar-town-noche-bohemia-2026-09-12.jpg",
  // Filename bump — terrace crowd (not the shared dining-room still).
  "chill-and-grill-bingo-2026-08-03": "chill-and-grill-bingo-terrace.jpg",
  "sunset-night-party-playa-encuentro-2026-07-25":
    "sunset-night-party-playa-encuentro-2026-07-25.jpg",
  "los-event-trilogy-2026-09-03": "los-event-trilogy-2026-09-03.jpg",
  // Filename bump — Cabarete beach heart photo (cache bust vs prior flyer).
  "sunset-laughter-club-cabarete": "sunset-laughter-club-cabarete-v2.jpg",
  "huelga-velada-maltrato-animal-torre-alta-2026-08-07":
    "huelga-velada-maltrato-animal-torre-alta-2026-08-07.jpg",
  "gym-sov-zumba-tuesday": "gym-sov-zumba-fitness.jpg",
  "handmade-pina-colada-experience": "handmade-pina-colada-experience.webp",
  "master-of-the-ocean-2026": "master-of-the-ocean-2026.jpg",
  "atlantico-fc-vs-delfines-2026-08-22":
    "atlantico-fc-vs-delfines-2026-08-22.jpg",
  "dewry-luciano-zona-acapella-2026-08-23":
    "dewry-luciano-zona-acapella-2026-08-23.jpg",
  "pop-cinemas-week-2026-08-20": "pop-cinemas-week-2026-08-20.jpg",
  "pop-cinemas-week-2026-09-11": "pop-cinemas-week-2026-09-11-mall.jpg",
  "pop-cinemas-week-2026-10-08": "pop-cinemas-week-2026-10-08-grin.jpg",
  "pop-cinemas-week-2026-10-15": "pop-cinemas-week-2026-10-15-posters.jpg",
  "petit-francois-friday-karaoke": "petit-francois-friday-karaoke.jpg",
  "costambar-beach-fitness": "costambar-beach-fitness.png",
  "love-does-cocktails-solidarity-2026-09-04":
    "love-does-cocktails-solidarity-2026-09-04.jpg",
  "waterfront-playa-alicia-sunset-dining":
    "waterfront-playa-alicia-sunset-dining.jpg",
  "waterfront-playa-alicia-friday-jazz":
    "waterfront-playa-alicia-friday-jazz.jpg",
  "rio-sonador-finca-papirucho": "rio-sonador-finca-papirucho.jpg",
  "sunset-grill-velero-beachfront-dining":
    "sunset-grill-velero-beachfront-dining.jpg",
  // Filename bump — patio dusk (PWA strips ?v=; old sushi-plate URL stayed cached).
  "sunset-grill-velero-sushi-nights":
    "sunset-grill-velero-sushi-nights-patio.jpg",
  "charco-los-militares-daily": "charco-los-militares-daily.jpg",
  "la-rejoya-trek": "la-rejoya-trek.jpg",
  "rio-martinico-sosua": "rio-martinico-sosua.jpg",
  "ingest-hidden-river-kayak-adventure":
    "ingest-hidden-river-kayak-adventure.jpg",
  "flip-flop-nfl-thursday": "flip-flop-nfl-thursday.jpg",
  "flip-flop-wing-wednesday": "flip-flop-wing-wednesday-v2.jpg",
  "flip-flop-monday-happy-hour": "flip-flop-happy-hour-schedule.jpg",
  "flip-flop-nfl-sunday": "flip-flop-nfl-sunday.jpg",
  "chill-and-grill-sunday-bingo": "chill-and-grill-sunday-bingo.jpg",
  "chill-and-grill-saturday-karaoke": "chill-and-grill-saturday-karaoke.jpg",
  // Filename bump — woman at the NONAS entrance (garden patio stays on the venue).
  "nonas-grill-kitchen-daily": "nonas-grill-kitchen-entrance.jpg",
};

/** Legacy ingest ids that share a curated event image. */
const EVENT_IMAGE_ALIASES: Record<string, string> = {
  "ingest-1783371784615-0-18th-annual-cabarete-butterfly-effect":
    "ingest-18th-annual-cabarete-butterfly-effect",
  // Firestore still holds a Veronika/GYG remote; CSP + next/image block it.
  "ingest-deep-caves-tour": "el-choco-cave-tour-swimming-daily",
  "museo-ambar-saturday": "museo-ambar-weekdays",
  "gym-sov-zumba-lift-thursday": "gym-sov-zumba-tuesday",
  "flip-flop-weekday-happy-hour": "flip-flop-monday-happy-hour",
  "flip-flop-weekend-happy-hour": "flip-flop-monday-happy-hour",
};

const EVENT_IMAGE_PREFIXES: { prefix: string; file: string }[] = [
  { prefix: "el-carey-wc2026-", file: "el-carey-wc2026.jpg" },
];

/**
 * Tailwind object-position for detail heroes / cards when the focal point isn't center.
 *
 * Card rule: faces and people win over logos, titles, and scenery. When a face
 * sits mid/low on a portrait flyer, use a % position (not `object-center`) —
 * cards remap bare `object-center` → `object-top` via getEventCardObjectPosition.
 */
const EVENT_HERO_OBJECT_POSITION: Record<string, string> = {
  // Flyer faces / name tags sit high — keep top of art in the short detail hero.
  "festival-presidente-2026-10-03": "object-top",
  // Portrait live-music flyers — face sits upper-third; center crop chops the head.
  "allison-sade-aura-2026-10-22": "object-top",
  "rebeca-duque-aura-2026-10-29": "object-top",
  "isabela-food-fest-dj-melcocha-2026-12-20": "object-top",
  "tiki-bar-catamaran-party-2026-12-05": "object-center",
  // Portrait poster — DOMINICAN sits in the top band; top crop keeps the title.
  "voyvoy-dominican-night-flow-dance-weekly": "object-top",
  // Gel portrait sits mid-frame; % keeps face in wide card crops (bare center → top).
  "voyvoy-monday-live-music": "object-[50%_42%]",
  "parada-el-choco-big-d-aperitivo-2026-10-27": "object-center",
  "hard-rock-deeway-live-mix-2026-10-23": "object-top",
  // Deury Banda at Grand Prix — accordion face mid/upper on the flyer.
  "grand-prix-deury-banda-2026-11-13": "object-top",
  "grand-prix-caballitos-2026-11-20": "object-top",
  "punto-frio-reapertura-gta-monarka-2026-11-21": "object-center",
  "cedaky-show-navideno-2026-11-14": "object-center",
  "malecon-empanadas-daily": "object-center",
  // Hard Rock Kaovanny — face fills lower half; object-top cards only show logos + scalp.
  "kaovanny-hard-rock-2026-11-20": "object-[52%_68%]",
  // Natura Agua Tour — circular face mid-flyer; keep her over patio margins.
  "kaovanny-agua-natura-cabana-2026-11-28": "object-[48%_45%]",
  "tiki-bar-henry-jimenez-2026-10-23": "object-center",
  "francesca-tiki-bar-cabarete-2026-11-06": "object-center",
  "premios-ola-dorada-2026-12-05": "object-center",
  "lokuras-pop-percusion-latina-2026-10-25": "object-center",
  "lokuras-pop-caballitos-padre-jr-2026-12-06": "object-center",
  "terraza-isla-caballitos-mao-2026-12-04": "object-top",
  "twenty-disco-pijama-christmas-2026-12-04": "object-center",
  "twenty-disco-pijama-dj-yosma-2026-12-11": "object-center",
  "estudio-crea-open-house-hecho-aqui-2026-12-12": "object-center",
  "isabela-food-fest-dj-coca-2026-12-18": "object-center",
  "isabela-food-fest-dj-dobstim-2026-12-19": "object-center",
  "isabela-food-fest-dj-pau-morales-2026-12-20": "object-top",
  "voyvoy-friday-vibes-allison-sade-2026-12-18": "object-top",
  "twenty-disco-bellakeo-roger-santana-2026-12-19": "object-center",
  "jose-flash-party-runner-charamicos-2026-12-26": "object-center",
  "beyond-the-moon-ibiza-lounge-2026-12-18": "object-center",
  "aura-cigar-night-2026-12-12": "object-center",
  "aura-younjosh-marley-nye-2026-12-31": "object-center",
  "steven-cafe-tj-johnson-2026-12-24": "object-center",
  "hard-rock-mj-tribute-dance-2026-12-11": "object-top",
  "hard-rock-destino-montaner-2026-12-19": "object-top",
  "voyvoy-trivia-thursday": "object-top",
  "rancho-catalina-tarde-santa-2026-12-12": "object-top",
  "calentamiento-aguinaldo-veragua-2026-12-13": "object-top",
  "cab-skateboarding-mini-ramp-jam-2026-12-12": "object-center",
  "mi-campito-rebels-gran-party-navideno-2026-12-27": "object-center",
  "voyvoy-saturday-session-2026-11-28": "object-center",
  "voyvoy-saturday-session-2026-12-05": "object-center",
  "vinoteca-meneo-agapito-2026-12-19": "object-center",
  "ambar-lounge-finetazo-carlos-rodriguez-2026-12-05": "object-center",
  "fortaleza-san-felipe-noche-larga-museos-navidad-2026-12-04":
    "object-center",
  "voyvoy-yvonne-band-alain-auclair-2026-12-11": "object-center",
  "evolution-de-contrabando-dj-ricky-2026-12-04": "object-center",
  "rancho-catalina-nye-2026-12-31": "object-center",
  "parada-choco-manilos-band-2026-12-08": "object-center",
  "tiki-bar-flowdance-2026-12-04": "object-center",
  "meclao-parranda-navidena-2026-12-05": "object-center",
  "team-animal-aguinaldo-parque-flores-2026-12-05": "object-center",
  "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25": "object-center",
  "037-bar-meneo-agapito-2026-11-28": "object-center",
  "evolution-2ble-k-bujia-planton-2026-12-19": "object-center",
  "los-primos-noche-de-perreo-dj-flaco-2026-11-28": "object-center",
  "tiki-bar-retromix-poche-jaquez-2026-11-28": "object-center",
  "docean-bar-el-prodigio-2026-12-26": "object-top",
  "hard-rock-karaoke-wednesday": "object-center",
  "hard-rock-route-5-live-2026-12-05": "object-center",
  "hard-rock-morir-sonando-2026-12-12": "object-center",
  "hard-rock-tribute-arjona-sebastian-alarcon-2027-02-13": "object-center",
  "hard-rock-trio-los-panchos-alisha-2027-02-14": "object-center",
  "allison-sade-aura-2026-09-17": "object-top",

  // Short mobile heroes keep the sun; desktop centers the sunset composition.
  "lax-sunset-daily": "object-top lg:object-center",
  "cabarete-boxing-club-kids-class": "object-center",
  "cabarete-boxing-club-open-sparring-friday": "object-center",
  "cabarete-boxing-club-movie-night-2026-10-16": "object-center",
  "cabarete-boxing-club-movie-night-2026-10-22": "object-center",
  "cabarete-boxing-club-movie-night-2026-10-29": "object-center",
  "disco-club-gogo-dancers-2026-10-22": "object-center",
  "disco-club-gogo-dancers-2026-10-29": "object-center",
  "disco-club-gogo-dancers-2026-11-19": "object-center",
  "chiche-almonte-vinoteca-2026-11-28": "object-top",
  // Portrait plating — keep the pan (not only the Paellas POP sign) in wide crops.
  "paella-pop-el-pueblito": "object-[50%_58%]",
  "montellano-gran-dia-de-campo-2026-11-21": "object-top",
  "tiki-bar-flowdance-2026-10-30": "object-center",
  "ambar-lounge-bandoleras-2026-10-30": "object-center",
  "ambar-lounge-house-of-fear-2026-10-31": "object-center",
  "twenty-disco-caballitos-mao-2026-11-01": "object-center",
  "la-chabola-tuesday-jam": "object-center",
  "spotland-laser-tag": "object-center",
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-22": "object-center",
  "twenty-disco-friday-dj-soky-2026-10-23": "object-center",
  "voyvoy-saturday-session-2026-10-24": "object-center",
  "voyvoy-saturday-session-2026-11-14": "object-center",
  "voyvoy-saturday-session-2026-11-21": "object-center",
  "hecho-aqui-cabarete-2026-11-21": "object-center",
  "aura-gatsby-by-the-sea-nye-2026-12-31": "object-center",
  "francesca-samuele-natura-cabana-2026-10-24": "object-center",
  "ocean-world-terrace-banda-sin-limite-2026-10-30": "object-center",
  "chameleon-cursed-room-ronny-alca-2026-11-01": "object-center",
  "chameleon-monsters-ball-deeway-2026-10-18": "object-center",
  "chameleon-perreo-poca-luz-h23-deeway-2026-11-13": "object-center",
  "hecho-aqui-boxing-club-martin-lopez-2026-11-28": "object-center",
  "ambar-lounge-sebastian-crozz-2026-11-28": "object-center",
  "camara-nueva-cedula-samir-chami-2026-12-02": "object-center",
  "ocean-world-terrace-graduation-bash-day-2026-12-04": "object-center",
  "esd-christmas-kids-flea-market-2026-12-05": "object-center",
  "bellas-artes-muestra-didactica-navidad-2026-12-10": "object-center",
  "kite-street-son-de-keka-navidad-2026-12-12": "object-center",
  "aura-blanco-camilo-taveras-2026-12-19": "object-center",
  "meclao-aniversario-9-chris-plasencia-2026-12-19": "object-center",
  "fortaleza-taller-ramon-francisco-2026-12-20": "object-center",
  "ambar-lounge-necro-2026-12-19": "object-center",
  "vinoteca-nexo-2026-12-26": "object-center",
  "five-star-liquor-mambo-monarka-2026-12-20": "object-center",
  "d-monchi-lunes-pal-que-puede-la-nota-2026-12-21": "object-center",
  "cedaky-santa-claus-2026-12-22": "object-center",
  "ibiza-lounge-full-moon-party-2026-12-23": "object-center",
  "groundzero-watson-g-sey-fey-fe-2026-12-27": "object-center",
  "twenty-disco-la-fiesta-darwin-estrella-2026-12-24": "object-center",
  "voyvoy-friday-vibes-davie-b-2026-12-25": "object-top",
  "altos-afterwork-navidad-jose-gonzalez-2026-12-25": "object-top",
  "twenty-disco-que-paso-ayer-2026-12-26": "object-[50%_58%]",
  "kaovanny-natura-cabana-2026-12-26": "object-[50%_42%]",
  "exploring-nights-edward-cruz-2027-01-07": "object-[50%_40%]",
  "tiki-bar-catamaran-party-2027-01-23": "object-top",
  "serenade-nye-gala-villa-taina-2026-12-31": "object-center",
  // Portrait flyer — JANGUEO XMAS sits in the lower band; keep the headline in card crops.
  "hideout-jangueo-xmas-roger-santana-2026-12-26": "object-[50%_62%]",
  "front-loop-christmas-dinner-allison-2026-12-25": "object-center",
  "ibiza-lounge-noche-de-vinilos-2026-12-25": "object-center",
  "ambar-lounge-merry-christmas-jhon-parra-2026-12-24": "object-center",
  "ambar-lounge-hasta-que-se-acabe-adrian-tineo-2026-12-26": "object-center",
  "twenty-disco-after-christmas-manny-figueroa-2026-12-25": "object-center",
  "kibayo-tides-2026-12-26": "object-center",
  "nueve-kelvin-gonzalez-2026-12-23": "object-center",
  "d-monchi-noche-stripper-2026-12-25": "object-center",
  "the-last-drink-party-de-la-persona-2026-12-25": "object-center",
  "d-monchi-sabado-de-bandidos-kitipo-2026-12-26": "object-center",
  "hard-rock-nick-ken-2026-12-26": "object-center",
  "d-monchi-noche-de-soltera-2026-12-28": "object-center",
  "punto-frio-show-de-strippers-2026-12-24": "object-center",
  "terraza-isla-deury-2026-12-25": "object-center",
  "037-bar-crazy-design-2026-12-27": "object-center",
  "casa-tuva-playa-dorada-black-white-nye-2026-12-31": "object-center",
  "ocean-world-terrace-nye-2027-2026-12-31": "object-center",
  "rancho-catalina-sarah-graciano-2026-12-27": "object-center",
  "tiki-bar-christmas-poche-2026-12-25": "object-center",
  "twenty-disco-new-year-madness-soky-2026-12-31": "object-center",
  "cheers-jess-root-live-2026-12-26": "object-top",
  "lokuras-pop-los-waristiky-2026-12-27": "object-top",
  "los-primos-new-year-2027-dj-choco-2026-12-31": "object-[50%_20%]",
  "front-loop-yvonnes-band-beach-concert-2026-12-29": "object-center",
  "ashley-bar-lounge-dj-flacome-2026-12-27": "object-top",
  "ambar-lounge-new-year-on-top-2026-12-31": "object-top",
  "chameleon-welcome-2027-yoan-retro-2027-01-02": "object-top",
  "twenty-disco-antes-que-se-acabe-marbel-solis-2026-12-30": "object-top",
  "toscana-nightclub-party-de-despedida-nye-2026-12-31": "object-top",
  "lokuras-pop-chiche-almonte-2027-01-03": "object-top",
  "ambar-lounge-the-end-bandoleras-2026-12-30": "object-top",
  "aura-dj-christoo-nye-2026-12-31": "object-top",
  "d-monchi-new-year-2027-dj-kitipo-2026-12-31": "object-top",
  "d-monchi-sabado-prendio-junier-lockward-2027-01-02": "object-top",
  "d-monchi-sin-limites-dj-real-2027-01-03": "object-top",
  "playa-cabarete-simpaticos-quimico-2027-01-04": "object-top",
  "037-bar-pedrito-reynoso-banda-sin-limites-2027-01-02": "object-top",
  "gypsy-bowls-allison-sade-2027-01-03": "object-top",
  "ibiza-lounge-afro-house-aldenkings-taif-2027-01-08": "object-top",
  "trolley-pop-arranca-2027-sosua-2027-01-08": "object-top",
  "crew-heaven-ano-nuevo-junier-lockward-2027-01-01": "object-top",
  "ambar-lounge-the-first-marbel-solis-2027-01-02": "object-center",
  "twenty-disco-not-sleep-jhnx-parra-2027-01-02": "object-center",
  "rancho-catalina-emileni-francisco-2027-01-03": "object-center",
  "toscana-welcome-2027-dj-choco-2027-01-01": "object-top",
  "ibiza-lounge-nye-gino-le-noir-2026-12-31": "object-top",
  "ibiza-lounge-golden-groove-2027-01-02": "object-top",
  "disco-club-gogo-angel-carela-2026-12-30": "object-center",
  "voyvoy-dominican-party-folklore-2026-12-29": "object-center",
  "tiki-bar-nye-dr-jake-ronald-2026-12-31": "object-center",
  "brasero-ray-junior-nye-dinner-2026-12-31": "object-top",
  "aura-eduardo-abi-harb-violin-2026-12-31": "object-center",
  "petit-francois-new-years-eve-2026-12-31": "object-center",
  "la-lola-new-years-eve-gala-2026-12-31": "object-center",
  "hard-rock-nye-hits-2026-12-31": "object-center",
  "green-one-xmas-pajama-brunch-2026-12-19": "object-center",
  "green-one-mitch-lopez-2026-12-26": "object-center",
  "el-parq-latin-friday": "object-center",
  "alcaldia-encendido-arbol-parque-central-2026-12-06": "object-center",
  "alcaldia-presentacion-musical-parque-central-2026-12-10": "object-center",
  "propeep-luces-navidad-mark-b-2026-12-10": "object-center",
  "grand-prix-manny-manuel-el-tuny-2026-12-11": "object-left",
  "hecho-aqui-cabarete-sostenible-2026-12-12": "object-center",
  "natura-market-holiday-2026-12-20": "object-center",
  "chameleon-vibras-party-monarka-2026-11-22": "object-center",
  "el-liquito-deeway-2026-11-15": "object-center",
  "dominican-surf-festival-2026-12-10": "object-center",
  "motion-by-the-ocean-encuentro-2026-12-13": "object-center",
  "lokuras-pop-melvin-swing-2026-12-13": "object-center",
  "lokuras-pop-caballitos-junior-2026-12-20": "object-center",
  "meclao-frankely-bday-black-white-2026-12-26": "object-center",
  "hideout-christmas-edition-jhon-parra-2026-12-19": "object-center",
  "la-quinta-rosa-goals-girlies-2027-01-09": "object-center",
  "moa-cabrera-rancho-catalina-2026-12-20": "object-[58%_42%]",
  // 3:4 IG cover needs the JUE 24 / SEBASTIAN CROZZ band; 38% snapped to top.
  "meclao-feliz-navidad-sebastian-crozz-2026-12-24": "object-[50%_55%]",
  "meclao-navidad-pal-pueblo-gaby-luna-2026-12-25": "object-[50%_38%]",
  "sambalu-christmas-eve-cafe-meclao-2026-12-24": "object-[50%_42%]",
  "front-loop-tyson-soul-saturdays": "object-[50%_62%]",
  "ya-habibi-grand-opening-2026-12-15": "object-center",
  "aguinaldo-5k-navideno-2026-12-19": "object-center",
  "waterworks-sosua-daily": "object-center",
  "los-guaos-gran-cabalgata-natural-2026-11-15": "object-center",
  "037-bar-karaoke-2026-11-13": "object-center",
  "meclao-reggaeton-rooftop-mr-alfredo-2026-11-13": "object-center",
  "meclao-viernes-social-junier-lockward-2026-11-20": "object-center",
  "ann-soul-jazz-natura-cabana-2026-10-17": "object-center",
  // Portrait entrance — keep the walkers in a wide crop.
  "nonas-grill-kitchen-daily": "object-[70%_80%]",
  "chill-and-grill-sunday-bingo": "object-top",
  // Karaoke singers sit mid-flyer; object-top cards only show KARAOKE type + scalp tips.
  "chill-and-grill-saturday-karaoke": "object-[50%_52%]",
  // Mirando Pa' Otro Lao 8 — Camilo face mid-frame; object-top cards only show hair + pink type.
  "mirando-pa-otro-lao-8-puerto-plata-2026-11-17": "object-[50%_55%]",
  "flip-flop-monday-happy-hour": "object-bottom",
  "flip-flop-nfl-thursday": "object-center",
  "flip-flop-wing-wednesday": "object-center",
  // Keep the lantern canopy; avoid the close face on the right.
  "el-carey-weekend-nightlife": "object-center lg:object-left",
  // Portrait flyer — keep Mandarin Mondays branding in a wide desktop crop.
  "cheers-mandarin-mondays": "object-center lg:object-left",
  // Portrait Fire & Ice flyer — keep pizza/beer split centered.
  "cheers-fire-ice-thursdays": "object-center",
  // Keep rum glass + cigar in a wide desktop crop.
  "cigar-town-la-pena-thursdays": "object-center lg:object-left",
  "cigar-town-ron-humos": "object-center lg:object-left",
  "cigar-town-martes-sensorial": "object-center lg:object-left",
  // Guitar flyer — keep soundhole/strings in a wide desktop crop.
  "cigar-town-noche-bohemia-2026-09-12": "object-center lg:object-left",
  // Portrait flyer — horse + flag sit mid-right; avoid the white header band on mobile cards.
  "todos-somos-luperon-2026-09-08": "object-[78%_40%] sm:object-center",
  // Square terrace — keep the valley/ocean view, not the palapa rafters.
  "ernesto-betances-rancho-catalina-2026-09-13": "object-center",
  // Portrait salsa flyer — keep the percussion trio in a wide crop.
  "lokuras-pop-percusion-latina-2026-09-20": "object-center",
  // Karaoke flyer — title sits high; keep NOCHE DE Karaoke in wide card crops.
  "lokuras-pop-friday-karaoke": "object-top",
  "nova-detras-de-la-mascara-2026-10-16": "object-center",
  "camara-empresas-codigo-penal-2026-09-16": "object-center",
  "camara-taller-educacion-financiera-2026-10-27": "object-center",
  "camara-taller-marketing-digital-2026-11-05": "object-center",
  // Mid crop (not bare object-center — cards remap that to object-top).
  "camara-taller-servicio-cliente-2026-11-12": "object-[50%_50%]",
  "camara-taller-asociatividad-2026-11-19": "object-center",
  "camara-taller-negocios-sostenibles-2026-12-03": "object-center",
  "luna-lounge-noche-de-exitos-2026-09-19": "object-center",
  "ocean-world-terrace-la-fiera-tipica-2026-09-18": "object-center",
  "rio-sonador-cierre-del-verano-2026-09-20": "object-center",
  "ambar-lounge-reggaeton-2026-09-17": "object-center",
  "cigar-town-karaoke-ladies-night-2026-09-19": "object-center lg:object-left",
  "el-parq-karaoke-thursday": "object-center",
  "voramar-friday-live": "object-center",
  "aura-beach-club-lunes-especiales": "object-center",
  "aura-beach-club-miercoles-margaritas": "object-center",
  "cisco-vengo-social-heartz-aura-2026-09-25": "object-center",
  "francesca-aura-2026-10-01": "object-center",
  "aura-disco-dj-melvin-2026-09-19": "object-center",
  "aura-disco-dj-christo-2026-09-26": "object-center",
  "meclao-house-friday-2026-09-18": "object-center",
  "meclao-house-friday-2026-09-25": "object-center",
  "meclao-rooftop-live-nights": "object-center",
  "meclao-chris-plasencia-2026-09-26": "object-center",
  "disco-club-on-fire-night-2026-10-01": "object-center",
  "disco-club-la-mas-doll-2026-10-02": "object-center",
  "meclao-sammy-bday-jhon-parra-2026-10-01": "object-center",
  "sarah-graciano-rancho-catalina-2026-10-04": "object-center",
  "twenty-disco-friday-dj-tanque-2026-10-02": "object-center",
  "twenty-disco-glam-in-the-dark-2026-10-03": "object-center",
  "twenty-disco-dj-flaco-mc-2026-10-04": "object-top",
  "gypsy-bowls-last-bowl-call-2026-10-03": "object-center",
  "iss-wizard-of-oz-2026-12-17": "object-center",
  "twenty-disco-kiry-curu-2026-10-16": "object-center",
  "isabela-food-fest-kiry-curu-2026-12-19": "object-center",
  "isabela-food-fest-el-nene-amenazzy-2026-12-19": "object-center",
  "ivan-garcia-eulogio-badia-2026-10-24": "object-center",
  "ivan-garcia-cafe-opera-codigo-clown-2026-10-31": "object-center",
  // Portrait singer flyer — keep face in wide hero (was object-center).
  "ann-soul-aura-cabarete-2026-10-15": "object-top",
  "ivan-garcia-tierra-de-paso-2026-10-15": "object-center",
  "fenate-2026-sala-ivan-garcia": "object-center",
  "hard-rock-banditalia-2026-10-17": "object-center",
  "aura-after-dark-carlos-rivera-2026-10-10": "object-center",
  "drifter-sunset-into-the-night": "object-center",
  "pop-cinemas-week-2026-10-08": "object-center",
  "pop-cinemas-week-2026-10-15": "object-center",
  "la-lola-back-to-northside-2026-07-04": "object-center",
  "ambar-lounge-emil-roman-2026-09-26": "object-center",
  "ambar-lounge-gaby-luna-2026-10-03": "object-center",
  "ocean-world-terrace-deury-luciano-2026-10-16": "object-center",
  "ocean-world-terrace-old-school-2026-10-17": "object-center",
  // Sunset + string lights sit mid/low — card default object-top keeps the dark overhang.
  "terraza-ocean-world-evenings": "object-[50%_58%]",
  "meclao-galaxy-experience-carloxx-2026-10-03": "object-center",
  "meclao-house-friday-2026-10-02": "object-center",
  "kite-street-salsa-sabor-latino-2026-10-04": "object-center",
  "kite-street-bachata-sabor-latino-2026-10-11": "object-center",
  "waterfront-sosua-jazz-collective-2026-10-09": "object-center",
  "twenty-disco-aventura-edition-2026-10-10": "object-center",
  "twenty-disco-friday-dj-yosma-2026-10-09": "object-center",
  "meclao-reggaeton-dj-yosma-2026-10-09": "object-center",
  "meclao-tulum-after-dark-sebastian-crozz-2026-10-10": "object-center",
  "meclao-old-school-tropical-dj-choco-2026-10-16": "object-center",
  "meclao-a-oscura-yona-ramz-2026-10-17": "object-center",
  "cedaky-mall-fiesta-disfraces-2026-10-24": "object-center",
  "hard-rock-old-school-party-2026-11-07": "object-center",
  "ocean-world-terrace-luces-navidenas-2026-11-01": "object-center",
  "ojo-rojo-halloween-2026-10-31": "object-center",
  "ambar-lounge-perreo-negro-2026-10-10": "object-center",
  "ambar-lounge-too-noise-2026-10-17": "object-center",
  "disco-club-halloween-2026-10-30": "object-center",
  "disco-club-domingo-de-calle": "object-center",
  "natura-market-2026-11-01": "object-center",
  "natura-market-2027-01-03": "object-center",
  "front-loop-tyson-soul-nye-dinner-2026-12-31": "object-center",
  "natura-new-years-eve-dinner-2026-12-31": "object-center",
  "twenty-disco-lil-nay-2027-01-01": "object-top",
  "hideout-save-the-date-2027-01-02": "object-center",
  "plaza-sinfonica-juvenil-ano-nuevo-2027-01-01": "object-top",
  "ojo-welcome-2027-nye-2026-12-31": "object-center",
  "the-last-drink-los-de-la-vibra-2027-01-01": "object-top",
  "aruma-fiesta-fin-de-ano-2026-12-31": "object-center",
  "disco-club-happy-new-year-party-2026-12-31": "object-center",
  "meclao-happy-new-year-sebastian-crozz-chris-plasencia-2026-12-31":
    "object-center",
  "kerubanda-bomba-texaco-imbert-2026-12-30": "object-top",
  "neutro-teeva-nye-2026-12-31": "object-center",
  "darustin-dj-flow-nye-2026-12-31": "object-top",
  "rehabilitahumor-carlos-sanchez-ocean-world-2027-01-10": "object-center",
  "vinoteca-banda-modelo-2027-01-16": "object-top",
  "gyfitness-coffee-party-run-2027-01-24": "object-center",
  "hard-rock-running-for-love-2027-03-06": "object-center",
  "natura-cabana-halloween-2026-10-31": "object-center",
  "blue-ice-halloween-chimbala-2026-10-31": "object-center",
  "amarea-one-last-escape-2026-11-07": "object-center",
  "amarea-beach-brunch-aura-2026-11-08": "object-center",
  "amarea-rooftop-closing-aura-2026-11-08": "object-center",
  "emileni-francisco-rancho-catalina-2026-10-11": "object-center",
  "lizandro-diaz-luna-lounge-2026-10-11": "object-center",
  "feel-the-boom-marianna-kite-street-2026-10-16": "object-top",
  "hard-rock-feria-empleos-2026-10-05": "object-center",
  "twenty-disco-paradise-in-hell-2026-10-31": "object-center",
  "twenty-disco-party-mask-black-white-2026-10-17": "object-center",
  "petit-francois-halloween-2026-10-30": "object-center",
  "twenty-disco-luis-brown-2026-10-30": "object-center",
  "finely-mirador-inauguracion-2026-09-25": "object-center",
  "cabarete-stand-up-vol-2-2026-10-24": "object-center",
  "ocean-world-terrace-singing-talent-2026-09-16": "object-center",
  "duo-maryem-rancho-catalina-2026-09-20": "object-center",
  // Flyer faces sit low — default mobile object-top crops them; keep center on all breakpoints.
  "hard-rock-rising-final-local-2026-09-23": "object-left",
  "sosua-food-market-dj-one-d-2026-09-25": "object-top",
  "sosua-food-market-dj-henry-2026-10-02": "object-center",
  "sosua-food-market-oktoberfest-tropical-2026-10-17": "object-center",
  "sosua-food-market-halloween-cine-2026-10-31": "object-center",
  "sosua-food-market-daily": "object-center",
  "ocean-world-terrace-karaoke-wednesday": "object-center",
  "la-lola-dj-one-d-feriado-2026-09-24": "object-center",
  "aura-halloween-party-2026-10-31": "object-center",
  "la-lola-noche-de-nenas-blanco-2026-09-25": "object-center",
  // Guitar portrait — keep face in wide Coming up / list crops.
  "cigar-town-eddy-almonte-2026-09-26": "object-top lg:object-left",
  "joaquin-sanchez-rancho-catalina-2026-09-27": "object-top",
  "hard-rock-descubre-sosua-2026-09-26": "object-center",
  "trolley-descubre-sosua-2026-09-26": "object-center",
  "waterfront-descubre-sosua-2026-09-27": "object-center",
  "eat-street-market-ocean-one-2026-09-27": "object-top",
  "aldo-sax-casa-caribe-2026-09-24": "object-top",
  "sovereign-sister-summit-2026-11-04": "object-center",
  // Square beach heart — face sits mid/low; card default object-top keeps canopy and crops her under the title.
  "sunset-laughter-club-cabarete": "object-[50%_52%]",
  // Yoga duo sits mid/low under the thatch — object-top home cards keep roof and crop the practice.
  "natura-cabana-yoga-daily": "object-[50%_58%]",

  // DJ Flacome flyer — keep face + controller in Coming up / list crops.
  "feria-ganadera-el-cupey-2026": "object-center",
  "nueve-sabados-bailables": "object-center",
  "nueve-jueves-despecho": "object-center",
  "nueve-bingo-friday": "object-center",
  "nueve-80s-90s-por-siempre-2026-10-24": "object-center",
  "licor-lab-car-show-2026-10-10": "object-center",
  "grand-prix-sabado-bailable": "object-center",
  "grand-prix-jueves-stripper-show": "object-center",
  "lizandro-diaz-grand-prix-2026-10-02": "object-center",
  "el-goldito-de-oro-grand-prix-2026-10-09": "object-center",
  "fiesta-halloween-grand-prix-2026-10-30": "object-center",
  "el-cuervo-hideout-popup-2026-10-16": "object-center",
  "hideout-miercoles-rock-en-espanol": "object-center",
  "cheo-almonte-grand-prix-2026-09-25": "object-top",
  // Tall Vinoteca flyer — keep Chiche + accordion in wide card crops.
  "chiche-almonte-vinoteca-2026-10-17": "object-top",
  // Tall Aura Cinema flyer — keep aura wordmark + ballerina silhouette in card crops.
  "aura-cinema-abigail-2026-10-06": "object-top",
  // Skull + title sit mid-frame — center for detail hero / card crops.
  "aura-cinema-nadie-duerme-bosque-2026-10-13": "object-center",
  // Tall MKNI flyer — keep Costa Norte / DJ SET BY / face in card crops.
  "mkni-after-party-villa-taina-2026-10-24": "object-top",
  "alex-rene-rancho-catalina-2026-11-08": "object-center",
  "4to-dia-rancho-catalina-2026-11-15": "object-center",
  "euridis-mena-rancho-catalina-2026-11-22": "object-center",
  "nicole-espinal-rancho-catalina-2026-11-29": "object-center",
  "ivano-rancho-catalina-2026-12-06": "object-center",
  // Portrait LIVE flyer — face + ALLISON SADE sit upper-third; center crop chops the head.
  "beach-club-allison-sade-2026-12-03": "object-top",
  "beach-club-big-d-2026-12-10": "object-center",
  "sapphic-poetry-night-crea-2026-12-19": "object-center",
  "la-lola-dancing-weekend-2026-11-13": "object-center",
  "evolution-papy-crish-2026-11-14": "object-center",
  // Mid crop (not bare object-center — cards remap that to object-top).
  "tyson-band-aura-2026-11-12": "object-[50%_50%]",
  "bachata-colmado-cabarete-2026-11-27": "object-center",
  "pregame-roof-domino-sessions-weekly": "object-center",
  "ojo-noche-latina-back-to-bachata-2026-11-12": "object-center",
  "twenty-disco-friday-lirol-j-2026-11-13": "object-center",
  "twenty-disco-ladies-night-2026-11-26": "object-center",
  "twenty-disco-friday-junier-lockward-2026-11-27": "object-center",
  "twenty-disco-flashback-2017-2026-11-28": "object-center",
  "galerias-padel-oceano-limpio-2026-11-28": "object-center",
  "fortaleza-san-felipe-encendido-luces-azules-2026-11-13": "object-center",
  "spotland-fit-fusion-night-volumen-2-2026-11-18": "object-center",
  "spotland-fit-fusion-night-volumen-2-2026-12-03": "object-center",
  "aqualia-kids-rave-host-2026-12-26": "object-center",
  "salsa-sobre-las-olas-anfiteatro-2026-12-05": "object-center",
  "leos-banana-fiesta-blanca-2026-11-27": "object-center",
  "leos-banana-enrico-music-live-2026-11-26": "object-center",
  "leos-banana-nye-saul-tower-2026-12-31": "object-center",
  "terraza-isla-banda-sin-limite-2026-11-20": "object-center",
  "aguaji-tiempo-de-las-mariposas-2026-11-21": "object-center",
  "renovacion-hispanidad-felix-jimenez-2026-11-20": "object-top",
  "isabela-food-fest-dj-opg-2026-12-20": "object-center",
  "cabarete-stand-up-vol-3-2026-11-21": "object-center",
  "disco-club-pijama-party-2026-11-13": "object-center",
  "samuel-gonzalez-la-lola-2026-12-05": "object-center",
  "twenty-disco-gran-noche-tipica-2026-11-08": "object-center",
  // Lips / glass / “bandoleras” title sit low on the portrait flyer.
  "ambar-lounge-bandoleras-fridays-weekly": "object-bottom",
  "ambar-lounge-bandoleras-2026-11-06": "object-top",
  "isabela-food-fest-ronny-manuel-2026-12-20": "object-top",
  // Face sits under the script title — keep Luis Vargas in the card crop.
  "kiandy-ranch-luis-vargas-navidad-2026-12-27": "object-[50%_46%]",
  "chameleon-sunday-obsession-deeway-2026-12-13": "object-[50%_34%]",
  "chameleon-rey-navidad-monarka-2026-12-27": "object-[50%_42%]",
  "ambar-lounge-carlos-rivera-2026-12-12": "object-[50%_36%]",
};

/**
 * Locale-specific curated flyers (EN/ES/FR posters). Default
 * {@link EVENT_IMAGE_FILES} stays the EN fallback when locale is omitted.
 */
const EVENT_IMAGE_LOCALE_FILES: Record<
  string,
  Partial<Record<Locale, string>>
> = {
  "petit-francois-canadian-thanksgiving-2026-10-12": {
    en: "petit-francois-canadian-thanksgiving-2026-10-12-en.jpg",
    es: "petit-francois-canadian-thanksgiving-2026-10-12-es.jpg",
    fr: "petit-francois-canadian-thanksgiving-2026-10-12-fr.jpg",
  },
};

function curatedEventImageFile(
  eventId: string,
  locale?: Locale,
): string | undefined {
  const resolvedId = EVENT_IMAGE_ALIASES[eventId] ?? eventId;
  if (locale) {
    const localized = EVENT_IMAGE_LOCALE_FILES[resolvedId]?.[locale];
    if (localized) return localized;
  }
  return (
    EVENT_IMAGE_FILES[resolvedId] ??
    EVENT_IMAGE_PREFIXES.find((p) => resolvedId.startsWith(p.prefix))?.file
  );
}

export function getEventImageUrl(
  eventId: string,
  locale?: Locale,
): string | undefined {
  const file = curatedEventImageFile(eventId, locale);
  return file ? `/events/${file}?v=${getAppVersion()}` : undefined;
}

/** Official program / schedule flyer for in-app lightbox (not the card hero). */
const EVENT_PROGRAM_IMAGE_FILES: Record<string, string> = {
  "feria-ganadera-el-cupey-2026": "feria-ganadera-el-cupey-2026-programa.jpg",
};

export function getEventProgramImageUrl(eventId: string): string | undefined {
  const file = EVENT_PROGRAM_IMAGE_FILES[eventId];
  return file ? `/events/${file}?v=${getAppVersion()}` : undefined;
}

/**
 * Detail-page hero carousel. Card heroes stay on {@link EVENT_IMAGE_FILES};
 * each slide may resolve a different venue for the “View venue” control.
 */
const EVENT_GALLERY_SLIDES: Record<
  string,
  Array<{ file: string; venueSlug?: string; label?: string }>
> = {
  "natura-new-years-eve-dinner-2026-12-31": [
    {
      file: "natura-new-years-eve-dinner-2026-12-31.jpg",
      venueSlug: "natura-cabana",
      label: "New Year’s dinner",
    },
    {
      file: "natura-new-years-eve-dinner-menu-en-2026-12-31.jpg",
      venueSlug: "natura-cabana",
      label: "Menu (English)",
    },
    {
      file: "natura-new-years-eve-dinner-menu-es-2026-12-31.jpg",
      venueSlug: "natura-cabana",
      label: "Menú (español)",
    },
  ],
  "petit-francois-new-years-eve-2026-12-31": [
    {
      file: "petit-francois-new-years-eve-2026-12-31.jpg",
      venueSlug: "le-petit-francois",
      label: "New Year’s Eve 2027",
    },
    {
      file: "petit-francois-new-years-eve-incluye-2026-12-31.jpg",
      venueSlug: "le-petit-francois",
      label: "¿Qué incluye?",
    },
  ],
  "ambar-lounge-new-year-on-top-2026-12-31": [
    {
      file: "ambar-lounge-new-year-on-top-2026-12-31.jpg",
      venueSlug: "ambar-lounge-pop",
      label: "New Year On Top",
    },
    {
      file: "ambar-lounge-new-year-on-top-side-a-2026-12-31.jpg",
      venueSlug: "ambar-lounge-pop",
      label: "Side A — Sebastián Crozz · Darvin Estrella",
    },
    {
      file: "ambar-lounge-new-year-on-top-side-b-2026-12-31.jpg",
      venueSlug: "ambar-lounge-pop",
      label: "Side B Rooftop — Yona Ramz · El Caballito de Mao",
    },
  ],
  "twenty-disco-bellakeo-roger-santana-2026-12-19": [
    {
      file: "twenty-disco-bellakeo-roger-santana-2026-12-19.jpg",
      venueSlug: "twenty-disco-lounge",
      label: "Roger Santana",
    },
    {
      file: "twenty-disco-bellakeo-gaby-luna-2026-12-19-v2.jpg",
      venueSlug: "twenty-disco-lounge",
      label: "Gaby Luna",
    },
    {
      file: "twenty-disco-bellakeo-yeffrey-estrella-2026-12-19.jpg",
      venueSlug: "twenty-disco-lounge",
      label: "Yeffrey Estrella",
    },
  ],
  "aqualia-kids-rave-host-2026-12-26": [
    {
      file: "aqualia-kids-rave-host-2026-12-26.jpg",
      venueSlug: "aqualia-kids",
      label: "Kids Rave",
    },
    {
      file: "aqualia-kids-rave-host-2026-12-19-incluye.jpg",
      venueSlug: "aqualia-kids",
      label: "What’s included",
    },
    {
      file: "aqualia-kids-rave-host-2026-12-19-info.jpg",
      venueSlug: "aqualia-kids",
      label: "The Info",
    },
  ],
  "puente-la-guinea-daily": [
    {
      file: "puente-la-guinea-daily-v2.jpg",
      venueSlug: "puente-la-guinea",
      label: "Today",
    },
    {
      file: "puente-la-guinea-historic-v2.jpg",
      venueSlug: "puente-la-guinea",
      label: "Historic view",
    },
  ],
  "pop-cinemas-week-2026-10-15": [
    {
      file: "pop-cinemas-week-2026-10-15-posters.jpg",
      venueSlug: "pop-cinemas-playa-dorada",
      label: "Oct 15–21 posters",
    },
    {
      file: "pop-cinemas-week-2026-10-15-sacrificio.jpg",
      venueSlug: "pop-cinemas-playa-dorada",
      label: "Sacrificio: Los Elegidos",
    },
    {
      file: "pop-cinemas-week-2026-10-15-onslaught.jpg",
      venueSlug: "pop-cinemas-playa-dorada",
      label: "Onslaught",
    },
  ],
  "terraza-ocean-world-evenings": [
    {
      file: "terraza-ocean-world-evenings.jpg",
      venueSlug: "ocean-world",
      label: "Sunset terrace",
    },
    {
      file: "terraza-ocean-world-evenings-marina.jpg",
      venueSlug: "ocean-world",
      label: "Marina terrace setup",
    },
  ],
  "ivan-garcia-tierra-de-paso-2026-10-15": [
    {
      file: "ivan-garcia-tierra-de-paso-2026-10-15.jpg",
      venueSlug: "ivan-garcia-teatro-escuela",
      label: "Tierra de Paso",
    },
    {
      file: "ivan-garcia-tierra-de-paso-2026-10-15-doors.jpg",
      venueSlug: "ivan-garcia-teatro-escuela",
      label: "Doors close 7:10 PM",
    },
  ],
  "nueve-80s-90s-por-siempre-2026-10-24": [
    {
      file: "nueve-80s-90s-por-siempre-2026-10-24-mixtape.jpg",
      venueSlug: "nueve-puerto-plata",
      label: "Life is a mixtape",
    },
    {
      file: "nueve-80s-90s-por-siempre-2026-10-24-disyoquey.jpg",
      venueSlug: "nueve-puerto-plata",
      label: "Los Disyoquey — DJ Yona & DJ Alex G",
    },
    {
      file: "nueve-80s-90s-por-siempre-2026-10-24.jpg",
      venueSlug: "nueve-puerto-plata",
      label: "80s–90s Por Siempre flyer",
    },
  ],
  "cabarete-stand-up-vol-3-2026-11-21": [
    {
      file: "cabarete-stand-up-vol-3-2026-11-21-v2.jpg",
      venueSlug: "hotel-villa-taina",
      label: "Cream poster — Juan Carlos Pichardo",
    },
    {
      file: "cabarete-stand-up-vol-3-2026-11-21-blue.jpg",
      venueSlug: "hotel-villa-taina",
      label: "Blue poster — Juan Carlos Pichardo",
    },
  ],
  "amarea-rooftop-closing-aura-2026-11-08": [
    {
      file: "amarea-rooftop-closing-aura-matoz-2026-11-08.jpg",
      venueSlug: "aura-beach-club-cabarete",
      label: "Matoz",
    },
    {
      file: "amarea-rooftop-closing-aura-jordy-estrella-2026-11-08.jpg",
      venueSlug: "aura-beach-club-cabarete",
      label: "Jordy Estrella",
    },
    {
      file: "amarea-rooftop-closing-aura-too-noise-2026-11-08.jpg",
      venueSlug: "aura-beach-club-cabarete",
      label: "Too Noise",
    },
  ],
  "voyvoy-social-heartz-2026-11-07": [
    {
      file: "voyvoy-social-heartz-2026-11-07.jpg",
      venueSlug: "voyvoy-cabarete",
      label: "Sibil",
    },
    {
      file: "voyvoy-social-heartz-jordy-sanchez-2026-11-07.jpg",
      venueSlug: "voyvoy-cabarete",
      label: "Jordy Sánchez",
    },
    {
      file: "voyvoy-social-heartz-drea-2026-11-07.jpg",
      venueSlug: "voyvoy-cabarete",
      label: "drea",
    },
    {
      file: "voyvoy-social-heartz-ale-b2b-oily-2026-11-07.jpg",
      venueSlug: "voyvoy-cabarete",
      label: "ale b2b oily",
    },
    {
      file: "voyvoy-social-heartz-nissa-gomez-2026-11-07.jpg",
      venueSlug: "voyvoy-cabarete",
      label: "Nissa Gomez",
    },
  ],
  "masters-surf-reunion-10-2026": [
    {
      file: "masters-surf-reunion-10-2026-fri-opening-v2.jpg",
      venueSlug: "natura-cabana",
      label: "Friday opening — Natura Cabana",
    },
    {
      file: "masters-surf-reunion-10-2026-sat-day1.jpg",
      venueSlug: "coconuts-playa-encuentro",
      label: "Saturday Day 1 — Coconuts",
    },
    {
      file: "masters-surf-reunion-10-2026-sun-day2.jpg",
      venueSlug: "coconuts-playa-encuentro",
      label: "Sunday Day 2 — Coconuts",
    },
    {
      file: "masters-surf-reunion-10-2026-mon-finals.jpg",
      venueSlug: "coconuts-playa-encuentro",
      label: "Monday finals — Coconuts",
    },
  ],
  "mirando-pa-otro-lao-8-puerto-plata-2026-11-17": [
    {
      file: "mirando-pa-otro-lao-8-parque-central-2026-12-03.jpg",
      venueSlug: "plaza-independencia",
      label: "Parque Central — Thu 3 Dec 7 PM",
    },
    {
      file: "mirando-pa-otro-lao-8-puerto-plata-2026-11-17-v2.jpg",
      venueSlug: "plaza-independencia",
      label: "Festival flyer — Camilo Carrau",
    },
  ],
  "twenty-disco-money-heist-2026-11-21": [
    {
      file: "twenty-disco-money-heist-2026-11-21.jpg",
      venueSlug: "twenty-disco-lounge",
      label: "Money Heist Party",
    },
    {
      file: "twenty-disco-money-heist-felix-fire-2026-11-21.jpg",
      venueSlug: "twenty-disco-lounge",
      label: "Félix Fire",
    },
    {
      file: "twenty-disco-money-heist-la-paulina-2026-11-21.jpg",
      venueSlug: "twenty-disco-lounge",
      label: "La Paulina",
    },
    {
      file: "twenty-disco-money-heist-jhunior-2026-11-21.jpg",
      venueSlug: "twenty-disco-lounge",
      label: "Jhunior",
    },
    {
      file: "twenty-disco-money-heist-masiory-2026-11-21.jpg",
      venueSlug: "twenty-disco-lounge",
      label: "Masiory",
    },
    {
      file: "twenty-disco-money-heist-papi-cejas-2026-11-21.jpg",
      venueSlug: "twenty-disco-lounge",
      label: "Papi Cejas",
    },
  ],
  "ocean-world-terrace-graduation-bash-2026-11-20": [
    {
      file: "ocean-world-terrace-graduation-bash-2026-11-20-v2.jpg",
      venueSlug: "ocean-world",
      label: "Melving Swing",
    },
    {
      file: "ocean-world-terrace-graduation-bash-2026-11-20.jpg",
      venueSlug: "ocean-world",
      label: "Graduation Bash",
    },
  ],
  "pedro-santana-sus-dias-contados-2026-11-24": [
    {
      file: "pedro-santana-sus-dias-contados-2026-11-24.jpg",
      venueSlug: "sociedad-cultural-renovacion",
      label: "Sus días contados",
    },
    {
      file: "sociedad-cultural-renovacion-library.jpg",
      venueSlug: "sociedad-cultural-renovacion",
      label: "Biblioteca Renovación",
    },
    {
      file: "sociedad-cultural-renovacion-reading-room.jpg",
      venueSlug: "sociedad-cultural-renovacion",
      label: "Reading room",
    },
  ],
  "groundzero-gala-night-love-love-2026-11-29": [
    {
      file: "groundzero-gala-night-love-love-2026-11-29.jpg",
      venueSlug: "ground-zero-disco",
      label: "Gala Night Love Love — L WON",
    },
    {
      file: "groundzero-gala-night-love-love-2026-11-29-junier-melo.jpg",
      venueSlug: "ground-zero-disco",
      label: "DJ Junier & DJ Melo",
    },
  ],
  "latin-disco-welcome-christmas-2026-12-04": [
    {
      file: "latin-disco-welcome-christmas-2026-12-04-v3.jpg",
      venueSlug: "disco-club-brugal",
      label: "Crimson",
    },
    {
      file: "latin-disco-welcome-christmas-2026-12-04-violet-v2.jpg",
      venueSlug: "disco-club-brugal",
      label: "Violet",
    },
  ],
  "aura-blanco-camilo-taveras-2026-12-19": [
    {
      file: "la-lola-blanco-2026-12-19.jpg",
      venueSlug: "la-lola-malecon",
      label: "Yona · Camilo · Joaco",
    },
  ],
  "castillo-mundo-king-daily": [
    {
      file: "castillo-mundo-king-daily.jpg",
      venueSlug: "castillo-mundo-king",
      label: "Hilltop",
    },
    {
      file: "castillo-mundo-king-daily-towers.jpg",
      venueSlug: "castillo-mundo-king",
      label: "Towers",
    },
    {
      file: "castillo-mundo-king-daily-facade.jpg",
      venueSlug: "castillo-mundo-king",
      label: "Facade",
    },
    {
      file: "castillo-mundo-king-daily-entrance.jpg",
      venueSlug: "castillo-mundo-king",
      label: "Entrance",
    },
    {
      file: "castillo-mundo-king-daily-gallery-hall.jpg",
      venueSlug: "castillo-mundo-king",
      label: "Gallery hall",
    },
    {
      file: "castillo-mundo-king-daily-gods-of-art.jpg",
      venueSlug: "castillo-mundo-king",
      label: "Gods of Art",
    },
    {
      file: "castillo-mundo-king-daily-sculptures.jpg",
      venueSlug: "castillo-mundo-king",
      label: "Sculptures",
    },
    {
      file: "castillo-mundo-king-daily-stone-head.jpg",
      venueSlug: "castillo-mundo-king",
      label: "Stone head",
    },
    {
      file: "castillo-mundo-king-daily-carved-bed.jpg",
      venueSlug: "castillo-mundo-king",
      label: "Carved bed",
    },
  ],
  "kiandy-ranch-luis-vargas-navidad-2026-12-27": [
    {
      file: "kiandy-ranch-luis-vargas-navidad-2026-12-27.jpg",
      venueSlug: "kiandy-ranch-villa-isabela",
      label: "Luis Vargas",
    },
    {
      file: "kiandy-ranch-luis-vargas-navidad-2026-12-27-hermanos-lopez.jpg",
      venueSlug: "kiandy-ranch-villa-isabela",
      label: "Los Hermanos López",
    },
  ],
  "aguinaldo-5k-navideno-2026-12-19": [
    {
      file: "aguinaldo-5k-navideno-2026-12-19-v2.jpg",
      venueSlug: "letrero-puerto-plata",
      label: "Aguinaldo 5K",
    },
    {
      file: "aguinaldo-5k-navideno-2026-12-19-dj-soky.jpg",
      venueSlug: "letrero-puerto-plata",
      label: "DJ Soky",
    },
  ],
  "kibayo-tides-2026-12-26": [
    {
      file: "kibayo-tides-2026-12-26.jpg",
      venueSlug: "kibayo-cabarete",
      label: "TIDES",
    },
    {
      file: "kibayo-cabarete-pavilion.jpg",
      venueSlug: "kibayo-cabarete",
      label: "Pavilion",
    },
  ],
};

export function getEventGallerySlides(
  eventId: string,
): Array<{ imageUrl: string; venueSlug?: string; label?: string }> {
  const slides = EVENT_GALLERY_SLIDES[eventId];
  if (!slides?.length) return [];
  return slides.map((slide) => ({
    imageUrl: `/events/${slide.file}?v=${getAppVersion()}`,
    venueSlug: slide.venueSlug,
    label: slide.label,
  }));
}

/** Facebook/WhatsApp OG file generated at build (1200×630 baseline JPEG, no query string). */
export function getEventOgImageUrl(eventId: string): string | undefined {
  const file = curatedEventImageFile(eventId);
  if (!file) return undefined;
  const stem = file.replace(/\.(jpe?g|png|webp)$/i, "");
  return `/og/events/${stem}.jpg`;
}

export function getEventHeroObjectPosition(eventId: string): string {
  const resolvedId = EVENT_IMAGE_ALIASES[eventId] ?? eventId;
  // Default top — wide detail heroes with object-cover must not chop faces/heads
  // off portrait flyers. Opt into object-center only when the focal point is mid-frame.
  return EVENT_HERO_OBJECT_POSITION[resolvedId] ?? "object-top";
}

/**
 * Typography-heavy curated assets — fine on event cards, never behind hero type.
 * Also rejected by filename tokens `flyer` / `schedule` / `menu` / `poster`.
 * New flyer art must land here (or stay off {@link HOME_HERO_SCENE_FILES}).
 */
const HOME_HERO_TYPOGRAPHY_HEAVY_FILES = new Set([
  "ultra-infinity-natalija-tumpej-thursdays.jpg",
  "ultra-infinity-nick-levesque-wednesdays.jpg",
  "ultra-infinity-francesca-samu-fridays.jpg",
  "chill-grill-irka-santos-2026-12-09.jpg",
  "casa-arte-sosua-dos-corazones-2026-12-15.jpg",
  "ayluin-castro-rancho-catalina-2026-12-13.jpg",
  "bazar-navideno-dream-project-cabarete-2026-12-20.jpg",
  "beach-club-big-d-2026-12-10.jpg",
  "caribbean-surf-junior-encuentro-2026-12-27-v2.jpg",
  "voyvoy-saturday-session-2026-12-12.jpg",
  "drifter-dj-kinue-2026-12-12.jpg",
  "francesca-samuele-natura-cabana-2026-12-12.jpg",
  "disco-club-hot-night-gogo-2026-12-10.jpg",
  "disco-club-hot-night-gogo-2026-12-10-v2.jpg",
  "disco-club-hot-night-gogo-2026-12-10-hot-red.jpg",
  "aura-cavalier-son-2026-12-10.jpg",
  "sea-horse-cavalier-son-2026-12-12.jpg",
  "cabarete-boxing-sparring-fury-joshua-2026-12-11.jpg",
  "cedaky-mago-gody-navidad-2026-12-12.jpg",
  "serie-121-dj-demente-2026-12-12.jpg",
  "toscana-rey-kruz-2026-12-13.jpg",
  "toscana-rey-kruz-2026-12-13-v2.jpg",
  "exploring-nights-el-grupaso-2026-12-16.jpg",
  "exploring-nights-edward-louder-2026-12-18.jpg",
  "037-bar-narciso-2026-12-18.jpg",
  "efata-music-show-2026-12-18.jpg",
  "nueve-game-night-wednesdays.jpg",
  "la-quinta-rosa-gingerbread-house-2026-12-17.jpg",
  "don-limon-3-anos-aniversario-2026-12-19.jpg",
  "don-limon-3-anos-aniversario-2026-12-19-v2.jpg",
  "jose-flash-party-runner-charamicos-2026-12-26.jpg",
  "jose-flash-party-runner-charamicos-2026-12-26-v2.jpg",
  "jose-flash-party-runner-charamicos-2026-12-26-v3.jpg",
  "037-lizandro-diaz-banda-tipica-2026-12-06.jpg",
  "037-lizandro-diaz-banda-tipica-2026-12-06-v2.jpg",
  "037-lizandro-diaz-banda-tipica-2026-12-06-v3.jpg",
  "hard-rock-nye-hits-2026-12-31.jpg",
  "latin-disco-welcome-christmas-2026-12-04.jpg",
  "latin-disco-welcome-christmas-2026-12-04-v2.jpg",
  "latin-disco-welcome-christmas-2026-12-04-v3.jpg",
  "latin-disco-welcome-christmas-2026-12-04-violet.jpg",
  "latin-disco-welcome-christmas-2026-12-04-violet-v2.jpg",
  "renovacion-navidad-libros-colores-2026-12-05.jpg",
  "renovacion-navidad-libros-colores-2026-12-05-v2.jpg",
  "twenty-disco-colmadon-2026-11-29.jpg",
  "popart-festival-arte-urbano-2026-12-03.jpg",
  "parada-choco-enrico-aperitivo-2026-11-24.jpg",
  "parada-choco-enrico-aperitivo-2026-11-24-v2.jpg",
  "green-one-mitch-lopez-2026-12-26.jpg",
  "green-one-mitch-lopez-2026-12-26-v2.jpg",
  "green-one-mitch-lopez-2026-12-26-v3.jpg",
  "alcaldia-encendido-arbol-parque-central-2026-12-06.jpg",
  "alcaldia-presentacion-musical-parque-central-2026-12-10.jpg",
  "propeep-luces-navidad-mark-b-2026-12-10.jpg",
  "grand-prix-manny-manuel-el-tuny-2026-12-11.jpg",
  "hecho-aqui-cabarete-sostenible-2026-12-12.jpg",
  "el-parq-latin-friday-v2.jpg",
  "el-parq-latin-friday-v3.jpg",
  "el-parq-latin-friday-v4.jpg",
  "el-parq-latin-friday-poster.png",
  "manny-ultimo-del-ano-2026-12-07.jpg",
  "hecho-aqui-hill-van-gogh-2026-11-29.jpg",
  "disco-club-gogo-dancers-2026-11-26-v2.jpg",
  "natura-cabana-thanksgiving-josh-sax-2026-11-26.jpg",
  "novias-atlantico-letras-lienzos-2026-11-25-v2.jpg",
  "hendry-fit-boxeo-puntilla-fridays.jpg",
  "hendry-fit-boxeo-puntilla-fridays-v2.jpg",
  "team-animal-aguinaldo-5k-2026-11-28-v2.jpg",
  "team-animal-aguinaldo-parque-flores-2026-12-05.jpg",
  "serie-121-viernes-descontrol-2026-11-27-v2.jpg",
  "serie-121-sabado-exclusivo-dj-mago-2026-11-28.jpg",
  "serie-121-viernes-dj-franky-2026-12-04.jpg",
  "serie-121-exoticos-dj-demente-2026-12-05.jpg",
  "grand-prix-banda-sin-limite-2026-12-04.jpg",
  "cabarete-boxing-club-wednesday.jpg",
  "grounds-mahjong-101-2026-11-27-v2.jpg",
  "grounds-bazar-navideno-2026-12-05.jpg",
  "aventureros-pop-mujeres-al-volante-2026-11-29-v2.jpg",
  "bazar-alnier-por-siempre-2026-12-05-v2.jpg",
  "bazar-alnier-por-siempre-2026-12-05-v3.jpg",
  "bazar-alnier-por-siempre-2026-12-05-v4.jpg",
  "toscana-nightclub-dj-joel-2026-12-06.jpg",
  "toscana-nightclub-dj-joel-2026-12-06-v2.jpg",
  "disco-club-la-fucking-vibra-2-2026-12-15.jpg",
  "twenty-disco-afterglow-birthday-2026-12-27-v2.jpg",
  "mercadillo-fest-christmas-2026-12-19.jpg",
  "voyvoy-social-friday-flow-dance-weekly.jpg",
  "voyvoy-social-friday-flow-dance-weekly-v2.jpg",
  "voyvoy-sunday-open-mic-v3.jpg",
  "voyvoy-sunday-open-mic-v4.jpg",
  "voyvoy-sunday-open-mic-v5.jpg",
  "ambar-lounge-bandoleras-2026-11-13.jpg",
  "ambar-lounge-carlos-rivera-2026-11-14.jpg",
  "ambar-lounge-darvin-estrella-2026-11-21.jpg",
  "meclao-sabado-latino-dj-choco-2026-11-21.jpg",
  "surfskate-fest-encuentro-2026-12-11.jpg",
  "cab-skateboarding-mini-ramp-jam-2026-12-12.jpg",
  "motion-by-the-ocean-encuentro-2026-12-13.jpg",
  "lokuras-pop-melvin-swing-2026-12-13.jpg",
  "lokuras-pop-caballitos-junior-2026-12-20.jpg",
  "meclao-frankely-bday-black-white-2026-12-26.jpg",
  "hideout-christmas-edition-jhon-parra-2026-12-19.jpg",
  "la-quinta-rosa-goals-girlies-2027-01-09.jpg",
  "moa-cabrera-rancho-catalina-2026-12-20.jpg",
  "meclao-feliz-navidad-sebastian-crozz-2026-12-24.jpg",
  "meclao-navidad-pal-pueblo-gaby-luna-2026-12-25.jpg",
  "sambalu-christmas-eve-cafe-meclao-2026-12-24.jpg",
  "front-loop-tyson-soul-saturdays.jpg",
  "ya-habibi-grand-opening-2026-12-15.jpg",
  "lokuras-pop-caballitos-padre-jr-2026-12-06-v2.jpg",
  "terraza-isla-caballitos-mao-2026-12-04.jpg",
  "twenty-disco-pijama-christmas-2026-12-04.jpg",
  "twenty-disco-pijama-dj-yosma-2026-12-11.jpg",
  "estudio-crea-open-house-hecho-aqui-2026-12-12.jpg",
  "isabela-food-fest-dj-coca-2026-12-18.jpg",
  "isabela-food-fest-dj-dobstim-2026-12-19.jpg",
  "beyond-the-moon-ibiza-lounge-2026-12-18.jpg",
  "aura-cigar-night-2026-12-12.jpg",
  "aura-younjosh-marley-nye-2026-12-31-v2.jpg",
  "steven-cafe-tj-johnson-2026-12-24.jpg",
  "altos-afterwork-roger-santana-2026-12-11.jpg",
  "meclao-dembow-reggaeton-junier-lockward-2026-12-11.jpg",
  "twenty-disco-sabado-de-velocidad-2026-12-12.jpg",
  "punto-frio-domingo-monarka-2026-12-13.jpg",
  "nueve-very-merry-mahjong-2026-12-16.jpg",
  "pregame-roof-welcome-christmas-2026-12-16.jpg",
  "el-kaoba-cabarete-a-traves-de-sus-ojos-2026-12-16.jpg",
  "twenty-disco-bellakeo-roger-santana-2026-12-19.jpg",
  "twenty-disco-bellakeo-roger-santana-2026-12-19-v2.jpg",
  "twenty-disco-bellakeo-gaby-luna-2026-12-19.jpg",
  "twenty-disco-bellakeo-gaby-luna-2026-12-19-v2.jpg",
  "twenty-disco-bellakeo-yeffrey-estrella-2026-12-19.jpg",
  "ruta-navidena-plaza-independencia-2026-12-17.jpg",
  "hard-rock-nick-levesque-cavalier-son-2026-12-18.jpg",
  "puerto-plata-beach-soccer-cup-2027.jpg",
  "isabela-food-fest-dj-pau-morales-2026-12-20.jpg",
  "voyvoy-friday-vibes-allison-sade-2026-12-18.jpg",
  "vaca-sagrada-cafe-meclao-lisbeth-naar-2026-12-19.jpg",
  "kiandy-ranch-luis-vargas-navidad-2026-12-27.jpg",
  "kiandy-ranch-luis-vargas-navidad-2026-12-27-hermanos-lopez.jpg",
  "chameleon-sunday-obsession-deeway-2026-12-13.jpg",
  "chameleon-rey-navidad-monarka-2026-12-27.jpg",
  "ambar-lounge-carlos-rivera-2026-12-12.jpg",
  "ambar-lounge-reggaeton-la-residencia-2026-12-17-v2.jpg",
  "chameleon-navidad-muy-r-soky-2026-12-20.jpg",
  "toscana-nightclub-jacob-henriquez-2026-12-19.jpg",
  "toscana-nightclub-jacob-henriquez-2026-12-19-v2.jpg",
  "tef-grooves-natura-cabana-2026-12-19.jpg",
  "voyvoy-saturday-session-2026-12-19.jpg",
  "voyvoy-saturday-session-2026-12-19-v2.jpg",
  "voyvoy-saturday-session-2026-12-26.jpg",
  "voyvoy-saturday-session-2026-12-26-v2.jpg",
  "toscana-nightclub-grinch-soky-luna-2026-12-26.jpg",
  "voyvoy-nye-randall-2026-12-31.jpg",
  "groundzero-musica-sobre-ruedas-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-la-maqui-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-el-baritico-hd-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-el-murcielago-hd-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-la-lucada-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-team-ciencia-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-the-candy-2026-12-20.jpg",
  "groundzero-musica-sobre-ruedas-punto-40-2026-12-20.jpg",
  "groundzero-domingos-en-tarima.jpg",
  "hard-rock-mj-tribute-dance-2026-12-11.jpg",
  "hard-rock-destino-montaner-2026-12-19.jpg",
  "voyvoy-trivia-thursday.jpg",
  "rancho-catalina-tarde-santa-2026-12-12.jpg",
  "rancho-catalina-tarde-santa-2026-12-12-v2.jpg",
  "calentamiento-aguinaldo-veragua-2026-12-13.jpg",
  "mi-campito-rebels-gran-party-navideno-2026-12-27.jpg",
  "voyvoy-saturday-session-2026-11-28.jpg",
  "voyvoy-saturday-session-2026-12-05.jpg",
  "vinoteca-meneo-agapito-2026-12-19.jpg",
  "ambar-lounge-finetazo-carlos-rodriguez-2026-12-05.jpg",
  "fortaleza-san-felipe-noche-larga-museos-navidad-2026-12-04.jpg",
  "voyvoy-yvonne-band-alain-auclair-2026-12-11.jpg",
  "evolution-de-contrabando-dj-ricky-2026-12-04.jpg",
  "rancho-catalina-nye-2026-12-31.jpg",
  "parada-choco-manilos-band-2026-12-08.jpg",
  "parada-choco-manilos-band-2026-12-08-v2.jpg",
  "tiki-bar-flowdance-2026-12-04.jpg",
  "meclao-parranda-navidena-2026-12-05.jpg",
  "rancho-catalina-navidad-daniel-galan-cafe-colao-2026-12-25-v2.jpg",
  "ambar-lounge-reggaeton-la-residencia-2026-12.jpg",
  "twenty-disco-adrian-tineo-darwin-estrella-2026-11-14.jpg",
  "twenty-disco-money-heist-2026-11-21.jpg",
  "twenty-disco-money-heist-felix-fire-2026-11-21.jpg",
  "twenty-disco-money-heist-la-paulina-2026-11-21.jpg",
  "twenty-disco-money-heist-jhunior-2026-11-21.jpg",
  "twenty-disco-money-heist-masiory-2026-11-21.jpg",
  "twenty-disco-money-heist-papi-cejas-2026-11-21.jpg",
  "disco-club-gogo-dancers-2026-11-19.jpg",
  "chiche-almonte-vinoteca-2026-11-28.jpg",
  "montellano-gran-dia-de-campo-2026-11-21.jpg",
  // Brand sign in frame — keep off Discover / city photo heroes.
  "paella-pop-el-pueblito-pan-v3.jpg",
  "docean-bar-la-insuperable-2026-12-25.jpg",
  "docean-bar-el-prodigio-2026-12-26.jpg",
  "docean-bar-el-prodigio-2026-12-26-v2.jpg",
  "037-bar-meneo-agapito-2026-11-28.jpg",
  "evolution-2ble-k-bujia-planton-2026-12-19.jpg",
  "evolution-2ble-k-bujia-planton-2026-12-19-v2.jpg",
  "los-primos-noche-de-perreo-dj-flaco-2026-11-28.jpg",
  "tiki-bar-retromix-poche-jaquez-2026-11-28.jpg",
  "santa-fe-nye-2026-12-31-v2.jpg",
  "santa-fe-nye-2026-12-31-v3.jpg",
  "aura-girls-in-glow-up-2026-12-05.jpg",
  "aura-alice-wonderland-2026-11-14.jpg",
  "casa-arte-sosua-morphy-legado-2026-11-14-v2.jpg",
  "hard-rock-anne-live-2026-11-14.jpg",
  "hard-rock-magica-navidad-2026-12-19.jpg",
  "aura-galactic-nights-christoo-2026-11-28.jpg",
  "hard-rock-allison-sade-2026-11-27.jpg",
  "hard-rock-karaoke-wednesday-v2.jpg",
  "hard-rock-route-5-live-2026-12-05.jpg",
  "hard-rock-route-5-live-2026-12-05-v2.jpg",
  "hard-rock-morir-sonando-2026-12-12.jpg",
  "hard-rock-tribute-arjona-sebastian-alarcon-2027-02-13.jpg",
  "hard-rock-trio-los-panchos-alisha-2027-02-14.jpg",
  "ocean-world-terrace-rubio-manon-2026-12-04.jpg",
  "toscana-nightclub-gran-apertura-2026-12-04-v2.jpg",
  "toscana-nightclub-gran-apertura-2026-12-04-v3.jpg",
  "toscana-nightclub-gran-apertura-2026-12-04-v4.jpg",
  "toscana-nightclub-jacob-henriquez-2026-12-05.jpg",
  "toscana-nightclub-jacob-henriquez-2026-12-05-v2.jpg",
  "chameleon-sunday-on-fire-yosma-2026-11-15.jpg",
  "chameleon-vibras-party-monarka-2026-11-22.jpg",
  "goddess-francesca-samuele-2026-11-27-v2.jpg",
  "latin-disco-semaforo-yeffrey-estrella-2026-11-20.jpg",
  "latin-disco-white-party-flaco-mc-2026-11-27.jpg",
  "casa-balcon-cooltura-mexico-eterno-2026-11-20-v2.jpg",
  "chameleon-mananitas-kreizy-k-2026-12-05.jpg",
  "isabela-food-fest-la-perversa-2026-12-18.jpg",
  "isabela-food-fest-carlos-el-gusto-2026-12-18.jpg",
  "groundzero-omega-2026-12-18.jpg",
  "groundzero-omega-2026-12-18-v2.jpg",
  "groundzero-gala-night-love-love-2026-11-29.jpg",
  "groundzero-gala-night-love-love-2026-11-29-junier-melo.jpg",
  "hecho-aqui-cabarete-2026-11-21.jpg",
  "hecho-aqui-cabarete-2026-11-21-v2.jpg",
  "hecho-aqui-cabarete-2026-11-21-v3.jpg",
  "voyvoy-saturday-session-2026-11-21.jpg",
  "aura-gatsby-by-the-sea-nye-2026-12-31.jpg",
  "pedro-santana-sus-dias-contados-2026-11-24.jpg",
  "geek-fest-kpop-random-dance-ref-2026-12-13.jpg",
  "chiche-almonte-grand-prix-2026-11-06.jpg",
  "meclao-tinder-party-2026-11-07.jpg",
  "meclao-reggaeton-rooftop-mr-alfredo-2026-11-13.jpg",
  "meclao-viernes-social-junier-lockward-2026-11-20.jpg",
  "chameleon-perreo-poca-luz-h23-deeway-2026-11-13.jpg",
  "hecho-aqui-boxing-club-martin-lopez-2026-11-28.jpg",
  "ambar-lounge-sebastian-crozz-2026-11-28.jpg",
  "ambar-lounge-sebastian-crozz-2026-11-28-v2.jpg",
  "camara-nueva-cedula-samir-chami-2026-12-02.jpg",
  "camara-nueva-cedula-samir-chami-2026-12-02-v2.jpg",
  "ocean-world-terrace-graduation-bash-day-2026-12-04.jpg",
  "esd-christmas-kids-flea-market-2026-12-05.jpg",
  "esd-christmas-kids-flea-market-2026-12-05-v2.jpg",
  "esd-christmas-kids-flea-market-2026-12-05-v3.jpg",
  "esd-christmas-kids-flea-market-2026-12-05-v4.jpg",
  "bellas-artes-muestra-didactica-navidad-2026-12-10.jpg",
  "bellas-artes-muestra-didactica-navidad-2026-12-10-v2.jpg",
  "kite-street-son-de-keka-navidad-2026-12-12.jpg",
  "aura-blanco-camilo-taveras-2026-12-19.jpg",
  "aura-blanco-camilo-taveras-2026-12-19-v2.jpg",
  "aura-blanco-camilo-taveras-2026-12-19-v3.jpg",
  "aura-blanco-joaco-venegas-2026-12-19.jpg",
  "aura-blanco-camilo-taveras-2026-12-19-table-map.jpg",
  "la-lola-blanco-2026-12-19.jpg",
  "meclao-aniversario-9-chris-plasencia-2026-12-19.jpg",
  "fortaleza-taller-ramon-francisco-2026-12-20.jpg",
  "ambar-lounge-necro-2026-12-19.jpg",
  "vinoteca-nexo-2026-12-26.jpg",
  "five-star-liquor-mambo-monarka-2026-12-20.jpg",
  "d-monchi-lunes-pal-que-puede-la-nota-2026-12-21.jpg",
  "cedaky-santa-claus-2026-12-22.jpg",
  "ibiza-lounge-full-moon-party-2026-12-23.jpg",
  "groundzero-watson-g-sey-fey-fe-2026-12-27.jpg",
  "twenty-disco-la-fiesta-darwin-estrella-2026-12-24.jpg",
  "twenty-disco-la-fiesta-darwin-estrella-2026-12-24-v2.jpg",
  "voyvoy-friday-vibes-davie-b-2026-12-25.jpg",
  "altos-afterwork-navidad-jose-gonzalez-2026-12-25.jpg",
  "twenty-disco-que-paso-ayer-2026-12-26.jpg",
  "kaovanny-natura-cabana-2026-12-26.jpg",
  "exploring-nights-edward-cruz-2027-01-07.jpg",
  "tiki-bar-catamaran-party-2027-01-23.jpg",
  "serenade-nye-gala-villa-taina-2026-12-31.jpg",
  "hideout-jangueo-xmas-roger-santana-2026-12-26.jpg",
  "front-loop-christmas-dinner-allison-2026-12-25.jpg",
  "ibiza-lounge-noche-de-vinilos-2026-12-25.jpg",
  "ambar-lounge-merry-christmas-jhon-parra-2026-12-24.jpg",
  "ambar-lounge-hasta-que-se-acabe-adrian-tineo-2026-12-26.jpg",
  "twenty-disco-after-christmas-manny-figueroa-2026-12-25.jpg",
  "kibayo-tides-2026-12-26.jpg",
  "nueve-kelvin-gonzalez-2026-12-23.jpg",
  "d-monchi-noche-stripper-2026-12-25.jpg",
  "the-last-drink-party-de-la-persona-2026-12-25.jpg",
  "d-monchi-sabado-de-bandidos-kitipo-2026-12-26.jpg",
  "d-monchi-sabado-prendio-junier-lockward-2027-01-02.jpg",
  "d-monchi-sin-limites-dj-real-2027-01-03.jpg",
  "playa-cabarete-simpaticos-quimico-2027-01-04.jpg",
  "037-bar-pedrito-reynoso-banda-sin-limites-2027-01-02.jpg",
  "gypsy-bowls-allison-sade-2027-01-03.jpg",
  "ibiza-lounge-afro-house-aldenkings-taif-2027-01-08.jpg",
  "trolley-pop-arranca-2027-sosua-2027-01-08.jpg",
  "crew-heaven-ano-nuevo-junier-lockward-2027-01-01-v2.jpg",
  "ambar-lounge-the-first-marbel-solis-2027-01-02.jpg",
  "twenty-disco-not-sleep-jhnx-parra-2027-01-02.jpg",
  "rancho-catalina-emileni-francisco-2027-01-03.jpg",
  "playa-cabarete-simpaticos-quimico-2027-01-04-v2.jpg",
  "hard-rock-running-for-love-2027-03-06-v2.jpg",
  "hard-rock-nick-ken-2026-12-26.jpg",
  "hard-rock-nick-ken-2026-12-26-v2.jpg",
  "d-monchi-noche-de-soltera-2026-12-28.jpg",
  "d-monchi-new-year-2027-dj-kitipo-2026-12-31.jpg",
  "punto-frio-show-de-strippers-2026-12-24.jpg",
  "terraza-isla-deury-2026-12-25.jpg",
  "037-bar-crazy-design-2026-12-27.jpg",
  "casa-tuva-playa-dorada-nye-2026-12-31.jpg",
  "ocean-world-terrace-nye-2026-12-31.jpg",
  "rancho-catalina-sarah-graciano-2026-12-27.jpg",
  "tiki-bar-christmas-poche-2026-12-25.jpg",
  "twenty-disco-new-year-madness-soky-2026-12-31.jpg",
  "cheers-jess-root-live-2026-12-26.jpg",
  "lokuras-pop-los-waristiky-2026-12-27.jpg",
  "los-primos-new-year-2027-dj-choco-2026-12-31.jpg",
  "front-loop-yvonnes-band-beach-concert-2026-12-29.jpg",
  "ashley-bar-lounge-dj-flacome-2026-12-27.jpg",
  "ambar-lounge-new-year-on-top-2026-12-31.jpg",
  "ambar-lounge-new-year-on-top-side-a-2026-12-31.jpg",
  "ambar-lounge-new-year-on-top-side-b-2026-12-31.jpg",
  "chameleon-welcome-2027-yoan-retro-2027-01-02.jpg",
  "twenty-disco-antes-que-se-acabe-marbel-solis-2026-12-30.jpg",
  "toscana-party-de-despedida-nye-2026-12-31.jpg",
  "disco-club-gogo-angel-carela-2026-12-30.jpg",
  "voyvoy-dominican-party-folklore-2026-12-29.jpg",
  "tiki-bar-nye-dr-jake-ronald-2026-12-31.jpg",
  "brasero-ray-junior-nye-dinner-2026-12-31.jpg",
  "aura-eduardo-abi-harb-violin-2026-12-31.jpg",
  "petit-francois-new-years-eve-2026-12-31.jpg",
  "petit-francois-new-years-eve-incluye-2026-12-31.jpg",
  "la-lola-new-years-eve-gala-2026-12-31.jpg",
  "hard-rock-nye-hits-2026-12-31-v2.jpg",
  "green-one-xmas-pajama-brunch-2026-12-19.jpg",
  "green-one-xmas-pajama-brunch-2026-12-19-v2.jpg",
  "green-one-mitch-lopez-2026-12-26.jpg",
  "green-one-mitch-lopez-2026-12-26-v2.jpg",
  "green-one-mitch-lopez-2026-12-26-v3.jpg",
  "alcaldia-encendido-arbol-parque-central-2026-12-06.jpg",
  "alcaldia-presentacion-musical-parque-central-2026-12-10.jpg",
  "propeep-luces-navidad-mark-b-2026-12-10.jpg",
  "grand-prix-manny-manuel-el-tuny-2026-12-11.jpg",
  "hecho-aqui-cabarete-sostenible-2026-12-12.jpg",
  "el-parq-latin-friday-v2.jpg",
  "el-parq-latin-friday-v3.jpg",
  "el-parq-latin-friday-v4.jpg",
  "natura-market-holiday-2026-12-20.jpg",
  "natura-market-holiday-2026-12-20-v2.jpg",
  "chameleon-la-mas-doll-2026-12-19.jpg",
  "ivan-garcia-concierto-sinfonico-2026-11-19.jpg",
  "evolution-viernes-contrabandista-weekly.jpg",
  "los-guaos-gran-cabalgata-natural-2026-11-15.jpg",
  "037-bar-karaoke-2026-11-13.jpg",
  "el-parq-karaoke-kids-2026-11-12.jpg",
  "el-parq-karaoke-kids-v2.jpg",
  "el-parq-karaoke-kids-v3.jpg",
  "ocean-world-terrace-graduation-bash-2026-11-20.jpg",
  "ocean-world-terrace-graduation-bash-2026-11-20-v2.jpg",
  "el-liquito-deeway-2026-11-15.jpg",
  "dominican-surf-festival-2026-12-10.jpg",
  "aguinaldo-5k-navideno-2026-12-19.jpg",
  "aguinaldo-5k-navideno-2026-12-19-v2.jpg",
  "aguinaldo-5k-navideno-2026-12-19-dj-soky.jpg",
  "grand-prix-deury-banda-2026-11-13.jpg",
  "grand-prix-caballitos-2026-11-20.jpg",
  "punto-frio-reapertura-gta-monarka-2026-11-21.jpg",
  "cedaky-show-navideno-2026-11-14.jpg",
  "pregame-roof-rooftop-pong-2026-11-08.jpg",
  "parada-choco-banditalia-2026-11-10.jpg",
  "art-of-scent-petit-francois-2026-11-22.jpg",
  "rumble-in-paradise-14-2027-02-12.jpg",
  "el-colibri-fiesta-latina-fridays-v2.jpg",
  "cabarete-boxing-club-movie-night-2026-10-22.jpg",
  "cabarete-boxing-club-movie-night-2026-10-29.jpg",
  "cabarete-boxing-club-movie-night-2026-11-05.jpg",
  "natura-cabana-jazz-ensemble-2026-11-07.jpg",
  "anahid-van-natura-cabana-2026-11-14.jpg",
  "frusty-balusti-natura-cabana-2026-11-21.jpg",
  "novus-flow-dance-noche-latina-weekly.jpg",
  "novus-flow-dance-noche-latina-weekly-v2.jpg",
  "natura-sunbar-sunset-sounds-ivan-ramirez-2026-11-05.jpg",
  "natura-sunbar-sunset-sounds-aldenkings-2026-11-19.jpg",
  "chill-grill-paul-naar-2026-11-18.jpg",
  "christmas-popup-market-calle-sombrillas-2026-12-20.jpg",
  "christmas-popup-market-calle-sombrillas-2026-12-20-v2.jpg",
  "christmas-popup-market-calle-sombrillas-2026-12-20-v3.jpg",
  "parada-el-choco-los-frescos-aperitivo-2026-11-03.jpg",
  "parada-el-choco-los-frescos-aperitivo-2026-11-03-v2.jpg",
  "vinoteca-banda-sin-limite-2026-11-14.jpg",
  "disco-club-gogo-dancers-2026-10-22.jpg",
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-22.jpg",
  "twenty-disco-friday-dj-soky-2026-10-23.jpg",
  "justin-santos-rancho-catalina-2026-10-25.jpg",
  "alejandro-pena-rancho-catalina-2026-11-01.jpg",
  "cabarete-stand-up-vol-3-2026-11-21-v2.jpg",
  "cabarete-stand-up-vol-3-2026-11-21-blue.jpg",
  "la-lola-wicked-night-2026-10-31-v2.jpg",
  "playa-riviera-halloween-show-2026-10-31.jpg",
  "el-colibri-halloween-masquerade-2026-10-31.jpg",
  "bollywood-bliss-junta-neveritas-halloween-2026-10-31.jpg",
  "la-lola-rose-mateo-2026-11-08.jpg",
  "la-lola-weekend-vibes-2026-11-06.jpg",
  "luxury-club-halloween-night-2026-10-31.jpg",
  "disco-club-halloween-weekend-2026-10-31.jpg",
  "aruma-flotando-party-2026-11-08.jpg",
  "aruma-jueves-karaoke.jpg",
  "aruma-jueves-karaoke-v2.jpg",
  "geek-fest-pasarela-cosplay-navidad-2026-12-13.jpg",
  "geek-fest-pasarela-cosplay-navidad-2026-12-13-v2.jpg",
  "voramar-bbq-night-jac-2026-11-06.jpg",
  "aleva-color-vibe-la-lola-2026-12-20.jpg",
  "groundzero-viral-sosua-birthday-2026-11-01.jpg",
  "alex-rene-rancho-catalina-2026-11-08.jpg",
  "4to-dia-rancho-catalina-2026-11-15.jpg",
  "euridis-mena-rancho-catalina-2026-11-22.jpg",
  "nicole-espinal-rancho-catalina-2026-11-29.jpg",
  "ivano-rancho-catalina-2026-12-06.jpg",
  "beach-club-allison-sade-2026-12-03.jpg",
  "beach-club-big-d-2026-12-10.jpg",
  "sapphic-poetry-night-crea-2026-12-19.jpg",
  "la-lola-dancing-weekend-2026-11-13.jpg",
  "evolution-papy-crish-2026-11-14-v2.jpg",
  "tyson-band-aura-2026-11-12.jpg",
  "bachata-colmado-cabarete-2026-11-27.jpg",
  "pregame-roof-domino-sessions-weekly.jpg",
  "ojo-noche-latina-back-to-bachata-2026-11-12-v2.jpg",
  "twenty-disco-friday-lirol-j-2026-11-13.jpg",
  "twenty-disco-ladies-night-2026-11-26.jpg",
  "twenty-disco-friday-junier-lockward-2026-11-27.jpg",
  "twenty-disco-flashback-2017-2026-11-28.jpg",
  "fortaleza-san-felipe-encendido-luces-azules-2026-11-13.jpg",
  "fortaleza-san-felipe-conversatorio-25-noviembre-2026-11-30.jpg",
  "spotland-fit-fusion-night-volumen-2-2026-11-18.jpg",
  "spotland-fit-fusion-night-volumen-2-2026-12-03.jpg",
  "spotland-fit-fusion-night-volumen-2-2026-12-03-v2.jpg",
  "aqualia-kids-rave-host-2026-12-26.jpg",
  "aqualia-kids-rave-host-2026-12-19-incluye.jpg",
  "aqualia-kids-rave-host-2026-12-19-info.jpg",
  "salsa-sobre-las-olas-anfiteatro-2026-12-05.jpg",
  "salsa-sobre-las-olas-anfiteatro-2026-12-05-v2.jpg",
  "leos-banana-fiesta-blanca-2026-11-27.jpg",
  "leos-banana-enrico-music-live-2026-11-26.jpg",
  "leos-banana-nye-saul-tower-2026-12-31.jpg",
  "terraza-isla-banda-sin-limite-2026-11-20.jpg",
  "aguaji-tiempo-de-las-mariposas-2026-11-21.jpg",
  "renovacion-hispanidad-felix-jimenez-2026-11-20.jpg",
  "isabela-food-fest-dj-opg-2026-12-20.jpg",
  "disco-club-pijama-party-2026-11-13-v2.jpg",
  "samuel-gonzalez-la-lola-2026-12-05.jpg",
  "samuel-gonzalez-la-lola-2026-12-05-v2.jpg",
  "twenty-disco-gran-noche-tipica-2026-11-08.jpg",
  "ambar-lounge-bandoleras-fridays-weekly.jpg",
  "ambar-lounge-bandoleras-fridays-weekly-v2.jpg",
  "ambar-lounge-bandoleras-2026-11-06.jpg",
  "ambar-lounge-bandoleras-2026-11-06-v2.jpg",
  "ambar-lounge-pau-morales-2026-11-07.jpg",
  "isabela-food-fest-ronny-manuel-2026-12-20.jpg",
  "sea-horse-saturday-market-coconuts-2026-11-07.jpg",
  "twenty-disco-sabado-pa-tarima-2026-11-07.jpg",
  "sea-horse-holiday-night-market-2026-12-12.jpg",
  "end-blackouts-protest-plaza-independencia-2026-11-05-v2.jpg",
  "the-last-drink-white-party-2026-11-07.jpg",
  "the-last-drink-sabado-negro-yosma-2026-11-29.jpg",
  "the-last-drink-alta-gama-junier-lockward-2026-12-12.jpg",
  "petit-francois-18-anos-2026-11-06.jpg",
  "mercadillo-fest-christmas-2026-12-19.jpg",
  "proyecto-x-el-calabozo-2026-10-31.jpg",
  "twenty-disco-angel-demons-2026-10-24.jpg",
  "twenty-disco-angel-demons-2026-10-24-v2.jpg",
  "chameleon-haunted-monarka-2026-10-25.jpg",
  "victrola-nba-2026-10-23.jpg",
  "victrola-lidom-2026-10-24.jpg",
  "victrola-sports-sunday-2026-10-25.jpg",
  "aura-allison-sade-live-2026-10-22.jpg",
  "parada-el-choco-big-d-aperitivo-2026-10-27.jpg",
  "hard-rock-deeway-live-mix-2026-10-23.jpg",
  "tiki-bar-henry-jimenez-2026-10-23.jpg",
  "francesca-tiki-bar-cabarete-2026-11-06.jpg",
  "francesca-tiki-bar-cabarete-2026-11-06-v2.jpg",
  "premios-ola-dorada-2026-12-05.jpg",
  "lokuras-pop-percusion-latina-2026-10-25.jpg",
  "mirando-pa-otro-lao-8-puerto-plata-2026-11-17-v2.jpg",
  "mirando-pa-otro-lao-8-parque-central-2026-11-22.jpg",
  "mirando-pa-otro-lao-8-programacion-2026-11-22.jpg",
  "mirando-pa-otro-lao-8-parque-central-2026-12-03.jpg",
  "vinoteca-caballitos-halloween-2026-10-31.jpg",
  "bachata-colmado-cabarete-2026-11-01.jpg",
  "disco-club-viernes-tropical-2026-10-23.jpg",
  "grand-prix-caballitos-2026-10-23.jpg",
  "copa-gencloben-final-2026-10-24.jpg",
  "ivan-garcia-salvador-perez-2026-11-21.jpg",
  "ivan-garcia-16-aniversario-2026-11-28.jpg",
  "ivan-garcia-rosa-nina-2026-12-05.jpg",
  "todos-somos-luperon-montecristi-2026-11-14.jpg",
  "petit-francois-sunday-brunch.jpg",
  "cremo-karaoke-tuesday.jpg",
  "cremo-karaoke-tuesday-v2.jpg",
  "cremo-karaoke-tuesday-v3.jpg",
  "docean-bar-halloween-poeta-callejero-2026-10-31.jpg",
  "isabela-food-fest-2026-12-18.jpg",
  "isabela-food-fest-bulin-47-2026-12-20.jpg",
  "isabela-food-fest-simpaticos-tipicos-2026-12-19.jpg",
  "isabela-food-fest-kiry-curu-2026-12-19.jpg",
  "isabela-food-fest-el-nene-amenazzy-2026-12-19.jpg",
  "el-patio-de-frida-friday-karaoke.jpg",
  "el-patio-de-frida-friday-karaoke-v2.jpg",
  "the-last-drink-domingo-de-pasarela.jpg",
  "camara-taller-educacion-financiera-2026-10-27.jpg",
  "camara-taller-marketing-digital-2026-11-05.jpg",
  "camara-taller-servicio-cliente-2026-11-12.jpg",
  "camara-taller-asociatividad-2026-11-19.jpg",
  "camara-taller-negocios-sostenibles-2026-12-03.jpg",
  "disco-club-domingo-de-desacato.jpg",
  "la-chabola-friday-karaoke.jpg",
  "twenty-disco-caballitos-mao-2026-11-01.jpg",
  "spotland-laser-tag.jpg",
  "ojo-spooktacular-fun-2026-10-31.jpg",
  "luxury-club-exotic-friday.jpg",
  "bar-39-jungle-juice-halloween-2026-10-30.jpg",
  "ambar-lounge-bandoleras-2026-10-23.jpg",
  "disco-club-gogo-dancers-2026-10-29.jpg",
  "meclao-pre-reapertura-2026-10-29.jpg",
  "meclao-white-party-yona-ramz-2026-10-30.jpg",
  "meclao-blood-night-gaby-luna-2026-10-31.jpg",
  "nueve-noche-despecho-tenebroso-2026-10-29.jpg",
  "nueve-sabado-bailable-2026-10-31.jpg",
  "la-zarina-cup-seahorse-tennis-2026-10-24.jpg",
  "willman-pena-aniversario-grand-prix-2026-11-27.jpg",
  "hard-rock-fiesta-tipica-deury-luciano-2026-10-29.jpg",
  "cedaky-market-2026-11-15.jpg",
  "natura-sunbar-sunset-sounds-halloween-2026-10-29.jpg",
  "tiki-bar-halloween-dr-jake-2026-10-31.jpg",
  "cedaky-halloween-party-2026-10-31.jpg",
  "cedaky-halloween-party-2026-10-31-v2.jpg",
  "the-last-drink-halloween-private-party-2026-10-31.jpg",
  "dj-monarka-halloween-noche-striper-2026-10-31.jpg",
  "cabarete-stand-up-vol-3-2026-11-21-v2.jpg",
  "cabarete-stand-up-vol-3-2026-11-21-blue.jpg",
  "alejandro-pena-rancho-catalina-2026-11-01.jpg",
  "twenty-disco-noche-de-brujas-2026-10-29.jpg",
  "chameleon-el-purgatorio-2026-10-31.jpg",
  "la-lola-wicked-night-2026-10-31.jpg",
  "la-lola-wicked-night-2026-10-31-v2.jpg",
  "drifter-last-sunset-halloween-2026-10-31.jpg",
  "los-primos-noche-de-terror-yosma-2026-10-31.jpg",
  "vinoteca-miercoles-karaoke.jpg",
  "vinoteca-miercoles-karaoke-v2.jpg",
  "voyvoy-dominican-night-flow-dance-weekly.jpg",
  "voyvoy-dominican-night-flow-dance-weekly-v2.jpg",
  "rebeca-duque-aura-2026-10-29.jpg",
  "tiki-bar-catamaran-party-2026-12-05.jpg",
  "tiki-bar-catamaran-party-2026-12-05-v2.jpg",
  "tiki-bar-catamaran-party-2026-12-05-v3.jpg",
  "isabela-food-fest-dj-melcocha-2026-12-20.jpg",
  "tiki-bar-flowdance-2026-10-30.jpg",
  "ambar-lounge-bandoleras-2026-10-30.jpg",
  "ambar-lounge-house-of-fear-2026-10-31.jpg",
  "kite-street-son-cubano-2026-10-25.jpg",
  "jump-fit-rosa-beard-over-club-2026-10-31-v2.jpg",
  "caribbean-surf-junior-puntilla-2026-11-14.jpg",
  "caribbean-surf-junior-encuentro-2026-12-27.jpg",
  "caribbean-surf-junior-encuentro-2026-12-27-v2.jpg",
  "chill-grill-irka-santos-2026-12-09.jpg",
  "casa-arte-sosua-dos-corazones-2026-12-15.jpg",
  "ayluin-castro-rancho-catalina-2026-12-13.jpg",
  "bazar-navideno-dream-project-cabarete-2026-12-20.jpg",
  "voyvoy-saturday-session-2026-10-24.jpg",
  "voyvoy-saturday-session-2026-11-14.jpg",
  "francesca-samuele-natura-cabana-2026-10-24.jpg",
  "ocean-world-terrace-banda-sin-limite-2026-10-30.jpg",
  "chameleon-cursed-room-ronny-alca-2026-11-01.jpg",
  "twenty-disco-bichotas-jhon-parra-2026-10-22.jpg",
  "hideout-tributos-eddy-vasquez-halloween-2026-10-30.jpg",
  "ambar-lounge-reggaeton-black-edition-2026-10-29.jpg",
  "flip-flop-world-series-g1-2026-10-23.jpg",
  "flip-flop-nba-opening-night-2026-10-20.jpg",
  "jl-coaching-zumba-cancer-2026-10-22.jpg",
  "aura-disco-manny-figueroa-2026-10-24.jpg",
  "voyvoy-social-heartz-2026-11-07.jpg",
  "aquagym-costambar-swim-classes.jpg",
  "aquagym-costambar-swim-classes-v2.jpg",
  "aquagym-costambar-swim-classes-v3.jpg",
  "aquagym-costambar-swim-classes-v4.jpg",
  "voyvoy-social-heartz-jordy-sanchez-2026-11-07.jpg",
  "voyvoy-social-heartz-drea-2026-11-07.jpg",
  "voyvoy-social-heartz-ale-b2b-oily-2026-11-07.jpg",
  "voyvoy-social-heartz-nissa-gomez-2026-11-07.jpg",
  "ivan-garcia-conciliar-sueno-libertad-2026-11-07.jpg",
  "atleticos-pp-vs-mineros-2026-09-27.jpg",
  "atleticos-pp-vs-mineros-2026-10-03.jpg",
  "atleticos-pp-vs-mineros-2026-10-03-postponed.jpg",
  "atleticos-pp-vs-mineros-2026-10-04-g3-continuation.jpg",
  "casa-coco-summer-acoustics-ed-mahon-2026-10-03.jpg",
  "wingo-bogota-inauguration-2026-11-06.jpg",
  "atlantico-fc-vs-delfines-2026-08-22.jpg",
  "aventurate-rd-2026.jpg",
  "cabarete-boxing-club-kids-class.jpg",
  "cabarete-boxing-club-movie-night-2026-10-16.jpg",
  "cabarete-boxing-club-open-sparring-friday.jpg",
  "cabarete-run-festival-5k-2026-11-08.jpg",
  "cabarete-run-festival-5k-2026-11-08-v2.jpg",
  "chameleon-monsters-ball-deeway-2026-10-18.jpg",
  "ann-soul-jazz-natura-cabana-2026-10-17.jpg",
  "la-quinta-rosa-brunch-pumpkin-umo-2026-10-25-v2.jpg",
  "la-quinta-rosa-taller-decoracion-mobiliario-2026-11-28.jpg",
  "la-quinta-rosa-call-you-later-2026-11-21.jpg",
  "luxury-club-lunes-de-body.jpg",
  "luxury-club-smoked-tuesday.jpg",
  "luxury-club-smoked-tuesday-v2.jpg",
  "luxury-club-jueves-de-piranas.jpg",
  "luxury-club-glam-saturday.jpg",
  "luxury-club-millionaire-sunday.jpg",
  "tour-de-campeones-gran-final-2026-11-14.jpg",
  "cheers-fire-ice-thursdays.jpg",
  "chill-and-grill-saturday-karaoke.jpg",
  "chill-and-grill-sunday-bingo.jpg",
  "flip-flop-nfl-sunday.jpg",
  "flip-flop-nfl-thursday.jpg",
  "flip-flop-wing-wednesday-v2.jpg",
  "cigar-town-acustico-humos-2026-08-14.jpg",
  "cigar-town-acustico-humos.jpg",
  "cigar-town-domingo-de-matine.jpg",
  "cigar-town-la-pena-thursdays.jpg",
  "cigar-town-martes-sensorial.jpg",
  "cigar-town-noche-bohemia-2026-09-12.jpg",
  "cigar-town-ron-humos.jpg",
  "voyvoy-saturday-session-bay.jpg",
  "dewry-luciano-zona-acapella-2026-08-23.jpg",
  "el-carey-bohemian-wednesday.jpg",
  "el-carey-sabado-de-son.jpg",
  "el-carey-wc2026.jpg",
  "el-parq-latin-friday-poster.png",
  "el-parq-latin-friday-v2.jpg",
  "el-parq-latin-friday-v3.jpg",
  "el-parq-latin-friday-v4.jpg",
  "el-cuarteto-del-swing-zona-acapella-2026-09-13.jpg",
  "los-caballitos-zona-acapella-2026-09-20.jpg",
  "chiche-almonte-zona-acapella-2026-10-04.jpg",
  "vibes-night-live-voramar-2026-10-02-v2.jpg",
  "dj-ronald-voramar-2026-10-23.jpg",
  "voyvoy-karaoke-monday.jpg",
  "voyvoy-karaoke-monday-v2.jpg",
  "kaovanny-agua-el-carey-2026-10-02.jpg",
  "camara-almuerzo-codigo-penal-2026-10-22-v2.jpg",
  "teleferico-inicio-obras-2026-10-03.jpg",
  "banda-modelo-vinoteca-2026-09-26.jpg",
  "chiche-almonte-vinoteca-2026-10-17-v2.jpg",
  "aura-cinema-abigail-2026-10-06.jpg",
  "aura-cinema-nadie-duerme-bosque-2026-10-13.jpg",
  "mkni-after-party-villa-taina-2026-10-24.jpg",
  "groundzero-domingos-de-hookah.jpg",
  "groundzero-domingos-pal-pueblo.jpg",
  "groundzero-golden-night-2026-09-25.jpg",
  "groundzero-jueves-de-frias.jpg",
  "groundzero-party-rojo-2026-08-01.jpg",
  "groundzero-sabados-latinos.jpg",
  "groundzero-halloween-2026-10-30.jpg",
  "groundzero-halloween-2026-10-30-v2.jpg",
  "groundzero-bulin47-2026-11-06.jpg",
  "somnia-06-after-dark-hard-rock-2026-11-06.jpg",
  "disco-club-gogo-dancers-2026-10-08.jpg",
  "disco-club-viernes-salsero-2026-10-09.jpg",
  "natura-cabana-halloween-2026-10-31.jpg",
  "blue-ice-halloween-chimbala-2026-10-31.jpg",
  "rancho-catalina-halloween-trick-or-treat-2026-10-23.jpg",
  "parada-choco-banditalia-2026-10-06.jpg",
  "sosua-emprende-bazar-otono-2026-10-17-v2.jpg",
  "kaovanny-hard-rock-2026-11-20.jpg",
  "kaovanny-natura-cabana-2026-09-26.jpg",
  "groundzero-tivigunz-2026-10-04.jpg",
  "groundzero-viernes-locos.jpg",
  "guananico-san-miguel-patronales-2026.jpg",
  "hard-rock-casa-mickey-2026-09-26.jpg",
  "hard-rock-karaoke-wednesday.jpg",
  "hard-rock-karaoke-wednesday-v2.jpg",
  "hard-rock-route-5-live-2026-12-05.jpg",
  "hard-rock-route-5-live-2026-12-05-v2.jpg",
  "hard-rock-morir-sonando-2026-12-12.jpg",
  "hard-rock-tribute-arjona-sebastian-alarcon-2027-02-13.jpg",
  "hard-rock-trio-los-panchos-alisha-2027-02-14.jpg",
  "hard-rock-rising-segunda-ronda-2026-09-16.jpg",
  "hard-rock-rising-final-local-2026-09-23.jpg",
  "ojo-equinoccio-neon-party-2026-09-25.jpg",
  "ojo-latin-thursdays-ninafrika-v2.jpg",
  "ojo-latin-thursdays-ninafrika-v3.jpg",
  "ojo-pal-mambo-tuesday-v2.jpg",
  "ojo-pal-mambo-tuesday-v3.jpg",
  "twenty-disco-kreizy-k-2026-12-05.jpg",
  "hard-rock-catrinas-halloween-2026-10-31.jpg",
  "hard-rock-banditalia-2026-10-17.jpg",
  "hard-rock-baseball-game-day-2026-10-11.jpg",
  "coconuts-halloween-costume-contest-2026-10-31.jpg",
  "iss-international-day-2026-10-17.jpg",
  "iss-pta-parents-night-out-flyer.jpg",
  "imbert-mercedes-patronales-2026.jpg",
  "latinwok-ramen-party-2026-09-17.jpg",
  "lena-dardelet-aura-beach-club-2026-07-24.png",
  "lokuras-pop-percusion-latina-2026-09-20.jpg",
  "lokuras-pop-friday-karaoke-v2.jpg",
  "nova-detras-de-la-mascara-2026-10-16-sold-out.jpg",
  "camara-empresas-codigo-penal-2026-09-16.jpg",
  "luna-lounge-noche-de-exitos-2026-09-19.jpg",
  "ocean-world-terrace-la-fiera-tipica-2026-09-18.jpg",
  "ocean-world-terrace-karaoke-encuentro-2026-09-16.jpg",
  "ocean-world-terrace-karaoke-wednesday.jpg",
  "sosua-food-market-dj-one-d-2026-09-25.jpg",
  "sosua-food-market-dj-henry-2026-10-02.jpg",
  "sosua-food-market-oktoberfest-tropical-2026-10-17.jpg",
  "sosua-food-market-halloween-cine-2026-10-31.jpg",
  "la-lola-dj-one-d-feriado-2026-09-24.jpg",
  "aura-halloween-party-2026-10-31-v2.jpg",
  "la-lola-noche-de-nenas-blanco-2026-09-25.jpg",
  "cigar-town-eddy-almonte-2026-09-26.jpg",
  "joaquin-sanchez-rancho-catalina-2026-09-27.jpg",
  "hard-rock-descubre-sosua-2026-09-26.jpg",
  "trolley-descubre-sosua-2026-09-26.jpg",
  "waterfront-descubre-sosua-2026-09-27.jpg",
  "eat-street-market-ocean-one-2026-09-27.jpg",
  "aldo-sax-casa-caribe-2026-09-24.jpg",
  "sovereign-sister-summit-2026-11-04.jpg",

  "feria-ganadera-el-cupey-2026.jpg",
  "feria-ganadera-el-cupey-2026-programa.jpg",
  "nueve-sabados-bailables.jpg",
  "nueve-sabados-bailables-v2.jpg",
  "nueve-jueves-despecho.jpg",
  "nueve-bingo-friday.jpg",
  "nueve-80s-90s-por-siempre-2026-10-24.jpg",
  "nueve-80s-90s-por-siempre-2026-10-24-mixtape.jpg",
  "nueve-80s-90s-por-siempre-2026-10-24-disyoquey.jpg",
  "grand-prix-sabado-bailable.jpg",
  "grand-prix-jueves-stripper-show.jpg",
  "lizandro-diaz-grand-prix-2026-10-02.jpg",
  "el-goldito-de-oro-grand-prix-2026-10-09.jpg",
  "fiesta-halloween-grand-prix-2026-10-30.jpg",
  "el-cuervo-hideout-popup-2026-10-16.jpg",
  "hideout-miercoles-rock-en-espanol.jpg",
  "cheo-almonte-grand-prix-2026-09-25.jpg",
  "duo-maryem-rancho-catalina-2026-09-20.jpg",
  "rio-sonador-cierre-del-verano-2026-09-20.jpg",
  "ambar-lounge-reggaeton-2026-09-17.jpg",
  "ambar-lounge-bandoleras-2026-09-18.jpg",
  "ambar-lounge-bandoleras-2026-10-02.jpg",
  "ambar-lounge-bandoleras-2026-10-09.jpg",
  "ambar-lounge-bandoleras-2026-10-16.jpg",
  "ambar-lounge-too-noise-2026-10-17.jpg",
  "cedaky-mall-stand-solidario-2026-10-15.jpg",
  "cedaky-mall-nutricion-pequenos-gigantes-2026-10-17-v2.jpg",
  "fxs-exhibicion-carros-deportivos-2026-10-18.jpg",
  "cafe-meclao-rancho-catalina-2026-10-18.jpg",
  "cedaky-mall-feria-numismatica-2026-10-31.jpg",
  "cabarete-run-festival-after-run-2026-11-08.jpg",
  "ambar-lounge-gaby-luna-2026-10-03.jpg",
  "ocean-world-terrace-deury-luciano-2026-10-16.jpg",
  "ocean-world-terrace-old-school-2026-10-17.jpg",
  "meclao-galaxy-experience-carloxx-2026-10-03.jpg",
  "meclao-house-friday-2026-10-02.jpg",
  "kite-street-salsa-sabor-latino-2026-10-04.jpg",
  "kite-street-bachata-sabor-latino-2026-10-11.jpg",
  "waterfront-sosua-jazz-collective-2026-10-09.jpg",
  "twenty-disco-aventura-edition-2026-10-10.jpg",
  "twenty-disco-friday-dj-yosma-2026-10-09.jpg",
  "meclao-reggaeton-dj-yosma-2026-10-09.jpg",
  "meclao-tulum-after-dark-sebastian-crozz-2026-10-10.jpg",
  "meclao-old-school-tropical-dj-choco-2026-10-16.jpg",
  "meclao-a-oscura-yona-ramz-2026-10-17.jpg",
  "cedaky-mall-fiesta-disfraces-2026-10-24.jpg",
  "allison-sade-aura-2026-11-05.jpg",
  "natalija-tumpej-aura-2026-11-26.jpg",
  "casa-tuva-allison-sade-2026-11-08.jpg",
  "cedaky-mall-abracadabra-2026-11-08.jpg",
  "hard-rock-pizza-planeta-2026-11-28.jpg",
  "hard-rock-old-school-party-2026-11-07.jpg",
  "ocean-world-terrace-luces-navidenas-2026-11-01.jpg",
  "ojo-rojo-halloween-2026-10-31.jpg",
  "ambar-lounge-perreo-negro-2026-10-10.jpg",
  "disco-club-halloween-2026-10-30.jpg",
  "amarea-one-last-escape-2026-11-07.jpg",
  "amarea-beach-brunch-aura-2026-11-08.jpg",
  "amarea-rooftop-closing-aura-matoz-2026-11-08.jpg",
  "amarea-rooftop-closing-aura-jordy-estrella-2026-11-08.jpg",
  "amarea-rooftop-closing-aura-too-noise-2026-11-08.jpg",
  "emileni-francisco-rancho-catalina-2026-10-11.jpg",
  "lizandro-diaz-luna-lounge-2026-10-11.jpg",
  "feel-the-boom-marianna-kite-street-2026-10-16.jpg",
  "jennifer-nadal-pilates-anfiteatro-2026-10-24.jpg",
  "jump-fit-rosa-beard-over-club-2026-10-31.jpg",
  "trillo-la-guaita-long-beach-2026-09-24.jpg",
  "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17.jpg",
  "cruzmonty-manuel-cocco-birthday-cigar-town-2026-10-17-v2.jpg",
  "hard-rock-feria-empleos-2026-10-05.jpg",
  "twenty-disco-paradise-in-hell-2026-10-31.jpg",
  "twenty-disco-party-mask-black-white-2026-10-17.jpg",
  "twenty-disco-bichotas-night-sebastian-crozz-2026-10-15.jpg",
  "chill-grill-halloween-night-2026-10-31.jpg",
  "pink-garden-galerias-padel-2026-10-17.jpg",
  "galerias-padel-oceano-limpio-2026-11-28.jpg",
  "petit-francois-halloween-2026-10-30.jpg",
  "petit-francois-canadian-thanksgiving-2026-10-12-en.jpg",
  "petit-francois-canadian-thanksgiving-2026-10-12-es.jpg",
  "petit-francois-canadian-thanksgiving-2026-10-12-fr.jpg",
  "twenty-disco-luis-brown-2026-10-30.jpg",
  "ambar-lounge-adrian-tineo-2026-09-19.jpg",
  "meclao-retro-party-2026-09-19.jpg",
  "cigar-town-karaoke-ladies-night-2026-09-19.jpg",
  "aura-beach-club-lunes-especiales.jpg",
  "aura-beach-club-miercoles-margaritas.jpg",
  "cisco-vengo-social-heartz-aura-2026-09-25.jpg",
  "el-cuarteto-terrible-zona-acapella-2026-09-27-flyer.jpg",
  "natura-sunbar-special-sunset-sounds-2026-09-24.jpg",
  "natura-sunbar-sunset-sounds-em-zayd-2026-10-01.jpg",
  "natura-sunbar-sunset-sounds-hyper-2026-10-08.jpg",
  "natura-sunbar-sunset-sounds-aldenkings-2026-10-15.jpg",
  "village-festival-fundraiser-villa-cocomar-2026-10-18.jpg",
  "disney-dream-taino-bay-2026-10-06.jpg",
  "voyvoy-soft-reopening-sunset-2026-10-09.jpg",
  "voyvoy-soft-reopening-saturday-2026-10-10.jpg",
  "voyvoy-soft-reopening-sunday-2026-10-11.jpg",
  "voyvoy-dominican-night-flow-dance-2026-10-27.jpg",
  "voyvoy-halloween-session-2026-10-31.jpg",
  "natura-cabana-jazz-ensemble-2026-10-03.jpg",
  "kaovanny-natura-cabana-2026-09-26.jpg",
  "kaovanny-agua-natura-cabana-2026-11-28.jpg",
  "vibes-night-live-voramar-2026-10-02-v2.jpg",
  "kaovanny-agua-el-carey-2026-10-02.jpg",
  "chiche-almonte-zona-acapella-2026-10-04.jpg",
  "camara-almuerzo-codigo-penal-2026-10-22-v2.jpg",
  "teleferico-inicio-obras-2026-10-03.jpg",
  "serenade-dominican-night-villa-taina-weekly.jpg",
  "serenade-mongolian-night-villa-taina-weekly-v3.jpg",
  "serenade-bbq-night-villa-taina-weekly.jpg",
  "luna-lounge-jueves-karaoke-weekly.jpg",
  "luna-lounge-jueves-karaoke-weekly-v2.jpg",
  "allison-sade-aura-2026-09-17.jpg",
  "francesca-aura-2026-10-01.jpg",
  "aura-disco-dj-melvin-2026-09-19.jpg",
  "aura-disco-dj-christo-2026-09-26.jpg",
  "meclao-house-friday-2026-09-18.jpg",
  "meclao-house-friday-2026-09-25-lockward.jpg",
  "meclao-chris-plasencia-2026-09-26.jpg",
  "disco-club-on-fire-night-2026-10-01.jpg",
  "disco-club-gogo-dancers-2026-10-08.jpg",
  "disco-club-viernes-salsero-2026-10-09.jpg",
  "natura-cabana-halloween-2026-10-31.jpg",
  "blue-ice-halloween-chimbala-2026-10-31.jpg",
  "disco-club-la-mas-doll-2026-10-02.jpg",
  "rancho-catalina-halloween-trick-or-treat-2026-10-23.jpg",
  "groundzero-bulin47-2026-11-06.jpg",
  "somnia-06-after-dark-hard-rock-2026-11-06.jpg",
  "parada-choco-banditalia-2026-10-06.jpg",
  "meclao-sammy-bday-jhon-parra-2026-10-01.jpg",
  "sarah-graciano-rancho-catalina-2026-10-04.jpg",
  "twenty-disco-friday-dj-tanque-2026-10-02.jpg",
  "twenty-disco-glam-in-the-dark-2026-10-03.jpg",
  "twenty-disco-dj-flaco-mc-2026-10-04.jpg",
  "gypsy-bowls-last-bowl-call-2026-10-03.jpg",
  "iss-wizard-of-oz-2026-12-17.jpg",
  "twenty-disco-kiry-curu-2026-10-16.jpg",
  "ivan-garcia-cafe-opera-codigo-clown-2026-10-31-v2.jpg",
  "ivan-garcia-eulogio-badia-2026-10-24-v2.jpg",
  "ivan-garcia-tierra-de-paso-2026-10-15.jpg",
  "ivan-garcia-tierra-de-paso-2026-10-15-doors.jpg",
  "fenate-2026-sala-ivan-garcia-v2.jpg",
  "ann-soul-aura-cabarete-2026-10-15.jpg",
  "voyvoy-saturday-session-2026-10-17.jpg",
  "ambar-lounge-bandoleras-2026-10-16.jpg",
  "cedaky-mall-stand-solidario-2026-10-15.jpg",
  "cedaky-mall-nutricion-pequenos-gigantes-2026-10-17-v2.jpg",
  "fxs-exhibicion-carros-deportivos-2026-10-18.jpg",
  "cafe-meclao-rancho-catalina-2026-10-18.jpg",
  "cedaky-mall-feria-numismatica-2026-10-31.jpg",
  "cabarete-run-festival-after-run-2026-11-08.jpg",
  "aura-after-dark-carlos-rivera-2026-10-10.jpg",
  "drifter-sunset-into-the-night-v2.jpg",
  "pop-cinemas-week-2026-10-08-grin.jpg",
  "pop-cinemas-week-2026-10-15-posters.jpg",
  "pop-cinemas-week-2026-10-15-sacrificio.jpg",
  "pop-cinemas-week-2026-10-15-onslaught.jpg",
  "sosua-neon-party-dj-marlon-2026-10-24.jpg",
  "la-lola-back-to-northside-2026-07-04.jpg",
  "ambar-lounge-emil-roman-2026-09-26.jpg",
  "finely-mirador-inauguracion-2026-09-25.jpg",
  "cabarete-stand-up-vol-2-2026-10-24.jpg",
  "cabarete-stand-up-vol-3-2026-11-21-v2.jpg",
  "cabarete-stand-up-vol-3-2026-11-21-blue.jpg",
  "alejandro-pena-rancho-catalina-2026-11-01.jpg",
  "hard-rock-the-king-mj-2026-09-19.jpg",
  "geek-fest-rd-2026-09-20.jpg",
  "festival-presidente-2026-10-03.jpg",
  "el-colibri-atrevete-saturdays.jpg",
  "spotland-sabado-retro-familiar-2026-09-19.jpg",
  "los-event-trilogy-2026-09-03.jpg",
  "love-does-cocktails-solidarity-2026-09-04.jpg",
  "masters-surf-reunion-10-2026.png",
  "masters-surf-reunion-10-2026-badge.jpg",
  "masters-surf-reunion-10-2026-fri-opening.jpg",
  "masters-surf-reunion-10-2026-fri-opening-v2.jpg",
  "masters-surf-reunion-opening-natura-2026-11-06.jpg",
  "masters-surf-reunion-10-2026-sat-day1.jpg",
  "masters-surf-reunion-10-2026-sun-day2.jpg",
  "masters-surf-reunion-10-2026-mon-finals.jpg",
  "natura-market-moto-2026-09-19.jpg",
  "natura-market-2026-10-04.jpg",
  "natura-market-2026-11-01.jpg",
  "natura-market-2027-01-03.jpg",
  "front-loop-tyson-soul-nye-dinner-2026-12-31.jpg",
  "natura-new-years-eve-dinner-2026-12-31.jpg",
  "twenty-disco-lil-nay-2027-01-01.jpg",
  "hideout-save-the-date-2027-01-02.jpg",
  "kerubanda-bomba-texaco-imbert-2026-12-30.jpg",
  "neutro-teeva-nye-2026-12-31.jpg",
  "darustin-dj-flow-nye-2026-12-31.jpg",
  "vinoteca-banda-modelo-2027-01-16.jpg",
  "gyfitness-coffee-party-run-2027-01-24.jpg",
  "hard-rock-running-for-love-2027-03-06.jpg",
  "lokuras-pop-chiche-almonte-2027-01-03.jpg",
  "ambar-lounge-the-end-bandoleras-2026-12-30.jpg",
  "aura-dj-christoo-nye-2026-12-31.jpg",
  "toscana-welcome-2027-dj-yosma-2026-12-31.jpg",
  "hideout-shiny-disco-balls-yona-ramz-2027-01-02.jpg",
  "plaza-sinfonica-juvenil-ano-nuevo-2027-01-01.jpg",
  "ojo-welcome-2027-nye-2026-12-31.jpg",
  "the-last-drink-los-de-la-vibra-2027-01-01.jpg",
  "aruma-fiesta-fin-de-ano-2026-12-31.jpg",
  "disco-club-happy-new-year-party-2026-12-31.jpg",
  "meclao-happy-new-year-sebastian-crozz-chris-plasencia-2026-12-31.jpg",
  "toscana-welcome-2027-dj-choco-2027-01-01.jpg",
  "ibiza-lounge-nye-gino-le-noir-2026-12-31.jpg",
  "ibiza-lounge-golden-groove-2027-01-02.jpg",
  "d-monchi-sabado-prendio-junier-lockward-2027-01-02.jpg",
  "d-monchi-sin-limites-dj-real-2027-01-03.jpg",
  "playa-cabarete-simpaticos-quimico-2027-01-04.jpg",
  "037-bar-pedrito-reynoso-banda-sin-limites-2027-01-02.jpg",
  "gypsy-bowls-allison-sade-2027-01-03.jpg",
  "ibiza-lounge-afro-house-aldenkings-taif-2027-01-08.jpg",
  "trolley-pop-arranca-2027-sosua-2027-01-08.jpg",
  "crew-heaven-ano-nuevo-junier-lockward-2027-01-01-v2.jpg",
  "ambar-lounge-the-first-marbel-solis-2027-01-02.jpg",
  "twenty-disco-not-sleep-jhnx-parra-2027-01-02.jpg",
  "rancho-catalina-emileni-francisco-2027-01-03.jpg",
  "playa-cabarete-simpaticos-quimico-2027-01-04-v2.jpg",
  "hard-rock-running-for-love-2027-03-06-v2.jpg",
  "natura-new-years-eve-dinner-menu-en-2026-12-31.jpg",
  "natura-new-years-eve-dinner-menu-es-2026-12-31.jpg",
  "disco-club-domingo-de-calle.jpg",
  "licor-lab-car-show-2026-10-10.jpg",
  "petit-francois-friday-karaoke.jpg",
  "pop-cinemas-week-2026-08-20.jpg",
  "puerto-plata-poker-experience-2026.png",
  "restaurant-week-puerto-plata-2026-calendar.jpg",
  "restaurant-week-puerto-plata-2026-teaser.jpg",
  "rumble-in-paradise-13.png",
  "sosua-10k-road-race-2026.jpg",
  "sunset-night-party-playa-encuentro-2026-07-25.jpg",
  "tasty-food-park-karaoke-wednesday.jpg",
  "tasty-food-park-show-de-magia-2026-09-13.jpg",
  "todos-somos-luperon-2026-09-08.jpg",
  "trolley-party-saturday.jpg",
  "victrola-jueves-social.jpg",
  "victrola-mojitos-friday.jpg",
  "victrola-sabado-bailable.jpg",
  // Promo graphic with baked-in SABADOS / ESPECIAL SANTO LIBRE type.
  "sancocho-sabados-pingui.jpg",
  "cabarete-classic-2026.jpg",
  "inicio-del-campamento-pp-2026.jpg",
  "cremo-bohemian-wednesday.jpg",
  "cremo-karaoke-saturday.jpg",
  "el-colibri-karaoke-battle-2026.jpg",
  "ocean-winds-karaoke-amados.jpg",
  "el-carey-karaoke-mujeres-monday.jpg",
  "el-carey-karaoke-mujeres-monday-2026.jpg",
  "el-parq-karaoke-thursday-shaka.jpg",
  "atleticos-pp-vs-capitanes-2026-07-11.jpg",
  "atleticos-pp-vs-mangueros-2026-07-17.jpg",
  "atleticos-pp-vs-mineros-2026-07-31.jpg",
  "atleticos-pp-vs-granjeros-2026-08-02.jpg",
  "atleticos-pp-vs-bravos-2026-08-07.jpg",
  "atleticos-pp-vs-reales-2026-08-09.jpg",
  "atleticos-pp-vs-arroceros-2026-08-22.jpg",
  "atleticos-pp-vs-capitanes-2026-08-28.jpg",
  "atleticos-pp-vs-reales-2026-09-19.jpg",
  "atleticos-pp-vs-mineros-2026-09-27.jpg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-1.jpeg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-2.jpeg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-3.jpeg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-4.jpeg",
  "ingest-asa-survival-series-cdf-vs-dracos-game-5.jpeg",
  "ingest-make-authentic-espadrilles-in-puerto-plata.jpg",
  "ingest-18th-annual-cabarete-butterfly-effect.jpg",
  "puerto-plata-golf-classic-2026.jpg",
  "puerto-plata-poker-experience-2026.jpg",
]);

/**
 * Opt-in place/scene photos safe behind Discover / city hero type.
 * Default deny — flyers and promo graphics must not appear here.
 */
const HOME_HERO_SCENE_FILES = new Set([
  "amber-cove-village-daily.jpg",
  "anfiteatro-la-puntilla-mitur-concert.jpg",
  "anfiteatro-la-puntilla-weekday-bowl.jpg",
  "batey-open-mic-stage.jpg",
  "batey-salsa-social-dance.jpg",
  "big-lees-weekend-music.jpg",
  "brugal-corporate-tours.jpg",
  "brugal-rum-center-weekdays.jpg",
  "cabarete-pilates-reformer.jpg",
  "calle-sombrillas-umbrella-walk.jpg",
  "puente-la-guinea-daily-v2.jpg",
  "puente-la-guinea-historic-v2.jpg",
  "casa-de-la-cultura-gallery-opening.jpg",
  "casa-de-la-cultura-saturday-keyboard.jpg",
  "cayo-arena-tours-daily.jpeg",
  "charco-los-militares-daily.jpg",
  "charcos-damajagua-daily.jpeg",
  "classic-cars-puerto-plata-daily.jpg",
  "cheers-weekly-live.jpg",
  "chill-and-grill-bingo-terrace.jpg",
  "coconut-cove-ocean-zipline-daily.jpg",
  "cofresi-beach-sunset-walk.jpg",
  "cofresi-palm-day-pass.jpg",
  "costambar-beach-fitness.png",
  "crazy-lobster-beach-dining.jpg",
  "cremo-salsa-friday.jpg",
  "cuartel-bomberos-puerto-plata-trucks.jpg",
  "d-classico-merengue-bar.jpg",
  "del-oro-chocolate-factory-tour-v2.jpg",
  "del-oro-chocolate-factory-tour.jpg",
  "don-limon-beach-dining.jpeg",
  "el-batey-weekend-nightlife-clisante.jpg",
  "el-carey-weekend-nightlife-lanterns.jpg",
  "el-choco-cave-tour-swimming-daily.jpg",
  "el-cocotazo-cafe-beach-dining.jpg",
  "el-parq-saturday-night.jpg",
  "el-parq-saturday-foodpark-day.jpg",
  "ernesto-betances-rancho-catalina-terrace.jpg",
  "faro-puerto-plata-spiral.jpg",
  "feria-artesanal-verano-2026.jpg",
  "finish-line-live-band.jpg",
  "flip-flop-live-sports-bar-tvs.jpg",
  "fortaleza-san-felipe-ramparts.jpg",
  "templo-de-las-americas-daily.jpg",
  "freestyle-catamaran-daily.jpg",
  "fun-city-daily.jpeg",
  "gran-ventana-day-pass.jpg",
  "grecialandia-entrance.jpg",
  "waterworks-sosua-daily.jpg",
  "malecon-empanadas-daily.jpg",
  "xanadu-bowling-center.jpg",
  "gregorio-luperon-museum.jpg",
  "gym-sov-zumba-fitness.jpg",
  "hacienda-cufa-cacao-tour.jpg",
  "handmade-pina-colada-experience.webp",
  "hms-valeria-domingo-table.jpg",
  "hms-valeria-spanish-saturday-guests.jpg",
  "iberostar-costa-dorada-day-pass.jpg",
  "ingest-hidden-river-kayak-adventure.jpg",
  "kite-beach-daily.jpg",
  "kite-beach-wind-culture.jpg",
  "la-casita-papi-sand-dining.jpg",
  "la-chabola-wednesday-open-mic-pizza-live.jpg",
  "la-chabola-tuesday-jam.jpg",
  "la-confluencia-museum-daily.jpg",
  "la-rejoya-trek.jpg",
  "lax-headline-concerts.jpg",
  "lax-reggae-friday-crowd.png",
  "lax-sunset-daily.jpg",
  "letrero-puerto-plata-daily.jpg",
  "liquid-blue-sunrise-yoga.jpg",
  "liquid-blue-watersports-daily.jpg",
  "los-tres-cocos-garden-dining.jpg",
  "macorix-house-of-rum-cellar.jpg",
  "malecon-kiosks-daily.jpg",
  "malecon-morning-wellness-walk.jpg",
  "meclao-rooftop-live-nights-lounge.jpg",
  "monkeyland-puerto-plata-daily.jpeg",
  "museo-ambar-weekdays.jpeg",
  "natura-cabana-pool-v2.jpg",
  "natura-cabana-saturday-dining.jpg",
  "natura-cabana-yoga-daily-v2.jpg",
  "nonas-grill-kitchen-entrance.jpg",
  "ocean-world-daily.jpg",
  "terraza-ocean-world-evenings.jpg",
  "ojo-weekend-dj-parties.jpg",
  "outback-safari-daily.jpeg",
  "paella-pop-el-pueblito-pan-v3.jpg",
  "paella-pop-el-pueblito-pan-v2.jpg",
  "paella-pop-el-pueblito-pan.jpg",
  "paella-pop-el-pueblito.jpg",
  "paella-pop-green-one.jpg",
  "parada-tipica-el-choco-tuesday-live.jpg",
  "paseo-dona-blanca-pink-walk.jpg",
  "plaza-independencia-daily.jpg",
  "plaza-independencia-weekend-culture.jpg",
  "pop-cinemas-week-2026-09-11-mall.jpg",
  "puerto-plata-beach-soccer-2026-aerial.jpg",
  "rio-martinico-sosua.jpg",
  "rio-sonador-finca-papirucho.jpg",
  "rum-legacy-museum-daily.jpg",
  "rumble-in-paradise-12.jpg",
  "sea-horse-saturday-market-lawn-v2.jpg",
  "sea-horse-saturday-market-tents.jpg",
  "senor-rock-cadillac-bar.jpg",
  "smileys-saturday-live.jpg",
  "sosua-beach-live-bay.jpg",
  "sosua-diving-adventures-daily.jpg",
  "sosua-food-market-daily-patio.jpg",
  "sosua-jewish-museum-hours-facade.jpg",
  "castillo-mundo-king-daily.jpg",
  "castillo-mundo-king-daily-towers.jpg",
  "castillo-mundo-king-daily-facade.jpg",
  "castillo-mundo-king-daily-entrance.jpg",
  "castillo-mundo-king-daily-gallery-hall.jpg",
  "castillo-mundo-king-daily-gods-of-art.jpg",
  "castillo-mundo-king-daily-sculptures.jpg",
  "castillo-mundo-king-daily-stone-head.jpg",
  "castillo-mundo-king-daily-carved-bed.jpg",
  "sosua-pedro-clisante-food-nights.jpg",
  "sunset-grill-velero-beachfront-dining.jpg",
  "sunset-grill-velero-sushi-nights-patio.jpg",
  "sunset-laughter-club-cabarete-v2.jpg",
  "tabacalera-cremo-factory-tour.jpg",
  "tabacalera-cremo-rolling-experience.jpg",
  "taino-bay-village-daily-lazy-river.jpg",
  "elias-serulle-villa-taina-2026-10-24.jpg",
  "teleferico-puerto-plata-daily.jpeg",
  "vivonte-cigar-factory-weekdays.jpg",
  "voramar-friday-live-poolside.jpg",
  "voyvoy-monday-night-terrace.jpg",
  "waterfront-playa-alicia-friday-jazz.jpg",
  "waterfront-playa-alicia-sunset-dining.jpg",
]);

const HOME_HERO_FILE_TOKEN_RE =
  /(?:^|[-_])(flyer|schedule|menu|poster)(?:[-_.]|$)/i;

function homeHeroImageFileName(
  eventId: string,
  imageUrl?: string | null,
): string | undefined {
  const curated = curatedEventImageFile(eventId);
  if (curated) return curated;
  const raw = imageUrl?.trim();
  if (!raw) return undefined;
  try {
    const path = raw.startsWith("/")
      ? raw.split("?")[0]
      : new URL(raw).pathname;
    return path.split("/").pop() || undefined;
  } catch {
    return raw.split("?")[0]?.split("/").pop() || undefined;
  }
}

/**
 * True when the event photo is a place/scene shot safe behind hero type.
 * Opt-in allowlist — promo graphics with baked-in text are never suitable.
 */
export function isHomeHeroBackgroundSuitable(
  eventId: string,
  imageUrl?: string | null,
): boolean {
  const file = homeHeroImageFileName(eventId, imageUrl);
  if (!file) return false;
  if (HOME_HERO_FILE_TOKEN_RE.test(file)) return false;
  if (HOME_HERO_TYPOGRAPHY_HEAVY_FILES.has(file)) return false;
  return HOME_HERO_SCENE_FILES.has(file);
}

/**
 * List/home card crop. Prefer faces/people over logos and title bands.
 * Default `object-top` keeps upper-third faces; when the person sits mid/low,
 * set a % in EVENT_HERO_OBJECT_POSITION (cards treat bare `object-center` as top).
 */
export function getEventCardObjectPosition(eventId: string): string {
  const resolvedId = EVENT_IMAGE_ALIASES[eventId] ?? eventId;
  const curated = EVENT_HERO_OBJECT_POSITION[resolvedId];
  // Curated `object-center` is for detail heroes; wide cards still top-bias so
  // upper-third portrait faces are not chopped. % / object-top / object-left apply.
  if (!curated || curated === "object-center") {
    return "object-top";
  }
  return curated;
}

function storedHeroIsDisplayable(url: string | undefined): boolean {
  const stored = url?.trim();
  if (!stored) return false;
  // Heroes must be next/image + CSP-safe. Random OTA/operator remotes
  // (GetYourGuide, Veronika, etc.) render as empty <img> under img-src.
  return isOptimizableImageSrc(stored);
}

export function attachEventImage<
  T extends { id: string; imageUrl?: string; venueSlug?: string },
>(event: T, locale?: Locale): T & { imageUrl?: string } {
  const curated = getEventImageUrl(event.id, locale);
  const stored = event.imageUrl?.trim();
  const venueFallback = event.venueSlug
    ? getVenueImageUrl(event.venueSlug)
    : undefined;
  const imageUrl =
    curated ??
    (storedHeroIsDisplayable(stored) ? stored : undefined) ??
    venueFallback ??
    stored;
  return imageUrl ? { ...event, imageUrl } : event;
}

export function attachEventImages<
  T extends { id: string; imageUrl?: string; venueSlug?: string },
>(events: T[], locale?: Locale): (T & { imageUrl?: string })[] {
  return events.map((event) => attachEventImage(event, locale));
}
