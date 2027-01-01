export type LoginFormValues = {
  email: string;
  password: string;
  'user-agreement': boolean;
};

export const LOGIN_FIELD_NAMES = {
  Email: 'email',
  Password: 'password',
  Agreement: 'user-agreement',
} as const;
