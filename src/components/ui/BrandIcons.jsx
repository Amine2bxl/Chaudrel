import { useId } from 'react';

/**
 * Marques et gestes, dessinés une fois. Les gestes (téléphone, WhatsApp,
 * e-mail…) sur une grille de 16, en `currentColor` ; les réseaux en tuiles
 * aux couleurs officielles (plus bas), pour qu'on les reconnaisse au premier
 * coup d'œil.
 */

const box = { viewBox: '0 0 16 16', 'aria-hidden': 'true', focusable: 'false' };

export function WhatsappIcon(props) {
  return (
    <svg {...box} {...props} fill="currentColor">
      <path d="M8 0a8 8 0 0 0-6.9 12L0 16l4.1-1.1A8 8 0 1 0 8 0Zm0 14.6a6.6 6.6 0 0 1-3.4-.9l-.2-.2-2.5.7.7-2.4-.2-.3A6.6 6.6 0 1 1 8 14.6Zm3.6-4.9c-.2-.1-1.2-.6-1.3-.6-.2-.1-.3-.1-.4.1l-.6.7c-.1.1-.2.1-.4 0a5.4 5.4 0 0 1-2.6-2.3c-.2-.3.2-.3.5-1 0-.1 0-.2 0-.3l-.6-1.3c-.1-.4-.3-.3-.4-.3h-.4a.7.7 0 0 0-.5.3c-.2.2-.7.7-.7 1.7s.7 2 .8 2.1a7.6 7.6 0 0 0 3 2.6c1.1.4 1.5.5 2 .4.4 0 1.2-.5 1.3-.9.2-.5.2-.9.1-1 0-.1-.1-.1-.3-.2Z" />
    </svg>
  );
}

export function PhoneIcon(props) {
  return (
    <svg {...box} {...props} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path
        d="M5.2 2.5 6.6 5.4 5.1 6.9a8 8 0 0 0 4 4l1.5-1.5 2.9 1.4v2.3c0 .6-.5 1-1.1.9A12.6 12.6 0 0 1 2 3.6c-.1-.6.3-1.1.9-1.1h2.3Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MailIcon(props) {
  return (
    <svg {...box} {...props} fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="1.6" y="3.2" width="12.8" height="9.6" rx="1.8" />
      <path d="m2.4 4.6 5.6 4 5.6-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function QuoteIcon(props) {
  return (
    <svg {...box} {...props} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M4 1.8h5.2L13 5.6v8.6H4Z" strokeLinejoin="round" />
      <path d="M9 1.8v4h4M6.3 8.6h4.2M6.3 11.2h4.2" strokeLinecap="round" />
    </svg>
  );
}

export function GalleryIcon(props) {
  return (
    <svg {...box} {...props} fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="1.8" y="2.8" width="12.4" height="10.4" rx="1.8" />
      <path d="m2.6 11 3.2-3.2 2.4 2.4 2.2-2.2 3 3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="5.9" cy="6.1" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <svg {...box} {...props} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M8 14.4s4.7-4.3 4.7-8A4.7 4.7 0 0 0 3.3 6.4c0 3.7 4.7 8 4.7 8Z" strokeLinejoin="round" />
      <circle cx="8" cy="6.4" r="1.7" />
    </svg>
  );
}

export function ToolsIcon(props) {
  return (
    <svg {...box} {...props} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.2 2.4a3.1 3.1 0 0 0 3.9 4l-6 6a1.7 1.7 0 0 1-2.4-2.4l6-6Z" />
      <path d="M4.6 2.3 6.9 4.6 5.5 6 3.2 3.7a1.6 1.6 0 0 1 1.4-1.4Z" />
      <path d="m11.4 9.8 2.5 2.5a1.5 1.5 0 0 1-2.1 2.1L9.3 12" />
    </svg>
  );
}

/* Longueur du tracé de la coche, arrondie au-dessus : 4,67 + 9,72 unités. */
const CHECK_LEN = 15;

/**
 * La coche. `draw={false}` la laisse non tracée : le trait s'écrit ensuite,
 * comme une main qui coche. C'est le seul geste de la page qui raconte un
 * achèvement - d'où le tracé plutôt qu'un simple fondu.
 */
export function CheckIcon({ draw = true, ...props }) {
  return (
    <svg {...box} {...props} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="m3.2 8.4 3.3 3.3 6.3-7.4"
        style={{
          strokeDasharray: CHECK_LEN,
          strokeDashoffset: draw ? 0 : CHECK_LEN,
          transition: 'stroke-dashoffset 620ms var(--ease-soft)',
        }}
      />
    </svg>
  );
}

/** Table des symboles utilisables par clé - voir `icon` dans src/data/method.js. */
export const ICONS = {
  pin: PinIcon,
  quote: QuoteIcon,
  tools: ToolsIcon,
  check: CheckIcon,
  gallery: GalleryIcon,
  phone: PhoneIcon,
  mail: MailIcon,
  whatsapp: WhatsappIcon,
};

/* ---------- Réseaux, en couleurs officielles ----------
   Pour les invitations à suivre : l'icône d'application telle qu'on la
   reconnaît sur un téléphone (tuile, couleurs de la marque). */

const tile = { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' };

export function InstagramColorIcon(props) {
  const id = useId();
  return (
    <svg {...tile} {...props}>
      <defs>
        <radialGradient id={`${id}ig`} cx="0.28" cy="1.05" r="1.25">
          <stop offset="0" stopColor="#FFD600" />
          <stop offset="0.25" stopColor="#FF7A00" />
          <stop offset="0.5" stopColor="#FF0069" />
          <stop offset="0.75" stopColor="#D300C5" />
          <stop offset="1" stopColor="#7638FA" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6.5" fill={`url(#${id}ig)`} />
      <rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.25" cy="7.75" r="1.05" fill="#fff" />
    </svg>
  );
}

export function FacebookColorIcon(props) {
  return (
    <svg {...tile} {...props}>
      <circle cx="12" cy="12" r="11.6" fill="#fff" />
      <path
        fill="#0866FF"
        d="M24 12a12 12 0 1 0-13.88 11.85v-8.4H7.08V12h3.04V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.45h-2.79v8.4A12 12 0 0 0 24 12Z"
      />
    </svg>
  );
}

export function TiktokColorIcon(props) {
  const note =
    'M16.95 1.95h-3.3v13.8a2.85 2.85 0 1 1-2.1-2.75V9.6a6.15 6.15 0 1 0 5.4 6.1V8.8a6.9 6.9 0 0 0 4.05 1.3V6.75a3.75 3.75 0 0 1-4.05-3.75V1.95Z';
  return (
    <svg {...tile} {...props}>
      <rect width="24" height="24" rx="6.5" fill="#010101" />
      <g transform="translate(12 12) scale(0.72) translate(-12.9 -11.9)">
        <path d={note} fill="#25F4EE" transform="translate(-0.75 -0.75)" />
        <path d={note} fill="#FE2C55" transform="translate(0.75 0.75)" />
        <path d={note} fill="#fff" />
      </g>
    </svg>
  );
}
