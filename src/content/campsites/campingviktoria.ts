import type { CampsiteConfig } from "../types";

const IMG = "/campsites/campingviktoria";

const campingviktoria: CampsiteConfig = {
  name: "Camping Viktoria",
  shortName: "Viktoria",
  slug: "campingviktoria",
  ort: "Wald im Pinzgau",
  region: "Salzburger Pinzgau",
  brandKind: "Camping seit 1968",
  regionLong: "Wald im Pinzgau · Nationalpark Hohe Tauern · Salzburg",

  heroVariant: "center",

  claim: "Alpencamping seit 1968 — mitten im Nationalpark Hohe Tauern",
  claimEmphasis: "Nationalpark Hohe Tauern",
  intro:
    "Ein kleiner, familiengeführter Campingplatz in Wald im Pinzgau — umgeben von der 3.000er-Bergkulisse der Hohen Tauern und nur wenige Minuten von den Krimmler Wasserfällen. Hier campst du seit 1968 bei der Familie Kaserer.",

  statement: {
    text: "Bei uns stehst du nicht am Wasser, sondern mittendrin in den Bergen — 3.000er ringsum, saftige Almen vor dem Vorzelt.",
    emphasis: "mittendrin in den Bergen",
  },

  pillars: [
    {
      title: "Echtes Alpencamping",
      text: "Ebene Wiesenplätze mit Blick auf die Pinzgauer Grasberge und die 3.000er-Gipfel der Hohen Tauern ringsum.",
      image: { src: `${IMG}/gallery-8a469a76a7.webp`, alt: "Wohnmobil auf der Wiese am Camping Viktoria mit Bergkulisse im Morgenlicht" },
    },
    {
      title: "Klein & familiengeführt",
      text: "Seit 1968 in Familienhand: das blaue Haus an der Lahn 46, persönlich geführt von der Familie Kaserer.",
      image: { src: `${IMG}/gallery-c67c7c0998.webp`, alt: "Das blaue Empfangsgebäude des Camping Viktoria vor dem Bergpanorama" },
    },
    {
      title: "Platz für Zelt, Van & Motorrad",
      text: "Ob Zelt, Wohnmobil, Camper oder Motorrad am Gerlospass — bei uns findest du den passenden Stellplatz auf der Wiese.",
      image: { src: `${IMG}/gallery-ab16ec4699.webp`, alt: "Wiesenstellplätze mit Zelten und Motorrädern am Camping Viktoria" },
    },
  ],

  usps: [
    "Familiär seit 1968",
    "Im Nationalpark Hohe Tauern",
    "Motorradfreundlich",
    "WLAN gratis",
    "Hunde willkommen",
    "Tauernradweg am Platz",
  ],

  trust: {
    heading: "Klein, fein — und seit Generationen in Familienhand",
    headingEmphasis: "Generationen",
    intro:
      "Persönliche Betreuung, Sauberkeit und eine ruhige, gemütliche Atmosphäre: Die Familie Kaserer führt den Platz seit 1968 selbst — kein Dauercamping, keine Massen, dafür echte Pinzgauer Gastfreundschaft.",
  },

  awards: [],

  saison: { von: "April", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/gallery-fce745f6b8.webp`, alt: "Einfahrt zum Camping Viktoria in Wald im Pinzgau mit Fahnen, blauem Haus und grüner Bergkulisse" },
  },

  camping: {
    heading: "Dein Platz an der Lahn 46",
    intro:
      "Saubere Sanitäranlagen, Strom, gratis WLAN und ein gemütlicher Aufenthaltsraum — alles, was du für entspannte Campingtage zwischen den Bergen brauchst.",
    features: [
      {
        title: "Van, Wohnmobil & Dachzelt",
        text: "Eigene Tagespreise für VW-Bus, Campervan und Auto mit Dachzelt — unkompliziert anreisen und einfach stehen bleiben.",
        image: { src: `${IMG}/gallery-2ab12acfbb.webp`, alt: "VW-Campervan mit Aufstelldach auf dem Wiesenstellplatz vor verschneiten Bergen am Camping Viktoria" },
      },
      {
        title: "Stellplätze auf der Wiese",
        text: "Ebene, gepflegte Wiesenplätze mit Stromanschluss (€ 6 pro Tag, pauschal) — und Bergblick in fast jede Richtung.",
        image: { src: `${IMG}/gallery-174a64a744.webp`, alt: "Wiesenstellplätze mit Wohnmobilen und Zelten unter Bäumen am Camping Viktoria" },
      },
      {
        title: "Zelten unter Bäumen",
        text: "Schattige Zeltwiese mit eigenen Tarifen für kleine, große und extra große Zelte — ideal für Wanderer und Radler.",
        image: { src: `${IMG}/gallery-fb80154695.webp`, alt: "Zelte und Vorzelte unter Bäumen auf der Zeltwiese am Camping Viktoria" },
      },
      {
        title: "Motorradfreundlich",
        text: "Direkt am Gerlospass gelegen: ein beliebter Ausgangspunkt für Biker, die kurvenreiche Bergstrecken lieben.",
        image: { src: `${IMG}/gallery-4aabe658d5.webp`, alt: "Wohnwagen und Motorräder im Morgenlicht auf den Stellplätzen des Camping Viktoria" },
      },
      {
        title: "Aufenthaltsraum & Terrasse",
        text: "Gemütlicher Aufenthaltsraum mit Kabel-TV und Kühlschrank, dazu Waschmaschine und Trockner direkt am Platz.",
        image: { src: `${IMG}/gallery-99779f8004.webp`, alt: "Außenbereich und Aufenthaltszone am Camping Viktoria mit Bäumen und grüner Wiese" },
      },
      {
        title: "Empfang & Service",
        text: "Persönliche Anmeldung, gratis WLAN und auf Wunsch Brötchen- sowie Essens-Lieferservice direkt an deinen Platz.",
        image: { src: `${IMG}/gallery-1b47edfdf3.webp`, alt: "Das blaue Empfangsgebäude mit Terrasse und Bergblick am Camping Viktoria" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Rundherum: Wasserfälle, Smaragde & Berge",
    intro:
      "Die berühmtesten Ziele der Hohen Tauern liegen direkt vor der Tür — vom Naturschauspiel bis zum Familienausflug.",
    items: [
      {
        title: "Krimmler Wasserfälle",
        text: "Die höchsten Wasserfälle Europas, nur wenige Minuten entfernt — und ein anerkanntes Heilvorkommen für Allergiker und Asthmatiker.",
        image: { src: `${IMG}/gallery-76a4a02b5d.webp`, alt: "Die tosenden Krimmler Wasserfälle in den Hohen Tauern" },
      },
      {
        title: "Habachtal & Smaragdweg",
        text: "Europas einziges Smaragdvorkommen: Auf dem familienfreundlichen Smaragdweg darfst du selbst nach Steinen schürfen.",
        image: { src: `${IMG}/gallery-41adeaf4f9.webp`, alt: "Das Habachtal mit Bergbach und Gletscherkulisse bei Bramberg" },
      },
      {
        title: "Nationalpark Hohe Tauern",
        text: "Einer der größten Nationalparks Europas — Hochgebirge, blühende Almen und Wanderwege für jedes Niveau.",
        image: { src: `${IMG}/gallery-07e9115db5.webp`, alt: "Blühende Almwiese mit Gletscher im Nationalpark Hohe Tauern" },
      },
      {
        title: "Kristallbad Wald",
        text: "Über 30 °C warmes Badewasser, Innen- und Außenbecken und eine 50 Meter lange Riesenrutsche — mitten im Ort.",
        image: { src: `${IMG}/gallery-7bbdb08419.webp`, alt: "Das Kristallbad in Wald im Pinzgau aus der Luft" },
      },
      {
        title: "Mountaincart & Rutschenweg",
        text: "In der Wildkogelarena sausen dreirädrige Carts über rund 4 Kilometer ins Tal — Wiederholungsfahrten garantiert.",
        image: { src: `${IMG}/gallery-06a63b524a.webp`, alt: "Mountaincarts auf der Strecke am Wildkogel mit Bergpanorama" },
      },
      {
        title: "Wandern & Bergtouren",
        text: "Hüttentouren rund um den Großvenediger, dazu führt der Tauernradweg direkt am Campingplatz vorbei.",
        image: { src: `${IMG}/gallery-3aa8e13de6.webp`, alt: "Wanderer mit Blick über ein Hochtal im Nationalpark Hohe Tauern" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg an die Lahn 46",
    modes: [
      {
        title: "Mit dem Auto / Wohnmobil",
        text: "Über die A 12 bis Abfahrt Kufstein Süd, dann via St. Johann, Kitzbühel und Pass Thurn auf die B 165 nach Wald — das blaue Gebäude liegt direkt an der Straße.",
      },
      {
        title: "Über Zillertal & Gerlospass",
        text: "Aus Tirol über die B 169 bis Zell am Ziller und weiter über Hainzenberg und den Gerlospass (B 165) nach Wald im Pinzgau.",
      },
      {
        title: "Über die A 10 Tauernautobahn",
        text: "Von Salzburg über Werfen, Zell am See und Mittersill auf der B 168 und B 165 bequem bis nach Wald im Pinzgau.",
      },
    ],
  },

  galerie: {
    heading: "Sommer an der Lahn 46",
    headingEmphasis: "Sommer",
    intro:
      "Das blaue Haus, die Wiesenplätze und die Berge ringsum — ein paar Eindrücke vom Camping Viktoria in Wald im Pinzgau.",
    tag: "April bis Oktober",
    moreCount: 12,
    images: [
      { src: `${IMG}/gallery-12ca393be5.webp`, alt: "Das blaue Camping-Viktoria-Gebäude mit Schild und schneebedeckten Hohen-Tauern-Gipfeln" },
      { src: `${IMG}/gallery-22e5857442.webp`, alt: "Fassade des Camping Viktoria mit Schriftzug und Pinzgauer Wappen" },
      { src: `${IMG}/gallery-3be076a2b3.webp`, alt: "Einfahrt und Platzweg am Camping Viktoria mit Wohnmobil und Blick ins Tal" },
      { src: `${IMG}/gallery-5537d69c49.webp`, alt: "Das Kristallbad Wald — großes Hallenbad mit Glasfront, Smaragdschmuck und Bergblick" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz an der Lahn 46",
    headingEmphasis: "deinen Platz",
    intro:
      "Wähle Zeitraum und Personen — die Familie Kaserer meldet sich persönlich mit deiner Verfügbarkeit. Keine Anzahlung nötig.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise pro Tag für 2 Personen — Stellplätze inkl. Strompauschale (€ 6), Zeltplatz ohne Strom. Zzgl. Ortstaxe € 2,95 pro Person/Tag · Hund € 4. Original-Preisliste: pro Person und Tag, Sommer 2026.",
    highlight: {
      title: "Keine Anzahlung, keine Stornogebühr",
      text: "Du zahlst erst vor Ort — Barzahlung oder QR-Überweisung, keine Kartenzahlung.",
    },
    categories: [
      { id: "wohnmobil", label: "Wohnmobil", perNight: 39, perExtraGuest: 11 },
      { id: "wohnwagen", label: "Wohnwagen & Auto", perNight: 41, perExtraGuest: 11 },
      { id: "van", label: "Van & Dachzelt", perNight: 37, perExtraGuest: 11 },
      { id: "zelt", label: "Zeltplatz", perNight: 30, perExtraGuest: 11 },
    ],
  },

  kontakt: {
    coords: { lat: 47.242125, lng: 12.211114 },
    tel: "+43 (0)664 / 32 63 528",
    telHref: "tel:+436643263528",
    mail: "campingviktoria@yahoo.com",
    facebook: "https://www.facebook.com/profile.php?id=100080422674698&locale=de_DE",
    adresse: "Lahn 46 · 5742 Wald im Pinzgau · Salzburg",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Service", href: "#camping" },
    ]},
    { label: "Region & Aktiv", href: "#aktivitaeten" },
    { label: "Preise & Anreise", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default campingviktoria;
