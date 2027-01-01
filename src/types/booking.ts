export type BookingFormValues = {
  date: string;
  name: string;
  tel: string;
  person: string;
  children: boolean;
  'user-agreement': boolean;
};

export type BookingTimeSlot = {
  id: string;
  value: string;
  label: string;
  disabled?: boolean;
};

export type BookingDateGroup = {
  legend: string;
  slots: BookingTimeSlot[];
};

export const BOOKING_FIELD_NAMES = {
  Date: 'date',
  Name: 'name',
  Phone: 'tel',
  People: 'person',
  Children: 'children',
  Agreement: 'user-agreement',
} as const;
