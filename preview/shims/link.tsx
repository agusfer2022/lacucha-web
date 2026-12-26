import type { AnchorHTMLAttributes } from 'react';
import { aHash, setQuery } from '../ruta';

export default function Link({ href, onClick, ...p }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const [ruta, q = ''] = href.split('?');
  return <a {...p} href={aHash(ruta)} onClick={(e) => { setQuery(q); onClick?.(e); if (location.hash === aHash(ruta)) scrollTo(0, 0); }} />;
}
