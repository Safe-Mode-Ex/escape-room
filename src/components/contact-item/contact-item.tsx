import {ReactNode} from 'react';

type ContactItemProps = {
  label: string;
  children: ReactNode;
};

function ContactItem({label, children}: ContactItemProps) {
  return (
    <div className="contacts__item">
      <dt className="contacts__dt">{label}</dt>
      <dd className="contacts__dd">{children}</dd>
    </div>
  );
}

export default ContactItem;
