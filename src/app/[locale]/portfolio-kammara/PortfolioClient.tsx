'use client';
import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { Box, Flex, Grid, Heading, Link, Text } from '@chakra-ui/react';
import { useChromeTint } from '@/components/ChromeTint';
import { CreatureSection } from '@/components/CreatureSection';
import { KammaraAppBanner } from '@/components/KammaraAppBanner';
import { KammaraCard } from '@/components/KammaraCard';
import { KammaraPlanetCard } from '@/components/KammaraPlanetCard';
import { KammaraPlanetTitle } from '@/components/KammaraPlanetTitle';
import { YouTubePlayer } from '@/components/YouTubePlayer';
import type { PortfolioPage } from '@/lib/content/portfolio';
import { worldCrestGlyph } from '@/theme/kalunGlyphs';
import { palettes } from '@/theme/palettes';
import { KammaraStarField } from '../kammara/KammaraStarField';

const palette = palettes.kammara;
const accent = palette.colors[0];
const crest = worldCrestGlyph('kammara');

/** Mesmas margens dos blocos da página /kammara. */
function Block({ children }: { children: ReactNode }) {
  return (
    <Box width="100%" my={{ base: 'xl', lg: '4xl' }} px={{ base: '25px', md: '2rem', xl: '3rem' }}>
      {children}
    </Box>
  );
}

function Title({ name, category, children }: { name: string; category: string; children: ReactNode }) {
  return (
    <KammaraPlanetTitle
      name={name}
      palette="kammara"
      category={category}
      declarer="universe"
      crestGlyph={crest}
      descriptionMaxWidth="880px"
      nameSize="h2"
      description={children}
    />
  );
}

/** Painel de texto do site (o mesmo da página /kammara), na altura do vizinho. */
function Panel({ name, children }: { name: string; children: ReactNode }) {
  return (
    <Box
      flex={1}
      minW={0}
      width="100%"
      // No celular o painel acompanha o texto, em vez da altura fixa com rolagem.
      css={{ '@media (max-width: 767px)': { '& > [data-testid="kammara-card"]': { height: 'auto' } } }}
    >
      <KammaraCard
        name={name}
        showHeader={false}
        category=""
        color={accent}
        darkColor={palette.dark}
        crestGlyph={crest}
        tabs={[{ id: name, icon: '⊙', label: name, title: name, content: <Flex direction="column" justify="center" minH="100%">{children}</Flex> }]}
      />
    </Box>
  );
}

