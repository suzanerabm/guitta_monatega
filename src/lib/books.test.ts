import { describe, expect, it } from 'vitest';
import { getBookFormats, getBookLocales, getBookSlug, getCatalogBook, getCatalogBooks, isBookComingSoon, isBookPromotionValid } from './books';

describe('book catalog', () => {
  it('groups the legacy locale editions under one stable book slug', () => {
    expect(getBookSlug('zeco-estacoes-pt')).toBe('zeco-estacoes');
    expect(getBookSlug('zeco-estacoes-en')).toBe('zeco-estacoes');
  });

  it('returns localized catalog content and current sales links', () => {
    const book = getCatalogBook('zeco-estacoes', 'pt');
    expect(book?.title).toContain('Zeco nas Estações');
    expect(book?.editions[0].url).toBe('https://loja.guittamonategastudio.com/produtos/zeco-nas-estacoes-e-seus-amigos-ptbr/');
  });

  it('returns the Brazilian Zeco edition with its local price and specifications', () => {
    const book = getCatalogBook('zeco-estacoes', 'pt');
    const localPaperback = book?.editions.find((edition) =>
      edition.id.includes('paperback-monte-seu-livro'),
    );

    expect(localPaperback).toMatchObject({
      label: 'Capa comum — 16 × 23 cm',
      purchaseChannel: 'store',
      url: 'https://loja.guittamonategastudio.com/produtos/zeco-nas-estacoes-e-seus-amigos-ptbr/',
      retailer: 'Loja oficial Guitta Monatega Studio',
      price: { amount: 50, currency: 'BRL' },
      promotion: {
        name: 'Preço promocional na loja',
        originalPrice: { amount: 59, currency: 'BRL' },
      },
      facts: {
        pageCount: 78,
        dimensions: '16 × 23 cm',
      },
    });
    expect(book?.editions.find((edition) => edition.format === 'hardcover')?.label).toBe(
      'Edição especial Capa dura',
    );
    expect(
      isBookPromotionValid(localPaperback?.price, localPaperback?.promotion?.originalPrice),
    ).toBe(true);
  });

  it('keeps locale-specific availability', () => {
    expect(getBookLocales('taylo-e-pitu-volume-1')).toEqual(['pt', 'en']);
    expect(getCatalogBooks('en').some((book) => book.slug === 'taylo-e-pitu-volume-1')).toBe(true);
  });

  it('returns Taylo digital and paperback details independently', () => {
    const book = getCatalogBook('taylo-e-pitu-volume-1', 'pt');
    const editions = book?.editions;

    expect(editions?.map((edition) => edition.format)).toEqual(['ebook', 'paperback', 'paperback']);
    expect(editions?.map((edition) => edition.purchaseChannel)).toEqual(['amazon', 'amazon', 'store']);
    expect(book && isBookComingSoon(book)).toBe(false);
    expect(editions?.map((edition) => edition.price?.amount)).toEqual([24.90, 49.90, 39]);
    expect(editions?.filter((edition) => edition.price).every((edition) => edition.price?.currency === 'BRL')).toBe(true);
    expect(editions?.[0].facts).toMatchObject({ pageCount: 35, fileSize: '10,3 MB' });
    expect(editions?.[1].facts).toMatchObject({
      readingAge: '3–8 anos',
      pageCount: 36,
      dimensions: '15,24 × 0,23 × 22,86 cm',
    });
    expect(editions?.[2]).toMatchObject({
      id: 'star-hunter-pt-paperback-monte-seu-livro',
      label: 'Capa comum — 16 × 23 cm',
      facts: { dimensions: '16 × 23 cm' },
    });
  });

  it('sells the English Taylo paperback on Amazon while the ebook is coming soon', () => {
    const book = getCatalogBook('taylo-e-pitu-volume-1', 'en');
    const ebook = book?.editions.find((edition) => edition.format === 'ebook');
    const paperback = book?.editions.find((edition) => edition.format === 'paperback');

    expect(book?.editions.map((edition) => edition.format)).toEqual(['ebook', 'paperback']);
    expect(ebook?.purchaseChannel).toBe('comingSoon');
    expect(paperback?.purchaseChannel).toBe('amazon');
    expect(paperback?.url).toBe('https://www.amazon.com/dp/6502513735');
    // The home books gallery lists only books with at least one priced edition.
    expect(paperback?.price).toEqual({ amount: 9.99, currency: 'USD' });
    expect(book && isBookComingSoon(book)).toBe(false);
  });

  it('keeps the Brazilian print formats out of the English catalog', () => {
    const englishEditionIds = getCatalogBooks('en').flatMap((book) =>
      book.editions.map((edition) => edition.id),
    );
    const portugueseEditionIds = getCatalogBooks('pt').flatMap((book) =>
      book.editions.map((edition) => edition.id),
    );

    expect(englishEditionIds.some((id) => id.includes('monte-seu-livro'))).toBe(false);
    expect(portugueseEditionIds.some((id) => id.includes('monte-seu-livro'))).toBe(true);
  });

  it('returns all Saga ORF-V formats with their own prices and dimensions', () => {
    const book = getCatalogBook('saga-orf-v-volume-1', 'pt');

    expect(book?.editions.map((edition) => edition.format)).toEqual([
      'paperback',
      'hardcover',
      'paperback',
    ]);
    expect(book?.editions.map((edition) => edition.price?.amount)).toEqual([
      99.90,
      139.90,
      99,
    ]);
    expect(book?.editions.map((edition) => edition.facts?.pageCount)).toEqual([
      144,
      144,
      134,
    ]);
    expect(book?.editions[1].facts?.dimensions).toBe('15,85 × 1,35 × 23,47 cm');
    expect(book?.editions[2].facts?.dimensions).toBe('16 × 23 cm');
  });

  it('returns the confirmed Mundos Imaginários paperback details', () => {
    const book = getCatalogBook('mundos-imaginarios-coloring-book', 'pt');
    const edition = book?.editions[0];

    expect(edition?.format).toBe('paperback');
    expect(edition?.price).toEqual({ amount: 59.90, currency: 'BRL' });
    expect(edition?.facts).toMatchObject({
      pageCount: 114,
      dimensions: '21,59 × 0,66 × 21,59 cm',
      isbn: '979-8194078561',
    });
  });

  it('links every locally printed Portuguese edition to the official store', () => {
    const expectedStoreEditions = [
      {
        slug: 'napcat-coloring-book',
        url: 'https://loja.guittamonategastudio.com/produtos/livro-para-colorir-do-napcat-ptbr/',
        price: 19,
      },
      {
        slug: 'zeco-estacoes',
        url: 'https://loja.guittamonategastudio.com/produtos/zeco-nas-estacoes-e-seus-amigos-ptbr/',
        price: 50,
      },
      {
        slug: 'taylo-e-pitu-volume-1',
        url: 'https://loja.guittamonategastudio.com/produtos/taylo-e-pitu-ptbr/',
        price: 39,
      },
      {
        slug: 'saga-orf-v-volume-1',
        url: 'https://loja.guittamonategastudio.com/produtos/saga-em-orf-v-ptbr/',
        price: 99,
      },
      {
        slug: 'mundos-imaginarios-coloring-book',
        url: 'https://loja.guittamonategastudio.com/produtos/mundos-imaginarios-livro-de-colorir-ptbr/',
        price: 35,
      },
    ];

    expectedStoreEditions.forEach(({ slug, url, price }) => {
      const storeEdition = getCatalogBook(slug, 'pt')?.editions.find(
        (edition) => edition.purchaseChannel === 'store',
      );
      expect(storeEdition).toMatchObject({
        url,
        retailer: 'Loja oficial Guitta Monatega Studio',
        price: { amount: price, currency: 'BRL' },
      });
    });

    expect(
      getCatalogBooks('en').flatMap((book) => book.editions).some(
        (edition) => edition.purchaseChannel === 'store',
      ),
    ).toBe(false);
  });

  it('returns the confirmed Imaginary Worlds paperback details', () => {
    const edition = getCatalogBook('mundos-imaginarios-coloring-book', 'en')?.editions[0];

    expect(edition?.price?.amount).toBe(13.90);
    expect(edition?.facts).toMatchObject({
      pageCount: 114,
      language: 'English',
      dimensions: '8.5 × 0.26 × 8.5 in (21.59 × 0.66 × 21.59 cm)',
      publicationDate: 'September 24, 2026',
      isbn: '979-8175224666',
    });
  });

  it('marks books with only unreleased editions as coming soon', () => {
    const book = getCatalogBook('saga-digg-volume-2', 'pt');
    expect(book && isBookComingSoon(book)).toBe(true);
    expect(book && getBookFormats(book)).toEqual([]);
  });
});
