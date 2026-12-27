'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { Box, Flex, chakra } from '@chakra-ui/react';

export interface YouTubePlayerProps {
  /** YouTube video id (the part after youtu.be/). */
  videoId: string;
  title: string;
  /** Still image shown until the visitor presses play. */
  poster: string;
  playLabel: string;
  /** Skips the still image: use when the visitor already pressed play elsewhere. */
  startPlaying?: boolean;
  sizes?: string;
}

/**
 * 16:9 YouTube player that only loads from YouTube after the visitor presses
 * play. Until then it is a still image, so nothing third-party runs on load.
 */
export function YouTubePlayer({
  videoId,
  title,
  poster,
  playLabel,
  startPlaying = false,
  sizes = '(max-width: 767px) 100vw, 720px',
}: YouTubePlayerProps) {
  const [playing, setPlaying] = useState(startPlaying);

  return (
    <Box position="relative" width="100%" aspectRatio={16 / 9} overflow="hidden" borderRadius="homePlanetCompact" bg="black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      ) : (
        <chakra.button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${playLabel}: ${title}`}
          position="absolute"
          inset={0}
          width="100%"
          cursor="pointer"
          _focusVisible={{ outline: '3px solid', outlineColor: 'white', outlineOffset: '-6px' }}
        >
          <Image src={poster} alt="" fill sizes={sizes} style={{ objectFit: 'cover' }} />
          <Flex
            position="absolute"
            top="50%"
            left="50%"
            transform="translate(-50%, -50%)"
            alignItems="center"
            justifyContent="center"
            boxSize="72px"
            borderRadius="full"
            bg="bgOverlayHeavy"
            color="white"
          >
            <Play size={28} fill="currentColor" aria-hidden="true" />
          </Flex>
        </chakra.button>
      )}
    </Box>
  );
}
