// src/theme/palettes.ts
import { mediaUrl } from '@/lib/media';

export type PaletteName =
  | 'bichittos' | 'napcat' | 'zeco' | 'taylo' | 'miscelania' | 'cheiodebolinha'
  | 'kammara' | 'lunnp1' | 'eni4' | 'triplec' | 'orfv' | 'z1' | 'gotto' | 'arte'
  | 'digg' | 'memphis'
  | 'malloc' | 'mesh' | 'sharp'
  | 'livros';

/** Criaturas do Bichittos. */
export type CreatureId =
  | 'napcat' | 'zeco' | 'taylo' | 'miscelania' | 'cheiodebolinha';

export interface Palette {
  colors: string[];
  text: string;
  dark: string;
  gradient: string;
  gradientBg: string;
  /** Cor primária do hero (KammaraPlanetTitle): nome grande, glifo, halos.
   *  Default: colors[0]. Use quando o hero precisa de cor própria (ex: Gotto,
   *  cujo card usa colors[0] claro mas o hero fica melhor em uva). */
  heroColor?: string;
  /** Cor do texto do resumo sob o nome no hero. Default: branco do tema
   *  (textOverlayBright). Use quando o fundo do planeta é claro (ex: Gotto). */
  heroTextColor?: string;
  /** Cor da moldura (border + outline) dos cards do planeta. Default: colors[0].
   *  Alavanca de tema: a maioria dos planetas omite (herda colors[0]); defina
   *  só quando a borda precisa destacar de forma diferente (ex: Gotto). */
  border?: string;
  /** Cor do título/glifo do cabeçalho da galeria de personagens
   *  ("CHARACTERS · <MUNDO>"). Default: colors[0]. */
  charactersTitleColor?: string;
  /**
   * Fonte única de verdade para o BichittosClient — só definido para as
   * criaturas do Bichittos. Mudou aqui, mudou na página.
   */
  bichittos?: {
    /** Cor do nome grande do personagem (hero h1, fora do card). */
    name: string;
    /** Cor do texto curto do CreatureCard (fora do banner). */
    text: string;
    /** Cor do título <h2> dentro do DSTextPanel. Se `borderColor` não for
     *  definido, esta cor também é usada como borda do painel. */
    titleColor: string;
    /** Cor da borda (outline) do DSTextPanel. Se não definido, cai em
     *  `titleColor`. Permite descolar título e moldura quando precisar. */
    borderColor?: string;
    /** Cor dos <p> dentro do DSTextPanel. */
    textColor: string;
    /** Cor dos cantos HUD, fundo/borda da pill e dropcap. */
    accent: string;
    /** Cor do texto da pill (segundo acento, usado no dropcap também). */
    accentAlt: string;
    /** Imagem de fundo parallax da seção. */
    bgImage?: string;
    /** Fundo do card da criatura no banner de Bichittos da home. */
    homeBannerBackground?: string;
    /** Texto da pill (ex: "Gato · Sonhador"). */
    tag: string;
    /** Fundo translúcido do DSTextPanel (default: rgba(0,0,0,0.3)). */
    panelBg?: string;
    /** Fundo do painel longo de história abaixo do card principal. */
    storyPanelBg?: string;
    /** Faixas que se alternam entre as seções de uma página (laranja e amarelo). */
    sectionBands?: { orange: string; yellow: string };
    /** Cor do overlay inferior do card principal. Default: `dark`. */
    cardOverlay?: string;
    /** Cor da legenda e da borda dos cards do CharacterStrip.
     *  Se não definido, cai em `titleColor`. */
    stripColor?: string;
  };
  /** HeroSection da página do mundo (bg + cores de texto). Opcional. */
  hero?: {
    background: string;
    textColor: string;
    labelColor: string;
  };
}

