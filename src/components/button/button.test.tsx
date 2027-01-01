import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter, Route, Routes} from 'react-router-dom';
import {AppRoute} from '../../types/routes';
import Button from './button';

describe('Button', () => {
  it('renders a button with default type and base class', () => {
    render(<Button text="Выйти" />);

    const button = screen.getByRole('button', {name: 'Выйти'});
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('btn');
    expect(button).not.toHaveClass('btn--accent');
  });

  it('supports custom button types', () => {
    const {rerender} = render(<Button text="Отправить" type="submit" />);

    expect(screen.getByRole('button', {name: 'Отправить'})).toHaveAttribute('type', 'submit');

    rerender(<Button text="Сбросить" type="reset" />);

    expect(screen.getByRole('button', {name: 'Сбросить'})).toHaveAttribute('type', 'reset');
  });

  it('combines base, accent and custom classes', () => {
    render(<Button className="header__side-item" isAccent text="Выйти" />);

    expect(screen.getByRole('button', {name: 'Выйти'})).toHaveClass('btn', 'btn--accent', 'header__side-item');
  });

  it('calls onClick when button is clicked', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(<Button text="Нажать" onClick={handleClick} />);

    await user.click(screen.getByRole('button', {name: 'Нажать'}));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders a link instead of a button when to is provided', () => {
    render(
      <MemoryRouter>
        <Button text="Подробнее" to={`${AppRoute.Quest}/crypt`} />
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', {name: 'Подробнее'});
    expect(link).toHaveAttribute('href', `${AppRoute.Quest}/crypt`);
    expect(link).toHaveClass('btn');
    expect(screen.queryByRole('button', {name: 'Подробнее'})).not.toBeInTheDocument();
  });

  it('navigates via link without calling button onClick when to is provided', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(
      <MemoryRouter initialEntries={[AppRoute.Quests]}>
        <Button onClick={handleClick} text="Подробнее" to={`${AppRoute.Quest}/crypt`} type="submit" />
        <Routes>
          <Route element={<p>Главная</p>} path={AppRoute.Quests} />
          <Route element={<p>Страница квеста</p>} path={`${AppRoute.Quest}/crypt`} />
        </Routes>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('link', {name: 'Подробнее'}));

    expect(screen.getByText('Страница квеста')).toBeInTheDocument();
    expect(handleClick).not.toHaveBeenCalled();
  });
});
