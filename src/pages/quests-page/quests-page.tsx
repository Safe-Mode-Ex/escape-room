import {useState} from 'react';
import CardsGrid from '../../components/cards-grid/cards-grid';
import Filter from '../../components/filter/filter';
import PageTitle from '../../components/page-title/page-title';
import {FilterLevel, FilterType, FilterValue} from '../../types/filter';
import {QUESTS} from '../../data/quests';

const INITIAL_FILTER: FilterValue = {level: FilterLevel.Any, type: FilterType.All};

function QuestsPage() {
  const [filterValue, setFilterValue] = useState<FilterValue>(INITIAL_FILTER);

  const visibleQuests = QUESTS.filter((quest) =>
    (filterValue.type === FilterType.All || quest.type === filterValue.type) &&
    (filterValue.level === FilterLevel.Any || quest.level === filterValue.level));

  return (
    <main className="page-content">
      <div className="container">
        <PageTitle subtitle="квесты в Санкт-Петербурге" title="Выберите тематику" />
        <div className="page-content__item">
          <Filter onChange={setFilterValue} value={filterValue} />
        </div>
        <h2 className="title visually-hidden">Выберите квест</h2>
        <CardsGrid quests={visibleQuests} />
      </div>
    </main>
  );
}

export default QuestsPage;
