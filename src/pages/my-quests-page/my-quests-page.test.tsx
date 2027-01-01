import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router';
import MyQuestsPage from './my-quests-page';

const renderPage = () => render(
  <MemoryRouter>
    <MyQuestsPage />
  </MemoryRouter>,
);

describe('MyQuestsPage', () => {
  it('renders three booking cards with quest data and cancel buttons', () => {
    renderPage();

    expect(screen.getAllByText('', {selector: 'div.quest-card'})).toHaveLength(3);
    expect(screen.getAllByRole('link', {name: 'Маньяк'})).toHaveLength(2);
    expect(screen.getByRole('link', {name: 'Тайны старого особняка'})).toHaveAttribute('href', '/quest');

    expect(screen.getAllByText('6 чел')).toHaveLength(2);
    expect(screen.getByText('3 чел')).toBeInTheDocument();
    expect(screen.getAllByText('Средний')).toHaveLength(2);
    expect(screen.getByText('Лёгкий')).toBeInTheDocument();

    expect(screen.getAllByRole('button', {name: 'Отменить'})).toHaveLength(3);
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
