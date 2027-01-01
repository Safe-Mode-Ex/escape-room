import classNames from 'classnames';
import {NavLink} from 'react-router-dom';
import {AppRoute} from '../../types/routes';

const NAV_ITEMS = [
  {text: 'Квесты', to: AppRoute.Quests},
  {text: 'Контакты', to: AppRoute.Contacts},
  {text: 'Мои бронирования', to: AppRoute.MyQuests},
] as const;

type MainNavProps = {
  className?: string;
};

function MainNav({className}: MainNavProps) {
  return (
    <nav className={classNames('main-nav', className)}>
      <ul className="main-nav__list">
        {NAV_ITEMS.map((item) => (
          <li className="main-nav__item" key={item.to}>
            <NavLink
              className={({isActive}) => isActive ? 'link active' : 'link'}
              end={item.to === AppRoute.Quests}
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
