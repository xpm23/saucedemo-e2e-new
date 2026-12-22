// US-09: device time zone UTC+7, and fixed order times for the date/time checks.
export const pdfTime = {
  timezoneId: 'Asia/Ho_Chi_Minh', // UTC+7
  // TC-088 and TC-090: the example times from the requirement.
  sampleOrder: {
    time: '2026-12-21T10:39:59+07:00',
    expectedOrderDate: 'December 21, 2026 at 10:39 AM',
    expectedFileName: 'swag-labs-order-2026-12-21_03-39-59.pdf',
  },
  // TC-091: local date is one day after the UTC date.
  dayChangeOrder: {
    time: '2026-12-22T00:30:00+07:00',
    expectedFileNamePrefix: 'swag-labs-order-2026-12-21_17-30-',
  },
};

export const pdfFileNamePattern = /^swag-labs-order-\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}\.pdf$/;
