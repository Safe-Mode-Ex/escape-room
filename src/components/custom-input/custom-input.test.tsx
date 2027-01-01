import {render, screen} from '@testing-library/react';
import CustomInput from './custom-input';

describe('CustomInput', () => {
  it('renders a label and an input associated with it', () => {
    render(<CustomInput id="name" label="Ваше имя" type="text" placeholder="Имя" required />);

    const input = screen.getByLabelText('Ваше имя');
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveAttribute('placeholder', 'Имя');
    expect(input).toHaveAttribute('required');
  });

  it('renders the custom class alongside the base class', () => {
    render(<CustomInput id="name" label="Ваше имя" className="booking-form__input" />);

    const wrapper = screen.getByText('', {selector: 'div.custom-input'});
    expect(wrapper).toHaveClass('custom-input', 'booking-form__input');
  });

  it('renders the error message and marks the input invalid', () => {
    render(<CustomInput id="name" label="Ваше имя" error="Укажите имя" />);

    expect(screen.getByRole('alert')).toHaveTextContent('Укажите имя');
    expect(screen.getByLabelText('Ваше имя')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('', {selector: 'div.custom-input'})).toHaveClass('is-invalid');
  });
});
