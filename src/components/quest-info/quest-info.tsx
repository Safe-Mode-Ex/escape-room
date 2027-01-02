import Button from 'components/button/button';
import Tags from 'components/tags/tags';
import {QUEST_TYPE_LABELS, QuestLevelValue, QuestTypeValue} from 'types/quest';
import {AppRoute} from 'types/routes';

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
        to={AppRoute.Booking}
      />
    </div>
  );
}

export default QuestInfo;
