// Known bugs: the expected values in the tests stay correct (from the user stories).
// Tests with an entry here are marked with test.fail(). When a bug is fixed, the test
// reports "passed unexpectedly": then remove its entry here.
// Found on 2026-12-22 on the live site.
export const knownBugs = {
  'TC-062': 'BUG: First Name with only spaces is accepted; no "First Name is required" error (US-06)',
  'TC-063': 'BUG: Last Name with only spaces is accepted; no "Last Name is required" error (US-06)',
  'TC-064': 'BUG: Postal Code with only spaces is accepted; no "Postal Code is required" error (US-06)',
  'TC-068': 'BUG: Checkout step one keeps the field values after Back from step two (US-06)',
  'TC-087': 'BUG: PDF item list has no Quantity column, only Description and Price (US-09)',
  'TC-089c': 'BUG: PDF does not show the quantity of each product (US-09)',
  'TC-104b': 'BUG: After Reset App State, product buttons still show "Remove" until reload (US-11)',
  'TC-108': 'BUG: After Reset App State on the Cart page, Checkout step two lists no products (US-11)',
};
