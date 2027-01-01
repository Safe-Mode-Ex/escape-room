import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {QuestLevel, QuestType} from '../../types/quest';
import {AppRoute} from '../../types/routes';
import QuestInfo from './quest-info';

const QUEST_INFO = {
  name: 'Маньяк',
  type: QuestType.Horror,
  level: QuestLevel.Middle,
  people: '3–6 чел',
  description: 'Описание квеста',
};

const renderQuestInfo = () => render(
  <MemoryRouter>
    <QuestInfo {...QUEST_INFO} />
  </MemoryRouter>,
);

describe('QuestInfo', () => {
  it('renders quest title with modifiers', () => {
    renderQuestInfo();

    const title = screen.getByRole('heading', {level: 1, name: 'Маньяк'});
    expect(title).toHaveClass('title', 'title--size-l', 'title--uppercase', 'quest-page__title');
  });

  it('renders genre subtitle', () => {
    renderQuestInfo();

    expect(screen.getByText('Жанр:')).toBeInTheDocument();
    expect(screen.getByText('Ужасы')).toHaveClass('subtitle', 'quest-page__subtitle');
  });

  it('renders tags with people and level', () => {
    renderQuestInfo();

    const list = screen.getByRole('list');
    expect(list).toHaveClass('tags', 'tags--size-l', 'quest-page__tags');
    expect(screen.getByText('3–6 чел')).toBeInTheDocument();
    expect(screen.getByText('Средний')).toBeInTheDocument();
  });

  it('renders description', () => {
    renderQuestInfo();

    const description = screen.getByText('Описание квеста');
    expect(description).toHaveClass('quest-page__description');
  });

  it('renders booking link', () => {
    renderQuestInfo();

    const link = screen.getByRole('link', {name: 'Забронировать'});
    expect(link).toHaveAttribute('href', AppRoute.Booking);
    expect(link).toHaveClass('btn', 'btn--accent', 'btn--cta', 'quest-page__btn');
  });
});
