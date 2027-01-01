import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {Quest, QuestLevel, QuestType} from '../../types/quest';
import {AppRoute} from '../../types/routes';
import CardsGrid from './cards-grid';

const QUESTS: Quest[] = [
  {
    id: 'crypt',
    href: `${AppRoute.Quest}/crypt`,
    image: 'crypt/crypt-size-s',
    imageAlt: 'Мужчина в клетке в подземелье.',
    level: QuestLevel.Hard,
    name: 'Склеп',
    people: '2–5 чел',
    type: QuestType.Horror,
  },
  {
    id: 'ritual',
    href: `${AppRoute.Quest}/ritual`,
    image: 'ritual/ritual-size-s',
    imageAlt: 'Череп и горящая свеча.',
    level: QuestLevel.Easy,
    name: 'Ритуал',
    people: '3–5 чел',
    type: QuestType.Mystic,
  },
  {
    id: 'mars',
    href: `${AppRoute.Quest}/mars`,
    image: 'mars/mars-size-s',
    imageAlt: 'Сюрреалистичное изображение человека.',
    level: QuestLevel.Easy,
    name: 'Марс-2056',
    people: '2–4 чел',
    type: QuestType.SciFi,
  },
];

const renderGrid = (quests: Quest[], className?: string) => render(
  <MemoryRouter>
    <CardsGrid className={className} quests={quests} />
  </MemoryRouter>,
);

describe('CardsGrid', () => {
  it('renders a card for every quest in the list', () => {
    renderGrid(QUESTS);

    expect(screen.getAllByRole('link')).toHaveLength(QUESTS.length);
    expect(screen.getAllByRole('img')).toHaveLength(QUESTS.length);

    expect(screen.getByRole('link', {name: 'Склеп'})).toHaveAttribute('href', `${AppRoute.Quest}/crypt`);
    expect(screen.getByRole('link', {name: 'Ритуал'})).toHaveAttribute('href', `${AppRoute.Quest}/ritual`);
    expect(screen.getByRole('link', {name: 'Марс-2056'})).toHaveAttribute('href', `${AppRoute.Quest}/mars`);

    expect(screen.getByRole('img', {name: 'Мужчина в клетке в подземелье.'})).toBeInTheDocument();
    expect(screen.getByRole('img', {name: 'Череп и горящая свеча.'})).toBeInTheDocument();
    expect(screen.getByRole('img', {name: 'Сюрреалистичное изображение человека.'})).toBeInTheDocument();
  });

  it('renders empty container with no cards when quests list is empty', () => {
    renderGrid([]);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByTestId('cards-grid')).toHaveClass('cards-grid');
  });
});
