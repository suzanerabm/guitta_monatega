'use client';
import { useEffect, type ReactNode } from 'react';
import Image from 'next/image';
import { Box, Flex, Grid, Heading, Link, Text } from '@chakra-ui/react';
import { useChromeTint } from '@/components/ChromeTint';
import { CreatureSection } from '@/components/CreatureSection';
import { LazyVideo } from '@/components/LazyVideo';
import type { ZecoPortfolioPage } from '@/lib/content/portfolioZeco';
import { palettes } from '@/theme/palettes';

const palette = palettes.zeco;
const colors = palette.bichittos!;
const bands = colors.sectionBands!;
const cream = colors.textColor;
const frame = { outline: '2px solid white', outlineOffset: '6px' };

/** Gravata, título, fio e texto: o mesmo desenho dos títulos de Kammara. */
function SectionTitle({
  eyebrow,
  title,
  color,
  size = 'h2',
  as = 'h2',
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  color: string;
  size?: 'h2' | 'h3';
  as?: 'h1' | 'h2' | 'h3';
  children?: ReactNode;
}) {
  return (
    <Flex direction="column" gap="sm" color={color}>
      <Text textStyle="heading" fontSize="xs" letterSpacing="hero" textTransform="uppercase" m={0}>
        {eyebrow}
      </Text>
      <Heading as={as} textStyle="heading" fontSize={size} lineHeight={1.1} letterSpacing="heroTitle" color="inherit" m={0}>
        {title}
      </Heading>
      <Box height="1px" width="80px" my="xs" css={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
      {children && (
        <Box fontSize={{ base: 'md', md: 'lg' }} lineHeight={1.7} maxW="880px">
          {children}
        </Box>
      )}
    </Flex>
  );
}

/** Faixa de cor com o paralaxe da página /bichittos por trás (`still` desliga em faixas baixas, onde o fundo descobriria a borda). */
function Band({ id, color, still, children }: { id: string; color: keyof typeof bands; still?: boolean; children: ReactNode }) {
  return (
    <CreatureSection id={id} gradient={bands[color]} bgImage={colors.bgImage} bgOpacity={0.16} noParallax={still}>
      <Flex
        direction="column"
        gap={{ base: 'xl', md: '3xl' }}
        maxW="1200px"
        mx="auto"
        px={{ base: '1.5rem', md: '3rem' }}
        py={{ base: 'xl', md: '3xl' }}
      >
        {children}
      </Flex>
    </CreatureSection>
  );
}

/** Caixa de texto na cor do Zeco. */
function Panel({ children }: { children: ReactNode }) {
  return (
    <Flex
      direction="column"
      justify="center"
      flex={1}
      minW={0}
      gap="base"
      p={{ base: '1.5rem', md: '2.5rem' }}
      borderRadius="20px"
      fontSize={{ base: 'md', md: 'lg' }}
      lineHeight={1.7}
      color={cream}
      bg={colors.panelBg}
      css={frame}
    >
      {children}
    </Flex>
  );
}

/** Cartão com imagem ou vídeo em cima e gravata, título e texto embaixo. */
function MediaCard({
  ratio,
  media,
  eyebrow,
  title,
  verses = [],
}: {
  ratio: number;
  media: ReactNode;
  eyebrow: string;
  title: string;
  verses?: string[];
}) {
  return (
    <Flex as="article" direction="column" borderRadius="20px" overflow="hidden" bg={colors.panelBg} css={frame}>
      <Box position="relative" aspectRatio={ratio}>{media}</Box>
      <Box p={{ base: '1.5rem', md: '2rem' }}>
        <SectionTitle eyebrow={eyebrow} title={title} color={cream} size="h3" as="h3">
          {verses.length > 0 && verses.map((verse) => <Text key={verse} m={0} mb="sm">{verse}</Text>)}
        </SectionTitle>
      </Box>
    </Flex>
  );
}

/** Altura do cabeçalho fixo: a cena começa abaixo dele, para os balões não ficarem escondidos. */
const HEADER_HEIGHT = '95px';

/** Portfólio do Zeco, no mesmo padrão do portfólio de Kammara. */
export function ZecoPortfolioClient({
  copy,
  heroImage,
  story,
  videos,
  book,
  seasons,
  authorRole,
  studioUrl,
}: ZecoPortfolioPage) {
  const { setTintColor } = useChromeTint();
  useEffect(() => {
    setTintColor(palette.dark);
    return () => setTintColor(null);
  }, [setTintColor]);

  const twoColumns = { base: '1fr', md: '1fr 1fr' };
  const gap = { base: '2rem', md: '2.5rem' };

  return (
    <>
      {/* A cena ocupa a tela toda. Em telas menores o texto desce, para não cobrir os três. */}
      <Box as="section" position="relative" bg={palette.dark}>
        <Box
          position={{ base: 'relative', xl: 'absolute' }}
          inset={{ xl: `${HEADER_HEIGHT} 0 0` }}
          aspectRatio={{ base: 1, md: 12 / 7, xl: 'auto' }}
        >
          <Box display={{ base: 'block', md: 'none' }} position="absolute" inset={0}>
            <Image src={heroImage.square} alt={copy.heroAlt} fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
          </Box>
          <Box display={{ base: 'none', md: 'block' }} position="absolute" inset={0}>
            <Image src={heroImage.wide} alt={copy.heroAlt} fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: '50% 75%' }} />
          </Box>
          <Box
            display={{ base: 'none', xl: 'block' }}
            position="absolute"
            inset={0}
            aria-hidden="true"
            css={{ background: `linear-gradient(90deg, ${palette.dark}e6 0%, ${palette.dark}b3 26%, transparent 42%)` }}
          />
        </Box>
        <Flex position="relative" minH={{ xl: `max(80vh, calc(43vw + ${HEADER_HEIGHT}))` }} align="flex-end" px={{ base: '1.5rem', md: '3rem' }} pt={{ base: 'xl', xl: '5xl' }} pb={{ base: 'xl', md: '3xl' }}>
          <Box maxW={{ base: '44rem', xl: '36%' }}>
            <SectionTitle
              eyebrow={copy.heroText}
              color="white"
              as="h1"
              title={
                <>
                  {copy.heading}
                  <Text as="span" display="block" fontSize="soon" letterSpacing="tight" mt="sm">{copy.subheading}</Text>
                </>
              }
            >
              {copy.logline}
            </SectionTitle>
          </Box>
        </Flex>
      </Box>

      <Band id="livro" color="orange">
        <SectionTitle eyebrow={copy.eyebrow} title={copy.bookHeading} color={colors.text}>{copy.bookText}</SectionTitle>
        <Flex direction={{ base: 'column', md: 'row' }} align={{ base: 'center', md: 'stretch' }} gap={gap}>
          <Box
            position="relative"
            width={{ base: '260px', md: '340px' }}
            aspectRatio={513 / 738}
            alignSelf="center"
            flexShrink={0}
            overflow="hidden"
            borderRadius="20px"
            css={frame}
          >
            <Image src={book.cover} alt={copy.bookTitle} fill sizes="340px" style={{ objectFit: 'cover' }} />
          </Box>
          <Panel>
            {book.blurb.map((paragraph) => <Text key={paragraph} m={0}>{paragraph}</Text>)}
            <Flex wrap="wrap" align="center" gap="lg" mt="sm">
              {book.amazonUrl && (
                <Link
                  href={book.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  bg={cream}
                  color={palette.dark}
                  borderRadius="full"
                  px="xl"
                  py="sm"
                  textStyle="heading"
                  fontSize="lg"
                  textDecoration="none"
                  _hover={{ opacity: 0.88, textDecoration: 'none' }}
                >
                  {copy.amazonLabel}
                </Link>
              )}
              <Link
                href={book.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                color="inherit"
                fontWeight="semibold"
                textDecoration="underline"
                textUnderlineOffset="4px"
              >
                {copy.pdfLabel}
              </Link>
            </Flex>
            <Text fontSize="sm" m={0}>{copy.pdfNote}</Text>
          </Panel>
        </Flex>
      </Band>

      <Band id="movimento" color="yellow">
        <SectionTitle eyebrow={copy.eyebrow} title={copy.videosHeading} color={colors.text}>{copy.videosText}</SectionTitle>
        <Grid templateColumns={twoColumns} gap={gap}>
          {videos.map((video) => (
            <MediaCard
              key={video.src}
              ratio={16 / 9}
              media={<LazyVideo src={video.src} poster={video.poster} alt={video.label} playOn="visible" />}
              eyebrow={copy.playLabel}
              title={video.label}
            />
          ))}
        </Grid>
        <Panel>{story.map((paragraph) => <Text key={paragraph} m={0}>{paragraph}</Text>)}</Panel>
      </Band>

      <Band id="estacoes" color="orange">
        <SectionTitle eyebrow={copy.eyebrow} title={copy.seasonsHeading} color={colors.text}>{copy.seasonsText}</SectionTitle>
        <Grid templateColumns={twoColumns} gap={gap}>
          {seasons.map((season) => (
            <MediaCard
              key={season.id}
              ratio={4 / 3}
              media={<Image src={season.image} alt="" fill sizes="(max-width: 767px) 100vw, 560px" style={{ objectFit: 'cover' }} />}
              eyebrow={copy.seasonLabel}
              title={season.name}
              verses={season.verses}
            />
          ))}
        </Grid>
      </Band>

      <Band id="autora" color="yellow" still>
        <SectionTitle eyebrow={copy.authorCategory} title="Guitta Monatega" color={colors.text}>
          <Text as="span" display="block" fontWeight="semibold" mb="sm">{authorRole}</Text>
          {copy.authorBio}
          <Link
            href={studioUrl}
            display="block"
            width="fit-content"
            mt="base"
            color="inherit"
            fontWeight="semibold"
            textDecoration="underline"
            textUnderlineOffset="4px"
          >
            {copy.studioLabel}
          </Link>
        </SectionTitle>
      </Band>
    </>
  );
}
