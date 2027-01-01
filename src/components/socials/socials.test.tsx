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

  it('renders default and interactive icons for each social network', () => {
    render(<Socials />);

    const uses = screen.getAllByText('', {selector: 'use'});
    expect(uses).toHaveLength(4);
    expect(uses[0]).toHaveAttribute('xlink:href', '#icon-skype-default');
    expect(uses[1]).toHaveAttribute('xlink:href', '#icon-skype-interactive');
    expect(uses[2]).toHaveAttribute('xlink:href', '#icon-vk-default');
    expect(uses[3]).toHaveAttribute('xlink:href', '#icon-vk-interactive');

    const icons = screen.getAllByText('', {selector: 'svg'});
    expect(icons[0]).toHaveClass('socials__icon', 'socials__icon--default');
    expect(icons[1]).toHaveClass('socials__icon', 'socials__icon--interactive');
    expect(icons[0]).toHaveAttribute('width', '28');
    expect(icons[0]).toHaveAttribute('height', '28');
  });
});
