import {QuestLevel, QuestType} from './quest';

export const FilterType = {
  All: 'all',
  ...QuestType,
} as const;

export type FilterTypeValue = (typeof FilterType)[keyof typeof FilterType];

export const FilterLevel = {
  Any: 'any',
  ...QuestLevel,
} as const;

export type FilterLevelValue = (typeof FilterLevel)[keyof typeof FilterLevel];

export type FilterValue = {
  type: FilterTypeValue;
  level: FilterLevelValue;
};
