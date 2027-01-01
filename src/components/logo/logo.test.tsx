import {render, screen} from '@testing-library/react';
import Logo from './logo';

describe('Logo', () => {
  it('renders a non-clickable span with icon by default', () => {
    render(<Logo />);

    const logo = screen.getByText('', {selector: 'span'});
    expect(logo.className).toBe('logo');
    expect(screen.queryByRole('link')).not.toBeInTheDocument();

    const svg = screen.getByText('', {selector: 'svg'});
    expect(svg).toHaveAttribute('width', '134');
    expect(svg).toHaveAttribute('height', '52');
    expect(screen.getByText('', {selector: 'use'})).toHaveAttribute('xlink:href', '#logo');
  });

  it('combines base and custom classes on span', () => {
    const {rerender} = render(<Logo />);

    expect(screen.getByText('', {selector: 'span'}).className).toBe('logo');

    rerender(<Logo className="header__logo" />);

    expect(screen.getByText('', {selector: 'span'}).className).toBe('logo header__logo');
  });
});
