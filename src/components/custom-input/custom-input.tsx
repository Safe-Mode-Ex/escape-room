import {forwardRef, ForwardedRef} from 'react';
import classNames from 'classnames';
import type {InputHTMLAttributes} from 'react';

type CustomInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
  label: string;
  error?: string;
  className?: string;
};

const CustomInput = forwardRef<HTMLInputElement, CustomInputProps>((props: CustomInputProps, ref: ForwardedRef<HTMLInputElement>) => {
  const {label, error, className, ...rest} = props;

  return (
    <div className={classNames('custom-input', className, {'is-invalid': error})} data-testid="custom-input">
      <label className="custom-input__label" htmlFor={rest.id}>
        {label}
      </label>
      <input
        ref={ref}
        aria-invalid={error ? true : undefined}
        {...rest}
      />
      {error && <span className="custom-input__error" role="alert">{error}</span>}
    </div>
  );
});

CustomInput.displayName = 'CustomInput';

export default CustomInput;
