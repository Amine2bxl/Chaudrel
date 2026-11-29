/**
 * Mesure des actions commerciales.
 *
 * Aucun outil n'est branché : `track` ne fait rien (aucun script tiers, aucun
 * cookie, rien à consentir). Brancher un outil revient à charger son script ;
 * les événements ci-dessous partent alors tels quels. Un outil sans cookie
 * (Plausible, Vercel Web Analytics) évite le bandeau de consentement ; GA4
 * l'exige (voir docs/QA_REPORT.md, section Analytics).
 */

export const EVENTS = {
  // Devis
  QUOTE_CTA: 'quote_cta_click', // { source }
  QUOTE_START: 'quote_form_start',
  QUOTE_STEP: 'quote_form_step', // { step, name }
  QUOTE_ABANDON: 'quote_form_abandon', // { step }
  QUOTE_VERIFY_SENT: 'quote_email_code_sent',
  QUOTE_VERIFY_OK: 'quote_email_verified',
  QUOTE_VERIFY_FAIL: 'quote_email_verify_failed', // { reason }
  QUOTE_REVIEW: 'quote_review_shown',
  QUOTE_SUBMIT: 'quote_form_submit',
  QUOTE_SUCCESS: 'quote_form_success', // { projectType }
  QUOTE_ERROR: 'quote_form_error', // { code }
  // Contact direct
  PHONE_CLICK: 'phone_click', // { source, line }
  WHATSAPP_CLICK: 'whatsapp_click',
  EMAIL_CLICK: 'email_click',
  CONTACT_OPEN: 'contact_dialog_open',
  SOCIAL_CLICK: 'social_click',
  // Contenu
  SERVICE_VIEW: 'service_view', // { service, source }
  SERVICE_HOUSE_SELECT: 'service_house_select', // { service, via }
  PROJECT_VIEW: 'project_view', // { project, source }
  PROJECT_FILTER: 'project_filter', // { service }
  BEFORE_AFTER_USE: 'before_after_use',
  ARTICLE_VIEW: 'article_view',
};

export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') window.gtag('event', event, params);
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...params });
    if (typeof window.plausible === 'function') window.plausible(event, { props: params });
    if (typeof window.va === 'function') window.va('event', { name: event, data: params });
  } catch {
    /* la mesure ne doit jamais casser une interaction */
  }
}
