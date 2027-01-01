import Button from '../button/button';
import Tags from '../tags/tags';
import {QuestLevelValue, QuestTypeValue} from '../../types/quest';

const QUEST_TYPE_LABELS: Record<QuestTypeValue, string> = {
  adventure: 'Приключения',
  horror: 'Ужасы',
  mystic: 'Мистика',
  detective: 'Детектив',
  sciFi: 'Sci-fi',
};

const BOOKING_PATH = '/booking';

type QuestInfoProps = {
  name: string;
  type: QuestTypeValue;
  level: QuestLevelValue;
  people: string;
  description: string;
};

function QuestInfo({name, type, level, people, description}: QuestInfoProps) {
  return (
    <div className="quest-page__content">
      <h1 className="title title--size-l title--uppercase quest-page__title">{name}</h1>
      <p className="subtitle quest-page__subtitle">
        <span className="visually-hidden">Жанр:</span>
        {QUEST_TYPE_LABELS[type]}
      </p>
      <Tags className="quest-page__tags" level={level} people={people} size="l" />
      <p className="quest-page__description">{description}</p>
      <Button
        className="btn--cta quest-page__btn"
        isAccent
        text="Забронировать"
        to={BOOKING_PATH}
      />
    </div>
  );
}

export default QuestInfo;
