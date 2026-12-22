export const messages = {
  login: {
    wrongCredentials: 'Epic sadface: Username and password do not match any user in this service',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
    lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
    /** @param {string} path protected page path, for example '/cart.html' */
    loginRequired: (path) => `Epic sadface: You can only access '${path}' when you are logged in.`,
  },
  checkoutInfo: {
    firstNameRequired: 'Error: First Name is required',
    lastNameRequired: 'Error: Last Name is required',
    postalCodeRequired: 'Error: Postal Code is required',
  },
  checkoutComplete: {
    header: 'Thank you for your order!',
    text: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
  },
  overview: {
    paymentInfo: 'Payment Information:',
    shippingInfo: 'Shipping Information:',
    emptyItemTotal: 'Item total: $0',
    emptyTax: 'Tax: $0.00',
    emptyTotal: 'Total: $0.00',
  },
  sortOptions: {
    nameAsc: 'Name (A to Z)',
    nameDesc: 'Name (Z to A)',
    priceAsc: 'Price (low to high)',
    priceDesc: 'Price (high to low)',
  },
  sideMenuItems: ['All Items', 'Dynamic Catalog', 'About', 'Logout', 'Reset App State'],
  pdf: {
    brand: 'Swag Labs',
    title: 'Order Receipt',
    columns: ['Quantity', 'Description', 'Price'],
    thankYou: 'Thank you for your order! It has been dispatched, and will arrive just as fast as the pony can get there.',
  },
};
