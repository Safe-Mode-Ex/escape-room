import classNames from 'classnames';
import {Link} from 'react-router-dom';
import Icon from 'components/icon/icon';

type LogoProps = {
  className?: string;
  to?: string;
};

function Logo({className, to}: LogoProps) {
  const logoClassNames = classNames('logo', className);
  const content = <Icon name="logo" width={134} height={52} />;

  if (to) {
    return <Link className={logoClassNames} to={to} aria-label="Перейти на Главную" data-testid="logo">{content}</Link>;
  }

  return <span className={logoClassNames} data-testid="logo">{content}</span>;
}

export default Logo;
