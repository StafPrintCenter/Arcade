import type { ArcadeProfile, GameId } from "./types";

export const STORAGE_KEY = "spc_arcade_profile";

export const LEVELS: Array<{ level: number; xp: number; title: string }> = [
  { level: 1, xp: 0, title: "Stagiaire Studio" },
  { level: 2, xp: 1500, title: "Assistant PAO" },
  { level: 3, xp: 4000, title: "Technicien PAO" },
  { level: 4, xp: 10000, title: "Infographiste Senior" },
  { level: 5, xp: 25500, title: "Chef de Fabrication" },
  { level: 6, xp: 60000, title: "Directeur Artistique" },
  { level: 7, xp: 150000, title: "Légende STAF" },
];

export function levelFromXP(xp: number) {
  let current = LEVELS[0]!;
  for (const l of LEVELS) if (xp >= l.xp) current = l;
  const next = LEVELS.find((l) => l.xp > xp);
  const span = next ? next.xp - current.xp : 1;
  const progress = next ? Math.min(100, Math.round(((xp - current.xp) / span) * 100)) : 100;
  return { ...current, next, progress };
}

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  rarity: "commun" | "rare" | "legendaire";
}

export const BADGES: BadgeDef[] = [
  {
    id: "first-print",
    name: "Premier Tirage",
    description: "Terminer une première partie",
    rarity: "commun",
  },
  {
    id: "maitre-cmjn",
    name: "Maître CMJN",
    description: "Réussir un Color Match parfait",
    rarity: "rare",
  },
  {
    id: "pixel-perfect",
    name: "Pixel Perfect",
    description: "Valider 5 BAT sans erreur",
    rarity: "rare",
  },
  {
    id: "bat-clean",
    name: "BAT Impeccable",
    description: "Terminer Prepress Master sans pénalité",
    rarity: "rare",
  },
  {
    id: "directeur-agence",
    name: "Directeur d'Agence",
    description: "Atteindre 80 de réputation en simulation",
    rarity: "rare",
  },
  {
    id: "millionnaire",
    name: "Trésorier",
    description: "Dépasser 2 000 000 FCFA de chiffre d'affaires",
    rarity: "rare",
  },
  {
    id: "escape-artist",
    name: "Escape Artist",
    description: "Terminer Print & Web Quest",
    rarity: "rare",
  },
  {
    id: "sans-indice",
    name: "Sans Indice",
    description: "Finir la Quest sans aucun indice",
    rarity: "legendaire",
  },
  {
    id: "serie-10",
    name: "Série de 10",
    description: "10 micro-défis réussis d'affilée",
    rarity: "legendaire",
  },
  {
    id: "legende-staf",
    name: "Légende STAF",
    description: "Atteindre le niveau 7",
    rarity: "legendaire",
  },
  {
    id: "webmaster",
    name: "Webmaster",
    description: "Livrer un site parfait en simulation",
    rarity: "rare",
  },
  {
    id: "oeil-de-lynx",
    name: "Œil de Lynx",
    description: "Trouver toutes les erreurs d'une composition",
    rarity: "rare",
  },
  {
    id: "pixel-artiste",
    name: "Pixel Artiste",
    description: "Reproduire une image en 16x16 ou plus",
    rarity: "legendaire",
  },
  {
    id: "detourage-pro",
    name: "Détourage Pro",
    description: "Réussir un détourage sans bavure",
    rarity: "rare",
  },
];

export interface GameDef {
  id: GameId;
  name: string;
  tagline: string;
  description: string;
  rules: string[];
  objective: string;
  learning: string;
  category: string;
  difficulty: "Facile" | "Moyen" | "Difficile";
  accent: string;
  icon:
  | "printer"
  | "building"
  | "puzzle"
  | "target"
  | "layout"
  | "palette"
  | "search"
  | "grid"
  | "shapes"
  | "eraser";
}