/** Portfólio de Kammara: as peças da página /kammara, só com o essencial. */
export function PortfolioClient({
  copy,
  background,
  heroImage,
  teaserPoster,
  teaserSummary,
  planets,
  amazonUrl,
  pdfUrl,
  appBanner,
  authorRole,
}: PortfolioPage) {
  const { setTintColor } = useChromeTint();
  useEffect(() => {
    setTintColor(palette.dark);
    return () => setTintColor(null);
  }, [setTintColor]);

  // Um trailer por vez: abrir outro planeta fecha o que estava tocando.
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <>
      <Flex as="section" position="relative" minH={{ base: '34rem', md: '80vh' }} alignItems="flex-end">
        <Image src={heroImage} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
        <Box
          position="absolute"
          inset={0}
          aria-hidden="true"
          css={{ background: `linear-gradient(180deg, transparent 20%, ${palette.dark} 100%)` }}
        />
        <Box position="relative" width="100%" px={{ base: '25px', md: '2rem', xl: '3rem' }} pt="5xl" pb="xl">
          <Text textStyle="label" color="textOverlayBright" m={0} mb="sm">{copy.heroText}</Text>
          <Heading as="h1" textStyle="heading" fontSize="h1" lineHeight={1} letterSpacing="heroTitle" color="white" m={0} mb="base">
            {copy.heading}
          </Heading>
          <Box height="1px" width="80px" mb="base" css={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
          <Box fontSize={{ base: 'lg', md: 'section' }} lineHeight={1.6} color="textOverlayBright" maxW="44rem">
            {copy.logline.map((line) => <Text key={line} m={0} mb="sm">{line}</Text>)}
          </Box>
        </Box>
      </Flex>

      <CreatureSection
        id="kammara"
        gradient={palette.gradient}
        accentColor={palette.colors[4]}
        bgImage={background ?? undefined}
      >
        <KammaraStarField />

        <Title name={copy.teaserHeading} category={copy.heading}>{copy.teaserText}</Title>
        <Block>
          <Grid templateColumns={{ base: '1fr', lg: '1.35fr 1fr' }} gap={{ base: '2rem', lg: '2.5rem' }} alignItems="stretch">
            <Box alignSelf="center" borderRadius="homePlanetCompact" css={{ outline: `2px solid ${accent}`, outlineOffset: '6px' }}>
              <YouTubePlayer
                videoId={copy.teaserVideoId}
                title={copy.teaserText}
                poster={teaserPoster}
                playLabel={copy.playLabel}
                sizes="(max-width: 991px) 100vw, 60vw"
              />
            </Box>
            <Panel name={copy.teaserHeading}>
              {teaserSummary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Panel>
          </Grid>
        </Block>

        <Title name={copy.bookHeading} category={copy.heading}>{copy.bookTitle}</Title>
        <Block>
          <Flex
            direction={{ base: 'column', md: 'row' }}
            align={{ base: 'center', md: 'stretch' }}
            justify="center"
            gap="2.5rem"
            maxW="1180px"
            mx="auto"
          >
            <Box
              position="relative"
              width={{ base: '260px', md: '320px' }}
              alignSelf="center"
              aspectRatio={2 / 3}
              flexShrink={0}
              overflow="hidden"
              borderRadius="homePlanetCompact"
              css={{ outline: `2px solid ${accent}`, outlineOffset: '6px' }}
            >
              <Image src={copy.bookCover} alt={copy.bookTitle} fill sizes="320px" style={{ objectFit: 'cover' }} />
            </Box>
            <Panel name={copy.bookHeading}>
              <h3>
                {copy.bookTagline[0]}
                <br />
                {copy.bookTagline[1]}
              </h3>
              {copy.bookBlurb.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <Flex wrap="wrap" align="center" gap="lg" mt="base">
                <Link
                  href={amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  bg={accent}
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
                <Link
                  href={pdfUrl}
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
              <Text fontSize="sm" mt="base" mb={0}>{copy.pdfNote}</Text>
            </Panel>
          </Flex>
        </Block>

        <Title name={copy.planetsHeading} category={copy.heading}>{copy.planetsText}</Title>
        <Block>
          <Grid templateColumns={{ base: '1fr', xl: '1fr 1fr' }} gap="lg">
            {planets.map((planet) =>
              playingId === planet.id ? (
                <Box
                  key={planet.id}
                  alignSelf="center"
                  borderRadius="homePlanetCompact"
                  css={{
                    outline: `2px solid ${palettes[planet.id].colors[0]}`,
                    outlineOffset: '6px',
                    boxShadow: `0 20px 60px ${palettes[planet.id].colors[0]}50`,
                  }}
                >
                  <YouTubePlayer
                    videoId={planet.trailerId}
                    title={`${planet.name}: trailer`}
                    poster={planet.image ?? ''}
                    playLabel={copy.trailerLabel}
                    startPlaying
                  />
                </Box>
              ) : (
                <KammaraPlanetCard
                  key={planet.id}
                  id={planet.id}
                  name={planet.name}
                  summary={planet.summary}
                  image={planet.image}
                  category={copy.planetCategory}
                  crestGlyph={worldCrestGlyph(planet.id)}
                  color={palettes[planet.id].colors[0]}
                  darkColor={palettes[planet.id].dark}
                  actionLabel={copy.trailerLabel}
                  onSelect={setPlayingId}
                />
              ),
            )}
          </Grid>
        </Block>

        <Title name={copy.appHeading} category={copy.heading}>{copy.appText}</Title>
        <Block>
          <KammaraAppBanner
            worldName={copy.heading}
            eyebrow={appBanner.eyebrow}
            title={appBanner.title}
            description={appBanner.description}
            image={appBanner.backgroundImage}
            iconImage={appBanner.iconImage}
            crestGlyph={crest}
            color={accent}
            darkColor={palette.dark}
            stores={appBanner.stores}
          />
        </Block>

        <Title name="Guitta Monatega" category={copy.authorCategory}>
          <Text as="span" display="block" fontWeight="semibold" mb="sm">{authorRole}</Text>
          {copy.authorBio}
          <Link
            href={copy.studioUrl}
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
        </Title>
      </CreatureSection>
    </>
  );
}
