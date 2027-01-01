import CustomRadio from '../custom-radio/custom-radio';
import type {BookingFormValues, BookingTimeSlot} from '../../types/booking';
import type {FieldError, UseFormRegister} from 'react-hook-form';

type BookingDateSectionProps = {
  legend: string;
  name: 'date';
  slots: BookingTimeSlot[];
  register: UseFormRegister<BookingFormValues>;
  error?: FieldError;
};

const DATE_REQUIRED_MESSAGE = 'Выберите дату и время';

function BookingDateSection({legend, name, slots, register, error}: BookingDateSectionProps) {
  return (
    <fieldset className="booking-form__date-section">
      <legend className="booking-form__date-title">{legend}</legend>
      <div className="booking-form__date-inner-wrapper">
        {slots.map((slot) => (
          <CustomRadio
            key={slot.id}
            id={slot.id}
            value={slot.value}
            label={slot.label}
            disabled={Boolean(slot.disabled)}
            required
            className="booking-form__date"
            invalid={Boolean(error)}
            {...register(name, {required: DATE_REQUIRED_MESSAGE})}
          />
        ))}
      </div>
      {error && <span className="booking-form__date-error" role="alert">{error.message}</span>}
    </fieldset>
  );
}

export default BookingDateSection;
