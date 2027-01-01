import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router';
import Header from './header';

describe('Header', () => {
  it('renders banner with logo, main navigation and side items', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();

    const logo = screen.getByText('', {selector: 'span'});
    expect(logo.className).toBe('logo header__logo');
    expect(screen.queryByRole('link', {name: 'Перейти на Главную'})).not.toBeInTheDocument();

    const nav = screen.getByRole('navigation');
    expect(nav.className).toBe('main-nav header__main-nav');

    const logoutButton = screen.getByRole('button', {name: 'Выйти'});
    expect(logoutButton.className).toBe('btn btn--accent header__side-item');

    const phoneLink = screen.getByRole('link', {name: '8 (000) 111-11-11'});
    expect(phoneLink).toHaveAttribute('href', 'tel:88003335599');
    expect(phoneLink.className).toBe('link header__side-item header__phone-link');
  });
});
