import {render, screen} from '@testing-library/react';
import BookingPage from './booking-page';

describe('BookingPage', () => {
  it('renders the decorated main, the title and the quest name', () => {
    render(<BookingPage />);

    expect(screen.getByRole('main')).toHaveClass('page-content', 'decorated-page');
    expect(screen.getByRole('heading', {level: 1, name: 'Бронирование квеста'})).toBeInTheDocument();
    expect(screen.getByText('Маньяк')).toBeInTheDocument();
  });
});
