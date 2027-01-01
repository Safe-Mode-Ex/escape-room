import {render, screen} from '@testing-library/react';
import ContactList from './contact-list';

describe('ContactList', () => {
  it('renders all contact items with their values', () => {
    render(<ContactList />);

    expect(screen.getByText('Адрес')).toBeInTheDocument();
    expect(screen.getByText('Режим работы')).toBeInTheDocument();
    expect(screen.getByText(/Ежедневно/)).toBeInTheDocument();
    expect(screen.getByText('Телефон')).toBeInTheDocument();
    expect(screen.getByText('E–mail')).toBeInTheDocument();
    expect(screen.getAllByRole('term')).toHaveLength(4);
    expect(screen.getAllByRole('definition')).toHaveLength(4);

    expect(screen.getByRole('link', {name: '8 (000) 111-11-11'})).toHaveAttribute('href', 'tel:88003335599');
    expect(screen.getByRole('link', {name: 'info@escape-room.ru'})).toHaveAttribute('href', 'mailto:info@escape-room.ru');
  });
});
