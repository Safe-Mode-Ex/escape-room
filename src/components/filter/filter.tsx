import Icon from '../icon/icon';
import {FilterLevel, FilterLevelValue, FilterType, FilterTypeValue, FilterValue} from '../../types/filter';
import {QUEST_LEVEL_LABELS, QUEST_TYPE_LABELS} from '../../types/quest';

type IconConfig = {
  name: string;
  width: number;
  height: number;
};

type TypeOption = {
  id: FilterTypeValue;
  text: string;
  icon: IconConfig;
};

type LevelOption = {
  id: FilterLevelValue;
  text: string;
};

const TYPE_OPTIONS: TypeOption[] = [
  {icon: {height: 30, name: 'icon-all-quests', width: 26}, id: FilterType.All, text: 'Все квесты'},
  {icon: {height: 30, name: 'icon-adventure', width: 36}, id: FilterType.Adventure, text: QUEST_TYPE_LABELS[FilterType.Adventure]},
  {icon: {height: 30, name: 'icon-horror', width: 30}, id: FilterType.Horror, text: QUEST_TYPE_LABELS[FilterType.Horror]},
  {icon: {height: 30, name: 'icon-mystic', width: 30}, id: FilterType.Mystic, text: QUEST_TYPE_LABELS[FilterType.Mystic]},
  {icon: {height: 30, name: 'icon-detective', width: 40}, id: FilterType.Detective, text: QUEST_TYPE_LABELS[FilterType.Detective]},
  {icon: {height: 30, name: 'icon-sci-fi', width: 28}, id: FilterType.SciFi, text: QUEST_TYPE_LABELS[FilterType.SciFi]},
];

const LEVEL_OPTIONS: LevelOption[] = [
  {id: FilterLevel.Any, text: 'Любой'},
  {id: FilterLevel.Easy, text: QUEST_LEVEL_LABELS[FilterLevel.Easy]},
  {id: FilterLevel.Middle, text: QUEST_LEVEL_LABELS[FilterLevel.Middle]},
  {id: FilterLevel.Hard, text: QUEST_LEVEL_LABELS[FilterLevel.Hard]},
];

type FilterProps = {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
};

function Filter({value, onChange}: FilterProps) {
  return (
    <form action="#" className="filter" method="get" onSubmit={(evt) => evt.preventDefault()}>
      <fieldset className="filter__section">
        <legend className="visually-hidden">Тематика</legend>
        <ul className="filter__list">
          {TYPE_OPTIONS.map((option) => (
            <li className="filter__item" key={option.id}>
              <input
                checked={value.type === option.id}
                id={option.id}
                name="type"
                onChange={() => onChange({...value, type: option.id})}
                type="radio"
              />
              <label className="filter__label" htmlFor={option.id}>
                <Icon
                  className="filter__icon"
                  height={option.icon.height}
                  name={option.icon.name}
                  width={option.icon.width}
                />
                <span className="filter__label-text">{option.text}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <fieldset className="filter__section">
        <legend className="visually-hidden">Сложность</legend>
        <ul className="filter__list">
          {LEVEL_OPTIONS.map((option) => (
            <li className="filter__item" key={option.id}>
              <input
                checked={value.level === option.id}
                id={option.id}
                name="level"
                onChange={() => onChange({...value, level: option.id})}
                type="radio"
              />
              <label className="filter__label" htmlFor={option.id}>
                <span className="filter__label-text">{option.text}</span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
    </form>
  );
}

export default Filter;
