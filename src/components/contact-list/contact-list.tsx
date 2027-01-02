import {ReactNode} from 'react';
import ContactItem from 'components/contact-item/contact-item';

type ContactItemData = {
  id: string;
  label: string;
  children: ReactNode;
};

const CONTACTS: ContactItemData[] = [
  {
    id: 'address',
    label: 'Адрес',
    children: (
      <address className="contacts__address">
        Санкт-Петербург,
        <br />
        {' Набережная реки Карповка, д 5П'}
      </address>
    ),
  },
  {
    id: 'schedule',
    label: 'Режим работы',
    children: 'Ежедневно, с\u00A010:00 до\u00A022:00',
  },
  {
    id: 'phone',
    label: 'Телефон',
    children: (
      <a className="link" href="tel:88003335599">
        8 (000) 111-11-11
      </a>
    ),
  },
  {
    id: 'email',
    label: 'E–mail',
    children: (
      <a className="link" href="mailto:info@escape-room.ru">
        info@escape-room.ru
      </a>
    ),
  },
];

function ContactList() {
  return (
    <dl className="contacts__list" data-testid="contacts-list">
      {CONTACTS.map((contact) => (
        <ContactItem key={contact.id} label={contact.label}>
          {contact.children}
        </ContactItem>
      ))}
    </dl>
  );
}

export default ContactList;
