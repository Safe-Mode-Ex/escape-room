import {render, screen} from '@testing-library/react';
import {QuestLevel, QuestLevelValue} from '../../types/quest';
import Tags from './tags';

const LEVEL_CASES: Array<[QuestLevelValue, string]> = [
  [QuestLevel.Easy, 'Лёгкий'],
  [QuestLevel.Middle, 'Средний'],
  [QuestLevel.Hard, 'Сложный'],
];

describe('Tags', () => {
  it('renders people count and level label in two list items', () => {
    render(<Tags level={QuestLevel.Hard} people="2–5 чел" />);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('2–5 чел');
    expect(items[1]).toHaveTextContent('Сложный');
  });

  it.each(LEVEL_CASES)('renders localized label for level "%s"', (level, label) => {
    render(<Tags level={level} people="3–6 чел" />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it('applies size modifier and custom classes', () => {
    const {rerender} = render(<Tags level={QuestLevel.Easy} people="2–3 чел" />);

    expect(screen.getByRole('list').className).toBe('tags');

    rerender(<Tags level={QuestLevel.Easy} people="2–3 чел" size="l" />);

    expect(screen.getByRole('list')).toHaveClass('tags', 'tags--size-l');

    rerender(<Tags className="quest-card__tags" level={QuestLevel.Middle} people="4–7 чел" />);

    expect(screen.getByRole('list')).toHaveClass('tags', 'quest-card__tags');
  });
});
