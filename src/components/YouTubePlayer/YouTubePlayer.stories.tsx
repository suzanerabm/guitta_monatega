import type { Meta, StoryObj } from '@storybook/react';
import { Box } from '@chakra-ui/react';
import { YouTubePlayer } from './YouTubePlayer';

const meta: Meta<typeof YouTubePlayer> = {
  title: 'Components/YouTubePlayer',
  component: YouTubePlayer,
  decorators: [
    (Story) => (
      <Box bg="darkBg" p="xl" maxW="720px">
        <Story />
      </Box>
    ),
  ],
};

export default meta;

export const Teaser: StoryObj<typeof YouTubePlayer> = {
  args: {
    videoId: 'rK-xOSsHMVU',
    title: 'Teaser oficial do livro',
    poster: '/docs/kammara-teaser.jpg',
    playLabel: 'Assistir',
  },
};
