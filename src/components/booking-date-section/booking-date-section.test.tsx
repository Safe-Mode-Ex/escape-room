import {render, screen} from '@testing-library/react';
import {useForm} from 'react-hook-form';
import BookingDateSection from './booking-date-section';
import type {BookingFormValues} from '../../types/booking';

const SLOTS = [
  {id: 'today9h45m', value: 'today9h45m', label: '9:45'},
  {id: 'today15h00m', value: 'today15h00m', label: '15:00'},
  {id: 'today17h30m', value: 'today17h30m', label: '17:30'},
  {id: 'today19h30m', value: 'today19h30m', label: '19:30', disabled: true},
  {id: 'today21h30m', value: 'today21h30m', label: '21:30'},
];

const HARNESS_DEFAULTS: BookingFormValues = {
  date: 'today15h00m',
  name: '',
  tel: '',
  person: '',
  children: true,
  'user-agreement': false,
};

const Harness = () => {
  const form = useForm<BookingFormValues>({defaultValues: HARNESS_DEFAULTS});

  return (
    <BookingDateSection
      legend="Сегодня"
      name="date"
      slots={SLOTS}
      register={form.register}
    />
  );
};

const InvalidHarness = () => {
  const form = useForm<BookingFormValues>();

  return (
    <BookingDateSection
      legend="Сегодня"
      name="date"
      slots={SLOTS}
      register={form.register}
      invalid
    />
  );
};

describe('BookingDateSection', () => {
  it('renders the legend and the slot radios', () => {
    render(<Harness />);

    expect(screen.getByText('Сегодня')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(5);
  });

  it('disables slots marked as disabled', () => {
    render(<Harness />);

    expect(screen.getByRole('radio', {name: '19:30'})).toBeDisabled();
  });

  it('checks the slot matching the default date value', () => {
    render(<Harness />);

    expect(screen.getByRole('radio', {name: '15:00'})).toBeChecked();
  });

  it('marks radios invalid without rendering its own error message', () => {
    render(<InvalidHarness />);

    screen.getAllByRole<HTMLInputElement>('radio').forEach((radio) => {
      expect(radio.labels?.[0]).toHaveClass('is-invalid');
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
