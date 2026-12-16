/**
 * Icônes Chaudrel - dessinées pour la marque, pas tirées d'une bibliothèque.
 *
 * Grille 24 px, trait 1,5 en `currentColor`, extrémités arrondies : le même
 * dessin que BrandIcons. Signature : la porte du logo (un trapèze entrouvert)
 * sert de porte à chaque bâtiment. Décoratives par défaut (`aria-hidden`) ;
 * le texte voisin porte le sens.
 */
const make = (body) =>
  function Icon({ size = 22, className, ...props }) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className={className}
        {...props}
      >
        {body}
      </svg>
    );
  };

/* La porte du logo à l'échelle d'une icône : bord gauche court, bord droit long. */
const Door = ({ x = 10.5, y = 20.5 }) => <path d={`M${x} ${y}v-4.6l3-1.4v6`} />;

/** Maison - rénovation complète, « chez vous ». */
export const HouseIcon = make(
  <>
    <path d="M3.5 10.8 12 4l8.5 6.8" />
    <path d="M5.5 9.3v11.2h13V9.3" />
    <Door />
  </>
);

/** Toiture - versant, tuiles, cheminée. */
export const RoofIcon = make(
  <>
    <path d="M2.5 14 12 6l9.5 8" />
    <path d="M5.5 11.5v9h13v-9" />
    <path d="M8.5 14.5h7M7 17.5h10" />
    <path d="M16 8.4V4.5h2.2v5.7" />
  </>
);

/** Façade - pignon, fenêtres, porte. */
export const FacadeIcon = make(
  <>
    <path d="M4.5 20.5V6.5L12 3l7.5 3.5v14" />
    <path d="M8 9.5h2M14 9.5h2M8 13h2M14 13h2" />
    <Door />
  </>
);

/** Châssis - dormant, meneau, traverse, poignée. */
export const WindowIcon = make(
  <>
    <rect x="5" y="3.5" width="14" height="17" rx="1" />
    <path d="M12 3.5v17M5 12h14" />
    <path d="M14 15.5v2" />
  </>
);

/** Finitions - rouleau de peinture. */
export const RollerIcon = make(
  <>
    <rect x="3.5" y="4" width="13" height="4.5" rx="1.2" />
    <path d="M16.5 6.2h3v4.6H12v3.4" />
    <path d="M12 14.2v6.3" />
  </>
);

/** Aménagement extérieur - allée vers l'horizon, arbre. */
export const LandscapeIcon = make(
  <>
    <path d="M2.5 12h19" />
    <path d="M8 20.5 10.8 12M16 20.5 13.2 12" />
    <path d="M18.5 12V8.8" />
    <circle cx="18.5" cy="6.5" r="2.3" />
  </>
);

/** Piscine - échelle et vague. */
export const PoolIcon = make(
  <>
    <path d="M8 3.5v10M13.5 3.5v10M8 6.8h5.5M8 10h5.5" />
    <path d="M2.5 17.5c1.6 0 1.6 1.2 3.2 1.2s1.6-1.2 3.2-1.2 1.6 1.2 3.1 1.2 1.6-1.2 3.2-1.2 1.6 1.2 3.2 1.2 1.6-1.2 3.1-1.2" />
  </>
);

/** Visite - mètre ruban : on vient mesurer. */
export const TapeIcon = make(
  <>
    <circle cx="9" cy="10" r="5.5" />
    <circle cx="9" cy="10" r="1.6" />
    <path d="M9 15.5h11.5v3H9" />
    <path d="M13 15.5v1.5M16 15.5v1.5M19 15.5v1.5" />
  </>
);

/** Devis - document poste par poste. */
export const QuoteDocIcon = make(
  <>
    <path d="M6 3.5h8.5l3.5 3.5v13.5H6z" />
    <path d="M14.5 3.5V7H18" />
    <path d="M9 11h6M9 14h6M9 17h3.5" />
  </>
);

/** Chantier - truelle. */
export const TrowelIcon = make(
  <>
    <path d="M10.5 13.5 19 5l1.5 1.5-8.5 8.5z" />
    <path d="M10.5 13.5 8 16" />
    <path d="M8 16 4 20" strokeWidth="2.4" />
  </>
);

/** Livraison - la clé. */
export const KeyIcon = make(
  <>
    <circle cx="7.5" cy="12" r="3.8" />
    <path d="M11.3 12h9.2M17 12v3M20 12v2.4" />
  </>
);

/** Questions - FAQ. */
export const QuestionIcon = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.25-1 .8-1 1.45v.65" />
    <path d="M12 16.9v.1" strokeWidth="2" />
  </>
);

