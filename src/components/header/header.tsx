import Button from '../button/button';
import Logo from '../logo/logo';
import MainNav from '../main-nav/main-nav';

function Header() {
  return (
    <header className="header">
      <div className="container container--size-l">
        <Logo className="header__logo" />
        <MainNav className="header__main-nav" />
        <div className="header__side-nav">
          <Button className="header__side-item" isAccent text="Выйти" />
          <a className="link header__side-item header__phone-link" href="tel:88003335599">
            8 (000) 111-11-11
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
