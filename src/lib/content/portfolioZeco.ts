// Conteúdo da página de portfólio do Zeco (só para quem recebe o link).
//
// Mesmo princípio de portfolio.ts: os textos ficam fora de src/i18n/messages
// para não irem ao navegador em todas as páginas. Vídeos, capa e link do livro
// vêm da mesma função que monta /bichittos.
import 'server-only';
import { getBichitto } from './bichittos';
import type { BichittoPayload, Locale } from './types';

type SeasonId = 'primavera' | 'verao' | 'outono' | 'inverno';

export interface PortfolioSeason {
  id: SeasonId;
  name: string;
  verses: string[];
  image: string;
}

const COPY = {
  pt: {
    title: 'Zeco nas estações, e seus amigos: portfólio',
    description: 'Vídeos, livro e estações de Zeco nas estações, e seus amigos.',
    eyebrow: 'Zeco',
    heading: 'Zeco nas estações',
    subheading: 'e seus amigos',
    heroText: 'Portfólio',
    heroAlt: 'Zeco, Ninha e Rui Merengue se apresentando no gramado',
    logline: 'No Sul do Brasil, onde o Natal é no calor e não tem neve, um hamster que sonha em ser chef, uma joaninha com um bolso mágico e um ratinho que sonha em voar descobrem que cada estação do ano traz uma nova aventura.',
    videosHeading: 'Zeco em movimento',
    videosText: 'As primeiras brincadeiras animadas do Zeco.',
    bookHeading: 'Livro',
    bookText: 'O primeiro livro da Coleção Bichittos, para crianças de 3 a 6 anos.',
    bookTitle: 'Zeco nas estações, e seus amigos',
    amazonLabel: 'Ver na Amazon',
    pdfLabel: 'Ler o livro completo',
    pdfNote: 'PDF em português, com a senha enviada na inscrição.',
    seasonsHeading: 'Estações',
    seasonsText: 'Cada estação do ano traz uma nova aventura.',
    seasonLabel: 'Estação',
    playLabel: 'Brincadeira',
    authorCategory: 'A autora',
    authorBio: 'Guitta Monatega é engenheira de mundos, escritora, ilustradora e cientista da computação. Desenha desde pequena e, ao longo dos anos, viu seus personagens ganharem nome, memória e mundos próprios. É autora e ilustradora de Zeco nas estações, e seus amigos, primeiro livro da Coleção Bichittos, inspirado em um pequeno companheiro de sua infância. Também é autora de Kammara: Saga ORF-V, volume 1.',
    studioLabel: 'Visite o site do Guitta Monatega Studio',
  },
  en: {
    title: 'Zeco Through the Seasons, and His Friends: portfolio',
    description: 'Videos, book and seasons of Zeco Through the Seasons, and His Friends.',
    eyebrow: 'Zeco',
    heading: 'Zeco Through the Seasons',
    subheading: 'and His Friends',
    heroText: 'Portfolio',
    heroAlt: 'Zeco, Neena and Rooey Meringue introducing themselves on the grass',
    logline: 'In the South of Brazil, where Christmas is hot and there is no snow, a hamster who dreams of being a chef, a ladybug with a magic pocket and a little mouse who dreams of flying discover that every season brings a new adventure.',
    videosHeading: 'Zeco in motion',
    videosText: "Zeco's first animated games.",
    bookHeading: 'Book',
    bookText: 'The first book in the Bichittos Collection, for children aged 3 to 6.',
    bookTitle: 'Zeco Through the Seasons, and His Friends',
    amazonLabel: 'See it on Amazon',
    pdfLabel: 'Read the full book',
    pdfNote: 'PDF in Portuguese, with the password sent in the application.',
    seasonsHeading: 'Seasons',
    seasonsText: 'Every season brings a new adventure.',
    seasonLabel: 'Season',
    playLabel: 'Game',
    authorCategory: 'The author',
    authorBio: 'Guitta Monatega is a World Systems Engineer, writer, illustrator and computer scientist. She has been drawing since childhood and, over the years, watched her characters gain names, memories and worlds of their own. She is the author and illustrator of Zeco Through the Seasons, and His Friends, the first book in the Bichittos Collection, inspired by a small companion from her childhood. She is also the author of Kammara: The ORF-V Saga, Volume 1.',
    studioLabel: 'Visit the Guitta Monatega Studio website',
  },
} satisfies Record<Locale, Record<string, string>>;

