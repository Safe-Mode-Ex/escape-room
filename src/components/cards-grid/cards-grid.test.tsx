import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router';
import {Quest, QuestLevel, QuestType} from '../../types/quest';
import CardsGrid from './cards-grid';

const QUESTS: Quest[] = [
  {
    href: '/quest/crypt',
    image: 'crypt/crypt-size-s',
    imageAlt: 'Мужчина в клетке в подземелье.',
    level: QuestLevel.Hard,
    name: 'Склеп',
    people: '2–5 чел',
    type: QuestType.Horror,
  },
  {
    href: '/quest/ritual',
    image: 'ritual/ritual-size-s',
    imageAlt: 'Череп и горящая свеча.',
    level: QuestLevel.Easy,
    name: 'Ритуал',
    people: '3–5 чел',
    type: QuestType.Mystic,
  },
  {
    href: '/quest/mars',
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

    expect(screen.getByRole('link', {name: 'Склеп'})).toHaveAttribute('href', '/quest/crypt');
    expect(screen.getByRole('link', {name: 'Ритуал'})).toHaveAttribute('href', '/quest/ritual');
    expect(screen.getByRole('link', {name: 'Марс-2056'})).toHaveAttribute('href', '/quest/mars');

    expect(screen.getByRole('img', {name: 'Мужчина в клетке в подземелье.'})).toBeInTheDocument();
    expect(screen.getByRole('img', {name: 'Череп и горящая свеча.'})).toBeInTheDocument();
    expect(screen.getByRole('img', {name: 'Сюрреалистичное изображение человека.'})).toBeInTheDocument();

    expect(screen.getByText('', {selector: 'div.cards-grid'})).toHaveClass('cards-grid');
  });

  it('renders empty container with no cards when quests list is empty', () => {
    renderGrid([]);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('', {selector: 'div.cards-grid'}).className).toBe('cards-grid');
  });

  it('combines base and custom classes on grid container', () => {
    renderGrid(QUESTS, 'page-content__cards');

    expect(screen.getByText('', {selector: 'div.cards-grid'}).className).toBe('cards-grid page-content__cards');
  });
});
