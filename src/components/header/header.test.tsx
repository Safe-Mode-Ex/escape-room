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
    expect(screen.getByText('', {selector: 'use'})).toHaveAttribute('xlink:href', '#logo');

    const nav = screen.getByRole('navigation');
    expect(nav.className).toBe('main-nav header__main-nav');
    expect(screen.getByRole('link', {name: 'Квесты'})).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', {name: 'Контакты'})).toHaveAttribute('href', '/contacts');
    expect(screen.getByRole('link', {name: 'Мои бронирования'})).toHaveAttribute('href', '/my-quests');

    const logoutButton = screen.getByRole('button', {name: 'Выйти'});
    expect(logoutButton).toHaveAttribute('type', 'button');
    expect(logoutButton.className).toBe('btn btn--accent header__side-item');

    const phoneLink = screen.getByRole('link', {name: '8 (000) 111-11-11'});
    expect(phoneLink).toHaveAttribute('href', 'tel:88003335599');
    expect(phoneLink.className).toBe('link header__side-item header__phone-link');
  });

  it('highlights navigation item for current route', () => {
    render(
      <MemoryRouter initialEntries={['/contacts']}>
        <Header />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', {name: 'Контакты'})).toHaveClass('active');
    expect(screen.getByRole('link', {name: 'Квесты'})).not.toHaveClass('active');
  });
});
