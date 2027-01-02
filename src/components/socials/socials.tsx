import Icon from 'components/icon/icon';

const SOCIAL_LINKS = [
  {href: '#', label: 'Skype', name: 'skype'},
  {href: '#', label: 'ВКонтакте', name: 'vk'},
] as const;

function Socials() {
  return (
    <div className="socials">
      <ul className="socials__list">
        {SOCIAL_LINKS.map((social) => (
          <li className="socials__item" key={social.name}>
            <a
              aria-label={social.label}
              className="socials__link"
              href={social.href}
              rel="nofollow noopener noreferrer"
              target="_blank"
            >
              <Icon
                className="socials__icon socials__icon--default"
                height={28}
                name={`icon-${social.name}-default`}
                width={28}
              />
              <Icon
                className="socials__icon socials__icon--interactive"
                height={28}
                name={`icon-${social.name}-interactive`}
                width={28}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Socials;
