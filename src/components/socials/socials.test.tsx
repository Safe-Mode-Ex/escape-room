import {render, screen} from '@testing-library/react';
import Socials from './socials';

describe('Socials', () => {
  it('renders Skype and VK links with safe external link attributes', () => {
    render(<Socials />);

    const skypeLink = screen.getByRole('link', {name: 'Skype'});
    const vkLink = screen.getByRole('link', {name: 'ВКонтакте'});

    expect(screen.getAllByRole('link')).toHaveLength(2);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);

    [skypeLink, vkLink].forEach((link) => {
      expect(link).toHaveAttribute('href', '#');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'nofollow noopener noreferrer');
    });
  });
});
