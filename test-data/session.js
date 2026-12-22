import { urls } from './urls.js';

// Saved login session (made by tests/auth.setup.js, used by every test).
export const AUTH_FILE = 'playwright/.auth/user.json';

// The site keeps the session in this cookie (expires 600 s after login).
// Tests simulate the 10-minute timeout by removing it (to confirm with the dev team).
export const SESSION_COOKIE = 'session-username';

// US-02: protected URLs opened directly while logged out (TC-027 to TC-031).
export const directAccessPages = [
  { id: 'TC-027', path: urls.products },
  { id: 'TC-028', path: urls.cart },
  { id: 'TC-029', path: urls.checkoutInfo },
  { id: 'TC-030', path: urls.checkoutOverview },
  { id: 'TC-031', path: urls.checkoutComplete },
];
