type QuestBackgroundProps = {
  image: string;
  width?: number;
  height?: number;
};

const IMAGE_ROOT = `${process.env.PUBLIC_URL ?? ''}/img/content/`;
const IMAGE_WIDTH = 1366;
const IMAGE_HEIGHT = 768;

function QuestBackground({image, width, height}: QuestBackgroundProps) {
  const imagePath = `${IMAGE_ROOT}${image}`;
  const imageWidth = width ?? IMAGE_WIDTH;
  const imageHeight = height ?? IMAGE_HEIGHT;

  return (
    <div className="decorated-page__decor" aria-hidden="true">
      <picture>
        <source type="image/webp" srcSet={`${imagePath}.webp, ${imagePath}@2x.webp 2x`} />
        <img
          src={`${imagePath}.jpg`}
          srcSet={`${imagePath}@2x.jpg 2x`}
          width={imageWidth}
          height={imageHeight}
          alt=""
        />
      </picture>
    </div>
  );
}

export default QuestBackground;