/** Interlocuteur - une personne, un seul fil. */
export const PersonIcon = make(
  <>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20.5c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
  </>
);

/** Repli / dépli (FAQ) - une croix qui pivote en moins. */
export const PlusIcon = make(<path d="M12 5v14M5 12h14" />);

/* Coche : choix retenu. */
export const CheckIcon = make(<path d="M5 12.5l4.5 4.5L19 7" />);

/** Direction - aller vers. */
export const ArrowIcon = make(<path d="M4 12h16M14 6l6 6-6 6" />);

/** Lien sortant. */
export const ArrowUpRightIcon = make(<path d="M7 17 17 7M9 7h8v8" />);

/** Cuisine - plan de travail, plaque, hotte. */
export const KitchenIcon = make(
  <>
    <path d="M3.5 12.5h17v8h-17z" />
    <path d="M12 12.5v8M7 15.5h2M15 15.5h2" />
    <path d="M9 9.5 10 4.5h4l1 5z" />
  </>
);

/** Salle de bain - baignoire et robinet. */
export const BathIcon = make(
  <>
    <path d="M3 12h18v2.5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" />
    <path d="M6 12V6.2A2.2 2.2 0 0 1 8.2 4c1 0 1.8.6 2.1 1.5" />
    <path d="M7 19.5 6 21M17 19.5l1 1.5" />
  </>
);

/** Menu - deux traits. */
export const MenuIcon = make(<path d="M4 9h16M4 15h16" />);

/** Fermer. */
export const CloseIcon = make(<path d="M6 6l12 12M18 6 6 18" />);

/** Un symbole par métier (slug de src/data/services.js). */
export const SERVICE_ICONS = {
  'renovation-complete': HouseIcon,
  'finitions-interieures': RollerIcon,
  cuisines: KitchenIcon,
  'salles-de-bain': BathIcon,
  facade: FacadeIcon,
  toiture: RoofIcon,
  'chassis-et-portes': WindowIcon,
  'amenagement-exterieur': LandscapeIcon,
  piscine: PoolIcon,
};

/* ---------- Barre d'onglets ----------
   Chaque onglet a deux dessins : au trait (repos) et plein (page courante).
   Les détails intérieurs de la version pleine sont tracés dans la couleur
   de la barre pour rester lisibles. */
const tab = (outline, filled) =>
  function TabIcon({ active, size = 24, className }) {
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className={className}
      >
        {active ? filled : outline}
      </svg>
    );
  };

const HOUSE = 'M4 10.6 12 4l8 6.6v9.4h-5.2v-5.6H9.2V20H4z';
export const TabHomeIcon = tab(<path d={HOUSE} />, <path d={HOUSE} fill="currentColor" />);

export const TabProjectsIcon = tab(
  <>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <path d="m3.8 16.4 4.7-4.6 3.8 3.7 2.7-2.6 5.2 5" />
    <circle cx="15.6" cy="9" r="1.4" />
  </>,
  <>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" fill="currentColor" />
    <path d="m4.6 16.4 3.9-3.8 3.8 3.7 2.7-2.6 4.4 4.2" stroke="rgb(var(--c-card-rgb))" />
    <circle cx="15.6" cy="9" r="1.4" fill="rgb(var(--c-card-rgb))" stroke="none" />
  </>
);

const HAMMER_HEAD = 'M5 5.6A1.6 1.6 0 0 1 6.6 4h8.9l3.5 2.6-3.5 2.4H6.6A1.6 1.6 0 0 1 5 7.4z';
const HAMMER_GRIP = 'M10.75 9h2.5v10.75a1.25 1.25 0 0 1-2.5 0z';
export const TabSkillsIcon = tab(
  <g transform="rotate(-45 12 12)">
    <path d={HAMMER_HEAD} />
    <path d={HAMMER_GRIP} />
  </g>,
  <g transform="rotate(-45 12 12)">
    <path d={HAMMER_HEAD} fill="currentColor" />
    <path d={HAMMER_GRIP} fill="currentColor" />
  </g>
);

const BUBBLE = 'M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17h0A1.5 1.5 0 0 1 4 15.5z';
export const TabContactIcon = tab(
  <>
    <path d={BUBBLE} />
    <path d="M8.5 9.5h7M8.5 12.5h4.5" />
  </>,
  <>
    <path d={BUBBLE} fill="currentColor" />
    <path d="M8.5 9.5h7M8.5 12.5h4.5" stroke="rgb(var(--c-card-rgb))" />
  </>
);
