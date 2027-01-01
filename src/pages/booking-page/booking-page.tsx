import BookingForm from '../../components/booking-form/booking-form';
import BookingMap from '../../components/booking-map/booking-map';
import PageTitle from '../../components/page-title/page-title';
import QuestBackground from '../../components/quest-background/quest-background';

const BOOKING_PAGE_TITLE = 'Бронирование квеста';
const BOOKING_QUEST_NAME = 'Маньяк';
const BOOKING_ADDRESS = 'Вы\u00A0выбрали: наб. реки Карповки\u00A05, лит\u00A0П, м. Петроградская';

function BookingPage() {
  return (
    <main className="page-content decorated-page">
      <QuestBackground
        image="maniac/maniac-bg-size-m"
        width={1366}
        height={1959}
      />
      <div className="container container--size-s">
        <PageTitle
          subtitle={BOOKING_PAGE_TITLE}
          title={BOOKING_QUEST_NAME}
          subtitleClassName="subtitle--size-l"
          titleClassName="title--uppercase"
          titleTag="p"
        />
        <BookingMap address={BOOKING_ADDRESS} />
        <BookingForm />
      </div>
    </main>
  );
}

export default BookingPage;
