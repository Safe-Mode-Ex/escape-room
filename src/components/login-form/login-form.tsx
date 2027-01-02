import {useForm} from 'react-hook-form';
import Button from 'components/button/button';
import CustomCheckbox from 'components/custom-checkbox/custom-checkbox';
import CustomInput from 'components/custom-input/custom-input';
import {LOGIN_FIELD_NAMES} from 'types/login';
import type {LoginFormValues} from 'types/login';

const FORM_ACTION = 'https://echo.htmlacademy.ru/';

const EMAIL_LABEL = 'E\u00A0–\u00A0mail';
const EMAIL_REQUIRED_MESSAGE = 'Укажите e-mail';
const EMAIL_PATTERN_MESSAGE = 'Введите корректный e-mail';
const PASSWORD_REQUIRED_MESSAGE = 'Введите пароль';
const AGREEMENT_REQUIRED_MESSAGE = 'Подтвердите согласие с правилами обработки персональных данных';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AGREEMENT_LABEL = (
  <>
    {'Я\u00A0согласен с '}
    <a
      className="link link--active-silver link--underlined"
      href="https://htmlacademy.ru/docs/privacy"
      target="_blank"
      rel="noreferrer"
    >
      правилами обработки персональных данных
    </a>
    {'\u00A0'}и пользовательским соглашением
  </>
);

const DEFAULT_VALUES: LoginFormValues = {
  email: '',
  password: '',
  'user-agreement': false,
};

type LoginFormProps = {
  onSubmit?: (values: LoginFormValues) => void;
};

function LoginForm({onSubmit}: LoginFormProps) {
  const {register, handleSubmit, formState: {errors}} = useForm<LoginFormValues>({
    defaultValues: DEFAULT_VALUES,
  });

  const handleValidSubmit = (values: LoginFormValues) => {
    onSubmit?.(values);
  };

  const submitHandler = handleSubmit(handleValidSubmit);

  return (
    <form
      className="login-form"
      action={FORM_ACTION}
      method="post"
      noValidate
      onSubmit={(event) => {
        void submitHandler(event);
      }}
    >
      <div className="login-form__inner-wrapper">
        <h1 className="title title--size-s login-form__title">Вход</h1>
        <div className="login-form__inputs">
          <CustomInput
            id="email"
            label={EMAIL_LABEL}
            type="email"
            placeholder="Адрес электронной почты"
            required
            className="login-form__input"
            error={errors.email?.message}
            {...register(LOGIN_FIELD_NAMES.Email, {
              required: EMAIL_REQUIRED_MESSAGE,
              pattern: {value: EMAIL_PATTERN, message: EMAIL_PATTERN_MESSAGE},
            })}
          />
          <CustomInput
            id="password"
            label="Пароль"
            type="password"
            placeholder="Пароль"
            required
            className="login-form__input"
            error={errors.password?.message}
            {...register(LOGIN_FIELD_NAMES.Password, {
              required: PASSWORD_REQUIRED_MESSAGE,
            })}
          />
        </div>
        <Button
          className="btn--general login-form__submit"
          isAccent
          text="Войти"
          type="submit"
        />
      </div>
      <CustomCheckbox
        id="id-order-agreement"
        label={AGREEMENT_LABEL}
        className="login-form__checkbox"
        required
        error={errors[LOGIN_FIELD_NAMES.Agreement]?.message}
        {...register(LOGIN_FIELD_NAMES.Agreement, {
          required: AGREEMENT_REQUIRED_MESSAGE,
        })}
      />
    </form>
  );
}

export default LoginForm;
