import {render, screen} from '@testing-library/react';
import CustomCheckbox from './custom-checkbox';

describe('CustomCheckbox', () => {
  it('renders a checkbox with a label', () => {
    render(<CustomCheckbox id="children" label="Со мной будут дети" />);

    expect(screen.getByRole('checkbox')).toBeInTheDocument();
    expect(screen.getByText('Со мной будут дети')).toBeInTheDocument();
    expect(screen.getByLabelText('Со мной будут дети')).toHaveAttribute('type', 'checkbox');
  });

  it('renders the error message and marks the checkbox invalid', () => {
    render(<CustomCheckbox id="id-order-agreement" label="Я согласен" error="Подтвердите согласие" />);

    const checkbox = screen.getByRole<HTMLInputElement>('checkbox');
    expect(screen.getByRole('alert')).toHaveTextContent('Подтвердите согласие');
    expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    expect(checkbox.labels?.[0]).toHaveClass('is-invalid');
  });
});
