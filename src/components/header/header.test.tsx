import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import Header from './header';

describe('Header', () => {
  it('renders banner with logo, main navigation and side items', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();

    const logo = screen.getByTestId('logo');
    expect(logo).toHaveAttribute('class', 'logo header__logo');
    expect(screen.queryByRole('link', {name: 'Перейти на Главную'})).not.toBeInTheDocument();

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveAttribute('class', 'main-nav header__main-nav');

    const logoutButton = screen.getByRole('button', {name: 'Выйти'});
    expect(logoutButton).toHaveAttribute('class', 'btn btn--accent header__side-item');

    const phoneLink = screen.getByRole('link', {name: '8 (000) 111-11-11'});
    expect(phoneLink).toHaveAttribute('href', 'tel:88003335599');
    expect(phoneLink).toHaveAttribute('class', 'link header__side-item header__phone-link');
  });
});
