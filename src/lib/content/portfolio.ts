// Conteúdo da página de portfólio de Kammara (só para quem recebe o link).
//
// Fica fora de src/i18n/messages de propósito: aquele bloco inteiro vai para o
// navegador em todas as páginas e para a API do app. Mundos e banner do app
// vêm das mesmas funções que montam /kammara.
import 'server-only';
import { getKammaraBg } from '@/lib/images';
import { mediaUrl } from '@/lib/media';
import { getKammaraAppBanner, getWorld } from './kammara';
import type { KammaraAppBannerContent, Locale } from './types';

type PlanetId = 'lunnp1' | 'orfv' | 'triplec' | 'eni4';

export interface PortfolioPlanet {
  id: PlanetId;
  name: string;
  summary: string;
  image?: string;
  trailerId: string;
}

const TRAILERS: { id: PlanetId; videoId: string }[] = [
  { id: 'lunnp1', videoId: 'MCL4Ov8pYEw' },
  { id: 'eni4', videoId: 'SZ2zm3LXl2E' },
  { id: 'triplec', videoId: 'of1Fn6JeQZg' },
  { id: 'orfv', videoId: 'rFaTtJwsRvg' },
];

const COPY = {
  pt: {
    title: 'Kammara: portfólio',
    description: 'Teaser, trailers dos planetas, livro, aplicativo e site de Kammara.',
    heading: 'Kammara',
    heroText: 'Portfólio',
    logline: [
      'E se as invenções da humanidade continuassem evoluindo em outro universo?',
      'Continuaram. E se tornaram Kammara, um universo onde cada planeta vive a sua própria história.',
    ],
    teaserHeading: 'Teaser do livro',
    teaserText: 'Saga ORF-V, volume 1: o primeiro livro do universo Kammara.',
    teaserVideoId: 'rK-xOSsHMVU',
    playLabel: 'Assistir',
    planetsHeading: 'Planetas',
    planetsText: "Os planetas de Kammara, cada um um universo à parte.",
    planetCategory: 'Planeta',
    trailerLabel: 'Assista ao trailer',
    bookHeading: 'Livro',
    // Texto da contracapa, igual ao do livro impresso.
    bookTagline: ['Todo planeta tem uma fronteira.', 'Em ORF-V, ela acabou de ceder.'],
    bookBlurb: [
      'Algo atravessou o Vácuo que protege o planeta.',
      'Os Elerüns param no meio dos caminhos. Melodias começam a se repetir. Pelas vilas, uma força desconhecida avança sem revelar de onde veio, ou o que procura.',
      "Quando o chamado alcança LUNN'P1, Erú'Rin e Lúm'Esha partem rumo a ORF-V. Ao lado dos bunniets de TripleC, eles precisarão seguir os sinais deixados pela invasão, encontrar uma passagem oculta e descobrir o que existe do outro lado.",
      'Entre mundos cobertos por água, deserto de válvulas e pontes suspensas sobre um planeta de pedra, uma conexão antiga começa a despertar.',
      'A fronteira cedeu. Agora, os mundos terão de responder.',
    ],
    bookTitle: 'Kammara: Saga ORF-V, volume 1',
    bookCover: '/docs/kammara-saga-orf-v-capa-ptbr.jpg',
    firstPagesLabel: 'Ler o capítulo 1',
    amazonLabel: 'Ver na Amazon',
    appHeading: 'Aplicativo',
    appText: 'Kammara no celular, na App Store e no Google Play.',
    byline: 'Por Guitta Monatega',
    authorCategory: 'A autora',
    studioLabel: 'Visite o site do Guitta Monatega Studio',
    studioUrl: '/pt',
    authorBio: 'Guitta Monatega é engenheira de mundos, escritora, ilustradora e cientista da computação. Desenha desde pequena e, ao longo dos anos, viu seus personagens ganharem nome, memória e mundos próprios. Desse encontro entre arte e tecnologia nasceu Kammara, um universo em que invenções da humanidade seguiram seu caminho e se tornaram mundos. É autora de Kammara: Saga ORF-V, volume 1.',
  },
  en: {
    title: 'Kammara: portfolio',
    description: 'Teaser, planet trailers, book, app and website of Kammara.',
    heading: 'Kammara',
    heroText: 'Portfolio',
    logline: [
      "What if humanity's inventions had kept evolving in another universe?",
      'They did. And they became Kammara, a universe where every planet lives its own story.',
    ],
    teaserHeading: 'Book teaser',
    teaserText: 'The ORF-V Saga, Volume 1: the first book of the Kammara universe.',
    teaserVideoId: '71lZB_Pc0Ls',
    playLabel: 'Watch',
    planetsHeading: 'Planets',
    planetsText: "The planets of Kammara, each one a universe of its own.",
    planetCategory: 'Planet',
    trailerLabel: 'Watch the trailer',
    bookHeading: 'Book',
    // Back cover text, as in the printed book.
    bookTagline: ['Every planet has a boundary.', 'On ORF-V, it has just given way.'],
    bookBlurb: [
      'Something has crossed the Void that protects the planet.',
      'The Elerüns stop in the middle of their paths. Melodies begin to repeat. Through the villages, an unknown force advances without revealing where it came from, or what it seeks.',
      "When the call reaches LUNN'P1, Erú'Rin and Lúm'Esha set out for ORF-V. Alongside the bunniets of TripleC, they will have to follow the signs left by the invasion, find a hidden passage, and discover what lies on the other side.",
      'Across worlds covered in water, a desert of valves, and suspended bridges over a planet of stone, an ancient connection begins to awaken.',
      'The boundary has given way. Now, the worlds must answer.',
    ],
    bookTitle: 'Kammara: The ORF-V Saga, Volume 1',
    bookCover: '/docs/kammara-saga-orf-v-capa-en.jpg',
    firstPagesLabel: 'Read chapter 1 (in Portuguese)',
    amazonLabel: 'See it on Amazon',
    appHeading: 'App',
    appText: 'Kammara on your phone, on the App Store and Google Play.',
    byline: 'By Guitta Monatega',
    authorCategory: 'The author',
    studioLabel: 'Visit the Guitta Monatega Studio website',
    studioUrl: '/en',
    authorBio: "Guitta Monatega is a World Systems Engineer, writer, illustrator and computer scientist. She has been drawing since childhood and, over the years, watched her characters gain names, memories and worlds of their own. From this meeting of art and technology came Kammara, a universe where humanity's inventions followed their own path and became worlds. She is the author of Kammara: The ORF-V Saga, Volume 1.",
  },
} satisfies Record<Locale, Record<string, string | string[]>>;

