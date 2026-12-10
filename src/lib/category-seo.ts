import type { Locale } from "@/i18n/config";
import type { EventCategory } from "@/lib/types";

export type CategorySeoCopy = {
  title: string;
  description: string;
  intro: string;
};

const CATEGORY_SEO: Record<EventCategory, Record<Locale, CategorySeoCopy>> = {
  music: {
    en: {
      title: "Live music in Puerto Plata | POP Events",
      description:
        "Find live music, DJs, merengue, bachata, and sunset sessions in Cabarete, Sosúa, and Puerto Plata on the North Coast of the Dominican Republic.",
      intro:
        "From reggae nights at LAX Cabarete to merengue on the Malecón — discover live music across the North Coast.",
    },
    es: {
      title: "Música en vivo en Puerto Plata | POP Eventos",
      description:
        "Encuentra música en vivo, DJs, merengue, bachata y sesiones al atardecer en Cabarete, Sosúa y Puerto Plata en la Costa Norte de RD.",
      intro:
        "Desde noches de reggae en LAX Cabarete hasta merengue en el Malecón — descubre música en vivo en la Costa Norte.",
    },
    fr: {
      title: "Musique live à Puerto Plata | POP Events",
      description:
        "Concerts, DJ sets, merengue, bachata et sessions au coucher du soleil à Cabarete, Sosúa et Puerto Plata sur la Côte Nord de RD.",
      intro:
        "Des soirées reggae à LAX Cabarete aux concerts sur le Malecón — découvrez la musique live sur la Côte Nord.",
    },
  },
  concert: {
    en: {
      title: "Concerts in Puerto Plata | POP Events",
      description:
        "Concerts, reggaeton shows, acoustic nights, and open-air performances in Puerto Plata, Sosúa, and Cabarete.",
      intro:
        "Outdoor concerts on the Malecón, beachfront shows, and headline acts across Puerto Plata, Sosúa, and Cabarete.",
    },
    es: {
      title: "Conciertos en Puerto Plata | POP Eventos",
      description:
        "Conciertos, shows de reggaetón, noches acústicas y espectáculos al aire libre en Puerto Plata, Sosúa y Cabarete.",
      intro:
        "Conciertos en el Malecón, shows frente al mar y artistas en vivo en Puerto Plata, Sosúa y Cabarete.",
    },
    fr: {
      title: "Concerts à Puerto Plata | POP Events",
      description:
        "Concerts, shows reggaeton, soirées acoustiques et spectacles en plein air à Puerto Plata, Sosúa et Cabarete.",
      intro:
        "Concerts sur le Malecón, spectacles en bord de mer et artistes live à Puerto Plata, Sosúa et Cabarete.",
    },
  },
  parties: {
    en: {
      title: "Nightlife in Puerto Plata | POP Events",
      description:
        "Reggaeton parties, pool parties, ladies night, beach club events, and nightlife in Cabarete, Sosúa, and Puerto Plata.",
      intro:
        "Beach clubs, rooftop parties, and weekend nightlife across the North Coast — find your next night out.",
    },
    es: {
      title: "Fiestas en Puerto Plata | POP Eventos",
      description:
        "Fiestas de reggaetón, pool parties, ladies night, beach clubs y vida nocturna en Cabarete, Sosúa y Puerto Plata.",
      intro:
        "Beach clubs, fiestas en azotea y vida nocturna de fin de semana en la Costa Norte.",
    },
    fr: {
      title: "Fêtes à Puerto Plata | POP Events",
      description:
        "Soirées reggaeton, pool parties, ladies night, beach clubs et nightlife à Cabarete, Sosúa et Puerto Plata.",
      intro:
        "Beach clubs, soirées sur les toits et nightlife du week-end sur toute la Côte Nord.",
    },
  },
  "food-drinks": {
    en: {
      title: "Food and drink in Puerto Plata | POP Events",
      description:
        "Food festivals, brunch markets, wine tastings, and gastronomic fairs on the Malecón and across Puerto Plata, Sosúa, and Cabarete.",
      intro:
        "Tasting events, food trucks, and culinary gatherings from the Malecón to Cabarete Bay.",
    },
    es: {
      title: "Comida y tragos en Puerto Plata | POP Eventos",
      description:
        "Festivales de comida, brunch, degustaciones y ferias gastronómicas en el Malecón, Puerto Plata, Sosúa y Cabarete.",
      intro:
        "Degustaciones, food trucks y encuentros culinarios desde el Malecón hasta la bahía de Cabarete.",
    },
    fr: {
      title: "Food et drinks à Puerto Plata | POP Events",
      description:
        "Festivals gastronomiques, brunchs, dégustations et foires culinaires sur le Malecón, à Puerto Plata, Sosúa et Cabarete.",
      intro:
        "Dégustations, food trucks et rendez-vous culinaires du Malecón à la baie de Cabarete.",
    },
  },
  festivals: {
    en: {
      title: "Festivals in Puerto Plata | POP Events",
      description:
        "Carnival, beach festivals, artisan fairs, and summer fests in Puerto Plata, Sosúa, and Cabarete on the North Coast.",
      intro:
        "Seasonal festivals, cultural celebrations, and community fairs across the Puerto Plata region.",
    },
    es: {
      title: "Festivales en Puerto Plata | POP Eventos",
      description:
        "Carnaval, festivales de playa, ferias artesanales y fiestas de verano en Puerto Plata, Sosúa y Cabarete.",
      intro:
        "Festivales de temporada, celebraciones culturales y ferias comunitarias en la región de Puerto Plata.",
    },
    fr: {
      title: "Festivals à Puerto Plata | POP Events",
      description:
        "Carnaval, festivals de plage, foires artisanales et fêtes d'été à Puerto Plata, Sosúa et Cabarete.",
      intro:
        "Festivals saisonniers, célébrations culturelles et foires locales dans la région de Puerto Plata.",
    },
  },
  dance: {
    en: {
      title: "Dance events in Puerto Plata | POP Events",
      description:
        "Bachata and salsa socials, dance classes, Latin workshops, and social dancing in Sosúa, Cabarete, and Puerto Plata.",
      intro:
        "Salsa nights at El Batey, bachata socials, and dance workshops across the North Coast.",
    },
    es: {
      title: "Baile en Puerto Plata | POP Eventos",
      description:
        "Sociales de bachata y salsa, clases de baile, talleres latinos y baile social en Sosúa, Cabarete y Puerto Plata.",
      intro:
        "Noches de salsa en El Batey, sociales de bachata y talleres de baile en la Costa Norte.",
    },
    fr: {
      title: "Danse à Puerto Plata | POP Events",
      description:
        "Soirées bachata et salsa, cours de danse, ateliers latins et danses sociales à Sosúa, Cabarete et Puerto Plata.",
      intro:
        "Soirées salsa à El Batey, sociales bachata et ateliers de danse sur la Côte Nord.",
    },
  },
  "health-wellness": {
    en: {
      title: "Yoga and wellness in Puerto Plata | POP Events",
      description:
        "Sunrise yoga on Kite Beach, wellness retreats, fitness bootcamps, and meditation events in Cabarete, Sosúa, and Puerto Plata.",
      intro:
        "Beach yoga, breathwork sessions, and wellness meetups from Kite Beach to downtown Sosúa.",
    },
    es: {
      title: "Yoga y wellness en Puerto Plata | POP Eventos",
      description:
        "Yoga al amanecer en Kite Beach, retiros wellness, bootcamps y meditación en Cabarete, Sosúa y Puerto Plata.",
      intro:
        "Yoga en la playa, sesiones de breathwork y encuentros wellness desde Kite Beach hasta Sosúa.",
    },
    fr: {
      title: "Yoga et wellness à Puerto Plata | POP Events",
      description:
        "Yoga au lever du soleil à Kite Beach, retraites wellness, bootcamps et méditation à Cabarete, Sosúa et Puerto Plata.",
      intro:
        "Yoga sur la plage, breathwork et rencontres wellness de Kite Beach à Sosúa.",
    },
  },
  performances: {
    en: {
      title: "Comedy and shows in Puerto Plata | POP Events",
      description:
        "Stand-up comedy, open mic nights, theater, poetry slams, and live performances in Sosúa, Cabarete, and Puerto Plata.",
      intro:
        "Open mic at El Batey, comedy nights, and live performances across the North Coast.",
    },
    es: {
      title: "Espectáculos en Puerto Plata | POP Eventos",
      description:
        "Stand-up comedy, open mic, teatro, poetry slam y shows en vivo en Sosúa, Cabarete y Puerto Plata.",
      intro:
        "Open mic en El Batey, noches de comedia y espectáculos en vivo en la Costa Norte.",
    },
    fr: {
      title: "Spectacles à Puerto Plata | POP Events",
      description:
        "Stand-up, open mic, théâtre, poetry slam et spectacles live à Sosúa, Cabarete et Puerto Plata.",
      intro:
        "Open mic à El Batey, soirées comédie et spectacles live sur la Côte Nord.",
    },
  },
  sports: {
    en: {
      title: "Sports and kite in Puerto Plata | POP Events",
      description:
        "Kite surfing, wing foil, pickup soccer, running races, and sports events in Cabarete, Sosúa, and Puerto Plata.",
      intro:
        "World-class kite surf at Kite Beach and local sports leagues across the North Coast.",
    },
    es: {
      title: "Deportes y kite en Puerto Plata | POP Eventos",
      description:
        "Kite surf, wing foil, fútbol pickup, carreras y eventos deportivos en Cabarete, Sosúa y Puerto Plata.",
      intro:
        "Kite surf de clase mundial en Kite Beach y ligas locales en la Costa Norte.",
    },
    fr: {
      title: "Sports et kite à Puerto Plata | POP Events",
      description:
        "Kite surf, wing foil, football pickup, courses et événements sportifs à Cabarete, Sosúa et Puerto Plata.",
      intro:
        "Kite surf de classe mondiale à Kite Beach et sports locaux sur la Côte Nord.",
    },
  },
  business: {
    en: {
      title: "Business events in Puerto Plata | POP Events",
      description:
        "Verified business workshops, trade fairs, and entrepreneur events in Cabarete, Sosúa, and Puerto Plata.",
      intro:
        "Industry gatherings and founder events across Puerto Plata’s North Coast — listed when we can verify them.",
    },
    es: {
      title: "Negocios en Puerto Plata | POP Eventos",
      description:
        "Talleres, ferias y eventos de emprendedores verificados en Cabarete, Sosúa y Puerto Plata.",
      intro:
        "Encuentros de industria y eventos para emprendedores en la Costa Norte — solo cuando podemos verificarlos.",
    },
    fr: {
      title: "Business à Puerto Plata | POP Events",
      description:
        "Ateliers, salons et événements entrepreneurs vérifiés à Cabarete, Sosúa et Puerto Plata.",
      intro:
        "Rassemblements professionnels et événements fondateurs sur la Côte Nord — listés seulement quand vérifiés.",
    },
  },
  culture: {
    en: {
      title: "Culture in Puerto Plata | POP Events",
      description:
        "Museum events, Fortaleza San Felipe tours, colonial heritage walks, and artisan fairs in Puerto Plata and the North Coast.",
      intro:
        "Museo del Ámbar, historic downtown walks, and cultural heritage events across Puerto Plata.",
    },
    es: {
      title: "Cultura en Puerto Plata | POP Eventos",
      description:
        "Eventos en museos, Fortaleza San Felipe, patrimonio colonial y ferias artesanales en Puerto Plata y la Costa Norte.",
      intro:
        "Museo del Ámbar, paseos por el centro histórico y eventos culturales en Puerto Plata.",
    },
    fr: {
      title: "Culture à Puerto Plata | POP Events",
      description:
        "Événements musées, Fortaleza San Felipe, patrimoine colonial et foires artisanales à Puerto Plata et sur la Côte Nord.",
      intro:
        "Museo del Ámbar, balades dans le centre historique et événements culturels à Puerto Plata.",
    },
  },
  adventure: {
    en: {
      title: "Adventure tours in Puerto Plata | POP Events",
      description:
        "Damajagua waterfall tours, Cayo Arena boat trips, Ocean World, snorkeling, and adventure excursions from Puerto Plata to Cabarete.",
      intro:
        "Waterfall hikes, island day trips, and outdoor adventures across the North Coast of the Dominican Republic.",
    },
    es: {
      title: "Excursiones en Puerto Plata | POP Eventos",
      description:
        "Tour Damajagua, Cayo Arena, Ocean World, snorkel y excursiones de aventura desde Puerto Plata hasta Cabarete.",
      intro:
        "Cascadas, excursiones en bote e aventuras al aire libre en la Costa Norte de República Dominicana.",
    },
    fr: {
      title: "Excursions à Puerto Plata | POP Events",
      description:
        "Damajagua, Cayo Arena, Ocean World, snorkeling et excursions d'aventure de Puerto Plata à Cabarete.",
      intro:
        "Randonnées aux cascades, excursions en bateau et aventures outdoor sur la Côte Nord de RD.",
    },
  },
  halloween: {
    en: {
      title: "Halloween parties near me in Puerto Plata | POP Events",
      description:
        "Halloween parties near you on the North Coast — costume nights, haunted events, and club Halloween across Puerto Plata, Sosúa, and Cabarete.",
      intro:
        "Costume contests, club nights, and family Halloween plans from Sosúa to Cabarete.",
    },
    es: {
      title: "Fiestas de Halloween cerca de Puerto Plata | POP Eventos",
      description:
        "Fiestas de Halloween cerca de ti en la Costa Norte — disfraces, noches de terror y club en Puerto Plata, Sosúa y Cabarete.",
      intro:
        "Concursos de disfraces, noches de club y planes familiares de Halloween de Sosúa a Cabarete.",
    },
    fr: {
      title: "Fêtes d'Halloween près de Puerto Plata | POP Events",
      description:
        "Fêtes d'Halloween près de vous sur la Côte Nord — costumes, nuits hantées et clubs à Puerto Plata, Sosúa et Cabarete.",
      intro:
        "Concours de costumes, soirées club et Halloween en famille de Sosúa à Cabarete.",
    },
  },
  christmas: {
    en: {
      title: "Christmas & New Year events near me in Puerto Plata | POP Events",
      description:
        "Christmas, New Year’s Eve, and Navidad on the North Coast — markets, lights, NYE parties, and Reyes Magos across Puerto Plata, Sosúa, and Cabarete.",
      intro:
        "Holiday markets, tree lightings, New Year’s Eve nights, and festive bills from Sosúa to Cabarete through Día de Reyes.",
    },
    es: {
      title: "Eventos de Navidad y Año Nuevo cerca de Puerto Plata | POP Eventos",
      description:
        "Navidad y Año Nuevo en la Costa Norte — mercados, luces, fiestas de fin de año y Reyes Magos en Puerto Plata, Sosúa y Cabarete.",
      intro:
        "Mercados navideños, encendido de luces, noches de Año Nuevo y fiestas de Sosúa a Cabarete hasta Reyes.",
    },
    fr: {
      title: "Événements de Noël & Nouvel An près de Puerto Plata | POP Events",
      description:
        "Noël, Nouvel An et Navidad sur la Côte Nord — marchés, illuminations, réveillons et Rois mages à Puerto Plata, Sosúa et Cabarete.",
      intro:
        "Marchés de Noël, illuminations, réveillons du Nouvel An et soirées festives de Sosúa à Cabarete jusqu’aux Rois.",
    },
  },
};

export function getCategorySeo(
  locale: Locale,
  categoryId: EventCategory,
): CategorySeoCopy {
  return CATEGORY_SEO[categoryId][locale] ?? CATEGORY_SEO[categoryId].en;
}
