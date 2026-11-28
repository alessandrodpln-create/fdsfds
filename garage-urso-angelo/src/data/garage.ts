export const GARAGE = {
  name: "Garage Urso Angelo",
  shortName: "Urso Angelo",
  city: "Farciennes",
  addressLine: "Rue de Lambusart 79/B",
  postalCity: "6240 Farciennes",
  country: "Belgique",
  fullAddress: "Rue de Lambusart 79/B, 6240 Farciennes (Belgique)",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rue+de+Lambusart+79%2FB%2C+6240+Farciennes%2C+Belgique",
  phoneDisplay: "071 40 10 97",
  phoneHref: "tel:+3271401097",
  rating: "4,8/5",
  reviewsCount: "plus de 50 avis",
} as const;

export const OPENING_HOURS = [
  { days: "Lundi à Vendredi", hours: "08h30 – 12h30 et 13h00 – 18h00", closed: false },
  { days: "Samedi", hours: "08h30 – 12h30", closed: false },
  { days: "Dimanche", hours: "Fermé", closed: true },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  included: readonly string[];
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "entretien",
    title: "Entretien complet & vidange",
    shortDescription:
      "Petit et grand entretien toutes marques dans le respect du carnet constructeur.",
    detailedDescription:
      "Nous réalisons vos entretiens périodiques avec des huiles et pièces conformes aux préconisations constructeur afin de préserver la fiabilité et la longévité de votre moteur.",
    included: [
      "Vidange moteur et remplacement du filtre à huile",
      "Contrôle et remplacement des filtres à air, habitacle et carburant",
      "Vérification complète des niveaux, courroies, éclairage et batterie",
      "Remise à zéro de l'indicateur d'entretien",
    ],
  },
  {
    id: "mecanique",
    title: "Réparations mécaniques",
    shortDescription:
      "Intervention soignée sur embrayage, distribution, échappement et organes moteur.",
    detailedDescription:
      "De la panne imprévue à l'usure normale, nous identifions précisément l'origine du problème avant d'intervenir et vous expliquons chaque réparation en toute clarté.",
    included: [
      "Kit de distribution et pompe à eau",
      "Embrayage, volant moteur et boîte de vitesses",
      "Suspension, amortisseurs, rotules et cardans",
      "Alternateur, démarreur et circuit de refroidissement",
    ],
  },
  {
    id: "freinage",
    title: "Système de freinage",
    shortDescription:
      "Contrôle, remplacement des disques, plaquettes et purge du liquide de frein.",
    detailedDescription:
      "Un freinage efficace est essentiel pour votre sécurité au quotidien. Nous contrôlons l'ensemble du circuit et montons des composants fiables et durables.",
    included: [
      "Remplacement des plaquettes et disques avant / arrière",
      "Contrôle des étriers, flexibles et frein de stationnement",
      "Purge et renouvellement du liquide de frein",
      "Essai routier de vérification après montage",
    ],
  },
  {
    id: "pneus",
    title: "Pneus & équilibrage",
    shortDescription:
      "Montage, équilibrage, permutation saisonnière été/hiver et réparation de crevaison.",
    detailedDescription:
      "Nous vous conseillons sur le choix des pneumatiques adaptés à votre véhicule et à vos trajets, avec un montage soigné sur jantes acier ou alliage.",
    included: [
      "Montage et équilibrage précis des pneus été, hiver et 4 saisons",
      "Permutation saisonnière et contrôle de l'usure",
      "Réparation de crevaison lorsque la structure le permet",
      "Vérification des valves et de la pression",
    ],
  },
  {
    id: "climatisation",
    title: "Climatisation",
    shortDescription:
      "Recharge, recherche de fuites et assainissement du circuit de climatisation.",
    detailedDescription:
      "Une climatisation bien entretenue garantit votre confort en été comme un désembuage rapide en hiver. Nous assurons l'entretien complet de votre circuit.",
    included: [
      "Contrôle de pression et recharge en gaz réfrigérant",
      "Détection des fuites et vérification du compresseur",
      "Remplacement du filtre d'habitacle",
      "Traitement antibactérien contre les mauvaises odeurs",
    ],
  },
  {
    id: "diagnostic",
    title: "Diagnostic électronique",
    shortDescription:
      "Lecture des codes défauts, recherche de panne et effacement des témoins tableau de bord.",
    detailedDescription:
      "Un témoin moteur, ABS ou airbag allumé ? Notre valise de diagnostic multimarque nous permet de cibler rapidement l'anomalie électronique ou mécanique.",
    included: [
      "Lecture approfondie des calculateurs toutes marques",
      "Analyse des capteurs, vannes EGR, FAP et injection",
      "Recherche de panne électrique et contrôle de charge",
      "Explication claire du diagnostic avant toute intervention",
    ],
  },
  {
    id: "controle-technique",
    title: "Préparation au contrôle technique",
    shortDescription:
      "Vérification des points critiques avant votre passage en station de contrôle technique.",
    detailedDescription:
      "Évitez une carte rouge inutile grâce à un contrôle préventif complet de votre véhicule avant votre rendez-vous au contrôle technique belge.",
    included: [
      "Contrôle du freinage, des pneus, de l'éclairage et du réglage des phares",
      "Inspection des trains roulants, silentblocs et fuites éventuelles",
      "Vérification des émissions et des témoins tableau de bord",
      "Remise en ordre ciblée en cas de remarque ou de revisite",
    ],
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Noté 4,8/5 par plus de 50 clients",
    description:
      "Une réputation bâtie sur la durée à Farciennes et dans la région de Charleroi grâce au bouche-à-oreille et à la fidélité de nos clients.",
  },
  {
    title: "Sérieux et diagnostic honnête",
    description:
      "Nous réparons uniquement ce qui est nécessaire et nous vous expliquons clairement l'état de votre véhicule avant d'engager les travaux.",
  },
  {
    title: "Tarifs justes et sans surprise",
    description:
      "Des prix corrects, cohérents avec la qualité des pièces montées et le temps réel passé sur votre voiture.",
  },
  {
    title: "Travail soigné toutes marques",
    description:
      "Un atelier indépendant équipé pour entretenir et réparer les citadines, berlines et utilitaires légers avec rigueur.",
  },
] as const;