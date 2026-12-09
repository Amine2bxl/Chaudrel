import { useRef, useState } from 'react';

/* Limites des pièces jointes - dans l'enveloppe de l'endpoint Vercel
   (4,5 Mo max sur le corps) : 5 photos/plans, une vidéo courte, 3 Mo au total. */
const ATTACH = {
  maxFiles: 5, // images + documents
  maxVideo: 1,
  perFile: 1 * 1024 * 1024, // PDF
  perVideo: 1.5 * 1024 * 1024,
  total: 3 * 1024 * 1024,
};
/* Le corps voyage en base64 (+33 %) : marge sous la limite de l'endpoint. */
const ATTACH_TOTAL_B64 = Math.ceil(ATTACH.total * 1.4);

/* ---------- Pièces jointes ---------- */

const fmtBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
};

/** Lit un fichier en base64 (sans préfixe data URL). */
function readAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      resolve({ dataUrl, base64: dataUrl.slice(dataUrl.indexOf(',') + 1) });
    };
    reader.onerror = () => reject(new Error(`Impossible de lire ${file.name}.`));
    reader.readAsDataURL(file);
  });
}

/** Réduit une image (canvas) pour qu'elle reste légère dans l'e-mail. */
function shrinkImage(dataUrl, max = 1600, quality = 0.82) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      if (scale >= 1 && dataUrl.length < 400 * 1024) {
        resolve(dataUrl.slice(dataUrl.indexOf(',') + 1));
        return;
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const out = canvas.toDataURL('image/jpeg', quality);
      resolve(out.slice(out.indexOf(',') + 1));
    };
    img.onerror = () => resolve(dataUrl.slice(dataUrl.indexOf(',') + 1));
    img.src = dataUrl;
  });
}

export default function FileUpload({ files, onChange, className }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');

  const addFiles = async (list) => {
    setError('');
    const incoming = Array.from(list);
    let images = files.filter((f) => f.type !== 'video/mp4' && f.type !== 'video/webm' && f.type !== 'video/quicktime').length;
    let videos = files.filter((f) => f.type.startsWith('video/')).length;

    for (const file of incoming) {
      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');
      const isPdf = file.type === 'application/pdf';

      if (!isVideo && !isImage && !isPdf) {
        setError('Formats acceptés : JPG, PNG, WebP, PDF et une vidéo (MP4/WebM/MOV).');
        return;
      }
      if (isVideo) {
        if (videos >= ATTACH.maxVideo) {
          setError('Une seule vidéo par demande.');
          return;
        }
        if (file.size > ATTACH.perVideo) {
          setError(`La vidéo dépasse ${fmtBytes(ATTACH.perVideo)}.`);
          return;
        }
        videos += 1;
      } else {
        if (images >= ATTACH.maxFiles) {
          setError(`Jusqu’à ${ATTACH.maxFiles} photos ou plans.`);
          return;
        }
        if (file.size > ATTACH.perFile && isPdf) {
          setError(`Le PDF dépasse ${fmtBytes(ATTACH.perFile)}.`);
          return;
        }
        images += 1;
      }
    }

    const processed = [];
    for (const file of incoming) {
      const isImage = file.type.startsWith('image/');
      const raw = await readAsBase64(file);
      const data = isImage ? await shrinkImage(raw.dataUrl) : raw.base64;

      const sized = {
        name: isImage && file.type !== 'image/jpeg' ? `${file.name.replace(/\.[^.]+$/, '')}.jpg` : file.name,
        type: isImage ? 'image/jpeg' : file.type,
        data,
        size: Math.round((data.length * 3) / 4), // volume approximatif en octets
        kind: file.type.startsWith('video/') ? 'video' : 'image',
      };

      // Total : on garde sous le plafond pour que l'envoi tienne dans l'endpoint.
      const total = [...files, ...processed].reduce((acc, f) => acc + f.data.length, 0);
      if (total + sized.data.length > ATTACH_TOTAL_B64) {
        setError(`L’ensemble des fichiers dépasse ${fmtBytes(ATTACH.total)}.`);
        return;
      }
      processed.push(sized);
    }

    if (processed.length) onChange([...files, ...processed]);
  };

  const remove = (index) => onChange(files.filter((_, i) => i !== index));

  return (
    <div className={className}>
      <span className="block text-[15px] font-semibold">Photos, plan ou vidéo <span className="font-normal text-ink/60">(facultatif)</span></span>
      <span className="mt-1 block text-[14px] text-ink/65">
        Jusqu’à {ATTACH.maxFiles} photos ou PDF et une courte vidéo, {fmtBytes(ATTACH.total)} au total.
      </span>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-4 flex w-full flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-ink/25 bg-card px-6 py-6 text-ink/70 transition-colors duration-fast hover:border-bronze-deep hover:text-ink"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
        <span className="text-[15px] font-semibold">Ajouter des fichiers</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,application/pdf,video/mp4,video/webm,video/quicktime"
        onChange={(e) => {
          if (e.target.files?.length) addFiles(e.target.files);
          e.target.value = '';
        }}
        className="sr-only"
      />

      {files.length > 0 && (
        <ul className="mt-4 space-y-2">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-3 rounded-md border border-ink/10 bg-card px-3 py-2">
              {f.kind === 'image' && (
                <img src={`data:${f.type};base64,${f.data}`} alt="" className="h-10 w-10 flex-none rounded-sm object-cover" />
              )}
              {f.kind === 'video' && (
                <span className="grid h-10 w-10 flex-none place-items-center rounded-sm bg-bronze/15 text-bronze-deep">
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate t-small text-ink">{f.name}</span>
                <span className="t-small text-ink/70">{fmtBytes(f.size)}</span>
              </span>
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label={`Retirer ${f.name}`}
                className="grid h-11 w-11 flex-none place-items-center rounded-md text-ink/70 transition-colors duration-fast hover:bg-error/[0.08] hover:text-error"
              >
                <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l12 12M13 1L1 13" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && <p role="alert" className="mt-3 text-[14px] font-medium text-error">{error}</p>}
    </div>
  );
}

