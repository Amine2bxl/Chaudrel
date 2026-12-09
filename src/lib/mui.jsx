import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { createTheme, ThemeProvider } from '@mui/material/styles';

/**
 * Material UI, habillé par les jetons du site.
 *
 * Une seule source de vérité : `src/styles/tokens.css`. Les surcharges
 * pointent vers les rôles (`--c-ink-rgb`, `--c-cta-rgb`…), donc un composant
 * MUI suit les bascules `.on-dark` / `.on-light` comme le reste du site.
 * La palette en hexadécimal ne sert qu'aux calculs internes de MUI.
 *
 * Styles : thème global (`components`), comme le recommande le skill
 * material-ui-styling pour « l'aspect par défaut de Button, TextField… ».
 * Les classes Tailwind restent pour la mise en page autour des composants.
 * Ordre d'injection par défaut (Emotion après la feuille Tailwind) : MUI
 * l'emporte sur le preflight. https://mui.com/material-ui/integrations/interoperability/#tailwind-css-v3
 */

/** Même clé côté client et pré-rendu. https://mui.com/material-ui/guides/server-rendering/ */
export const createEmotionCache = () => createCache({ key: 'css' });

const role = (name, alpha) => (alpha == null ? `rgb(var(--c-${name}-rgb))` : `rgb(var(--c-${name}-rgb) / ${alpha})`);
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const T = (props) => props.map((p) => `${p} 200ms ${EASE}`).join(', ');
const FOCUS = { outline: '2px solid rgb(var(--c-focus, var(--c-bronze-deep-rgb)))', outlineOffset: 3 };
const REDUCED = '@media (prefers-reduced-motion: reduce)';

