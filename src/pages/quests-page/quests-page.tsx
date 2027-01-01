import {useState} from 'react';
import CardsGrid from '../../components/cards-grid/cards-grid';
import Filter from '../../components/filter/filter';
import PageTitle from '../../components/page-title/page-title';
import {FilterLevel, FilterType, FilterValue} from '../../types/filter';
import {Quest, QuestType, QuestLevel} from '../../types/quest';

const QUESTS: Quest[] = [
  {
    href: '/quest',
    image: 'crypt/crypt-size-s',
    imageAlt: 'Мужчина в клетке в подземелье.',
    level: QuestLevel.Hard,
    name: 'Склеп',
    people: '2–5\u00A0чел',
    type: QuestType.Horror,
  },
  {
    href: '/quest',
    image: 'maniac/maniac-size-s',
    imageAlt: 'Мужчина в маске в тёмном переходе.',
    level: QuestLevel.Middle,
    name: 'Маньяк',
    people: '3–6\u00A0чел',
    type: QuestType.Horror,
  },
  {
    href: '/quest',
    image: 'ritual/ritual-size-s',
    imageAlt: 'Череп и горящая свеча в тёмном помещении.',
    level: QuestLevel.Easy,
    name: 'Ритуал',
    people: '3–5\u00A0чел',
    type: QuestType.Mystic,
  },
  {
    href: '/quest',
    image: 'ghosts/ghosts-size-s',
    imageAlt: 'Силует девушки за стеклом.',
    level: QuestLevel.Easy,
    name: 'История призраков',
    people: '5–6\u00A0чел',
    type: QuestType.Mystic,
  },
  {
    href: '/quest',
    image: 'palace/palace-size-s',
    imageAlt: 'Замок на возвышенности.',
    level: QuestLevel.Easy,
    name: 'Тайны старого особняка',
    people: '2–3\u00A0чел',
    type: QuestType.Detective,
  },
  {
    href: '/quest',
    image: 'hut/hut-size-s',
    imageAlt: 'Череп животного в руках девушки.',
    level: QuestLevel.Middle,
    name: 'Хижина в\u00A0лесу',
    people: '4–7\u00A0чел',
    type: QuestType.Horror,
  },
  {
    href: '/quest',
    image: 'experiment/experiment-size-s',
    imageAlt: 'Производственный цех.',
    level: QuestLevel.Hard,
    name: 'Фатальный эксперимент',
    people: '4–7\u00A0чел',
    type: QuestType.SciFi,
  },
  {
    href: '/quest',
    image: 'metro/metro-size-s',
    imageAlt: 'Мужчина на фоне кирпичной стены.',
    level: QuestLevel.Middle,
    name: 'Метро 2033',
    people: '6–8\u00A0чел',
    type: QuestType.SciFi,
  },
  {
    href: '/quest',
    image: 'loft/loft-size-s',
    imageAlt: 'Фотоапарат, очки и канцелярские предметы на фоне карты.',
    level: QuestLevel.Easy,
    name: 'Старый чердак',
    people: '2–3\u00A0чел',
    type: QuestType.Detective,
  },
  {
    href: '/quest',
    image: 'frontier/frontier-size-s',
    imageAlt: 'Застрявшая машина с надписью Help на боку.',
    level: QuestLevel.Middle,
    name: 'Последний рубеж',
    people: '4–7\u00A0чел',
    type: QuestType.Adventure,
  },
  {
    href: '/quest',
    image: 'mars/mars-size-s',
    imageAlt: 'Сюрреалистичное изображение человека.',
    level: QuestLevel.Easy,
    name: 'Марс-2056',
    people: '2–4\u00A0чел',
    type: QuestType.SciFi,
  },
];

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
