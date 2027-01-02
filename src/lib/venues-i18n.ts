import type { Locale } from "@/i18n/config";
import { resolveLocalizedText, type LocalizedText } from "@/lib/localized-text";
import type { Venue } from "@/lib/types";

type VenueCopy = {
  name?: LocalizedText;
  description?: LocalizedText;
};

/** Localized venue copy — English defaults live in venues-seed.ts. */
export const VENUE_I18N: Record<string, VenueCopy> = {
  "ultra-infinity-cabarete": {
    description: {
      es: "Restaurante y bar frente al mar en el Ultra Infinity Boutique Hotel, en la Calle Principal de Cabarete — terraza abierta con vista al mar, todos los días de 8:00 AM a 11:00 PM, con música en vivo al atardecer de miércoles a viernes.",
      fr: "Restaurant et bar face à la mer à l’hôtel boutique Ultra Infinity, Calle Principal à Cabarete — terrasse ouverte avec vue sur la mer, tous les jours de 8 h à 23 h, avec musique live au coucher du soleil du mercredi au vendredi.",
    },
  },
  "lax-cabarete": {
    description: {
      es: "Bar frente al mar en la bahía de Cabarete, con Ojo Club arriba. Pal Mambo de Ninafrika los martes y Latin Thursdays desde las 9 PM, más reggae los viernes, conciertos y sesiones al atardecer.",
      fr: "Bar en bord de mer sur la baie de Cabarete, avec Ojo Club à l'étage. Pal Mambo de Ninafrika le mardi et Latin Thursdays dès 21 h, plus reggae le vendredi, concerts et sessions au coucher du soleil.",
    },
  },
  "malecon-puerto-plata": {
    description: {
      es: "Paseo marítimo con conciertos gratuitos, festivales gastronómicos y reuniones locales.",
      fr: "Promenade en bord de mer avec concerts gratuits, festivals gastronomiques et rassemblements locaux.",
    },
  },
  "kite-beach": {
    description: {
      es: "Playa mundialmente famosa de kite surf. Competiciones, deportes de playa y encuentros de fin de semana.",
      fr: "Plage de kite surf mondialement connue. Compétitions, sports de plage et rencontres le week-end.",
    },
  },
  "liquid-blue-cabarete": {
    description: {
      es: "Escuela de deportes acuáticos en Kite Beach desde 2014 — kite, wing, eFoil, surf y yoga al amanecer en la arena. Tienda en Calle Principal #87.",
      fr: "École de sports nautiques sur Kite Beach depuis 2014 — kite, wing, eFoil, surf et yoga au lever du soleil sur le sable. Boutique au Calle Principal #87.",
    },
  },
  "el-batey-sosua": {
    description: {
      es: "El centro peatonal de Sosúa — acceso a la playa, la calle de restaurantes y bares Pedro Clisante, tiendas y cafés de día, y sociales de salsa y open mic al caer la noche.",
      fr: "Le centre-ville piéton de Sosúa — accès à la plage, la rue de restaurants et bars Pedro Clisante, boutiques et cafés en journée, puis soirées salsa et open mic à la tombée de la nuit.",
    },
  },
  "parque-las-flores-sosua": {
    description: {
      es: "Parque y plaza central en El Batey Sosúa — glorieta, carpas de vendedores en bazares comunitarios y punto de partida de carreras y días familiares en el centro.",
      fr: "Parc et place centrale à El Batey Sosúa — kiosque, tentes de vendeurs pour les bazars communautaires et point de départ des courses et journées famille au centre.",
    },
  },
  "sosua-food-market": {
    description: {
      es: "Food court al aire libre con varios puestos en Calle Anacaona y Calle Pablo Neruda, Sosúa centro — platos casuales, tragos, playground para niños y noches de DJ cuando hay cartel bajo el arco verde. Diario 4:00 PM–12:00 AM.",
      fr: "Food court en plein air multi-vendeurs à Calle Anacaona et Calle Pablo Neruda, Sosúa centre — assiettes casual, boissons, aire de jeux pour enfants et soirées DJ quand annoncé sous l’arche verte. Tous les jours 16 h–minuit.",
    },
  },
  "nonas-grill-kitchen": {
    description: {
      es: "Restaurante familiar dominicano en Calle María Montes — comida criolla con historia: mofongo, sancocho, mariscos y parrilla caribeña en un jardín. Noches de música en vivo y conciertos con Grupo Braho. Detrás de Super Pola, a pasos de Pedro Clisante.",
      fr: "Restaurant familial dominicain sur Calle María Montes — comida criolla con historia : mofongo, sancocho, fruits de mer et grillades caraïbes dans un jardin. Soirées live et concerts avec Grupo Braho. Derrière Super Pola, à deux pas de Pedro Clisante.",
    },
  },
  "hard-rock-sosua": {
    description: {
      es: "Escenario de dos pisos en El Batey · Plaza Downtown (Calle Duarte), Sosúa — giras, karaoke los miércoles desde las 7 PM (sin cover), shows familiares y tributos en la mayor sala de música en vivo de la Costa Norte. Horarios: cerrado lunes; mar–jue 4:00 PM–12:00 AM; vie–sáb 12:00 MD–12:00 AM; dom 12:00 MD–11:00 PM. Boletas Rock Shop / WhatsApp +1 849-505-7778.",
      fr: "Scène sur deux étages à El Batey · Plaza Downtown (Calle Duarte), Sosúa — tournées, karaoke le mercredi dès 19 h (sans cover), spectacles familiaux et hommages sur la plus grande scène live de la Côte Nord. Horaires : fermé lundi ; mar–jeu 16 h–minuit ; ven–sam 12 h–minuit ; dim 12 h–23 h. Billets Rock Shop / WhatsApp +1 849-505-7778.",
    },
  },
  "international-school-sosua": {
    description: {
      es: "Colegio internacional privado en El Batey (La Mulata #1) — obras de campus, deportes y musicales de invierno para la comunidad. Fundado 1989 · issosua.com · Instagram @issosuahurricanes.",
      fr: "École internationale privée à El Batey (La Mulata #1) — spectacles campus, sports et comédies musicales d’hiver pour la communauté. Fondée en 1989 · issosua.com · Instagram @issosuahurricanes.",
    },
  },
  "castaways-sosua": {
    description: {
      es: "Bar y eatery comunitario de Casa Linda (antes Castaway's) — comida, especiales de tragos, eventos en vivo y noches sociales expat en la entrada Phase 7–9 de Carretera El Choco.",
      fr: "Bar et eatery communautaire de Casa Linda (ex-Castaway's) — cuisine, specials boissons, live et soirées sociales expat à l'entrée Phase 7–9, Carretera El Choco.",
    },
  },
  "hotel-voramar-sosua": {
    description: {
      es: "Hotel boutique junto a la piscina con noches de BBQ los viernes y bandas de rock y pop en vivo — administrado por alemanes, a pasos de Playa Chiquita.",
      fr: "Hôtel boutique au bord de la piscine avec BBQ le vendredi et groupes rock et pop en live — tenu par des Allemands, à deux pas de Playa Chiquita.",
    },
  },
  "casa-coco-sosua": {
    description: {
      es: "Eatery y bar 24/7 al aire libre en Pedro Clisante 3, El Batey — platos familiares, noches acústicas en vivo, juegos arriba y ambiente de la franja de Sosúa.",
      fr: "Eatery et bar 24/7 en plein air au Pedro Clisante 3, El Batey — assiettes familiales, soirées acoustiques live, jeux à l’étage et ambiance du strip de Sosúa.",
    },
  },
  "smileys-bar-sosua": {
    description: {
      es: "Bar al aire libre en el patio de la Calle Pedro Clisante — música en vivo, karaoke y público expat los fines de semana.",
      fr: "Bar en plein air dans la cour de la Calle Pedro Clisante — musique live, karaoké et clientèle expat le week-end.",
    },
  },
  "finish-line-sosua": {
    description: {
      es: "Pub expat en Calle Ayuntamiento 1 (El Batey / Sosúa Abajo) — música en vivo miércoles y sábados en temporada alta (a menudo Denver), trivia los lunes 5–7 PM y ambiente de sports bar. Abierto a diario ~10:00–22:00.",
      fr: "Pub expat au Calle Ayuntamiento 1 (El Batey / Sosúa Abajo) — musique live mercredis et samedis en haute saison (souvent Denver), trivia le lundi 17 h–19 h et ambiance sports bar. Ouvert tous les jours ~10 h–22 h.",
    },
  },
  "playa-sosua": {
    description: {
      es: "Playa pública principal en la bahía de Sosúa — agua tranquila, snorkel en el arrecife, bares de playa y deportes pickup semanales en la arena.",
      fr: "Plage publique principale de la baie de Sosúa — eau calme, snorkeling sur le récif, bars de plage et sports pickup hebdomadaires sur le sable.",
    },
  },
  "bar-39-sosua": {
    description: {
      es: "Bar frente al mar en Playa Sosúa — vistas al océano, Presidentes frías y música en vivo los fines de semana por la noche.",
      fr: "Bar en bord de mer sur Playa Sosúa — vue sur l'océan, Presidentes bien fraîches et musique live le week-end en soirée.",
    },
  },
  "cheers-bar-sosua": {
    description: {
      es: "Pub deportivo y grill de expats en la Calle Pedro Clisante, Sosúa — sets en vivo de neo-soul, acústico, rock y blues, deportes en pantalla grande, comida de pub y ambiente relajado de barrio. Instagram @cheers_bar__and_grill.",
      fr: "Pub sportif et grill expat sur la Calle Pedro Clisante à Sosúa — sets live néo-soul, acoustique, rock et blues, sports sur grand écran, cuisine de pub et ambiance de quartier détendue. Instagram @cheers_bar__and_grill.",
    },
  },
  "sosua-jewish-museum": {
    description: {
      es: "Museo y sinagoga en honor al asentamiento judío refugiado de 1940 — fotografías, artefactos y documentales sobre el patrimonio único de Sosúa junto a Casa Marina.",
      fr: "Musée et synagogue honorant la colonie de réfugiés juifs de 1940 — photos, artefacts et films documentaires sur le patrimoine unique de Sosúa, près de Casa Marina.",
    },
  },
  "templo-de-las-americas": {
    name: {
      es: "Templo de las Américas",
      fr: "Templo de las Américas",
    },
    description: {
      es: "Iglesia colonial de ladrillo y piedra en un jardín en La Isabela — levantada sobre el sitio de la primera iglesia católica del Nuevo Mundo en el siglo XVI, con brisa del Atlántico en la nave e imágenes de la Virgen. Cerca del Parque Nacional Histórico La Isabela / El Castillo.",
      fr: "Église coloniale de brique et de pierre dans un jardin à La Isabela — bâtie sur le site de la première église catholique du Nouveau Monde au XVIe siècle, avec la brise atlantique dans la nef et des images de la Vierge. Près du Parque Nacional Histórico La Isabela / El Castillo.",
    },
  },
  "sosua-diving-center": {
    description: {
      es: "Centro de buceo PADI en La Puntilla — inmersiones en arrecife, snorkel y excursiones en bote por más de 12 sitios de la bahía de Sosúa con guías locales experimentados.",
      fr: "Centre de plongée PADI à La Puntilla — plongées récif, snorkeling et sorties en bateau sur plus de 12 sites de la baie de Sosúa avec des guides locaux expérimentés.",
    },
  },
  "natura-cabana": {
    name: {
      es: "Natura Cabana",
      fr: "Natura Cabana",
    },
    description: {
      es: "Eco-resort boutique en Perla Marina — templo de yoga frente al mar y música en vivo los sábados en el restaurante (acústico, jazz y fusión caribeña).",
      fr: "Éco-resort boutique à Perla Marina — temple de yoga face à l'océan et musique live le samedi au restaurant (acoustique, jazz et fusion caribéenne).",
    },
  },
  "el-parq-cabarete": {
    description: {
      es: "Food park al aire libre cerca de Encuentro (también Encuentro Food Park) — puestos de comida callejera, mesas comunes, Big Day Karaoke Kids con Francesca el 2.º y 4.º jueves 5:00–7:00 PM, karaoke de Shaka Bar los jueves 7:30–9:30 PM, Friday Latino de Ninafrika Dance School Cabarete los viernes 8:00–11:00 PM a partir de diciembre y bandas en vivo los sábados.",
      fr: "Food park en plein air près d'Encuentro (aussi Encuentro Food Park) — stands de street food, tables partagées, Big Day Karaoke Kids avec Francesca les 2e et 4e jeudis 17 h–19 h, karaoké de Shaka Bar le jeudi 19 h 30–21 h 30, Friday Latino de Ninafrika Dance School Cabarete le vendredi 20 h–23 h à partir de décembre et groupes live le samedi.",
    },
  },
  "ninafrika-dance-school-cabarete": {
    name: {
      es: "Ninafrika Dance School",
      fr: "Ninafrika Dance School",
    },
    description: {
      es: "Escuela de baile latino en Cabarete dirigida por Ninafrika — bachata, salsa, merengue y kizomba. Pal Mambo los martes y Latin Thursdays desde las 9 PM en Ojo Club (LAX Cabarete); Friday Latino / Viernes Latino 8:00–11:00 PM a partir de diciembre en El Parq / Encuentro Food Park. Llama o WhatsApp primero para confirmar: +1 849-854-9692. Web: ninafrikadance.com. Instagram: @ninafrikadance (escuela) y @ninafrika_kameroruskova.",
      fr: "École de danse latine à Cabarete dirigée par Ninafrika — bachata, salsa, merengue et kizomba. Pal Mambo le mardi et Latin Thursdays dès 21 h à Ojo Club (LAX Cabarete) ; Friday Latino / Viernes Latino 20 h–23 h à partir de décembre à El Parq / Encuentro Food Park. Appelez ou WhatsApp d'abord pour confirmer : +1 849-854-9692. Site : ninafrikadance.com. Instagram : @ninafrikadance (école) et @ninafrika_kameroruskova.",
    },
  },
  "parada-tipica-el-choco": {
    description: {
      es: "Restaurante suizo-italiano en la carretera Sosúa–Cabarete — aperitivo los martes desde las 5:00 PM con bandas distintas cada semana, finger food gratis y público local/expat frente a Ocean Village.",
      fr: "Restaurant suisse-italien sur la route Sosúa–Cabarete — apéritivo le mardi dès 17 h avec un groupe différent chaque semaine, finger food offert et public local/expat face à Ocean Village.",
    },
  },
  "parque-nacional-el-choco": {
    name: {
      es: "Parque Nacional El Choco",
      fr: "Parc national El Choco",
    },
    description: {
      es: "Parque kárstico tierra adentro desde Cabarete — Cuevas del Choco con piscinas subterráneas, lagunas y senderos. Abierto ~8:00 AM–5:00 PM; contrata guía en la entrada de Callejón de la Loma para las cuevas.",
      fr: "Parc karstique à l'intérieur des terres depuis Cabarete — Cuevas del Choco avec bassins souterrains, lagunes et sentiers. Ouvert ~8 h–17 h ; prenez un guide à l'entrée Callejón de la Loma pour les grottes.",
    },
  },
  "jamao-al-norte": {
    description: {
      es: "Pueblo de ecoturismo en el río Yásica / Jamao tierra adentro desde Cabarete — kayak en aguas claras y escapadas de naturaleza.",
      fr: "Village d'écotourisme sur la rivière Yásica / Jamao à l'intérieur des terres depuis Cabarete — kayak en eaux claires et escapades nature.",
    },
  },
  "blue-jacktar-playa-dorada": {
    description: {
      es: "Centro de convenciones del resort en Playa Dorada — conciertos de merengue y tributos con boletería local en Puerto Plata.",
      fr: "Centre de congrès du resort à Playa Dorada — concerts de merengue et hommages avec billetterie locale à Puerto Plata.",
    },
  },
  "hotel-emotions-playa-dorada": {
    description: {
      es: "Emotions by Hodelpa en Calle Principal, Playa Dorada — salón de eventos del resort para conciertos con boleto y shows privados dentro del complejo.",
      fr: "Emotions by Hodelpa sur Calle Principal, Playa Dorada — salon d’événements du resort pour concerts billetés et shows privés dans le complexe.",
    },
  },
  "d-classico-sosua": {
    description: {
      es: "Bar de merengue y bachata en el corazón de El Batey — ritmos locales, multitudes bailando y un clásico de la vida nocturna de Sosúa en Pedro Clisante.",
      fr: "Bar merengue et bachata au cœur d'El Batey — rythmes locaux, foule qui danse et adresse classique de la nuit sosuate sur Pedro Clisante.",
    },
  },
  "ground-zero-disco": {
    description: {
      es: "Discoteca de la Costa Norte en la carretera Puerto Plata–Sosúa frente al Aeropuerto Gregorio Luperón — reggaetón, dembow, típico y fiestas hasta tarde (cerrado lun–mié).",
      fr: "Discothèque de la Côte Nord sur la route Puerto Plata–Sosúa face à l'aéroport Gregorio Luperón — reggaeton, dembow, típico et soirées tardives (fermé lun–mer).",
    },
  },
  "blue-ice-pianobar-sosua": {
    description: {
      es: "Piano bar y restaurante en la Calle Dr. Rosen de El Batey — noches largas, gogo dance los sábados y reservas de mesa por WhatsApp.",
      fr: "Piano-bar et restaurant sur la Calle Dr. Rosen à El Batey — soirées tardives, gogo dance le samedi et réservations de table par WhatsApp.",
    },
  },
  "la-chabola-cabarete": {
    description: {
      es: "Bar de pizza del barrio en el Callejón de la Loma — pizzas al horno de piedra y músicos locales. Cerrado los lunes. Tuesday Jam (guitarra en vivo), open mic los miércoles y karaoke los viernes con Host Cris desde las 7:30 PM.",
      fr: "Bar à pizza de quartier dans le Callejón de la Loma — pizzas au four à pierre et musiciens locaux. Fermé le lundi. Tuesday Jam (guitare live), open mic le mercredi et karaoke le vendredi avec Host Cris dès 19 h 30.",
    },
  },
  "voyvoy-cabarete": {
    description: {
      es: "Restaurante frente al mar y vida nocturna en la bahía de Cabarete — música en vivo los lunes, Sessions con cartel cuando se anuncian, y vistas a la bahía. Horario: dom/mar/jue/vie 7:30 AM–11:00 PM; lun 7:30 AM–1:00 AM; sáb 7:30 AM–3:00 AM; miércoles cerrado.",
      fr: "Restaurant en bord de mer et spot de nuit sur la baie de Cabarete — live le lundi, Sessions annoncées quand il y a un lineup, et vue baie. Horaires : dim/mar/jeu/ven 7 h 30–23 h ; lun 7 h 30–1 h ; sam 7 h 30–3 h ; mercredi fermé.",
    },
  },
  "gypsy-bowls-cabarete": {
    description: {
      es: "Bowls saludables, smoothies, café y patio de día en Carretera Principal, frente a Supermercado La Rosa — normalmente lun–sáb 8:00 AM–5:00 PM. El domingo 3 de enero de 2027 hay un hangout con cartel con Allison Sade, 10:00 AM–1:00 PM. Instagram @gypsybowls.",
      fr: "Bowls healthy, smoothies, café et patio de jour sur Carretera Principal, en face de Supermercado La Rosa — en général lun–sam 8 h–17 h. Le dimanche 3 janvier 2027, hangout annoncé avec Allison Sade, 10 h–13 h. Instagram @gypsybowls.",
    },
  },
  "aura-beach-club-cabarete": {
    description: {
      es: "Beach club frente al mar en Calle Principal — abierto dom–jue 11:00 AM–12:00 AM, vie–sáb 11:00 AM–2:00 AM. Relax de día, lunes 2x1 de margarita/gin, sábado Aura Disco desde las 11:30 PM y shows de noche con vista a la bahía de Cabarete. WhatsApp +1 829-787-0140 · Instagram @auracabarete.",
      fr: "Beach club en bord de mer sur Calle Principal — ouvert dim–jeu 11 h–minuit, ven–sam 11 h–2 h. Détente le jour, lundis 2x1 margarita/gin, samedi Aura Disco dès 23 h 30 et concerts le soir face à la baie de Cabarete. WhatsApp +1 829-787-0140 · Instagram @auracabarete.",
    },
  },
  "la-casita-de-papi": {
    description: {
      es: "Icónico restaurante de mariscos frente al mar en la playa central de Cabarete — paella, pescado a la parrilla y cenas al atardecer bajo palmeras desde los años 90.",
      fr: "Restaurant emblématique de fruits de mer en bord de mer sur la plage centrale de Cabarete — paella, poisson grillé et dîners au coucher du soleil sous les palmiers depuis les années 1990.",
    },
  },
  "el-cocotazo-cafe": {
    description: {
      es: "Café de playa familiar en Kite Beach, en Agualina Kitebeach Hotel — desayuno dominicano, tacos y ensaladas frente a la línea de kite. Cocina 9:00 AM–4:45 PM; happy hour 4:00–5:00 PM.",
      fr: "Café de plage familial sur Kite Beach, à l'Agualina Kitebeach Hotel — petit-déj dominicain, tacos et salades face à la ligne de kite. Cuisine 9 h–16 h 45 ; happy hour 16 h–17 h.",
    },
  },
  "anfiteatro-la-puntilla": {
    description: {
      es: "Anfiteatro frente al mar en La Puntilla — conciertos al aire libre, desfiles de carnaval y espectáculos culturales con vistas al Atlántico.",
      fr: "Amphithéâtre en bord de mer à La Puntilla — concerts en plein air, défilés de carnaval et spectacles culturels face à l'Atlantique.",
    },
  },
  "long-beach-puerto-plata": {
    description: {
      es: "Playa urbana concurrida en el Malecón este (Av. Gregorio Luperón) — punto de encuentro local para caminatas, corridas matutinas, baño y sillas de playa, con bares y restaurantes cerca.",
      fr: "Plage urbaine animée sur le Malecón est (Av. Gregorio Luperón) — point de rendez-vous local pour marches, courses du matin, baignade et chaises de plage, avec bars et restaurants à proximité.",
    },
  },
  "over-beach-club": {
    description: {
      es: "Restaurante y beach club con vista al Atlántico en Puerto Plata (Over Club en los flyers) — noches de fitness y comida frente al mar. Confirma el pin y el horario en Instagram @over_beach_club antes de ir.",
      fr: "Restaurant et beach club avec vue sur l'Atlantique à Puerto Plata (Over Club sur les flyers) — soirées fitness et cuisine face à l'océan. Confirmez le pin et les horaires sur Instagram @over_beach_club avant d'y aller.",
    },
  },
  "ocean-world": {
    description: {
      es: "Parque de aventura marina en Cofresí — nado con delfines, encuentros con leones marinos y tiburones, snorkel y laguna con toboganes. Ocean World Puerto Plata (a veces buscado como Sea World).",
      fr: "Parc d'aventure marine à Cofresí — nage avec les dauphins, rencontres avec otaries et requins, snorkeling et lagon avec toboggans. Ocean World Puerto Plata (parfois cherché comme Sea World).",
    },
  },
  "sea-horse-ranch": {
    description: {
      es: "Resort residencial y club de tenis en la Ruta 5 entre Cabarete y Sosúa, con mercados locales y reuniones comunitarias. Tennis Club tel. (809) 571-2902 · WhatsApp (809) 943-2940. Mercado sábado y Holiday Market WhatsApp (809) 467-8766.",
      fr: "Resort résidentiel et club de tennis sur la Route 5 entre Cabarete et Sosúa, accueillant marchés locaux et rassemblements communautaires. Tennis Club tél. (809) 571-2902 · WhatsApp (809) 943-2940. Marché du samedi et Holiday Market WhatsApp (809) 467-8766.",
    },
  },
  "the-beach-club-sea-horse": {
    name: {
      es: "The Beach Club at Sea Horse Ranch",
      fr: "The Beach Club at Sea Horse Ranch",
    },
    description: {
      es: "Restaurante gourmet frente al océano dentro de Sea Horse Ranch en la Carretera Principal Sosúa–Cabarete (Ruta 5) — terraza en el acantilado con vistas al Atlántico, platos de temporada mediterráneo–caribeños, ensaladas, pasta, mariscos a la parrilla, pizza y cócteles. Abierto al público para almuerzo y cena; niños bienvenidos. Horario típico lun–mar y jue–dom 12:00–10:00 PM (a menudo cerrado los miércoles en temporada baja/verano — confirma). Reservas recomendadas +1 849-472-8330 · restaurante +1 809-571-4995 · Instagram @thebeachclubshr · sea-horse-ranch.com.",
      fr: "Restaurant gastronomique face à l’océan dans Sea Horse Ranch sur la Carretera Principal Sosúa–Cabarete (Route 5) — terrasse sur falaise avec vue Atlantique, carte de saison méditerranéenne–caraïbe, salades, pâtes, fruits de mer grillés, pizza et cocktails. Ouvert au public pour le déjeuner et le dîner ; enfants bienvenus. Horaires typiques lun–mar et jeu–dim 12 h–22 h (souvent fermé le mercredi en basse saison / été — confirmez). Réservations recommandées +1 849-472-8330 · restaurant +1 809-571-4995 · Instagram @thebeachclubshr · sea-horse-ranch.com.",
    },
  },
  "senor-rock-playa-dorada": {
    description: {
      es: "Bar y grill en Playa Dorada Plaza con bandas en vivo cada noche — rock, covers de pop y clásicos caribeños con cena y tragos.",
      fr: "Bar & grill à Playa Dorada Plaza avec groupes live chaque soir — rock, reprises pop et classiques caribéens avec dîner et boissons.",
    },
  },
  "cremo-cigar-bar": {
    description: {
      es: "Salón de puros en el centro con salsa semanal, música bohemia en vivo y karaoke — cócteles, tapas y rones dominicanos.",
      fr: "Salon à cigares en centre-ville avec salsa hebdomadaire, musique bohème live et karaoké — cocktails, tapas et rhums dominicains.",
    },
  },
  "big-lees-beach-bar": {
    description: {
      es: "Bar frente al mar en Cosita Rica desde 2011 — rock clásico, noches de karaoke y vistas al Atlántico a pasos de la arena.",
      fr: "Bar en bord de mer à Cosita Rica depuis 2011 — rock classique, soirées karaoké et vue sur l'Atlantique à deux pas du sable.",
    },
  },
  "pingui-bar": {
    description: {
      es: "Bar de playa en Playa El Pueblito — piñas coladas, comida típica dominicana y ambiente frente al mar los fines de semana.",
      fr: "Bar de plage à Playa El Pueblito — piñas coladas, cuisine dominicaine et ambiance en bord de mer le week-end.",
    },
  },
  "el-carey-puerto-plata": {
    description: {
      es: "Beachfront de día y noche en Costambar (Calle Reina Isabel) — mariscos, deportes en pantalla gigante y cartelera semanal: lun karaoke Mujeres Empoderadas; mar especial de tacos; mié noche bohemia/cigarros; jue DJ; vie karaoke; sáb Sábado de Son; dom DJ. Instagram @diaynocherestaurantelcarey.",
      fr: "Spot jour et nuit sur la plage de Costambar (Calle Reina Isabel) — fruits de mer, sports sur écran géant et programmation : lun karaoké Mujeres Empoderadas ; mar spécial tacos ; mer nuit bohème/cigares ; jeu DJ ; ven karaoké ; sam Sábado de Son ; dim DJ. Instagram @diaynocherestaurantelcarey.",
    },
  },
  "playa-costambar": {
    description: {
      es: "Playa residencial en Costambar, al oeste de Puerto Plata — fitness matutino en la arena a la izquierda del restaurante El Carey, baño y días de playa local.",
      fr: "Plage résidentielle à Costambar, à l'ouest de Puerto Plata — fitness du matin sur le sable à gauche du restaurant El Carey, baignade et journées plage locales.",
    },
  },
  "hotel-ocean-winds": {
    description: {
      es: "Hotel boutique en Calle Guayacanes, Costambar — restaurante Amado’s, piscina y karaoke los sábados. WhatsApp +1 849-591-5588.",
      fr: "Hôtel boutique sur Calle Guayacanes à Costambar — restaurant Amado’s, piscine et karaoké le samedi. WhatsApp +1 849-591-5588.",
    },
  },
  "el-colibri-hotel": {
    description: {
      es: "Hotel boutique tropical en el centro de Sosúa — bar junto a la piscina, karaoke los jueves, Atrévete Ladies Night los sábados y vida nocturna local.",
      fr: "Hôtel boutique tropical au centre de Sosúa — bar au bord de la piscine, karaoké le jeudi, Atrévete Ladies Night le samedi et vie nocturne locale.",
    },
  },
  "playa-riviera": {
    description: {
      es: "Restaurante y bar frente al mar en Riviera Azul / Playa Dorada — mariscos y platos caribeños bajo la palapa, mesas al atardecer frente al Atlántico y noches con música y shows. Instagram @playarivierabeach · +1 829-748-8999.",
      fr: "Restaurant et bar en bord de mer à Riviera Azul / Playa Dorada — fruits de mer et assiettes caribéennes sous la palapa, tables au coucher du soleil face à l’Atlantique, et soirées avec musique et shows. Instagram @playarivierabeach · +1 829-748-8999.",
    },
  },
  "steven-cafe-sosua": {
    name: {
      es: "Steven Café",
      fr: "Steven Café",
    },
    description: {
      es: "Steven Café (Steven by Rituales / Steven Restaurant & Bar) en Dr. Rosen 1, El Batey — patio frente al mar con vista a Playa Alicia; platos indios, italianos, asiáticos y dominicanos; típico mar–dom ~8:00 AM–11:00 PM (lun a menudo cerrado). Noches de entretenimiento en vivo bajo Rituales / Savvy One. No es Blue Ice ni Bollywood Bliss más adelante en Dr. Rosen. Tel. +1 849-526-1849 · Facebook Steven Restaurant & Bar.",
      fr: "Steven Café (Steven by Rituales / Steven Restaurant & Bar) au Dr. Rosen 1, El Batey — patio face à la mer avec vue sur Playa Alicia ; assiettes indiennes, italiennes, asiatiques et dominicaines ; typiquement mar–dim ~8 h–23 h (lun souvent fermé). Soirées divertissement live sous Rituales / Savvy One. Ce n’est pas Blue Ice ni Bollywood Bliss plus loin sur Dr. Rosen. Tél. +1 849-526-1849 · Facebook Steven Restaurant & Bar.",
    },
  },
  "bollywood-bliss-sosua": {
    description: {
      es: "Restaurante indio / sri lankés y lounge nocturno en Calle Dr. Rosen, El Batey — comedor con neón, VIP lounge, hookah y fiestas con cartel. No es Blue Ice Piano Bar más adelante en la misma calle. Instagram @bollywoodbliss.rd · +1 809-484-9257.",
      fr: "Restaurant indien / sri-lankais et lounge nocturne sur Calle Dr. Rosen, El Batey — salle néon, VIP lounge, chicha et soirées affichées. Ce n’est pas Blue Ice Piano Bar plus loin sur la même rue. Instagram @bollywoodbliss.rd · +1 809-484-9257.",
    },
  },
  "aruma-lounge-sosua": {
    description: {
      es: "Aruma Auto Spa Lounge en Av. Pedro Clisante, El Batey — el antiguo NY Drink / NYC Drink. Energía de dance & nightclub con karaoke los jueves, fiestas con cartel y WhatsApp +1 829-405-3888. Instagram @arumalounge. Clava Aruma, no el karaoke de piscina de El Colibri más adelante en Pedro Clisante.",
      fr: "Aruma Auto Spa Lounge sur Av. Pedro Clisante, El Batey — l’ancien NY Drink / NYC Drink. Énergie dance & nightclub avec karaoke le jeudi, soirées affichées et WhatsApp +1 829-405-3888. Instagram @arumalounge. Épinglez Aruma, pas le karaoke piscine d’El Colibri plus loin sur Pedro Clisante.",
    },
  },
  "novus-beach-restaurant-cabarete": {
    description: {
      es: "Restaurante frente al mar y disco-bar en Cabarete Beach (Calle Principal) — platos caribeños/internacionales de día y energía de bar después de las 11 PM. Restaurante ~8 AM–11 PM; disco bar ~11 PM–3 AM. Llama +1 809-571-0646 · novusbeachrestaurant.com. Clava Novus en la franja de arena, no VOYVOY ni Drifter unas puertas más adelante en la bahía.",
      fr: "Restaurant océanfront et disco-bar sur Cabarete Beach (Calle Principal) — assiettes caribéennes/internationales le jour, énergie bar après 23 h. Restaurant ~8 h–23 h ; disco bar ~23 h–3 h. Appelez +1 809-571-0646 · novusbeachrestaurant.com. Épinglez Novus sur la bande de sable, pas VOYVOY ni Drifter quelques portes plus loin sur la baie.",
    },
  },
  "cafe-langos-puerto-plata": {
    description: {
      es: "Restaurante húngaro y jazz bar en Av. Gregorio Luperón cerca del Malecón — platos de Europa Central, lángos y noches de jazz en vivo bajo el toldo azul Restaurant / Jazz Bar con la bandera húngara afuera. Clava Café Lángos en Luperón junto al malecón, no un café del centro en Beller o Separación.",
      fr: "Restaurant hongrois et jazz bar sur Av. Gregorio Luperón près du Malecón — assiettes d’Europe centrale, lángos et soirées jazz live sous l’auvent bleu Restaurant / Jazz Bar avec le drapeau hongrois dehors. Épinglez Café Lángos sur Luperón près du front de mer, pas un café du centre sur Beller ou Separación.",
    },
  },
  "el-rincon-del-cafe-sombrillas": {
    name: {
      es: "El Rincón del Café — Calle de las Sombrillas",
      fr: "El Rincón del Café — Calle de las Sombrillas",
    },
    description: {
      es: "Café de especialidad dominicano y chocolate artesanal en Calle de las Sombrillas (Calle San Felipe 26) — cappuccinos, cortados, drip, degustaciones de chocolate, granos empacados y regalos bajo las sombrillas. Abierto diario ~8:00 AM–6:00 PM. También Rinkón Café / El Rincón del Café & Chocolate RD. Llama +1 829-317-3768. Tienda hermana en Calle Separación (diario ~8:00 AM–7:00 PM). Clava este café en San Felipe 26 bajo las sombrillas, no el local de Separación ni Café Lángos en el Malecón.",
      fr: "Café de spécialité dominicain et chocolat artisanal sur Calle de las Sombrillas (Calle San Felipe 26) — cappuccinos, cortados, drip, dégustations de chocolat, grains emballés et cadeaux sous les ombrelles. Ouvert tous les jours ~8 h–18 h. Aussi Rinkón Café / El Rincón del Café & Chocolate RD. Appelez +1 829-317-3768. Boutique sœur sur Calle Separación (tous les jours ~8 h–19 h). Épinglez ce café sur San Felipe 26 sous les ombrelles, pas le local Separación ni Café Lángos sur le Malecón.",
    },
  },
  "el-rincon-del-cafe-separacion": {
    name: {
      es: "El Rincón del Café — Separación",
      fr: "El Rincón del Café — Separación",
    },
    description: {
      es: "Café de especialidad dominicano y chocolate artesanal en Calle Separación en el centro histórico — misma marca que la tienda de Calle de las Sombrillas (Rinkón Café / El Rincón del Café & Chocolate RD): granos orgánicos de Jarabacoa y Pedernales, chocolate caliente, pastelería, café empacado y regalos hechos a mano. Abierto diario ~8:00 AM–7:00 PM. Llama +1 829-317-3768. Clava Separación en el centro, no Calle San Felipe 26 bajo las sombrillas, ni Café Lángos en el Malecón.",
      fr: "Café de spécialité dominicain et chocolat artisanal sur Calle Separación dans le centre historique — même marque que la boutique Calle de las Sombrillas (Rinkón Café / El Rincón del Café & Chocolate RD) : grains bio de Jarabacoa et Pedernales, chocolat chaud, pâtisseries, café emballé et cadeaux artisanaux. Ouvert tous les jours ~8 h–19 h. Appelez +1 829-317-3768. Épinglez Separación en centre-ville, pas Calle San Felipe 26 sous les ombrelles, ni Café Lángos sur le Malecón.",
    },
  },
  "leos-banana-bar-sosua": {
    description: {
      es: "Bar y restaurante frente al mar en Calle Coral en el antiguo Hotel Sosúa Bay (detrás del Casino Reef), El Batey — cócteles, cena y vistas a la Bahía de Sosúa. WhatsApp +1 829-993-4071 · Instagram @leosbananabarandrestaurant. Clava Leo's en Calle Coral / Bahía de Sosúa, no Hard Rock en Duarte ni el piso del Casino Reef.",
      fr: "Bar et restaurant océanfront sur Calle Coral à l’ancien Hôtel Sosúa Bay (derrière Casino Reef), El Batey — cocktails, dîner et vues sur la baie de Sosúa. WhatsApp +1 829-993-4071 · Instagram @leosbananabarandrestaurant. Épinglez Leo’s sur Calle Coral / baie de Sosúa, pas Hard Rock sur Duarte ni le casino Reef lui-même.",
    },
  },
  "ed-salon-de-eventos": {
    description: {
      es: "Salón de eventos y presentaciones en Calle Andrés Brugal #19, Ensanche Luperón — reservas privadas y noches con cartel (Geek Fest cosplay y similares). Llama +1 809-708-0960 · Instagram @edsalondeeventos. Salón techado en Ensanche Luperón — no es el complejo del Polideportivo / Estadio Leonel Plácido unas cuadras más allá.",
      fr: "Salle d’événements et de spectacles au Calle Andrés Brugal #19, Ensanche Luperón — réservations privées et soirées affichées (Geek Fest cosplay et similaires). Appelez +1 809-708-0960 · Instagram @edsalondeeventos. Salon couvert à Ensanche Luperón — pas le complexe Polideportivo / Estadio Leonel Plácido quelques rues plus loin.",
    },
  },
  "taino-bay": {
    description: {
      es: "Pueblo para pasajeros de crucero en el muelle de Puerto Plata — río lento y piscinas gratis, tiendas, bares y shows cuando hay barco. No está abierto al público. La Fortaleza y el Malecón quedan a poca caminata fuera de las puertas.",
      fr: "Village pour passagers de croisière au quai de Puerto Plata — lazy river et piscines gratuits, boutiques, bars et spectacles quand un navire est là. Pas ouvert au public. Fortaleza et le Malecón sont à pied hors des portes.",
    },
  },
  "amber-cove": {
    description: {
      es: "Pueblo Carnival en Bahía de Maimón — piscina Aqua Zone y toboganes gratis, tiendas, bares y vistas del Sky Bar cuando hay barco. Tirolina y cabañas son extra. No está abierto al público. El Centro necesita taxi.",
      fr: "Village Carnival sur la baie de Maimón — piscine Aqua Zone et toboggans gratuits, boutiques, bars et vues du Sky Bar quand un navire est là. Tyrolienne et cabanas en supplément. Pas ouvert au public. Le centre demande un taxi.",
    },
  },
  "fortaleza-san-felipe": {
    description: {
      es: "Fortaleza y museo español del siglo XVI con vistas al Atlántico — cañones, historia colonial y atardeceres desde La Puntilla.",
      fr: "Forteresse et musée espagnol du XVIe siècle surplombant l'Atlantique — canons, histoire coloniale et couchers de soleil depuis La Puntilla.",
    },
  },
  "museo-ambar": {
    description: {
      es: "Mansión victoriana en el centro histórico — museo del ámbar de Puerto Plata con resina fosilizada dominicana, lagartos, insectos y especímenes de la era jurásica.",
      fr: "Manoir victorien dans le centre historique — musée de l'ambre de Puerto Plata avec résine fossilisée dominicaine, lézards, insectes et spécimens de l'ère jurassique.",
    },
  },
  "charcos-damajagua": {
    description: {
      es: "Parque de aventura en cascadas en las colinas del Corredor Norte — caminatas guiadas, toboganes naturales y pozas turquesas a una hora de Puerto Plata.",
      fr: "Parc d'aventure aux cascades dans les collines du corridor nord — randonnées guidées, toboggans naturels et bassins turquoise à une heure de Puerto Plata.",
    },
  },
  "teleferico-puerto-plata": {
    description: {
      es: "Teleférico caribeño a la cima del Pico Isabel de Torres — estatua del Cristo, jardines botánicos y vistas panorámicas. Góndola cerrada desde junio 2024 por reconstrucción (Consorcio Doma; reapertura prevista hacia 2028).",
      fr: "Téléphérique caribéen au sommet du Pico Isabel de Torres — statue du Christ, jardins botaniques et vues panoramiques. Cabine fermée depuis juin 2024 pour reconstruction (consortium Doma ; réouverture prévue vers 2028).",
    },
  },
  "cayo-arena": {
    description: {
      es: "Isla banco de arena (Cayo Paraíso) en bote desde Punta Rucia — agua turquesa poco profunda, arena blanca y snorkel.",
      fr: "Île-banc de sable (Cayo Paraíso) en bateau depuis Punta Rucia — eau turquoise peu profonde, sable blanc et snorkeling.",
    },
  },
  "plaza-independencia": {
    name: {
      es: "Parque de la Independencia (Plaza Independencia)",
      fr: "Parc de l'Indépendance (Plaza Independencia)",
    },
    description: {
      es: "Parque central de Puerto Plata (Plaza Independencia) en el centro histórico — plaza sombreada, vistas a la catedral y punto de encuentro para festivales y eventos comunitarios.",
      fr: "Parc central de Puerto Plata (Plaza Independencia) dans le centre historique — place ombragée, vue sur la cathédrale et lieu de rassemblement pour festivals et événements communautaires.",
    },
  },
  "plaza-juan-brugal": {
    name: {
      es: "Plaza Juan Brugal",
      fr: "Plaza Juan Brugal",
    },
    description: {
      es: "Plaza comercial en Carretera Luperón (Circunvalación Sur / frente a Depósitos Ferreteros) — Licor Lab y otros locales; car shows y encuentros de fin de semana en el anillo sur, no Playa Dorada.",
      fr: "Plaza commerciale sur Carretera Luperón (Circunvalación Sur / face à Depósitos Ferreteros) — Licor Lab et autres commerces ; car shows et rencontres du week-end sur la ceinture sud, pas Playa Dorada.",
    },
  },
  "plaza-sanchez-imbert": {
    name: {
      es: "Plaza Sánchez",
      fr: "Plaza Sánchez",
    },
    description: {
      es: "Plaza del pueblo de Imbert en la Calle Sánchez — parroquia Nuestra Señora de las Mercedes, actos municipales y noches de cierre de las patronales de septiembre. Puerto Plata interior, rumbo a Damajagua.",
      fr: "Place du village d'Imbert, Calle Sánchez — paroisse Nuestra Señora de las Mercedes, rassemblements municipaux et soirées de clôture des patronales de septembre. Puerto Plata intérieur, vers Damajagua.",
    },
  },
  "rincon-caliente-guananico": {
    name: {
      es: "Rincón Caliente, Guananico",
      fr: "Rincón Caliente, Guananico",
    },
    description: {
      es: "Punto de encuentro comunitario en Rincón Caliente, Guananico — Puerto Plata interior y cuna del merengue típico. Sede de fiestas patronales tradicionales, incluyendo San Miguel Arcángel en septiembre.",
      fr: "Lieu de rassemblement à Rincón Caliente, Guananico — Puerto Plata intérieur et berceau du merengue típico. Accueille les fêtes patronales traditionnelles, dont San Miguel Arcángel en septembre.",
    },
  },
  "paseo-dona-blanca": {
    description: {
      es: "Calle peatonal de adoquines rosados en honor a la pionera del turismo Bianca Franceschini — detalles victorianos, spots para fotos y cafés entre la Calle Beller y John F. Kennedy.",
      fr: "Allée piétonne pavée de rose en l'honneur de la pionnière du tourisme Bianca Franceschini — touches victoriennes, spots photo et cafés entre la Calle Beller et John F. Kennedy.",
    },
  },
  "calle-sombrillas": {
    description: {
      es: "178 sombrillas multicolores sobre la Calle San Felipe en el centro histórico — paseo fotográfico gratuito entre tiendas artesanales, cafés y vendedores locales. No es Kite Street (Calle Sánchez / Chichiguas).",
      fr: "178 parapluies multicolores au-dessus de la Calle San Felipe dans le centre historique — balade photo gratuite entre boutiques artisanales, cafés et vendeurs locaux. Ce n’est pas Kite Street (Calle Sánchez / Chichiguas).",
    },
  },
  "puente-la-guinea": {
    description: {
      es: "Puente histórico de un solo arco (también Puente de Los Mameyes) sobre el arroyo Los Mameyes — construido en 1879 bajo Gregorio Luperón, restaurado en 1979; hito gratuito de acceso libre que une Separación / José del Carmen Ariza con el antiguo Camino Real cerca de Aserradero y Regalado.",
      fr: "Pont historique à une arche (aussi Puente de Los Mameyes) sur l’arroyo Los Mameyes — construit en 1879 sous Gregorio Luperón, restauré en 1979 ; landmark gratuit en libre accès reliant Separación / José del Carmen Ariza à l’ancien Camino Real près d’Aserradero et Regalado.",
    },
  },
  "letrero-puerto-plata": {
    description: {
      es: "Letras corpóreas verticales PUERTO PLATA en el malecón cerca de La Puntilla — parador fotográfico gratis con vista al Atlántico, a pasos de la Fortaleza San Felipe y el Anfiteatro La Puntilla.",
      fr: "Lettres verticales PUERTO PLATA sur le malecón près de La Puntilla — parador photo gratuit avec vue sur l'Atlantique, à deux pas de Fortaleza San Felipe et de l'Anfiteatro La Puntilla.",
    },
  },
  "faro-puerto-plata": {
    description: {
      es: "Faro histórico de hierro fundido de 24 metros en el Parque La Puntilla (1879) — torre amarilla de celosía con escalera de caracol hasta vistas panorámicas del Atlántico y la ciudad, a pasos de la Fortaleza San Felipe y el muelle de cruceros.",
      fr: "Phare historique en fonte de 24 mètres dans le parc La Puntilla (1879) — tour jaune en treillis avec escalier en colimaçon jusqu'à des vues panoramiques sur l'Atlantique et la ville, à deux pas de Fortaleza San Felipe et du quai de croisière.",
    },
  },
  "cuartel-bomberos-puerto-plata": {
    description: {
      es: "Cuartel de bomberos municipales de 1930 en el malecón — torres gemelas, fachada blanca y roja, y estación activa donde los visitantes suelen pasar a ver los camiones y saludar a los bomberos; parada habitual de tours a pie por la ciudad.",
      fr: "Caserne de pompiers municipaux de 1930 sur le malecón — tours jumelles, façade blanc et rouge, et station active où les visiteurs peuvent s'arrêter pour voir les camions et rencontrer les pompiers ; étape classique des visites à pied de la ville.",
    },
  },
  "fun-city": {
    description: {
      es: "El parque de go-karts más grande de República Dominicana en la Carretera 5 — Fun City Puerto Plata con Cyclone, Sprint 500, Grand Prix y autos chocadores, además de un parque infantil cerca de Playa Dorada.",
      fr: "Le plus grand parc de go-karts de République dominicaine sur la Highway 5 — Fun City Puerto Plata avec Cyclone, Sprint 500, Grand Prix et autos tamponneuses, plus une aire de jeux près de Playa Dorada.",
    },
  },
  "grecialandia": {
    description: {
      es: "Aldea temática greco-caribeña en Residencia Grecia, Sabana del Corozo, El Cupey — calles cicládicas blanco y azul, terrazas panorámicas, piscinas y paquetes de día con música, bebida de bienvenida y almuerzo opcional, a ~10 minutos del centro de Puerto Plata.",
      fr: "Village thématique gréco-caribéen à Residencia Grecia, Sabana del Corozo, El Cupey — rues cycladiques blanc et bleu, terrasses panoramiques, piscines et forfaits journée avec musique, boisson de bienvenue et déjeuner optionnel, à ~10 minutes du centre de Puerto Plata.",
    },
  },
  "waterworks-sosua": {
    description: {
      es: "Water park familiar dentro de Casa Linda Villas (Fase 7–9) en Carretera El Choco — aqua park poco profundo, piscinas, bar de piscina y áreas infantiles. Abierto martes a domingo (cerrado lunes); reserva WhatsApp +1 849-865-7494 · @waterworks.sosua.",
      fr: "Water park familial dans Casa Linda Villas (Phase 7–9) sur Carretera El Choco — aire aquatique peu profonde, piscines, bar de piscine et zones enfants. Ouvert mardi–dimanche (fermé le lundi) ; réservez WhatsApp +1 849-865-7494 · @waterworks.sosua.",
    },
  },
  "drifter-cabarete": {
    description: {
      es: "Cocina mediterránea frente al mar con toques caribeños en la bahía de Cabarete — cócteles al atardecer, mesas barefoot en la terraza y sábados de cena a baile. Abierto todos los días; reserva en noches punta.",
      fr: "Gastronomie méditerranéenne océanfront avec touches caribéennes sur la baie de Cabarete — cocktails au coucher du soleil, tables pieds nus sur la terrasse et samedis dîner-danse. Ouvert tous les jours ; réservez les soirs de pointe.",
    },
  },
  "monkeyland-puerto-plata": {
    description: {
      es: "Santuario en la jungla de las colinas de Imbert — alimenta monos ardilla, pasea por senderos botánicos y visita una casa de campo tradicional en tours en camión safari con recogida en hotel.",
      fr: "Sanctuaire dans la jungle des collines d'Imbert — nourrissez des singes écureuils, promenez-vous sur des sentiers botaniques et visitez une maison de campagne traditionnelle en tours safari avec prise en charge à l'hôtel.",
    },
  },
  "coconut-cove": {
    description: {
      es: "Chukka Ocean Outpost cerca de Puerto Plata — parque de aventura junto al acantilado con tirolesa oceánica de 1.200 pies, rutas en ATV y buggy, playa privada y deportes acuáticos en Bajo Hondo.",
      fr: "Chukka Ocean Outpost près de Puerto Plata — parc d'aventure en bord de falaise avec tyrolienne océanique de 365 m, pistes ATV et buggy, plage privée et sports nautiques à Bajo Hondo.",
    },
  },
  "brugal-rum-center": {
    description: {
      es: "Destilería de ron en funcionamiento y centro de visitantes en la carretera de Maimón — tours guiados, bodegas de añejamiento y degustaciones de rones dominicanos premiados.",
      fr: "Distillerie de rhum en activité et centre d'accueil sur la route de Maimón — visites guidées, chais de vieillissement et dégustations de rhums dominicains primés.",
    },
  },
  "del-oro-chocolate-factory": {
    description: {
      es: "Fábrica de chocolate orgánico en funcionamiento en Barrio Las Yaguitas — tour guiado gratuito con degustaciones, video sobre el cacao y tienda de regalos en la Calle Principal.",
      fr: "Chocolaterie bio en activité à Barrio Las Yaguitas — visite guidée gratuite avec dégustations, court film sur le cacao et boutique cadeaux sur la Calle Principal.",
    },
  },
  "hacienda-cufa": {
    description: {
      es: "Finca de cacao orgánico en La Mariposa, Guananico — sendero sensorial de siete paradas, chocolate caliente tradicional, choco terapia, almuerzo dominicano y baño en el río.",
      fr: "Ferme de cacao bio à La Mariposa, Guananico — parcours sensoriel en sept étapes, chocolat chaud traditionnel, choco-thérapie, déjeuner dominicain et baignade dans la rivière.",
    },
  },
  "tabacalera-cremo": {
    description: {
      es: "Fábrica de puros en el centro, en la Calle San Felipe — recorre el piso de producción, conoce a los maestros torcedores cubanos, bebida de bienvenida y un puro Cremo de regalo en el tour gratuito.",
      fr: "Fabrique de cigares en centre-ville sur la Calle San Felipe — visitez l'atelier, rencontrez les maîtres rouleurs cubains, boisson de bienvenue et cigare Cremo offert sur la visite gratuite.",
    },
  },
  "vivonte-cigar-factory": {
    description: {
      es: "Fábrica de puros educativa a una cuadra del Parque Central — recorrido de semilla a cigarro, salas de fermentación y añejamiento, y demostración de enrollado en la Calle Separación.",
      fr: "Fabrique de cigares pédagogique à un pâté de maisons du Parque Central — parcours de la graine au cigare, salles de fermentation et de vieillissement, et démonstration de roulage sur la Calle Separación.",
    },
  },
  "outback-adventures": {
    description: {
      es: "Camiones safari descubiertos por pueblos rurales, plantaciones de café, escuelas locales y una playa escondida — un clásico de Puerto Plata desde 2004. Recogida en hotel en la costa norte.",
      fr: "Camions safari à ciel ouvert à travers villages ruraux, plantations de café, écoles locales et une plage cachée — un classique de Puerto Plata depuis 2004. Prise en charge à l'hôtel sur la côte nord.",
    },
  },
  "hms-valeria": {
    description: {
      es: "Restaurante de mariscos con temática de barco en el Hotel Casa Valeria — noches de paella los sábados y especiales dominicanos los domingos a pasos de la playa de Sosúa.",
      fr: "Restaurant de fruits de mer sur le thème d'un navire au Casa Valeria Hotel — soirées paella le samedi et spécialités dominicaines le dimanche à deux pas de la plage de Sosúa.",
    },
  },
  "rum-legacy-museum": {
    description: {
      es: "Museo inmersivo del patrimonio del ron en el centro histórico — recorrido con audioguía desde la caña de azúcar hasta degustaciones guiadas en la Calle Beller.",
      fr: "Musée immersif du patrimoine rhumier dans le centre historique — visite audio-guidée de la canne à sucre aux dégustations guidées sur la Calle Beller.",
    },
  },
  "la-confluencia-museum": {
    description: {
      es: "Galería etnográfica sobre el patrimonio taíno, africano y colonial — exposiciones bilingües y recorridos con QR en el centro histórico.",
      fr: "Galerie ethnographique retraçant l'héritage taïno, africain et colonial — expositions bilingues et visites guidées par QR dans le centre historique.",
    },
  },
  "gregorio-luperon-airport": {
    description: {
      es: "Aeropuerto internacional de Puerto Plata (POP / MDPP) en la carretera entre Puerto Plata y Sosúa — puerta de la costa norte para vuelos regulares y chárter, incluida la ruta estacional Wingo a Bogotá.",
      fr: "Aéroport international de Puerto Plata (POP / MDPP) sur la route entre Puerto Plata et Sosúa — porte d’entrée de la côte nord pour vols réguliers et charters, y compris la route saisonnière Wingo vers Bogotá.",
    },
  },
  "gregorio-luperon-museum": {
    description: {
      es: "Casa-museo victoriana en honor al héroe de la Restauración — salas de época, fotografías y mural en el patio de la Calle 12 de Julio.",
      fr: "Maison-musée victorienne dédiée au héros de la Restauration — pièces d'époque, photographies et fresque dans la cour de la Calle 12 de Julio.",
    },
  },
  "macorix-house-of-rum": {
    description: {
      es: "Tours y degustaciones en la bodega de ron — video histórico, barricas de añejamiento y muestras de ron Macorix en la Av. Francisco Alberto Caamaño.",
      fr: "Visites et dégustations à la cave à rhum — vidéo historique, fûts de vieillissement et échantillons de rhum Macorix sur l'Av. Francisco Alberto Caamaño.",
    },
  },
  "casa-de-la-cultura": {
    description: {
      es: "Casa cultural victoriana naranja en Separación y Duarte frente a Plaza Independencia (Parque Central) — espacio cultural del Estado con exposiciones rotativas, poesía, teatro y danza folclórica cuando hay programa.",
      fr: "Maison culturelle victorienne orange à Separación et Duarte face à Plaza Independencia (Parque Central) — espace culturel d’État avec expositions tournantes, poésie, théâtre et danse folklorique quand il y a un programme.",
    },
  },
  "handmade-the-brand": {
    description: {
      es: "Taller colorido en Calle Duarte 37 (esquina Calle de las Sombrillas) — cose tus alpargatas y la experiencia Piña Colada solo para adultos (cóctel en piña + degustación de ron). Reserva con anticipación.",
      fr: "Atelier coloré au Calle Duarte 37 (coin Calle de las Sombrillas) — cousez vos espadrilles et l'expérience Piña Colada réservée aux adultes (cocktail dans un ananas + dégustation de rhum). Réservez à l'avance.",
    },
  },
  "parque-jose-briceno": {
    description: {
      es: "Estadio de béisbol renovado con 6.000 asientos en la Av. Hermanas Mirabal — local de los Atléticos de Puerto Plata en la Liga Nacional de Béisbol de Verano.",
      fr: "Stade de baseball rénové de 6 000 places sur l'Av. Hermanas Mirabal — domicile des Atléticos de Puerto Plata en Liga Nacional de Béisbol de Verano.",
    },
  },
  "club-deportivo-fantastico": {
    description: {
      es: "Club deportivo techado en Calle 1ra (barrio Haití) — cancha de baloncesto local, sede de Al Sena Athletics y de la ASA Survival Series.",
      fr: "Club sportif couvert sur Calle 1ra (quartier Haití) — terrain de basket local, domicile d'Al Sena Athletics et de l'ASA Survival Series.",
    },
  },
  "disco-club-brugal": {
    description: {
      es: "Latin Disco Club en Av. Manolo Tavarez Justo (frente a los depósitos de Brugal) — noches de club, shows de gogo y conciertos con boleto para artistas dominicanos.",
      fr: "Latin Disco Club sur Av. Manolo Tavarez Justo (face aux dépôts Brugal) — soirées club, shows gogo et concerts billetés pour artistes dominicains.",
    },
  },
  "twenty-disco-lounge": {
    description: {
      es: "Disco y lounge dentro de Playa Dorada Mall — viernes, sets de DJ con free cover, energía de lounge neón y barra iluminada para nightlife del mall.",
      fr: "Disco et lounge dans Playa Dorada Mall — vendredis, sets DJ free cover, énergie lounge néon et bar à bouteilles éclairé pour la nightlife du mall.",
    },
  },
  "paella-pop-el-pueblito": {
    description: {
      es: "Paella española frente al mar de Laia y Nico en Playa El Pueblito — paelleras a pedido bajo la pérgola del patio de arena, con el letrero Paellas POP en la casa blanca.",
      fr: "Paella espagnole en bord de mer par Laia et Nico à Playa El Pueblito — poêles à la commande sous la pergola du patio de sable, avec l'enseigne Paellas POP sur la maison blanche.",
    },
  },
  "playa-dorada-golf": {
    description: {
      es: "Campo de campeonato de 18 hoyos de Robert Trent Jones Sr. en el complejo Playa Dorada — sede del Puerto Plata Golf Classic y eventos de turismo deportivo de Ashonorte.",
      fr: "Parcours de championnat 18 trous de Robert Trent Jones Sr. dans le complexe Playa Dorada — siège du Puerto Plata Golf Classic et des événements de tourisme sportif d'Ashonorte.",
    },
  },
  "playa-encuentro": {
    description: {
      es: "La playa de surf más importante de la costa norte entre Cabarete y Sosúa — olas de arrecife para todos los niveles y sede oficial de surf de los Juegos CAC 2026.",
      fr: "Plage de surf phare de la côte nord entre Cabarete et Sosúa — vagues de récif pour tous niveaux et siège officiel du surf des Jeux CAC 2026.",
    },
  },
  "coconuts-playa-encuentro": {
    name: {
      es: "Coconuts",
      fr: "Coconuts",
    },
    description: {
      es: "Restaurante y patio frente al mar en Playa Encuentro (corredor Hideaway Beach) — cocina italo-caribeña de día; heats MSR y fiestas al atardecer cuando el calendario lo anuncia en Coconuts.",
      fr: "Restaurant et patio face à l’océan à Playa Encuentro (couloir Hideaway Beach) — cuisine italo-caribéenne le jour ; heats MSR et fêtes au coucher du soleil quand le calendrier affiche Coconuts.",
    },
  },
  "playa-los-charamicos": {
    description: {
      es: "Playa local de Sosúa al oeste de El Batey — sede del Puerto Plata Beach Soccer y jornadas deportivas familiares frente al mar.",
      fr: "Plage locale de Sosúa à l'ouest d'El Batey — siège du Puerto Plata Beach Soccer et journées sportives familiales en bord de mer.",
    },
  },
  "playa-dorada": {
    description: {
      es: "Corredor de playa resort al este del centro de Puerto Plata — deportes en la arena, franja hotelera y sede de playa del Puerto Plata Beach Soccer Cup.",
      fr: "Corridor de plage resort à l’est du centre de Puerto Plata — sports sur le sable, bande hôtelière et plage hôte du Puerto Plata Beach Soccer Cup.",
    },
  },
  "victrola-037": {
    description: {
      es: "Café-arte y restaurante en el Malecón de Puerto Plata — murales, cocina criolla, cócteles y punto de encuentro para experiencias frente al mar en Av. Gregorio Luperón esq. Padre Castellanos.",
      fr: "Café d'art et restaurant sur le Malecón de Puerto Plata — murals, cuisine créole, cocktails et point de rendez-vous pour des expériences en bord de mer à l'Av. Gregorio Luperón esq. Padre Castellanos.",
    },
  },
  "kite-street-pop": {
    description: {
      es: "Calle de las Chichiguas / Kite Street en Calle Sánchez, centro Puerto Plata — corredor peatonal con cometas, puestos, clases de baile gratis y noches de calle cerca de Victrola 037. No es Calle de las Sombrillas. Instagram @kitestreetpop.",
      fr: "Calle de las Chichiguas / Kite Street sur Calle Sánchez, centre Puerto Plata — corridor piéton avec cerfs-volants, stands, cours de danse gratuits et soirées de rue près de Victrola 037. Ce n’est pas Calle de las Sombrillas. Instagram @kitestreetpop.",
    },
  },
  "cigar-town-pop": {
    description: {
      es: "Lounge de cigarros en Av. Luis Ginebra No. 56 — puros premium, whisky, abierto lun–dom; Ron & Humos lun/mié, La Peña los jueves con Brugal, Cigar Town Sessions en vivo y Karaoke Saturday / Ladies Night en el centro de Puerto Plata.",
      fr: "Lounge à cigares sur l'Av. Luis Ginebra n° 56 — puros premium, whisky, ouvert lun–dim ; Ron & Humos lun/mer, La Peña le jeudi avec Brugal, Cigar Town Sessions live et Karaoke Saturday / Ladies Night au centre de Puerto Plata.",
    },
  },
  "gran-ventana-beach-resort": {
    description: {
      es: "Resort todo incluido frente al mar en Playa Dorada — piscinas, restaurantes, salones y day pass reservable. VH Hotels.",
      fr: "Resort tout compris en bord de mer à Playa Dorada — piscines, restaurants, salles et day pass réservable. VH Hotels.",
    },
  },
  "ocean-one-cabarete": {
    description: {
      es: "Complejo de condos frente al mar en el corazón de la bahía de Cabarete — piscinas privadas, plaza y acceso directo a la playa para encuentros y sesiones al atardecer.",
      fr: "Complexe de condos en bord de mer au cœur de la baie de Cabarete — piscines privées, plaza et accès direct à la plage pour rencontres et sessions au coucher du soleil.",
    },
  },
  "vip-beach-lifestyles-resort": {
    description: {
      es: "Resort de playa en Cofresí (zona Lifestyle Holidays) — piscinas, entretenimiento y fiestas de varios días para visitantes y miembros del club.",
      fr: "Resort de plage à Cofresí (zone Lifestyle Holidays) — piscines, divertissement et fêtes de plusieurs jours pour visiteurs et membres du club.",
    },
  },
  "gym-sov-sosua-ocean-village": {
    description: {
      es: "Gimnasio de dos pisos con vista al mar en Sosúa Ocean Village — cardio, máquinas, sala de boxeo y clases grupales (Zumba, fuerza) sin necesidad de membresía completa.",
      fr: "Salle de sport sur deux niveaux avec vue mer à Sosúa Ocean Village — cardio, machines, salle de boxe et cours collectifs (Zumba, renforcement) sans abonnement complet.",
    },
  },
  "laguna-sov": {
    description: {
      es: "Parque acuático familiar dentro de Sosúa Ocean Village — juegos infantiles, toboganes, inflables y piscinas en la carretera Sosúa–Cabarete. Day pass; no es la laguna de El Choco ni Santa Fe.",
      fr: "Parc aquatique familial dans Sosúa Ocean Village — structures enfants, toboggans, inflatables et piscines sur la route Sosúa–Cabarete. Day pass ; ce n'est pas la lagune El Choco ni Santa Fe.",
    },
  },
  "santa-fe-sov": {
    description: {
      es: "Club recreativo frente al mar en Sosúa Ocean Village — fortaleza colonial, piscinas, cascadas y el restaurante-barco Santa Maria. Desde el 12 oct 2026 el day pass no es consumible (puedes traer comida y bebidas); no es Restaurant Maria.",
      fr: "Club océanfront dans Sosúa Ocean Village — forteresse coloniale, piscines, cascades et le restaurant-bateau Santa Maria. À partir du 12 oct. 2026 le day pass n’est plus consommable (nourriture et boissons personnelles autorisées) ; ce n’est pas Restaurant Maria.",
    },
  },
  "restaurant-maria-sov": {
    description: {
      es: "Restaurante gourmet frente al mar en Club House Maria, Ocean Village Deluxe — infinity pool y jacuzzis con vista al Atlántico. Day pass para las piscinas; no es Santa Maria dentro de Santa Fe.",
      fr: "Restaurant gourmet océanfront au Club House Maria, Ocean Village Deluxe — infinity pool et jacuzzis face à l'Atlantique. Day pass pour les piscines ; ce n'est pas Santa Maria dans Santa Fe.",
    },
  },
  "meclao-rooftop": {
    description: {
      es: "Rooftop en Av. Luis Ginebra — música en vivo, cócteles y vista de la ciudad. Cierra después de Año Nuevo: abierto solo hasta fin de 2026 (despedida del local). Cerrado los lunes; los fines de semana cierra más tarde. Reserva 829-374-7028 / Instagram @meclaorooftop.",
      fr: "Rooftop sur l'Av. Luis Ginebra — musique live, cocktails et vue ville. Ferme après le Nouvel An : ouvert seulement jusqu’à fin 2026 (adieu du lieu). Fermé le lundi ; week-ends plus tardifs. Réservez 829-374-7028 / Instagram @meclaorooftop.",
    },
  },
  "kviar-costa-dorada": {
    description: {
      es: "Casino y disco en el Hotel Be Live Marien, Costa Dorada — mesas, DJs y baile desde la tarde hasta las 4:00 AM.",
      fr: "Casino et disco à l'hôtel Be Live Marien, Costa Dorada — tables, DJ et piste de l'après-midi jusqu'à 4 h.",
    },
  },
  "iberostar-waves-costa-dorada": {
    description: {
      es: "Resort todo incluido en Costa Dorada, junto a Kviar / Be Live Marien — tres piscinas, playa premiada y day pass reservable. Hotel cerrado del 30 ago al 26 oct 2026 por reforma.",
      fr: "Resort tout compris à Costa Dorada, à côté de Kviar / Be Live Marien — trois piscines, plage primée et day pass réservable. Hôtel fermé du 30 août au 26 oct. 2026 pour rénovation.",
    },
  },
  "cofresi-palm-beach-spa": {
    description: {
      es: "Todo incluido de Lifestyle Holidays en Playa Cofresí — piscinas, playa y day pass de día reservable. ICE y el Colosseum quedan detrás de la pulsera de huésped.",
      fr: "Tout compris Lifestyle Holidays sur Playa Cofresí — piscines, plage et day pass de jour réservable. ICE et le Colosseum restent derrière le bracelet d'hôte.",
    },
  },
  "playa-cofresi": {
    description: {
      es: "Playa pública al oeste de Puerto Plata — paseos al atardecer, snacks en la arena y orilla junto a la marina de Ocean World.",
      fr: "Plage publique à l'ouest de Puerto Plata — promenades au sunset, snacks sur le sable et rivage le long de la marina Ocean World.",
    },
  },
  "don-limon-cofresi": {
    description: {
      es: "Restaurante cubano de familia en Playa Cofresí — sándwiches, pescado a la parrilla, paella y cócteles con vista a la playa. Abierto todos los días 11:00 AM–1:00 AM; la gente destaca el servicio tanto como los platos.",
      fr: "Restaurant cubain familial sur Playa Cofresí — sandwiches, poisson grillé, paella et cocktails avec vue plage. Ouvert tous les jours 11 h–1 h ; les avis parlent du service autant que des assiettes.",
    },
  },
  "los-tres-cocos-cofresi": {
    description: {
      es: "Cena íntima caribeña–europea en La Roka, Cofresí — mesas en jardín del chef Micky, mariscos y carnes; reserva recomendada. Abierto mié–lun 5:00–11:00 PM; cerrado los martes.",
      fr: "Dîner intimiste caribéo-européen à La Roka, Cofresí — tables jardin du chef Micky, fruits de mer et viandes ; réservation conseillée. Ouvert mer–lun 17 h–23 h ; fermé le mardi.",
    },
  },
  "crazy-lobster-maimon": {
    description: {
      es: "Parrilla de mariscos en caseta en Playa Los Cocos, Maimón — langosta a la parrilla, platos dominicanos y mesas en patio o arena a pocos pasos del Senator Puerto Plata, Playabachata y Amber Cove.",
      fr: "Grill fruits de mer en paillote sur Playa Los Cocos à Maimón — langouste grillée, plats dominicains et tables patio ou sable à quelques pas du Senator Puerto Plata, Playabachata et Amber Cove.",
    },
  },
  "estadio-leonel-placido": {
    description: {
      es: "Casa del Atlántico FC en el polideportivo de Puerto Plata — estadio de 2.000 asientos de la Liga Dominicana de Fútbol en Calle Hugo Kunhardt, a pocas cuadras de Playa Acapulco.",
      fr: "Terrain de l'Atlántico FC au polideportivo de Puerto Plata — stade de 2 000 places de la Liga Dominicana de Fútbol, Calle Hugo Kunhardt, à quelques rues de Playa Acapulco.",
    },
  },
  "zona-acapella-club": {
    description: {
      es: "Discoteca del Malecón en Cuarto de Milla / Playa Acapulco — típico, merengue y noches de baile en la Av. Gregorio Luperón. Cerrado hasta nuevo aviso; confirma en @acapella.pop antes de ir.",
      fr: "Boîte du Malecón à Cuarto de Milla / Playa Acapulco — típico, merengue et nuits dansantes sur l'Av. Gregorio Luperón. Fermé jusqu’à nouvel ordre ; vérifiez @acapella.pop avant d’y aller.",
    },
  },
  "vinoteca-wine-house": {
    description: {
      es: "Vinoteca y lounge en Hotel Marien / Be Live Collection Marien, Costa Dorada — vinos por copa, bandas en vivo y un salón más tranquilo que el casino del hotel. Abierto ~6:00 PM–2:00 AM; cerrado los lunes.",
      fr: "Bar à vins et lounge à l'Hotel Marien / Be Live Collection Marien, Costa Dorada — vins au verre, groupes live et une salle plus calme que le casino de l'hôtel. Ouvert ~18 h–2 h ; fermé le lundi.",
    },
  },
  "pop-cinemas-playa-dorada": {
    description: {
      es: "Cine en Playa Dorada Mall — cartelera semanal en español, snacks y el único cine de la Costa Norte. Entrada RD$300; info 809-320-1400.",
      fr: "Cinéma au Playa Dorada Mall — programme hebdomadaire en espagnol, snacks et le seul cinéma de la Côte Nord. Entrée RD$300 ; info 809-320-1400.",
    },
  },
  "le-petit-francois": {
    description: {
      es: "Bar-restaurante de playa en El Pueblito / Playa Chaparral — platos franco-canadienses-dominicanos, karaoke los viernes con DJ Binbi y mesas en la arena. Abierto todos los días desde las 8:30 AM.",
      fr: "Bar-restaurant de plage à El Pueblito / Playa Chaparral — cuisine franco-canadienne-dominicaine, karaoké le vendredi avec DJ Binbi et tables sur le sable. Ouvert tous les jours dès 8 h 30.",
    },
  },
  "waterfront-playa-alicia": {
    description: {
      es: "Restaurante frente al mar en Playa Alicia, El Batey — más de 30 años de cenas al atardecer sobre la bahía, cocina caribeña-internacional y jazz en vivo los viernes. Diario 8:00 AM–10:00 PM.",
      fr: "Restaurant face à la mer à Playa Alicia, El Batey — plus de 30 ans de dîners au coucher du soleil sur la baie, cuisine caribéenne-internationale et jazz live le vendredi. Tous les jours 8 h–22 h.",
    },
  },
  "aguaji-sosua": {
    description: {
      es: "Alta cocina dominicana de la Chef Tita en The Ocean Club (Luxury Collection), Calle Bruno Philip No. 5 — menús degustación con vistas a la bahía. Cena vie–dom 6–10 PM; reserva esencial.",
      fr: "Alta cocina dominicaine de la Chef Tita au The Ocean Club (Luxury Collection), Calle Bruno Philip n° 5 — menus dégustation avec vue sur la baie. Dîner ven–dim 18 h–22 h ; réservation indispensable.",
    },
  },
  "baia-lounge-sosua": {
    description: {
      es: "Lounge-restaurante internacional todo el día en The Ocean Club Costa Norte — mariscos mediterráneos, sushi, pizza al horno y cócteles al atardecer en Calle Bruno Philip.",
      fr: "Lounge-restaurant international toute la journée au The Ocean Club Costa Norte — fruits de mer méditerranéens, sushi, pizza au feu de bois et cocktails au coucher du soleil sur Calle Bruno Philip.",
    },
  },
  "bliss-cabarete": {
    description: {
      es: "Cena italo-mediterránea en Callejón Máximo, La Ciénaga — pasta casera, pescado local y carnes Angus. Cena lun–sáb 6:00–10:30 PM; cerrado domingo.",
      fr: "Dîner italo-méditerranéen sur Callejón Máximo, La Ciénaga — pâtes maison, poisson local et steaks Angus. Dîner lun–sam 18 h–22 h 30 ; fermé le dimanche.",
    },
  },
  "casa-balcon-puerto-plata": {
    description: {
      es: "Cocina internacional en un balcón con vista a Plaza Independencia — cócteles y menús con vistas al gazebo en el centro de Puerto Plata.",
      fr: "Cuisine internationale sur un balcon avec vue sur Plaza Independencia — cocktails et menus face au kiosque du centre de Puerto Plata.",
    },
  },
  "casa-caribe-puerto-plata": {
    description: {
      es: "Cocina caribeña en Avenida Luis Ginebra #52 (junto a Iglesia Bíblica Sinaí) — entrada nocturna con el letrero amarillo Casa Caribe; platos sentados, cócteles y noches de música en vivo en el centro. ReservaYa / Instagram @casacaribepop.",
      fr: "Cuisine caribéenne sur Avenida Luis Ginebra n° 52 (à côté de Iglesia Bíblica Sinaí) — entrée de nuit avec l’enseigne jaune Casa Caribe ; repas assis, cocktails et soirées live en centre-ville. ReservaYa / Instagram @casacaribepop.",
    },
  },
  "project-paradise-cabarete": {
    description: {
      es: "Complejo de villa privada en Costa Azul (entre Sosúa y Cabarete) — jardines tropicales, piscina y Paradise Studio; acoge retiros y días de bienestar. Acceso por portón — confirma antes de ir. projectparadisedr.com · +1 849-880-2080.",
      fr: "Complexe villa privée à Costa Azul (entre Sosúa et Cabarete) — jardins tropicaux, piscine et Paradise Studio ; accueille retraites et journées wellness. Accès par portail — confirmez avant d’y aller. projectparadisedr.com · +1 849-880-2080.",
    },
  },
  "casita-azul-puerto-plata": {
    description: {
      es: "Fusión caribeña en una casa victoriana de 1879 en Calle Beller #40 frente a Plaza Independencia — mariscos, carnes y vistas al parque.",
      fr: "Fusion caribéenne dans une maison victorienne de 1879 au Calle Beller n° 40 face à Plaza Independencia — fruits de mer, viandes et vue sur le parc.",
    },
  },
  "la-isabela-colonial-puerto-plata": {
    description: {
      es: "Fusión caribeña en una casa victoriana del centro histórico — piano en vivo, mariscos y platos creativos de la isla.",
      fr: "Fusion caribéenne dans une maison victorienne du centre historique — piano live, fruits de mer et assiettes créatives de l’île.",
    },
  },
  "la-lola-malecon": {
    description: {
      es: "Beach club al aire libre en Avenida Gregorio Luperón (Malecón) — cocina caribeña-mediterránea con vista al Atlántico de desayuno a noche.",
      fr: "Beach club en plein air sur Avenida Gregorio Luperón (Malecón) — cuisine caribéenne-méditerranéenne avec vue sur l’Atlantique du petit-déjeuner au soir.",
    },
  },
  "latinwok-puerto-plata": {
    description: {
      es: "Cocina latino-asiática frente al mar en Cabarete Bay — wok, sushi, ceviche y mesas en la arena bajo faroles.",
      fr: "Cuisine latino-asiatique en front de mer sur Cabarete Bay — wok, sushi, ceviche et tables sur le sable sous lanternes.",
    },
  },
  "latinwok-plaza-uno": {
    description: {
      es: "Cocina latino-asiática en Plaza 1, Av. Luis Ginebra — wok, sushi, ramen y teppanyaki en el centro de Puerto Plata. Lun 5:00–11:00 PM; mar/jue–dom 12:00–11:00 PM; cerrado miércoles.",
      fr: "Cuisine latino-asiatique à Plaza 1, Av. Luis Ginebra — wok, sushi, ramen et teppanyaki au centre de Puerto Plata. Lun 17 h–23 h ; mar/jeu–dim 12 h–23 h ; fermé mercredi.",
    },
  },
  "mauros-puerto-plata": {
    description: {
      es: "Cocina de inspiración italiana en Plaza Juan Brugal / Av. Circunvalación Sur (Carretera Luperón Km 1, local 7) — pizza, pasta y cenas en el anillo sur de la ciudad, no hacia Playa Dorada.",
      fr: "Cuisine d’inspiration italienne à Plaza Juan Brugal / Av. Circunvalación Sur (Carretera Luperón Km 1, local 7) — pizza, pâtes et dîners sur la ceinture sud de la ville, pas vers Playa Dorada.",
    },
  },
  "mi-bodegon-cabarete": {
    description: {
      es: "Bodegón argentino en Plaza Ocean Dream (Carretera Principal de Cabarete) — parrilla, empanadas, milanesas y vinos argentinos. Lun–sáb 11:30 AM–11:00 PM; cerrado domingo.",
      fr: "Bodegón argentin à Plaza Ocean Dream (Carretera Principal de Cabarete) — grillades, empanadas, milanesas et vins argentins. Lun–sam 11 h 30–23 h ; fermé le dimanche.",
    },
  },
  "desarrollo-fitness-cabarete": {
    description: {
      es: "Comunidad fitness de Cabarete y organizador del Cabarete Run Festival — entrenamientos e inscripciones por Instagram y WhatsApp. Confirma el punto de salida con los organizadores antes de la mañana de carrera.",
      fr: "Communauté fitness de Cabarete et organisateur du Cabarete Run Festival — entraînements et inscriptions via Instagram et WhatsApp. Confirmez le point de départ avec les orga avant le matin de course.",
    },
  },
  "cabarete-boxing-club": {
    description: {
      es: "Gimnasio de boxeo y punto de encuentro en Cabarete — clases para niños, sparring abierto los viernes con DJ en vivo, y comida tailandesa del menú Khong Kwan en las noches de cine. Confirma horario y cover por Instagram @cabareteboxingclub.",
      fr: "Salle de boxe et lieu de rencontre à Cabarete — cours kids, open sparring le vendredi avec DJ live, et cuisine thaï du menu Khong Kwan les soirs cinéma. Confirmez horaires et cover via Instagram @cabareteboxingclub.",
    },
  },
  "tasty-food-park-puerto-plata": {
    description: {
      es: "Food court al aire libre en Av. 27 de Febrero — puestos varios, tragos y karaoke los miércoles con DJ Koky desde las 6:00 PM. Abre diario 4:00 PM–12:00 AM.",
      fr: "Food court en plein air sur Av. 27 de Febrero — stands variés, boissons et karaoké le mercredi avec DJ Koky dès 18 h. Ouvert tous les jours 16 h–minuit.",
    },
  },
  "rancho-catalina-puerto-plata": {
    description: {
      es: "Rancho gastronómico en El Cupey — parrilla, productos locales, vistas a la montaña y ambiente familiar al aire libre. Reserva recomendada los domingos.",
      fr: "Ranch gastronomique à El Cupey — grillades, produits locaux, vue montagne et ambiance familiale en plein air. Réservation conseillée le dimanche.",
    },
  },
  "ristorante-passatore-playa-dorada": {
    description: {
      es: "Italiano con patio en Playa Dorada Plaza — pasta artesanal, pizza al horno, mariscos y comedor bajo pérgola en el complejo.",
      fr: "Italien avec patio à Playa Dorada Plaza — pâtes artisanales, pizza au feu de bois, fruits de mer et salle sous pergola dans le complexe.",
    },
  },
  "sambalu-puerto-plata": {
    description: {
      es: "Restaurante caribeño en José del Carmen Ariza #35 (esq. Duarte) — dos niveles con terraza hacia la catedral en el centro histórico.",
      fr: "Restaurant caribéen au José del Carmen Ariza n° 35 (angle Duarte) — deux niveaux avec terrasse vue cathédrale dans le centre historique.",
    },
  },
  "front-loop-cabarete": {
    description: {
      es: "Restaurante y bar frente a la playa en Playa Cabarete (Le Reef Condos) — platos caribeños/internacionales, cócteles y música en vivo los sábados desde las 6 PM. Diario ~8:00 AM–11:00 PM. Reservas +1 849-591-1497 · Instagram @frontloopcab · frontloopcabarete.com.",
      fr: "Restaurant-bar en front de mer sur Playa Cabarete (Le Reef Condos) — cuisine caribéenne/internationale, cocktails et musique live le samedi dès 18 h. Tous les jours ~8 h–23 h. Réservations +1 849-591-1497 · Instagram @frontloopcab · frontloopcabarete.com.",
    },
  },
  "skina-puerto-plata": {
    description: {
      es: "Cocina dominicana y caribeña en Separación esq. 12 de Julio — patio rústico en el centro histórico, conocido por el sancocho.",
      fr: "Cuisine dominicaine et caribéenne à Separación / 12 de Julio — patio rustique du centre historique, réputé pour le sancocho.",
    },
  },
  "sun-club-costa-norte-sosua": {
    description: {
      es: "Beach club Veuve Clicquot en The Ocean Club Costa Norte — loungers a rayas amarillas, cabañas y mariscos a la parrilla en la terraza de la piscina. Calle Bruno Philip.",
      fr: "Beach club Veuve Clicquot au The Ocean Club Costa Norte — transats rayés jaunes, cabanas et fruits de mer au charbon sur le deck de la piscine. Calle Bruno Philip.",
    },
  },
  "finca-papirucho": {
    description: {
      es: "El tramo más accesible del Río Soñador tierra adentro desde Sosúa — charcos (El Palo, La Cortina) más baños, restaurante y lockers en la finca. Entre semana hay menos gente. GPS a Finca Papirucho; el último tramo es de tierra con parches de cemento.",
      fr: "Le tronçon le plus accessible du Río Soñador à l'intérieur des terres depuis Sosúa — bassins (El Palo, La Cortina) plus toilettes, restaurant et consigne à la finca. Moins de monde en semaine. GPS vers Finca Papirucho ; dernier tronçon en terre avec des plaques de ciment.",
    },
  },
  "sunset-grill-velero": {
    description: {
      es: "Restaurante frente al mar en Velero Beach Resort, Calle La Punta — abierto al público, cocina internacional/isleña, cenas al atardecer en la bahía de Cabarete y Sushi Nights mié y jue desde las 3:00 PM. Diario ~8:00 AM–10:00 PM.",
      fr: "Restaurant en bord de mer au Velero Beach Resort, Calle La Punta — ouvert au public, cuisine internationale/insulaire, dîners sunset sur la baie de Cabarete et Sushi Nights mer. et jeu. dès 15 h. Tous les jours ~8 h–22 h.",
    },
  },
  "charco-los-militares": {
    description: {
      es: "Pozas en cascada ocultas en las colinas de Tubagua — caminata guiada (~45–60 min) o acceso en 4×4 por fincas hasta charcos turquesa. Reserva por Tubagua Eco Lodge; no es walk-up casual.",
      fr: "Bassins en cascade cachés dans les collines de Tubagua — randonnée guidée (~45–60 min) ou approche en 4×4 à travers les fermes jusqu'aux charcos turquoise. Réservez via Tubagua Eco Lodge ; pas un walk-up casual.",
    },
  },
  "la-rejoya": {
    description: {
      es: "Trek salvaje por el cañón del río Camú cerca de Juan de Nina — cruces de río con barro, pozas en el bosque y una poza profunda bajo la cascada (~1–1.5 h ida). Guía muy recomendada; grupos pequeños vía Tubagua Eco Lodge.",
      fr: "Trek sauvage dans le canyon du río Camú près de Juan de Nina — traversées boueuses, bassins forestiers et bassin profond sous la cascade (~1–1,5 h aller). Guide fortement recommandé ; petits groupes via Tubagua Eco Lodge.",
    },
  },
  "rio-martinico": {
    description: {
      es: "Día de río poco conocido en Sosúa, Madre Vieja (locales también dicen Río Azul) — acceso cerca de la carretera hacia el corredor Yásica, balnearios tranquilos y vibe local. Pregunta a vecinos por el tramo actual; llévate la basura.",
      fr: "Journée rivière peu connue à Sosúa, Madre Vieja (les locaux disent aussi Río Azul) — accès près de la route vers le corridor Yásica, baignades sereines et ambiance locale. Demandez aux habitants le tronçon actuel ; emportez vos déchets.",
    },
  },
  "love-does-sosua": {
    name: {
      es: "Love Does Centro Para Mujeres",
      fr: "Love Does Centro Para Mujeres",
    },
    description: {
      es: "Centro de recursos para mujeres en Pedro Clisante (frente a Playero) — inglés gratis, cursos INFOTEP, psicología, operativos médicos y café de formación. También Loco Amor. Mar–sáb 10 AM–6 PM.",
      fr: "Centre de ressources pour femmes sur Pedro Clisante (en face de Playero) — anglais gratuit, cours INFOTEP, psychologie, journées médicales et café de formation. Aussi Loco Amor. Mar–sam. 10 h–18 h.",
    },
  },
  "flip-flop-sports-bar-sosua": {
    description: {
      es: "Sports bar en la entrada de Playa Sosúa (The Yellow Steps) — 5 pantallas para deportes en vivo, alitas famosas, happy hour todo el lunes, 2–5 PM mar–vie, 1–3:30 PM sáb–dom, Wing Wednesday y NFL jueves/domingo. Diario 8:00 AM–10:00 PM.",
      fr: "Sports bar à l'entrée de Playa Sosúa (The Yellow Steps) — 5 écrans pour le sport en direct, ailes célèbres, happy hour tout le lundi, 14 h–17 h mar–ven, 13 h–15 h 30 sam–dim, Wing Wednesday et NFL jeudi/dimanche. Tous les jours 8 h–22 h.",
    },
  },
  "zen-fitness-cabarete": {
    description: {
      es: "Camp de fitness y wellness frente al mar en Zen Cabarete en Kite Beach (antes eXtreme) — gym tiki barefoot, loft de yoga con vista al océano, comida de la granja a la mesa, y campamentos de pérdida de peso y fitness todo el año.",
      fr: "Camp fitness et wellness en bord de mer à Zen Cabarete sur Kite Beach (ex-eXtreme) — gym tiki pieds nus, loft yoga vue océan, repas de la ferme à la table, et camps perte de poids / fitness toute l'année.",
    },
  },
  "lokuras-pop": {
    description: {
      es: "Café-bar del centro en Calle Profesor Juan Bosch #11, cerca de la Junta Central Electoral y Calle 30 de Marzo — karaoke los viernes, salsa en vivo, picadera, cócteles y ambiente downtown. Instagram @lokuraspop.",
      fr: "Café-bar du centre sur Calle Profesor Juan Bosch n° 11, près de la Junta Central Electoral et Calle 30 de Marzo — karaoké le vendredi, salsa live, picadera, cocktails et hang downtown. Instagram @lokuraspop.",
    },
  },
  "nova-salud-bienestar": {
    description: {
      es: "Centro de salud y bienestar en Calle Margarita Mears #6 en el centro de Puerto Plata — charlas de psicología, talleres y programas de bienestar. Horario en puerta lun–vie 8:00 AM–5:00 PM. Instagram @novapuertoplata.",
      fr: "Centre santé et bien-être au 6 Calle Margarita Mears, centre de Puerto Plata — conférences de psychologie, ateliers et programmes wellness. Horaires sur la porte lun–ven 8 h–17 h. Instagram @novapuertoplata.",
    },
  },
  "camara-comercio-puerto-plata": {
    description: {
      es: "Cámara de Comercio y Producción de Puerto Plata en Calle Beller No. 17 — el Salón de Eventos Fernando Cueto acoge paneles empresariales, talleres y foros de socios. Instagram @camarapuertoplata.",
      fr: "Chambre de commerce et de production de Puerto Plata, Calle Beller n° 17 — le Salón de Eventos Fernando Cueto accueille panels business, ateliers et forums membres. Instagram @camarapuertoplata.",
    },
  },
  "ambar-lounge-pop": {
    description: {
      es: "Lounge bar en el segundo nivel de Av. Luis Ginebra #45 (Pregame Roof es la terraza del tercer nivel) — cócteles, noches con invitación y energía tarde en el centro. Abierto lun/mié–dom desde las 5:00 PM (cerrado mar). Reservas (809) 781-8677 · Instagram @ambarloungepop.",
      fr: "Lounge bar au deuxième niveau du 45 Av. Luis Ginebra (Pregame Roof est la terrasse du troisième niveau) — cocktails, soirées sur invitation et énergie tardive downtown. Ouvert lun/mer–dim dès 17 h (fermé mar). Réservations (809) 781-8677 · Instagram @ambarloungepop.",
    },
  },
  "pregame-roof-puerto-plata": {
    name: {
      es: "Pregame Roof",
      fr: "Pregame Roof",
    },
    description: {
      es: "Bar y lounge en la azotea del tercer nivel, encima de Ámbar Lounge, Av. Luis Ginebra #45 — cócteles, comida, música y noches tarde en el centro. Llama o escribe por WhatsApp al (809) 781-8677 para confirmar puertas y RSVP. Instagram @pregameroof.",
      fr: "Bar et lounge sur le toit du troisième niveau, au-dessus d’Ámbar Lounge, Av. Luis Ginebra #45 — cocktails, cuisine, musique et nuits tardives downtown. Appelez ou WhatsApp au (809) 781-8677 pour confirmer l’ouverture et le RSVP. Instagram @pregameroof.",
    },
  },
  "nueve-puerto-plata": {
    name: {
      es: "Nueve Restaurante & Bar",
      fr: "Nueve Restaurante & Bar",
    },
    description: {
      es: "Restaurante-bar en Av. Luis Ginebra #45, Puerto Plata — Game Night los miércoles desde las 6:00 PM, karaoke de Despecho los jueves, bingo musical los viernes, Sábados Bailables y fiestas temáticas con cartel. Confirma puertas en Instagram @nueve_rd.",
      fr: "Restaurant-bar au 45 Av. Luis Ginebra, Puerto Plata — Game Night mercredi dès 18 h, karaoké Despecho le jeudi, bingo musical le vendredi, Sábados Bailables et soirées à thème à l’affiche. Confirmez les portes sur Instagram @nueve_rd.",
    },
  },
  "grand-prix-puerto-plata": {
    name: {
      es: "Grand Prix Smart Shop",
      fr: "Grand Prix Smart Shop",
    },
    description: {
      es: "Bar-restaurante y música en vivo en La Javilla (Edificio Grand Prix, junto a Bomba) — sets gratis, sábados bailables y patio casual en Av. Manolo Tavares Justo. Instagram @grandprixrd.",
      fr: "Bar-restaurant et musique live à La Javilla (Edificio Grand Prix, à côté de Bomba) — sets gratuits, samedis dansants et patio casual sur Av. Manolo Tavares Justo. Instagram @grandprixrd.",
    },
  },
  "el-mirador-de-finely": {
    description: {
      es: "Restaurante y balcón en Urbanización Cerro Mar (Calle Esmeralda 53) — nueva cocina profesional, vistas al atardecer sobre el pueblo y el agua, y noches de música en vivo con cartel. Instagram @finelysaludable.",
      fr: "Restaurant et balcon à Urbanización Cerro Mar (Calle Esmeralda 53) — nouvelle cuisine professionnelle, vues sunset sur la ville et l’eau, et soirées live à l’affiche. Instagram @finelysaludable.",
    },
  },
  "luna-lounge-lcb": {
    description: {
      es: "Lounge y disco bar en Av. Luis Ginebra #42 cerca del Restaurante Odisea — noches en vivo y fiestas en el centro de Puerto Plata. Instagram @lunaloungelcb.",
      fr: "Lounge et disco bar sur Av. Luis Ginebra n° 42 près du Restaurante Odisea — soirées live et fêtes dans le centre de Puerto Plata. Instagram @lunaloungelcb.",
    },
  },
  "ivan-garcia-teatro-escuela": {
    description: {
      es: "Teatro-escuela victoriano en Calle Profesor Juan Bosch #72 en el centro histórico — clases de actuación para niños y jóvenes, obras y programación cultural. Sede en Puerto Plata de FENATE 2026 (22 oct–1 nov). Noches con cartel: Tierra de Paso (15 oct), Eulogio Badia (24 oct, adultos) y Café Ópera Código Clown (31 oct, +16). Instagram @teatroivangarcia · teatroivangarcia.blogspot.com.",
      fr: "Teatro-escuela victorien au 72 Calle Profesor Juan Bosch, centre historique — cours de théâtre pour enfants et jeunes, pièces et programmation culturelle. Salle hôte FENATE 2026 à Puerto Plata (22 oct–1 nov). Soirées à l’affiche : Tierra de Paso (15 oct), Eulogio Badia (24 oct, adultes) et Café Ópera Código Clown (31 oct, 16+). Instagram @teatroivangarcia · teatroivangarcia.blogspot.com.",
    },
  },
  "casa-tuva-cabarete": {
    name: {
      es: "Casa Tuvá Cabarete",
      fr: "Casa Tuvá Cabarete",
    },
    description: {
      es: "Restaurante de influencia italiana en Calle Principal, Punta Goleta, Cabarete (también Restaurant Tuvá / Casa Tuva) — cena, terraza y noches de música en vivo frente al agua. Reserva +1 849-925-8818 · Instagram @casatuvaplayadorada · tuvacabarete.com. Clava esta ubicación de Calle Principal en Cabarete, no Playa Dorada Mall ni Aura Beach Club.",
      fr: "Restaurant d’influence italienne sur Calle Principal, Punta Goleta, Cabarete (aussi Restaurant Tuvá / Casa Tuva) — dîner, terrasse et soirées live face à l’eau. Réservez +1 849-925-8818 · Instagram @casatuvaplayadorada · tuvacabarete.com. Épinglez cette adresse Calle Principal à Cabarete, pas Playa Dorada Mall ni Aura Beach Club.",
    },
  },
  "cedaky-mall": {
    name: {
      es: "Cedāky Mall",
      fr: "Cedāky Mall",
    },
    description: {
      es: "Centro comercial moderno en Av. Manolo Tavárez Justo (Barrio Las Yaguitas) — tiendas, programación familiar y stands comunitarios en la entrada principal y el primer nivel. Instagram @cedakymall.",
      fr: "Centre commercial moderne sur Av. Manolo Tavárez Justo (Barrio Las Yaguitas) — boutiques, programmation familiale et stands communautaires à l’entrée principale et au premier niveau. Instagram @cedakymall.",
    },
  },
  "malecon-empanadas": {
    name: {
      es: "Malecón Empanadas",
      fr: "Malecón Empanadas",
    },
    description: {
      es: "Patio de empanadas en la franja del Malecón de Puerto Plata — masas fritas crujientes incluida la Empanada de los Tres Golpes (mangú, salami, huevo, queso), mesas al aire libre bajo el toldo Empanadas y delivery por Komida App. Instagram @maleconempanadas. Clava la parada del malecón, no Empanadas Monumental en Separación.",
      fr: "Patio d’empanadas sur la bande du Malecón de Puerto Plata — fritures croustillantes dont l’Empanada de los Tres Golpes (mangú, salami, œuf, fromage), tables en plein air sous l’auvent Empanadas et livraison Komida App. Instagram @maleconempanadas. Épinglez l’arrêt boardwalk, pas Empanadas Monumental sur Separación.",
    },
  },
  "aqualia-kids": {
    description: {
      es: "Playground indoor y venue de fiestas infantiles en Urbanización La Estancia (C. Paseo de las Palomas) — paquetes de cumpleaños, sesiones de juego y raves familiares con The Host. Confirma horarios y reserva en Instagram @aqualiakids.",
      fr: "Aire de jeux indoor et lieu de fêtes enfants à Urbanización La Estancia (C. Paseo de las Palomas) — forfaits anniversaire, sessions de jeu et raves famille avec The Host. Confirmez horaires et réservation sur Instagram @aqualiakids.",
    },
  },
  "spotland-puerto-plata": {
    description: {
      es: "Parque de diversión, comida y fotos en Av. Luis Ginebra — brinca-brincas, juegos familiares, street food, pizza artesanal, espacios para fotos y nuevo Laser Tag. Abierto mié–dom 2:00 PM–10:00 PM; cerrado lun–mar. Acceso niños típico RD$200; adultos gratis. Instagram @spotlandrd.",
      fr: "Parc fun, food et photos sur Av. Luis Ginebra — gonflables, jeux famille, street food, pizza artisanale, spots photo et nouveau Laser Tag. Ouvert mer–dim 14 h–22 h ; fermé lun–mar. Accès enfants typique RD$200 ; adultes gratuits. Instagram @spotlandrd.",
    },
  },
  "classic-cars-dominicana": {
    description: {
      es: "Tours privados en autos clásicos por Puerto Plata — convertibles restaurados, paradas para fotos y pickup hotel/crucero con reserva. Instagram @classiccarsrd · (809) 769-8732.",
      fr: "Tours privés en voitures classiques à Puerto Plata — convertibles restaurées, stops photo et pickup hôtel/croisière sur réservation. Instagram @classiccarsrd · (809) 769-8732.",
    },
  },
  "trolley-city-tours": {
    description: {
      es: "Trolley party mural para Puerto Plata y Sosúa — las salidas públicas de noche son trolley parties temáticos de fin de semana (priorizan los sábados); charters privados aparte. Instagram @trolleycitytours · (809) 769-8732.",
      fr: "Trolley party mural pour Puerto Plata et Sosúa — les sorties publiques du soir sont des trolley parties thématiques du week-end (priorité samedi) ; charters privés à part. Instagram @trolleycitytours · (809) 769-8732.",
    },
  },
  "hotel-villa-taina": {
    description: {
      es: "Hotel boutique frente al mar en el centro de la bahía de Cabarete — habitaciones con vista al océano, cena en Serenade sobre la arena, Water Club y noches de comedia con cartel. Calle Principal 1. Instagram @hotelvillataina · +1 809-571-0722.",
      fr: "Hôtel boutique en bord de mer au centre de la baie de Cabarete — chambres vue océan, dîner Serenade sur le sable, Water Club et soirées comedy à l’affiche. Calle Principal 1. Instagram @hotelvillataina · +1 809-571-0722.",
    },
  },
  "terramar-pickleball-club": {
    description: {
      es: "Club comunitario de pickleball entre Cabarete y Sosúa — juego abierto, ligas y torneos con premios. Inscripción en svterramar.pickleplanner.com · WhatsApp +1 809-223-3974.",
      fr: "Club communautaire de pickleball entre Cabarete et Sosúa — jeu libre, ligues et tournois avec prix. Inscription sur svterramar.pickleplanner.com · WhatsApp +1 809-223-3974.",
    },
  },
  "the-hideout-puerto-plata": {
    name: {
      es: "The Hideout",
      fr: "The Hideout",
    },
    description: {
      es: "Lounge en el segundo nivel de Av. Luis Ginebra #56 (mismo edificio que Cigar Town Pop, arriba) — sofá y neón en la terraza, Miércoles de Rock en Español y pop-ups como El Cuervo Street Food. No es el lounge de cigarros de abajo.",
      fr: "Lounge au deuxième étage, Av. Luis Ginebra n° 56 (même immeuble que Cigar Town Pop, à l’étage) — canapé et néon en terrasse, Miércoles de Rock en Español et pop-ups comme El Cuervo Street Food. Pas le lounge à cigares du rez-de-chaussée.",
    },
  },
  "villa-cocomar": {
    name: {
      es: "Villa Cocomar",
      fr: "Villa Cocomar",
    },
    description: {
      es: "Villa privada frente al mar al este de Cabarete en la Ruta 5 — jardines manicurados, piscina tipo resort con cabanas, lounges al aire libre y staff completo para bodas, retiros y encuentros comunitarios. Reservas en villacocomardr.com · +1 849-846-6026.",
      fr: "Villa privée en bord de mer à l’est de Cabarete sur la Route 5 — jardins soignés, piscine style resort avec cabanas, lounges en plein air et staff complet pour mariages, retraites et rassemblements communautaires. Réservations sur villacocomardr.com · +1 849-846-6026.",
    },
  },
  "galerias-padel-club": {
    name: {
      es: "Galerías Pádel Club",
      fr: "Galerías Pádel Club",
    },
    description: {
      es: "Club de pádel al aire libre en Av. Luis Ginebra — canchas con paredes de vidrio, lounge de césped, coaching y programas vía Play by Point. Abierto diario ~7:30 AM–10 PM. Reserva en galeriaspadelclub.playbypoint.com · +1 849-803-4929 · Instagram @galeriaspadelclub.",
      fr: "Club de padel en plein air sur Av. Luis Ginebra — terrains vitrés, lounge gazon, coaching et programmes via Play by Point. Ouvert tous les jours ~7 h 30–22 h. Réservez sur galeriaspadelclub.playbypoint.com · +1 849-803-4929 · Instagram @galeriaspadelclub.",
    },
  },
  "chameleon-sport-bar": {
    name: {
      es: "Chameleon Sport Bar",
      fr: "Chameleon Sport Bar",
    },
    description: {
      es: "Sport bar y nightlife tarde en Sosúa Bay Center (Calle Dr. Alejo Martínez No. 1, El Batey, cerca de Coral Reef Casino) — noches temáticas, DJs invitados, karaoke y música a todo volumen hasta el amanecer. Abierto diario 7:00 PM–5:00 AM. Mesa/VIP por DM en Instagram @chameleonsportbar o +1 849-657-1500 / +1 829-994-2304.",
      fr: "Sport bar et nightlife tardif au Sosúa Bay Center (Calle Dr. Alejo Martínez n° 1, El Batey, près du Coral Reef Casino) — soirées à thème, DJs invités, karaoké et musique haute énergie jusqu’au lever du soleil. Ouvert tous les jours 19 h–5 h. Table/VIP via DM Instagram @chameleonsportbar ou +1 849-657-1500 / +1 829-994-2304.",
    },
  },
  "sociedad-cultural-renovacion": {
    name: {
      es: "Sociedad Cultural Renovación",
      fr: "Sociedad Cultural Renovación",
    },
    description: {
      es: "Sociedad cultural e histórica y biblioteca pública (est. 1928) en Calle Duarte No. 41, esquina Calle Imbert, en el centro histórico de Puerto Plata (cerca de Plaza Independencia / Calle de las Sombrillas) — salas y estantes de Biblioteca Renovación (4to piso con vista al Atlántico), Salón Dr. Osvaldo Brugal para puestas en circulación y charlas, y programas de arte para la ciudad. No es el municipio de Imbert tierra adentro. Info +1 809-586-6240 · screnovacion.org · Instagram @screnovacion.",
      fr: "Société culturelle historique et bibliothèque publique (est. 1928) au Calle Duarte n° 41, coin Calle Imbert, dans le centre historique de Puerto Plata (près de Plaza Independencia / Calle de las Sombrillas) — salles et rayons de Biblioteca Renovación (4e étage avec vue sur l’Atlantique), Salón Dr. Osvaldo Brugal pour lancements de livres et talks, et programmes artistiques pour la ville. Ce n’est pas la ville d’Imbert à l’intérieur. Info +1 809-586-6240 · screnovacion.org · Instagram @screnovacion.",
    },
  },
  "toscana-nightclub": {
    name: {
      es: "Toscana Nightclub",
      fr: "Toscana Nightclub",
    },
    description: {
      es: "Nightclub de mixología en el segundo nivel de Plaza Siblings Food Park, Av. Luis Ginebra, Puerto Plata (al lado del Palacio de Justicia) — cócteles, energía de lounge y noches con cartel. Soft launch / gran apertura viernes 4 de diciembre 2026 desde las 6:00 PM. Publicaciones actuales: Instagram @toscana_bar_and_lounge.",
      fr: "Nightclub mixologie au 2e niveau de Plaza Siblings Food Park, Av. Luis Ginebra, Puerto Plata (à côté du Palacio de Justicia) — cocktails, énergie lounge et soirées affichées. Soft launch / gran apertura vendredi 4 décembre 2026 dès 18 h. Publications actuelles : Instagram @toscana_bar_and_lounge.",
    },
  },
  "goddess-la-diosa-cabarete": {
    name: {
      es: "Goddess La Diosa",
      fr: "Goddess La Diosa",
    },
    description: {
      es: "Beach club frente al mar (Goddess Beach Club / La Diosa) en Carretera Principal, Cabarete, frente al Dreem Hotel — pabellón de comedor abierto, piscina, restaurante-bar y tardes/noches en vivo. Confirma horarios y cover vía Instagram @goddess.cabarete o +1 829-521-2365.",
      fr: "Beach club face à l’océan (Goddess Beach Club / La Diosa) sur Carretera Principal, Cabarete, en face du Dreem Hotel — pavillon de restaurant ouvert, piscine, restaurant-bar et après-midis/soirées live. Confirmez horaires et cover via Instagram @goddess.cabarete ou +1 829-521-2365.",
    },
  },
  "casa-de-arte-sosua": {
    name: {
      es: "Casa de Arte de Sosúa",
      fr: "Casa de Arte de Sosúa",
    },
    description: {
      es: "Galería comunitaria y centro cultural en Calle Pedro Clisante #1 a la entrada de El Batey / Bahía de Sosúa — exposiciones rotativas, charlas y educación artística. Horario típico lun–vie mañanas y tardes, sábados por la mañana (domingo cerrado); confirma vía Instagram @casadeartedesosua o +1 809-571-2442.",
      fr: "Galerie communautaire et centre culturel au Calle Pedro Clisante n° 1 à l’entrée d’El Batey / baie de Sosúa — expositions tournantes, talks et éducation artistique. Horaires typiques lun–ven matin et après-midi, samedis matin (fermé dimanche) ; confirmez via Instagram @casadeartedesosua ou +1 809-571-2442.",
    },
  },
  "castillo-mundo-king": {
    name: {
      es: "Castillo Mundo King",
      fr: "Castillo Mundo King",
    },
    description: {
      es: "Castillo-museo surrealista de cinco pisos en Camino del Llibre, en las colinas de Sosúa — arquitectura visionaria del artista alemán Rolf Schulz (1990–2018), esculturas haitianas y dominicanas, murales y terrazas panorámicas sobre la bahía. Abierto diario ~8 AM–6 PM; confirma +1 809-309-1888 · castillomundoking.com.",
      fr: "Château-musée surréaliste de cinq étages sur Camino del Llibre, dans les collines de Sosúa — architecture visionnaire de l’artiste allemand Rolf Schulz (1990–2018), sculptures haïtiennes et dominicaines, murales et terrasses panoramiques sur la baie. Ouvert tous les jours ~8 h–18 h ; confirmez +1 809-309-1888 · castillomundoking.com.",
    },
  },
  "terraza-isla-puerto-plata": {
    name: {
      es: "Terraza Isla",
      fr: "Terraza Isla",
    },
    description: {
      es: "Terraza-lounge arriba de la Shell / Bomba Isla en Calle 12 de Julio No. 88, esquina 27 de Febrero — bandas en vivo, noches de ron y nightlife adulto sobre el patio de bombas. Clava las escaleras de la Shell, no la casa rosa victoriana de La Quinta Rosa (misma dirección #88). Instagram @terrazaisla.",
      fr: "Lounge terrasse au-dessus de la Shell / Bomba Isla, Calle 12 de Julio n° 88 coin 27 de Febrero — groupes live, soirées rhum et nightlife adulte au-dessus du parvis. Épinglez les escaliers Shell, pas la maison rose victorienne de La Quinta Rosa (même adresse #88). Instagram @terrazaisla.",
    },
  },
  "la-quinta-rosa": {
    name: {
      es: "La Quinta Rosa",
      fr: "La Quinta Rosa",
    },
    description: {
      es: "Casa colonial rosa histórica (est. 1912) en Calle 12 de Julio #88, centro de Puerto Plata — espacio de eventos con entradas para charlas en vivo, talleres y encuentros con estilo en las salas y el porche victorianos (a veces hay comida en el programa). Instagram @laquintarosapop. No es Terraza Isla arriba de la Shell en la misma dirección #88.",
      fr: "Maison coloniale rose historique (est. 1912) au Calle 12 de Julio #88, centre de Puerto Plata — lieu d’événements sur billet pour talks live, ateliers et rencontres stylées dans les salons et le porche victorien (la nourriture peut figurer au programme). Instagram @laquintarosapop. Pas Terraza Isla au-dessus de la Shell à la même adresse #88.",
    },
  },
  "luxury-club-puerto-plata": {
    name: {
      es: "Luxury Club Puerto Plata",
      fr: "Luxury Club Puerto Plata",
    },
    description: {
      es: "Discoteca en Carretera Luperón Km 4.5, Complejo Turístico Costa Dorada — noches temáticas semanales con DJ La Nota, ofertas de botellas y energía de club tarde junto a la franja hotelera (cerca de Kviar / Be Live Marien). RSVP +1 849-885-7986 · Instagram @luxury.club.puerto_plata.",
      fr: "Boîte sur Carretera Luperón Km 4.5, Complejo Turístico Costa Dorada — soirées thématiques hebdo avec DJ La Nota, offres bouteilles et énergie club tardive près de la bande hôtelière (près de Kviar / Be Live Marien). RSVP +1 849-885-7986 · Instagram @luxury.club.puerto_plata.",
    },
  },
  "xanadu-resort-hodelpa": {
    name: {
      es: "Xanadú Resort & Residences",
      fr: "Xanadú Resort & Residences",
    },
    description: {
      es: "Resort y residencias Hodelpa dentro de Playa Dorada — apartamentos frente al mar, piscinas, tenis y un Bowling Center en el sitio abierto a walk-ins (llama antes por pistas). Complejo Playa Dorada, Puerto Plata.",
      fr: "Resort et résidences Hodelpa dans Playa Dorada — appartements océanfront, piscines, tennis et un Bowling Center sur place ouvert aux walk-ins (appelez pour les pistes). Complejo Playa Dorada, Puerto Plata.",
    },
  },
  "jl-coaching-center-puerto-plata": {
    name: {
      es: "JL Coaching Center",
      fr: "JL Coaching Center",
    },
    description: {
      es: "Gimnasio y estudio de coaching en Av. Manolo Tavárez Justo, Ensanche Miramar — clases de fitness, noches de Zumba comunitarias y eventos de solidaridad Octubre Rosa. Instagram @jl_coachingcenter_pop · +1 829-847-8510.",
      fr: "Salle de sport et studio de coaching sur Av. Manolo Tavárez Justo, Ensanche Miramar — cours fitness, soirées Zumba communautaires et événements de solidarité Octubre Rosa. Instagram @jl_coachingcenter_pop · +1 829-847-8510.",
    },
  },
  "los-mangos-costambar": {
    name: {
      es: "Los Mangos Golf & Country Club",
      fr: "Los Mangos Golf & Country Club",
    },
    description: {
      es: "Club de golf y country privado en Costambar — campo de nueve hoyos, piscina, restaurante, gimnasio, tenis, spa y pro shop. No miembros bienvenidos en golf, restaurante, spa y pro shop. costambar-losmangos.com.",
      fr: "Club de golf et country privé à Costambar — parcours neuf trous, piscine, restaurant, gym, tennis, spa et pro shop. Non-membres bienvenus pour golf, restaurant, spa et pro shop. costambar-losmangos.com.",
    },
  },
  "tiki-bar-cabarete": {
    name: {
      es: "Cabarete Tiki Bar",
      fr: "Cabarete Tiki Bar",
    },
    description: {
      es: "Bar tiki de techo de paja en el centro de Cabarete cerca del Casino #1 (est. 2024) — paredes de piedra, letrero neón del loro, cócteles y happy hour 5:00–8:00 PM. Suele abrir mar–dom desde las 5:00 PM (cerrado lun). Confirma puertas en Instagram @tikibarcabarete.",
      fr: "Bar tiki au toit de chaume au centre de Cabarete près du Casino #1 (est. 2024) — murs en pierre, enseigne néon perroquet, cocktails et happy hour 17 h–20 h. Ouvert en général mar–dim dès 17 h (fermé lun). Confirmez les portes sur Instagram @tikibarcabarete.",
    },
  },
  "parque-municipal-villa-isabela": {
    name: {
      es: "Parque Municipal Villa Isabela",
      fr: "Parque Municipal Villa Isabela",
    },
    description: {
      es: "Parque y plaza municipal en Villa Isabela (al oeste de la ciudad de Puerto Plata) — glorieta octagonal color melocotón, plaza pavimentada y escenario del pueblo para festivales como Isabela Food Fest. Confirma noches en cartel vía @isabelafoodfest.",
      fr: "Parc et place municipale à Villa Isabela (à l’ouest de Puerto Plata) — gloriette octogonale pêche, place pavée et scène du village pour des festivals comme Isabela Food Fest. Confirmez les soirées annoncées via @isabelafoodfest.",
    },
  },
  "docean-bar-villa-isabela": {
    name: {
      es: "D'Ocean Bar",
      fr: "D'Ocean Bar",
    },
    description: {
      es: "Disco y bar local en Villa Isabela — noches de pista llena, artistas urbanos en cartel y fiestas de Halloween / fin de semana Food Fest. Info y reservaciones +1 829-336-6802 · Instagram @d_oceanbar.",
      fr: "Disco et bar local à Villa Isabela — nuits de piste pleine, artistes urbains à l’affiche et fêtes Halloween / week-end Food Fest. Infos et réservations +1 829-336-6802 · Instagram @d_oceanbar.",
    },
  },
  "el-patio-de-frida": {
    description: {
      es: "Mexican bar & urban food en Calle Profesor Juan Bosch #30, frente al Paseo de Doña Blanca — patio Frida, tacos, margaritas y karaoke los viernes desde las 7:00 PM. Cerrado lunes; mar–dom 12:00 PM–11:30 PM (sáb hasta 12:00 AM). Tel. +1 849-459-5052 · Instagram @elpatiodefridard.",
      fr: "Mexican bar & urban food au 30 Calle Profesor Juan Bosch, face au Paseo de Doña Blanca — patio Frida, tacos, margaritas et karaoke le vendredi dès 19 h. Fermé lundi ; mar–dim 12 h–23 h 30 (sam jusqu’à minuit). Tél. +1 849-459-5052 · Instagram @elpatiodefridard.",
    },
  },
  "the-last-drink": {
    description: {
      es: "Bar de calle independiente / lounge estilo colmadón al lado de Repuesto Amin Cid (antiguo Maggy Bar), próximo al Puente de la Guinea en Calle José del Carmen Ariza, Barrio La Rigola — spot de barrio con dembow, cubetazos y Domingo de Pasarela los domingos. Sin horario fijo publicado; entre semana suele abrir tarde/noche hasta cerca de medianoche; fines de semana se calienta después de las 9:00 PM y a menudo hasta las 2:00–3:00 AM.",
      fr: "Bar de rue indépendant / lounge style colmadón à côté de Repuesto Amin Cid (ancien Maggy Bar), près du Puente de la Guinea sur Calle José del Carmen Ariza, Barrio La Rigola — spot de quartier avec dembow, cubetazos et Domingo de Pasarela le dimanche. Pas d’horaires fixes publiés ; en semaine ouverture typique fin d’après-midi / soir jusqu’environ minuit ; le week-end ça chauffe après 21 h et souvent jusqu’à 2 h–3 h.",
    },
  },
  "los-primos-disco-bar-maimon": {
    description: {
      es: "Disco bar y lounge nocturno en la Calle Principal de Don Gregorio, Maimón — justo al lado de la Pescadería Los Primos en la Carretera Navarrete–Puerto Plata. Noches de DJ, tragos y pista local. Confirma horario y cover en Instagram @losprimosdiscobar_.",
      fr: "Disco bar et lounge nocturne sur la Calle Principal à Don Gregorio, Maimón — juste à côté de la Pescadería Los Primos sur la Carretera Navarrete–Puerto Plata. Soirées DJ, verres et piste locale. Confirmez portes et cover sur Instagram @losprimosdiscobar_.",
    },
  },
  "evolution-disco-club-san-marcos": {
    description: {
      es: "Discoteca local en San Marcos (Antigua Villana / ex La Villana en Calle Principal) — noches de perreo, dembow, reggaetón y bachata. En la puerta: no menores. Abre viernes a lunes tarde; confirma en Instagram @evolution_disco_club146 · +1 849-253-5178.",
      fr: "Disco locale à San Marcos (Antigua Villana / ancienne La Villana sur Calle Principal) — soirées perreo, dembow, reggaetón et bachata. Porte : pas de mineurs. Ouvert vendredi–lundi tard ; confirmez sur Instagram @evolution_disco_club146 · +1 849-253-5178.",
    },
  },
  "los-guaos-veragua": {
    name: {
      es: "Los Guaos",
      fr: "Los Guaos",
    },
    description: {
      es: "Paraje de campo en Veragua (Distrito Municipal Veragua / Gaspar Hernández, tierra adentro desde Cabarete) — pastizales, reuniones de ranchos y días de cabalgata entre cuadrillas locales. Pin aproximado de Los Guaos / Alto Grande; refina cuando publiquen un portón de rancho concreto.",
      fr: "Paraje de campagne à Veragua (Distrito Municipal Veragua / Gaspar Hernández, à l’intérieur depuis Cabarete) — pâturages, réunions de ranchos et journées de cabalgata entre équipes locales. Épingle approx. Los Guaos / Alto Grande ; à affiner quand une porte de rancho précise est publiée.",
    },
  },
  "037-bar-restaurant": {
    name: {
      es: "037 Bar Restaurante",
      fr: "037 Bar Restaurante",
    },
    description: {
      es: "Bar & grill de mariscos con neón en el Malecón de Puerto Plata, Av. Gral. Gregorio Luperón #34 A — cócteles, pescados y mariscos, karaoke y noches en cartel. No es Victrola 037 Arte Café (misma avenida, otro concepto / @victrolart). Suele abrir ~4:00 PM–12:00 AM; confirma en Instagram @037barrestaurant · WhatsApp +1 849-785-1822.",
      fr: "Bar & grill fruits de mer néon sur le Malecón de Puerto Plata, Av. Gral. Gregorio Luperón #34 A — cocktails, pescados y mariscos, karaoke et soirées annoncées. Ce n’est pas Victrola 037 Arte Café (même avenue, autre concept / @victrolart). Ouvert en général ~16 h–minuit ; confirmez sur Instagram @037barrestaurant · WhatsApp +1 849-785-1822.",
    },
  },
  "federacion-ganaderos-norte-montellano": {
    name: {
      es: "Explanada Federación de Ganaderos Región Norte",
      fr: "Explanada Federación de Ganaderos Región Norte",
    },
    description: {
      es: "Explanada de la cooperativa ganadera en Villa Montellano, Puerto Plata — sede de días de campo, cabalgatas y ferias de la Asociación de Ganaderos de Montellano / Federación de Ganaderos de la Región Norte. Pin municipal aproximado; refina cuando publiquen un portón concreto. Confirma en Instagram @agmontellano · WhatsApp +1 829-729-2835.",
      fr: "Explanada de la coopérative d’élevage à Villa Montellano, Puerto Plata — terrain des días de campo, cabalgatas et foires de l’Asociación de Ganaderos de Montellano / Federación de Ganaderos de la Región Norte. Épingle municipale approx. ; à affiner quand une porte précise est publiée. Confirmez sur Instagram @agmontellano · WhatsApp +1 829-729-2835.",
    },
  },
  "klok-smoke-bar": {
    name: {
      es: "K-Lo-K Smoke Bar",
      fr: "K-Lo-K Smoke Bar",
    },
    description: {
      es: "Smoke bar / lounge con neón en Plaza Sosúa (El Batey) — frente al Banco Popular y en diagonal a Baileys; cócteles, cigarros y noches late en El Batey. No es Chameleon Sport Bar en Coral Reef Casino / Sosúa Bay Center. Confirma horarios en Instagram @kloksmokebar · +1 809-895-6889.",
      fr: "Smoke bar / lounge néon à Plaza Sosúa (El Batey) — en face de Banco Popular et en diagonal de Baileys ; cocktails, cigares et nuits tardives à El Batey. Ce n’est pas Chameleon Sport Bar au Coral Reef Casino / Sosúa Bay Center. Confirmez les horaires sur Instagram @kloksmokebar · +1 809-895-6889.",
    },
  },
  "estudio-crea-cabarete": {
    name: {
      es: "Estudio CREA",
      fr: "Estudio CREA",
    },
    description: {
      es: "Coworking híbrido y estudio creativo en el segundo piso de Plaza Popular (arriba del Banco Popular) en Cabarete — eventos de arte comunitario, grabaciones de podcast, noches de música/DJ y sesiones de tatuaje vía CREA Ink Studio. Horario de coworking típico lun–vie 9:00 AM–6:00 PM. Clava el corredor de la plaza Banco Popular, no Coconuts en Playa Encuentro ni VOYVOY frente a la bahía.",
      fr: "Coworking hybride et studio créatif au 2e étage de Plaza Popular (au-dessus de Banco Popular) à Cabarete — événements d’art communautaire, podcasts, soirées musique/DJ et sessions tatouage via CREA Ink Studio. Horaires coworking typiques lun–ven 9 h–18 h. Épinglez le corridor plaza Banco Popular, pas Coconuts à Playa Encuentro ni VOYVOY face à la baie.",
    },
  },
  "ya-habibi-cabarete": {
    name: {
      es: "Ya Habibi",
      fr: "Ya Habibi",
    },
    description: {
      es: "Restaurante mediterráneo en Connection Residency, Cabarete Encuentro — cocina casera marroquí, desayuno hasta el mediodía, luego hummus, entradas y platos a la parrilla. Reservas en yahabibi-dr.com, confirmadas por WhatsApp. Instagram @ya.habibirestaurant. No es Coconuts en la playa de Encuentro.",
      fr: "Restaurant méditerranéen à Connection Residency, Cabarete Encuentro — cuisine familiale marocaine, petit-déjeuner jusqu’à midi, puis houmous, entrées et plats au grill. Réservations sur yahabibi-dr.com, confirmées par WhatsApp. Instagram @ya.habibirestaurant. Ce n’est pas Coconuts sur la plage d’Encuentro.",
    },
  },
  "ibiza-lounge-cabarete": {
    name: {
      es: "Ibiza Lounge Cabarete",
      fr: "Ibiza Lounge Cabarete",
    },
    description: {
      es: "Lounge / bar-restaurante frente al mar en Kite Beach, Cabarete (Ibiza Lounge Bar & Restaurant, Punta Goleta 5 / Old Kite Club) — patio con vista a la línea de kite, noches electrónicas con promotores como Ataby / Afrodita Collective, y carteles de vinilo como Noche de Vinilos con GROOVARA. Instagram @ibizacabarete. No es Aura ni LAX en Calle Principal frente a la bahía.",
      fr: "Lounge / bar-restaurant face à la mer sur Kite Beach, Cabarete (Ibiza Lounge Bar & Restaurant, Punta Goleta 5 / Old Kite Club) — patio avec vue sur la ligne de kite, soirées électro avec des promoteurs comme Ataby / Afrodita Collective, et affiches vinyle comme Noche de Vinilos avec GROOVARA. Instagram @ibizacabarete. Ce n’est pas Aura ni LAX sur Calle Principal face à la baie.",
    },
  },
  "punto-frio-life-bar": {
    name: {
      es: "Punto Frío Life Bar",
      fr: "Punto Frío Life Bar",
    },
    description: {
      es: "Bar de nightlife y entretenimiento en C/ Duarte #51, Villa Progreso, Veragua (Distrito Municipal Veragua / Gaspar Hernández, Espaillat) — noches de DJ, servicio a la mesa, cerveza y licores, karaoke y especiales de hookah. Walk-in solo efectivo; estacionamiento gratis en la calle; no es accesible en silla de ruedas. Confirma puertas en Instagram @puntofrio_lifebar · WhatsApp +1 809-982-5850 (también listado +1 849-201-4422).",
      fr: "Bar nightlife et divertissement au C/ Duarte #51, Villa Progreso, Veragua (Distrito Municipal Veragua / Gaspar Hernández, Espaillat) — soirées DJ, service à table, bière et spiritueux, karaoke et spéciaux hookah. Walk-in cash only ; stationnement gratuit dans la rue ; non accessible en fauteuil. Confirmez les portes sur Instagram @puntofrio_lifebar · WhatsApp +1 809-982-5850 (aussi listé +1 849-201-4422).",
    },
  },
  "the-grounds-cafe": {
    name: {
      es: "The Grounds Coffee & Community",
      fr: "The Grounds Coffee & Community",
    },
    description: {
      es: "Café y espacio comunitario de fe en Carretera Montellano, Villa Montellano — café de especialidad, talleres, grupos pequeños y estantería para makers locales. Horario típico ~7:30 AM–9:30 PM lun–sáb; domingos desde ~2:00 PM. Instagram @the.grounds.dr · RSVP Mahjong/clases +1 829-678-2574.",
      fr: "Café et espace communautaire confessionnel sur Carretera Montellano, Villa Montellano — café de spécialité, ateliers, petits groupes et étagère pour makers locaux. Horaires typiques ~7 h 30–21 h 30 lun–sam ; dimanches dès ~14 h. Instagram @the.grounds.dr · RSVP Mahjong/cours +1 829-678-2574.",
    },
  },
  "parque-de-la-libertad": {
    name: {
      es: "Parque de la Libertad",
      fr: "Parque de la Libertad",
    },
    description: {
      es: "Parque público en Av. 27 de Febrero / Calle Beller (cerca de 12 de Julio) en el centro de Puerto Plata — encuentros comunitarios, bazares y tardes de plaza a poca distancia de La Quinta Rosa y la trama histórica.",
      fr: "Parc public à Av. 27 de Febrero / Calle Beller (près de 12 de Julio) au centre de Puerto Plata — rassemblements communautaires, bazars et soirées de place à deux pas de La Quinta Rosa et de la grille historique.",
    },
  },
  "serie-121-villa-isabela": {
    name: {
      es: "Serie 121 Liquor Store",
      fr: "Serie 121 Liquor Store",
    },
    description: {
      es: "Licorería y punto de fiestas con cartel en Villa Isabela (oeste de la ciudad de Puerto Plata) — noches Serie 121 Live, promos de botellas y pista de DJ. Confirma puertas en los flyers; clava Villa Isabela pueblo, no D’Ocean Bar ni la glorieta del parque municipal.",
      fr: "Magasin de liqueurs et spot de soirées à l’affiche à Villa Isabela (ouest de Puerto Plata) — nuits Serie 121 Live, promos bouteilles et piste DJ. Confirmez les portes sur les flyers ; épinglez Villa Isabela village, pas D’Ocean Bar ni la glorieta du parc municipal.",
    },
  },
  "escuela-bellas-artes-puerto-plata": {
    name: {
      es: "Escuela de Bellas Artes Puerto Plata",
      fr: "Escuela de Bellas Artes Puerto Plata",
    },
    description: {
      es: "Escuela provincial de bellas artes en Calle Separación esquina Beller en el centro histórico — clases de música, piano/flauta y artes visuales con muestras didácticas abiertas al público. Dirección General de Bellas Artes / DEFAE. Tel. (809) 801-7825 · Instagram @defaebellasartesrd.",
      fr: "École provinciale des beaux-arts à Calle Separación coin Beller dans le centre historique — cours de musique, piano/flûte et arts visuels avec démonstrations didactiques ouvertes au public. Dirección General de Bellas Artes / DEFAE. Tél. (809) 801-7825 · Instagram @defaebellasartesrd.",
    },
  },
  "green-one-sports-bar": {
    name: {
      es: "Green One Sports Bar",
      fr: "Green One Sports Bar",
    },
    description: {
      es: "Sports bar junto a la piscina y casa club dentro de Green One Playa Dorada (Carretera Luperón Km 5 / Complejo Playa Dorada) — brunch parties, deck de piscina y noches de la comunidad residencial. Confirma acceso de invitados y RSVP en los flyers · +1 829-521-8298 · greenoneplayadorada.com.",
      fr: "Sports bar au bord de la piscine et casa club dans Green One Playa Dorada (Carretera Luperón Km 5 / Complejo Playa Dorada) — brunch parties, deck piscine et soirées de la communauté résidentielle. Confirmez l’accès invités et le RSVP sur les flyers · +1 829-521-8298 · greenoneplayadorada.com.",
    },
  },
  "esd-european-school-bombita": {
    name: {
      es: "ESD European School",
      fr: "ESD European School",
    },
    description: {
      es: "Campus escolar internacional sin fines de lucro en Bombita entre Sosúa y Cabarete (junto a la Carretera Principal) — mercados familiares, días de comunidad escolar y actividades infantiles. Tel. / WhatsApp +1 849-451-5893 · europeanschooldr.com · Instagram @europeanschooldr.",
      fr: "Campus scolaire international à but non lucratif à Bombita entre Sosúa et Cabarete (juste hors Carretera Principal) — marchés famille, journées communautaires et activités enfants. Tél. / WhatsApp +1 849-451-5893 · europeanschooldr.com · Instagram @europeanschooldr.",
    },
  },
  "mi-campito-bar-piscina": {
    name: {
      es: "Mi Campito Bar & Piscina",
      fr: "Mi Campito Bar & Piscina",
    },
    description: {
      es: "Bar al aire libre con piscina en Vista Alegre, Navas (al oeste inland de Puerto Plata hacia Los Hidalgos / Guananico) — noches bajo el pabellón, luces de guirnalda y cafetería Sabores del Alma by Mi Campito. Tel. / WhatsApp +1 849-485-4027 · Instagram @micampitobar.",
      fr: "Bar en plein air avec piscine à Vista Alegre, Navas (à l’ouest inland de Puerto Plata vers Los Hidalgos / Guananico) — soirées sous le pavillon, guirlandes et cafeteria Sabores del Alma by Mi Campito. Tél. / WhatsApp +1 849-485-4027 · Instagram @micampitobar.",
    },
  },
  "altos-afterwork-puerto-plata": {
    name: {
      es: "Alto's Afterwork",
      fr: "Alto's Afterwork",
    },
    description: {
      es: "Afterwork casual detrás de Siblings Food Park en Av. Luis Ginebra, Puerto Plata — tragos, música y mesas de tarde miércoles a domingo 5:00 PM–12:00 AM. Los viernes hay especiales como 2x1 en Brugal Doble Reserva. RSVP por DM en Instagram @altosafterwork. Entra por detrás del food park, no a Toscana arriba ni a Lust Afterwork en Manolo Tavárez Justo.",
      fr: "Afterwork décontracté derrière Siblings Food Park sur l’Av. Luis Ginebra, Puerto Plata — verres, musique et tables du soir du mercredi au dimanche 17 h–0 h. Le vendredi, spéciaux comme le 2x1 Brugal Doble Reserva. RSVP par DM Instagram @altosafterwork. Passez derrière le food park, pas chez Toscana à l’étage ni chez Lust Afterwork sur Manolo Tavárez Justo.",
    },
  },
  "vaca-sagrada-puerto-plata": {
    name: {
      es: "Vaca Sagrada",
      fr: "Vaca Sagrada",
    },
    description: {
      es: "Restaurante en Calle El Morro 44, Ensanche Miramar, Puerto Plata — platos casuales y mesas de noche, con noches de música en vivo. Reserva 809-757-2116 · Instagram @vacasagradard. Es el comedor de Puerto Plata, no la Vaca Sagrada del mismo nombre en El Dorado, Santiago.",
      fr: "Restaurant au Calle El Morro 44, Ensanche Miramar, Puerto Plata — plats décontractés et tables du soir, avec des soirées live. Réservation 809-757-2116 · Instagram @vacasagradard. C’est la salle de Puerto Plata, pas la Vaca Sagrada du même nom à El Dorado, Santiago.",
    },
  },
  "el-kaoba-cabarete": {
    name: {
      es: "El Kaoba Hotel & Residence",
      fr: "El Kaoba Hotel & Residence",
    },
    description: {
      es: "Hotel y residencia en Calle Principal, Cabarete, frente a W — piscina, Coco-Cafe y espacio para eventos a poca distancia de la playa. Recepción +1 849-472-8725 · elkaoba.com.",
      fr: "Hôtel et résidence sur Calle Principal, Cabarete, en face de W — piscine, Coco-Cafe et espace événementiel à quelques pas de la plage. Réception +1 849-472-8725 · elkaoba.com.",
    },
  },
  "kiandy-ranch-villa-isabela": {
    name: {
      es: "Kiandy Ranch",
      fr: "Kiandy Ranch",
    },
    description: {
      es: "Rancho con piscina y centro recreativo en El Carril, Villa Isabela — al oeste de la ciudad de Puerto Plata, camino a Playa La Ensenada. Piscina con palapas, fuente de piedra y tarima para noches con cartel. El horario diurno cierra alrededor de las 5 PM; teléfono +1 809-915-1874. Las noches de concierto usan el WhatsApp del flyer. No es la glorieta del parque municipal ni D’Ocean Bar.",
      fr: "Ranch avec piscine et centre de loisirs à El Carril, Villa Isabela — à l’ouest de Puerto Plata, sur la route de Playa La Ensenada. Piscine à palapas, fontaine en pierre et scène pour les soirées à l’affiche. En journée, fermeture vers 17 h ; téléphone +1 809-915-1874. Les nuits de concert passent par le WhatsApp du flyer. Pas la gloriette du parc municipal, ni D’Ocean Bar.",
    },
  },
  "plaza-40": {
    name: {
      es: "Plaza 40 (Casa 40)",
      fr: "Plaza 40 (Casa 40)",
    },
    description: {
      es: "Casa victoriana con restaurante, bar y eco-tienda en el centro histórico — Calle Duarte #40, esquina Calle Imbert, frente a la Biblioteca Pública Renovación y a dos esquinas de la Calle de las Sombrillas. El mismo lugar que Casa 40: salas de arte reciclado y patio. El listado gestionado en TripAdvisor pone la cocina de 11:30 AM a 11:00 PM, con desayuno desde las 9:00 AM sábado y domingo. Tel. +1 849-291-1300 (también +1 809-434-0072) · casa40rd.com · Instagram @plaza40rd.",
      fr: "Maison victorienne avec restaurant, bar et éco-boutique dans le centre historique — Calle Duarte n° 40, angle Calle Imbert, en face de la Biblioteca Pública Renovación et à deux coins de la Calle de las Sombrillas. Le même lieu que Casa 40 : salles d’art recyclé et patio. La fiche gérée sur Tripadvisor place la cuisine de 11 h 30 à 23 h, petit-déjeuner dès 9 h le samedi et le dimanche. Tél. +1 849-291-1300 (aussi +1 809-434-0072) · casa40rd.com · Instagram @plaza40rd.",
    },
  },
  "five-star-liquor-store": {
    name: {
      es: "Five Star Liquor Store",
      fr: "Five Star Liquor Store",
    },
    description: {
      es: "Licorería y discoteca de barrio en el Cruce de Veragua, carretera Cabarete–Gaspar Hernández (Distrito Municipal Veragua / Gaspar Hernández, Espaillat) — noches de DJ, zona VIP y servicio de botellas. El listado de Places indica horario aprox. 6:30 PM–4 AM. Confirma puertas en Instagram @fivestarliquorstore · reservas +1 849-201-4422. No es Punto Frío Life Bar, a poca distancia al oeste en la misma franja de Veragua, ni un club de El Batey en Sosúa.",
      fr: "Cave à spiritueux et discothèque de quartier au Cruce de Veragua, route Cabarete–Gaspar Hernández (district municipal de Veragua / Gaspar Hernández, Espaillat) — soirées DJ, espace VIP et service bouteilles. La fiche Places indique environ 18 h 30–4 h. Confirmez les portes sur Instagram @fivestarliquorstore · réservations +1 849-201-4422. Ce n’est pas Punto Frío Life Bar, un peu à l’ouest sur la même bande de Veragua, ni un club d’El Batey à Sosúa.",
    },
  },
  "d-monchi-disco-bar": {
    name: {
      es: "D’ Monchi Disco Bar",
      fr: "D’ Monchi Disco Bar",
    },
    description: {
      es: "Discoteca en Calle Pepillo Salcedo 37, Don Gregorio, Maimón — noches de DJ y pista local en la carretera de Maimón hacia Puerto Plata. Google Maps indica horario diario 7:00 PM–2:00 AM (el viernes de Navidad puede variar) y teléfono +1 829-848-4259. Confirma las noches con cartel en Instagram @dmonchidiscobar. No es D’Monchi Liquor Store en el centro de Puerto Plata, ni Los Primos Disco Bar en Calle Principal de Maimón.",
      fr: "Discothèque au Calle Pepillo Salcedo 37, Don Gregorio, Maimón — soirées DJ et piste locale sur la route de Maimón vers Puerto Plata. Google Maps indique tous les jours 19 h–2 h (le vendredi de Noël peut varier) et le téléphone +1 829-848-4259. Confirmez les soirées à l’affiche sur Instagram @dmonchidiscobar. Ce n’est pas D’Monchi Liquor Store au centre de Puerto Plata, ni Los Primos Disco Bar sur Calle Principal à Maimón.",
    },
  },
  "kibayo-cabarete": {
    name: {
      es: "Kibayo Cabarete",
      fr: "Kibayo Cabarete",
    },
    description: {
      es: "Estancia boutique de naturaleza y venue para grupos en la laguna de El Chocó, Tropical Goleta, Cabarete — ocho habitaciones, un pabellón abierto de palma y noches con cartel como TIDES. Unos 10 minutos a pie de Kite Beach y 10 minutos en carro del pueblo de Cabarete. Google Maps indica el teléfono +1 829-972-6343. Confirma las noches abiertas en Instagram @kibayocabarete · kibayo.com.",
      fr: "Séjour nature boutique et lieu de groupe sur la lagune d’El Chocó, Tropical Goleta, Cabarete — huit chambres, un pavillon ouvert en palme et des soirées à l’affiche comme TIDES. Environ 10 minutes à pied de Kite Beach et 10 minutes en voiture du bourg de Cabarete. Google Maps indique le téléphone +1 829-972-6343. Confirmez les soirées ouvertes sur Instagram @kibayocabarete · kibayo.com.",
    },
  },
  "ashley-bar-and-lounge-luperon": {
    name: {
      es: "Ashley Bar and Lounge",
      fr: "Ashley Bar and Lounge",
    },
    description: {
      es: "Bar y lounge de esquina en la Av. 27 de Febrero, justo frente al Parque Central de Luperón — fachada de mármol negro, cócteles y noches de DJ en el pueblo de Luperón, al oeste de la ciudad de Puerto Plata. Teléfono +1 809-571-8169; confirma puertas y carteles en Instagram @ashley_bar_and_lounge. No es un bar de la Av. 27 de Febrero en Puerto Plata ciudad.",
      fr: "Bar-lounge d’angle sur l’Av. 27 de Febrero, juste en face du Parque Central de Luperón — façade en marbre noir, cocktails et soirées DJ dans le bourg de Luperón, à l’ouest de la ville de Puerto Plata. Téléphone +1 809-571-8169 ; confirmez l’ouverture et les affiches sur Instagram @ashley_bar_and_lounge. Ce n’est pas un bar de l’Av. 27 de Febrero dans Puerto Plata ville.",
    },
  },
  "brasero-brazilian-steakhouse": {
    description: {
      es: "Steakhouse brasileño en Green One, Playa Dorada Golf Club — una casa blanca con galería y persianas rojas entre palmeras, con picanha, parrilla y noches de cena con artistas en vivo. Reservas +1 829-775-2602 · Instagram @brasero.do.",
      fr: "Steakhouse brésilien à Green One, Playa Dorada Golf Club — une maison blanche à véranda et volets rouges sous les palmiers, avec picanha, grillades et dîners animés par des artistes live. Réservations +1 829-775-2602 · Instagram @brasero.do.",
    },
  },
  "teeva-golf-eatery-lounge": {
    description: {
      es: "Eatery y lounge en la entrada del Playa Dorada Golf Club — terraza sobre el campo, almuerzo, cócteles y noches con cartel como el Fin de Año de NEUTRO. Abierto todos los días 10:00 AM–10:00 PM · +1 849-570-3663 · Instagram @teevagolfeatery.",
      fr: "Eatery et lounge à l’entrée du Playa Dorada Golf Club — terrasse sur le parcours, déjeuner, cocktails et soirées à l’affiche comme le réveillon NEUTRO. Ouvert tous les jours 10 h–22 h · +1 849-570-3663 · Instagram @teevagolfeatery.",
    },
  },
  "bomba-texaco-imbert": {
    description: {
      es: "Estación Texaco y food shop en la carretera Navarrete–Puerto Plata, Imbert — combustible de día, cerveza y noches de típico con cartel en el patio. Abierto 24 horas · +1 809-581-2998.",
      fr: "Station Texaco et food shop sur la route Navarrete–Puerto Plata, Imbert — carburant le jour, bière et soirées típico à l’affiche sur le parking. Ouvert 24 h · +1 809-581-2998.",
    },
  },
  "crew-heaven-restaurant": {
    name: {
      es: "Crew Heaven Restaurant",
      fr: "Crew Heaven Restaurant",
    },
    description: {
      es: "Restaurante asiático-dominicano en el Centro Histórico de Puerto Plata, Calle Padre Castellanos #4 (Google también lista C. Beller 50) — porche colonial con contraventanas verdes y columnas blancas. Teléfono del restaurante +1 809-561-3757 · Instagram @crewheavenpop.",
      fr: "Restaurant asiatico-dominicain dans le Centro Histórico de Puerto Plata, Calle Padre Castellanos #4 (Google indique aussi C. Beller 50) — porche colonial à volets verts et colonnes blanches. Téléphone du restaurant +1 809-561-3757 · Instagram @crewheavenpop.",
    },
  },
};

export function localizeVenue(venue: Venue, locale: Locale): Venue {
  const copy = VENUE_I18N[venue.slug];
  if (!copy) return venue;

  return {
    ...venue,
    name: resolveLocalizedText(copy.name, venue.name, locale),
    description: resolveLocalizedText(copy.description, venue.description, locale),
  };
}

export function localizeVenues(venues: Venue[], locale: Locale): Venue[] {
  return venues.map((venue) => localizeVenue(venue, locale));
}
