import Button from '../../components/button/button';
import PageTitle from '../../components/page-title/page-title';
import QuestBackground from '../../components/quest-background/quest-background';
import QuestCard from '../../components/quest-card/quest-card';
import {Booking} from '../../types/booking';
import {QuestLevel, QuestType} from '../../types/quest';
import {AppRoute} from '../../types/routes';

const BACKGROUND_IMAGE = 'maniac/maniac-bg-size-m';
const BACKGROUND_WIDTH = 1366;
const BACKGROUND_HEIGHT = 1959;
const PAGE_TITLE = 'Мои бронирования';

const BOOKINGS: Booking[] = [
  {
    id: 'maniac-today-17',
    href: `${AppRoute.Quest}/maniac`,
    image: 'maniac/maniac-size-s',
    imageAlt: 'Мужчина в маске в тёмном переходе.',
    level: QuestLevel.Middle,
    name: 'Маньяк',
    people: '6\u00A0чел',
    type: QuestType.Horror,
    dateLabel: 'сегодня',
    time: '17:00',
    address: 'наб. реки Карповки\u00A05, лит\u00A0П',
    metro: 'м. Петроградская',
  },
  {
    id: 'palace-tomorrow-17',
    href: `${AppRoute.Quest}/palace`,
    image: 'palace/palace-size-s',
    imageAlt: 'Замок на возвышенности.',
    level: QuestLevel.Easy,
    name: 'Тайны старого особняка',
    people: '3\u00A0чел',
    type: QuestType.Detective,
    dateLabel: 'завтра',
    time: '17:00',
    address: 'наб. реки Карповки\u00A05, лит\u00A0П',
    metro: 'м. Петроградская',
  },
  {
    id: 'maniac-tomorrow-20',
    href: `${AppRoute.Quest}/maniac`,
    image: 'maniac/maniac-size-s',
    imageAlt: 'Мужчина в маске в тёмном переходе.',
    level: QuestLevel.Middle,
    name: 'Маньяк',
    people: '6\u00A0чел',
    type: QuestType.Horror,
    dateLabel: 'завтра',
    time: '20:00',
    address: 'наб. реки Карповки\u00A05, лит\u00A0П',
    metro: 'м. Петроградская',
  },
];

const getBookingInfo = ({dateLabel, time, address, metro}: Booking) => (
  <>
    {`[${dateLabel},\u00A0${time}. ${address}`}
    <br />
    {`${metro}]`}
  </>
);

function MyQuestsPage() {
  return (
    <main className="page-content decorated-page">
      <QuestBackground image={BACKGROUND_IMAGE} width={BACKGROUND_WIDTH} height={BACKGROUND_HEIGHT} />
      <div className="container">
        <PageTitle title={PAGE_TITLE} />
        <div className="cards-grid">
          {BOOKINGS.map((booking) => (
            <QuestCard
              key={booking.id}
              action={(
                <Button
                  className="btn--secondary quest-card__btn"
                  isAccent
                  text="Отменить"
                />
              )}
              href={booking.href}
              id={booking.id}
              image={booking.image}
              imageAlt={booking.imageAlt}
              info={getBookingInfo(booking)}
              level={booking.level}
              name={booking.name}
              people={booking.people}
              type={booking.type}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default MyQuestsPage;
