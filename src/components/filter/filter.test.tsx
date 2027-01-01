import {fireEvent, render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {useState} from 'react';
import {FilterLevel, FilterType, FilterValue} from '../../types/filter';
import Filter from './filter';

const INITIAL_VALUE: FilterValue = {
  level: FilterLevel.Any,
  type: FilterType.All,
};

const StatefulFilter = () => {
  const [value, setValue] = useState<FilterValue>(INITIAL_VALUE);

  return <Filter onChange={setValue} value={value} />;
};

describe('Filter', () => {
  it('renders theme and difficulty groups with all radio options', () => {
    render(<Filter onChange={jest.fn()} value={INITIAL_VALUE} />);

    expect(screen.getByRole('group', {name: 'Тематика'})).toBeInTheDocument();
    expect(screen.getByRole('group', {name: 'Сложность'})).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(10);

    const themeNames = ['Все квесты', 'Приключения', 'Ужасы', 'Мистика', 'Детектив', 'Sci-fi'];
    themeNames.forEach((name) => {
      expect(screen.getByRole('radio', {name})).toHaveAttribute('name', 'type');
    });

    const levelNames = ['Любой', 'Лёгкий', 'Средний', 'Сложный'];
    levelNames.forEach((name) => {
      expect(screen.getByRole('radio', {name})).toHaveAttribute('name', 'level');
    });
  });

  it('renders theme icons only for theme options', () => {
    render(<Filter onChange={jest.fn()} value={INITIAL_VALUE} />);

    const uses = screen.getAllByText('', {selector: 'use'});
    expect(uses).toHaveLength(6);
    expect(uses[0]).toHaveAttribute('xlink:href', '#icon-all-quests');
    expect(uses[1]).toHaveAttribute('xlink:href', '#icon-adventure');
    expect(uses[2]).toHaveAttribute('xlink:href', '#icon-horror');
    expect(uses[3]).toHaveAttribute('xlink:href', '#icon-mystic');
    expect(uses[4]).toHaveAttribute('xlink:href', '#icon-detective');
    expect(uses[5]).toHaveAttribute('xlink:href', '#icon-sci-fi');
  });

  it('checks radios controlled by value prop and updates on rerender', () => {
    const onChange = jest.fn();
    const {rerender} = render(
      <Filter onChange={onChange} value={{level: FilterLevel.Middle, type: FilterType.Horror}} />,
    );

    expect(screen.getByRole('radio', {name: 'Ужасы'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Средний'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Все квесты'})).not.toBeChecked();
    expect(screen.getByRole('radio', {name: 'Любой'})).not.toBeChecked();

    rerender(
      <Filter onChange={onChange} value={{level: FilterLevel.Easy, type: FilterType.Mystic}} />,
    );

    expect(screen.getByRole('radio', {name: 'Мистика'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Лёгкий'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Ужасы'})).not.toBeChecked();
    expect(screen.getByRole('radio', {name: 'Средний'})).not.toBeChecked();
  });

  it('calls onChange with new theme and preserved level when theme changes', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<Filter onChange={onChange} value={{level: FilterLevel.Hard, type: FilterType.All}} />);

    await user.click(screen.getByRole('radio', {name: 'Ужасы'}));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({level: FilterLevel.Hard, type: FilterType.Horror});
  });

  it('calls onChange with new level and preserved theme when level changes', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<Filter onChange={onChange} value={{level: FilterLevel.Any, type: FilterType.Detective}} />);

    await user.click(screen.getByRole('radio', {name: 'Сложный'}));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith({level: FilterLevel.Hard, type: FilterType.Detective});
  });

  it('updates checked state across groups when rendered with stateful parent', async () => {
    const user = userEvent.setup();
    render(<StatefulFilter />);

    expect(screen.getByRole('radio', {name: 'Все квесты'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Любой'})).toBeChecked();

    await user.click(screen.getByRole('radio', {name: 'Sci-fi'}));

    expect(screen.getByRole('radio', {name: 'Sci-fi'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Все квесты'})).not.toBeChecked();
    expect(screen.getByRole('radio', {name: 'Любой'})).toBeChecked();

    await user.click(screen.getByRole('radio', {name: 'Лёгкий'}));

    expect(screen.getByRole('radio', {name: 'Лёгкий'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Любой'})).not.toBeChecked();
    expect(screen.getByRole('radio', {name: 'Sci-fi'})).toBeChecked();

    await user.click(screen.getByRole('radio', {name: 'Все квесты'}));

    expect(screen.getByRole('radio', {name: 'Все квесты'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Sci-fi'})).not.toBeChecked();
  });

  it('selects radio option when clicking its label text', async () => {
    const user = userEvent.setup();
    render(<StatefulFilter />);

    await user.click(screen.getByText('Приключения'));

    expect(screen.getByRole('radio', {name: 'Приключения'})).toBeChecked();
    expect(screen.getByRole('radio', {name: 'Все квесты'})).not.toBeChecked();
  });

  it('prevents default form submission', () => {
    render(<Filter onChange={jest.fn()} value={INITIAL_VALUE} />);

    const form = screen.getByText('', {selector: 'form'});
    expect(form).toHaveAttribute('method', 'get');
    expect(fireEvent.submit(form)).toBe(false);
  });
});
