import Icon from '../icon/icon';
import {QuestLevelValue} from '../../types/quest';

const LEVEL_LABELS: Record<QuestLevelValue, string> = {
  easy: 'Лёгкий',
  middle: 'Средний',
  hard: 'Сложный',
};

type TagsProps = {
  people: string;
  level: QuestLevelValue;
  size?: 'l';
  className?: string;
};

function Tags({people, level, size, className}: TagsProps) {
  const classNames = ['tags', size ? `tags--size-${size}` : '', className ?? ''].filter(Boolean).join(' ');

  return (
    <ul className={classNames}>
      <li className="tags__item">
        <Icon name="icon-person" width={11} height={14} />{people}
      </li>
      <li className="tags__item">
        <Icon name="icon-level" width={14} height={14} />{LEVEL_LABELS[level]}
      </li>
    </ul>
  );
}

export default Tags;
