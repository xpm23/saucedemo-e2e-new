import { messages } from './messages.js';

// '' means "leave the field empty".
export const shippingInfo = {
  valid: { firstName: 'Anna', lastName: 'Nguyen', postalCode: '70000' },
  symbolsInNames: { firstName: 'Ann@ 123', lastName: "O'Brien-2", postalCode: '70000' },
  symbolsInPostalCode: { firstName: 'Anna', lastName: 'Nguyen', postalCode: 'SW1A 1AA#' },
  // <very long text>: length to confirm (256 characters chosen).
  veryLong: { firstName: 'A'.repeat(256), lastName: 'N'.repeat(256), postalCode: '7'.repeat(256) },
};

const SPACES = '   ';
const err = messages.checkoutInfo;

// US-06 validation cases (TC-055 to TC-064).
export const invalidShippingInfo = [
  { id: 'TC-055', title: 'Empty First Name shows the First Name error', tags: ['@validation', '@medium'], info: { firstName: '', lastName: 'Nguyen', postalCode: '70000' }, error: err.firstNameRequired },
  { id: 'TC-056', title: 'Empty Last Name shows the Last Name error', tags: ['@validation', '@medium'], info: { firstName: 'Anna', lastName: '', postalCode: '70000' }, error: err.lastNameRequired },
  { id: 'TC-057', title: 'Empty Postal Code shows the Postal Code error', tags: ['@validation', '@medium'], info: { firstName: 'Anna', lastName: 'Nguyen', postalCode: '' }, error: err.postalCodeRequired },
  { id: 'TC-058', title: 'Empty First Name and Last Name shows the First Name error', tags: ['@validation', '@medium'], info: { firstName: '', lastName: '', postalCode: '70000' }, error: err.firstNameRequired },
  { id: 'TC-059', title: 'Empty First Name and Postal Code shows the First Name error', tags: ['@validation', '@medium'], info: { firstName: '', lastName: 'Nguyen', postalCode: '' }, error: err.firstNameRequired },
  { id: 'TC-060', title: 'Empty Last Name and Postal Code shows the Last Name error', tags: ['@validation', '@medium'], info: { firstName: 'Anna', lastName: '', postalCode: '' }, error: err.lastNameRequired },
  { id: 'TC-061', title: 'All fields empty shows the First Name error', tags: ['@validation', '@medium'], info: { firstName: '', lastName: '', postalCode: '' }, error: err.firstNameRequired },
  { id: 'TC-062', title: 'First Name with only spaces counts as empty', tags: ['@edge', '@medium'], info: { firstName: SPACES, lastName: 'Nguyen', postalCode: '70000' }, error: err.firstNameRequired },
  { id: 'TC-063', title: 'Last Name with only spaces counts as empty', tags: ['@edge', '@medium'], info: { firstName: 'Anna', lastName: SPACES, postalCode: '70000' }, error: err.lastNameRequired },
  { id: 'TC-064', title: 'Postal Code with only spaces counts as empty', tags: ['@edge', '@medium'], info: { firstName: 'Anna', lastName: 'Nguyen', postalCode: SPACES }, error: err.postalCodeRequired },
];

export const acceptedShippingInfo = [
  { id: 'TC-065', title: 'Names with digits and symbols are accepted', tags: ['@alternative', '@low'], info: shippingInfo.symbolsInNames },
  { id: 'TC-066', title: 'Postal code with letters and symbols is accepted', tags: ['@alternative', '@low'], info: shippingInfo.symbolsInPostalCode },
  { id: 'TC-067', title: 'Very long values are accepted', tags: ['@edge', '@low'], info: shippingInfo.veryLong },
];
