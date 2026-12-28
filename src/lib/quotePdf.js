const PAGE_W = 595;
const PAGE_H = 842;
const BRONZE = '0.682 0.541 0.337';
const CREAM = '0.925 0.894 0.843';
const MUTED = '0.690 0.655 0.600';

function cleanText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[œŒ]/g, (c) => (c === 'œ' ? 'oe' : 'OE'))
    .replace(/[æÆ]/g, (c) => (c === 'æ' ? 'ae' : 'AE'))
    .replace(/[€]/g, 'EUR')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/[·]/g, '-')
    .replace(/[^\x20-\x7E]/g, ' ');
}

function escapePdf(value) {
  return cleanText(value).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function textCommand(x, top, value, size = 10, font = 'F1', color = CREAM) {
  const y = PAGE_H - top;
  return 'BT /' + font + ' ' + size + ' Tf ' + color + ' rg 1 0 0 1 ' + x + ' ' + y + ' Tm (' + escapePdf(value) + ') Tj ET';
}

function lineCommand(x1, top1, x2, top2, color = BRONZE, width = 0.7) {
  return 'q ' + color + ' RG ' + width + ' w ' + x1 + ' ' + (PAGE_H - top1) + ' m ' + x2 + ' ' + (PAGE_H - top2) + ' l S Q';
}

function rectCommand(x, top, width, height, fill, stroke = null, lineWidth = 0.7) {
  const y = PAGE_H - top - height;
  const draw = stroke
    ? 'q ' + fill + ' rg ' + stroke + ' RG ' + lineWidth + ' w ' + x + ' ' + y + ' ' + width + ' ' + height + ' re B Q'
    : 'q ' + fill + ' rg ' + x + ' ' + y + ' ' + width + ' ' + height + ' re f Q';
  return draw;
}

function wrapText(value, max = 78) {
  const words = cleanText(value).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? line + ' ' + word : word;
    if (next.length > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function formatDate(value = new Date()) {
  try {
    return new Intl.DateTimeFormat('fr-BE', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(value));
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function createQuoteReference(date = new Date()) {
  const stamp = date.toISOString().slice(2, 10).replace(/-/g, '');
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return 'CH-DV-' + stamp + '-' + suffix;
}

export function createQuotePdf(data = {}) {
  const c = [];
  const ref = data.reference || createQuoteReference();
  const date = formatDate(data.createdAt || new Date());
  const fullName = [data.firstName, data.lastName].filter(Boolean).join(' ') || 'Client a confirmer';
  const address = [data.address, data.postalCode, data.commune, data.province].filter(Boolean).join(', ');
  const project = data.projectType || 'Projet de renovation';
  const property = data.propertyType || 'Non precise';
  const surface = data.surface || 'Non precise';
  const timeline = data.timeline || 'A definir';
  const budget = data.budget || 'A discuter';
  const description = data.description || 'Aucune description communiquee.';
  const descriptionLines = wrapText(description, 78).slice(0, 4);

  c.push(rectCommand(0, 0, PAGE_W, PAGE_H, '0.075 0.067 0.059'));
  c.push(rectCommand(20, 20, PAGE_W - 40, PAGE_H - 40, '0.075 0.067 0.059', BRONZE, 0.8));

  // En-tete inspire du certificat de realisation Chaudrel.
  c.push(textCommand(42, 67, 'CR', 25, 'F2', BRONZE));
  c.push(textCommand(82, 54, 'C H A U D R E L', 10, 'F1', CREAM));
  c.push(textCommand(82, 69, 'R E N O V A T I O N', 6.5, 'F1', MUTED));
  c.push(textCommand(430, 49, date.toUpperCase(), 7, 'F1', CREAM));
  c.push(textCommand(430, 63, 'REF. ' + ref, 7, 'F1', MUTED));
  c.push(lineCommand(42, 91, 553, 91, BRONZE, 0.6));

  c.push(textCommand(104, 166, 'DEMANDE DE DEVIS', 23, 'F2', CREAM));
  c.push(lineCommand(158, 187, 240, 187, BRONZE, 0.8));
  c.push(textCommand(252, 190, 'DOCUMENT PROVISOIRE - SANS ENGAGEMENT', 6.5, 'F1', MUTED));
  c.push(lineCommand(355, 187, 437, 187, BRONZE, 0.8));

  // Bloc client.
  c.push(textCommand(46, 238, 'DEMANDE FORMULEE PAR', 7, 'F1', MUTED));
  c.push(textCommand(46, 266, fullName.toUpperCase(), 18, 'F2', CREAM));
  c.push(textCommand(46, 286, data.email || 'E-mail non renseigne', 9, 'F1', MUTED));
  c.push(lineCommand(46, 305, 549, 305, '0.30 0.26 0.22', 0.5));

  // Projet.
  c.push(textCommand(46, 337, 'NATURE DU PROJET', 7, 'F1', BRONZE));
  c.push(textCommand(46, 365, project, 15, 'F2', CREAM));
  c.push(textCommand(46, 389, 'Type de bien  :  ' + property, 9, 'F1', CREAM));
  c.push(textCommand(46, 408, 'Surface estimee  :  ' + surface, 9, 'F1', CREAM));
  c.push(textCommand(46, 438, 'DESCRIPTION', 7, 'F1', MUTED));
  let descTop = 458;
  for (const line of descriptionLines) {
    c.push(textCommand(46, descTop, line, 8.5, 'F1', CREAM));
    descTop += 14;
  }
  if (wrapText(description, 78).length > 4) {
    c.push(textCommand(46, descTop, '... description complete transmise a Chaudrel.', 7.5, 'F3', MUTED));
  }
  c.push(lineCommand(46, 523, 549, 523, '0.30 0.26 0.22', 0.5));

  // Chantier.
  c.push(textCommand(46, 552, 'LOCALISATION & CALENDRIER', 7, 'F1', BRONZE));
  const addressLines = wrapText(address || 'Adresse a confirmer', 82).slice(0, 2);
  let addressTop = 577;
  for (const line of addressLines) {
    c.push(textCommand(46, addressTop, line, 9, 'F1', CREAM));
    addressTop += 14;
  }
  c.push(textCommand(46, 615, 'Echeance souhaitee  :  ' + timeline, 8.5, 'F1', CREAM));
  c.push(textCommand(46, 634, 'Budget envisage  :  ' + budget, 8.5, 'F1', CREAM));
  c.push(lineCommand(46, 653, 549, 653, '0.30 0.26 0.22', 0.5));

  // Contact.
  c.push(textCommand(46, 680, 'COORDONNEES', 7, 'F1', BRONZE));
  c.push(textCommand(46, 701, 'Telephone  :  ' + (data.phone || 'Non renseigne'), 8.5, 'F1', CREAM));
  c.push(textCommand(46, 719, 'E-mail  :  ' + (data.email || 'Non renseigne'), 8.5, 'F1', CREAM));

  // Reserve explicite : ce document n'est pas une offre de prix.
  c.push(rectCommand(42, 741, 511, 49, '0.13 0.115 0.10', BRONZE, 0.5));
  c.push(textCommand(55, 758, 'DOCUMENT DE PREPARATION - NON CONTRACTUEL', 7, 'F1', BRONZE));
  c.push(textCommand(55, 773, 'Ce document recapitule votre demande. Il ne constitue pas un devis chiffre.', 7, 'F1', CREAM));
  c.push(textCommand(55, 784, 'Une proposition detaillee sera etablie apres analyse du projet.', 7, 'F1', CREAM));

  c.push(textCommand(42, 813, 'CHAUDRELRENOVATION.BE  -  1030 SCHAERBEEK  -  TVA BE0812283245', 6.2, 'F1', MUTED));
  c.push(textCommand(392, 813, 'MATTEO  -  DESIGN & RELATION CLIENT', 6.2, 'F3', CREAM));

  const stream = c.join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>',
    '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream',
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += (i + 1) + ' 0 obj\n' + objects[i] + '\nendobj\n';
  }
  const xrefOffset = pdf.length;
  pdf += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF';
  return new TextEncoder().encode(pdf);
}
