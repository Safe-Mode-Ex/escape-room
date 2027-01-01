import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {AppRoute} from '../../types/routes';
import MainNav from './main-nav';

const ACTIVE_CASES = [
  {activeName: 'Квесты', inactiveNames: ['Контакты', 'Мои бронирования'], path: AppRoute.Quests},
  {activeName: 'Контакты', inactiveNames: ['Квесты', 'Мои бронирования'], path: AppRoute.Contacts},
  {activeName: 'Мои бронирования', inactiveNames: ['Квесты', 'Контакты'], path: AppRoute.MyQuests},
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
    expect(screen.getByRole('link', {name: 'Квесты'})).toHaveAttribute('href', AppRoute.Quests);
    expect(screen.getByRole('link', {name: 'Контакты'})).toHaveAttribute('href', AppRoute.Contacts);
    expect(screen.getByRole('link', {name: 'Мои бронирования'})).toHaveAttribute('href', AppRoute.MyQuests);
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

  it('combines base and custom classes on nav element', () => {
    render(
      <MemoryRouter>
        <MainNav className="header__main-nav" />
      </MemoryRouter>,
    );

    expect(screen.getByRole('navigation').className).toBe('main-nav header__main-nav');
  });
});
