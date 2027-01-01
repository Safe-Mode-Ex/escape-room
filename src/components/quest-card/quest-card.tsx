import {Link} from 'react-router';
import Tags from '../tags/tags';
import {Quest} from '../../types/quest';

const IMAGE_ROOT = `${process.env.PUBLIC_URL ?? ''}/img/content/`;
const IMAGE_WIDTH = 344;
const IMAGE_HEIGHT = 232;

type QuestCardProps = Quest & {
  className?: string;
};

function QuestCard({name, href, image, imageAlt, people, level, className}: QuestCardProps) {
  const imagePath = `${IMAGE_ROOT}${image}`;
  const classNames = ['quest-card', className ?? ''].filter(Boolean).join(' ');

  return (
    <div className={classNames}>
      <div className="quest-card__img">
        <picture>
          <source type="image/webp" srcSet={`${imagePath}.webp, ${imagePath}@2x.webp 2x`} />
          <img
            src={`${imagePath}.jpg`}
            srcSet={`${imagePath}@2x.jpg 2x`}
            width={IMAGE_WIDTH}
            height={IMAGE_HEIGHT}
            alt={imageAlt}
          />
        </picture>
      </div>
      <div className="quest-card__content">
        <div className="quest-card__info-wrapper">
          <Link className="quest-card__link" to={href}>{name}</Link>
        </div>
        <Tags className="quest-card__tags" level={level} people={people} />
      </div>
    </div>
  );
}

export default QuestCard;
