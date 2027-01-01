import {render, screen} from '@testing-library/react';
import QuestBackground from './quest-background';

const imageRoot = `${process.env.PUBLIC_URL ?? ''}/img/content/maniac/maniac-size-m`;

describe('QuestBackground', () => {
  it('renders decor wrapper with aria-hidden', () => {
    render(<QuestBackground image="maniac/maniac-size-m" />);

    const wrapper = screen.getByText('', {selector: 'div.decorated-page__decor'});
    expect(wrapper).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders webp source with sizes', () => {
    render(<QuestBackground image="maniac/maniac-size-m" />);

    const source = screen.getByText('', {selector: 'source'});
    expect(source).toHaveAttribute('type', 'image/webp');
    expect(source).toHaveAttribute('srcset', `${imageRoot}.webp, ${imageRoot}@2x.webp 2x`);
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
