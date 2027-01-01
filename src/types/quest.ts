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

export type Quest = {
  name: string;
  href: string;
  image: string;
  imageAlt: string;
  people: string;
  type: QuestTypeValue;
  level: QuestLevelValue;
};

export type QuestDetails = {
  name: string;
  type: QuestTypeValue;
  level: QuestLevelValue;
  people: string;
  description: string;
  backgroundImage: string;
};
