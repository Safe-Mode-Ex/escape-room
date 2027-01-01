import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router';
import Logo from './logo';

describe('Logo', () => {
  it('renders a non-clickable span with icon by default', () => {
    render(<Logo />);

    const logo = screen.getByText('', {selector: 'span'});
    expect(logo).toHaveClass('logo');
    expect(logo.className).toBe('logo');
    expect(screen.queryByRole('link')).not.toBeInTheDocument();

    const svg = screen.getByText('', {selector: 'svg'});
    expect(svg).toHaveAttribute('width', '134');
    expect(svg).toHaveAttribute('height', '52');
    expect(screen.getByText('', {selector: 'use'})).toHaveAttribute('xlink:href', '#logo');
  });

  it('renders a link with accessible label when to is provided', () => {
    render(
      <MemoryRouter>
        <Logo to="/" />
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', {name: 'Перейти на Главную'});
    expect(link).toHaveAttribute('href', '/');
    expect(link.className).toBe('logo');
    expect(screen.getByText('', {selector: 'use'})).toHaveAttribute('xlink:href', '#logo');
  });

  it('combines base and custom classes on span and link variants', () => {
    const {rerender} = render(<Logo className="header__logo" />);

    expect(screen.getByText('', {selector: 'span'}).className).toBe('logo header__logo');

    rerender(
      <MemoryRouter>
        <Logo className="header__logo" to="/main" />
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', {name: 'Перейти на Главную'});
    expect(link.className).toBe('logo header__logo');
    expect(link).toHaveAttribute('href', '/main');
  });
});