export const GAMES: GameDef[] = [
  {
    id: "printingMaster",
    name: "Printing & Prepress Master",
    tagline: "Inspectez les fichiers clients et validez le BAT avant tirage.",
    description:
      "Vous recevez quatre commandes dont les caractéristiques techniques sont parfois incompatibles avec une impression correcte. Analysez la résolution, le profil colorimétrique, les fonds perdus, les textes et le support avant de signer le bon à tirer.",
    rules: [
      "Lisez le brief et les spécifications de chaque fichier client.",
      "Sélectionnez uniquement les corrections réellement nécessaires, puis validez le BAT.",
      "Une correction oubliée ou inutile réduit le score ; quatre fichiers composent une session.",
    ],
    objective:
      "Valider un maximum de BAT sans erreur et obtenir au moins trois fichiers parfaits pour réussir la mission.",
    learning:
      "Contrôle prépresse, résolution, CMJN, fonds perdus, vectorisation, surimpression et choix du support.",
    category: "Expertise Prépresse",
    difficulty: "Moyen",
    accent: "primary",
    icon: "printer",
  },
  {
    id: "studioManager",
    name: "STAF Studio Manager",
    tagline: "Gérez l'agence sur 30 jours : contrats, équipe, budget, réputation.",
    description:
      "Pendant trente jours, vous dirigez un studio qui doit produire sans épuiser sa trésorerie. Les contrats occupent des spécialistes pendant plusieurs jours : recruter ou investir dans une machine améliore la capacité, mais chaque décision coûte cher.",
    rules: [
      "Acceptez les contrats seulement si un membre de l'équipe possédant la bonne compétence est libre.",
      "Passez au jour suivant pour livrer les productions, encaisser les règlements et payer les charges.",
      "Recrutez ou améliorez la cadence sans laisser la trésorerie devenir incontrôlable.",
    ],
    objective:
      "Terminer les 30 jours avec une réputation d'au moins 55 et une trésorerie positive.",
    learning:
      "Planification de production, gestion d'équipe, trésorerie, investissement et réputation d'une agence.",
    category: "Simulation / Tycoon",
    difficulty: "Difficile",
    accent: "rare",
    icon: "building",
  },
  {
    id: "webQuest",
    name: "Print & Web Quest",
    tagline: "Escape game : 3 énigmes, un chrono, un client VIP impatient.",
    description:
      "Un projet VIP mêle identité visuelle, intégration web et découpe vectorielle. Chaque énigme résolue ouvre la salle suivante ; les mauvaises réponses coûtent vingt secondes et les indices diminuent le score final.",
    rules: [
      "Résolvez les trois étapes dans l'ordre avant la fin des quinze minutes.",
      "Saisissez une valeur ou choisissez la correction technique appropriée, puis déverrouillez la salle.",
      "Utilisez un indice seulement si nécessaire : chacun retire 80 points au score.",
    ],
    objective:
      "Livrer les trois énigmes le plus rapidement possible, avec le moins d'erreurs et d'indices.",
    learning:
      "Codes couleur, alignement Flexbox et préparation d'un tracé CutContour pour la découpe.",
    category: "Énigmes / Aventure",
    difficulty: "Moyen",
    accent: "success",
    icon: "puzzle",
  },
  {
    id: "skillArcade",
    name: "Skill Badges & Arcade",
    tagline: "Micro-défis rapides : couleur, typographie, mise en page.",
    description:
      "Neuf micro-défis alternent reproduction colorimétrique, reconnaissance typographique chronométrée et composition selon la règle des tiers. Les bonnes réponses construisent une série ; une erreur la remet à zéro.",
    rules: [
      "Ajustez les quatre curseurs CMJN pour vous approcher de la teinte cible.",
      "Identifiez la famille de la police affichée avant la fin des trois secondes.",
      "Placez le titre, le visuel et le bouton dans les zones attendues de la grille.",
    ],
    objective: "Dépasser 400 points et réaliser la plus longue série de réponses réussies.",
    learning:
      "Perception des couleurs CMJN, familles typographiques, hiérarchie et équilibre d'une mise en page.",
    category: "Arcade / Réflexes",
    difficulty: "Facile",
    accent: "primary",
    icon: "target",
  },
  {
    id: "webBuilder",
    name: "Web Builder Simulator",
    tagline: "Composez un site client : structure, couleurs, typo, CTA et responsive.",
    description:
      "Une boulangerie vous confie son site vitrine. À chaque étape, vous arbitrez entre une décision professionnelle et des raccourcis séduisants mais inefficaces : arborescence, structure, palette, typographie, mobile, performance et référencement.",
    rules: [
      "Lisez la question puis choisissez une seule réponse pour chaque étape du projet.",
      "Comparez le retour affiché après votre choix pour comprendre ses conséquences.",
      "Les décisions les plus pertinentes rapportent 20 points ; la session se termine par la livraison du site.",
    ],
    objective:
      "Atteindre au moins 70 % de qualité et viser un site parfait pour décrocher le badge Webmaster.",
    learning:
      "Arborescence, parcours utilisateur, contraste, typographie, responsive, performance et bases du SEO.",
    category: "Simulation Web",
    difficulty: "Moyen",
    accent: "primary",
    icon: "layout",
  },
  {
    id: "visualCreator",
    name: "Visuel Express",
    tagline: "Créez un visuel simple : format, fond, hiérarchie du texte et logo.",
    description:
      "À partir d'un brief promotionnel différent à chaque partie, composez un support de communication simple. L'aperçu réagit immédiatement à vos choix de format, de fond, de hiérarchie, de couleur d'accent et de placement du logo.",
    rules: [
      "Choisissez une option dans chacune des cinq catégories de réglage.",
      "Observez l'aperçu et privilégiez la lisibilité, la cohérence et les marges de sécurité.",
      "Lorsque les cinq réglages sont faits, livrez le visuel pour recevoir votre note sur 100.",
    ],
    objective:
      "Obtenir au moins 80 points en réalisant un visuel clair, équilibré et fidèle à la charte.",
    learning:
      "Choix du format, hiérarchie du message, contraste, accent chromatique et zone de protection du logo.",
    category: "Création Graphique",
    difficulty: "Facile",
    accent: "success",
    icon: "palette",
  },
  {
    id: "errorHunt",
    name: "Chasse aux Erreurs",
    tagline: "Repérez alignements, contrastes, hiérarchies et couleurs incohérentes.",
    description:
      "Une affiche commerciale contient entre trois et cinq défauts volontairement introduits. Ils peuvent toucher le titre, les alignements, le contraste, la hiérarchie du prix, les marges du logo, la couleur de la pastille, le bouton ou les mentions légales.",
    rules: [
      "Cliquez sur chaque zone qui vous semble fautive ; un second clic retire votre sélection.",
      "Évitez les faux positifs : chaque zone correcte signalée coûte des points.",
      "Validez votre analyse pour révéler les défauts et lire leur explication.",
    ],
    objective:
      "Trouver tous les défauts sans signaler aucune zone correcte pour remporter le badge Œil de Lynx.",
    learning:
      "Audit visuel, alignement, contraste, hiérarchie, cohérence chromatique et lisibilité des informations.",
    category: "Œil du Graphiste",
    difficulty: "Moyen",
    accent: "rare",
    icon: "search",
  },
  {
    id: "pixelArt",
    name: "Pixel Reproduction",
    tagline: "Reproduisez l'image modèle case par case : 8x8, 16x16 ou 32x32.",
    description:
      "Un motif géométrique aléatoire apparaît à gauche et une grille vide à droite. Choisissez une couleur puis cliquez ou glissez sur les cases pour reproduire fidèlement le modèle, du format rapide 8×8 à l'exigeant 32×32.",
    rules: [
      "Choisissez d'abord une taille de grille : facile, moyen ou expert.",
      "Sélectionnez une couleur de la palette, puis peignez les cases de votre reproduction.",
      "La correspondance est calculée en direct ; terminez lorsque le dessin vous semble fidèle.",
    ],
    objective:
      "Atteindre au moins 85 % de correspondance ; 90 % en 16×16 ou 32×32 débloque Pixel Artiste.",
    learning:
      "Précision, observation spatiale, reproduction de motifs, patience et lecture d'une grille.",
    category: "Précision / Patience",
    difficulty: "Difficile",
    accent: "primary",
    icon: "grid",
  },
  {
    id: "logoSteps",
    name: "Logo Rebuild",
    tagline: "Remettez dans l'ordre les étapes de création d'un logo fictif.",
    description:
      "Deux marques fictives vous confient leur identité visuelle. Les cartes mélangent les véritables étapes d'un processus professionnel et deux mauvaises pratiques : construisez une méthode complète, du brief initial jusqu'aux fichiers livrés.",
    rules: [
      "Cliquez les cartes disponibles pour les ajouter à votre processus dans l'ordre souhaité.",
      "Cliquez une carte déjà placée pour la retirer et corrigez votre sélection avant validation.",
      "Ne placez pas les cartes pièges ; une étape bien positionnée rapporte 20 points.",
    ],
    objective:
      "Obtenir au moins 70 % du score maximal sur les deux briefs en respectant tout le processus.",
    learning:
      "Recherche, croquis, vectorisation, grille, tests de lisibilité, déclinaisons et livraison d'un logo.",
    category: "Méthode / Branding",
    difficulty: "Moyen",
    accent: "success",
    icon: "shapes",
  },
  {
    id: "backEraser",
    name: "Back Eraser",
    tagline: "Détourez le sujet : effacez l'arrière-plan sans mordre sur le sujet.",
    description:
      "Un sujet orange est posé sur un fond coloré différent à chaque session. Avec trois tailles de gomme, effacez tout l'arrière-plan sans toucher la silhouette : chaque case du sujet effacée compte comme une bavure et pénalise fortement le score.",
    rules: [
      "Choisissez une gomme fine pour les contours ou large pour les zones ouvertes.",
      "Cliquez ou glissez sur les cases du fond pour les rendre transparentes.",
      "Validez le détourage quand le fond est retiré et que le sujet est intact.",
    ],
    objective:
      "Effacer au moins 90 % du fond sans bavure ; 95 % sans toucher le sujet débloque Détourage Pro.",
    learning:
      "Précision du détourage, choix de l'outil, contrôle des contours et préparation d'un visuel détouré.",
    category: "Retouche Photo",
    difficulty: "Facile",
    accent: "rare",
    icon: "eraser",
  },
];

