import { ChakraProvider } from '@chakra-ui/react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { system } from '@/theme';
import { KammaraCard } from './KammaraCard';

const renderCard = (props: { showHeader?: boolean }) =>
  render(
    <ChakraProvider value={system}>
      <KammaraCard
        name="Kammara"
        category="Universo"
        color="#ffffff"
        darkColor="#000000"
        crestGlyph="⊙"
        tabs={[{ id: 'a', icon: '⊙', label: 'A', title: 'A', content: <p>Texto</p> }]}
        {...props}
      />
    </ChakraProvider>,
  );

describe('KammaraCard', () => {
  it('mostra o cabeçalho por padrão', () => {
    renderCard({});
    expect(screen.getByText('UNIVERSO')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Kammara' })).toBeInTheDocument();
  });

  it('com showHeader={false}, fica só o conteúdo', () => {
    renderCard({ showHeader: false });
    expect(screen.queryByText('UNIVERSO')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.getByText('Texto')).toBeInTheDocument();
  });
});
