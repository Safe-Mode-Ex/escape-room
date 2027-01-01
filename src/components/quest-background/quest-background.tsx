type QuestBackgroundProps = {
  image: string;
  width?: number;
  height?: number;
  hasWebp?: boolean;
};

const IMAGE_ROOT = `${process.env.PUBLIC_URL ?? ''}/img/content/`;
const IMAGE_WIDTH = 1366;
const IMAGE_HEIGHT = 768;
const RETINA_SUFFIX = '@2x';

function QuestBackground({image, width, height, hasWebp = true}: QuestBackgroundProps) {
  const imagePath = `${IMAGE_ROOT}${image}`;
  const imageWidth = width ?? IMAGE_WIDTH;
  const imageHeight = height ?? IMAGE_HEIGHT;
  const isRetinaOnly = imagePath.endsWith(RETINA_SUFFIX);

  return (
    <div className="decorated-page__decor" aria-hidden="true" data-testid="quest-background">
      <picture>
        {hasWebp && (
          <source
            type="image/webp"
            srcSet={isRetinaOnly ? `${imagePath}.webp` : `${imagePath}.webp, ${imagePath}@2x.webp 2x`}
            data-testid="quest-background-source"
          />
        )}
        <img
          src={`${imagePath}.jpg`}
          srcSet={isRetinaOnly ? undefined : `${imagePath}@2x.jpg 2x`}
          width={imageWidth}
          height={imageHeight}
          alt=""
        />
      </picture>
    </div>
  );
}

export default QuestBackground;