export const GENDERS: Array<{ id: import("./types").Gender; label: string; emoji: string }> = [
  { id: "homme", label: "Homme", emoji: "♂️" },
  { id: "femme", label: "Femme", emoji: "♀️" },
];

/** Modificateurs Fitzpatrick (teinte de peau). */
export const SKIN_TONES: Array<{ id: string; label: string; modifier: string }> = [
  { id: "clair", label: "Clair", modifier: "\u{1F3FB}" },
  { id: "moyen-clair", label: "Moyen clair", modifier: "\u{1F3FC}" },
  { id: "moyen", label: "Moyen", modifier: "\u{1F3FD}" },
  { id: "mat", label: "Mat", modifier: "\u{1F3FE}" },
  { id: "fonce", label: "Foncé", modifier: "\u{1F3FF}" },
];

/** Visages/personnes de base, déclinés selon le sexe choisi. */
export const AVATAR_BASES: Record<import("./types").Gender, string[]> = {
  homme: ["👨", "👦", "🧔", "👴", "👨‍🦰", "👨‍🦱", "👨‍🦳", "👨‍🎨", "👨‍💻", "👨‍🏭"],
  femme: ["👩", "👧", "👵", "👩‍🦰", "👩‍🦱", "👩‍🦳", "👩‍🎨", "👩‍💻", "👩‍🏭", "💁‍♀️"],
};

