import {render, screen} from '@testing-library/react';
import BookingPage from './booking-page';

describe('BookingPage', () => {
  it('renders the decorated main, the title, the map address and the form', () => {
    render(<BookingPage />);

    expect(screen.getByRole('main')).toHaveClass('page-content', 'decorated-page');
    expect(screen.getByRole('heading', {level: 1, name: 'Бронирование квеста'})).toBeInTheDocument();
    expect(screen.getByText('Маньяк')).toBeInTheDocument();
    expect(screen.getByText(/Вы\s+выбрали:/)).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(10);
    expect(screen.getByRole('button', {name: 'Забронировать'})).toBeInTheDocument();
  });
});
