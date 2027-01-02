import classNames from 'classnames';
import QuestCard from 'components/quest-card/quest-card';
import {Quest} from 'types/quest';

type CardsGridProps = {
  quests: Quest[];
  className?: string;
};

function CardsGrid({quests, className}: CardsGridProps) {
  return (
    <div className={classNames('cards-grid', className)} data-testid="cards-grid">
      {quests.map((quest) => (
        <QuestCard
          key={quest.id}
          id={quest.id}
          href={quest.href}
          image={quest.image}
          imageAlt={quest.imageAlt}
          level={quest.level}
          name={quest.name}
          people={quest.people}
          type={quest.type}
        />
      ))}
    </div>
  );
}

export default CardsGrid;
