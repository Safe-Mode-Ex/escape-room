import ContactList from '../contact-list/contact-list';
import ContactsMap from '../contacts-map/contacts-map';

function Contacts() {
  return (
    <div className="contacts">
      <ContactList />
      <ContactsMap />
    </div>
  );
}

export default Contacts;
