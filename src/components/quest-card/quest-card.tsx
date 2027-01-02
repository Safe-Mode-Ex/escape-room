import classNames from 'classnames';
import {ReactNode} from 'react';
import {Link} from 'react-router-dom';
import Tags from 'components/tags/tags';
import {Quest} from 'types/quest';

const IMAGE_ROOT = `${process.env.PUBLIC_URL ?? ''}/img/content/`;
const IMAGE_WIDTH = 344;
const IMAGE_HEIGHT = 232;

type QuestCardProps = Quest & {
  className?: string;
  info?: ReactNode;
  action?: ReactNode;
};

function QuestCard({name, href, image, imageAlt, people, level, className, info, action}: QuestCardProps) {
  const imagePath = `${IMAGE_ROOT}${image}`;

  return (
    <div className={classNames('quest-card', className)} data-testid="quest-card">
      <div className="quest-card__img">
        <picture>
          <source type="image/webp" srcSet={`${imagePath}.webp, ${imagePath}@2x.webp 2x`} data-testid="quest-card-source" />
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
        <div className="quest-card__info-wrapper" data-testid="quest-card-info-wrapper">
          <Link className="quest-card__link" to={href}>{name}</Link>
          {info && <span className="quest-card__info" data-testid="quest-card-info">{info}</span>}
        </div>
        <Tags className="quest-card__tags" level={level} people={people} />
        {action}
      </div>
    </div>
  );
}

export default QuestCard;
