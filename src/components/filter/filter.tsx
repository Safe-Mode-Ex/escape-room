import Icon from '../icon/icon';
import {FilterLevelValue, FilterTypeValue, FilterValue} from '../../types/filter';

type IconConfig = {
  name: string;
  width: number;
  height: number;
};

type TypeOption = {
  id: FilterTypeValue;
  text: string;
  icon?: IconConfig;
};

type LevelOption = {
  id: FilterLevelValue;
  text: string;
};

type TypeSection = {
  name: 'type';
  legend: string;
  options: TypeOption[];
};

type LevelSection = {
  name: 'level';
  legend: string;
  options: LevelOption[];
};

type FilterSection = TypeSection | LevelSection;

const FILTER_SECTIONS: FilterSection[] = [
  {
    legend: 'Тематика',
    name: 'type',
    options: [
      {icon: {height: 30, name: 'icon-all-quests', width: 26}, id: 'all', text: 'Все квесты'},
      {icon: {height: 30, name: 'icon-adventure', width: 36}, id: 'adventure', text: 'Приключения'},
      {icon: {height: 30, name: 'icon-horror', width: 30}, id: 'horror', text: 'Ужасы'},
      {icon: {height: 30, name: 'icon-mystic', width: 30}, id: 'mystic', text: 'Мистика'},
      {icon: {height: 30, name: 'icon-detective', width: 40}, id: 'detective', text: 'Детектив'},
      {icon: {height: 30, name: 'icon-sci-fi', width: 28}, id: 'sciFi', text: 'Sci-fi'},
    ],
  },
  {
    legend: 'Сложность',
    name: 'level',
    options: [
      {id: 'any', text: 'Любой'},
      {id: 'easy', text: 'Лёгкий'},
      {id: 'middle', text: 'Средний'},
      {id: 'hard', text: 'Сложный'},
    ],
  },
];

// TODO: вынести в утилиты
function getSelectedValue(value: FilterValue, sectionName: FilterSection['name'], optionId: string): FilterValue {
  if (sectionName === 'type') {
    return {...value, type: optionId as FilterTypeValue};
  }

  return {...value, level: optionId as FilterLevelValue};
}

type FilterProps = {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
};

function Filter({value, onChange}: FilterProps) {
  return (
    <form action="#" className="filter" method="get" onSubmit={(evt) => evt.preventDefault()}>
      {FILTER_SECTIONS.map((section) => (
        <fieldset className="filter__section" key={section.name}>
          <legend className="visually-hidden">{section.legend}</legend>
          <ul className="filter__list">
            {section.options.map((option) => {
              const isChecked = section.name === 'type'
                ? value.type === option.id
                : value.level === option.id;

              return (
                <li className="filter__item" key={option.id}>
                  <input
                    checked={isChecked}
                    id={option.id}
                    name={section.name}
                    onChange={() => onChange(getSelectedValue(value, section.name, option.id))}
                    type="radio"
                  />
                  <label className="filter__label" htmlFor={option.id}>
                    {'icon' in option && option.icon && (
                      <Icon
                        className="filter__icon"
                        height={option.icon.height}
                        name={option.icon.name}
                        width={option.icon.width}
                      />
                    )}
                    <span className="filter__label-text">{option.text}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
    </form>
  );
}

export default Filter;