const outlined = (tone) => ({
  color: role(tone),
  border: `1px solid ${role(tone, 0.22)}`,
  backgroundColor: 'transparent',
  '&:hover': { borderColor: role(tone, 0.55), backgroundColor: role(tone, 0.05) },
});

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#8E6A2C', dark: '#80612C', contrastText: '#FFFFFF' },
    secondary: { main: '#D9BC8C' },
    error: { main: '#E8917A' },
    success: { main: '#7FB08D' },
    background: { default: '#2E2823', paper: '#3A332D' },
    text: { primary: '#EAE0D3', secondary: 'rgba(234, 224, 211, 0.72)' },
    divider: 'rgba(234, 224, 211, 0.15)',
  },
  // Mêmes points de rupture que Tailwind, pour que `sx` et les classes basculent ensemble.
  breakpoints: { values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280 } },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'var(--font-ui)',
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: '-0.005em' },
  },
  transitions: {
    // Jamais d'ease-in : toutes les courbes sont la même sortie douce.
    easing: { easeInOut: EASE, easeOut: EASE, easeIn: EASE, sharp: EASE },
  },
  components: {
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
      styleOverrides: { root: { '&.Mui-focusVisible': FOCUS } },
    },

    /* Boutons : rectangle 10 px, libellé 600. Variantes du site :
       cta (or, libellé blanc), dark, ghost, light, ghostLight. */
    MuiButton: {
      defaultProps: { disableElevation: true, variant: 'cta' },
      styleOverrides: {
        root: {
          minWidth: 0,
          gap: 10,
          whiteSpace: 'nowrap',
          borderRadius: 'var(--r-sm)',
          fontSize: 15,
          lineHeight: 1,
          transition: T(['background-color', 'box-shadow', 'transform', 'border-color', 'color']),
          '&:hover': { transform: 'translateY(-1px)' },
          '&:active': { transform: 'translateY(0) scale(0.97)' },
          '&.Mui-disabled': { opacity: 0.5, color: 'inherit' },
          [REDUCED]: { transition: 'none', '&:hover, &:active': { transform: 'none' } },
          variants: [
            { props: { size: 'small' }, style: { height: 44, padding: '0 16px', fontSize: 14, gap: 8 } },
            { props: { size: 'medium' }, style: { height: 48, padding: '0 20px' } },
            { props: { size: 'large' }, style: { height: 56, padding: '0 24px', gap: 12 } },
            {
              props: { variant: 'cta' },
              style: {
                color: '#fff',
                backgroundColor: role('cta'),
                boxShadow: `inset 0 1px 0 rgb(255 255 255 / 0.22), 0 1px 2px ${role('shadow', 0.2)}`,
                '&:hover': { backgroundColor: role('cta-hover') },
              },
            },
            {
              props: { variant: 'dark' },
              style: {
                color: role('ink'),
                backgroundColor: role('card'),
                boxShadow: `var(--shadow-soft), inset 0 0 0 1px ${role('ink', 0.1)}`,
                '&:hover': { boxShadow: `var(--shadow-lift), inset 0 0 0 1px ${role('ink', 0.25)}` },
              },
            },
            { props: { variant: 'ghost' }, style: outlined('ink') },
            { props: { variant: 'ghostLight' }, style: outlined('paper') },
            {
              props: { variant: 'light' },
              style: {
                color: role('ink'),
                backgroundColor: role('paper'),
                boxShadow: 'var(--shadow-soft)',
                '&:hover': { backgroundColor: '#fff' },
              },
            },
          ],
        },
        startIcon: { margin: 0, '& > *:nth-of-type(1)': { fontSize: 18 } },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          color: role('ink'),
          borderRadius: 'var(--r-sm)',
          width: 44,
          height: 44,
          transition: T(['background-color', 'transform']),
          '&:hover': { backgroundColor: role('ink', 0.08) },
          '&:active': { transform: 'scale(0.94)' },
        },
      },
    },

    /* Champs : fond carte, filet encre 14 %, anneau or au focus. */
    MuiFormLabel: {
      styleOverrides: {
        root: {
          display: 'block',
          fontSize: 15,
          fontWeight: 600,
          color: role('ink'),
          '&.Mui-focused, &.Mui-error': { color: role('ink') },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          marginTop: 8,
          minHeight: '3.5rem',
          fontSize: 16,
          color: role('ink'),
          backgroundColor: role('card'),
          borderRadius: 'var(--r-md)',
          transition: T(['box-shadow']),
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: role('ink', 0.3) },
          '&.Mui-focused': { boxShadow: `0 0 0 4px ${role('bronze', 0.2)}` },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: role('bronze-deep'), borderWidth: 1 },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: role('error') },
        },
        notchedOutline: { borderColor: role('ink', 0.14), transition: T(['border-color']) },
        input: {
          padding: '0.875rem 1.125rem',
          '&::placeholder': { color: role('ink', 0.45), opacity: 1 },
        },
        multiline: { padding: 0 },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          margin: '8px 0 0',
          fontSize: 14,
          fontWeight: 500,
          '&.Mui-error': { color: role('error') },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          padding: 0,
          color: role('ink', 0.4),
          '&.Mui-checked': { color: role('bronze') },
          '& .MuiSvgIcon-root': { fontSize: 24 },
        },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: { margin: 0, gap: 12, alignItems: 'flex-start' },
        label: { fontSize: 15, lineHeight: 1.45, color: role('ink', 0.8) },
      },
    },

    /* Choix à bascule (préférence de contact, filtres, options du devis) :
       boutons séparés, chacun ses coins et son filet. */
    MuiToggleButton: {
      styleOverrides: {
        root: {
          minHeight: 44,
          padding: '0 16px',
          fontSize: 15,
          fontWeight: 600,
          textTransform: 'none',
          color: role('ink'),
          backgroundColor: role('card'),
          border: `1px solid ${role('ink', 0.15)}`,
          borderRadius: 'var(--r-md)',
          transition: T(['background-color', 'border-color', 'color', 'transform']),
          '&:hover': { backgroundColor: role('card'), borderColor: role('ink', 0.4) },
          '&:active': { transform: 'scale(0.97)' },
          '&.Mui-selected, &.Mui-selected:hover': {
            color: role('paper'),
            backgroundColor: role('ink'),
            borderColor: role('ink'),
          },
          [REDUCED]: { transition: 'none', '&:active': { transform: 'none' } },
        },
      },
    },

    /* FAQ : liste à filets, sans boîte, la croix tourne d'un quart. */
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0, square: true },
      styleOverrides: {
        root: {
          color: 'inherit',
          backgroundColor: 'transparent',
          backgroundImage: 'none',
          borderBottom: `1px solid ${role('ink', 0.15)}`,
          '&::before': { display: 'none' },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: { padding: 0, minHeight: 44, alignItems: 'flex-start' },
        content: { margin: '20px 0', gap: 24, '@media (min-width: 640px)': { margin: '24px 0' } },
        expandIconWrapper: {
          marginTop: 18,
          transform: 'none',
          // Only the glyph turns into a cross; the square frame stays put.
          '& svg': { transition: T(['transform']) },
          '&.Mui-expanded': { transform: 'none', '& svg': { transform: 'rotate(45deg)' } },
          [REDUCED]: { '& svg': { transition: 'none' } },
          '@media (min-width: 640px)': { marginTop: 22 },
        },
      },
    },
    MuiAccordionDetails: { styleOverrides: { root: { padding: '0 56px 28px 0' } } },

    /* Fenêtres et panneaux : verre sombre, voile flouté. */
    MuiBackdrop: {
      styleOverrides: {
        root: { backgroundColor: role('night', 0.55), backdropFilter: 'blur(6px)' },
        invisible: { backgroundColor: 'transparent', backdropFilter: 'none' },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          margin: 12,
          width: 'calc(100% - 24px)',
          maxWidth: '26rem',
          color: role('ink'),
          backgroundColor: role('paper'),
          backgroundImage: 'none',
          borderRadius: 'var(--r-lg)',
          boxShadow: `var(--shadow-lift), inset 0 0 0 1px ${role('ink', 0.08)}`,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          color: role('ink'),
          backgroundColor: role('paper'),
          backgroundImage: 'none',
        },
      },
    },
  },
});

/** Cache Emotion + thème, pour le client comme pour le pré-rendu. */
export function MuiProvider({ cache, children }) {
  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </CacheProvider>
  );
}
