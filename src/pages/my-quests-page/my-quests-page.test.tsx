import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {AppRoute} from '../../types/routes';
import MyQuestsPage from './my-quests-page';

const renderPage = () => render(
  <MemoryRouter>
    <MyQuestsPage />
  </MemoryRouter>,
);

describe('MyQuestsPage', () => {
  it('renders three booking cards with quest data and cancel buttons', () => {
    renderPage();

    expect(screen.getAllByTestId('quest-card')).toHaveLength(3);
    expect(screen.getAllByRole('button', {name: 'Отменить'})).toHaveLength(3);

    const maniacLinks = screen.getAllByRole('link', {name: 'Маньяк'});
    expect(maniacLinks).toHaveLength(2);
    maniacLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', `${AppRoute.Quest}/maniac`);
    });
    expect(screen.getByRole('link', {name: 'Тайны старого особняка'})).toHaveAttribute('href', `${AppRoute.Quest}/palace`);

    expect(screen.getAllByText('6 чел')).toHaveLength(2);
    expect(screen.getByText('3 чел')).toBeInTheDocument();
    expect(screen.getAllByText('Средний')).toHaveLength(2);
    expect(screen.getByText('Лёгкий')).toBeInTheDocument();
  });

  it('renders booking date, time, address and metro for every card', () => {
    renderPage();

    const infos = screen.getAllByText(/^\[(сегодня|завтра),/);
    const address = 'наб. реки Карповки 5, лит П';

    expect(infos).toHaveLength(3);
    expect(infos[0]).toHaveTextContent(`[сегодня, 17:00. ${address}м. Петроградская]`);
    expect(infos[1]).toHaveTextContent(`[завтра, 17:00. ${address}м. Петроградская]`);
    expect(infos[2]).toHaveTextContent(`[завтра, 20:00. ${address}м. Петроградская]`);
  });
});
