import MaterialSample from '@/components/ui/MaterialSample';
import { familyLabel } from '@/data/materials';

/**
 * Un échantillon de la matériauthèque : la matière en volume (elle tourne au
 * survol), son nom ; dessous, sa famille en capitales, ou ce que la page y
 * pose (`children`).
 */
export default function MaterialSwatch({ material: m, as: Tag = 'li', nameAs: Name = 'p', className, children, ...rest }) {
  return (
    <Tag className={className} {...rest}>
      <MaterialSample material={m} />
      <Name className="mt-3 text-[0.9375rem] font-medium leading-snug">{m.name}</Name>
      {children ?? <p className="t-caps mt-1 text-muted">{familyLabel(m.family)}</p>}
    </Tag>
  );
}
