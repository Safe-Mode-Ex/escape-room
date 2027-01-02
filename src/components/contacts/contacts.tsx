import ContactList from 'components/contact-list/contact-list';
import ContactsMap from 'components/contacts-map/contacts-map';

function Contacts() {
  return (
    <div className="contacts">
      <ContactList />
      <ContactsMap />
    </div>
  );
}

export default Contacts;
