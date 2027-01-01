import {forwardRef, ForwardedRef} from 'react';
import type {InputHTMLAttributes} from 'react';

type CustomInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
  label: string;
  error?: string;
  className?: string;
};

const CustomInput = forwardRef<HTMLInputElement, CustomInputProps>((props: CustomInputProps, ref: ForwardedRef<HTMLInputElement>) => {
  const {label, error, className, ...rest} = props;
  const classNames = ['custom-input', className ?? '', error ? 'is-invalid' : ''].filter(Boolean).join(' ');

  return (
    <div className={classNames}>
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
