import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FooterVisibility } from './FooterVisibility';

const path = vi.hoisted(() => ({ value: '/pt' }));
vi.mock('next/navigation', () => ({ usePathname: () => path.value }));

describe('FooterVisibility', () => {
  afterEach(() => { path.value = '/pt'; });

  it.each(['/pt', '/pt/kammara', '/en/books'])('mostra o rodapé em %s', (value) => {
    path.value = value;
    render(<FooterVisibility>rodapé</FooterVisibility>);
    expect(screen.getByText('rodapé')).toBeInTheDocument();
  });

  it.each(['/pt/portfolio-kammara', '/en/portfolio-kammara', '/pt/portfolio-zeco', '/en/portfolio-zeco'])('esconde o rodapé em %s', (value) => {
    path.value = value;
    render(<FooterVisibility>rodapé</FooterVisibility>);
    expect(screen.queryByText('rodapé')).not.toBeInTheDocument();
  });
});
