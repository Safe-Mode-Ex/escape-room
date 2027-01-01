import {useForm} from 'react-hook-form';
import Button from '../button/button';
import CustomCheckbox from '../custom-checkbox/custom-checkbox';
import CustomInput from '../custom-input/custom-input';
import BookingDateSection from '../booking-date-section/booking-date-section';
import {BOOKING_FIELD_NAMES} from '../../types/booking';
import type {BookingDateGroup, BookingFormValues} from '../../types/booking';

const FORM_ACTION = 'https://echo.htmlacademy.ru/';

const NAME_PATTERN = /^[А-Яа-яЁёA-Za-z'’\- ]+$/;
const TEL_PATTERN = /^\d{10,}$/;

const NAME_PATTERN_SOURCE = '[А-Яа-яЁёA-Za-z\'’\\- ]{1,}';
const TEL_PATTERN_SOURCE = '[0-9]{10,}';

const NAME_REQUIRED_MESSAGE = 'Укажите имя';
const NAME_PATTERN_MESSAGE = 'Имя может содержать только буквы, пробел, дефис и апостроф';
const TEL_REQUIRED_MESSAGE = 'Укажите телефон';
const TEL_PATTERN_MESSAGE = 'Телефон должен содержать не менее 10 цифр';
const PERSON_REQUIRED_MESSAGE = 'Укажите количество участников';
const AGREEMENT_REQUIRED_MESSAGE = 'Подтвердите согласие с правилами обработки персональных данных';

const CHILDREN_LABEL = 'Со\u00A0мной будут дети';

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

const BOOKING_DATE_GROUPS: BookingDateGroup[] = [
  {
    legend: 'Сегодня',
    slots: [
      {id: 'today9h45m', value: 'today9h45m', label: '9:45'},
      {id: 'today15h00m', value: 'today15h00m', label: '15:00'},
      {id: 'today17h30m', value: 'today17h30m', label: '17:30'},
      {id: 'today19h30m', value: 'today19h30m', label: '19:30', disabled: true},
      {id: 'today21h30m', value: 'today21h30m', label: '21:30'},
    ],
  },
  {
    legend: 'Завтра',
    slots: [
      {id: 'tomorrow11h00m', value: 'tomorrow11h00m', label: '11:00'},
      {id: 'tomorrow15h00m', value: 'tomorrow15h00m', label: '15:00', disabled: true},
      {id: 'tomorrow17h30m', value: 'tomorrow17h30m', label: '17:30', disabled: true},
      {id: 'tomorrow19h45m', value: 'tomorrow19h45m', label: '19:45'},
      {id: 'tomorrow21h30m', value: 'tomorrow21h30m', label: '21:30'},
    ],
  },
];

const DEFAULT_VALUES: BookingFormValues = {
  date: 'today15h00m',
  name: '',
  tel: '',
  person: '',
  children: true,
  'user-agreement': false,
};

type BookingFormProps = {
  onSubmit?: (values: BookingFormValues) => void;
};

function BookingForm({onSubmit}: BookingFormProps) {
  const {register, handleSubmit, formState: {errors}} = useForm<BookingFormValues>({
    defaultValues: DEFAULT_VALUES,
  });

  const handleValidSubmit = (values: BookingFormValues) => {
    onSubmit?.(values);
  };

  const submitHandler = handleSubmit(handleValidSubmit);

  return (
    <form
      className="booking-form"
      action={FORM_ACTION}
      method="post"
      noValidate
      onSubmit={(event) => {
        void submitHandler(event);
      }}
    >
      <fieldset className="booking-form__section">
        <legend className="visually-hidden">Выбор даты и времени</legend>
        {BOOKING_DATE_GROUPS.map((group) => (
          <BookingDateSection
            key={group.legend}
            legend={group.legend}
            name={BOOKING_FIELD_NAMES.Date}
            slots={group.slots}
            register={register}
            error={errors.date}
          />
        ))}
      </fieldset>
      <fieldset className="booking-form__section">
        <legend className="visually-hidden">Контактная информация</legend>
        <CustomInput
          id="name"
          label="Ваше имя"
          type="text"
          placeholder="Имя"
          required
          pattern={NAME_PATTERN_SOURCE}
          className="booking-form__input"
          error={errors.name?.message}
          {...register(BOOKING_FIELD_NAMES.Name, {
            required: NAME_REQUIRED_MESSAGE,
            pattern: {value: NAME_PATTERN, message: NAME_PATTERN_MESSAGE},
          })}
        />
        <CustomInput
          id="tel"
          label="Контактный телефон"
          type="tel"
          placeholder="Телефон"
          required
          pattern={TEL_PATTERN_SOURCE}
          className="booking-form__input"
          error={errors.tel?.message}
          {...register(BOOKING_FIELD_NAMES.Phone, {
            required: TEL_REQUIRED_MESSAGE,
            pattern: {value: TEL_PATTERN, message: TEL_PATTERN_MESSAGE},
          })}
        />
        <CustomInput
          id="person"
          label="Количество участников"
          type="number"
          placeholder="Количество участников"
          required
          className="booking-form__input"
          error={errors.person?.message}
          {...register(BOOKING_FIELD_NAMES.People, {
            required: PERSON_REQUIRED_MESSAGE,
          })}
        />
        <CustomCheckbox
          id="children"
          label={CHILDREN_LABEL}
          className="booking-form__checkbox booking-form__checkbox--children"
          {...register(BOOKING_FIELD_NAMES.Children)}
        />
      </fieldset>
      <Button
        className="btn--cta booking-form__submit"
        isAccent
        text="Забронировать"
        type="submit"
      />
      <CustomCheckbox
        id="id-order-agreement"
        label={AGREEMENT_LABEL}
        className="booking-form__checkbox booking-form__checkbox--agreement"
        required
        error={errors['user-agreement']?.message}
        {...register(BOOKING_FIELD_NAMES.Agreement, {
          required: AGREEMENT_REQUIRED_MESSAGE,
        })}
      />
    </form>
  );
}

export default BookingForm;
