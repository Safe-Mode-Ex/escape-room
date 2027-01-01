import {render, screen} from '@testing-library/react';
import PageTitle from './page-title';

describe('PageTitle', () => {
  it('renders subtitle as first-level heading and title as second-level heading', () => {
    render(<PageTitle subtitle="Бронирование квеста" title="Маньяк" />);

    const subtitle = screen.getByRole('heading', {level: 1, name: 'Бронирование квеста'});
    expect(subtitle).toHaveClass('subtitle', 'page-content__subtitle');

    const title = screen.getByRole('heading', {level: 2, name: 'Маньяк'});
    expect(title).toHaveClass('title', 'title--size-m', 'page-content__title');
  });

  it('renders only the first-level title when subtitle is omitted', () => {
    render(<PageTitle title="Мои бронирования" />);

    const title = screen.getByRole('heading', {level: 1, name: 'Мои бронирования'});
    expect(title).toHaveClass('title', 'title--size-m', 'page-content__title');
    expect(screen.getByTestId('page-title')).toHaveClass('page-content__title-wrapper');
    expect(screen.getByTestId('page-title')).toContainElement(title);
    expect(screen.queryByRole('heading', {level: 2})).not.toBeInTheDocument();
  });
});
