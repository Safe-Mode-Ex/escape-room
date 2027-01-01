import QuestBackground from '../../components/quest-background/quest-background';
import QuestInfo from '../../components/quest-info/quest-info';
import {QuestDetails, QuestLevel, QuestType} from '../../types/quest';

const MANIAC_QUEST: QuestDetails = {
  name: 'Маньяк',
  type: QuestType.Horror,
  level: QuestLevel.Middle,
  people: '3–6\u00A0чел',
  description: 'В\u00A0комнате с\u00A0приглушённым светом несколько человек, незнакомых друг с\u00A0другом, приходят в\u00A0себя. Никто не\u00A0помнит, что произошло прошлым вечером. Руки и\u00A0ноги связаны, но\u00A0одному из\u00A0вас получилось освободиться. На\u00A0стене висит пугающий таймер и\u00A0запущен отсчёт 60\u00A0минут. Сможете\u00A0ли вы\u00A0разобраться в\u00A0стрессовой ситуации, помочь другим, разобраться что произошло и\u00A0выбраться из\u00A0комнаты?',
  backgroundImage: 'maniac/maniac-size-m',
};

function QuestPage() {
  return (
    <main className="decorated-page quest-page">
      <QuestBackground image={MANIAC_QUEST.backgroundImage} />
      <div className="container container--size-l">
        <QuestInfo
          description={MANIAC_QUEST.description}
          level={MANIAC_QUEST.level}
          name={MANIAC_QUEST.name}
          people={MANIAC_QUEST.people}
          type={MANIAC_QUEST.type}
        />
      </div>
    </main>
  );
}

export default QuestPage;
