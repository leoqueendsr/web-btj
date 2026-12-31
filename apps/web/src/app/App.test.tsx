import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { App } from './App';

test('muestra la portada provisoria con el logo y la salida a la web actual', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Estamos levantando la base');
  expect(screen.getByRole('img', { name: /Bigger Than J/ })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Ir a la web actual' })).toHaveAttribute(
    'href',
    'https://biggerthanj.netlify.app/',
  );
});
