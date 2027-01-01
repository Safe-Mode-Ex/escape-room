import QuestCard from '../quest-card/quest-card';
import {Quest} from '../../types/quest';

type CardsGridProps = {
  quests: Quest[];
  className?: string;
};

function CardsGrid({quests, className}: CardsGridProps) {
  const classNames = ['cards-grid', className ?? ''].filter(Boolean).join(' ');

  return (
    <div className={classNames}>
      {quests.map((quest) => (
        <QuestCard
          key={quest.name}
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
