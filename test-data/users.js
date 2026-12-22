// Secrets come from .env. Non-secret wrong values are kept here.
export const users = {
  standard: { username: process.env.STANDARD_USER, password: process.env.USER_PASSWORD },
  locked: { username: process.env.LOCKED_USER, password: process.env.USER_PASSWORD },
};

export const invalidCredentials = {
  username: 'wrong_user',
  password: 'wrong_password',
};
