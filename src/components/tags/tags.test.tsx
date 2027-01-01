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

  it('renders person and level icons with expected sizes', () => {
    render(<Tags level={QuestLevel.Easy} people="2–3 чел" />);

    const icons = screen.getAllByText('', {selector: 'svg'});
    expect(icons).toHaveLength(2);
    expect(icons[0]).toHaveAttribute('width', '11');
    expect(icons[0]).toHaveAttribute('height', '14');
    expect(icons[1]).toHaveAttribute('width', '14');
    expect(icons[1]).toHaveAttribute('height', '14');

    const uses = screen.getAllByText('', {selector: 'use'});
    expect(uses[0]).toHaveAttribute('xlink:href', '#icon-person');
    expect(uses[1]).toHaveAttribute('xlink:href', '#icon-level');
  });

  it('renders only base class when optional props are omitted', () => {
    render(<Tags level={QuestLevel.Easy} people="2–3 чел" />);

    const list = screen.getByRole('list');
    expect(list.className).toBe('tags');
  });

  it('applies size modifier class when size is provided', () => {
    render(<Tags level={QuestLevel.Easy} people="2–3 чел" size="l" />);

    expect(screen.getByRole('list')).toHaveClass('tags', 'tags--size-l');
  });

  it('combines base and custom classes when className is provided', () => {
    render(<Tags className="quest-card__tags" level={QuestLevel.Middle} people="4–7 чел" />);

    expect(screen.getByRole('list').className).toBe('tags quest-card__tags');
  });
});
