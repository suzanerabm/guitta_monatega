import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithChakra } from '@/test-utils';
import { YouTubePlayer } from './YouTubePlayer';

describe('YouTubePlayer', () => {
  it('loads YouTube only after the visitor presses play', () => {
    const { container } = renderWithChakra(
      <YouTubePlayer videoId="rK-xOSsHMVU" title="Teaser" poster="/docs/kammara-teaser.jpg" playLabel="Assistir" />,
    );
    expect(container.querySelector('iframe')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Assistir: Teaser' }));

    expect(screen.getByTitle('Teaser')).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/rK-xOSsHMVU?autoplay=1&rel=0',
    );
  });

  it('starts right away when play was pressed elsewhere', () => {
    renderWithChakra(
      <YouTubePlayer videoId="rFaTtJwsRvg" title="ORF-V" poster="" playLabel="Assistir" startPlaying />,
    );
    expect(screen.getByTitle('ORF-V').tagName).toBe('IFRAME');
  });
});
