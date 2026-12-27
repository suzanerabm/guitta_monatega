import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getPortfolioPage } from '@/lib/content/portfolio';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { PortfolioClient } from './PortfolioClient';

type PageProps = { params: Promise<{ locale: string }> };

// Página para quem recebe o link: fora do menu, do sitemap e dos buscadores.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const { copy } = getPortfolioPage(normalizeLocale(locale));
  return {
    ...buildPageMetadata({
      locale,
      route: 'portfolio-kammara',
      title: copy.title,
      description: copy.description,
    }),
    robots: { index: false, follow: false, noarchive: true },
  };
}

export default async function KammaraPortfolioPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PortfolioClient {...getPortfolioPage(normalizeLocale(locale))} />;
}
