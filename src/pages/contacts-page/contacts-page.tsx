import QuestBackground from '../../components/quest-background/quest-background';
import Contacts from '../../components/contacts/contacts';
import PageTitle from '../../components/page-title/page-title';

const CONTACTS_PAGE_SUBTITLE = 'квесты в\u00A0Санкт-Петербурге';
const CONTACTS_PAGE_TITLE = 'Контакты';
const CONTACTS_BACKGROUND_IMAGE = 'maniac/maniac-bg-size-m';
const CONTACTS_BACKGROUND_WIDTH = 1366;
const CONTACTS_BACKGROUND_HEIGHT = 1959;

function ContactsPage() {
  return (
    <main className="page-content decorated-page">
      <QuestBackground
        image={CONTACTS_BACKGROUND_IMAGE}
        width={CONTACTS_BACKGROUND_WIDTH}
        height={CONTACTS_BACKGROUND_HEIGHT}
      />
      <div className="container">
        <PageTitle
          className="page-content__title-wrapper--underlined"
          subtitle={CONTACTS_PAGE_SUBTITLE}
          subtitleTag="p"
          title={CONTACTS_PAGE_TITLE}
          titleTag="h1"
        />
        <Contacts />
      </div>
    </main>
  );
}

export default ContactsPage;