/** Versos do livro, das mesmas páginas das cenas (21, 36 e 37, 58 e 59, 75). */
const SEASONS: { id: SeasonId; name: Record<Locale, string>; verses: Record<Locale, string[]> }[] = [
  {
    id: 'primavera',
    name: { pt: 'Primavera', en: 'Spring' },
    verses: {
      pt: ['Fazer piquenique é muito legal, esta ideia foi genial.', 'A capivara veio nos conhecer, olha quantos filhotinhos começando a aparecer.'],
      en: ['A picnic is so much fun. What a brilliant idea.', 'A capybara came to meet us. Look how many babies are peeking out.'],
    },
  },
  {
    id: 'verao',
    name: { pt: 'Verão', en: 'Summer' },
    verses: {
      pt: ['Começou a chover e o Rui abriu sua florzinha, para se proteger daquela gotinha.', 'Rui Merengue tinha dado no pé. Quando percebeu, a chuva era de picolé.'],
      en: ['Uh-oh, rain! Rooey popped open his flower like an umbrella.', 'Rooey ran off to hide. But wait... it was raining popsicles!'],
    },
  },
  {
    id: 'outono',
    name: { pt: 'Outono', en: 'Fall' },
    verses: {
      pt: ['A gralha-azul esconde o pinhão e esquece, é assim que um pinheiro novo aparece.', 'A gralha-azul planta a floresta inteira, a jardineira da araucária é muito faceira.'],
      en: ["The blue jay hides a pine nut and forgets it. And that's how a pine tree grows.", 'Without meaning to, she plants a whole forest. What a sweet little gardener.'],
    },
  },
  {
    id: 'inverno',
    name: { pt: 'Inverno', en: 'Winter' },
    verses: {
      pt: ['Na festa junina tem quadrilha e fogueira.', 'Vamos dançar e rodar a noite inteira.'],
      en: ['Dancing and a bonfire.', 'And pine nuts, the ones our blue jay planted.'],
    },
  },
];

/** Contracapa, igual à do livro impresso em cada idioma. */
const BACK_COVER: Record<Locale, string[]> = {
  pt: [
    'Tem um Brasil que acho que você não conhece, um Sul onde o inverno frio aparece.',
    'O Zeco, a Ninha e o Rui querem compartilhar com você as aventuras e brincadeiras que eles mais gostam de fazer.',
    'Tem muita brincadeira e conhecimento para o seu entretenimento.',
    'Uma história em rimas para ler, brincar e descobrir o Brasil de um jeitinho diferente.',
    'Uma homenagem ao Sul do Brasil e à sua gente.',
  ],
  en: [
    'There’s a Brazil I don’t think you know: a South full of seasons, adventures, and surprises.',
    'Zeco, Neena and Rooey want to share with you the adventures and games they love to do.',
    'There’s so much fun, so much to learn, made just for you to enjoy.',
    'A story to read, to play, and explore, Brazil in a way you’ve never seen before.',
    'A tribute to the South of Brazil and its people.',
  ],
};

/** Orelha da edição brasileira (o inglês é tradução). */
const FLAP: Record<Locale, string[]> = {
  pt: [
    'Zeco nasceu de uma lembrança, de um amigo dos tempos de criança.',
    'Sempre por perto, pronto para acompanhar, na hora de estudar, observar ou brincar.',
    'Das pequenas coisas que ficaram na memória, nasceu este mundo, nasceu cada história.',
    'Entre araucárias, pinhões e Gralha-Azul, suas aventuras acontecem lá no Sul.',
    'E cada pedacinho que você encontrar guarda uma lembrança que resolveu ficar.',
  ],
  en: [
    'Zeco was born from a memory, from a childhood friend.',
    'Always close by, ready to keep you company, whether it was time to study, to watch the world or to play.',
    'From the little things that stayed in memory, this world was born, and so was every story.',
    'Among araucaria trees, pine nuts and the Blue Jay, his adventures take place down in the South.',
    'And every little piece you find holds a memory that decided to stay.',
  ],
};

/** Nome de cada brincadeira, pelo arquivo do vídeo. */
const VIDEO_LABELS: Record<string, Record<Locale, string>> = {
  zeco_jogando_bolinha: { pt: 'Jogando bolinha de gude', en: 'Playing marbles' },
  zeco_jogando_ioio: { pt: 'Jogando pião', en: 'Playing with spinning tops' },
};

export interface ZecoPortfolioPage {
  copy: (typeof COPY)[Locale];
  heroImage: { wide: string; square: string };
  story: string[];
  videos: BichittoPayload['videos'];
  book: { cover: string; blurb: string[]; amazonUrl: string | null; pdfUrl: string };
  seasons: PortfolioSeason[];
  authorRole: string;
  studioUrl: string;
}

export function getZecoPortfolioPage(locale: Locale): ZecoPortfolioPage {
  const zeco = getBichitto('zeco', locale);
  const book = zeco.books[0];

  return {
    copy: COPY[locale],
    heroImage: { wide: `/docs/zeco-abertura-${locale}.jpg`, square: `/docs/zeco-abertura-celular-${locale}.jpg` },
    story: FLAP[locale],
    videos: zeco.videos.map((video) => {
      const id = Object.keys(VIDEO_LABELS).find((key) => video.src.includes(key));
      return id ? { ...video, label: VIDEO_LABELS[id][locale] } : video;
    }),
    book: {
      cover: book?.cover ?? '',
      blurb: BACK_COVER[locale],
      amazonUrl: book?.buy?.url ?? null,
      pdfUrl: '/docs/rio2c-zeco-livro-completo.pdf',
    },
    seasons: SEASONS.map(({ id, name, verses }) => ({
      id,
      name: name[locale],
      verses: verses[locale],
      image: `/docs/zeco-${id}.jpg`,
    })),
    authorRole: 'World Systems Engineer • Writer • Illustrator',
    studioUrl: `/${locale}`,
  };
}
