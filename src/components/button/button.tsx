import {Link} from 'react-router';

type ButtonProps = {
  text: string;
  to?: string;
  className?: string;
  isAccent?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
};

function Button({ text, to, className, isAccent = false, type = 'button', onClick }: ButtonProps) {
  // TODO: добавить пакет classNames и заменить везде
  const classNames = ['btn', isAccent ? 'btn--accent' : '', className ?? ''].filter(Boolean).join(' ');

  if (to) {
    return <Link className={classNames} to={to}>{text}</Link>;
  }

  return (
    <button className={classNames} type={type} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;