/** Applique un modificateur de teinte juste après le premier point de code. */
export function withSkinTone(base: string, modifier: string) {
  const points = [...base];
  if (!points.length) return base;
  return points[0]! + modifier + points.slice(1).join("");
}

export const AVATARS = AVATAR_BASES["homme"];

export const DEFAULT_PROFILE: ArcadeProfile = {
  nickname: "Joueur STAF",
  gender: "homme",
  avatar: "🎮",
  skinTone: "moyen",
  city: "Ma Ville",
  onboarded: false,
  termsAcceptedAt: null,
  totalXP: 0,
  level: 1,
  unlockedTitle: LEVELS[0]!.title,
  unlockedBadges: [],
  gamesData: {
    printingMaster: { highScore: 0, levelsCompleted: 0 },
    studioManager: { maxReputation: 0, totalRevenue: 0, bestRunDays: 0 },
    webQuest: { completedChapters: [], bestTimeSeconds: 0 },
    skillArcade: { minigamesPlayed: 0, bestStreak: 0 },
    webBuilder: { bestScore: 0, played: 0 },
    visualCreator: { bestScore: 0, played: 0 },
    errorHunt: { bestScore: 0, played: 0 },
    pixelArt: { bestScore: 0, played: 0 },
    logoSteps: { bestScore: 0, played: 0 },
    backEraser: { bestScore: 0, played: 0 },
  },
  history: [],
};

export function formatFCFA(value: number) {
  return `${Math.round(value).toLocaleString("fr-FR")} FCFA`;
}