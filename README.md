
[![Playwright tests](https://github.com/xpm23/saucedemo-e2e-new/actions/workflows/playwright.yml/badge.svg)](https://github.com/xpm23/saucedemo-e2e-new/actions/workflows/playwright.yml)

# Sauce Demo E2E tests (Playwright + JavaScript)

Automated tests for https://www.saucedemo.com, built from
`docs/test-cases/saucedemo-test-cases.csv` and `docs/user-stories/user-stories-saucedemo.md`.

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env   # then fill in the values
```

`.env` keys: `BASE_URL`, `STANDARD_USER`, `LOCKED_USER`, `USER_PASSWORD`.

## Run

```bash
npx playwright test                         # daily run, HTML report only
npx playwright test --grep @smoke           # smoke tests
npx playwright test --grep @US-06           # one user story
npx playwright test --grep @cart            # one feature
npx playwright test tests/us01-login.spec.js # one spec file
SPRINT=sprint-1 npx playwright test         # also saves reports/sprint-1/results.json
SPRINT=full-suite npx playwright test       # full regression, saves reports/full-suite/results.json
npx playwright show-report                  # open the HTML report
```

## Structure

```
pages/            Page objects (one class per page) and components/ (header, side menu, product row)
fixtures/         Custom test: page object fixtures + helpers (session, shop, pdfReader)
test-data/        Users (from .env), URLs, UI messages, products, checkout data, PDF times
tests/            One spec file per feature (CSV "Feature" column)
docs/             Manual test cases and user stories
```

## Tags

- `@US-01` ... `@US-11`: user story
- Feature: `@login`, `@session-timeout`, `@products`, `@add-to-cart`, `@cart`, `@checkout-information`, `@checkout-overview`, `@checkout-complete`, `@order-pdf`, `@logout`, `@side-menu`
- `@smoke` (High Happy Case), `@validation` (Negative), `@edge` (Edge), `@alternative` (Alternative)
- `@high`, `@medium`, `@low`: priority

## Notes

- Session timeout (US-02) is simulated by removing the `session-username` cookie.
  TC-009 to TC-012 need a real 10-minute wait and stay manual.
- PDF tests (US-09) run with the UTC+7 time zone and a fake clock for fixed order times.

## Known bugs

`test-data/known-bugs.js` lists bugs found on the live site. Those tests are marked with
`test.fail()`, so they count as passed while the bug exists. When a bug is fixed, the test
shows "passed unexpectedly": remove its entry from `known-bugs.js`.

## CI (GitHub Actions)

`.github/workflows/playwright.yml` runs only the stable `@smoke` tests on every push and pull
request to `main` (quality gate). Run the full suite locally with `SPRINT=full-suite npx playwright test`.

Add these as repository secrets: `BASE_URL`, `STANDARD_USER`, `LOCKED_USER`, `USER_PASSWORD`.
