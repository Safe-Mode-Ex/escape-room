import {NavLink} from 'react-router';

const NAV_ITEMS = [
  {text: 'Квесты', to: '/'},
  {text: 'Контакты', to: '/contacts'},
  {text: 'Мои бронирования', to: '/my-quests'},
] as const;

type MainNavProps = {
  className?: string;
};

function MainNav({className}: MainNavProps) {
  const classNames = ['main-nav', className ?? ''].filter(Boolean).join(' ');

  return (
    <nav className={classNames}>
      <ul className="main-nav__list">
        {NAV_ITEMS.map((item) => (
          <li className="main-nav__item" key={item.to}>
            <NavLink
              className={({isActive}) => isActive ? 'link active' : 'link'}
              end={item.to === '/'}
              to={item.to}
            >
              {item.text}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MainNav;
