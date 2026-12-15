import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Un seul IntersectionObserver pour toute la page ; les rappels sont
 * retrouvés par une WeakMap. Créé à la demande : au pré-rendu,
 * `IntersectionObserver` n'existe pas.
 */
const callbacks = new WeakMap();
let observer = null;

function getObserver() {
  if (typeof IntersectionObserver === 'undefined') return null;
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) callbacks.get(entry.target)?.();
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
    );
  }
  return observer;
}

/**
 * Apparition au défilement : fondu + 12 px, 240 ms, une seule fois.
 * Une classe posée, puis la carte graphique fait le reste (transform et
 * opacity seulement) : rien ne se calcule une fois l'élément apparu.
 *
 * `delay` en ms : la cascade d'un groupe se règle par pas de 40 ms.
 */
export default function Reveal({ children, as: Tag = 'div', delay = 0, className, style, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return undefined;
    const io = getObserver();
    if (!io) {
      setVisible(true);
      return undefined;
    }
    callbacks.set(el, () => {
      setVisible(true);
      io.unobserve(el);
      callbacks.delete(el);
    });
    io.observe(el);
    return () => {
      io.unobserve(el);
      callbacks.delete(el);
    };
  }, [visible]);

  return (
    <Tag
      ref={ref}
      className={cn('rv', visible && 'is-in', className)}
      style={delay ? { '--rv-delay': `${delay}ms`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
