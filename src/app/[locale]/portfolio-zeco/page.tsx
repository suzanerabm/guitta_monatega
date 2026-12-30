import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getZecoPortfolioPage } from '@/lib/content/portfolioZeco';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';
import { ZecoPortfolioClient } from './ZecoPortfolioClient';

type PageProps = { params: Promise<{ locale: string }> };

// Página para quem recebe o link: fora do menu, do sitemap e dos buscadores.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const { copy } = getZecoPortfolioPage(normalizeLocale(locale));
  return {
    ...buildPageMetadata({
      locale,
      route: 'portfolio-zeco',
      title: copy.title,
      description: copy.description,
    }),
    robots: { index: false, follow: false, noarchive: true },
  };
}

export default async function ZecoPortfolioRoute({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ZecoPortfolioClient {...getZecoPortfolioPage(normalizeLocale(locale))} />;
}
