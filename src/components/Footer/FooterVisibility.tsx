'use client';
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/** Páginas que terminam no próprio conteúdo, sem o rodapé do site. */
const ROUTES_WITHOUT_FOOTER = ['portfolio-kammara', 'portfolio-zeco'];

export function FooterVisibility({ children }: { children: ReactNode }) {
  const route = usePathname()?.split('/')[2] ?? '';
  return ROUTES_WITHOUT_FOOTER.includes(route) ? null : children;
}
