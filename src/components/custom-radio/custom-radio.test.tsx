import {render, screen} from '@testing-library/react';
import CustomRadio from './custom-radio';

describe('CustomRadio', () => {
  it('renders a radio with its label and the given value', () => {
    render(<CustomRadio id="today9h45m" name="date" value="today9h45m" label="9:45" required />);

    const radio = screen.getByRole('radio');
    expect(radio).toHaveAttribute('name', 'date');
    expect(radio).toHaveAttribute('value', 'today9h45m');
    expect(radio).toBeRequired();
    expect(screen.getByText('9:45')).toBeInTheDocument();
  });

  it('renders the custom class alongside the base class', () => {
    render(<CustomRadio id="today9h45m" name="date" value="today9h45m" label="9:45" className="booking-form__date" />);

    const radio = screen.getByRole<HTMLInputElement>('radio');
    expect(radio.labels?.[0]).toHaveClass('custom-radio', 'booking-form__date');
  });

  it('renders the invalid state when invalid is set', () => {
    render(<CustomRadio id="today9h45m" name="date" value="today9h45m" label="9:45" invalid />);

    const radio = screen.getByRole<HTMLInputElement>('radio');
    expect(radio.labels?.[0]).toHaveClass('is-invalid');
  });
});
