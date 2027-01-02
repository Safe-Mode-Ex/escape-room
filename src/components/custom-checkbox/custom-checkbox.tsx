import {forwardRef, ForwardedRef} from 'react';
import classNames from 'classnames';
import Icon from 'components/icon/icon';
import type {ReactNode} from 'react';
import type {InputHTMLAttributes} from 'react';

type CustomCheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'type'> & {
  label: ReactNode;
  error?: string;
  className?: string;
};

const CustomCheckbox = forwardRef<HTMLInputElement, CustomCheckboxProps>((props: CustomCheckboxProps, ref: ForwardedRef<HTMLInputElement>) => {
  const {label, error, className, ...rest} = props;

  return (
    <>
      <label className={classNames('custom-checkbox', className, {'is-invalid': error})}>
        <input
          ref={ref}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          {...rest}
        />
        <span className="custom-checkbox__icon">
          <Icon name="icon-tick" height={17} width={20} />
        </span>
        <span className="custom-checkbox__label">{label}</span>
      </label>
      {error && <span className="custom-checkbox__error" role="alert">{error}</span>}
    </>
  );
});

CustomCheckbox.displayName = 'CustomCheckbox';

export default CustomCheckbox;