/** Começo do enredo aprovado pela autora. */
const TEASER_SUMMARY: Record<Locale, string[]> = {
  pt: [
    'Em ORF-V vivem os Elerüns, um povo de gigantes gentis, em vilas ligadas por pontes suspensas. Orvian é o guardião das pontes.',
    'No fim de um dia de trabalho, ele encontra Tomu parado sobre uma delas, de olhos abertos, sem responder. Logo, vilas inteiras estão assim.',
    "De LUNN'P1, o planeta das águas, chegam Erú'Rin e Lúm'Esha para ajudar.",
  ],
  en: [
    'ORF-V is home to the Elerüns, a people of gentle giants who live in villages joined by suspended bridges. Orvian is the guardian of the bridges.',
    'At the end of a working day, he finds Tomu standing still on one of them, eyes open, not responding. Soon, entire villages are the same.',
    "From LUNN'P1, the planet of water, Erú'Rin and Lúm'Esha come to help.",
  ],
};

export interface PortfolioPage {
  copy: (typeof COPY)[Locale];
  background: string | null;
  heroImage: string;
  teaserPoster: string;
  teaserSummary: string[];
  planets: PortfolioPlanet[];
  firstPagesUrl: string;
  amazonUrl: string;
  appBanner: KammaraAppBannerContent;
  authorRole: string;
}

export function getPortfolioPage(locale: Locale): PortfolioPage {
  return {
    copy: COPY[locale],
    background: getKammaraBg('kammara'),
    heroImage: mediaUrl('/imgs/kammara/orfv/_scenes/4Vila_Central.jpg'),
    teaserPoster: '/docs/kammara-teaser.jpg',
    teaserSummary: TEASER_SUMMARY[locale],
    // Nome, resumo e imagem vêm do próprio mundo, como em /kammara.
    planets: TRAILERS.flatMap(({ id, videoId }) => {
      const world = getWorld(id, locale);
      if (!world) return [];
      return [
        {
          id,
          name: world.name,
          summary: world.summary[0] ?? '',
          image: world.bgImage ?? undefined,
          trailerId: videoId,
        },
      ];
    }),
    firstPagesUrl: '/docs/kammara-capa-e-capitulo-1.pdf',
    amazonUrl: 'https://a.co/d/0fOqc7NW',
    appBanner: getKammaraAppBanner(locale),
    authorRole: 'World Systems Engineer • Writer • Illustrator',
  };
}
