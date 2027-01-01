export const QuestType = {
  Adventure: 'adventure',
  Horror: 'horror',
  Mystic: 'mystic',
  Detective: 'detective',
  SciFi: 'sciFi',
} as const;

export type QuestTypeValue = (typeof QuestType)[keyof typeof QuestType];

export const QuestLevel = {
  Easy: 'easy',
  Middle: 'middle',
  Hard: 'hard',
} as const;

export type QuestLevelValue = (typeof QuestLevel)[keyof typeof QuestLevel];

export const QUEST_TYPE_LABELS: Record<QuestTypeValue, string> = {
  [QuestType.Adventure]: 'Приключения',
  [QuestType.Horror]: 'Ужасы',
  [QuestType.Mystic]: 'Мистика',
  [QuestType.Detective]: 'Детектив',
  [QuestType.SciFi]: 'Sci-fi',
};

export const QUEST_LEVEL_LABELS: Record<QuestLevelValue, string> = {
  [QuestLevel.Easy]: 'Лёгкий',
  [QuestLevel.Middle]: 'Средний',
  [QuestLevel.Hard]: 'Сложный',
};

export type Quest = {
  id: string;
  name: string;
  href: string;
  image: string;
  imageAlt: string;
  people: string;
  type: QuestTypeValue;
  level: QuestLevelValue;
};

export type QuestDetails = Quest & {
  description: string;
  backgroundImage: string;
  hasWebp: boolean;
};
