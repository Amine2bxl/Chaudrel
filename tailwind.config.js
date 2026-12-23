/**
 * Tailwind ne définit aucune valeur : il expose les jetons de
 * `src/styles/tokens.css`. Toute modification de thème se fait là-bas.
 */
const rgb = (name) => `rgb(var(--c-${name}-rgb) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  /* Sur un écran tactile, un `:hover` reste collé après le tap. Ce drapeau
     enferme toutes les variantes `hover:` dans `@media (hover: hover)`. */
  future: {
    hoverOnlyWhenSupported: true,
  },

  theme: {
    extend: {
      // D-050 : Albert Sans variable, un cran plus fin partout.
      fontWeight: {
        normal: '380',
        medium: '470',
        semibold: '580',
      },
      fontFamily: {
        sans: ['var(--font-ui)'],
        display: ['var(--font-display)'],
      },
      colors: {
        ivory: rgb('ivory'),
        card: rgb('card'),
        linen: rgb('linen'),
        greige: rgb('greige'),
        ink: rgb('ink'),
        charcoal: rgb('charcoal'),
        walnut: rgb('walnut'),
        umber: rgb('umber'),
        muted: rgb('muted'),
        taupe: rgb('taupe'),
        mist: rgb('mist'),
        bronze: {
          DEFAULT: rgb('bronze'),
          deep: rgb('bronze-deep'),
          ink: rgb('bronze-ink'),
        },
        gilt: rgb('gilt'),
        success: rgb('success'),
        error: rgb('error'),
      },
      borderRadius: {
        field: 'var(--r-field)',
        card: 'var(--r-card)',
        frame: 'var(--r-frame)',
        bar: 'var(--r-bar)',
        nav: 'var(--r-nav)',
        btn: 'var(--r-btn)',
        tag: 'var(--r-tag)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        raised: 'var(--shadow-raised)',
      },
      spacing: {
        section: 'var(--space-section)',
        block: 'var(--space-block)',
        group: 'var(--space-group)',
        zig: 'var(--space-zig)',
        gutter: 'var(--gutter)',
        header: 'var(--space-header)',
        'nav-h': 'var(--nav-h)',
      },
      maxWidth: {
        page: 'var(--container)',
        prose: '65ch',
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)',
        drawer: 'var(--ease-drawer)',
      },
      transitionDuration: {
        press: 'var(--dur-press)',
        hover: 'var(--dur-hover)',
        enter: 'var(--dur-enter)',
      },
    },
  },
  plugins: [],
};
