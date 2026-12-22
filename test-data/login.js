import { users, invalidCredentials } from './users.js';
import { messages } from './messages.js';

const err = messages.login;

// US-01 negative login cases (TC-002 to TC-008). '' means "leave the field empty".
export const invalidLogins = [
  { id: 'TC-002', title: 'Log in with a wrong username and a valid password', tags: ['@validation', '@high'], user: { username: invalidCredentials.username, password: users.standard.password }, error: err.wrongCredentials },
  { id: 'TC-003', title: 'Log in with a valid username and a wrong password', tags: ['@validation', '@high'], user: { username: users.standard.username, password: invalidCredentials.password }, error: err.wrongCredentials },
  { id: 'TC-004', title: 'Log in with a wrong username and a wrong password', tags: ['@validation', '@medium'], user: { username: invalidCredentials.username, password: invalidCredentials.password }, error: err.wrongCredentials },
  { id: 'TC-005', title: 'Log in with an empty username', tags: ['@validation', '@medium'], user: { username: '', password: users.standard.password }, error: err.usernameRequired },
  { id: 'TC-006', title: 'Log in with an empty password', tags: ['@validation', '@medium'], user: { username: users.standard.username, password: '' }, error: err.passwordRequired },
  { id: 'TC-007', title: 'Log in with both fields empty', tags: ['@validation', '@medium'], user: { username: '', password: '' }, error: err.usernameRequired },
  { id: 'TC-008', title: 'Log in as a locked out user', tags: ['@validation', '@high'], user: users.locked, error: err.lockedOut },
];
