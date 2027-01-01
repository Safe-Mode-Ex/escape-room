import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter} from 'react-router';
import MainNav from './main-nav';

const ACTIVE_CASES = [
  {activeName: 'Квесты', inactiveNames: ['Контакты', 'Мои бронирования'], path: '/'},
  {activeName: 'Контакты', inactiveNames: ['Квесты', 'Мои бронирования'], path: '/contacts'},
  {activeName: 'Мои бронирования', inactiveNames: ['Квесты', 'Контакты'], path: '/my-quests'},
];

describe('MainNav', () => {
  it('renders navigation landmark with all navigation links', () => {
    render(
      <MemoryRouter>
        <MainNav />
      </MemoryRouter>,
    );

    expect(screen.getByRole('navigation').className).toBe('main-nav');
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByRole('link', {name: 'Квесты'})).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', {name: 'Контакты'})).toHaveAttribute('href', '/contacts');
    expect(screen.getByRole('link', {name: 'Мои бронирования'})).toHaveAttribute('href', '/my-quests');
  });

  it.each(ACTIVE_CASES)('marks only the link matching $path as active', ({activeName, inactiveNames, path}) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <MainNav />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', {name: activeName})).toHaveClass('link', 'active');
    inactiveNames.forEach((name) => {
      expect(screen.getByRole('link', {name})).toHaveClass('link');
      expect(screen.getByRole('link', {name})).not.toHaveClass('active');
    });
  });

  it('updates active link after clicking another navigation item', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <MainNav />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('link', {name: 'Мои бронирования'}));

    expect(screen.getByRole('link', {name: 'Мои бронирования'})).toHaveClass('active');
    expect(screen.getByRole('link', {name: 'Квесты'})).not.toHaveClass('active');
  });

  it('combines base and custom classes on nav element', () => {
    render(
      <MemoryRouter>
        <MainNav className="header__main-nav" />
      </MemoryRouter>,
    );

    expect(screen.getByRole('navigation').className).toBe('main-nav header__main-nav');
  });
});
