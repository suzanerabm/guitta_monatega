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
  { id: 'orfv', videoId: 'dhpzd9agOd0' },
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
    amazonLabel: 'Ver na Amazon',
    pdfLabel: 'Ler as primeiras páginas',
    pdfNote: 'PDF em português, com a senha enviada na inscrição.',
    appHeading: 'Aplicativo',
    appText: 'Kammara no celular, na App Store e no Google Play.',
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
    amazonLabel: 'See it on Amazon',
    pdfLabel: 'Read the first pages',
    pdfNote: 'PDF in Portuguese, with the password sent in the application.',
    appHeading: 'App',
    appText: 'Kammara on your phone, on the App Store and Google Play.',
    authorCategory: 'The author',
    studioLabel: 'Visit the Guitta Monatega Studio website',
    studioUrl: '/en',
    authorBio: "Guitta Monatega is a World Systems Engineer, writer, illustrator and computer scientist. She has been drawing since childhood and, over the years, watched her characters gain names, memories and worlds of their own. From this meeting of art and technology came Kammara, a universe where humanity's inventions followed their own path and became worlds. She is the author of Kammara: The ORF-V Saga, Volume 1.",
  },
} satisfies Record<Locale, Record<string, string | string[]>>;

/** Texto da autora na descrição do teaser no YouTube. */
const TEASER_SUMMARY: Record<Locale, string[]> = {
  pt: [
    "Em LUNN'P1, o planeta das águas vivas, os Shal'ún seguem sua rotina. A colheita, as risadas, a luz refletida nas águas ao final do dia.",
    'No planeta de pedra ORF-V, os Elerüns preparam sua refeição comunitária, como em qualquer outro dia. Tudo está como deveria estar. Até que Orvian, o guardião, percebe algo fora do lugar. Algo difícil de descrever. Algo no ar.',
    "Ele ativa o protocolo e, do outro lado do universo, LUNN'P1 ouve o chamado.",
    'O que estará acontecendo?',
    'Venha investigar o que está causando essa perturbação em ORF-V.',
  ],
  en: [
    "On LUNN'P1, the planet of living water, the Shal'ún go about their daily lives. The harvest, the laughter, the light reflected on the water at the end of the day.",
    'On the stone planet ORF-V, the Elerüns prepare their communal meal, just like any other day. Everything is as it should be. Until Orvian, the guardian, notices something out of place. Something difficult to describe. Something in the air.',
    "He activates the protocol, and on the other side of the universe, LUNN'P1 hears the call.",
    'What could be happening?',
    "Come investigate what's causing the disturbance on ORF-V.",
  ],
};

export interface PortfolioPage {
  copy: (typeof COPY)[Locale];
  background: string | null;
  heroImage: string;
  teaserPoster: string;
  teaserSummary: string[];
  planets: PortfolioPlanet[];
  amazonUrl: string;
  pdfUrl: string;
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
    amazonUrl: 'https://a.co/d/0fOqc7NW',
    pdfUrl: '/docs/rio2c-kammara-capitulo-1.pdf',
    appBanner: getKammaraAppBanner(locale),
    authorRole: 'World Systems Engineer • Writer • Illustrator',
  };
}
