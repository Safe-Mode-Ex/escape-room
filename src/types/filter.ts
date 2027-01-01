import {QuestLevelValue, QuestTypeValue} from './quest';

export const FilterType = {
  All: 'all',
  Adventure: 'adventure',
  Horror: 'horror',
  Mystic: 'mystic',
  Detective: 'detective',
  SciFi: 'sciFi',
} as const;

export type FilterTypeValue = 'all' | QuestTypeValue;

export const FilterLevel = {
  Any: 'any',
  Easy: 'easy',
  Middle: 'middle',
  Hard: 'hard',
} as const;

export type FilterLevelValue = 'any' | QuestLevelValue;

export type FilterValue = {
  type: FilterTypeValue;
  level: FilterLevelValue;
};
