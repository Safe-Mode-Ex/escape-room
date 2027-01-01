import {render, screen} from '@testing-library/react';
import {MemoryRouter, Route, Routes} from 'react-router-dom';
import {AppRoute} from '../../types/routes';
import QuestPage from './quest-page';

const renderQuestPage = (id: string) => render(
  <MemoryRouter initialEntries={[`${AppRoute.Quest}/${id}`]}>
    <Routes>
      <Route element={<QuestPage />} path={`${AppRoute.Quest}/:id`} />
      <Route element={<p>Главная</p>} path={AppRoute.Quests} />
    </Routes>
  </MemoryRouter>,
);

describe('QuestPage', () => {
  it('renders decorated page with quest content', () => {
    renderQuestPage('maniac');

    expect(screen.getByRole('main')).toHaveClass('decorated-page', 'quest-page');

    expect(screen.getByRole('heading', {level: 1, name: 'Маньяк'})).toBeInTheDocument();
    expect(screen.getByText(/разобраться что произошло/)).toBeInTheDocument();
  });

  it('renders the quest matching the id from the route', () => {
    renderQuestPage('crypt');

    expect(screen.getByRole('heading', {level: 1, name: 'Склеп'})).toBeInTheDocument();
    expect(screen.getByText(/старое подземелье/)).toBeInTheDocument();
    expect(screen.getByText('Сложный')).toBeInTheDocument();

    const image = screen.getByAltText('');
    expect(image).toHaveAttribute('src', `${process.env.PUBLIC_URL ?? ''}/img/content/crypt/crypt-size-m@2x.jpg`);
    expect(image).not.toHaveAttribute('srcset');
    expect(screen.queryByTestId('quest-background-source')).not.toBeInTheDocument();
  });

  it('redirects to the main page for an unknown quest id', () => {
    renderQuestPage('unknown');

    expect(screen.getByText('Главная')).toBeInTheDocument();
    expect(screen.queryByRole('heading', {level: 1, name: 'Маньяк'})).not.toBeInTheDocument();
  });
});
