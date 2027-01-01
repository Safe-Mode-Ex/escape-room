import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {Quest, QuestLevel, QuestType} from '../../types/quest';
import {AppRoute} from '../../types/routes';
import QuestCard from './quest-card';

const QUEST: Quest = {
  id: 'crypt',
  href: `${AppRoute.Quest}/crypt`,
  image: 'crypt/crypt-size-s',
  imageAlt: 'Мужчина в клетке в подземелье.',
  level: QuestLevel.Hard,
  name: 'Склеп',
  people: '2–5 чел',
  type: QuestType.Horror,
};

const renderCard = (className?: string) => render(
  <MemoryRouter>
    <QuestCard {...QUEST} className={className} />
  </MemoryRouter>,
);

describe('QuestCard', () => {
  it('renders quest link with href and localized tags', () => {
    renderCard();

    const link = screen.getByRole('link', {name: 'Склеп'});
    expect(link).toHaveAttribute('href', `${AppRoute.Quest}/crypt`);
    expect(link).toHaveClass('quest-card__link');

    expect(screen.getByRole('list')).toHaveClass('tags', 'quest-card__tags');
    expect(screen.getByText('2–5 чел')).toBeInTheDocument();
    expect(screen.getByText('Сложный')).toBeInTheDocument();
  });

  it('renders jpg image and webp source with sizes and paths', () => {
    renderCard();

    const imageRoot = `${process.env.PUBLIC_URL ?? ''}/img/content/${QUEST.image}`;
    const image = screen.getByRole('img', {name: QUEST.imageAlt});

    expect(image).toHaveAttribute('src', `${imageRoot}.jpg`);
    expect(image).toHaveAttribute('srcset', `${imageRoot}@2x.jpg 2x`);
    expect(image).toHaveAttribute('width', '344');
    expect(image).toHaveAttribute('height', '232');

    const source = screen.getByTestId('quest-card-source');
    expect(source).toHaveAttribute('type', 'image/webp');
    expect(source).toHaveAttribute('srcset', `${imageRoot}.webp, ${imageRoot}@2x.webp 2x`);
  });

  it('renders root element with only base class by default', () => {
    renderCard();

    expect(screen.getByTestId('quest-card')).toHaveAttribute('class', 'quest-card');
  });

  it('does not render info and action by default', () => {
    renderCard();

    expect(screen.queryByTestId('quest-card-info')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders booking info and action when provided', () => {
    render(
      <MemoryRouter>
        <QuestCard
          {...QUEST}
          action={<button className="quest-card__btn" type="button">Отменить</button>}
          info="сегодня, 17:00"
        />
      </MemoryRouter>,
    );

    const info = screen.getByText('сегодня, 17:00');
    expect(info).toHaveClass('quest-card__info');
    expect(screen.getByTestId('quest-card-info-wrapper')).toContainElement(info);
    expect(screen.getByRole('button', {name: 'Отменить'})).toHaveClass('quest-card__btn');
  });
});
