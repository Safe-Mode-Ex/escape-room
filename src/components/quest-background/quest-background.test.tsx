import {render, screen} from '@testing-library/react';
import QuestBackground from './quest-background';

const imageRoot = `${process.env.PUBLIC_URL ?? ''}/img/content/maniac/maniac-size-m`;

describe('QuestBackground', () => {
  it('renders decor wrapper with aria-hidden', () => {
    render(<QuestBackground image="maniac/maniac-size-m" />);

    const wrapper = screen.getByTestId('quest-background');
    expect(wrapper).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders webp source with sizes', () => {
    render(<QuestBackground image="maniac/maniac-size-m" />);

    const source = screen.getByTestId('quest-background-source');
    expect(source).toHaveAttribute('type', 'image/webp');
    expect(source).toHaveAttribute('srcset', `${imageRoot}.webp, ${imageRoot}@2x.webp 2x`);
  });

  it('does not render webp source when hasWebp is false', () => {
    render(<QuestBackground image="crypt/crypt-size-m@2x" hasWebp={false} />);

    expect(screen.queryByTestId('quest-background-source')).not.toBeInTheDocument();
  });

  it('uses @2x image as the single source when there is no base image', () => {
    render(<QuestBackground image="crypt/crypt-size-m@2x" hasWebp={false} />);
    const image = screen.getByAltText('');

    expect(image).toHaveAttribute('src', `${process.env.PUBLIC_URL ?? ''}/img/content/crypt/crypt-size-m@2x.jpg`);
    expect(image).not.toHaveAttribute('srcset');
  });

  it('renders image with jpg src, sizes and empty alt', () => {
    render(<QuestBackground image="maniac/maniac-size-m" width={1366} height={1959} />);
    const image = screen.getByAltText('');

    expect(image).toHaveAttribute('src', `${imageRoot}.jpg`);
    expect(image).toHaveAttribute('srcset', `${imageRoot}@2x.jpg 2x`);
    expect(image).toHaveAttribute('width', '1366');
    expect(image).toHaveAttribute('height', '1959');
    expect(image).toHaveAttribute('alt', '');
  });
});
