import {render, screen} from '@testing-library/react';
import ContactsPage from './contacts-page';

describe('ContactsPage', () => {
  it('renders the contacts main, title and contact data', () => {
    render(<ContactsPage />);

    expect(screen.getByRole('main')).toHaveClass('page-content', 'decorated-page');

    const title = screen.getByRole('heading', {level: 1, name: 'Контакты'});
    expect(title).toHaveClass('title', 'title--size-m', 'page-content__title');

    const subtitle = screen.getByText('квесты в Санкт-Петербурге');
    expect(subtitle).toHaveClass('subtitle');
    expect(subtitle.tagName).toBe('P');

    const titleWrapper = screen.getByTestId('page-title');
    expect(titleWrapper).toHaveClass('page-content__title-wrapper', 'page-content__title-wrapper--underlined');

    expect(screen.getByTestId('contacts-list')).toHaveClass('contacts__list');
    expect(screen.getByTestId('contacts-map-container')).toBeInTheDocument();
  });
});
