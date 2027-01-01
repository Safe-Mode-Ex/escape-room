import {forwardRef, ForwardedRef} from 'react';
import type {InputHTMLAttributes} from 'react';

type CustomRadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'type'> & {
  label: string;
  invalid?: boolean;
  className?: string;
};

const CustomRadio = forwardRef<HTMLInputElement, CustomRadioProps>((props: CustomRadioProps, ref: ForwardedRef<HTMLInputElement>) => {
  const {label, invalid, className, ...rest} = props;
  const classNames = ['custom-radio', className ?? '', invalid ? 'is-invalid' : ''].filter(Boolean).join(' ');

  return (
    <label className={classNames}>
      <input
        ref={ref}
        type="radio"
        {...rest}
      />
      <span className="custom-radio__label">{label}</span>
    </label>
  );
});

CustomRadio.displayName = 'CustomRadio';

export default CustomRadio;
