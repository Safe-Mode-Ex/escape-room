import {render, screen} from '@testing-library/react';
import BookingMap from './booking-map';

const ADDRESS = 'Вы\u00A0выбрали: наб. реки Карповки\u00A05, лит\u00A0П, м. Петроградская';

describe('BookingMap', () => {
  it('renders the map container and the address', () => {
    const {container} = render(<BookingMap address={ADDRESS} />);

    expect(container.innerHTML).toContain('class="map__container"');
    expect(screen.getByText(/Вы\s+выбрали:/)).toBeInTheDocument();
  });
});
