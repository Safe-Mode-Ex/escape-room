import {Link} from 'react-router';
import Icon from '../icon/icon';

type LogoProps = {
  className?: string;
  to?: string;
};

function Logo({className, to}: LogoProps) {
  const classNames = ['logo', className ?? ''].filter(Boolean).join(' ');
  const content = <Icon name="logo" width={134} height={52} />;

  if (to) {
    return <Link className={classNames} to={to} aria-label="Перейти на Главную">{content}</Link>;
  }

  return <span className={classNames}>{content}</span>;
}

export default Logo;
