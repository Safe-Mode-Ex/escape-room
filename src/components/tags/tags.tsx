import classNames from 'classnames';
import Icon from 'components/icon/icon';
import {QUEST_LEVEL_LABELS, QuestLevelValue} from 'types/quest';

type TagsProps = {
  people: string;
  level: QuestLevelValue;
  size?: 'l';
  className?: string;
};

function Tags({people, level, size, className}: TagsProps) {
  return (
    <ul className={classNames('tags', size && `tags--size-${size}`, className)}>
      <li className="tags__item">
        <Icon name="icon-person" width={11} height={14} />{people}
      </li>
      <li className="tags__item">
        <Icon name="icon-level" width={14} height={14} />{QUEST_LEVEL_LABELS[level]}
      </li>
    </ul>
  );
}

export default Tags;
