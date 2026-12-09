/**
 * Tailwind ne définit aucune valeur : il expose les jetons de
 * `src/styles/tokens.css`. Toute modification de thème se fait là-bas.
 */
const rgb = (name) => `rgb(var(--c-${name}-rgb) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  /* Un `:hover` resterait collé après un toucher : les variantes `hover:`
     n'existent que là où un curseur existe. */
  future: {
    hoverOnlyWhenSupported: true,
  },

  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-ui)'],
        display: ['var(--font-display)'],
      },
      colors: {
        paper: rgb('paper'),
        stone: rgb('stone'),
        card: rgb('card'),
        ink: rgb('ink'),
        night: rgb('night'),
        bronze: {
          DEFAULT: rgb('bronze'),
          hover: rgb('bronze-hover'),
          deep: rgb('bronze-deep'),
          light: rgb('bronze-light'),
        },
        cta: {
          DEFAULT: rgb('cta'),
          hover: rgb('cta-hover'),
        },
        green: rgb('green'),
        error: rgb('error'),
      },
      borderRadius: {
        sm: 'var(--r-sm)',
        DEFAULT: 'var(--r-md)',
        md: 'var(--r-md)',
        lg: 'var(--r-lg)',
        xl: 'var(--r-xl)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        lift: 'var(--shadow-lift)',
      },
      spacing: {
        section: 'var(--space-section)',
        block: 'var(--space-block)',
        group: 'var(--space-group)',
      },
      maxWidth: {
        page: '1320px',
        prose: '62ch',
      },
      transitionTimingFunction: {
        soft: 'var(--ease-soft)',
        drawer: 'var(--ease-drawer)',
      },
      transitionDuration: {
        fast: 'var(--dur-fast)',
        DEFAULT: 'var(--dur)',
        slow: 'var(--dur-slow)',
      },
    },
  },
  plugins: [],
};