export const palettes: Record<PaletteName, Palette> = {
  bichittos: {
    colors: ['#ff6b9d', '#ffa751', '#ffe259', '#6dd5fa', '#ffffff', '#ffffff'],
    text: '#2d2d2d',
    dark: '#1a1a2e',
    gradient: 'linear-gradient(135deg, #ff6b9d, #ffa751, #ffe259, #6dd5fa)',
    gradientBg: 'linear-gradient(135deg, #ff6b9d, #ffa751, #ffe259, #6dd5fa)',
  },
  napcat: {
    colors: ['#4a7eff', '#546db0', '#c4d4ff', '#0f1a4a', '#dde5ff', '#1e3a7a'],
    text: '#c4d4ff',
    dark: '#2e0429',
    gradient: 'linear-gradient(135deg, #0f1a4a, #0f1a33, #c4d4ff)',
    gradientBg: 'linear-gradient(160deg, #0f1a4a 10%, #1e3a7a 40%, #0f1a4a 100%)',
    bichittos: {
      name: '#c4d4ff', // hero "Napcat" grande fora do card
      text: '#c4d4ff',       // texto do CreatureCard externo
      // titleColor: '#29bade', // h2 "Napcat & Violeta" dentro do painel + borda
      titleColor: '#c4d4ff', // h2 "Napcat & Violeta" dentro do painel + borda
      textColor: '#c4d4ff',  // parágrafos dentro do painel
      accent: '#c4d4ff',  
      accentAlt: '#c4d4ff',  // texto da pill
      bgImage: mediaUrl('/imgs/bichittos/_bg/violeta_caminha.jpg'),
      homeBannerBackground:
        'radial-gradient(circle at 10% 18%, rgba(74, 126, 255, 0.12) 0 7%, transparent 7.4%), radial-gradient(circle at 78% 42%, rgba(74, 126, 255, 0.1) 0 5%, transparent 5.4%), linear-gradient(180deg, #20205f 0%, #292262 52%, #33286c 100%)',
      tag: 'Gato · Sonhador',
      panelBg: 'rgb(30, 58, 122, 0.8)',
      // panelBg: '#3b0033',
    },
  },
  zeco: {
    colors: ['#ff8c42', '#ff6b35', '#ffa751', '#f58020', '#f8e8da', '#f58020'],
    text: '#7ed63b',
    dark: '#483727',
    gradient: 'linear-gradient(155deg, #4a2512 0%, #7a3d1a 45%, #c56b2e 100%)',
    gradientBg: 'linear-gradient(160deg, #fece95 0%, #f57f20 40%, #fece95 100%)',
    bichittos: {
      name: '#483727',
      text: '#592e06',
      titleColor: '#f58020',
      textColor: '#fece95',
      accent: '#f58020',
      accentAlt: '#fece95',
      bgImage: mediaUrl('/imgs/bichittos/_bg/primaveracena_12_ipe.jpg'),
      homeBannerBackground:
        'radial-gradient(circle at 16% 12%, rgba(255, 255, 255, 0.14) 0 12%, transparent 12.4%), linear-gradient(180deg, #ffab47 0%, #ff8b27 45%, #ed6e15 100%)',
      tag: 'Hamster · Quintal',
      panelBg: '#592e06',
      // panelBg: 'rgb(245, 128, 32, 0.6)',
      // panelBg: 'rgba(255,255,255,0.12)',
      stripColor: '#fece95',
      borderColor: '#fece95',
      sectionBands: { orange: '#f9a052', yellow: '#ffd767' },
    },
  },
  taylo: {
    colors: ['#8fa9bf', '#71899e', '#526979', '#f7e5d0', '#d8c4ad', '#394d5c'],
    text: '#8fa9bf',
    dark: '#8fa9bf',
    gradient: 'linear-gradient(135deg, #f7e5d0, #eee2d7, #d8c4ad)',
    gradientBg: 'linear-gradient(160deg, #f7e5d0 0%, #e6dfd9 55%, #c7d2dc 100%)',
    bichittos: {
      name: '#8fa9bf',
      text: '#8fa9bf',
      titleColor: '#8fa9bf',
      textColor: '#8fa9bf',
      accent: '#e4ebf1',
      accentAlt: '#b58a49',
      bgImage: mediaUrl('/imgs/bichittos/taylo/_backgrounds/new_cena_fundo.jpg'),
      homeBannerBackground:
        'radial-gradient(circle at 85% 82%, rgba(143, 169, 191, 0.16) 0 18%, transparent 18.4%), linear-gradient(180deg, #f9eddf 0%, #f5eadf 52%, #e9eef2 100%)',
      tag: 'Amigos · Natureza',
      panelBg: 'rgba(247, 229, 208, 0.88)',
      storyPanelBg: 'rgba(247, 229, 208, 0.9)',
      cardOverlay: '#f7e5d0',
    },
  },
  miscelania: {
    colors: ['#c266ea', '#764ba2', '#fefdff', '#450a3c', '#ddd4f4', '#4f0a42'],
    text: '#ddd4f4',
    dark: '#1a1432',
    gradient: 'linear-gradient(135deg, #105714, #2a952f, #e3f0e4)',
    gradientBg: 'linear-gradient(160deg, #2a1b5c 0%, #4c2a8a 40%, #2a952f 100%)',
    bichittos: {
      name: '#b5a2dc',
      text: '#ddd4f4',
      titleColor: '#977ad1',
      textColor: '#ddd4f4',
      accent: '#b5a2dc',
      accentAlt: '#977ad1',
      bgImage: mediaUrl('/imgs/bichittos/_bg/miscelania.png'),
      tag: 'Mágica',
    },
  },
  cheiodebolinha: {
    colors: ['#3a5a8c', '#2c4a6e', '#8badc4', '#b0cfe0', '#081e28', '#1a3a48'],
    text: '#edf0f2',
    dark: '#0c144e',
    gradient: 'linear-gradient(135deg, #1a299f, #1a299f, #1a299f)',
    gradientBg: 'linear-gradient(160deg, #1a299f 0%, #1a299f 40%, #1a299f 100%)',
    bichittos: {
      name: '#3ae9f2',
      text: '#edf0f2',
      titleColor: '#3ae9f2',
      textColor: '#edf0f2',
      accent: '#3ae9f2',
      accentAlt: '#83e5ea',
      bgImage: mediaUrl('/imgs/bichittos/_bg/ceu_nuvem.jpg'),
      homeBannerBackground:
        'radial-gradient(ellipse at 18% 70%, rgba(237, 240, 242, 0.16) 0 12%, transparent 12.5%), radial-gradient(ellipse at 78% 62%, rgba(237, 240, 242, 0.12) 0 16%, transparent 16.5%), linear-gradient(180deg, #263eae 0%, #4264bc 52%, #68c5dc 100%)',
      tag: 'Elefante · Medroso',
      panelBg: 'rgb(47, 49, 113)',
    },
  },
  // === LIVROS (Bichittos) ===
  // Aba "Books" que reúne os livros de todas as criaturas. colors[0] = cor
  // dos cards/texto sobre o fundo escuro; dark = fundo sólido da camada de
  // baixo (atrás do grid); gradient = degradê da camada de baixo; gradientBg
  // = degradê da camada de cima (título "Books"). Paleta própria, separada
  // de `bichittos` (usada no HeroSection do topo da página).
  livros: {
    // Combinação própria — rosa → laranja → amarelo, quente e festiva,
    // diferente da paleta do Zeco (que foi só um ponto de partida).
    //
    // Campos REALMENTE usados na seção "Livros" (ver BichittosClient.tsx):
    //   colors[0]  → accentColor do CreatureSection + cor dos BookPanel
    //   dark       → cor do título/texto (CreatureCard) + overlay escuro
    //   gradientBg → fundo da camada de cima (atrás do título "Books")
    //   bichittos.bgImage → imagem de fundo com parallax
    //   bichittos.panelBg → fundo translúcido da camada de baixo
    // Os demais campos abaixo (`text`, `gradient`, `colors[1..5]`, resto de
    // `bichittos`) existem só porque `Palette`/`bichittos` exigem esses
    // campos no tipo — não aparecem em tela aqui, então valem qualquer coisa
    // coerente (repetindo valores já usados) em vez de inventar cor snova.
    colors: ['#dda026', '#dda026', '#dda026', '#dda026', '#dda026', '#dda026'],
    text: '',
    dark: '#3f1c0d',
    gradient: 'linear-gradient(155deg, #4a2512 0%, #7a3d1a 45%, #c56b2e 100%)',
    gradientBg: 'linear-gradient(160deg, #fece95 0%, #f57f20 40%, #fece95 100%)',
    bichittos: {
      name: '#572d0d',
      text: '#b66120',
      titleColor: '#b66120',
      textColor: '#ffe5b4',
      accent: '#b66120',
      accentAlt: '#ffe5b4',
      bgImage: mediaUrl('/imgs/bichittos/_bg/primaveracena_12_ipe.jpg'),
      tag: '',
      // Translúcido, igual ao default do DSTextPanel — deixa a imagem de
      // fundo (parallax) aparecer por trás, como nas criaturas reais.
      panelBg: 'rgba(225, 113, 27, 0.7)',
    },
  },
  kammara: {
    colors: ['#d4cbf0', '#b8a9e8', '#7a60b0', '#a898d0', '#2d1b69', '#0a0a2e'],
    text: '#b8a9e8',
    dark: '#0a0a2e',
    // --gradient-kammara: used by CreatureSection background
    gradient: 'linear-gradient(135deg, #0a0a2e, #1a1a4e, #2d1b69, #0f3460)',
    // --gradient-kammara-card: used by DSMainCard inside the kammara section
    // Has solid black bookends so it sits flush over the bg.
    gradientBg: 'linear-gradient(135deg, #000000, #0a0a2e, #1a1a4e, #000000)',
    hero: {
      background: 'linear-gradient(135deg, #0a0a2e, #1a1a4e, #2d1b69, #0f3460, #0a0a2e)',
      textColor: '#ffffff',
      labelColor: 'rgba(255,255,255,0.6)',
    },
  },
  lunnp1: {
    colors: ['#00e676', '#00c853', '#c6eed6', '#59f397', '#00c853', '#c6eed6'],
    text: '#c6eed6',
    dark: '#002e14',
    gradient: 'linear-gradient(135deg, #004d25, #00c853, #00e676)',
    gradientBg: 'linear-gradient(160deg, #001a0e 0%, #003d1a 40%, #002e14 100%)',
  },
  eni4: {
    colors: ['#e8a317', '#c47f0a', '#f5c842', '#1a1005', '#c47f0a', '#f5c842'],
    text: '#f5c842',
    // Used by FilterBar / Header / Breadcrumb as the chrome tint color.
    // Needs to be visibly "eni4" (not indistinguishable from black) while
    // still dark enough to host light text.
    dark: '#3a2608',
    gradient: 'linear-gradient(135deg, #8a5a0a, #e8a317, #f5c842)',
    gradientBg: 'linear-gradient(160deg, #1a1005 0%, #3a2a0a 40%, #2a1c06 100%)',
  },
  triplec: {
    // colors[1] = panel title (lavanda clara, alto contraste sobre bg verde)
    // colors[2] = body text (verde-menta quase off-white, mantém identidade)
    // colors[3] = world heading h1 (lavanda ainda mais clara pra máximo destaque)
    // colors[0/4/5] = usados em gradients e acentos, não viram texto
    colors: ['#a78bfa', '#b09dea', '#d4e8d4', '#c4b5fd', '#0e3a1a', '#1a4a30'],
    text: '#dbe5de',
    // Used by FilterBar chrome tint — roxo-profundo vibrante em vez de
    // quase-preto, pra ser perceptível junto com os outros mundos.
    dark: '#180c36',
    gradient: 'linear-gradient(135deg, #00e86a 0%, #00e86a 35%, #7b4fbf 70%, #2a5caa 100%)',
    // Deep forest green → mid green → dark edges. Harmonizes with the
    // verdant Niul Forest bg image instead of tinting it purple.
    gradientBg: 'linear-gradient(160deg, #081a10 0%, #1a3a22 40%, #0e2a18 70%, #081a10 100%)',
  },
  // === MALLOC ===
  // Verde tech + teal shilo. Instinto, cavernas pulsantes, circuitos integrados nas rochas.
  malloc: {
    colors: ['#22c55e', '#14b8a6', '#4ade80', '#059669', '#0a3a1f', '#1a4a30'],
    text: '#0a3a1f',
    dark: '#050f08',
    gradient: 'linear-gradient(135deg, #22c55e 0%, #4ade80 30%, #14b8a6 65%, #059669 100%)',
    // Cavernas profundas de malloc — verde tech pulsante sobre rocha úmida.
    // O teal do shilo brilha entre as camadas geológicas.
    gradientBg: 'linear-gradient(160deg, #050f08 0%, #0a2818 35%, #0e3520 65%, #050f08 100%)',
  },
  // === MESH ===
  // Prata-azulado + verde kemita. Arquitetura modular, pontes hexagonais, simetria.
  mesh: {
    colors: ['#3b82f6', '#60a5fa', '#7c3aed', '#6d28d9', '#1e3a8a', '#1a0f3d'],
    text: '#1a0f3d',
    dark: '#080420',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 30%, #6d28d9 65%, #4c1d95 100%)',
    // Azul-real + roxo-noite vibrante, porém mais dark que a B. Mantém
    // saturação alta (blue-600 → violet-700) mas com anchors mais
    // profundos pra preservar a identidade fria-geométrica.
    gradientBg: 'linear-gradient(160deg, #080420 0%, #141638 30%, #2e1065 55%, #141638 80%, #080420 100%)',
  },
  // === SHARP ===
  // Branco puro + verde claro + azul-prateado. Megacidades seladas, validação, luz fria.
  sharp: {
    colors: ['#cee4da', '#689674', '#173d14', '#6a87ab', '#64748b', '#1e293b'],
    text: '#334155',
    dark: '#03170e',
    gradient: 'linear-gradient(135deg, #0a0f14 0%, #0c1e16 35%, #0e2a1c 70%, #0a0814 100%)',
    // Deep dark: slate-escuro → verde-floresta profundo → roxo-noite.
    // Mantém identidade fria-selada sem clarear demais.
    gradientBg: 'linear-gradient(160deg, #0a0f14 0%, #0c1e16 30%, #0e2a1c 55%, #1a0f3d 80%, #0a0814 100%)',
  },
  orfv: {
    colors: ['#cf568c', '#cf568c', '#40d0e8', '#cf568c', '#3a1860', '#9040a0'],
    text: '#e2dce9',
    dark: '#1e0c48',
    gradient: 'linear-gradient(135deg, #d4829a 0%, #d4829a 70%, #40d0e8 100%)',
    gradientBg: 'linear-gradient(160deg, #0c0620 0%, #1a0c40 40%, #081828 100%)',
  },
  z1: {
    // Azul-gelo: os cinzas-aço originais recebem um leve viés no canal azul
    // (mais azul, um pouco menos vermelho) — gelado sem virar azul berrante,
    // mantendo o clima frio e preciso do planeta.
    colors: ['#a8bccf', '#828fa4', '#cfdae6', '#828fa4', '#626f86', '#252a36'],
    text: '#cfdae6',
    dark: '#101520',
    gradient: 'linear-gradient(135deg, #626f86, #a8bccf, #cfdae6)',
    gradientBg: 'linear-gradient(160deg, #101520 0%, #252a36 40%, #141b28 100%)',
  },
  gotto: {
    // Fundo do planeta ESCURO (roxo→uva) como os outros planetas; cards com
    // fundo roxo-uva profundo (dark). Textos/accents claros (pêssego/creme).
    // colors[0] = accent + hero + título/subtítulo dos cards (h3, "PLANETA", nome) — pêssego
    // colors[1] = title do painel (DSMainCard) — pêssego claro
    // colors[2] = body text dos cards — creme claro
    // colors[3] = não usado no hero (KammaraPlanetTitle usa colors[0])
    // colors[4..5] = usados em bordas/sombras
    colors: ['#ffcda8', '#ffe0c8', '#f7eee4', '#532e77', '#7a5a90', '#4a3560'],
    text: '#f7eee4',
    // Hero em cores escuras — o fundo do planeta é claro (creme→pêssego→roxo),
    // então nome/glifo e o texto do resumo precisam ler sobre claro. Os cards
    // seguem usando colors[0] (pêssego) sobre seu próprio fundo escuro.
    heroColor: '#58238a',
    heroTextColor: '#3a2140',
    // Moldura dos cards em dark purple (mais contraste que o pêssego colors[0]).
    border: '#3a2140',
    charactersTitleColor: '#3a2140',
    // Fundo translúcido dos cards — roxo-uva profundo (card escuro).
    dark: '#360b5e',
    // Identidade do Gotto (ver arte: névoa creme, cogumelos pêssego, flores
    // roxas pontuais). Claro e etéreo: creme/bege domina, pêssego no meio,
    // roxo só um toque no fim (~15%). Distinto do ORF-V (escuro/saturado).
    gradient: 'linear-gradient(135deg, #f5e6d3 0%, #e8c4a8 50%, #d4bbdb 100%)',
    gradientBg: 'linear-gradient(135deg, #f5e6d3 0%, #e8c4a8 50%, #d4bbdb 100%)',
  },
  digg: {
    // Degradê marrom → verde kemita. Placeholder inicial — ajustar com a arte final.
    // colors[0] = accent (tint da CreatureSection) — verde kemita saturado
    // colors[1] = título DSTextPanel — verde-claro
    // colors[2] = corpo do texto — creme/bege claro (legível no fundo escuro)
    // colors[3] = h1 do nome do mundo — verde-musgo claro
    // colors[4..5] = bordas/sombras (marrons profundos)
    colors: ['#5a8f3c', '#9fd67a', '#eef3e2', '#7fb85a', '#3d2a14', '#241206'],
    text: '#eef3e2',
    dark: '#2a1a0a',
    gradient: 'linear-gradient(135deg, #3d2a14, #5a8f3c, #9fd67a)',
    gradientBg: 'linear-gradient(160deg, #150d05 0%, #241a0c 40%, #14200c 100%)',
  },
  memphis: {
    // Degradê cinza → azul. Placeholder inicial — ajustar com a arte final.
    // colors[0] = accent (tint da CreatureSection) — azul saturado
    // colors[1] = título DSTextPanel — azul-claro
    // colors[2] = corpo do texto — cinza-claro quase branco
    // colors[3] = h1 do nome do mundo — azul-acinzentado claro
    // colors[4..5] = bordas/sombras (cinza-azulado profundo)
    colors: ['#4a86c8', '#8fbde8', '#e6ecf2', '#6fa2d4', '#2a3542', '#141c26'],
    text: '#e6ecf2',
    dark: '#1c2530',
    gradient: 'linear-gradient(135deg, #2a3542, #4a86c8, #8fbde8)',
    gradientBg: 'linear-gradient(160deg, #0d1218 0%, #1a2430 40%, #101820 100%)',
  },
  arte: {
    colors: ['#f5f5f5', '#e8e8e8', '#d4d4d4', '#f0f0f0', '#cccccc', '#999999'],
    text: '#2d2d2d',
    dark: '#1a1a1a',
    gradient: 'linear-gradient(135deg, #f5f5f5, #e8e8e8, #d4d4d4, #f0f0f0)',
    gradientBg: 'linear-gradient(135deg, #f5f5f5, #e8e8e8, #d4d4d4, #f0f0f0)',
  },
};
