import {Navigate, useParams} from 'react-router-dom';
import QuestBackground from '../../components/quest-background/quest-background';
import QuestInfo from '../../components/quest-info/quest-info';
import {QUESTS} from '../../data/quests';
import {AppRoute} from '../../types/routes';

function QuestPage() {
  const {id} = useParams<{id: string}>();
  const quest = QUESTS.find((item) => item.id === id);

  if (!quest) {
    return <Navigate replace to={AppRoute.Quests} />;
  }

  return (
    <main className="decorated-page quest-page">
      <QuestBackground image={quest.backgroundImage} hasWebp={quest.hasWebp} />
      <div className="container container--size-l">
        <QuestInfo
          description={quest.description}
          level={quest.level}
          name={quest.name}
          people={quest.people}
          type={quest.type}
        />
      </div>
    </main>
  );
}

export default QuestPage;
