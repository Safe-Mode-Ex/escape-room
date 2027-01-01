import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from './booking-form';

describe('BookingForm', () => {
  it('renders the date sections and the contact fields', () => {
    render(<BookingForm />);

    expect(screen.getByText('Сегодня')).toBeInTheDocument();
    expect(screen.getByText('Завтра')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(10);
    expect(screen.getByLabelText('Ваше имя')).toHaveAttribute('type', 'text');
    expect(screen.getByLabelText('Контактный телефон')).toHaveAttribute('type', 'tel');
    expect(screen.getByLabelText('Количество участников')).toHaveAttribute('type', 'number');
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
  });

  it('shows validation errors and does not submit when required fields are empty', async () => {
    const onSubmit = jest.fn();
    const user = userEvent.setup();
    render(<BookingForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', {name: 'Забронировать'}));

    expect(await screen.findByText('Укажите имя')).toBeInTheDocument();
    expect(screen.getByText('Укажите телефон')).toBeInTheDocument();
    expect(screen.getByText('Укажите количество участников')).toBeInTheDocument();
    expect(screen.getByText('Подтвердите согласие с правилами обработки персональных данных')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows pattern validation errors for invalid name and phone', async () => {
    const onSubmit = jest.fn();
    const user = userEvent.setup();
    render(<BookingForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText('Ваше имя'), 'Иван123');
    await user.type(screen.getByLabelText('Контактный телефон'), '123');
    await user.click(screen.getByRole('button', {name: 'Забронировать'}));

    expect(await screen.findByText('Имя может содержать только буквы, пробел, дефис и апостроф')).toBeInTheDocument();
    expect(screen.getByText('Телефон должен содержать не менее 10 цифр')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the form with the entered values', async () => {
    const onSubmit = jest.fn();
    const user = userEvent.setup();
    render(<BookingForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText('Ваше имя'), 'Иван');
    await user.type(screen.getByLabelText('Контактный телефон'), '9991234567');
    await user.type(screen.getByLabelText('Количество участников'), '4');
    await user.click(screen.getByRole('checkbox', {name: /Я\sсогласен/}));
    await user.click(screen.getByRole('button', {name: 'Забронировать'}));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit).toHaveBeenCalledWith({
      date: 'today15h00m',
      name: 'Иван',
      tel: '9991234567',
      person: '4',
      children: true,
      'user-agreement': true,
    });
  });
});
