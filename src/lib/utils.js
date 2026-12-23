// Petit helper de concaténation de classes, sans dépendance externe.
export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}
/**
 * Une liste de postes en une phrase : « Démolition et préparation, cloisons
 * et maçonnerie. » La première lettre des suivants passe en minuscule, sauf
 * un sigle ou une marque (deux capitales de suite : « EPDM® »).
 */
export function sentence(items) {
  const low = (t) => (/^\p{Lu}\p{Lu}/u.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1));
  return `${items.map((t, i) => (i ? low(t) : t)).join(', ')}.`;
}
