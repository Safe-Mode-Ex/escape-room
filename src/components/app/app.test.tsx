import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {AppRoute} from '../../types/routes';
import App from './app';

describe('App', () => {
  beforeEach(() => {
    window.history.pushState({}, '', AppRoute.Quests);
  });

  it('renders the quests page from the markup', () => {
    render(<App />);

    expect(screen.getByRole('heading', {level: 1, name: 'квесты в Санкт-Петербурге'})).toBeInTheDocument();
    expect(screen.getByRole('heading', {level: 2, name: 'Выберите тематику'})).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Квесты'})).toHaveClass('active');
    expect(screen.getAllByRole('img')).toHaveLength(11);
    expect(screen.getByRole('link', {name: 'Склеп'})).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Марс-2056'})).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(10);
    expect(screen.getByRole('radio', {name: 'Все квесты'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Любой'})).toBeChecked();
    expect(screen.getByRole('link', {name: 'Skype'})).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'ВКонтакте'})).toBeInTheDocument();
  });

  it('filters quests by theme and difficulty', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('radio', {name: 'Ужасы'}));

    expect(screen.getByRole('link', {name: 'Склеп'})).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Маньяк'})).toBeInTheDocument();
    expect(screen.queryByRole('link', {name: 'Ритуал'})).not.toBeInTheDocument();

    await user.click(screen.getByRole('radio', {name: 'Средний'}));

    expect(screen.getByRole('link', {name: 'Маньяк'})).toBeInTheDocument();
    expect(screen.queryByRole('link', {name: 'Склеп'})).not.toBeInTheDocument();
  });

  it('renders the quest page matching the id from the route', () => {
    window.history.pushState({}, '', `${AppRoute.Quest}/crypt`);
    render(<App />);

    expect(screen.getByRole('heading', {level: 1, name: 'Склеп'})).toBeInTheDocument();
    expect(screen.getByText(/старое подземелье/)).toBeInTheDocument();
  });

  it('redirects to the quests page for an unknown quest id', () => {
    window.history.pushState({}, '', `${AppRoute.Quest}/unknown`);
    render(<App />);

    expect(screen.getByRole('heading', {level: 1, name: 'квесты в Санкт-Петербурге'})).toBeInTheDocument();
  });

  it('renders the booking page at /booking', () => {
    window.history.pushState({}, '', AppRoute.Booking);
    render(<App />);

    expect(screen.getByRole('heading', {level: 1, name: 'Бронирование квеста'})).toBeInTheDocument();
  });

  it('renders the login page at /login', () => {
    window.history.pushState({}, '', AppRoute.Login);
    render(<App />);

    expect(screen.getByRole('main')).toHaveClass('decorated-page', 'login');
    expect(screen.getByRole('heading', {level: 1, name: 'Вход'})).toBeInTheDocument();
  });

  it('renders my quests page at /my-quests', () => {
    window.history.pushState({}, '', AppRoute.MyQuests);
    render(<App />);

    expect(screen.getByRole('heading', {level: 1, name: 'Мои бронирования'})).toBeInTheDocument();
  });

  it('renders contacts page at /contacts', () => {
    window.history.pushState({}, '', AppRoute.Contacts);
    render(<App />);

    expect(screen.getByRole('heading', {level: 1, name: 'Контакты'})).toBeInTheDocument();
  });
});
