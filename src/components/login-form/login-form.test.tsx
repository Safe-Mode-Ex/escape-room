import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './login-form';

describe('LoginForm', () => {
  it('renders the title, the email and password inputs, the submit button and the agreement checkbox', () => {
    render(<LoginForm />);

    expect(screen.getByRole('heading', {level: 1, name: 'Вход'})).toBeInTheDocument();
    expect(screen.getByLabelText(/E\s–\smail/)).toHaveAttribute('type', 'email');
    expect(screen.getByLabelText('Пароль')).toHaveAttribute('type', 'password');
    expect(screen.getByPlaceholderText('Адрес электронной почты')).toHaveAttribute('id', 'email');
    expect(screen.getByPlaceholderText('Пароль')).toHaveAttribute('id', 'password');
    expect(screen.getByRole('button', {name: 'Войти'})).toBeInTheDocument();
    expect(screen.getByRole('checkbox', {name: /Я\sсогласен/})).toBeInTheDocument();
  });

  it('shows validation errors and does not submit when required fields are empty', async () => {
    const onSubmit = jest.fn();
    const user = userEvent.setup();
    render(<LoginForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', {name: 'Войти'}));

    expect(await screen.findByText('Укажите e-mail')).toBeInTheDocument();
    expect(await screen.findByText('Введите пароль')).toBeInTheDocument();
    expect(await screen.findByText('Подтвердите согласие с правилами обработки персональных данных')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows a pattern validation error for an invalid email', async () => {
    const onSubmit = jest.fn();
    const user = userEvent.setup();
    render(<LoginForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/E\s–\smail/), 'invalid-email');
    await user.click(screen.getByRole('button', {name: 'Войти'}));

    expect(await screen.findByText('Введите корректный e-mail')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the form with the entered values', async () => {
    const onSubmit = jest.fn();
    const user = userEvent.setup();
    render(<LoginForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/E\s–\smail/), 'user@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'secret');
    await user.click(screen.getByRole('checkbox', {name: /Я\sсогласен/}));
    await user.click(screen.getByRole('button', {name: 'Войти'}));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit).toHaveBeenCalledWith({
      email: 'user@example.com',
      password: 'secret',
      'user-agreement': true,
    });
  });
});
