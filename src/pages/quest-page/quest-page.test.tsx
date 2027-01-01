import {render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router';
import QuestPage from './quest-page';

describe('QuestPage', () => {
  it('renders decorated page with quest content', () => {
    render(
      <MemoryRouter>
        <QuestPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('main')).toHaveClass('decorated-page', 'quest-page');

    expect(screen.getByRole('heading', {level: 1, name: 'Маньяк'})).toBeInTheDocument();
    expect(screen.getByText(/разобраться что произошло/)).toBeInTheDocument();
  });
});
