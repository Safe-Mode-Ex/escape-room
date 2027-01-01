import classNames from 'classnames';
import {Link} from 'react-router-dom';

type ButtonProps = {
  text: string;
  to?: string;
  className?: string;
  isAccent?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
};

function Button({ text, to, className, isAccent = false, type = 'button', onClick }: ButtonProps) {
  const buttonClassNames = classNames('btn', {'btn--accent': isAccent}, className);

  if (to) {
    return <Link className={buttonClassNames} to={to}>{text}</Link>;
  }

  return (
    <button className={buttonClassNames} type={type} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;
