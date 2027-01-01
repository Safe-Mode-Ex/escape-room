import {render, screen} from '@testing-library/react';
import Logo from './logo';

describe('Logo', () => {
  it('renders a non-clickable span with icon by default', () => {
    render(<Logo />);

    const logo = screen.getByTestId('logo');
    expect(logo).toHaveAttribute('class', 'logo');
    expect(screen.queryByRole('link')).not.toBeInTheDocument();

    const svg = screen.getByTestId('icon-logo');
    expect(svg).toHaveAttribute('width', '134');
    expect(svg).toHaveAttribute('height', '52');
    expect(svg).toContainHTML('<use xlink:href="#logo"></use>');
  });

  it('combines base and custom classes on span', () => {
    const {rerender} = render(<Logo />);

    expect(screen.getByTestId('logo')).toHaveAttribute('class', 'logo');

    rerender(<Logo className="header__logo" />);

    expect(screen.getByTestId('logo')).toHaveAttribute('class', 'logo header__logo');
  });
});
